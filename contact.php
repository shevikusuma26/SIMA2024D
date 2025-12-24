<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

$input = json_decode(file_get_contents('php://input'), true);

try {
    $database = new Database();
    $db = $database->getConnection();

    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($input['action'])) {
        
        if ($input['action'] === 'sendContact') {
            if (empty($input['nama']) || empty($input['email']) || empty($input['pesan'])) {
                echo json_encode(['success' => false, 'message' => 'Data tidak lengkap']);
                exit;
            }
            
            $nama = trim($input['nama']);
            $email = trim($input['email']);
            $pesan = trim($input['pesan']);
            
            $query = "INSERT INTO pesan_kontak (nama, email, pesan) VALUES (:nama, :email, :pesan)";
            $stmt = $db->prepare($query);
            
            $stmt->bindParam(":nama", $nama);
            $stmt->bindParam(":email", $email);
            $stmt->bindParam(":pesan", $pesan);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true, 
                    'message' => 'Pesan berhasil dikirim ke database',
                    'id' => $db->lastInsertId()
                ]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Gagal menyimpan pesan']);
            }
        }
        
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid request method or action']);
    }
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false, 
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>