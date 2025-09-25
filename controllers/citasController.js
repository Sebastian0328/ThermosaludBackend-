const sql = require('mssql');
const dbConfig = require('../config/dbConfig');

// Obtener todas las citas
exports.getAllCitas = async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);  // Usar la configuración para conectar a la base de datos
    const result = await pool.request().query('SELECT * FROM Citas');
    res.json(result.recordset);  // Responder con los registros de la tabla Citas
  } catch (err) {
    console.error('Error al obtener citas:', err.stack);
    res.status(500).json({message:'Error al obtener las citas'});
  }
};

// Obtener una cita por ID
exports.getCitaById = async (req, res) => {
  const { id } = req.params;
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM Citas WHERE id_cita = @id');  // Verifica que 'id_cita' sea el nombre correcto de la columna

    if (result.recordset.length > 0) {
      res.json(result.recordset[0]);
    } else {
      res.status(404).send('Cita no encontrada');
    }
  } catch (err) {
    console.error('Error al obtener la cita:', err.stack);
    res.status(500).json({message:'Error al obtener la cita'});
  }
};

// Crear una nueva cita
exports.createCita = async (req, res) => {
  const {
    nombre_usuario = 'Sin nombre', // Valor por defecto para usuario
    apellido = 'Sin apellido',
    email = 'sin-email@example.com',
    telefono = '0000000000',
    fecha,
    hora,
    id_servicio = 'Servicio por definir', // Valor por defecto para servicio
    estado = 'Pendiente' // Valor por defecto para el estado de la cita
  } = req.body;

  const fechaHora = `${fecha} ${hora}`;

  try {
    const pool = await sql.connect(dbConfig);

    const result = await pool.request()
      .input('nombre_usuario', sql.VarChar, nombre_usuario)
      .input('apellido', sql.VarChar, apellido)
      .input('email', sql.VarChar, email)
      .input('telefono', sql.VarChar, telefono)
      .query('INSERT INTO usuarios (nombre_usuario, apellido, email, telefono) OUTPUT INSERTED.id_usuario VALUES (@nombre_usuario, @apellido, @email, @telefono)');

    const id_usuario = result.recordset[0].id_usuario;

    await pool.request()
      .input('id_usuario', sql.Int, id_usuario)
      .input('fecha_hora', sql.DateTime, fechaHora)
      .input('id_servicio', sql.VarChar, id_servicio)
      .input('estado', sql.VarChar, estado)
      .query('INSERT INTO Citas (id_usuario, fecha_hora, id_servicio, estado) VALUES (@id_usuario, @fecha_hora, @id_servicio, @estado)');

    res.json({ message: 'Cita creada con éxito' });
  } catch (err) {
    console.error('Error al crear la cita:', err);
    res.status(500).json({ message: 'Error al crear la cita' });
  }
};


// Actualizar una cita por ID
exports.updateCita = async (req, res) => {
  const { id } = req.params;
  const { id_usuario, fecha, hora, servicio } = req.body;

  // Combinar fecha y hora en un solo campo
  const fechaHora = `${fecha} ${hora}`;

  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('id_usuario', sql.Int, id_usuario)  // Asegúrate de usar el id del usuario
      .input('fecha_hora', sql.DateTime, fechaHora)
      .input('servicio', sql.VarChar, servicio)
      .query('UPDATE Citas SET id_usuario = @id_usuario, fecha_hora = @fecha_hora, id_servicio = @servicio WHERE id_cita = @id');

    if (result.rowsAffected[0] > 0) {
      res.json({message:'Cita actualizada con éxito'});
    } else {
      res.status(404).json({message:'Cita no encontrada'});
    }
  } catch (err) {
    console.error('Error al actualizar la cita:', err.stack);
    res.status(500).json({message:'Error al actualizar la cita'});
  }
};

// Eliminar una cita por ID
exports.deleteCita = async (req, res) => {
  const { id } = req.params;
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM Citas WHERE id_cita = @id');

    if (result.rowsAffected[0] > 0) {
      res.json({message:'Cita eliminada con éxito'});
    } else {
      res.status(404).json({message:'Cita no encontrada'});
    }
  } catch (err) {
    console.error('Error al eliminar la cita:', err.stack);
    res.status(500).json({message:'Error al eliminar la cita'});
  }
};

// Obtener todos los usuarios
exports.getAllUsuarios = async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query('SELECT * FROM usuarios'); // Asegúrate de que 'usuarios' sea el nombre correcto de tu tabla
    res.json(result.recordset);
  } catch (err) {
    console.error('Error al obtener usuarios:', err.stack);
    res.status(500).json({ message: 'Error al obtener los usuarios' });
  }
};

