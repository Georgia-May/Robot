"use strict";
// Author: Georgia Betts

class Robot{
    #centreX;
    #centreY;
    rotation = 0;
    ctx;
    constructor(context, running, currentPosition){
        this.ctx = context;
        this.running = running;
        this.#centreX = currentPosition.x;
        this.#centreY = currentPosition.y;
    }
    getCurrentPosition(){
        return {x: this.#centreX, y: this.#centreY};
    }
    getEyePosition(){
        return {x: this.#centreX, y: this.#centreY - 90};
    }
    getLeftArmArea(){
        return {x1: this.#centreX - 90, y1: this.#centreY - 40, x2: this.#centreX - 60, y2: this.#centreY + 100};
    }
    updateCurrentPosition(position){
        this.#centreX = position.x;
        this.#centreY = position.y;
    }
    updateRunning(running){
        this.running = running;
    }
    drawRobot(colour){
        this.ctx.save();
        this.ctx.translate(this.#centreX, this.#centreY);
        //draws each individual piece of robot from a centre point
        this.ctx.fillStyle = "rgb(120, 133, 140)";
        this.ctx.strokeStyle = " rgb(50, 50, 51)";
        this.ctx.lineWidth = 2;
        //left leg
        this.ctx.fillRect(-50, 90, 40, 130);
        this.ctx.strokeRect(-50, 90, 40, 130);
        //right leg
        this.ctx.fillRect(10, 90, 40, 130);
        this.ctx.strokeRect(10, 90, 40, 130);
        // head
        this.ctx.fillStyle = "rgb(198, 207, 211)";
        this.ctx.fillRect(-40, -120, 80, 80);
        this.ctx.strokeRect(-40, -120, 80, 80);
        this.#drawEye(-20, -90);//left eye
        this.#drawEye(20, -90);//right eye
        this.ctx.fillStyle = "blue";
        this.ctx.fillRect(-20, -70, 40, 10);//mouth
        //torso
        this.ctx.fillRect(-60, -40, 120, 130);
        this.ctx.strokeRect(-60, -40, 120, 130);
        this.ctx.fillStyle = "rgb(120, 133, 140)";
        this.#drawArm(-90, -40, true);//left arm
        this.#drawArm(60, -40, false);//right arm
        this.#drawAntenna(-30, -120);//left antenna
        this.#drawAntenna(30, -120);//right antenna
        this.#chargeDisplay(0, -10, colour);
        this.ctx.restore();
    }
    #drawEye(x, y){
        //draws eye open
        if (this.running){
            this.ctx.beginPath();
            //inner eye
            this.ctx.arc(x, y, 10, 0, 2 * Math.PI);
            this.ctx.fillStyle = "white";
            this.ctx.fill();
            //eye outline
            this.ctx.lineWidth = 4;
            this.ctx.strokeStyle = "blue";
            this.ctx.stroke();
        }
        //draws eye closed
        else{
            this.ctx.fillStyle = "blue";
            this.ctx.fillRect(x - 10, y, 20, 5);
        }
    }
    #drawArm(x, y, rotate){
        let slump = 0;
        if (!this.running) slump = 10;
        this.ctx.strokeStyle = " rgb(50, 50, 51)";
        this.ctx.lineWidth = 2;
        this.ctx.save();
        //if the robot is in its arm rotation animation, this allows the arm to be drawn rotated
        if (rotate && this.rotation > 0){
            this.ctx.translate(x + 30, y);
            //rotates canvas
            this.ctx.rotate(this.rotation);
            this.ctx.fillRect(-30, 0, 30, 140);
            this.ctx.strokeRect(-30, 0, 30, 140);
        }
        else{
            this.ctx.fillRect(x, y + slump, 30, 140);
            this.ctx.strokeRect(x, y + slump, 30, 140);
        }
        //puts canvas back to original settings before rotation
        this.ctx.restore();
    }
    #drawAntenna(x, y){
        //wire part of antenna
        this.ctx.beginPath()
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(x,y - 15);
        this.ctx.lineWidth = 5;
        this.ctx.strokeStyle = "blue";
        this.ctx.stroke();
        //ball of light at end of antenna
        if (this.running) {this.ctx.strokeStyle = "#00FF00"}
        else {this.ctx.strokeStyle = "#FF0000"}
        this.ctx.beginPath();
        this.ctx.arc(x, y - 20, 5, 0, 2 * Math.PI);
        this.ctx.stroke();
    }
    #chargeDisplay(x, y, colour){
        //making heart on robot's chest
        this.ctx.fillStyle = colour;
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.bezierCurveTo(
            x, y,
            x - 20, y - 20,
            x - 20, y
        );
        this.ctx.bezierCurveTo(
            x - 20, y,
            x - 20, y + 10,
            x, y + 30
        );
        this.ctx.bezierCurveTo(
            x, y + 30,
            x + 20, y + 10,
            x + 20, y
        );
        this.ctx.bezierCurveTo(
            x + 20, y,
            x + 20, y - 20,
            x, y
        );
        this.ctx.fill();
    
    }
}

