/* Draft editor for the validated v3.0 strategy schema. */
(() => {
  'use strict';
  const translations={"Уровни":"Levels","Ретест":"Retest","Объём":"Volume","Деривативы":"Derivatives","Индикаторы":"Indicators","Подход":"Approach","Пробой телом":"Body breakout","Дневной / недельный экстремум":"Daily / weekly extreme","Всплеск объёма":"Volume spike","Свип":"Sweep","Объём у уровня (HVN)":"Volume at level (HVN)","Рост OI":"OI increase","Снижение OI":"OI decrease","Экстремум фандинга":"Funding extreme","Расхождение цены и OI":"Price and OI divergence","Перекос топ-трейдеров":"Top trader imbalance","Дивергенция RSI":"RSI divergence","Зона RSI":"RSI zone","Цена и EMA":"Price and EMA","Новая связка":"New strategy","Конструктор PRO":"PRO builder","Отменить несохранённые изменения?":"Discard unsaved changes?","Закрыть":"Close","Да":"Yes","Нет":"No","Совпадение уровня":"Level confluence","HVN — нет данных":"HVN — data unavailable","Категория":"Category","Событие":"Event","Доступность зависит от биржи. Проверьте данные перед включением связки.":"Availability depends on the exchange. Check the data before enabling the strategy.","Сила уровня":"Level strength","Расстояние, %":"Distance, %","Уход, ATR":"Departure, ATR","Ожидание, свечей":"Wait, candles","Тень, %":"Wick, %","Затухание объёма":"Falling volume","Объём к среднему, ×":"Volume vs average, ×","Окно, свечей":"Window, candles","Подтверждать дельтой":"Require delta confirmation","Оборот, USDT":"Turnover, USDT","Максимальный размах, %":"Maximum range, %","Рост OI, %":"OI increase, %","Изменение OI, %":"OI change, %","Порог фандинга, %":"Funding threshold, %","Доля топ-трейдеров, %":"Top trader share, %","Порог RSI":"RSI threshold","Тип дивергенции":"Divergence type","Классическая":"Classic","Классическая / скрытая":"Classic / hidden","Длительность, свечей":"Duration, candles","Положение":"Position","Выше":"Above","Ниже":"Below","Убрать условие":"Remove condition","Шаг 2":"Step 2","Шаг 1":"Step 1","И: хотя бы одно условие":"AND: at least one condition","Хотя бы одно условие":"At least one condition","+ ИЛИ условие":"+ OR condition","Убрать группу":"Remove group","+ И группа условий":"+ AND condition group","Название":"Name","Биржи":"Exchanges","Набор монет":"Coin pool","Все доступные":"All available","Топ-30":"Top 30","Волатильные альткоины":"Volatile altcoins","Учитываются только монеты и биржи, выбранные в «Рынках». Для волатильных альткоинов нужны данные изменения цены за 24 часа.":"Only exchanges and coins selected in Markets are included. Volatile altcoins require 24-hour price change data.","Таймфреймы":"Timeframes","Направление":"Direction","Оба":"Both","Логика":"Logic","Одновременно":"Simultaneous","Последовательность":"Sequence","Ожидание от свечей":"Minimum wait, candles","До свечей":"Maximum wait, candles","Подтверждение уровня старшим ТФ":"Higher-timeframe level confirmation","Для 4H подтверждение старшим ТФ не применяется.":"Higher-timeframe confirmation does not apply to 4H.","Подтверждение старшим ТФ доступно при выборе уровня или ретеста и таймфрейма младше 4H.":"Higher-timeframe confirmation requires a level or retest condition and a timeframe below 4H.","Пауза повторов":"Repeat cooldown","1,5 ч":"1.5 h","3 ч":"3 h","6 ч":"6 h","Строгость по структуре: ":"Structural strictness: ","Снайпер · сигналы могут быть редкими":"Sniper · signals may be rare","Институциональная · сигналы могут быть реже":"Institutional · signals may be less frequent","Базовая · больше возможных сигналов":"Basic · more potential signals",". Это приблизительная оценка без проверки на истории.":". This is an estimate without historical testing.","Доступность условий зависит от биржи. Включение сигналов — в карточке связки.":"Condition availability depends on the exchange. Enable signals on the strategy card.","Проверить данные по биржам":"Check exchange data","Проверяем…":"Checking…","недельные уровни":"weekly levels","история ретеста":"retest history","профиль объёма HVN":"HVN volume profile","дельта сделок":"trade delta","изменение OI":"OI change","фандинг":"funding","доля топ-трейдеров":"top trader share","оборот свечи":"candle turnover","подтверждение старшим ТФ":"higher-timeframe confirmation","последовательность":"sequence","не удалось получить данные биржи, повторите проверку":"exchange data unavailable; retry the check","нет достаточных данных для выбранного набора монет":"insufficient data for the selected coin pool","история HVN ":"HVN history ","оборот ":"turnover ","доступно · недоступные альтернативы: ":"available · unavailable alternatives: ","набор монет доступен; условия поддерживаются":"coin pool available; conditions supported","недоступно — ":"unavailable — ","недоступно":"unavailable"," · исполнение готовится":" · execution is being prepared","Не удалось проверить доступность. Попробуйте ещё раз.":"Could not check availability. Please retry.","Сохранить связку":"Save strategy","Проверьте название и окно ожидания.":"Check the name and wait window.","Не удалось сохранить. Проверьте параметры и повторите.":"Could not save. Check the parameters and retry."};
  const tr=text=>typeof currentLanguage==='function'&&currentLanguage()==='en'?(translations[text]||text):text;
  const exchanges=['binance','bybit','bingx','bitget'],frames=['15m','30m','1h','2h','4h'];
  const categories={level:'Уровни',retest:'Ретест',volume:'Объём',futures:'Деривативы',technical:'Индикаторы'};
  const eventChoices={
    level:[['approach','Подход'],['breakout','Пробой телом'],['daily_weekly_extreme','Дневной / недельный экстремум']],
    volume:[['spike','Всплеск объёма'],['sweep','Свип'],['hvn','Объём у уровня (HVN)']],
    futures:[['oi_growth','Рост OI'],['oi_drop','Снижение OI'],['funding_extreme','Экстремум фандинга'],['oi_price_divergence','Расхождение цены и OI'],['top_trader_ratio','Перекос топ-трейдеров']],
    technical:[['rsi_divergence','Дивергенция RSI'],['rsi_zone','Зона RSI'],['squeeze','TTM Squeeze'],['ema_position','Цена и EMA']]
  };
  const defaults={
    level:()=>({kind:'level',event:'approach',min_score:9,approach_pct:.15,confluences:[]}),
    retest:()=>({kind:'retest',departure_atr:1.5,wait_bars:10,wick_pct:65,dry_volume:false,confluences:[]}),
    volume:()=>({kind:'volume',event:'spike',rvol:3.5,lookback:48,wick_pct:70,delta_required:false,turnover_usdt:500000,max_range_pct:2.5}),
    futures:()=>({kind:'futures',event:'oi_growth',oi_growth_pct:6,oi_drop_pct:-8,funding_pct:.08,top_trader_pct:75}),
    technical:()=>({kind:'technical',event:'rsi_zone',rsi_extreme:75,divergence_type:'classic',squeeze_bars:10,ema:50,ema_position:'above'})
  };
  const clone=x=>JSON.parse(JSON.stringify(x));
  function defaultStrategy(){return {version:3,name:tr('Новая связка'),enabled:false,scope:{exchanges:['binance'],pool:'whitelist',direction:'both'},timeframes:['15m'],higher_confirmation:false,cooldown_minutes:180,mode:'simultaneous',first:{groups:[{any_of:[defaults.level()]}]},second:null,min_wait:null,max_wait:null};}
  function open(options={}){
    const draft=clone(options.strategy||defaultStrategy()),original=JSON.stringify(draft);let busy=false;
    const dialog=document.createElement('dialog');dialog.className='builder-sheet';
    const form=document.createElement('form');form.method='dialog';const header=document.createElement('header'),main=document.createElement('main'),footer=document.createElement('footer');
    const title=document.createElement('h3');title.textContent=tr('Конструктор PRO');const error=document.createElement('p');error.className='builder-error';error.setAttribute('role','alert');
    function button(text,action){const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',action);return b;}
    function dismiss(){if(!busy&&(JSON.stringify(draft)===original||window.confirm(tr('Отменить несохранённые изменения?')))){dialog.close();dialog.remove();}}
    const close=button('×',dismiss);close.setAttribute('aria-label',tr('Закрыть'));header.append(title,close);form.append(header,main,footer);dialog.append(form);document.body.append(dialog);
    function heading(host,text){const h=document.createElement('h4');h.textContent=text;host.append(h);}
    function choose(host,title,values,current,fn,multiple=false){
      heading(host,title);const box=document.createElement('div');box.className='builder-chips';
      values.forEach(([value,label,disabled])=>{const b=button(tr(label),()=>fn(value));b.disabled=!!disabled;b.setAttribute('aria-pressed',String(multiple?current.includes(value):current===value));box.append(b)});host.append(box);
    }
    function toggle(list,value){if(list.includes(value)){if(list.length>1)list.splice(list.indexOf(value),1);}else list.push(value);}
    function pick(host,title,obj,key,values){choose(host,title,values.map(value=>Array.isArray(value)?value:[value,String(value)]),obj[key],value=>{obj[key]=value;render()});}
    function switcher(host,title,obj,key){pick(host,title,obj,key,[[true,tr('Да')],[false,tr('Нет')]]);}
    function field(host,title,obj,key,min,max,step){heading(host,title);const input=document.createElement('input');input.type='number';input.min=min;input.max=max;input.step=step;input.value=obj[key];input.addEventListener('input',()=>{obj[key]=Number(input.value)});host.append(input);}
    function confluences(host,condition){
      choose(host,tr('Совпадение уровня'),[['ema50','EMA 50'],['ema200','EMA 200'],['hvn',tr('HVN — нет данных'),true]],condition.confluences,value=>{
        const index=condition.confluences.indexOf(value);if(index>=0)condition.confluences.splice(index,1);else condition.confluences.push(value);render();
      },true);
    }
    function conditionForm(host,condition,group,index){
      const box=document.createElement('section');box.className='builder-filter';
      choose(box,tr('Категория'),Object.entries(categories).map(([id,label])=>[id,label]),condition.kind,value=>{group.any_of[index]=defaults[value]();render()});
      if(eventChoices[condition.kind])pick(box,tr('Событие'),condition,'event',eventChoices[condition.kind].map(([value,label])=>[value,label,value==='hvn']));
      if(condition.event==='daily_weekly_extreme'||condition.event==='top_trader_ratio'){
        const note=document.createElement('p');note.textContent=tr('Доступность зависит от биржи. Проверьте данные перед включением связки.');box.append(note);
      }
      if(condition.kind==='level'){pick(box,tr('Сила уровня'),condition,'min_score',[7,8,9,10]);if(condition.event==='approach')pick(box,tr('Расстояние, %'),condition,'approach_pct',[.15,.25]);confluences(box,condition);}
      if(condition.kind==='retest'){pick(box,tr('Уход, ATR'),condition,'departure_atr',[1,1.5,2]);pick(box,tr('Ожидание, свечей'),condition,'wait_bars',[6,10,15]);pick(box,tr('Тень, %'),condition,'wick_pct',[50,65]);switcher(box,tr('Затухание объёма'),condition,'dry_volume');confluences(box,condition);}
      if(condition.kind==='volume'){
        if(condition.event==='spike')field(box,tr('Объём к среднему, ×'),condition,'rvol',2.5,8,.5);
        if(condition.event==='sweep'){pick(box,tr('Окно, свечей'),condition,'lookback',[32,48]);pick(box,tr('Тень, %'),condition,'wick_pct',[55,70]);}
        switcher(box,tr('Подтверждать дельтой'),condition,'delta_required');pick(box,tr('Оборот, USDT'),condition,'turnover_usdt',[500000,1000000,3000000]);pick(box,tr('Максимальный размах, %'),condition,'max_range_pct',[2.5,3.5]);
      }
      if(condition.kind==='futures'){
        if(condition.event==='oi_growth')field(box,tr('Рост OI, %'),condition,'oi_growth_pct',3,12,.5);
        if(condition.event==='oi_drop')field(box,tr('Изменение OI, %'),condition,'oi_drop_pct',-12,-5,.5);
        if(condition.event==='funding_extreme')field(box,tr('Порог фандинга, %'),condition,'funding_pct',.04,.1,.01);
        if(condition.event==='top_trader_ratio')pick(box,tr('Доля топ-трейдеров, %'),condition,'top_trader_pct',[75,78]);
      }
      if(condition.kind==='technical'){
        if(['rsi_zone','rsi_divergence'].includes(condition.event))pick(box,tr('Порог RSI'),condition,'rsi_extreme',[70,75,80]);
        if(condition.event==='rsi_divergence')pick(box,tr('Тип дивергенции'),condition,'divergence_type',[['classic',tr('Классическая')],['classic_hidden',tr('Классическая / скрытая')]]);
        if(condition.event==='squeeze')pick(box,tr('Длительность, свечей'),condition,'squeeze_bars',[6,10]);
        if(condition.event==='ema_position'){pick(box,'EMA',condition,'ema',[50,200]);pick(box,tr('Положение'),condition,'ema_position',[['above',tr('Выше')],['below',tr('Ниже')],['retest',tr('Ретест')]]);}
      }
      if(group.any_of.length>1)box.append(button(tr('Убрать условие'),()=>{group.any_of.splice(index,1);render()}));host.append(box);
    }
    function stepForm(step,index){
      heading(main,index?tr('Шаг 2'):tr('Шаг 1'));
      step.groups.forEach((group,i)=>{const box=document.createElement('section');heading(box,i?tr('И: хотя бы одно условие'):tr('Хотя бы одно условие'));group.any_of.forEach((condition,j)=>conditionForm(box,condition,group,j));
        if(group.any_of.length<8)box.append(button(tr('+ ИЛИ условие'),()=>{group.any_of.push(defaults.volume());render()}));
        if(step.groups.length>1)box.append(button(tr('Убрать группу'),()=>{step.groups.splice(i,1);render()}));main.append(box);});
      if(step.groups.length<8)main.append(button(tr('+ И группа условий'),()=>{step.groups.push({any_of:[defaults.technical()]});render()}));
    }
    function render(){
      main.replaceChildren();footer.replaceChildren();heading(main,tr('Название'));const input=document.createElement('input');input.value=draft.name;input.maxLength=64;input.addEventListener('input',()=>draft.name=input.value);main.append(input);
      choose(main,tr('Биржи'),exchanges.map(x=>[x,x.toUpperCase()]),draft.scope.exchanges,x=>{toggle(draft.scope.exchanges,x);render()},true);
      pick(main,tr('Набор монет'),draft.scope,'pool',[['whitelist',tr('Все доступные')],['top30',tr('Топ-30')],['volatile_alts',tr('Волатильные альткоины')]]);
      const poolNote=document.createElement('p');poolNote.textContent=tr('Учитываются только монеты и биржи, выбранные в «Рынках». Для волатильных альткоинов нужны данные изменения цены за 24 часа.');main.append(poolNote);
      choose(main,tr('Таймфреймы'),frames.map(x=>[x,x.toUpperCase()]),draft.timeframes,x=>{toggle(draft.timeframes,x);render()},true);
      pick(main,tr('Направление'),draft.scope,'direction',[['both',tr('Оба')],['long','Long'],['short','Short']]);
      pick(main,tr('Логика'),draft,'mode',[['simultaneous',tr('Одновременно')],['sequence',tr('Последовательность')]]);
      if(draft.mode==='sequence'){if(!draft.second)draft.second={groups:[{any_of:[defaults.retest()]}]};if(draft.min_wait===null)draft.min_wait=2;if(draft.max_wait===null)draft.max_wait=8;field(main,tr('Ожидание от свечей'),draft,'min_wait',1,15,1);field(main,tr('До свечей'),draft,'max_wait',1,15,1);}
      else {draft.second=null;draft.min_wait=null;draft.max_wait=null;}
      stepForm(draft.first,0);if(draft.second)stepForm(draft.second,1);
      const hasLevel=[draft.first,draft.second].filter(Boolean).some(step=>step.groups.some(group=>group.any_of.some(c=>c.kind==='level'||c.kind==='retest')));
      if(hasLevel&&draft.timeframes.some(tf=>tf!=='4h')){switcher(main,tr('Подтверждение уровня старшим ТФ'),draft,'higher_confirmation');if(draft.higher_confirmation&&draft.timeframes.includes('4h')){const note=document.createElement('p');note.textContent=tr('Для 4H подтверждение старшим ТФ не применяется.');main.append(note);}}
      else {draft.higher_confirmation=false;const note=document.createElement('p');note.textContent=tr('Подтверждение старшим ТФ доступно при выборе уровня или ретеста и таймфрейма младше 4H.');main.append(note);}
      pick(main,tr('Пауза повторов'),draft,'cooldown_minutes',[[90,tr('1,5 ч')],[180,tr('3 ч')],[360,tr('6 ч')]]);
      const groups=[draft.first,draft.second].filter(Boolean).flatMap(step=>step.groups);
      const strictness=groups.length+(draft.mode==='sequence'?1:0)-(groups.some(group=>group.any_of.length>1)?1:0);
      const estimate=document.createElement('p');estimate.textContent=tr('Строгость по структуре: ')+(strictness>=4?tr('Снайпер · сигналы могут быть редкими'):strictness>=2?tr('Институциональная · сигналы могут быть реже'):tr('Базовая · больше возможных сигналов'))+tr('. Это приблизительная оценка без проверки на истории.');main.append(estimate);
      const note=document.createElement('p');note.textContent=tr('Доступность условий зависит от биржи. Включение сигналов — в карточке связки.');main.append(note);
      const availability=document.createElement('p');availability.setAttribute('role','status');main.append(availability);
      const check=button(tr('Проверить данные по биржам'),async()=>{if(!options.onCheck)return;check.disabled=true;availability.textContent=tr('Проверяем…');
        try{const response=await options.onCheck(clone(draft));const names={weekly_extremes_v30:tr('недельные уровни'),retest_history_v30:tr('история ретеста'),hvn_profile_v30:tr('профиль объёма HVN'),taker_delta_v30:tr('дельта сделок'),oi_candle_comparison_v3:tr('изменение OI'),builder_funding_snapshot:tr('фандинг'),top_trader_ratio_v30:tr('доля топ-трейдеров')};
          availability.textContent=Object.entries(response.exchanges).map(([exchange,state])=>{const missing=[...new Set(state.conditions.flatMap(item=>Object.keys(item.missing)).map(key=>names[key]||key))];const frames=Object.keys(state.missing_timeframes);if(frames.includes('turnover'))missing.push(tr('оборот свечи'));if(frames.includes('higher_confirmation'))missing.push(tr('подтверждение старшим ТФ'));if(frames.includes('sequence'))missing.push(tr('последовательность'));if(frames.includes('pool'))missing.push(state.missing_timeframes.pool==='market_data_unavailable'?tr('не удалось получить данные биржи, повторите проверку'):state.missing_timeframes.pool==='no_selected_market_coins'?(typeof currentLanguage==='function'&&currentLanguage()==='en'?'no selected market coins match this pool':'нет совпадений с выбранными биржами и монетами в разделе «Рынки»'):tr('нет достаточных данных для выбранного набора монет'));const tf=frames.filter(x=>['15m','30m','1h','2h','4h'].includes(x));const hvn=tf.filter(x=>state.missing_timeframes[x]==='hvn_history_not_available');const turnover=tf.filter(x=>state.missing_timeframes[x]!=='hvn_history_not_available');if(hvn.length)missing.push(tr('история HVN ')+hvn.join(', '));if(turnover.length)missing.push(tr('оборот ')+turnover.join(', '));const detail=missing.join(', ');let result=state.available===true?(detail?tr('доступно · недоступные альтернативы: ')+detail:tr('набор монет доступен; условия поддерживаются')):(detail?tr('недоступно — ')+detail:tr('недоступно'));return exchange.toUpperCase()+': '+result+(state.engine_available?'':tr(' · исполнение готовится'));}).join(' | ');
        }catch(_){availability.textContent=tr('Не удалось проверить доступность. Попробуйте ещё раз.');}finally{check.disabled=false;}});main.append(check,error);
      const save=button(tr('Сохранить связку'),async()=>{if(busy)return;error.textContent='';if(!draft.name.trim()||(draft.mode==='sequence'&&draft.min_wait>draft.max_wait)){error.textContent=tr('Проверьте название и окно ожидания.');return;}busy=true;save.disabled=true;
        try{await options.onSave?.(clone(draft));dialog.close();dialog.remove();}catch(_){error.textContent=tr('Не удалось сохранить. Проверьте параметры и повторите.');busy=false;save.disabled=false;}});footer.append(save);
    }
    dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss()});render();dialog.showModal();
  }
  window.scannyBuilderEditorV30={open,createDefault:defaultStrategy};
})();
