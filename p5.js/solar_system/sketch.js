class Corpo {
	constructor(x, y, massa = 1) {
		this.x = x;
		this.y = y;
		this.massa = massa;
		this.velocity = {x: 0, y: 0};
		this.color ={R: random(0, 255), G: random(0, 255), B: random(0, 255)};
	}

	draw() {
		point(this.x, this.y);
	}

	move() {
		this.x += this.velocity.x;
		this.y += this.velocity.y;
	}

	applicaForza(forza) {
		this.velocity.x += forza.x / this.massa;
		this.velocity.y += forza.y / this.massa;
	}

	distanza(p1, p2) {
		return sqrt(pow(p1.x - p2.x, 2) + pow(p1.y - p2.y ,2));
	}

	attira(corpo) {
		var distanza = this.distanza(this, corpo);
		//console.log(distanza);
		
		var fGravita = costG * (this.massa * corpo.massa) / pow(distanza, 2);
		var seno = corpo.y - this.y;
		var coseno = corpo.x - this.x;
		var tangente = seno / coseno;
		var angolo = (tangente > 0 && seno > 0 || tangente < 0 && coseno > 0) ? atan(tangente) : PI + atan(tangente);
		//var angolo = atan(tangente)

		var forza = createVector(-fGravita * cos(angolo) , -fGravita * sin(angolo));

		corpo.applicaForza(forza);

		//console.log(fGravita);
	}
}

var sole;

var num_corpi = 7;
var corpi = [];
var forza;
var costG;

function setup() {
	createCanvas(windowWidth * 0.850, windowHeight * 0.9725);
	costG = 6;
	sole = new Corpo(0,0, 8);

	for(var i = 0; i < num_corpi; i++) {
		corpi.push(new Corpo(random(50, 350), 0, 1));

		velocita = sqrt(costG * (2 / corpi[i].distanza(sole, corpi[i]) + (1/50)));
		corpi[i].velocity.y = corpi[i].x > 0 ? -velocita : velocita;
	}

	forza = createVector(-2, 2);
	background(12, 12, 12);

	checkBox = createCheckbox('Disegna orbita', false);
	checkBox.position(windowWidth - 200, 40);
}

function draw() {
	if(!checkBox.checked())
		background(12, 12, 12);
	translate(width /2, height / 2);

	stroke(255, 0, 0);
	strokeWeight(12);
	point(sole.x, sole.y);

	// OGGETTI
	
	strokeWeight(10);

	for(var i = 0; i < corpi.length; i++) {
		stroke(corpi[i].color.R,corpi[i].color.G, corpi[i].color.B);
		corpi[i].draw();
		sole.attira(corpi[i]);
		corpi[i].move();
	}
}