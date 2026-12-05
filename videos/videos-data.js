/* Données vidéos partagées + fonction de rendu */
window.VIDEOS = [
  {n:1,  f:'video01 (2).mp4',  t:'40,90 Mo'},
  {n:2,  f:'video02 (2).mp4',  t:'34,60 Mo'},
  {n:3,  f:'video03 (2).mp4',  t:'41,48 Mo'},
  {n:4,  f:'video04 (2).mp4',  t:'24,29 Mo'},
  {n:5,  f:'video05 (2).mp4',  t:'53,02 Mo'},
  {n:6,  f:'video06 (2).mp4',  t:'5,85 Mo'},
  {n:7,  f:'video07 (2).mp4',  t:'13,93 Mo'},
  {n:8,  f:'video08 (2).mp4',  t:'12,09 Mo'},
  {n:9,  f:'video09 (2).mp4',  t:'12,03 Mo'},
  {n:10, f:'video10 (2).mp4', t:'6,95 Mo'},
  {n:11, f:'video11 (2).mp4', t:'11,23 Mo'},
  {n:12, f:'video12 (2).mp4', t:'46,23 Mo'},
  {n:13, f:'video13 (2).mp4', t:'11,91 Mo'},
  {n:14, f:'video14 (2).mp4', t:'51,48 Mo'},
  {n:15, f:'video15 (2).mp4', t:'4,28 Mo'},
  {n:16, f:'video16 (2).mp4', t:'18,82 Mo'},
  {n:17, f:'video17 (2).mp4', t:'31,42 Mo'},
  {n:18, f:'video18 (2).mp4', t:'12,08 Mo'},
  {n:19, f:'video19 (2).mp4', t:'7,19 Mo'},
  {n:20, f:'video20 (2).mp4', t:'12,18 Mo'},
  {n:21, f:'video21 (2).mp4', t:'9,87 Mo'},
  {n:22, f:'video22 (2).mp4', t:'9,70 Mo'},
  {n:23, f:'video23 (2).mp4', t:'12,46 Mo'},
  {n:24, f:'video24 (2).mp4', t:'12,52 Mo'},
  {n:25, f:'video25 (2).mp4', t:'2,64 Mo'},
  {n:26, f:'video26 (2).mp4', t:'6,51 Mo'},
  {n:27, f:'video27 (2).mp4', t:'12,11 Mo'},
  {n:28, f:'video28 (2).mp4', t:'1,82 Mo'},
  {n:29, f:'video29 (2).mp4', t:'28,81 Mo'},
  {n:30, f:'video30 (2).mp4', t:'2,74 Mo'},
  {n:31, f:'video31 (2).mp4', t:'5,21 Mo'},
  {n:32, f:'video32 (2).mp4', t:'8,86 Mo'},
  {n:33, f:'video33 (2).mp4', t:'12,92 Mo'},
  {n:34, f:'video34 (2).mp4', t:'27,01 Mo'},
  {n:35, f:'video35 (2).mp4', t:'29,03 Mo'},
  {n:36, f:'video36 (2).mp4', t:'3,60 Mo'},
  {n:37, f:'video37 (2).mp4', t:'10,45 Mo'},
  {n:38, f:'video38 (2).mp4', t:'6,47 Mo'},
  {n:39, f:'video39 (2).mp4', t:'13,08 Mo'},
  {n:40, f:'video40 (2).mp4', t:'12,00 Mo'},
  {n:41, f:'video41 (2).mp4', t:'11,70 Mo'},
  {n:42, f:'video42 (2).mp4', t:'16,38 Mo'},
  {n:43, f:'video43 (2).mp4', t:'11,79 Mo'},
  {n:44, f:'video44 (2).mp4', t:'26,04 Mo'},
  {n:45, f:'video45 (2).mp4', t:'17,20 Mo'},
  {n:46, f:'video46 (2).mp4', t:'29,61 Mo'},
  {n:47, f:'video47 (2).mp4', t:'9,02 Mo'},
  {n:48, f:'video48 (2).mp4', t:'11,88 Mo'},
  {n:49, f:'video49 (2).mp4', t:'1,55 Mo'},
  {n:50, f:'video50 (2).mp4', t:'7,49 Mo'},
  {n:51, f:'video51 (2).mp4', t:'12,52 Mo'},
  {n:52, f:'video52 (2).mp4', t:'15,13 Mo'},
  {n:53, f:'video53 (2).mp4', t:'15,20 Mo'},
  {n:54, f:'video54 (2).mp4', t:'6,41 Mo'},
  {n:55, f:'video55 (2).mp4', t:'12,09 Mo'},
  {n:56, f:'video56 (2).mp4', t:'12,01 Mo'},
  {n:57, f:'video57 (2).mp4', t:'8,03 Mo'},
  {n:58, f:'video58 (2).mp4', t:'12,23 Mo'},
  {n:59, f:'video59 (2).mp4', t:'11,27 Mo'},
  {n:60, f:'video60 (2).mp4', t:'12,21 Mo'},
  {n:61, f:'video61 (2).mp4', t:'37,40 Mo'},
  {n:62, f:'video62 (2).mp4', t:'24,08 Mo'},
  {n:63, f:'video63 (2).mp4', t:'11,71 Mo'},
  {n:64, f:'video64 (2).mp4', t:'5,06 Mo'},
  {n:65, f:'video65 (2).mp4', t:'22,29 Mo'},
  {n:66, f:'video66 (2).mp4', t:'46,21 Mo'},
  {n:67, f:'video67 (2).mp4', t:'24,00 Mo'},
  {n:68, f:'video68 (2).mp4', t:'13,88 Mo'},
  {n:69, f:'video69 (2).mp4', t:'29,91 Mo'},
  {n:70, f:'video70 (2).mp4', t:'26,02 Mo'},
  {n:71, f:'video71 (2).mp4', t:'51,55 Mo'},
  {n:72, f:'video72 (2).mp4', t:'33,21 Mo'},
  {n:73, f:'video73 (2).mp4', t:'47,39 Mo'},
  {n:74, f:'video74 (2).mp4', t:'31,16 Mo'},
  {n:75, f:'video75 (2).mp4', t:'35,03 Mo'},
  {n:76, f:'video76 (2).mp4', t:'26,60 Mo'},
  {n:77, f:'video77 (2).mp4', t:'52,47 Mo'},
  {n:78, f:'video78 (2).mp4', t:'32,32 Mo'},
  {n:79, f:'video79 (2).mp4', t:'50,90 Mo'},
  {n:80, f:'video80 (2).mp4', t:'37,81 Mo'},
  {n:81, f:'video81 (2).mp4', t:'36,74 Mo'},
  {n:82, f:'video82 (2).mp4', t:'25,95 Mo'},
  {n:83, f:'video83 (2).mp4', t:'30,22 Mo'},
  {n:84, f:'video84 (2).mp4', t:'31,73 Mo'},
  {n:85, f:'video85 (2).mp4', t:'68,86 Mo'},
  {n:86, f:'video86 (2).mp4', t:'37,44 Mo'},
  {n:87, f:'video87 (2).mp4', t:'32,98 Mo'},
  {n:88, f:'video88 (2).mp4', t:'36,27 Mo'},
  {n:89, f:'video89 (2).mp4', t:'43,81 Mo'},
  {n:90, f:'video90 (2).mp4', t:'6,04 Mo'},
  {n:91, f:'video91 (2).mp4', t:'29,47 Mo'},
  {n:92, f:'video92 (2).mp4', t:'3,72 Mo'},
  {n:93, f:'video93 (2).mp4', t:'32,56 Mo'},
  {n:94, f:'video94 (2).mp4', t:'43,81 Mo'},
  {n:95, f:'video95 (2).mp4', t:'33,65 Mo'},
  {n:96, f:'video96 (2).mp4', t:'75,24 Mo'},
  {n:97, f:'video97 (2).mp4', t:'17,00 Mo'},
  {n:98, f:'video98 (2).mp4', t:'59,76 Mo'},
  {n:99, f:'video99 (2).mp4', t:'26,63 Mo'},
  {n:100,f:'video100 (2).mp4',t:'14,67 Mo'}
];

function rendreVideos(debut, fin){
  const grille = document.getElementById('grille');
  if(!grille) return;
  const liste = window.VIDEOS.filter(v=>v.n>=debut && v.n<=fin);
  liste.forEach(v=>{
    const src = encodeURI(v.f);
    const c = document.createElement('div');
    c.className = 'carte';
    c.innerHTML =
      '<video preload="metadata" muted playsinline data-lightbox data-type="video" data-src="'+src+'">'+
        '<source src="'+src+'" type="video/mp4">'+
      '</video>'+
      '<div class="meta">'+
        '<strong>'+v.f+'</strong><br>'+
        'N° '+v.n+' &nbsp;·&nbsp; Taille : '+v.t+' &nbsp;·&nbsp; '+
        'Dimensions : <span class="dim">en lecture…</span>'+
      '</div>';
    grille.appendChild(c);
    const vid = c.querySelector('video');
    const dim = c.querySelector('.dim');
    vid.addEventListener('loadedmetadata', ()=>{
      dim.textContent = vid.videoWidth+' × '+vid.videoHeight+' px';
    });
    vid.addEventListener('error', ()=>{ dim.textContent='—' });
  });
}
