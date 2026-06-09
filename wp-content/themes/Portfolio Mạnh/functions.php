<?php
/**
 * functions.php — Portfolio Mạnh WordPress Theme
 */

function portfolio_manh_scripts() {
    wp_enqueue_style(
        'portfolio-fonts',
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap',
        [],
        null
    );
    wp_enqueue_style(
        'portfolio-manh',
        get_stylesheet_uri(),
        ['portfolio-fonts'],
        '1.0.1'
    );
    wp_enqueue_script(
        'portfolio-main',
        get_template_directory_uri() . '/assets/main.js',
        [],
        '1.0.1',
        true
    );
    wp_localize_script('portfolio-main', 'portfolioAjax', [
        'url'    => admin_url('admin-ajax.php'),
        'action' => 'portfolio_contact',
        'nonce'  => wp_create_nonce('portfolio_contact'),
    ]);
}
add_action('wp_enqueue_scripts', 'portfolio_manh_scripts');

// Anti-flash theme script — runs before CSS renders
add_action('wp_head', function () {
    echo '<script>(function(){var t=localStorage.getItem(\'portfolio-manh-theme\')||(window.matchMedia(\'(prefers-color-scheme:dark)\').matches?\'dark\':\'light\');document.documentElement.setAttribute(\'data-theme\',t===\'dark\'?\'dark\':\'\');})();</script>' . "\n";
}, 1);

// Remove admin bar from frontend
add_filter('show_admin_bar', '__return_false');

// Theme support
add_theme_support('title-tag');
add_theme_support('html5', ['style', 'script', 'search-form', 'comment-list']);

// Contact form via WordPress AJAX
add_action('wp_ajax_nopriv_portfolio_contact', 'portfolio_handle_contact');
add_action('wp_ajax_portfolio_contact', 'portfolio_handle_contact');
function portfolio_handle_contact() {
    if (!wp_verify_nonce($_POST['nonce'] ?? '', 'portfolio_contact')) {
        wp_send_json_error('Invalid nonce');
        return;
    }
    $name    = sanitize_text_field($_POST['name']    ?? '');
    $email   = sanitize_email($_POST['email']        ?? '');
    $phone   = sanitize_text_field($_POST['phone']   ?? '');
    $website = esc_url_raw($_POST['website']         ?? '');
    $service = sanitize_text_field($_POST['service'] ?? '');
    $message = sanitize_textarea_field($_POST['message'] ?? '');

    $to      = get_option('admin_email');
    $subject = "[Portfolio] Yêu cầu tư vấn từ $name";
    $body    = "Tên: $name\nEmail: $email\nĐiện thoại: $phone\nWebsite: $website\nDịch vụ: $service\n\nNội dung:\n$message";

    wp_mail($to, $subject, $body);
    wp_send_json_success('ok');
}
