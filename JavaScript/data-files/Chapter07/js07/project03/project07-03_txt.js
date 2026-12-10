"use strict";
/*    JavaScript 7th Edition
      Chapter 7
      Project 07-03

      Project to create a New Year's Eve countdown clock
      Author: 
      Date:   

      Filename: project07-03.js
*/

let currentTime = document.getElementById("currentTime");
let daysLeftBox = document.getElementById("days");
let hrsLeftBox = document.getElementById("hours");
let minsLeftBox = document.getElementById("minutes");
let secsLeftBox = document.getElementById("seconds");

setInterval(countdown, 1000);
function countdown() {
      var now = new Date();
      currentTime.textContent = now.toLocaleString();
      var newYear = new Date("January 1, 2024");
      var nextYear = now.getFullYear() + 1;
      newYear.setFullYear(nextYear);
      var daysLeft = (newYear - now) / (1000 * 60 * 60 * 24);
      var hrsLeft = (daysLeft - Math.floor(daysLeft)) * 24;
      var minsLeft = (hrsLeft - Math.floor(hrsLeft)) * 60;
      var secsLeft = (minsLeft - Math.floor(minsLeft)) * 60;

      daysLeftBox.textContent = Math.floor(daysLeft);
      hrsLeftBox.textContent = Math.floor(hrsLeft);
      minsLeftBox.textContent = Math.floor(minsLeft);
      secsLeftBox.textContent = Math.floor(secsLeft);
}