const phone = document.getElementById('input-mask-phone')
const phoneResult = document.getElementById('input-mask-phone-result')

CoreUIInputMask.createMask(phone, {
  mask: '+1 (000) 000-0000',
  onValueChange(state) {
    phoneResult.textContent = state.raw
  }
})
