const price = document.getElementById('input-mask-price')
const priceResult = document.getElementById('input-mask-price-result')

CoreUIInputMask.createMask(price, {
  mask: CoreUIInputMaskNumber.numberMask({ currency: 'USD', min: 0 }),
  onValueChange(state) {
    priceResult.textContent = state.raw
  }
})
