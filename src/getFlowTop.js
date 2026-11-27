function getFlowTop(element) {
  let top = 0;
  let current = element;

  while (current && current !== document.body) {
    let sibling = current.previousElementSibling;

    while (sibling) {
      const style = window.getComputedStyle(sibling);

      if (style.position !== 'absolute' && style.position !== 'fixed') {
        top +=
          sibling.offsetHeight +
          (Number.parseFloat(style.marginTop) || 0) +
          (Number.parseFloat(style.marginBottom) || 0);
      }

      sibling = sibling.previousElementSibling;
    }

    current = current.parentElement;
  }

  return top;
}

export default getFlowTop;
