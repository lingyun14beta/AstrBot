import assert from "node:assert/strict";
import test from "node:test";
import {
  CUSTOM_CSS_MAX_LENGTH,
  CUSTOM_CSS_STORAGE_KEY,
  CUSTOM_CSS_STYLE_ID,
  applyCustomCss,
  isCustomCssSafeMode,
  readCustomCssPreferences,
  saveCustomCssPreferences,
} from "../src/utils/customCss.mjs";

function createStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
  };
}

function createDocument() {
  const children = [];
  return {
    children,
    createElement(tagName) {
      return { tagName, id: "", textContent: "" };
    },
    getElementById(id) {
      return children.find((element) => element.id === id) || null;
    },
    head: {
      appendChild(element) {
        children.push(element);
        return element;
      },
    },
  };
}

test("custom CSS preferences are normalized and persisted as a versioned object", () => {
  const storage = createStorage();

  assert.deepEqual(readCustomCssPreferences(storage), {
    version: 1,
    enabled: true,
    css: "",
  });

  storage.setItem(CUSTOM_CSS_STORAGE_KEY, "{not-json");
  assert.deepEqual(readCustomCssPreferences(storage), {
    version: 1,
    enabled: true,
    css: "",
  });

  storage.setItem(
    CUSTOM_CSS_STORAGE_KEY,
    JSON.stringify({ enabled: false, css: 42, version: 99 }),
  );
  assert.deepEqual(readCustomCssPreferences(storage), {
    version: 1,
    enabled: false,
    css: "",
  });

  assert.equal(
    saveCustomCssPreferences({ enabled: false, css: "body { color: red; }" }, storage),
    true,
  );
  assert.deepEqual(readCustomCssPreferences(storage), {
    version: 1,
    enabled: false,
    css: "body { color: red; }",
  });
});

test("custom CSS injection reuses one style tag and respects enabled, limits, and safe mode", () => {
  const document = createDocument();

  applyCustomCss({ enabled: true, css: "body { color: red; }" }, { document });
  assert.equal(document.children.length, 1);
  const style = document.getElementById(CUSTOM_CSS_STYLE_ID);
  assert.equal(style.textContent, "body { color: red; }");

  applyCustomCss({ enabled: false, css: "body { color: red; }" }, { document });
  assert.equal(style.textContent, "");

  applyCustomCss(
    { enabled: true, css: "x".repeat(CUSTOM_CSS_MAX_LENGTH) },
    { document },
  );
  assert.equal(style.textContent.length, CUSTOM_CSS_MAX_LENGTH);

  applyCustomCss(
    { enabled: true, css: "x".repeat(CUSTOM_CSS_MAX_LENGTH + 1) },
    { document },
  );
  assert.equal(style.textContent, "");

  applyCustomCss({ enabled: true, css: "body {}" }, { document, safeMode: true });
  assert.equal(style.textContent, "");

  applyCustomCss({ enabled: true, css: "body {}" }, { document });
  assert.equal(style.textContent, "body {}");
  assert.equal(document.children.length, 1);
});

test("custom CSS safe mode accepts safe=1 in the search or hash query", () => {
  assert.equal(isCustomCssSafeMode({ search: "?safe=1", hash: "" }), true);
  assert.equal(
    isCustomCssSafeMode({ search: "", hash: "#/settings?tab=appearance&safe=1" }),
    true,
  );
  assert.equal(isCustomCssSafeMode({ search: "?safe=0", hash: "" }), false);
  assert.equal(isCustomCssSafeMode({ search: "", hash: "#/settings" }), false);
});
