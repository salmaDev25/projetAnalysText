let text=document.querySelector('textarea');
let checkexclud=document.querySelector("#exclud");
let checkset=document.querySelector("#set");
let countT=document.querySelector(".temp");
let total=document.querySelector(".total");
let words=document.querySelector(".word");
let sentence=document.querySelector(".sentence");
let result=document.querySelector('.results');
let cont=document.querySelector('.cont');
let readingTimeminute = document.querySelector(".reading-time");

let charcount = {};
let chartotal = 0;

let isExpanded=false;
let letters=[];

let maxCharLimit = 10;
const toggleBtn = document.getElementById("toggleMode");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Changer le texte du bouton
  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "Light Mode";
  } else {
    toggleBtn.textContent = " Dark Mode";
  }
});

text.addEventListener('input',()=>{
    if (checkset.checked && text.value.length > maxCharLimit) {
        text.value = text.value.slice(0, maxCharLimit);
    }


    let textvalue=text.value.toUpperCase();
     
   //nombre des caractere sans espacee
   
    if(checkexclud.checked){
        console.log('checked');
         let charexclud=textvalue.replace(/\s/g,'').length;
         console.log(charexclud)
          updatetotal(charexclud,total)
    }
    //nombre des caractere avec espace
    else{
        let char=textvalue.length;
        console.log(char);
        updatetotal(char,total)
    }
   
   
    
    //nombre des mots
    let wordv=textvalue.trim().split(/\s+/).filter(w=>w!=='').length;
    updatetotal(wordv,words);
    let readingTime = Math.ceil(wordv / 200); // 200 mots/minute
    readingTimeminute.textContent = `Approx reading time: ${readingTime} min`;

    //nombre des phrases
    let sentencevalue=textvalue.split(/[.?!؟]/).map(s=>s.trim());
    let sentencev=sentencevalue.length -1;
    updatetotal(sentencev,sentence);
    

     

  
    //density letters
    charcount = {};
    chartotal = textvalue.replace(/\s/g, '').length;
     letters = [];

    for(let character of textvalue){
        if(character.match(/[A-Z]/)){
            charcount[character]=(charcount[character]|| 0)+1;

        }
    }
    result.innerHTML='';
     letters=[];
    for (let character in charcount){
        letters.push(character)
        console.log("c'est:",letters);
    };
     showletters()
   
    
   
 
   
   
})
//button see more
// Créer le bouton en haut du script
const btn = document.createElement('button');
btn.textContent = 'See more';
btn.style.color = 'white';
btn.style.background = '#1a1a21';
btn.style.border = 'none';
btn.style.width = '80px';
btn.style.margin = '10px 0';
btn.style.display = 'none'; // caché au départ
cont.append(btn);


function updatetotal(val,nombre){
    nombre.textContent=val.toString().padStart(2,"0");

}
 function showletters(){
    result.innerHTML='';
    const visiblelettres=isExpanded ? letters:letters.slice(0,5);
    if (letters.length > 5) {
        btn.style.display = 'block';
    } else {
        btn.style.display = 'none';
    }

   visiblelettres.forEach((l) => {
             let count=charcount[l];
             let percentage=((count /chartotal )*100).toFixed(2);
             //console.log(`${character}:${count}(${percentage}%)`)
             //console.log('porcentage:',percentage)
             //character
             const label1=document.createElement('p');
             label1.textContent=`${l}`;
             label1.style.marginLeft='4px';
             label1.style.marginTop='-30px';
             //la barre
             const bar=document.createElement('div');
             bar.style.height='10px';
             bar.style.width=`${percentage}%`
             bar.style.background=' #c89fff';
             bar.style.borderRadius=' 10px';
             bar.style.marginRight=' -60px';
             //persentage
             const label2=document.createElement('p');
            label2.textContent=` ${count} (${percentage}%)`
            label2.style.textAlign='right';
            label2.style.marginTop='-15px';
            label2.style.marginTop='-20px';
            label2.style.marginRight='-80px';
            const div1=document.createElement('div');
            div1.style.width='80%';
           div1.style.height= '10px';
           div1.style.background='#212022' ;
           div1.style.borderRadius=' 10px';
           div1.style.marginLeft='20px';
           div1.style.marginBottom='0px';
           //ajouter les element
           result.append(div1);
           div1.append(bar);
           result.append(label1);
           div1.append(label2);    

           btn.innerHTML = isExpanded
              ? 'See less <span class="arrow">▲</span>'
            : 'See more <span class="arrow">▼</span>';

        
        
    
    })
    
  }
   btn.addEventListener(('click'),()=>{
       isExpanded=!isExpanded
        showletters()
          

  })






