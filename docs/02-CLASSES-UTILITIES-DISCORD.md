# GTPSCloud Lua API - Part 2: Utilities, Item/Tile/Guild classes, Discord, and other classes

**How to read this file:** every entry is `### signature`, then a one-line description, then `Params` (in call order) and `Returns`.
`Class:method()` is called on an object of that class (e.g. `player:getName()`); names without a prefix are global functions; `timer.xxx`, `DiscordBot.xxx` style entries are called as written.
Only functions listed here exist. If something is not in the Quick Index, it is not in the GTPSCloud API.

## Contents

- **Utilities** (24 entries)
- **Item** (50 entries)
- **Tile** (13 entries)
- **InventoryItem** (2 entries)
- **GrowtopiaBot** (9 entries)
- **Drop** (6 entries)
- **ShopItem** (17 entries)
- **Guild** (17 entries)
- **IOTM** (3 entries)
- **dir** (3 entries)
- **file** (4 entries)
- **http** (2 entries)
- **Texture** (2 entries)
- **Sprite** (5 entries)
- **Font** (2 entries)
- **bit** (8 entries)
- **os** (1 entries)
- **sqlite** (1 entries)
- **SqliteDB** (2 entries)
- **timer** (3 entries)
- **ActiveEffects** (5 entries)
- **RenderTexture** (11 entries)
- **DiscordSlashCommandEvent** (11 entries)
- **DiscordMessageCreateEvent** (10 entries)
- **PlayerSubscription** (5 entries)
- **DiscordFormSubmitEvent** (10 entries)
- **DiscordButtonClickEvent** (10 entries)
- **PlayerAutofarm** (10 entries)
- **DiscordBot** (17 entries)

## Quick Index (names only; the full details are below)

**Utilities:** `timer.setTimeout`, `timer.setInterval`, `timer.clear`, `http.get`, `http.post`, `file.read`, `file.write`, `file.exists`, `file.delete`, `dir.create`, `dir.exists`, `dir.delete`, `db.open`, `LuaDB:query`, `LuaDB:close`, `bit.band`, `bit.bor`, `bit.bxor`, `bit.bnot`, `bit.lshift`, `bit.rshift`, `bit.arshift`, `bit.mod`, `require`

**Item:** `Item:getPlaymods`, `Item:getName`, `Item:setName`, `Item:getDescription`, `Item:getID`, `Item:getPrice`, `Item:setPrice`, `Item:isObtainable`, `Item:getInfo`, `Item:getActionType`, `Item:getRarity`, `Item:getGems`, `Item:getXP`, `Item:getGrowTime`, `Item:getCategoryType`, `Item:getEditableType`, `Item:setCategoryType`, `Item:setEditableType`, `Item:setGrowTime`, `Item:setActionType`, `Item:setDescription`, `Item:getTexture`, `Item:getTextureHash`, `Item:setTextureHash`, `Item:getTextureX`, `Item:getTextureY`, `Item:setTexture`, `Item:setTextureX`, `Item:setTextureY`, `Item:getClothingType`, `Item:setClothingType`, `Item:getPricedRarity`, `Item:getEffects`, `Item:setEffects`, `Item:deleteEffects`, `Item:getObtainability`, `Item:getMachineCap`, `Item:setMachineCap`, `Item:removeMachineCap`, `Item:getFarmability`, `Item:setFarmability`, `Item:getMaxFruitDropCount`, `Item:getMinFruitDropCount`, `Item:getSpreadType`, `Item:setSpreadType`, `Item:getCollisionType`, `Item:setCollisionType`, `Item:getKindType`, `Item:setKindType`, `Item:getChi`

**Tile:** `Tile:getTileID`, `Tile:getTileItem`, `Tile:getLastPunched`, `Tile:getPosX`, `Tile:getPosY`, `Tile:getNote`, `Tile:getTileForeground`, `Tile:getTileBackground`, `Tile:getTileData`, `Tile:setTileData`, `Tile:setTileDataInt`, `Tile:getFlags`, `Tile:setFlags`

**InventoryItem:** `InventoryItem:getItemID`, `InventoryItem:getItemCount`

**GrowtopiaBot:** `GrowtopiaBot:start`, `GrowtopiaBot:onReceiveVariantCallback`, `GrowtopiaBot:onReceiveTextCallback`, `GrowtopiaBot:onReceiveRawCallback`, `GrowtopiaBot:onReceiveTrackCallback`, `GrowtopiaBot:sendStr`, `GrowtopiaBot:sendRaw`, `GrowtopiaBot:reconnect`, `GrowtopiaBot:new`

**Drop:** `Drop:getItemID`, `Drop:getItemCount`, `Drop:getPosX`, `Drop:getPosY`, `Drop:getUID`, `Drop:getFlags`

**ShopItem:** `ShopItem:getCategory`, `ShopItem:getTexture`, `ShopItem:getTexturePosX`, `ShopItem:getTexturePosY`, `ShopItem:getItemID`, `ShopItem:getTitle`, `ShopItem:getDescription`, `ShopItem:getPrice`, `ShopItem:isRPC`, `ShopItem:isGrowtoken`, `ShopItem:isVoucher`, `ShopItem:getRequiredEvent`, `ShopItem:getItemsDescription`, `ShopItem:getItems`, `ShopItem:makePurchaseItems`, `ShopItem:getRollAmount`, `ShopItem:isRandom`

**Guild:** `Guild:getTitle`, `Guild:getDescription`, `Guild:getNotebook`, `Guild:getID`, `Guild:getWorldID`, `Guild:getXP`, `Guild:getLevel`, `Guild:getPoints`, `Guild:getSettings`, `Guild:getCreatedDate`, `Guild:getMascotForegroundID`, `Guild:getMascotBackgroundID`, `Guild:getDisplayGuildMascot`, `Guild:getOnlinePlayers`, `Guild:setXP`, `Guild:addXP`, `Guild:setLevel`

