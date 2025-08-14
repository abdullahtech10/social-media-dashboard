let darkmode = localStorage.getItem('darkmode')
const toggleBtn = document.querySelector('.tog')

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.removeItem('darkmode')
}

if (darkmode === 'active') {
    enableDarkmode()
    toggleBtn.checked = false
}else{
    disableDarkmode()
     toggleBtn.checked = true
}

toggleBtn.addEventListener('change', () => {
    if (toggleBtn.checked) {
        disableDarkmode()
        
    } else {
        enableDarkmode()
    }
})