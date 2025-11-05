let display = document.getElementById('cart')
        let cart_tray = document.getElementById('tray')
        display.addEventListener('click', function () {
            cart_tray.style.display = 'block'
            let closer = document.querySelector('.close');
            closer.addEventListener('click', function () {
                cart_tray.style.display = 'none'
            })
        })