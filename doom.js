let static_btn = document.getElementById("red");
let dynamic_btn = document.createElement("button")
dynamic_btn.id = 'blue'
dynamic_btn.innerText = 'blue'
// static_btn.insertAdjacentElement("afterend" , dynamic_btn);
// dynamic_btn.textContent = ' blue'
static_btn.innterhtml = "<button id= 'pink'>pink</button>"

//create a form with javascript
// static_btn.innerHTML = `<form action="">
// <label for="name">name</label>
// <input type="text" id="name" name="name"><br>
// <input type="submit" value="submit">
// </form>`;
// console.log(dynamic_btn);

//create a table that contain the stucture of employees thir position,qualification,genderand salary using javascript then style it
static_btn.innerHTML = `<table border="1"  cellspacing="8" cellpaddind="7">
<thead>
<tr>
<th>id</th>
<th>employee</th>
<th>position</th>
<th>qualification</th>
<th>gender</th>
<th>salary</th>
</tr>
</thead>
<tbody>
<tr>
<th>1</th>
<th>peter</th>
<th>pro</th>
<th>90%</th>
<th>male</th>
<th>$1000</th>
</tr>
<tr>
<th>2</th>
<th>kehinde</th>
<th>pro</th>
<th>90%</th>
<th>male</th>
<th>$1000</th>
</tr>
<tr>
<th>3</th>
<th>joshua</th>
<th>pro</th>
<th>90%</th>
<th>male</th>
<th>$1000</th>
</tr>
<tr>
<th>4</th>
<th>chinekwu</th><th>pro</th>
<th>90%</th>
<th>male</th>
<th>$1000</th>
</tr>
</tbody>
</table>`