**IOTM:** `IOTM:getID`, `IOTM:getAmount`, `IOTM:setAmount`

**dir:** `dir:create`, `dir:exists`, `dir:delete`

**file:** `file:read`, `file:write`, `file:exists`, `file:delete`

**http:** `http:get`, `http:post`

**Texture:** `Texture:loadFromFile`, `Texture:new`

**Sprite:** `Sprite:setScale`, `Sprite:setPosition`, `Sprite:setRect`, `Sprite:setTexture`, `Sprite:new`

**Font:** `Font:loadFromFile`, `Font:new`

**bit:** `bit:band`, `bit:bor`, `bit:bxor`, `bit:bnot`, `bit:lshift`, `bit:rshift`, `bit:arshift`, `bit:mod`

**os:** `os:time`

**sqlite:** `sqlite:open`

**SqliteDB:** `SqliteDB:query`, `SqliteDB:close`

**timer:** `timer:setTimeout`, `timer:setInterval`, `timer:clear`

**ActiveEffects:** `ActiveEffects:getType`, `ActiveEffects:getExpireTime`, `ActiveEffects:getName`, `ActiveEffects:getDescription`, `ActiveEffects:getItemID`

**RenderTexture:** `RenderTexture:getWidth`, `RenderTexture:getHeight`, `RenderTexture:clear`, `RenderTexture:saveToFile`, `RenderTexture:draw`, `RenderTexture:display`, `RenderTexture:drawText`, `RenderTexture:getTextSize`, `RenderTexture:new`, `RenderTexture:drawRectangle`, `RenderTexture:toPNG`

**DiscordSlashCommandEvent:** `DiscordSlashCommandEvent:getCommandName`, `DiscordSlashCommandEvent:getParameter`, `DiscordSlashCommandEvent:getPlayer`, `DiscordSlashCommandEvent:getChannelID`, `DiscordSlashCommandEvent:getAuthorID`, `DiscordSlashCommandEvent:reply`, `DiscordSlashCommandEvent:editOriginalResponse`, `DiscordSlashCommandEvent:dialog`, `DiscordSlashCommandEvent:thinking`, `DiscordSlashCommandEvent:getRoles`, `DiscordSlashCommandEvent:delete`

**DiscordMessageCreateEvent:** `DiscordMessageCreateEvent:getContent`, `DiscordMessageCreateEvent:getPlayer`, `DiscordMessageCreateEvent:getChannelID`, `DiscordMessageCreateEvent:getAuthorID`, `DiscordMessageCreateEvent:isBot`, `DiscordMessageCreateEvent:reply`, `DiscordMessageCreateEvent:getMentionedUsers`, `DiscordMessageCreateEvent:getMessageID`, `DiscordMessageCreateEvent:getRoles`, `DiscordMessageCreateEvent:delete`

**PlayerSubscription:** `PlayerSubscription:getType`, `PlayerSubscription:getExpireTime`, `PlayerSubscription:getActivationTime`, `PlayerSubscription:isPermanent`, `PlayerSubscription:getNextRewardTime`

**DiscordFormSubmitEvent:** `DiscordFormSubmitEvent:getCustomID`, `DiscordFormSubmitEvent:getPlayer`, `DiscordFormSubmitEvent:getChannelID`, `DiscordFormSubmitEvent:getAuthorID`, `DiscordFormSubmitEvent:getValue`, `DiscordFormSubmitEvent:reply`, `DiscordFormSubmitEvent:getMessageID`, `DiscordFormSubmitEvent:getRoles`, `DiscordFormSubmitEvent:delete`, `DiscordFormSubmitEvent:editOriginalResponse`

**DiscordButtonClickEvent:** `DiscordButtonClickEvent:getCustomID`, `DiscordButtonClickEvent:getPlayer`, `DiscordButtonClickEvent:getChannelID`, `DiscordButtonClickEvent:getAuthorID`, `DiscordButtonClickEvent:reply`, `DiscordButtonClickEvent:dialog`, `DiscordButtonClickEvent:getMessageID`, `DiscordButtonClickEvent:editOriginalResponse`, `DiscordButtonClickEvent:getRoles`, `DiscordButtonClickEvent:delete`

**PlayerAutofarm:** `PlayerAutofarm:getTargetBlockID`, `PlayerAutofarm:setTargetBlockID`, `PlayerAutofarm:getNextPosX`, `PlayerAutofarm:setNextPosX`, `PlayerAutofarm:getNextPosY`, `PlayerAutofarm:setNextPosY`, `PlayerAutofarm:getDelay`, `PlayerAutofarm:setDelay`, `PlayerAutofarm:getSlots`, `PlayerAutofarm:setSlots`

**DiscordBot:** `DiscordBot:messageCreate`, `DiscordBot:directMessageCreate`, `DiscordBot:messageDelete`, `DiscordBot:messageEdit`, `DiscordBot:globalCommandCreate`, `DiscordBot:guildMemberSetNickname`, `DiscordBot:guildMemberRemoveRole`, `DiscordBot:guildMemberAddRole`, `DiscordBot:guildMemberGetRoles`, `DiscordBot:channelCreate`, `DiscordBot:channelEdit`, `DiscordBot:channelDelete`, `DiscordBot:channelGet`, `DiscordBot:guildGetChannels`, `DiscordBot:messagePin`, `DiscordBot:messageUnpin`, `DiscordBot:messageAddReaction`

---

## Utilities

Timer, HTTP, File I/O, Database, and Bitwise operation utilities.

### Timer

#### `timer.setTimeout(seconds, callback, ...)`
Schedules a callback to run once after the given seconds.
- **Params:** `seconds: number`, `callback: function`, `...: any`
- **Returns:** `number (timerID)`

#### `timer.setInterval(seconds, callback, ...)`
Schedules a callback to repeat every given seconds.
- **Params:** `seconds: number`, `callback: function`, `...: any`
- **Returns:** `number (timerID)`

