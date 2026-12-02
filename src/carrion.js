/** @typedef {("red"|"orange"|"yellow"|"green"|"blue"|"purple"|"pink"|"brown"|"teal"|"white"|"black"|"gray"|"dull_red"|"dull_orange"|"dull_yellow"|"dull_green"|"dull_blue"|"dull_purple"|"dull_pink"|"dull_brown"|"dull_teal")} Carrion.Color */
/** @typedef {("bot"|"admin"|"janitor"|"pre-alpha"|"alpha"|"subscriber"|"recruiter-1"|"broke-the-website")} Carrion.CharacterBadge */

/**
 * @typedef {object} Carrion.Bookmark
 * @prop {number} character_id The numeric character ID
 * @prop {string} name The character name
 * @prop {string} added_at The date the character was added to bookmarks.
 */

/**
 * @typedef {object} Carrion.ChatWindow
 * @prop {Carrion.Drakensberg} [drakensberg] The drakensberg service
 * @prop {Carrion.SocialManager} [socialManager] The social manager service
 */

/**
 * @typedef {object} Carrion.CurrentCharacter
 * @prop {number} id The character ID
 * @prop {string} name The character's name
 * @prop {string} avatar The character's avatar URL
 */

/**
 * @typedef {object} Carrion.Drakensberg
 * @prop {() => Carrion.CurrentCharacter} getCurrentCharacter Get the current character.
 * @prop {(username: string) => string | undefined} getAvatar Get a user's avatar URL.
 * @prop {(username: string) => Carrion.CharacterBadge[] | undefined} getBadges Get any badge roles related to a user.
 */

/**
 * @typedef {object} Carrion.SocialManager
 * @prop {() => Carrion.Bookmark[]} getBookmarks Get the character's
 */
