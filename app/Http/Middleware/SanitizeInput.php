<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SanitizeInput
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $input = $request->all();
        
        // Skip sanitization for certain fields that might need HTML
        $skipFields = ['description', 'detailed_description', 'content', 'notes'];
        
        // Sanitize all input data
        array_walk_recursive($input, function (&$input, $key) use ($skipFields) {
            if (is_string($input) && !in_array($key, $skipFields)) {
                // Remove potential XSS attempts (but allow basic formatting)
                $input = strip_tags($input, '<br><p><strong><em>');
                // Remove null bytes
                $input = str_replace(chr(0), '', $input);
                // Trim whitespace
                $input = trim($input);
            } elseif (is_string($input)) {
                // For description fields, just remove dangerous tags but keep formatting
                $input = strip_tags($input, '<br><p><strong><em><ul><ol><li><h1><h2><h3><h4><h5><h6>');
                // Remove null bytes
                $input = str_replace(chr(0), '', $input);
                // Trim whitespace
                $input = trim($input);
            }
        });

        // Replace the request input with sanitized data
        $request->replace($input);

        return $next($request);
    }
}