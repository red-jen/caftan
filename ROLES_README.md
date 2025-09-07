# QeftAN Role System Documentation

## User Roles Implementation

### Overview

The QeftAN application now supports two distinct user roles:

-   **Customer**: Regular users who can browse and purchase caftans
-   **Admin**: Administrative users who can manage the store, users, and products

### Database Schema

A `role` column has been added to the `users` table:

-   Type: `ENUM('customer', 'admin')`
-   Default: `customer`
-   Location: After the `email` column

### Sample User Accounts

#### Admin Accounts

1. **Admin User**

    - Email: `admin@qeftan.com`
    - Password: `password`
    - Role: `admin`

2. **Store Manager**
    - Email: `manager@qeftan.com`
    - Password: `password`
    - Role: `admin`

#### Customer Account

-   **Customer User**
    -   Email: `customer@qeftan.com`
    -   Password: `password`
    -   Role: `customer`

### User Model Methods

```php
$user->isAdmin()        // Returns true if user is admin
$user->isCustomer()     // Returns true if user is customer
$user->hasRole('admin') // Check specific role
```

### Routes

#### Public Routes

-   `/` - Home page
-   `/collection` - Product collection
-   `/about` - About page
-   `/contact` - Contact page

#### Customer Routes (requires auth)

-   `/dashboard` - Customer dashboard
-   `/profile` - Profile management

#### Admin Routes (requires auth + admin role)

-   `/admin/dashboard` - Admin dashboard with statistics
-   `/admin/users` - User management
-   `/admin/users/{user}/role` - Update user role (PATCH)
-   `/admin/users/{user}` - Delete user (DELETE)

### Middleware

-   `admin` - Protects admin routes, redirects non-admins with 403 error

### Navigation Features

-   **Role-based navigation**: Different dashboard links for admins vs customers
-   **Visual indicators**: Admin users see a red "👑 Admin" badge
-   **Automatic redirection**: Dashboard route redirects admins to admin panel

### Admin Dashboard Features

1. **Statistics Overview**

    - Total users count
    - Customer count
    - Admin count
    - New registrations this week

2. **User Management**

    - View all users in paginated table
    - Toggle user roles (customer ↔ admin)
    - Delete users (except current user)
    - Visual role indicators

3. **Quick Actions**
    - Manage Users
    - Manage Products (placeholder)
    - View Analytics (placeholder)

### Security Features

-   Admins cannot delete their own accounts
-   Admins cannot change their own roles via the UI
-   Middleware protection on all admin routes
-   Role-based access control

### Testing the Role System

1. **Login as Admin**:

    - Visit `/login`
    - Email: `admin@qeftan.com`
    - Password: `password`
    - Should redirect to `/admin/dashboard`

2. **Login as Customer**:

    - Visit `/login`
    - Email: `customer@qeftan.com`
    - Password: `password`
    - Should stay on `/dashboard`

3. **Admin Features**:
    - Access `/admin/users` to manage users
    - Change user roles
    - View statistics

### Future Enhancements

-   Product management for admins
-   Order management
-   Customer order history
-   Role-based permissions for specific features
-   Email notifications for role changes

### File Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   └── Admin/
│   │       └── AdminDashboardController.php
│   └── Middleware/
│       └── AdminMiddleware.php
├── Models/
│   └── User.php (updated with role methods)
database/
├── migrations/
│   └── 2025_08_19_122321_add_role_to_users_table.php
└── seeders/
    └── UserRoleSeeder.php
resources/
└── js/
    ├── Components/
    │   └── Navigation.jsx (updated with role indicators)
    └── Pages/
        └── Admin/
            ├── Dashboard.jsx
            └── Users.jsx
```

This role system provides a solid foundation for a multi-user e-commerce platform with clear separation between customer and administrative functions.
