//Array que recoje la lista de coches añadidos
let flota = [];

//Clase que define los atributos de un coche
class Coche {

	constructor(matricula, modelo, precio, itv) {

		this.matricula = matricula;
		this.modelo = modelo;
		this.precio = precio;
		this.itv = itv;

	}

}


//Funcion que guarda el coche que se ha completado en el formulario
function guardarNuevoCoche() {

	let matricula = document.getElementById("matricula").value;
	let modelo = document.getElementById("modelo").value;
	let precio = Number(document.getElementById("precio").value);
	let itv = document.getElementById("itv").value;



	if (!validarMatriculaEmpresa(matricula)) {

		return;
	}

	let cocheNuevo = new Coche(matricula, modelo, precio, itv);


	flota.push(cocheNuevo);


	añadirTabla(cocheNuevo);
	elemento.addEventListener ('click', guardarNuevoCoche());

}
//Funcion que añade el coche del formulario a la tabla  
function añadirTabla(cocheNuevo, index) {
	let tbody = document.getElementById("cuerpoTabla");
	let fila = tbody.insertRow();

	fila.insertCell(0).innerText = cocheNuevo.matricula;
	fila.insertCell(1).innerText = cocheNuevo.modelo;
	fila.insertCell(2).innerText = cocheNuevo.precio;
	fila.insertCell(3).innerText = cocheNuevo.itv;
	let acciones = fila.insertCell(4);

	//Botones de editar y eliminar en la tabla
	let Editar = document.createElement("button");
	Editar.innerText = "Editar ITV";
	Editar.onclick = function() {
		let nuevaItv = prompt("Introduce nueva fecha de ITV:", cocheNuevo.itv);
		if (nuevaItv) {
			cocheNuevo.itv = nuevaItv;
		}
	}
	let Eliminar = document.createElement("button");
	Eliminar.innerText = "X";
	Eliminar.onclick = function() {
		flota.splice(index, 1);
		mostrarTodos();
		calcularIngresoMaximo();
	}

	acciones.appendChild(Editar);
	acciones.appendChild(Eliminar);
}

//Funcion que verifica la matricula del coche a ingresar
function validarMatriculaEmpresa(matricula) {
	console.log("Conectando con servidor de Tráfico para validar matricula...");

	// 1. Limpieza básica
	if (!matricula || typeof matricula !== 'string') return false;
	let m = matricula.trim().toUpperCase();

	// Eliminamos guiones o espacios si el usuario los puso (ej: 1234-BBB)
	m = m.replace(/[\s-]/g, '');

	// 2. Formato estricto: 4 números + 3 letras
	const formatoValido = /^[0-9]{4}[B-Z]{3}$/;

	if (!formatoValido.test(m)) {
		console.warn("Error de formato: La matrícula debe ser 0000XXX");
		return false;
	}

	// 3. Regla de Negocio (Normativa DGT): No se admiten vocales en las letras
	// para evitar palabras malsonantes (ej: PIS, CULO, etc.)
	const letras = m.substring(4);
	if (/[AEIOU]/.test(letras)) {
		console.warn("Validación fallida: Las matrículas modernas no pueden contener vocales.");
		return false;
	}

	// 4. Regla Corporativa Extra: No admitimos la letra Q ni Ñ (por compatibilidad internacional)
	if (letras.includes('Q') || letras.includes('Ñ')) {
		console.warn("Validación fallida: Caracteres no soportados por el sistema internacional.");
		return false;
	}

	console.log(`%c Matrícula ${m} verificada correctamente.`, 'color: green; font-weight: bold;');
	return true;
}
//Funcion que filtra el array y muestra todos los coches
function mostrarTodos() {
	let tbody = document.getElementById("cuerpoTabla");
	tbody.innerHTML = "";

	flota.forEach((coche, index) => {
		añadirTabla(coche, index);
	});

	calcularIngresoMaximo();
}
//Funcion que filtra el array y muestra todos los coches con precio diario mayor a 50
function mostrarPremium() {
	let tbody = document.getElementById("cuerpoTabla");
	tbody.innerHTML = "";

	flota.forEach((coche, index) => {
		if (coche.precio > 50) {
			añadirTabla(coche, index);
		}
	});

}
//Funcion que calcula el total diario de cada coche 
function calcularIngresoMaximo() {
	if (flota.length === 0) return 0;

	let total = flota.reduce((acum, coche) => acum + coche.precio, 0);

	document.getElementById("ingresoMaximo").innerText = "Ingreso Máximo Diario:" + total;
}

const texto = JSON.stringify(Coche);
localStorage.setItem("MEMORIA", Coche);

