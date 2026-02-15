# ⚔️ RPG Hábitos — Tracker de Hábitos con Gamificación RPG

Una Progressive Web App (PWA) que convierte tus hábitos en misiones épicas de RPG.

## 🎮 Características

- **Sistema RPG completo**: Niveles 1-99, Rangos E→S (estilo Solo Leveling)
- **Estructura de 90 días**: Sagas → Misiones de 30 días → Tareas diarias/semanales
- **IA integrada**: Claude, ChatGPT, Gemini para generar misiones automáticamente
- **Sistema de grupo**: Invita a amigos/familia y compite en tiempo real
- **Notificaciones push**: Recordatorios matutinos y vespertinos
- **Biometría**: Login con huella digital
- **Google Sheets**: Sincronización en tiempo real
- **PWA**: Instálable en Android, iOS y navegadores Chromium
- **GitHub Pages**: 100% estático, sin servidor

---

## 🚀 Instalación en GitHub Pages

### Paso 1: Crear repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Haz clic en **"New repository"** (o **"Nuevo repositorio"**)
3. Ponle el nombre que quieras, por ejemplo: `rpg-habitos`
4. Marca **"Public"** (los repositorios privados requieren plan pago para Pages)
5. Haz clic en **"Create repository"**

### Paso 2: Subir los archivos

**Opción A (más fácil — sin instalar nada):**
1. En tu nuevo repositorio, haz clic en **"uploading an existing file"**
2. Arrastra todos los archivos de esta carpeta:
   - `index.html`
   - `manifest.json`
   - `sw.js`
3. Escribe un mensaje como "Subir RPG Hábitos" y haz clic en **"Commit changes"**

**Opción B (con Git):**
```bash
git init
git add .
git commit -m "RPG Hábitos inicial"
git remote add origin https://github.com/TU_USUARIO/rpg-habitos.git
git push -u origin main
```

### Paso 3: Activar GitHub Pages

1. En tu repositorio, ve a **Settings** → **Pages** (en la barra lateral izquierda)
2. En **"Source"**, selecciona **"Deploy from a branch"**
3. En **"Branch"**, selecciona **"main"** y carpeta **"/ (root)"**
4. Haz clic en **"Save"**
5. Espera 1-2 minutos y tu app estará en: `https://TU_USUARIO.github.io/rpg-habitos/`

---

## 📱 Instalar en el teléfono

### Android (Chrome):
1. Abre la URL en Chrome
2. Verás un banner "Agregar a pantalla de inicio" → toca **"Instalar"**
3. O usa el menú (⋮) → "Agregar a pantalla de inicio"

### iOS (Safari):
1. Abre la URL en Safari
2. Toca el botón de compartir (📤)
3. Selecciona **"Agregar a pantalla de inicio"**
4. Toca **"Agregar"**

---

## 🤖 Configurar la IA

Necesitas una API key de uno de estos proveedores:

### Claude (Anthropic) — Recomendado
1. Ve a [console.anthropic.com](https://console.anthropic.com)
2. Crea una cuenta y ve a **"API Keys"**
3. Crea una nueva key y cópiala
4. En la app: **Configuración** → **API Key** → pega tu key

### ChatGPT (OpenAI)
1. Ve a [platform.openai.com](https://platform.openai.com/api-keys)
2. Crea una cuenta y genera una API key
3. En la app: selecciona "ChatGPT" y pega tu key

### Gemini (Google)
1. Ve a [aistudio.google.com](https://aistudio.google.com/app/apikey)
2. Genera una API key gratuita
3. En la app: selecciona "Gemini" y pega tu key

---

## 📊 Configurar Google Sheets (Sincronización en tiempo real)

1. Abre [Google Sheets](https://sheets.google.com) y crea una nueva hoja
2. Ve a **Extensiones** → **Apps Script**
3. Borra el código existente y pega el contenido de `google-apps-script.js`
4. Cambia `TU_CLAVE_SECRETA_AQUI` por una contraseña de tu elección
5. Haz clic en **Implementar** → **Nueva implementación**
6. Tipo: **"Aplicación web"**
7. Ejecutar como: **"Yo"**
8. Quién tiene acceso: **"Cualquier persona"**
9. Copia el **ID de implementación** (empieza con `AKfycby...`)
10. En la app: **Configuración** → **Google Sheets** → pega el ID y tu clave secreta

---

## 👥 Sistema de Grupo

Para competir con amigos:

1. Ve a la pestaña **Grupo** en la app
2. Toca **"Compartir Invitación"** — esto genera un enlace único con tus stats
3. Envía el enlace a tu amigo/a
4. Cuando abran el enlace, tus stats se agregarán a su grupo automáticamente
5. Para sincronización en tiempo real, ambos deben configurar Google Sheets

---

## 🏆 Sistema de Niveles y Rangos

| Rango | Nivel | Descripción |
|-------|-------|-------------|
| E | 1-15 | Aventurero |
| D | 16-30 | Guerrero |
| C | 31-45 | Élite |
| B | 46-60 | Maestro |
| A | 61-75 | Héroe |
| S | 76-99 | Legendario |

---

## 📋 Estructura de las Misiones

```
SAGA (90 días)
├── Misión 1 — Mes 1: Fundación
│   ├── Tareas diarias (⚔ +50 XP c/u)
│   └── Retos semanales (🏆 +200 XP c/u)
├── Misión 2 — Mes 2: Consistencia
│   ├── Tareas diarias
│   └── Retos semanales
└── Misión 3 — Mes 3: Identidad
    ├── Tareas diarias
    └── Retos semanales
```

**Máximo 3 sagas activas simultáneamente:**
- 1 de Salud/Físico
- 1 de Mente/Conocimiento
- 1 de Vida/Orden o Emoción

---

## ⚠️ Nota sobre Notificaciones

Las notificaciones push funcionan cuando la app está instalada como PWA y el navegador está abierto. Para notificaciones cuando el teléfono está bloqueado, necesitarías un servidor backend (no compatible con GitHub Pages gratuito).

**Alternativa:** Configura alarmas en tu teléfono para las horas que elijas en la app.

---

## 🔒 Privacidad

- Todos tus datos se guardan **solo en tu dispositivo** (localStorage)
- Tu API key nunca sale de tu dispositivo
- Google Sheets sync es opcional y directo (sin intermediarios)
- El enlace de invitación solo contiene tus stats básicos (sin datos sensibles)

---

## 📝 Licencia

Uso personal. Siéntete libre de modificar para tu uso.
