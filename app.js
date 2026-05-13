const express = require('express');
const mysql = require('mysql2');

const app = express();

const db = mysql.createConnection({
    host: 'mysql',
    user: 'root',
    password: 'rootpass',
    database: 'myapp_base'
});

setTimeout(() => {

    db.connect((err) => {

        if (err) {
            console.log('Eroare DB');
            console.log(err);
        } else {

            console.log('Conectat la MySQL');

            db.query(`
                CREATE TABLE IF NOT EXISTS mesaje (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    text_mesaj VARCHAR(255)
                )
            `);

            db.query(`
                INSERT INTO mesaje (text_mesaj)
                VALUES ('Salut din baza de date Docker MySQL!')
            `);

        }

    });

}, 10000);

app.get('/', (req, res) => {

    db.query('SELECT * FROM mesaje', (err, results) => {

        if (err) {
            res.send('Eroare la citirea datelor');
        } else {

            let text = '<h1>Date din MySQL:</h1>';

            results.forEach(row => {
                text += `<p>${row.text_mesaj}</p>`;
            });

            res.send(text);
        }

    });

});

app.listen(3000, () => {
    console.log('Server pornit pe port 3000');
});