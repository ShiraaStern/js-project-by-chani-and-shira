const ObjectClothes = {
    clothes: []
};

// שליפת הנתונים מה JSON
const fetchClothes = () => {
    $.ajax({
        url: './data/clothes.json',
        method: 'GET',
        success: (data) => {
            ObjectClothes.clothes = data.clothes;
            putOnArr();
        },
        error: (error) => {
        }
    });
}

const shirtArr = [];
const skirtArr = [];
const shoesArr = [];
const hatArr = [];

let i = -1, t = 0;

const putOnArr = () => {
    (ObjectClothes.clothes)?.forEach(p => {
        i++;
        shirtArr[i] = p.shirt;
        scriptArr_val = p.skirt;
        skirtArr[i] = p.skirt;
        shoesArr[i] = p.shoes;
        hatArr[i] = p.hat;
    })
    displayClothes();
}

const displayClothes = () => {
    let k = 1;
    t = 0;
    const shirts = document.getElementById('shirts');
    const skirts = document.getElementById('skirts');
    const shoes = document.getElementById('shoes');
    const hats = document.getElementById('hats');
    do {
        const imgShirt = document.createElement('img');
        const imgSkirt = document.createElement('img');
        const imgShoes = document.createElement('img');
        const imgHat = document.createElement('img');

        imgShirt.setAttribute('id', `shirt${k}`);
        imgSkirt.setAttribute('id', `skirt${k}`);
        imgShoes.setAttribute('id', `shoes${k}`);
        imgHat.setAttribute('id', `hat${k}`);

        // הוספת סימן קריאה לתמונות שבארון
        imgShirt.src = `./assets/${shirtArr[t]}!.png`;
        imgSkirt.src = `./assets/${skirtArr[t]}!.png`;
        imgShoes.src = `./assets/${shoesArr[t]}!.png`;
        imgHat.src = `./assets/${hatArr[t]}!.png`;

        shirts.append(imgShirt);
        skirts.append(imgSkirt);
        shoes.append(imgShoes);
        hats.append(imgHat);

        k++, t++;
    } while (k <= shirtArr.length)

    randomlook();
    onClick();
}

const savelook = [];
const randomlook = () => {
    const saveindex = [];
    for (let i = 0; i < 4; i++) {
        const x = Math.floor(Math.random() * 4);
        saveindex[i] = x;
    }

    savelook[0] = hatArr[saveindex[0]];
    savelook[1] = shirtArr[saveindex[1]];
    savelook[2] = skirtArr[saveindex[2]];
    savelook[3] = shoesArr[saveindex[3]];
}

const clickSound = new Audio('./assets/click.mp3');

const funclickSound = () => {
    clickSound.currentTime = 0;
    clickSound.play();
}

let gameWon = false;
let tries = 0;
const saveUserGuessing = [];

const onClick = () => {
    for (let i = 1; i <= 4; i++) {
        const x0 = document.getElementById(`hat${i}`);
        const x1 = document.getElementById(`shirt${i}`);
        const x2 = document.getElementById(`skirt${i}`);
        const x3 = document.getElementById(`shoes${i}`);

        x0.addEventListener('click', (f) => {
            saveUserGuessing[0] = `hat${i}`;
            document.getElementById('e_hats').src = `./assets/hat${i}.png`;
            funclickSound();
        })

        x1.addEventListener('click', (f) => {
            saveUserGuessing[1] = `shirt${i}`;
            document.getElementById('e_shirt').src = `./assets/shirt${i}.png`;
            funclickSound();
        })

        x2.addEventListener('click', (f) => {
            saveUserGuessing[2] = `skirt${i}`;
            document.getElementById('e_skirt').src = `./assets/skirt${i}.png`;
            funclickSound();
        })

        x3.addEventListener('click', (f) => {
            saveUserGuessing[3] = `shoes${i}`;
            document.getElementById('e_shoes').src = `./assets/shoes${i}.png`;
            funclickSound();
        })
    }

    const btnCheck = document.getElementById('btnCheck');
    const fail = new Audio('./assets/wrong.mp3');

    btnCheck.addEventListener('click', (f) => {
        checkArr();
        if (tries < 7) {
            VSound.play();
            VSound.currentTime = 0;
        } else {
            if (gameWon == false) {
                document.getElementById('btnCheck').style.pointerEvents = 'none';
                fail.play();
                alert("סיימת את האפשרות לנסות. המשחק נכשל אולי פעם הבאה");
                const discover = document.getElementById('discover');
                const disImgHat = document.createElement('img');
                const disImgShirt = document.createElement('img');
                const disImgSkirt = document.createElement('img');
                const disImgShoes = document.createElement('img');
                
                // הוספת סימן קריאה לתצוגת הבגדים בסוף המשחק
                disImgHat.src = `./assets/${savelook[0]}!.png`;
                disImgShirt.src = `./assets/${savelook[1]}!.png`;
                disImgSkirt.src = `./assets/${savelook[2]}!.png`;
                disImgShoes.src = `./assets/${savelook[3]}!.png`;
                
                discover.append(disImgHat, disImgShirt, disImgSkirt, disImgShoes);
                discover.style = "background-color: aliceblue; display: inline";
            }
        }
    })
}

