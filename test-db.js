const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'na05-sql.pebblehost.com',
    port: 3306,
    user: 'customer_1131001_discord_bot',
    password: 'NTirSPjH^2SFtVuYwgk4BaB.',
    database: 'customer_1131001_discord_bot',
});

connection.connect(error => {
    if (error) {
        console.error('Error conectando:', error);
    } else {
        console.log('Conexión exitosa a la base de datos');
    }
    connection.end();
});
