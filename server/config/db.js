const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
const path = require('path');

const host = process.env.DB_HOST || '127.0.0.1';
const port = process.env.DB_PORT || 3306;
const user = process.env.DB_USER || 'root';
const password = process.env.DB_PASSWORD || '';
const database = process.env.DB_NAME || 'job_tracker_db';

let sequelize;
let isMysqlAvailable = false;

const checkMysqlPortSync = () => {
  const { execSync } = require('child_process');
  try {
    const code = `const s = require("net").connect(${port}, "${host}", () => process.exit(0)); s.on("error", () => process.exit(1)); setTimeout(() => process.exit(1), 400);`;
    execSync(`node -e "${code}"`, { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
};

isMysqlAvailable = checkMysqlPortSync();

if (isMysqlAvailable) {
  console.log(`🔌 MySQL port ${port} detected. Initializing MySQL database adapter...`);
  sequelize = new Sequelize(database, user, password, {
    host,
    port,
    dialect: 'mysql',
    logging: false,
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
  });
} else {
  console.log(`ℹ️ MySQL port ${port} unavailable. Auto-connecting to SQLite database (database.sqlite)...`);
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'),
    logging: false
  });
}

const connectDB = async () => {
  try {
    if (isMysqlAvailable) {
      const connection = await mysql.createConnection({ host, port, user, password });
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
      await connection.end();
      await sequelize.authenticate();
      console.log(`✅ MySQL Connected to database '${database}' at ${host}:${port}`);
      await sequelize.sync({ alter: true });
      console.log('✅ MySQL Models synchronized successfully');
    } else {
      await sequelize.authenticate();
      console.log('✅ SQLite Database Connected successfully');
      await sequelize.sync();
      console.log('✅ SQLite Models synchronized successfully');
    }
  } catch (error) {
    console.error(`⚠️ DB Connection Error: ${error.message}`);
  }
};

module.exports = { sequelize, connectDB };
