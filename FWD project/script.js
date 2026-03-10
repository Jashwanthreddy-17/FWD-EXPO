// =====================================================
// CO3: JavaScript Fundamentals
// Objects, Arrays, Variables (State Management)
// =====================================================

// ==========================================
// STATE MANAGEMENT (Simulating Database)
// ==========================================
let appState = {
    communityName: null,
    adminUser: "admin",
    adminPass: "admin",
    globalRatePerUnit: 0,
    houses: [], // e.g. ["A-101", "B-205"]
    generatedBills: [],
    
    // Current Session Tracker
    currentUser: null,
    currentRole: null // "ADMIN" or "USER"
};


// =====================================================
// CO4: DOM Manipulation & Event Handling
// Authentication Interface Interaction
// =====================================================

// ==========================================
// 1. AUTHENTICATION & LOGIN TABS
// ==========================================
function toggleAuth(formId) {

    // Hide all forms
    document.querySelectorAll('.auth-form')
        .forEach(f => f.classList.remove('active'));

    // Remove active class from buttons
    document.querySelectorAll('.auth-tab-btn')
        .forEach(b => b.classList.remove('active'));
    
    // Show selected form
    document.getElementById(formId).classList.add('active');
    event.target.classList.add('active');
}


// =====================================================
// CO2: Forms & Input Handling
// Reading values from HTML form inputs
// =====================================================

function registerCommunity() {

    let commName = document.getElementById('regCommName').value.trim();
    let user = document.getElementById('regAdminUser').value.trim();
    let pass = document.getElementById('regAdminPass').value.trim();

    if(!commName || !user || !pass) {
        alert("Please fill all fields!");
        return;
    }

    appState.communityName = commName;
    appState.adminUser = user;
    appState.adminPass = pass;
    
    alert(`✅ Community '${commName}' registered! Please login as Admin now.`);
    toggleAuth('formAdmin');
}


// =====================================================
// CO4: DOM Interaction + Conditional Logic
// =====================================================

function performAdminLogin() {

    let user = document.getElementById('loginAdminUser').value.trim();
    let pass = document.getElementById('loginAdminPass').value.trim();

    if(appState.communityName === null && (user !== "admin" || pass !== "admin")) {
        alert("Please register a community first, or use default: admin / admin");
        return;
    }

    if(user === appState.adminUser && pass === appState.adminPass) {
        initSession(user, "ADMIN");
    } else {
        alert("Invalid Admin Credentials.");
    }
}


// =====================================================
// CO4: DOM Interaction & Conditional Logic
// =====================================================

function performUserLogin() {

    let house = document.getElementById('loginHouseNo').value.trim();
    let pass = document.getElementById('loginHousePass').value.trim();

    if(appState.houses.includes(house) && pass === house) {
        initSession(house, "USER");
    } else {
        alert("Invalid House Number or Password. Did the Admin register you yet?");
    }
}


// =====================================================
// CO4: DOM Manipulation (UI Visibility)
// =====================================================

function logout() {

    appState.currentUser = null;
    appState.currentRole = null;

    document.getElementById('appContainer').style.display = "none";
    document.getElementById('authWrapper').style.display = "flex";
}


// =====================================================
// CO4: DOM Manipulation & Dynamic Rendering
// Role-Based UI Rendering
// =====================================================

// ==========================================
// 2. ROLE-BASED RENDERING
// ==========================================
function initSession(username, role) {

    appState.currentUser = username;
    appState.currentRole = role;

    document.getElementById('authWrapper').style.display = "none";
    document.getElementById('appContainer').style.display = "grid";

    document.getElementById('displayUserName').innerText = username;
    document.getElementById('displayRole').innerText =
        role === "ADMIN" ? "System Admin" : "Resident";

    document.getElementById('dashSubTitle').innerText =
        appState.communityName || "Community Dashboard";

    document.getElementById('avatarInitials').innerText =
        username.substring(0,2).toUpperCase();


    // Role-Based Access Control (RBAC)
    let adminLinks = ['navSetup', 'navFinance', 'navBilling'];

    if(role === "USER") {

        adminLinks.forEach(id =>
            document.getElementById(id).style.display = "none");

        document.getElementById('cardExpense').style.display = "none";
        document.getElementById('btnExportExcel').style.display = "none";

    } else {

        adminLinks.forEach(id =>
            document.getElementById(id).style.display = "flex");

        document.getElementById('cardExpense').style.display = "block";
        document.getElementById('btnExportExcel').style.display = "inline-flex";
    }

    switchTab('dashboardTab', document.querySelectorAll('.nav-item')[0]);

    updateConsumerTable();
}


// =====================================================
// CO4: Event Handling & DOM Class Manipulation
// =====================================================

