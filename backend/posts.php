<?php


require_once __DIR__ . '/cors.php';
header('Content-Type: application/json');

// Handle the CORS preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

ini_set('session.gc_maxlifetime', 3600);
session_set_cookie_params(3600);
session_start();
require_once 'conn.php';

function readingTime($text) {
    // Average reading speeds in words per minute
    $words_per_minute_en = 225; // A common average for English
    $words_per_minute_ar = 160; // A common average for Arabic

    // Check if the text is primarily Arabic or English
    $is_arabic = (preg_match("/[\p{Arabic}]/u", $text) > 0);

    // Count the words in the text
    // The regular expression below is robust for counting words in both languages
    preg_match_all('/[\p{L}\p{N}\p{M}]+/u', $text, $matches);
    $word_count = count($matches[0]);
    
    // Determine the reading speed based on the language
    $reading_speed = $is_arabic ? $words_per_minute_ar : $words_per_minute_en;

    // Calculate reading time in minutes
    $minutes = $word_count / $reading_speed;

    // Round the minutes up to the nearest integer
    $minutes_rounded = ceil($minutes);

    // Handle the case of less than a minute
    if ($minutes_rounded === 0) {
        $minutes_rounded = 1;
    }

    // Return the reading time
    return $minutes_rounded;
}

function check_auth() {
    // Check if the user is logged in and the session hasn't expired
    if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
        return false;
    }

    // Check for session inactivity (e.g., 1 hour timeout)
    if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity'] > 3600)) {
        // Session has expired due to inactivity
        session_unset();
        session_destroy();
        return false;
    }

    // Regenerate session ID every 5 minutes to prevent session fixation
    if (!isset($_SESSION['regenerated']) || time() - $_SESSION['regenerated'] > 300) {
        session_regenerate_id(true);
        $_SESSION['regenerated'] = time();
    }

    // Update the last activity timestamp
    $_SESSION['last_activity'] = time();

    return true;
}

function handleLogin($conn) {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['email']) || !isset($data['password'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Email and password are required.']);
        exit();
    }

    $email = $data['email'];
    $password = $data['password'];

    $stmt = $conn->prepare("SELECT * FROM authors WHERE author_email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();

        if (password_verify($password, $user['author_pass'])) {
            $_SESSION['logged_in'] = true;
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['author_name'] = $user['author_name'];
            $_SESSION['author_email '] = $user['author_email'];
            $_SESSION['last_activity'] = time();
            $_SESSION['regenerated'] = time(); // Initialize the regeneration timer
            echo json_encode(['success' => true, 'message' => 'Login successful.']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Invalid email or password.']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid email or password.']);
    }

    $stmt->close();
}

function handleLogout() {
    session_unset();
    session_destroy();
    echo json_encode(['success' => true, 'message' => 'Logged out successfully.']);
}

function handleCheckSession() {
    if (check_auth()) {
        echo json_encode(['success' => true, 'message' => 'Session is active.', 'author' => $_SESSION['author_name']]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Session expired or not active.']);
    }
}

function handleIncrementViews($conn) {
    // Get the post ID from the request
    $post_id = $_GET['id'] ?? null;
    
    if (!$post_id) {
        http_response_code(400); // Bad Request
        echo json_encode(['success' => false, 'message' => 'Post ID is required.']);
        exit();
    }

    // Prepare the SQL statement to increment the views
    $stmt = $conn->prepare("UPDATE posts SET views = views + 1 WHERE id = ?");

    if ($stmt === false) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to prepare statement: ' . $conn->error]);
        exit();
    }

    $stmt->bind_param("i", $post_id);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'View count updated.']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to update view count: ' . $stmt->error]);
    }
    
    $stmt->close();
}


