// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyC3AEACGHUZUNZjHBFqHc7YBIXPFwZcHXY",
    authDomain: "pruebas-api-react.firebaseapp.com",
    projectId: "pruebas-api-react",
    storageBucket: "pruebas-api-react.firebasestorage.app",
    messagingSenderId: "683022543014",
    appId: "1:683022543014:web:6dcb017b6480a365982c67",
    measurementId: "G-ZB8JFFVW3H"
};

// Initialize Firebase
const appfirebase = initializeApp(firebaseConfig);
const analytics = getAnalytics(appfirebase);

export { appfirebase, analytics };