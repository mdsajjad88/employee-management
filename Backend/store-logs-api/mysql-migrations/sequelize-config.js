require('dotenv').config({ path: __dirname + '/../.env' });

const environment = process.env.NODE_ENV ? process.env.NODE_ENV : 'development';

const dbConfig = {
  username: process.env.MYSQL_USERNAME || 'root',
  password: process.env.MYSQL_PASSWORD || null,
  database: process.env.MYSQL_DATABASE || 'empmonitor',
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT) || 3307,
  dialect: 'mysql',
};

const configs = {
  development: dbConfig,
  test: dbConfig,
  production: dbConfig,
};

module.exports = configs[environment];
