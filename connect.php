<?php
/**
 * Contact Form Handler
 * 
 * This script processes contact form submissions securely.
 * - Uses prepared statements to prevent SQL injection
 * - Validates and sanitizes all input
 * - Returns JSON responses for AJAX handling
 */

require_once 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve and sanitize form data
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $mobile = trim($_POST['mobile'] ?? '');
    $message = trim($_POST['message'] ?? '');

    // Validate form data
    if (empty($name) || empty($email) || empty($mobile) || empty($message)) {
        jsonResponse(false, 'All fields are required.', [], 400);
    }

    if (!isValidEmail($email)) {
        jsonResponse(false, 'Invalid email format.', [], 400);
    }

    if (!isValidMobile($mobile)) {
        jsonResponse(false, 'Invalid mobile number.', [], 400);
    }

    try {
        // Get database connection
        $pdo = getDbConnection();
        
        // Insert data using prepared statement (prevents SQL injection)
        $stmt = $pdo->prepare("INSERT INTO contacts (name, email, mobile, message) VALUES (:name, :email, :mobile, :message)");
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':mobile' => $mobile,
            ':message' => $message
        ]);
        
        // Return success response
        jsonResponse(true, 'Thank you! Your message has been sent successfully.', [
            'name' => sanitizeInput($name),
            'email' => sanitizeInput($email),
            'mobile' => sanitizeInput($mobile)
        ], 200);
        
    } catch (PDOException $e) {
        // Log error internally, don't expose details to user
        error_log("Database error: " . $e->getMessage());
        jsonResponse(false, 'Unable to process your request. Please try again later.', [], 500);
    }
} else {
    jsonResponse(false, 'Invalid request method.', [], 405);
}
?>