# GTPS Cloud Lua API — Part 4: Script Examples

This file collects small recipes for the API documented in [Part 1](01-PLAYER-CALLBACKS-GLOBALS-WORLD.md), [Part 2](02-CLASSES-UTILITIES-DISCORD.md), and [Part 3](03-ADDITIONAL-REFERENCE.md). Examples use the names and signatures in the GTPS Cloud reference. Check the target server build and test scripts in a private/test world before enabling actions that change player or world data.

> **Callback note:** GTPS Cloud documents `onPlayerDialogCallback(function(world, player, dialogName))`, but does not describe the exact payload meaning for every dialog control or how form values are exposed. The dialog example below logs the documented value; adapt button and input routing after verifying the callback payload on your server.

## 1. Command entry point and player information

Register a Lua command and display basic player data. The command callback may present the command with or without a slash depending on the build, so the example accepts both forms.

```lua
registerLuaCommand({
    command = "profiledemo",
    roleRequired = 0,
    description = "Show a small player profile"
})

onPlayerCommandCallback(function(world, player, command)
    if command == "/profiledemo" or command == "profiledemo" then
        local message = "Name: " .. player:getName()
            .. " | Level: " .. tostring(player:getLevel())
            .. " | Gems: " .. tostring(player:getGems())
        player:onConsoleMessage(message)
    end
end)
```

## 2. Enter-world event, sound, and role check

```lua
onPlayerEnterWorldCallback(function(world, player)
    player:playAudio("success.wav")

    if player:hasRole(Roles.ROLE_VIP) then
        world:sendPlayerMessage(player, "Welcome back, VIP!")
    end
end)
```

`Roles` and the sound names are listed in Part 3. Replace the sound with a filename from that reference.

## 3. Construct and show a dialog

Dialog controls are assembled as newline-terminated Growtopia dialog rows. This example displays a small form and a close button; it does not assume a form-value payload.

```lua
local function showDemoDialog(world, player)
    local rows = {
        "set_default_color|`o\n",
        "add_label_with_icon|big|Profile Demo|left|836|\n",
        "add_spacer|small|\n",
        "add_textbox|This dialog was built with Lua.|small|\n",
        "add_text_input|nickname|Nickname|Player|120|text|\n",
        "add_button|save_profile|Save|noflags|0|65280|\n",
        "end_dialog|profile_demo|Cancel|Close\n"
    }
    player:onDialogRequest(table.concat(rows))
end

onPlayerCommandCallback(function(world, player, command)
    if command == "/profiledemo" or command == "profiledemo" then
        showDemoDialog(world, player)
    end
end)

onPlayerDialogCallback(function(world, player, dialogName)
    print("Dialog callback received:", dialogName, "from", player:getName())
    -- Match this value to a button/close action only after checking its
    -- exact value in the target GTPS Cloud build.
end)
```

See Part 1 for `Player:onDialogRequest` and the documented callback signature. Button color codes and dialog row syntax are reference values, not CSS colors.

## 4. Inspect a world, tile, and item

This safe read-only example uses the current callback world and checks that a tile and item exist before reading their data.

```lua
onPlayerCommandCallback(function(world, player, command)
    if command ~= "/tileinfo" and command ~= "tileinfo" then return end

    local tile = world:getTile(player:getBlockPosX(), player:getBlockPosY())
    if not tile then
        player:onConsoleMessage("No tile found at your position.")
        return
    end

    local foregroundID = tile:getTileForeground()
    local item = getItem(foregroundID)
    local itemName = item and item:getName() or "Unknown item"

    player:onConsoleMessage(
        "Tile foreground: " .. tostring(foregroundID) .. " (" .. itemName .. ")"
    )
end)
```

## 5. World/player iteration and item drop

This example reports the number of players and illustrates a guarded item drop. Pick an item ID appropriate for your test server.

```lua
onPlayerCommandCallback(function(world, player, command)
    if command ~= "/worlddemo" and command ~= "worlddemo" then return end

    player:onConsoleMessage(
        "World " .. world:getName()
            .. " has " .. tostring(world:getPlayersCount()) .. " player(s)."
    )

    -- Example mutation: grant one test item at the player's tile position.
    -- Keep this behind an appropriate permission check on a live server.
    if player:hasRole(Roles.ROLE_ADMIN) then
        local drop = world:spawnItem(
            player:getBlockPosX(), player:getBlockPosY(), 2, 1, 1
        )
        if drop then
            player:onConsoleMessage("Test item spawned.")
        end
    end
end)
```

## 6. Persistent file and timer

The storage helpers use the server's Lua storage area. Treat paths as data owned by your script and avoid writing user-supplied paths.

```lua
local savePath = "luaData/dialog-studio-demo.txt"

