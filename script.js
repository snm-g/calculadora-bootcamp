const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".button_n, .button_o, .button_d");
var valorNumerico = "0123456789.";
var valorOperacion = "+-*/";
var cadenaOper = "";
var res = 0;
buttons.forEach((b) => {
  b.addEventListener("click", (e) => {
    identificarTecla(e.target.innerText);
  });
});
document.addEventListener("keydown", (e) => {
  identificarTecla(e.key);
});
cadenaOper.length;

const identificarTecla = (valor) => {
  if (valorNumerico.includes(valor) || valorOperacion.includes(valor)) {
    cadenaOper = cadenaOper + valor;
    screen.value = cadenaOper;
  }
  if (valor === "Enter" || valor === "=") {
    if (
      !valorOperacion.includes(cadenaOper.slice(-1)) &&
      (valorNumerico.includes(cadenaOper[0]) || cadenaOper[0] === "-" || cadenaOper[0] === "+") &&
      validarCadena(cadenaOper)
    ) {
      res = eval(cadenaOper);
      cadenaOper = res;
      screen.value = res;
    } else {
      screen.value = "Error de Sintaxis";
    }
  }
  if (valor === "Backspace" || valor === "C/CE") {
    cadenaOper = cadenaOper.slice(0, -1);
    screen.value = cadenaOper;
  }
  if (valor === "Delete" || valor === "AC") {
    cadenaOper = "";
    res = 0;
    screen.value = cadenaOper;
  }
};

function validarCadena(cadena) {
  let e = true;
  let cp = 0;
  for (let i = 0; i <= cadena.length - 1; i++) {
    if (cadena[i] === ".") {
      cp++;
      if (cp > 1) {
        e = false;
        break;
      }
    }

    if (valorOperacion.includes(cadena[i])) {
      if (valorOperacion.includes(cadena[i + 1])) {
        e = false;
        break;
      }
      if (cp > 1) {
        e = false;
        break;
      } else {
        cp = 0;
      }
    }
  }
  return e;
}
