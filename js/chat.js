// ─── ESTADO ─────────────────────────────────────────────────────────────────
var autoScrollActivo = true;
var ultimoTimestamp  = 0; // Para no redibujar si no hubo cambios
var modo = 'publico';     // 'publico' | 'privado'

window.addEventListener('scroll', function() {
    var dist = document.body.scrollHeight - (window.innerHeight + window.scrollY);
    autoScrollActivo = dist < 50;
});

// ─── SALAS: pública o privada entre dos usuarios ────────────────────────────
// Firebase no permite . $ # [ ] / en las claves; los reemplazamos.
function limpiarClave(s) {
    return s.trim().replace(/[.#$\[\]\/]/g, '_');
}

// Misma clave sin importar quién la arma (orden alfabético de los dos nombres)
function claveSala(u1, u2) {
    var a = limpiarClave(u1);
    var b = limpiarClave(u2);
    return [a, b].sort().join('__');
}

// Devuelve la ruta de Firebase de la sala actual, o null si falta el destinatario
function rutaActual() {
    if (modo === 'privado') {
        var miUsuario    = document.getElementById('username').value.trim() || 'Usuario';
        var destinatario = document.getElementById('destinatario').value.trim();
        if (!destinatario) return null;
        return '/mensajes/privados/' + claveSala(miUsuario, destinatario);
    }
    return '/mensajes/publico';
}

function actualizarEncabezado() {
    var titulo = document.getElementById('titulo-sala');
    if (modo === 'privado') {
        var destinatario = document.getElementById('destinatario').value.trim();
        titulo.textContent = destinatario ? ('Privado: ' + destinatario) : 'Elegí con quién chatear';
    } else {
        titulo.textContent = 'IFCMensajes';
    }
}

function cambiarModo() {
    modo = document.getElementById('modo').value;
    document.getElementById('destinatario').style.display = (modo === 'privado') ? '' : 'none';
    refrescarSala();
}

// Se llama cuando cambia el usuario, el destinatario o el modo de chat
function refrescarSala() {
    ultimoTimestamp = 0; // fuerza redibujado al entrar a la nueva sala
    document.getElementById('chat-container').innerHTML = 'Cargando...';
    actualizarEncabezado();
    cargar();
}
