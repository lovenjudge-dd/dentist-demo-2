<?php
/**
 * Archway Dental (Salient Child) — loads parent styles, Google Fonts,
 * and the shared section CSS/JS once for the whole site.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'wp_enqueue_scripts', function () {
	$dir = get_stylesheet_directory_uri();
	$ver = wp_get_theme()->get( 'Version' );

	// Parent (Salient) + child stylesheet
	wp_enqueue_style( 'salient-parent', get_template_directory_uri() . '/style.css', array(), $ver );
	wp_enqueue_style( 'archway-child', get_stylesheet_uri(), array( 'salient-parent' ), $ver );

	// Fonts
	wp_enqueue_style(
		'archway-fonts',
		'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600&display=swap',
		array(),
		null
	);

	// Section styles + interactions (tabs, before/after, form, open-now chip)
	wp_enqueue_style( 'archway-sections', $dir . '/assets/css/style.css', array( 'archway-child', 'archway-fonts' ), $ver );
	wp_enqueue_script( 'archway-sections', $dir . '/assets/js/main.js', array(), $ver, true );
}, 20 );

add_filter( 'wp_resource_hints', function ( $urls, $relation ) {
	if ( 'preconnect' === $relation ) {
		$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
	}
	return $urls;
}, 10, 2 );
