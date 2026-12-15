import "./style.css";
import { renderBoard } from "./dom.js";

const playerBoard = document.querySelector("#player-board");
const computerBoard = document.querySelector("#computer-board");

renderBoard(playerBoard);
renderBoard(computerBoard);
