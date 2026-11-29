# GTPS Dialog Studio

Browser-based visual builder for Growtopia / GTPS Cloud dialog strings and Lua snippets.

## Run locally

This is a static app with no npm dependencies. From this folder, run:

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

You can also open `index.html` directly, though serving the folder locally is more reliable for file import/export behavior.

## Included

- Visual dialog canvas with text, item labels, textboxes, inputs, buttons, checkboxes, dropdowns, spacers, and raw syntax lines
- Multiple dialogs, entry trigger, templates, test preview, and button drag-and-drop placement in the preview
- Lua generation, copy, and `.lua` download
- Raw dialog string import; unrecognized rows stay as raw lines
- Dialog/button/input validation
- Built-in reference data for roles, titles, colors, Playmods, Punch IDs, WAV, and OGG names, plus editable custom roles/titles
- Browser autosave and JSON project import/export

## Notes about generated Lua

The generator uses the documented GTPS Cloud APIs `Player:onDialogRequest(message, delay, callback)`, `onPlayerCommandCallback`, and `onPlayerDialogCallback`. The documentation names the dialog callback parameter `dialogName`, but does not specify a payload shape for submitted input values. Therefore, the generator can create display code and basic dialog/button routing, while input-value handling or server-specific custom actions may need adjustment for your GTPS Cloud build. Validate the exported script on a test world/server before production use.

Reference: <https://dash.gtps.cloud/docs/type0>

## Deploy to Vercel

The folder is a static site and can be imported as a Vercel project with no build command and no output directory. This prototype has not been deployed.

## GTPS Cloud Lua API docs

The complete reference and script recipes are in [`docs/`](docs/):

1. [Player, callbacks, global functions, and World](docs/01-PLAYER-CALLBACKS-GLOBALS-WORLD.md)
2. [Classes, utilities, and Discord API](docs/02-CLASSES-UTILITIES-DISCORD.md)
3. [Roles, titles, assets, Playmods, and button colors](docs/03-ADDITIONAL-REFERENCE.md)
4. [Lua script examples](docs/04-LUA-SCRIPT-EXAMPLES.md)

The reference is based on [GTPS Cloud Original Lua Docs](https://dash.gtps.cloud/docs/type0). Check signatures and behavior against the live docs and your server build before using scripts in production.
