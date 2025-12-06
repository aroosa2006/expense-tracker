let balance = 0, income = 0, expense = 0;

const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const historyEl = document.getElementById('history');
const form = document.getElementById('expense-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');

let transactions = [];

form.addEventListener('submit', function(e){
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if(description !== '' && !isNaN(amount)){
        const transaction = {
            id: Date.now(),
            description,
            amount
        };

        transactions.push(transaction);
        updateUI();
        descriptionInput.value = '';
        amountInput.value = '';
    }
});

function updateUI(){
    balance = transactions.reduce((acc, t) => acc + t.amount, 0);
    income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
    expense = transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);

    balanceEl.textContent = `$${balance}`;
    incomeEl.textContent = `$${income}`;
    expenseEl.textContent = `$${expense}`;

    historyEl.innerHTML = '';
    transactions.forEach(t => {
        const li = document.createElement('li');
        li.textContent = `${t.description}: $${t.amount}`;
        li.classList.add(t.amount < 0 ? 'expense' : 'income');

        const deleteBtn = document.createElement('span');
        deleteBtn.textContent = 'x';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.onclick = () => {
            transactions = transactions.filter(transaction => transaction.id !== t.id);
            updateUI();
        };

        li.appendChild(deleteBtn);
        historyEl.appendChild(li);
    });
}
