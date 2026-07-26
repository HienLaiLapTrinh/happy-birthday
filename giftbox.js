// 1. Hàm để chuyển trang (gọi khi click vào hộp quà)
function openGift() {
  console.log("Đã nhấn vào hộp quà!");
  window.location.href = "element.html"; // Nhớ đổi tên file này thành file bạn muốn đến
}
// Hàm tạo hiệu ứng gõ chữ - PHIÊN BẢN ĐÃ SỬA
function typeEffect(elementId, speed) {
  const container = document.getElementById(elementId);

  // Tìm thẻ <p> bên trong container
  const pTag = container.querySelector("p");

  // Nếu không tìm thấy thẻ <p>, thoát hàm
  if (!pTag) return;

  // Lấy nội dung chữ thô bên trong thẻ <p>
  const text = pTag.textContent;

  // Xóa nội dung TRONG THẺ <p>, giữ nguyên thẻ <p> và định dạng CSS của nó
  pTag.innerHTML = "";

  let i = 0;

  function typing() {
    if (i < text.length) {
      // Thêm từng ký tự vào TRONG THẺ <p>
      pTag.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

// Gọi hàm khi trang vừa tải xong
window.onload = function () {
  typeEffect("textone", 70);
  // Nếu bạn muốn hiệu ứng cho cả "Tap to open" ở dưới, hãy gọi thêm dòng này:
  // typeEffect("texttwo", 70);
};
