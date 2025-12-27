"use strict";

// グローバル汚染を防ぐためのブロックスコープ
{
  // ===== DOM要素の取得 =====
  // パスワード表示用の要素
  const result = document.getElementById("result");

  // 数字を含めるかどうかのチェックボックス
  const numbersCheckbox = document.getElementById("numbers-checkbox");

  // 記号を含めるかどうかのチェックボックス
  const symbolsCheckbox = document.getElementById("symbols-checkbox");

  // 現在のパスワード長を表示する要素
  const passwordLength = document.getElementById("password-length");

  // パスワードの長さを決めるスライダー
  const slider = document.getElementById("slider");

  // パスワード生成ボタン
  const btn = document.getElementById("btn");

  // ===== 使用する文字セット（定数） =====
  // 英小文字
  const letters = "abcdefghijklmnopqrstuvwxyz";

  // 数字
  const numbers = "0123456789";

  // 記号
  const symbols = "!#$%&()";

  // ===== パスワードを生成して表示する関数 =====
  function showPassword() {
    // 最終的なパスワードを入れる変数
    let password = "";

    // 必ず使う英字（小文字＋大文字）
    let seed = letters + letters.toUpperCase();

    // 数字チェックボックスがONなら、使用文字に数字を追加
    if (numbersCheckbox.checked) {
      seed += numbers;
    }

    // 記号チェックボックスがONなら、使用文字に記号を追加
    if (symbolsCheckbox.checked) {
      seed += symbols;
    }

    // スライダーで指定された回数だけループ
    for (let i = 0; i < slider.value; i++) {
      // 使用文字(seed)の中からランダムで1文字選んで追加
      password += seed[Math.floor(Math.random() * seed.length)];
    }

    // 生成したパスワードを画面に表示
    result.textContent = password;
  }

  // ===== スライダー操作時の処理 =====
  // スライダーを動かしたら、現在の数値を表示する
  slider.addEventListener("input", () => {
    passwordLength.textContent = slider.value;
  });

  // ===== ボタンを押したときの処理 =====
  // クリックされたらパスワードを再生成
  btn.addEventListener("click", () => {
    showPassword();
  });

  // ===== 初期表示 =====
  // ページ読み込み時に最初のパスワードを生成
  showPassword();
}
