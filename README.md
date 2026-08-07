# IFCMensajes – Chat ultra‑liviano

## Descripción
Aplicación web de chat diseñada para funcionar en dispositivos Android 4.4 y versiones inferiores. Sin dependencias externas, con CSS plano minificado y modo claro/oscuro activable mediante un botón. Los mensajes se guardan en un archivo de texto plano mediante PHP.

## Requisitos
- Servidor PHP (5.6 + ) con permiso de escritura en la carpeta `api/`.
- Navegador que soporte **XMLHttpRequest** (cualquier navegador Android 4 +).

## Instalación rápida
```bash
# 1️⃣ Clonar o copiar el proyecto
git clone <repo‑url> ifc-mensajes && cd ifc-mensajes

# 2️⃣ Iniciar servidor de desarrollo (para pruebas locales)
php -S localhost:8000

# 3️⃣ Abrir en el navegador:
http://localhost:8000
```
En producción basta con subir la carpeta al servidor web con PHP habilitado.

## Estructura de carpetas
```
/home/guille/Escritorio/---
│
├─ api/                 # Backend PHP
│   ├─ enviar.php       # Guarda mensajes
│   └─ mensajes.php    # Lee el historial
├─ assets/              # (opcional) imágenes o íconos
├─ docs/                # Documentación (aquí README.md)
│   └─ README.md       # Este archivo
├─ .git/                # Control de versiones
├─ .gitignore          # Ignora logs, tmp, mensajes.txt, etc.
├─ index.html           # UI + lógica cliente
├─ manifest.json        # PWA manifest (instalable)
└─ README.md           # Resumen del proyecto (también en docs/)
```

## Uso
1. Introduce tu nombre en el campo **"Tu nombre"**.
2. Escribe el mensaje y pulsa el botón ► (envía).
3. Los mensajes aparecen como burbujas. El botón de tema (◐) cambia entre modo claro y oscuro.

## Personalización
- **Colores:** Edita las clases `.text-primary`, `.text-secondary`, `.bubble-sent`, `.bubble-received`, etc., dentro del bloque `<style>` de `index.html`.
- **Modo oscuro:** Modifica los valores dentro del selector `.dark …` en el mismo bloque CSS.
- **Persistencia:** Cada línea del archivo `api/mensajes.txt` tiene el formato `usuario|hh:mm|texto`. Puedes cambiar el separador o añadir más campos según necesites.

## Extensiones posibles
- Añadir autenticación opcional mediante cookies en PHP.
- Implementar **LocalStorage** para operar offline sin servidor.
- Comprimir `mensajes.txt` con `gzip` en el servidor para mejorar carga en 3 G.
- Incluir icono PWA de mayor resolución en `assets/` y referenciarlo en `manifest.json`.

## Licencia
Código bajo licencia MIT – libre para uso, modificación y distribución.
