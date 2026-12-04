<script>
  document.querySelectorAll(".menu-item").forEach(a => {
    a.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey) return;      // ouverture dans un nouvel onglet : on ne bloque pas
      e.preventDefault();
      a.classList.add("is-clicked");
      setTimeout(() => { location.href = a.href; }, 450);
    });
  });
</script>