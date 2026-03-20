const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// conexión a PostgreSQL
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "seguridad_app",
  password: "123456",
  port: 5432,
});

// ✅ ENDPOINT: REGISTRAR USUARIO
app.post("/usuarios", async (req, res) => {
  try {
    const { nombre, ci, celular, email, foto_ci, selfie } = req.body;

    const result = await pool.query(
      `INSERT INTO usuarios (nombre, ci, celular, email, foto_ci, selfie)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [nombre, ci, celular, email, foto_ci, selfie]
    );

    res.json(result.rows[0]);

  } catch (error) {

  if (error.code === "23505") {
    return res.status(400).json({
      error: "El usuario con este CI ya está registrado"
    });
  }

  console.error("Error:", error);
  res.status(500).json({ error: "Error del servidor" });
  }
});

// servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});