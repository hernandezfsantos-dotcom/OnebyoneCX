(() => {
'use strict';
const attachmentError = function attachmentError(file){
 if(!file)return "";
 const types=new Set(["application/pdf","image/jpeg","image/png"]);
 if(!/\.(pdf|jpe?g|png)$/i.test(file.name)||(file.type&&!types.has(file.type)))return "Choisissez un document PDF ou une image JPG ou PNG.";
 if(file.size===0)return "Ce fichier est vide. Choisissez un autre document.";
 if(file.size>10000000)return "Ce fichier dépasse 10 Mo. Choisissez un document plus léger ou partagez un lien dans votre message.";
 return "";
};
function initialise() {
 if(!document.documentElement.lang.startsWith('fr'))return;
 const form=document.querySelector('#contactForm[data-client-journey]');
 if(!form||form.dataset.journeyReady)return;
 form.dataset.journeyReady='true';
 const onsite=form.querySelector('[data-onsite-fields]'),subject=form.querySelector('[name="_subject"]'),file=form.querySelector('[name="attachment"]'),feedback=form.querySelector('[data-attachment-status]'),remove=form.querySelector('[data-remove-attachment]'),submit=form.querySelector('[type="submit"]');
 const updateService=()=>{
  const selected=form.querySelector('[name="Accompagnement"]:checked')?.value==='Sur place';
  onsite.hidden=!selected;onsite.disabled=!selected;
  subject.value='OneByOne CX · '+(selected?'Accueil sur place':'Suivi client à distance');
 };
 const updateFile=()=>{
  const selected=file.files?.[0],error=attachmentError(selected);
  file.setCustomValidity(error);feedback.classList.toggle('is-error',Boolean(error));
  file.setAttribute('aria-invalid',String(Boolean(error)));
  feedback.textContent=error||(selected?selected.name+' · '+new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(selected.size/1000000)+' Mo':'Aucun document ajouté.');
  remove.hidden=!selected;return !error;
 };
 form.querySelectorAll('[name="Accompagnement"]').forEach(radio=>radio.addEventListener('change',updateService));
 file.addEventListener('change',updateFile);
 remove.addEventListener('click',()=>{file.value='';updateFile();file.focus();});
 form.addEventListener('reset',()=>requestAnimationFrame(()=>{updateService();updateFile();submit.disabled=false;submit.textContent='Envoyer ma demande';}));
 form.addEventListener('submit',event=>{
  if(!updateFile()||!form.checkValidity()){event.preventDefault();form.reportValidity();return;}
  submit.disabled=true;submit.textContent='Envoi en cours…';
 });
 const requested=new URLSearchParams(location.search).get('service');
 if(requested==='onsite'||requested==='remote')form.querySelector('#service-'+requested).checked=true;
 updateService();updateFile();
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-contact-service]');if(!trigger)return;
 const form=document.querySelector('#contactForm[data-client-journey]');if(!form)return;
 const radio=form.querySelector('#service-'+trigger.dataset.contactService);
 if(radio){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}));}
 const message=form.querySelector('#message');
 if(message&&!message.value.trim()&&trigger.dataset.caseMessage)message.value=trigger.dataset.caseMessage;
});
window.addEventListener('pageshow',()=>{
 initialise();const submit=document.querySelector('#contactForm[data-client-journey] [type="submit"]');
 if(submit){submit.disabled=false;submit.textContent='Envoyer ma demande';}
});
const app=document.querySelector('#app');
if(app)new MutationObserver(initialise).observe(app,{childList:true});
initialise();
})();
