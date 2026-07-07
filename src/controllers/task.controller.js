const Task = require('../models/task.model');

// Crear tarea
const createTask = async (req, res) => {
  try {
    const { title, description, projectId } = req.body;
    const task = await Task.create({
      title,
      description,
      projectId: projectId || null,
      userId: req.user.id,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
};

// Listar tareas del usuario (con filtro opcional por status o proyecto)
const getTasks = async (req, res) => {
  try {
    const { status, projectId } = req.query; // vienen como ?status=pending&projectId=1

    const where = { userId: req.user.id };
    if (status) where.status = status;
    if (projectId) where.projectId = projectId;

    const tasks = await Task.findAll({ where });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
};

// Actualizar tarea (título, descripción, estado)
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const task = await Task.findOne({ where: { id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    await task.update({ title, description, status });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
};

// Borrar tarea
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ where: { id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    await task.destroy();
    res.json({ message: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };