const contenedor = document.getElementById("lista-vacantes");
const guardadas = JSON.parse(sessionStorage.getItem("vacantesNuevas")) || [];
for (const publicada of guardadas) {
    vacantes.push(publicada);
}
function mostrarVacantes(filtro) {
    contenedor.innerHTML = "";
    for (const vacante of vacantes) {
        if (filtro === "Todas" || vacante.tipo === filtro) {
            contenedor.innerHTML += ` <article class="tarjeta"> 
            <h3>Cargo: ${vacante.puesto}</h3>	
            <p><strong>Nombre del negocio: </strong>${vacante.negocio}</p>
            <p><strong>Barrio: </strong>${vacante.barrio}</p>
            <p><strong>Días laborales: </strong>${vacante.jornada}</p>	
            <p><strong>Pago: </strong>${vacante.pago} por día</p>
            <p><strong>Dirección: </strong>${vacante.direccion}</p>
            <p><strong>Horario Laboral: </strong>${vacante.horaEntrada} - ${vacante.horaSalida}</p>
            </article> `;
        }
    }

}
mostrarVacantes("Todas");
const selector = document.getElementById("filtro-tipo");
selector.addEventListener("change", function () {
    mostrarVacantes(selector.value);
});