"use strict";
// Templates share a 1366 px square canvas. Add an entry to expose a new style.
const flagD=1+0.62*0.62;
const flagY=(1005+0.62*540)/flagD;
const FLYER_TEMPLATES = [
  {
    id:"welcome", label:"Bienvenue",
    base:"assets/black.png", photoMask:"assets/white.png",
    photoAlpha:"assets/photo-mask.png", bounds:{left:789,top:143,width:465,height:1085},
    flagMask:"assets/flag-map.png",
    flag:{x:0,y:1000,width:280,height:366,matrix:[
      0.62*540/flagD,540/flagD,0.62*223.2/flagD-360,223.2/flagD,
      0.62*flagY-540,flagY-1000
    ]},
    name:{x:405,y:1145.3,size:214.25,maxWidth:620,color:"#e4a836",font:"Scotties"}
  }
];
