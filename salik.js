let budget = 0;
let totalExpense = 0;
let expenses = [];

function setBudget() {
  budget = Number(document.getElementById("budgetInput").value);
  updateUI();
}

function addExpense() {
  let name = document.getElementById("expenseName").value;
  let amount = Number(document.getElementById("expenseAmount").value);

  if (!name || !amount) return;

  expenses.push({ name, amount });
  totalExpense += amount;

  updateUI();
  renderList();

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
}

function deleteExpense(index) {
  totalExpense -= expenses[index].amount;
  expenses.splice(index, 1);

  updateUI();
  renderList();
}

function editExpense(index) {
  let newName = prompt("Enter new name", expenses[index].name);
  let newAmount = prompt("Enter new amount", expenses[index].amount);

  if (newName && newAmount) {
    totalExpense -= expenses[index].amount;

    expenses[index].name = newName;
    expenses[index].amount = Number(newAmount);

    totalExpense += Number(newAmount);

    updateUI();
    renderList();
  }
}

function updateUI() {
  document.getElementById("totalBudget").innerText = budget;
  document.getElementById("totalExpenses").innerText = totalExpense;
  document.getElementById("balance").innerText = budget - totalExpense;
}

function renderList() {
  let list = document.getElementById("expenseList");
  list.innerHTML = "";

  expenses.forEach((exp, index) => {
    list.innerHTML += `
      <li class="expense-item">

        <div class="bar"></div>

        <div class="expense-info">
          <h4>${exp.name}</h4>
          <p>Used Budget: ${exp.amount}</p>
        </div>

        <div class="expense-amount">
          ${exp.amount}
        </div>

        <div class="actions">
          <button class="edit" onclick="editExpense(${index})">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>

          <button class="delete" onclick="deleteExpense(${index})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>

      </li>
    `;
  });
}