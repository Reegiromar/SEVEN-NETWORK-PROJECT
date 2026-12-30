// Hourly SEVEN/USD closes in the SEVEN/SOL Raydium pool. No keys or user data.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const pool = 'EW9akAzihzBhPh1kFWMrTyJmLAjGczJeKn5ni2YMj5tV';
  const mint = 'Ho3DNyGDTuKoFdA1bd6obE9xaL4RuStHUW1eLpodHS53';
  const sol = 'So11111111111111111111111111111111111111112';
  const api = 'https://api.geckoterminal.com/api/v2/networks/solana/pools/' + pool +
              '/ohlcv/hour?aggregate=1&limit=730&currency=usd&token=base';
  const hour = 3600000;
  const interval = 5 * 60000;
  const plot = $('plot'), chart = $('history'), slider = $('sample');
  const empty = $('plot-empty'), status = $('chart-status'), retry = $('retry-chart');
  const choices = Array.from($('periods').querySelectorAll('button'));
  const format = opts => new Intl.DateTimeFormat('en-GB', { ...opts, timeZone:'UTC', hourCycle:'h23' });
  const date = format({day:'numeric',month:'short',year:'numeric'});
  const day = format({day:'numeric',month:'short'});
  const time = format({hour:'2-digit',minute:'2-digit'});
  const when = ms => date.format(ms) + ' · ' + time.format(ms) + ' UTC';
  function money(n) {
    if (n > 0 && n < .000001) return '$' + n.toExponential(4);
    return '$' + n.toLocaleString('en-US',{maximumSignificantDigits:5,minimumSignificantDigits:4,maximumFractionDigits:18});
  }

  let raw = [], series = [], days = 7, checked = 0, due = 0, timer = 0;
  let busy = false, visible = false, offline = false, selected = -1;
  let marker, cursor, x, y, from, to, right;
  $('chart-ui').hidden = false;
  $('periods').hidden = false;

  function validate(body) {
    const rows = body?.data?.attributes?.ohlcv_list;
    if (body?.meta?.base?.address !== mint || body?.meta?.quote?.address !== sol ||
        $('ca-text').textContent !== mint || !Array.isArray(rows) || !rows.length || rows.length > 730) {
      throw Error('No matching pool history');
    }
    const sorted = new Map();
    for (const row of rows) {
      if (!Array.isArray(row) || row.length < 6) throw Error('Invalid market response');
      const [s,open,hi,lo,close,volume] = row;
      if (!Number.isSafeInteger(s) || s % 3600 !== 0 || s <= 0 || s*1000 > Date.now() + hour ||
          ![open,hi,lo,close].every(n => Number.isFinite(n) && n >= 1e-20 && n < 1e12) ||
          !Number.isFinite(volume) || volume < 0 || hi < Math.max(open,close) || lo > Math.min(open,close)) {
        throw Error('Invalid candle');
      }
      sorted.set(s,{t:s*1000,open,close});
    }
    return Array.from(sorted.values()).sort((a,b) => a.t-b.t);
  }
  function inform(text, state) {
    status.textContent = text;
    status.dataset.state = state;
  }
  function showStatus() {
    const last = raw[raw.length-1];
    retry.hidden = !offline;
    if (busy) inform(checked ? 'Checking for a newer price…' : 'Contacting GeckoTerminal…','loading');
    else if (offline) inform(checked ? 'Update unavailable. Last successful check ' + when(checked) : 'Price feed unavailable. Try again or check the sources below.','warning');
    else if (!last || Date.now()-last.t > 2*hour) inform('Delayed data · Last reported hour ' + (last ? when(last.t) : 'unavailable'),'warning');
    else inform('Checked ' + when(checked),'ok');
  }
  function svg(tag, attrs, parent = chart) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    parent.appendChild(node);
    return node;
  }
  function showPoint(index) {
    selected = index;
    const p = series[index];
    const recent = index === series.length - 1;
    const pct = (p.close/series[0].open - 1)*100;
    const badge = $('chart-change');
    $('chart-price').textContent = money(p.close);
    badge.dataset.sign = pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat';
    badge.textContent = (pct > 0 ? '+' : '') + pct.toFixed(2) + '%';
    badge.title = 'Change since the first available opening price in this period';
    const active = Date.now() >= p.t && Date.now()-p.t < hour;
    $('chart-hour').textContent = (active ? 'Current hour' : 'Hour beginning') + ' · ' + when(p.t);
    slider.value = String(index);
    slider.setAttribute('aria-valuetext',money(p.close)+' per SEVEN, hour beginning '+when(p.t));
    if (!recent) $('latest').hidden = false;
    if (recent && document.activeElement !== $('latest')) $('latest').hidden = true;
    marker.setAttribute('cx', x(p.t));
    marker.setAttribute('cy', y(p.close));
    cursor.setAttribute('x1', x(p.t));
    cursor.setAttribute('x2', x(p.t));
    cursor.style.visibility = recent ? 'hidden' : 'visible';
  }
  function draw() {
    if (plot.hidden || !series.length) return;
    const w = plot.clientWidth, h = plot.clientHeight;
    if (w < 100 || h < 80) return;
    chart.replaceChildren();
    chart.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    const vals = series.map(p=>p.close);
    const low = Math.min(...vals), high = Math.max(...vals);
    const pad = Math.max((high-low)*.12,high*.0005);
    const max = high+pad, min = Math.max(0,low-pad);
    const left = 6, base = h-34, upper = 12;
    const labels = Array.from({length:5},(_,i) => money(min+(max-min)*i/4));
    right = w - Math.max(...labels.map(v=>v.length))*(w<480 ? 6.5 : 7.6)-16;
    x = t => left+(t-from)/(to-from)*(right-left);
    y = value => upper+(max-value)/(max-min)*(base-upper);
    const defs = svg('defs',{});
    const grad = svg('linearGradient',{id:'price-fade',x1:'0%',y1:'0%',x2:'0%',y2:'100%'},defs);
    svg('stop',{offset:'0%','stop-color':'#ffd68b','stop-opacity':.31},grad);
    svg('stop',{offset:'100%','stop-color':'#ca98ff','stop-opacity':.012},grad);
    labels.forEach((label,i)=>{
      const axis = base-(base-upper)*i/4;
      svg('line',{x1:left,x2:right+5,y1:axis,y2:axis,stroke:'#38344d','stroke-dasharray':i?'3 5':'none'});
      svg('text',{x:w-1,y:axis+4,'text-anchor':'end'}).textContent=label;
    });
    const ticks = w < 450 ? 3 : w < 700 ? 4 : 6;
    for(let i=0;i<ticks;i++){
      const t = from + Math.round((to-from)/hour*i/(ticks-1))*hour;
      svg('text',{x:x(t),y:h-6,'text-anchor':i===0?'start':i===ticks-1?'end':'middle'})
        .textContent=(days===1?time:day).format(t);
    }
    // Use UTC timestamps for x. No synthetic candles for hours without swaps.
    if (series.length > 1) {
      const path = series.map((p,i)=>(i?'L':'M')+x(p.t).toFixed(2)+' '+y(p.close).toFixed(2)).join(' ');
      svg('path',{d:path+' L'+x(series[series.length-1].t)+' '+base+' L'+x(series[0].t)+' '+base+' Z',fill:'url(#price-fade)'});
      svg('path',{d:path,fill:'none',stroke:'#ffda8e','stroke-linecap':'round','stroke-width':w<500?1.8:2.4,'stroke-linejoin':'round'});
    }
    cursor=svg('line',{y1:upper,y2:base,stroke:'#d4c3fb','stroke-dasharray':'4 4'});
    marker=svg('circle',{r:5,stroke:'#181225','stroke-width':2,fill:'#ffe5a0'});
    showPoint(Math.min(selected < 0 ? series.length-1 : selected,series.length-1));
  }
  function update() {
    const old = series[selected];
    const keep = old && selected !== series.length-1 ? old.t : 0;
    to=Math.floor(Date.now()/hour)*hour;
    from=to-(days*24-1)*hour;
    series=raw.filter(row => row.t>=from && row.t<=to);
    selected=keep ? series.findIndex(p=>p.t===keep) : -1;
    slider.max = String(Math.max(0,series.length-1));
    plot.hidden = !series.length;
    empty.hidden = !plot.hidden;
    document.querySelector('.readout').hidden = plot.hidden;
    $('latest').hidden = true;
    $('plot-tip').hidden = plot.hidden;
    if (plot.hidden) empty.firstElementChild.textContent = raw.length ?
      'No reported prices in this period. Try a longer range.' :
      busy || !offline ? 'Loading price history…' : 'No verified price data to display.';
    else draw();
    showStatus();
  }
  // One response covers all periods. Refresh only while on screen, never on pointer movement.
  function plan() {
    clearTimeout(timer);
    if (!visible || document.hidden || busy) return;
    if (Date.now() >= due) load();
    else timer = setTimeout(plan,due-Date.now());
  }
  async function load() {
    if (busy) return;
    busy=true;
    retry.disabled=true;
    const ctl = new AbortController();
    const watchdog=setTimeout(()=>ctl.abort(),11000);
    showStatus();
    try {
      const response=await fetch(api,{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
      if (!response.ok) throw Error('Unavailable feed');
      raw=validate(await response.json());
      offline=false;
      checked=Date.now();
    } catch {
      // Never substitute a different pool or a fabricated history.
      offline=true;
    } finally {
      clearTimeout(watchdog);
      busy=false;
      due=Date.now()+interval;
      update();
      if (offline) setTimeout(()=>{retry.disabled=false;},5000);
      plan();
    }
  }
  for(const button of choices) button.addEventListener('click',()=>{
    days=Number(button.dataset.days);
    choices.forEach(el=>el.setAttribute('aria-pressed',String(button===el)));
    selected=-1;
    update();
  });
  retry.addEventListener('click',load);
  $('latest').addEventListener('click',()=>{
    slider.focus({preventScroll:true});
    showPoint(series.length-1);
  });
  slider.addEventListener('input',()=>showPoint(slider.valueAsNumber));
  function inspect(event) {
    if (!series.length || !x) return;
    const pixel=event.clientX-plot.getBoundingClientRect().left;
    const t=from+(to-from)*(pixel-6)/(right-6);
    let a=0,b=series.length-1;
    while(a<b) {
      const mid=(a+b)>>1;
      if (t>(series[mid].t+series[mid+1].t)/2) a=mid+1;
      else b=mid;
    }
    if (selected!==a) showPoint(a);
  }
  slider.addEventListener('pointerdown',e=>{
    e.preventDefault();
    slider.focus({preventScroll:true});
    inspect(e);
  });
  slider.addEventListener('pointermove',inspect);
  slider.addEventListener('pointerleave',e=>{
    if (e.pointerType==='mouse' && series.length) showPoint(series.length-1);
  });
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(plot);
  else window.addEventListener('resize',draw);
  function setVisible(flag){visible=flag;plan();}
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting)).observe($('chart-ui'));
  } else {
    const check=()=>{const r=$('chart-ui').getBoundingClientRect();setVisible(r.bottom>0 && r.top<innerHeight);};
    window.addEventListener('scroll',check,{passive:true});
    window.addEventListener('resize',check);
    check();
  }
  document.addEventListener('visibilitychange',plan);
  window.addEventListener('pageshow',plan);
  window.addEventListener('pagehide',()=>clearTimeout(timer));
})();
