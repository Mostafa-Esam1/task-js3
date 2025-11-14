// let statusRemote = false;
// let RemoteTemp = 16;
// let FanSpeed = 0;
// let dir = "Up";

// function Power() {
//   if (statusRemote == false) {
//     statusRemote = true;
//     console.log("Remote On");
//   } else {
//     statusRemote = false;
//     console.log(" Remote Off");
//   }
// }

// function TempPlus() {
//   if (statusRemote == true && RemoteTemp < 29) {
//     RemoteTemp++;
//     console.log("Remot temp is  : " + RemoteTemp);
//   }
// }
// function TempMines() {
//   if (statusRemote == true && RemoteTemp > 16) {
//     RemoteTemp--;
//     console.log("Remot temp is  : " + RemoteTemp);
//   }
// }

// function SpeedPlus() {
//   if (statusRemote == true && FanSpeed <3 ) {
//     FanSpeed++;
//     console.log("Speed is : " + FanSpeed);
//   }
// }
// function SpeedMines(){
//     if (statusRemote == true && FanSpeed > 1  ){
//         FanSpeed-=1;
//          console.log("Speed is : " + FanSpeed);
//     }
// }

// function Speedtoggle() {
//   if (dir == "Up" && statusRemote == true && FanSpeed < 3) {
//     FanSpeed++;
//   } else if (statusRemote == true && FanSpeed == 3) {
//     dir = "Down";
//     FanSpeed--;
//   } else if (dir == "Down" && statusRemote == true && FanSpeed > 1) {
//     FanSpeed--;
//   } else if (FanSpeed == 1 && statusRemote == true) {
//     dir = "Up";
//     FanSpeed++;
//   }

//   console.log("Speed is : " + FanSpeed);
// }


function add(a, b) {
  return (a + b); // بتطبع بس
}

let result = add(5, 3); 
console.log(result); // undefined