#### `timer.clear(id)`
Cancels a timeout or interval by timer ID.
- **Params:** `id: number`

### HTTP

#### `http.get(url)`
Performs an async HTTP GET request.
- **Params:** `url: string`

#### `http.post(url, post_data)`
Performs an async HTTP POST request.
- **Params:** `url: string`, `post_data: string`

### File

#### `file.read(path)`
Reads a file from disk.
- **Params:** `path: string`
- **Returns:** `string`

#### `file.write(path, data)`
Writes data to a file.
- **Params:** `path: string`, `data: string`

#### `file.exists(path)`
Checks whether a file exists.
- **Params:** `path: string`
- **Returns:** `boolean`

#### `file.delete(path)`
Deletes a file.
- **Params:** `path: string`

#### `dir.create(path)`
Creates a directory.
- **Params:** `path: string`

#### `dir.exists(path)`
Checks whether a directory exists.
- **Params:** `path: string`
- **Returns:** `boolean`

#### `dir.delete(path)`
Deletes a directory.
- **Params:** `path: string`

### Database

#### `db.open(path)`
Opens a SQLite database handle.
- **Params:** `path: string`
- **Returns:** `LuaDB`

#### `LuaDB:query(query)`
Runs a SQL query against the database.
- **Params:** `query: string`

#### `LuaDB:close()`
Closes the database handle.

### Bitwise

#### `bit.band(a, b?)`
Bitwise AND operation.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.bor(a, b?)`
Bitwise OR operation.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.bxor(a, b?)`
Bitwise XOR operation.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.bnot(a)`
Bitwise NOT operation.
- **Params:** `a: number`
- **Returns:** `number`

#### `bit.lshift(a, b?)`
Left shift operation.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.rshift(a, b?)`
Logical right shift.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.arshift(a, b?)`
Arithmetic right shift.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

#### `bit.mod(a, b?)`
Bitmask modulo operation.
- **Params:** `a: number`, `b?: number`
- **Returns:** `number`

### Module

#### `require(modname)`
Loads a Lua module through the sandboxed require.
- **Params:** `modname: string`

---

## Item

The Item class represents an item definition. Access item properties and metadata.

### `Item:getPlaymods()`
Returns the playmods for this item.
- **Returns:** `{any}`

### `Item:getName()`
Returns the name for this item.
- **Returns:** `string`

### `Item:setName(value)`
Sets the name for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:getDescription()`
Returns the description for this item.
- **Returns:** `string`

### `Item:getID()`
Returns the ID for this item.
- **Returns:** `number`

### `Item:getPrice()`
Returns the price for this item.
- **Returns:** `number`

### `Item:setPrice(newPrice)`
Sets the price for this item. It uses newPrice.
- **Params:** `newPrice`
- **Returns:** `void`

### `Item:isObtainable()`
Checks whether this item is obtainable.
- **Returns:** `boolean`

### `Item:getInfo()`
Returns the info for this item.
- **Returns:** `{string}`

### `Item:getActionType()`
Returns the action type for this item.
- **Returns:** `number`

### `Item:getRarity()`
Returns the rarity for this item.
- **Returns:** `number`

### `Item:getGems(world, player)`
Returns the gems for this item.
- **Params:** `world`, `player`
- **Returns:** `number`

### `Item:getXP(world, player)`
Returns the XP for this item.
- **Params:** `world`, `player`
- **Returns:** `number`

### `Item:getGrowTime()`
Returns the grow time for this item.
- **Returns:** `number`

### `Item:getCategoryType()`
Returns the category type for this item.
- **Returns:** `number`

### `Item:getEditableType()`
Returns the editable type for this item.
- **Returns:** `number`

### `Item:setCategoryType(value)`
Sets the category type for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:setEditableType(value)`
Sets the editable type for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:setGrowTime(value)`
Sets the grow time for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:setActionType(value)`
Sets the action type for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:setDescription(value)`
Sets the description for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:getTexture()`
Returns the texture for this item.
- **Returns:** `string`

### `Item:getTextureHash()`
Returns the texture hash for this item.
- **Returns:** `number`

### `Item:setTextureHash(hash)`
Sets the texture hash for this item. It uses hash.
- **Params:** `hash`
- **Returns:** `void`

### `Item:getTextureX()`
Returns the texture x for this item.
- **Returns:** `number`

### `Item:getTextureY()`
Returns the texture y for this item.
- **Returns:** `number`

### `Item:setTexture(value)`
Sets the texture for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:setTextureX(x)`
Sets the texture x for this item. It uses x.
- **Params:** `x`
- **Returns:** `void`

### `Item:setTextureY(y)`
Sets the texture y for this item. It uses y.
- **Params:** `y`
- **Returns:** `void`

### `Item:getClothingType()`
Returns the clothing type for this item.
- **Returns:** `number`

### `Item:setClothingType(value)`
Sets the clothing type for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:getPricedRarity()`
Returns the priced rarity for this item.
- **Returns:** `number`

### `Item:getEffects()`
Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this item.
- **Returns:** `any`

### `Item:setEffects(effects)`
Sets the custom effects for this item. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- **Params:** `effects`
- **Returns:** `void`

### `Item:deleteEffects()`
Deletes the effects resource.
- **Returns:** `void`

### `Item:getObtainability()`
Returns the obtainability for this item.
- **Returns:** `string`

### `Item:getMachineCap()`
Returns the machine cap for this item.
- **Returns:** `number`

### `Item:setMachineCap(value)`
Sets the machine cap for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:removeMachineCap()`
Removes the machine cap from this item.
- **Returns:** `void`

### `Item:getFarmability()`
Returns the farmability for this item.
- **Returns:** `boolean`

### `Item:setFarmability(value)`
Sets the farmability for this item. It uses value.
- **Params:** `value`
- **Returns:** `void`

