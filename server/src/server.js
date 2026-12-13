import express from "express";
import path from "node:path";
import routes from "./routes.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
const clientDir = path.resolve(import.meta.dirname, "../../client");

app.use("/api", express.json(), routes);
app.use(express.static(clientDir));
app.use("/api", notFound);
app.use(errorHandler);

export default app;
