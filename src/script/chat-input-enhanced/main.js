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
 * Replace a word in some text with another word.
 *
 * @param {string} original The original piece of text to modify
 * @param {string} insert The word to insert into that text
 * @param {Span} span The span of text to replace in the original.
 */
function replaceWord(original, insert, span) {
  const before = original.slice(0, span.start);
  const after = original.slice(span.end);
  return [before, insert, after].join("");
}

/**
 * Wrap a word in some text, by putting some text before & after it.
 *
 * @param {string} original The original piece of text to modify
 * @param {{ before: string, after: string }} wrap The text to wrap before & after it.
 * @param {Span} span The span of text to replace in the original.
 * @returns
 */
function wrapWord(original, wrap, span) {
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

function attachEvents() {
  const input = MessageArea.input;

  input.addEventListener("keydown", (event) => {
    const selection = {
      start: input.selectionStart,
      end: input.selectionEnd,
    };

    if (event.ctrlKey && event.key === "S") {
      event.preventDefault();
      input.value = wrapWord(
        input.value,
        { before: "~~", after: "~~" },
        selection,
      );
    }

    if (event.ctrlKey && event.key === "ArrowUp") {
      event.preventDefault();
      input.value = wrapWord(
        input.value,
        { before: "<sup>", after: "</sup>" },
        selection,
      );
    }

    if (event.ctrlKey && event.key === "ArrowDown") {
      event.preventDefault();
      input.value = wrapWord(
        input.value,
        { before: "<sub>", after: "</sub>" },
        selection,
      );
    }
  });
}

//#endregion

//#region Profile link

function attachProfileLink() {
  const character = carrion.drakensberg.getCurrentCharacter();
  const id = character.id;
  const href = `https://carrion.chat/character/${id}/`;
  const avatarDiv = MessageArea.avatar;
  const avatarImg = avatarDiv.querySelector("img");
  const avatarLink = template(`
    <a class="bbb-your-avatar-link" target="_blank"></a>
  `);
  avatarLink.setAttribute("href", href);
  avatarDiv.appendChild(avatarLink);
  avatarLink.appendChild(avatarImg);
}

//#endregion

//#region Main
function main() {
  installStyle(mainCss, "chat-input-enhanced", "main.css");
  attachEvents();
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
