<?php
// database.php (di root folder, bukan di folder config/)

class Database {
    private $host = "localhost";
    private $db_name = "sima_2024d";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8mb4",
                $this->username, 
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch(PDOException $exception) {
            // Untuk debugging, output error dalam format JSON
            die(json_encode([
                'success' => false,
                'message' => 'Database connection error: ' . $exception->getMessage()
            ]));
        }
        return $this->conn;
    }
}
?>