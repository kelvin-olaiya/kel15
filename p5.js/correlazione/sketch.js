var pointArray = [];

function drawPoints() {
	strokeWeight(5);
	for (var i = 0; i < pointArray.length; i++) {
		point(pointArray[i].x, pointArray[i].y);
	}
}

function setup() {
	createCanvas(windowWidth *0.9, windowHeight*0.9);
	
}

function mouseClicked() {
	pointArray.push({x: mouseX, y: mouseY});
}

function drawLine() {
	function avgX() {
		var sum = 0;
		for (var i = pointArray.length - 1; i >= 0; i--) {
		 	sum += pointArray[i].x;
		}
		return sum / pointArray.length;
	}

	function avgY() {
		var sum = 0;
		for (var i = pointArray.length - 1; i >= 0; i--) {
		 	sum += pointArray[i].y;
		}
		return sum / pointArray.length;
	}

	function avgXY() {
		var sum = 0;
		for (var i = pointArray.length - 1; i >= 0; i--) {
		 	sum += (pointArray[i].y * pointArray[i].x);
		}
		return sum / pointArray.length;
	}

	function variance() {
		return avgOfSquare() - squareOfAvg();
	}

	function covariance() {
		return avgXY() - avgX() * avgY();
	}

	function avgOfSquare() {
		var sum = 0;
		for (var i = pointArray.length - 1; i >= 0; i--) {
		 	sum += pow(pointArray[i].x, 2);
		}
		return sum / pointArray.length;
	}

	function squareOfAvg() {
		return pow(avgX(), 2);
	}

	function getSlope() {
		return covariance() / variance();
	}

	function getYIntercept() {
		return avgY() - getSlope()*avgX();
	}

	function getPointY(x) {
		return getSlope() * x + getYIntercept(); 
	}

	line(0, getPointY(0), width, getPointY(width));
}

function draw() {
	strokeWeight(2);
	background(200);
	drawPoints();

	drawLine();
}