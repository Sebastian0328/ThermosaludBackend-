const dbConfig = {
    user: 'user_login',  // Usuario de SQL Server
    password: 'sebastian23', // Contraseña del usuario de SQL Server
    server: 'SEBASTIAN\\SQLEXPRESS', // Nombre del servidor e instancia
    database: 'thermosalud', // Nombre de la base de datos
    options: {
      encrypt: false, // Si no usas Azure, puedes dejarlo en false
      trustServerCertificate: true, // En true si no tienes un certificado SSL
      port: 1433, // El puerto predeterminado de SQL Server
      connectTimeout: 30000, // Tiempo de espera de conexión
      requestTimeout: 30000 // Tiempo de espera de las consultas
    }
  };
module.exports =dbConfig  