<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'cart_items' => 'required|array|min:1',
            'cart_items.*.id' => 'required|integer|exists:products,id',
            'cart_items.*.quantity' => 'required|integer|min:1|max:10',
            'cart_items.*.type' => ['required', Rule::in(['buy', 'rent'])],
            'cart_items.*.rental_duration' => 'required_if:cart_items.*.type,rent|integer|min:1|max:30',
            
            'customer_info' => 'required|array',
            'customer_info.name' => 'required|string|max:255|regex:/^[a-zA-Z\s\u0600-\u06FF]+$/',
            'customer_info.email' => 'required|email|max:255|filter:sanitize_email',
            'customer_info.phone' => 'required|string|regex:/^[0-9+\-\s()]+$/|max:20',
            'customer_info.address' => 'required|string|max:500',
            'customer_info.city' => 'required|string|max:100|regex:/^[a-zA-Z\s\u0600-\u06FF]+$/',
            
            'rental_start_date' => 'nullable|date|after:today|before:' . now()->addYear(),
            'special_instructions' => 'nullable|string|max:1000',
        ];
    }

    /**
     * Get custom error messages
     */
    public function messages(): array
    {
        return [
            'cart_items.required' => 'Cart cannot be empty',
            'cart_items.*.id.exists' => 'One or more products are no longer available',
            'cart_items.*.quantity.max' => 'Maximum quantity per item is 10',
            'cart_items.*.type.in' => 'Invalid order type. Must be buy or rent',
            'customer_info.name.regex' => 'Name can only contain letters and spaces',
            'customer_info.email.filter' => 'Invalid email format',
            'customer_info.phone.regex' => 'Invalid phone number format',
            'customer_info.city.regex' => 'City name can only contain letters and spaces',
            'rental_start_date.after' => 'Rental start date must be in the future',
            'rental_start_date.before' => 'Rental start date cannot be more than a year from now',
            'special_instructions.max' => 'Special instructions cannot exceed 1000 characters',
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Sanitize and prepare data
        if ($this->has('customer_info')) {
            $customerInfo = $this->customer_info;
            
            // Sanitize name and city (remove extra spaces, trim)
            if (isset($customerInfo['name'])) {
                $customerInfo['name'] = preg_replace('/\s+/', ' ', trim($customerInfo['name']));
            }
            
            if (isset($customerInfo['city'])) {
                $customerInfo['city'] = preg_replace('/\s+/', ' ', trim($customerInfo['city']));
            }
            
            // Sanitize phone (remove all non-numeric except +, -, (), spaces)
            if (isset($customerInfo['phone'])) {
                $customerInfo['phone'] = preg_replace('/[^0-9+\-\s()]/', '', $customerInfo['phone']);
            }
            
            $this->merge(['customer_info' => $customerInfo]);
        }
    }

    /**
     * Handle a failed validation attempt.
     */
    protected function failedValidation(\Illuminate\Contracts\Validation\Validator $validator): void
    {
        throw new \Illuminate\Validation\ValidationException($validator, response()->json([
            'message' => 'The given data was invalid.',
            'errors' => $validator->errors()
        ], 422));
    }
}