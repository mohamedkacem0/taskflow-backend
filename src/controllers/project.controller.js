const Project = require('../models/project.model');

// Crear proyecto
const createProject = async (req, res) => {
  try {
    const { name } = req.body;
    const project = await Project.create({
      name,
      userId: req.user.id, // viene del token, gracias al middleware
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear proyecto' });
  }
};

// Listar proyectos del usuario logueado
const getProjects = async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: { userId: req.user.id },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener proyectos' });
  }
};

// Borrar proyecto
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findOne({
      where: { id, userId: req.user.id },
    });
    if (!project) {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }
    await project.destroy();
    res.json({ message: 'Proyecto eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar proyecto' });
  }
};

module.exports = { createProject, getProjects, deleteProject };