### `Item:getMaxFruitDropCount()`
Returns the max fruit drop count for this item.
- **Returns:** `number`

### `Item:getMinFruitDropCount()`
Returns the min fruit drop count for this item.
- **Returns:** `number`

### `Item:getSpreadType()`
Returns the spread type for this item.
- **Returns:** `number`

### `Item:setSpreadType(value)`
Sets the spread type for this item.
- **Params:** `value`
- **Returns:** `void`

### `Item:getCollisionType()`
Returns the collision type for this item.
- **Returns:** `number`

### `Item:setCollisionType(value)`
Sets the collision type for this item.
- **Params:** `value`
- **Returns:** `void`

### `Item:getKindType()`
Returns the item kind for this item.
- **Returns:** `number`

### `Item:setKindType(value)`
Sets the item kind for this item.
- **Params:** `value`
- **Returns:** `void`

### `Item:getChi()`
Returns the chi element: 0 Earth, 1 Fire, 2 other, 3 Water, 4 none (clothes).
- **Returns:** `number`

---

## Tile

The Tile class represents a single tile in a world. Access tile properties like foreground, background, and flags.

### `Tile:getTileID()`
Returns the tile ID for this tile.
- **Returns:** `number`

### `Tile:getTileItem()`
Returns the tile item for this tile.
- **Returns:** `Item`

### `Tile:getLastPunched()`
Returns the last punched for this tile.
- **Returns:** `number`

### `Tile:getPosX()`
Returns the tile X position in pixels (tile X * 32).
- **Returns:** `number`

### `Tile:getPosY()`
Returns the tile Y position in pixels (tile Y * 32).
- **Returns:** `number`

### `Tile:getNote()`
Returns the note for this tile.
- **Returns:** `string`

### `Tile:getTileForeground()`
Returns the tile foreground for this tile.
- **Returns:** `number`

### `Tile:getTileBackground()`
Returns the tile background for this tile.
- **Returns:** `number`

### `Tile:getTileData(data_type)`
Returns extra tile data. data_type: 0 seed fruits, 1 seed planted time, 2 magplant count, 3 vending count, 4 sign text, 5 door text, 6 door open, 7 door destination, 8 door ID, 9 vending item ID, 10 vending price, 11 vending earned, 12 display block item ID, 13 magplant item ID, 14 magplant active, 15 magplant magnet, 16 magplant space, 17 magplant gems, 18 magplant second item ID, 19 magplant enabled, 20 magplant harvest trees, 21 magplant collect seeds.
- **Params:** `data_type`
- **Returns:** `any`

### `Tile:setTileData(data_type, data_value)`
Sets extra tile data. Same data_type values as getTileData. Boolean fields take 1 or 0.
- **Params:** `data_type`, `data_value`
- **Returns:** `void`

### `Tile:setTileDataInt(data_type, data_value)`
Alias of setTileData.
- **Params:** `data_type`, `data_value`
- **Returns:** `void`

### `Tile:getFlags()`
Returns the flags for this tile.
- **Returns:** `number`

### `Tile:setFlags(flags)`
Sets the flags for this tile. It uses flags.
- **Params:** `flags`
- **Returns:** `void`

---

## InventoryItem

Methods and properties for the InventoryItem class.

### `InventoryItem:getItemID()`
Returns the item ID for this avatar player inventory item.
- **Returns:** `number`

### `InventoryItem:getItemCount()`
Returns the item count for this avatar player inventory item.
- **Returns:** `number`

---

## GrowtopiaBot

Methods and properties for the GrowtopiaBot class.

### `GrowtopiaBot:start()`
Runs the start operation for this growtopia bot.
- **Returns:** `void`

### `GrowtopiaBot:onReceiveVariantCallback(callback)`
Sets the callback that runs when the bot receives a variant packet.
- **Params:** `callback`
- **Returns:** `void`

### `GrowtopiaBot:onReceiveTextCallback(callback)`
Sets the callback that runs when the bot receives a text packet.
- **Params:** `callback`
- **Returns:** `void`

### `GrowtopiaBot:onReceiveRawCallback(callback)`
Sets the callback that runs when the bot receives a raw game packet.
- **Params:** `callback`
- **Returns:** `void`

### `GrowtopiaBot:onReceiveTrackCallback(callback)`
Sets the callback that runs when the bot receives a track packet.
- **Params:** `callback`
- **Returns:** `void`

### `GrowtopiaBot:sendStr(type, str)`
Sends the str to the target client or service. It uses type, str.
- **Params:** `type`, `str`
- **Returns:** `void`

### `GrowtopiaBot:sendRaw(data)`
Sends the raw to the target client or service. It uses data.
- **Params:** `data`
- **Returns:** `void`

### `GrowtopiaBot:reconnect()`
Runs the reconnect operation for this growtopia bot.
- **Returns:** `void`

### `GrowtopiaBot:new(token)`
Static: GrowtopiaBot.new(token). Validates the bot verification token with the controller and creates a bot. Errors if the token is invalid.
- **Params:** `token`
- **Returns:** `GrowtopiaBot`

---

## Drop

Methods and properties for the Drop class.

### `Drop:getItemID()`
Returns the item ID for this drop.
- **Returns:** `number`

### `Drop:getItemCount()`
Returns the item count for this drop.
- **Returns:** `number`

### `Drop:getPosX()`
Returns the pos x for this drop.
- **Returns:** `number`

### `Drop:getPosY()`
Returns the pos y for this drop.
- **Returns:** `number`

### `Drop:getUID()`
Returns the uid for this drop.
- **Returns:** `number`

### `Drop:getFlags()`
Returns the flags for this drop.
- **Returns:** `number`

---

## ShopItem

Methods and properties for the ShopItem class.

### `ShopItem:getCategory()`
Returns the category for this shop item.
- **Returns:** `string`

### `ShopItem:getTexture()`
Returns the texture for this shop item.
- **Returns:** `string`

