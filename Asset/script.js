document.addEventListener("DOMContentLoaded", () => {
  // Animasi tombol hover
  const buttons = document.querySelectorAll("button, #upload-label");
  buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.03)";
      btn.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    });
  });

  // Efek loading saat upload dataset
  const uploadInput = document.getElementById("upload-dataset");
  uploadInput?.addEventListener("change", () => {
    const label = document.getElementById("upload-label");
    label.textContent = "📦 Memproses dataset...";
    setTimeout(() => {
      label.textContent = "📤 Upload Dataset (.csv)";
    }, 2500);
  });

  // Animasi smooth munculnya section
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".content-section").forEach(section => {
    section.style.opacity = 0;
    section.style.transform = "translateY(20px)";
    observer.observe(section);
  });
});
