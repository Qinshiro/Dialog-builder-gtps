# GTPSCloud Lua API - Part 1: Player, Callbacks, Global Functions, World

**How to read this file:** every entry is `### signature`, then a one-line description, then `Params` (in call order) and `Returns`.
`Class:method()` is called on an object of that class (e.g. `player:getName()`); names without a prefix are global functions; `timer.xxx`, `DiscordBot.xxx` style entries are called as written.
Only functions listed here exist. If something is not in the Quick Index, it is not in the GTPSCloud API.

## Contents

- **Player** (216 entries)
- **Callbacks** (96 entries)
- **Global Functions** (122 entries)
- **World** (87 entries)

## Quick Index (names only; the full details are below)

**Player:** `Player:getName`, `Player:enterWorld`, `Player:leaveWorld`, `Player:punchBlock`, `Player:placeBlock`, `Player:getCleanName`, `Player:getRealName`, `Player:getRealCleanName`, `Player:getTotalWorldLocks`, `Player:getUserID`, `Player:getPosX`, `Player:getPosY`, `Player:getBlockPosX`, `Player:getBlockPosY`, `Player:getMiddlePosX`, `Player:getMiddlePosY`, `Player:getNetID`, `Player:hasMod`, `Player:hasRole`, `Player:setRole`, `Player:addMod`, `Player:removeMod`, `Player:getMod`, `Player:changeItem`, `Player:getItemAmount`, `Player:getItemAmountBackpack`, `Player:getXP`, `Player:setXP`, `Player:removeXP`, `Player:getLevel`, `Player:getStats`, `Player:setStats`, `Player:getRequiredXP`, `Player:getGems`, `Player:addGems`, `Player:removeGems`, `Player:setGems`, `Player:updateGems`, `Player:getAutofarm`, `Player:onConsoleMessage`, `Player:playAudio`, `Player:onDialogRequest`, `Player:onStoreRequest`, `Player:onStorePurchaseResult`, `Player:onTalkBubble`, `Player:onTextOverlay`, `Player:canFit`, `Player:getCoins`, `Player:addCoins`, `Player:setCoins`, `Player:removeCoins`, `Player:progressQuests`, `Player:upgradeInventorySpace`, `Player:removeInventorySpace`, `Player:setInventorySpace`, `Player:isMaxInventorySpace`, `Player:getInventorySize`, `Player:onRedeemMenu`, `Player:getWorldName`, `Player:getWorld`, `Player:onGrow4GoodDonate`, `Player:getMods`, `Player:getClothingItemID`, `Player:getSubscription`, `Player:addSubscription`, `Player:removeSubscription`, `Player:getPlaytime`, `Player:setPlaytime`, `Player:addPlaytime`, `Player:getAccountCreationTime`, `Player:setAccountCreationTime`, `Player:getAccountCreationDateStr`, `Player:getTransformProfileButtons`, `Player:onTradeHistoryUI`, `Player:onBackpackUI`, `Player:onMentorshipUI`, `Player:onVouchersUI`, `Player:onNameIconsUI`, `Player:onWrenchIconsUI`, `Player:onTitlesUI`, `Player:onAchievementsUI`, `Player:onClothesUI`, `Player:getClassicProfileContent`, `Player:getDiscordID`, `Player:onLinkDiscordUI`, `Player:onUnlinkDiscordUI`, `Player:getUnlockedAchievementsCount`, `Player:getBackpackUsedSize`, `Player:onFavItemsUI`, `Player:onOnlineStatusUI`, `Player:getOnlineStatus`, `Player:onPersonalizeWrenchUI`, `Player:getHomeWorldID`, `Player:getProfileGuildInfo`, `Player:getSubscriptionInfo`, `Player:getCardBattleInfo`, `Player:getProfileAccessButton`, `Player:getProfileGuildJoinButton`, `Player:onBillboardUI`, `Player:onNotebookUI`, `Player:onGrowpassUI`, `Player:onGrowmojiUI`, `Player:onGrow4GoodUI`, `Player:onTradeScanUI`, `Player:getGuildID`, `Player:onGuildNotebookUI`, `Player:onProfileUI`, `Player:onAddNotification`, `Player:onParticleEffect`, `Player:setNextDialogRGBA`, `Player:resetDialogColor`, `Player:setNextDialogBorderRGBA`, `Player:updateStats`, `Player:getCountry`, `Player:setCountry`, `Player:getPlatform`, `Player:sendVariant`, `Player:sendAction`, `Player:getInventoryItems`, `Player:disconnect`, `Player:sendRawPacket`, `Player:getType`, `Player:isFacingLeft`, `Player:isOnline`, `Player:addTitle`, `Player:hasTitle`, `Player:removeTitle`, `Player:getActiveTitles`, `Player:addActiveTitle`, `Player:removeActiveTitle`, `Player:addMail`, `Player:clearMailbox`, `Player:setNickname`, `Player:resetNickname`, `Player:getBankBalance`, `Player:addBankBalance`, `Player:removeBankBalance`, `Player:setBankBalance`, `Player:setCountryFlagForeground`, `Player:setCountryFlagBackground`, `Player:getCountryFlagForeground`, `Player:getCountryFlagBackground`, `Player:addLevel`, `Player:removeLevel`, `Player:setLevel`, `Player:ban`, `Player:setRoleQuestLevel`, `Player:getRoleQuestLevel`, `Player:getIP`, `Player:getRID`, `Player:setPassword`, `Player:getEmail`, `Player:getBackpackItems`, `Player:getGender`, `Player:hasActiveBlessing`, `Player:hasBlessing`, `Player:removeBlessing`, `Player:addBlessing`, `Player:checkPassword`, `Player:getDiscordInvites`, `Player:doAction`, `Player:doRawPacket`, `Player:getAltAccounts`, `Player:getRole`, `Player:getTitles`, `Player:getOwnedWorlds`, `Player:getRecentWorlds`, `Player:getAccessWorlds`, `Player:getIPHistory`, `Player:getRIDHistory`, `Player:getSmallLockedWorlds`, `Player:setBroadcastWorld`, `Player:getFriends`, `Player:addFriend`, `Player:removeFriend`, `Player:getLifeGoals`, `Player:getBiweeklyQuests`, `Player:getGrowpassPoints`, `Player:addGrowpassPoints`, `Player:setGrowpassPoints`, `Player:adjustBlockHitCount`, `Player:getAdjustedBlockHitCount`, `Player:getPing`, `Player:getDungeonScrolls`, `Player:setDungeonScrolls`, `Player:hasGrowID`, `Player:addNote`, `Player:setAAPEnabled`, `Player:setCustomAutofarmDelay`, `Player:getGameVersion`, `Player:getItemEffects`, `Player:visualPunch`, `Player:visualBuild`, `Player:getLastOnline`, `Player:earnAchievement`, `Player:getAchievements`, `Player:getActivePet`, `Player:getEffects`, `Player:setEffects`, `Player:deleteEffects`, `Player:getOverlappingTiles`, `Player:setLegendaryWizardTask`, `Player:hasAccessToTile`, `Player:isPublicTile`, `Player:getState`, `Player:hasRoleFlag`, `Player:moveToTile`, `Player:moveToPos`, `Player:isMoving`, `Player:getMovementError`, `Player:setLifeGoalQuestProgress`, `Player:setBiweeklyQuestProgress`, `Player:triggerFindGeiger`, `Player:setFishingWaitTime`, `Player:setSkinColor`, `Player:createGuild`

**Callbacks:** `onPlayerChatCallback`, `onBestWorldEndCallback`, `onPlayerCommandCallback`, `onPlayerDialogCallback`, `onPlayerLoginCallback`, `onPlayerFirstTimeLoginCallback`, `onPlayerRegisterCallback`, `onPlayerActionCallback`, `onPlayerEnterWorldCallback`, `onPlayerValidateWorldCallback`, `onPlayerLeaveWorldCallback`, `onPlayerDisconnectCallback`, `onPlayerDeathCallback`, `onPlayerTradeCallback`, `onPlayerBoostClaimCallback`, `onPlayerTrashCallback`, `onPlayerRecycleCallback`, `onPlayerCrimeCallback`, `onPlayerSurgeryCallback`, `onPlayerKillCallback`, `onPlayerPunchPlayerCallback`, `onPlayerPunchNPCCallback`, `onPlayerProviderCallback`, `onPlayerHarmonicCallback`, `onPlayerGeigerCallback`, `onPlayerCatchGhostCallback`, `onPlayerDNACallback`, `onPlayerXPCallback`, `onPlayerFirePutOutCallback`, `onPlayerGemsObtainedCallback`, `onPlayerEarnGrowtokenCallback`, `onPlayerTrainFishCallback`, `onPlayerVariantCallback`, `onPlayerRawPacketCallback`, `onServerReceiveRawPacketCallback`, `onPlayerDropCallback`, `onPlayerLevelUPCallback`, `onPlayerEquipClothingCallback`, `onPlayerUnequipClothingCallback`, `onPlayerEquippedClothingCallback`, `onPlayerUnequippedClothingCallback`, `onPlayerPickupItemCallback`, `onPlayerEnterDoorCallback`, `onPlayerPlantCallback`, `onPlayerHarvestCallback`, `onPlayerCatchFishCallback`, `onTileWrenchCallback`, `onPlayerWrenchCallback`, `onPlayerBlessingClaimCallback`, `onPlayerConvertItemCallback`, `onPlayerAddFriendCallback`, `onTileBreakCallback`, `onTilePlaceCallback`, `onTilePlacedCallback`, `onTilePunchCallback`, `onPlayerConsumableCallback`, `onEventChangedCallback`, `onPlayerTick`, `onWorldTick`, `onWorldLoaded`, `onWorldOffloaded`, `onTick`, `onDiscordMessageCreateCallback`, `onDiscordButtonClickCallback`, `onDiscordFormSubmitCallback`, `onDiscordBotReadyCallback`, `onDiscordSlashCommandCallback`, `onPlayerDungeonEntitySlainCallback`, `onPlayerStartopiaCallback`, `onPlayerPunchCallback`, `onPlayerCookingCallback`, `onHTTPRequest`, `onPlayerActivateTileCallback`, `onPlayerVendingBuyCallback`, `onPlayerSpliceSeedCallback`, `onPlayerCardBattleCallback`, `onPlayerDepositCallback`, `onGetTileExtraDataCallback`, `onPlayerRoleChangedCallback`, `onPlayerLoseCardBattleCallback`, `onLeaderboardEndCallback`, `onPlayerEarnAchievementCallback`, `onPlayerSewCallback`, `onPlayerPetBattleCallback`, `onPlayerGemsChangedCallback`, `onPlayerCoinsChangedCallback`, `onPlayerPlaymodAddedCallback`, `onPlayerPlaymodRemovedCallback`, `onPlayerFishingStatusCallback`, `onPlayerStateChangedCallback`, `onPlayerMovedCallback`, `onServerStopCallback`, `onPlayerInfectCallback`, `onNameChangedCallback`, `onPlayerRetrieveCallback`, `onToolsUsedCallback`

