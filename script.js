const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".numeric_button, .operation_button, .delete_button");
const valid_numbers = "0123456789.";
const valid_operators = "+-*/";
let screen_operation = "";
let storage_operation = "";
let historial = JSON.parse(window.localStorage.getItem("historial")) || [];
var result = 0;
buttons.forEach((b) => {
  b.addEventListener("click", (e) => {
    identify_entry(e.target.innerText);
  });
});
document.addEventListener("keydown", (e) => {
  identify_entry(e.key);
});

const identify_entry = (user_entry) => {
  if (valid_numbers.includes(user_entry) || valid_operators.includes(user_entry)) {
    screen_operation = screen_operation + user_entry;
    screen.value = screen_operation;
  }
  if (user_entry === "Enter" || user_entry === "=") {
    solveStringOperation();
  }
  if (user_entry === "Backspace" || user_entry === "C/CE") {
    deleteLastEntry();
  }
  if (user_entry === "Delete" || user_entry === "AC") {
    clearAll();
  }
};

function solveStringOperation() {
  if (
    !valid_operators.includes(screen_operation.slice(-1)) &&
    (valid_numbers.includes(screen_operation[0]) || screen_operation[0] === "-" || screen_operation[0] === "+") &&
    checkOperationString(screen_operation)
  ) {
    storage_operation = screen_operation;
    //CAMBIAMOS LOGICA POR eval (result = eval(screen_operation);)
    let parts = screen_operation.split(/([+\-*/])/);
    let i = 0;
    while (i < parts.length) {
      if (parts[i] === "*" || parts[i] === "/") {
        let num1 = parseFloat(parts[i - 1]);
        let num2 = parseFloat(parts[i + 1]);
        let res = 0;
        if (parts[i] === "*") res = num1 * num2;
        if (parts[i] === "/") res = num2 === 0 ? 0 : num1 / num2;
        parts.splice(i - 1, 3, res);
        i = i - 1;
      } else {
        i++;
      }
    }
    i = 0;
    while (i < parts.length) {
      if (parts[i] === "+" || parts[i] === "-") {
        let num1 = parseFloat(parts[i - 1]);
        let num2 = parseFloat(parts[i + 1]);
        let res = 0;
        if (parts[i] === "+") res = num1 + num2;
        if (parts[i] === "-") res = num1 - num2;
        parts.splice(i - 1, 3, res);
        i = i - 1;
      } else {
        i++;
      }
    }
    result = parts[0];

    screen_operation = result.toString();
    storage_operation = storage_operation + "=" + result.toString();
    screen.value = result.toString();
    saveLocalStorage(storage_operation);
  } else {
    screen.value = "Error de Sintaxis";
  }
}

function checkOperationString(operation_string) {
  let state = true;
  let dots = 0;
  for (let i = 0; i <= operation_string.length - 1; i++) {
    if (operation_string[i] === ".") {
      dots++;
      if (dots > 1) {
        state = false;
        break;
      }
    }

    if (valid_operators.includes(operation_string[i])) {
      if (valid_operators.includes(operation_string[i + 1])) {
        state = false;
        break;
      }
      if (dots > 1) {
        state = false;
        break;
      } else {
        dots = 0;
      }
    }
  }
  return state;
}

function saveLocalStorage(storage_operation) {
  historial.push(storage_operation);
  window.localStorage.setItem("historial", JSON.stringify(historial));
  showLocaStorage(historial);
}

function showLocaStorage(historial) {
  const historyInput = document.getElementById("historyInput");
  if (historyInput) {
    historyInput.value = historial.join("\n");
  }
}

function deleteLastEntry() {
  screen_operation = screen_operation.slice(0, -1);
  screen.value = screen_operation;
}

function clearAll() {
  screen_operation = "";
  result = 0;
  screen.value = screen_operation;
}

const history_buttons = document.querySelectorAll(".show_history_button, .hide_history_button");
const show_history = document.querySelector(".history_body");
history_buttons.forEach((boton) => {
  boton.addEventListener("click", () => {
    show_history.hidden = !show_history.hidden;
    showLocaStorage(historial);
  });
});

const cleanBtn = document.querySelector(".clean_history_button");
const historyInput = document.getElementById("historyInput");
cleanBtn.addEventListener("click", () => {
  window.localStorage.removeItem("historial");
  historial = [];
  historyInput.value = "";
});
