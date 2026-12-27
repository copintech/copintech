[12:17, 27.12.2026] ❤️‍🩹: });
[12:18, 27.12.2026] ❤️‍🩹: const form = document.querySelector("#contact-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const message = document.querySelector("#message").value;

        const text = `Merhaba CopinTech!

Ad Soyad: ${name}
E-posta: ${email}

Proje Detayları:
${message}`;

        const phone = "905510144860";

        const url = https://wa.me/${phone}?text=${encodeURIComponent(text)};

        window.open(url, "_blank");
    });
}
