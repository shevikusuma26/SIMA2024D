<?php
// upload_profile.php - Fixed version with direct connection
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");

function sendResponse($success, $message, $filename = null) {
    $response = ['success' => $success, 'message' => $message];
    if ($filename) {
        $response['filename'] = $filename;
    }
    echo json_encode($response);
    exit;
}

// Check POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Only POST method allowed');
}

// Check file and NIM
if (!isset($_FILES['profile_picture']) || !isset($_POST['nim'])) {
    sendResponse(false, 'File and NIM are required');
}

$file = $_FILES['profile_picture'];
$nim = $_POST['nim'];

// Upload error check
if ($file['error'] !== UPLOAD_ERR_OK) {
    sendResponse(false, 'Upload error: ' . $file['error']);
}

// File size check
if ($file['size'] > 2 * 1024 * 1024) {
    sendResponse(false, 'File too large. Maximum size is 2MB');
}

// File type check
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
if (!in_array($file['type'], $allowedTypes)) {
    sendResponse(false, 'Only JPG, PNG, GIF, and WebP files are allowed');
}

// Create uploads directory
$uploadDir = __DIR__ . '/uploads/';
if (!is_dir($uploadDir)) {
    if (!mkdir($uploadDir, 0755, true)) {
        sendResponse(false, 'Failed to create upload directory');
    }
}

// Generate unique filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'profile_' . $nim . '_' . time() . '.' . $extension;
$filePath = $uploadDir . $filename;

// Move uploaded file
if (move_uploaded_file($file['tmp_name'], $filePath)) {
    // Update database dengan koneksi langsung
    try {
        $host = "localhost";
        $username = "root";
        $password = "";
        $database = "sima_2024d";
        
        $db = new mysqli($host, $username, $password, $database);
        
        if ($db->connect_error) {
            throw new Exception("Database connection failed: " . $db->connect_error);
        }
        
        $query = "UPDATE users SET profile_picture = ? WHERE nim = ?";
        $stmt = $db->prepare($query);
        
        if ($stmt) {
            $stmt->bind_param("ss", $filename, $nim);
            if ($stmt->execute()) {
                error_log("✅ Database updated - NIM: $nim, File: $filename");
            } else {
                error_log("❌ Database update failed: " . $stmt->error);
                // Continue anyway, file is uploaded
            }
            $stmt->close();
        } else {
            error_log("❌ Failed to prepare statement: " . $db->error);
        }
        
        $db->close();
        
    } catch (Exception $e) {
        error_log("❌ Database error: " . $e->getMessage());
        // Continue anyway, file is uploaded
    }
    
    sendResponse(true, 'Profile picture uploaded successfully', $filename);
} else {
    sendResponse(false, 'Failed to save file. Check directory permissions.');
}
?>