const VSound = new Audio('./assets/V.mp3');

const checkArr = () => {
    let bool = 1;
    for (let i = 0; i < 4; i++) {
        if (saveUserGuessing[i] == null) {
            alert("יש לבחור את כל הפריטים");
            return;
        }
    }
    check();
}

let times = 1;

const createHistoryLook = (saveUserGuessing, correct, wrong) => {
    const history = document.getElementById('history');

    const trueFalse = document.createElement('div');
    const isTrue = document.createElement('p');
    const isFalse = document.createElement('p');
    isTrue.style = "color: green; font-family: sans-serif; font-size: 40px; font-weight: bold; margin: 0;";
    isFalse.style = "color: red; font-family: sans-serif; font-size: 40px; font-weight: bold; margin: 0;";
    isTrue.innerText = correct;
    isFalse.innerText = wrong;
    trueFalse.append(isTrue, isFalse);

    const a0 = document.createElement('img');
    const a1 = document.createElement('img');
    const a2 = document.createElement('img');
    const a3 = document.createElement('img');

    // הוספת סימן קריאה לתמונות שמוצגות בהיסטוריה
    a0.src = `./assets/${saveUserGuessing[0]}!.png`;
    a1.src = `./assets/${saveUserGuessing[1]}!.png`;
    a2.src = `./assets/${saveUserGuessing[2]}!.png`;
    a3.src = `./assets/${saveUserGuessing[3]}!.png`;

    const historyClothes = document.createElement('div');
    historyClothes.setAttribute('id', `history${times++}`);

    historyClothes.append(a0, a1, a2, a3);
    history.append(historyClothes, trueFalse);
}

const check = () => {
    let correct = 0, wrong = 0;
    tries++;

    for (let i = 0; i < savelook.length; i++) {
        if (savelook[i] == saveUserGuessing[i]) {
            correct++;
        } else {
            wrong++;
        }
    }
    if (correct == 4) {
        gameWon = true;
        const wow1 = document.createElement('img');
        const wow2 = document.createElement('img');
        const wow3 = document.createElement('img');
        wow1.src = "./assets/wow.gif";
        wow2.src = "./assets/wow.gif";
        wow3.src = "./assets/wow.gif";
        const win = document.getElementById('win');
        win.append(wow1, wow2, wow3);
        const claps = new Audio('./assets/corect.mp3');
        claps.play();
        document.getElementById('btnCheck').style.pointerEvents = 'none';
        return;
    } else {
        if (tries < 7)
            createHistoryLook(saveUserGuessing, correct, wrong);
    }
}

fetchClothes();

home.addEventListener('click', () => {
    location.href = "./Start.html";
});

const getUser = JSON.parse(sessionStorage.getItem('user')) || {};

const hello = () => {
    alert(`שלום ${getUser.name} 🩷`);
}

const checkLogin = () => {
    if (!sessionStorage.getItem('user'))
        location.href = './login.html';
    else
        hello();
}
checkLogin();