const dis = document.querySelector('.display');
    const add = document.querySelector('.add');
    const res = document.querySelector('.reset');
    const sound = document.querySelector('.sound');

    let i = parseInt(localStorage.getItem('SavedCounts')) || 1;
    
    function load() {
        if (i <= 1) {
            dis.value = '';
        } else {
            dis.value = i;
        };
    };
    
    setTimeout(() => {
        document.querySelector('.splash').style.display = 'none';
        document.querySelector('.counter').style.display = 'grid';
    }, 2000);

    res.addEventListener('click', () => {
        dis.value = '';
        i = 1;
        dis.value = 'Cleared!';
        dis.style.color = 'red';
        setTimeout(() => {
            dis.value = '';
            dis.style.color = 'white';
        }, 600);
        sound.play();
        setTimeout(() => {
            sound.cloneNode().play();
        }, 250);
    });

    add.addEventListener('click', () => {
        i2 = i++;
        dis.value = i2;
        //used cloneNide() to prevent cutting of sound during fast tapping...
        sound.cloneNode().play();
    });
    
    setInterval(() => {
        localStorage.setItem('SavedCounts', i);
    });