**Global Functions:** `registerLuaPlaymod`, `registerLuaCommand`, `registerLuaEvent`, `registerLuaDailyEvent`, `registerLuaAchievement`, `registerLuaItem`, `getItem`, `getItemsCount`, `getMaxItems`, `getRealGTItemsCount`, `getServerPlayers`, `getServerWorlds`, `getAllPlayers`, `getAllWorlds`, `getAllGuilds`, `reloadScripts`, `reloadConfigs`, `reloadItems`, `getPlayer`, `getPlayerByName`, `savePlayer`, `getActiveDailyOffers`, `getEventOffers`, `getCurrentServerEvent`, `getCurrentServerDailyEvent`, `getStoreItems`, `getIOTMItem`, `getEasterBuyTime`, `isDailyOfferPurchased`, `addDailyOfferPurchased`, `getEasterEggs`, `formatStoreTime`, `getTopPlayerByBalance`, `getTopWorldByVisitors`, `print`, `getServerName`, `getServerID`, `getNewsBanner`, `getNewsBannerDimensions`, `getTodaysDate`, `getTodaysEvents`, `getMaxLevel`, `getCurrentEventDescription`, `getCurrentDailyEventDescription`, `getCurrentRoleDayDescription`, `resetColor`, `formatTime`, `getAchievementsCount`, `getWorld`, `getGuild`, `getWorldByName`, `saveWorld`, `worldExists`, `getActiveWorlds`, `getCorruptedSouls`, `saveDataToServer`, `loadDataFromServer`, `saveStringToServer`, `loadStringFromServer`, `addWorldMenuWorld`, `removeWorldMenuWorld`, `hideWorldMenuDefaultSpecialWorlds`, `addSocialPortalButton`, `getCurrencyShortName`, `getCurrencyLongName`, `getCurrencyMediumName`, `getCurrencyIcon`, `addSidebarButton`, `removeSidebarButton`, `parseText`, `getBlessingName`, `getBlessingInfo`, `getBlessingRarity`, `setGemEvent`, `setXPEvent`, `getGemEvent`, `getXPEvent`, `setEvent`, `setDailyEvent`, `queueRestart`, `getRoles`, `getTitles`, `getPlaymods`, `getHighestPriorityRole`, `getEcoQuantity`, `getEcoQuantityPlayers`, `getEcoQuantityWorlds`, `createRedeemCode`, `setPlaymodDuration`, `setBroadcastWorld`, `getJimDailyQuest`, `deleteAccount`, `deleteWorld`, `deleteGuild`, `getServerDefaultPort`, `getEvents`, `getDailyEvents`, `getItemEffects`, `getWorldEffects`, `getPlayerEffects`, `getRoleQuestDay`, `getAchievements`, `getMachineCaps`, `hasFeatureEnabled`, `createTemplate`, `applyTemplate`, `getTemplates`, `hasTemplate`, `deleteTemplate`, `includeClientFile`, `enableCaching`, `disableCaching`, `getServerDiscordLink`, `getServerDiscordHowToPlay`, `deleteExport`, `addCombinerRecipe`, `removeCombinerRecipe`, `getCombinerRecipes`, `getSpecialStoreItems`, `setGuildCreatePriceSSUP`, `setGuildCreatePriceSUP`, `setGuildCreatePriceNormal`

**World:** `World:getName`, `World:getOwner`, `World:setOwner`, `World:removeOwner`, `World:addPunishment`, `World:removePunishment`, `World:getPunishment`, `World:getAllPunishments`, `World:getID`, `World:getTile`, `World:spawnItem`, `World:spawnGems`, `World:adjustGems`, `World:onLoot`, `World:useItemEffect`, `World:useItemTileEffect`, `World:getPlayers`, `World:getPlayersCount`, `World:getVisiblePlayersCount`, `World:isGameActive`, `World:onGameWinHighestScore`, `World:updateClothing`, `World:onCreateChatBubble`, `World:onCreateExplosion`, `World:setTileForeground`, `World:setTileBackground`, `World:getWorldSizeX`, `World:getWorldSizeY`, `World:getWorldType`, `World:getTiles`, `World:getEmptyTiles`, `World:getNoCollisionTiles`, `World:getDroppedItems`, `World:getTileDroppedItems`, `World:addXP`, `World:setPlayerPosition`, `World:removeDroppedItem`, `World:removeDroppedItemsByID`, `World:removeAllDroppedItems`, `World:updateTile`, `World:sendPlayerMessage`, `World:punchTile`, `World:placeTile`, `World:hasTileAccess`, `World:hasAccess`, `World:addTileAccess`, `World:addAccess`, `World:removeTileAccess`, `World:removeAllTileAccess`, `World:removeAccess`, `World:kill`, `World:setClothing`, `World:createNPC`, `World:removeNPC`, `World:findNPCByName`, `World:getAllNPC`, `World:redeemCode`, `World:setWeather`, `World:getWorldLock`, `World:getMagplantRemoteTile`, `World:setMagplantRemoteTile`, `World:hasFlag`, `World:addFlag`, `World:useConsumable`, `World:spawnGhost`, `World:findPathByTile`, `World:isNuked`, `World:nuke`, `World:removeNuke`, `World:getGuildID`, `World:getMachineCap`, `World:setMachineCap`, `World:getMachineCaps`, `World:removeMachineCap`, `World:getEffects`, `World:setEffects`, `World:deleteEffects`, `World:getCached`, `World:delete`, `World:save`, `World:new`, `World:newFromTemplate`, `World:newFromGlobalTemplate`, `World:hasAccessByType`, `World:setTileOwner`, `World:export`, `World:import`

---

## Player

The Player class represents a player. Use these methods to interact with player data, inventory, appearance, and more.

### `Player:getName()`
Returns the name for this avatar.
- **Returns:** `string`

### `Player:enterWorld(worldName, notification, bypass)`
Runs the enter world operation for this avatar. It uses worldName, notification, optional bypass.
- **Params:** `worldName`, `notification`, `bypass`
- **Returns:** `void`

### `Player:leaveWorld()`
Runs the leave world operation for this avatar.
- **Returns:** `void`

### `Player:punchBlock(x, y)`
Runs the punch block operation for this avatar. It uses x, y.
- **Params:** `x`, `y`
- **Returns:** `void`

### `Player:placeBlock(x, y, itemID)`
Runs the place block operation for this avatar. It uses x, y, itemID.
- **Params:** `x`, `y`, `itemID`
- **Returns:** `void`

### `Player:getCleanName()`
Returns the clean name for this avatar.
- **Returns:** `string`

### `Player:getRealName()`
Returns the real name for this avatar.
- **Returns:** `string`

### `Player:getRealCleanName()`
Returns the real clean name for this avatar.
- **Returns:** `string`

### `Player:getTotalWorldLocks()`
Returns the total world locks for this avatar.
- **Returns:** `number`

### `Player:getUserID()`
Returns the user ID for this avatar.
- **Returns:** `number`

### `Player:getPosX()`
Returns the pos x for this avatar.
- **Returns:** `number`

### `Player:getPosY()`
Returns the pos y for this avatar.
- **Returns:** `number`

### `Player:getBlockPosX()`
Returns the block pos x for this avatar.
- **Returns:** `number`

### `Player:getBlockPosY()`
Returns the block pos y for this avatar.
- **Returns:** `number`

### `Player:getMiddlePosX()`
Returns the middle pos x for this avatar.
- **Returns:** `number`

### `Player:getMiddlePosY()`
Returns the middle pos y for this avatar.
- **Returns:** `number`

### `Player:getNetID()`
Returns the net ID for this avatar.
- **Returns:** `number`

### `Player:hasMod(modID)`
Checks whether this avatar has mod. It uses modID.
- **Params:** `modID`
- **Returns:** `boolean`

### `Player:hasRole(roleID)`
Checks whether this avatar has role. It uses roleID.
- **Params:** `roleID`
- **Returns:** `boolean`

### `Player:setRole(roleID)`
Sets the role for this avatar. It uses roleID.
- **Params:** `roleID`
- **Returns:** `void`

### `Player:addMod(modID, value)`
Adds mod data or value to this avatar. It uses modID, value.
- **Params:** `modID`, `value`
- **Returns:** `void`

### `Player:removeMod(modID)`
Removes the mod from this avatar. It uses modID.
- **Params:** `modID`
- **Returns:** `void`

### `Player:getMod(modID)`
Returns the active effect for the given mod ID, or nil.
- **Params:** `modID`
- **Returns:** `ActiveEffects?`

### `Player:changeItem(itemID, itemCount, addBackpack)`
Runs the change item operation for this avatar. It uses itemID, itemCount, addBackpack.
- **Params:** `itemID`, `itemCount`, `addBackpack`
- **Returns:** `boolean`

### `Player:getItemAmount(itemID)`
Returns the item amount for this avatar.
- **Params:** `itemID`
- **Returns:** `number`

### `Player:getItemAmountBackpack(itemID)`
Returns the item amount backpack for this avatar.
- **Params:** `itemID`
- **Returns:** `number`

### `Player:getXP()`
Returns the XP for this avatar.
- **Returns:** `number`

### `Player:setXP(xp)`
Sets the XP for this avatar. It uses xp.
- **Params:** `xp`
- **Returns:** `void`

### `Player:removeXP(xp)`
Removes the XP from this avatar. It uses xp.
- **Params:** `xp`
- **Returns:** `void`

### `Player:getLevel()`
Returns the level for this avatar.
- **Returns:** `number`

### `Player:getStats(statType)`
Returns the stats for this avatar.
- **Params:** `statType`
- **Returns:** `number`

### `Player:setStats(statType, statNumber)`
Sets the stats for this avatar. It uses statType, statNumber.
- **Params:** `statType`, `statNumber`
- **Returns:** `void`

### `Player:getRequiredXP()`
Returns the required XP for this avatar.
- **Returns:** `number`

### `Player:getGems()`
Returns the gems for this avatar.
- **Returns:** `number`

### `Player:addGems(gems, instantSet, progressQuests)`
Adds gems to the avatar, updates the gem display, and optionally progresses gem-related quests.
- **Params:** `gems`, `instantSet`, `progressQuests`
- **Returns:** `void`

### `Player:removeGems(gems, instantSet)`
Removes gems from the avatar and updates the gem display. Returns false if the avatar doesn't have enough.
- **Params:** `gems`, `instantSet`
- **Returns:** `boolean`

### `Player:setGems(gems, instantSet)`
Sets the avatar gem balance and updates the client display according to the instant flag. Returns true.
- **Params:** `gems`, `instantSet`
- **Returns:** `boolean`

### `Player:updateGems(instantSet)`
Refreshes the avatar gem display on the client.
- **Params:** `instantSet`
- **Returns:** `void`

### `Player:getAutofarm()`
Returns the autofarm for this avatar.
- **Returns:** `PlayerAutofarm`

### `Player:onConsoleMessage(message, delay)`
Triggers the console message behavior for this avatar. It uses message, optional delay.
- **Params:** `message`, `delay`
- **Returns:** `void`

### `Player:playAudio(message)`
Plays the audio for the target client. It uses message.
- **Params:** `message`
- **Returns:** `void`

### `Player:onDialogRequest(message, delay, callback)`
Shows a dialog. If callback is a function, it is registered for the dialog name found after end_dialog| in the message.
- **Params:** `message`, `delay`, `callback`
- **Returns:** `void`

### `Player:onStoreRequest(message, delay)`
Triggers the store request behavior for this avatar. It uses message, optional delay.
- **Params:** `message`, `delay`
- **Returns:** `void`

### `Player:onStorePurchaseResult(message, delay)`
Triggers the store purchase result behavior for this avatar. It uses message, optional delay.
- **Params:** `message`, `delay`
- **Returns:** `void`

### `Player:onTalkBubble(netID, message, persistMessage, delay)`
Triggers the talk bubble behavior for this avatar. It uses netID, message, persistMessage, optional delay.
- **Params:** `netID`, `message`, `persistMessage`, `delay`
- **Returns:** `void`

### `Player:onTextOverlay(message, delay)`
Triggers the text overlay behavior for this avatar. It uses message, optional delay.
- **Params:** `message`, `delay`
- **Returns:** `void`

### `Player:canFit(items)`
Checks whether the avatar inventory can fit the items. items is a table of { id, count } pairs.
- **Params:** `items`
- **Returns:** `boolean`

### `Player:getCoins()`
Returns the coins for this avatar.
- **Returns:** `number`

### `Player:addCoins(coins)`
Adds coins data or value to this avatar. It uses coins.
- **Params:** `coins`
- **Returns:** `void`

### `Player:setCoins(coins)`
Sets the coins for this avatar. It uses coins.
- **Params:** `coins`
- **Returns:** `void`

### `Player:removeCoins(coins, progressQuests)`
Removes the coins from this avatar. It uses coins, progressQuests.
- **Params:** `coins`, `progressQuests`
- **Returns:** `boolean`

