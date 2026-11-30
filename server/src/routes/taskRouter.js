const taskRouter = require('express').Router();
const TaskController = require('../controllers/TaskController');
const verifyAccessToken = require('../middleware/verifyAccessToken');

taskRouter
  .get('/', TaskController.getAll)
  .get('/:id', TaskController.getTaskById)
  .post('/', verifyAccessToken, TaskController.createTask)
  .put('/:id', TaskController.updateTask)
  .delete('/:id', verifyAccessToken, TaskController.deleteTask);

module.exports = taskRouter;
