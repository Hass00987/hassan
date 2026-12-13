const form = document.getElementById("contact-form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const isEmpty = fields.some(function (field) {
    return field.value.trim() === "";
  });
  result.textContent = isEmpty ? "يرجى ملء جميع الحقول" : "تم التحقق (نموذج تجريبي)";
});
