const menuBtn=document.getElementById('menuBtn');
    const navLinks=document.getElementById('navLinks');
    menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'✕':'☰'});
    navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰'}));
    document.getElementById('year').textContent=new Date().getFullYear();
    // Animated hero headline: type, pause, erase and rotate through professional role descriptors.
    const typedRole=document.getElementById('typedRole');
    const rolePhrases=['student & developer.','C++ problem solver.','building with Java.','exploring applied AI.'];
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(typedRole&&!reduceMotion){
      let phraseIndex=0,charIndex=typedRole.textContent.length,erasing=false;
      const typeNext=()=>{
        const phrase=rolePhrases[phraseIndex];
        if(!erasing){charIndex=Math.min(charIndex+1,phrase.length);typedRole.textContent=phrase.slice(0,charIndex);if(charIndex===phrase.length){erasing=true;setTimeout(typeNext,1500);return;}}
        else{charIndex=Math.max(0,charIndex-1);typedRole.textContent=phrase.slice(0,charIndex);if(charIndex===0){erasing=false;phraseIndex=(phraseIndex+1)%rolePhrases.length;}}
        setTimeout(typeNext,erasing?42:78);
      };
      setTimeout(typeNext,1200);
    }

    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
    const sections=[...document.querySelectorAll('main section[id]')];
    const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
    sections.forEach(section=>navObserver.observe(section));
