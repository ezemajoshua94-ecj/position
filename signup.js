let static_btn = document.getElementById("red");
let dynamic_btn = document.createElement("button")
dynamic_btn.id = 'blue'
dynamic_btn.innerText = 'blue'
// static_btn.innerHTML = "<button id= 'pink'>pink</button>"

static_btn.innerHTML = `<div class="container">
     <figure>
        <img src="" alt="" srcset="">
     </figure>
     <form action="#" method="post"></form>
     <fieldset>
     <h3>SIGN UP</h3>
     </fieldset>
     <fieldset>
        <legend>firstname</legend>
        <input type="text" name="firstname" id="" placeholder="please enter your firstname" title="enter your firstname please"><label for="firstname">firstname</label>
     </fieldset> 
     <fieldset>
        <legend>lastname</legend>
        <input type="text" name="lastname" id="" placeholder="please enter your lastname" title="enter your lastname please"><label for="lastname">lastname</label>
     </fieldset>
     <fieldset>
        <legend>Email</legend>
        <input type="email" name="Email" id="" placeholder="please enter your email" title="enter your email please"><label for="Email">Email</label>
     </fieldset>
     <fieldset>
        <legend>password</legend>
        <input type="password" name="password" id="" placeholder="please enter your password" title="enter your password please"><label for="password">password</label>
     </fieldset>
     <fieldset>
        <input type="submit" value="Register">
        <input type="reset" value="reset">
        </fieldset>
         <p class="seventh">Dont have an account register <a href="register">register</a></p>
     </div>`