### `ShopItem:getTexturePosX()`
Returns the texture pos x for this shop item.
- **Returns:** `number`

### `ShopItem:getTexturePosY()`
Returns the texture pos y for this shop item.
- **Returns:** `number`

### `ShopItem:getItemID()`
Returns the item ID for this shop item.
- **Returns:** `number`

### `ShopItem:getTitle()`
Returns the title for this shop item.
- **Returns:** `string`

### `ShopItem:getDescription()`
Returns the description for this shop item.
- **Returns:** `string`

### `ShopItem:getPrice()`
Returns the price for this shop item.
- **Returns:** `number`

### `ShopItem:isRPC()`
Checks whether this shop item is rpc.
- **Returns:** `boolean`

### `ShopItem:isGrowtoken()`
Checks whether this shop item is growtoken.
- **Returns:** `boolean`

### `ShopItem:isVoucher()`
Checks whether this shop item is voucher.
- **Returns:** `boolean`

### `ShopItem:getRequiredEvent()`
Returns the required event for this shop item.
- **Returns:** `number`

### `ShopItem:getItemsDescription()`
Returns the items description for this shop item.
- **Returns:** `string`

### `ShopItem:getItems()`
Returns the items for this shop item.
- **Returns:** `{any}`

### `ShopItem:makePurchaseItems(Count)`
Runs the make purchase items operation for this shop item. It uses Count.
- **Params:** `Count`
- **Returns:** `{any}`

### `ShopItem:getRollAmount()`
Returns the roll amount for this shop item.
- **Returns:** `number`

### `ShopItem:isRandom()`
Checks whether this shop item is random.
- **Returns:** `boolean`

---

## Guild

Methods and properties for the Guild class.

### `Guild:getTitle()`
Returns the title for this guild.
- **Returns:** `string`

### `Guild:getDescription()`
Returns the description for this guild.
- **Returns:** `string`

### `Guild:getNotebook()`
Returns the notebook for this guild.
- **Returns:** `string`

### `Guild:getID()`
Returns the ID for this guild.
- **Returns:** `number`

### `Guild:getWorldID()`
Returns the world ID for this guild.
- **Returns:** `number`

### `Guild:getXP()`
Returns the XP for this guild.
- **Returns:** `number`

### `Guild:getLevel()`
Returns the level for this guild.
- **Returns:** `number`

### `Guild:getPoints()`
Returns the points for this guild.
- **Returns:** `number`

### `Guild:getSettings()`
Returns the settings for this guild.
- **Returns:** `number`

### `Guild:getCreatedDate()`
Returns the created date for this guild.
- **Returns:** `number`

### `Guild:getMascotForegroundID()`
Returns the mascot foreground ID for this guild.
- **Returns:** `number`

### `Guild:getMascotBackgroundID()`
Returns the mascot background ID for this guild.
- **Returns:** `number`

### `Guild:getDisplayGuildMascot()`
Returns the display guild mascot for this guild.
- **Returns:** `number`

### `Guild:getOnlinePlayers()`
Returns the online players for this guild.
- **Returns:** `{Player}`

### `Guild:setXP(xp)`
Sets the guild XP, capped just below the XP needed for the next level.
- **Params:** `xp`
- **Returns:** `void`

### `Guild:addXP(xp)`
Adds XP to the guild and handles level ups.
- **Params:** `xp`
- **Returns:** `void`

### `Guild:setLevel(level)`
Sets the guild level (max 15).
- **Params:** `level`
- **Returns:** `void`

---

## IOTM

Methods and properties for the IOTM class.

### `IOTM:getID()`
Returns the ID for this iotm.
- **Returns:** `number`

### `IOTM:getAmount()`
Returns the amount for this iotm.
- **Returns:** `number`

### `IOTM:setAmount(newAmount)`
Sets the amount for this iotm. It uses newAmount.
- **Params:** `newAmount`
- **Returns:** `void`

---

## dir

Methods and properties for the dir class.

### `dir:create(path)`
Creates a directory (and parents) inside localStorage. Returns true.
- **Params:** `path`
- **Returns:** `boolean`

### `dir:exists(path)`
Checks whether a directory inside localStorage exists.
- **Params:** `path`
- **Returns:** `boolean`

### `dir:delete(path)`
Recursively deletes a directory inside localStorage. Returns true.
- **Params:** `path`
- **Returns:** `boolean`

---

## file

Methods and properties for the file class.

### `file:read(path)`
Reads a file inside the server's localStorage folder. Errors if the path is unsafe, missing or too large.
- **Params:** `path`
- **Returns:** `string`

### `file:write(path, data)`
Writes (truncates) a file inside localStorage, creating parent folders. Returns true.
- **Params:** `path`, `data`
- **Returns:** `boolean`

### `file:exists(path)`
Checks whether a path inside localStorage exists.
- **Params:** `path`
- **Returns:** `boolean`

### `file:delete(path)`
Deletes a file inside localStorage. Returns true.
- **Params:** `path`
- **Returns:** `boolean`

---

## http

Methods and properties for the http class.

### `http:get(url, headers)`
Async: must run inside a coroutine. Yields until the request finishes, then resumes with (body, statusCode). statusCode is -1 on failure and body is the error. Blocks local/private IPs; rate limited to one call per 50 ms per thread. headers is an optional { name = value } table.
- **Params:** `url`, `headers`
- **Returns:** `string, number`

### `http:post(url, headers, postData)`
Async: must run inside a coroutine. Same behavior as http.get, but sends postData as the request body.
- **Params:** `url`, `headers`, `postData`
- **Returns:** `string, number`

---

## Texture

Methods and properties for the Texture class.

### `Texture:loadFromFile(path)`
Loads from file from storage or server state. It uses path.
- **Params:** `path`
- **Returns:** `void`

### `Texture:new()`
Runs the new operation for this texture.
- **Returns:** `Texture`

---

## Sprite

Methods and properties for the Sprite class.

