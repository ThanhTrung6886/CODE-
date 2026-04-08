import {auth, db} from "./firebase-config.js"
import {creaUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const intUsername=document.querySelector("#username");
const inpEmail=document.querySelector("#email");
const inpPwd=document.querySelector("#password");
const inpConfirmPwd=document.querySelector("#confirm-password");
const handleRegister = function(event){
    event.prevenDefault();
    let username = inpUsername.value;
    let email = inpEmail.value;
    let password= inpPwd.value;
    let confirmPassword = inpConfirmPwd.value;
    let role_id = 2;

    if (!username || !email || !password || !confirmPassword){
        alert("Vui lòng nhập đầy đủ thông tin cá nhân");
        return;
    }

    if (passwword !== confirmPassword){
        alert("Mật khẩu không khớp");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) =>{
        const user = userCredential.user;

        const userData = {
            username,
            email,
            password,
            role_id,
            balance: 0,
        }
        return addDoc(collection(db, 'userData'))
    })

    .then(()=>{
        alert("Đăng ký thành công");
        window.location.href="login.html"
    })

    .catch((e) =>{
        alert("Lỗi: "+emessage)
    })
}

RegisterForm.addEventListener('submit', handleRegister);