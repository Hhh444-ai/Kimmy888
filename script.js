const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

let moveCount = 0;   // นับครั้งที่หนี (mouseover)
let clickCount = 0;  // นับครั้งที่กด (click)
let moveTimeout = null; // เก็บ timeout ของการขยับ

// ทำให้ปุ่ม No หนีเมื่อเอาเมาส์ไปชี้
noBtn.addEventListener("mouseover", () => {
  if (clickCount >= 5) return; // ถ้ากดครบแล้ว ไม่หนีอีก

  moveCount++;
  if (moveCount >= 5) {
    noBtn.style.display = "none"; // หายเมื่อหนีครบ 5 ครั้ง
    return;
  }

  moveButton();
});

// เมื่อกดปุ่ม No
noBtn.addEventListener("click", () => {
  clickCount++;

  // ถ้ามี timeout ก่อนหน้าอยู่ ให้ลบ
  if (moveTimeout) clearTimeout(moveTimeout);

  if (clickCount >= 100) {
    noBtn.style.display = "none"; // ครบ 5 ครั้ง → ซ่อน
  } else {
    // สร้าง timeout ใหม่ให้ขยับทันทีแม้กดเร็ว
    moveTimeout = setTimeout(() => {
      moveButton();
      moveTimeout = null; // เคลียร์ตัวแปรหลังขยับ
    }, 100); // ดีเลย์สั้น 100ms
  }
});

// ฟังก์ชันสุ่มตำแหน่งปุ่ม
function moveButton() {
  const newX = Math.floor(Math.random() * (questionContainer.offsetWidth - noBtn.offsetWidth));
  const newY = Math.floor(Math.random() * (questionContainer.offsetHeight - noBtn.offsetHeight));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// เมื่อกด Yes
yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    if (gifResult && typeof gifResult.play === "function") {
      gifResult.play();
    }
  }, 3000);
});