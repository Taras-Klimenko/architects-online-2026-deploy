const apiRouter = require("express").Router();
const taskRouter = require("./taskRouter");
const authRouter = require("./authRouter");
const aiRouter = require("./aiRouter");
const formatResponse = require("../utils/formatResponse");

apiRouter.use("/tasks", taskRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/ai", aiRouter);

apiRouter.use((req, res) => {
  res.status(404).json(formatResponse(404, "Ресурс не найден"));
});

module.exports = apiRouter;
