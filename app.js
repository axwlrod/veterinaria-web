/* =========================================================================
   Sistema de Gestión de Clientes — Veterinaria
   Reimplementación 100% en el navegador del proyecto de consola C#/.NET
   original (ClientesConsoleApp) + la base de datos SQL Server "Veterinaria".

   No hay backend ni SQL Server real: los datos viven en localStorage,
   sembrados con las mismas filas que traía wawa.sql. Los 5 flujos del
   menú (listar / agregar / modificar / eliminar / salir) replican el
   comportamiento del Program.cs original paso a paso.
   ========================================================================= */

const STORAGE_KEY = "veterinaria_clientes_v1";

const SEED_CLIENTES = [
  { codCli: 10001, apPaterno: "Castro", apMaterno: "Fernandez", nombres: "Rodolfo", sexo: "M", tipoDocu: "dni", nroDocu: "40302010", fechaNaci: "1980-07-21", dirCli: "jr. andahuaylas 1307", codDis: "L01", telefono: "999-888-777", correo: "castro@gmail.com" },
  { codCli: 10003, apPaterno: "Prieto", apMaterno: "Lugo", nombres: "Johendrick", sexo: "M", tipoDocu: "dni", nroDocu: "40001010", fechaNaci: "2010-12-12", dirCli: "jr. andahuaylas 1307", codDis: "L03", telefono: "998-888-727", correo: "prietolugo@gmail.com" },
  { codCli: 10004, apPaterno: "Tinco", apMaterno: "Obregon", nombres: "Deisler", sexo: "M", tipoDocu: "dni", nroDocu: "45001710", fechaNaci: "2000-10-01", dirCli: "jr. andahuaylas 1307", codDis: null, telefono: "948-888-727", correo: "deislertinco@gmail.com" },
  { codCli: 10006, apPaterno: "Ramos", apMaterno: "Castañeda", nombres: "Daniel", sexo: "M", tipoDocu: "dni", nroDocu: "8949834939", fechaNaci: "2000-10-06", dirCli: "Mz Z Andahuaylas", codDis: "L02", telefono: "939393933", correo: "ramos3@gmail.com" },
  { codCli: 10007, apPaterno: "Turquez", apMaterno: "Zapallal", nombres: "Luana", sexo: "F", tipoDocu: "dni", nroDocu: "46215758", fechaNaci: "2009-07-26", dirCli: "Condominio El bosque casa 408", codDis: "L03", telefono: "999-888-700", correo: "luanaromn27@gmail.com" },
  { codCli: 10009, apPaterno: "Alimaña", apMaterno: "Pabliños", nombres: "Pablo", sexo: "M", tipoDocu: "dni", nroDocu: "983883838", fechaNaci: "2000-10-02", dirCli: "Yerbatero 5505", codDis: "L36", telefono: "99399222", correo: "DJSJ@GMAIL.COM" },
];

/* ---------------------------- persistencia ---------------------------- */

function cargarClientes() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    guardarClientes(SEED_CLIENTES);
    return structuredClone(SEED_CLIENTES);
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("formato inválido");
    return parsed;
  } catch {
    guardarClientes(SEED_CLIENTES);
    return structuredClone(SEED_CLIENTES);
  }
}

function guardarClientes(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

let clientes = cargarClientes();

/* ------------------------------- salida -------------------------------- */

const outputEl = document.getElementById("output");
const inputEl = document.getElementById("cmdInput");
const promptLabel = document.getElementById("promptLabel");
const dbCountEl = document.getElementById("dbCount");
const screenEl = document.getElementById("screen");

function print(text = "", cls = "") {
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = text + "\n";
  outputEl.appendChild(span);
  screenEl.scrollTop = screenEl.scrollHeight;
}

function printBlank() { print(""); }

function updateBadge() {
  dbCountEl.textContent = clientes.length;
}

/* -------------------------- utilidades varias --------------------------- */

function padRight(value, len) {
  const str = String(value ?? "");
  return str.length >= len ? str.slice(0, len) : str + " ".repeat(len - str.length);
}

function esFechaValida(txt) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(txt)) return false;
  const d = new Date(txt + "T00:00:00");
  return !isNaN(d.getTime());
}

function siguienteCodigo() {
  const max = clientes.reduce((m, c) => Math.max(m, c.codCli), 10000);
  return max + 1;
}

function buscarPorCodigo(cod) {
  return clientes.find((c) => c.codCli === cod) || null;
}

/* ------------------------------ listar ---------------------------------- */

