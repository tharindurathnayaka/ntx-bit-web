document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.getElementById("nxt-hamburger");
  const navigation = document.getElementById("nxt-nav-links");

  if (!menuButton || !navigation) {
    return;
  }

  function closeNavigation() {
    menuButton.classList.remove("open");
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeNavigation();
    }
  });
});
