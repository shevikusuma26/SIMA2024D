<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

include_once 'config.php';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT nim, nama, email, foto FROM anggota_kelas ORDER BY nama";
$stmt = $db->prepare($query);
$stmt->execute();

$anggota = [];
while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    $anggota[] = $row;
}

echo json_encode($anggota);
?>