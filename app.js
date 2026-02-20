"use strict";

// Fetch: GET https://jsonplaceholder.typicode.com/users/1; log the name. Add try/catch and an error message.
// Add a setTimeout to log 'done' after 500ms; note call order in the console.


let output = document.getElementById("output");

fetch("https://jsonplaceholder.typicode.com/users/1").then(function (data) {
    data.json().then(function (data2) {
        console.log(data2);
        console.log(data2.address.geo);
    })
})

setTimeout(function () {
    console.log("Done");
}, 3500);


