const oracledb = require('oracledb');
require('dotenv').config();

// Enable auto-commit by default
oracledb.autoCommit = true;

const dbConfig = {
  user: process.env.ORACLE_USER,
  password: process.env.ORACLE_PASSWORD,
  connectString: process.env.ORACLE_CONN_STR,
};

async function initialize() {
  await oracledb.createPool({
    user: dbConfig.user,
    password: dbConfig.password,
    connectString: dbConfig.connectString,
    poolMin: 2,
    poolMax: 10,
    poolIncrement: 2
  });
  console.log('Oracle Connection Pool started');
}

async function close() {
  await oracledb.getPool().close(10);
  console.log('Oracle Pool closed');
}

async function execute(sql, binds = [], options = {}) {
  let connection;
  try {
    connection = await oracledb.getConnection();
    // Default to object format for easier usage
    if (!options.outFormat) {
      options.outFormat = oracledb.OUT_FORMAT_OBJECT;
    }
    const result = await connection.execute(sql, binds, options);
    return result;
  } catch (err) {
    console.error('Oracle Execution Error:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

module.exports = {
  initialize,
  close,
  execute
};
