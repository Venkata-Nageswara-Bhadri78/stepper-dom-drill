
// //Initial Stage
// let previous = document.getElementById('prev-div');
// previous.querySelector('.prev-bot').disabled = true;
// let design = document.getElementById('circle-1').style.backgroundColor = 'blue';



var step = 1;

//Moving Forward
let next = document.getElementById('next-div').querySelector('.next-bot');
next.addEventListener('click', movingForwardFunction);
var array = ["Add Contact Details for Futher Communication", "Add Shipping Address for Sucessful Delivery", "Complete PAyment to Complete the Order", "Ready to get Deliveried"]

function movingForwardFunction(){
    let circle = document.getElementById(`circle-${step}`);
    //console.log(circle);
    circle.style.backgroundColor = 'green';

    if(step<4){
        let line = document.getElementById(`line-${step}`);
        line.style.backgroundColor = 'green';
        //console.log(line);
        let a = document.getElementById('desc').textContent = array[step];
        document.getElementById(`circle-${step}`).innerText = '\u2714';        ;
        step++;
        let nextCirle = document.getElementById(`circle-${step}`);
        nextCirle.style.backgroundColor = 'blue';

    }
    else if(step==4){
        let desc = document.getElementById('desc').textContent = "Delivery Sucessfully Completed 🎉";
        document.getElementById(`circle-${step}`).innerText = "\u2714";
    }

    console.log("Step Value is : "+step);
}

let back = document.getElementById('prev-div').querySelector('.prev-bot');
back.addEventListener('click', movingBackwardFunction);

function movingBackwardFunction(){
    let circle = document.getElementById(`circle-${step}`);
    circle.style.backgroundColor = 'grey';
    if(step > 1){
        let line = document.getElementById(`line-${step-1}`);
        line.style.backgroundColor = 'grey';

        let prevCircle = document.getElementById(`circle-${step-1}`);
        prevCircle.style.backgroundColor = 'blue';
        document.getElementById(`circle-${step}`).innerText = step;

        step--;
        let description = document.getElementById('desc').textContent = array[step-1];
        console.log("STEP VALUE : ", step);
    }
    else if(step==1){
        document.getElementById(`circle-${step}`).innerText = step;
    }

}