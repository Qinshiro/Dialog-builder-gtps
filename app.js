(() => {
  const DATA = window.GTPS_DATA;
  const STORAGE_KEY = "gtps-dialog-studio-v1";
  const typeInfo = {
    label: ["Label", "A line of text", "Aa"],
    label_icon: ["Label with icon", "Text with an item icon", "▣"],
    textbox: ["Textbox", "Read-only information block", "▤"],
    small_text: ["Small text", "Compact supporting text", "T"],
    input: ["Text input", "Player-entered value", "⌨"],
    button: ["Positioned button", "Drag a button anywhere in the dialog canvas", "▱"],
    checkbox: ["Checkbox", "On / off choice", "☑"],
    dropdown: ["Dropdown", "Choose one option", "⌄"],
    spacer: ["Spacer", "Add vertical breathing room", "↕"],
    raw: ["Raw line", "Unparsed dialog syntax", "{}"]
  };
  const categories = [
    ["All", "all"], ["Text", "text"], ["Input", "input"], ["Button", "button"], ["Layout", "layout"], ["Advanced", "advanced"]
  ];
  const elementDefaults = {
    label: { text: "New label", size: "small", align: "left" },
    label_icon: { text: "Label with icon", icon: 18, size: "small", align: "left" },
    textbox: { text: "Information text goes here.", style: "small" },
    small_text: { text: "Supporting text" },
    input: { label: "Amount", name: "amount", value: "1", width: 120, inputType: "text" },
    button: { label: "Continue", id: "continue", color: 16766720, action: "close", target: "", x: 0.08, y: 0.08, width: 0.84, height: 0.16 },
    checkbox: { label: "Enable option", name: "enabled", checked: false },
    dropdown: { label: "Choose an option", name: "choice", options: "Option 1,Option 2", selected: 0 },
    spacer: { size: "small" },
    raw: { text: "add_label|Raw dialog line|" }
  };
  const uid = () => `e_${Math.random().toString(36).slice(2, 9)}`;
  const clone = obj => JSON.parse(JSON.stringify(obj));
  const initialProject = () => ({
    projectName: "My Dialog Project",
    dialogs: [{ id: "main_dialog", name: "main_dialog", isEntry: true, elements: [
      { uid: uid(), type: "label_icon", text: "Growtopia Dialog Studio", icon: 836, size: "small", align: "left" },
      { uid: uid(), type: "textbox", text: "Build a dialog visually, then copy a Lua script for GTPS Cloud.", style: "small" },
      { uid: uid(), type: "spacer", size: "small" },
      { uid: uid(), type: "input", label: "Amount", name: "amount", value: "1", width: 120, inputType: "text" },
      { uid: uid(), type: "button", label: "Continue", id: "continue", color: 16766720, action: "close", target: "", x: 0.08, y: 0.08, width: 0.84, height: 0.16 }
    ] }],
    roles: clone(DATA.roles), titles: clone(DATA.titles), customRoles: [], customTitles: [],
    trigger: { type: "command", command: "menu" }
  });
  let project;
  try { project = JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialProject(); } catch { project = initialProject(); }
  if (!project.roles) project.roles = clone(DATA.roles);
  if (!project.titles) project.titles = clone(DATA.titles);
  if (!project.customRoles) project.customRoles = [];
  if (!project.customTitles) project.customTitles = [];
  let activeDialogId = project.dialogs?.[0]?.id || "main_dialog";
  let selectedUid = project.dialogs?.[0]?.elements?.[0]?.uid || null;
  let category = "all", searchText = "", mobileTab = "canvas", undoStack = [], redoStack = [];
  let modalState = null, toastTimer, testMode = false;
  let buttonDrag = null, suppressButtonClick = false;
  if (!project.favorites) project.favorites=[];
  project.dialogs?.forEach(d => {
    let buttonIndex=0;
    d.elements?.forEach(e => { if(e.type!=="button")return; if(e.x==null||e.y==null||e.width==null||e.height==null)placeButtonOnGrid(e,buttonIndex); buttonIndex++; });
  });

  const getNativePreviewScale = () => {
    const screenWidth=Number(window.screen?.width)||window.innerWidth;
    const screenHeight=Number(window.screen?.height)||window.innerHeight;
    return Math.max(0.5,Math.min(3,Math.min(screenWidth,screenHeight)/768));
  };
  const syncNativePreviewMetrics = () => {
    const scale=getNativePreviewScale();
    const root=document.documentElement;
    root.style.setProperty("--gt-stage-width",`${540*scale}px`);
    root.style.setProperty("--gt-stage-height",`${256*scale}px`);
    root.style.setProperty("--gt-grid-size",`${20*scale}px`);
  };
  syncNativePreviewMetrics();
  window.addEventListener("resize",syncNativePreviewMetrics);
  window.addEventListener("orientationchange",syncNativePreviewMetrics);

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const lua = v => String(v ?? "").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\r?\n/g,"\\n");
  const getDialog = () => project.dialogs.find(d => d.id === activeDialogId) || project.dialogs[0];
  const getElement = () => getDialog()?.elements.find(e => e.uid === selectedUid) || null;
  const labelForType = t => typeInfo[t]?.[0] || t;
  const colorCss = number => {
    if (number > 16777215) return "#e0b45b";
    return `#${Math.max(0, Number(number) || 0).toString(16).padStart(6,"0").slice(-6)}`;
  };
  function placeButtonOnGrid(button,index) {
    const col=index%2,row=Math.floor(index/2)%3;
    button.x=col?0.52:0.05;button.y=0.07+row*0.29;button.width=0.43;button.height=0.19;
  }
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    const el = document.querySelector(".save-state");
    if (el) el.innerHTML = '<span class="save-dot"></span> Saved locally';
  }
  function toast(message) {
    const el = document.querySelector(".toast"); if (!el) return;
    el.textContent = message; el.classList.add("show"); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
  }
  function mutate(fn) {
    undoStack.push(JSON.stringify(project)); if (undoStack.length > 50) undoStack.shift(); redoStack = [];
    fn(); save(); render();
  }
  function undo() {
    if (!undoStack.length) return toast("Nothing to undo");
    redoStack.push(JSON.stringify(project)); project = JSON.parse(undoStack.pop());
    activeDialogId = project.dialogs[0]?.id; selectedUid = getDialog()?.elements[0]?.uid || null; save(); render();
  }
  function redo() {
    if (!redoStack.length) return toast("Nothing to redo");
    undoStack.push(JSON.stringify(project)); project = JSON.parse(redoStack.pop());
    activeDialogId = project.dialogs[0]?.id; selectedUid = getDialog()?.elements[0]?.uid || null; save(); render();
  }
  function newElement(type) {
    const el = { uid: uid(), type, ...clone(elementDefaults[type] || {}) };
    const d = getDialog();
    if (d && type === "button") {
      let n=1; while(d.elements.some(x=>x.type==="button"&&x.id===`button_${n}`)) n++;
      el.id=`button_${n}`; el.label="New button";
      placeButtonOnGrid(el,d.elements.filter(x=>x.type==="button").length);
    }
    if (d && ["input","checkbox","dropdown"].includes(type)) {
      const used=new Set(d.elements.map(x=>x.name)); let n=1; while(used.has(`field_${n}`)) n++;
      el.name=`field_${n}`;
    }
    return el;
  }
  function addElement(type) {
    const d = getDialog(); if (!d) return;
    if(type==="button"&&d.elements.filter(x=>x.type==="button").length>=5)return toast("Type 1 supports up to 5 positioned buttons per dialog");
    const el = newElement(type); mutate(() => d.elements.push(el)); selectedUid = el.uid; render();
  }
  function insertElementAfter(type, targetUid) {
    const d = getDialog(); const el = newElement(type); const i = d.elements.findIndex(x => x.uid === targetUid);
    mutate(() => d.elements.splice(i + 1, 0, el)); selectedUid = el.uid; render();
  }
  function moveElement(uidValue, delta) {
    const d = getDialog(); const i = d.elements.findIndex(e => e.uid === uidValue); const j = i + delta;
    if (j < 0 || j >= d.elements.length) return;
    mutate(() => { [d.elements[i], d.elements[j]] = [d.elements[j], d.elements[i]]; });
  }
  function deleteElement(uidValue) {
    if (!confirm("Delete this dialog element?")) return;
    mutate(() => { const d=getDialog(); d.elements=d.elements.filter(e=>e.uid!==uidValue); });
    selectedUid=getDialog().elements[0]?.uid||null; render();
  }
  function categoryMatch(type) {
    if (category === "all") return true;
    if (category === "text") return ["label","label_icon","textbox","small_text"].includes(type);
    if (category === "input") return ["input","checkbox","dropdown"].includes(type);
    if (category === "button") return type === "button";
    if (category === "layout") return type === "spacer";
    return ["raw"].includes(type);
  }
  const examples = Object.entries(typeInfo).filter(([key]) => key!=="raw");

  function renderElement(e, index) {
    const selected = selectedUid === e.uid;
    const actions = `<span class="item-tools"><button class="tiny-tool" data-move="-1" data-uid="${e.uid}" title="Move up">↑</button><button class="tiny-tool" data-move="1" data-uid="${e.uid}" title="Move down">↓</button><button class="tiny-tool del" data-delete="${e.uid}" title="Delete">×</button></span>`;
    let content = "";
    if (e.type === "label") content = `<span>${esc(e.text)}</span>`;
    else if (e.type === "label_icon") content = `<span class="dialog-label-icon"><span class="dialog-icon">${esc(e.icon)}</span><strong>${esc(e.text)}</strong></span>`;
    else if (e.type === "textbox") content = `<span>${esc(e.text)}</span>`;
    else if (e.type === "small_text") content = `<span style="font-size:10px;color:#f0dcb8">${esc(e.text)}</span>`;
    else if (e.type === "input") content = `<span style="display:flex;align-items:center;gap:9px"><strong>${esc(e.label)}:</strong><input class="dialog-textbox" value="${esc(e.value)}" style="width:${Math.min(Number(e.width)||120,240)}px" ${testMode?`data-test-field="${esc(e.name)}"`:"readonly"}></span>`;
    else if (e.type === "button") return "";
    else if (e.type === "checkbox") content = `<span class="dialog-check"><span class="dialog-check-box">${e.checked?"✓":""}</span>${esc(e.label)}</span>`;
    else if (e.type === "dropdown") content = `<span style="display:flex;align-items:center;gap:8px"><strong>${esc(e.label)}:</strong><span class="dialog-select-preview">${esc((e.options||"Option 1").split(",")[e.selected||0]||"Select") } ▾</span></span>`;
    else if (e.type === "spacer") content = `<span style="display:block;height:${e.size==="big"?28:e.size==="medium"?18:9}px"></span>`;
    else if (e.type === "raw") content = `<code style="font:9px 'DM Mono',monospace;color:#e7cb8a">${esc(e.text)}</code>`;
    return `<div class="dialog-item ${selected?"selected":""} type-${e.type}" data-select="${e.uid}" data-index="${index}">${content}${actions}</div>`;
  }
  function renderCanvas() {
    const d=getDialog(); if(!d) return `<div class="blank-state"><div class="blank-icon">▧</div><strong>No dialog selected</strong>Use New to create your first dialog.</div>`;
    const items=renderDialogElements(d);
    return `<div class="canvas-caption">PREVIEW CANVAS · ${esc(d.name)}</div><div class="dialog-frame" aria-label="Growtopia dialog preview"><button class="dialog-close-x" title="Close preview">×</button><div class="dialog-content">${items||'<div class="empty-props">Add elements from the left panel to start building.</div>'}</div><div class="dialog-footer"><button class="dialog-button" style="background:#f4ce35;border-color:#ffe887" data-test-button="close">Close</button></div></div>`;
  }
  function renderPositionedButton(e) {
    const x=Number(e.x)||0,y=Number(e.y)||0,w=Number(e.width)||0.84,h=Number(e.height)||0.16;
    return `<div class="positioned-button-wrap ${selectedUid===e.uid?"selected":""}" style="left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%"><button class="dialog-button positioned-button ${selectedUid===e.uid?"selected":""}" data-select="${e.uid}" data-positioned-button="${e.uid}" data-test-button="${esc(e.id)}" style="background:${colorCss(e.color)};border-color:${colorCss(e.color)}">${esc(e.label)}</button><button class="positioned-delete" data-delete="${e.uid}" title="Delete button">×</button></div>`;
  }
  function renderDialogElements(d) {
    const buttons=d.elements.filter(e=>e.type==="button"), firstButton=buttons[0]?.uid;
    return d.elements.map((e,index)=>e.type==="button"
      ? e.uid===firstButton ? `<div class="button-stage" data-button-stage="${esc(d.id)}"><div class="stage-help">BUTTON PLACEMENT · drag buttons inside this area</div>${buttons.map(renderPositionedButton).join("")}</div>` : ""
      : renderElement(e,index)).join("");
  }
  function propField(key,label,value,opts={}) {
    const type=opts.type||"text"; let control;
    if(type==="textarea") control=`<textarea data-prop="${key}" rows="${opts.rows||3}">${esc(value)}</textarea>`;
    else if(type==="select") control=`<select data-prop="${key}">${opts.options.map(([v,n])=>`<option value="${esc(v)}" ${String(v)===String(value)?"selected":""}>${esc(n)}</option>`).join("")}</select>`;
    else if(type==="checkbox") control=`<input type="checkbox" data-prop="${key}" ${value?"checked":""} style="width:auto">`;
    else control=`<input type="${type}" data-prop="${key}" value="${esc(value)}" ${opts.min!=null?`min="${opts.min}"`:""} ${opts.max!=null?`max="${opts.max}"`:""} ${opts.step?`step="${opts.step}"`:""}>`;
    return `<div class="field"><label>${label}</label>${control}</div>`;
  }
  function renderProperties() {
    const e=getElement(); if(!e) return `<div class="empty-props">Select an element in the preview to edit its properties.</div>`;
    let fields="";
    if(["label","textbox","small_text","raw"].includes(e.type)) fields+=propField("text",e.type==="raw"?"Raw dialog syntax":"Text",e.text,{type:"textarea",rows:e.type==="raw"?5:3});
    if(e.type==="label_icon") { fields+=propField("text","Label text",e.text,{type:"textarea",rows:2})+propField("icon","Item icon ID",e.icon,{type:"number",min:0}); }
    if(e.type==="label") fields+=`<div class="field-row">${propField("size","Text size",e.size,{type:"select",options:[["small","Small"],["big","Big"]]})}${propField("align","Alignment",e.align,{type:"select",options:[["left","Left"],["center","Center"],["right","Right"]]})}</div>`;
    if(e.type==="textbox") fields+=propField("style","Textbox style",e.style,{type:"select",options:[["small","Small"],["large","Large"]]});
    if(e.type==="spacer") fields+=propField("size","Spacer size",e.size,{type:"select",options:[["small","Small"],["medium","Medium"],["big","Big"]]});
    if(e.type==="input") fields+=propField("label","Label",e.label)+propField("name","Input name",e.name)+`<div class="field-row">${propField("value","Default value",e.value)}${propField("width","Max characters",e.width,{type:"number",min:1,max:400})}</div>`;
    if(e.type==="button") {
      fields+=propField("label","Button label",e.label)+propField("id","Button ID",e.id);
      fields+=`<div class="field"><label>Position and size · percent</label><div class="field-row">${[["x","X",e.x],["y","Y",e.y],["width","Width",e.width],["height","Height",e.height]].map(([key,label,value])=>`<div><label>${label}</label><input type="number" data-position-prop="${key}" min="0" max="100" step="1" value="${Math.round((Number(value)||0)*100)}"></div>`).join("")}</div><div class="footer-help">Drag the button directly in the preview or enter its X/Y and size.</div></div>`;
      fields+=`<div class="field"><label>In-game color · ${esc(e.color)}</label><div class="color-select">${DATA.colors.slice(0,48).map((c,i)=>`<button class="color-dot ${Number(e.color)===c.value?"active":""}" data-color="${i}" title="${esc(c.name)} · ${c.value}" style="background:${colorCss(c.value)}"></button>`).join("")}</div><input data-prop="color" type="number" value="${esc(e.color)}" aria-label="Color code"><select data-color-select style="margin-top:6px;width:100%;border:1px solid var(--line2);background:#0d1119;border-radius:7px;padding:7px;font-size:10px">${DATA.colors.map((c,i)=>`<option value="${c.value}" data-index="${i}" ${Number(e.color)===c.value?"selected":""}>${esc(c.name)} — ${c.value}</option>`).join("")}</select></div>`;
      fields+=propField("action","Button action",e.action,{type:"select",options:[["close","Close dialog"],["open_dialog","Open another dialog"],["custom","Custom handler"]]});
      if(e.action==="open_dialog") fields+=propField("target","Target dialog",e.target,{type:"select",options:project.dialogs.map(x=>[x.id,x.name])});
    }
    if(e.type==="checkbox") fields+=propField("label","Label",e.label)+propField("name","Field name",e.name)+propField("checked","Checked by default",e.checked,{type:"checkbox"});
    if(e.type==="dropdown") fields+=propField("label","Label",e.label)+propField("name","Field name",e.name)+propField("options","Options (comma separated)",e.options,{type:"textarea",rows:3})+propField("selected","Selected option index",e.selected,{type:"number",min:0});
    const maybeRaw=e.type==="raw"?`<div class="notice">Raw lines are copied into the generated script unchanged. Review this line in GTPS Cloud before using.</div>`:"";
    const help=e.type==="button"?"Button position is relative to the dialog's dedicated Type 1 button canvas.":"Element order in this list determines its vertical position in the dialog.";
    return `<div class="prop-section"><div class="prop-title"><span>Editing: ${esc(labelForType(e.type).toLowerCase())}</span><span class="role-id">${esc(e.type)}</span></div>${maybeRaw}${fields}</div><div class="prop-section"><div class="prop-title">Dialog placement</div><div class="footer-help">${help}</div></div>`;
  }
  function luaElement(e) {
    if(e.type==="label") return `add_label|${lua(e.size||"small")}|${lua(e.text)}|${lua(e.align||"left")}|`;
    if(e.type==="label_icon") return `add_label_with_icon|${lua(e.size||"small")}|${lua(e.text)}|${lua(e.align||"left")}|${Number(e.icon)||0}|`;
    if(e.type==="textbox") return `add_textbox|${lua(e.text)}|${lua(e.style||"small")}|`;
    if(e.type==="small_text") return `add_smalltext|${lua(e.text)}|`;
    if(e.type==="input") return `add_text_input|${lua(e.name)}|${lua(e.label)}|${lua(e.value)}|${Number(e.width)||120}|`;
    if(e.type==="button") return "";
    if(e.type==="checkbox") return `add_checkbox|${lua(e.name)}|${lua(e.label)}|${e.checked?1:0}|`;
    if(e.type==="dropdown") return `add_dropdown|${lua(e.name)}|${lua(e.label)}|${lua(e.options)}|${Number(e.selected)||0}|`;
    if(e.type==="spacer") return `add_spacer|${lua(e.size||"small")}|`;
    if(e.type==="raw") return String(e.text||"").replace(/\r?\n/g,"\\n");
    return "";
  }
  function generateLua() {
    if(!project.dialogs.length) return "-- Add a dialog to generate Lua.";
    const componentName=d=>`add_ds_buttons_${project.dialogs.indexOf(d)+1}`;
    const quote=value=>`"${lua(value)}"`;
    const bodyFor=d=>{
      const rows=["set_default_color|`o\n"];
      let insertedButtons=false;
      for(const e of d.elements){
        if(e.type==="button"){
          if(!insertedButtons){rows.push(`${componentName(d)}|${d.elements.filter(x=>x.type==="button").map(x=>lua(x.id)).join("|")}|\n`);insertedButtons=true;}
          continue;
        }
        rows.push(`${luaElement(e)}\n`);
      }
      rows.push(`end_dialog|${d.id}|Cancel|Close|\n`);
      return rows.map(row=>`        ${quote(row)},`);
    };
    const lines=["-- Generated by GTPS Dialog Studio for GTPS Cloud Type 1", "-- Button placement uses a registered native dialog component.", "", "@Server", "local dialogBodies = {"];
    for(const d of project.dialogs){lines.push(`    [${quote(d.id)}] = table.concat({`,...bodyFor(d),"    }),");}
    lines.push("}","", "local function showDialog(event, dialogId)", "    local body = dialogBodies[dialogId]", "    if not body then return end", "    gt.player.send_variant(event.owner, event.session, event.member, {", "        name = \"OnDialogRequest\",", "        args = {{type = \"string\", value = body}},", "    })", "end", "");
    if(project.trigger?.type==="command"){
      const entry=project.dialogs.find(d=>d.isEntry)||project.dialogs[0];
      lines.push(`gt.command.register(${quote(String(project.trigger.command||"menu").trim().replace(/^[/]+/,"").toLowerCase())}, function(event)`, `    showDialog(event, ${quote(entry.id)})`, "end)", "");
    } else lines.push("-- Manual trigger selected: call showDialog(event, \"dialog_id\") from a Type 1 server event.", "");
    lines.push("gt.on(\"player.dialog_response\", function(event)");
    for(const d of project.dialogs){
      for(const e of d.elements.filter(x=>x.type==="button")){
        if(e.action==="open_dialog"&&e.target) lines.push(`    if event.dialog_name == ${quote(d.id)} and event.button == ${quote(e.id)} then`, `        showDialog(event, ${quote(e.target)})`, "        return", "    end");
        else if(e.action==="custom") lines.push(`    if event.dialog_name == ${quote(d.id)} and event.button == ${quote(e.id)} then`, "        -- TODO: Add your custom handler here.", "        return", "    end");
      }
    }
    lines.push("end)", "");
    const positionedDialogs=project.dialogs.filter(d=>d.elements.some(e=>e.type==="button"));
    if(positionedDialogs.length){
      lines.push("@Client", "gt.on(\"client.started\", function()", "    local buttonHitbox = assert(gt.asset.texture({path = \"assets/dialog_hitbox.png\"}), \"Upload assets/dialog_hitbox.png to GTPS Cloud Server Assets\")");
      positionedDialogs.forEach((d,index)=>{
      const buttons=d.elements.filter(e=>e.type==="button");
      const name=componentName(d),spec=[];
      buttons.forEach((e,i)=>{
        const x=Number(e.x)||0,y=Number(e.y)||0,w=Number(e.width)||.84,h=Number(e.height)||.16;
        const n=v=>Number(Number(v).toFixed(4)).toString();
        const rgb=Math.max(0,Number(e.color)||0)&0xffffff,rgba=((rgb*256)+255).toString(16).padStart(8,"0");
        const label=String(e.label||"").replace(/`/g,"").replace(/[\r\n]+/g," ");
        spec.push(`            {kind = \"image_button\", texture = buttonHitbox, x = ${n(x)}, y = ${n(y)}, width = ${n(w)}, height = ${n(h)}, button_arg = ${i+1}},`);
        spec.push(`            {kind = \"rect\", x = ${n(x)}, y = ${n(y)}, width = ${n(w)}, height = ${n(h)}, color = 0x${rgba}, press_arg = ${i+1}},`);
        spec.push(`            {kind = \"text\", text = ${quote(label)}, x = ${n(x)+""}, y = ${n(y)+""}, width = ${n(w)}, height = ${n(h)}, align = \"center\", color = 0xffffffff, press_arg = ${i+1}},`);
      });
      lines.push(`    gt.dialog.register(${quote(name)}, {height = 256, design_width = 540, primitives = {`,...spec,"        },", "    })");
      });
      lines.push("end)", "");
    }
    return lines.join("\n");
  }
  function validate() {
    const errors=[]; const warnings=[];
    if(project.trigger?.type==="command"&&!/^[a-z][a-z0-9_]{0,31}$/.test(String(project.trigger.command||"menu").trim().replace(/^\/+/,"").toLowerCase())) errors.push("Type 1 commands must be 1–32 lowercase letters, numbers, or underscores and start with a letter.");
    const dialogIds=new Set();
    project.dialogs.forEach(d=>{
      if(!/^[A-Za-z0-9_]{1,64}$/.test(d.id||"")) errors.push(`Dialog ${d.name} needs a Type 1 ID using 1–64 letters, numbers, or underscores.`);
      else if(dialogIds.has(d.id)) errors.push(`Duplicate dialog ID: ${d.id}`);
      dialogIds.add(d.id);
    });
    const buttonIds=new Set(), inputNames=new Set();
    project.dialogs.forEach(d=>{
      if(d.elements.filter(e=>e.type==="button").length>5) errors.push(`${d.name} can use at most 5 positioned buttons (Type 1 limits each component to 16 primitives).`);
      d.elements.forEach(e=>{
        if(e.type==="button") {
          if(!/^[A-Za-z0-9_.-]{1,64}$/.test(e.id||"")) errors.push(`Button in ${d.name} needs an ID using 1–64 letters, numbers, dots, underscores, or hyphens.`);
          else if(buttonIds.has(e.id)) errors.push(`Duplicate button ID: ${e.id}`);
          buttonIds.add(e.id);
          if(e.action==="open_dialog"&&!project.dialogs.some(x=>x.id===e.target)) errors.push(`Button ${e.id} points to a missing dialog.`);
          const x=Number(e.x),y=Number(e.y),w=Number(e.width),h=Number(e.height);
          if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0||x<0||y<0||x+w>1.0001||y+h>1.0001) errors.push(`Button ${e.id||"(unnamed)"} must fit inside its position canvas.`);
        }
        if(e.type==="input"||e.type==="checkbox"||e.type==="dropdown") {
          if(!/^[A-Za-z0-9_]{1,64}$/.test(e.name||"")||["action","dialog_name"].includes(e.name)) errors.push(`${labelForType(e.type)} in ${d.name} needs a valid Type 1 field name.`);
          else if(inputNames.has(e.name)) warnings.push(`Field name repeated: ${e.name}`);
          inputNames.add(e.name);
        }
        if(e.type==="raw") warnings.push("Raw dialog lines need a manual syntax check.");
      });
    });
    return {errors,warnings};
  }
  function renderLibrary() {
    const filtered=examples.filter(([key,info])=>categoryMatch(key)&&(`${info[0]} ${info[1]}`).toLowerCase().includes(searchText.toLowerCase()));
    return `<div class="panel-head"><div><div class="panel-title"><span class="glyph">▦</span> Dialog elements</div><div class="subtle" style="margin-top:4px">Add building blocks to your dialog</div></div><button class="btn ghost tool-btn" data-open="data" title="Manage preset data">⚙</button></div><div class="left-content"><input class="search" data-search placeholder="Search elements…" value="${esc(searchText)}"><div class="category-row">${categories.map(([name,key])=>`<button class="chip ${category===key?"active":""}" data-category="${key}">${name}</button>`).join("")}</div><div class="element-list">${filtered.map(([key,info])=>`<button class="element-row" data-add="${key}"><span class="element-icon">${info[2]}</span><span><span class="element-name">${info[0]}</span><span class="element-hint">${info[1]}</span></span><span class="add-plus">＋</span></button>`).join("")||'<div class="empty-props">No elements match this search.</div>'}<button class="element-row" data-open="raw"><span class="element-icon">⇧</span><span><span class="element-name">Import raw dialog</span><span class="element-hint">Paste existing dialog syntax</span></span><span class="add-plus">＋</span></button><button class="element-row" data-open="presets"><span class="element-icon">✦</span><span><span class="element-name">Templates</span><span class="element-hint">Start from a ready-made example</span></span><span class="add-plus">＋</span></button></div></div>`;
  }
  function renderEditor() {
    const d=getDialog();
    return `<div class="editor-toolbar"><select class="dialog-select" data-dialog-select>${project.dialogs.map(x=>`<option value="${esc(x.id)}" ${x.id===d?.id?"selected":""}>▣ ${esc(x.name)}</option>`).join("")}</select><button class="btn primary" data-action="new-dialog">＋ New</button><button class="btn gold" data-action="rename-dialog">✎ Rename</button><button class="btn red" data-action="delete-dialog">⌫ Delete</button><span class="toolbar-divider"></span><button class="btn blue" data-action="edit-trigger">⚡ Trigger</button><button class="btn" data-action="test">▶ Test</button><span class="toolbar-spacer"></span><button class="btn tool-btn" data-action="undo" title="Undo">↶</button><button class="btn tool-btn" data-action="redo" title="Redo">↷</button><button class="btn tool-btn" data-action="export" title="Export project">⇩</button><button class="btn tool-btn" data-action="import" title="Import project">⇧</button></div><div class="canvas-wrap">${renderCanvas()}</div><div class="bottom-strip"><span>Entry dialog <strong>${esc((project.dialogs.find(x=>x.isEntry)||project.dialogs[0])?.name||"none")}</strong></span><span>${d?.elements.length||0} elements · <strong>Autosaved locally</strong></span></div>`;
  }
  function renderRight() {
    const check=validate();
    let status=check.errors.length?`<div class="validation error show">${check.errors.map(esc).join("<br>")}</div>`:check.warnings.length?`<div class="validation show">${check.warnings.map(esc).join("<br>")}</div>`:`<div class="validation ok show">✓ No obvious issues found</div>`;
    const assetNotice=project.dialogs.some(d=>d.elements.some(e=>e.type==="button"))?`<div class="notice" style="margin-top:8px">Type 1 client support is required. Upload <code>assets/dialog_hitbox.png</code> to GTPS Cloud Server Assets before activating this package.</div><button class="btn" data-action="download-hitbox" style="width:100%">⇩ Download button hitbox PNG</button>`:"";
    return `<div class="panel-head"><div><div class="panel-title"><span class="glyph">⚙</span> Properties & Lua</div><div class="subtle" style="margin-top:4px">Edit selection or copy generated code</div></div><button class="btn ghost tool-btn" data-open="roles" title="Manage roles and titles">♙</button></div><div class="right-content"><div class="prop-section"><div class="prop-title">Selected element</div>${renderProperties()}</div><div class="code-head"><div class="code-title"><span style="color:var(--green)">‹/›</span> Type 1 Lua package</div><button class="btn violet" data-action="copy">▣ Copy Lua</button></div><textarea class="code-box" readonly spellcheck="false">${esc(generateLua())}</textarea>${status}<div style="display:flex;gap:6px;margin-top:8px"><button class="btn" data-action="code-modal" style="flex:1">↗ Expand code</button><button class="btn" data-action="download-lua" style="flex:1">⇩ .lua</button></div>${assetNotice}</div>`;
  }
  function render() {
    const app=document.getElementById("app");
    app.innerHTML=`<div class="app-shell"><header class="topbar"><div class="brand"><div class="brand-mark">▦</div><div><div class="brand-title">Dialog Studio</div><div class="brand-sub">GTPS Cloud · Type 1 builder</div></div></div><div class="top-project">◈ ${esc(project.projectName||"My Dialog Project")}</div><div class="top-actions"><button class="btn ghost" data-action="project-name">✎ <span class="label">Project</span></button><button class="btn" data-action="json-export">⇩ <span class="label">Export JSON</span></button><button class="btn ghost" data-action="reset">↺ <span class="label">Reset</span></button><span class="save-state"><span class="save-dot"></span> Saved locally</span></div></header><main class="workspace"><section class="panel left-panel ${mobileTab==="elements"?"mobile-active":""}">${renderLibrary()}</section><section class="panel editor-main ${mobileTab==="canvas"?"mobile-active":""}">${renderEditor()}</section><aside class="panel right-panel ${mobileTab==="properties"||mobileTab==="code"?"mobile-active":""}">${renderRight()}</aside></main><nav class="mobile-tabs"><button class="mobile-tab ${mobileTab==="elements"?"active":""}" data-mobile="elements"><span>▦</span>Elements</button><button class="mobile-tab ${mobileTab==="canvas"?"active":""}" data-mobile="canvas"><span>▧</span>Canvas</button><button class="mobile-tab ${mobileTab==="properties"?"active":""}" data-mobile="properties"><span>⚙</span>Props</button><button class="mobile-tab ${mobileTab==="code"?"active":""}" data-mobile="code"><span>‹/›</span>Lua</button></nav><div class="toast"></div>${modalState?renderModal():""}</div>`;
  }
  function renderModal() {
    const m=modalState;
    const box=(title,body,foot="")=>`<div class="modal-backdrop" data-backdrop><section class="modal ${m.type==="code"?"code-modal":""}"><div class="modal-head"><h2>${title}</h2><button class="btn ghost tool-btn" data-modal-close>×</button></div><div class="modal-body">${body}</div>${foot?`<div class="modal-foot">${foot}</div>`:""}</section></div>`;
    if(m.type==="raw") return box("Import dialog syntax",`<div class="notice">Paste a dialog string or Lua block. Recognized lines become editable elements. Unrecognized lines are kept as Raw elements.</div><textarea class="field raw-editor" data-raw-input placeholder="add_label|Hello world|\nadd_spacer|small|\nadd_button|close|Close|noflags|0|"></textarea>`,`<button class="btn" data-modal-close>Cancel</button><button class="btn primary" data-action="parse-raw">Parse into preview</button>`);
    if(m.type==="presets") return box("Choose a template",`<div class="role-list">${[["Simple menu","Title, description and two buttons"],["Input form","Text input, checkbox and submit button"],["Role picker","Dropdown populated with GTPS Cloud roles"],["Gacha editor","Amount inputs and a gold action button"]].map(([title,sub],i)=>`<button class="element-row" data-template="${i}"><span class="element-icon">✦</span><span><span class="element-name">${title}</span><span class="element-hint">${sub}</span></span></button>`).join("")}</div>`);
    if(m.type==="trigger") return box("Entry trigger",`<div class="notice">Choose how a player opens the entry dialog. This generates the corresponding GTPS Cloud callback.</div><div class="field"><label>Trigger type</label><select data-trigger-type><option value="command" ${project.trigger.type==="command"?"selected":""}>Chat command</option><option value="manual" ${project.trigger.type==="manual"?"selected":""}>Manual function only</option></select></div><div class="field"><label>Command name</label><input data-trigger-command value="${esc(project.trigger.command||"menu")}" placeholder="menu"></div><div class="field"><label>Entry dialog</label><select data-trigger-entry>${project.dialogs.map(d=>`<option value="${esc(d.id)}" ${(d.isEntry?"selected":"")}>${esc(d.name)}</option>`).join("")}</select></div>`,`<button class="btn" data-modal-close>Cancel</button><button class="btn primary" data-action="save-trigger">Save trigger</button>`);
    if(m.type==="roles"||m.type==="data") {
      const tab=m.dataTab||"roles"; const q=(m.search||"").toLowerCase();
      const tabs=[["roles","Roles"],["titles","Titles"],["playmods","Playmods"],["punch","Punch IDs"],["colors","Button colors"],["wav","WAV"],["ogg","OGG"],["favorites","★"]];
      const nav=`<div class="category-row">${tabs.map(([id,title])=>`<button class="chip ${tab===id?"active":""}" data-data-tab="${id}">${title}</button>`).join("")}</div><input class="search" data-preset-search placeholder="Search ${tab}…" value="${esc(m.search||"")}">`;
      let body="";
      if(tab==="roles"||tab==="titles") {
        const roleMode=tab==="roles", entries=roleMode?project.roles.concat(project.customRoles):project.titles.concat(project.customTitles);
        const filtered=entries.filter(x=>`${x.id} ${x.name}`.toLowerCase().includes(q));
        body=`<div class="field-row" style="margin-top:10px"><button class="btn blue" data-action="add-${roleMode?"role":"title"}">＋ Add ${roleMode?"role":"title"}</button></div><div class="role-list">${filtered.map(x=>`<div class="role-row"><span class="role-id">${x.id}</span><span class="role-name">${esc(x.name||"(name not set)")}${x.custom||x.id>=20?'<span class="subtle"> · custom</span>':''}</span>${x.custom?`<button class="btn tool-btn" data-edit-data="${roleMode?"role":"title"}:${x.id}">✎</button><button class="btn red tool-btn" data-delete-data="${roleMode?"role":"title"}:${x.id}">×</button>`:`<span class="subtle">built-in</span>`}</div>`).join("")||'<div class="empty-props">No matching entries.</div>'}</div><div class="footer-help" style="margin-top:10px">Custom data is stored in this project; it does not update your GTPS Cloud server.</div>`;
      } else {
        let rows=[];
        if(tab==="playmods") rows=DATA.playmods.map(x=>({name:x.name||"Unnamed entry",value:x.id,sub:`Playmod ID ${x.id}`}));
        if(tab==="punch") rows=DATA.punchIDs.map(([name,id])=>({name,value:id,sub:`Punch ID ${id}`}));
        if(tab==="colors") rows=DATA.colors.map((x,i)=>({name:x.name,value:x.value,sub:`Button color · ${x.value}`,swatch:colorCss(x.value),key:`${i}:${x.value}:${x.name}`}));
        if(tab==="wav") rows=DATA.wav.map(x=>({name:x,value:x,sub:"WAV asset filename"}));
        if(tab==="ogg") rows=DATA.ogg.map(x=>({name:x,value:x,sub:"OGG asset filename"}));
        if(tab==="favorites") rows=project.favorites.map(key=>{
          const [kind,raw]=key.split(":");
          if(kind==="playmods"){const x=DATA.playmods.find(y=>String(y.id)===raw);return x?{name:x.name||"Unnamed entry",value:x.id,sub:`Playmod ID ${x.id}`,key}:{name:raw,value:raw,sub:"Saved favorite",key};}
          if(kind==="punch"){const x=DATA.punchIDs.find(y=>String(y[1])===raw);return x?{name:x[0],value:x[1],sub:`Punch ID ${x[1]}`,key}:{name:raw,value:raw,sub:"Saved favorite",key};}
          if(kind==="colors"){const x=DATA.colors.find(y=>String(y.value)===raw);return x?{name:x.name,value:x.value,sub:`Button color · ${x.value}`,swatch:colorCss(x.value),key}:{name:raw,value:raw,sub:"Saved favorite",key};}
          return {name:raw,value:raw,sub:`${kind} preset`,key};
        }).filter(Boolean);
        rows=rows.filter(x=>`${x.name} ${x.value} ${x.sub}`.toLowerCase().includes(q)).slice(0,180);
        body=`<div class="role-list" style="margin-top:10px">${rows.map(x=>{const key=x.key||`${tab}:${x.value}`;const fav=project.favorites.includes(key);return `<div class="role-row"><span class="role-id" ${x.swatch?`style="border-left:10px solid ${x.swatch}"`:""}>${esc(x.value)}</span><span class="role-name">${esc(x.name)}<span class="subtle" style="display:block">${esc(x.sub)}</span></span><button class="btn tool-btn" data-copy-value="${esc(x.value)}" title="Copy value">▣</button><button class="btn tool-btn ${fav?"gold":""}" data-favorite="${esc(key)}" title="Favorite">${fav?"★":"☆"}</button></div>`;}).join("")||'<div class="empty-props">No matching entries.</div>'}</div><div class="footer-help" style="margin-top:10px">Names and IDs are shown as provided. Unnamed GTPS Cloud entries stay unnamed.</div>`;
      }
      return box("Preset library",`<div class="notice">GTPS Cloud reference lists. Duplicate values and unnamed entries are kept as-is. Search, copy, and favorite presets here.</div>${nav}${body}`);
    }
    if(m.type==="data-form") return box(m.kind==="role"?"Custom role":"Custom title",`<div class="field"><label>${m.kind==="role"?"Role ID":"Title ID"}</label><input data-data-id type="number" value="${esc(m.value?.id??"")}"></div><div class="field"><label>${m.kind==="role"?"Role name":"Title name"}</label><input data-data-name value="${esc(m.value?.name||"")}"></div><div class="footer-help">${m.kind==="title"?"Title IDs 20 and above are treated as custom.":"Use the role ID configured on your server."}</div>`,`<button class="btn" data-modal-close>Cancel</button><button class="btn primary" data-action="save-data">Save</button>`);
    if(m.type==="rename") return box("Rename dialog",`<div class="field"><label>Dialog name / ID</label><input data-rename value="${esc(getDialog().name)}"></div><div class="footer-help">Use a unique ID with letters, numbers, and underscores for generated Lua.</div>`,`<button class="btn" data-modal-close>Cancel</button><button class="btn primary" data-action="save-rename">Save name</button>`);
    if(m.type==="project-name") return box("Project name",`<div class="field"><label>Name</label><input data-project-name value="${esc(project.projectName)}"></div>`,`<button class="btn" data-modal-close>Cancel</button><button class="btn primary" data-action="save-project-name">Save</button>`);
    if(m.type==="code") return box("Generated Lua",`<textarea class="code-box" readonly>${esc(generateLua())}</textarea>`,`<button class="btn" data-modal-close>Close</button><button class="btn violet" data-action="copy">Copy Lua</button>`);
    return "";
  }
  function openModal(type,extra={}) { modalState={type,...extra}; render(); }
  function closeModal() { modalState=null; render(); }
  async function copyLua() {
    try { await navigator.clipboard.writeText(generateLua()); toast("Lua script copied"); }
    catch { const ta=document.createElement("textarea"); ta.value=generateLua(); document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast("Lua script copied"); }
  }
  function exportJSON() {
    const blob=new Blob([JSON.stringify(project,null,2)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`${(project.projectName||"dialog-project").replace(/[^a-z0-9-_]+/gi,"-")}.json`; a.click(); URL.revokeObjectURL(a.href); toast("Project JSON exported");
  }
  function downloadLua() {
    const blob=new Blob([generateLua()],{type:"text/plain"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`${getDialog()?.name||"dialogs"}.lua`; a.click(); URL.revokeObjectURL(a.href); toast("Lua file downloaded");
  }
  async function downloadHitbox() {
    try { const response=await fetch("assets/dialog_hitbox.png"); if(!response.ok)throw new Error("missing asset"); const blob=await response.blob(); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="dialog_hitbox.png"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); toast("Button hitbox PNG downloaded"); }
    catch { toast("Host this project over HTTP to download the button asset"); }
  }
  function importProject(file) {
    const reader=new FileReader(); reader.onload=()=>{ try { const next=JSON.parse(reader.result); if(!Array.isArray(next.dialogs)) throw new Error("Invalid project file"); project=next; project.dialogs.forEach(d=>{let n=0;d.elements.forEach(e=>{if(e.type==="button"){if(e.x==null||e.y==null||e.width==null||e.height==null)placeButtonOnGrid(e,n);n++;}});}); activeDialogId=project.dialogs[0]?.id; selectedUid=getDialog()?.elements[0]?.uid||null; save(); render(); toast("Project imported"); } catch(e){ toast("Could not import JSON project"); } }; reader.readAsText(file);
  }
  function parseRawText(text) {
    const lines=text.replace(/\\n/g,"\n").split(/\r?\n/).filter(s=>s.trim());
    const result=[];
    for(const line of lines) {
      const parts=line.split("|"); const command=parts[0]; let e=null;
      if(command==="add_label") e={...newElement("label"),size:parts[1]||"small",text:parts[2]||"",align:parts[3]||"left"};
      else if(command==="add_label_with_icon") e={...newElement("label_icon"),size:parts[1]||"small",text:parts[2]||"",align:parts[3]||"left",icon:Number(parts[4])||0};
      else if(command==="add_textbox") e={...newElement("textbox"),text:parts[1]||"",style:parts[2]||"small"};
      else if(command==="add_smalltext") e={...newElement("small_text"),text:parts[1]||""};
      else if(command==="add_text_input") e={...newElement("input"),name:parts[1]||"",label:parts[2]||"",value:parts[3]||"",width:Number(parts[4])||120,inputType:parts[5]||"text"};
      else if(command==="add_button") e={...newElement("button"),id:parts[1]||"",label:parts[2]||"",color:Number(parts[5])||16766720};
      else if(command==="add_spacer") e={...newElement("spacer"),size:parts[1]||"small"};
      else e={...newElement("raw"),text:line};
      result.push(e);
    }
    let buttonIndex=getDialog().elements.filter(e=>e.type==="button").length;
    result.forEach(e=>{if(e.type==="button")placeButtonOnGrid(e,buttonIndex++);});
    mutate(()=>{getDialog().elements.push(...result)}); selectedUid=result[0]?.uid||selectedUid; modalState=null; render(); toast(`${result.length} lines added to preview`);
  }
  function addDialog() {
    const name=prompt("New dialog ID",`dialog_${project.dialogs.length+1}`); if(!name) return;
    const id=name.trim().replace(/\s+/g,"_"); if(project.dialogs.some(d=>d.id===id)) return toast("Dialog ID already exists");
    const d={id,name:id,isEntry:project.dialogs.length===0,elements:[]}; mutate(()=>project.dialogs.push(d)); activeDialogId=id; selectedUid=null; render();
  }
  function template(index) {
    const defs=[
      [newElement("label_icon"),newElement("textbox"),newElement("spacer"),newElement("button"),newElement("button")],
      [newElement("label"),newElement("input"),newElement("checkbox"),newElement("button")],
      [newElement("label"),newElement("dropdown"),newElement("button")],
      [newElement("label_icon"),newElement("textbox"),newElement("input"),newElement("input"),newElement("button")]
    ][index]||[];
    if(index===0){defs[0].text="Welcome";defs[1].text="Choose an option below.";defs[3].label="Open settings";defs[3].action="open_dialog";defs[4].label="Close";defs[4].id="close";}
    if(index===3){defs[0].text="Gacha Editor";defs[0].icon=836;defs[1].text="Edit your gacha settings here.";defs[2].label="Amount";defs[3].label="Amount";defs[4].label="Save";}
    if(index===2){defs[1].options=project.roles.concat(project.customRoles).map(r=>r.name).join(",");defs[1].label="Select role";}
    const usedButtons=new Set(), usedFields=new Set();
    let buttonIndex=0;
    defs.forEach(el=>{
      if(el.type==="button"){const base=el.id||"button";let id=base,n=2;while(usedButtons.has(id))id=`${base}_${n++}`;el.id=id;usedButtons.add(id);placeButtonOnGrid(el,buttonIndex++);}
      if(["input","checkbox","dropdown"].includes(el.type)){const base=el.name||"field";let name=base,n=2;while(usedFields.has(name))name=`${base}_${n++}`;el.name=name;usedFields.add(name);}
    });
    if(index===0&&defs[3])defs[3].action="close";
    const d=getDialog(); mutate(()=>{d.elements=defs}); selectedUid=defs[0]?.uid||null; modalState=null; render(); toast("Template applied");
  }
  function saveData() {
    const id=Number(document.querySelector("[data-data-id]")?.value), name=document.querySelector("[data-data-name]")?.value.trim();
    if(!Number.isFinite(id)||!name) return toast("Enter a valid ID and name");
    const kind=modalState.kind, collection=kind==="role"?project.customRoles:project.customTitles, other=kind==="role"?project.roles.concat(project.customRoles):project.titles.concat(project.customTitles);
    if(other.some(x=>Number(x.id)===id&&Number(x.id)!==Number(modalState.value?.id))) return toast("That ID already exists");
    if(modalState.value) { const found=collection.find(x=>Number(x.id)===Number(modalState.value.id)); if(found){found.id=id;found.name=name;} }
    else collection.push({id,name,custom:true});
    save(); modalState={type:"roles"}; render();
  }
  function act(name) {
    if(name==="new-dialog") return addDialog();
    if(name==="reset") { if(!confirm("Reset the project to the starter dialog? Custom data and dialogs will be removed from this browser."))return; project=initialProject();activeDialogId=project.dialogs[0].id;selectedUid=project.dialogs[0].elements[0]?.uid||null;undoStack=[];redoStack=[];save();render();toast("Project reset to starter dialog");return; }
    if(name==="rename-dialog") return openModal("rename");
    if(name==="delete-dialog") { if(project.dialogs.length<2) return toast("Keep at least one dialog in the project"); if(!confirm(`Delete dialog ${getDialog().name}?`)) return; mutate(()=>project.dialogs=project.dialogs.filter(d=>d.id!==activeDialogId)); activeDialogId=project.dialogs[0].id; selectedUid=getDialog().elements[0]?.uid||null; return render(); }
    if(name==="edit-trigger") return openModal("trigger");
    if(name==="test") { testMode=!testMode; render(); toast(testMode?"Preview test mode enabled":"Preview test mode ended"); return; }
    if(name==="undo") return undo(); if(name==="redo") return redo();
    if(name==="copy") return copyLua(); if(name==="export"||name==="json-export") return exportJSON();
    if(name==="import") return document.getElementById("import-file").click();
    if(name==="download-lua") return downloadLua(); if(name==="download-hitbox") return downloadHitbox(); if(name==="code-modal") return openModal("code");
    if(name==="project-name") return openModal("project-name");
    if(name==="parse-raw") return parseRawText(document.querySelector("[data-raw-input]")?.value||"");
    if(name==="save-trigger") {
      project.trigger.type=document.querySelector("[data-trigger-type]")?.value||"command";
      project.trigger.command=(document.querySelector("[data-trigger-command]")?.value||"menu").trim().replace(/^\/+/,"").toLowerCase()||"menu";
      const target=document.querySelector("[data-trigger-entry]")?.value; project.dialogs.forEach(d=>d.isEntry=d.id===target);
      save(); closeModal(); return;
    }
    if(name==="save-data") return saveData();
    if(name==="add-role") return openModal("data-form",{kind:"role"});
    if(name==="add-title") return openModal("data-form",{kind:"title"});
    if(name==="save-rename") { const name=document.querySelector("[data-rename]")?.value.trim(); if(!name)return toast("Enter a name"); const id=name.replace(/\s+/g,"_"); if(project.dialogs.some(d=>d.id===id&&d!==getDialog()))return toast("Dialog ID already exists"); mutate(()=>{getDialog().name=id;getDialog().id=id}); activeDialogId=id; closeModal(); return; }
    if(name==="save-project-name") { project.projectName=document.querySelector("[data-project-name]")?.value.trim()||"My Dialog Project"; save(); closeModal(); return; }
  }
  document.addEventListener("click",ev=>{
    const target=ev.target.closest("button,[data-select]"); if(!target)return;
    if(suppressButtonClick && target.hasAttribute("data-positioned-button")){suppressButtonClick=false;ev.preventDefault();ev.stopPropagation();return;}
    if(target.dataset.category){category=target.dataset.category;render();return;}
    if(target.dataset.add){addElement(target.dataset.add);return;}
    if(target.dataset.select){selectedUid=target.dataset.select;render();return;}
    if(target.dataset.move){moveElement(target.dataset.uid,Number(target.dataset.move));return;}
    if(target.dataset.delete){deleteElement(target.dataset.delete);return;}
    if(target.dataset.open){openModal(target.dataset.open);return;}
    if(target.dataset.mobile){mobileTab=target.dataset.mobile;render();if(mobileTab==="code")setTimeout(()=>document.querySelector(".code-head")?.scrollIntoView({behavior:"smooth",block:"start"}),30);return;}
    if(target.dataset.action){act(target.dataset.action);return;}
    if(target.dataset.dataTab){modalState.dataTab=target.dataset.dataTab;modalState.search="";render();return;}
    if(target.dataset.copyValue!==undefined){navigator.clipboard?.writeText(target.dataset.copyValue).then(()=>toast("Preset value copied")).catch(()=>toast("Could not copy value"));return;}
    if(target.dataset.favorite){const key=target.dataset.favorite;project.favorites.includes(key)?project.favorites=project.favorites.filter(x=>x!==key):project.favorites.push(key);save();render();return;}
    if(target.dataset.template!=null){template(Number(target.dataset.template));return;}
    if(target.dataset.color!=null){const e=getElement(); if(e?.type==="button"){e.color=DATA.colors[Number(target.dataset.color)].value;save();render();}return;}
    if(target.dataset.modalClose!==undefined){closeModal();return;}
    if(target.dataset.editData){const [kind,id]=target.dataset.editData.split(":");const list=kind==="role"?project.customRoles:project.customTitles;const value=list.find(x=>Number(x.id)===Number(id));if(value)openModal("data-form",{kind,value});return;}
    if(target.dataset.deleteData){const [kind,id]=target.dataset.deleteData.split(":");if(!confirm(`Delete custom ${kind} ${id}?`))return;const list=kind==="role"?project.customRoles:project.customTitles;kind==="role"?project.customRoles=list.filter(x=>Number(x.id)!==Number(id)):project.customTitles=list.filter(x=>Number(x.id)!==Number(id));save();render();return;}
    if(target.dataset.testButton){
      if(testMode){
        const id=target.dataset.testButton;
        const button=getDialog()?.elements.find(e=>e.type==="button"&&e.id===id);
        if(button?.action==="open_dialog"&&button.target){activeDialogId=button.target;selectedUid=getDialog().elements[0]?.uid||null;render();toast(`Opened ${getDialog().name} in preview`);}
        else toast(`Preview action: ${id}`);
      }
      return;
    }
  });
  document.addEventListener("pointerdown", ev => {
    const button=ev.target.closest("[data-positioned-button]");
    if(!button||testMode||ev.button!==0)return;
    const stage=button.closest("[data-button-stage]"); if(!stage)return;
    const rect=stage.getBoundingClientRect(), buttonRect=button.getBoundingClientRect();
    const item=getDialog()?.elements.find(e=>e.uid===button.dataset.positionedButton); if(!item)return;
    selectedUid=item.uid;
    document.querySelectorAll("[data-positioned-button]").forEach(el=>{const on=el.dataset.positionedButton===selectedUid;el.classList.toggle("selected",on);el.closest(".positioned-button-wrap")?.classList.toggle("selected",on);});
    buttonDrag={uid:item.uid,pointerId:ev.pointerId,stage,rect,offsetX:ev.clientX-buttonRect.left,offsetY:ev.clientY-buttonRect.top,startX:ev.clientX,startY:ev.clientY,x:Number(item.x)||0,y:Number(item.y)||0,moved:false};
    button.setPointerCapture?.(ev.pointerId); ev.preventDefault();
  });
  document.addEventListener("pointermove", ev => {
    if(!buttonDrag||ev.pointerId!==buttonDrag.pointerId)return;
    const item=getDialog()?.elements.find(e=>e.uid===buttonDrag.uid); if(!item)return;
    if(Math.hypot(ev.clientX-buttonDrag.startX,ev.clientY-buttonDrag.startY)>5)buttonDrag.moved=true;
    const maxX=Math.max(0,1-(Number(item.width)||.84)),maxY=Math.max(0,1-(Number(item.height)||.16));
    const gridSize=20*getNativePreviewScale(); // Match the native design grid after responsive scaling.
    const rawX=(ev.clientX-buttonDrag.rect.left-buttonDrag.offsetX);
    const rawY=(ev.clientY-buttonDrag.rect.top-buttonDrag.offsetY);
    const snappedX=Math.round(rawX/gridSize)*gridSize;
    const snappedY=Math.round(rawY/gridSize)*gridSize;
    buttonDrag.x=Math.max(0,Math.min(maxX,snappedX/buttonDrag.rect.width));
    buttonDrag.y=Math.max(0,Math.min(maxY,snappedY/buttonDrag.rect.height));
    const button=document.querySelector(`[data-positioned-button="${CSS.escape(item.uid)}"]`);
    if(button){const wrap=button.closest(".positioned-button-wrap");if(wrap){wrap.style.left=`${buttonDrag.x*100}%`;wrap.style.top=`${buttonDrag.y*100}%`;}button.classList.add("dragging");}
  });
  const finishPositionedButtonDrag = ev => {
    if(!buttonDrag||(ev&&ev.pointerId!==buttonDrag.pointerId))return;
    const drag=buttonDrag;buttonDrag=null;
    if(drag.moved){
      suppressButtonClick=true;
      const item=getDialog()?.elements.find(e=>e.uid===drag.uid);
      if(item)mutate(()=>{item.x=drag.x;item.y=drag.y;});
      setTimeout(()=>{suppressButtonClick=false;},250);
    }else render();
  };
  document.addEventListener("pointerup",finishPositionedButtonDrag);
  document.addEventListener("pointercancel",finishPositionedButtonDrag);
  document.addEventListener("input",ev=>{
    if(ev.target.matches("[data-search]")){searchText=ev.target.value;const pos=ev.target.selectionStart;render();const input=document.querySelector("[data-search]");input?.focus();input?.setSelectionRange(pos,pos);return;}
    if(ev.target.matches("[data-preset-search]")){modalState.search=ev.target.value;const pos=ev.target.selectionStart;render();const input=document.querySelector("[data-preset-search]");input?.focus();input?.setSelectionRange(pos,pos);return;}
    if(ev.target.matches("[data-position-prop]")){const e=getElement();if(!e||e.type!=="button")return;const key=ev.target.dataset.positionProp;let value=Math.max(0,Math.min(100,Number(ev.target.value)||0))/100;e[key]=value;e.x=Math.min(e.x,1-e.width);e.y=Math.min(e.y,1-e.height);e.width=Math.min(e.width,1-e.x);e.height=Math.min(e.height,1-e.y);save();refreshLiveParts();return;}
    const key=ev.target.dataset.prop;
    if(key){const e=getElement();if(!e)return;const value=ev.target.type==="checkbox"?ev.target.checked:ev.target.type==="number"?Number(ev.target.value):ev.target.value;e[key]=value;save();refreshLiveParts();return;}
  });
  document.addEventListener("change",ev=>{
    if(ev.target.matches("[data-dialog-select]")){activeDialogId=ev.target.value;selectedUid=getDialog()?.elements[0]?.uid||null;render();return;}
    if(ev.target.matches("[data-color-select]")){const e=getElement();if(e){e.color=Number(ev.target.value);save();render();}return;}
    if(ev.target.matches("[data-prop]")){const e=getElement();if(!e)return;e[ev.target.dataset.prop]=ev.target.type==="checkbox"?ev.target.checked:ev.target.type==="number"?Number(ev.target.value):ev.target.value;save();render();return;}
  });
  document.addEventListener("dblclick",ev=>{const e=ev.target.closest("[data-test-button]");if(e){toast(`Test action: ${e.dataset.testButton}`)}});
  document.addEventListener("change",ev=>{if(ev.target.id==="import-file"&&ev.target.files?.[0]){const file=ev.target.files[0];if(file.name.endsWith(".json"))importProject(file);else file.text().then(parseRawText);ev.target.value="";}});
  document.addEventListener("click",ev=>{if(ev.target.matches("[data-backdrop]"))closeModal();});
  document.addEventListener("keydown",ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="z"){ev.preventDefault();ev.shiftKey?redo():undo();} if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==="y"){ev.preventDefault();redo();} if(ev.key==="Escape"&&modalState)closeModal();});
  function refreshLiveParts() {
    const d=getDialog(); const content=document.querySelector(".dialog-content");
    if(content&&d) content.innerHTML=renderDialogElements(d);
    const code=document.querySelector(".code-box"); if(code&&!modalState) code.value=generateLua();
    const check=validate(); const status=document.querySelector(".validation");
    if(status){status.className=`validation show ${check.errors.length?"error":check.warnings.length?"":"ok"}`;status.innerHTML=check.errors.length?check.errors.map(esc).join("<br>"):check.warnings.length?check.warnings.map(esc).join("<br>"):"✓ No obvious issues found";}
  }
  render(); save();
})();
