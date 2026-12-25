const screenImage = document.querySelector('#screen')
const buttons = document.querySelectorAll('[data-view]')
for (const button of buttons)
  button.addEventListener('click', () => {
    screenImage.src = button.dataset.view + '.png'
    screenImage.alt = 'MiseDesk ' + button.textContent.trim()
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
  })
const platform = navigator.userAgentData?.platform || navigator.platform || ''
const os =
  /Mac/i.test(platform) && navigator.maxTouchPoints < 2
    ? 'mac'
    : /Win/i.test(platform)
      ? 'win'
      : /Linux/i.test(platform) && !/Android/i.test(navigator.userAgent)
        ? 'linux'
        : ''
if (os) document.querySelector('[data-os="' + os + '"]').classList.add('current')
