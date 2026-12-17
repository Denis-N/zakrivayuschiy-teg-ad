const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());

// При открытии с диска браузер может блокировать <use> из внешнего файла.
if (location.protocol === 'file:') {
  document.querySelectorAll('.floppy').forEach((icon) => {
    const image = new Image(icon.width.baseVal.value, icon.height.baseVal.value);
    image.src = './svg/floppy.svg';
    image.className = 'floppy';
    image.alt = '';
    icon.replaceWith(image);
  });
}