### `Player:progressQuests(itemID, itemCount)`
Runs the progress quests operation for this avatar. It uses itemID, itemCount.
- **Params:** `itemID`, `itemCount`
- **Returns:** `void`

### `Player:upgradeInventorySpace(size)`
Runs the upgrade inventory space operation for this avatar. It uses size.
- **Params:** `size`
- **Returns:** `void`

### `Player:removeInventorySpace(size)`
Removes the inventory space from this avatar. It uses size.
- **Params:** `size`
- **Returns:** `void`

### `Player:setInventorySpace(newSize)`
Sets the inventory space for this avatar. It uses newSize.
- **Params:** `newSize`
- **Returns:** `void`

### `Player:isMaxInventorySpace()`
Checks whether this avatar is max inventory space.
- **Returns:** `boolean`

### `Player:getInventorySize()`
Returns the inventory size for this avatar.
- **Returns:** `number`

### `Player:onRedeemMenu()`
Triggers the redeem menu behavior for this avatar.
- **Returns:** `void`

### `Player:getWorldName()`
Returns the world name for this avatar.
- **Returns:** `string`

### `Player:getWorld()`
Returns the world for this avatar.
- **Returns:** `World`

### `Player:onGrow4GoodDonate()`
Triggers the grow4 good donate behavior for this avatar.
- **Returns:** `void`

### `Player:getMods()`
Returns all active effects for this avatar.
- **Returns:** `{ActiveEffects}`

### `Player:getClothingItemID(index)`
Returns the clothing item ID for this avatar.
- **Params:** `index`
- **Returns:** `number`

### `Player:getSubscription(subType)`
Returns the subscription of the given type, or nil.
- **Params:** `subType`
- **Returns:** `PlayerSubscription?`

### `Player:addSubscription(Type, exp)`
Adds a subscription of the given type. exp is the expiry timestamp; 0 makes it permanent.
- **Params:** `Type`, `exp`
- **Returns:** `PlayerSubscription`

### `Player:removeSubscription(type)`
Removes the subscription from this avatar. It uses type.
- **Params:** `type`
- **Returns:** `void`

### `Player:getPlaytime()`
Returns the playtime for this avatar.
- **Returns:** `number`

### `Player:setPlaytime(time)`
Sets the playtime for this avatar. It uses time.
- **Params:** `time`
- **Returns:** `void`

### `Player:addPlaytime(time)`
Adds playtime data or value to this avatar. It uses time.
- **Params:** `time`
- **Returns:** `void`

### `Player:getAccountCreationTime()`
Returns the account creation time for this avatar.
- **Returns:** `number`

### `Player:setAccountCreationTime(time)`
Sets the account creation time for this avatar. It uses time.
- **Params:** `time`
- **Returns:** `void`

### `Player:getAccountCreationDateStr()`
Returns the account creation date str for this avatar.
- **Returns:** `string`

### `Player:getTransformProfileButtons()`
Returns the transform profile buttons for this avatar.
- **Returns:** `string`

### `Player:onTradeHistoryUI(targetPlayer)`
Triggers the trade history UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onBackpackUI(targetPlayer)`
Triggers the backpack UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onMentorshipUI()`
Triggers the mentorship UI behavior for this avatar.
- **Returns:** `void`

### `Player:onVouchersUI()`
Triggers the vouchers UI behavior for this avatar.
- **Returns:** `void`

### `Player:onNameIconsUI(targetPlayer)`
Triggers the name icons UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onWrenchIconsUI(targetPlayer)`
Triggers the wrench icons UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onTitlesUI(targetPlayer)`
Triggers the titles UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onAchievementsUI(targetPlayer)`
Triggers the achievements UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:onClothesUI(targetPlayer)`
Triggers the clothes UI behavior for this avatar. It uses optional targetPlayer.
- **Params:** `targetPlayer`
- **Returns:** `void`

### `Player:getClassicProfileContent(catType, flags)`
Returns the classic profile tab content. catType: 1 level up, 2 skills, 3 quests, 4 badges, 5 cheats, 6 locked worlds. flags is only used by the locked worlds tab.
- **Params:** `catType`, `flags`
- **Returns:** `string`

### `Player:getDiscordID()`
Returns the discord ID for this avatar.
- **Returns:** `string`

### `Player:onLinkDiscordUI()`
Triggers the link discord UI behavior for this avatar.
- **Returns:** `void`

### `Player:onUnlinkDiscordUI()`
Triggers the unlink discord UI behavior for this avatar.
- **Returns:** `void`

### `Player:getUnlockedAchievementsCount()`
Returns the unlocked achievements count for this avatar.
- **Returns:** `number`

### `Player:getBackpackUsedSize()`
Returns the backpack used size for this avatar.
- **Returns:** `number`

### `Player:onFavItemsUI()`
Triggers the fav items UI behavior for this avatar.
- **Returns:** `void`

### `Player:onOnlineStatusUI()`
Triggers the online status UI behavior for this avatar.
- **Returns:** `void`

### `Player:getOnlineStatus()`
Returns the online status for this avatar.
- **Returns:** `number`

### `Player:onPersonalizeWrenchUI()`
Triggers the personalize wrench UI behavior for this avatar.
- **Returns:** `void`

### `Player:getHomeWorldID()`
Returns the home world ID for this avatar.
- **Returns:** `number`

### `Player:getProfileGuildInfo()`
Returns the profile guild info for this avatar.
- **Returns:** `string`

### `Player:getSubscriptionInfo()`
Returns the subscription info for this avatar.
- **Returns:** `string`

### `Player:getCardBattleInfo()`
Returns the card battle info for this avatar.
- **Returns:** `string`

### `Player:getProfileAccessButton()`
Returns the profile access button for this avatar.
- **Returns:** `string`

### `Player:getProfileGuildJoinButton()`
Returns the profile guild join button for this avatar.
- **Returns:** `string`

### `Player:onBillboardUI()`
Triggers the billboard UI behavior for this avatar.
- **Returns:** `void`

### `Player:onNotebookUI()`
Triggers the notebook UI behavior for this avatar.
- **Returns:** `void`

### `Player:onGrowpassUI()`
Triggers the growpass UI behavior for this avatar.
- **Returns:** `void`

### `Player:onGrowmojiUI()`
Triggers the growmoji UI behavior for this avatar.
- **Returns:** `void`

### `Player:onGrow4GoodUI()`
Triggers the grow4 good UI behavior for this avatar.
- **Returns:** `void`

### `Player:onTradeScanUI()`
Triggers the trade scan UI behavior for this avatar.
- **Returns:** `void`

### `Player:getGuildID()`
Returns the guild ID for this avatar.
- **Returns:** `number`

### `Player:onGuildNotebookUI()`
Triggers the guild notebook UI behavior for this avatar.
- **Returns:** `void`

### `Player:onProfileUI(world, tab)`
Triggers the profile UI behavior for this avatar. It uses world, tab.
- **Params:** `world`, `tab`
- **Returns:** `void`

### `Player:onAddNotification(texture, message, audio, num, delay)`
Triggers the add notification behavior for this avatar. It uses texture, message, audio, num, optional delay.
- **Params:** `texture`, `message`, `audio`, `num`, `delay`
- **Returns:** `void`

### `Player:onParticleEffect(particleID, posX, posY, num, num2, delay)`
Triggers the particle effect behavior for this avatar. It uses particleID, posX, posY, num, num2, optional delay.
- **Params:** `particleID`, `posX`, `posY`, `num`, `num2`, `delay`
- **Returns:** `void`

### `Player:setNextDialogRGBA(R, G, B, A)`
Sets the next dialog RGBA for this avatar. It uses R, G, B, A.
- **Params:** `R`, `G`, `B`, `A`
- **Returns:** `void`

### `Player:resetDialogColor()`
Resets the dialog color for this avatar.
- **Returns:** `void`

### `Player:setNextDialogBorderRGBA(R, G, B, A)`
Sets the next dialog border RGBA for this avatar. It uses R, G, B, A.
- **Params:** `R`, `G`, `B`, `A`
- **Returns:** `void`

### `Player:updateStats(world, type, amount)`
Updates the stats for this avatar. It uses world, type, optional amount.
- **Params:** `world`, `type`, `amount`
- **Returns:** `void`

### `Player:getCountry()`
Returns the country for this avatar.
- **Returns:** `string`

### `Player:setCountry(country)`
Sets the country for this avatar. It uses country.
- **Params:** `country`
- **Returns:** `void`

### `Player:getPlatform()`
Returns the platform for this avatar.
- **Returns:** `string`

### `Player:sendVariant(variantList, delay, netID)`
Sends a variant list packet to the online avatar. variantList is a table of strings, numbers, {x, y} vectors or {x, y, z} vectors.
- **Params:** `variantList`, `delay`, `netID`
- **Returns:** `void`

### `Player:sendAction(action_str)`
Sends the action to the target client or service. It uses action_str.
- **Params:** `action_str`
- **Returns:** `void`

### `Player:getInventoryItems()`
Returns the inventory items for this avatar.
- **Returns:** `{InventoryItem}`

### `Player:disconnect()`
Runs the disconnect operation for this avatar.
- **Returns:** `void`

### `Player:sendRawPacket(data)`
Sends the raw packet to the target client or service. It uses data.
- **Params:** `data`
- **Returns:** `void`

### `Player:getType()`
Returns the type for this avatar.
- **Returns:** `number`

### `Player:isFacingLeft()`
Checks whether this avatar is facing left.
- **Returns:** `boolean`

### `Player:isOnline()`
Checks whether this avatar is online.
- **Returns:** `boolean`

### `Player:addTitle(title_id)`
Adds title data or value to this avatar. It uses title_id.
- **Params:** `title_id`
- **Returns:** `void`

### `Player:hasTitle(title_id)`
Checks whether this avatar has title. It uses title_id.
- **Params:** `title_id`
- **Returns:** `boolean`

### `Player:removeTitle(title_id)`
Removes the title from this avatar. It uses title_id.
- **Params:** `title_id`
- **Returns:** `void`

### `Player:getActiveTitles()`
Returns the active titles for this avatar.
- **Returns:** `{any}`

### `Player:addActiveTitle(title_id)`
Adds active title data or value to this avatar. It uses title_id.
- **Params:** `title_id`
- **Returns:** `void`

### `Player:removeActiveTitle(title_id)`
Removes the active title from this avatar. It uses title_id.
- **Params:** `title_id`
- **Returns:** `void`

### `Player:addMail(mail)`
Adds a mail to the mailbox. Takes { titleID, titleLabel, titleDescription, longDescription, expireTime, rewards = { { id, count } } }.
- **Params:** `mail`
- **Returns:** `void`

### `Player:clearMailbox()`
Clears the mailbox for this avatar.
- **Returns:** `void`

### `Player:setNickname(nickname)`
Sets the nickname for this avatar. It uses nickname.
- **Params:** `nickname`
- **Returns:** `void`

### `Player:resetNickname()`
Resets the nickname for this avatar.
- **Returns:** `void`

### `Player:getBankBalance()`
Returns the bank balance for this avatar.
- **Returns:** `number`

### `Player:addBankBalance(balance)`
Adds bank balance data or value to this avatar. It uses balance.
- **Params:** `balance`
- **Returns:** `void`

### `Player:removeBankBalance(balance)`
Removes the bank balance from this avatar. It uses balance.
- **Params:** `balance`
- **Returns:** `boolean`

### `Player:setBankBalance(balance)`
Sets the bank balance for this avatar. It uses balance.
- **Params:** `balance`
- **Returns:** `void`

### `Player:setCountryFlagForeground(item_id)`
Sets the country flag foreground for this avatar. It uses item_id.
- **Params:** `item_id`
- **Returns:** `void`

### `Player:setCountryFlagBackground(item_id)`
Sets the country flag background for this avatar. It uses item_id.
- **Params:** `item_id`
- **Returns:** `void`

### `Player:getCountryFlagForeground()`
Returns the country flag foreground for this avatar.
- **Returns:** `number`

### `Player:getCountryFlagBackground()`
Returns the country flag background for this avatar.
- **Returns:** `number`

