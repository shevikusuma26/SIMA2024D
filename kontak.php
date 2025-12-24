<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include_once 'config.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(isset($data->nama) && isset($data->email) && isset($data->pesan)) {
    $query = "INSERT INTO pesan_kontak (nama, email, pesan) VALUES (?, ?, ?)";
    $stmt = $db->prepare($query);
    
    if($stmt->execute([$data->nama, $data->email, $data->pesan])) {
        echo json_encode(["success" => true, "message" => "Pesan berhasil dikirim"]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal mengirim pesan"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Data tidak lengkap"]);
}
?>