function listarClientes() {
  if (clientes.length === 0) {
    print("No hay clientes registrados.", "line-dim");
    return;
  }
  printBlank();
  print(`Total de clientes: ${clientes.length}`, "line-bright");
  printBlank();

  const w = { cod: 6, apPat: 14, apMat: 14, nom: 16, sexo: 5, tDoc: 8, nDoc: 12, fec: 12, dir: 22, dis: 8, tel: 13, cor: 25 };

  print(
    [
      padRight("Código", w.cod), padRight("Ap.Paterno", w.apPat), padRight("Ap.Materno", w.apMat),
      padRight("Nombres", w.nom), padRight("Sexo", w.sexo), padRight("TipoDoc", w.tDoc),
      padRight("NroDocu", w.nDoc), padRight("FechaNaci", w.fec), padRight("Dirección", w.dir),
      padRight("CodDis", w.dis), padRight("Teléfono", w.tel), padRight("Correo", w.cor),
    ].join(" "),
    "line-dim"
  );
  const total = Object.values(w).reduce((a, b) => a + b, 0) + 11;
  print("-".repeat(total), "line-dim");

  for (const c of clientes) {
    print(
      [
        padRight(c.codCli, w.cod), padRight(c.apPaterno, w.apPat), padRight(c.apMaterno, w.apMat),
        padRight(c.nombres, w.nom), padRight(c.sexo, w.sexo), padRight(c.tipoDocu, w.tDoc),
        padRight(c.nroDocu, w.nDoc), padRight(c.fechaNaci, w.fec), padRight(c.dirCli, w.dir),
        padRight(c.codDis, w.dis), padRight(c.telefono, w.tel), padRight(c.correo, w.cor),
      ].join(" ")
    );
  }
}

/* --------------------------- máquina de flujos --------------------------- */
/*
  Un flujo es una lista de pasos secuenciales, igual que las llamadas a
  Console.ReadLine() encadenadas del Program.cs original. Cada paso:
    prompt:  texto fijo o función (data) => texto (para prompts con el
             valor actual, como en "Modificar cliente")
    onInput: (valorEscrito, data) => true | false
             true  -> valor aceptado, avanza al siguiente paso
             false -> dato inválido, cancela el flujo y vuelve al menú
             (mismo comportamiento que los "return;" del código original)
  Al completar todos los pasos se llama onFinish(data).
*/

let flow = null; // { steps, index, data, onFinish, silent }

function mostrarMenu() {
  printBlank();
  print("===== MENÚ PRINCIPAL =====", "line-title");
  print("1. Listar clientes");
  print("2. Agregar nuevo cliente");
  print("3. Modificar cliente existente");
  print("4. Eliminar cliente");
  print("5. Salir");
  promptLabel.textContent = "Seleccione una opción >";
}

function esperarTecla(mensaje = "Presione Enter para continuar...") {
  printBlank();
  print(mensaje, "line-dim");
  promptLabel.textContent = "↵";
  flow = {
    steps: [{ prompt: "", onInput: () => true }],
    index: 0,
    data: {},
    onFinish: () => mostrarMenu(),
    silent: true,
  };
}

function iniciarFlujo(steps, onFinish) {
  flow = { steps, index: 0, data: {}, onFinish, silent: false };
  refrescarPrompt();
}

function refrescarPrompt() {
  const paso = flow.steps[flow.index];
  promptLabel.textContent = typeof paso.prompt === "function" ? paso.prompt(flow.data) : paso.prompt;
}

function manejarEntradaFlujo(valor) {
  const activo = flow;
  const paso = activo.steps[activo.index];
  if (!activo.silent) {
    const etiqueta = typeof paso.prompt === "function" ? paso.prompt(activo.data) : paso.prompt;
    print(`${etiqueta} ${valor}`, "line-dim");
  }

  const ok = paso.onInput(valor, activo.data);
  if (ok === false) {
    flow = null;
    esperarTecla();
    return;
  }

  activo.index++;
  if (activo.index >= activo.steps.length) {
    flow = null;
    activo.onFinish(activo.data);
    return;
  }
  refrescarPrompt();
}

/* ------------------------------- agregar --------------------------------- */

