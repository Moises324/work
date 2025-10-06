/*const listaDeInvitados = document.querySelector("#invitados")
const invitadoInput = document.querySelector("#nuevoInvitado")
const btnAgregar = document.querySelector("#agregarInvitado")
 const invitados = [];*/
/*btnAgregar.addEventListener("click",()=>{
    let NombreInvitado = invitadoInput.value
    if(NombreInvitado === ""){
        alert("no puedes negro puto")
        return;
    } else{
        alert("puedes seguir")
    };
    invitados.push(NombreInvitado)
    invitadoInput.value= "";
    let html= ""
    for (let invitado of invitados){
        html +=`<li>${invitado}</li>`;
    }
    listaDeInvitados.innerHTML = html
    console.log(invitados)
})*/
// Suponiendo que ya tienes:
/*let alertsActivadas = false; // bandera para deshabilitar laterales alerts

btnAgregar.addEventListener("click", () => {
  const NombreInvitado = invitadoInput.value.trim();

  if (NombreInvitado === "") {
    alert("no puedes dejar el nombre vacío");
    return;
  }

  // Solo si no hemos desactivado las alerts
  if (!alertsActivadas) {
    const mensajes = ["falta mas :)", "otro uwu", "ya casi"];
    const posicion = invitados.length % mensajes.length;
    alert(mensajes[posicion]);

    if (invitados.length === 3) {
      alert("¡Ya casi llegas a 5 invitados!");
      alert("ya te dejo tranki");
      alert("bai uwu");
      alertsActivadas = true; // desactiva futuras alerts
      // Opcional: return para evitar más código
      return;
    }
    if(invitados.length === 5){
        alert("WASAAAA");
        alertsActivadas = true
    }
  }

  invitados.push(NombreInvitado);
  invitadoInput.value = "";

  let html = "";
  for (let invitado of invitados) {
    html += `<li>${invitado}</li>`;
  }
  listaDeInvitados.innerHTML = html;
  console.log(invitados);
});*/
// CSS en JS para evitar dependencia externa (opcional, puedes usar CSS si prefieres)
// JavaScript: lógica completa

// Elementos
let videoModal = document.getElementById("videoModal");
let promoVideo = document.getElementById("promoVideo");
let invitadoInput = document.getElementById("invitadoInput");
let btnAgregar = document.getElementById("btnAgregar");
let listaDeInvitados = document.getElementById("listaDeInvitados");

// Estado
const invitados = [];            // lista de invitados
let alerta8Mostrada = false;      // para controlar la alerta al llegar a 8 (según tu flujo)
let alertsActivadas = false;      // bandera previa (mantengo nombre si lo usas en tu flujo)

// Funciones
function showPromoVideo() {
  videoModal.style.display = "flex";
  // Intento de autoplay al mostrarse
  promoVideo.play().catch(() => {
    // Si falla, no hacer nada; el usuario ya interactuó con la página
  });
}

function hidePromoVideo() {
  promoVideo.pause();
  promoVideo.currentTime = 0;
  videoModal.style.display = "none";
}

// Cerrar al hacer clic fuera del video
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) hidePromoVideo();
});

// Lógica de tu flujo: mostrar video al alcanzar 8 invitados
btnAgregar.addEventListener("click", () => {
  const NombreInvitado = invitadoInput.value.trim();

  if (NombreInvitado === "") {
    alert("no puedes dejar el nombre vacío");
    return;
  }

  // Espacio para tu lógica previa de mensajes y contadores
  // if (!alertsActivadas) { ... }
  if (!alertsActivadas) {
    const mensajes = ["falta mas :)", "otro uwu", "ya casi"];
    const posicion = invitados.length % mensajes.length;
    alert(mensajes[posicion]);

    if (invitados.length === 3) {
      alert("¡Ya casi llegas a 5 invitados!");
      alert("ya te dejo tranki");
      alert("bai uwu");
      alertsActivadas = true; // desactiva futuras alerts
      // Opcional: return para evitar más código
      return;
    }
  }

  // Al llegar a 8 invitados (cuando ya tienes 7 y vas a añadir el octavo)
  if (!alerta8Mostrada && invitados.length === 7) {
    alerta8Mostrada = true;
    showPromoVideo();
  }

  // Agregar invitado
  invitados.push(NombreInvitado);
  invitadoInput.value = "";

  // Actualizar lista
  let html = "";
  for (let invitado of invitados) {
    html += `<li>${invitado}</li>`;
  }
  listaDeInvitados.innerHTML = html;

  console.log(invitados);
});