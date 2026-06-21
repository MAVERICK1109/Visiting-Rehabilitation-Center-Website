<?php
// config.php - Database connection settings
$host = 'localhost';
$db   = 'rolling_paper';
$user = 'root'; // TODO: Change for AWS production
$pass = '';     // TODO: Change for AWS production
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    // In production, log the error rather than displaying it
    die(json_encode(['status' => 'error', 'message' => 'Database connection failed']));
}
?>
