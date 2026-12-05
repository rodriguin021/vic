const screens = [...document.querySelectorAll('.screen')];
function showScreen(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));}
document.getElementById('startBtn').addEventListener('click',()=>showScreen('riddle'));

const answerForm=document.getElementById('answerForm');
const answerInput=document.getElementById('answerInput');
const riddleFeedback=document.getElementById('riddleFeedback');
answerForm.addEventListener('submit',e=>{
  e.preventDefault();
  const answer=answerInput.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if(answer==='amor'){
    riddleFeedback.textContent='Resposta certa! ❤️ Você desbloqueou a próxima fase...';
    setTimeout(()=>{showScreen('hangman');resetGame();},850);
  }else{
    riddleFeedback.textContent='Ainda não! Pense em algo que a gente sente com o coração. 💗';
    answerInput.focus();
  }
});

const secret='TEAMO';
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
let guessed=new Set();
let errors=0;
const maxErrors=6;
const slots=document.getElementById('wordSlots');
const keyboard=document.getElementById('keyboard');
const mistakes=document.getElementById('mistakes');
const gameFeedback=document.getElementById('gameFeedback');
const parts=[...document.querySelectorAll('.hangman-art .part')];

function resetGame(){
  guessed=new Set();errors=0;gameFeedback.textContent='';
  renderGame();
}
function renderGame(){
  slots.innerHTML='';
  [...secret].forEach((letter,i)=>{
    const span=document.createElement('span');
    span.className='slot';
    span.textContent=guessed.has(letter)?letter:'';
    span.setAttribute('aria-label',guessed.has(letter)?letter:'letra escondida');
    slots.appendChild(span);
  });
  mistakes.textContent=`Erros: ${errors} de ${maxErrors}`;
  parts.forEach((part,i)=>part.classList.toggle('show',i<errors));
  keyboard.innerHTML='';
  alphabet.forEach(letter=>{
    const button=document.createElement('button');
    button.className='key';button.type='button';button.textContent=letter;
    button.disabled=guessed.has(letter)||errors>=maxErrors||[...secret].every(x=>guessed.has(x));
    button.addEventListener('click',()=>guess(letter));
    keyboard.appendChild(button);
  });
}
function guess(letter){
  if(guessed.has(letter)||errors>=maxErrors)return;
  guessed.add(letter);
  if(!secret.includes(letter))errors++;
  renderGame();
  if([...secret].every(x=>guessed.has(x))){
    gameFeedback.textContent='Você conseguiu! ❤️';
    setTimeout(()=>showScreen('win'),900);
  }else if(errors>=maxErrors){
    gameFeedback.textContent='Quase! Tente mais uma vez. 💗';
  }
}
document.getElementById('resetBtn').addEventListener('click',resetGame);
document.getElementById('againBtn').addEventListener('click',()=>{
  answerInput.value='';riddleFeedback.textContent='';showScreen('intro');resetGame();
});
resetGame();
