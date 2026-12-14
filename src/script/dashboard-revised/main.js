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

/**
 * Mark a button element as active.
 * @param {HTMLButtonElement} button
 */
function markButtonActive(button) {
  button.classList.remove("bbb-dashboard-inactive");
  button.classList.add("bbb-dashboard-active");
}

/**
 * Mark a button element as inactive.
 * @param {HTMLButtonElement} button
 */
function markButtonInactive(button) {
  button.classList.remove("bbb-dashboard-active");
  button.classList.add("bbb-dashboard-inactive");
}

/**
 * Mark a button as neither active nor inactive.
 * @param {HTMLButtonElement} button
 */
function markButtonUnset(button) {
  button.classList.remove("bbb-dashboard-active");
  button.classList.remove("bbb-dashboard-inactive");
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
    <div class="bbb-dashboard-button-set">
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
  }

  setViewAsCompact() {
    PAGE.characterGrid.classList.add("bbb-dashboard-as-compact");
    markButtonActive(this.viewAsCompactBtn);
    markButtonInactive(this.viewAsStandardBtn);
    GM_setValue("view", "compact");
  }

  setViewAsStandard() {
    PAGE.characterGrid.classList.remove("bbb-dashboard-as-compact");
    markButtonActive(this.viewAsStandardBtn);
    markButtonInactive(this.viewAsCompactBtn);
    GM_setValue("view", "standard");
  }

  /**
   * Install the CharacterView HTML on the page.
   */
  install() {
    PAGE.sortControls.insertAdjacentElement(
      "afterend",
      characterView.viewControls,
    );

    this.viewAsCompactBtn.addEventListener("click", () =>
      this.setViewAsCompact(),
    );
    this.viewAsStandardBtn.addEventListener("click", () =>
      this.setViewAsStandard(),
    );
  }

  /**
   * Load the CharacterView settings from state.
   */
  load() {
    switch (GM_getValue("view")) {
      case "standard":
        this.setViewAsStandard();
        break;
      case "compact":
        this.setViewAsCompact();
        break;
      default:
        this.setViewAsStandard();
        break;
    }
  }
}

const characterView = new CharacterViewControls();
//#endregion

//#region Character sort controls
class CharacterSortControls {
  constructor() {
    /**
     * Whether to have autosort active.
     */
    this.autosort = false;

    /** @type {HTMLDivElement} */
    this.sortControls = template(`
      <div class="bbb-dashboard-sort-controls">
      </div>
    `);

    /** @type {HTMLButtonElement} */
    this.autoSortBtn = template(`
      <button
        type="button"
        class="bbb-dashboard-button"
        title="Sort automatically"
      >
        <i class="fa-solid fa-a"></i>
      </button>
    `);
  }

  /**
   * Get the existing sort direction button.
   * @type {HTMLButtonElement}
   */
  get sortDirectionBtn() {
    return document.querySelector("#sort-direction-btn");
  }

  /**
   * Get the existing sort select element.
   * @type {HTMLSelectElement}
   */
  get sortSelect() {
    return document.querySelector("#sort-select");
  }

  install() {
    const sortLabel = document.querySelector("label[for='sort-select']");
    const buttonSet = template(`<div class="bbb-dashboard-button-set"></div>`);

    // The sort direction button has some inline styles.
    // We want to style via css instead.
    // Otherwise we gotta overwrite things with !important.
    this.sortDirectionBtn.classList.add("bbb-dashboard-button");
    this.sortDirectionBtn.removeAttribute("style");

    // Append sort controls
    sortLabel.parentElement.insertBefore(this.sortControls, sortLabel);

    // Append sort control children
    const list = [sortLabel, this.sortSelect, buttonSet];
    for (const el of list) {
      this.sortControls.appendChild(el);
    }

    // Append button set children
    buttonSet.appendChild(this.sortDirectionBtn);
    buttonSet.appendChild(this.autoSortBtn);

    // Binding
    this.autoSortBtn.addEventListener("click", () => {
      if (this.autosort) {
        this.setAutosortOff();
      } else {
        this.setAutosortOn();
      }
    });
  }

  setAutosortOn() {
    markButtonActive(this.autoSortBtn);
    markButtonInactive(this.sortDirectionBtn);
    this.autosort = true;
    GM_setValue("autosort", "on");
  }

  setAutosortOff() {
    markButtonInactive(this.autoSortBtn);
    markButtonUnset(this.sortDirectionBtn);
    this.autosort = false;
    GM_setValue("autosort", "off");
  }

  /**
   * Load character sort prefs from storage.
   */
  load() {
    switch (GM_getValue("autosort")) {
      case "on":
        this.setAutosortOn();
        break;
      case "off":
        this.setAutosortOff();
        break;
      default:
        this.setAutosortOff();
        break;
    }
  }

  /**
   * Bind character sort to the sort button.
   */
  bind() {
    this.sortSelect.addEventListener("change", (event) => {
      if (!this.autosort) {
        return;
      }
      switch (event.target.value) {
        case "updated":
        case "created":
        case "notifications":
          this.ensureSortOrder("desc");
          break;
        case "name":
          this.ensureSortOrder("asc");
          break;
      }
    });
  }

  /**
   * Ensure a sort order is active.
   * @param {"asc" | "desc"} order The sort order we want to see on the page.
   */
  ensureSortOrder(order) {
    const currentOrder = this.sortDirectionBtn.title
      .toLowerCase()
      .includes("ascending")
      ? "asc"
      : "desc";
    if (currentOrder !== order) {
      this.sortDirectionBtn.click();
    }
  }
}

const characterSort = new CharacterSortControls();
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

  characterView.install();
  characterView.load();
  characterSort.install();
  characterSort.load();
  characterSort.bind();
  createNotifControls();
  createCompactChatButtons();
}

main();
//#endregion
