var angle;

var raggio;
var points;

function setup() {
	createCanvas(windowWidth*0.98, windowHeight*0.97);
	angle = 0;
	raggio = 2.5;
	points = [{x: -50, y: -50, z: -50},{x: 50, y: -50, z: -50}, {x: 50, y: 50, z: -50}, {x: -50, y: 50, z: -50},
			  {x: -50, y: -50, z: 50},{x: 50, y: -50, z: 50}, {x: 50, y: 50, z: 50}, {x: -50, y: 50, z: 50} 
			];
}

function ruotaX(point) {
	var x = point.x, y = point.y, z = point.z
	var p = {
		x: x,
		y: y*cos(angle) - z*sin(angle),
		z: y*sin(angle) + z*cos(angle)
	};

	return p;
} 

function ruotaY(point) {
	var x = point.x, y = point.y, z = point.z
	var p = {
		x: x*cos(angle) - z*sin(angle),
		y: y,
		z: x*sin(angle) + z*cos(angle)
	};

	return p;
}

function ruotaZ(point) {
	var x = point.x, y = point.y, z = point.z
	var p = {
		x: x*cos(angle) - y*sin(angle),
		y: x*sin(angle) + y*cos(angle),
		z: z
	};

	return p;
}

function draw() {
	background(12, 12, 12);
	translate(width/2, height/2);

	stroke(255);
	

	for(var i = 0; i < points.length; i++) {
		strokeWeight(10);
		var p = ruotaZ(ruotaY(ruotaX(points[i])));
		var p1 = ruotaZ(ruotaY(ruotaX(points[(i+1)%4])));
		var p2 = ruotaZ(ruotaY(ruotaX(points[((i+4)%4) + 4])));
		var p3 = ruotaZ(ruotaY(ruotaX(points[((i+5)%4) + 4])));
		point(p.x, p.y);

		if(i < points.length/2) {
			strokeWeight(1.5);
			line(p.x, p.y, p1.x, p1.y);
			line(p.x, p.y, p2.x, p2.y);
			line(p2.x, p2.y, p3.x, p3.y);
		}
		
		
	}

	//y_angle += 0.1;
	angle -= 0.01;
}