import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Server created & run successfully!",
  });
});

export default app;
