const textarea = document.getElementById("message");
const result = document.getElementById("result");

textarea.addEventListener("input", () => {
    result.textContent = "感想を書いてくれてありがとう！";
});