### `Player:addLevel(level)`
Adds level data or value to this avatar. It uses level.
- **Params:** `level`
- **Returns:** `void`

### `Player:removeLevel(level)`
Removes the level from this avatar. It uses level.
- **Params:** `level`
- **Returns:** `void`

### `Player:setLevel(level)`
Sets the level for this avatar. It uses level.
- **Params:** `level`
- **Returns:** `void`

### `Player:ban(modDuration, reason, punishedBy, banDevice, banIP)`
Runs the ban operation for this avatar. It uses modDuration, reason, punishedBy, banDevice, banIP.
- **Params:** `modDuration`, `reason`, `punishedBy`, `banDevice`, `banIP`
- **Returns:** `void`

### `Player:setRoleQuestLevel(type, newLevel)`
Sets the role quest level for this avatar. It uses type, newLevel.
- **Params:** `type`, `newLevel`
- **Returns:** `void`

### `Player:getRoleQuestLevel(type)`
Returns the role quest level for this avatar.
- **Params:** `type`
- **Returns:** `number`

### `Player:getIP()`
Returns the ip for this avatar.
- **Returns:** `string`

### `Player:getRID()`
Returns the rid for this avatar.
- **Returns:** `string`

### `Player:setPassword(tankIDPass)`
Sets the password for this avatar. It uses tankIDPass.
- **Params:** `tankIDPass`
- **Returns:** `void`

### `Player:getEmail()`
Returns the email for this avatar.
- **Returns:** `string`

### `Player:getBackpackItems()`
Returns the backpack items for this avatar.
- **Returns:** `{InventoryItem}`

### `Player:getGender()`
Returns the gender for this avatar.
- **Returns:** `number`

### `Player:hasActiveBlessing(blessingID)`
Checks whether this avatar has active blessing. It uses blessingID.
- **Params:** `blessingID`
- **Returns:** `boolean`

### `Player:hasBlessing(blessingID)`
Checks whether this avatar has blessing. It uses blessingID.
- **Params:** `blessingID`
- **Returns:** `boolean`

### `Player:removeBlessing(blessingID)`
Removes the blessing from this avatar. It uses blessingID.
- **Params:** `blessingID`
- **Returns:** `void`

### `Player:addBlessing(blessingID)`
Adds blessing data or value to this avatar. It uses blessingID.
- **Params:** `blessingID`
- **Returns:** `void`

### `Player:checkPassword(password)`
Runs the check password operation for this avatar. It uses password.
- **Params:** `password`
- **Returns:** `boolean`

### `Player:getDiscordInvites()`
Returns the discord invites for this avatar.
- **Returns:** `number`

### `Player:doAction(str)`
Runs the do action operation for this avatar. It uses str.
- **Params:** `str`
- **Returns:** `void`

### `Player:doRawPacket(data)`
Runs the do raw packet operation for this avatar. It uses data.
- **Params:** `data`
- **Returns:** `void`

### `Player:getAltAccounts()`
Returns the alt accounts for this avatar.
- **Returns:** `{Player}`

### `Player:getRole()`
Returns the role for this avatar.
- **Returns:** `any`

### `Player:getTitles()`
Returns the titles for this avatar.
- **Returns:** `{any}`

### `Player:getOwnedWorlds()`
Returns the owned worlds for this avatar.
- **Returns:** `{number}`

### `Player:getRecentWorlds()`
Returns the recent worlds for this avatar.
- **Returns:** `{number}`

### `Player:getAccessWorlds()`
Returns the access worlds for this avatar.
- **Returns:** `{number}`

### `Player:getIPHistory()`
Returns the iphistory for this avatar.
- **Returns:** `{string}`

### `Player:getRIDHistory()`
Returns the ridhistory for this avatar.
- **Returns:** `{string}`

### `Player:getSmallLockedWorlds()`
Returns the small locked worlds for this avatar.
- **Returns:** `{number}`

### `Player:setBroadcastWorld(worldName)`
Sets the broadcast world for this avatar. It uses worldName.
- **Params:** `worldName`
- **Returns:** `void`

### `Player:getFriends()`
Returns the friends for this avatar.
- **Returns:** `{number}`

### `Player:addFriend(second_player)`
Adds friend data or value to this avatar. It uses second_player.
- **Params:** `second_player`
- **Returns:** `void`

### `Player:removeFriend(second_player)`
Removes the friend from this avatar. It uses second_player.
- **Params:** `second_player`
- **Returns:** `void`

### `Player:getLifeGoals()`
Returns the life goals for this avatar.
- **Returns:** `{any}`

### `Player:getBiweeklyQuests()`
Returns the biweekly quests for this avatar.
- **Returns:** `{any}`

### `Player:getGrowpassPoints()`
Returns the growpass points for this avatar.
- **Returns:** `number`

### `Player:addGrowpassPoints(points)`
Adds growpass points data or value to this avatar. It uses points.
- **Params:** `points`
- **Returns:** `void`

### `Player:setGrowpassPoints(points)`
Sets the growpass points for this avatar. It uses points.
- **Params:** `points`
- **Returns:** `void`

### `Player:adjustBlockHitCount(adjust)`
Runs the adjust block hit count operation for this avatar. It uses adjust.
- **Params:** `adjust`
- **Returns:** `void`

### `Player:getAdjustedBlockHitCount()`
Returns the adjusted block hit count for this avatar.
- **Returns:** `number`

### `Player:getPing()`
Returns the ping for this avatar.
- **Returns:** `number`

### `Player:getDungeonScrolls()`
Returns the dungeon scrolls for this avatar.
- **Returns:** `number`

### `Player:setDungeonScrolls(scrolls)`
Sets the dungeon scrolls for this avatar. It uses scrolls.
- **Params:** `scrolls`
- **Returns:** `void`

### `Player:hasGrowID()`
Checks whether this avatar has grow id.
- **Returns:** `boolean`

### `Player:addNote(note)`
Adds note data or value to this avatar. It uses note.
- **Params:** `note`
- **Returns:** `void`

### `Player:setAAPEnabled(aapEnabled)`
Sets the aapenabled for this avatar. It uses aapEnabled.
- **Params:** `aapEnabled`
- **Returns:** `void`

### `Player:setCustomAutofarmDelay(delay)`
Sets the custom autofarm delay for this avatar. It uses delay.
- **Params:** `delay`
- **Returns:** `void`

### `Player:getGameVersion()`
Returns the game version for this avatar.
- **Returns:** `number`

### `Player:getItemEffects()`
Returns the item effects for this avatar.
- **Returns:** `any`

### `Player:visualPunch(tile)`
Runs the visual punch operation for this avatar. It uses tile.
- **Params:** `tile`
- **Returns:** `void`

### `Player:visualBuild(tile)`
Runs the visual build operation for this avatar. It uses tile.
- **Params:** `tile`
- **Returns:** `void`

### `Player:getLastOnline()`
Returns the last online for this avatar.
- **Returns:** `number`

### `Player:earnAchievement(type)`
Awards the achievement to this avatar. It uses type.
- **Params:** `type`
- **Returns:** `void`

### `Player:getAchievements()`
Returns the achievements for this avatar.
- **Returns:** `{any}`

### `Player:getActivePet()`
Returns the active pet for this avatar.
- **Returns:** `any`

### `Player:getEffects()`
Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this avatar.
- **Returns:** `any`

### `Player:setEffects(effects)`
Sets the custom effects for this avatar. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- **Params:** `effects`
- **Returns:** `void`

### `Player:deleteEffects()`
Deletes the effects resource.
- **Returns:** `void`

### `Player:getOverlappingTiles()`
Returns array of overlapping tiles with player.
- **Returns:** `{Tile}`

### `Player:setLegendaryWizardTask(currentTaskNum)`
Set legendary wizard task ID for player.
- **Params:** `currentTaskNum`
- **Returns:** `void`

### `Player:hasAccessToTile(tile, itemID, isSilent, ignoreReach)`
Check if player has access to tile.
- **Params:** `tile`, `itemID`, `isSilent`, `ignoreReach`
- **Returns:** `boolean`

### `Player:isPublicTile(tile)`
Check whatever the tile is public to the player or not.
- **Params:** `tile`
- **Returns:** `boolean`

### `Player:getState()`
Returns last registered state of the player.
- **Returns:** `number`

### `Player:hasRoleFlag(flag)`
Check if player has role flag, returns boolean.
- **Params:** `flag`
- **Returns:** `boolean`

### `Player:moveToTile(tile)`
NPC only (created with world:createNPC). Pathfinds to the tile. Returns false if the path is blocked or the tile belongs to another world.
- **Params:** `tile`
- **Returns:** `boolean`

### `Player:moveToPos(x, y)`
NPC only. Pathfinds to integer pixel coordinates inside the world. Returns false on failure.
- **Params:** `x`, `y`
- **Returns:** `boolean`

### `Player:isMoving()`
NPC only. Returns true while the NPC is still following a path.
- **Returns:** `boolean`

### `Player:getMovementError()`
NPC only. Returns the last movement error message, or nil.
- **Returns:** `string?`

### `Player:setLifeGoalQuestProgress(taskID, value)`
Sets the completed value of the life goal task with the given task ID. Completes it when the target is reached.
- **Params:** `taskID`, `value`
- **Returns:** `void`

### `Player:setBiweeklyQuestProgress(taskID, value)`
Sets the completed value of the biweekly quest task with the given task ID. Completes it when the target is reached.
- **Params:** `taskID`, `value`
- **Returns:** `void`

### `Player:triggerFindGeiger()`
Triggers the found-Geiger event for this avatar in its current world.
- **Returns:** `void`

### `Player:setFishingWaitTime(time)`
Overrides the fishing wait time for this avatar.
- **Params:** `time`
- **Returns:** `void`

### `Player:setSkinColor(r, g, b, a)`
Sets the skin color for this avatar and refreshes its appearance.
- **Params:** `r`, `g`, `b`, `a`
- **Returns:** `void`

### `Player:createGuild(guildName, guildStatement)`
Creates a guild in the world the avatar owns. Errors if the avatar is already in a guild, doesn't own a World Lock world, or the name/statement is invalid (name 3-16 chars, statement 3-32 chars).
- **Params:** `guildName`, `guildStatement`
- **Returns:** `void`

---

## Callbacks

Register callbacks to respond to game events. Each callback receives specific parameters from the game.

### `onPlayerChatCallback(function(world, player, message) ... end)`
Registers or documents the player chat callback. It receives world, player, message.
- **Params:** `world`, `player`, `message`

### `onBestWorldEndCallback(function(world, score) ... end)`
Registers or documents the best world end callback. It receives world, score.
- **Params:** `world`, `score`

### `onPlayerCommandCallback(function(world, player, command) ... end)`
Registers or documents the player command callback. It receives world, player, command.
- **Params:** `world`, `player`, `command`

### `onPlayerDialogCallback(function(world, player, dialogName) ... end)`
Registers or documents the player dialog response callback. It receives world, player, dialogName.
- **Params:** `world`, `player`, `dialogName`

### `onPlayerLoginCallback(function(player) ... end)`
Registers or documents the player login callback. It receives player.
- **Params:** `player`

### `onPlayerFirstTimeLoginCallback(function(player) ... end)`
Registers or documents the first-time player login callback. It receives player.
- **Params:** `player`

### `onPlayerRegisterCallback(function(world, player) ... end)`
Registers or documents the player registration callback. It receives world, player.
- **Params:** `world`, `player`

### `onPlayerActionCallback(function(world, player, action) ... end)`
Registers or documents the player action packet callback. It receives world, player, action.
- **Params:** `world`, `player`, `action`

### `onPlayerEnterWorldCallback(function(world, player) ... end)`
Registers or documents the player entering a world callback. It receives world, player.
- **Params:** `world`, `player`

### `onPlayerValidateWorldCallback(function(world, player) ... end)`
Registers or documents the world validation for a player callback. It receives world, player.
- **Params:** `world`, `player`

