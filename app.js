const sections = [
  ["dashboard", "Dashboard"],
  ["inventory", "Inventory"],
  ["purchaseOrder", "Purchase Order"],
  ["purchaseDetails", "Purchase Details"],
  ["salesOrder", "Sales Order"],
  ["salesDetails", "Sales Details"],
  ["production", "Production"],
  ["invoice", "Invoice"],
  ["taxInvoice", "Tax Invoice"],
  ["bankStatement", "Bank Statement"],
  ["bankReconcile", "Bank Reconcile"],
  ["report", "Report"],
  ["userAdmin", "Users & Passwords"],
  ["logout", "Logout"]
];

const access = {
  admin: sections.map(([key]) => key),
  logistic: ["dashboard", "inventory", "purchaseOrder", "purchaseDetails", "production", "bankStatement", "report", "logout"],
  sales: ["dashboard", "inventory", "salesOrder", "salesDetails", "production", "invoice", "taxInvoice", "report", "logout"],
  accounts: ["dashboard", "invoice", "taxInvoice", "bankStatement", "bankReconcile", "report", "logout"],
  settlement: ["dashboard", "invoice", "taxInvoice", "bankStatement", "bankReconcile", "report", "logout"]
};

const state = {
  active: "dashboard",
  search: "",
  currentUser: null,
  editingUser: null,
  editingInventorySku: null,
  editingProductionVan: null,
  editingProductionProduct: null,
  productionDialog: null,
  selectedTaxInvoices: new Set(),
  users: [
    { username: "admin", employeeCode: "EMP-0001", password: "1111", designation: "Admin IT", role: "admin", allowedSections: access.admin, active: true },
    { username: "logistic", employeeCode: "EMP-0002", password: "2222", designation: "Logistic Team", role: "logistic", allowedSections: access.logistic, active: true },
    { username: "sales", employeeCode: "EMP-0003", password: "3333", designation: "Sales Manager", role: "sales", allowedSections: access.sales, active: true },
    { username: "accounts", employeeCode: "EMP-0004", password: "4444", designation: "Accounts", role: "accounts", allowedSections: access.accounts, active: true },
    { username: "settlement", employeeCode: "EMP-0005", password: "5555", designation: "Settlement", role: "settlement", allowedSections: access.settlement, active: true }
  ],
  inventory: [
    { sku: "RM-1001", item: "Steel bolts M8", category: "Raw Material", stock: 2400, reorder: 800, location: "Aisle A1", value: 12000 },
    { sku: "PK-2040", item: "Printed cartons", category: "Packaging", stock: 340, reorder: 500, location: "Rack P2", value: 9860 },
    { sku: "FG-7712", item: "Hydraulic pump kit", category: "Finished Goods", stock: 72, reorder: 45, location: "FG Bay 4", value: 187200 },
    { sku: "SP-4410", item: "Rubber gasket set", category: "Spares", stock: 118, reorder: 150, location: "Aisle S6", value: 18880 }
  ],
  purchases: [
    { id: "PO-24018", supplier: "Northline Metals", date: "2026-06-12", item: "Steel bolts M8", qty: 1600, amount: 6400, status: "Received" },
    { id: "PO-24019", supplier: "PackRight Co.", date: "2026-06-14", item: "Printed cartons", qty: 900, amount: 13500, status: "Pending" },
    { id: "PO-24020", supplier: "SealWorks", date: "2026-06-16", item: "Rubber gasket set", qty: 300, amount: 9600, status: "Approved" }
  ],
  sales: [
    { id: "SO-55101", customer: "Apex Engineering", date: "2026-06-13", item: "Hydraulic pump kit", qty: 8, amount: 40800, status: "Shipped" },
    { id: "SO-55102", customer: "Metro Fabricators", date: "2026-06-15", item: "Rubber gasket set", qty: 42, amount: 7560, status: "Packed" },
    { id: "SO-55103", customer: "Vertex Machines", date: "2026-06-17", item: "Hydraulic pump kit", qty: 12, amount: 61200, status: "Confirmed" }
  ],
  invoices: [
    { id: "INV-8817", party: "Apex Engineering", due: "2026-06-28", amount: 40800, paid: 40800, status: "Paid" },
    { id: "INV-8818", party: "Metro Fabricators", due: "2026-07-02", amount: 7560, paid: 0, status: "Open" },
    { id: "INV-8819", party: "Vertex Machines", due: "2026-07-05", amount: 61200, paid: 20000, status: "Part Paid" }
  ],
  taxInvoices: [
    {
      id: "211100001343", orderRef: "SO-55101", date: "2026-06-22", salesPerson: "Rahul K",
      beatPlan: "BLR-01", irn: "IRN-BLR-211100001343", customer: "Apex Engineering",
      customerAddress: "12 Industrial Layout, Bengaluru, Karnataka 560068", customerGst: "29ABCDE1234F1Z5",
      supplier: "InventoryPro Foods Private Limited", supplierAddress: "Bommasandra Industrial Area, Bengaluru, Karnataka 560099",
      supplierGst: "29AABCI2345P1Z1", supplierPan: "AABCI2345P", outletCode: "OUT-1001", po: "PO-APX-118", grn: "GRN-4431",
      status: "Issued",
      items: [
        { product: "Idly Dosa Batter 1kg", mrp: 72, hsn: "19019090", basic: 61.02, qty: 40, uom: "PCS", discount: 0, cgstRate: 9, sgstRate: 9, igstRate: 0 },
        { product: "Malabar Parota 5pc", mrp: 90, hsn: "19059090", basic: 76.27, qty: 18, uom: "PCS", discount: 75, cgstRate: 9, sgstRate: 9, igstRate: 0 }
      ]
    },
    {
      id: "211100001344", orderRef: "SO-55102", date: "2026-06-22", salesPerson: "Anita S",
      beatPlan: "BLR-04", irn: "IRN-BLR-211100001344", customer: "Metro Fabricators",
      customerAddress: "Peenya 2nd Stage, Bengaluru, Karnataka 560058", customerGst: "29AAFCM5678Q1Z7",
      supplier: "InventoryPro Foods Private Limited", supplierAddress: "Bommasandra Industrial Area, Bengaluru, Karnataka 560099",
      supplierGst: "29AABCI2345P1Z1", supplierPan: "AABCI2345P", outletCode: "OUT-1004", po: "PO-MET-221", grn: "GRN-4432",
      status: "Issued",
      items: [
        { product: "Wheat Parota 2pc", mrp: 65, hsn: "19059090", basic: 55.08, qty: 60, uom: "PCS", discount: 120, cgstRate: 9, sgstRate: 9, igstRate: 0 }
      ]
    },
    {
      id: "211100001345", orderRef: "SO-55103", date: "2026-06-23", salesPerson: "Rahul K",
      beatPlan: "BLR-08", irn: "IRN-BLR-211100001345", customer: "Vertex Machines",
      customerAddress: "Whitefield Main Road, Bengaluru, Karnataka 560066", customerGst: "29AACCV8910L1Z2",
      supplier: "InventoryPro Foods Private Limited", supplierAddress: "Bommasandra Industrial Area, Bengaluru, Karnataka 560099",
      supplierGst: "29AABCI2345P1Z1", supplierPan: "AABCI2345P", outletCode: "OUT-1008", po: "PO-VTX-309", grn: "GRN-4433",
      status: "Draft",
      items: [
        { product: "Chapati 10pc", mrp: 80, hsn: "19059090", basic: 67.80, qty: 35, uom: "PCS", discount: 0, cgstRate: 9, sgstRate: 9, igstRate: 0 },
        { product: "Coconut Chutney 120g", mrp: 45, hsn: "21039090", basic: 38.14, qty: 20, uom: "PCS", discount: 40, cgstRate: 9, sgstRate: 9, igstRate: 0 }
      ]
    }
  ],
  productionProducts: [
    { id: "P-01", name: "Idly Dosa Batter 1kg" },
    { id: "P-02", name: "Appam Batter 500g" },
    { id: "P-03", name: "Malabar Parota 5pc" },
    { id: "P-04", name: "Wheat Parota 2pc" },
    { id: "P-05", name: "Chapati 10pc" },
    { id: "P-06", name: "Peanut Chutney 120g" },
    { id: "P-07", name: "Tomato Chutney 120g" },
    { id: "P-08", name: "Coconut Chutney 120g" }
  ],
  productionVans: Array.from({ length: 15 }, (_, index) => {
    const van = `BLR-${String(index + 1).padStart(2, "0")}`;
    const quantities = {};
    for (let productIndex = 1; productIndex <= 8; productIndex += 1) {
      quantities[`P-0${productIndex}`] = (index * 17 + productIndex * 13) % 91;
    }
    return { van, date: "2026-06-22", status: index < 9 ? "Completed" : "Pending", quantities };
  }),
  bank: [
    { date: "2026-06-13", ref: "BNK-98001", type: "Credit", description: "Apex Engineering payment", amount: 40800, matched: true },
    { date: "2026-06-14", ref: "BNK-98002", type: "Debit", description: "Northline Metals payout", amount: 6400, matched: true },
    { date: "2026-06-17", ref: "BNK-98003", type: "Debit", description: "Warehouse utilities", amount: 3210, matched: false },
    { date: "2026-06-18", ref: "BNK-98004", type: "Credit", description: "Vertex Machines advance", amount: 20000, matched: true }
  ]
};

