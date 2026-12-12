let income = 0;
let expense = 0;

function updateDashboard() {

    let balance = income - expense;

    document.getElementById("balance").innerText =
        "₹" + balance;

    document.getElementById("income").innerText =
        "₹" + income;

    document.getElementById("expense").innerText =
        "₹" + expense;

}

updateDashboard();