let battery = {
    ctx : 0,
    width : 0,
    height : 0,
    x : 4,
    y : 4,
    tasksLeft : 3,
    batteryLevel : 100,
    colour : "rgb(0, 255, 0)",

    initialise: function(width, height, context){
        this.width = width;
        this.height = height;
        this.ctx = context;
    },

    getBatteryColour: function(){return this.colour},

    displaySetUp: function(){
        //draws outline of battery
        this.ctx.lineWidth = 4;
        this.ctx.strokeStyle = "rgb(0,0,0)";
        this.ctx.strokeRect(this.x, this.y, this.width - 4, this.height - 4);
        this.ctx.beginPath();
        //draws inner divides of battery
        let divide = (this.width + this.x) / 3;
        this.ctx.moveTo(divide, this.y);
        this.ctx.lineTo(divide, this.height);
        this.ctx.moveTo(divide * 2, this.y);
        this.ctx.lineTo(divide * 2, this.height);
        this.ctx.stroke();
        //draws battery terminal
        let terminalHeight = this.height / 2;
        this.ctx.fillStyle = "black";
        this.ctx.fillRect(this.width, this.height - (1.5 * terminalHeight) + 2, 10, terminalHeight);
    },

    draw:function(){
        this.ctx.fillStyle = this.batteryColour();
        //fills battery to batteryLevel
        if (this.batteryLevel > 0 && this.batteryLevel <= 100){
            this.ctx.fillRect(this.x / 2, this.y, (this.batteryLevel / 100) * this.width, this.height - this.y);
        }
    },

    batteryColour: function(){
        //selects current colour based on tasksLeft
        let fillColour;
        switch(this.tasksLeft){
            case 1: fillColour = "rgb(255, 196, 0)"; break;
            case 0: fillColour = "rgb(255, 0, 0)"; break;
            default: fillColour = "rgb(0, 255, 0)"; break;
        }
        this.colour = fillColour;
        return fillColour;
    },

    chargingSymbol: function(){
        //making lightning bolt charging symbol
        this.ctx.fillStyle = "rgb(0,0,0)";
        let midpointX = this.x + this.width / 2;
        let midpointY = this.y + this.height / 2
        let changeInX = batteryWidth / 30;
        let changeInY = batteryHeight / 10;
        this.ctx.beginPath();
        this.ctx.moveTo(midpointX + (changeInX * 2), this.y + changeInY); 
        this.ctx.lineTo(midpointX - (changeInX * 3), midpointY + changeInY);
        this.ctx.lineTo(midpointX - (changeInX / 2), midpointY + changeInY);
        this.ctx.lineTo(midpointX - (changeInX * 2), this.y + this.height - changeInY);
        this.ctx.lineTo(midpointX + (changeInX * 3), midpointY - changeInY);
        this.ctx.lineTo(midpointX + (changeInX / 2), midpointY - changeInY);
        this.ctx.lineTo(midpointX + (changeInX * 2), this.y + changeInY);
        this.ctx.fill();
    }
}

