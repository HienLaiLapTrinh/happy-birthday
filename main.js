const dots = document.querySelectorAll(".dot");

let currentPin = "";

const correctPassword = "08082006";

function updateDots() {
  dots.forEach((dot, index) => {
    if (index < currentPin.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function number(num) {
  if (currentPin.length < 8) {
    currentPin += num;
    updateDots();

    // Tự động kiểm tra nếu đã nhập đủ 8 số
    if (currentPin.length === 8) {
      // Dùng setTimeout để người dùng kịp thấy dấu chấm cuối cùng hiện lên trước khi alert/chuyển trang
      setTimeout(checkPassword, 200);
    }
  }
}
function deletenumber() {
  if (currentPin.length > 0) {
    currentPin = currentPin.slice(0, -1);
    updateDots();
  }
}

function checkPassword() {
  if (currentPin === correctPassword) {
    alert("đoán đúng rồi quá giỏi lun tiếp nè😁");
    window.location.href = "happybirthday.html";
  } else {
    alert("sai chỗ nào rồi cô nương ơi nhập kĩ lại đi😢");
    currentPin = "";
    updateDots();
  }
}
function startFallingEffects() {
  const container = document.createElement("div");
  container.className = "effect-container";
  document.body.appendChild(container);

  const icons = ["🌸", "🩷"];

  function createEffect() {
    const isIcon = Math.random() > 0.5; // 50% tỉ lệ chọn icon hoặc cánh hoa
    let element;

    if (isIcon) {
      element = document.createElement("div");
      element.className = "falling-icon";
      element.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    } else {
      element = document.createElement("div");
      element.className = "petal-shape";
      const size = Math.random() * 5 + 13;
      element.style.width = size + "px";
      element.style.height = size + "px";
    }

    element.style.left = Math.random() * 90 + 5 + "vw";
    element.style.animationDuration = Math.random() * 5 + 10 + "s";

    container.appendChild(element);

    setTimeout(() => {
      element.remove();
    }, 16000);
  }

  setInterval(createEffect, 600);
}

// Gọi hàm
startFallingEffects();
