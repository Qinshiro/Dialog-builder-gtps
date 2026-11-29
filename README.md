# GTPS Dialog Studio

Browser-based visual builder for Growtopia / GTPS Cloud Type 1 dialogs and Lua snippets.

## Run locally

This is a static app with no npm dependencies. From this folder, run:

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

You can also open `index.html` directly, though serving the folder locally is more reliable for file import/export behavior.

## Included

- Visual dialog canvas with text, item labels, textboxes, inputs, freely positioned buttons, checkboxes, dropdowns, spacers, and raw syntax lines
- Preview uses the Type 1 button canvas size (540 × 256) and scales proportionally on mobile; buttons snap to its visible 20 px grid when dragged; touch phones retain the mobile tabs even when the browser requests Desktop site
- Type 1 server/client package generation with button IDs routed through native dialog responses
- Lua generation, copy, and `.lua` download
- Raw dialog string import; unrecognized rows stay as raw lines
- Dialog/button/input validation
- Built-in reference data for roles, titles, colors, Playmods, Punch IDs, WAV, and OGG names, plus editable custom roles/titles
- Browser autosave and JSON project import/export

## Notes about generated Lua

The generator creates one Type 1 Lua package with `@Server` and `@Client` sections. The server sends ordinary native dialogs and handles `player.dialog_response`; a registered Type 1 dialog component renders and routes up to five freely positioned buttons per dialog. Button positions are normalized to the dialog component row.

### Required button image asset

For dialogs that contain positioned buttons, download [assets/dialog_hitbox.png](assets/dialog_hitbox.png) and upload it to GTPS Cloud **Server Assets** at the exact path `assets/dialog_hitbox.png`. The client script loads it when it starts. The image is a transparent hitbox; the dialog component draws each button's color and label over it. Activate this script on a Type 1 server with client Lua support.

The generated script uses the documented `gt.dialog.register`, `gt.asset.texture`, `gt.command.register`, `gt.player.send_variant`, and `player.dialog_response` APIs. Input values and custom button handlers still need server-side validation/implementation as appropriate for your project.

Type 1 references: [Lua-defined native dialog components](https://dash.gtps.cloud/docs/type1/reference/client/lua-client-dialog-api), [player variants and dialog replies](https://dash.gtps.cloud/docs/type1/reference/server/lua-variant-dialog-api), and [server commands](https://dash.gtps.cloud/docs/type1/reference/server/lua-command-api).

## Deploy to Vercel

The folder is a static site and can be imported as a Vercel project with no build command and no output directory. This prototype has not been deployed.

## GTPS Cloud Lua API docs

The complete reference and script recipes are in [`docs/`](docs/):

1. [Player, callbacks, global functions, and World](docs/01-PLAYER-CALLBACKS-GLOBALS-WORLD.md)
2. [Classes, utilities, and Discord API](docs/02-CLASSES-UTILITIES-DISCORD.md)
3. [Roles, titles, assets, Playmods, and button colors](docs/03-ADDITIONAL-REFERENCE.md)
4. [Lua script examples](docs/04-LUA-SCRIPT-EXAMPLES.md)

The bundled `docs/` pages remain the original Type 0 API reference. The visual builder now generates Type 1 packages; check the Type 1 references above and confirm your server has Type 1 client support before using generated scripts.
