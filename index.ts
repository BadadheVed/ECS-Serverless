import express from "express";
const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  return res.send({
    message: "Hello World",
    success: true,
  });
});

app.get("/sum", async (req, res) => {
  console.log("Sum route hitted");
  return res.send({
    message: "Sum route hitted",
    success: true,
  });
});

app.get("/hello", (req, res) => {
  res.json({
    messsage: "Hello endpoint hitted",
    success: true,
  });
});

app.get("/subtract", async (req, res) => {
  console.log("subtract route hitted");
  return res.send({
    message: "subtract route hitted",
    success: true,
  });
});
app.get("/cpu", async (req, res) => {
  for (let i = 0; i < 1000000000; i++) {
    Math.random();
  }
  res.json({ message: "CPU Heavy Task Done" });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Listening on the port ${PORT}`);
});
