<?php
// pengumuman.php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

try {
    $database = new Database();
    $db = $database->getConnection();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // GET semua pengumuman
        $query = "SELECT id, judul, isi, tanggal, created_at 
                  FROM pengumuman 
                  ORDER BY tanggal DESC, created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        
        $pengumuman = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'data' => $pengumuman,
            'count' => count($pengumuman)
        ]);
        
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (isset($input['action'])) {
            if ($input['action'] === 'addPengumuman') {
                // Validasi input
                if (empty($input['judul']) || empty($input['isi']) || empty($input['tanggal'])) {
                    echo json_encode(['success' => false, 'message' => 'Data tidak lengkap']);
                    exit;
                }
                
                $judul = trim($input['judul']);
                $isi = trim($input['isi']);
                $tanggal = trim($input['tanggal']);
                
                $query = "INSERT INTO pengumuman (judul, isi, tanggal) 
                          VALUES (:judul, :isi, :tanggal)";
                $stmt = $db->prepare($query);
                
                $stmt->bindParam(":judul", $judul);
                $stmt->bindParam(":isi", $isi);
                $stmt->bindParam(":tanggal", $tanggal);
                
                if ($stmt->execute()) {
                    echo json_encode([
                        'success' => true, 
                        'message' => 'Pengumuman berhasil ditambahkan',
                        'id' => $db->lastInsertId()
                    ]);
                } else {
                    echo json_encode(['success' => false, 'message' => 'Gagal menyimpan pengumuman']);
                }
            }
        } else {
            echo json_encode(['success' => false, 'message' => 'Action tidak valid']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    }
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false, 
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>