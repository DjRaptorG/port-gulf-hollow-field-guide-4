// Renders the entry cards and handles the open/close modal.
(function () {
  const list = document.getElementById("entries");
  const modal = document.getElementById("modal");
  const closeBtn = document.getElementById("close");
  const mTag = document.getElementById("modal-tag");
  const mTitle = document.getElementById("modal-title");
  const mBody = document.getElementById("modal-body");

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  ENTRIES.forEach(function (entry, i) {
    const card = el("button", "card");
    card.type = "button";
    card.setAttribute("data-id", entry.id);
    card.appendChild(el("span", "card-num", "#" + String(i + 1).padStart(2, "0")));
    card.appendChild(el("span", "card-title", entry.title));
    card.appendChild(el("span", "card-summary", entry.summary));
    card.addEventListener("click", function () { openEntry(entry); });
    list.appendChild(card);
  });

  function openEntry(entry) {
    mTag.textContent = entry.tag;
    mTitle.textContent = entry.title;
    mBody.innerHTML = "";
    const ul = el("ul", "notes");
    entry.notes.forEach(function (n) { ul.appendChild(el("li", null, n)); });
    mBody.appendChild(ul);
    modal.hidden = false;
    closeBtn.focus();
  }

  function closeEntry() { modal.hidden = true; }

  closeBtn.addEventListener("click", closeEntry);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeEntry();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeEntry();
  });
})();
