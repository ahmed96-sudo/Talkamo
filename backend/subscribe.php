<?php
require_once 'conn.php'; // Include the database connection file

require_once __DIR__ . '/cors.php';
header('Content-Type: application/json');

// Handle the CORS preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// =================================================================
// 3. Request Router (GET vs POST)
// =================================================================
/* if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $action = $_GET['action'] ?? '';

    switch ($action) {
        case 'get_total_views':
            $sql = "SELECT SUM(views) AS total_views FROM posts";
            $result = $conn->query($sql);
            if ($result) {
                $row = $result->fetch_assoc();
                // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
                $total_views = $row['total_views'] ?? 0;
                echo json_encode(['success' => true, 'data' => ['total_views' => (int)$total_views]]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
            }
            break;

        // --- You will add other cases here for different actions ---
        case 'get_total_drafts':
            $sql = "SELECT COUNT(*) AS draft_count FROM posts WHERE status = 'draft'";
            $result = $conn->query($sql);
            if ($result) {
                $row = $result->fetch_assoc();
                $draft_count = $row['draft_count'] ?? 0;
                echo json_encode(['success' => true, 'data' => ['draft_count' => (int)$draft_count]]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
            }
            break;

        case 'get_total_published':
            $sql = "SELECT COUNT(*) AS publish_count FROM posts WHERE status = 'published'";
            $result = $conn->query($sql);
            if ($result) {
                $row = $result->fetch_assoc();
                $publish_count = $row['publish_count'] ?? 0;
                echo json_encode(['success' => true, 'data' => ['publish_count' => (int)$publish_count]]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
            }
            break;

        case 'get_total_posts':
            $sql = "SELECT COUNT(*) AS posts_count FROM posts ORDER BY id DESC";
            $result = $conn->query($sql);
            if ($result) {
                $row = $result->fetch_assoc();
                $posts_count = $row['posts_count'] ?? 0;
                echo json_encode(['success' => true, 'data' => ['posts_count' => (int)$posts_count]]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
            }
            break;

        case 'get_posts':
            $sql = "
                SELECT
                    p.*,
                    a.author_name
                FROM posts AS p
                JOIN authors AS a ON p.Author = a.id
                ORDER BY p.id ASC
            ";
            $result = $conn->query($sql);
            $posts = [];
            if ($result->num_rows > 0) {
                while ($row = $result->fetch_assoc()) {
                    $posts[] = $row;
                }
                echo json_encode(['success' => true, 'posts' => $posts]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
            }
            break;
        default:
            // Handle requests with no or an unknown action
            echo json_encode(['success' => false, 'message' => 'Unknown API action.']);
            break;
    }



} 
elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $id = $_GET['id'] ?? '';
    $stmt = $conn->prepare("DELETE FROM posts WHERE id = ?;");
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Post deleted successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error deleting post: ' . $stmt->error]);
    }
} 
elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {

    $json_data = file_get_contents('php://input');
    $data = json_decode($json_data, true);

    $title = $data['title'] ?? '';
    $excerpt = $data['excerpt'] ?? '';
    $category = $data['category'] ?? '';
    $status = $data['status'] ?? 'draft';
    $featured = $data['featured'] ?? false;
    $content = $data['content'] ?? '';
    $creation_date = $data['creation_date'] ?? date("Y-m-d H:i:s");
    $author_name = $data['author'] ?? '';
    $post_id = $data['id'] ?? '';
    $reading_time = readingTime($content);


    // Use a prepared statement to prevent SQL injection
    $stm = "SELECT id FROM authors WHERE author_name = '" . $author_name . "'";
    $result = $conn->query($stm);
    if ($result) {
        $row = $result->fetch_assoc();
        // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
        $auth_id = $row['id'] ?? 0;
    }
    $stmt = $conn->prepare("UPDATE posts SET title = ?, excerpt = ?, category = ?, status = ?, featured = ?, content = ?, creation_date = ?, Author = ?, reading_time = ? WHERE id=?");
    // "UPDATE blog_posts SET title = ?, content = ? WHERE id = ?"
    $stmt->bind_param("ssssbsdiii", $title, $excerpt, $category, $status, $featured, $content, $creation_date, $auth_id, $reading_time, $post_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Post Updated successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error updating post: ' . $stmt->error]);
    }

    $stmt->close();
} */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // --- Handle POST requests (e.g., to create a new post) ---
    // Read the JSON data from the request body
    $json_data = file_get_contents('php://input');
    $data = json_decode($json_data, true);

    $email = $data['email'] ?? '';


    // Use a prepared statement to prevent SQL injection
    $stm = "SELECT * FROM emails WHERE email = '" . $email . "'";
    $result = $conn->query($stm);
    if ($result) {
        $row = $result->fetch_assoc();
        // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
        $email_found = $row['email'] ?? '';
        if ($email_found != '') {
            echo json_encode(['success' => false, 'message' => 'Error Subscribing: Email Found']);
        } else {
            $stmt = $conn->prepare("INSERT INTO emails (`email`) VALUES (?)");
            $stmt->bind_param("s", $email);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Subscribed successfully!']);
            } else {
                echo json_encode(['success' => false, 'message' => 'Error Subscribing: ' . $stmt->error]);
            }

            $stmt->close();
        }
    }
}

$conn->close();
?>