const AiService = require('../services/AiService')
const formatResponse = require('../utils/formatResponse');

class AiController {
  static async generate(req, res) {
    const { title, text } = req.body;

    try {
      const result = await AiService.generateText({ title, text });

      if (!result) {
        return res
          .status(500)
          .json(formatResponse(500, "Ошибка при генерации текста"));
      }

      return res.status(200).json(formatResponse(200, "Ответ успешно сгенерирован", result));
    } catch (error) {
      console.log(`===== AiController.generate =====`);
      console.log(error);
      return res
        .status(500)
        .json(formatResponse(500, "Внутренняя ошибка сервера"));
    }
  }
}

module.exports = AiController;