const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'na03-sql.pebblehost.com',
    port: 3306,
    user: 'customer_1068746_Bots',
    password: 'HM5=5P29H8@9l+TlZIBCNmtV',
    database: 'customer_1068746_Bots',
});

connection.connect(error => {
    if (error) {
        console.error('Error conectando:', error);
    } else {
        console.log('Conexión exitosa a la base de datos');
    }
    connection.end();
});