local function saveVisit(player)
    local oldValue = "0"
    if file:exists(savePath) then
        oldValue = file:read(savePath) or "0"
    end

    local visits = (tonumber(oldValue) or 0) + 1
    file:write(savePath, tostring(visits))
    player:onConsoleMessage("Saved visit count: " .. tostring(visits))
end

local function delayedMessage(playerName)
    print("Delayed task completed for", playerName)
end

onPlayerCommandCallback(function(world, player, command)
    if command == "/savedemo" or command == "savedemo" then
        saveVisit(player)
        timer:setTimeout(2, delayedMessage, player:getName())
    end
end)
```

For repeating timers, use `timer:setInterval(seconds, callback, ...)` and cancel the returned ID with `timer:clear(id)` when appropriate.

## 7. HTTP request pattern

The HTTP helpers are asynchronous and must be called inside a coroutine. The example uses a public placeholder endpoint; replace it with a service you control and handle failures/status codes before trusting the response.

```lua
local function fetchStatus(player)
    coroutine.wrap(function()
        local body, statusCode = http:get("https://example.com/status", {
            ["Accept"] = "application/json"
        })

        if statusCode == 200 then
            player:onConsoleMessage("Request completed: " .. tostring(body))
        else
            player:onConsoleMessage(
                "Request failed (" .. tostring(statusCode) .. "): " .. tostring(body)
            )
        end
    end)()
end
```

The API reference says outbound HTTP blocks local/private IPs and is rate-limited. Do not put private tokens or server secrets in script output or public URLs.

## 8. SQLite query pattern

Use parameter-safe SQL practices where available in your environment. This API documents a single-statement `query(sql)` call; it does not document prepared-statement bindings, so do not concatenate untrusted player input into SQL.

```lua
local db, openError = sqlite:open("luaData/dialog-studio-demo.db")
if not db then
    print("Database open failed:", openError)
    return
end

local result, detail = db:query([[CREATE TABLE IF NOT EXISTS visits (
    player_name TEXT PRIMARY KEY,
    visit_count INTEGER NOT NULL
)]])

if result == nil then
    print("Database query failed:", detail)
else
    print("Visits table is ready.")
end
db:close()
```

Check the return contract in Part 2: `SqliteDB:query` returns rows for `SELECT`, `(true, lastInsertRowID)` for other statements, or `(nil, message)` on errors.

## 9. Discord message callback

The built-in Discord API is distinct from an external Discord.js bot. This small example responds to a configured message callback.

```lua
onDiscordMessageCreateCallback(function(event)
    if event:isBot() then return end

    local content = event:getContent()
    if content == "!lua-ping" then
        event:reply("Pong from the GTPS Cloud Lua Discord API.")
    end
end)
```

Button, slash-command, and modal callbacks have their own event classes and payload methods. See Part 2 before building components or handling form values.

## 10. Roles, titles, playmods, and date helper

```lua
local FormatDate = require("FormatDate")

onPlayerCommandCallback(function(world, player, command)
    if command ~= "/refdemo" and command ~= "refdemo" then return end

    local dateText = FormatDate.buildchecktime("full", "ID")
    local hasVIP = player:hasRole(Roles.ROLE_VIP)
    local hasOwnerTitle = player:hasTitle(Titles.OWNER)

    player:onConsoleMessage(
        tostring(dateText)
            .. " | VIP: " .. tostring(hasVIP)
            .. " | Owner title: " .. tostring(hasOwnerTitle)
    )

end)
```

The `FormatDate` module source (save it as `FormatDate.lua` if your server resolves modules by filename), built-in role/title constants, and reference IDs are in Part 3. Custom titles, including ID `20` and higher, depend on the server configuration; confirm IDs on your own server. `Player:addMod(modID, value)` is documented in Part 1; verify what `value` represents for the selected playmod before using it.

## 11. API family coverage

The complete signature index and documented parameters/return types are in Parts 1–3. They cover Player, World, callbacks, global functions, Tile, Item, Drop, Guild, IOTM, ShopItem, InventoryItem, subscriptions, autofarm, effects, Discord events/bot, graphics and rendering, HTTP, filesystem, timers, SQLite, bit operations, OS time, role/title IDs, audio assets, punch IDs, Playmods, and button colors.
