const express = require('express');
const mysql = require('mysql2');

const app = express();

const db = mysql.createConnection({
    host: 'mysql',
    user: 'root',
    password: 'rootpass',
    database: 'myapp_base'
});

db.connect((err) => {
    if(err){
        console.log('Eroare DB');
    } else {
        console.log('Conectat la MySQL');
    }
});

app.get('/', (req, res) => {
    res.send('Aplicatia functioneaza!');
});

app.listen(3000, () => {
    console.log('Server pornit pe port 3000');
});