const TaskService = require('../services/TaskService');
const formatResponse = require('../utils/formatResponse');

class TaskController {
  static async viewAllTasks(req, res) {
    try {
      const tasks = await TaskService.getAllTasks();

      if (tasks.length === 0) {
        return res
          .status(200)
          .json(formatResponse(200, 'Задачи в БД отсутствуют', []));
      }

      return res.status(200).send(`
          <div style="width: 35vw; margin: 0 auto;">
          <form
        action="/api/tasks"
        style="display: flex; flex-direction: column; gap: 20px"
        method="POST"
      >
        <input type="text" name="title" />
        <input type="text" name="text" />
        <button type="submit">Отправить</button>
      </form>
            ${tasks
              .map(
                (task) => `
              <div style="text-align: center; padding: 10px; margin: 20px 0; border-radius: 10px; background-color: whitesmoke; box-shadow: 0px 2px 5px 2px rgba(0, 0, 0, 0.1);">
                <h3>${task.title}</h3>
                <p>${task.text}</p>
              </div>
              `,
              )
              .join('')
              .replace(',', '')}
          </div>
          
          `);
    } catch (error) {
      console.log(`===== TaskController.getAll =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }
  // получить все задачи
  static async getAll(req, res) {
    try {
      const tasks = await TaskService.getAllTasks();

      if (tasks.length === 0) {
        return res
          .status(200)
          .json(formatResponse(200, 'Задачи в БД отсутствуют', []));
      }

      return res
        .status(200)
        .json(formatResponse(200, 'Задачи получены', tasks));
    } catch (error) {
      console.log(`===== TaskController.getAll =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }
  // получить одну задачу по ID
  static async getTaskById(req, res) {
    const { id } = req.params;

    if (Number.isNaN(Number(id))) {
      return res.status(400).json(formatResponse(400, 'Неверный формат ID'));
    }

    try {
      const task = await TaskService.getTaskById(Number(id));

      if (!task) {
        return res.status(404).json(formatResponse(404, 'Задача не найдена'));
      }

      return res.status(200).json(formatResponse(200, 'Задача получена', task));
    } catch (error) {
      console.log(`===== TaskController.getTaskById =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // создать новую задачу
  static async createTask(req, res) {
    const { title, text } = req.body;
    const { user } = res.locals;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res
        .status(400)
        .json(formatResponse(400, 'Название задачи обязательно'));
    }

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res
        .status(400)
        .json(formatResponse(400, 'Описание задачи обязательно'));
    }

    try {
      const newTask = await TaskService.createTask({
        title,
        text,
        user_id: user.id,
      });

      return res
        .status(201)
        .json(formatResponse(201, 'Задача создана успешно', newTask));
    } catch (error) {
      console.log(`===== TaskController.createTask =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // обновить задачу
  static async updateTask(req, res) {
    const { title, text } = req.body;
    const { id } = req.params;

    if (Number.isNaN(Number(id))) {
      return res.status(400).json(formatResponse(400, 'Неверный формат ID'));
    }

    try {
      const updatedTask = await TaskService.updateTask(Number(id), {
        title,
        text,
      });

      if (!updatedTask) {
        return res
          .status(404)
          .json(formatResponse(404, 'Задача для обновления не найдена'));
      }

      return res
        .status(200)
        .json(formatResponse(200, 'Задача успешно обновлена', updatedTask));
    } catch (error) {
      console.log(`===== TaskController.updateTask =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }

  // удалить задачу
  static async deleteTask(req, res) {
    const { id } = req.params;
    const { user } = res.locals;

    if (Number.isNaN(Number(id))) {
      return res.status(400).json(formatResponse(400, 'Неверный формат ID'));
    }

    try {
      const deleted = await TaskService.deleteTask(Number(id), user.id);

      if (!deleted) {
        return res
          .status(404)
          .json(formatResponse(404, 'Задача для удаления не найдена'));
      }

      return res
        .status(200)
        .json(formatResponse(200, 'Задача успешно удалена'));
    } catch (error) {
      console.log(`===== TaskController.deleteTask =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, 'Внутренняя ошибка сервера'));
    }
  }
}

module.exports = TaskController;