let laser = {
    x : 0,
    y : 0,
    w : 30,
    h : 10,
    draw: function(){
        CONTEXT.fillStyle = "rgb(255, 27, 27)";
        CONTEXT.save();
        CONTEXT.translate(this.x, this.y);
        CONTEXT.fillRect(20, 0, this.w, this.h);
        CONTEXT.fillRect(-20, 0, this.w, this.h);
        CONTEXT.restore();
    }
};


let wire = {
    x : 0,
    y : 0,
    nextPosition : 0,
    draw: function(){
        //a wire which is able to extend or shrink
        CONTEXT.beginPath();
        CONTEXT.lineWidth = 4;
        CONTEXT.fillStyle = "rgb(0,0,0)";
        CONTEXT.moveTo(this.x, this.y);
        CONTEXT.lineTo(this.nextPosition.x, this.nextPosition.y);
        CONTEXT.stroke();
    }
}

let animation = {
    //preset for animation
    timePeriod: 0,
    startTime: 0,
    elapsedTime: 0,
    startPos: 0,
    endPos: 0
};

//robot functions
function redrawRobot(){
    clearRobotWorld();
    robot.drawRobot(battery.getBatteryColour());
}

async function moveIntoFrame(){
    let position = robot.getCurrentPosition();
    //checks if robot is not within canvas bounds
    if (!(position.x <= worldWidth && position.x >= 0)
    || !(position.y <= worldHeight && position.y >= 0)){
        //starts animation to move it into frame
        let date = new Date();
        animation.startTime = date.getTime();
        animation.startPos = position;
        animation.endPos = {x: worldWidth / 2, y: worldHeight / 2};
        await startMovementAnimation();
    }
}

function isClickOnLeftArm(mousePosition){
    let armBounds = robot.getLeftArmArea();
    //determines if where user clicked is within left arm area
    if (mousePosition.x >= armBounds.x1 && mousePosition.x <= armBounds.x2)
        if (mousePosition.y >= armBounds.y1 && mousePosition.y <= armBounds.y2){
            console.log("Click was on arm!");
            return true;
        }
    return false;
}

function updateRobotPos() {
    robot.updateCurrentPosition(movementCalculation());
}

//battery functions
function initialiseBattery(w, h){
    //adjustments to width and height for terminal display
    battery .initialise(w - 14, h - 4, BATTERY_CONTEXT);
    redrawBattery();
}

function redrawBattery(){
    BATTERY_CONTEXT.clearRect(0, 0, batteryWidth, batteryHeight);
    battery.draw(); //draws battery level
    battery.displaySetUp(); //gives battery outline
}

function resizeBattery(){
    //updates actual canvas elements
    BATTERY_ELEMENT.width = window.innerWidth / 4; //makes battery canvas width a third of the screensize
    batteryWidth = BATTERY_ELEMENT.width;
    BATTERY_ELEMENT.height = batteryWidth / 4; //makes battery canvas height a third of the battery width
    batteryHeight = BATTERY_ELEMENT.height;
    //creates new battery of this new canvas size
    initialiseBattery(batteryWidth, batteryHeight);
}

//charging functions
async function chargeToggle(){
    if (running.charging && battery.tasksLeft === 3){
        CHARGE_BTN.style.background = "rgb(211, 211, 211)";
        running.charging = false;
        redrawBattery();
        start();
    } else if(!running.charging && battery.tasksLeft < 3){
        CHARGE_BTN.style.background = "rgb(252, 240, 137)";
        running.charging = true;
        stop();
        //charging animations
        await startWire();
        await startCharging();
        await stopWire();
        await chargeToggle();

    }
}

async function startCharging(){
    return new Promise((resolve) => {
        chargeAnimation(resolve);
    });
}

