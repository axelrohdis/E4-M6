const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

// app.use(express.static("public"));

app.get("/", (req, res) => {
  // Leer archivo
  const data = fs.readFileSync("mensajes.json", "utf-8");

  // Convertir a array
  const mensajes = JSON.parse(data);

  // Generar HTML dinámico
  let listaMensajes = "<h2>Mensajes:</h2>";

  mensajes.forEach((m) => {
    listaMensajes += `
        <div>
          <strong>${m.usuario}</strong>
          <p>${m.mensaje}</p>
          <hr>
        </div>
      `;
  });

  // Leer el HTML base
  const htmlBase = fs.readFileSync(
    path.join(__dirname, "public", "index.html"),
    "utf-8"
  );

  // Insertar mensajes antes de cerrar body
  const htmlFinal = htmlBase.replace(
    '<div id="mensajes">',
    `<div id="mensajes">${listaMensajes}`
  );

  res.send(htmlFinal);
});

app.post("/nuevo-mensaje", (req, res) => {
  const nuevoMensaje = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje,
  };

  // Leer archivo actual
  const data = fs.readFileSync("mensajes.json", "utf-8");
  const mensajes = JSON.parse(data);

  // Agregar nuevo mensaje
  mensajes.push(nuevoMensaje);

  // Guardar archivo actualizado
  fs.writeFileSync("mensajes.json", JSON.stringify(mensajes, null, 2));

  // Redirigir al inicio
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
