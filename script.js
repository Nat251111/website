// ตั้งค่า Firebase
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyABpC6e9SMbuAc_5DfDC7sad1eNxH-MUKQ",
  authDomain: "websi-fb4f4.firebaseapp.com",
  projectId: "websi-fb4f4",
  storageBucket: "websi-fb4f4.firebasestorage.app",
  messagingSenderId: "1065300456673",
  appId: "1:1065300456673:web:dafa637833a20744d5f3a0"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// เพิ่ม task
addBtn.onclick = () => {
  let task = taskInput.value.trim();
  if(task){
    db.collection("tasks").add({ text: task });
    taskInput.value = "";
  }
};

// ฟังการเปลี่ยนแปลง real-time
db.collection("tasks").onSnapshot(snapshot => {
  taskList.innerHTML = "";
  snapshot.forEach(doc => {
    let li = document.createElement('li');
    li.textContent = doc.data().text;

    let delBtn = document.createElement('button');
    delBtn.textContent = "❌";
    delBtn.onclick = () => db.collection("tasks").doc(doc.id).delete();

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
});