### `Sprite:setScale(x, y)`
Sets the scale for this sprite. It uses x, y.
- **Params:** `x`, `y`
- **Returns:** `void`

### `Sprite:setPosition(x, y)`
Sets the position for this sprite. It uses x, y.
- **Params:** `x`, `y`
- **Returns:** `void`

### `Sprite:setRect(x, y, width, height)`
Sets the rect for this sprite. It uses x, y, width, height.
- **Params:** `x`, `y`, `width`, `height`
- **Returns:** `void`

### `Sprite:setTexture(texture)`
Sets the texture used by this sprite.
- **Params:** `texture`
- **Returns:** `void`

### `Sprite:new()`
Runs the new operation for this sprite.
- **Returns:** `Sprite`

---

## Font

Methods and properties for the Font class.

### `Font:loadFromFile(path)`
Loads from file from storage or server state. It uses path.
- **Params:** `path`
- **Returns:** `void`

### `Font:new()`
Runs the new operation for this font.
- **Returns:** `Font`

---

## bit

Methods and properties for the bit class.

### `bit:band(a, b)`
Bitwise AND.
- **Params:** `a`, `b`
- **Returns:** `number`

### `bit:bor(a, b)`
Bitwise OR.
- **Params:** `a`, `b`
- **Returns:** `number`

### `bit:bxor(a, b)`
Bitwise XOR.
- **Params:** `a`, `b`
- **Returns:** `number`

### `bit:bnot(a)`
Bitwise NOT.
- **Params:** `a`
- **Returns:** `number`

### `bit:lshift(a, n)`
Logical left shift.
- **Params:** `a`, `n`
- **Returns:** `number`

### `bit:rshift(a, n)`
Logical right shift.
- **Params:** `a`, `n`
- **Returns:** `number`

### `bit:arshift(a, n)`
Arithmetic right shift.
- **Params:** `a`, `n`
- **Returns:** `number`

### `bit:mod(a, b)`
Modulo.
- **Params:** `a`, `b`
- **Returns:** `number`

---

## os

Methods and properties for the os class.

### `os:time()`
Returns the current unix time in seconds. Only this function exists in the sandboxed os table.
- **Returns:** `number`

---

## sqlite

Methods and properties for the sqlite class.

### `sqlite:open(path)`
Opens (or creates) a SQLite database inside localStorage. ATTACH/DETACH and extension loading are disabled. Returns nil and an error message on failure.
- **Params:** `path`
- **Returns:** `SqliteDB`

---

## SqliteDB

Methods and properties for the SqliteDB class.

### `SqliteDB:query(sql)`
Runs one SQL statement. SELECT returns a table of rows (all values are strings); other statements return (true, lastInsertRowID); errors return (nil, message).
- **Params:** `sql`
- **Returns:** `any`

### `SqliteDB:close()`
Closes the database.
- **Returns:** `void`

---

## timer

Methods and properties for the timer class.

### `timer:setTimeout(seconds, callback, ...)`
Runs callback once after the given seconds. Extra arguments are passed to the callback. Returns a timer ID.
- **Params:** `seconds`, `callback`, `...`
- **Returns:** `number`

### `timer:setInterval(seconds, callback, ...)`
Runs callback repeatedly every given seconds. Extra arguments are passed to the callback. Returns a timer ID.
- **Params:** `seconds`, `callback`, `...`
- **Returns:** `number`

### `timer:clear(id)`
Cancels a timer created with setTimeout or setInterval.
- **Params:** `id`
- **Returns:** `void`

---

## ActiveEffects

Methods and properties for the ActiveEffects class.

### `ActiveEffects:getType()`
Returns the playmod/effect type ID.
- **Returns:** `number`

### `ActiveEffects:getExpireTime()`
Returns the unix timestamp when this effect expires.
- **Returns:** `number`

### `ActiveEffects:getName(player)`
Returns the effect name for the given avatar.
- **Params:** `player`
- **Returns:** `string`

### `ActiveEffects:getDescription(player)`
Returns the effect description for the given avatar.
- **Params:** `player`
- **Returns:** `string`

### `ActiveEffects:getItemID()`
Returns the icon item ID for this effect.
- **Returns:** `number`

---

## RenderTexture

Methods and properties for the RenderTexture class.

### `RenderTexture:getWidth()`
Returns the width for this render texture.
- **Returns:** `number`

### `RenderTexture:getHeight()`
Returns the height for this render texture.
- **Returns:** `number`

### `RenderTexture:clear(r, g, b, a)`
Runs the clear operation for this render texture. It uses r, g, b, a.
- **Params:** `r`, `g`, `b`, `a`
- **Returns:** `void`

### `RenderTexture:saveToFile(path)`
Saves to file to persistent storage. It uses path.
- **Params:** `path`
- **Returns:** `void`

### `RenderTexture:draw(sprite)`
Draws a sprite onto this render texture.
- **Params:** `sprite`
- **Returns:** `void`

### `RenderTexture:display()`
Runs the display operation for this render texture.
- **Returns:** `void`

### `RenderTexture:drawText(font, str, x, y, size, r, g, b, a)`
Draws text onto this render texture.
- **Params:** `font`, `str`, `x`, `y`, `size`, `r`, `g`, `b`, `a`
- **Returns:** `void`

### `RenderTexture:getTextSize(font, str, size)`
Returns the width and height of the text for the given font and size.
- **Params:** `font`, `str`, `size`
- **Returns:** `number, number`

### `RenderTexture:new(width, height)`
Static: RenderTexture.new(width, height). Both must be integers from 1 to 1024.
- **Params:** `width`, `height`
- **Returns:** `RenderTexture`

### `RenderTexture:drawRectangle(x, y, width, height, r, g, b, a)`
Draws a filled rectangle. Colors must be integers 0-255; coordinates within 16384 px.
- **Params:** `x`, `y`, `width`, `height`, `r`, `g`, `b`, `a`
- **Returns:** `void`

