# IFCMensajes – Chat ultra‑liviano (modo offline)

## Descripción
Aplicación web de chat diseñada para funcionar en dispositivos **Android 4.4 y versiones anteriores**, sin ningún servidor ni conexión a internet. Los mensajes se guardan localmente en el navegador mediante **`localStorage`**.

- Sin dependencias externas (ni PHP, ni Tailwind, ni Google Fonts).
- CSS plano y minificado (~2 KB).
- Modo claro/oscuro con un solo botón (◐).
- Compatible con Android 2.2 + (cualquier navegador que implemente Web Storage API).

---

## Requisitos
- Navegador con soporte de **`localStorage`** (disponible en Android 2.2+ / iOS 4.3+ / Chrome 4+ / Firefox 3.5+ / IE8+).
- No se necesita servidor, PHP ni conexión a internet.

---

## Instalación
Simplemente abre el archivo `index.html` en tu dispositivo:

```bash
# Opción A: desde un servidor local (para pruebas)
python3 -m http.server 8000
# → abrir http://localhost:8000

# Opción B: directamente en el dispositivo
# Copia la carpeta al teléfono y abre index.html con el navegador.
```

En **GitHub Pages** (o cualquier hosting estático): sube la carpeta y abre la URL. No necesita PHP.

---

## Estructura de carpetas

```
/
├─ api/                 # (rama PHP) Backend PHP – NO se usa en esta rama
├─ assets/              # (opcional) imágenes o íconos futuros
├─ .git/                # Control de versiones
├─ .gitignore
├─ index.html           # UI + lógica cliente (localStorage)
├─ manifest.json        # PWA manifest (instalable en pantalla de inicio)
└─ README.md
```

> **Ramas del proyecto:**
> - `structure` → versión con backend PHP (`api/enviar.php`, `api/mensajes.php`).
> - `localStorage` → esta rama, versión 100 % offline con `localStorage`.

---

## Uso

1. Introduce tu nombre en el campo **"Tu nombre"**.
2. Escribe un mensaje y pulsa ► (o presiona **Enter**).
3. Los mensajes quedan guardados en el navegador aunque refresques la página.
4. El botón **◐** (arriba a la derecha) cambia entre modo claro y oscuro.

---

## Limitaciones de `localStorage`

| Limitación | Detalle |
|------------|---------|
| **Solo local** | Los mensajes solo existen en el dispositivo donde se escriben. Otros usuarios no los ven. |
| **Capacidad** | ~5 MB en navegadores modernos. En Android antiguo puede ser ≤ 2 MB. El chat limita el historial a los últimos **200 mensajes** para no superar el límite. |
| **Borrado** | Si el usuario limpia la caché del navegador, los mensajes se pierden. |
| **Sin sincronización** | No hay transmisión entre dispositivos. Si necesitas chat multiusuario real, usa la rama `structure` con PHP. |

---

## Personalización

- **Colores:** Edita las clases `.text-primary`, `.bubble-sent`, `.bubble-received` dentro del bloque `<style>` de `index.html`.
- **Modo oscuro:** Modifica los valores dentro del selector `.dark …`.
- **Límite de mensajes:** Cambia el valor `200` en la función `guardarMensaje()` dentro del `<script>`.

---

## Licencia
Código bajo licencia **MIT** – libre para uso, modificación y distribución.
