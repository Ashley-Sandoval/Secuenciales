// ===============================
// EJERCICIO 1
// Área del triángulo
// ===============================
function areaTriangulo() {
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let area = (base * altura) / 2;

    document.getElementById("r1").innerHTML =
        "Área = " + area.toFixed(2) + " m²";
}

// ===============================
// EJERCICIO 2
// Pesos a dólares
// ===============================
function pesosDolares() {

    let pesos = parseFloat(document.getElementById("pesos").value);
    let tasa = parseFloat(document.getElementById("tasa").value);

    let dolares = pesos / tasa;

    document.getElementById("r2").innerHTML =
        "Dólares = $" + dolares.toFixed(2);

}

// ===============================
// EJERCICIO 3
// Calcular edad
// ===============================
function edad(){

    let nacimiento =
        parseInt(document.getElementById("nacimiento").value);

    let actual = new Date().getFullYear();

    let edad = actual - nacimiento;

    document.getElementById("r3").innerHTML =
        "Edad: " + edad + " años";

}

// ===============================
// EJERCICIO 4
// Estacionamiento
// ===============================
function estacionamiento(){

    let horas =
        parseFloat(document.getElementById("horas").value);

    let valor =
        parseFloat(document.getElementById("valorHora").value);

    horas = Math.ceil(horas);

    let total = horas * valor;

    document.getElementById("r4").innerHTML =
        "Total: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 5
// Pintura
// ===============================
function pintura(){

    let metros =
        parseFloat(document.getElementById("metros").value);

    let precio =
        parseFloat(document.getElementById("precioMetro").value);

    let total = metros * precio;

    document.getElementById("r5").innerHTML =
        "Presupuesto: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 6
// Hipotenusa
// ===============================
function hipotenusa(){

    let a =
        parseFloat(document.getElementById("cat1").value);

    let b =
        parseFloat(document.getElementById("cat2").value);

    let h = Math.sqrt((a*a)+(b*b));

    document.getElementById("r6").innerHTML =
        "Hipotenusa = " + h.toFixed(2);

}

// ===============================
// EJERCICIO 7
// Boleto
// ===============================
function boleto(){

    let km =
        parseFloat(document.getElementById("km").value);

    let precio =
        parseFloat(document.getElementById("precioKm").value);

    let total = km * precio;

    document.getElementById("r7").innerHTML =
        "Valor del boleto: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 8
// Tiempo de viaje
// ===============================
function viaje(){

    let distancia =
        parseFloat(document.getElementById("distancia").value);

    let velocidad =
        parseFloat(document.getElementById("velocidad").value);

    let tiempo = distancia / velocidad;

    document.getElementById("r8").innerHTML =
        "Tiempo: " + tiempo.toFixed(2) + " horas";

}
// ===============================
// EJERCICIO 9
// Costo llamada telefónica
// ===============================
function llamada(){

    let minutos = parseFloat(document.getElementById("minutos").value);
    let costo = parseFloat(document.getElementById("costoMinuto").value);

    let total = minutos * costo;

    document.getElementById("r9").innerHTML =
        "Costo de la llamada: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 10
// Consumo de agua
// ===============================
function agua(){

    let consumo = parseFloat(document.getElementById("agua").value);
    let valor = parseFloat(document.getElementById("valorAgua").value);

    let total = consumo * valor;

    document.getElementById("r10").innerHTML =
        "Total a pagar: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 11
// Consumo de energía
// ===============================
function energia(){

    let kw = parseFloat(document.getElementById("kw").value);
    let valor = parseFloat(document.getElementById("valorKw").value);

    let total = kw * valor;

    document.getElementById("r11").innerHTML =
        "Total a pagar: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 12
// Descuento e IVA
// ===============================
function descuentoIVA(){

    let precio = parseFloat(document.getElementById("precio").value);

    let descuento = precio * 0.20;
    let precioDescuento = precio - descuento;
    let iva = precioDescuento * 0.19;
    let total = precioDescuento + iva;

    document.getElementById("r12").innerHTML =
        "Precio con descuento: $" + precioDescuento.toLocaleString() +
        "<br>IVA: $" + iva.toLocaleString() +
        "<br>Total: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 13
// Ahorro anual
// ===============================
function ahorro(){

    let sueldo = parseFloat(document.getElementById("sueldo").value);

    let ahorroSemanal = (sueldo * 0.15) / 4;
    let ahorroMensual = ahorroSemanal * 4;
    let ahorroAnual = ahorroMensual * 12;

    document.getElementById("r13").innerHTML =
        "Ahorro anual: $" + ahorroAnual.toLocaleString();

}

// ===============================
// EJERCICIO 14
// Viaje laboral
// ===============================
function viajeLaboral(){

    let dias = parseInt(document.getElementById("dias").value);
    let hotel = parseFloat(document.getElementById("hotel").value);
    let comida = parseFloat(document.getElementById("comida").value);

    let otros = dias * 90000;

    let totalHotel = dias * hotel;
    let totalComida = dias * comida;

    let total = totalHotel + totalComida + otros;

    document.getElementById("r14").innerHTML =
        "Hotel: $" + totalHotel.toLocaleString() +
        "<br>Alimentación: $" + totalComida.toLocaleString() +
        "<br>Otros gastos: $" + otros.toLocaleString() +
        "<br><b>Total cheque: $" + total.toLocaleString() + "</b>";

}

// ===============================
// EJERCICIO 15
// Potencia eléctrica
// ===============================
function potencia(){

    const resistencia = 4;

    let corriente = parseFloat(document.getElementById("corriente").value);

    let voltaje = resistencia * corriente;
    let potencia = voltaje * corriente;

    document.getElementById("r15").innerHTML =
        "Voltaje: " + voltaje.toFixed(2) + " V" +
        "<br>Potencia: " + potencia.toFixed(2) + " W";

}

// ===============================
// EJERCICIO 16
// Preparación de una torta
// ===============================
function torta(){

    document.getElementById("r16").innerHTML =
        "1. Verificar ingredientes.<br>" +
        "2. Mezclar harina, huevos, azúcar y mantequilla.<br>" +
        "3. Precalentar el horno.<br>" +
        "4. Hornear la mezcla.<br>" +
        "5. Dejar enfriar.<br>" +
        "6. Decorar la torta.";

}
// ===============================
// EJERCICIO 17
// Confección de una prenda
// ===============================
function confeccion(){

    document.getElementById("r17").innerHTML =
        "1. Tomar medidas del cliente.<br>" +
        "2. Seleccionar la tela.<br>" +
        "3. Trazar el molde.<br>" +
        "4. Cortar las piezas.<br>" +
        "5. Coser y ensamblar.<br>" +
        "6. Realizar acabados y control de calidad.";

}

// ===============================
// EJERCICIO 18
// Preparación de un pastel
// ===============================
function pastel(){

    document.getElementById("r18").innerHTML =
        "1. Verificar ingredientes.<br>" +
        "2. Preparar la mezcla.<br>" +
        "3. Colocar la mezcla en el molde.<br>" +
        "4. Hornear.<br>" +
        "5. Dejar enfriar.<br>" +
        "6. Decorar el pastel.";

}

// ===============================
// EJERCICIO 19
// Área de un cuadrado
// ===============================
function cuadrado(){

    let lado = parseFloat(document.getElementById("lado").value);

    let area = lado * lado;

    document.getElementById("r19").innerHTML =
        "Área = " + area.toFixed(2) + " m²";

}

// ===============================
// EJERCICIO 20
// Promedio ponderado
// ===============================
function promedio(){

    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let n3 = parseFloat(document.getElementById("n3").value);

    let promedio = (n1 * 0.25) + (n2 * 0.25) + (n3 * 0.50);

    document.getElementById("r20").innerHTML =
        "Promedio final: " + promedio.toFixed(2);

}

// ===============================
// EJERCICIO 21
// Tiempo de vida aproximado
// ===============================
function vida(){

    let edad = parseInt(document.getElementById("edadVida").value);

    let meses = edad * 12;
    let semanas = edad * 52;
    let dias = edad * 365;
    let horas = dias * 24;

    document.getElementById("r21").innerHTML =
        "Meses: " + meses +
        "<br>Semanas: " + semanas +
        "<br>Días: " + dias +
        "<br>Horas: " + horas;

}

// ===============================
// EJERCICIO 22
// Costo por gramos
// ===============================
function gramos(){

    let gramos = parseFloat(document.getElementById("gramos").value);
    let precio = parseFloat(document.getElementById("precioGramo").value);

    let total = gramos * precio;

    document.getElementById("r22").innerHTML =
        "Total a pagar: $" + total.toLocaleString();

}

// ===============================
// EJERCICIO 23
// Cobro de hospedaje
// ===============================
function hotel(){

    let noches = parseInt(document.getElementById("noches").value);
    let valor = parseFloat(document.getElementById("valorNoche").value);

    let total = noches * valor;

    document.getElementById("r23").innerHTML =
        "Valor total: $" + total.toLocaleString();

}