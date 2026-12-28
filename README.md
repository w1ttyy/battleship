# Battleship

The classic Battleship game in the browser with a retro radar look. Place your fleet and sink the computer's ships before it sinks yours.

**[Play it live](https://w1ttyy.github.io/battleship/)**

![Battleship gameplay](docs/screenshot.png)

## Features

- Place ships by clicking, with rotation and a live preview of valid and invalid positions
- Random fleet placement with one click
- Ships cannot overlap or touch each other, not even at the corners
- Computer opponent that never fires at the same cell twice
- Highlight of the last enemy shot

## Built with

- JavaScript (ES modules, classes), HTML and CSS
- webpack
- Jest and Babel for unit tests

The game logic (`Ship`, `Gameboard`, `Player`) is kept separate from the DOM code and was written using test-driven development.

## Run locally

```bash
git clone https://github.com/w1ttyy/battleship.git
cd battleship
npm install
npm run dev
```

Run the tests:

```bash
npm test
```

## About

Built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-battleship) curriculum.
