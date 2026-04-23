import {
  getPacientes, savePacientes,
  getCitas, saveCitas,
  getUsuario, logout
} from "./db.js";

/* USER */
document.getElementById("userName").innerText = getUsuario() || "Doctor";

/* ===== NUEVA URL ===== */
const URL = "https://script.google.com/macros/s/AKfycbwJIV_V4BcbkHjV_aQhQUKSdmmun5pgTIbjmKDGGXltymTw-SshAOhyuwAr8drijnR_gg/exec";

/* ===== MODAL ===== */
function showToast(msg){
  let modal = document.getElementById("modalToast");
  let text = document.getElementById("modalMsg");
  text.innerText = msg;
  modal.classList.add("show");
}

window.cerrarModal = () =>
  document.getElementById("modalToast").classList.remove("show");

window.cerrarAgenda = () =>
  document.getElementById("modalAgenda").classList.remove("show");

/* ===== PACIENTES ===== */
window.agregarPaciente = function(){
  let pacientes = getPacientes();

  const nuevo = {
    nombre: nombre.value,
    edad: edad.value,
    motivo: motivo.value
  };

  pacientes.push(nuevo);

  fetch(URL, {
    method: "POST",
    body: JSON.stringify({
      tipo: "paciente",
      ...nuevo
    })
  })
  .then(res => res.text())
  .then(res => console.log("Sheets:", res))
  .catch(()=> showToast("Error conexión"));

  savePacientes(pacientes);
  mostrarPacientes();
  showToast("Paciente agregado");
}

/* ===== MOSTRAR PACIENTES ===== */
function mostrarPacientes(){
  let pacientes = getPacientes() || [];
  listaPacientes.innerHTML="";

  pacientes.forEach((p,i)=>{
    listaPacientes.innerHTML += `
      <li>
        ${p.nombre} - ${p.motivo}
        <button onclick="editarPaciente(${i})">✏️</button>
        <button onclick="eliminarPaciente(${i})" style="background:red;">❌</button>
      </li>
    `;
  });

  pacientesHoy.innerText = pacientes.length;
}

window.eliminarPaciente = function(i){
  let pacientes = getPacientes();
  pacientes.splice(i,1);
  savePacientes(pacientes);
  mostrarPacientes();
  showToast("Paciente eliminado");
}

window.editarPaciente = function(i){
  let pacientes = getPacientes();

  let nuevo = prompt("Nuevo nombre:", pacientes[i].nombre);
  if(nuevo){
    pacientes[i].nombre = nuevo;
    savePacientes(pacientes);
    mostrarPacientes();
    showToast("Actualizado");
  }
}

/* ===== CITAS ===== */
window.crearCita = function(){
  let citas = getCitas();

  const nueva = {
    nombre: citaNombre.value,
    fecha: fecha.value,
    estado: estado.value
  };

  citas.push(nueva);

  fetch(URL, {
    method: "POST",
    body: JSON.stringify({
      tipo: "cita",
      ...nueva
    })
  })
  .then(res => res.text())
  .then(res => console.log("Sheets:", res))
  .catch(()=> showToast("Error conexión"));

  saveCitas(citas);
  mostrarCitas();
  generarCalendario();
  showToast("Cita creada");
}

/* ===== MOSTRAR CITAS ===== */
function mostrarCitas(){
  let citas = getCitas() || [];
  listaCitas.innerHTML="";

  let pendientesCount = 0;

  citas.forEach((c,i)=>{
    if(c.estado === "pendiente") pendientesCount++;

    listaCitas.innerHTML += `
      <li>
        ${c.nombre} - ${c.fecha} (${c.estado})
        <button onclick="eliminarCita(${i})">❌</button>
      </li>
    `;
  });

  citasTotal.innerText = citas.length;
  pendientes.innerText = pendientesCount;
}

window.eliminarCita = function(i){
  let citas = getCitas();
  citas.splice(i,1);
  saveCitas(citas);
  mostrarCitas();
  generarCalendario();
  showToast("Cita eliminada");
}

/* ===== CALENDARIO ===== */
function generarCalendario(){
  let citas = getCitas() || [];
  calendario.innerHTML="";

  citas.forEach(c=>{
    let clase = c.estado === "pendiente" ? "pending" : "busy";

    calendario.innerHTML += `
      <div class="day ${clase}" onclick="verDia('${c.fecha}')">
        📅 ${c.fecha}
      </div>
    `;
  });
}

/* ===== VER DÍA ===== */
window.verDia = function(fechaSel){
  let citas = getCitas();
  let delDia = citas.filter(c => c.fecha === fechaSel);

  let contenedor = document.getElementById("agendaContenido");
  let modal = document.getElementById("modalAgenda");

  contenedor.innerHTML = delDia.length
    ? delDia.map(c => `
      <div class="agenda-item">
        👤 ${c.nombre}<br>
        📌 ${c.estado}
      </div>
    `).join("")
    : "<p>No hay citas</p>";

  modal.classList.add("show");
}

/* ===== CARGAR DESDE SHEETS ===== */
function cargarDesdeSheets(){
  fetch(URL)
    .then(res => res.json())
    .then(data => {

      if(!Array.isArray(data)) return;

      let pacientes = data
        .filter(d => d.tipo === "paciente")
        .map(d => ({
          nombre: d.nombre,
          edad: d.edad,
          motivo: d.motivo
        }));

      let citas = data
        .filter(d => d.tipo === "cita")
        .map(d => ({
          nombre: d.nombre,
          fecha: d.fecha,
          estado: d.estado
        }));

      savePacientes(pacientes);
      saveCitas(citas);

      mostrarPacientes();
      mostrarCitas();
      generarCalendario();
    })
    .catch(()=>{
      mostrarPacientes();
      mostrarCitas();
      generarCalendario();
    });
}

/* ===== LOGOUT ===== */
window.logout = function(){
  logout();
  window.location.href="login.html";
}

/* ===== INIT ===== */
cargarDesdeSheets();