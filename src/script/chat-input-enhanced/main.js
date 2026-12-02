const mainCss = $import("./main.scss");
const LOG_PREFIX = "[Chat Input Enhanced]";

//#region Boilerplate
/**
 * @param {string} html The template element. Must be only one root element.
 */
function template(html) {
  const t = document.createElement("div");
  t.innerHTML = html;
  return t.firstElementChild;
}

/**
 * Install a style sheet into the document.
 * @param {string} css The CSS content of this style element.
 * @param {string} origin The origin of this style sheet. That's this script's name.
 * @param {string} filename The name of this style sheet, e.g. "main.css"
 */
function installStyle(css, origin, filename) {
  const e = document.createElement("style");
  e.setAttribute("data-origin", origin);
  e.setAttribute("data-filename", filename);
  e.innerText = css;
  document.head.appendChild(e);
}

installStyle(mainCss, "chat-input-enhanced", "main.css");
//#endregion

//#region Carrion
/** @type {Carrion.ChatWindow} */
const carrion = unsafeWindow;
//#endregion

//#region Word editing

/**
 * @typedef {object} Span A range between two numbers.
 * @prop {number} start
 * @prop {number} end
 */

/**
 * Wrap a subset of text, by putting some text before & after it.
 *
 * @param {string} original The original piece of text to modify
 * @param {{ before: string, after: string }} wrap The text to wrap before & after it.
 * @param {Span} span The span of text to replace in the original.
 * @returns
 */
function wrapText(original, wrap, span) {
  const before = original.slice(0, span.start);
  const after = original.slice(span.end);
  const word = original.slice(span.start, span.end);
  return [before, wrap.before, word, wrap.after, after].join("");
}

//#endregion

//#region Message Input

class MessageArea {
  /**
   * Your character's avatar. This contains an image element.
   * @public
   * @type {HTMLDivElement}
   */
  static get avatar() {
    return document.querySelector("#input-avatar");
  }

  /**
   * The message input field.
   * @public
   * @type {HTMLTextAreaElement}
   */
  static get input() {
    return document.querySelector("#message-input");
  }

  /**
   * The message formatting toolbar.
   * @public
   * @type {HTMLDivElement}
   */
  static get formattingToolbar() {
    return document.querySelector("#formatting-toolbar");
  }

  /**
   * The containing message input area.
   * @public
   * @type {HTMLDivElement}
   */
  static get inputArea() {
    return document.querySelector(".input-area");
  }
}

//#endregion

//#region Events

/**
 * Wrap the current text in the input with some text before and after.
 * This also updates the selection to keep it on/around whatever text it occupied previously.
 *
 * @param {string} before
 * @param {string} after
 */
function wrapInputText(before, after) {
  const input = MessageArea.input;
  const selection = {
    start: input.selectionStart,
    end: input.selectionEnd,
  };

  input.value = wrapText(input.value, { before, after }, selection);
  input.setSelectionRange(
    selection.start + before.length,
    selection.end + before.length,
  );
}

/**
 * Attach keyboard events to the message input.
 */
function attachEvents() {
  const input = MessageArea.input;

  input.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key === "s") {
      event.preventDefault();
      wrapInputText("~~", "~~");
    }

    if (event.ctrlKey && event.key === "ArrowUp") {
      event.preventDefault();
      wrapInputText("<sup>", "</sup>");
    }

    if (event.ctrlKey && event.key === "ArrowDown") {
      event.preventDefault();
      wrapInputText("<sub>", "</sub>");
    }
  });
}

/**
 * Update tooltip text on existing buttons.
 */
function updateTooltips() {
  const toolbar = MessageArea.formattingToolbar;

  /** @type {HTMLButtonElement} */
  const superscript = toolbar.querySelector(`[data-format="superscript"]`);
  superscript.title = "Superscript (Ctrl+Up)";

  /** @type {HTMLButtonElement} */
  const subscript = toolbar.querySelector(`[data-format="subscript"]`);
  subscript.title = "Subscript (Ctrl+Down)";
}

/**
 * Install keyboard shortcut features to the message input element.
 */
function installShortcuts() {
  attachEvents();
  updateTooltips();
}

//#endregion

//#region Profile link

function attachProfileLink() {
  const character = carrion.drakensberg.getCurrentCharacter();
  const id = character.id;
  const href = `https://carrion.chat/character/${id}/`;
  const avatarDiv = MessageArea.avatar;
  const avatarImg = avatarDiv.querySelector("img");
  /** @type {HTMLAnchorElement} */
  const avatarLink = template(`
    <a class="bbb-your-avatar-link" target="_blank"></a>
  `);
  avatarLink.href = href;
  avatarDiv.appendChild(avatarLink);
  avatarLink.appendChild(avatarImg);
}

//#endregion

//#region Main
function main() {
  installStyle(mainCss, "chat-input-enhanced", "main.css");
  installShortcuts();
  attachProfileLink();
}

window.addEventListener("chat-ready", () => {
  try {
    main();
    console.debug(LOG_PREFIX, "Started.");
  } catch (ex) {
    console.error(LOG_PREFIX, "Failed to start:", ex);
  }
});
//#endregion
