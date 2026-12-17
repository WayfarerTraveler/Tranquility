"use strict";

(function () {
  var store = browser.storage.local;
  var groupsEl = document.getElementById("groups");
  var masterEl = document.getElementById("enabled");
  var inputs = {};

  function makeSwitch(id) {
    var label = document.createElement("span");
    label.className = "switch";
    var input = document.createElement("input");
    input.type = "checkbox";
    input.id = id;
    var track = document.createElement("span");
    track.className = "track";
    var thumb = document.createElement("span");
    thumb.className = "thumb";
    track.appendChild(thumb);
    label.append(input, track);
    return { wrap: label, input: input };
  }

  TQ_GROUPS.forEach(function (group) {
    var section = document.createElement("section");
    var h2 = document.createElement("h2");
    h2.textContent = group;
    section.appendChild(h2);

    TQ_FEATURES.filter(function (f) {
      return f.group === group;
    }).forEach(function (f) {
      var row = document.createElement("label");
      row.className = "row";
      row.htmlFor = "f-" + f.key;

      var text = document.createElement("span");
      text.className = "text";
      text.textContent = f.label;
      if (f.hint) {
        var hint = document.createElement("span");
        hint.className = "hint";
        hint.textContent = f.hint;
        text.appendChild(hint);
      }

      var sw = makeSwitch("f-" + f.key);
      sw.input.addEventListener("change", function () {
        var o = {};
        o[f.key] = sw.input.checked;
        store.set(o);
      });
      inputs[f.key] = sw.input;

      row.append(text, sw.wrap);
      section.appendChild(row);
    });
    groupsEl.appendChild(section);
  });

  masterEl.addEventListener("change", function () {
    store.set({ enabled: masterEl.checked });
  });

  function render(s) {
    s = Object.assign(tqDefaults(), s);
    masterEl.checked = !!s.enabled;
    document.body.classList.toggle("disabled", !s.enabled);
    TQ_FEATURES.forEach(function (f) {
      inputs[f.key].checked = !!s[f.key];
    });
  }

  function setAll(value) {
    var o = {};
    TQ_FEATURES.forEach(function (f) {
      o[f.key] = value;
    });
    store.set(o);
  }

  document.getElementById("all-on").addEventListener("click", function () {
    setAll(true);
  });
  document.getElementById("all-off").addEventListener("click", function () {
    setAll(false);
  });
  document.getElementById("reset").addEventListener("click", function () {
    store.clear().then(function () {
      return store.set(tqDefaults());
    });
  });

  store.get(null).then(render);
  browser.storage.onChanged.addListener(function (_c, area) {
    if (area === "local") store.get(null).then(render);
  });
})();
