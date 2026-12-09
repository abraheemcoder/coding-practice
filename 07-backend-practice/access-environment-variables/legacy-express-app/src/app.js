import express, { json } from "express";

const app = express();

app.use(json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Server is running successfully",
  });
});

export default app;
