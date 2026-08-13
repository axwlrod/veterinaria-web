# Veterinaria · Sistema de Gestión de Clientes (versión web)

Reimplementación web del proyecto de consola `ClientesConsoleApp` (C#/.NET
+ SQL Server) y de la base de datos `Veterinaria`. Corre
100% en el navegador: una terminal simulada dentro de la página, con
el menú y los mismos flujos (listar, agregar, modificar,
eliminar) que el programa original.

## Archivos

```
veterinaria-web/
├── index.html   → estructura de la página y la terminal
├── style.css    → estética de terminal (tema ámbar tipo CRT)
├── app.js       → datos (seed desde wawa.sql) + lógica de los 4 CRUD
└── README.md    → este archivo
```





Eso implica dejar de ser una página estática y pasar a tener un
backend corriendo siempre (por ejemplo, ASP.NET Core como API +
SQL Server, alojados en un servicio como Azure App Service o un VPS).
No es gratis de forma indefinida y es bastante más trabajo de
configurar (cadena de conexión, firewall, migraciones, etc.). Si tu
curso lo pide así, cuéntame y armamos esa versión aparte.
