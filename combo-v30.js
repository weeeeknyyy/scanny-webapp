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
    ['trend_exhaustion','Кульминация тренда','Trend exhaustion','EMA и RSI · 4h, объём · 15m / 30m','EMA and RSI · 4h, volume · 15m / 30m'],
    ['triple_confluence','Тройное подтверждение','Triple confirmation','Уровень · 2h, объём · 30m, ретест · 15m','Level · 2h, volume · 30m, retest · 15m'],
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
  const features={true_breakout:'oi_candle_comparison_v3',volume_retest:'retest_history_v30',liquidity_reclaim:'sweep_combo_v30',sweep_multi_div:'sweep_combo_v30',triple_confluence:'triple_combo_v30',estimated_cascade:'cascade_v30',whale_entry:'whale_entry',short_squeeze:'squeeze_fuel_v3',long_squeeze:['long_squeeze_v30','top_trader_ratio_v30'],quiet_accumulation:'quiet_accumulation_v3',trend_exhaustion:'trend_exhaustion_v3'};
  const labels={min_score:['Сила уровня','Level score'],rvol:['Объём к среднему','Relative volume'],oi_pct:['Изменение OI, %','OI change, %'],body_required:['Тело пробоя ≥ 60%','Breakout body ≥ 60%'],departure_atr:['Уход цены, ATR','Departure, ATR'],window_multiplier:['Окно ретеста, ×','Retest window, ×'],wick_pct:['Тень, %','Wick, %'],lookback:['Окно экстремума, свечей','Extreme lookback, candles'],key_level_required:['Нужен ключевой уровень','Require key level'],squeeze_bars:['Сжатие, свечей','Squeeze, candles'],turnover_usdt:['Оборот, USDT','Turnover, USDT'],rsi_extreme:['Экстремум RSI','RSI extreme'],divergence_type:['Тип дивергенции','Divergence type'],funding_pct:['Фандинг, %','Funding, %'],compression_required:['Нужно поджатие','Require compression'],breakout_required:['Нужен пробой','Require breakout'],move_pct:['Изменение цены, %','Price move, %'],oi_drop_pct:['Снижение OI, %','OI decline, %'],hours:['Окно, ч','Window, h'],range_pct:['Диапазон цены, %','Price range, %'],ema_deviation_pct:['Отклонение от EMA, %','EMA deviation, %'],third_factor:['Третий фактор','Third factor'],cooldown_hours:['Пауза повтора, ч','Cooldown, h']};
  const names={classic:['Классическая','Classic'],classic_hidden:['Классическая или скрытая','Classic or hidden'],rsi:['RSI','RSI'],funding:['Фандинг','Funding'],either:['Любой из двух','Either'],true:['Да','Yes'],false:['Нет','No']};
  const clone=value=>JSON.parse(JSON.stringify(value)),el=id=>document.getElementById(id);
  const allFrames=['15m','30m','1h','2h','4h'];
  let supportedFrames={};
  const allowed=key=>supportedFrames[key]||allFrames;
  function normalizeFrames(configs){for(const [key,config] of Object.entries(configs))config.timeframes=config.timeframes.filter(tf=>allowed(key).includes(tf));}
  const ru=()=>currentLanguage()==='ru',tr=(a,b)=>ru()?a:b;
  function node(tag,value,cls){const item=document.createElement(tag);if(value!==undefined)item.textContent=value;if(cls)item.className=cls;return item;}
  let draft=null,saved=null,options=null,presets=null,dirty=false,saving=false;
  let sheetOverlay=null;
  function closeComboSheet(){
    document.querySelectorAll('.combo-v3-card details[open]').forEach(item=>{item.open=false});
    sheetOverlay?.remove();sheetOverlay=null;document.documentElement.classList.remove('combo-sheet-open');
  }
  function changed(){dirty=JSON.stringify(draft)!==JSON.stringify(saved);document.querySelectorAll('[data-combo-preset]').forEach(group=>{const key=group.dataset.comboPreset;const current=Object.entries(presets[key]).find(([_,values])=>Object.entries(values).every(([field,value])=>draft[key][field]===value))?.[0]||'custom';group.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.value===current)));});}
  function availability(feature){
    if(!feature)return null;
    const selected=supportedExchanges.filter(ex=>exchangeSettings[ex]?.enabled),tables=(Array.isArray(feature)?feature:[feature]).map(item=>featureCapabilities?.features?.[item]);
    if(tables.some(table=>!table))return {enabled:false,note:tr('Доступность данных не проверена.','Data availability has not been checked.')};
    if(!selected.length)return {enabled:false,note:tr('Выберите биржу в разделе «Рынки».','Select an exchange in Markets.')};
    const ok=selected.filter(ex=>tables.every(table=>table[ex]?.available===true)),missing=selected.filter(ex=>tables.some(table=>table[ex]?.available!==true));
    return {enabled:ok.length>0,note:missing.map(ex=>exchangeNames[ex]+': '+tr('данные недоступны','data unavailable')).join(' · ')};
  }
  function timeframeButtons(){
    const host=el('combo-v3-timeframes');host.replaceChildren();
    for(const tf of ['15m','30m','1h','2h','4h']){
      const active=Object.entries(draft).filter(([key])=>allowed(key).includes(tf)).every(([,config])=>config.timeframes.includes(tf));
      const button=node('button',tf,'tf-pill'+(active?' is-active':''));button.type='button';button.setAttribute('aria-pressed',String(active));
      button.onclick=()=>{for(const [key,config] of Object.entries(draft)){if(!allowed(key).includes(tf))continue;if(active)config.timeframes=config.timeframes.filter(x=>x!==tf);else if(!config.timeframes.includes(tf))config.timeframes.push(tf);}changed();render();};host.appendChild(button);
    }
  }
  function selectField(parent,key,config,field,values){
    const section=node('fieldset',undefined,'combo-choice'),legend=node('legend',tr(...(labels[field]||[field,field])));section.dataset.field=field;section.appendChild(legend);
    if(key==='true_breakout'&&field==='rvol'){
      const input=document.createElement('input'),output=node('output',String(config[field])+'×');input.type='range';input.min='3';input.max='8';input.step='.5';input.value=String(config[field]);input.setAttribute('aria-label',legend.textContent);
      input.addEventListener('input',()=>{config[field]=Number(input.value);output.textContent=input.value+'×';changed();});section.append(input,output);
    }else if(values.length===2&&values.includes(true)&&values.includes(false)){
      const button=node('button',undefined,'combo-choice-switch');button.type='button';button.setAttribute('role','switch');button.setAttribute('aria-label',legend.textContent);button.setAttribute('aria-checked',String(config[field]));button.appendChild(node('span'));
      button.onclick=()=>{config[field]=!config[field];button.setAttribute('aria-checked',String(config[field]));changed();};section.appendChild(button);
    }else{
      const group=node('div',undefined,'combo-choice-buttons');
      for(const value of values){const text=names[String(value)]?tr(...names[String(value)]):String(value),button=node('button',text);button.type='button';button.dataset.value=JSON.stringify(value);button.setAttribute('aria-pressed',String(config[field]===value));button.onclick=()=>{config[field]=value;group.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));changed();};group.appendChild(button);}
      section.appendChild(group);
    }
    parent.appendChild(section);
  }
  function controls(card,key){
    const config=draft[key],details=node('details'),summary=node('summary',tr('Настроить','Settings'));details.appendChild(summary);
    const content=node('div',undefined,'combo-sheet-content'),header=node('div',undefined,'combo-sheet-header');
    const title=node('strong',tr(definitions.find(item=>item[0]===key)[1],definitions.find(item=>item[0]===key)[2]));
    title.id='combo-sheet-title-'+key;content.setAttribute('role','dialog');content.setAttribute('aria-modal','true');content.setAttribute('aria-labelledby',title.id);
    const close=node('button','×','combo-sheet-close');close.type='button';close.setAttribute('aria-label',tr('Закрыть','Close'));close.onclick=()=>{details.open=false};header.append(title,close);content.appendChild(header);details.appendChild(content);
    details.addEventListener('toggle',()=>{
      if(!details.isConnected)return;
      if(details.open){document.querySelectorAll('.combo-v3-card details[open]').forEach(item=>{if(item!==details)item.open=false});
        if(!sheetOverlay){sheetOverlay=node('div',undefined,'combo-sheet-overlay');sheetOverlay.onclick=closeComboSheet;document.body.appendChild(sheetOverlay)}
        document.documentElement.classList.add('combo-sheet-open');
        close.focus({preventScroll:true});
      }else if(!document.querySelector('.combo-v3-card details[open]')){sheetOverlay?.remove();sheetOverlay=null;document.documentElement.classList.remove('combo-sheet-open');summary.focus({preventScroll:true});}
    });
    content.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const focusable=[...content.querySelectorAll('button:not(:disabled), select:not(:disabled), input:not(:disabled), a[href]')];if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}});
    const presetLabel=node('fieldset',undefined,'combo-choice'),legend=node('legend',tr('Пресет','Preset')),preset=node('div',undefined,'combo-choice-buttons');preset.dataset.comboPreset=key;presetLabel.appendChild(legend);
    const presetNames={basic:tr('Базовый','Basic'),institutional:tr('Институциональный','Institutional'),sniper:tr('Снайпер','Sniper'),custom:tr('Индивидуальный','Custom')};
    const selected=Object.entries(presets[key]).find(([_,values])=>Object.entries(values).every(([field,value])=>config[field]===value))?.[0]||'custom';
    for(const name of ['basic','institutional','sniper','custom']){const item=node('button',presetNames[name]);item.type='button';item.dataset.value=name;item.disabled=name==='custom';item.setAttribute('aria-pressed',String(name===selected));item.onclick=()=>{Object.assign(config,presets[key][name]);config.preset=name;changed();render();document.querySelector('[data-combo="'+key+'"] details').open=true;};preset.appendChild(item);}
    presetLabel.appendChild(preset);content.appendChild(presetLabel);
    const frames=node('div',undefined,'tf-pills');
    for(const tf of allFrames){const button=node('button',tf,'tf-pill'+(config.timeframes.includes(tf)?' is-active':''));button.type='button';button.disabled=!allowed(key).includes(tf);button.setAttribute('aria-pressed',String(config.timeframes.includes(tf)));button.onclick=()=>{if(config.timeframes.includes(tf))config.timeframes=config.timeframes.filter(x=>x!==tf);else config.timeframes.push(tf);changed();button.classList.toggle('is-active',config.timeframes.includes(tf));button.setAttribute('aria-pressed',String(config.timeframes.includes(tf)));timeframeButtons();};frames.appendChild(button);}content.appendChild(frames);
    for(const [field,values] of Object.entries(options[key])){
      if(field==='preset'||field==='pivot_min'||field==='pivot_max')continue;
      selectField(content,key,config,field,values);
    }
    if(key==='level_multi_div'){
      const section=node('fieldset',undefined,'combo-choice'),legend=node('legend',tr('Расстояние между экстремумами','Pivot distance')),group=node('div',undefined,'combo-choice-buttons');section.dataset.field='pivot';section.appendChild(legend);
      for(const [lo,hi] of [[8,20],[12,25],[15,45]]){const button=node('button',lo+'–'+hi);button.type='button';button.dataset.value=lo+','+hi;button.setAttribute('aria-pressed',String(config.pivot_min===lo&&config.pivot_max===hi));button.onclick=()=>{config.pivot_min=lo;config.pivot_max=hi;group.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));changed();};group.appendChild(button);}
      section.appendChild(group);content.appendChild(section);
    }
    const actions=node('div',undefined,'combo-sheet-actions');
    const reset=node('button',tr('Сбросить до стандартных','Reset to defaults'));reset.type='button';
    reset.onclick=()=>{Object.assign(config,clone(presets[key].institutional));config.preset='institutional';config.cooldown_hours=3;config.timeframes=[...allowed(key)];changed();render();document.querySelector('[data-combo="'+key+'"] details').open=true;};
    const saveButton=node('button',tr('Сохранить','Save'),'combo-sheet-save');saveButton.type='button';
    const sheetError=node('p','', 'combo-v3-error');sheetError.setAttribute('role','status');
    saveButton.onclick=async()=>{sheetError.textContent='';saveButton.disabled=true;const ok=await save(key);if(ok)closeComboSheet();else{sheetError.textContent=tr('Не удалось сохранить. Попробуйте ещё раз.','Could not save. Try again.');saveButton.disabled=false;}};
    actions.append(reset,saveButton);content.append(actions,sheetError);
    card.appendChild(details);return details;
  }
  function render(){
    if(!draft||!options)return;
    closeComboSheet();
    el('combo-v3-intro').textContent=tr('Таймфреймы и параметры настраиваются отдельно для каждого комбо.','Set timeframes and parameters separately for each combo.');
    el('combo-v3-save').textContent=tr('Сохранить','Save');el('combo-v3-retry').textContent=tr('Повторить','Retry');
    timeframeButtons();const grid=el('combo-v3-grid');grid.replaceChildren();
    for(const [key,name,en,description,enDescription] of definitions){
      const config=draft[key],card=node('article',undefined,'combo-v3-card');card.dataset.combo=key;card.appendChild(icon(key));
      card.append(node('b',tr(name,en)),node('p',tr(description,enDescription)));
      if(!config.timeframes.length)card.appendChild(node('p',tr('Нет выбранных подходящих таймфреймов.','No supported timeframes selected.'),'combo-v3-status'));
      const label=node('label',tr('Включить','Enable'),'combo-toggle'),toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=config.enabled;
      const state=availability(features[key]);if(state){toggle.disabled=!state.enabled&&!config.enabled;if(state.note)card.appendChild(node('p',state.note,'combo-v3-status'));}
      toggle.onchange=()=>{config.enabled=toggle.checked;if(state&&!state.enabled)toggle.disabled=!config.enabled;changed();};label.append(' ',toggle);card.appendChild(label);
      const details=controls(card,key);card.addEventListener('click',event=>{if(!event.target.closest('button,input,select,label,summary,details,a'))details.open=!details.open;});grid.appendChild(card);
    }
    el('combo-v3-save').disabled=saving;
  }
  async function load(){
    const retry=el('combo-v3-retry'),error=el('combo-v3-error');retry.hidden=true;error.textContent='';
    try{const base=window.location.hostname.includes('github.io')?'https://157.228.127.251.nip.io':'';
      const response=await fetch(base+'/api/settings/combos-v30',{headers:{'X-Telegram-Init-Data':tg?.initData||''}});if(!response.ok)throw Error('load');
      const value=await response.json();if(!value.configs||!value.options||!value.presets||!value.timeframe_options||definitions.some(([key])=>!value.configs[key]||!value.options[key]||!value.presets[key]||!Array.isArray(value.timeframe_options[key])||!value.timeframe_options[key].length))throw Error('config');
      options=value.options;presets=value.presets;supportedFrames=value.timeframe_options;saved=clone(value.configs);normalizeFrames(saved);draft=clone(saved);dirty=false;render();
    }catch(_){error.textContent=tr('Не удалось загрузить настройки комбо.','Could not load combo settings.');retry.hidden=false;}
  }
  async function save(key=null){
    if(!draft||saving||key!==null&&!Object.prototype.hasOwnProperty.call(draft,key))return false;const snapshot=key===null?Object.fromEntries(Object.entries(draft).filter(([name,value])=>JSON.stringify(value)!==JSON.stringify(saved[name])).map(([name,value])=>[name,clone(value)])):clone(draft[key]),button=el('combo-v3-save'),error=el('combo-v3-error');if(key===null&&!Object.keys(snapshot).length){window.showSavedToast?.();return true;}saving=true;button.disabled=true;error.textContent='';
    try{await postSettings('/api/settings/combos-v30'+(key===null?'':'/'+encodeURIComponent(key)),{config:snapshot});if(key===null){for(const [name,value] of Object.entries(snapshot))saved[name]=clone(value);}else saved[key]=clone(snapshot);changed();button.textContent=tr('Сохранено ✓','Saved ✓');window.showSavedToast?.();if(tg?.HapticFeedback)tg.HapticFeedback.notificationOccurred('success');setTimeout(()=>{saving=false;button.disabled=false;button.textContent=tr('Сохранить','Save');},2000);return true;
    }catch(err){saving=false;button.disabled=false;error.textContent=err?.message==='COMMON_SAVE_IN_PROGRESS'?settingsBusyMessage():tr('Не удалось сохранить. Попробуйте ещё раз.','Could not save. Try again.');return false;}
  }
  window.comboV3={dirty:()=>dirty,save,closeSheet:closeComboSheet,discard:()=>{if(saved){draft=clone(saved);dirty=false;render();}},render,
    snapshotTimeframes:()=>draft?Object.fromEntries(Object.entries(draft).map(([key,config])=>[key,[...config.timeframes]])):null,
    applyCommon:(frames,before)=>{if(draft&&saved){for(const [key,config] of Object.entries(draft)){if(!before||JSON.stringify(config.timeframes)===JSON.stringify(before[key]))config.timeframes=frames.filter(tf=>allowed(key).includes(tf));}for(const [key,config] of Object.entries(saved))config.timeframes=frames.filter(tf=>allowed(key).includes(tf));changed();render();}}};
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.querySelector('.combo-v3-card details[open]')){event.preventDefault();closeComboSheet();}});
  window.addEventListener('DOMContentLoaded',()=>{el('combo-v3-save').addEventListener('click',()=>save());el('combo-v3-retry').addEventListener('click',load);load();});
})();
