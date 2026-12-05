/* Joaillerie — JS partagé : thème, polices, musique, lightbox */
(function(){
  const POLICES = [
    {nom:'Calligraphique', css:"'Segoe Script','Lucida Handwriting','Brush Script MT',cursive"},
    {nom:'Georgia',        css:"Georgia,'Times New Roman',serif"},
    {nom:'Trebuchet',      css:"'Trebuchet MS',Verdana,sans-serif"},
    {nom:'Courrier',       css:"'Courier New',Consolas,monospace"},
    {nom:'Palatino',       css:"'Palatino Linotype','Book Antiqua',Palatino,serif"}
  ];

  function appliquerTheme(t){
    document.documentElement.dataset.theme = t;
    try{localStorage.setItem('joaillerie-theme', t)}catch(e){}
    const btn = document.getElementById('btnTheme');
    if(btn) btn.textContent = t === 'clair' ? 'Mode sombre' : 'Mode clair';
  }
  function appliquerPolice(idx){
    const p = POLICES[idx] || POLICES[0];
    document.documentElement.style.setProperty('--police', p.css);
    try{localStorage.setItem('joaillerie-police', idx)}catch(e){}
  }

  function basculerTheme(){
    const t = document.documentElement.dataset.theme === 'clair' ? 'sombre' : 'clair';
    appliquerTheme(t);
  }

  let fenetreMusique = null;
  function ouvrirMusique(href){
    if(fenetreMusique && !fenetreMusique.closed){
      try{fenetreMusique.focus(); return}catch(e){}
    }
    fenetreMusique = window.open(href, 'joaillerieMusique',
      'width=520,height=720,menubar=no,toolbar=no,location=no,status=no,resizable=yes');
    if(fenetreMusique) fenetreMusique.focus();
  }

  function initLightbox(){
    let box = document.querySelector('.lightbox');
    if(!box){
      box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = '<button class="fermer" aria-label="Fermer">X</button><div class="contenu"></div>';
      document.body.appendChild(box);
    }
    const contenu = box.querySelector('.contenu');
    const fermerBtn = box.querySelector('.fermer');
    function fermer(){
      box.classList.remove('actif');
      const v = contenu.querySelector('video');
      if(v){try{v.pause()}catch(e){}}
      contenu.innerHTML='';
    }
    fermerBtn.addEventListener('click', fermer);
    box.addEventListener('click', e=>{if(e.target===box) fermer()});
    document.addEventListener('keydown', e=>{if(e.key==='Escape') fermer()});

    document.querySelectorAll('[data-lightbox]').forEach(el=>{
      el.style.cursor='zoom-in';
      el.addEventListener('click', ()=>{
        const src = el.dataset.src || el.getAttribute('src') || (el.querySelector('source')||{}).src;
        const type = el.dataset.type || (el.tagName==='VIDEO'?'video':'image');
        if(type==='video'){
          contenu.innerHTML = '<video controls autoplay style="max-width:96vw;max-height:92vh"><source src="'+src+'"></video>';
        } else {
          contenu.innerHTML = '<img src="'+src+'" alt="">';
        }
        box.classList.add('actif');
      });
    });
  }

  function initBarre(){
    const btnTheme = document.getElementById('btnTheme');
    if(btnTheme) btnTheme.addEventListener('click', basculerTheme);

    const selPolice = document.getElementById('selPolice');
    if(selPolice){
      POLICES.forEach((p,i)=>{
        const o = document.createElement('option');
        o.value = i; o.textContent = p.nom;
        selPolice.appendChild(o);
      });
      let idx = 0;
      try{idx = parseInt(localStorage.getItem('joaillerie-police')||'0',10)}catch(e){}
      selPolice.value = idx;
      appliquerPolice(idx);
      selPolice.addEventListener('change', e=>appliquerPolice(parseInt(e.target.value,10)));
    }

    const btnMusique = document.getElementById('btnMusique');
    if(btnMusique){
      btnMusique.addEventListener('click', e=>{
        e.preventDefault();
        ouvrirMusique(btnMusique.dataset.href || btnMusique.getAttribute('href'));
      });
    }
  }

  function init(){
    let t = 'sombre';
    try{t = localStorage.getItem('joaillerie-theme') || 'sombre'}catch(e){}
    appliquerTheme(t);
    initBarre();
    initLightbox();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