### `RenderTexture:toPNG()`
Flushes the texture and returns it as PNG-encoded bytes in a string.
- **Returns:** `string`

---

## DiscordSlashCommandEvent

Methods and properties for the DiscordSlashCommandEvent class.

### `DiscordSlashCommandEvent:getCommandName()`
Returns the command name for this discord slash command event.
- **Returns:** `string`

### `DiscordSlashCommandEvent:getParameter(parameter)`
Returns the parameter for this discord slash command event.
- **Params:** `parameter`
- **Returns:** `string`

### `DiscordSlashCommandEvent:getPlayer()`
Returns the player for this discord slash command event.
- **Returns:** `Player`

### `DiscordSlashCommandEvent:getChannelID()`
Returns the channel ID for this discord slash command event.
- **Returns:** `string`

### `DiscordSlashCommandEvent:getAuthorID()`
Returns the author ID for this discord slash command event.
- **Returns:** `string`

### `DiscordSlashCommandEvent:reply(channelID, content, components, flags, embed, attachments)`
Replies to the slash command. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- **Params:** `channelID`, `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordSlashCommandEvent:editOriginalResponse(channelID, content, components, flags, embed, attachments)`
Edits the original slash command response.
- **Params:** `channelID`, `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordSlashCommandEvent:dialog(modal)`
Opens a modal form. Takes { id, title, components = { {type="text", id, label, placeholder, min, max, style="short|paragraph"} } }.
- **Params:** `modal`
- **Returns:** `void`

### `DiscordSlashCommandEvent:thinking(ephemeral)`
Runs the thinking operation for this discord slash command event. It uses optional ephemeral.
- **Params:** `ephemeral`
- **Returns:** `void`

### `DiscordSlashCommandEvent:getRoles()`
Returns the roles for this discord slash command event.
- **Returns:** `{string}`

### `DiscordSlashCommandEvent:delete()`
Deletes the original interaction response.
- **Returns:** `void`

---

## DiscordMessageCreateEvent

Methods and properties for the DiscordMessageCreateEvent class.

### `DiscordMessageCreateEvent:getContent()`
Returns the content for this discord message create event.
- **Returns:** `string`

### `DiscordMessageCreateEvent:getPlayer()`
Returns the player for this discord message create event.
- **Returns:** `Player`

### `DiscordMessageCreateEvent:getChannelID()`
Returns the channel ID for this discord message create event.
- **Returns:** `string`

### `DiscordMessageCreateEvent:getAuthorID()`
Returns the author ID for this discord message create event.
- **Returns:** `string`

### `DiscordMessageCreateEvent:isBot()`
Checks whether this discord message create event is bot.
- **Returns:** `boolean`

### `DiscordMessageCreateEvent:reply(content, components, flags, mention_replied_user, embed)`
Replies to the message. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- **Params:** `content`, `components`, `flags`, `mention_replied_user`, `embed`
- **Returns:** `void`

### `DiscordMessageCreateEvent:getMentionedUsers()`
Returns the mentioned users for this discord message create event.
- **Returns:** `{string}`

### `DiscordMessageCreateEvent:getMessageID()`
Returns the message ID for this discord message create event.
- **Returns:** `string`

### `DiscordMessageCreateEvent:getRoles()`
Returns the roles for this discord message create event.
- **Returns:** `{string}`

### `DiscordMessageCreateEvent:delete()`
Deletes the message this event was created for.
- **Returns:** `void`

---

## PlayerSubscription

Methods and properties for the PlayerSubscription class.

### `PlayerSubscription:getType()`
Returns the type for this avatar player subscription.
- **Returns:** `number`

### `PlayerSubscription:getExpireTime()`
Returns the expire time for this avatar player subscription.
- **Returns:** `number`

### `PlayerSubscription:getActivationTime()`
Returns the activation time for this avatar player subscription.
- **Returns:** `number`

### `PlayerSubscription:isPermanent()`
Checks whether this avatar player subscription is permanent.
- **Returns:** `boolean`

### `PlayerSubscription:getNextRewardTime()`
Returns the next reward time for this avatar player subscription.
- **Returns:** `number`

---

## DiscordFormSubmitEvent

Methods and properties for the DiscordFormSubmitEvent class.

### `DiscordFormSubmitEvent:getCustomID()`
Returns the custom ID for this discord form submit event.
- **Returns:** `string`

### `DiscordFormSubmitEvent:getPlayer()`
Returns the player for this discord form submit event.
- **Returns:** `Player`

### `DiscordFormSubmitEvent:getChannelID()`
Returns the channel ID for this discord form submit event.
- **Returns:** `string`

### `DiscordFormSubmitEvent:getAuthorID()`
Returns the author ID for this discord form submit event.
- **Returns:** `string`

### `DiscordFormSubmitEvent:getValue(id)`
Returns the value for this discord form submit event.
- **Params:** `id`
- **Returns:** `string`

### `DiscordFormSubmitEvent:reply(content, components, flags, embed, attachments)`
Replies to the interaction. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- **Params:** `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordFormSubmitEvent:getMessageID()`
Returns the message ID for this discord form submit event.
- **Returns:** `string`

### `DiscordFormSubmitEvent:getRoles()`
Returns the roles for this discord form submit event.
- **Returns:** `{string}`

### `DiscordFormSubmitEvent:delete()`
Deletes the source message. Errors if the form was opened from a slash command.
- **Returns:** `void`

