// ================== CARRUSEL PRINCIPAL ==================
let slides = document.querySelectorAll(".slides img");
let slideIndex = 0;

function showSlide() {
  slides.forEach((img) => img.classList.remove("active"));
  slides[slideIndex].classList.add("active");

  slideIndex++;
  if (slideIndex >= slides.length) slideIndex = 0;
}

setInterval(showSlide, 3000);




// ================== BOTONES ==================
document.querySelector('.arrow.right').addEventListener('click', move);
document.querySelector('.arrow.left').addEventListener('click', moveLeft);


// ================== DRAG ==================
let isDown = false;
let startX = 0;

track.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX;
  track.style.cursor = "grabbing";
  stopAuto();
});

track.addEventListener('mouseup', () => {
  isDown = false;
  track.style.cursor = "grab";
  startAuto();
});

track.addEventListener('mouseleave', () => {
  isDown = false;
  track.style.cursor = "grab";
  startAuto();
});

track.addEventListener('mousemove', (e) => {
  if (!isDown) return;

  const diff = e.pageX - startX;

  if (diff > 50) {
    moveLeft();
    isDown = false;
  }

  if (diff < -50) {
    move();
    isDown = false;
  }
});


// ================== PAUSA HOVER ==================
track.addEventListener('mouseenter', stopAuto);
track.addEventListener('mouseleave', startAuto);


// INICIAL
updateActive();

// ================= DOCTORES =================
const doctores = [
  {nombre:"Carlos Mendoza Ruiz", especialidad:"Cardiología", exp:12, consultorio:45, tel:"55 1234 5678"},
  {nombre:"Andrea López Torres", especialidad:"Pediatría", exp:8, consultorio:12, tel:"55 2345 6789"},
  {nombre:"Luis Ramírez Soto", especialidad:"Traumatología", exp:15, consultorio:78, tel:"55 3456 7890"},
  {nombre:"Fernanda Castillo Vega", especialidad:"Ginecología", exp:10, consultorio:23, tel:"55 4567 8901"},
  {nombre:"Jorge Navarro Díaz", especialidad:"Neurología", exp:18, consultorio:56, tel:"55 5678 9012"},
  {nombre:"Paola Herrera Cruz", especialidad:"Dermatología", exp:6, consultorio:34, tel:"55 6789 0123"},
  {nombre:"Ricardo Ortega Luna", especialidad:"Oncología", exp:20, consultorio:90, tel:"55 7890 1234"},
  {nombre:"Sofía Jiménez Ríos", especialidad:"Oftalmología", exp:9, consultorio:67, tel:"55 8901 2345"},
  {nombre:"Daniel Vargas León", especialidad:"Urología", exp:14, consultorio:88, tel:"55 9012 3456"},
  {nombre:"Valeria Méndez Paredes", especialidad:"Endocrinología", exp:7, consultorio:11, tel:"55 1122 3344"},
  {nombre:"Miguel Salazar Peña", especialidad:"Gastroenterología", exp:13, consultorio:99, tel:"55 2233 4455"},
  {nombre:"Lucía Romero Castro", especialidad:"Psicología", exp:5, consultorio:44, tel:"55 3344 5566"},
  {nombre:"Fernando Torres Silva", especialidad:"Cirugía General", exp:16, consultorio:120, tel:"55 4455 6677"},
  {nombre:"Diana Morales Núñez", especialidad:"Neonatología", exp:11, consultorio:140, tel:"55 5566 7788"},
  {nombre:"Roberto Fuentes Rojas", especialidad:"Reumatología", exp:17, consultorio:160, tel:"55 6677 8899"},
  {nombre:"Camila Pineda Estrada", especialidad:"Nutrición", exp:4, consultorio:180, tel:"55 7788 9900"},
  {nombre:"Hugo Cabrera Márquez", especialidad:"Psiquiatría", exp:19, consultorio:200, tel:"55 8899 0011"},
  {nombre:"Elena Vargas Salas", especialidad:"Otorrinolaringología", exp:9, consultorio:220, tel:"55 9900 1122"},
  {nombre:"Alejandro Domínguez Lara", especialidad:"Medicina Interna", exp:14, consultorio:250, tel:"55 1010 2020"},
  {nombre:"Mariana Soto Aguilar", especialidad:"Anestesiología", exp:10, consultorio:300, tel:"55 2020 3030"}
];

