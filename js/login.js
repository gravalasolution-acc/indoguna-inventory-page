$(function () {
  // ============================================================
  //  TOGGLE PASSWORD VISIBILITY
  // ============================================================
  $("#togglePassword").on("click", function () {
    const passwordInput = $("#password");
    const icon = $(this).find("i");
    if (passwordInput.attr("type") === "password") {
      passwordInput.attr("type", "text");
      icon.removeClass("bi-eye").addClass("bi-eye-slash");
    } else {
      passwordInput.attr("type", "password");
      icon.removeClass("bi-eye-slash").addClass("bi-eye");
    }
  });

  // ============================================================
  //  SHOW TOAST
  // ============================================================
  function showToast(message, type) {
    type = type || "info";
    const iconMap = {
      success: "bi-check-circle-fill",
      danger: "bi-x-circle-fill",
      info: "bi-info-circle-fill",
    };
    const icon = iconMap[type] || iconMap.info;
    const container = $("#toastContainer");
    const toast = $(`
                            <div class="toast-custom ${type}">
                                <div class="toast-icon"><i class="bi ${icon}"></i></div>
                                <div class="toast-msg">${message}</div>
                                <button class="toast-close"><i class="bi bi-x-lg"></i></button>
                            </div>
                        `);
    container.append(toast);
    setTimeout(function () {
      toast.fadeOut(300, function () {
        $(this).remove();
      });
    }, 4500);
    toast.find(".toast-close").on("click", function () {
      toast.fadeOut(200, function () {
        $(this).remove();
      });
    });
  }

  // ============================================================
  //  SHOW ALERT
  // ============================================================
  function showAlert(message, type) {
    const alert = $("#loginAlert");
    const alertMsg = $("#alertMessage");
    alert.removeClass("show danger success");
    if (type === "danger") {
      alert.addClass("danger");
    } else if (type === "success") {
      alert.addClass("success");
    }
    alertMsg.text(message);
    alert.addClass("show");
    clearTimeout(window.alertTimeout);
    window.alertTimeout = setTimeout(function () {
      alert.removeClass("show");
    }, 5000);
  }

  // ============================================================
  //  LOGIN FORM SUBMIT
  // ============================================================
  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const email = $("#email").val().trim();
    const password = $("#password").val();

    // Reset validation
    $("#email").removeClass("is-invalid");
    $("#password").removeClass("is-invalid");

    // Validasi sederhana
    let valid = true;
    let errorMessage = "";

    if (!email || !email.includes("@")) {
      $("#email").addClass("is-invalid");
      valid = false;
      errorMessage = "Email tidak boleh kosong dan harus valid.";
    }
    if (!password || password.length < 6) {
      $("#password").addClass("is-invalid");
      valid = false;
      if (!errorMessage) {
        errorMessage = "Password minimal 6 karakter.";
      }
    }

    if (!valid) {
      // Tampilkan toast notifikasi
      showToast("⚠️ " + errorMessage, "danger");
      showAlert("Mohon periksa kembali email dan password Anda.", "danger");
      return;
    }

    // Simulasi loading
    $("#loginText").addClass("d-none");
    $("#loginSpinner").removeClass("d-none");
    $("#loginBtn").prop("disabled", true);

    // Simulasi proses login dengan delay
    setTimeout(function () {
      const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

      // Reset button state
      $("#loginText").removeClass("d-none");
      $("#loginSpinner").addClass("d-none");
      $("#loginBtn").prop("disabled", false);

      if (foundUser) {
        // Login sukses
        showAlert("✅ Selamat datang, " + foundUser.name + "!", "success");

        // Simulasi redirect ke dashboard
        setTimeout(function () {
          showToast("🔐 Login berhasil sebagai " + foundUser.role.toUpperCase() + ". Mengalihkan...", "success");
          setTimeout(function () {
            window.location.href = "index.html";
          }, 800);
        }, 600);
      } else {
        // Login gagal
        showAlert("❌ Email atau password salah. Silakan coba lagi.", "danger");
        showToast("❌ Email atau password salah.", "danger");
        $("#password").val("").focus();
      }
    }, 1200);
  });

  // ============================================================
  //  CHECK FOR LOGOUT MESSAGE (dari URL parameter)
  // ============================================================
  const urlParams = new URLSearchParams(window.location.search);
  const logoutMsg = urlParams.get("logout");
  if (logoutMsg === "success") {
    showToast("🔒 Anda telah berhasil keluar.", "success");
  } else if (logoutMsg === "expired") {
    showToast("⏰ Sesi Anda telah berakhir. Silakan login kembali.", "info");
  }

  // ============================================================
  //  AUTO FOCUS pada email jika ada
  // ============================================================
  if ($("#email").val()) {
    $("#password").focus();
  }

  // ============================================================
  //  VALIDASI REAL-TIME (trigger saat input)
  // ============================================================
  $("#email, #password").on("input", function () {
    $(this).removeClass("is-invalid");
    const alert = $("#loginAlert");
    alert.removeClass("show");
  });
}); // end doc ready
