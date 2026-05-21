const fs = require('fs');
const path = require('path');

const express = require('express');
const app = express();
const port = 4200;


const filePath = path.join(__dirname, "users.json");

if (!fs.existsSync(filePath)) {

  const users = [
    {id: 1, name: 'Maksym', email: 'feden@gmail.com', password: 'qwe123'},
    {id: 2, name: 'Alina', email: 'alindosik@gmail.com', password: 'ert345'},
    {id: 3, name: 'Anna', email: 'ann43@gmail.com', password: 'ghj393'},
    {id: 4, name: 'Tamara', email: 'tomochka23@gmail.com', password: 'afs787'},
    {id: 5, name: 'Dima', email: 'taper@gmail.com', password: 'rtt443'},
    {id: 6, name: 'Rita', email: 'torpeda@gmail.com', password: 'vcx344'},
    {id: 7, name: 'Denis', email: 'denchik@gmail.com', password: 'sdf555'},
    {id: 8, name: 'Sergey', email: 'BigBoss@gmail.com', password: 'ccc322'},
    {id: 9, name: 'Angela', email: 'lala@gmail.com', password: 'cdd343'},
    {id: 10, name: 'Irina', email: 'irka7@gmail.com', password: 'kkk222'},
  ];

  fs.writeFileSync(filePath, JSON.stringify(users), 'utf8');
}

function getUsers() {

  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function validateUser(req, res, next) {

  const { name, password } = req.body;
  if (!name || name.length <= 3) {
    return res.status(400).json({
      message: "Ім'я повинно бути більше 3 символів"
    });
  }

  if (password < 0) {
    return res.status(400).json({
      message: "Пароль не може бути менше 0"
    });
  }
  next();
}

function checkUserExists(req, res, next) {

  const users = getUsers();
  const userId = Number(req.params.id);
  const user = users.find(user => user.id === userId);
  if (!user) {
    return res.status(404).json({
      message: "Користувача не знайдено"
    });
  }
  req.user = user;
  req.users = users;
  next();
}

app.get("/users", (req, res) => {
  const users = getUsers();
  res.json(users);
});

app.get("/users/:id", checkUserExists, (req, res) => {
  res.json(req.user);
});

app.post("/users", validateUser, (req, res) => {

  const users = getUsers();
  const { name, email, password} = req.body;
  const maxId = users.length

    ? Math.max(...users.map(user => user.id))
    : 0;

  const newUser = {
    id: maxId + 1,
    name,
    email,
    password
  };

  users.push(newUser);
  saveUsers(users);
  res.status(201).json(newUser);
});

app.put("/users/:id", checkUserExists, validateUser, (req, res) => {

  const { name, email, password } = req.body;
  req.user.name = name;
  req.user.email = email;
  req.user.password = password;

  saveUsers(req.users);
  res.json({
    message: "Користувача оновлено",
    user: req.user
  });
});

app.delete("/users/:id", checkUserExists, (req, res) => {

  const updatedUsers = req.users.filter(
    user => user.id !== req.user.id
  );
  saveUsers(updatedUsers);
  res.json({
    message: "Користувача видалено"
  });
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});