function flujoAgregar() {
  printBlank();
  print("--- AGREGAR NUEVO CLIENTE ---", "line-title");

  iniciarFlujo(
    [
      { prompt: "Apellido paterno:", onInput: (v, d) => { d.apPaterno = v.trim() || null; return true; } },
      { prompt: "Apellido materno:", onInput: (v, d) => { d.apMaterno = v.trim() || null; return true; } },
      {
        prompt: "Nombres:",
        onInput: (v, d) => {
          v = v.trim();
          if (!v) { print("El nombre es obligatorio.", "line-err"); return false; }
          d.nombres = v;
          return true;
        },
      },
      { prompt: "Sexo (M/F):", onInput: (v, d) => { d.sexo = v.trim().toUpperCase() || null; return true; } },
      { prompt: "Tipo de documento (dni/ce/etc):", onInput: (v, d) => { d.tipoDocu = v.trim() || null; return true; } },
      { prompt: "Número de documento:", onInput: (v, d) => { d.nroDocu = v.trim() || null; return true; } },
      {
        prompt: "Fecha de nacimiento (yyyy-MM-dd, opcional):",
        onInput: (v, d) => {
          v = v.trim();
          if (!v) { d.fechaNaci = null; return true; }
          if (!esFechaValida(v)) { print("Formato de fecha inválido.", "line-err"); return false; }
          d.fechaNaci = v;
          return true;
        },
      },
      { prompt: "Dirección:", onInput: (v, d) => { d.dirCli = v.trim() || null; return true; } },
      { prompt: "Código de distrito (ej. L02, opcional):", onInput: (v, d) => { d.codDis = v.trim().toUpperCase() || null; return true; } },
      { prompt: "Teléfono:", onInput: (v, d) => { d.telefono = v.trim() || null; return true; } },
      { prompt: "Correo (opcional):", onInput: (v, d) => { d.correo = v.trim() || null; return true; } },
    ],
    (d) => {
      d.codCli = siguienteCodigo();
      clientes.push(d);
      guardarClientes(clientes);
      updateBadge();
      print(`¡Cliente insertado correctamente! Código asignado: ${d.codCli}`, "line-ok");
      esperarTecla();
    }
  );
}

/* ------------------------------ modificar --------------------------------- */

