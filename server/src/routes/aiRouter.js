const aiRouter = require("express").Router();
const AiController = require("../controllers/AiController");

aiRouter.post("/generate", AiController.generate);

module.exports = aiRouter;