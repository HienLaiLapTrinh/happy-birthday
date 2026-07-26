const btn = document.getElementById("nutbam");
const fires = document.querySelectorAll(".fire1, .fire2, .fire3");

btn.addEventListener("click", function () {
  // Thay đổi nút bấm
  btn.innerText = "Điều ước đã được gửi đi✨";
  btn.style.opacity = "0.5";
  btn.disabled = true;

  // Áp dụng hiệu ứng tắt lửa
  fires.forEach((fire) => {
    fire.classList.add("extinguished");
  });
});
const messageBox = document.getElementById("messageBox");
const cake = document.querySelector(".cake1");

// Dựa vào thời gian animation hiện bánh là 2s (fadeInCake)
// và thời gian delay là 2s (trong CSS), tổng là 4 giây.
setTimeout(() => {
  messageBox.style.display = "block";

  // Thêm hiệu ứng hiện ra mượt mà
  messageBox.style.animation = "fadeIn 1s forwards";
}, 4000); // 4000ms = 4 giây
// Nội dung bạn muốn hiển thị
const text = "Nhắm mắt lại ước gì đó điii";
const speed = 65; // Tốc độ đánh chữ (ms)

function typeWriter() {
  const el = document.getElementById("text-content");
  el.classList.add("visible"); // Làm chữ hiện lên
  let i = 0;

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// Chờ 5 giây (trùng với thời gian animation của .thongbao)
setTimeout(typeWriter, 18000);
const thongbao = document.querySelector(".thongbao");

// Sau 9 giây, chúng ta thực hiện ẩn
setTimeout(() => {
  // 1. Thêm class để kích hoạt transition
  thongbao.classList.add("is-hidden");

  // 2. Sau khi mờ xong (1.5 giây), ẩn hẳn khỏi DOM
  setTimeout(() => {
    thongbao.style.visibility = "hidden";
  }, 1500);
}, 26000);

btn.addEventListener("click", function () {
  btn.innerText = "Điều ước đã được gửi đi! ✨";
  btn.style.opacity = "0.5";
  btn.disabled = true;

  fires.forEach((fire) => fire.classList.add("extinguished"));

  // --- CẤU HÌNH PHÁO CỰC ĐẠI ---

  const duration = 1250; // Kéo dài thời gian bắn
  const animationEnd = Date.now() + duration;

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);

    // Bắn từ bên trái
    confetti({
      particleCount: 40, // Tăng từ 15 lên 50
      startVelocity: 80, // Tăng tốc độ bay rất xa
      spread: 100, // Tỏa rộng hơn
      angle: 60, // Hướng vào tâm
      gravity: 0.5, // Giảm trọng lực để bay bổng hơn
      origin: { x: 0, y: 0.7 },
      decay: 0.92, // Giá trị càng gần 1, mảnh giấy bay càng lâu (mặc định 0.9)
      ticks: 550, // Tăng thời gian tồn tại của mảnh giấy (mặc định 200)
      scalar: 1.2, // Phóng to mảnh giấy 1 chút để nhìn rõ hơn khi bay chậm
    });

    // Bắn từ bên phải
    confetti({
      particleCount: 40, // Tăng từ 15 lên 50
      startVelocity: 80, // Tăng tốc độ bay rất xa
      spread: 100, // Tỏa rộng hơn
      angle: 120, // Hướng vào tâm
      gravity: 0.5, // Giảm trọng lực để bay bổng hơn
      origin: { x: 1, y: 0.7 },
      decay: 0.92, // Giá trị càng gần 1, mảnh giấy bay càng lâu (mặc định 0.9)
      ticks: 550, // Tăng thời gian tồn tại của mảnh giấy (mặc định 200)
      scalar: 1.2, // Phóng to mảnh giấy 1 chút để nhìn rõ hơn khi bay chậm
    });
  }, 100);
});
const btnContinue = document.getElementById("btn-continue");

// Trong phần sự kiện click của nutbam (sau khi thổi nến xong)
btn.addEventListener("click", function () {
  // ... các dòng code cũ của bạn ...

  // Hiển thị nút Continue sau khi thổi nến
  setTimeout(() => {
    btnContinue.style.display = "block";
  }, 1000); // Hiện sau 1 giây kể từ khi thổi nến
});

// Sự kiện chuyển trang khi nhấn vào nút Continue
btnContinue.addEventListener("click", function () {
  window.location.href = "giftbox.html"; // Thay đổi thành link trang của bạn
});