function flujoModificar() {
  printBlank();
  print("--- MODIFICAR CLIENTE ---", "line-title");
  listarClientes();

  iniciarFlujo(
    [
      {
        prompt: "Ingrese el código del cliente a modificar:",
        onInput: (v, d) => {
          const cod = parseInt(v, 10);
          if (isNaN(cod)) { print("Código inválido.", "line-err"); return false; }
          const c = buscarPorCodigo(cod);
          if (!c) { print(`No existe un cliente con código ${cod}.`, "line-err"); return false; }
          d.edit = { ...c };

          printBlank();
          print("Datos actuales:", "line-dim");
          print(`Nombres: ${c.nombres}`);
          print(`Apellido paterno: ${c.apPaterno ?? "(sin especificar)"}`);
          print(`Apellido materno: ${c.apMaterno ?? "(sin especificar)"}`);
          print(`Sexo: ${c.sexo ?? "(sin especificar)"}`);
          print(`Tipo documento: ${c.tipoDocu ?? "(sin especificar)"}`);
          print(`Nro documento: ${c.nroDocu ?? "(sin especificar)"}`);
          print(`Fecha nacimiento: ${c.fechaNaci ?? "(sin especificar)"}`);
          print(`Dirección: ${c.dirCli ?? "(sin especificar)"}`);
          print(`Cod. distrito: ${c.codDis ?? "(sin especificar)"}`);
          print(`Teléfono: ${c.telefono ?? "(sin especificar)"}`);
          print(`Correo: ${c.correo ?? "(sin especificar)"}`);
          printBlank();
          print("Ingrese los nuevos datos (deje en blanco para conservar el valor actual):", "line-dim");
          return true;
        },
      },
      { prompt: (d) => `Apellido paterno (${d.edit.apPaterno ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.apPaterno = v; return true; } },
      { prompt: (d) => `Apellido materno (${d.edit.apMaterno ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.apMaterno = v; return true; } },
      { prompt: (d) => `Nombres (${d.edit.nombres ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.nombres = v; return true; } },
      { prompt: (d) => `Sexo (${d.edit.sexo ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.sexo = v.toUpperCase(); return true; } },
      { prompt: (d) => `Tipo documento (${d.edit.tipoDocu ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.tipoDocu = v; return true; } },
      { prompt: (d) => `Nro documento (${d.edit.nroDocu ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.nroDocu = v; return true; } },
      {
        prompt: (d) => `Fecha nacimiento yyyy-MM-dd (${d.edit.fechaNaci ?? ""}):`,
        onInput: (v, d) => {
          v = v.trim();
          if (!v) return true;
          if (!esFechaValida(v)) { print("Formato de fecha inválido.", "line-err"); return false; }
          d.edit.fechaNaci = v;
          return true;
        },
      },
      { prompt: (d) => `Dirección (${d.edit.dirCli ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.dirCli = v; return true; } },
      { prompt: (d) => `Cod. distrito (${d.edit.codDis ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.codDis = v.toUpperCase(); return true; } },
      { prompt: (d) => `Teléfono (${d.edit.telefono ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.telefono = v; return true; } },
      { prompt: (d) => `Correo (${d.edit.correo ?? ""}):`, onInput: (v, d) => { v = v.trim(); if (v) d.edit.correo = v; return true; } },
    ],
    (d) => {
      const idx = clientes.findIndex((c) => c.codCli === d.edit.codCli);
      if (idx === -1) {
        print("No se pudo actualizar (posiblemente el cliente fue eliminado mientras tanto).", "line-err");
      } else {
        clientes[idx] = d.edit;
        guardarClientes(clientes);
        updateBadge();
        print("Cliente actualizado correctamente.", "line-ok");
      }
      esperarTecla();
    }
  );
}

/* -------------------------------- eliminar --------------------------------- */

function flujoEliminar() {
  printBlank();
  print("--- ELIMINAR CLIENTE ---", "line-title");
  listarClientes();

  iniciarFlujo(
    [
      {
        prompt: "Ingrese el código del cliente a eliminar:",
        onInput: (v, d) => {
          const cod = parseInt(v, 10);
          if (isNaN(cod)) { print("Código inválido.", "line-err"); return false; }
          const c = buscarPorCodigo(cod);
          if (!c) { print(`No existe un cliente con código ${cod}.`, "line-err"); return false; }
          d.cliente = c;
          return true;
        },
      },
      {
        prompt: (d) => {
          const c = d.cliente;
          const nombreCompleto = `${c.nombres} ${c.apPaterno ?? ""} ${c.apMaterno ?? ""}`.replace(/\s+/g, " ").trim();
          return `¿Está seguro de eliminar a "${nombreCompleto}" (código ${c.codCli})? (S/N):`;
        },
        onInput: (v) => {
          if (v.trim().toUpperCase() !== "S") {
            print("Eliminación cancelada.", "line-dim");
            return false;
          }
          return true;
        },
      },
    ],
    (d) => {
      clientes = clientes.filter((c) => c.codCli !== d.cliente.codCli);
      guardarClientes(clientes);
      updateBadge();
      print("Cliente eliminado correctamente.", "line-ok");
      esperarTecla();
    }
  );
}

/* ------------------------------- menú principal --------------------------- */

function manejarOpcionMenu(opcion) {
  switch (opcion.trim()) {
    case "1":
      printBlank();
      listarClientes();
      esperarTecla();
      break;
    case "2":
      flujoAgregar();
      break;
    case "3":
      flujoModificar();
      break;
    case "4":
      flujoEliminar();
      break;
    case "5":
      printBlank();
      print("Saliendo del sistema...", "line-dim");
      print('(Recarga la página o usa "reiniciar datos de ejemplo" para volver a empezar.)', "line-dim");
      promptLabel.textContent = "";
      inputEl.disabled = true;
      flow = null;
      break;
    default:
      print("Opción no válida. Intente de nuevo.", "line-err");
      esperarTecla();
  }
}

/* --------------------------------- arranque -------------------------------- */

function iniciar() {
  print("=== SISTEMA DE GESTIÓN DE CLIENTES ===", "line-title");
  print("Veterinaria · reimplementación web del proyecto de consola original.", "line-dim");
  updateBadge();
  mostrarMenu();
}

inputEl.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const valor = inputEl.value;
  inputEl.value = "";

  if (flow) {
    manejarEntradaFlujo(valor);
  } else {
    print(`${promptLabel.textContent || ">"} ${valor}`, "line-dim");
    manejarOpcionMenu(valor);
  }
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Esto borra tus cambios locales y vuelve a los datos originales de wawa.sql. ¿Continuar?")) return;
  clientes = structuredClone(SEED_CLIENTES);
  guardarClientes(clientes);
  updateBadge();
  outputEl.innerHTML = "";
  flow = null;
  inputEl.disabled = false;
  iniciar();
});

screenEl.addEventListener("click", () => inputEl.focus());

iniciar();
inputEl.focus();
