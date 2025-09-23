<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Security Settings
    |--------------------------------------------------------------------------
    |
    | Here you can configure various security settings for your application.
    |
    */

    /*
    |--------------------------------------------------------------------------
    | Rate Limiting
    |--------------------------------------------------------------------------
    |
    | Configure rate limiting settings for different types of requests.
    |
    */
    'rate_limiting' => [
        'enabled' => env('RATE_LIMITING_ENABLED', true),
        'default_max_attempts' => env('RATE_LIMIT_MAX_ATTEMPTS', 60),
        'default_decay_minutes' => env('RATE_LIMIT_DECAY_MINUTES', 1),
        
        'login_attempts' => env('LOGIN_RATE_LIMIT', 5),
        'login_decay_minutes' => env('LOGIN_RATE_DECAY', 15),
        
        'order_attempts' => env('ORDER_RATE_LIMIT', 5),
        'order_decay_minutes' => env('ORDER_RATE_DECAY', 10),
    ],

    /*
    |--------------------------------------------------------------------------
    | File Upload Security
    |--------------------------------------------------------------------------
    |
    | Configure file upload security settings.
    |
    */
    'file_uploads' => [
        'enabled' => env('FILE_UPLOAD_SECURITY_ENABLED', true),
        'max_file_size' => env('MAX_FILE_SIZE', 10485760), // 10MB in bytes
        
        'allowed_extensions' => [
            'images' => ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'],
            'documents' => ['pdf', 'doc', 'docx', 'txt'],
            'spreadsheets' => ['xls', 'xlsx', 'csv'],
        ],
        
        'allowed_mime_types' => [
            'image/jpeg',
            'image/png', 
            'image/gif',
            'image/webp',
            'image/svg+xml',
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/csv',
        ],

        'virus_scan_enabled' => env('VIRUS_SCAN_ENABLED', false),
    ],

    /*
    |--------------------------------------------------------------------------
    | Input Sanitization
    |--------------------------------------------------------------------------
    |
    | Configure input sanitization settings.
    |
    */
    'input_sanitization' => [
        'enabled' => env('INPUT_SANITIZATION_ENABLED', true),
        'strip_tags' => env('STRIP_TAGS_ENABLED', true),
        'remove_null_bytes' => env('REMOVE_NULL_BYTES_ENABLED', true),
        'trim_whitespace' => env('TRIM_WHITESPACE_ENABLED', true),
    ],

    /*
    |--------------------------------------------------------------------------
    | Security Headers
    |--------------------------------------------------------------------------
    |
    | Configure security headers to be sent with responses.
    |
    */
    'headers' => [
        'enabled' => env('SECURITY_HEADERS_ENABLED', true),
        
        'x_frame_options' => env('X_FRAME_OPTIONS', 'DENY'),
        'x_xss_protection' => env('X_XSS_PROTECTION', '1; mode=block'),
        'x_content_type_options' => env('X_CONTENT_TYPE_OPTIONS', 'nosniff'),
        'referrer_policy' => env('REFERRER_POLICY', 'strict-origin-when-cross-origin'),
        
        'hsts_enabled' => env('HSTS_ENABLED', false), // Enable in production
        'hsts_max_age' => env('HSTS_MAX_AGE', 31536000), // 1 year
        'hsts_include_subdomains' => env('HSTS_INCLUDE_SUBDOMAINS', true),
        'hsts_preload' => env('HSTS_PRELOAD', true),
        
        'csp_enabled' => env('CSP_ENABLED', true),
        'csp_report_only' => env('CSP_REPORT_ONLY', false),
    ],

    /*
    |--------------------------------------------------------------------------
    | Admin Security
    |--------------------------------------------------------------------------
    |
    | Configure additional security measures for admin accounts.
    |
    */
    'admin' => [
        'require_2fa' => env('ADMIN_REQUIRE_2FA', false),
        'session_timeout' => env('ADMIN_SESSION_TIMEOUT', 3600), // 1 hour
        'ip_whitelist_enabled' => env('ADMIN_IP_WHITELIST_ENABLED', false),
        'allowed_ips' => env('ADMIN_ALLOWED_IPS', ''),
    ],

    /*
    |--------------------------------------------------------------------------
    | Password Security
    |--------------------------------------------------------------------------
    |
    | Configure password security requirements.
    |
    */
    'passwords' => [
        'min_length' => env('PASSWORD_MIN_LENGTH', 8),
        'require_uppercase' => env('PASSWORD_REQUIRE_UPPERCASE', true),
        'require_lowercase' => env('PASSWORD_REQUIRE_LOWERCASE', true),
        'require_numbers' => env('PASSWORD_REQUIRE_NUMBERS', true),
        'require_symbols' => env('PASSWORD_REQUIRE_SYMBOLS', false),
        'prevent_common_passwords' => env('PASSWORD_PREVENT_COMMON', true),
    ],

];