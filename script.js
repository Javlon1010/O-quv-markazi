// === Mobil menyu boshqaruvi ===
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // === Silliq sahifa ichidagi scroll ===
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offset = 80; // header balandligi
        const top =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          offset;

        window.scrollTo({ top, behavior: "smooth" });

        // Mobil menyuni yopish
        navLinks.classList.remove("active");
      }
    });
  });

  // === Ariza qoldirish formasi ===
  const registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    registrationForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.querySelector('input[type="text"]').value.trim();
      const phone = this.querySelector('input[type="tel"]').value.trim();
      const message = this.querySelector("textarea").value.trim();

      if (!name || !phone) {
        alert("Iltimos, ismingiz va telefon raqamingizni kiriting!");
        return;
      }

      alert(
        `Rahmat, ${name}! Arizangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.`
      );
      this.reset();
    });
  }

  // === Konsol tekshirish uchun ===
  console.log("Sayt muvaffaqiyatli yuklandi ✅");
});
