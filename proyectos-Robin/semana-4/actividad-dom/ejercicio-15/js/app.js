const nombreTarea = document.getElementById("nombreTarea");
const prioridad = document.getElementById("prioridad");
const formulario = document.getElementById("formTareas");
const lista = document.getElementById("listaTareas");
const filtro = document.getElementById("filtro");

let pendientes = 0;
let contador = 0;

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  if (nombreTarea.value == "") {
    alert("Ingresa una tarea");
    return;
  }

  contador = contador + 1;
  pendientes = pendientes + 1;

  lista.innerHTML += `
        <li id="tarea${contador}" class="list-group-item"
            title="Esta tarea tiene prioridad ${prioridad.value}">

            <span id="texto${contador}">
                ${nombreTarea.value} - ${prioridad.value}
            </span>

            <button id="boton${contador}" class="btn btn-success btn-sm"
                onclick="completarTarea(${contador})">
                Completar
            </button>

            <button class="btn btn-danger btn-sm"
                onclick="eliminarTarea(${contador})">
                Eliminar
            </button>

        </li>
    `;

  document.getElementById("pendientes").innerText = pendientes;

  nombreTarea.value = "";

  mostrarTareas();
});

function completarTarea(id) {
  const tarea = document.getElementById("tarea" + id);
  const texto = document.getElementById("texto" + id);
  const boton = document.getElementById("boton" + id);

  texto.classList.add("text-decoration-line-through");
  tarea.classList.add("completada");
  boton.classList.add("d-none");

  pendientes = pendientes - 1;

  document.getElementById("pendientes").innerText = pendientes;

  mostrarTareas();
}

function eliminarTarea(id) {
  const tarea = document.getElementById("tarea" + id);

  if (tarea.classList.contains("completada") == false) {
    pendientes = pendientes - 1;
  }

  tarea.remove();

  document.getElementById("pendientes").innerText = pendientes;
}

filtro.addEventListener("change", mostrarTareas);

function mostrarTareas() {
  for (let i = 1; i <= contador; i++) {
    const tarea = document.getElementById("tarea" + i);

    if (tarea != null) {
      tarea.classList.remove("d-none");

      if (filtro.value == "pendientes") {
        if (tarea.classList.contains("completada")) {
          tarea.classList.add("d-none");
        }
      }

      if (filtro.value == "completadas") {
        if (tarea.classList.contains("completada") == false) {
          tarea.classList.add("d-none");
        }
      }
    }
  }
}
