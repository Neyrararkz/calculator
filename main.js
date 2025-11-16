const display = document.getElementById("display");
let value = "";

function updateDisplay() {
    display.value = value;
}

document.addEventListener("click", (e) => {
    if (e.target.dataset.val) {
        value += e.target.dataset.val;
        updateDisplay();
    }

    if (e.target.dataset.op) {
        value += " " + e.target.dataset.op + " ";
        updateDisplay();
    }

    if (e.target.id === "clear") {
        if (confirm("Очистить?")) value = "";
        updateDisplay();
    }

    if (e.target.id === "equals") {
        try {
            const result = eval(value);
            if (result === Infinity || isNaN(result)) {
                alert("Ошибка: деление на ноль!");
                return;
            }
            value = result.toString();
            updateDisplay();
        } catch {
            alert("Ошибка выражения!");
        }
    }
});
