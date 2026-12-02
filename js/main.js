var f=document.getElementById('contactForm');
if(f){f.addEventListener('submit',function(e){
 e.preventDefault();
 var v=function(k){return f.elements[k].value.trim()},good=true;
 [['name','e1','Enter your full name.'],['role','e2','Choose a role.'],['topic','e3','Enter a subject or topic.'],['message','e4','Write your message.']].forEach(function(c){
  var bad=!v(c[0]);document.getElementById(c[1]).textContent=bad?c[2]:'';if(bad)good=false;});
 if(!good)return;
 var box=document.getElementById('ok');
 box.textContent='Thank you, '+v('name')+'. Your message about "'+v('topic')+'" has been received. The district office will reply soon.';
 box.style.display='block';f.reset();
 var again=document.createElement('p');again.innerHTML='<a href="contacts.html#form">Send another message</a>';box.appendChild(again);f.style.display='none';
});}
