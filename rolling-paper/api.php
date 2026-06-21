<?php
// api.php - RESTful endpoints for messages
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Origin: *"); // Adjust for production

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Fetch all messages
    try {
        $stmt = $pdo->query("SELECT * FROM messages ORDER BY created_at DESC");
        $messages = $stmt->fetchAll();
        echo json_encode(["status" => "success", "data" => $messages]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Could not fetch messages"]);
    }
} elseif ($method === 'POST') {
    // Add a new message
    $input = json_decode(file_get_contents('php://input'), true);
    
    $author = htmlspecialchars(strip_tags($input['author'] ?? 'Anonymous'));
    $content = htmlspecialchars(strip_tags($input['content'] ?? ''));
    $color = htmlspecialchars(strip_tags($input['color'] ?? 'glass')); // Added color support for cards
    $emoji = htmlspecialchars(strip_tags($input['emoji'] ?? '😊')); // Added emoji support
    
    if (empty($content)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Content is required"]);
        exit;
    }
    
    try {
        $stmt = $pdo->prepare("INSERT INTO messages (author, content, color, emoji) VALUES (?, ?, ?, ?)");
        $stmt->execute([$author, $content, $color, $emoji]);
        echo json_encode(["status" => "success", "message" => "Message added successfully", "id" => $pdo->lastInsertId()]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Could not add message"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
