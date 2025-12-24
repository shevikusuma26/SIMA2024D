<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Tambahkan ini untuk CORS

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

if (!isset($_FILES['profile_picture']) || !isset($_POST['nim'])) {
    echo json_encode(['success' => false, 'message' => 'Missing parameters']);
    exit;
}

$uploadDir = 'uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$file = $_FILES['profile_picture'];
$nim = $_POST['nim'];

// Validasi file
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
if (!in_array($file['type'], $allowedTypes)) {
    echo json_encode(['success' => false, 'message' => 'File type not allowed']);
    exit;
}

if ($file['size'] > 2 * 1024 * 1024) {
    echo json_encode(['success' => false, 'message' => 'File too large']);
    exit;
}

// Generate unique filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'profile_' . $nim . '_' . time() . '.' . $extension;

if (move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
    // Update database - ubah dari 'db_config.php' menjadi 'config.php'
    require_once 'config.php';
    $db = new Database();
    
    // Gunakan PDO seperti di file lain
    $query = "UPDATE users SET profile_picture = ? WHERE nim = ?";
    $stmt = $db->prepare($query);
    
    if ($stmt->execute([$filename, $nim])) {
        echo json_encode(['success' => true, 'filename' => $filename]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Database update failed']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Upload failed']);
}
?>