"use strict";
/*    JavaScript 7th Edition
      Chapter 8
      Project 08-01

      Project to create a timer object
      Author: Derek Tillman
      Date:   

      Filename: project08-01.js
*/

/*--------------- Object Code --------------------*/
function timer(min, sec) {
      timer.minutes = min;
      timer.seconds = sec;
      timer.timerID = null;
}
timer.prototype.runPause = function(timer, minBox, secBox) {
      if(timer.timerID) {
            window.clearInterval(timer.timerID);
            timer.timerID = null;
      } else {
            timer.timerID = window.setInterval(countDown, 1000);
      }
      function countDown() {
           if (timer.seconds > 0) {
            timer.seconds--;
      } else if (timer.minutes > 0) {
            timer.minutes--;
            timer.seconds = 59;
      } else {
            window.clearInterval(timer.timerID);
            timer.timerID = null;
      }      

            minBox.value = timer.minutes;
            secBox.value = timer.seconds;
            
      }
}



/*---------------Interface Code -----------------*/

/* Interface Objects */
let minBox = document.getElementById("minutesBox");
let secBox = document.getElementById("secondsBox");
let runPauseTimer = document.getElementById("runPauseButton");
let myTimer = new timer(minBox.value, secBox.value);

minBox.onchnage = function() {
      minTimer = new timer(minBox.value, secBox.value);
}

