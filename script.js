document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("open");
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  var dateField = document.querySelector('input[name="date"]');
  if (dateField) {
    var today = new Date();
    var localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    dateField.min = localToday;
  }

  var serviceSelect = document.querySelector("#service-select");
  if (serviceSelect) {
    var serviceChoice = new URLSearchParams(window.location.search).get("service");
    var serviceOptions = {
      palm: "Palm Reading",
      astrology: "Astrology Reading",
      blend: "The Cosmic Blend"
    };
    if (serviceChoice && serviceOptions[serviceChoice]) {
      serviceSelect.value = serviceOptions[serviceChoice];
    }
  }

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector(".form-status");
      var firstInvalid = null;
      var fields = Array.from(form.querySelectorAll("input[required], select[required], textarea[required]"));

      fields.forEach(function (field) {
        var error = field.closest(".field")?.querySelector(".field-error");
        if (field.type === "checkbox") {
          error = form.querySelector(".consent-error");
        }
        if (error) error.textContent = "";
        field.removeAttribute("aria-invalid");

        if (!field.checkValidity()) {
          field.setAttribute("aria-invalid", "true");
          if (error) error.textContent = field.validity.valueMissing
            ? "Please complete this field."
            : field.type === "email"
              ? "Please enter a valid email address."
              : field.validity.tooShort
                ? "Please add a little more detail."
                : "Please check this field.";
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (firstInvalid) {
        if (status) status.textContent = "Please check the highlighted fields.";
        firstInvalid.focus();
        return;
      }

      var formType = form.dataset.form;
      var data = new FormData(form);
      var recipient = form.dataset.recipient;
      var subject = formType === "booking"
        ? "Reading request: " + data.get("service")
        : "Celestia website: " + data.get("subject");
      var body = formType === "booking"
        ? [
            "Hello Celestia,",
            "",
            "I'd like to request a reading appointment.",
            "Name: " + data.get("name"),
            "Email: " + data.get("email"),
            "Reading: " + data.get("service"),
            "Preferred format: " + data.get("format"),
            "Preferred date: " + data.get("date"),
            "Time zone: " + (data.get("timezone") || "Not specified"),
            "",
            "What I'd like to explore: " + (data.get("message") || "Not specified"),
            "",
            "I understand readings are for personal reflection and entertainment."
          ].join("\n")
        : [
            "Hello Celestia,",
            "",
            "Name: " + data.get("name"),
            "Email: " + data.get("email"),
            "Subject: " + data.get("subject"),
            "",
            data.get("message")
          ].join("\n");

      if (status) {
        status.textContent = "Your email draft is ready. Review it in your email app before sending.";
      }

      window.location.href = "mailto:" + encodeURIComponent(recipient)
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
    });

    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.removeAttribute("aria-invalid");
        var error = field.closest(".field")?.querySelector(".field-error");
        if (field.type === "checkbox") error = form.querySelector(".consent-error");
        if (error) error.textContent = "";
      });
      field.addEventListener("change", function () {
        if (field.checkValidity()) {
          field.removeAttribute("aria-invalid");
          var error = field.closest(".field")?.querySelector(".field-error");
          if (field.type === "checkbox") error = form.querySelector(".consent-error");
          if (error) error.textContent = "";
        }
      });
    });
  });
});