function chargeAnimation(resolve){
    eventBlock = true;
    let change = 1.5;
    if (!running.charging) change = -1.5; // if discharging
    if (battery.batteryLevel > -1){
        battery.batteryLevel += change;
        redrawBattery();
        redrawWire();
        if (running.charging){
            battery.chargingSymbol();
            //increase tasksLeft if batteryLevel is greater than tasksLeft converted into battery percentage
            if (battery.batteryLevel >= (battery.tasksLeft + 1) * 33) battery.tasksLeft += 1;
        }
        updateBatteryIndicator();
        requestId = requestAnimationFrame(function() {
           chargeAnimation(resolve);
        });
        //if discharging and battery level is less than or equal to level to discharge to or battery level is greater than 100
        if ((!running.charging && battery.batteryLevel <= Math.round(battery.tasksLeft * (100 / 3)))
            || (battery.batteryLevel >= 100)){
            eventBlock = false;
            stopAnimation();
            resolve();
        }
    }
}

//movement animation functions
function startMovementAnimation(){
    redrawRobot();
    return new Promise((resolve) => {
        nextMovementFrame(resolve);
    });
}

function nextMovementFrame(resolve) {
    let date = new Date();
    let time = date.getTime();
    //finding how long animation has gone on for using current time
    animation.elapsedTime = time - animation.startTime;
    requestId = requestAnimationFrame(function() {
        nextMovementFrame(resolve);
    });
    updateRobotPos();
    redrawRobot();
    //if animation has gone on for longer than total time it should take, stop animation
    if (animation.elapsedTime > animation.timePeriod) {
        stopAnimation();
        redrawRobot();
        resolve();
    }
}

//laser animation functions
function drawLaser(){
    redrawRobot();
    laser.draw();
}

function startLaserAnimation(){
    redrawRobot();
    return new Promise((resolve) => {
        nextLaserFrame(resolve);
    });
}

function nextLaserFrame(resolve){
    let date = new Date();
    let time = date.getTime();
    //finding how long animation has gone on for using current time
    animation.elapsedTime = time - animation.startTime;
    requestId = requestAnimationFrame(function() {
        nextLaserFrame(resolve);
    });
    updateLaserPos();
    drawLaser();
    //if animation has gone on for longer than total time it should take, stop animation
    if (animation.elapsedTime > animation.timePeriod) {
        stopAnimation();
        redrawRobot();
        resolve();
    }
}
function updateLaserPos(){
    let position = movementCalculation();
    //updates midpoint of lasers
    laser.x = position.x;
    laser.y = position.y;
}

//arm rotation animation functions
async function startArmAnimation(){
    armRaiseAnimation();
    //keep spinning until time is up
    await new Promise(resolve => setTimeout(resolve, 3000));
    stopAnimation();
}

async function stopArmAnimation(){
    return new Promise((resolve) => {
        armLowerAnimation(resolve);
    });
}

function armRaiseAnimation(){
    //change in angle
    let change = 0.2    ;
    robot.rotation += change;
    redrawRobot();
    requestId = requestAnimationFrame(function() {
        armRaiseAnimation();
    });
}

function armLowerAnimation(resolve){
    //change in angle
    let change = -0.2;
    if (robot.rotation > 2 * Math.PI){
        //makes the spin back be only 1 full rotation
        let spins = Math.floor(robot.rotation / (2 * Math.PI));
        robot.rotation -= spins * (2 * Math.PI);
    }
    robot.rotation += change;
    redrawRobot();
    requestId = requestAnimationFrame(function() {
        armLowerAnimation(resolve);
    });
    //0 is the minimum angle in radians to rotate back to
    if (robot.rotation <= 0){
        stopAnimation();
        resolve();
    }
}

//wire functions
function redrawWire(){
    redrawRobot();
    wire.draw();
}

async function startWire(){
    //sets all animation details for wire extension
    let date = new Date();
    animation.startTime = date.getTime();
    animation.timePeriod = 1000;
    //sets startPos to bottom right hand corner
    animation.startPos = {x : worldWidth, y: worldHeight};
    wire.x = worldWidth;
    wire.y = worldHeight;
    animation.endPos = robot.getCurrentPosition();
    redrawRobot();
    return new Promise((resolve) => {
        nextWireFrame(resolve, true);
    });
}

