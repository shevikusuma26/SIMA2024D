<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

try {
    $database = new Database();
    $db = $database->getConnection();

    if (!$db) {
        throw new Exception("Database connection failed");
    }

    $user_nim = $_GET['user_nim'] ?? '';
    
    if (empty($user_nim)) {
        echo json_encode(['success' => false, 'message' => 'User NIM required']);
        exit;
    }

    $query = "SELECT 
                COUNT(*) as total,
                SUM(completed = 0) as pending,
                SUM(completed = 1) as completed,
                SUM(completed = 0 AND deadline <= DATE_ADD(CURDATE(), INTERVAL 3 DAY)) as urgent
              FROM tasks 
              WHERE user_nim = ?";
    
    $stmt = $db->prepare($query);
    $stmt->execute([$user_nim]);
    $stats = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'stats' => $stats]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>