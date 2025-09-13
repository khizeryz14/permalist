import express from "express";
import bodyParser from "body-parser";
import pg from "pg"

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


const db = new pg.Client({
user: "postgres",
host: "localhost",
database: "permalist",
password: "admin",
port: 5432
});

db.connect();

// let items = [
//   { id: 1, title: "Buy milk" },
//   { id: 2, title: "Finish homework" },
// ];

app.get("/", async (req, res) => {
  const response = await db.query("SELECT * from items ORDER BY id ASC")
  const items = response.rows
  console.log(items)
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
});

app.post("/add", async (req, res) => {
  const item = req.body.newItem;
  await db.query("INSERT INTO items(title) VALUES($1)",[item])
  // items.push({ title: item });
  res.redirect("/");
});

app.post("/edit", async (req, res) => {
  const toEdit = req.body.updatedItemTitle;
  const idToEdit = req.body.updatedItemId;
  await db.query("UPDATE items SET title = $1 WHERE id = $2",[toEdit, idToEdit]);
  console.log(toEdit)
  res.redirect("/");
});

app.post("/delete", async (req, res) => {
  const idToDelete = req.body.deleteItemId
  await db.query("DELETE FROM items WHERE id = $1", [idToDelete]);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
