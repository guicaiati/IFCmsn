// ─── SUGERENCIAS: nombres vistos en el chat público ──────────────────────────
function actualizarListaUsuarios() {
    var ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function() {
        if (ajax.readyState !== 4 || ajax.status !== 200) return;
        var data;
        try { data = JSON.parse(ajax.responseText); } catch(e) { return; }
        if (!data) return;

        var miUsuario = document.getElementById('username').value.trim() || 'Usuario';
        var vistos    = {};
        var datalist  = document.getElementById('lista-usuarios');
        datalist.innerHTML = '';

        for (var key in data) {
            var u = data[key].usuario;
            if (!u || vistos[u] || u === miUsuario) continue;
            vistos[u] = true;
            var opt = document.createElement('option');
            opt.value = u;
            datalist.appendChild(opt);
        }
    };
    ajax.open('GET', FIREBASE_URL + '/mensajes/publico.json?orderBy="timestamp"&limitToLast=50', true);
    ajax.send();
}

// ─── CARGAR mensajes desde Firebase ─────────────────────────────────────────
function cargar() {
    var ruta = rutaActual();
    if (!ruta) {
        document.getElementById('chat-container').innerHTML = 'Escribí el nombre de la persona con la que querés chatear.';
        return;
    }

    // Pide los últimos 50 mensajes de la sala actual, ordenados por timestamp
    var url  = FIREBASE_URL + ruta + '.json?orderBy="timestamp"&limitToLast=50';
    var ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function() {
        if (ajax.readyState !== 4) return;
        if (ajax.status !== 200) {
            document.getElementById('chat-container').innerHTML = '&#9888; Error de conexión. Verificá que la URL de Firebase en js/config.js esté configurada correctamente.';
            return;
        }

        var data;
        try { data = JSON.parse(ajax.responseText); } catch(e) { return; }

        if (!data) {
            document.getElementById('chat-container').innerHTML = 'Sin mensajes';
            return;
        }

        // Firebase devuelve un objeto {key: {usuario, hora, texto, timestamp}}
        // Convertimos a array y ordenamos por timestamp
        var lista = [];
        for (var key in data) {
            if (data.hasOwnProperty(key)) {
                lista.push(data[key]);
            }
        }
        lista.sort(function(a, b) { return a.timestamp - b.timestamp; });

        // No redibujar si no hay mensajes nuevos
        var ultimo = lista.length > 0 ? lista[lista.length - 1].timestamp : 0;
        if (ultimo === ultimoTimestamp) return;
        ultimoTimestamp = ultimo;

        var miUsuario = document.getElementById('username').value.trim() || 'Usuario';
        var html      = '';

        for (var i = 0; i < lista.length; i++) {
            var r         = lista[i];
            var isMe      = (r.usuario === miUsuario);
            var type      = isMe ? 'bubble-sent' : 'bubble-received';
            var colorUser = isMe ? 'text-primary' : 'text-secondary';

            html += '<div class="msg-container clearfix">' +
                    '<div class="' + type + '">' +
                    '<div class="font-label ' + colorUser + ' mb-1">' +
                    (isMe ? '<img class="avatar" src="' + AVATAR_DEFAULT + '"> ' : '') +
                    r.usuario + ' <span class="font-time text-secondary" style="font-weight:normal;text-transform:none;margin-left:5px;">' + r.hora + '</span>' +
                    '</div>' +
                    '<div class="font-body text-on-surface">' + r.texto + '</div>' +
                    '</div></div>';
        }

        document.getElementById('chat-container').innerHTML = html || 'Sin mensajes';
        if (autoScrollActivo) window.scrollTo(0, document.body.scrollHeight);
    };
    ajax.open('GET', url, true);
    ajax.send();
}

// ─── ENVIAR mensaje a Firebase ───────────────────────────────────────────────
function enviar() {
    var ruta = rutaActual();
    if (!ruta) {
        alert('Escribí el nombre de la persona con la que querés chatear.');
        return;
    }

    var usuario = document.getElementById('username').value.trim() || 'Usuario';
    var texto   = document.getElementById('mensaje').value.trim();
    if (texto === '') return;

    var btn = document.getElementById('btn-enviar');
    btn.disabled = true;

    var now   = new Date();
    var horas = now.getHours()   < 10 ? '0' + now.getHours()   : '' + now.getHours();
    var mins  = now.getMinutes() < 10 ? '0' + now.getMinutes() : '' + now.getMinutes();

    var payload = JSON.stringify({
        usuario:   usuario,
        hora:      horas + ':' + mins,
        texto:     texto,
        timestamp: now.getTime() // número para poder ordenar
    });

    var ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function() {
        if (ajax.readyState !== 4) return;
        btn.disabled = false;
        if (ajax.status === 200) {
            document.getElementById('mensaje').value = '';
            autoScrollActivo = true;
            ultimoTimestamp  = 0; // fuerza redibujado
            cargar();
        } else {
            alert('Error al enviar. Verificá tu conexión.');
        }
    };
    // POST a Firebase crea un nodo con clave única automática
    ajax.open('POST', FIREBASE_URL + ruta + '.json', true);
    ajax.setRequestHeader('Content-Type', 'application/json');
    ajax.send(payload);
}
