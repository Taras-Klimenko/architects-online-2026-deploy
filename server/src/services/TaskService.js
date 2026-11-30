const { Task } = require('../db/models');

class TaskService {
  // получить все задачи
  static async getAllTasks() {
    const tasks = await Task.findAll();
    return tasks;
  }

  // получить задачу по ID
  static async getTaskById(id) {
    const task = await Task.findByPk(id);
    return task;
  }

  // создание задачи
  static async createTask(taskData) {
    const newTask = await Task.create(taskData);
    return newTask;
  }

  // обновление задачи
  static async updateTask(id, taskData) {
    const taskToUpdate = await Task.findByPk(id);

    if (!taskToUpdate) {
      return null;
    }

    const { title, text } = taskData;

    if (title) {
      taskToUpdate.title = title;
    }

    if (text) {
      taskToUpdate.text = text;
    }

    await taskToUpdate.save();

    return taskToUpdate;
  }

  // удаление задачи

  static async deleteTask(id, user_id) {
    const taskToDelete = await Task.findByPk(id);

    if (!taskToDelete) {
      return null;
    }
    // базовая проверка авторстова задачи
    if (taskToDelete.user_id !== user_id) {
      return null;
    }

    await taskToDelete.destroy();

    return true;
  }
}

module.exports = TaskService;
