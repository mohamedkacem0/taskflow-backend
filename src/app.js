const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const User = require('./models/user.model');
const Project = require('./models/project.model');
const Task = require('./models/task.model');
const authRoutes = require('./routes/auth.routes');
const projectRoutes = require('./routes/project.routes');
const taskRoutes = require('./routes/task.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando' });
});

app.use('/api/auth', authRoutes);

app.use('/api/projects', projectRoutes);

app.use('/api/tasks', taskRoutes);

const authMiddleware = require('./middlewares/auth.middleware');

app.get('/api/perfil', authMiddleware, (req, res) => {
  res.json({ message: 'Acceso autorizado', user: req.user });
});

const PORT = process.env.PORT || 4000;

// sync() only creates missing tables. { alter: true } added a new duplicate
// unique constraint on Users.email at every restart.
sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos:', error.message);
    process.exit(1);
  });