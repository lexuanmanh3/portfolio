<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'Portfolio' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'Id@=v]Fr.+<c0x*alUVL8e dlBsot^W4( fU*E,[uTlh.LB>(`Ra~8v{5>W$S_Gj' );
define( 'SECURE_AUTH_KEY',  '$0UU@^MzM;&&;ApfY$ARrNDqf(0H[:TN7+A2^B*Hm()A#j?DA0q.mzQR5+!.Msa ' );
define( 'LOGGED_IN_KEY',    'i>`5?uY]MGdKO;TWhPnW>hM7E7``Jy.bH/g4(q|}2Tu;`Jx8)bUp1oY]@B$0G<fV' );
define( 'NONCE_KEY',        '(<>gjwG`wq`^7cBUwMUY5rL{Xh/d>rRJG35{QT+fV^OnXUV`!Fvel]sj:!V/;TeC' );
define( 'AUTH_SALT',        'R3R3EN3s! FW9|`y8,6//K[FuDIJCsiOVUkne*LI=bp!.K+T><]8)7#_Kq_H#t=h' );
define( 'SECURE_AUTH_SALT', 'hc([QE/2VZ<O%6H3762eELcZqE7s~>R:_(WTQ}aj!(-)+q<mjXK,}[[hX7qg9X7*' );
define( 'LOGGED_IN_SALT',   '{lI_fJtDcn5/b~o#}vx0)4n1=$AoO/YkSrD}a*d7Q2zslon8>`=55L,<h,Fq/aTR' );
define( 'NONCE_SALT',       'EBF?I1y5yNjEX!|`y}3|z!)es8{0ln,oMHfrz9cW_>dffwEVMNU$9rc~k^^SruNL' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
