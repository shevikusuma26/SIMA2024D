<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

// Ubah dari 'api/config.php' menjadi 'config.php'
require_once 'config.php';

class API {
    private $db;

    public function __construct() {
        $this->db = new Database();
    }

    // Get user profile
    public function getUserProfile($nim) {
        $query = "SELECT nim, name, email, phone, bio, profile_picture FROM users WHERE nim = ?";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("s", $nim);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            return $result->fetch_assoc();
        }
        return null;
    }

    // Get user statistics
    public function getUserStats($nim) {
        $query = "SELECT 
                    COUNT(*) as total_tasks,
                    SUM(completed = 1) as completed_tasks,
                    SUM(completed = 0) as pending_tasks
                  FROM tasks WHERE user_nim = ?";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("s", $nim);
        $stmt->execute();
        $result = $stmt->get_result();
        
        return $result->fetch_assoc();
    }

    // Get all users (for member list)
    public function getAllUsers($exclude_nim = null) {
        $query = "SELECT nim, name, email, profile_picture FROM users";
        if ($exclude_nim) {
            $query .= " WHERE nim != ?";
            $stmt = $this->db->prepare($query);
            $stmt->bind_param("s", $exclude_nim);
        } else {
            $stmt = $this->db->prepare($query);
        }
        
        $stmt->execute();
        $result = $stmt->get_result();
        $users = [];
        
        while ($row = $result->fetch_assoc()) {
            $users[] = $row;
        }
        return $users;
    }

    // Update user profile
    public function updateUserProfile($nim, $data) {
        $query = "UPDATE users SET name = ?, email = ?, phone = ?, bio = ? WHERE nim = ?";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("sssss", $data['name'], $data['email'], $data['phone'], $data['bio'], $nim);
        return $stmt->execute();
    }

    // Update profile picture
    public function updateProfilePicture($nim, $filename) {
        $query = "UPDATE users SET profile_picture = ? WHERE nim = ?";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("ss", $filename, $nim);
        return $stmt->execute();
    }

    // Send message
    public function sendMessage($sender_nim, $receiver_nim, $message) {
        $query = "INSERT INTO messages (sender_nim, receiver_nim, message) VALUES (?, ?, ?)";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("sss", $sender_nim, $receiver_nim, $message);
        return $stmt->execute();
    }

    // Get messages between two users
    public function getMessages($user1_nim, $user2_nim) {
        $query = "SELECT m.*, u.name as sender_name 
                  FROM messages m 
                  JOIN users u ON m.sender_nim = u.nim 
                  WHERE (sender_nim = ? AND receiver_nim = ?) 
                     OR (sender_nim = ? AND receiver_nim = ?)
                  ORDER BY created_at ASC";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("ssss", $user1_nim, $user2_nim, $user2_nim, $user1_nim);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $messages = [];
        while ($row = $result->fetch_assoc()) {
            $messages[] = $row;
        }
        return $messages;
    }

    // Mark messages as read
    public function markMessagesAsRead($sender_nim, $receiver_nim) {
        $query = "UPDATE messages SET is_read = 1 WHERE sender_nim = ? AND receiver_nim = ? AND is_read = 0";
        $stmt = $this->db->prepare($query);
        $stmt->bind_param("ss", $sender_nim, $receiver_nim);
        return $stmt->execute();
    }
}

// Handle requests
$api = new API();
$method = $_SERVER['REQUEST_METHOD'];

// Get path info safely
$path_info = isset($_SERVER['PATH_INFO']) ? trim($_SERVER['PATH_INFO'], '/') : '';
$request = $path_info ? explode('/', $path_info) : [];

$input = json_decode(file_get_contents('php://input'), true);

switch ($method) {
    case 'GET':
        if (isset($_GET['action'])) {
            switch ($_GET['action']) {
                case 'getProfile':
                    $nim = $_GET['nim'] ?? '';
                    echo json_encode($api->getUserProfile($nim));
                    break;
                case 'getStats':
                    $nim = $_GET['nim'] ?? '';
                    echo json_encode($api->getUserStats($nim));
                    break;
                case 'getUsers':
                    $exclude_nim = $_GET['exclude_nim'] ?? null;
                    echo json_encode($api->getAllUsers($exclude_nim));
                    break;
                case 'getMessages':
                    $user1 = $_GET['user1'] ?? '';
                    $user2 = $_GET['user2'] ?? '';
                    echo json_encode($api->getMessages($user1, $user2));
                    break;
            }
        }
        break;
        
    case 'POST':
        if (isset($input['action'])) {
            switch ($input['action']) {
                case 'updateProfile':
                    $result = $api->updateUserProfile($input['nim'] ?? '', $input['data'] ?? []);
                    echo json_encode(['success' => $result]);
                    break;
                case 'sendMessage':
                    $result = $api->sendMessage(
                        $input['sender_nim'] ?? '', 
                        $input['receiver_nim'] ?? '', 
                        $input['message'] ?? ''
                    );
                    echo json_encode(['success' => $result]);
                    break;
                case 'markAsRead':
                    $result = $api->markMessagesAsRead(
                        $input['sender_nim'] ?? '', 
                        $input['receiver_nim'] ?? ''
                    );
                    echo json_encode(['success' => $result]);
                    break;
                case 'updateProfilePicture':
                    $result = $api->updateProfilePicture(
                        $input['nim'] ?? '', 
                        $input['filename'] ?? ''
                    );
                    echo json_encode(['success' => $result]);
                    break;
            }
        }
        break;
}
?>