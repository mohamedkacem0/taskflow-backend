const Task = require('../models/task.model');
const Project = require('../models/project.model');


const VALID_STATUS = ['pending', 'completed'];

const isEmptyTitle = (title) => typeof title !== 'string' || !title.trim();

const createTask = async (req, res) => {
  try {
    const { title, description, projectId } = req.body || {};
    if (isEmptyTitle(title)) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    // a task can only be added to a project owned by the logged user
    if (projectId) {
      const project = await Project.findOne({
        where: { id: projectId, userId: req.user.id },
      });
      if (!project) {
        return res.status(404).json({ error: 'Proyecto no encontrado' });
      }
    }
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

// list tasks with optional filter
const getTasks = async (req, res) => {
  try {
    const { status, projectId } = req.query;// req.query contains values from the URL after the ? exemple: ?status=pending&projectId=1

    if (status && !VALID_STATUS.includes(status)) {
      return res.status(400).json({ error: 'Estado no válido' });
    }

    const where = { userId: req.user.id };
    if (status) where.status = status;
    if (projectId) where.projectId = projectId;

    // without an order, Postgres moves a task to the end after it is updated
    const tasks = await Task.findAll({ where, order: [['id', 'ASC']] });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
};


const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body || {};
    // only the fields that are sent get updated, so check only those
    if (title !== undefined && isEmptyTitle(title)) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    if (status !== undefined && !VALID_STATUS.includes(status)) {
      return res.status(400).json({ error: 'Estado no válido' });
    }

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