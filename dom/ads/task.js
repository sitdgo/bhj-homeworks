const rotators = document.querySelectorAll('.rotator');

rotators.forEach((rotator) => {
  const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
  let activeIndex = cases.findIndex((item) => item.classList.contains('rotator__case_active'));

  if (activeIndex === -1) {
    activeIndex = 0;
  }

  if (cases[activeIndex].dataset.color) {
    cases[activeIndex].style.color = cases[activeIndex].dataset.color;
  }

  function changeCase() {
    cases[activeIndex].classList.remove('rotator__case_active');
    activeIndex = (activeIndex + 1) % cases.length;
    cases[activeIndex].classList.add('rotator__case_active');

    if (cases[activeIndex].dataset.color) {
      cases[activeIndex].style.color = cases[activeIndex].dataset.color;
    }

    setTimeout(changeCase, Number(cases[activeIndex].dataset.speed) || 1000);
  }

  setTimeout(changeCase, Number(cases[activeIndex].dataset.speed) || 1000);
});