const titleEl = document.querySelector("#page-title");
const eyebrowEl = document.querySelector("#section-eyebrow");
const contentEl = document.querySelector("#content");
const navEl = document.querySelector("#nav");
const searchEl = document.querySelector("#global-search");
const dialog = document.querySelector("#record-dialog");
const form = document.querySelector("#record-form");
const formFields = document.querySelector("#form-fields");
const dialogTitle = document.querySelector("#dialog-title");
const toast = document.querySelector("#toast");
const loginView = document.querySelector("#login-view");
const appViews = document.querySelectorAll(".app-view");
const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");
const roleLabel = document.querySelector("#role-label");
const sessionUser = document.querySelector("#session-user");
const quickAddBtn = document.querySelector("#quick-add");

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-US");
const uploadSchemas = {
  inventory: ["sku", "item", "category", "stock", "reorder", "location", "value"],
  purchases: ["id", "supplier", "date", "item", "qty", "amount", "status"],
  bank: ["date", "ref", "type", "description", "amount", "matched"]
};

function init() {
  renderShell();
  loginForm.addEventListener("submit", login);
  searchEl.addEventListener("input", event => {
    state.search = event.target.value.trim().toLowerCase();
    render();
  });
  quickAddBtn.addEventListener("click", openCreateDialog);
  document.addEventListener("click", handleActions);
  document.addEventListener("change", handleDocumentChange);
  form.addEventListener("change", syncAccessPreset);
  form.addEventListener("submit", saveRecord);
}

function login(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(loginForm).entries());
  const user = state.users.find(row => row.username === data.username.trim() && row.password === data.password && row.active !== false);
  if (!user) {
    loginError.hidden = false;
    return;
  }
  loginError.hidden = true;
  state.currentUser = user;
  state.active = "dashboard";
  loginForm.reset();
  renderShell();
}

function logout() {
  state.currentUser = null;
  state.active = "dashboard";
  state.search = "";
  searchEl.value = "";
  renderShell();
  showToast("Logged out.");
}

function renderShell() {
  const loggedIn = Boolean(state.currentUser);
  loginView.hidden = loggedIn;
  appViews.forEach(view => {
    view.hidden = !loggedIn;
  });
  if (!loggedIn) return;
  roleLabel.textContent = `${state.currentUser.designation} access`;
  sessionUser.textContent = `${state.currentUser.username} (${state.currentUser.designation})`;
  render();
}

function allowedSections() {
  if (!state.currentUser) return [];
  if (state.currentUser.role === "admin") return access.admin;
  return normalizeSections(state.currentUser.allowedSections || access[state.currentUser.role] || access.logistic);
}

function hasAccess(section) {
  return allowedSections().includes(section);
}

function renderNav() {
  navEl.innerHTML = sections.filter(([key]) => hasAccess(key)).map(([key, label]) => `
    <button type="button" data-section="${key}" class="${state.active === key ? "active" : ""}">
      <span>${label}</span><span aria-hidden="true">></span>
    </button>
  `).join("");
}

function render() {
  if (!state.currentUser) return;
  if (!hasAccess(state.active)) state.active = "dashboard";
  const label = sections.find(([key]) => key === state.active)?.[1] || "Dashboard";
  titleEl.textContent = label;
  eyebrowEl.textContent = state.active === "logout" ? "Session" : "Operations";
  quickAddBtn.disabled = !canAddRecord();
  quickAddBtn.textContent = canAddRecord() ? "Add Record" : "View Only";
  renderNav();
  const renderers = {
    dashboard: renderDashboard,
    inventory: renderInventory,
    purchaseOrder: () => renderOrders("Purchase Order", state.purchases),
    purchaseDetails: renderPurchaseDetails,
    salesOrder: () => renderOrders("Sales Order", state.sales),
    salesDetails: renderSalesDetails,
    production: renderProduction,
    invoice: renderInvoices,
    taxInvoice: renderTaxInvoices,
    bankStatement: renderBankStatement,
    bankReconcile: renderBankReconcile,
    report: renderReport,
    userAdmin: renderUserAdmin,
    logout: renderLogout
  };
  contentEl.innerHTML = renderers[state.active]();
}

function handleActions(event) {
  const sectionBtn = event.target.closest("[data-section]");
  if (sectionBtn) {
    if (!hasAccess(sectionBtn.dataset.section)) {
      showToast("Your role does not have access to that section.");
      return;
    }
    state.active = sectionBtn.dataset.section;
    render();
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "logout") {
    logout();
  }
  if (action === "close-dialog") {
    state.editingUser = null;
    state.editingInventorySku = null;
    state.editingProductionVan = null;
    state.editingProductionProduct = null;
    state.productionDialog = null;
    dialog.close();
  }
  if (action === "add-current") openCreateDialog();
  if (action === "edit-user") editUser(event.target.closest("[data-username]")?.dataset.username);
  if (action === "toggle-user") toggleUser(event.target.closest("[data-username]")?.dataset.username);
  if (action === "delete-user") deleteUser(event.target.closest("[data-username]")?.dataset.username);
  if (action === "edit-inventory") editInventory(event.target.closest("[data-sku]")?.dataset.sku);
  if (action === "delete-inventory") deleteInventory(event.target.closest("[data-sku]")?.dataset.sku);
  if (action === "upload-inventory") {
    if (state.currentUser?.role !== "admin") {
      showToast("Only admin can upload stock.");
      return;
    }
    uploadCsv("inventory");
  }
  if (action === "upload-purchase") uploadCsv("purchases");
  if (action === "upload-bank") uploadCsv("bank");
  if (action === "download-bank") downloadCsv("bank-statement.csv", uploadSchemas.bank, state.bank);
  if (action === "inventory-template") downloadCsv("inventory-template.csv", uploadSchemas.inventory, []);
  if (action === "purchase-template") downloadCsv("purchase-order-template.csv", uploadSchemas.purchases, []);
  if (action === "print-invoice") printInvoice(event.target.closest("[data-invoice-id]")?.dataset.invoiceId, false);
  if (action === "pdf-invoice") printInvoice(event.target.closest("[data-invoice-id]")?.dataset.invoiceId, true);
  if (action === "add-production-van") openProductionDialog("van");
  if (action === "add-production-product") openProductionDialog("product");
  if (action === "edit-production-van") openProductionDialog("van", event.target.closest("[data-van]")?.dataset.van);
  if (action === "edit-production-product") openProductionDialog("product", event.target.closest("[data-product-id]")?.dataset.productId);
  if (action === "delete-production-van") deleteProductionVan(event.target.closest("[data-van]")?.dataset.van);
  if (action === "delete-production-product") deleteProductionProduct(event.target.closest("[data-product-id]")?.dataset.productId);
  if (action === "print-tax-invoice") printTaxInvoices([event.target.closest("[data-tax-id]")?.dataset.taxId], false);
  if (action === "pdf-tax-invoice") printTaxInvoices([event.target.closest("[data-tax-id]")?.dataset.taxId], true);
  if (action === "cancel-tax-invoice") cancelTaxInvoices([event.target.closest("[data-tax-id]")?.dataset.taxId]);
  if (action === "select-all-tax") {
    state.taxInvoices.filter(row => row.status !== "Cancelled").forEach(row => state.selectedTaxInvoices.add(row.id));
    render();
  }
  if (action === "clear-tax-selection") {
    state.selectedTaxInvoices.clear();
    render();
  }
  if (action === "bulk-print-tax") printTaxInvoices([...state.selectedTaxInvoices], false);
  if (action === "bulk-pdf-tax") printTaxInvoices([...state.selectedTaxInvoices], true);
  if (action === "bulk-cancel-tax") cancelTaxInvoices([...state.selectedTaxInvoices]);
  if (action === "export") {
    if (state.currentUser.role !== "admin") {
      showToast("Your access can view reports but cannot export.");
      return;
    }
    showToast("Report exported for review.");
  }
  if (action === "reconcile") {
    if (state.currentUser.role !== "admin") {
      showToast("Only admin can reconcile bank entries.");
      return;
    }
    state.bank = state.bank.map(row => ({ ...row, matched: true }));
    render();
    showToast("All visible bank entries reconciled.");
  }
}

