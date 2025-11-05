//loop is a continous repetition of sequencse of instructions until a certain condition is met
//loop stages
// 1. intition
// 2. condition
// 3. incremental
// 4. body of a loop

// //for loop
// for (let i = 0; i <= 5; i+=3) {
//     console.log(i)
// }

// for (let i = 5; i >= 1 ; i--) {
//     console.log(i);
// }

//while loop
// let i = 1;
// while (i <= 5) {
//     let multiply = `${i} x 2 = ${i * 2}` ;
//     i++;
//     console.log(multiply);
// {

//solution to generate numbers from 5
let html_static = document.getElementById('table');
let container = document.createElement('table');  
container.setAttribute('border', '1');

container.innerHTML = `<caption>Table of Addition</caption>
                            <thead>
                                <tr>
                                    <th>Number</th>         
                                    <th>Operation</th>      
                                    <th>Number</th>
                                    <th>Result</th>      
                                </tr>   
                            </thead>
                             <tbody>
                                  <tr>`
                                 

for (let i = 5; i <= 10; i++) {
    let add = `${i} + 5 = ${i + 5}`;

    container.innerHTML += `
                                    <td>${i}</td>   
                                    <td> + </td>
                                    <td>5</td>
                                    <td>${i + 5}</td> `
}
 container.innerHTML += `</tr>
                            </tbody> `
                            
html_static.appendChild(container);     
console.log(container);