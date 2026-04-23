// ===== BASE DE DATOS LOCAL NEOMED =====

// ===== UTILIDAD SEGURA =====
function getData(key){
  try{
    return JSON.parse(localStorage.getItem(key)) || [];
  }catch(e){
    console.error("Error leyendo", key);
    return [];
  }
}

function saveData(key, data){
  localStorage.setItem(key, JSON.stringify(data));
}

// ===== GENERADOR ID =====
function generarID(){
  return Date.now();
}

// ===== PACIENTES =====
export function getPacientes(){
  return getData("pacientes");
}

export function savePacientes(data){
  saveData("pacientes", data);
}

// ===== CITAS =====
export function getCitas(){
  return getData("citas");
}

export function saveCitas(data){
  saveData("citas", data);
}

// ===== PERSONAL =====
export function getPersonal(){
  return getData("personal");
}

export function savePersonal(data){
  saveData("personal", data);
}

// 👉 NUEVO: agregar personal (ya con login)
export function addPersonal(nombre, user, pass){
  let personal = getPersonal();

  personal.push({
    id: generarID(),
    nombre,
    user,
    pass,
    estado: "pendiente"
  });

  savePersonal(personal);
}

// 👉 NUEVO: aprobar personal
export function aprobarPersonal(id){
  let personal = getPersonal();

  personal = personal.map(p => {
    if(p.id === id){
      p.estado = "aprobado";
    }
    return p;
  });

  savePersonal(personal);
}

// 👉 NUEVO: buscar usuario válido
export function validarPersonal(user, pass){
  let personal = getPersonal();

  return personal.find(p =>
    p.user === user &&
    p.pass === pass &&
    p.estado === "aprobado"
  );
}

// ===== USUARIO (SESIÓN) =====
export function getUsuario(){
  return localStorage.getItem("usuario");
}

export function setUsuario(user){
  localStorage.setItem("usuario", user);
}

export function logout(){
  localStorage.removeItem("usuario");
}

// ===== LIMPIEZA =====
export function clearAll(){
  localStorage.clear();
}