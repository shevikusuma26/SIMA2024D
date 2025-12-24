<?php
// config.php - Fixed version
class Database {
    private $host = "localhost";
    private $db_name = "sima_2024d";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $dsn = "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8mb4";
            
            $this->conn = new PDO($dsn, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            $this->conn->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
            
            // Test connection
            $this->conn->query("SELECT 1");
            
        } catch(PDOException $exception) {
            // Untuk debugging, tampilkan error detail
            $error_msg = "Database connection failed:\n";
            $error_msg .= "Error: " . $exception->getMessage() . "\n";
            $error_msg .= "Code: " . $exception->getCode() . "\n";
            $error_msg .= "DSN: mysql:host={$this->host};dbname={$this->db_name}\n";
            $error_msg .= "User: {$this->username}\n";
            
            // Log ke file error log
            error_log($error_msg);
            
            // Tampilkan untuk debugging (hapus di production)
            if ($_SERVER['HTTP_HOST'] == 'localhost') {
                die(json_encode([
                    'success' => false,
                    'message' => 'Database connection failed',
                    'error' => $exception->getMessage(),
                    'details' => [
                        'host' => $this->host,
                        'database' => $this->db_name,
                        'user' => $this->username
                    ]
                ]));
            } else {
                die(json_encode([
                    'success' => false,
                    'message' => 'Database connection error'
                ]));
            }
        }
        return $this->conn;
    }
}

// Test langsung jika file diakses langsung
if (basename($_SERVER['PHP_SELF']) == 'config.php') {
    echo "<h2>Testing Database Connection</h2>";
    try {
        $database = new Database();
        $db = $database->getConnection();
        
        if ($db) {
            echo "<p style='color: green;'>✅ Database connection SUCCESS!</p>";
            
            // Test query
            $stmt = $db->query("SHOW TABLES");
            $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
            
            echo "<p>Tables in database (" . count($tables) . "):</p>";
            echo "<ul>";
            foreach ($tables as $table) {
                echo "<li>$table</li>";
            }
            echo "</ul>";
        }
    } catch(Exception $e) {
        echo "<p style='color: red;'>❌ Error: " . $e->getMessage() . "</p>";
    }
}
?>