function handleDocumentChange(event) {
  if (!event.target.matches("[data-tax-select]")) return;
  if (event.target.checked) state.selectedTaxInvoices.add(event.target.dataset.taxSelect);
  else state.selectedTaxInvoices.delete(event.target.dataset.taxSelect);
  const selectedCount = document.querySelector("#selected-tax-count");
  if (selectedCount) selectedCount.textContent = number.format(state.selectedTaxInvoices.size);
}

function openCreateDialog() {
  if (!canAddRecord()) {
    showToast("This section is view only for your role.");
    return;
  }
  state.editingUser = null;
  state.editingInventorySku = null;
  state.editingProductionVan = null;
  state.editingProductionProduct = null;
  state.productionDialog = null;
  const config = formConfig();
  dialogTitle.textContent = `Add ${sections.find(([key]) => key === state.active)?.[1] || "Record"}`;
  formFields.innerHTML = config.fields.map(fieldTemplate).join("");
  dialog.showModal();
}

function fieldTemplate(field) {
  const attrs = `name="${field.name}" ${field.required ? "required" : ""}`;
  if (field.type === "checkboxGroup") {
    return `
      <fieldset class="field checkbox-panel ${field.wide ? "wide" : ""}">
        <legend>${field.label}</legend>
        <div class="check-grid">
          ${field.options.map(option => `
            <label class="check-row">
              <input type="checkbox" name="${field.name}" value="${option.value}" ${field.value.includes(option.value) ? "checked" : ""}>
              <span>${option.label}</span>
            </label>
          `).join("")}
        </div>
      </fieldset>
    `;
  }
  if (field.type === "select") {
    return `<label class="field ${field.wide ? "wide" : ""}">${field.label}<select ${attrs}>${field.options.map(option => `<option ${field.value === option ? "selected" : ""}>${option}</option>`).join("")}</select></label>`;
  }
  return `<label class="field ${field.wide ? "wide" : ""}">${field.label}<input ${attrs} type="${field.type || "text"}" placeholder="${field.placeholder || ""}" value="${field.value || ""}" ${field.readonly ? "readonly" : ""}></label>`;
}

function syncAccessPreset(event) {
  if (state.active !== "userAdmin" || event.target.name !== "designation") return;
  const role = roleFromDesignation(event.target.value);
  const preset = role === "admin" ? access.admin : access[role] || access.logistic;
  form.querySelectorAll('input[name="sections"]').forEach(input => {
    input.checked = preset.includes(input.value);
  });
}

function editUser(username) {
  const user = state.users.find(row => row.username === username);
  if (!user) return;
  state.editingUser = username;
  const config = formConfig();
  dialogTitle.textContent = `Edit ${user.username}`;
  formFields.innerHTML = config.fields.map(fieldTemplate).join("");
  dialog.showModal();
}

function toggleUser(username) {
  const user = state.users.find(row => row.username === username);
  if (!user) return;
  if (user.username === "admin") {
    showToast("Main admin cannot be turned off.");
    return;
  }
  user.active = user.active === false;
  if (state.currentUser?.username === username && user.active === false) logout();
  render();
  showToast(`${user.username} is now ${user.active ? "on" : "off"}.`);
}

function deleteUser(username) {
  const user = state.users.find(row => row.username === username);
  if (!user) return;
  if (user.username === "admin") {
    showToast("Main admin cannot be deleted.");
    return;
  }
  state.users = state.users.filter(row => row.username !== username);
  if (state.currentUser?.username === username) logout();
  render();
  showToast(`${username} deleted.`);
}

function editInventory(sku) {
  if (state.currentUser?.role !== "admin") {
    showToast("Only admin can edit stock.");
    return;
  }
  const item = state.inventory.find(row => row.sku === sku);
  if (!item) return;
  state.editingInventorySku = sku;
  const config = formConfig();
  dialogTitle.textContent = `Edit ${item.sku}`;
  formFields.innerHTML = config.fields.map(fieldTemplate).join("");
  dialog.showModal();
}

function deleteInventory(sku) {
  if (state.currentUser?.role !== "admin") {
    showToast("Only admin can delete stock.");
    return;
  }
  const item = state.inventory.find(row => row.sku === sku);
  if (!item) return;
  state.inventory = state.inventory.filter(row => row.sku !== sku);
  render();
  showToast(`${item.item} deleted from inventory.`);
}

function saveRecord(event) {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const target = formConfig().target;

  if (target === "inventory") {
    const existingItem = state.inventory.find(row => row.sku === state.editingInventorySku);
    const duplicateSku = state.inventory.some(row => row.sku.toLowerCase() === String(data.sku || "").trim().toLowerCase() && row.sku !== state.editingInventorySku);
    if (duplicateSku) {
      showToast("That SKU already exists.");
      return;
    }
    const inventoryRecord = {
      sku: data.sku || `SKU-${Date.now().toString().slice(-4)}`,
      item: data.item,
      category: data.category,
      stock: Number(data.stock || 0),
      reorder: Number(data.reorder || 0),
      location: data.location || "Main",
      value: Number(data.value || 0)
    };
    if (existingItem) {
      Object.assign(existingItem, inventoryRecord);
    } else {
      state.inventory.unshift(inventoryRecord);
    }
  } else if (target === "purchases") {
    state.purchases.unshift({ id: data.id, supplier: data.party, date: data.date, item: data.item, qty: Number(data.qty), amount: Number(data.amount), status: data.status });
  } else if (target === "sales") {
    state.sales.unshift({ id: data.id, customer: data.party, date: data.date, item: data.item, qty: Number(data.qty), amount: Number(data.amount), status: data.status });
  } else if (target === "invoices") {
    state.invoices.unshift({ id: data.id, party: data.party, due: data.date, amount: Number(data.amount), paid: Number(data.paid || 0), status: data.status });
  } else if (target === "taxInvoices") {
    state.taxInvoices.unshift({
      id: data.id,
      orderRef: data.orderRef,
      date: data.date,
      salesPerson: data.salesPerson,
      beatPlan: data.beatPlan,
      irn: `IRN-BLR-${data.id}`,
      customer: data.customer,
      customerAddress: data.customerAddress || "Bengaluru, Karnataka",
      customerGst: data.customerGst || "Unregistered",
      supplier: "InventoryPro Foods Private Limited",
      supplierAddress: "Bommasandra Industrial Area, Bengaluru, Karnataka 560099",
      supplierGst: "29AABCI2345P1Z1",
      supplierPan: "AABCI2345P",
      outletCode: data.outletCode || "OUT-NEW",
      po: data.po || "-",
      grn: data.grn || "-",
      status: data.status,
      items: [{
        product: data.product,
        mrp: Number(data.mrp || data.basic || 0),
        hsn: data.hsn || "19059090",
        basic: Number(data.basic || 0),
        qty: Number(data.qty || 1),
        uom: "PCS",
        discount: Number(data.discount || 0),
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0
      }]
    });
  } else if (target === "productionVan") {
    const existingVan = state.productionVans.find(row => row.van === state.editingProductionVan);
    const duplicateVan = state.productionVans.some(row => row.van === data.van && row.van !== state.editingProductionVan);
    if (duplicateVan) {
      showToast("That van already exists.");
      return;
    }
    const quantities = Object.fromEntries(state.productionProducts.map(product => [product.id, Number(data[`qty_${product.id}`] || 0)]));
    const record = { van: data.van, date: data.date, status: data.status, quantities };
    if (existingVan) Object.assign(existingVan, record);
    else state.productionVans.push(record);
    state.productionVans.sort((a, b) => a.van.localeCompare(b.van));
  } else if (target === "productionProduct") {
    const existingProduct = state.productionProducts.find(row => row.id === state.editingProductionProduct);
    const duplicateProduct = state.productionProducts.some(row => row.id.toLowerCase() === data.id.trim().toLowerCase() && row.id !== state.editingProductionProduct);
    if (duplicateProduct) {
      showToast("That product code already exists.");
      return;
    }
    const record = { id: data.id.trim(), name: data.name.trim() };
    if (existingProduct) {
      const oldId = existingProduct.id;
      Object.assign(existingProduct, record);
      if (oldId !== record.id) {
        state.productionVans.forEach(van => {
          van.quantities[record.id] = van.quantities[oldId] || 0;
          delete van.quantities[oldId];
        });
      }
    } else {
      state.productionProducts.push(record);
      state.productionVans.forEach(van => {
        van.quantities[record.id] = 0;
      });
    }
  } else if (target === "bank") {
    state.bank.unshift({ date: data.date, ref: data.id, type: data.status, description: data.item, amount: Number(data.amount), matched: false });
  } else if (target === "users") {
    const existingUser = state.users.find(user => user.username === state.editingUser);
    const duplicateUser = state.users.some(user => user.username.toLowerCase() === data.username.trim().toLowerCase() && user.username !== state.editingUser);
    if (duplicateUser) {
      showToast("That user name already exists.");
      return;
    }
    const role = roleFromDesignation(data.designation);
    const selectedSections = role === "admin" ? access.admin : normalizeSections(formData.getAll("sections"));
    const userRecord = {
      username: data.username.trim(),
      employeeCode: data.employeeCode.trim(),
      password: data.password,
      designation: data.designation,
      role,
      allowedSections: selectedSections,
      active: existingUser ? existingUser.active !== false : true
    };
    if (existingUser) {
      Object.assign(existingUser, userRecord);
      if (state.currentUser?.username === existingUser.username) state.currentUser = existingUser;
    } else {
      state.users.unshift(userRecord);
    }
  }

  state.editingUser = null;
  state.editingInventorySku = null;
  state.editingProductionVan = null;
  state.editingProductionProduct = null;
  state.productionDialog = null;
  dialog.close();
  render();
  showToast("Record saved.");
}

