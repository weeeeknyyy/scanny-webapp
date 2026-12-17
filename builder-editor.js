/* Five-step editor for the versioned server-side strategy schema. */
(() => {
  'use strict';
  const translations={"Подход":"Approach","Пробой":"Breakout","Ретест":"Retest","Свип":"Sweep","Объём":"Volume","Мульти-дивергенция":"Multi-divergence","Наклон RSI":"RSI slope","Вес уровня":"Level score","Цена и EMA / VWAP":"Price and EMA / VWAP","Оборот свечи":"Candle turnover","Тело свечи":"Candle body","Изменение OI":"OI change","Фандинг":"Funding","Новая связка":"New strategy","Закрыть конструктор":"Close builder","Назад":"Back","Далее":"Next","Индикаторы":"Indicators","Минимум совпадений":"Minimum matches","Таймфрейм":"Timeframe","Минимум":"Minimum","Максимум":"Maximum","Направление":"Direction","Растёт":"Rising","Падает":"Falling","Минимальный вес":"Minimum score","Индикатор":"Indicator","Цена":"Price","Выше":"Above","Ниже":"Below","Порог ADX":"ADX threshold","Минимум RVOL, ×":"Minimum RVOL, ×","Минимум оборота, USDT":"Minimum turnover, USDT","Максимум тела свечи, %":"Maximum candle body, %","Минимальное изменение OI, %":"Minimum OI change, %","Максимальное изменение OI, %":"Maximum OI change, %","Удалить условие":"Remove condition","1 / Область сканирования":"1 / Scan scope","2 / Контекст":"2 / Context","3 / Триггер":"3 / Trigger","4 / Дополнительные фильтры":"4 / Additional filters","5 / Уведомления":"5 / Notifications","Сохранить":"Save","Название связки":"Strategy name","Биржи":"Exchanges","Пул монет":"Coin pool","Весь whitelist":"Entire whitelist","Топ-30":"Top 30","Волатильные альты":"Volatile altcoins","Лонг":"Long","Шорт":"Short","Оба":"Both","Контекст старшего таймфрейма":"Higher-timeframe context","Без контекста":"No context","Уровень":"Level","Сжатие":"Squeeze","Старший таймфрейм":"Higher timeframe","Минимальный вес уровня":"Minimum level score","Рабочий таймфрейм":"Working timeframe","Событие":"Event","Все выбранные фильтры должны выполняться. Можно добавить до четырёх условий.":"All selected filters must match. Up to four conditions can be added.","Добавить условие":"Add condition","Окно синхронизации":"Synchronization window","Одна свеча":"One candle","2 свечи":"2 candles","3 свечи":"3 candles","4 свечи":"4 candles","Кулдаун на монету":"Cooldown per coin","30 мин":"30 min","1 час":"1 hour","2 часа":"2 hours","4 часа":"4 hours","Приоритет":"Priority","Обычный":"Normal","Приоритетный":"High","Изменения применятся к включённой связке.":"Changes apply to the enabled strategy.","Новая связка сохраняется выключенной; её можно включить после сохранения.":"A new strategy is saved disabled and can be enabled afterwards.","Укажите название связки.":"Enter a strategy name.","Контекст должен быть на таймфрейме старше триггера.":"Context must use a higher timeframe than the trigger.","Минимум диапазона не может быть больше максимума.":"The range minimum cannot exceed its maximum.","Не удалось сохранить связку. Проверьте настройки и повторите.":"Could not save the strategy. Check its settings and retry.","Отменить несохранённые изменения связки?":"Discard unsaved strategy changes?"};
  const tr=text=>typeof currentLanguage==='function'&&currentLanguage()==='en'?(translations[text]||text):text;
  Object.assign(translations,{'Доступность источников ещё не проверена.':'Data availability has not been checked yet.','Данные недоступны или проверяются: ':'Data unavailable or under review: ','Проверить источники':'Check sources'});
  const indicators=['rsi','macd_hist','stochastic','cci','mfi','obv','williams_r','ao'];
  const indicatorNames=['RSI','MACD','Stochastic','CCI','MFI','OBV','Williams %R','AO'];
  const exchanges=['binance','bybit','bingx','bitget'];
  const times=[['15m','15m'],['1h','1H'],['4h','4H']];
  const labels={approach:'Подход',breakout:'Пробой',retest:'Ретест',sweep:'Свип',volume:'Объём',oi:'OI',multi_divergence:'Мульти-дивергенция'};
  const filters={stochastic:'Stochastic',rsi:'RSI',rsi_slope:'Наклон RSI',level_score:'Вес уровня',multi_divergence:'Мульти-дивергенция',price_comparison:'Цена и EMA / VWAP',adx:'ADX',rvol:'RVOL',turnover:'Оборот свечи',candle_body:'Тело свечи',oi_change:'Изменение OI',funding:'Фандинг'};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const defaultDivergence=()=>({indicators:[...indicators],quorum:2});
  const defaults={stochastic:()=>({kind:'stochastic',timeframe:'15m',minimum:0,maximum:15}),rsi:()=>({kind:'rsi',timeframe:'15m',minimum:0,maximum:30}),funding:()=>({kind:'funding',timeframe:'15m',minimum:-0.1,maximum:0.02}),rsi_slope:()=>({kind:'rsi_slope',timeframe:'15m',direction:'rising'}),level_score:()=>({kind:'level_score',minimum:7}),multi_divergence:()=>({kind:'multi_divergence',timeframe:'15m',divergence:defaultDivergence()}),price_comparison:()=>({kind:'price_comparison',timeframe:'15m',indicator:'ema50',side:'above'}),adx:()=>({kind:'adx',timeframe:'15m',side:'above',value:25}),rvol:()=>({kind:'rvol',timeframe:'15m',minimum:1.5}),turnover:()=>({kind:'turnover',timeframe:'15m',minimum:300000}),candle_body:()=>({kind:'candle_body',timeframe:'15m',maximum_pct:5}),oi_change:()=>({kind:'oi_change',timeframe:'15m',minimum_pct:-15,maximum_pct:20})};
  function createDefault(){return {version:1,name:tr('Новая связка'),enabled:false,scope:{exchanges:['binance','bybit','bingx','bitget'],pool:'whitelist',direction:'both'},context:null,trigger:{timeframe:'15m',kind:'retest',divergence:null},conditions:[],synchronization_bars:1,cooldown_minutes:60,priority:'normal'};}
  function open(options={}) {
    const draft=clone(options.strategy||createDefault()), original=JSON.stringify(draft);
    let step=0,busy=false;
    const dialog=document.createElement('dialog');dialog.className='builder-sheet';
    const form=document.createElement('form');form.method='dialog';dialog.append(form);
    const header=document.createElement('header'),title=document.createElement('h3'),close=button('×',()=>dismiss());
    close.setAttribute('aria-label',tr('Закрыть конструктор'));header.append(title,close);
    const main=document.createElement('main'),footer=document.createElement('footer'),back=button(tr('Назад'),()=>{step--;render()}),next=button(tr('Далее'),advance);
    const error=document.createElement('p');error.className='builder-error';error.setAttribute('role','alert');footer.append(back,next);form.append(header,main,footer);document.body.append(dialog);
    function button(text,callback){const b=document.createElement('button');b.type='button';b.textContent=tr(text);b.addEventListener('click',callback);return b;}
    function heading(parent,text){const h=document.createElement('h4');h.textContent=tr(text);parent.append(h);}
    function note(parent,text){const p=document.createElement('p');p.textContent=text;parent.append(p);}
    function sourceAvailability(features){
      const sourceNote=document.createElement('p');sourceNote.setAttribute('role','status');
      const caps=typeof featureCapabilities==='undefined'?null:featureCapabilities;
      if(!caps)sourceNote.textContent=tr('Доступность источников ещё не проверена.');
      else {const missing=draft.scope.exchanges.filter(ex=>features.some(feature=>caps.features?.[feature]?.[ex]?.available!==true));if(missing.length)sourceNote.textContent=tr('Данные недоступны или проверяются: ')+missing.map(ex=>ex.toUpperCase()).join(', ');}
      main.append(sourceNote);
      if(typeof loadFeatureAvailability==='function')main.append(button(tr('Проверить источники'),async()=>{await loadFeatureAvailability();if(dialog.isConnected)render();}));
    }
    function choices(parent,text,values,current,change,multi=false){
      heading(parent,text);const box=document.createElement('div');box.className='builder-chips';
      values.forEach(([value,label])=>{const b=button(label,()=>change(value));b.setAttribute('aria-pressed',String(multi?current.includes(value):current===value));box.append(b)});parent.append(box);
    }
    function slider(parent,text,obj,key,min,max,increment=1){
      heading(parent,text);const wrap=document.createElement('label');wrap.className='builder-range';
      const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=increment;input.value=obj[key];input.setAttribute('aria-label',tr(text));
      const output=document.createElement('output');output.textContent=obj[key];input.addEventListener('input',()=>{obj[key]=Number(input.value);output.textContent=input.value});wrap.append(input,output);parent.append(wrap);
    }
    function pick(parent,text,obj,key,values){choices(parent,text,values,obj[key],value=>{obj[key]=value;render()});}
    function divergence(parent,div){
      choices(parent,tr('Индикаторы'),indicators.map((x,i)=>[x,indicatorNames[i]]),div.indicators,value=>{
        if(div.indicators.includes(value)){if(div.indicators.length===1)return;div.indicators=div.indicators.filter(x=>x!==value);div.quorum=Math.min(div.quorum,div.indicators.length)}else div.indicators.push(value);render();
      },true);
      slider(parent,tr('Минимум совпадений'),div,'quorum',1,div.indicators.length);
    }
    function range(parent,c,key,min,max,inc,label){slider(parent,label,c,key,min,max,inc)}
    function condition(parent,c,index){
      const panel=document.createElement('div');panel.className='builder-filter';heading(panel,filters[c.kind]);
      if(c.kind!=='level_score')pick(panel,tr('Таймфрейм'),c,'timeframe',c.kind==='oi_change'?times.slice(0,2):times);
      if(['stochastic','rsi','funding'].includes(c.kind)){
        const f=c.kind==='funding';range(panel,c,'minimum',f?-1:0,f?1:100,f?0.01:1,tr('Минимум'));range(panel,c,'maximum',f?-1:0,f?1:100,f?0.01:1,tr('Максимум'));
      } else if(c.kind==='rsi_slope')pick(panel,tr('Направление'),c,'direction',[['rising',tr('Растёт')],['falling',tr('Падает')]]);
      else if(c.kind==='level_score')slider(panel,tr('Минимальный вес'),c,'minimum',5,12);
      else if(c.kind==='multi_divergence')divergence(panel,c.divergence);
      else if(c.kind==='price_comparison'){pick(panel,tr('Индикатор'),c,'indicator',[['ema20','EMA 20'],['ema50','EMA 50'],['ema200','EMA 200'],['vwap','VWAP UTC']]);pick(panel,tr('Цена'),c,'side',[['above',tr('Выше')],['below',tr('Ниже')]]);}
      else if(c.kind==='adx'){pick(panel,'ADX',c,'side',[['above',tr('Выше')],['below',tr('Ниже')]]);slider(panel,tr('Порог ADX'),c,'value',0,100);}
      else if(c.kind==='rvol')slider(panel,tr('Минимум RVOL, ×'),c,'minimum',1.5,8,.1);
      else if(c.kind==='turnover')slider(panel,tr('Минимум оборота, USDT'),c,'minimum',300000,5000000,100000);
      else if(c.kind==='candle_body')slider(panel,tr('Максимум тела свечи, %'),c,'maximum_pct',0,100,.5);
      else if(c.kind==='oi_change'){slider(panel,tr('Минимальное изменение OI, %'),c,'minimum_pct',-15,20,.5);slider(panel,tr('Максимальное изменение OI, %'),c,'maximum_pct',-15,20,.5);}
      panel.append(button(tr('Удалить условие'),()=>{draft.conditions.splice(index,1);render()}));parent.append(panel);
    }
    function render(){
      main.replaceChildren();error.textContent='';title.textContent=[tr('1 / Область сканирования'),tr('2 / Контекст'),tr('3 / Триггер'),tr('4 / Дополнительные фильтры'),tr('5 / Уведомления')][step];
      back.hidden=step===0;next.textContent=step===4?tr('Сохранить'):tr('Далее');next.disabled=busy;
      if(step===0){
        heading(main,tr('Название связки'));const name=document.createElement('input');name.type='text';name.maxLength=64;name.value=draft.name;name.setAttribute('aria-label',tr('Название связки'));name.addEventListener('input',()=>draft.name=name.value);main.append(name);
        choices(main,tr('Биржи'),exchanges.map(x=>[x,x.toUpperCase()]),draft.scope.exchanges,value=>{const selected=draft.scope.exchanges;if(selected.includes(value)){if(selected.length===1)return;draft.scope.exchanges=selected.filter(x=>x!==value)}else selected.push(value);render()},true);
        pick(main,tr('Пул монет'),draft.scope,'pool',[['whitelist',tr('Весь whitelist')],['top30',tr('Топ-30')],['volatile_alts',tr('Волатильные альты')]]);
        pick(main,tr('Направление'),draft.scope,'direction',[['long',tr('Лонг')],['short',tr('Шорт')],['both',tr('Оба')]]);
      } else if(step===1){
        choices(main,tr('Контекст старшего таймфрейма'),[['none',tr('Без контекста')],['level',tr('Уровень')],['ema50','EMA 50'],['ema200','EMA 200'],['vwap','VWAP UTC'],['squeeze',tr('Сжатие')]],draft.context?.kind||'none',kind=>{draft.context=kind==='none'?null:{kind,timeframe:'4h',side:['ema50','ema200','vwap'].includes(kind)?'above':null,min_score:kind==='level'?7:null};render()});
        if(draft.context){pick(main,tr('Старший таймфрейм'),draft.context,'timeframe',times.slice(1));if(draft.context.kind==='level')slider(main,tr('Минимальный вес уровня'),draft.context,'min_score',5,12);if(draft.context.side)pick(main,tr('Цена'),draft.context,'side',[['above',tr('Выше')],['below',tr('Ниже')]]);}
      } else if(step===2){
        pick(main,tr('Рабочий таймфрейм'),draft.trigger,'timeframe',times.slice(0,2));
        choices(main,tr('Событие'),Object.entries(labels),draft.trigger.kind,kind=>{draft.trigger.kind=kind;draft.trigger.divergence=kind==='multi_divergence'?defaultDivergence():null;render()});
        const features=['base_turnover_'+draft.trigger.timeframe+'_v3'];
        if(draft.trigger.kind==='retest')features.push('retest_history_v30');
        if(draft.trigger.kind==='sweep')features.push('taker_delta_v30');
        if(draft.trigger.kind==='oi')features.push('futures_oi_usdt_v3','oi_candle_comparison_v3');
        if(draft.trigger.kind==='volume'&&draft.trigger.timeframe==='15m')features.push('volume_spike_15m_v3');
        sourceAvailability(features);
        if(draft.trigger.divergence)divergence(main,draft.trigger.divergence);
      } else if(step===3){
        note(main,tr('Все выбранные фильтры должны выполняться. Можно добавить до четырёх условий.'));draft.conditions.forEach((c,i)=>condition(main,c,i));
        if(draft.conditions.length<4)choices(main,tr('Добавить условие'),Object.entries(filters),null,kind=>{draft.conditions.push(defaults[kind]());render()});
        const features=[];for(const condition of draft.conditions){if(condition.kind==='turnover')features.push('builder_quote_turnover');if(condition.kind==='funding')features.push('builder_funding_snapshot');if(condition.kind==='oi_change')features.push('oi_candle_comparison_v3');if(condition.kind==='multi_divergence')features.push('base_turnover_'+condition.timeframe+'_v3');}if(features.length)sourceAvailability(features);
      } else {
        pick(main,tr('Окно синхронизации'),draft,'synchronization_bars',[[1,tr('Одна свеча')],[2,tr('2 свечи')],[3,tr('3 свечи')],[4,tr('4 свечи')]]);
        pick(main,tr('Кулдаун на монету'),draft,'cooldown_minutes',[[30,tr('30 мин')],[60,tr('1 час')],[120,tr('2 часа')],[240,tr('4 часа')]]);
        pick(main,tr('Приоритет'),draft,'priority',[['normal',tr('Обычный')],['high',tr('Приоритетный')]]);
        note(main,draft.enabled?tr('Изменения применятся к включённой связке.'):tr('Новая связка сохраняется выключенной; её можно включить после сохранения.'));
      }
      main.append(error);
    }
    function validate(){
      if(!draft.name.trim())return tr('Укажите название связки.');
      if(draft.context?.timeframe==='1h'&&draft.trigger.timeframe==='1h')return tr('Контекст должен быть на таймфрейме старше триггера.');
      for(const c of draft.conditions)if((c.minimum!==undefined&&c.maximum!==undefined&&c.minimum>c.maximum)||(c.minimum_pct!==undefined&&c.maximum_pct!==undefined&&c.minimum_pct>c.maximum_pct))return tr('Минимум диапазона не может быть больше максимума.');
      return '';
    }
    async function advance(){
      if(step<4){step++;render();return;}
      const message=validate();if(message){error.textContent=message;return;}
      busy=true;next.disabled=true;error.textContent='';
      try{await options.onSave(clone(draft));dialog.close();dialog.remove()}catch(_){error.textContent=tr('Не удалось сохранить связку. Проверьте настройки и повторите.');}finally{busy=false;next.disabled=false}
    }
    function dismiss(){if(busy)return;if(JSON.stringify(draft)!==original&&!window.confirm(tr('Отменить несохранённые изменения связки?')))return;dialog.close();dialog.remove();}
    dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss()});render();dialog.showModal();
  }
  window.scannyBuilderEditor={open,createDefault,defaults,indicators};
})();
