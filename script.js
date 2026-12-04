let form = document.getElementById("discountForm");
let priceInput = document.getElementById("price");
let discountInput = document.getElementById("discount");
let priceError = document.getElementById("priceError");
let discountError = document.getElementById("discountError");
let resetBtn = document.getElementById("resetBtn");

let resultBox = document.getElementById("resultBox");
let originalPriceText = document.getElementById("originalPrice");
let savedAmountText = document.getElementById("savedAmount");
let finalPriceText = document.getElementById("finalPrice");

function isValidNumber(value) {
  if (
    value === "" ||
    value === "-" ||
    value === "." ||
    value === "-." ||
    value[value.length - 1] === "."
  ) {
    return false;
  }

  let dotCount = 0;

  for (let i = 0; i < value.length; i++) {
    let ch = value[i];

    if (ch === "-" && i === 0) {
      continue;
    }

    if (ch === ".") {
      dotCount++;
      if (dotCount > 1) {
        return false;
      }
    } else if (ch < "0" || ch > "9") {
      return false;
    }
  }

  return true;
}

function calculateDiscount(price, discount) {
  return Number(((price * discount) / 100).toFixed(2));
}

function calculateFinalPrice(price, discount) {
  let saved = calculateDiscount(price, discount);
  return Number((price - saved).toFixed(2));
}

priceInput.addEventListener("input", function () {
  priceError.textContent = "";
  priceInput.classList.remove("input-error");
});

discountInput.addEventListener("input", function () {
  discountError.textContent = "";
  discountInput.classList.remove("input-error");
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let priceValue = priceInput.value.trim();
  let discountValue = discountInput.value.trim();
  let isValid = true;

  priceError.textContent = "";
  discountError.textContent = "";
  priceInput.classList.remove("input-error");
  discountInput.classList.remove("input-error");

  if (priceValue === "") {
    priceError.textContent = "Please enter the original price.";
    priceInput.classList.add("input-error");
    isValid = false;
  } else if (!isValidNumber(priceValue)) {
    priceError.textContent = "Only numbers are allowed.";
    priceInput.classList.add("input-error");
    isValid = false;
  } else {
    let priceNum = Number(priceValue);
    if (priceValue[0] === "-" || priceNum <= 0) {
      priceError.textContent = "Price must be greater than 0.";
      priceInput.classList.add("input-error");
      isValid = false;
    } else if (priceNum < 0.01) {
      priceError.textContent = "Price must be at least 0.01.";
      priceInput.classList.add("input-error");
      isValid = false;
    } else if (!Number.isFinite(priceNum) || priceNum > 1000000000000) {
      priceError.textContent = "Price is too large.";
      priceInput.classList.add("input-error");
      isValid = false;
    }
  }

  if (discountValue === "") {
    discountError.textContent = "Please enter the discount percentage.";
    discountInput.classList.add("input-error");
    isValid = false;
  } else if (!isValidNumber(discountValue)) {
    discountError.textContent = "Only numbers are allowed.";
    discountInput.classList.add("input-error");
    isValid = false;
  } else {
    let discountNum = Number(discountValue);
    if (discountValue[0] === "-" || discountNum < 0 || discountNum > 100) {
      discountError.textContent = "Discount must be between 0 and 100.";
      discountInput.classList.add("input-error");
      isValid = false;
    }
  }

  if (!isValid) {
    resultBox.style.display = "none";
    return;
  }

  let price = Number(priceValue);
  let discount = Number(discountValue);
  let savedAmount = calculateDiscount(price, discount);
  let finalAmount = calculateFinalPrice(price, discount);

  originalPriceText.textContent = "₹" + price.toFixed(2);
  savedAmountText.textContent = "₹" + savedAmount.toFixed(2);
  finalPriceText.textContent = "₹" + finalAmount.toFixed(2);
  resultBox.style.display = "block";
});

resetBtn.addEventListener("click", function () {
  form.reset();
  priceError.textContent = "";
  discountError.textContent = "";
  priceInput.classList.remove("input-error");
  discountInput.classList.remove("input-error");
  resultBox.style.display = "none";
  priceInput.focus();
});