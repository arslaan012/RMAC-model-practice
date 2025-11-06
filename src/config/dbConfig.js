const { Pool } = require('pg')
const dotenv = require('dotenv')


const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
});

pool.connect()
.then(()=> console.log('Connected'))
.catch(err => console.log('DB not connected', err))

module.exports = pool