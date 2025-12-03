let balance = Number(localStorage.getItem("balance")) || 0;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function save() {
    localStorage.setItem("balance", balance);
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function login() {
    const name = document.getElementById("username").value;
    if (!name) return alert("Enter a name");

    document.getElementById("userName").innerText = name;
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");

    updateUI();
}

function updateUI() {
    document.getElementById("balance").innerText = balance;
}

function showAddMoney() {
    hideAll();
    document.getElementById("addMoney").classList.remove("hidden");
}

function showSendMoney() {
    hideAll();
    document.getElementById("sendMoney").classList.remove("hidden");
}

function showTransactions() {
    hideAll();
    document.getElementById("transactions").classList.remove("hidden");

    const list = document.getElementById("txList");
    list.innerHTML = "";

    transactions.forEach(tx => {
        let li = document.createElement("li");
        li.innerText = tx;
        list.appendChild(li);
    });
}

function hideAll() {
    document.getElementById("addMoney").classList.add("hidden");
    document.getElementById("sendMoney").classList.add("hidden");
    document.getElementById("transactions").classList.add("hidden");
}

function addMoney() {
    const amt = Number(document.getElementById("addAmount").value);
    if (amt <= 0) return alert("Invalid amount");

    balance += amt;
    transactions.push(`Added ₹${amt}`);
    save();
    updateUI();
    alert("Money added!");
}

function sendMoney() {
    const to = document.getElementById("receiver").value;
    const amt = Number(document.getElementById("sendAmount").value);

    if (amt <= 0 || !to) return alert("Invalid details");
    if (amt > balance) return alert("Insufficient balance");

    balance -= amt;
    transactions.push(`Sent ₹${amt} to ${to}`);
    save();
    updateUI();
    alert("Money sent!");
}
