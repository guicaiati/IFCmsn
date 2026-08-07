<?php
$usuario = isset($_POST["usuario"]) ? $_POST["usuario"] : "Anónimo";
$mensaje = isset($_POST["mensaje"]) ? $_POST["mensaje"] : "";

// Limpiar los separadores para evitar inyección en el formato y HTML
$u_clean = htmlspecialchars(str_replace("|", "", $usuario));
$m_clean = htmlspecialchars(str_replace(array("\r", "\n", "|"), " ", $mensaje));

$hora = date("H:i");

if (trim($m_clean) != "") {
    // Formato: Usuario|Hora|Mensaje
    $linea = $u_clean . "|" . $hora . "|" . $m_clean . "\n";
    file_put_contents("mensajes.txt", $linea, FILE_APPEND);
}
?>
