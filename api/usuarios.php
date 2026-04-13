<?php

header("Content-Type: application/json");

$url = "https://jsonplaceholder.typicode.com/users";

$response = file_get_contents($url);

echo $response;

?>