async function stopWire(){
    //resets startime for wire shrinkage
    let date = new Date();
    animation.startTime = date.getTime();
    return new Promise((resolve) => {
        nextWireFrame(resolve, false);
    });
}

function nextWireFrame(resolve, extend){
    eventBlock = true;
    let date = new Date();
    let currentTime = date.getTime();
    //finding how long animation has gone on for using current time
    animation.elapsedTime = currentTime - animation.startTime;
    redrawWire();
    requestId = requestAnimationFrame(function() {
        nextWireFrame(resolve, extend);
    });
    updateWire(extend);
    //if animation has gone on for longer than total time it should take, stop animation
    if (animation.elapsedTime > animation.timePeriod){
        stopAnimation();
        resolve();
        eventBlock = false;
    }
}

function shrinkageCalculation(){
    //inverse of movementCalculation
    //finds total distance to be travelled
    let totalDistancex = animation.startPos.x - animation.endPos.x;
    let totalDistancey = animation.startPos.y - animation.endPos.y;
    //finds how far into the animation it is
    let fractionOfTime = animation.elapsedTime / animation.timePeriod;
    if (fractionOfTime > 1) fractionOfTime = 1;
    //decreases position from endPos by how much distance should've been travelled in time taken
    let newX = animation.endPos.x + (fractionOfTime * totalDistancex);
    let newY = animation.endPos.y + (fractionOfTime * totalDistancey);
    return {x: newX, y: newY};
}

function updateWire(extend){
    if (extend) wire.nextPosition = movementCalculation();
    //if wire is not extending, use shrinkageCalculation
    else wire.nextPosition = shrinkageCalculation();
}

//general functions
function OnOffToggle(){
    if (running.on) stop();
    else start();
}

function start(){
    //cannot turn on if the battery is charging or if batteryLevel is not greater than 0
    if(!running.charging && battery.batteryLevel > 0){
        running.on = true;
        robot.updateRunning(running.on);
        redrawRobot();
        ON_OFF_BTN.style.background = "rgb(0,250,0)";
        //changes text in button
        ON_OFF_BTN.textContent ="ON";
    }
}

function stop(){
    running.on = false;
    robot.updateRunning(running.on);
    redrawRobot();
    ON_OFF_BTN.style.background = "rgb(250,0,0)";
    //changes text in button
    ON_OFF_BTN.textContent ="OFF";
}

function resizeCanvas(){
    //updates actual canvas elements
    ROBOT_WORLD.width = 2 * window.innerWidth / 3; //makes robot canvas 2/3 of the screensize
    ROBOT_WORLD.height = 2 * window.innerHeight / 3; //makes robot canvas 2/3 of the screensize
    //updates variables
    worldHeight = ROBOT_WORLD.height;
    worldWidth = ROBOT_WORLD.width;
}

function clearRobotWorld() {
    CONTEXT.clearRect(0, 0, worldWidth, worldHeight);
    CONTEXT.fillStyle = "rgb(252, 240, 137)";
    CONTEXT.fillRect(0, 0, worldWidth / 2, worldHeight);
    CONTEXT.fillStyle = "rgb(247, 216, 248)";
    CONTEXT.fillRect(worldWidth / 2, 0, worldWidth / 2, worldHeight);
}

function getMousePosition(event) {
    if (eventBlock) return null;
    //puts mouse position into perspective of user, gives info relative to the visible window
    let bound = ROBOT_WORLD.getBoundingClientRect();
    let offsetX = bound.left; //distance from left of visible window to canvas
    let offsetY = bound.top; //distance from top of visible window to canvas
    let mouseX = Math.round(event.clientX - offsetX);
    let mouseY = Math.round(event.clientY - offsetY);
    return {x: mouseX, y: mouseY};
}

