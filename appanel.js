// ===== Utilidades rápidas sin librerías =====
  const $ = (s,el=document)=>el.querySelector(s);
  const $$ = (s,el=document)=>[...el.querySelectorAll(s)];

  // Check all
  $('#checkAll').addEventListener('change', e=>{
    $$('#orders tbody input[type="checkbox"]').forEach(c=>{ c.checked = e.target.checked; });
  });

  // Cerrar otros menús al abrir uno
  $$('#orders .menu summary').forEach(sm=>{
    sm.addEventListener('click', ev=>{
      const me = ev.currentTarget.parentElement;
      $$('#orders .menu[open]').forEach(m=>{ if(m!==me) m.removeAttribute('open'); });
      // evita salto
      ev.preventDefault();
      me.toggleAttribute('open');
    });
  });
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.menu')) $$('#orders .menu[open]').forEach(m=>m.removeAttribute('open'));
  });

  // Búsqueda rápida por texto
  $('#quickSearch').addEventListener('input', e=>{
    const q = e.target.value.trim().toLowerCase();
    $$('#orders tbody tr').forEach(tr=>{
      const text = tr.innerText.toLowerCase();
      tr.style.display = text.includes(q) ? '' : 'none';
    });
  });

  // Paginación demo
  $('#prev').addEventListener('click', ()=>alert('Demo: ir a la página anterior'));
  $('#next').addEventListener('click', ()=>alert('Demo: ir a la página siguiente'));