const select = document.getElementById("select");

botonDatos.addEventListener("click", function () {
  if (
    jugador1.value == "" ||
    jugador2.value == "" ||
    (select.value != "set3" && select.value != "set5")
  ) {
    alert("Complete los campos de nombre y sets para continuar");
  } else {
    botonPunto1.removeAttribute("disabled");
    botonPunto2.removeAttribute("disabled");

    botonPunto1.innerText = `Punto para ${jugador1.value}`;
    botonPunto2.innerText = `Punto para ${jugador2.value}`;

    const jugadorT1 = document.getElementById("nombreT1");
    const jugadorT2 = document.getElementById("nombreT2");

    jugadorT1.innerText = jugador1.value;
    jugadorT2.innerText = jugador2.value;

    iniciarMarcador();
  }
});

const valores = [0, 15, 30, 40];
let i1 = 0;
let i2 = 0;

/*botonPunto1.addEventListener("click", function () {
  //Puntos
  if (i1 < valores.length -1) {
    i1++;
    console.log(i1)
  }
  puntoTabla1.innerText = valores[i1];
});

botonPunto2.addEventListener("click", function () {
  //Puntos
  if (i2 < valores.length -1) {
    i2++;
    console.log(i2)
  }
  puntoTabla2.innerText = valores[i2];
});*/

//Aquí me estanqué y me di cuenta que es más fácil trabajar con funciones :()

function registrarPunto(jugador) {
  if (jugador == 1) {
    i1++;
  } else {
    i2++;
  }
  if (i1 || i2) {
    actualizarMarcador();
  }
}

botonPunto1.addEventListener("click", function () {
  registrarPunto(1);
});

botonPunto2.addEventListener("click", function () {
  registrarPunto(2);
});

let juegos1 = 0;
let juegos2 = 0;
let sets1 = 0;
let sets2 = 0;
let setsNecesarios = 0;

function iniciarMarcador() {
  i1 = 0;
  i2 = 0;
  juegos1 = 0;
  juegos2 = 0;
  sets1 = 0;
  sets2 = 0;

  if (select.value == "set3") {
    setsNecesarios = 3;
  } else {
    setsNecesarios = 5;
  }

  pintarMarcador();
}

function actualizarMarcador() {
  if (juegos1 == 6 && juegos2 == 6) {
    if (i1 >= 7 && i1 - i2 >= 2) {
      ganarJuego(1);
    } else if (i2 >= 7 && i2 - i1 >= 2) {
      ganarJuego(2);
    }
  } else {
    if (i1 >= 4 && i1 - i2 >= 2) {
      ganarJuego(1);
    } else if (i2 >= 4 && i2 - i1 >= 2) {
      ganarJuego(2);
    }
  }

  pintarMarcador();

  if (sets1 == setsNecesarios) {
    finalizarPartido(document.getElementById("nombreT1").innerText);
  } else if (sets2 == setsNecesarios) {
    finalizarPartido(document.getElementById("nombreT2").innerText);
  }
}

function ganarJuego(jugador) {
  if (jugador == 1) {
    juegos1++;
  } else {
    juegos2++;
  }

  i1 = 0;
  i2 = 0;

  if ((juegos1 >= 6 && juegos1 - juegos2 >= 2) || juegos1 == 7) {
    sets1++;
    juegos1 = 0;
    juegos2 = 0;
  } else if ((juegos2 >= 6 && juegos2 - juegos1 >= 2) || juegos2 == 7) {
    sets2++;
    juegos1 = 0;
    juegos2 = 0;
  }
}

function pintarMarcador() {
  if (juegos1 == 6 && juegos2 == 6) {
    puntoTabla1.innerText = i1;
    puntoTabla2.innerText = i2;
  } else if (i1 >= 3 && i2 >= 3) {
    puntoTabla1.innerText = 40;
    puntoTabla2.innerText = 40;

    if (i1 > i2) {
      puntoTabla1.innerText = "Ventaja";
    } else if (i2 > i1) {
      puntoTabla2.innerText = "Ventaja";
    }
  } else {
    puntoTabla1.innerText = valores[i1];
    puntoTabla2.innerText = valores[i2];
  }

  juegoTabla1.innerText = juegos1;
  juegoTabla2.innerText = juegos2;
  set1.innerText = sets1;
  set2.innerText = sets2;
}

function finalizarPartido(ganador) {
  botonPunto1.disabled = true;
  botonPunto2.disabled = true;
  alert("Ganador del partido: " + ganador);
}
