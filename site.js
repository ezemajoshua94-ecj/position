let static_btn = document.getElementById("red");
let dynamic_btn = document.createElement("button")
dynamic_btn.id = 'blue'
dynamic_btn.innerText = 'blue'
// static_btn.innerHTML = "<button id= 'pink'>pink</button>"

static_btn.innerHTML = `<div class="containter">
        <header>
            <h1>trending gist</h1>
            <marquee behavior="alterna" direction="right">follow the news event as it onfold</marquee>
        </header>
        <main>
           <section>
            <article>
                <h2>news title 1</h2>
                <p>this is a brief description of the news article 1</p>
            </article>
            <article>
                <h2>news title 2</h2>
                <p>this is a brief description of the news article 2</p>
            </article>
            <article>
                <h2>news title 3</h2>
                <p>this is a breif description of the news article 3</p>
            </article>
        </section>
        <aside>
            <h3>about me</h3>
            <p>this is a simple blog created to showcase HTML structure</p>
            <h3>contact</h3>
        </aside> 
        </main>
        <footer>
            <div class="baseline">
                <form action="">
                    <label for="">news letter</label>
                    <input type="text">
                    <button type="submit">subscribe</button>
                </form>
                <div id="quicklinks">
                    <ul>
                        <li>home</li>
                        <li>about</li>
                        <li>contact</li>
                    </ul>
                </div>
            </div>
            <p>&copy;2025 simple blog</p>
        </footer>
        
    </div>`