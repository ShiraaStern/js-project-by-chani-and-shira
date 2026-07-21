const userDetails = {
    users: []
};

const loginForm = document.forms["LoginForm"];

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = {
        name: loginForm["name"].value,
        password: loginForm["password"].value,
    };
    if (user.name && user.password) {
        sessionStorage.setItem('user', JSON.stringify(user));
        fetchUser(user);    

    }

})


const fetchUser = (user) => {
    $.ajax({
        url: './data/login.json',
        method: 'GET',
        success: (data) => {

            userDetails.users = data.users;
            checkUser(user);
        },
        eroor: (_error) => {
        }
    });
}

checkUser = (user) => {
    let x = false;
    userDetails.users?.forEach(p => {
        if (p.name == user.name && p.password == user.password) {
            location.href = "./index.html";
            x = true;
        }
    }
    );
    if (!x){
        alert('אינך רשום, הינך מועבר לדף הצטרפות ')
        location.href = "./index.html";

    }
}