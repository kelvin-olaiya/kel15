//Forze:
/*
	Forza gravitazionale
	Frorza di attrito
*/

// Gravita
var massa;
var g;

var raggio = 25;

var velocity = {x: 0, y: 0};
var acceleration = {x: 0, y: 0};
var pos = {x: 0, y: 0};

var airDensity;
var airViscosity;

var coefficienteAttrito;

// forzaPeso
function gravityForce() {
	return massa * g;
}

function forzaDiAttrito() {
	return (6*PI*airViscosity*2*raggio*velocity.y);
}


var posX;
var posY;
var forza = {x: 0, y: 0};

function setup() {
	createCanvas(windowWidth*0.98, windowHeight*0.97);
	posX = random(raggio, width - raggio);
	posY = random(raggio, height - raggio);

	airViscosity = 0.0000222;
	coefficienteAttrito = 0.018

	massa = 2;
	g = 6;

	forza.x = 2;
	forza.y = gravityForce() - forzaDiAttrito();
	
}

function draw() {
	background(12, 12, 12);
	stroke(255);
	strokeWeight(2*raggio);

	if(posY + raggio > height) {
		posY = height - raggio;
		velocity.y -= forza.y/massa;
		velocity.y = -velocity.y;
	}

	if(posY == height-raggio) {		
		var sgn = velocity.x > 0 ? -1 : 1;
		velocity.x += sgn * gravityForce() * coefficienteAttrito;
	}

	if(posX - raggio < 0 ) {
		posX = raggio;
		velocity.x = -velocity.x;
	}

	if(posX + raggio > width) {
		posX = width - raggio;
		velocity.x = -velocity.x;
		forza.x = 0;	
	}

	point(posX, posY);
	
	// Componente Y
	forza.y = gravityForce() + forzaDiAttrito();
	velocity.y += forza.y/massa;
	posY += velocity.y;

	// Componente X
	velocity.x += forza.x/massa;
	posX += velocity.x;
}