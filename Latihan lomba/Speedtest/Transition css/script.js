let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let xInput = document.getElementById('x')
let yInput = document.getElementById('y')

canvas.width = 600;
canvas.height = 300;

let gameGrid = [];

class Cell {
    constructor (x, y){
        this.x = x;
        this.y = y;
        this.width = canvas.width/parseInt(xInput.value);
        this.height = canvas.height/parseInt(yInput.value);
    }
    draw(){
        ctx.strokeStyle = "yellow";
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}

function spliti(){
    for(let y = 0; y < canvas.height; y += canvas.height/parseInt(yInput.value)){
        for(let x = 0; x < canvas.width; x += canvas.width/parseInt(xInput.value)){
            gameGrid.push(new Cell(x,y));
        }
    }
}

function handle (){
    for(let i = 0; i < gameGrid.length; i++){
        gameGrid[i].draw();
    }
}

function split(){
    if(gameGrid != []){
        for(let i = 0; i < gameGrid.length; i++){
            ctx.clearRect(gameGrid[i].x,gameGrid[i].y,gameGrid[i].width,gameGrid[i].height);
        }
        gameGrid = [];
    }
    spliti();
    handle();
}