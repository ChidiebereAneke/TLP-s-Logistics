document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector("nav");
    const navInner = document.querySelector(".nav-inner");

    if (nav && navInner) {

        const menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-button";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = `
            <i class="fa-solid fa-bars"></i>
        `;

        navInner.insertBefore(menuButton, nav);

        menuButton.addEventListener("click", function () {

            nav.classList.toggle("mobile-nav-open");

            const isOpen =
                nav.classList.contains("mobile-nav-open");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuButton.innerHTML = isOpen
                ? `<i class="fa-solid fa-xmark"></i>`
                : `<i class="fa-solid fa-bars"></i>`;

        });

        const navLinks = nav.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("mobile-nav-open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.innerHTML = `
                    <i class="fa-solid fa-bars"></i>
                `;

            });

        });

    }

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks =
        document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        const linkPage =
            link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });

    const revealElements =
        document.querySelectorAll(
            ".section, .card, .solution-card, .testimonial, .contact-card"
        );

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.1
                }
            );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }

    const faqItems =
        document.querySelectorAll(".faq details");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {

                        otherItem.removeAttribute("open");

                    }

                });

            }

        });

    });
        const quoteForm =
        document.querySelector(".quote-form");

    if (quoteForm) {

        quoteForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const submitButton =
                quoteForm.querySelector("button[type='submit']");

            if (submitButton) {

                submitButton.disabled = true;

                submitButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Processing...
                `;

            }

            const existingMessage =
                quoteForm.querySelector(".form-success-message");

            if (existingMessage) {
                existingMessage.remove();
            }

            setTimeout(function () {

                const successMessage =
                    document.createElement("div");

                successMessage.className =
                    "form-success-message";

                successMessage.innerHTML = `
                    <i class="fa-solid fa-circle-check"></i>
                    <div>
                        <strong>Quote request received.</strong>
                        <p>
                            Thank you for contacting TLP's Logistics.
                            Our team will review your information
                            and contact you to discuss your request.
                        </p>
                    </div>
                `;

                quoteForm.prepend(successMessage);

                quoteForm.reset();

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.innerHTML = `
                        <i class="fa-solid fa-paper-plane"></i>
                        Request My Quote
                    `;

                }

                successMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 800);

        });

    }

    const contactForm =
        document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const submitButton =
                contactForm.querySelector("button[type='submit']");

            if (submitButton) {

                submitButton.disabled = true;

                submitButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Sending...
                `;

            }

            const existingMessage =
                contactForm.querySelector(".form-success-message");

            if (existingMessage) {
                existingMessage.remove();
            }

            setTimeout(function () {

                const successMessage =
                    document.createElement("div");

                successMessage.className =
                    "form-success-message";

                successMessage.innerHTML = `
                    <i class="fa-solid fa-circle-check"></i>
                    <div>
                        <strong>Message ready to send.</strong>
                        <p>
                            Thank you for contacting TLP's Logistics.
                            Your enquiry has been recorded on this page.
                            Please use WhatsApp or email for a real
                            message submission until the website form
                            is connected to a server.
                        </p>
                    </div>
                `;

                contactForm.prepend(successMessage);

                contactForm.reset();

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.innerHTML = `
                        <i class="fa-solid fa-paper-plane"></i>
                        Send Message
                    `;

                }

                successMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 800);

        });

    }

    const phoneInputs =
        document.querySelectorAll(
            "input[type='tel']"
        );

    phoneInputs.forEach(function (input) {

        input.addEventListener("input", function () {

            this.value =
                this.value.replace(
                    /[^0-9+\-\s()]/g,
                    ""
                );

        });

    });

    const numberInputs =
        document.querySelectorAll(
            "input[type='number']"
        );

    numberInputs.forEach(function (input) {

        input.addEventListener("input", function () {

            if (this.value < 1 && this.value !== "") {

                this.value = 1;

            }

        });

    });

    const pickupDate =
        document.getElementById("pickup-date");

    const deliveryDate =
        document.getElementById("delivery-date");

    const today =
        new Date().toISOString().split("T")[0];

    if (pickupDate) {

        pickupDate.setAttribute(
            "min",
            today
        );

    }

    if (deliveryDate) {

        deliveryDate.setAttribute(
            "min",
            today
        );

    }

    if (pickupDate && deliveryDate) {

        pickupDate.addEventListener(
            "change",
            function () {

                if (this.value) {

                    deliveryDate.setAttribute(
                        "min",
                        this.value
                    );

                }

                if (
                    deliveryDate.value &&
                    deliveryDate.value < this.value
                ) {

                    deliveryDate.value = "";

                }

            }
        );

    }
        const smoothLinks =
        document.querySelectorAll(
            "a[href^='#']"
        );

    smoothLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId =
                this.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    const backToTop =
        document.createElement("button");

    backToTop.className =
        "back-to-top";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    backToTop.innerHTML = `
        <i class="fa-solid fa-arrow-up"></i>
    `;

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );

    yearElements.forEach(function (element) {

        element.textContent =
            new Date().getFullYear();

    });

    const externalLinks =
        document.querySelectorAll(
            "a[target='_blank']"
        );

    externalLinks.forEach(function (link) {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });

});