### `DiscordFormSubmitEvent:editOriginalResponse(content, components, flags, embed, attachments)`
Edits the original interaction response.
- **Params:** `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

---

## DiscordButtonClickEvent

Methods and properties for the DiscordButtonClickEvent class.

### `DiscordButtonClickEvent:getCustomID()`
Returns the custom ID for this discord button click event.
- **Returns:** `string`

### `DiscordButtonClickEvent:getPlayer()`
Returns the player for this discord button click event.
- **Returns:** `Player`

### `DiscordButtonClickEvent:getChannelID()`
Returns the channel ID for this discord button click event.
- **Returns:** `string`

### `DiscordButtonClickEvent:getAuthorID()`
Returns the author ID for this discord button click event.
- **Returns:** `string`

### `DiscordButtonClickEvent:reply(content, components, flags, embed, attachments)`
Replies to the interaction. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- **Params:** `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordButtonClickEvent:dialog(modal)`
Opens a modal form. Takes { id, title, components = { {type="text", id, label, placeholder, min, max, style="short|paragraph"} } }.
- **Params:** `modal`
- **Returns:** `void`

### `DiscordButtonClickEvent:getMessageID()`
Returns the message ID for this discord button click event.
- **Returns:** `string`

### `DiscordButtonClickEvent:editOriginalResponse(content, components, flags, embed, attachments)`
Edits the original interaction response.
- **Params:** `content`, `components`, `flags`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordButtonClickEvent:getRoles()`
Returns the roles for this discord button click event.
- **Returns:** `{string}`

### `DiscordButtonClickEvent:delete()`
Deletes the message the button is attached to.
- **Returns:** `void`

---

## PlayerAutofarm

Methods and properties for the PlayerAutofarm class.

### `PlayerAutofarm:getTargetBlockID()`
Returns the target block ID for this avatar player autofarm.
- **Returns:** `number`

### `PlayerAutofarm:setTargetBlockID(targetBlock)`
Sets the target block ID for this avatar player autofarm. It uses targetBlock.
- **Params:** `targetBlock`
- **Returns:** `void`

### `PlayerAutofarm:getNextPosX()`
Returns the next pos x for this avatar player autofarm.
- **Returns:** `number`

### `PlayerAutofarm:setNextPosX(x)`
Sets the next pos x for this avatar player autofarm. It uses x.
- **Params:** `x`
- **Returns:** `void`

### `PlayerAutofarm:getNextPosY()`
Returns the next pos y for this avatar player autofarm.
- **Returns:** `number`

### `PlayerAutofarm:setNextPosY(y)`
Sets the next pos y for this avatar player autofarm. It uses y.
- **Params:** `y`
- **Returns:** `void`

### `PlayerAutofarm:getDelay()`
Returns the delay for this avatar player autofarm.
- **Returns:** `number`

### `PlayerAutofarm:setDelay(autofarmDelay)`
Sets the delay for this avatar player autofarm. It uses autofarmDelay.
- **Params:** `autofarmDelay`
- **Returns:** `void`

### `PlayerAutofarm:getSlots()`
Returns the slots for this avatar player autofarm.
- **Returns:** `number`

### `PlayerAutofarm:setSlots(autofarmSlots)`
Sets the slots for this avatar player autofarm. It uses autofarmSlots.
- **Params:** `autofarmSlots`
- **Returns:** `void`

---

## DiscordBot

Methods and properties for the DiscordBot class.

### `DiscordBot:messageCreate(channelID, content, components, flags, type, embed, attachments)`
Sends a message to a channel. Returns a request object. Optional: flags, type, embed, attachments (see LuaDiscordHelpers.h). components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }). Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `channelID`, `content`, `components`, `flags`, `type`, `embed`, `attachments`
- **Returns:** `any`

### `DiscordBot:directMessageCreate(userID, content, components, flags, type, embed, attachments)`
Sends a direct message to a user. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }). Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `userID`, `content`, `components`, `flags`, `type`, `embed`, `attachments`
- **Returns:** `void`

### `DiscordBot:messageDelete(messageID, channelID)`
Deletes a message. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `messageID`, `channelID`
- **Returns:** `void`

### `DiscordBot:messageEdit(messageID, channelID, content, components, flags, type, embed)`
Edits a message's content, components and embed. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `messageID`, `channelID`, `content`, `components`, `flags`, `type`, `embed`
- **Returns:** `void`

### `DiscordBot:globalCommandCreate(name, description, options)`
Registers a global slash command. options = { {type="string|integer|user", name, description, required} }. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `name`, `description`, `options`
- **Returns:** `void`

### `DiscordBot:guildMemberSetNickname(guildID, userID, nick)`
Sets a guild member nickname. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`, `userID`, `nick`
- **Returns:** `void`

### `DiscordBot:guildMemberRemoveRole(guildID, userID, roleID)`
Removes a role from a guild member. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`, `userID`, `roleID`
- **Returns:** `void`

### `DiscordBot:guildMemberAddRole(guildID, userID, roleID)`
Adds a role to a guild member. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`, `userID`, `roleID`
- **Returns:** `void`

### `DiscordBot:guildMemberGetRoles(guildID, userID, callback)`
Fetches a member's role IDs (as strings) and passes them as a table to callback. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`, `userID`, `callback`
- **Returns:** `void`

### `DiscordBot:channelCreate(guildID, options)`
Creates a text channel in the guild. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`, `options`
- **Returns:** `any`

### `DiscordBot:channelEdit(channelID, options)`
Edits a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `channelID`, `options`
- **Returns:** `any`

### `DiscordBot:channelDelete(channelID)`
Deletes a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `channelID`
- **Returns:** `any`

### `DiscordBot:channelGet(channelID)`
Fetches a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `channelID`
- **Returns:** `any`

### `DiscordBot:guildGetChannels(guildID)`
Fetches all channels of a guild. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `guildID`
- **Returns:** `any`

### `DiscordBot:messagePin(messageID, channelID)`
Pins a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `messageID`, `channelID`
- **Returns:** `any`

### `DiscordBot:messageUnpin(messageID, channelID)`
Unpins a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `messageID`, `channelID`
- **Returns:** `any`

### `DiscordBot:messageAddReaction(messageID, channelID, emoji)`
Adds a reaction to a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- **Params:** `messageID`, `channelID`, `emoji`
- **Returns:** `any`

---
