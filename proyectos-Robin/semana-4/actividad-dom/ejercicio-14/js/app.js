const presupuesto = document.getElementById('presupuesto')
const nombreGasto = document.getElementById('nombreGasto')
const valorGasto = document.getElementById('valorGasto')
const formulario = document.getElementById('formGastos')

const gastos = []
let dineroInicial = 0

formulario.addEventListener('submit', function (event) {
  event.preventDefault()

  const nombreG = nombreGasto.value
  const valorG = Number(valorGasto.value)
  const nuevoPresupuesto = Number(presupuesto.value)

  if (
    nombreG == "" ||
    valorG <= 0 ||
    nuevoPresupuesto < 0
  ) {
    alert("Completa los campos con valores válidos")
    return
  }

  dineroInicial = dineroInicial + nuevoPresupuesto

  gastos.push({ nombre: nombreG, valor: valorG })

  const lista = document.getElementById("listaGastos")
  lista.innerHTML = ""

  let total = 0

  for (let i = 0; i < gastos.length; i++) {
    lista.innerHTML += "<li>" + gastos[i].nombre + ": $" + gastos[i].valor + "</li>"
    total = total + gastos[i].valor
  }

  const restante = dineroInicial - total

  document.getElementById("presupuestoInicial").innerText = dineroInicial
  document.getElementById("totalGastado").innerText = total
  document.getElementById("dineroRestante").innerText = restante

  const dineroRestante = document.getElementById("dineroRestante")
  const mensaje = document.getElementById("mensajePresupuesto")

  if (restante < 0) {
    dineroRestante.style.color = "red"
    mensaje.innerText = "Has superado tu presupuesto"
  } else {
    dineroRestante.style.color = ""
    mensaje.innerText = ""
  }

  presupuesto.value = ""
  nombreGasto.value = ""
  valorGasto.value = ""
})