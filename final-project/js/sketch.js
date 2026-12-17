

let canvas;
let arr;
let _x;
let _y;
let sc;
let fade;

//BACKGROUND GRID 16 x 16
let bgArr = [
    [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 0, 0, 0, 1, 1, 2, 3, 0, 0, 2, 0, 0],
    [0, 0, 3, 1, 0, 2, 0, 3, 1, 0, 3, 0, 0, 2, 0, 0],
    [0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 3, 0, 0, 2, 0, 0],
    [0, 1, 0, 1, 0, 0, 0, 1, 0, 2, 3, 0, 2, 2, 2, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 3, 0, 0, 2, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 2, 0, 0],
    [0, 0, 0, 2, 2, 2, 2, 2, 0, 0, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 2, 2, 2, 0, 0, 0, 3, 0, 2, 0, 2, 0],
    [0, 1, 0, 1, 0, 0, 0, 1, 0, 2, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 2, 2, 2, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0],
    [0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 2, 2, 2, 2, 2, 0, 0, 3, 0, 0, 0, 0, 0]
];


function setup() {

    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0,0);
    canvas.style("z-index", -2); // PUT AS BACKGROUND

frameRate(15); 
    
}

function windowResized(){ //WINDOW RESPONSIVE

    console.log("resizing!");
    resizeCanvas(windowWidth, windowHeight);

}

let opacity;
let fader;

function draw() {

     //BACKGROUND ARRAY
     background(255);
      strokeWeight(0.5);
      stroke(color(200,50+mouseX*0.1,250, opacity));

      opacity = fader;

      if (fader > width*0.4){
        fader = 85

      }else{
        fader = mouseY+50;
      }
     
        push();
        translate(0,0);
      // circle(0,0,500,500); //ANCHOR
        translate(300,-200);

        this.mapFrutigerMet(bgArr, -400, 0, 15, 40);
        
        pop();

        noStroke();
}



//------------------ ARRAY SETUP


          ////ARRAY, X, Y, ROT, SCALE, OPACITY
function mapFrutigerMet(arr,_x,_y,sc, fade) {
    
    push();

    translate(_x,_y);
    scale(sc);

    for (var i = 0; i < arr.length; i++) {

         for (var j = 0; j < arr[0].length; j++) {
             let value = arr[i][j];
             fill(arr[i][j] * 255, fade);

              if ( value == 0 ) { 
                fill(color('#c8affa'), fade);
                ellipse(j * 12, i * 12, 12, 12);
                ellipse(j * 12, i * 12, 8, 8);

                fill(color('#624c8e'), fade);
                ellipse(j * 12, i * 12, 5, 5);
                noFill();
                ellipse(j * 12, i * 12, 0.5, 0.5);  
                  
              } else if ( value == 1 ){ 
                fill('#ffb1e9');
                ellipse(j * 12, i * 12, 12, 12);
                ellipse(j * 12, i * 12, 8, 8);

                fill('#e377c1');
                ellipse(j * 12, i * 12, 5, 5);
                noFill();
                ellipse(j * 12, i * 12, 0.5, 0.5); 

              } else { 
                 
                ellipse(j * 12, i * 12, 12, 12);
                ellipse(j * 12, i * 12, 8, 8);
                ellipse(j * 12, i * 12, 5, 5);
                ellipse(j * 12, i * 12, 0.5, 0.5); 
              }
            ellipse(j * 12, i * 12, 5, 5);
        }
    
}

   pop();

}