// ================= MOSTRAR =================
function cargarDoctores() {
  const cont = document.getElementById("doctorGrid");
  if (!cont) return;

  doctores.forEach((doc, i) => {
    cont.innerHTML += `
      <div class="doctor-card" onclick="verDoctor(${i})">

        <img src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZG9jdG9yfGVufDB8fDB8fHww">

        <h3>${doc.nombre}</h3>
        <p>${doc.especialidad}</p>

        <p><b>Hospital:</b> Ecatepec</p>
        <p><b>Consultorio:</b> ${doc.consultorio}</p>
        <p>📞 ${doc.tel}</p>

      </div>
    `;
  });
}

// ================= MODAL =================
function verDoctor(i) {
  const doc = doctores[i];

  document.getElementById("modalDoctor").style.display = "flex";

  document.getElementById("modalNombre").innerText = doc.nombre;
  document.getElementById("modalEspecialidad").innerText = "Especialidad: " + doc.especialidad;
  document.getElementById("modalExp").innerText = "Experiencia: " + doc.exp + " años";
  document.getElementById("modalHospital").innerText = "Hospital: Ecatepec";
  document.getElementById("modalConsultorio").innerText = "Consultorio: " + doc.consultorio;
  document.getElementById("modalTel").innerText = "Tel: " + doc.tel;
}

function cerrarModal() {
  document.getElementById("modalDoctor").style.display = "none";
}

// INICIAR
document.addEventListener("DOMContentLoaded", cargarDoctores);

// ================= SISTEMA PACIENTES =================

function guardarRegistro(){

  const nombre = document.querySelector('input[type="text"]').value;
  const fecha = document.getElementById("fechaCita")?.value;
  const hora = document.getElementById("horaCita")?.value;

  if(!nombre || !fecha || hora === "Selecciona horario"){
    alert("⚠️ Completa los campos");
    return;
  }

  // 🔥 BLOQUEO DE HORARIO
  let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

  const ocupado = pacientes.some(p => p.fecha === fecha && p.hora === hora);

  if(ocupado){
    alert("❌ Ese horario ya está ocupado");
    return;
  }

  // 🔥 DOCTOR ALEATORIO
  const doctor = doctores[Math.floor(Math.random() * doctores.length)];

  const nuevo = {
    id: Date.now(),
    nombre,
    fecha,
    hora,
    doctor: doctor.nombre,
    especialidad: doctor.especialidad,
    consultorio: doctor.consultorio
  };

  pacientes.push(nuevo);

  localStorage.setItem("pacientes", JSON.stringify(pacientes));
  localStorage.setItem("usuarioRegistro", JSON.stringify(nuevo));

  // 🔥 REEMPLAZAR FORMULARIO COMPLETO
  mostrarCitaPro(nuevo);
}


// ================= MOSTRAR SOLO CITA =================
function mostrarCitaPro(data){

  const form = document.getElementById("formulario");

  if(!form) return;

  // 💥 AQUÍ SE ELIMINA TODO EL FORMULARIO
  form.innerHTML = `
    <div class="cita-box">
      <h2>✅ Cita confirmada</h2>

      <p><b>Fecha:</b> ${data.fecha}</p>
      <p><b>Hora:</b> ${data.hora}</p>

      <hr>

      <p>👨‍⚕️ <b>${data.doctor}</b></p>
      <p>${data.especialidad}</p>
      <p>Consultorio: ${data.consultorio}</p>

      <button onclick="borrarCita()">Cancelar cita</button>
    </div>
  `;
}


// ================= BORRAR =================
function borrarCita(){
  localStorage.removeItem("usuarioRegistro");
  location.reload();
}


