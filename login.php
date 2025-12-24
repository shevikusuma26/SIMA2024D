<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include_once 'config.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(isset($data->nim) && isset($data->password)) {
    $query = "SELECT id, nim, name, password FROM users WHERE nim = ?";
    $stmt = $db->prepare($query);
    $stmt->bindParam(1, $data->nim);
    $stmt->execute();
    
    if($stmt->rowCount() == 1) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if(password_verify($data->password, $row['password'])) {
            echo json_encode([
                "success" => true,
                "message" => "Login berhasil",
                "user" => [
                    "id" => $row['id'],
                    "nim" => $row['nim'],
                    "name" => $row['name']
                ]
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Password salah"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "NIM tidak ditemukan"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Data tidak lengkap"]);
}
?>