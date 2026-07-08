const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const {
  createProject,
  getProjects,
  deleteProject,
} = require('../controllers/project.controller');

router.use(authMiddleware); // to use those routes use have to be logged in 

router.post('/', createProject);
router.get('/', getProjects);
router.delete('/:id', deleteProject);

module.exports = router;