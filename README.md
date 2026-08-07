# IFCMensajes – Chat con Firebase (GitHub Pages ready)

## Descripción
Aplicación web de chat ultra‑liviana, compatible con **Android 4.4 y versiones anteriores**.  
Los mensajes viajan a través de **Firebase Realtime Database** usando `XMLHttpRequest` puro, sin ningún SDK ni librería externa.

- ✅ Funciona en **GitHub Pages** (100 % estático)
- ✅ Compatible con Android 4.4 / Chrome 30+ / Firefox 3.5+ / IE8+
- ✅ Sin PHP ni servidor propio
- ✅ Chat **multiusuario real** (todos ven los mensajes en tiempo real, cada 5 segundos)
- ✅ Modo claro/oscuro
- ✅ Peso total: < 6 KB

---

## Requisitos
- Una cuenta de Google para crear el proyecto Firebase (gratuita).
- Un repositorio en GitHub para publicar en GitHub Pages.

---

## Paso 1 – Crear el proyecto Firebase

1. Ir a [https://console.firebase.google.com](https://console.firebase.google.com).
2. Hacer clic en **"Agregar proyecto"** → darle un nombre (ej: `ifc-mensajes`) → continuar.
3. En el panel izquierdo ir a **Build → Realtime Database**.
4. Hacer clic en **"Crear base de datos"**.
5. Elegir **modo de prueba** (permite lectura y escritura sin autenticación por 30 días).
6. Copiar la **URL de la base de datos**, que tiene este formato:
   ```
   https://ifc-mensajes-default-rtdb.firebaseio.com
   ```

> ⚠️ **Modo de prueba** permite acceso público. Para producción, configurar las reglas de Firebase para requerir autenticación.

---

## Paso 2 – Configurar el proyecto

Abrí `index.html` y buscá esta línea (arriba en el bloque `<script>`):

```js
var FIREBASE_URL = "https://TU-PROYECTO-ID-default-rtdb.firebaseio.com";
```

Reemplazá con tu URL real:

```js
var FIREBASE_URL = "https://ifc-mensajes-default-rtdb.firebaseio.com";
```

---

## Paso 3 – Publicar en GitHub Pages

```bash
# 1️⃣ Crear repositorio en GitHub y conectarlo
git remote add origin https://github.com/TU-USUARIO/ifc-mensajes.git

# 2️⃣ Subir la rama firebase
git push -u origin firebase

# 3️⃣ En GitHub → Settings → Pages → Branch: firebase → /root → Save

# 4️⃣ Acceder a:
https://TU-USUARIO.github.io/ifc-mensajes/
```

---

## Estructura de archivos

```
/
├─ index.html       ← UI + lógica (XMLHttpRequest → Firebase REST API)
├─ manifest.json    ← PWA (instalable en pantalla de inicio)
└─ README.md
```

---

## Cómo funciona el chat

```
📱 Teléfono A                ☁️ Firebase (gratis)           📱 Teléfono B
┌─────────────┐  POST JSON  ┌──────────────────────┐  GET JSON  ┌─────────────┐
│ index.html  │ ──────────► │  Realtime Database   │ ◄───────── │ index.html  │
│  (GitHub    │             │  /mensajes.json      │            │  (GitHub    │
│   Pages)    │ ◄────────── │                      │ ──────────►│   Pages)    │
└─────────────┘  respuesta  └──────────────────────┘  mensajes  └─────────────┘
                    Polling cada 5 segundos (XMLHttpRequest)
```

---

## Ramas del proyecto

| Rama | Descripción |
|------|-------------|
| `structure` | Versión con backend PHP (`api/enviar.php`). Necesita servidor. |
| `localStorage` | Versión offline local. Sin comunicación entre dispositivos. |
| `firebase` ← **esta** | Versión con Firebase. Multiusuario real, GitHub Pages ready. |

---

## Límites gratuitos de Firebase

| Recurso | Límite gratuito |
|---------|----------------|
| Almacenamiento | 1 GB |
| Transferencia | 10 GB / mes |
| Conexiones simultáneas | 100 |

Más que suficiente para un chat interno de equipo pequeño.

---

## Licencia
Código bajo licencia **MIT** – libre para uso, modificación y distribución.