function formConfig() {
  if (state.productionDialog === "van") {
    const van = state.productionVans.find(row => row.van === state.editingProductionVan);
    const availableVans = Array.from({ length: 15 }, (_, index) => `BLR-${String(index + 1).padStart(2, "0")}`)
      .filter(code => code === van?.van || !state.productionVans.some(row => row.van === code));
    return {
      target: "productionVan",
      fields: [
        { name: "van", label: "Van", type: "select", options: availableVans.length ? availableVans : [van?.van || "BLR-01"], value: van?.van || availableVans[0], required: true },
        { name: "date", label: "Production Date", type: "date", value: van?.date || new Date().toISOString().slice(0, 10), required: true },
        { name: "status", label: "Status", type: "select", options: ["Pending", "In Production", "Completed"], value: van?.status || "Pending" },
        ...state.productionProducts.map(product => ({
          name: `qty_${product.id}`,
          label: `${product.name} Qty`,
          type: "number",
          value: van?.quantities?.[product.id] ?? 0
        }))
      ]
    };
  }

  if (state.productionDialog === "product") {
    const product = state.productionProducts.find(row => row.id === state.editingProductionProduct);
    return {
      target: "productionProduct",
      fields: [
        { name: "id", label: "Product Code", value: product?.id || `P-${String(state.productionProducts.length + 1).padStart(2, "0")}`, readonly: Boolean(product), required: true },
        { name: "name", label: "Product Name", value: product?.name || "", required: true, wide: true }
      ]
    };
  }

  if (state.active === "userAdmin") {
    const user = state.users.find(row => row.username === state.editingUser);
    const role = user?.role || "logistic";
    const selectedSections = user ? normalizeSections(user.allowedSections) : access.logistic;
    return {
      target: "users",
      fields: [
        { name: "username", label: "User Name", required: true, value: user?.username || "", readonly: Boolean(user) },
        { name: "employeeCode", label: "Employee Code", required: true, value: user?.employeeCode || "" },
        { name: "password", label: "Password", type: "password", required: true, value: user?.password || "" },
        { name: "designation", label: "Designation", type: "select", options: ["Logistic Team", "Sales Manager", "Accounts", "Settlement", "Admin IT"], required: true, value: user?.designation || "Logistic Team" },
        { name: "sections", label: "Display Sections", type: "checkboxGroup", wide: true, value: role === "admin" ? access.admin : selectedSections.filter(key => key !== "logout"), options: permissionOptions() }
      ]
    };
  }

  if (state.active === "inventory") {
    const item = state.inventory.find(row => row.sku === state.editingInventorySku);
    return {
      target: "inventory",
      fields: [
        { name: "sku", label: "SKU", placeholder: "FG-1000", value: item?.sku || "", readonly: Boolean(item) },
        { name: "item", label: "Item Name", required: true, value: item?.item || "" },
        { name: "category", label: "Category", type: "select", options: ["Raw Material", "Packaging", "Finished Goods", "Spares"], value: item?.category || "Raw Material" },
        { name: "stock", label: "Stock Qty", type: "number", required: true, value: item?.stock ?? "" },
        { name: "reorder", label: "Reorder Level", type: "number", required: true, value: item?.reorder ?? "" },
        { name: "location", label: "Location", value: item?.location || "" },
        { name: "value", label: "Stock Value", type: "number", wide: true, value: item?.value ?? "" }
      ]
    };
  }

  if (state.active.includes("purchase")) return orderConfig("purchases", "PO", "Supplier", ["Pending", "Approved", "Received"]);
  if (state.active.includes("sales")) return orderConfig("sales", "SO", "Customer", ["Confirmed", "Packed", "Shipped"]);
  if (state.active === "invoice") {
    return {
      target: "invoices",
      fields: [
        { name: "id", label: "Invoice No.", value: `INV-${Date.now().toString().slice(-4)}`, required: true },
        { name: "party", label: "Party", required: true },
        { name: "date", label: "Due Date", type: "date", required: true },
        { name: "amount", label: "Amount", type: "number", required: true },
        { name: "paid", label: "Paid", type: "number" },
        { name: "status", label: "Status", type: "select", options: ["Open", "Part Paid", "Paid"] }
      ]
    };
  }

  if (state.active === "taxInvoice") {
    return {
      target: "taxInvoices",
      fields: [
        { name: "id", label: "Invoice Number", value: String(Date.now()).slice(-12), required: true },
        { name: "orderRef", label: "Order Reference", value: `SO-${Date.now().toString().slice(-5)}`, required: true },
        { name: "date", label: "Invoice Date", type: "date", value: new Date().toISOString().slice(0, 10), required: true },
        { name: "salesPerson", label: "Sales Person", required: true },
        { name: "beatPlan", label: "Beat Plan / Van", type: "select", options: Array.from({ length: 15 }, (_, index) => `BLR-${String(index + 1).padStart(2, "0")}`) },
        { name: "status", label: "Status", type: "select", options: ["Draft", "Issued", "Paid"] },
        { name: "customer", label: "Customer Name", required: true },
        { name: "customerGst", label: "Customer GSTIN" },
        { name: "customerAddress", label: "Customer Address", wide: true },
        { name: "outletCode", label: "Outlet Code" },
        { name: "po", label: "PO Number" },
        { name: "grn", label: "GRN Number" },
        { name: "product", label: "Product", required: true },
        { name: "hsn", label: "HSN Code" },
        { name: "mrp", label: "MRP", type: "number", required: true },
        { name: "basic", label: "Basic Price", type: "number", required: true },
        { name: "qty", label: "Quantity", type: "number", required: true },
        { name: "discount", label: "Scheme / Discount", type: "number" }
      ]
    };
  }

  return {
    target: "bank",
    fields: [
      { name: "id", label: "Reference", value: `BNK-${Date.now().toString().slice(-5)}`, required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "status", label: "Type", type: "select", options: ["Credit", "Debit"] },
      { name: "item", label: "Description", required: true },
      { name: "amount", label: "Amount", type: "number", required: true }
    ]
  };
}

function canAddRecord() {
  if (!state.currentUser) return false;
  const addable = ["inventory", "purchaseOrder", "salesOrder", "invoice", "taxInvoice", "bankStatement", "userAdmin"];
  if (!addable.includes(state.active)) return false;
  if (state.active === "inventory") return state.currentUser.role === "admin";
  if (state.active === "userAdmin" || state.active === "bankStatement") return state.currentUser.role === "admin";
  return hasAccess(state.active);
}

function orderConfig(target, prefix, partyLabel, statuses) {
  return {
    target,
    fields: [
      { name: "id", label: "Order No.", value: `${prefix}-${Date.now().toString().slice(-5)}`, required: true },
      { name: "party", label: partyLabel, required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "item", label: "Item", required: true },
      { name: "qty", label: "Quantity", type: "number", required: true },
      { name: "amount", label: "Amount", type: "number", required: true },
      { name: "status", label: "Status", type: "select", options: statuses, wide: true }
    ]
  };
}

function openProductionDialog(type, key = null) {
  if (state.currentUser?.role !== "admin") {
    showToast("Only admin can add or edit production setup.");
    return;
  }
  if (type === "van" && !key && state.productionVans.length >= 15) {
    showToast("All vans from BLR-01 to BLR-15 are already added.");
    return;
  }
  state.productionDialog = type;
  state.editingProductionVan = type === "van" ? key : null;
  state.editingProductionProduct = type === "product" ? key : null;
  const config = formConfig();
  dialogTitle.textContent = `${key ? "Edit" : "Add"} ${type === "van" ? "Van Production" : "Product"}`;
  formFields.innerHTML = config.fields.map(fieldTemplate).join("");
  dialog.showModal();
}

function deleteProductionVan(vanCode) {
  if (state.currentUser?.role !== "admin") {
    showToast("Only admin can delete production vans.");
    return;
  }
  state.productionVans = state.productionVans.filter(row => row.van !== vanCode);
  render();
  showToast(`${vanCode} deleted.`);
}