function leftClick(mousePosition){
    //checks if click is on left side of canvas
    return (mousePosition.x < (worldWidth / 2));
}

function rightClick(mousePosition){
    //checks if click is on right side of canvas
    return (mousePosition.x >= (worldWidth / 2)); 
}

function movementCalculation(){
    //finds total distance to be travelled
    let totalDistancex = animation.endPos.x - animation.startPos.x;
    let totalDistancey = animation.endPos.y - animation.startPos.y;
    let fractionOfTime = animation.elapsedTime / animation.timePeriod;
    //finds how far into the animation it is
    if (fractionOfTime > 1) fractionOfTime = 1;
    //increases position from startPos by how much distance should've been travelled in time taken
    let newX = animation.startPos.x + (fractionOfTime * totalDistancex);
    let newY = animation.startPos.y + (fractionOfTime * totalDistancey);
    return {x: newX, y: newY};
}

function stopAnimation(){
    if (requestId) cancelAnimationFrame(requestId);
}

function updateBatteryIndicator(){
    //changes text of div
    TASKS.textContent = battery.tasksLeft;
}

async function doSomething(event) {
    //prepares animation object
    let date = new Date();
    animation.startTime = date.getTime();
    let mousePosition = getMousePosition(event);
    //stops if reading from click is null, means eventBlock is in place
    if (mousePosition == null) return;
    eventBlock = true;
    animation.endPos = mousePosition;
    //conditions for any animation being able to run
    if (running.on && battery.tasksLeft > 0){
        //arm animation
        if (running.on && isClickOnLeftArm(mousePosition)){
            await startArmAnimation();
            await stopArmAnimation();
            battery.tasksLeft --;
            await startCharging();
        }
        //movement animation
        else if (rightClick(mousePosition)){
            animation.timePeriod = 500;
            animation.startPos = robot.getCurrentPosition();
            await startMovementAnimation();
            battery.tasksLeft --;
            await startCharging();
        }
        //laser animation
        else if (leftClick(mousePosition)) {
            animation.timePeriod = 200;
            animation.startPos = robot.getEyePosition();
            await startLaserAnimation();
            battery.tasksLeft --;
            await startCharging();
        }
    }
    //turns robot off if tasks left is less than 1
    if (battery.tasksLeft < 1){
        battery.tasksLeft = 0;
        stop();
    }
    //turns off eventBlock so the next animation can happen
    eventBlock = false;
    //change indicator
    updateBatteryIndicator()
}

// main program

//constants
const ROBOT_WORLD = document.getElementById("robotWorld");
const CONTEXT = ROBOT_WORLD.getContext("2d");
const ON_OFF_BTN = document.getElementById("onOffBtn");
const CHARGE_BTN = document.getElementById("chargeBtn");
const BATTERY_ELEMENT = document.getElementById("batteryElement");
const BATTERY_CONTEXT = BATTERY_ELEMENT.getContext("2d");
const TASKS = document.getElementById("tasks");

//variables
let robot;
let worldWidth;
let worldHeight;
let batteryWidth;
let batteryHeight;
let running = {on: false, charging: false};
let currentPosition;
let requestId;
let eventBlock = false;

//initialisation
ON_OFF_BTN.style.background = "rgb(250,0,0)";
CHARGE_BTN.style.background = "rgb(211, 211, 211)";

resizeCanvas();
currentPosition = {x: worldWidth / 2, y: worldHeight / 2};
robot = new Robot(CONTEXT, running.on, currentPosition);
redrawRobot();
resizeBattery();


//event listeners

//clicking off/on button
ON_OFF_BTN.addEventListener("click", function(){
    OnOffToggle();
});

//clicking charge button
CHARGE_BTN.addEventListener("click", function(){
    chargeToggle();
});

//clicking on robot canvas
ROBOT_WORLD.addEventListener("click", function(event) {
    if (!eventBlock) doSomething(event);
});

//resizing screen
addEventListener("resize", function(){
    resizeCanvas();
    moveIntoFrame();
    redrawRobot();
    resizeBattery();
});