import express from "express";
import fs from "fs";

type Game = {
  id: number;
  title: string;
  developer: string;
  year: number;
  genre: string;
  price: number;
};

const app = express();
app.use(express.json());

const readData = () => {
  try {
    const data = fs.readFileSync("./db.json", "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
  }
};

const writeData = (data: string) => {
  try {
    fs.writeFileSync("./db.json", JSON.stringify(data));
  } catch (error) {
    console.log(error);
  }
};

app.listen(3000, () => {
  console.log("Server listening in port 3000");
});

//ENDPOINTS

app.get("/", (req, res) => {
  res.send("Bienvenidos a Steam");
});

app.get("/games", (req, res) => {
  const data = readData();
  res.json(data);
});

app.get("/games/:id", (req, res) => {
  const data = readData();
  const id = Number(req.params.id);
  const game = data.games.find((game: Game) => {
    return game.id === id;
  });
  res.json(game);
});

app.post("/games", (req, res) => {
  const data = readData();
  const body = req.body;
  const newGame: Game = {
    id: data.games.length + 1,
    ...body,
  };
  data.games.push(newGame);
  writeData(data);
  res.status(201).json(newGame);
});

app.put("/games/:id", (req, res) => {
  const data = readData();
  const body = req.body;
  const id = Number(req.params.id);
  const gameIndex = data.games.findIndex((game: Game) => {
    return game.id === id;
  });
  data.games[gameIndex] = {
    ...data.games[gameIndex],
    ...body,
  };
  writeData(data);
  res.status(200).json({ message: "Game updated successfully" });
});

app.delete("/games/:id", (req, res) => {
  const data = readData();
  const id = Number(req.params.id);
  const gameIndex = data.games.findIndex((game: Game) => {
    return game.id === id;
  });
  data.games.splice(gameIndex, 1);
  writeData(data);
  res.status(200).json({ message: "Game deleted successfully" });
});
