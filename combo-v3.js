/* V3 combo settings, loaded only by the staged Mini App. */
(() => {
  'use strict';
  const definitions = [
    ['true_breakout','Истинный пробой','True breakout','Уровень, объём и рост OI','Level, volume and OI growth'],
    ['volume_retest','Идеальный ретест','Volume retest','Возврат к уровню на объёме','Return to a level on volume'],
    ['liquidity_reclaim','Свип и возврат','Liquidity reclaim','Прокол экстремума и возврат','Sweep an extreme and return'],
    ['squeeze_breakout','Сжатие и выход','Squeeze breakout','Выход из сжатия на объёме','Breakout from a squeeze on volume'],
    ['level_multi_div','Уровень + дивергенция','Level + divergence','Уровень и совпадение индикаторов','Level and matching indicators'],
    ['sweep_multi_div','Свип + дивергенция','Sweep + divergence','Свип и совпадение индикаторов','Sweep and matching indicators'],
    ['whale_entry','Возможный крупный игрок','Possible whale entry','OI и подтверждённый оборот · 15m / 30m','OI and verified turnover · 15m / 30m'],
    ['short_squeeze','Топливо для шорт-сквиза','Short-squeeze fuel','Фандинг, OI и сопротивление','Funding, OI and resistance'],
    ['long_squeeze','Топливо для лонг-сквиза','Long-squeeze fuel','Фандинг, OI и поддержка','Funding, OI and support'],
    ['estimated_cascade','Возможный каскад','Possible cascade','Оценка по цене, OI и объёму · 15m','Price, OI and volume estimate · 15m'],
    ['quiet_accumulation','Тихий набор','Quiet accumulation','Узкий диапазон и рост OI','Narrow range and rising OI'],
    ['trend_exhaustion','Кульминация тренда','Trend exhaustion','EMA, RSI и объём · 4h','EMA, RSI and volume · 4h'],
    ['triple_confluence','Тройное подтверждение','Triple confirmation','Уровень, объём и подтверждение','Level, volume and confirmation'],
  ];
  const indicators=['rsi','macd_hist','stochastic','cci','mfi','obv','williams_r','ao'];
  // Rounded layered strokes give each signal the same dimensional material.
  const iconPaths={
    true_breakout:[['p','M9 39H55'],['a','M32 53V12 M22 22L32 12 42 22']],
    volume_retest:[['p','M8 49H56 M9 18C18 18 22 39 32 39S43 20 54 20'],['a','M32 44V33']],
    liquidity_reclaim:[['p','M8 30H56 M13 18C19 19 20 49 31 49S42 34 48 24'],['a','M43 25L49 18 55 24']],
    squeeze_breakout:[['p','M8 12C19 12 22 24 32 27 M8 52C19 52 22 40 32 37'],['a','M32 50V13 M22 23L32 13 42 23']],
    level_multi_div:[['p','M8 52H56 M12 28L48 38'],['a','M12 38L49 20']],
    sweep_multi_div:[['p','M10 24C16 24 20 51 30 51S42 34 47 30'],['a','M23 20C35 22 42 18 52 11']],
    whale_entry:[['p','M32 8A24 24 0 1 0 32 56A24 24 0 1 0 32 8 M32 17A15 15 0 1 0 32 47A15 15 0 1 0 32 17'],['a','M32 44V19']],
    short_squeeze:[['p','M13 51L25 44 13 37 25 30 13 23'],['a','M39 53V12 M30 21L39 12 48 21']],
    long_squeeze:[['p','M25 10A20 20 0 1 0 25 50 M17 22L34 39 M19 20h.1 M33 41h.1'],['a','M47 13C57 20 57 39 47 49 M40 43L47 50 54 43']],
    estimated_cascade:[['p','M13 12V48'],['a','M24 32L37 50 54 14']],
    quiet_accumulation:[['p','M18 16H46C53 16 57 21 57 28V39C57 46 53 50 46 50H18C11 50 7 46 7 39V28C7 21 11 16 18 16Z'],['a','M22 33h.1 M32 33h.1 M42 33h.1']],
    trend_exhaustion:[['p','M10 52C22 51 28 45 34 31S42 17 50 17'],['a','M38 10H55']],
    triple_confluence:[['p','M9 33L23 19 37 33 23 47Z M27 33L41 19 55 33 41 47Z'],['a','M23 33L32 24 41 33 32 42Z']]
  };
  let iconSerial=0;
  function icon(key){
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
    const id='combo-material-'+(++iconSerial),defs=document.createElementNS(ns,'defs');
    svg.setAttribute('viewBox','0 0 64 64');svg.setAttribute('aria-hidden','true');svg.classList.add('combo-v3-icon');
    svg.style.width='44px';svg.style.height='44px';
    for(const [name,top,bottom] of [['p','#d9b8ff','#6731ba'],['a','#ffe5a1','#ec7905']]){
      const gradient=document.createElementNS(ns,'linearGradient');gradient.id=id+'-'+name;
      gradient.setAttribute('gradientUnits','userSpaceOnUse');
      gradient.setAttribute('x1','0');gradient.setAttribute('y1','0');gradient.setAttribute('x2','0');gradient.setAttribute('y2','64');
      for(const [offset,color] of [['0%',top],['100%',bottom]]){const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',offset);stop.setAttribute('stop-color',color);gradient.appendChild(stop);}
      defs.appendChild(gradient);
    }
    svg.appendChild(defs);
    for(const [material,d] of iconPaths[key]||[]){
      for(const layer of ['shadow','body','shine']){
        const path=document.createElementNS(ns,'path');path.setAttribute('d',d);path.setAttribute('fill','none');
        path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');
        path.setAttribute('stroke',layer==='shadow'?'#271237':layer==='shine'?'#fff':`url(#${id}-${material})`);
        path.setAttribute('stroke-width',layer==='shadow'?'9':layer==='body'?'7':'1.8');
        if(layer==='shadow')path.setAttribute('transform','translate(0 2)');
        if(layer==='shine'){path.setAttribute('opacity',material==='a'?'.38':'.27');path.setAttribute('transform','translate(0 -1.2)');}
        if(layer==='body'&&material==='a')path.style.filter='drop-shadow(0 0 4px rgba(245,158,11,.5))';
        svg.appendChild(path);
      }
    }
    return svg;
  }
  const indicatorNames={rsi:'RSI',macd_hist:'MACD',stochastic:'Stochastic',cci:'CCI',mfi:'MFI',obv:'OBV',williams_r:'Williams %R',ao:'AO'};
  const explanations={
    true_breakout:['По умолчанию: уровень от 9/12, чистый подход, объём от 4,5× и рост OI от 6%.','Default: level score at least 9/12, clean approach, volume at least 4.5× and OI growth at least 6%.'],
    volume_retest:['Первый возврат после подтверждённого пробоя и ухода цены; объём отскока от 3× среднего.','First return after a confirmed breakout and departure; rebound volume at least 3× average.'],
    liquidity_reclaim:['По умолчанию: свип экстремума 48 свечей, тень от 70%, объём от 4× и подтверждённая дельта сделок.','Default: 48-candle sweep, wick at least 70%, volume at least 4× and verified trade delta.'],
    squeeze_breakout:['По умолчанию: сжатие от 10 свечей и выход за полосу Боллинджера при объёме от 4,5×.','Default: at least 10 squeeze candles followed by a Bollinger breakout on volume at least 4.5×.'],
    level_multi_div:['Цена близка к уровню, подтверждённому дивергенцией RSI и старшим таймфреймом.','Price is close to a level, confirmed by RSI divergence and a higher timeframe.'],
    sweep_multi_div:['Свип экстремума сопровождается дивергенцией RSI и подтверждённой дельтой сделок.','A sweep of an extreme is accompanied by RSI divergence and verified trade delta.'],
    whale_entry:['На 15m/30m по умолчанию: OI в USDT от +8%, объём от 5× и подтверждённый оборот от 2 млн USDT. Это косвенный признак, не доказательство крупной сделки.','On 15m/30m by default: USDT OI rises at least 8%, volume at least 5×, verified turnover at least 2m USDT. This is an indication, not proof of a large trade.'],
    short_squeeze:['По умолчанию фандинг не выше −0,08%, OI растёт от 7%, цена поджимается к сопротивлению.','By default, funding is at most −0.08%, OI rises at least 7% and price compresses toward resistance.'],
    long_squeeze:['По умолчанию фандинг от +0,08%, OI от +7%, перекос топ-трейдеров и пробой поддержки.','By default, funding is at least +0.08%, OI rises at least 7%, top traders are skewed long and support breaks.'],
    estimated_cascade:['На 15m цена резко меняется, OI снижается, объём повышен и появляется отбойная тень. Это оценка, не подтверждение ликвидаций.','On 15m, a sharp price move, falling OI, elevated volume and a rejection wick indicate a possible cascade. This is an estimate, not confirmed liquidations.'],
    quiet_accumulation:['По умолчанию за три часа диапазон цены менее 0,6%, OI растёт от 10%, фандинг нейтрален.','By default over three hours, price range is below 0.6%, OI rises at least 10% and funding is neutral.'],
    trend_exhaustion:['По умолчанию цена отклоняется от EMA-50 на 4h на 10%, RSI выходит за 82 или 18, объём достигает 5× среднего.','By default, price deviates at least 10% from 4h EMA-50, RSI exceeds 82 or falls below 18, and volume reaches 5× average.'],
    triple_confluence:['Уровень 2h, объём и дельта на 30m, затем первый ретест на 15m и RSI-дивергенция или экстремальный фандинг.','A 2h level, 30m volume and delta, then a first retest on 15m with RSI divergence or extreme funding.']
  };
  const features={true_breakout:'oi_candle_comparison_v3',volume_retest:'retest_history_v30',liquidity_reclaim:'sweep_combo_v30',sweep_multi_div:'sweep_combo_v30',triple_confluence:'triple_combo_v30',estimated_cascade:'cascade_v30',whale_entry:'whale_entry',short_squeeze:'squeeze_fuel_v3',long_squeeze:'long_squeeze_v30',quiet_accumulation:'quiet_accumulation_v3',trend_exhaustion:'trend_exhaustion_v3'};
  const levelScores={true_breakout:5,volume_retest:5,level_multi_div:5,triple_confluence:8};
  const divCombos=new Set(['level_multi_div','sweep_multi_div','triple_confluence']);
  const clone=value=>JSON.parse(JSON.stringify(value));
  let draft=null,saved=null,dirty=false,saving=false;
  const el=id=>document.getElementById(id);
  const ru=()=>currentLanguage()==='ru';
  const text=(r,e)=>ru()?r:e;
  function node(tag,value,className){const element=document.createElement(tag);if(value!==undefined)element.textContent=value;if(className)element.className=className;return element;}
  function changed(){dirty=JSON.stringify(draft)!==JSON.stringify(saved);}
  function selectedExchanges(){return supportedExchanges.filter(ex=>exchangeSettings[ex]?.enabled);}
  function availability(feature){
    if(!feature)return null;
    const selected=selectedExchanges(),table=featureCapabilities?.features?.[feature];
    if(!table)return {enabled:false,note:text('Доступность данных не проверена.','Data availability has not been checked.')};
    if(!selected.length)return {enabled:false,note:text('Выберите биржу в разделе «Рынки».','Select an exchange in Markets.')};
    const ok=selected.filter(ex=>table[ex]?.available===true);
    const missing=selected.filter(ex=>table[ex]?.available!==true);
    const note=missing.map(ex=>exchangeNames[ex]+': '+(table[ex]?.reason==='verification_pending'?text('данные проверяются','data under verification'):table[ex]?.reason==='insufficient_coverage'?text('недостаточно своевременных данных OI','insufficient timely OI data'):text('данные не подключены','data not connected'))).join(' · ');
    return {enabled:ok.length>0,note};
  }
  function timeframeButtons(){
    const host=el('combo-v3-timeframes');host.replaceChildren();
    for(const tf of ['15m','30m','1h','2h','4h']){
      const button=node('button',tf);button.type='button';button.className='tf-pill'+(draft.timeframes.includes(tf)?' is-active':'');
      button.setAttribute('aria-pressed',String(draft.timeframes.includes(tf)));
      button.addEventListener('click',()=>{
        if(draft.timeframes.includes(tf)){if(draft.timeframes.length>1)draft.timeframes=draft.timeframes.filter(value=>value!==tf);}
        else draft.timeframes.push(tf);
        changed();timeframeButtons();
      });host.appendChild(button);
    }
  }
  function controls(card,key){
    const configurable=key in levelScores||divCombos.has(key);
    const details=node('details'),summary=node('summary',configurable?text('Подробнее и настройки','Details and settings'):text('Подробнее','Details'));
    details.appendChild(summary);
    const explanation=explanations[key];if(explanation)details.appendChild(node('p',text(...explanation),'combo-v3-explanation'));
    if(key in levelScores){
      const label=node('label',text('Мин. вес уровня: ','Min. level score: '));
      const select=document.createElement('select');select.setAttribute('aria-label',text('Минимальный вес уровня','Minimum level score'));
      for(let n=levelScores[key];n<=12;n++){const option=node('option',`${n}/12`);option.value=String(n);option.selected=draft[key+'_min_score']===n;select.appendChild(option);}
      select.addEventListener('change',()=>{draft[key+'_min_score']=Number(select.value);changed();});label.appendChild(select);details.appendChild(label);
    }
    if(divCombos.has(key)){
      const label=node('label',text('Минимум совпадений: ','Minimum matches: '));
      const select=document.createElement('select');select.setAttribute('aria-label',text('Минимум совпадений индикаторов','Minimum matching indicators'));
      for(let n=2;n<=draft[key+'_indicators'].length;n++){const option=node('option',String(n));option.value=String(n);option.selected=draft[key+'_quorum']===n;select.appendChild(option);}
      select.addEventListener('change',()=>{draft[key+'_quorum']=Number(select.value);changed();});label.appendChild(select);details.appendChild(label);
      const pool=node('div',undefined,'combo-v3-pool');
      for(const name of indicators){
        const row=node('label');const input=document.createElement('input');input.type='checkbox';input.checked=draft[key+'_indicators'].includes(name);
        input.disabled=input.checked&&draft[key+'_indicators'].length<=2;
        input.addEventListener('change',()=>{
          const values=new Set(draft[key+'_indicators']);input.checked?values.add(name):values.delete(name);
          draft[key+'_indicators']=indicators.filter(value=>values.has(value));
          draft[key+'_quorum']=Math.min(draft[key+'_quorum'],draft[key+'_indicators'].length);changed();render();
        });
        row.append(input,document.createTextNode(indicatorNames[name]));pool.appendChild(row);
      }details.appendChild(pool);
    }
    card.appendChild(details);return details;
  }
  function render(){
    if(!draft)return;
    el('combo-v3-intro').textContent=text('Комбинации условий на закрытой свече.','Conditions combined on a closed candle.');
    el('combo-v3-save').textContent=text('Сохранить','Save');el('combo-v3-retry').textContent=text('Повторить','Retry');
    timeframeButtons();const grid=el('combo-v3-grid');grid.replaceChildren();
    for(const [key,name,en,description,enDescription] of definitions){
      const card=node('article',undefined,'combo-v3-card');card.dataset.combo=key;
      card.appendChild(icon(key));
      const header=node('b',text(name,en)),descriptionNode=node('p',text(description,enDescription));
      const label=node('label',text('Включить','Enable'));const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=draft[key+'_enabled'];
      const state=availability(features[key]);if(state){toggle.disabled=!state.enabled;if(state.note){const note=node('p',state.note,'combo-v3-status');note.id='combo-v3-status-'+key;toggle.setAttribute('aria-describedby',note.id);card.append(header,descriptionNode,note);}else card.append(header,descriptionNode);}
      else card.append(header,descriptionNode);
      toggle.addEventListener('change',()=>{draft[key+'_enabled']=toggle.checked;changed();});label.append(' ',toggle);card.appendChild(label);
      if(state&&!state.enabled&&toggle.checked)card.appendChild(node('p',text('Настройка сохранена; сигнал временно недоступен.','Preference saved; signals are temporarily unavailable.'),'combo-v3-status'));
      if(key==='triple_confluence'){
        const extra=availability('triple_funding_v3');
        if(extra?.note)card.appendChild(node('p',text('Фандинг: ','Funding: ')+extra.note,'combo-v3-status'));
      }
      const details=controls(card,key);
      card.addEventListener('click',event=>{
        if(event.target.closest('button,input,select,label,summary,details,a'))return;
        details.open=!details.open;
      });
      grid.appendChild(card);
    }
    el('combo-v3-save').disabled=saving;
  }
  async function load(){
    const retry=el('combo-v3-retry'),error=el('combo-v3-error');retry.hidden=true;error.textContent='';
    try{
      const base=window.location.hostname.includes('github.io')?'https://157.228.127.251.nip.io':'';
      const response=await fetch(base+'/api/settings/combos-v3',{headers:{'X-Telegram-Init-Data':tg?.initData||''}});
      if(!response.ok)throw new Error('Could not load');
      const value=(await response.json()).config;if(!value||!Array.isArray(value.timeframes))throw new Error('Invalid config');
      saved=clone(value);draft=clone(value);dirty=false;render();
    }catch(_){error.textContent=text('Не удалось загрузить настройки комбо.','Could not load combo settings.');retry.hidden=false;}
  }
  async function save(){
    if(!draft||saving)return false;
    const snapshot=clone(draft),button=el('combo-v3-save'),error=el('combo-v3-error');saving=true;button.disabled=true;error.textContent='';
    try{
      await postSettings('/api/settings/combos-v3',{config:snapshot});saved=clone(snapshot);changed();
      button.textContent=text('Сохранено ✓','Saved ✓');
      window.showSavedToast?.();
      if(tg?.HapticFeedback)tg.HapticFeedback.notificationOccurred('success');
      setTimeout(()=>{saving=false;render();},2000);return true;
    }catch(_){saving=false;button.disabled=false;error.textContent=text('Не удалось сохранить. Попробуйте ещё раз.','Could not save. Try again.');return false;}
  }
  window.comboV3={dirty:()=>dirty,save,discard:()=>{if(saved){draft=clone(saved);dirty=false;render();}},
    render,applyCommon:frames=>{if(draft&&saved){draft.timeframes=[...frames];saved.timeframes=[...frames];changed();render();}}};
  window.addEventListener('DOMContentLoaded',()=>{
    el('combo-v3-save').addEventListener('click',save);el('combo-v3-retry').addEventListener('click',load);load();
  });
})();

