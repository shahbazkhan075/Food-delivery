// var num=10
// num=20
// console.log(num)

// var num=10
// num=20
// var num;



// let n=null;
// console.log(typeof(n))

// var num;
// // var num=10;

// let num1;
// console.log(num1);
// let num=10;

function imagechange(){
    let im=document.querySelector(".im")
    im.src="dragen.webp"
    im.style.scale="1.2"
    im.style.transition="scale 0.7s"
}
function imagesame(){
    let im=document.querySelector(".im")
    im.style.scale="1"
    im.style.transition="scale 0.7s"
    im.src="download.webp"  
}

function rt()
{
    let text=document.querySelector('.text')
    text.textContent="hi riya how are you"
}



// count=0
// function vt()
// {
//     if(count%2==0)
//     {
//     let btn=document.querySelector('.btn')
//     let y=document.querySelector('.y')
//     y.innerHTML=80
//     btn.textContent="hide"
//     count=count+1
//     }
//     else{
//         let btn=document.querySelector('.btn')
//      let y=document.querySelector('.y')
//     y.innerHTML=''
//     btn.textContent="show"
//     count=count+1
//     }
    
// }