function deleteProductionProduct(productId) {
  if (state.currentUser?.role !== "admin") {
    showToast("Only admin can delete production products.");
    return;
  }
  const product = state.productionProducts.find(row => row.id === productId);
  if (!product) return;
  state.productionProducts = state.productionProducts.filter(row => row.id !== productId);
  state.productionVans.forEach(van => delete van.quantities[productId]);
  render();
  showToast(`${product.name} deleted.`);
}

function renderDashboard() {
  const stockValue = sum(state.inventory, "value");
  const openInvoices = state.invoices.filter(row => row.status !== "Paid").length;
  const lowStock = state.inventory.filter(row => row.stock <= row.reorder).length;
  const unmatched = state.bank.filter(row => !row.matched).length;

  return `
    <div class="kpi-grid">
      ${kpi("Stock Value", money.format(stockValue), `${state.inventory.length} active SKUs`)}
      ${kpi("Open Invoices", number.format(openInvoices), money.format(sum(state.invoices, "amount") - sum(state.invoices, "paid")))}
      ${kpi("Low Stock", number.format(lowStock), "Needs purchasing review")}
      ${kpi("Unmatched Bank", number.format(unmatched), "Pending reconciliation")}
    </div>
    <div class="two-col">
      <section class="panel">
        <div class="panel-head"><h2>Latest Stock Position</h2><button data-section="inventory">Open</button></div>
        ${inventoryTable(state.inventory.slice(0, 5))}
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Work Queue</h2><button data-action="export">Export</button></div>
        <div class="mini-list">
          ${mini("Approve pending purchase", "PO-24019 from PackRight Co.", "Due today")}
          ${mini("Collect invoice balance", "INV-8819 from Vertex Machines", money.format(41200))}
          ${mini("Match bank transaction", "BNK-98003 warehouse utilities", "1 entry")}
          ${mini("Review reorder levels", "2 stock lines under threshold", "Inventory")}
        </div>
      </section>
    </div>
  `;
}

function renderInventory() {
  const adminTools = state.currentUser?.role === "admin" ? `
          <button data-action="upload-inventory">Upload Excel</button>
          <button data-action="inventory-template">Template</button>
  ` : "";
  return `
    <div class="kpi-grid">
      ${kpi("SKUs", number.format(state.inventory.length), "Tracked items")}
      ${kpi("Stock Value", money.format(sum(state.inventory, "value")), "At current cost")}
      ${kpi("Below Reorder", number.format(state.inventory.filter(row => row.stock <= row.reorder).length), "Purchase required")}
      ${kpi("Locations", number.format(new Set(state.inventory.map(row => row.location)).size), "Warehouse bins")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h2>Inventory Register</h2>
        <div class="panel-tools">
          ${adminTools}
          <button data-action="export">Export</button>
        </div>
      </div>
      ${inventoryTable(filterRows(state.inventory))}
    </section>
  `;
}

function renderOrders(title, rows) {
  const party = title.startsWith("Purchase") ? "supplier" : "customer";
  const purchaseTools = title.startsWith("Purchase") ? `
    <button data-action="upload-purchase">Upload Excel</button>
    <button data-action="purchase-template">Template</button>
  ` : "";
  return `
    <div class="kpi-grid">
      ${kpi("Orders", number.format(rows.length), "Current period")}
      ${kpi("Total Value", money.format(sum(rows, "amount")), "Booked value")}
      ${kpi("Open", number.format(rows.filter(row => !["Received", "Shipped"].includes(row.status)).length), "Needs action")}
      ${kpi("Units", number.format(sum(rows, "qty")), "Order quantity")}
    </div>
    <section class="panel">
      <div class="panel-head"><h2>${title} Register</h2><div class="panel-tools">${purchaseTools}<button data-action="export">Export</button></div></div>
      ${table(["Order", "Party", "Date", "Item", "Qty", "Amount", "Status"], filterRows(rows).map(row => [
        row.id, row[party], row.date, row.item, number.format(row.qty), money.format(row.amount), status(row.status)
      ]))}
    </section>
  `;
}

function renderPurchaseDetails() {
  return detailCards("Purchase Details", state.purchases, row => ({
    title: row.id,
    tag: row.status,
    lines: [`Supplier: ${row.supplier}`, `Item: ${row.item}`, `Qty: ${number.format(row.qty)}`, `Amount: ${money.format(row.amount)}`],
    progress: row.status === "Received" ? 100 : row.status === "Approved" ? 66 : 33
  }));
}

function renderSalesDetails() {
  return detailCards("Sales Details", state.sales, row => ({
    title: row.id,
    tag: row.status,
    lines: [`Customer: ${row.customer}`, `Item: ${row.item}`, `Qty: ${number.format(row.qty)}`, `Amount: ${money.format(row.amount)}`],
    progress: row.status === "Shipped" ? 100 : row.status === "Packed" ? 66 : 33
  }));
}

