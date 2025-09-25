const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sql = require('mssql');
const citasRoutes = require('./routes/citasRoutes');  // Importar las rutas de citas
const dbConfig = require('./config/dbConfig');  // Importar la configuración de la base de datos

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Verificar conexión a la base de datos al iniciar el servidor
sql.connect(dbConfig).then(() => {
  console.log('Conectado a Microsoft SQL Server.');
}).catch((err) => {
  console.error('Error conectando a SQL Server:', err);
});

// Usar las rutas de citas
app.use('/api/citas', citasRoutes);

app.use((req, res, next) => {
    console.log(`Recibida solicitud en la ruta: ${req.method} ${req.url}`);
    next();
  });
 


// Ruta básica para verificar que el servidor funciona
app.get('/', (req, res) => {
  res.send('Servidor backend con Microsoft SQL Server funcionando correctamente');
});

// Levantar el servidor en el puerto 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
