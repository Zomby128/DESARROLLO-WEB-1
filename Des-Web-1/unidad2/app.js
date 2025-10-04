// Variables globales
const inputTarea = document.getElementById('input-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');
const numeroTareas = document.getElementById('numero-tareas');
const totalTareasElement = document.getElementById('total-tareas');
const completadasTareasElement = document.getElementById('completadas-tareas');

// Elementos de filtros
const btnTodas = document.getElementById('btn-todas');
const btnPendientes = document.getElementById('btn-pendientes');
const btnCompletadas = document.getElementById('btn-completadas');

let filtroActual = 'todas';
let tareaEditando = null;

// Cargar tareas del localStorage al iniciar
cargarTareas();

// Event Listeners
btnAgregar.addEventListener('click', agregarTarea);
inputTarea.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});

// Event Listeners para filtros
btnTodas.addEventListener('click', () => cambiarFiltro('todas'));
btnPendientes.addEventListener('click', () => cambiarFiltro('pendientes'));
btnCompletadas.addEventListener('click', () => cambiarFiltro('completadas'));

// Delegación de eventos para la lista
listaTareas.addEventListener('click', manejarClickTarea);
listaTareas.addEventListener('dragstart', manejarDragStart);
listaTareas.addEventListener('dragover', manejarDragOver);
listaTareas.addEventListener('drop', manejarDrop);
listaTareas.addEventListener('dragend', manejarDragEnd);

// ========== FUNCIONALIDADES ==========

// 1. Agregar tarea
function agregarTarea() {
    const textoTarea = inputTarea.value.trim();
    
    if (textoTarea === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    const tarea = {
        id: Date.now(),
        texto: textoTarea,
        completada: false,
        fecha: new Date().toISOString()
    };
    
    crearElementoTarea(tarea);
    inputTarea.value = '';
    guardarTareas();
    actualizarContadores();
    aplicarFiltro();
}

// 2. Crear elemento de tarea en el DOM
function crearElementoTarea(tarea) {
    const li = document.createElement('li');
    li.className = `tarea-item ${tarea.completada ? 'completada' : ''}`;
    li.draggable = true;
    li.dataset.id = tarea.id;
    
    li.innerHTML = `
        <input type="checkbox" class="checkbox-tarea" ${tarea.completada ? 'checked' : ''}>
        <span class="texto-tarea">${tarea.texto}</span>
        <div class="botones-accion">
            <button class="btn-editar">✏️</button>
            <button class="btn-eliminar">🗑️</button>
        </div>
    `;
    
    // Animación de entrada
    li.style.opacity = '0';
    li.style.transform = 'translateX(-20px)';
    
    listaTareas.appendChild(li);
    
    setTimeout(() => {
        li.style.transition = 'all 0.3s';
        li.style.opacity = '1';
        li.style.transform = 'translateX(0)';
    }, 10);
}

// 3. Manejar clicks en las tareas
function manejarClickTarea(evento) {
    const elemento = evento.target;
    const tareaItem = elemento.closest('.tarea-item');
    
    if (!tareaItem) return;
    
    const id = parseInt(tareaItem.dataset.id);
    
    if (elemento.classList.contains('btn-eliminar')) {
        eliminarTarea(tareaItem, id);
    } 
    else if (elemento.classList.contains('btn-editar')) {
        editarTarea(tareaItem, id);
    }
    else if (elemento.classList.contains('checkbox-tarea')) {
        toggleCompletada(tareaItem, id, elemento.checked);
    }
}

// 4. Marcar como completada
function toggleCompletada(tareaItem, id, completada) {
    const tareas = obtenerTareas();
    const tareaIndex = tareas.findIndex(t => t.id === id);
    
    if (tareaIndex !== -1) {
        tareas[tareaIndex].completada = completada;
        tareaItem.classList.toggle('completada', completada);
        guardarTareas();
        actualizarContadores();
        aplicarFiltro();
    }
}

// 5. Editar tarea
function editarTarea(tareaItem, id) {
    if (tareaEditando) return;
    
    const textoElement = tareaItem.querySelector('.texto-tarea');
    const textoOriginal = textoElement.textContent;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input-edicion';
    input.value = textoOriginal;
    
    textoElement.replaceWith(input);
    input.focus();
    input.select();
    
    tareaEditando = { elemento: tareaItem, id, input, textoOriginal };
    
    // Guardar al presionar Enter
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            guardarEdicion();
        }
    });
    
    // Cancelar al presionar Escape
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cancelarEdicion();
        }
    });
    
    // Guardar al perder el foco
    input.addEventListener('blur', guardarEdicion);
}

function guardarEdicion() {
    if (!tareaEditando) return;
    
    const { elemento, id, input, textoOriginal } = tareaEditando;
    const nuevoTexto = input.value.trim();
    
    if (nuevoTexto && nuevoTexto !== textoOriginal) {
        const tareas = obtenerTareas();
        const tareaIndex = tareas.findIndex(t => t.id === id);
        
        if (tareaIndex !== -1) {
            tareas[tareaIndex].texto = nuevoTexto;
            guardarTareas();
        }
    }
    
    finalizarEdicion(nuevoTexto || textoOriginal);
}

