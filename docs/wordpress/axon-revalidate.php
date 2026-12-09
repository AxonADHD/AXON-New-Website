<?php
/**
 * Plugin Name: AXON website refresh
 * Description: Tells www.axonadhd.com to rebuild its blog pages when a post is published, updated, trashed or deleted,
 *              or when a category changes. Install as a must-use plugin (wp-content/mu-plugins/axon-revalidate.php) or
 *              paste the code below the header into the "Code Snippets" plugin (run everywhere).
 *
 * Set the secret in wp-config.php (same value as the GitHub secret WORDPRESS_REVALIDATE_SECRET):
 *     define( 'AXON_REVALIDATE_SECRET', 'the-long-random-value' );
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Remember that something changed; the call is sent once, at the end of the request. */
function axon_revalidate_mark() {
	$GLOBALS['axon_revalidate_pending'] = true;
}

/** Published post created, edited, unpublished or trashed (every save of a published post passes through here). */
add_action( 'transition_post_status', function ( $new_status, $old_status, $post ) {
	if ( 'post' === $post->post_type && ( 'publish' === $new_status || 'publish' === $old_status ) ) {
		axon_revalidate_mark();
	}
}, 10, 3 );

/** Deleted without going through the trash (for example the REST API with force=true). */
add_action( 'before_delete_post', function ( $post_id ) {
	$post = get_post( $post_id );
	if ( $post && 'post' === $post->post_type && 'publish' === $post->post_status ) {
		axon_revalidate_mark();
	}
} );

/** Category renamed, created or deleted (the sidebar lists them). */
add_action( 'created_category', 'axon_revalidate_mark' );
add_action( 'edited_category', 'axon_revalidate_mark' );
add_action( 'delete_category', 'axon_revalidate_mark' );

add_action( 'shutdown', function () {
	if ( empty( $GLOBALS['axon_revalidate_pending'] ) || ! defined( 'AXON_REVALIDATE_SECRET' ) ) {
		return;
	}
	$response = wp_remote_post( 'https://www.axonadhd.com/api/revalidate/', array(
		'timeout' => 10,
		'headers' => array( 'x-revalidate-secret' => AXON_REVALIDATE_SECRET ),
	) );
	if ( is_wp_error( $response ) || 200 !== wp_remote_retrieve_response_code( $response ) ) {
		error_log( 'AXON website refresh failed: ' . ( is_wp_error( $response ) ? $response->get_error_message() : wp_remote_retrieve_response_code( $response ) ) );
	}
} );
