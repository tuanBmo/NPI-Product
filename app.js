(() => {
"use strict";

/* ---------- Config ---------- */
const KEY_ITEMS = "tm-items-v1";
const KEY_SCHEMA = "tm-schema-v1";
const PAL = ["#10b981", "#f59e0b", "#94a3b8", "#6366f1", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];
const CORE = ["uei", "vnpt", "desc", "status"]; // cannot be deleted

const DEFAULT_FIELDS = [
  { key: "uei", label: "UEI PN", type: "text", table: true },
  { key: "ckd", label: "CKD PN", type: "text", table: true },
  { key: "vnpt", label: "VNPT FG PN", type: "text", table: true },
  { key: "desc", label: "Mô tả", type: "textarea", table: true },
  { key: "reqdate", label: "Ngày yêu cầu", type: "date" },
  { key: "sample", label: "Sample notice", type: "text" },
  { key: "code", label: "Product code", type: "text" },
  { key: "pname", label: "Tên sản phẩm VNPT", type: "text" },
  { key: "status", label: "Trạng thái", type: "select", options: ["MP", "NPI", "EOL"], table: true },
  { key: "group", label: "Nhóm sản phẩm", type: "select", options: ["Android Voice", "RCU", "Khác"], table: true },
  { key: "bom", label: "VNPT BOM", type: "text" },
  { key: "pcb", label: "PCB P/N", type: "text" },
  { key: "smt", label: "SMT P/N", type: "text" },
  { key: "sd", label: "SD P/N", type: "text" },
  { key: "sw", label: "SW P/N", type: "text", table: true },
  { key: "swname", label: "SW name", type: "text" },
  { key: "test", label: "Test method", type: "text", table: true },
  { key: "note", label: "Ghi chú", type: "textarea" }
];

// Dữ liệu mẫu (17 model TIVO Creek), theo đúng thứ tự SEED_KEYS
const SEED_KEYS = DEFAULT_FIELDS.map(f => f.key).filter(k => k !== "group");
const RAW = [
  ["R37023BA00-00001","317023BA00-00002","R37023BA00-00018","UEI TIVO CREEK ANDROID VOICE, CKD","","","HY5N4GDW000001NP","UEI TIVO CREEK ANDROID VOICE, VNPT","MP","R37023BA00-00001--20230707","60162-4221000","59007-0426300","59008-0741100-1","69207-8150512","UE7025_NMEJ_12.00","Full 0-70 / Simple 0-71","Có pin; không có HDSD"],
  ["R37023BA00-00002","317023BA00-00003","R37023BA00-00014","UEI TIVO CREEK ANDROID VOICE REMOTE 2019, TDS, CKD","","","HY5N4GDW000002NP","UEI TIVO CREEK ANDROID VOICE REMOTE 2019, TDS, VNPT","MP","R37023BA00-00002--20230706","60162-4221000","59007-0426300","59008-0741100-1","69207-8150512","UE7025_NMEJ_12.00","Full 0-70 / Simple 0-71","Thêm logo TDS trên vỏ trên"],
  ["R37023BA00-00005","317023BA00-00004","R37023BA00-00015","UEI TELUS TIVO CREEK ANDROID VOICE 2019, CKD","","","HY5N4GDW000003NP","UEI TELUS TIVO CREEK ANDROID VOICE 2019, VNPT","MP","R37023BA00-00005--20230707","60162-4221000","59007-0426300","59008-0775100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Dùng SW của Blue Ridge"],
  ["R37023BA00-00007","317023BA00-00007","R37023BA00-00019","TIVO CREEK ANDROID RCU 2019, EVOLUTION DIG, CKD","","","HY5N4GDW000006NP","TIVO CREEK ANDROID RCU 2019, EVOLUTION DIG, VNPT","MP","R37023BA00-00007--20230707","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Không có logo Blue Ridge trên vỏ"],
  ["R37023BA00-00008","317023BA00-00008","R37023BA00-00020","LATAM PANREGIONAL MILLICOM TIVO CREEK 2019, CKD","","","HY5N4GDW000009NP","LATAM PANREGIONAL MILLICOM TIVO CREEK 2019, VNPT","EOL","","60162-4221000","59007-0426300","59008-0784100","69207-8150511 A01","UE7025_NMEG_11.00","Full 0-76 / Simple 0-77","Logo TIVO trên vỏ; có pin và HDSD"],
  ["R37023BA00-00009","317023BA00-00005","R37023BA00-00016","TIVO CREEK, COMMSCOPE WITH MIC LOGO 2020, CKD","","","N/A","N/A","EOL"],
  ["R37023BA00-00010","317023BA00-00009","R37023BA00-00021","TIVO CREEK EVOLUTION WITH GOOGLE ASSIST 2020, CKD","","","HY5N4GDW000010NP","TIVO CREEK, EVOLUTION WITH GOOGLE ASSIST 2020, VNPT","MP","R37023BA00-00010--20230707","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Không có logo Blue Ridge; có thêm pin và HDSD"],
  ["R37023BA00-00011","317023BA00-00006","R37023BA00-00017","TIVO CREEK, COMMSCOPE WITH GOOGLE ASSIST 2020, CKD","","","HY5N4GDW000005NP","TIVO CREEK, COMMSCOPE WITH GOOGLE ASSIST 2020, VNPT","EOL"],
  ["R37023BA00-00013","317023BA00-00010","R37023BA00-00022","TIVO CREEK ANDROID RCU 2020 BLUE RIDGE, CKD","","","HY5N4GDW000007NP","TIVO CREEK ANDROID RCU 2020 BLUE RIDGE, VNPT","MP","R37023BA00-00013--20230707","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Không có HDSD hoặc pin"],
  ["R37023BA00-00024","317023BA00-00011","R37023BA00-00023","LATAM MILLICOM TIVO CREEK TECHNICOLOR 2021, CKD","","","HY5N4GDW000011NP","LATAM MILLICOM TIVO CREEK TECHNICOLOR 2021, VNPT","MP","R37023BA00-00024--20230707","60162-4221000","59007-0426300","59008-0784100","69207-8150512","UE7025_NMEJ_12.00","Full 0-76 / Simple 0-77","Cập nhật logo TIVO; dùng rubber của BC00-00006"],
  ["R37023BA00-00030","317023BA00-00013","R37023BA00-00037","TIVO CREEK ANDROID RCU MEDIACOM 2022, CKD","","","HY5N4GDW000013NP","TIVO CREEK ANDROID RCU MEDIACOM 2022, VNPT","MP","R37023BA00-00030--20230707","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Thay logo Blue Ridge bằng logo Mediacom; có pin"],
  ["R37023BA00-00040","317023BA00-00014","R37023BA00-00038","TIVO CREEK ANDROID RCU NEC 2023, CKD","30/08/2023","SN-23-570","HY5N4GDW000018NP","TIVO CREEK ANDROID RCU NEC 2023, VNPT","NPI","R37023BA00-00040--20230908","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Không logo Blue Ridge; có pin"],
  ["R37023BB00-00001","317023BB00-00001","R37023BB00-00003","TIVO CREEK RETAIL HD LOW COST RCU 2020, CKD","","","HY5N4GDW000008NP","TIVO CREEK RETAIL HD LOW COST RCU 2020, VNPT","MP","","60162-4221000","59007-0451700","59008-0789300","69207-8154511","UE7065_NMEG_03.00","Full 0-EC / Simple 0-ED","Có pin (silver, blue, black)"],
  ["R37023BC00-00007","317023BC00-00001","R37023BC00-00004","TIVO CREEK LITE MSO RCU 2023, CKD","","Email","HY5N4GDW000014NP","TIVO CREEK LITE MSO RCU 2023, VNPT","MP","R37023BC00-00007--20230707","60162-4221000","59007-0451700","59008-0835900","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Dùng rubber và firmware của BA00-00001"],
  ["R37023BC00-00008","317023BC00-00002","R37023BC00-00005","LATAM LLA TIVO CREEK LITE RCU 2023, CKD","","Email","HY5N4GDW000015NP","LATAM LLA TIVO CREEK LITE RCU 2023, VNPT","MP","R37023BC00-00008--20230707","60162-4221000","59007-0451700","59008-0835900","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Pin khác (silver, 72004-0000033)"],
  ["R37023BC00-00009","317023BC00-00003","R37023BC00-00006","LATAM MILLICOM TIVO CREEK LITE RCU 2023, CKD","12/06/2023","SN-23-302","HY5N4GDW000017NP","LATAM MILLICOM TIVO CREEK LITE RCU 2023, VNPT","MP","317023BC00-00003--20230612","60162-4221000","59007-0451700","59008-0842000","69207-8150512","UE7025_NMEJ_12.00","Full 0-76 / Simple 0-77","Thêm logo TIVO trên vỏ"],
  ["R37023BA00-00025","317023BA00-00015","R37023BA00-00026","TIVO CREEK ANDROID RCU HOTWIRE 2021, VNPT","29/01/2024","SN-24-049","HY5N4GDW000019NP","TIVO CREEK ANDROID RCU HOTWIRE 2021, VNPT","MP","317023BA00-00015","60162-4221000","59007-0426300","59008-0788100","69207-8150512","UE7025_NMEJ_12.00","Full 1-03 / Simple 1-04","Thay logo Mediacom bằng logo Fision; có pin"]
];

function seed() {
  return RAW.map((r, i) => {
    const o = { id: i + 1 };
    SEED_KEYS.forEach((k, j) => (o[k] = r[j] || ""));
    o.group = /VOICE/i.test(o.desc) ? "Android Voice" : /RCU/i.test(o.desc) ? "RCU" : "Khác";
    return o;
  });
}

/* ---------- State and storage ---------- */
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
};
let schema = store.get(KEY_SCHEMA, null) || structuredClone(DEFAULT_FIELDS);
let items = store.get(KEY_ITEMS, null) || seed();
let nextId = 1;
const S = { q: "", status: "ALL", sort: "id", dir: 1, chartBy: "group" };

function reindex() {
  let m = Math.max(0, ...items.map(x => +x.id || 0));
  items.forEach(it => { if (!it.id) it.id = ++m; });
  nextId = m + 1;
}
function save() { store.set(KEY_SCHEMA, schema); store.set(KEY_ITEMS, items); }
function ensureChart() {
  const sel = schema.filter(f => f.type === "select");
  if (!sel.some(f => f.key === S.chartBy)) S.chartBy = sel[0]?.key || "";
}

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const F = k => schema.find(f => f.key === k);
const statusOpts = () => F("status")?.options || [];
const colorOf = i => PAL[(i < 0 ? PAL.length - 1 : i) % PAL.length];
const pill = (f, v) => {
  if (!v) return "—";
  const i = (f?.options || []).indexOf(v);
  return `<span class="pill" style="--c:${i < 0 ? "#94a3b8" : colorOf(i)}">${esc(v)}</span>`;
};
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d")
  .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 30) || "f";
