const inputDesc = document.querySelector("#expense-desc");
const inputValue = document.querySelector("#gringo-value");
const inputPrice = document.querySelector("#price");
const btnAdd = document.querySelector("#btn-add");
const btnDelete = document.querySelector("#btn-delete");
const listExpensesDOM = document.querySelector("#list-expenses");
const totalBrlDOM = document.querySelector("#total-brl");

let expenses = JSON.parse(localStorage.getItem("travel_expenses") || "[]");
const saveInLocalStorage = () => {
	localStorage.setItem("travel_expenses", JSON.stringify(expenses));
};
const updateScreen = () => {
	const htmlListExpenses = expenses.map((item) => {
		return `
        <li>
            <div>
                <stong>${item.description}</strong><br>
                <small>U$ ${item.foreignValue.toFixed(2)}</small>
            </div>
            <span class="value">R$ ${item.realValue.toFixed(2)}</span>
            <button id="btn-delete" class="btn-delete" data-id="${item.id}">
                <img src="./src/assets/delete.svg" alt="Ícone Apagar">
            </button>.
        </li>
        `;
	});
	listExpensesDOM.innerHTML = htmlListExpenses.join("");
	let totalSum = 0;
	expenses.forEach((item) => {
		totalSum += item.realValue;
	});
	totalBrlDOM.textContent = `R$ ${totalSum.toFixed(2)}`;
};
updateScreen();
function deleteExpense(id) {
	expenses = expenses.filter((item) => item.id !== id);
	saveInLocalStorage();
	updateScreen();
}
const addExpense = () => {
	const desc = inputDesc.value.trim();
	const originalValue = parseFloat(inputValue.value);
	const price = parseFloat(inputPrice.value);
	if (desc === "" || isNaN(originalValue) || isNaN(price)) {
		alert(
			"Por favor, preencha todo os campos corretamente com valores válidos.",
		);
		return;
	}
	const valueConvertedBRL = originalValue * price;
	const newExprense = {
		id: Date.now(),
		description: desc,
		foreignValue: originalValue,
		realValue: valueConvertedBRL,
	};
	expenses.push(newExprense);
	saveInLocalStorage();
	inputDesc.value = "";
	inputValue.value = "";
	inputPrice.value = "";
	updateScreen();
};

btnAdd.addEventListener("click", addExpense);
listExpensesDOM.addEventListener("click", (event) => {
	const button = event.target.closest("#btn-delete");
	if (!button) return;
	const id = Number(button.dataset.id);
	deleteExpense(id);
});