// =================================================================
// 3. Request Router (GET vs POST)
// =================================================================
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isset($_GET['action'])) {
        $action = $_GET['action'] ?? '';

        switch ($action) {
            case 'logout':
                handleLogout();
                break;
            case 'check_session':
                handleCheckSession();
                break;
            case 'increment_views':
                handleIncrementViews($conn);
                break;
            case 'get_total_views':
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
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
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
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
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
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
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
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
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
                $sql = "
                    SELECT
                        p.*,
                        a.author_name,
                        s.category_name_eng,
                        s.category_name_arabic,
                        s.category_icon
                    FROM posts AS p
                    JOIN authors AS a ON p.Author = a.id
                    JOIN categories AS s ON p.category = s.id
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

            case 'get_most_viewed_posts':
                $sql = "
                    SELECT
                        p.id,
                        p.title,
                        p.views
                    FROM posts AS p
                    WHERE p.status = 'published'
                    ORDER BY p.views DESC
                    LIMIT 3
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

            case 'get_recent_posts':
                $sql = "
                    SELECT
                        p.id,
                        p.title,
                        p.excerpt,
                        p.creation_date,
                        p.reading_time,
                        p.views,
                        p.image,
                        a.author_name,
                        s.category_name_eng,
                        s.category_name_arabic,
                        s.category_icon
                    FROM posts AS p
                    JOIN authors AS a ON p.Author = a.id
                    JOIN categories AS s ON p.category = s.id
                    WHERE p.status = 'published'
                    ORDER BY p.id DESC
                    LIMIT 6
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

            case 'get_categories':
                /* SELECT
                    category,
                    COUNT(*) AS post_count
                FROM
                    posts
                WHERE
                    status = 'published'
                AND
                    category IN ('grammar', 'vocabulary', 'speaking', 'conversation', 'tips', 'experiences')
                GROUP BY
                    category
                ORDER BY
                    post_count DESC; */
                // SELECT COUNT(*) AS 1st_cate_count FROM posts WHERE category = 'قواعد'; SELECT COUNT(*) AS 2nd_cate_count FROM posts WHERE category = 'مفردات'; SELECT COUNT(*) AS 3rd_cate_count FROM posts WHERE category = 'النطق'; SELECT COUNT(*) AS 4th_cate_count FROM posts WHERE category = 'محادثة'; SELECT COUNT(*) AS 5th_cate_count FROM posts WHERE category = 'نصائح'; SELECT COUNT(*) AS 6th_cate_count FROM posts WHERE category = 'تجارب'
                $sql = "
                SELECT
                    c.category_name_eng AS category,
                    COUNT(*) AS post_count
                FROM
                    posts AS p
                INNER JOIN
                    categories AS c ON p.category = c.id
                WHERE
                    p.status = 'published'
                AND
                    c.category_name_eng IN ('grammar', 'vocabulary', 'speaking', 'conversation', 'tips', 'experiences')
                GROUP BY
                    c.category_name_eng
                ORDER BY
                    post_count DESC;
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

            case 'get_published_posts':
                $sql = "
                    SELECT
                        p.*,
                        a.author_name,
                        s.category_name_eng,
                        s.category_name_arabic,
                        s.category_icon
                    FROM posts AS p
                    JOIN authors AS a ON p.Author = a.id
                    JOIN categories AS s ON p.category = s.id
                    WHERE p.status = 'published'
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

            case 'get_post':
                $id = $_GET['id'] ?? '';
                if ($id == '' || !is_numeric($id) || $id == null || !isset($id)) {
                    echo json_encode(['success' => false, 'message' => 'Please Provide the correct ID of the Post']);
                } else {
                    $stmt = $conn->prepare("
                        SELECT
                            p.id,
                            p.title,
                            p.excerpt,
                            p.category,
                            p.content,
                            a.author_name,
                            p.creation_date,
                            p.reading_time,
                            p.views,
                            s.category_name_eng,
                            s.category_name_arabic
                        FROM posts AS p
                        JOIN authors AS a ON p.Author = a.id
                        JOIN categories AS s ON p.category = s.id
                        WHERE p.status = 'published' AND p.id = ?
                    ");
                    $stmt->bind_param("i", $id);

                    if ($stmt->execute()) {
                        $stmt->bind_result($id, $title, $excerpt, $category, $content, $author_name, $creation_date, $readTime, $views, $category_name_eng, $category_name_arabic);
                        $post = null;
                        if ($stmt->fetch()) {
                            $post = [
                                'id' => $id,
                                'title' => $title,
                                'excerpt' => $excerpt,
                                'category' => $category,
                                'content' => $content,
                                'author_name' => $author_name,
                                'creation_date' => $creation_date,
                                'readTime' => $readTime,
                                'views' => $views,
                                'category_name_eng' => $category_name_eng,
                                'category_name_arabic' => $category_name_arabic
                            ];
                        }

                        if ($post) {
                            echo json_encode(['success' => true, 'post' => $post]);
                        } else {
                            echo json_encode(['success' => false, 'message' => 'Post not found or not published.']);
                        }
                    } else {
                        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $stmt->error]);
                    }
                    $stmt->close();
                }
                break;

            case 'get_related_posts':
                $id = $_GET['id'] ?? '';
                $category = $_GET['category_id'] ?? '';
                $title = $_GET['title'] ?? '';
                $excerpt = $_GET['excerpt'] ?? '';
                if (($id == '' || !is_numeric($id) || $id == null || !isset($id)) && ($category == '' || !is_numeric($category) || $category == null || !isset($category)) && ($title == '' || $title == null || !isset($title)) && ($excerpt == '' || $excerpt == null || !isset($excerpt))) {
                    echo json_encode(['success' => false, 'message' => 'Please Provide All the necessary details']);
                } else {
                    $searchTermTitle = '%' . $title . '%';
                    $searchTermExcerpt = '%' . $excerpt . '%';
                    $stmt = $conn->prepare("
                        SELECT
                            p.id,
                            p.title,
                            p.excerpt,
                            p.creation_date,
                            p.reading_time,
                            c.category_name_arabic
                        FROM
                            posts AS p
                        JOIN
                            categories AS c ON p.category = c.id
                        WHERE
                            p.status = 'published'
                            AND p.id != ?
                            AND (p.category = ?
                            OR p.title LIKE ?
                            OR p.excerpt LIKE ?)
                        ORDER BY
                            p.views DESC, p.creation_date DESC
                        LIMIT 4
                    ");
                    $stmt->bind_param("iiss", $id, $category, $searchTermTitle, $searchTermExcerpt);

                    if ($stmt->execute()) {
                        $result = $stmt->get_result();
                        $relatedPosts = [];
                        if ($result->num_rows > 0) {
                            while ($row = $result->fetch_assoc()) {
                                $relatedPosts[] = $row;
                            }
                        }
                        if ($relatedPosts) {
                            echo json_encode(['success' => true, 'related_post' => $relatedPosts]);
                        } else {
                            echo json_encode(['success' => false, 'message' => 'No Related Posts found.']);
                        }
                    } else {
                        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $stmt->error]);
                    }
                    $stmt->close();
                }
                break;

            case 'get_all_post':
                $id = $_GET['id'] ?? '';
                if ($id == '' || !is_numeric($id) || $id == null || !isset($id)) {
                    echo json_encode(['success' => false, 'message' => 'Please Provide the correct ID of the Post']);
                } else {
                    $stmt = $conn->prepare("
                        SELECT
                            p.id,
                            p.title,
                            p.excerpt,
                            p.category,
                            p.content,
                            a.author_name,
                            p.creation_date,
                            p.reading_time,
                            p.status,
                            p.views,
                            s.category_name_eng,
                            s.category_name_arabic
                        FROM posts AS p
                        JOIN authors AS a ON p.Author = a.id
                        JOIN categories AS s ON p.category = s.id
                        WHERE p.id = ?
                    ");
                    $stmt->bind_param("i", $id);

                    if ($stmt->execute()) {
                        $stmt->bind_result($id, $title, $excerpt, $category, $content, $author_name, $creation_date, $readTime, $status, $views, $category_name_eng, $category_name_arabic);
                        $post = null;
                        if ($stmt->fetch()) {
                            $post = [
                                'id' => $id,
                                'title' => $title,
                                'excerpt' => $excerpt,
                                'category' => $category,
                                'content' => $content,
                                'author_name' => $author_name,
                                'creation_date' => $creation_date,
                                'readTime' => $readTime,
                                'status' => $status,
                                'views' => $views,
                                'category_name_eng' => $category_name_eng,
                                'category_name_arabic' => $category_name_arabic
                            ];
                        }

                        if ($post) {
                            echo json_encode(['success' => true, 'post' => $post]);
                        } else {
                            echo json_encode(['success' => false, 'message' => 'Post not found or not published.']);
                        }
                    } else {
                        echo json_encode(['success' => false, 'message' => 'Query failed: ' . $stmt->error]);
                    }
                    $stmt->close();
                }
                break;

            default:
                // Handle requests with no or an unknown action
                echo json_encode(['success' => false, 'message' => 'Unknown API action.']);
                break;
        }
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit();
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    if (isset($_GET['id'])) {
        if (!check_auth()) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Unauthorized']);
            exit();
        }
        $id = $_GET['id'] ?? '';
        $stmt = $conn->prepare("DELETE FROM posts WHERE id = ?;");
        $stmt->bind_param("i", $id);
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Post deleted successfully!']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error deleting post: ' . $stmt->error]);
        }
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit();
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {

    if (!check_auth()) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit();
    }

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
    $stm2 = "SELECT id FROM categories WHERE category_name_eng = '" . $category . "'";
    $result2 = $conn->query($stm2);
    if ($result2) {
        $row2 = $result2->fetch_assoc();
        // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
        $cat_id = $row2['id'] ?? 0;
    }
    $stmt = $conn->prepare("UPDATE posts SET title = ?, excerpt = ?, category = ?, status = ?, featured = ?, content = ?, creation_date = ?, Author = ?, reading_time = ? WHERE id=?");
    // "UPDATE blog_posts SET title = ?, content = ? WHERE id = ?"
    $stmt->bind_param("ssisissiii", $title, $excerpt, $cat_id, $status, $featured, $content, $creation_date, $auth_id, $reading_time, $post_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Post Updated successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error updating post: ' . $stmt->error]);
    }

    $stmt->close();
}
elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_GET['action'])) {
        $action = $_GET['action'] ?? '';
        switch ($action) {
            case 'login':
                handleLogin($conn);
                break;
            case 'create_post':
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
                // --- Handle POST requests (e.g., to create a new post) ---
                // Read the JSON data from the request body
                $json_data = file_get_contents('php://input');
                $data = json_decode($json_data, true);

                $title = $data['title'] ?? '';
                $excerpt = $data['excerpt'] ?? '';
                $category = $data['category'] ?? '';
                $status = $data['status'] ?? 'draft';
                $featured = $data['featured'] ?? false;
                $content = $data['content'] ?? '';
                $creation_date = $data['creation_date'] ?? date("Y-m-d H:i:s");
                $views = 0;
                $author_name = $data['author'] ?? '';
                $reading_time = readingTime($content);


                $stm = "SELECT id FROM authors WHERE author_name = '" . $author_name . "'";
                $result = $conn->query($stm);
                if ($result) {
                    $row = $result->fetch_assoc();
                    // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
                    $auth_id = $row['id'] ?? 0;
                }
                $stm2 = "SELECT id FROM categories WHERE category_name_eng = '" . $category . "'";
                $result2 = $conn->query($stm2);
                if ($result2) {
                    $row2 = $result2->fetch_assoc();
                    // The SUM function returns NULL if there are no rows, so we use a null coalescing operator
                    $cat_id = $row2['id'] ?? 0;
                }
                // Use a prepared statement to prevent SQL injection
                $stmt = $conn->prepare("INSERT INTO posts (`title`, `excerpt`, `category`, `status`, `featured`, `content`, `creation_date`, `views`, `Author`, `reading_time`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $stmt->bind_param("ssisissiii", $title, $excerpt, $cat_id, $status, $featured, $content, $creation_date, $views, $auth_id, $reading_time);

                if ($stmt->execute()) {
                    echo json_encode(['success' => true, 'message' => 'Post created successfully!']);
                } else {
                    echo json_encode(['success' => false, 'message' => 'Error creating post: ' . $stmt->error]);
                }

                $stmt->close();
                break;
            default:
                // For all other actions, a session is required
                if (!check_auth()) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
                    exit();
                }
                // ... call other functions here (e.g., handleGetPosts, handleGetCategoriesCounts)
                // You can add your other functions to this file and call them here.
                break;
        }
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit();
    }
}

$conn->close();
?>