const csvCell = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const today = () => new Date().toISOString().slice(0, 10);

function visible() {
  const q = S.q.trim().toLowerCase();
  const f = F(S.sort);
  const numeric = f?.type === "number";
  return items
    .filter(it => (S.status === "ALL" || it.status === S.status) &&
      (!q || Object.values(it).join(" ").toLowerCase().includes(q)))
    .sort((a, b) => {
      let r;
      if (S.sort === "id" || numeric) r = (Number(a[S.sort]) || 0) - (Number(b[S.sort]) || 0);
      else r = String(a[S.sort] ?? "").localeCompare(String(b[S.sort] ?? ""), "vi", { numeric: true });
      return r * S.dir;
    });
}

/* ---------- Rendering ---------- */
function render() {
  ensureChart();
  const total = items.length;
  const sopts = statusOpts();
  const sc = Object.fromEntries(sopts.map(v => [v, items.filter(i => i.status === v).length]));
  $("#sub").textContent = `${total} sản phẩm · ${schema.length} trường thông tin`;

  // KPI cards
  $("#kpis").innerHTML = [["Tổng sản phẩm", total, "var(--accent)", 100],
    ...sopts.map((v, i) => [v, sc[v], colorOf(i), total ? sc[v] / total * 100 : 0])]
    .map(([l, v, c, p]) => `<div class="card kpi"><div class="lbl">${esc(l)}</div><div class="val">${v}</div>
      <div class="track"><div style="width:${p.toFixed(1)}%;background:${c}"></div></div></div>`).join("");

  // Donut
  let off = 25, svg = `<circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--line)" stroke-width="5"/>`;
  sopts.forEach((v, i) => {
    const p = total ? sc[v] / total * 100 : 0;
    svg += `<circle cx="21" cy="21" r="15.915" fill="none" stroke="${colorOf(i)}" stroke-width="5" stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="${off}"/>`;
    off -= p;
  });
  svg += `<text x="21" y="21.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor">${total}</text>
    <text x="21" y="26.5" text-anchor="middle" font-size="2.6" fill="currentColor" opacity=".6">sản phẩm</text>`;
  $("#donut").innerHTML = svg;
  $("#legend").innerHTML = sopts.map((v, i) =>
    `<div><i class="dot" style="background:${colorOf(i)}"></i><b>${sc[v]}</b> ${esc(v)}</div>`).join("");

  // Bar chart by chosen dropdown field
  const selects = schema.filter(f => f.type === "select");
  $("#chartBy").innerHTML = selects.map(f =>
    `<option value="${esc(f.key)}" ${f.key === S.chartBy ? "selected" : ""}>${esc(f.label)}</option>`).join("");
  const cf = F(S.chartBy);
  const data = cf ? [
    ...(cf.options || []).map(o => [o, items.filter(i => i[cf.key] === o).length]),
    ["(chưa gán)", items.filter(i => !i[cf.key]).length]
  ].filter(([, n]) => n > 0) : [];
  const max = Math.max(1, ...data.map(d => d[1]));
  $("#bars").innerHTML = data.length
    ? data.map(([l, n], i) => `<div class="barrow"><span title="${esc(l)}">${esc(l)}</span>
        <div class="track"><div style="width:${n / max * 100}%;background:${colorOf(i)}"></div></div><b>${n}</b></div>`).join("")
    : `<div class="empty">Chưa có dữ liệu</div>`;

  // Status filter chips
  $("#filters").innerHTML = [["ALL", "Tất cả", total], ...sopts.map(v => [v, v, sc[v]])]
    .map(([k, l, n]) => `<button class="chip ${S.status === k ? "on" : ""}" data-s="${esc(k)}">${esc(l)} <span>${n}</span></button>`).join("");

  // Table
  const cols = [{ key: "id", label: "#" }, ...schema.filter(f => f.table)];
  $("#thead").innerHTML = "<tr>" + cols.map(c =>
    `<th data-k="${esc(c.key)}">${esc(c.label)}${S.sort === c.key ? (S.dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("") + "</tr>";
  const rows = visible();
  $("#tbody").innerHTML = rows.length
    ? rows.map(it => `<tr data-id="${it.id}">` + cols.map(c => cell(it, c)).join("") + "</tr>").join("")
    : `<tr><td colspan="${cols.length}" class="empty">Không có dữ liệu phù hợp</td></tr>`;
}

function cell(it, c) {
  if (c.key === "id") return `<td class="mono">${it.id}</td>`;
  const v = it[c.key];
  if (c.type === "select") return `<td>${pill(c, v)}</td>`;
  return `<td class="${c.type === "textarea" ? "wrap" : ""} ${c.type === "text" ? "mono" : ""}">${esc(v) || "—"}</td>`;
}

/* ---------- Modal helpers ---------- */
const ov = $("#ov"), modal = $("#modal");
const mq = s => modal.querySelector(s);
function open(html) {
  modal.innerHTML = html;
  ov.classList.add("open");
  modal.querySelectorAll("[data-x],[data-close]").forEach(b => (b.onclick = close));
}
function close() { ov.classList.remove("open"); }
function toast(t) {
  const e = $("#toast");
  e.textContent = t; e.classList.add("show");
  clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("show"), 2300);
}
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------- Product detail ---------- */
function detail(id) {
  const it = items.find(x => x.id === id);
  if (!it) return;
  open(`<div class="mh"><div><div class="ttl"><b>${esc(it.vnpt || it.uei || "Sản phẩm #" + id)}</b></div>
      <div class="sub">${esc(it.desc)}</div></div><button class="ghost" data-x>✕</button></div>
    <div class="mb block"><dl>${schema.map(f => `<dt>${esc(f.label)}</dt><dd class="${f.type === "text" ? "mono" : ""}">
      ${f.type === "select" ? pill(f, it[f.key]) : (esc(it[f.key]) || "—")}</dd>`).join("")}</dl></div>
    <div class="mf"><button class="danger" data-del>Xóa</button><div class="grow"></div>
      <button data-close>Đóng</button><button class="primary" data-edit>Sửa</button></div>`);
  mq("[data-edit]").onclick = () => form(id);
  const d = mq("[data-del]");
  let armed = false;
  d.onclick = () => {
    if (!armed) { armed = true; d.textContent = "Bấm lần nữa để xóa"; return; }
    items = items.filter(x => x.id !== id);
    save(); close(); render(); toast("Đã xóa sản phẩm");
  };
}

/* ---------- Add / edit form ---------- */
function form(id) {
  const it = id ? items.find(x => x.id === id) : {};
  const input = f => {
    const v = it[f.key] ?? "";
    const a = `name="${esc(f.key)}"`;
    if (f.type === "textarea") return `<textarea ${a}>${esc(v)}</textarea>`;
    if (f.type === "select") return `<select ${a}><option value="">—</option>${(f.options || []).map(o =>
      `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
    const t = f.type === "number" ? "number" : f.type === "date" ? "date" : "text";
    return `<input ${a} type="${t}" value="${esc(v)}">`;
  };
  open(`<div class="mh"><b class="ttl">${id ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}</b><button class="ghost" data-x>✕</button></div>
    <div class="mb">${schema.map(f => `<label class="${f.type === "textarea" ? "full" : ""}">
      <span>${esc(f.label)}${f.req ? " *" : ""}</span>${input(f)}</label>`).join("")}</div>
    <div class="mf"><button data-close>Hủy</button><button class="primary" data-save>Lưu</button></div>`);

  mq("[data-save]").onclick = () => {
    const data = {};
    modal.querySelectorAll("[name]").forEach(el => (data[el.name] = el.value.trim()));
    let err = "";
    for (const f of schema) {
      if (f.type === "number" && data[f.key] !== "" && isNaN(Number(data[f.key]))) { err = `"${f.label}" phải là số`; break; }
      if (f.req && !data[f.key]) { err = `Vui lòng nhập "${f.label}"`; break; }
    }
    if (!err && !data.uei && !data.vnpt) err = "Cần nhập ít nhất UEI PN hoặc VNPT FG PN";
    if (err) return toast(err);
    if (id) Object.assign(items.find(x => x.id === id), data);
    else items.push({ id: nextId++, ...data });
    save(); close(); render(); toast(id ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm");
  };
}

/* ---------- Field manager (add, edit, reorder, delete fields) ---------- */
function fieldsModal() {
  open(`<div class="mh"><b class="ttl">Quản lý trường thông tin</b><button class="ghost" data-x>✕</button></div>
    <div class="mb block">
      <p class="sub">Thay đổi có hiệu lực ngay. Trường bị xóa sẽ ẩn khỏi biểu mẫu; dữ liệu cũ vẫn được giữ trong file sao lưu.</p>
      <div id="fl"></div>
      <h4>Thêm trường mới</h4>
      <div class="addgrid">
        <label><span>Tên trường *</span><input id="nLabel" placeholder="VD: Người phụ trách"></label>
        <label><span>Kiểu dữ liệu</span>
          <select id="nType">
            <option value="text">Văn bản ngắn</option><option value="textarea">Văn bản dài</option>
            <option value="number">Số</option><option value="date">Ngày</option><option value="select">Danh sách chọn</option>
          </select></label>
        <label><span>Các lựa chọn (cách nhau bằng dấu phẩy)</span><input id="nOpts" placeholder="VD: Đang làm, Hoàn tất" disabled></label>
        <div style="display:flex;gap:14px;flex-wrap:wrap">
          <label class="chk"><input type="checkbox" id="nTable"> Hiện ở bảng</label>
          <label class="chk"><input type="checkbox" id="nReq"> Bắt buộc</label>
        </div>
        <button class="primary" id="nAdd">+ Thêm trường</button>
      </div>
    </div>
    <div class="mf"><button data-close>Đóng</button></div>`);

  drawFields();
  mq("#nType").onchange = e => (mq("#nOpts").disabled = e.target.value !== "select");
  mq("#nAdd").onclick = () => {
    const label = mq("#nLabel").value.trim();
    if (!label) return toast("Nhập tên trường");
    const type = mq("#nType").value;
    const options = type === "select" ? mq("#nOpts").value.split(",").map(s => s.trim()).filter(Boolean) : undefined;
    if (type === "select" && !options.length) return toast("Nhập ít nhất một lựa chọn");
    let key = slug(label);
    while (F(key)) key += "_" + Math.random().toString(36).slice(2, 5);
    schema.push({ key, label, type, options, table: mq("#nTable").checked, req: mq("#nReq").checked });
    save(); render(); fieldsModal(); toast("Đã thêm trường");
  };
}

function drawFields() {
  const fl = mq("#fl");
  fl.innerHTML = schema.map((f, i) => `<div class="frow">
      <div class="fi"><b>${esc(f.label)}</b><small>${esc(f.key)} · ${esc(f.type)}</small></div>
      ${f.type === "select" ? `<input class="opts" data-o="${i}" value="${esc((f.options || []).join(", "))}" title="Các lựa chọn, cách nhau bằng dấu phẩy">` : "<span></span>"}
      <label class="chk"><input type="checkbox" data-tb="${i}" ${f.table ? "checked" : ""}> Bảng</label>
      <label class="chk"><input type="checkbox" data-rq="${i}" ${f.req ? "checked" : ""}> Bắt buộc</label>
      <button class="ghost" data-up="${i}" ${i === 0 ? "disabled" : ""}>↑</button>
      <button class="ghost" data-dn="${i}" ${i === schema.length - 1 ? "disabled" : ""}>↓</button>
      ${CORE.includes(f.key) ? "<span></span>" : `<button class="danger" data-rm="${i}">Xóa</button>`}
    </div>`).join("");

  const act = () => { save(); render(); };
  fl.querySelectorAll("[data-o]").forEach(el => (el.onchange = () => {
    schema[+el.dataset.o].options = el.value.split(",").map(s => s.trim()).filter(Boolean); act();
  }));
  fl.querySelectorAll("[data-tb]").forEach(el => (el.onchange = () => { schema[+el.dataset.tb].table = el.checked; act(); }));
  fl.querySelectorAll("[data-rq]").forEach(el => (el.onchange = () => { schema[+el.dataset.rq].req = el.checked; act(); }));
  fl.querySelectorAll("[data-up]").forEach(el => (el.onclick = () => {
    const i = +el.dataset.up; [schema[i - 1], schema[i]] = [schema[i], schema[i - 1]]; act(); drawFields();
  }));
  fl.querySelectorAll("[data-dn]").forEach(el => (el.onclick = () => {
    const i = +el.dataset.dn; [schema[i + 1], schema[i]] = [schema[i], schema[i + 1]]; act(); drawFields();
  }));
  fl.querySelectorAll("[data-rm]").forEach(el => {
    let armed = false;
    el.onclick = () => {
      if (!armed) { armed = true; el.textContent = "Bấm lại"; return; }
      schema.splice(+el.dataset.rm, 1); act(); drawFields(); toast("Đã xóa trường");
    };
  });
}

/* ---------- Import / export / reset ---------- */
function ioModal() {
  open(`<div class="mh"><b class="ttl">Nhập / Xuất dữ liệu</b><button class="ghost" data-x>✕</button></div>
    <div class="mb block">
      <p class="sub">Xuất JSON để sao lưu hoặc chuyển sang máy khác. Xuất CSV để mở bằng Excel.</p>
      <div class="btns"><button data-jx>Xuất JSON (sao lưu)</button><button data-cx>Xuất CSV (Excel)</button></div>
      <p class="sub">Nhập JSON sẽ <b>thay thế</b> toàn bộ dữ liệu hiện tại.</p>
      <div class="btns"><button data-ij>Nhập JSON…</button><button class="danger" data-rs>Khôi phục dữ liệu mẫu</button></div>
    </div>
    <div class="mf"><button data-close>Đóng</button></div>`);

  mq("[data-jx]").onclick = () =>
    download(`tivo-products-${today()}.json`, JSON.stringify({ schema, items }, null, 2), "application/json");
  mq("[data-cx]").onclick = () => {
    const head = schema.map(f => csvCell(f.label)).join(",");
    const body = items.map(it => schema.map(f => csvCell(it[f.key])).join(","));
    download(`tivo-products-${today()}.csv`, "\ufeff" + [head, ...body].join("\r\n"), "text/csv;charset=utf-8");
  };
  mq("[data-ij]").onclick = () => $("#file").click();
  const rs = mq("[data-rs]");
  let armed = false;
  rs.onclick = () => {
    if (!armed) { armed = true; rs.textContent = "Bấm lần nữa để khôi phục"; return; }
    schema = structuredClone(DEFAULT_FIELDS); items = seed(); reindex();
    save(); close(); render(); toast("Đã khôi phục dữ liệu mẫu");
  };
}

$("#file").onchange = async e => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    const d = JSON.parse(await file.text());
    if (!Array.isArray(d.schema) || !Array.isArray(d.items)) throw new Error("bad");
    schema = d.schema; items = d.items; reindex();
    save(); close(); render(); toast(`Đã nhập ${items.length} sản phẩm`);
  } catch (err) {
    toast("File JSON không hợp lệ");
  }
};

/* ---------- Theme and events ---------- */
function toggleTheme() {
  const r = document.documentElement;
  const cur = r.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  r.dataset.theme = cur === "dark" ? "light" : "dark";
}

ov.onclick = e => { if (e.target === ov) close(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
$("#q").oninput = e => { S.q = e.target.value; render(); };
$("#btnAdd").onclick = () => form(null);
$("#btnFields").onclick = fieldsModal;
$("#btnIO").onclick = ioModal;
$("#theme").onclick = toggleTheme;
$("#chartBy").onchange = e => { S.chartBy = e.target.value; render(); };
$("#filters").onclick = e => {
  const b = e.target.closest("[data-s]");
  if (b) { S.status = b.dataset.s; render(); }
};
$("#thead").onclick = e => {
  const th = e.target.closest("th[data-k]");
  if (!th) return;
  const k = th.dataset.k;
  if (S.sort === k) S.dir *= -1; else { S.sort = k; S.dir = 1; }
  render();
};
$("#tbody").onclick = e => {
  const tr = e.target.closest("tr[data-id]");
  if (tr) detail(+tr.dataset.id);
};

reindex();
render();
})();
