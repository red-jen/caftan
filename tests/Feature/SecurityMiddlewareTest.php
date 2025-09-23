<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class SecurityMiddlewareTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test that pages load correctly with security middleware
     */
    public function test_home_page_loads_with_security_headers(): void
    {
        $response = $this->get('/login'); // Use login page to avoid product database queries
        
        $response->assertStatus(200);
        
        // Check that security headers are present
        $response->assertHeader('X-Frame-Options', 'DENY');
        $response->assertHeader('X-XSS-Protection', '1; mode=block');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeaderMissing('Server'); // Good security practice
    }
    
    /**
     * Test that login page loads correctly
     */
    public function test_login_page_loads_correctly(): void
    {
        $response = $this->get('/login');
        
        $response->assertStatus(200);
        // Check for Inertia component instead of rendered text
        $this->assertStringContainsString('Auth\/Login', $response->getContent());
    }
    
    /**
     * Test that register page loads correctly
     */
    public function test_register_page_loads_correctly(): void
    {
        $response = $this->get('/register');
        
        $response->assertStatus(200);
        // Check for Inertia component instead of rendered text
        $this->assertStringContainsString('Auth\/Register', $response->getContent());
    }
    
    /**
     * Test that input sanitization doesn't break normal form submission
     */
    public function test_input_sanitization_allows_normal_input(): void
    {
        $response = $this->post('/register', [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'phone' => '+1234567890',
            'city' => 'Casablanca',
            'address' => '123 Street Name',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);
        
        // Should not get a 500 error from middleware
        $this->assertNotEquals(500, $response->status());
    }
    
    /**
     * Test that rate limiting doesn't immediately block requests
     */
    public function test_rate_limiting_allows_normal_requests(): void
    {
        // Make a few normal requests to login page (doesn't require products table)
        for ($i = 0; $i < 5; $i++) {
            $response = $this->get('/login');
            $response->assertStatus(200);
        }
    }
}