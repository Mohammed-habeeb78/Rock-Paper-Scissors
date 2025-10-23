const rock=document.querySelector('#rock')
const paper=document.querySelector('#paper')
const sisccors=document.querySelector('#sisccors')
const instruction=document.querySelector("#instruction")
const yourScore=document.querySelector('.Your_score')
const CompScore=document.querySelector('.Comp_score')

var a=yourScore.innerText;
var b=CompScore.innerText;

let option=['rock','paper','sisccors']
var comp_choice

rock.addEventListener('click',()=>{
    console.log("rock");
    comp_turn();
    if(comp_choice==='rock'){
        instruction.innerText="It's a draw!"
    }else if(comp_choice === 'sisccors'){
        instruction.innerText="Comp Lose!It selected "+ comp_choice
        a++;
        yourScore.innerText=a
    }else if(comp_choice === 'paper'){
        instruction.innerText="Comp wins!It selected " + comp_choice
        b++;
        CompScore.innerText=b
    }
})
paper.addEventListener('click',()=>{
    console.log("paper");
    comp_turn();
    if(comp_choice==='paper'){
        instruction.innerText="It's a draw!"
    }else if(comp_choice === 'rock'){
        instruction.innerText="Comp Lose!It selected "+ comp_choice
        a++;
        yourScore.innerText=a
    }else if(comp_choice === 'sisccors'){
        instruction.innerText="Comp wins!It selected " + comp_choice
        b++;
       CompScore.innerText=b
    }
})
sisccors.addEventListener('click',()=>{
    console.log("sisccors");
    comp_turn();
    if(comp_choice==='sisccors'){
        instruction.innerText="It's a draw!"
    }else if(comp_choice === 'paper'){
        instruction.innerText="Comp Lose!It selected "+ comp_choice
        a++;
        yourScore.innerText=a
    }else if(comp_choice === 'rock'){
        instruction.innerText="Comp wins!It selected " + comp_choice
        b++;
        CompScore.innerText=b
    }
})

function comp_turn(){
var option_number=Math.floor(Math.random()*3)
comp_choice=option[option_number];
console.log(comp_choice)
}







