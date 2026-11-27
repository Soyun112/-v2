"use strict";

const EMPTY = "데이터 없음";

const tabs = Array.from(document.querySelectorAll("[data-tab]"));

function selectTab(name) {
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
    tab.tabIndex = active ? 0 : -1;
  });

  document.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.panel !== name;
  });
}

function setupTabs() {
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectTab(tab.dataset.tab);
    });

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
      }
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      next.focus();
      selectTab(next.dataset.tab);
    });
  });
}

function setupUpload() {
  document.getElementById("csv-input").addEventListener("change", (event) => {
    loadFiles(event.target.files);
  });
}

function showSelectedFiles(files) {
  const mount = document.getElementById("file-list");
  const note = document.getElementById("load-note");
  mount.replaceChildren();

  if (files.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "선택된 파일 없음";
    mount.append(empty);
    note.hidden = true;
    note.textContent = "";
    return;
  }

  const list = document.createElement("ul");
  files.forEach((file) => {
    const item = document.createElement("li");
    item.textContent = file.name;
    list.append(item);
  });
  mount.append(list);
  note.hidden = false;
  note.textContent = "파일을 선택했습니다. 내용을 읽어 화면에 채우는 연결은 아직 없습니다.";
}

function fillEmptyFields(root) {
  root.querySelectorAll("[data-field]").forEach((field) => {
    field.textContent = EMPTY;
    field.classList.remove("is-unknown");
    field.classList.add("is-placeholder");
  });
}

function showEmptyRow(tbodyId, columnCount) {
  const tbody = document.getElementById(tbodyId);
  tbody.replaceChildren();
  const row = document.createElement("tr");
  const cell = document.createElement("td");
  cell.colSpan = columnCount;
  cell.className = "empty-cell";
  cell.textContent = EMPTY;
  row.append(cell);
  tbody.append(row);
}

function setEmptyText(id) {
  const field = document.getElementById(id);
  field.textContent = EMPTY;
  field.classList.add("is-placeholder");
}

function loadFiles(fileList) {
  const files = Array.from(fileList || []);
  showSelectedFiles(files);

  // 나중에 파일 텍스트를 읽어 parseCSV에 넘기고, 파일 이름에 맞는 render 함수에 행을 전달한다.
  // ai.csv → renderStatus
  // tasks.csv → renderTasks
  // result_assign.csv → renderAssign
  // result_unassigned.csv → renderUnassigned
  // result_plans.csv → renderPlans
  // result_verify.csv → renderVerify
  renderStatus();
  renderTasks();
  renderAssign();
  renderUnassigned();
  renderPlans();
  renderVerify();
}

function parseCSV(text) {
  // 나중에 CSV 문자열을 헤더 기준 객체 배열로 변환한다.
  // 모르는 값은 -1, 시각은 "연-월-일 시:분" 형식이다.
  void text;
  return [];
}

function renderStatus(aiRows) {
  void aiRows;
  const mount = document.getElementById("status-cards");
  const card = document.getElementById("tpl-ai-card").content.cloneNode(true);
  fillEmptyFields(card);
  mount.replaceChildren(card);
}

function renderTasks(taskRows) {
  void taskRows;
  showEmptyRow("tasks-body", 7);
}

function renderAssign(assignRows) {
  void assignRows;
  showEmptyRow("assign-body", 5);

  const mount = document.getElementById("assign-compare");
  const card = document.getElementById("tpl-compare").content.cloneNode(true);
  fillEmptyFields(card);
  mount.replaceChildren(card);

  // 나중에 배분 전/후 잔여 비율로 .bar-fill 너비를 정한다.
}

function renderUnassigned(unassignedRows) {
  void unassignedRows;
  showEmptyRow("unassigned-body", 3);
}

function renderPlans(planRows) {
  void planRows;
  setEmptyText("plan-combo");
  setEmptyText("plan-cost");
  setEmptyText("plan-value");
  setEmptyText("plan-delta");
  showEmptyRow("plans-body", 6);
}

function renderVerify(verifyRows) {
  void verifyRows;
  setEmptyText("verify-count");
  setEmptyText("verify-match");
  setEmptyText("verify-avg");
  showEmptyRow("verify-body", 4);

  const note = document.getElementById("verify-note");
  note.value = "";
}

setupTabs();
setupUpload();
loadFiles([]);
