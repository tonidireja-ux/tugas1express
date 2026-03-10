import express from "express";

const app = express();
const port = 3000;

// Route Home
app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1><p>Selamat datang di Express Project</p>");
});

// Route AboutMe
app.get("/AboutMe", (req, res) => {
  res.send("<h1>About Me</h1><p>Nama: Toni Direja</p>");
});

// GET
app.get("/user/toni", (req, res) => {
  res.status(200).send("GET user toni");
});

// POST
app.post("/user/toni", (req, res) => {
  res.status(200).send("POST user toni");
});

// PUT
app.put("/user/toni", (req, res) => {
  res.status(200).send("PUT user toni");
});

// PATCH
app.patch("/user/toni", (req, res) => {
  res.status(200).send("PATCH user toni");
});

// DELETE
app.delete("/user/toni", (req, res) => {
  res.status(200).send("DELETE user toni");
});

// Menjalankan server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});