function renderProduction() {
  const rows = filterRows(state.productionVans);
  const admin = state.currentUser?.role === "admin";
  const totals = Object.fromEntries(state.productionProducts.map(product => [
    product.id,
    state.productionVans.reduce((total, van) => total + Number(van.quantities[product.id] || 0), 0)
  ]));
  const headerProducts = state.productionProducts.map(product => `
    <th>
      <div class="production-product">
        <span>${product.name}</span>
        <small>${product.id}</small>
        ${admin ? `<span class="product-actions" data-product-id="${product.id}">
          <button type="button" title="Edit product" data-action="edit-production-product">Edit</button>
          <button type="button" class="danger-btn" title="Delete product" data-action="delete-production-product">Delete</button>
        </span>` : ""}
      </div>
    </th>
  `).join("");
  const body = rows.map(van => `
    <tr>
      <td class="van-cell"><strong>${van.van}</strong><small>${van.date}</small>${status(van.status)}</td>
      ${state.productionProducts.map(product => `<td><span class="qty-box ${van.quantities[product.id] > 0 ? "filled" : ""}">${number.format(van.quantities[product.id] || 0)}</span></td>`).join("")}
      ${admin ? `<td><div class="row-actions compact" data-van="${van.van}">
        <button type="button" data-action="edit-production-van">Edit</button>
        <button type="button" class="danger-btn" data-action="delete-production-van">Delete</button>
      </div></td>` : ""}
    </tr>
  `).join("");

  return `
    <div class="kpi-grid">
      ${kpi("Production Vans", number.format(state.productionVans.length), "BLR-01 to BLR-15")}
      ${kpi("Products", number.format(state.productionProducts.length), "Active production lines")}
      ${kpi("Total Quantity", number.format(Object.values(totals).reduce((total, qty) => total + qty, 0)), "Planned units")}
      ${kpi("Completed", number.format(state.productionVans.filter(row => row.status === "Completed").length), "Van production orders")}
    </div>
    <section class="panel production-panel">
      <div class="panel-head">
        <div><h2>Production Order</h2><p class="panel-note">Van-wise product planning and picklist quantities</p></div>
        <div class="panel-tools">
          ${admin ? `<button data-action="add-production-product">Add Product</button><button class="primary" data-action="add-production-van">Add Van</button>` : ""}
          <button data-action="export">Export</button>
        </div>
      </div>
      <div class="production-scroll">
        <table class="production-table">
          <thead><tr><th class="sticky-col">Van</th>${headerProducts}${admin ? "<th>Actions</th>" : ""}</tr></thead>
          <tbody>
            <tr class="total-row"><td class="sticky-col"><strong>Total Qty</strong></td>${state.productionProducts.map(product => `<td>${number.format(totals[product.id])}</td>`).join("")}${admin ? "<td></td>" : ""}</tr>
            ${body || `<tr><td colspan="${state.productionProducts.length + (admin ? 2 : 1)}">No matching production orders.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderInvoices() {
  return `
    <div class="kpi-grid">
      ${kpi("Invoices", number.format(state.invoices.length), "Issued")}
      ${kpi("Invoice Value", money.format(sum(state.invoices, "amount")), "Gross")}
      ${kpi("Collected", money.format(sum(state.invoices, "paid")), "Received")}
      ${kpi("Balance", money.format(sum(state.invoices, "amount") - sum(state.invoices, "paid")), "Outstanding")}
    </div>
    <section class="panel">
      <div class="panel-head"><h2>Invoice Register</h2><button data-action="export">Export</button></div>
      ${table(["Invoice", "Party", "Due Date", "Amount", "Paid", "Balance", "Status", "Actions"], filterRows(state.invoices).map(row => [
        row.id, row.party, row.due, money.format(row.amount), money.format(row.paid), money.format(row.amount - row.paid), status(row.status), invoiceActions(row)
      ]))}
    </section>
  `;
}

function renderTaxInvoices() {
  const rows = filterRows(state.taxInvoices);
  const invoiceTotals = state.taxInvoices.map(taxInvoiceTotals);
  return `
    <div class="kpi-grid">
      ${kpi("Tax Invoices", number.format(state.taxInvoices.length), "GST invoice register")}
      ${kpi("Taxable Value", money.format(invoiceTotals.reduce((total, row) => total + row.taxable, 0)), "After discounts")}
      ${kpi("Invoice Value", money.format(invoiceTotals.reduce((total, row) => total + row.total, 0)), "Including GST")}
      ${kpi("Selected", `<span id="selected-tax-count">${number.format(state.selectedTaxInvoices.size)}</span>`, "Ready for bulk printing")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h2>Tax Invoice Register</h2>
        <div class="panel-tools">
          <button data-action="select-all-tax">Select All</button>
          <button data-action="clear-tax-selection">Clear</button>
          <button class="danger-btn" data-action="bulk-cancel-tax">Cancel Selected</button>
          <button data-action="bulk-print-tax">Print Selected</button>
          <button class="primary" data-action="bulk-pdf-tax">PDF Selected</button>
        </div>
      </div>
      ${table(["Select", "Invoice No.", "Date", "Customer", "Beat Plan", "Outlet", "Taxable", "GST", "Total", "Status", "Actions"], rows.map(row => {
        const totals = taxInvoiceTotals(row);
        return [
          `<input type="checkbox" aria-label="Select ${row.id}" data-tax-select="${row.id}" ${row.status === "Cancelled" ? "disabled" : ""} ${state.selectedTaxInvoices.has(row.id) ? "checked" : ""}>`,
          row.id, row.date, row.customer, row.beatPlan, row.outletCode,
          money.format(totals.taxable), money.format(totals.tax), money.format(totals.total), status(row.status),
          taxInvoiceActions(row)
        ];
      }))}
    </section>
  `;
}

function renderBankStatement() {
  return `
    <div class="kpi-grid">
      ${kpi("Credits", money.format(sum(state.bank.filter(row => row.type === "Credit"), "amount")), "Money in")}
      ${kpi("Debits", money.format(sum(state.bank.filter(row => row.type === "Debit"), "amount")), "Money out")}
      ${kpi("Net", money.format(sum(state.bank.filter(row => row.type === "Credit"), "amount") - sum(state.bank.filter(row => row.type === "Debit"), "amount")), "Bank movement")}
      ${kpi("Entries", number.format(state.bank.length), "Statement lines")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h2>Bank Statement</h2>
        <div class="panel-tools">
          <button data-action="upload-bank">Upload Excel</button>
          <button data-action="download-bank">Download Excel</button>
          <button data-action="export">Export</button>
        </div>
      </div>
      ${bankTable(filterRows(state.bank))}
    </section>
  `;
}

function renderBankReconcile() {
  const rows = filterRows(state.bank);
  return `
    <div class="kpi-grid">
      ${kpi("Matched", number.format(state.bank.filter(row => row.matched).length), "Cleared entries")}
      ${kpi("Unmatched", number.format(state.bank.filter(row => !row.matched).length), "Needs review")}
      ${kpi("Difference", money.format(sum(state.bank.filter(row => !row.matched), "amount")), "Unmatched amount")}
      ${kpi("Readiness", `${Math.round((state.bank.filter(row => row.matched).length / state.bank.length) * 100)}%`, "Month close")}
    </div>
    <section class="panel">
      <div class="panel-head"><h2>Reconciliation Workbench</h2><button class="primary" data-action="reconcile">Reconcile All</button></div>
      ${bankTable(rows)}
    </section>
  `;
}

function renderReport() {
  const grossMargin = sum(state.sales, "amount") - sum(state.purchases, "amount");
  return `
    <div class="kpi-grid">
      ${kpi("Purchase Spend", money.format(sum(state.purchases, "amount")), "This period")}
      ${kpi("Sales Revenue", money.format(sum(state.sales, "amount")), "This period")}
      ${kpi("Gross Margin", money.format(grossMargin), "Before overheads")}
      ${kpi("Stock Turns", "2.8x", "Rolling estimate")}
    </div>
    <div class="two-col">
      <section class="panel">
        <div class="panel-head"><h2>Operational Report</h2><button data-action="export">Export</button></div>
        <div class="mini-list">
          ${mini("Top item by value", "Hydraulic pump kit", money.format(187200))}
          ${mini("Largest customer order", "Vertex Machines", money.format(61200))}
          ${mini("Largest supplier order", "PackRight Co.", money.format(13500))}
          ${mini("Cash collection rate", "Invoices paid or part paid", "55%")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Risk Snapshot</h2></div>
        <div class="mini-list">
          ${mini("Inventory", "Printed cartons and gasket sets below reorder", "High")}
          ${mini("Receivables", "Two invoices still open", "Medium")}
          ${mini("Bank", "One transaction unmatched", "Medium")}
        </div>
      </section>
    </div>
  `;
}

function renderUserAdmin() {
  return `
    <div class="kpi-grid">
      ${kpi("Users", number.format(state.users.length), "Active login accounts")}
      ${kpi("Admins", number.format(state.users.filter(row => row.role === "admin").length), "Full access")}
      ${kpi("On", number.format(state.users.filter(row => row.active !== false).length), "Can log in")}
      ${kpi("Policy", "Section Based", "Admin controls menus")}
    </div>
    <section class="panel">
      <div class="panel-head"><h2>User Names & Passwords</h2><button class="primary" data-action="add-current">Add User</button></div>
      ${table(["User Name", "Employee Code", "Password", "Designation", "Status", "Access", "Display Sections", "Actions"], filterRows(state.users).map(row => [
        row.username,
        row.employeeCode,
        row.password,
        row.designation,
        status(row.active === false ? "Off" : "On"),
        status(row.role === "admin" ? "Admin" : "Custom"),
        sectionSummary(row.allowedSections),
        userActions(row)
      ]))}
    </section>
  `;
}

function renderLogout() {
  return `
    <section class="panel">
      <div class="panel-head"><h2>Logout</h2></div>
      <div class="mini-list">
        ${mini("Session ready to close", "All demo data remains in this browser tab.", "InventoryPro")}
        <button class="primary" data-action="logout">Confirm Logout</button>
      </div>
    </section>
  `;
}

function inventoryTable(rows) {
  const headers = ["SKU", "Item", "Category", "Stock", "Reorder", "Location", "Value", "Status"];
  if (state.currentUser?.role === "admin") headers.push("Actions");
  return table(headers, filterRows(rows).map(row => [
    row.sku,
    row.item,
    row.category,
    number.format(row.stock),
    number.format(row.reorder),
    row.location,
    money.format(row.value),
    status(row.stock <= row.reorder ? "Low Stock" : "In Stock"),
    ...(state.currentUser?.role === "admin" ? [inventoryActions(row)] : [])
  ]));
}

function bankTable(rows) {
  return table(["Date", "Reference", "Type", "Description", "Amount", "Match"], rows.map(row => [
    row.date, row.ref, row.type, row.description, money.format(row.amount), status(row.matched ? "Matched" : "Unmatched")
  ]));
}

function invoiceActions(row) {
  return `
    <div class="row-actions" data-invoice-id="${row.id}">
      <button type="button" data-action="print-invoice">Print</button>
      <button type="button" data-action="pdf-invoice">PDF</button>
    </div>
  `;
}

function inventoryActions(row) {
  return `
    <div class="row-actions" data-sku="${row.sku}">
      <button type="button" data-action="edit-inventory">Edit</button>
      <button type="button" class="danger-btn" data-action="delete-inventory">Delete</button>
    </div>
  `;
}

function table(headers, rows) {
  const body = rows.length
    ? rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="${headers.length}">No matching records.</td></tr>`;
  return `<div class="table-wrap"><table><thead><tr>${headers.map(header => `<th>${header}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function detailCards(title, rows, mapRow) {
  const cards = filterRows(rows).map(row => {
    const card = mapRow(row);
    return `
      <article class="record-card">
        <header><h3>${card.title}</h3>${status(card.tag)}</header>
        ${card.lines.map(line => `<p>${line}</p>`).join("")}
        <div class="metric-bar" aria-label="${title} progress"><span style="width:${card.progress}%"></span></div>
      </article>
    `;
  }).join("");
  return `<section class="records-grid">${cards || "<p>No matching records.</p>"}</section>`;
}

function kpi(label, value, note) {
  return `<article class="kpi"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`;
}

function mini(title, detail, meta) {
  return `<div class="mini-row"><div><strong>${title}</strong><small>${detail}</small></div><strong>${meta}</strong></div>`;
}

function status(text) {
  const type = ["Low Stock", "Open", "Unmatched", "Pending", "Part Paid", "Limited", "Custom"].includes(text) ? "warn" : ["Off", "Cancelled"].includes(text) ? "bad" : ["Paid", "Received", "Shipped", "Matched", "In Stock", "Admin", "On"].includes(text) ? "ok" : "";
  return `<span class="status ${type}">${text}</span>`;
}

function taxInvoiceActions(row) {
  const cancelled = row.status === "Cancelled";
  return `
    <div class="row-actions compact" data-tax-id="${row.id}">
      <button data-action="print-tax-invoice" ${cancelled ? "disabled" : ""}>Print</button>
      <button data-action="pdf-tax-invoice" ${cancelled ? "disabled" : ""}>PDF</button>
      <button class="danger-btn" data-action="cancel-tax-invoice" ${cancelled ? "disabled" : ""}>Cancel</button>
    </div>
  `;
}

function cancelTaxInvoices(ids) {
  const validIds = ids.filter(Boolean);
  if (!validIds.length) {
    showToast("Select an invoice to cancel.");
    return;
  }
  const cancellable = new Set(
    validIds.filter(id => state.taxInvoices.some(row => row.id === id && row.status !== "Cancelled"))
  );
  if (!cancellable.size) {
    showToast("Selected tax invoice is already cancelled.");
    return;
  }
  state.taxInvoices = state.taxInvoices.map(row => (
    cancellable.has(row.id) ? { ...row, status: "Cancelled", cancelledAt: new Date().toISOString().slice(0, 10) } : row
  ));
  cancellable.forEach(id => state.selectedTaxInvoices.delete(id));
  render();
  showToast(`${number.format(cancellable.size)} tax invoice${cancellable.size === 1 ? "" : "s"} cancelled.`);
}

function permissionOptions() {
  return sections
    .filter(([key]) => key !== "logout")
    .map(([value, label]) => ({ value, label }));
}

function normalizeSections(selected) {
  const valid = new Set(sections.map(([key]) => key));
  const normalized = ["dashboard", ...selected, "logout"].filter(key => valid.has(key));
  return [...new Set(normalized)];
}

function roleFromDesignation(designation) {
  const roles = {
    "Admin IT": "admin",
    Admin: "admin",
    "Logistic Team": "logistic",
    "Sales Manager": "sales",
    Accounts: "accounts",
    Settlement: "settlement"
  };
  return roles[designation] || "logistic";
}

function sectionSummary(selected) {
  const names = normalizeSections(selected || []).filter(key => key !== "logout").map(key => sections.find(([sectionKey]) => sectionKey === key)?.[1] || key);
  return `<span class="section-summary">${names.join(", ")}</span>`;
}

function userActions(user) {
  const protectedUser = user.username === "admin";
  return `
    <div class="row-actions" data-username="${user.username}">
      <button type="button" data-action="edit-user">Edit</button>
      <button type="button" data-action="toggle-user" ${protectedUser ? "disabled" : ""}>${user.active === false ? "Turn On" : "Turn Off"}</button>
      <button type="button" class="danger-btn" data-action="delete-user" ${protectedUser ? "disabled" : ""}>Delete</button>
    </div>
  `;
}

function uploadCsv(target) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".csv,text/csv";
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => importCsv(target, String(reader.result || "")));
    reader.readAsText(file);
  }, { once: true });
  input.click();
}

function importCsv(target, text) {
  const rows = parseCsv(text);
  if (rows.length < 2) {
    showToast("Upload file has no data rows.");
    return;
  }
  const headers = rows[0].map(header => header.trim().toLowerCase());
  const records = rows.slice(1).filter(row => row.some(cell => String(cell).trim()));
  const imported = records.map(row => objectFromCsv(headers, row));

  if (target === "inventory") {
    state.inventory = imported.map(row => ({
      sku: row.sku || `SKU-${Date.now().toString().slice(-4)}`,
      item: row.item || "Unnamed item",
      category: row.category || "Raw Material",
      stock: numberValue(row.stock),
      reorder: numberValue(row.reorder),
      location: row.location || "Main",
      value: numberValue(row.value)
    })).concat(state.inventory);
  }

  if (target === "purchases") {
    state.purchases = imported.map(row => ({
      id: row.id || `PO-${Date.now().toString().slice(-5)}`,
      supplier: row.supplier || "Supplier",
      date: row.date || new Date().toISOString().slice(0, 10),
      item: row.item || "Item",
      qty: numberValue(row.qty),
      amount: numberValue(row.amount),
      status: row.status || "Pending"
    })).concat(state.purchases);
  }

  if (target === "bank") {
    state.bank = imported.map(row => ({
      date: row.date || new Date().toISOString().slice(0, 10),
      ref: row.ref || `BNK-${Date.now().toString().slice(-5)}`,
      type: row.type === "Debit" ? "Debit" : "Credit",
      description: row.description || "Bank entry",
      amount: numberValue(row.amount),
      matched: ["true", "yes", "matched", "1"].includes(String(row.matched || "").toLowerCase())
    })).concat(state.bank);
  }

  render();
  showToast(`${records.length} rows uploaded.`);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function objectFromCsv(headers, row) {
  return headers.reduce((record, header, index) => {
    record[header] = row[index]?.trim() || "";
    return record;
  }, {});
}

function numberValue(value) {
  return Number(String(value || "0").replace(/[₹,\s]/g, "")) || 0;
}

function downloadCsv(filename, headers, rows) {
  const csvRows = [headers, ...rows.map(row => headers.map(header => row[header] ?? ""))];
  const csv = csvRows.map(row => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast(`${filename} downloaded.`);
}

function csvCell(value) {
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function printInvoice(id, asPdf) {
  const invoice = state.invoices.find(row => row.id === id);
  if (!invoice) return;
  const printable = window.open("", "_blank", "width=860,height=1000");
  if (!printable) {
    showToast("Allow popups to print invoices.");
    return;
  }
  printable.document.write(invoiceHtml(invoice, asPdf));
  printable.document.close();
  printable.focus();
  printable.print();
  showToast(asPdf ? "Choose Save as PDF in the print dialog." : "Invoice sent to print.");
}

function invoiceHtml(invoice, asPdf) {
  const balance = invoice.amount - invoice.paid;
  return `
    <!doctype html>
    <html>
      <head>
        <title>${invoice.id} ${asPdf ? "PDF" : "Print"}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; color: #17202a; }
          .head { display: flex; justify-content: space-between; border-bottom: 2px solid #17202a; padding-bottom: 18px; }
          h1 { margin: 0; font-size: 30px; }
          table { width: 100%; border-collapse: collapse; margin-top: 28px; }
          th, td { border: 1px solid #d9e2e8; padding: 12px; text-align: left; }
          th { background: #f4f7f9; }
          .totals { margin-left: auto; width: 320px; }
          .note { margin-top: 28px; color: #667085; }
        </style>
      </head>
      <body>
        <div class="head">
          <div>
            <h1>Invoice</h1>
            <p>InventoryPro</p>
          </div>
          <div>
            <strong>${invoice.id}</strong><br>
            Due: ${invoice.due}<br>
            Status: ${invoice.status}
          </div>
        </div>
        <p><strong>Bill To:</strong> ${invoice.party}</p>
        <table>
          <thead><tr><th>Description</th><th>Amount</th><th>Paid</th><th>Balance</th></tr></thead>
          <tbody><tr><td>${invoice.id} goods/services</td><td>${money.format(invoice.amount)}</td><td>${money.format(invoice.paid)}</td><td>${money.format(balance)}</td></tr></tbody>
        </table>
        <table class="totals">
          <tbody>
            <tr><th>Total</th><td>${money.format(invoice.amount)}</td></tr>
            <tr><th>Paid</th><td>${money.format(invoice.paid)}</td></tr>
            <tr><th>Balance Due</th><td>${money.format(balance)}</td></tr>
          </tbody>
        </table>
        <p class="note">${asPdf ? "Use the browser print dialog to save this invoice as PDF." : "Printed from InventoryPro."}</p>
      </body>
    </html>
  `;
}

function taxInvoiceTotals(invoice) {
  return invoice.items.reduce((totals, item) => {
    const gross = Number(item.basic || 0) * Number(item.qty || 0);
    const taxable = Math.max(0, gross - Number(item.discount || 0));
    const cgst = taxable * Number(item.cgstRate || 0) / 100;
    const sgst = taxable * Number(item.sgstRate || 0) / 100;
    const igst = taxable * Number(item.igstRate || 0) / 100;
    totals.taxable += taxable;
    totals.cgst += cgst;
    totals.sgst += sgst;
    totals.igst += igst;
    totals.tax += cgst + sgst + igst;
    totals.total += taxable + cgst + sgst + igst;
    totals.qty += Number(item.qty || 0);
    return totals;
  }, { taxable: 0, cgst: 0, sgst: 0, igst: 0, tax: 0, total: 0, qty: 0 });
}

function printTaxInvoices(ids, asPdf) {
  const invoices = ids.map(id => state.taxInvoices.find(row => row.id === id && row.status !== "Cancelled")).filter(Boolean);
  if (!invoices.length) {
    showToast("Select at least one active tax invoice.");
    return;
  }
  const printable = window.open("", "_blank", "width=1200,height=1000");
  if (!printable) {
    showToast("Allow popups to print tax invoices.");
    return;
  }
  printable.document.write(taxInvoiceDocument(invoices, asPdf));
  printable.document.close();
  printable.focus();
  printable.print();
  showToast(asPdf ? "Choose Save as PDF in the print dialog." : `${invoices.length} tax invoice${invoices.length > 1 ? "s" : ""} sent to print.`);
}

function taxInvoiceDocument(invoices, asPdf) {
  return `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Tax Invoice ${asPdf ? "PDF" : "Print"}</title>
        <style>
          @page { size: A4 landscape; margin: 9mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #111827; font: 10px Arial, sans-serif; }
          .invoice-page { min-height: 185mm; border: 1px solid #111827; page-break-after: always; }
          .invoice-page:last-child { page-break-after: auto; }
          h1 { margin: 0; padding: 7px; border-bottom: 1px solid #111827; text-align: center; font-size: 18px; letter-spacing: 1px; }
          .meta, .party-grid, .refs, .summary { display: grid; }
          .meta { grid-template-columns: repeat(3, 1fr); }
          .party-grid { grid-template-columns: 1fr 1fr; }
          .refs { grid-template-columns: repeat(3, 1fr); }
          .summary { grid-template-columns: 1fr 330px; }
          .box { min-height: 25px; padding: 5px 7px; border-right: 1px solid #111827; border-bottom: 1px solid #111827; }
          .box:last-child { border-right: 0; }
          .party-grid .box { min-height: 95px; }
          .label { display: block; margin-bottom: 3px; color: #475467; font-size: 8px; font-weight: 700; text-transform: uppercase; }
          .party-grid strong { display: block; margin-bottom: 5px; font-size: 11px; }
          p { margin: 2px 0; line-height: 1.35; }
          table { width: 100%; border-collapse: collapse; }
          th, td { padding: 4px; border-right: 1px solid #111827; border-bottom: 1px solid #111827; text-align: right; vertical-align: top; }
          th { background: #eef2f4; font-size: 8px; text-transform: uppercase; }
          th:first-child, td:first-child, th:nth-child(2), td:nth-child(2) { text-align: left; }
          th:last-child, td:last-child { border-right: 0; }
          .totals td { font-weight: 700; background: #f8fafb; }
          .words { min-height: 75px; padding: 8px; border-right: 1px solid #111827; }
          .amount-table th, .amount-table td { padding: 5px 7px; }
          .footer { display: flex; justify-content: space-between; min-height: 50px; padding: 8px; border-top: 1px solid #111827; }
          .signature { align-self: end; text-align: center; min-width: 190px; }
          .legal { padding: 6px 8px; border-top: 1px solid #111827; color: #475467; font-size: 8px; text-align: center; }
        </style>
      </head>
      <body>${invoices.map(taxInvoicePage).join("")}</body>
    </html>
  `;
}

function taxInvoicePage(invoice) {
  const totals = taxInvoiceTotals(invoice);
  const itemRows = invoice.items.map((item, index) => {
    const gross = Number(item.basic || 0) * Number(item.qty || 0);
    const taxable = Math.max(0, gross - Number(item.discount || 0));
    const cgst = taxable * Number(item.cgstRate || 0) / 100;
    const sgst = taxable * Number(item.sgstRate || 0) / 100;
    const igst = taxable * Number(item.igstRate || 0) / 100;
    return `<tr>
      <td>${index + 1}</td><td>${item.product}</td><td>${money.format(item.mrp)}</td><td>${item.hsn}</td>
      <td>${money.format(item.basic)}</td><td>${number.format(item.qty)}</td><td>${item.uom}</td>
      <td>${money.format(item.discount || 0)}</td><td>${money.format(taxable)}</td>
      <td>${item.cgstRate}%<br>${money.format(cgst)}</td><td>${item.sgstRate}%<br>${money.format(sgst)}</td>
      <td>${item.igstRate}%<br>${money.format(igst)}</td><td>${money.format(taxable + cgst + sgst + igst)}</td>
    </tr>`;
  }).join("");
  return `
    <section class="invoice-page">
      <h1>TAX INVOICE</h1>
      <div class="meta">
        <div class="box"><span class="label">Order Reference</span><strong>${invoice.orderRef}</strong></div>
        <div class="box"><span class="label">Invoice Date</span><strong>${invoice.date}</strong></div>
        <div class="box"><span class="label">Sales Person</span><strong>${invoice.salesPerson}</strong></div>
        <div class="box"><span class="label">Beat Plan</span><strong>${invoice.beatPlan}</strong></div>
        <div class="box"><span class="label">Invoice Number</span><strong>${invoice.id}</strong></div>
        <div class="box"><span class="label">IRN</span><strong>${invoice.irn}</strong></div>
      </div>
      <div class="party-grid">
        <div class="box"><span class="label">Customer / Bill To</span><strong>${invoice.customer}</strong><p>${invoice.customerAddress}</p><p>GSTIN: ${invoice.customerGst}</p></div>
        <div class="box"><span class="label">Supplier</span><strong>${invoice.supplier}</strong><p>${invoice.supplierAddress}</p><p>GSTIN: ${invoice.supplierGst} | PAN: ${invoice.supplierPan}</p></div>
      </div>
      <div class="refs">
        <div class="box"><span class="label">Outlet Code</span><strong>${invoice.outletCode}</strong></div>
        <div class="box"><span class="label">PO Number</span><strong>${invoice.po}</strong></div>
        <div class="box"><span class="label">GRN Number</span><strong>${invoice.grn}</strong></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Product</th><th>MRP</th><th>HSN</th><th>Basic Price</th><th>Qty</th><th>UOM</th><th>Scheme / Discount</th><th>Taxable</th><th>CGST</th><th>SGST</th><th>IGST</th><th>Total</th></tr></thead>
        <tbody>${itemRows}<tr class="totals"><td colspan="5">Total Items: ${invoice.items.length}</td><td>${number.format(totals.qty)}</td><td></td><td></td><td>${money.format(totals.taxable)}</td><td>${money.format(totals.cgst)}</td><td>${money.format(totals.sgst)}</td><td>${money.format(totals.igst)}</td><td>${money.format(totals.total)}</td></tr></tbody>
      </table>
      <div class="summary">
        <div class="words"><span class="label">Amount In Words</span><strong>${amountInWords(Math.round(totals.total))} Rupees Only</strong></div>
        <table class="amount-table"><tbody>
          <tr><th>Taxable Amount</th><td>${money.format(totals.taxable)}</td></tr>
          <tr><th>CGST</th><td>${money.format(totals.cgst)}</td></tr>
          <tr><th>SGST</th><td>${money.format(totals.sgst)}</td></tr>
          <tr><th>IGST</th><td>${money.format(totals.igst)}</td></tr>
          <tr><th>Invoice Total</th><td><strong>${money.format(totals.total)}</strong></td></tr>
        </tbody></table>
      </div>
      <div class="footer"><div><strong>Customer Care</strong><p>support@inventorypro.in | +91 80 4000 4000</p><p>Goods once sold will not be taken back without authorization.</p></div><div class="signature"><strong>For ${invoice.supplier}</strong><p>Authorized Signatory</p></div></div>
      <div class="legal">This is a computer-generated tax invoice. Subject to Bengaluru jurisdiction.</div>
    </section>
  `;
}

function amountInWords(value) {
  if (value === 0) return "Zero";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const belowThousand = numberValueToWords => {
    let remaining = numberValueToWords;
    const words = [];
    if (remaining >= 100) {
      words.push(`${ones[Math.floor(remaining / 100)]} Hundred`);
      remaining %= 100;
    }
    if (remaining >= 20) {
      words.push(tens[Math.floor(remaining / 10)]);
      remaining %= 10;
    }
    if (remaining > 0) words.push(ones[remaining]);
    return words.join(" ");
  };
  const groups = [
    [10000000, "Crore"],
    [100000, "Lakh"],
    [1000, "Thousand"]
  ];
  let remaining = Math.floor(value);
  const words = [];
  groups.forEach(([unit, label]) => {
    if (remaining >= unit) {
      words.push(`${belowThousand(Math.floor(remaining / unit))} ${label}`);
      remaining %= unit;
    }
  });
  if (remaining > 0) words.push(belowThousand(remaining));
  return words.join(" ");
}

function filterRows(rows) {
  if (!state.search) return rows;
  return rows.filter(row => Object.values(row).join(" ").toLowerCase().includes(state.search));
}

function sum(rows, key) {
  return rows.reduce((total, row) => total + Number(row[key] || 0), 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

init();