### `onPlayerLeaveWorldCallback(function(world, player) ... end)`
Registers or documents the player leaving a world callback. It receives world, player.
- **Params:** `world`, `player`

### `onPlayerDisconnectCallback(function(player) ... end)`
Registers or documents the player disconnect callback. It receives player.
- **Params:** `player`

### `onPlayerDeathCallback(function(world, player, spikeKill) ... end)`
Registers or documents the player death callback. It receives world, player, spikeKill.
- **Params:** `world`, `player`, `spikeKill`

### `onPlayerTradeCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player trade callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onPlayerBoostClaimCallback(function(player) ... end)`
Registers or documents the player boost claim callback. It receives player.
- **Params:** `player`

### `onPlayerTrashCallback(function(world, player, itemID, itemCount) ... end)`
Registers or documents the player trashing an item callback. It receives world, player, itemID, itemCount.
- **Params:** `world`, `player`, `itemID`, `itemCount`

### `onPlayerRecycleCallback(function(world, player, itemID, itemCount, gems) ... end)`
Registers or documents the player recycling an item callback. It receives world, player, itemID, itemCount, gems.
- **Params:** `world`, `player`, `itemID`, `itemCount`, `gems`

### `onPlayerCrimeCallback(function(world, player, rewardID, rewardAmount) ... end)`
Registers or documents the player crime reward callback. It receives world, player, rewardID, rewardAmount.
- **Params:** `world`, `player`, `rewardID`, `rewardAmount`

### `onPlayerSurgeryCallback(function(world, player, resultID, resultAmount, targetPlayer) ... end)`
Registers or documents the player surgery result callback. It receives world, player, resultID, resultAmount, targetPlayer.
- **Params:** `world`, `player`, `resultID`, `resultAmount`, `targetPlayer`

### `onPlayerKillCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player kill event callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onPlayerPunchPlayerCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player punching another player callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onPlayerPunchNPCCallback(function(world, player, npc) ... end)`
Registers or documents the player punching an NPC callback. It receives world, player, npc.
- **Params:** `world`, `player`, `npc`

### `onPlayerProviderCallback(function(world, player, tile, itemID, itemAmount) ... end)`
Registers or documents the provider collection callback. It receives world, player, tile, itemID, itemAmount.
- **Params:** `world`, `player`, `tile`, `itemID`, `itemAmount`

### `onPlayerHarmonicCallback(function(world, player, tile, itemID, amount) ... end)`
Registers or documents the harmonic action reward callback. It receives world, player, tile, itemID, amount.
- **Params:** `world`, `player`, `tile`, `itemID`, `amount`

### `onPlayerGeigerCallback(function(world, player, itemID, amount) ... end)`
Registers or documents the Geiger action reward callback. It receives world, player, itemID, amount.
- **Params:** `world`, `player`, `itemID`, `amount`

### `onPlayerCatchGhostCallback(function(world, player, jarID, amount) ... end)`
Registers or documents the ghost catch reward callback. It receives world, player, jarID, amount.
- **Params:** `world`, `player`, `jarID`, `amount`

### `onPlayerDNACallback(function(world, player, resultID, resultAmount) ... end)`
Registers or documents the DNA result callback. It receives world, player, resultID, resultAmount.
- **Params:** `world`, `player`, `resultID`, `resultAmount`

### `onPlayerXPCallback(function(world, player, amount) ... end)`
Registers or documents the player XP change callback. It receives world, player, amount.
- **Params:** `world`, `player`, `amount`

### `onPlayerFirePutOutCallback(function(world, player, tile) ... end)`
Registers or documents the player putting out fire callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerGemsObtainedCallback(function(world, player, amount) ... end)`
Registers or documents the player obtaining gems callback. It receives world, player, amount.
- **Params:** `world`, `player`, `amount`

### `onPlayerEarnGrowtokenCallback(function(world, player, progressAmount) ... end)`
Registers or documents the player earning Growtoken progress callback. It receives world, player, progressAmount.
- **Params:** `world`, `player`, `progressAmount`

### `onPlayerTrainFishCallback(function(world, player) ... end)`
Registers or documents the player fish training callback. It receives world, player.
- **Params:** `world`, `player`

### `onPlayerVariantCallback(function(player, variant, delay, netID) ... end)`
Registers or documents the player variant packet callback. It receives player, variant, delay, netID.
- **Params:** `player`, `variant`, `delay`, `netID`

### `onPlayerRawPacketCallback(function(player, packet) ... end)`
Registers or documents the player raw packet callback. It receives player, packet.
- **Params:** `player`, `packet`

### `onServerReceiveRawPacketCallback(function(world, player, packet) ... end)`
Registers or documents the server receiving a raw packet callback. It receives world, player, packet.
- **Params:** `world`, `player`, `packet`

### `onPlayerDropCallback(function(world, player, itemID, itemCount) ... end)`
Registers or documents the player dropping an item callback. It receives world, player, itemID, itemCount.
- **Params:** `world`, `player`, `itemID`, `itemCount`

### `onPlayerLevelUPCallback(function(world, player, level) ... end)`
Registers or documents the player level up callback. It receives world, player, level.
- **Params:** `world`, `player`, `level`

### `onPlayerEquipClothingCallback(function(world, player, itemID) ... end)`
Registers or documents the player equipping clothing callback. It receives world, player, itemID.
- **Params:** `world`, `player`, `itemID`

### `onPlayerUnequipClothingCallback(function(world, player, itemID) ... end)`
Registers or documents the player unequipping clothing callback. It receives world, player, itemID.
- **Params:** `world`, `player`, `itemID`

### `onPlayerEquippedClothingCallback(function(world, player, itemID) ... end)`
Registers or documents the player clothing equipped confirmation callback. It receives world, player, itemID.
- **Params:** `world`, `player`, `itemID`

### `onPlayerUnequippedClothingCallback(function(world, player, itemID) ... end)`
Registers or documents the player clothing unequipped confirmation callback. It receives world, player, itemID.
- **Params:** `world`, `player`, `itemID`

### `onPlayerPickupItemCallback(function(world, player, itemID, itemCount) ... end)`
Registers or documents the player picking up an item callback. It receives world, player, itemID, itemCount.
- **Params:** `world`, `player`, `itemID`, `itemCount`

### `onPlayerEnterDoorCallback(function(world, player, doorTarget, doorID) ... end)`
Registers or documents the player entering a door callback. It receives world, player, doorTarget, doorID.
- **Params:** `world`, `player`, `doorTarget`, `doorID`

### `onPlayerPlantCallback(function(world, player, tile) ... end)`
Registers or documents the player planting on a tile callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerHarvestCallback(function(world, player, tile) ... end)`
Registers or documents the player harvesting a tile callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerCatchFishCallback(function(world, player, rewardID, rewardAmount) ... end)`
Registers or documents the player catching fish or fishing reward callback. It receives world, player, rewardID, rewardAmount.
- **Params:** `world`, `player`, `rewardID`, `rewardAmount`

### `onTileWrenchCallback(function(world, player, tile) ... end)`
Registers or documents the tile wrench action callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerWrenchCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player wrench action callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onPlayerBlessingClaimCallback(function(world, player, blessingID) ... end)`
Registers or documents the player blessing claim callback. It receives world, player, blessingID.
- **Params:** `world`, `player`, `blessingID`

### `onPlayerConvertItemCallback(function(world, player, itemID) ... end)`
Registers or documents the player item conversion callback. It receives world, player, itemID.
- **Params:** `world`, `player`, `itemID`

