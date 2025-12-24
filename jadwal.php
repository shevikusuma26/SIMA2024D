<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

include_once 'config.php';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT * FROM jadwal_kuliah ORDER BY 
          FIELD(hari, 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'), 
          jam";
$stmt = $db->prepare($query);
$stmt->execute();

$jadwal = [];
while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    $jadwal[] = $row;
}

echo json_encode($jadwal);
?>