const birthday = document.getElementById('input-mask-date')
const birthdayResult = document.getElementById('input-mask-date-result')

CoreUIInputMask.createMask(birthday, {
  mask: CoreUIInputMaskDate.dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' }),
  onValueChange({ complete, raw }) {
    if (complete) {
      birthdayResult.textContent = `Raw value: ${raw}`
    } else {
      birthdayResult.textContent = raw.length === 10 ? 'This date does not exist or is before 1900' : ''
    }
  }
})
