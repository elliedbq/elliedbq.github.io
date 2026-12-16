/*
	Verti by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1680px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ null,      '736px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Dropdowns.
		$('#nav > ul').dropotron({
			mode: 'fade',
			noOpenerFade: true,
			speed: 300
		});

	// Tile filters.
		$('.tile-filters').on('click', '.tile-filter', function() {
			var $filter = $(this),
				category = $filter.attr('data-filter');

			$('.tile-filter').removeClass('is-active').attr('aria-pressed', 'false');
			$filter.addClass('is-active').attr('aria-pressed', 'true');

			$('.tile').each(function() {
				var matches = category === 'all' || $(this).attr('data-category') === category;
				this.hidden = !matches;
			});
		});

})(jQuery);