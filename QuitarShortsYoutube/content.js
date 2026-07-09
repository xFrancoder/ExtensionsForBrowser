function removeShorts() {
  document.querySelectorAll('a[href*="/shorts/"]').forEach((el) => {
    el.closest("ytd-rich-item-renderer")?.remove();
  });
}

removeShorts();

setInterval(removeShorts, 2000);