<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

$input = json_decode(file_get_contents('php://input'), true);

try {
    $database = new Database();
    $db = $database->getConnection();

    if (!$db) {
        throw new Exception("Database connection failed");
    }

    if ($_SERVER['REQUEST_METHOD'] == 'POST') {
        $action = $input['action'] ?? '';
        
        if ($action == 'login') {
            $nim = $input['nim'] ?? '';
            $password = $input['password'] ?? '';
            
            if (empty($nim) || empty($password)) {
                echo json_encode(['success' => false, 'message' => 'NIM dan password harus diisi']);
                exit;
            }
            
            $query = "SELECT * FROM users WHERE nim = ?";
            $stmt = $db->prepare($query);
            $stmt->execute([$nim]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($user && password_verify($password, $user['password'])) {
                unset($user['password']);
                echo json_encode([
                    'success' => true, 
                    'message' => 'Login berhasil',
                    'user' => $user
                ]);
            } else {
                echo json_encode(['success' => false, 'message' => 'NIM atau password salah']);
            }
        }
    }

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>