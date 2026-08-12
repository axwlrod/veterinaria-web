# Veterinaria · Sistema de Gestión de Clientes (versión web)

Reimplementación web del proyecto de consola `ClientesConsoleApp` (C#/.NET
+ SQL Server) y de la base de datos `Veterinaria` (`wawa.sql`). Corre
100% en el navegador: una terminal simulada dentro de la página, con
el mismo menú y los mismos flujos (listar, agregar, modificar,
eliminar) que el programa original.

## ⚠️ Qué cambió respecto al original (léelo antes de entregar el proyecto)

El programa de consola original se conecta a **SQL Server con
Integrated Security** (`Server=localhost;Database=Veterinaria;...`).
Eso solo funciona en tu máquina/red, con SQL Server instalado. **No
existe un hosting gratuito que ejecute SQL Server + una app de
consola C# y la muestre en una página** — eso necesitaría un
servidor real (VPS, Azure, etc.), no una página estática.

Por eso esta versión:

- Recrea el **mismo menú, los mismos textos y el mismo flujo paso a
  paso** que tu `Program.cs` (listar / agregar / modificar / eliminar
  / salir), mostrado como una terminal dentro del navegador.
- Usa los **mismos datos** que tenías en `wawa.sql` (los clientes y
  distritos ya cargados), pero los guarda en el navegador
  (`localStorage`) en vez de en SQL Server.
- **No requiere backend, ni instalar nada, ni pagar hosting.** Es
  HTML + CSS + JS puro: se puede subir a GitHub Pages, Netlify o
  cualquier hosting estático y funciona tal cual.

Si tu entrega **exige que sea SQL Server real** (por ejemplo porque el
profesor va a revisar la base de datos), dímelo y armamos la opción 2
(abajo) con un backend real — pero esa ya no se sube "gratis y ya",
necesita un servidor encendido.

## Archivos

```
veterinaria-web/
├── index.html   → estructura de la página y la terminal
├── style.css    → estética de terminal (tema ámbar tipo CRT)
├── app.js       → datos (seed desde wawa.sql) + lógica de los 4 CRUD
└── README.md    → este archivo
```

## Probarlo en tu PC antes de subirlo

No necesitas nada instalado. Solo abre `index.html` haciendo doble
clic, o si prefieres verlo por `http://localhost`, con Python:

```bash
cd veterinaria-web
python -m http.server 8080
# abre http://localhost:8080
```

## Cómo subirlo (recomendado: GitHub Pages, gratis)

1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. Crea un repositorio nuevo, por ejemplo `veterinaria-web` (puede ser
   público).
3. Sube estos 4 archivos al repositorio. Puedes hacerlo sin usar la
   terminal:
   - Entra al repo → botón **"Add file" → "Upload files"** → arrastra
     `index.html`, `style.css`, `app.js`, `README.md` → **Commit
     changes**.
4. Ve a **Settings → Pages** (menú lateral del repo).
5. En "Build and deployment" → **Source: Deploy from a branch**.
6. **Branch: `main`**, carpeta **`/ (root)`** → **Save**.
7. Espera 1-2 minutos y GitHub te da la URL, algo como:
   `https://tu-usuario.github.io/veterinaria-web/`

Esa URL ya es tu página funcionando, pública y gratis.

### Alternativa aún más rápida: Netlify Drop (sin cuenta de GitHub)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta `veterinaria-web` completa a la página.
3. En segundos te da una URL pública (`algo.netlify.app`). Puedes
   crear cuenta gratis si quieres conservarla y editarla después.

Ambas opciones son gratuitas, no requieren tarjeta ni servidor propio.

## Si de verdad necesitas SQL Server real detrás (opción 2)

Eso implica dejar de ser una página estática y pasar a tener un
backend corriendo siempre (por ejemplo, ASP.NET Core como API +
SQL Server, alojados en un servicio como Azure App Service o un VPS).
No es gratis de forma indefinida y es bastante más trabajo de
configurar (cadena de conexión, firewall, migraciones, etc.). Si tu
curso lo pide así, cuéntame y armamos esa versión aparte.
