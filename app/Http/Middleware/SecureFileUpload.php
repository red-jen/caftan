<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecureFileUpload
{
    /**
     * Allowed file extensions and MIME types
     */
    protected array $allowedExtensions = [
        'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg',
        'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt'
    ];

    protected array $allowedMimeTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
        'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/plain'
    ];

    /**
     * Maximum file size in bytes (10MB)
     */
    protected int $maxFileSize = 10 * 1024 * 1024;

    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->hasFile('file') || $request->hasFile('image') || $request->hasFile('images')) {
            $files = [];
            
            // Collect all uploaded files
            if ($request->hasFile('file')) {
                $files[] = $request->file('file');
            }
            if ($request->hasFile('image')) {
                $files[] = $request->file('image');
            }
            if ($request->hasFile('images')) {
                $images = $request->file('images');
                if (is_array($images)) {
                    $files = array_merge($files, $images);
                } else {
                    $files[] = $images;
                }
            }

            foreach ($files as $file) {
                if ($file && $file->isValid()) {
                    // Check file size
                    if ($file->getSize() > $this->maxFileSize) {
                        return response()->json([
                            'error' => 'File size exceeds maximum allowed size of 10MB'
                        ], 422);
                    }

                    // Check file extension
                    $extension = strtolower($file->getClientOriginalExtension());
                    if (!in_array($extension, $this->allowedExtensions)) {
                        return response()->json([
                            'error' => 'File type not allowed. Allowed types: ' . implode(', ', $this->allowedExtensions)
                        ], 422);
                    }

                    // Check MIME type
                    $mimeType = $file->getMimeType();
                    if (!in_array($mimeType, $this->allowedMimeTypes)) {
                        return response()->json([
                            'error' => 'Invalid file type detected'
                        ], 422);
                    }

                    // Additional security check: scan file content for malicious patterns
                    if ($this->containsMaliciousContent($file)) {
                        return response()->json([
                            'error' => 'File contains potentially malicious content'
                        ], 422);
                    }
                }
            }
        }

        return $next($request);
    }

    /**
     * Check if file contains malicious content
     */
    protected function containsMaliciousContent($file): bool
    {
        $content = file_get_contents($file->getRealPath());
        
        // Check for common malicious patterns
        $maliciousPatterns = [
            '/<\?php/i',
            '/<%/i',
            '/<script/i',
            '/javascript:/i',
            '/vbscript:/i',
            '/onload=/i',
            '/onerror=/i',
        ];

        foreach ($maliciousPatterns as $pattern) {
            if (preg_match($pattern, $content)) {
                return true;
            }
        }

        return false;
    }
}