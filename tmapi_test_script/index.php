
<?php
// TMAPI اتصال سكربت اختبار
$api_url = 'https://api.example.com/test'; // ضع رابط TMAPI الخاص بك هنا

$response = file_get_contents($api_url);

if ($response === FALSE) {
    echo "فشل الاتصال بـ TMAPI.";
} else {
    echo "تم الاتصال بـ TMAPI بنجاح. البيانات المستلمة:\n";
    echo $response;
}
?>
