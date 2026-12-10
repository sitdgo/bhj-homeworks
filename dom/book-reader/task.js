const book = document.getElementById('book');
const fontSizes = document.querySelectorAll('.book__control_font-size .font-size');
const textColors = document.querySelectorAll('.book__control_color .color');
const bgColors = document.querySelectorAll('.book__control_background .color');

fontSizes.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    fontSizes.forEach((item) => item.classList.remove('font-size_active'));
    link.classList.add('font-size_active');

    book.classList.remove('book_fs-small', 'book_fs-big');

    if (link.dataset.size === 'small') {
      book.classList.add('book_fs-small');
    } else if (link.dataset.size === 'big') {
      book.classList.add('book_fs-big');
    }
  });
});

textColors.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    textColors.forEach((item) => item.classList.remove('color_active'));
    link.classList.add('color_active');

    book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');
    book.classList.add('book_color-' + link.dataset.textColor);
  });
});

bgColors.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    bgColors.forEach((item) => item.classList.remove('color_active'));
    link.classList.add('color_active');

    book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');
    book.classList.add('book_bg-' + link.dataset.bgColor);
  });
});
