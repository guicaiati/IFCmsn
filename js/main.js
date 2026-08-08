// ─── ARRANQUE ────────────────────────────────────────────────────────────────
cargar();
actualizarListaUsuarios();
setInterval(cargar, 5000);                // refresca mensajes cada 5 segundos
setInterval(actualizarListaUsuarios, 10000); // refresca sugerencias cada 10 segundos
