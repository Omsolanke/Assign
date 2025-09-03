// lib/db.js
import mysql from "mysql2/promise";

export async function getConnection() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Omkar@9620",
    database: "school_db1"
  });
  return connection;
}