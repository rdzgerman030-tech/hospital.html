import { setUsuario, getUsuario } from "./db.js";

// ===== PERSONAL MÉDICO =====
const personal = [
  "Carlos Mendoza Ruiz",
  "Andrea López Torres",
  "Luis Ramírez Soto",
  "Fernanda Castillo Vega",
  "Jorge Navarro Díaz",
  "Paola Herrera Cruz",
  "Ricardo Ortega Luna",
  "Sofía Jiménez Ríos",
  "Daniel Vargas León",
  "Valeria Méndez Paredes",
  "Miguel Salazar Peña",
  "Lucía Romero Castro",
  "Fernando Torres Silva",
  "Diana Morales Núñez",
  "Roberto Fuentes Rojas",
  "Camila Pineda Estrada",
  "Hugo Cabrera Márquez",
  "Elena Vargas Salas",
  "Alejandro Domínguez Lara",
  "Mariana Soto Aguilar"
];

// ===== LOGIN =====
window.login = function(e){
  e.preventDefault();

  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();

  if(user === "" || pass === ""){
    alert("Completa todos los campos");
    return;
  }

  // 🔥 LOGIN PERSONAL MÉDICO
  const esDoctor = personal.includes(user);

  // 🔥 LOGIN NORMAL (los que ya tenías)
  const usuarios = [
    { user: "1", pass: "1" },
    { user: "german", pass: "1234" }
  ];

  const encontrado = usuarios.find(u => u.user === user && u.pass === pass);

  if((esDoctor && pass === ".") || encontrado){
    setUsuario(user);
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Usuario no autorizado");
  }
};

// ===== EVITAR VOLVER AL LOGIN =====
if(getUsuario()){
  if(window.location.pathname.includes("login.html")){
    window.location.href = "dashboard.html";
  }
}