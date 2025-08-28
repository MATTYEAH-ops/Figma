// ===== Util =====
    const $ = (sel) => document.querySelector(sel);
    const ctx = (id) => document.getElementById(id).getContext('2d');

    
    function drawLineChart(c, seriesA, seriesB){
      const dpr = window.devicePixelRatio || 1;
      const W = c.canvas.clientWidth * dpr; const H = c.canvas.clientHeight * dpr;
      c.canvas.width = W; c.canvas.height = H;
      c.clearRect(0,0,W,H);
      const pad = 28*dpr; const n = Math.max(seriesA.length, seriesB.length);
      const maxV = Math.max(...seriesA, ...seriesB) * 1.2;
      // grid
      c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1*dpr;
      for(let i=0;i<5;i++){ const y = pad + (H-2*pad)*i/4; c.beginPath(); c.moveTo(pad,y); c.lineTo(W-pad,y); c.stroke(); }
      // function to draw line
      const draw = (data, color, dashed=false)=>{
        c.lineWidth = 2.2*dpr; c.strokeStyle = color; dashed? c.setLineDash([6*dpr, 6*dpr]) : c.setLineDash([]);
        c.beginPath();
        data.forEach((v,i)=>{
          const x = pad + (W-2*pad) * (i/(n-1));
          const y = H - pad - (H-2*pad) * (v/maxV);
          i? c.lineTo(x,y) : c.moveTo(x,y);
        });
        c.stroke();
      };
      draw(seriesA, '#b0c3ff');
      draw(seriesB, '#7ef0c1', true); 
    }

    function drawBars(c, labels, data){
      const dpr = window.devicePixelRatio || 1;
      const W = c.canvas.clientWidth * dpr; const H = c.canvas.clientHeight * dpr;
      c.canvas.width = W; c.canvas.height = H; c.clearRect(0,0,W,H);
      const pad = 30*dpr; const bw = (W-2*pad)/labels.length * .6;
      const maxV = Math.max(...data) * 1.1; c.fillStyle = 'rgba(255,255,255,.08)';
      
      for(let i=0;i<4;i++){ const y = pad + (H-2*pad)*i/3; c.fillRect(pad,y,W-2*pad,1*dpr); }
      
      for(let i=0;i<labels.length;i++){
        const x = pad + (W-2*pad) * (i/labels.length) + ( ((W-2*pad)/labels.length - bw)/2 );
        const h = (H-2*pad) * (data[i]/maxV);
        const y = H - pad - h;
        const grad = c.createLinearGradient(0,y,0,y+h);
        grad.addColorStop(0,'#b0c3ff'); grad.addColorStop(1,'#7c9aff');
        c.fillStyle = grad; c.fillRect(x,y,bw,h); c.fillStyle = '#cfd6e4';
        c.font = `${12*dpr}px ui-sans-serif`; c.fillText(labels[i], x, H-10*dpr);
      }
    }

    function drawDonut(c, labels, data, colors){
      const dpr = window.devicePixelRatio || 1;
      const W = c.canvas.clientWidth * dpr; const H = c.canvas.clientHeight * dpr;
      c.canvas.width = W; c.canvas.height = H; c.clearRect(0,0,W,H);
      const cx = W/2, cy = H/2, r = Math.min(W,H)/2 - 20*dpr; const hole = r*0.58;
      const total = data.reduce((a,b)=>a+b,0); let ang = -Math.PI/2;
      for(let i=0;i<data.length;i++){
        const slice = 2*Math.PI*(data[i]/total);
        c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,r,ang,ang+slice); c.closePath(); c.fillStyle = colors[i%colors.length]; c.fill();
        ang += slice;
      }
      
      c.globalCompositeOperation = 'destination-out';
      c.beginPath(); c.arc(cx,cy,hole,0,Math.PI*2); c.fill();
      c.globalCompositeOperation = 'source-over';
      
      c.fillStyle = '#e9edf1'; c.font = `${14*dpr}px ui-sans-serif`; c.textAlign='center'; c.fillText('Localización', cx, cy+5*dpr);
    }

    
    const weekA = [12, 9, 8, 10, 13, 17, 22];
    const weekB = [8, 7, 9, 12, 15, 20, 21];
    drawLineChart(ctx('lineChart'), weekA, weekB);

    drawBars(ctx('barChart'), ['Linux','Mac','iOS','Windows','Android','Other'], [18,22,19,9,12,20]);

    const locLabels = ['La Paz','Santa Cruz','Cochabamba','Sucre'];
    const locData   = [38.6,22.5,30.8,8.1];
    drawDonut(ctx('donutChart'), locLabels, locData, ['#7c9aff','#7ef0c1','#ffd18b','#ff8b8b']);

    
    const siteData = [
      {name:'Google',   val: 68},
      {name:'YouTube',  val: 52},
      {name:'Instagram',val: 78},
      {name:'Pinterest',val: 26},
      {name:'Facebook', val: 18},
      {name:'Twitter',  val: 14},
      {name:'Tumblr',   val: 9},
    ];
    const list = document.getElementById('siteTraffic');
    siteData.forEach(s=>{
      const row = document.createElement('div'); row.className = 'list-row';
      row.innerHTML = `<div style="width:96px">${s.name}</div>
        <div class="bar" style="flex:1"><i></i></div>
        <div style="width:48px; text-align:right">${s.val}%</div>`;
      list.appendChild(row);
      requestAnimationFrame(()=>{
        row.querySelector('i').style.width = s.val+'%';
      });
    });

    
    const legend = document.getElementById('legendLoc');
    locLabels.forEach((n,i)=>{
      const row = document.createElement('div'); row.className='list-row';
      row.innerHTML = `<div style="display:flex;align-items:center;gap:10px">
        <span style="width:10px;height:10px;border-radius:50%;background:${['#7c9aff','#7ef0c1','#ffd18b','#ff8b8b'][i]}"></span>${n}
      </div>
      <small>${locData[i]}%</small>`;
      legend.appendChild(row);
    });

    // Redraw on resize (retina-safe)
    window.addEventListener('resize', ()=>{
      drawLineChart(ctx('lineChart'), weekA, weekB);
      drawBars(ctx('barChart'), ['Linux','Mac','iOS','Windows','Android','Other'], [18,22,19,9,12,20]);
      drawDonut(ctx('donutChart'), locLabels, locData, ['#7c9aff','#7ef0c1','#ffd18b','#ff8b8b']);
    });