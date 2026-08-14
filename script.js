document.addEventListener("DOMContentLoaded", () => {

  document.body.classList.add("page-loaded");


  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

      const url = this.href;

      if (
        !url ||
        url.startsWith("#") ||
        url.startsWith("mailto:") ||
        url.startsWith("tel:")
      ) {
        return;
      }

      event.preventDefault();

      document.body.classList.add("page-exit");

      setTimeout(() => {
        window.location.href = url;
      }, 350);

    });

  });


  const revealElements = document.querySelectorAll(
    ".Profile .profile-card, .profile-lower, .profile-skills, .contact-card, .contact-intro, .skill-card"
  );

  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          revealObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );


  revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });


  const skillCards = document.querySelectorAll(".skill-card");

  skillCards.forEach(card => {

    card.addEventListener("click", () => {

      skillCards.forEach(item => {
        item.classList.remove("selected");
      });

      card.classList.add("selected");

    });

  });


  const contactCards = document.querySelectorAll(".contact-card");

  contactCards.forEach(card => {

    card.addEventListener("click", () => {

      card.classList.add("clicked");

      setTimeout(() => {
        card.classList.remove("clicked");
      }, 400);

    });

  });


  const progressBar = document.createElement("div");

  progressBar.className = "scroll-progress";

  document.body.appendChild(progressBar);


  window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

  });


  const topButton = document.createElement("button");

  topButton.className = "back-to-top";

  topButton.innerHTML = "↑";

  document.body.appendChild(topButton);


  window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

      topButton.classList.add("visible");

    } else {

      topButton.classList.remove("visible");

    }

  });


  topButton.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  const greeting = document.querySelector(".greeting");

  if (greeting) {

    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {

      greeting.textContent = "Good Morning!";

    } else if (hour >= 12 && hour < 18) {

      greeting.textContent = "Good Afternoon!";

    } else {

      greeting.textContent = "Good Evening!";

    }

  }


  const typingElements = document.querySelectorAll(".rotating-text");

  typingElements.forEach(element => {

    const texts = [
      "IT Student",
      "Web Designer",
      "Future Developer"
    ];

    let index = 0;

    setInterval(() => {

      element.classList.add("changing");

      setTimeout(() => {

        index = (index + 1) % texts.length;

        element.textContent = texts[index];

        element.classList.remove("changing");

      }, 400);

    }, 3000);

  });


  const detailButtons = document.querySelectorAll(".skill-card");

  detailButtons.forEach(card => {

    card.addEventListener("click", () => {

      let detail = card.querySelector(".skill-detail");

      if (!detail) {

        detail = document.createElement("p");

        detail.className = "skill-detail";

        const skillName =
          card.querySelector("strong")?.textContent || "";

        if (skillName.toLowerCase() === "html") {

          detail.textContent =
            "HTML is used to create the structure of webpages.";

        } else if (skillName.toLowerCase() === "css") {

          detail.textContent =
            "CSS is used to design and style webpages.";

        } else if (skillName.toLowerCase() === "java") {

          detail.textContent =
            "Java is a programming language used to build applications.";

        } else {

          detail.textContent =
            "A technology I am learning and improving.";

        }

        card.appendChild(detail);

      }

      detail.classList.toggle("visible");

    });

  });

});

<script>
  const projectButton = document.querySelector(".project-button");

  projectButton.addEventListener("click", function(event) {
    event.preventDefault();

    this.classList.add("clicked");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  });
</script>

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");

  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
      card.style.transition = "opacity 0.7s ease, transform 0.7s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 300 + index * 200);
  });

  const projectButtons = document.querySelectorAll(".project-button");

  projectButtons.forEach(button => {
    button.addEventListener("click", event => {
      if (button.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Project link will be added soon!");
      }
    });
  });

  const cards = document.querySelectorAll(".project-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.add("clicked");

      setTimeout(() => {
        card.classList.remove("clicked");
      }, 250);
    });
  });
});