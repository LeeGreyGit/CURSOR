"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePassword = generatePassword;
/**
 * 英数字を混ぜた12文字のパスワードを生成する関数
 * @returns {string} 生成されたパスワード
 */
function generatePassword() {
    // 使用する文字セット（英大文字、英小文字、数字）
    var uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    var lowercase = 'abcdefghijklmnopqrstuvwxyz';
    var numbers = '0123456789';
    var allChars = uppercase + lowercase + numbers;
    var password = '';
    // 最低限の条件を満たすために、各文字種から最低1文字を確保
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    // 残りの9文字をランダムに生成
    for (var i = 3; i < 12; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    // パスワードをシャッフルして文字の順序をランダムにする
    return password.split('').sort(function () { return Math.random() - 0.5; }).join('');
}
/**
 * パスワード生成機能のデモ
 */
function main() {
    console.log('=== パスワード生成プログラム ===');
    console.log('英数字を混ぜた12文字のパスワードを生成します\n');
    // 5つのパスワードを生成して表示
    for (var i = 1; i <= 5; i++) {
        var password = generatePassword();
        console.log("\u30D1\u30B9\u30EF\u30FC\u30C9".concat(i, ": ").concat(password));
    }
    console.log('\n各パスワードは以下の条件を満たしています：');
    console.log('- 12文字の長さ');
    console.log('- 英大文字を含む');
    console.log('- 英小文字を含む');
    console.log('- 数字を含む');
}
// プログラムを実行
main();