function switchTab(tabId, clickedElement) {

    document.querySelectorAll('.tab-content')
        .forEach(tab => tab.classList.remove('active'));

    document.querySelectorAll('.nav-item')
        .forEach(link => link.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');

    clickedElement.classList.add('active');
}


// =====================================================
// CO2 + CO5
// Handling User Input Dynamically
// =====================================================

// ==========================================
// 3. ADMIN ACTIONS: ADD HOUSES & TARIFF
// ==========================================

function addHouse() {

    let houseNo = document.getElementById('newHouseNo').value.trim();

    if(houseNo === "") {
        alert("Enter a House Number!");
        return;
    }

    if(appState.houses.includes(houseNo)) {
        alert("House already exists!");
        return;
    }

    appState.houses.push(houseNo);

    document.getElementById('newHouseNo').value = "";

    document.getElementById('dashHouses').innerText = appState.houses.length;

    document.getElementById('houseCountBadge').innerText =
        appState.houses.length + " Houses";


    // Dynamic UI update
    document.getElementById('houseListUi').innerHTML = "";

    document.getElementById('billingHouseSelect').innerHTML =
        `<option value="">-- Select House --</option>`;

    appState.houses.forEach(h => {

        document.getElementById('houseListUi').innerHTML +=
            `<tr><td style="font-weight: 500;">🏠 ${h}</td></tr>`;

        document.getElementById('billingHouseSelect').innerHTML +=
            `<option value="${h}">${h}</option>`;
    });

    alert("✅ House added. The resident can now log in using: Username: " + houseNo + " | Pass: " + houseNo);
}


// =====================================================
// CO3: JavaScript Arithmetic Operations
// =====================================================

function calculateRate() {

    let mBill = parseFloat(document.getElementById('muncipalityBill').value) || 0;
    let tBill = parseFloat(document.getElementById('tankerBill').value) || 0;
    let tUnits = parseFloat(document.getElementById('totalCommUnits').value) || 0;

    if(tUnits <= 0) {
        alert("Units must be > 0!");
        return;
    }

    appState.globalRatePerUnit = (mBill + tBill) / tUnits;

    let formattedRate = "₹" + appState.globalRatePerUnit.toFixed(2);

    document.getElementById('displayCalculatedRate').innerText =
        formattedRate + " / Unit";

    document.getElementById('dashRate').innerText = formattedRate;

    document.getElementById('billingRateBadge').innerText =
        "Applied Rate: " + formattedRate;

    alert("✅ Rate Updated to " + formattedRate);
}


// =====================================================
// CO5: Dynamic Bill Generation Logic
// =====================================================

// ==========================================
// 4. GENERATE BILL & VIEW RECORDS
// ==========================================

function generateBill() {

    let house = document.getElementById('billingHouseSelect').value;
    let prev = parseFloat(document.getElementById('prevReading').value) || 0;
    let curr = parseFloat(document.getElementById('currReading').value) || 0;

    if (!house) { alert("⚠️ Select a House."); return; }
    if (appState.globalRatePerUnit === 0) { alert("⚠️ Calculate Unit Rate first!"); return; }
    if (curr < prev) { alert("Current reading cannot be less than previous!"); return; }

    let unitsConsumed = curr - prev;

    let totalAmount = unitsConsumed * appState.globalRatePerUnit;

    appState.generatedBills.push({
        house: house,
        units: unitsConsumed,
        rate: appState.globalRatePerUnit,
        amount: totalAmount
    });

    document.getElementById('dashBills').innerText =
        appState.generatedBills.length;

    alert("✅ Bill Issued for " + house + " for ₹" + totalAmount.toFixed(2));

    updateConsumerTable();

    switchTab('recordsTab', document.querySelectorAll('.nav-item')[4]);
}


// =====================================================
// CO4: DOM Rendering of Data (Table Generation)
// =====================================================

function updateConsumerTable() {

    let tbody = document.getElementById('billTableBody');

    tbody.innerHTML = "";

    let displayBills = appState.currentRole === "ADMIN"
        ? appState.generatedBills
        : appState.generatedBills.filter(b => b.house === appState.currentUser);

    if(displayBills.length === 0) {

        tbody.innerHTML =
            `<tr><td colspan="5" style="text-align:center; color: var(--muted);">
            No records found.
            </td></tr>`;

        return;
    }

    displayBills.forEach(bill => {

        let row = `<tr>
            <td style="font-weight: bold; color: var(--accent);">${bill.house}</td>
            <td>${bill.units} U</td>
            <td>₹${bill.rate.toFixed(2)}</td>
            <td style="font-family: 'Cormorant Garamond', serif; font-size: 16px; font-weight: bold; color: var(--success);">₹${bill.amount.toFixed(2)}</td>
            <td><button class="btn btn-ghost" onclick="window.print()" style="padding: 4px 10px;">🖨️ Print</button></td>
        </tr>`;

        tbody.innerHTML += row;
    });
}


// =====================================================
// CO5: Advanced Web Development
// File Export Feature (Project Deployment Feature)
// =====================================================

// ==========================================
// 5. EXPORT TO EXCEL (CSV)
// ==========================================

function exportToExcel() {

    if(appState.generatedBills.length === 0) {
        alert("No data to export!");
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";

    csvContent += "House Number,Units Consumed (KL),Applied Rate (Rs),Total Amount Due (Rs),Status\n";

    appState.generatedBills.forEach(function(bill) {

        let row =
        `${bill.house},${bill.units},${bill.rate.toFixed(2)},${bill.amount.toFixed(2)},Issued`;

        csvContent += row + "\n";
    });

    let encodedUri = encodeURI(csvContent);

    let link = document.createElement("a");

    link.setAttribute("href", encodedUri);

    link.setAttribute("download", "Water_Billing_Report_Mar2026.csv");

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}