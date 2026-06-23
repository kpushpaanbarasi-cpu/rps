  
      let score=JSON.parse(localStorage.getItem('score')) ||{
      wins:0,
      loses:0,
      ties:0
    }
    let isautoplay=false;
    let intervalid;
    function autoplay(){
    if(!isautoplay){
       setTimeout(function(){
       document.querySelector('.auto-play').innerHTML = 'Stop';},1000);
        intervalid=setInterval(function(){
          const thisMove=pickComputerMove();
          playgame(thisMove);
        },1000);
        isautoplay=true;
    }
    else{
      clearInterval(intervalid);
      isautoplay=false;
    }
  }
 
    updatescore();
        let computerMove='';
      function playgame(thisMove){
     const computerMove= pickComputerMove();
     let result='';
     if(thisMove==='scissor'){
      if(computerMove==='rock')
      {
        result='you lose!😢';
      }
       if(computerMove==='paper')
      {
        result='you win!😍🏆';
      }
       if(computerMove==='scissor')
      {
        result='tie🤝';
      }
    }else if(thisMove==='paper'){
      if(computerMove==='rock')
      {
        result='you win!😍🏆';
      }
       else if(computerMove==='paper')
      {
        result='tie🤝';
      }
       else
      {
        result='you lose!😢';
      }
      }else if(thisMove==='rock')
      {
   if(computerMove==='rock')
      {
        result='tie🤝';
      }
       if(computerMove==='paper')
      {
        result='you lose!😢';
      }
       else
      {
        result='you win!😍🏆';
      }
      }
      if(result==='you win!😍🏆')
      {
        score.wins++;
      }
      else if(result==='you lose!😢')
      {
        score.loses++;
      }
      else
      {
        score.ties++;
      }
      localStorage.setItem('score',JSON.stringify(score));
           updatescore();
            document.querySelector('.js-result').innerHTML=result;
            document.querySelector('.js-computer-move').innerHTML=`<div class="container"> <img src= "images/${thisMove}.png"class="move-icon"><br>you</div> 
            <div class="container"><img src="images/${computerMove}.png"class="move-icon"><br>computer</div>`;

      
    }
      function pickComputerMove()
      {
        const randomNumber =Math.random();
    if(randomNumber>=0 && randomNumber<1/3){
        computerMove='rock';
    }
    else if(randomNumber>=1/3 && randomNumber<2/3){
        computerMove='paper';
    }
      else{
        computerMove='scissor';
      }
      return computerMove;
       }
       function updatescore(){
         document.querySelector('.js-score').innerHTML= `wins: ${score.wins} , loses: ${score.loses} , ties: ${score.ties} `;
       }
    