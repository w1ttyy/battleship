import "./style.css";
import { renderBoard } from "./dom.js";
import Player from "./logic/player.js";

const humanBoard = document.querySelector("#player-board");
const computerBoard = document.querySelector("#computer-board");

const human = new Player("human");
const computer = new Player("computer");

human.gameboard.placeShip(5, [0, 0], "horizontal");
human.gameboard.placeShip(4, [3, 7], "vertical");
human.gameboard.placeShip(3, [2, 0], "horizontal");
human.gameboard.placeShip(3, [6, 4], "vertical");
human.gameboard.placeShip(2, [4, 0], "horizontal");

computer.gameboard.placeShip(5, [0, 0], "horizontal");
computer.gameboard.placeShip(4, [3, 7], "vertical");
computer.gameboard.placeShip(3, [2, 0], "horizontal");
computer.gameboard.placeShip(3, [6, 4], "vertical");
computer.gameboard.placeShip(2, [4, 0], "horizontal");

renderBoard(humanBoard, human.gameboard, false);
renderBoard(computerBoard, computer.gameboard, true);
