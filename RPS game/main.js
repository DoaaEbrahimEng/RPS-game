let userResult=document.querySelector('.user-result')
let cpuResult=document.querySelector('.cpu-result')
let userBox=document.querySelector('.user')
let cpuBox=document.querySelector('.cpu')
let par=document.querySelector('.par')
let optionImgs=document.querySelectorAll('.option-img')
let  userRes=document.querySelector('.user-res')
let  cpuRes=document.querySelector('.cpu-res')
let audio=new Audio('win.mp3')
let x=0
let y=0


optionImgs.forEach((optionImg,index)=>{
  optionImg.onclick=function (){
        
 optionImgs.forEach((optionImg2,index2)=>{
     
   if (index!=index2) {
       optionImg2.style.opacity='0.6'
   }
}
)

         let cpu=['rock.png','paper.png','scissors.png']
         let ran=Math.floor(Math.random()*cpu.length)

    optionImg.style.opacity='1'
    
    par.textContent='wait...'
 
   
    userResult.src='rock.png'
    cpuResult.src='rock.png'
    cpuBox.style.animation=' an 0.7s linear 0.1s 4 '
    userBox.style.animation='am 0.7s linear 0.1s 4'
  
   let uservalue=['r','p','s'][index]
   let cpuvalue=['r','p','s'][ran]
 
  let totalres={
    rr:'Match Draw',
    pp:'Match Draw',
    ss:'Match Draw',
    rp:'Cpu Won',
    sr:'Cpu Won',
    ps:'Cpu Won',
    pr:'User Won',
    rs:'User Won',
    
    sp:'User Won'
  
  }
      
 
 
   let hhh= setTimeout(() => {
        userResult.src= optionImg.src
        cpuResult.src=cpu[ran]
        par.innerHTML= totalres[uservalue+cpuvalue]
        optionImg.style.opacity='0.6'
        if(totalres[uservalue+cpuvalue]=='User Won')
            { x++
             userRes.innerHTML=`user:${x}`
            audio.src='win.mp3'
          audio.play()}
             
           if(totalres[uservalue+cpuvalue]=='Cpu Won')
           { y++
            cpuRes.innerHTML=`cpu:${y}`
            audio.src='lose.mp3'
          audio.play()}
          if(totalres[uservalue+cpuvalue]=='Match Draw'){
            audio.src='draw.mp3'
            audio.play()
          }
              cpuBox.style.animation=' none '
    userBox.style.animation='none'
    
    }, 2300);
}})
  userRes.innerHTML=`user:${x}`
  cpuRes.innerHTML=`cpu:${y}`

