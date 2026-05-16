require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000;


const productos = [
  { nombre: "Mesa", precio: 19 },
  { nombre: "Silla", precio: 9 },
  { nombre: "Lampara", precio: 25 },
  { nombre: "Escritorio", precio: 85 },
  { nombre: "Estantería", precio: 45 },
  { nombre: "Espejo", precio: 30 },
  { nombre: "Alfombra", precio: 50 },
  { nombre: "Armario", precio: 150 }
];

const servicios = [
  { nombre: "Reparacion", desc: "Arreglo de muebles" },
  { nombre: "Instalacion", desc: "Montaje a domicilio" },
  { nombre: "Mantenimiento", desc: "Limpieza y cuidado" },
  { nombre: "Diseño de Interiores", desc: "Asesoría para decorar espacios" },
  { nombre: "Transporte Premium", desc: "Envío con cuidado especial" },
  { nombre: "Restauración", desc: "Recuperación de muebles antiguos" }
];

app.set("view engine", "ejs")
app.set("views", __dirname + "/views");


app.use(express.static('public'));

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/productos', (req, res) => {
  res.render('productos', { productos })
});

app.get('/servicios', (req, res) => {
  res.render('servicios', { servicios })
})

app.get('/login', (req, res) => {
  res.render('login')
})

app.get('/signup', (req, res) => {
  res.render('signup')
})


app.listen(port, () => {
  console.log(`escuchando port :  ${port}`)
})