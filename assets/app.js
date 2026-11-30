$(document).ready(function() {
	var projects = [
		{title: 'Github', description: 'For now is mainly for university, but perhaps...', link: 'https://github.com/kelvin-olaiya'},
		{title: 'DVAfterSchool', description: 'Sistema gestione prenotazione aule e altro...', link: 'aule'},
		{title: 'DaVinciLab', description: 'Sistema prenotazione laboratori', link: 'https://davincilab.azurewebsites.net'},
		{title: 'Correlazione (statistica)', description: 'Visualizzatore retta ai minimi quadrati', link: 'p5.js/correlazione'},
		{title: 'Bouncing ball', description: 'Simulazione di una palla che rimbalza', link: 'p5.js/bouncing_ball'},
		{title: 'Rotating cube', description: 'Primo approccio rendering 3D - Cubo rotante', link: 'p5.js/rotating_cube'},
		{title: 'Sistema solare', description: 'Sole che attrae pianeti', link: 'p5.js/solar_system'}
	];
	const num_projects = projects.length;
	let projects_body = '';
	for(var i = 0; i < num_projects; i++) {
		projects_body += 
				`<article>
					<h3>${projects[i].title}</h3>
					<p>${projects[i].description}</p>
					<footer>
						<a href="${projects[i].link}">Vai al progetto</a>
					</footer>
				</article>`
			;
	}
	$("main > section:first-of-type").append(projects_body);
	
	$("body > header > a").click(function() {
		$('html, body').animate({
	        scrollTop: $("main").offset().top
	    }, 1000);
	});
});


//console.log();
//document.getElementById("projects-block").innerHTML = projects_body;