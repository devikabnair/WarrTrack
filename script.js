// Demo-only form behaviour. Connect these forms to your MERN backend later.
document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll(".demo-form");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const message = form.querySelector(".form-message");
      if (message) {
        message.textContent = "Demo only — connect the backend to enable account services.";
      }
    });
  });
});
