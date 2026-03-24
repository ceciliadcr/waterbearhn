// Dom7
var $$ = Dom7;

// Init App
var app = new Framework7({
	id: 'com.app',
	root: '#app',
	theme: 'md',
	view: {
		pushState: true
	},
	cache: false,
	cacheDuration: 0,
	modalTitle: 'Order',
	panel: {
		swipe: true,
	},
	routes: [
		{
			path: '/home/',
			url: 'index.html',
			name: 'home',
		}
		,
		{
			path: '/categorias/',
			url: 'categorias.html',
			name: 'categorias'
		}
		,
		{
			path: '/tienda/',
			url: 'tienda.html',
			name: 'tienda'
		}
		,
		{
			path: '/nosotros/',
			url: 'nosotros.html',
			name: 'nosotros'
		}
		,
		{
			path: '/tumblers/',
			url: 'tumblers.html',
			name: 'tumblers'
		}
		,
		{
			path: '/deportivos/',
			url: 'deportivos.html',
			name: 'deportivos'
		}
		,
		{
			path: '/accesorios/',
			url: 'accesorios.html',
			name: 'accesorios'
		}
		,
		{
			path: '/hieleras/',
			url: 'hieleras.html',
			name: 'hieleras'
		}


	],
	popup: {
		closeOnEscape: true,
		backdrop: false
	},
	sheet: {
		closeOnEscape: true,
	},
	popover: {
		closeOnEscape: true,
	},
	actions: {
		closeOnEscape: true,
	}
});
