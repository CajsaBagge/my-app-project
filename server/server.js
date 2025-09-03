import express from "express";
import Database from "better-sqlite3";

const app = express();
const port = 8000;

app.use(express.json());





app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});