<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $tanggal = $_POST["birthday"];

    echo "<h2>Submitted Form Data</h2>";
    echo "<p>Your input was received as:</p>";
    echo "<p>birthday = " . htmlspecialchars($tanggal) . "</p>";
} else {
    echo "Tidak ada data yang dikirim.";
}
?>