const birthday = document.getElementById('input-mask-date')
const birthdayResult = document.getElementById('input-mask-date-result')

CoreUIInputMask.createMask(birthday, {
  mask: CoreUIInputMaskDate.dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' }),
  onValueChange({ complete, raw }) {
    birthdayResult.textContent = complete ? raw : ''
  }
})