function cancelarEdicion() {
    if (!tareaEditando) return;
    finalizarEdicion(tareaEditando.textoOriginal);
}

function finalizarEdicion(texto) {
    const { elemento, input } = tareaEditando;
    
    const textoElement = document.createElement('span');
    textoElement.className = 'texto-tarea';
    textoElement.textContent = texto;
    
    input.replaceWith(textoElement);
    tareaEditando = null;
}

// 6. Eliminar tarea
function eliminarTarea(tareaItem, id) {
    // Animación de salida
    tareaItem.style.transition = 'all 0.3s';
    tareaItem.style.opacity = '0';
    tareaItem.style.transform = 'translateX(100px)';
    
    setTimeout(() => {
        tareaItem.remove();
        const tareas = obtenerTareas().filter(t => t.id !== id);
        localStorage.setItem('tareas', JSON.stringify(tareas));
        actualizarContadores();
    }, 300);
}

// 7. Funciones de filtrado
function cambiarFiltro(nuevoFiltro) {
    filtroActual = nuevoFiltro;
    
    // Actualizar botones activos
    [btnTodas, btnPendientes, btnCompletadas].forEach(btn => 
        btn.classList.remove('activo')
    );
    
    document.getElementById(`btn-${nuevoFiltro}`).classList.add('activo');
    
    aplicarFiltro();
}

function aplicarFiltro() {
    const tareasItems = listaTareas.querySelectorAll('.tarea-item');
    
    tareasItems.forEach(item => {
        const estaCompletada = item.classList.contains('completada');
        
        switch(filtroActual) {
            case 'todas':
                item.style.display = 'flex';
                break;
            case 'pendientes':
                item.style.display = estaCompletada ? 'none' : 'flex';
                break;
            case 'completadas':
                item.style.display = estaCompletada ? 'flex' : 'none';
                break;
        }
    });
}

// 8. Funciones de arrastre (Drag & Drop)
function manejarDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.id);
    setTimeout(() => {
        e.target.classList.add('arrastrando');
    }, 0);
}

function manejarDragOver(e) {
    e.preventDefault();
    const elemento = e.target.closest('.tarea-item');
    if (elemento) {
        elemento.classList.add('sobre');
    }
}

function manejarDrop(e) {
    e.preventDefault();
    const idArrastrado = e.dataTransfer.getData('text/plain');
    const elementoObjetivo = e.target.closest('.tarea-item');
    
    if (elementoObjetivo && idArrastrado !== elementoObjetivo.dataset.id) {
        reorganizarTareas(parseInt(idArrastrado), parseInt(elementoObjetivo.dataset.id));
    }
    
    // Limpiar clases
    listaTareas.querySelectorAll('.tarea-item').forEach(item => {
        item.classList.remove('sobre');
    });
}

function manejarDragEnd(e) {
    e.target.classList.remove('arrastrando');
    listaTareas.querySelectorAll('.tarea-item').forEach(item => {
        item.classList.remove('sobre');
    });
}

function reorganizarTareas(idOrigen, idDestino) {
    const tareas = obtenerTareas();
    const indexOrigen = tareas.findIndex(t => t.id === idOrigen);
    const indexDestino = tareas.findIndex(t => t.id === idDestino);
    
    if (indexOrigen !== -1 && indexDestino !== -1) {
        const [tareaMovida] = tareas.splice(indexOrigen, 1);
        tareas.splice(indexDestino, 0, tareaMovida);
        
        guardarTareas();
        renderizarTareas();
    }
}

// 9. LocalStorage
function guardarTareas() {
    const tareas = obtenerTareasDelDOM();
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

function cargarTareas() {
    const tareasGuardadas = localStorage.getItem('tareas');
    if (tareasGuardadas) {
        const tareas = JSON.parse(tareasGuardadas);
        tareas.forEach(tarea => crearElementoTarea(tarea));
        actualizarContadores();
        aplicarFiltro();
    }
}

function obtenerTareas() {
    const tareasGuardadas = localStorage.getItem('tareas');
    return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
}

function obtenerTareasDelDOM() {
    const tareasItems = listaTareas.querySelectorAll('.tarea-item');
    return Array.from(tareasItems).map(item => {
        return {
            id: parseInt(item.dataset.id),
            texto: item.querySelector('.texto-tarea').textContent,
            completada: item.classList.contains('completada')
        };
    });
}

// 10. Renderizar tareas desde localStorage
function renderizarTareas() {
    listaTareas.innerHTML = '';
    const tareas = obtenerTareas();
    tareas.forEach(tarea => crearElementoTarea(tarea));
    aplicarFiltro();
}

// 11. Actualizar contadores
function actualizarContadores() {
    const tareas = obtenerTareasDelDOM();
    const total = tareas.length;
    const completadas = tareas.filter(t => t.completada).length;
    const pendientes = total - completadas;
    
    numeroTareas.textContent = pendientes;
    totalTareasElement.textContent = total;
    completadasTareasElement.textContent = completadas;
}