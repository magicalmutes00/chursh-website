# Church of Our Lady of Lourdes - Punnai Nager Parish Website

## Security Improvements Implemented

### 1. SQL Injection Prevention
- **Before**: Direct string interpolation in SQL queries
- **After**: PDO prepared statements with parameterized queries
- **File**: `connect.php`

### 2. Input Validation & Sanitization
- Server-side validation for all form inputs
- Email format validation using `filter_var()`
- Mobile number validation with regex pattern
- HTML entity encoding to prevent XSS attacks
- **Files**: `config.php`, `connect.php`

### 3. Database Integration
- Complete database connection using PDO
- Proper error handling with try-catch blocks
- Configuration separated into `config.php`
- Error logging instead of exposing details to users

### 4. Form Field Names Fixed
- **Before**: `your name`, `emailid`, `mobile no:`, `your message`
- **After**: `name`, `email`, `mobile`, `message`
- Proper naming conventions following best practices

### 5. AJAX Form Submission
- Asynchronous form submission without page reload
- User-friendly loading states
- Success/error message display
- Form reset on successful submission
- **File**: `js/main.js`

### 6. Typos Fixed
- "Church of our lady louders" → "Church of Our Lady of Lourdes"
- "Contact As" → "Contact Us"
- "LatesT" → "Latest"

## Files Modified

1. **connect.php** - Complete rewrite with security best practices
2. **config.php** - New file for database configuration
3. **contact.html** - Updated form fields and structure
4. **js/main.js** - AJAX form handling implementation
5. **All HTML files** - Typo corrections

## Database Setup

Run the SQL script to create the database and table:

```bash
mysql -u root -p < database.sql
```

## Configuration

Edit `config.php` to match your server environment:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'contact_form_db');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

## Security Features

- ✅ Prepared statements (SQL injection prevention)
- ✅ Input validation and sanitization
- ✅ XSS protection via htmlspecialchars()
- ✅ Proper error handling
- ✅ No sensitive data exposure
- ✅ HTTP status codes for API responses
- ✅ JSON response format

## Recommendations for Further Improvement

1. **Add CSRF Protection**: Implement CSRF tokens for forms
2. **Rate Limiting**: Add rate limiting to prevent abuse
3. **HTTPS**: Ensure the site runs over HTTPS
4. **Authentication**: Implement admin authentication if needed
5. **Email Notifications**: Add email sending functionality
6. **CAPTCHA**: Add CAPTCHA to prevent bot submissions
7. **Move config.php**: Place config.php outside web root
8. **Environment Variables**: Use .env files for sensitive config

## Testing

To test the contact form:

1. Set up a local PHP server or deploy to a web server
2. Create the database using `database.sql`
3. Update `config.php` with your database credentials
4. Open `contact.html` in a browser
5. Submit the form and verify database insertion

