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
    ['whale_entry','Возможный крупный игрок','Possible whale entry','OI и подтверждённый оборот · 15m','OI and verified turnover · 15m'],
    ['short_squeeze','Топливо для шорт-сквиза','Short-squeeze fuel','Фандинг, OI и сопротивление','Funding, OI and resistance'],
    ['long_squeeze','Топливо для лонг-сквиза','Long-squeeze fuel','Фандинг, OI и поддержка','Funding, OI and support'],
    ['estimated_cascade','Возможный каскад','Possible cascade','Оценка по цене, OI и объёму · 15m','Price, OI and volume estimate · 15m'],
    ['quiet_accumulation','Тихий набор','Quiet accumulation','Цена и OI за два часа','Price and OI over two hours'],
    ['trend_exhaustion','Кульминация тренда','Trend exhaustion','EMA, RSI и объём · 4h','EMA, RSI and volume · 4h'],
    ['triple_confluence','Тройное подтверждение','Triple confirmation','Уровень, объём и подтверждение','Level, volume and confirmation'],
  ];
  const indicators=['rsi','macd_hist','stochastic','cci','mfi','obv','williams_r','ao'];
  // Small, purpose-specific symbols use the same two-tone language as modules.
  const iconPaths={
    true_breakout:['M3 17h18 M5 14l5-5 3 3 6-7','M16 5h3v3'],
    volume_retest:['M3 16h18 M4 7l5 6 4-5 5 5','M15 13h3v-3'],
    liquidity_reclaim:['M3 7h18 M5 9l7 11 7-11','M9 12l3 4 3-4'],
    squeeze_breakout:['M3 5c5 0 5 4 9 4s4-4 9-4 M3 19c5 0 5-4 9-4s4 4 9 4','M9 12h11 M17 9l3 3-3 3'],
    level_multi_div:['M3 18h18 M4 12l5-4 5 4 5-6','M15 4l4 2-1 4'],
    sweep_multi_div:['M3 7h18 M4 9l5 9 5-5 5-4','M14 13l3 1 2-3'],
    whale_entry:['M4 18V9 M9 18V5 M14 18v-6 M19 18V3','M17 6l2-3 2 3'],
    short_squeeze:['M4 19l4-4 4 1 7-10','M16 6h3v3'],
    long_squeeze:['M4 5l4 4 4-1 7 10','M16 18h3v-3'],
    estimated_cascade:['M4 6l4 10 4-5 3 7 5-8','M17 10h3v3'],
    quiet_accumulation:['M3 13h4l2-1 3 1 3-1h6','M5 19h3 M10 17h3 M15 15h3'],
    trend_exhaustion:['M4 18l4-5 4 1 5-9','M15 5h3v3 M18 15v4 M18 21h.01'],
    triple_confluence:['M4 6h8 M4 12h8 M4 18h8','M15 12l3 3 4-7']
  };
  function icon(key){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('combo-v3-icon');
    (iconPaths[key]||[]).forEach((d,i)=>{const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);path.setAttribute('class',i?'combo-icon-accent':'combo-icon-primary');svg.appendChild(path)});
    return svg;
  }
  const indicatorNames={rsi:'RSI',macd_hist:'MACD',stochastic:'Stochastic',cci:'CCI',mfi:'MFI',obv:'OBV',williams_r:'Williams %R',ao:'AO'};
  const features={true_breakout:'oi_candle_comparison_v3',estimated_cascade:'oi_candle_comparison_v3',whale_entry:'whale_entry',short_squeeze:'squeeze_fuel_v3',long_squeeze:'squeeze_fuel_v3',quiet_accumulation:'quiet_accumulation_v3',trend_exhaustion:'trend_exhaustion_v3'};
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
    if(!(key in levelScores)&&!divCombos.has(key))return;
    const details=node('details'),summary=node('summary',text('Параметры','Parameters'));details.appendChild(summary);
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
    card.appendChild(details);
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
      controls(card,key);grid.appendChild(card);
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

