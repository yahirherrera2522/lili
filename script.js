function login(){
  if(document.getElementById("pass").value === "1234"){
    document.getElementById("login").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
  } else alert("Incorrecto 💔");
}

function openPage(p){
  document.getElementById("menu").classList.add("hidden");
  document.getElementById(p).classList.remove("hidden");
}

function backMenu(){
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById("menu").classList.remove("hidden");
}

/* 💥 IMPORTANTE: evita encimar modales */
function closeAll(){
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
}

function openLetterForm(){
  closeAll();
  document.getElementById("letterForm").classList.remove("hidden");
}

function openPhotoForm(){
  closeAll();
  document.getElementById("photoForm").classList.remove("hidden");
}

/* 💌 CARTAS */
function saveLetter(){
  let data = JSON.parse(localStorage.getItem("letters")||"[]");

  data.push({
    title: document.getElementById("title").value,
    text: document.getElementById("text").value
  });

  localStorage.setItem("letters", JSON.stringify(data));
  renderLetters();
  closeAll();
}

function renderLetters(){
  const box = document.getElementById("lettersList");
  const data = JSON.parse(localStorage.getItem("letters")||"[]");

  box.innerHTML = "";

  data.forEach((l,i)=>{
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `<b>${l.title}</b>`;
    div.onclick = ()=>openLetter(i);
    box.appendChild(div);
  });
}

function openLetter(i){
  const data = JSON.parse(localStorage.getItem("letters"));
  const l = data[i];

  document.getElementById("letterContent").innerHTML = `
    <h2>${l.title}</h2>
    <p style="white-space:pre-wrap; line-height:1.6;">
      ${l.text}
    </p>
  `;

  document.getElementById("letterModal").classList.remove("hidden");
}

/* 📸 FOTOS */
function savePhoto(){
  const file = document.getElementById("img").files[0];
  const reader = new FileReader();

  reader.onload = ()=>{
    let data = JSON.parse(localStorage.getItem("photos")||"[]");
    data.push(reader.result);
    localStorage.setItem("photos",JSON.stringify(data));
    renderPhotos();
  }

  if(file) reader.readAsDataURL(file);
  closeAll();
}

function renderPhotos(){
  const grid = document.getElementById("photosGrid");
  const data = JSON.parse(localStorage.getItem("photos")||"[]");

  grid.innerHTML = "";

  data.forEach(img=>{
    const el = document.createElement("img");
    el.src = img;
    grid.appendChild(el);
  });
}

/* cerrar modal carta */
function closeAll(event){
  if(!event || event.target.classList.contains("modal")){
    document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
  }
}

renderLetters();
renderPhotos();