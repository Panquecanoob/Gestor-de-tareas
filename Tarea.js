class Tarea {
    constructor(descripcion, fechaLimite) {
        this.id = Date.now();
        this.descripcion = descripcion;
        this.fechaLimite = new Date(fechaLimite).getTime();
    }
}

class GestorTareas {
    constructor() {
        this.tareas = JSON.parse(localStorage.getItem('misTareas')) || [];
    }

    agregarTarea(desc, fecha) {
        const nueva = new Tarea(desc, fecha);
        this.tareas.push(nueva);
        this.guardarYActualizar();
    }

    eliminarTarea(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardarYActualizar();
    }

    guardarYActualizar() {
        localStorage.setItem('misTareas', JSON.stringify(this.tareas));
        this.renderizar();
    }

    calcularTiempo(fechaLimite) {
        const diferencia = fechaLimite - new Date().getTime();
        if (diferencia <= 0) return "¡Expirado!";
        
        const h = Math.floor(diferencia / (1000 * 60 * 60));
        const m = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diferencia % (1000 * 60)) / 1000);
        return `${h}h ${m}m ${s}s`;
    }

    renderizar() {
        const lista = document.getElementById('listaTareas');
        lista.innerHTML = '';
        this.tareas.forEach(t => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${t.descripcion} | <strong>${this.calcularTiempo(t.fechaLimite)}</strong></span>
                <button onclick="sistema.eliminarTarea(${t.id})">🗑️</button>
            `;
            lista.appendChild(li);
        });
    }
}

const sistema = new GestorTareas();
sistema.renderizar();

setInterval(() => sistema.renderizar(), 1000);

document.getElementById('btnAgregar').addEventListener('click', () => {
    const desc = document.getElementById('nuevaTarea').value;
    const fecha = document.getElementById('fechaTarea').value;
    if(desc && fecha) sistema.agregarTarea(desc, fecha);
});