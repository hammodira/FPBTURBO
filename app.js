/* ====== متغيرات عامة ====== */
let currentUser = null;
let isAdmin = false;
let appData = {
    catalog: [],
    sales: [],
    suppliers: [],
    settings: { lang: "ar", currency: "DZD", storage: "local", password: "1234" }
};

/* ====== تحميل البيانات من LocalStorage ====== */
function loadData() {
    const saved = localStorage.getItem("fpbTurboData");
    if (saved) appData = JSON.parse(saved);
}
function saveData() {
    localStorage.setItem("fpbTurboData", JSON.stringify(appData));
}
loadData();

/* ====== تسجيل الدخول ====== */
function checkLogin() {
    const pass = document.getElementById("loginPass").value;
    if (pass === appData.settings.password) {
        currentUser = "admin";
        isAdmin = true;
        document.getElementById("loginScreen").classList.remove("active");
    } else {
        document.getElementById("loginError").innerText = "❌ كلمة مرور غير صحيحة";
    }
}

/* ====== تغيير كلمة المرور ====== */
function changePassword() {
    const newPass = document.getElementById("newPass").value;
    if (newPass.length >= 4) {
        appData.settings.password = newPass;
        saveData();
        alert("✅ تم تغيير كلمة المرور بنجاح");
    } else {
        alert("⚠️ كلمة المرور قصيرة");
    }
}

/* ====== تغيير اللغة ====== */
function changeLanguage(lang) {
    appData.settings.lang = lang;
    saveData();
    applyTranslations(lang);
}

/* ====== تغيير العملة ====== */
function changeCurrency(cur) {
    appData.settings.currency = cur;
    saveData();
}

/* ====== تغيير التخزين ====== */
function changeStorage(type) {
    appData.settings.storage = type;
    saveData();
    alert("💾 التخزين تم تغييره إلى: " + (type === "sd" ? "بطاقة SD" : "ذاكرة الهاتف"));
}

/* ====== إدارة الصفحات ====== */
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

/* ====== نافذة منبثقة ====== */
function openCatalogModal() {
    document.getElementById("modal").classList.add("active");
    document.getElementById("modalTitle").innerText = "➕ إضافة قطعة";
    document.getElementById("modalContent").innerHTML = `
        <input type='text' id='partID' placeholder='رقم القطعة'>
        <input type='text' id='partName' placeholder='الوصف'>
        <input type='text' id='partCar' placeholder='نوع السيارة'>
        <button onclick='savePart()'>💾 حفظ</button>
    `;
}
function openCustomerModal() {
    document.getElementById("modal").classList.add("active");
    document.getElementById("modalTitle").innerText = "➕ عميل جديد";
    document.getElementById("modalContent").innerHTML = `
        <input type='text' id='customerName' placeholder='اسم العميل'>
        <input type='text' id='customerPhone' placeholder='هاتف'>
        <input type='text' id='customerAddress' placeholder='العنوان'>
        <button onclick='addSale()'>💾 حفظ البيع</button>
    `;
}
function openSupplierModal() {
    document.getElementById("modal").classList.add("active");
    document.getElementById("modalTitle").innerText = "➕ إضافة مورد";
    document.getElementById("modalContent").innerHTML = `
        <input type='text' id='supplierName' placeholder='اسم المورد'>
        <input type='text' id='supplierPhone' placeholder='هاتف'>
        <button onclick='saveSupplier()'>💾 حفظ المورد</button>
    `;
}
function closeModal() {
    document.getElementById("modal").classList.remove("active");
}

/* ====== حفظ القطعة في الكاتالوج ====== */
function savePart() {
    let part = {
        id: document.getElementById("partID").value,
        name: document.getElementById("partName").value,
        car: document.getElementById("partCar").value
    };
    appData.catalog.push(part);
    saveData();
    renderCatalog();
    closeModal();
}

/* ====== عرض الكاتالوج ====== */
function renderCatalog() {
    let list = document.getElementById("catalogList");
    list.innerHTML = "";
    appData.catalog.forEach((p, i) => {
        list.innerHTML += `
            <div class='item'>
                <b>${p.id}</b> - ${p.name} (${p.car})
                ${isAdmin ? `<button onclick='deletePart(${i})'>🗑️</button>` : ""}
            </div>`;
    });
}
function deletePart(i) {
    if (confirm("⚠️ حذف هذه القطعة؟")) {
        appData.catalog.splice(i, 1);
        saveData();
        renderCatalog();
    }
}

/* ====== الموردين ====== */
function saveSupplier() {
    let sup = {
        name: document.getElementById("supplierName").value,
        phone: document.getElementById("supplierPhone").value
    };
    appData.suppliers.push(sup);
    saveData();
    renderSuppliers();
    closeModal();
}
function renderSuppliers() {
    let list = document.getElementById("suppliersList");
    list.innerHTML = "";
    appData.suppliers.forEach(s => list.innerHTML += `<div>🚚 ${s.name} - ${s.phone}</div>`);
}

/* ====== المبيعات ====== */
function addSale() {
    let sale = {
        customer: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        address: document.getElementById("customerAddress").value,
        date: new Date().toLocaleString(),
        items: []
    };
    appData.sales.push(sale);
    saveData();
    renderSales();
    closeModal();
}
function renderSales() {
    let list = document.getElementById("salesList");
    list.innerHTML = "";
    appData.sales.forEach(s => list.innerHTML += `<div>🧾 ${s.customer} - ${s.date}</div>`);
}

/* ====== تحديث الوقت ====== */
function updateTime() {
    document.getElementById("datetime").innerText = new Date().toLocaleString();
}
setInterval(updateTime, 1000);

/* ====== تحميل الترجمة ====== */
function applyTranslations(lang) {
    document.querySelectorAll("[data-key]").forEach(el => {
        let key = el.getAttribute("data-key");
        if (translations[lang] && translations[lang][key]) el.innerText = translations[lang][key];
    });
}

/* ====== تحميل البيانات عند التشغيل ====== */
document.addEventListener("DOMContentLoaded", () => {
    renderCatalog();
    renderSales();
    renderSuppliers();
    applyTranslations(appData.settings.lang);
});

