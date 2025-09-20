// setTimeout(()=>{
// //   window.alert("hello")
//       let design=`<div style="width: 200px; height: 200px; background-color: black; color:white;">hii</div>`
//       let output=document.querySelector('.output')
//       output.innerHTML=design
// },3000)



// const gh=()=>{
//     let df=window.scrollY
//     console.log(df)
//     if(df>=100){
//         let nav=document.querySelector('.nav')
//         nav.style.backgroundColor='white';

//     } else if(df<=100)
//         {
//              let nav=document.querySelector('.nav')
//              nav.style.backgroundColor='blue'
//         }
// }




const gh=()=>{
    let df=window.scrollY
    console.log(df)
    if(df>=100){
        let nav=document.querySelector('.nav')
        let img1=document.querySelector('.img1')
        nav.style.backgroundColor='white';
        img1.style.scale=df*0.01

    } else if(df<=100)
        {
             let nav=document.querySelector('.nav')
             nav.style.backgroundColor='blue'
        }
}

