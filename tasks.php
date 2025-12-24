<?php
// Aktifkan error reporting untuk debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Tangani preflight request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include_once 'config.php';

// Ambil method HTTP
$method = $_SERVER['REQUEST_METHOD'];

// Ambil input berdasarkan method
if ($method == 'GET') {
    $input = $_GET;
} else {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) {
        $input = [];
    }
}

try {
    $database = new Database();
    $db = $database->getConnection();

    if (!$db) {
        throw new Exception("Database connection failed");
    }

    // Authorization check - ambil dari berbagai sumber
    $user_nim = $_GET['user_nim'] ?? $input['user_nim'] ?? '';
    
    // Debug: Log request
    error_log("Method: $method, User NIM: $user_nim");

    if (empty($user_nim)) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized: User NIM required']);
        exit;
    }

    // GET - Get tasks for user
    if ($method == 'GET') {
        $query = "SELECT * FROM tasks WHERE user_nim = ? ORDER BY 
                  CASE 
                      WHEN completed = 1 THEN 1
                      WHEN deadline <= DATE_ADD(CURDATE(), INTERVAL 3 DAY) THEN 0
                      ELSE 2
                  END, deadline ASC";
        $stmt = $db->prepare($query);
        $stmt->execute([$user_nim]);
        
        $tasks = [];
        while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $tasks[] = $row;
        }

        echo json_encode(['success' => true, 'tasks' => $tasks]);

    // POST - Create new task
    } else if ($method == 'POST') {
        // Validasi input
        if (empty($input['title']) || empty($input['deadline'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Title dan deadline harus diisi']);
            exit;
        }

        // Debug: Log input
        error_log("POST Input: " . print_r($input, true));

        // Pastikan nilai default untuk optional fields
        $title = trim($input['title']);
        $description = isset($input['description']) ? trim($input['description']) : '';
        $deadline = $input['deadline'];
        $priority = isset($input['priority']) ? $input['priority'] : 'medium';

        // Validasi priority
        $validPriorities = ['low', 'medium', 'high'];
        if (!in_array($priority, $validPriorities)) {
            $priority = 'medium';
        }

        $query = "INSERT INTO tasks (user_nim, title, description, deadline, priority) 
                  VALUES (?, ?, ?, ?, ?)";
        $stmt = $db->prepare($query);
        
        try {
            $success = $stmt->execute([
                $user_nim,
                $title,
                $description,
                $deadline,
                $priority
            ]);

            if ($success) {
                $lastId = $db->lastInsertId();
                echo json_encode([
                    'success' => true, 
                    'message' => 'Task created successfully',
                    'task_id' => $lastId
                ]);
            } else {
                $errorInfo = $stmt->errorInfo();
                error_log("Database Error: " . print_r($errorInfo, true));
                http_response_code(500);
                echo json_encode([
                    'success' => false, 
                    'message' => 'Failed to create task',
                    'error' => $errorInfo[2] ?? 'Unknown error'
                ]);
            }
        } catch (PDOException $e) {
            error_log("PDO Exception: " . $e->getMessage());
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }

    // PUT - Update task (complete or edit)
    } else if ($method == 'PUT') {
        $task_id = $_GET['id'] ?? $input['id'] ?? 0;
        
        if (isset($input['action']) && $input['action'] == 'complete') {
            // Mark as complete
            $query = "UPDATE tasks SET completed = 1, completed_at = NOW() WHERE id = ? AND user_nim = ?";
            $stmt = $db->prepare($query);
            $success = $stmt->execute([$task_id, $user_nim]);
        } else {
            // Update task details
            $query = "UPDATE tasks SET title = ?, description = ?, deadline = ?, priority = ? WHERE id = ? AND user_nim = ?";
            $stmt = $db->prepare($query);
            $success = $stmt->execute([
                $input['title'],
                $input['description'],
                $input['deadline'],
                $input['priority'],
                $task_id,
                $user_nim
            ]);
        }

        echo json_encode(['success' => $success, 'message' => $success ? 'Task updated' : 'Update failed']);

    // DELETE - Delete task
    } else if ($method == 'DELETE') {
        $task_id = $_GET['id'] ?? $input['id'] ?? 0;
        
        $query = "DELETE FROM tasks WHERE id = ? AND user_nim = ?";
        $stmt = $db->prepare($query);
        $success = $stmt->execute([$task_id, $user_nim]);

        echo json_encode(['success' => $success, 'message' => $success ? 'Task deleted' : 'Delete failed']);
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>