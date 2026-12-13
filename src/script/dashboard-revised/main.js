const mainCss = $import("./styles/main.scss");
const LOG_PREFIX = "[Dashboard Revised]";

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
//#endregion

//#region Tools
/**
 * Repeat a string N times.
 *
 * @example
 * repeat(3, "hi") // "hihihi";
 *
 * @param {number} num The number of times to repeat the string.
 * @param {string} string The string.
 * @returns The string repeated N times.
 */
function repeatStr(num, string) {
  return new Array(num).fill(string).join("");
}
//#endregion

//#region Page
const PAGE = {
  /** @type {HTMLDivElement} */
  get mainContent() {
    return document.querySelector("#main-content");
  },
  /** @type {HTMLDivElement} */
  get mainContainer() {
    return document.querySelector("#main-content > .container");
  },
  /** @type {HTMLDivElement} */
  get characterGrid() {
    return document.querySelector(".character-grid");
  },
  /** @type {HTMLDivElement} */
  get dashboardHeader() {
    return document.querySelector(".dashboard-header");
  },
  /** @type {HTMLDivElement} */
  get sortControls() {
    return document.querySelector("div:has(> #sort-select)");
  },
  /** @type {HTMLDivElement} */
  get dashboardControls() {
    return this.sortControls?.parentElement;
  },
  /** @type {HTMLDivElement} */
  get notificationCenter() {
    return document.querySelector("#notification-center");
  },
};
//#endregion

//#region Character view controls
class CharacterViewControls {
  constructor() {
    /** @type {HTMLDivElement} */
    this.viewControls = template(`
    <div class="bbb-dashboard-view-controls">
      <button type="button" class="bbb-dashboard-button bbb-dashboard-view-compact">
        <span class="bbb-dashboard-icon bbb-dashboard-icon-view-compact">
          ${repeatStr(9, "<span></span>")}
        </span>
      </button>
      <button type="button" class="bbb-dashboard-button bbb-dashboard-view-standard">
        <span class="bbb-dashboard-icon bbb-dashboard-icon-view-standard">
          ${repeatStr(4, "<span></span>")}
        </span>
      </button>
    </div>
    `);

    /** @type {HTMLDivElement} */
    this.viewAsCompactBtn = this.viewControls.querySelector(
      ".bbb-dashboard-view-compact",
    );

    /** @type {HTMLDivElement} */
    this.viewAsStandardBtn = this.viewControls.querySelector(
      ".bbb-dashboard-view-standard",
    );

    this.viewAsCompactBtn.addEventListener("click", () =>
      this.setViewAsCompact(),
    );
    this.viewAsStandardBtn.addEventListener("click", () =>
      this.setViewAsStandard(),
    );
  }

  setViewAsCompact() {
    PAGE.characterGrid.classList.add("bbb-dashboard-as-compact");
    this.viewAsCompactBtn.classList.remove("bbb-dashboard-inactive");
    this.viewAsStandardBtn.classList.add("bbb-dashboard-inactive");
    GM_setValue("view", "compact");
  }

  setViewAsStandard() {
    PAGE.characterGrid.classList.remove("bbb-dashboard-as-compact");
    this.viewAsStandardBtn.classList.remove("bbb-dashboard-inactive");
    this.viewAsCompactBtn.classList.add("bbb-dashboard-inactive");
    GM_setValue("view", "standard");
  }
}

const characterView = new CharacterViewControls();
//#endregion

//#region Notification controls
function createNotifControls() {
  const notificationHeader = PAGE.notificationCenter.querySelector(
    ".notification-header",
  );

  /** @type {HTMLButtonElement} */
  const notifControl = template(`
    <button type="button" class="bbb-dashboard-button bbb-dashboard-focus-btn">
      <span>Focus</span>
    </button>
  `);

  notifControl.addEventListener("click", () => {
    if (notifControl.classList.contains("bbb-dashboard-on")) {
      notifControl.classList.remove("bbb-dashboard-on");
      PAGE.characterGrid.classList.remove("bbb-dashboard-focus-notifs");
    } else {
      notifControl.classList.add("bbb-dashboard-on");
      PAGE.characterGrid.classList.add("bbb-dashboard-focus-notifs");
    }
  });

  notificationHeader.appendChild(notifControl);
}
//#endregion

//#region Character tile alterations
function createCompactChatButtons() {
  /** @type {HTMLAnchorElement[]} */
  const chatButtons = [
    ...document.querySelectorAll(
      `.character-card .btn-primary[href^="/chat/"]`,
    ),
  ];
  for (const chatButton of chatButtons) {
    const clone = chatButton.cloneNode();
    chatButton.classList.add("bbb-dashboard-when-not-in-compact");
    clone.classList.add("bbb-dashboard-when-in-compact");
    clone.innerText = "Chat";
    chatButton.insertAdjacentElement("afterend", clone);
  }
}
//#endregion

//#region Main
function main() {
  console.log(LOG_PREFIX, "Starting");
  if (!PAGE.characterGrid) {
    console.error(LOG_PREFIX, "Failed to find a character grid");
    return;
  }

  installStyle(mainCss, "dashboard-revised", "main.css");
  PAGE.sortControls.insertAdjacentElement(
    "afterend",
    characterView.viewControls,
  );
  createNotifControls();
  createCompactChatButtons();

  switch (GM_getValue("view")) {
    case "standard":
      characterView.setViewAsStandard();
      break;
    case "compact":
      characterView.setViewAsCompact();
      break;
    default:
      characterView.setViewAsStandard();
      break;
  }
}

main();
//#endregion