### `onPlayerAddFriendCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player adding a friend callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onTileBreakCallback(function(world, player, tile) ... end)`
Registers or documents the tile break callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onTilePlaceCallback(function(world, player, tile, itemID) ... end)`
Registers or documents the tile placement attempt callback. It receives world, player, tile, itemID.
- **Params:** `world`, `player`, `tile`, `itemID`

### `onTilePlacedCallback(function(world, player, tile) ... end)`
Registers or documents the tile placement completion callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onTilePunchCallback(function(world, player, tile) ... end)`
Registers or documents the tile punch callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerConsumableCallback(function(world, player, tile, itemID, targetPlayer) ... end)`
Registers or documents the player consumable use callback. It receives world, player, tile, itemID, targetPlayer.
- **Params:** `world`, `player`, `tile`, `itemID`, `targetPlayer`

### `onEventChangedCallback(function(eventID, oldEventID) ... end)`
Registers or documents the server event change callback. It receives eventID, oldEventID.
- **Params:** `eventID`, `oldEventID`

### `onPlayerTick(function(player) ... end)`
Registers or documents the player tick callback. It receives player.
- **Params:** `player`

### `onWorldTick(function(world) ... end)`
Registers or documents the world tick callback. It receives world.
- **Params:** `world`

### `onWorldLoaded(function(world) ... end)`
Registers or documents the world load callback. It receives world.
- **Params:** `world`

### `onWorldOffloaded(function(world) ... end)`
Registers or documents the world offload callback. It receives world.
- **Params:** `world`

### `onTick(function() ... end)`
Registers or documents the server tick callback. It receives no arguments.

### `onDiscordMessageCreateCallback(function(event) ... end)`
Registers or documents the Discord message creation callback. It receives event.
- **Params:** `event`

### `onDiscordButtonClickCallback(function(event) ... end)`
Registers or documents the Discord button click callback. It receives event.
- **Params:** `event`

### `onDiscordFormSubmitCallback(function(event) ... end)`
Registers or documents the Discord form submission callback. It receives event.
- **Params:** `event`

### `onDiscordBotReadyCallback(function() ... end)`
Registers or documents the Discord bot ready event callback. It receives no arguments.

### `onDiscordSlashCommandCallback(function(event) ... end)`
Registers or documents the Discord slash command callback. It receives event.
- **Params:** `event`

### `onPlayerDungeonEntitySlainCallback(function(world, player, entityType) ... end)`
Registers or documents the dungeon entity slain by a player callback. It receives world, player, entityType.
- **Params:** `world`, `player`, `entityType`

### `onPlayerStartopiaCallback(function(world, player, rewardID, rewardAmount, statusID) ... end)`
Registers or documents the Startopia reward callback. It receives world, player, rewardID, rewardAmount, statusID.
- **Params:** `world`, `player`, `rewardID`, `rewardAmount`, `statusID`

### `onPlayerPunchCallback(function(world, player, x, y) ... end)`
Registers or documents the player punch coordinates callback. It receives world, player, x, y.
- **Params:** `world`, `player`, `x`, `y`

### `onPlayerCookingCallback(function(world, player, resultID, resultAmount, accuracy) ... end)`
Registers or documents the player-cooking callback. The handler receives the world, player, result item ID, result amount and accuracy.
- **Params:** `world`, `player`, `resultID`, `resultAmount`, `accuracy`

### `onHTTPRequest(function(request) ... end)`
Registers or documents the incoming HTTP request callback. It receives request.
- **Params:** `request`

### `onPlayerActivateTileCallback(function(world, player, tile) ... end)`
Registers or documents the player activating a tile callback. It receives world, player, tile.
- **Params:** `world`, `player`, `tile`

### `onPlayerVendingBuyCallback(function(world, player, tile, itemID, itemCount) ... end)`
Registers or documents the player buying from vending callback. It receives world, player, tile, itemID, itemCount.
- **Params:** `world`, `player`, `tile`, `itemID`, `itemCount`

### `onPlayerSpliceSeedCallback(function(world, player, tile, seedID) ... end)`
Registers or documents the player splicing seeds callback. It receives world, player, tile, seedID.
- **Params:** `world`, `player`, `tile`, `seedID`

### `onPlayerCardBattleCallback(function(world, player, targetPlayer, rewardID, rewardAmount) ... end)`
Registers or documents the player card battle reward callback. It receives world, player, targetPlayer, rewardID, rewardAmount.
- **Params:** `world`, `player`, `targetPlayer`, `rewardID`, `rewardAmount`

### `onPlayerDepositCallback(function(world, player, tile, itemID, itemCount) ... end)`
Registers or documents the player depositing an item callback. It receives world, player, tile, itemID, itemCount.
- **Params:** `world`, `player`, `tile`, `itemID`, `itemCount`

### `onGetTileExtraDataCallback(function(world, tile, gameVersion, refPlayer) ... end)`
Registers or documents the tile extra-data request callback. It receives world, tile, gameVersion, refPlayer.
- **Params:** `world`, `tile`, `gameVersion`, `refPlayer`

### `onPlayerRoleChangedCallback(function(player, newRoleID, oldRoleID) ... end)`
Registers or documents the player role change callback. It receives player, newRoleID, oldRoleID.
- **Params:** `player`, `newRoleID`, `oldRoleID`

### `onPlayerLoseCardBattleCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player losing a card battle callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onLeaderboardEndCallback(function(player, leaderboardType, rank) ... end)`
Registers or documents the leaderboard completion callback. It receives player, leaderboardType, rank.
- **Params:** `player`, `leaderboardType`, `rank`

### `onPlayerEarnAchievementCallback(function(world, player, achievementType) ... end)`
Registers or documents the player earning an achievement callback. It receives world, player, achievementType.
- **Params:** `world`, `player`, `achievementType`

### `onPlayerSewCallback(function(world, player, resultID, resultAmount) ... end)`
Registers or documents the player sewing reward callback. It receives world, player, resultID, resultAmount.
- **Params:** `world`, `player`, `resultID`, `resultAmount`

### `onPlayerPetBattleCallback(function(world, player, targetPlayer) ... end)`
Registers or documents the player pet battle callback. It receives world, player, targetPlayer.
- **Params:** `world`, `player`, `targetPlayer`

### `onPlayerGemsChangedCallback(function(world, player, previousGems) ... end)`
Registers or documents the player gem balance change callback. It receives world, player, previousGems.
- **Params:** `world`, `player`, `previousGems`

### `onPlayerCoinsChangedCallback(function(world, player, previousCoins) ... end)`
Registers or documents the player coin balance change callback. It receives world, player, previousCoins.
- **Params:** `world`, `player`, `previousCoins`

### `onPlayerPlaymodAddedCallback(function(player, modType, lastsForSeconds, applier) ... end)`
Registers or documents the playmod added to a player callback. It receives player, modType, lastsForSeconds, applier.
- **Params:** `player`, `modType`, `lastsForSeconds`, `applier`

### `onPlayerPlaymodRemovedCallback(function(player, modType) ... end)`
Registers or documents the playmod removed from a player callback. It receives player, modType.
- **Params:** `player`, `modType`

### `onPlayerFishingStatusCallback(function(world, player, tile, status, itemID) ... end)`
Registers or documents the player fishing status update callback. It receives world, player, tile, status, itemID.
- **Params:** `world`, `player`, `tile`, `status`, `itemID`

### `onPlayerStateChangedCallback(function(world, player, new_state, old_state) ... end)`
Registers or documents the player state changed callback. It receives world, player, new_state, old_state.
- **Params:** `world`, `player`, `new_state`, `old_state`

### `onPlayerMovedCallback(function(world, player, current_x, current_y, previous_x, previous_y) ... end)`
Registers or documents the player moved callback. It receives world, player, current_x, current_y, previous_x, previous_y.
- **Params:** `world`, `player`, `current_x`, `current_y`, `previous_x`, `previous_y`

### `onServerStopCallback(function() ... end)`
Called when the server is stopping.

### `onPlayerInfectCallback(function(world, player, targetPlayer) ... end)`
Called when a player infects another player.
- **Params:** `world`, `player`, `targetPlayer`

### `onNameChangedCallback(function(world, player, oldName, changeType) ... end)`
Called when a player's name changes.
- **Params:** `world`, `player`, `oldName`, `changeType`

### `onPlayerRetrieveCallback(function(world, player, itemID, itemCount, tile) ... end)`
Called when a player retrieves an item from a tile.
- **Params:** `world`, `player`, `itemID`, `itemCount`, `tile`

### `onToolsUsedCallback(function(world, player, toolType, itemID, count) ... end)`
Called when a player uses a tool.
- **Params:** `world`, `player`, `toolType`, `itemID`, `count`

---

## Global Functions

Global utility functions available anywhere in your Lua scripts. No class prefix needed.

### `registerLuaPlaymod(config)`
Registers a playmod and returns its ID. Takes { modID, modName, onAddMessage, onRemoveMessage, iconID, changeSkin = {r, g, b, a}, modState = { ... }, changeMovementSpeed, changeAcceleration, changeGravity, changePunchStrength, changeBuildRange, changePunchRange, changeWaterMovementSpeed }. The first five fields are required.
- **Params:** `config`
- **Returns:** `number`

### `registerLuaCommand(config)`
Registers a command. Takes { command, roleRequired, description }. roleRequired 0 means no role restriction.
- **Params:** `config`
- **Returns:** `void`

### `registerLuaEvent(config)`
Registers a server event. Takes { id, title, description, message }.
- **Params:** `config`
- **Returns:** `void`

### `registerLuaDailyEvent(config)`
Registers a daily event. Takes { id, title, description }.
- **Params:** `config`
- **Returns:** `void`

### `registerLuaAchievement(config)`
Registers an achievement. Takes { id, icon_id, name, description }. id must be higher than 231.
- **Params:** `config`
- **Returns:** `void`

### `registerLuaItem(config)`
Registers a custom item (and its seed, ID + 1). id must be even and in 21000-24999. All fields are required: id, effect_id, editable_type, item_category, action_type, name, texture, texture_hash, item_kind, texture_x, texture_y, collision_type, extra_file, break_hits, reset_time, grow_time, clothing_type, rarity, description, on_equip, on_remove, playmod, chi ("Earth"|"Water"|"Fire"|other), is_farmable (1/0), hit_sound_type, extra_options, extra_options_2, punch_options, audio_volume, seed_base, seed_overlay, tree_base, tree_leaves, seed_color_r/g/b/a, tree_color_r/g/b/a.
- **Params:** `config`
- **Returns:** `void`

### `getItem(itemID)`
Returns the item for this Lua API.
- **Params:** `itemID`
- **Returns:** `Item`

### `getItemsCount()`
Returns the items count for this Lua API.
- **Returns:** `number`

### `getMaxItems()`
Returns the max items for this Lua API.
- **Returns:** `number`

### `getRealGTItemsCount()`
Returns the real gtitems count for this Lua API.
- **Returns:** `number`

### `getServerPlayers()`
Returns the server players for this Lua API.
- **Returns:** `{Player}`

### `getServerWorlds()`
Returns the server worlds for this Lua API.
- **Returns:** `{World}`

### `getAllPlayers()`
Returns the all players for this Lua API.
- **Returns:** `{Player}`

### `getAllWorlds()`
Returns the all worlds for this Lua API.
- **Returns:** `{World}`

### `getAllGuilds()`
Returns the all guilds for this Lua API.
- **Returns:** `{Guild}`

### `reloadScripts()`
Reloads scripts from disk or server state.
- **Returns:** `void`

### `reloadConfigs()`
Reloads configs from disk or server state. Returns whether the load succeeded.
- **Returns:** `boolean`

### `reloadItems()`
Reloads items from disk or server state.
- **Returns:** `void`

### `getPlayer(userID)`
Returns the player for this Lua API.
- **Params:** `userID`
- **Returns:** `Player`

### `getPlayerByName(playerName, client)`
Returns the players matching the name. client is optional.
- **Params:** `playerName`, `client`
- **Returns:** `{Player}`

### `savePlayer(player)`
Saves player to persistent storage.
- **Params:** `player`
- **Returns:** `void`

### `getActiveDailyOffers()`
Returns the active daily offers for this Lua API.
- **Returns:** `{ShopItem}`

### `getEventOffers()`
Returns the event offers for this Lua API.
- **Returns:** `{ShopItem}`

### `getCurrentServerEvent()`
Returns the current server event for this Lua API.
- **Returns:** `number`

### `getCurrentServerDailyEvent()`
Returns the current server daily event for this Lua API.
- **Returns:** `number`

### `getStoreItems()`
Returns the store items for this Lua API.
- **Returns:** `{ShopItem}`

### `getIOTMItem(itemID)`
Returns the iotmitem for this Lua API.
- **Params:** `itemID`
- **Returns:** `IOTM`

### `getEasterBuyTime(userID)`
Returns the easter buy time for this Lua API.
- **Params:** `userID`
- **Returns:** `number`

### `isDailyOfferPurchased(userID, storeItemID)`
Checks whether this Lua API is daily offer purchased.
- **Params:** `userID`, `storeItemID`
- **Returns:** `boolean`

### `addDailyOfferPurchased(userID, storeItemID)`
Adds daily offer purchased data or value to this Lua API. It uses userID, storeItemID.
- **Params:** `userID`, `storeItemID`
- **Returns:** `void`

### `getEasterEggs(userID)`
Returns the easter eggs for this Lua API.
- **Params:** `userID`
- **Returns:** `number`

### `formatStoreTime(targetTime, currentTime)`
Formats store time into a script-friendly string. It uses targetTime, currentTime.
- **Params:** `targetTime`, `currentTime`
- **Returns:** `string`

### `getTopPlayerByBalance()`
Returns the top player by balance for this Lua API.
- **Returns:** `Player`

### `getTopWorldByVisitors()`
Returns the top world by visitors for this Lua API.
- **Returns:** `World`

### `print(...)`
Prints its arguments to the server console, separated by spaces.
- **Params:** `...`
- **Returns:** `void`

### `getServerName()`
Returns the server name for this Lua API.
- **Returns:** `string`

### `getServerID()`
Returns the server ID for this Lua API.
- **Returns:** `number`

### `getNewsBanner()`
Returns the news banner for this Lua API.
- **Returns:** `string`

### `getNewsBannerDimensions()`
Returns the news banner dimensions for this Lua API.
- **Returns:** `string`

### `getTodaysDate()`
Returns the todays date for this Lua API.
- **Returns:** `string`

### `getTodaysEvents()`
Returns the todays events for this Lua API.
- **Returns:** `string`

### `getMaxLevel()`
Returns the max level for this Lua API.
- **Returns:** `number`

### `getCurrentEventDescription()`
Returns the current event description for this Lua API.
- **Returns:** `string`

### `getCurrentDailyEventDescription()`
Returns the current daily event description for this Lua API.
- **Returns:** `string`

### `getCurrentRoleDayDescription()`
Returns the current role day description for this Lua API.
- **Returns:** `string`

### `resetColor(message)`
Resets the color for this Lua API. It uses message.
- **Params:** `message`
- **Returns:** `string`

### `formatTime(targetTime, currentTime)`
Formats time into a script-friendly string. It uses targetTime, currentTime.
- **Params:** `targetTime`, `currentTime`
- **Returns:** `string`

### `getAchievementsCount()`
Returns the achievements count for this Lua API.
- **Returns:** `number`

### `getWorld(WorldID)`
Returns the world for this Lua API.
- **Params:** `WorldID`
- **Returns:** `World`

### `getGuild(GuildID)`
Returns the guild for this Lua API.
- **Params:** `GuildID`
- **Returns:** `Guild`

### `getWorldByName(worldName)`
Returns the world by name for this Lua API.
- **Params:** `worldName`
- **Returns:** `World`

### `saveWorld(world)`
Saves world to persistent storage.
- **Params:** `world`
- **Returns:** `void`

### `worldExists(worldName)`
Runs the world exists operation for this Lua API. It uses worldName.
- **Params:** `worldName`
- **Returns:** `boolean`

### `getActiveWorlds()`
Returns the active worlds for this Lua API.
- **Returns:** `{World}`

### `getCorruptedSouls(userID)`
Returns the corrupted souls for this Lua API.
- **Params:** `userID`
- **Returns:** `number`

### `saveDataToServer(uniqueID, data)`
Saves a table as JSON under the given unique ID.
- **Params:** `uniqueID`, `data`
- **Returns:** `void`

### `loadDataFromServer(uniqueID)`
Loads data from server from storage or server state. It uses uniqueID.
- **Params:** `uniqueID`
- **Returns:** `{any}`

### `saveStringToServer(uniqueID, data)`
Saves string to server to persistent storage. It uses uniqueID, data.
- **Params:** `uniqueID`, `data`
- **Returns:** `void`

### `loadStringFromServer(uniqueID)`
Loads string from server from storage or server state. It uses uniqueID.
- **Params:** `uniqueID`
- **Returns:** `string`

### `addWorldMenuWorld(world_id, display_name, decimal_color, is_priority)`
Adds world menu world data or value to this Lua API. It uses world_id, display_name, decimal_color, is_priority.
- **Params:** `world_id`, `display_name`, `decimal_color`, `is_priority`
- **Returns:** `void`

### `removeWorldMenuWorld(world_id)`
Removes the world menu world from this Lua API. It uses world_id.
- **Params:** `world_id`
- **Returns:** `void`

### `hideWorldMenuDefaultSpecialWorlds(hide_default_special_worlds)`
Runs the hide world menu default special worlds operation for this Lua API. It uses hide_default_special_worlds.
- **Params:** `hide_default_special_worlds`
- **Returns:** `void`

### `addSocialPortalButton(button_data, callback)`
Adds a social portal button. callback runs when the button is used.
- **Params:** `button_data`, `callback`
- **Returns:** `void`

### `getCurrencyShortName()`
Returns the currency short name for this Lua API.
- **Returns:** `string`

### `getCurrencyLongName()`
Returns the currency long name for this Lua API.
- **Returns:** `string`

### `getCurrencyMediumName()`
Returns the currency medium name for this Lua API.
- **Returns:** `string`

### `getCurrencyIcon()`
Returns the currency icon for this Lua API.
- **Returns:** `string`

### `addSidebarButton(sidebar_button)`
Adds sidebar button data or value to this Lua API. It uses sidebar_button.
- **Params:** `sidebar_button`
- **Returns:** `void`

### `removeSidebarButton(sidebar_button_name)`
Removes the sidebar button from this Lua API. It uses sidebar_button_name.
- **Params:** `sidebar_button_name`
- **Returns:** `void`

### `parseText(str)`
Parses text and returns the processed result. It uses str.
- **Params:** `str`
- **Returns:** `{string}`

### `getBlessingName(blessingID)`
Returns the blessing name for this Lua API.
- **Params:** `blessingID`
- **Returns:** `string`

### `getBlessingInfo(blessingID)`
Returns the blessing info for this Lua API.
- **Params:** `blessingID`
- **Returns:** `string`

### `getBlessingRarity(blessingID)`
Returns the blessing rarity for this Lua API.
- **Params:** `blessingID`
- **Returns:** `string`

### `setGemEvent(boostGem)`
Sets the gem event for this Lua API. It uses boostGem.
- **Params:** `boostGem`
- **Returns:** `void`

### `setXPEvent(boostXp)`
Sets the xpevent for this Lua API. It uses boostXp.
- **Params:** `boostXp`
- **Returns:** `void`

### `getGemEvent()`
Returns the gem event for this Lua API.
- **Returns:** `number`

### `getXPEvent()`
Returns the xpevent for this Lua API.
- **Returns:** `number`

### `setEvent(event_id)`
Sets the event for this Lua API. It uses event_id.
- **Params:** `event_id`
- **Returns:** `void`

### `setDailyEvent(daily_event_id)`
Sets the daily event for this Lua API. It uses daily_event_id.
- **Params:** `daily_event_id`
- **Returns:** `void`

### `queueRestart(in_seconds, full_restart, message)`
Runs the queue restart operation for this Lua API. It uses in_seconds, full_restart, optional message.
- **Params:** `in_seconds`, `full_restart`, `message`
- **Returns:** `void`

### `getRoles()`
Returns the roles for this Lua API.
- **Returns:** `{any}`

### `getTitles()`
Returns the titles for this Lua API.
- **Returns:** `{any}`

### `getPlaymods()`
Returns the playmods for this Lua API.
- **Returns:** `{any}`

### `getHighestPriorityRole()`
Returns the highest priority role for this Lua API.
- **Returns:** `any`

### `getEcoQuantity(itemID)`
Returns the eco quantity for this Lua API.
- **Params:** `itemID`
- **Returns:** `number`

### `getEcoQuantityPlayers(itemID)`
Returns the eco quantity players for this Lua API.
- **Params:** `itemID`
- **Returns:** `number`

### `getEcoQuantityWorlds(itemID)`
Returns the eco quantity worlds for this Lua API.
- **Params:** `itemID`
- **Returns:** `number`

### `createRedeemCode(config)`
Creates a redeem code and returns it (empty string on failure). Takes { redeemCode, obtainGems, obtainCoins, obtainRole, redeemItems = { {id, count} }, maxUses, requireLevel, requireRole, requireGrowID (1/0), requirePlaytime, requireAccountAge, redeemTitles = { {titleID} } }. An empty or over-16-char redeemCode generates a random one.
- **Params:** `config`
- **Returns:** `string`

### `setPlaymodDuration(playmod_id, seconds)`
Changes the duration of a playmod.
- **Params:** `playmod_id`, `seconds`
- **Returns:** `void`

### `setBroadcastWorld(worldName)`
Sets the broadcast world for this Lua API. It uses worldName.
- **Params:** `worldName`
- **Returns:** `void`

### `getJimDailyQuest()`
Returns the jim daily quest for this Lua API.
- **Returns:** `any`

### `deleteAccount(id)`
Deletes the account resource. It uses id.
- **Params:** `id`
- **Returns:** `void`

### `deleteWorld(id)`
Deletes the world resource. It uses id.
- **Params:** `id`
- **Returns:** `void`

### `deleteGuild(id)`
Deletes the guild resource. It uses id.
- **Params:** `id`
- **Returns:** `void`

### `getServerDefaultPort()`
Returns the server default port for this Lua API.
- **Returns:** `number`

### `getEvents()`
Returns the events for this Lua API.
- **Returns:** `{any}`

### `getDailyEvents()`
Returns the daily events for this Lua API.
- **Returns:** `{any}`

### `getItemEffects()`
Returns the item effects for this Lua API.
- **Returns:** `{any}`

### `getWorldEffects()`
Returns the world effects for this Lua API.
- **Returns:** `{any}`

### `getPlayerEffects()`
Returns the player effects for this Lua API.
- **Returns:** `{any}`

### `getRoleQuestDay()`
Returns the role quest day for this Lua API.
- **Returns:** `number`

### `getAchievements()`
Returns the achievements for this Lua API.
- **Returns:** `{any}`

### `getMachineCaps()`
Returns the machine caps for this Lua API.
- **Returns:** `{any}`

### `hasFeatureEnabled(name)`
Checks whether this Lua API has feature enabled. It uses name.
- **Params:** `name`
- **Returns:** `boolean`

### `createTemplate(backupName)`
Creates a server template (Diamond tier, max 10). Name is 3-32 chars of [a-zA-Z0-9._-] WITHOUT the .dat suffix.
- **Params:** `backupName`
- **Returns:** `boolean`

### `applyTemplate(backupName)`
Applies a template and restarts the server (Diamond tier). backupName MUST include the .dat suffix.
- **Params:** `backupName`
- **Returns:** `boolean`

### `getTemplates()`
Returns the templates for this Lua API.
- **Returns:** `{any}`

### `hasTemplate(backupName)`
Checks whether a template exists (Diamond tier). backupName MUST include the .dat suffix.
- **Params:** `backupName`
- **Returns:** `boolean`

### `deleteTemplate(backupName)`
Deletes a template (Diamond tier). backupName MUST include the .dat suffix.
- **Params:** `backupName`
- **Returns:** `boolean`

### `includeClientFile(url, name)`
Downloads a PNG/RTTEX/RTPACK from url and syncs it to clients under name. name must match interface/<name>.rttex or game/<name>.rttex. Returns { url, name, size, width, height, hash }.
- **Params:** `url`, `name`
- **Returns:** `any`

### `enableCaching(item_id)`
Enables caching for the target resource. It uses item_id.
- **Params:** `item_id`
- **Returns:** `void`

### `disableCaching(item_id)`
Disables caching for the target resource. It uses item_id.
- **Params:** `item_id`
- **Returns:** `void`

### `getServerDiscordLink()`
Returns the server Discord invite link from the config.
- **Returns:** `string`

### `getServerDiscordHowToPlay()`
Returns the how-to-play Discord link from the config.
- **Returns:** `string`

### `deleteExport(exportName)`
Deletes an exported world file. exportName must include the .dat suffix. Returns false if it doesn't exist.
- **Params:** `exportName`
- **Returns:** `boolean`

### `addCombinerRecipe(id_1, count_1, id_2, count_2, id_3, count_3, result_id, result_count, combiner_id, builder_level, cook_level, water, startopia_level)`
Adds a 3-ingredient combiner recipe. Optional: combiner_id (default 952), builder_level, cook_level, water (1/0), startopia_level.
- **Params:** `id_1`, `count_1`, `id_2`, `count_2`, `id_3`, `count_3`, `result_id`, `result_count`, `combiner_id`, `builder_level`, `cook_level`, `water`, `startopia_level`
- **Returns:** `void`

### `removeCombinerRecipe(id_1, count_1, id_2, count_2, id_3, count_3, result_id, result_count)`
Removes a combiner recipe matching the first eight arguments.
- **Params:** `id_1`, `count_1`, `id_2`, `count_2`, `id_3`, `count_3`, `result_id`, `result_count`
- **Returns:** `void`

### `getCombinerRecipes()`
Returns all combiner recipes as { id_1, id_2, id_3, count_1, count_2, count_3, result_id, result_count, combiner_id, builder_level, cook_level, startopia_level, need_water }.
- **Returns:** `{any}`

### `getSpecialStoreItems(player)`
Returns event-specific store button strings. The player is optional and used for per-player progress.
- **Params:** `player`
- **Returns:** `{string}`

### `setGuildCreatePriceSSUP(price)`
Sets the guild creation price for Super Supporters.
- **Params:** `price`
- **Returns:** `void`

### `setGuildCreatePriceSUP(price)`
Sets the guild creation price for Supporters.
- **Params:** `price`
- **Returns:** `void`

### `setGuildCreatePriceNormal(price)`
Sets the guild creation price for regular players.
- **Params:** `price`
- **Returns:** `void`

---

## World

The World class represents a Growtopia world. Use these methods to manage tiles, players, drops, and world properties.

### `World:getName()`
Returns the name for this world.
- **Returns:** `string`

### `World:getOwner()`
Returns the owner for this world.
- **Returns:** `Player`

### `World:setOwner(user_id)`
Sets the owner for this world. It uses user_id.
- **Params:** `user_id`
- **Returns:** `void`

### `World:removeOwner()`
Removes the owner from this world.
- **Returns:** `void`

### `World:addPunishment(player, type, expiresAt, reason, invoker_id)`
Adds a world punishment. expiresAt is stored as an absolute unix timestamp (use os.time() + seconds), not a duration.
- **Params:** `player`, `type`, `expiresAt`, `reason`, `invoker_id`
- **Returns:** `void`

### `World:removePunishment(player, type)`
Removes the punishment from this world. It uses player, type.
- **Params:** `player`, `type`
- **Returns:** `void`

### `World:getPunishment(player, type)`
Returns the punishment for this world.
- **Params:** `player`, `type`
- **Returns:** `any`

### `World:getAllPunishments()`
Returns the all punishments for this world.
- **Returns:** `{any}`

### `World:getID()`
Returns the ID for this world.
- **Returns:** `number`

### `World:getTile(x, y)`
Returns the tile for this world.
- **Params:** `x`, `y`
- **Returns:** `Tile`

### `World:spawnItem(x, y, itemID, itemCount, center_item)`
Spawns an item drop at the provided world coordinates. Returns the Drop, or nil if it couldn't spawn. center_item (1/0, default 1) adds a small random offset.
- **Params:** `x`, `y`, `itemID`, `itemCount`, `center_item`
- **Returns:** `Drop?`

### `World:spawnGems(x, y, gemsCount, player)`
Spawns gem drops at the provided world coordinates, optionally attributed to a player.
- **Params:** `x`, `y`, `gemsCount`, `player`
- **Returns:** `void`

### `World:adjustGems(player, tile, gemsCount, showParticles)`
Adjusts gems collected from a tile for the specified player and returns the gem count. showParticles: 1 shows particles.
- **Params:** `player`, `tile`, `gemsCount`, `showParticles`
- **Returns:** `number`

### `World:onLoot(player, tile, gemsCount)`
Runs the world loot handling logic for a player and tile.
- **Params:** `player`, `tile`, `gemsCount`
- **Returns:** `void`

### `World:useItemEffect(netID, itemID, secondNetID, effectDelay)`
Runs the use item effect operation for this world. It uses netID, itemID, secondNetID, effectDelay.
- **Params:** `netID`, `itemID`, `secondNetID`, `effectDelay`
- **Returns:** `void`

### `World:useItemTileEffect(tile, netID, itemID, reverse, effectDelay)`
Runs the use item tile effect operation for this world. It uses tile, netID, itemID, reverse, effectDelay.
- **Params:** `tile`, `netID`, `itemID`, `reverse`, `effectDelay`
- **Returns:** `void`

### `World:getPlayers()`
Returns the players for this world.
- **Returns:** `{Player}`

### `World:getPlayersCount(show_all)`
Returns the players count for this world.
- **Params:** `show_all`
- **Returns:** `number`

### `World:getVisiblePlayersCount()`
Returns the visible players count for this world.
- **Returns:** `number`

### `World:isGameActive()`
Checks whether this world is game active.
- **Returns:** `boolean`

### `World:onGameWinHighestScore()`
Triggers the game win highest score behavior for this world.
- **Returns:** `void`

### `World:updateClothing(player)`
Updates the clothing for this world. It uses player.
- **Params:** `player`
- **Returns:** `void`

### `World:onCreateChatBubble(posX, posY, message, persistMessage)`
Triggers the create chat bubble behavior for this world. It uses posX, posY, message, persistMessage.
- **Params:** `posX`, `posY`, `message`, `persistMessage`
- **Returns:** `void`

### `World:onCreateExplosion(posX, posY, radius, power)`
Triggers the create explosion behavior for this world. It uses posX, posY, radius, power.
- **Params:** `posX`, `posY`, `radius`, `power`
- **Returns:** `void`

### `World:setTileForeground(tile, id, visual_update, player)`
Sets the tile foreground for this world. It uses tile, id, optional visual_update, optional player.
- **Params:** `tile`, `id`, `visual_update`, `player`
- **Returns:** `void`

### `World:setTileBackground(tile, id, visual_update, player)`
Sets the tile background for this world. It uses tile, id, optional visual_update, optional player.
- **Params:** `tile`, `id`, `visual_update`, `player`
- **Returns:** `void`

### `World:getWorldSizeX()`
Returns the world size x for this world.
- **Returns:** `number`

### `World:getWorldSizeY()`
Returns the world size y for this world.
- **Returns:** `number`

### `World:getWorldType()`
Returns the world type for this world.
- **Returns:** `number`

### `World:getTiles()`
Returns the tiles for this world.
- **Returns:** `{Tile}`

### `World:getEmptyTiles()`
Returns the empty tiles for this world.
- **Returns:** `{Tile}`

### `World:getNoCollisionTiles()`
Returns the no collision tiles for this world.
- **Returns:** `{Tile}`

### `World:getDroppedItems()`
Returns the dropped items for this world.
- **Returns:** `{Drop}`

### `World:getTileDroppedItems(tile)`
Returns the tile dropped items for this world.
- **Params:** `tile`
- **Returns:** `{Drop}`

### `World:addXP(player, xp_amount)`
Adds XP data or value to this world. It uses player, xp_amount.
- **Params:** `player`, `xp_amount`
- **Returns:** `void`

### `World:setPlayerPosition(player, x, y, no_packet)`
Sets the player position for this world. It uses player, x, y, optional no_packet.
- **Params:** `player`, `x`, `y`, `no_packet`
- **Returns:** `void`

### `World:removeDroppedItem(uid)`
Removes the dropped item from this world. It uses uid.
- **Params:** `uid`
- **Returns:** `void`

### `World:removeDroppedItemsByID(id)`
Removes the dropped items by ID from this world. It uses id.
- **Params:** `id`
- **Returns:** `void`

### `World:removeAllDroppedItems()`
Removes the all dropped items from this world.
- **Returns:** `void`

### `World:updateTile(tile, player)`
Updates the tile for this world. It uses tile, optional player.
- **Params:** `tile`, `player`
- **Returns:** `void`

### `World:sendPlayerMessage(player, message)`
Sends the player message to the target client or service. It uses player, message.
- **Params:** `player`, `message`
- **Returns:** `void`

### `World:punchTile(tile, player)`
Runs the punch tile operation for this world. It uses tile, optional player.
- **Params:** `tile`, `player`
- **Returns:** `void`

### `World:placeTile(tile, id, player)`
Runs the place tile operation for this world. It uses tile, id, optional player.
- **Params:** `tile`, `id`, `player`
- **Returns:** `void`

### `World:hasTileAccess(player, tile)`
Checks whether the player has access to the specified tile.
- **Params:** `player`, `tile`
- **Returns:** `boolean`

### `World:hasAccess(player)`
Checks whether the player has world-level access.
- **Params:** `player`
- **Returns:** `boolean`

### `World:addTileAccess(player, tile)`
Adds tile access data or value to this world. It uses player, tile.
- **Params:** `player`, `tile`
- **Returns:** `void`

### `World:addAccess(player, admin_type)`
Adds access data or value to this world. It uses player, admin_type.
- **Params:** `player`, `admin_type`
- **Returns:** `void`

### `World:removeTileAccess(player, tile)`
Removes the tile access from this world. It uses player, tile.
- **Params:** `player`, `tile`
- **Returns:** `void`

### `World:removeAllTileAccess()`
Removes the all tile access from this world.
- **Returns:** `void`

### `World:removeAccess(player)`
Removes the access from this world. It uses player.
- **Params:** `player`
- **Returns:** `void`

### `World:kill(player, force_respawn_on_white_door)`
Kills the player in this world and optionally forces respawn on the white door.
- **Params:** `player`, `force_respawn_on_white_door`
- **Returns:** `void`

### `World:setClothing(player, item_id)`
Sets the clothing for this world. It uses player, item_id.
- **Params:** `player`, `item_id`
- **Returns:** `void`

### `World:createNPC(name, x, y)`
Creates the NPC resource or entry. It uses name, x, y.
- **Params:** `name`, `x`, `y`
- **Returns:** `Player`

### `World:removeNPC(player)`
Removes the NPC from this world. It uses player.
- **Params:** `player`
- **Returns:** `void`

### `World:findNPCByName(name)`
Runs the find npcby name operation for this world. It uses name.
- **Params:** `name`
- **Returns:** `{Player}`

### `World:getAllNPC()`
Returns the all NPC for this world.
- **Returns:** `{Player}`

### `World:redeemCode(player, code)`
Redeems the code for this world. It uses player, code.
- **Params:** `player`, `code`
- **Returns:** `void`

### `World:setWeather(weatherID)`
Sets the weather for this world. It uses weatherID.
- **Params:** `weatherID`
- **Returns:** `void`

### `World:getWorldLock()`
Returns the world lock for this world.
- **Returns:** `Tile`

### `World:getMagplantRemoteTile(player)`
Returns the magplant remote tile for this world.
- **Params:** `player`
- **Returns:** `Tile`

### `World:setMagplantRemoteTile(player, tile)`
Sets the magplant remote tile for this world. It uses player, tile.
- **Params:** `player`, `tile`
- **Returns:** `void`

### `World:hasFlag(flag)`
Checks whether this world has flag. It uses flag.
- **Params:** `flag`
- **Returns:** `boolean`

### `World:addFlag(flag)`
Adds flag data or value to this world. It uses flag.
- **Params:** `flag`
- **Returns:** `void`

### `World:useConsumable(player, tile, id, noCallback)`
Uses a consumable item for a player on a tile, optionally skipping callback execution.
- **Params:** `player`, `tile`, `id`, `noCallback`
- **Returns:** `void`

### `World:spawnGhost(tile, id, sb, wd, sp)`
Spawns ghost in the relevant game context. It uses tile, id, sb, wd, sp.
- **Params:** `tile`, `id`, `sb`, `wd`, `sp`
- **Returns:** `void`

### `World:findPathByTile(tile_1, tile_2, max_rad_x, max_rad_y)`
Runs the find path by tile operation for this world. It uses tile_1, tile_2, max_rad_x, max_rad_y.
- **Params:** `tile_1`, `tile_2`, `max_rad_x`, `max_rad_y`
- **Returns:** `{any}`

### `World:isNuked()`
Checks whether this world is nuked.
- **Returns:** `boolean`

### `World:nuke(ownerBanTime, adminsBanTime, everyoneElseBanTime)`
Nukes the world. Ban times are in minutes; pass 0 to skip that group.
- **Params:** `ownerBanTime`, `adminsBanTime`, `everyoneElseBanTime`
- **Returns:** `void`

### `World:removeNuke(unbanBannedUsers)`
Removes the nuke from this world. Pass 1 to also unban the users banned by it.
- **Params:** `unbanBannedUsers`
- **Returns:** `void`

### `World:getGuildID()`
Returns the guild ID for this world.
- **Returns:** `number`

### `World:getMachineCap(item_id)`
Returns the machine cap for this world.
- **Params:** `item_id`
- **Returns:** `number`

### `World:setMachineCap(item_id, item_count)`
Sets the machine cap for this world. It uses item_id, item_count.
- **Params:** `item_id`, `item_count`
- **Returns:** `void`

### `World:getMachineCaps()`
Returns the machine caps for this world.
- **Returns:** `{any}`

### `World:removeMachineCap(item_id)`
Removes the machine cap from this world. It uses item_id.
- **Params:** `item_id`
- **Returns:** `void`

### `World:getEffects()`
Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this world.
- **Returns:** `any`

### `World:setEffects(effects)`
Sets the custom effects for this world. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- **Params:** `effects`
- **Returns:** `void`

### `World:deleteEffects()`
Deletes the effects resource.
- **Returns:** `void`

### `World:getCached(item_id)`
Returns the cached for this world.
- **Params:** `item_id`
- **Returns:** `{Tile}`

### `World:delete()`
Runs the delete operation for this world.
- **Returns:** `void`

### `World:save()`
Runs the save operation for this world.
- **Returns:** `void`

### `World:new(name, sizeX, sizeY, worldType)`
Static: World.new(...). Creates a new unsaved world. Size max 255x255; worldType must be a valid world type.
- **Params:** `name`, `sizeX`, `sizeY`, `worldType`
- **Returns:** `World`

### `World:newFromTemplate(name, templateName)`
Static: World.newFromTemplate(...). Creates a new world from an exported template file.
- **Params:** `name`, `templateName`
- **Returns:** `World`

### `World:newFromGlobalTemplate(name, templateName)`
Static: World.newFromGlobalTemplate(...). Creates a new world from a global template file.
- **Params:** `name`, `templateName`
- **Returns:** `World`

### `World:hasAccessByType(player, adminType)`
Checks whether the player has the given admin type in this world.
- **Params:** `player`, `adminType`
- **Returns:** `boolean`

### `World:setTileOwner(tile, userID)`
Changes the owner of a small lock tile (and every tile it controls) to the given user ID.
- **Params:** `tile`, `userID`
- **Returns:** `void`

### `World:export()`
Exports this world to a .dat file named after the world (max 100 exports). Errors on an unsafe world name.
- **Returns:** `void`

### `World:import(importName)`
Imports a previously exported .dat file into this world. Errors if the file doesn't exist or the world is a guild world.
- **Params:** `importName`
- **Returns:** `void`

---
