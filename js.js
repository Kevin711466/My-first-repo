<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>All in One (HTML + CSS + JS)</title>

<style>
/* ===== RESET ===== */
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family: Arial, sans-serif;
}

/* ===== BACKGROUND ANIMATION ===== */
body{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background: linear-gradient(-45deg, red, green, black);
  background-size: 400% 400%;
  animation: bgMove 6s infinite alternate;
  color:white;
}

@keyframes bgMove{
  0%{background-position:left;}
  100%{background-position:right;}
}

/* ===== BOX ===== */
.container{
  text-align:center;
  padding:30px;
  background: rgba(0,0,0,0.6);
  border-radius:15px;
  box-shadow:0 0 20px rgba(255,255,255,0.2);
}

h1{
  color:yellow;
  margin-bottom:10px;
}

button{
  margin-top:15px;
  padding:10px 20px;
  border:none;
  cursor:pointer;
  background:green;
  color:white;
  border-radius:8px;
  transition:0.3s;
}

button:hover{
  background:red;
  transform:scale(1.1);
}
</style>
</head>

<body>

<div class="container">
  <h1 id="title">Welcome</h1>
  <p>HTML + CSS + JavaScript byose biri hamwe</p>

  <button onclick="changeText()">Click Me</button>
</div>

<script>
function changeText(){
  document.getElementById("title").innerText = "JS irakora neza 🔥";
}
</script>

</body>
</html>