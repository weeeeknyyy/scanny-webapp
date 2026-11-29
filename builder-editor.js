/* Five-step editor for the versioned server-side strategy schema. */
(() => {
  'use strict';
  const indicators=['rsi','macd_hist','stochastic','cci','mfi','obv','williams_r','ao'];
  const indicatorNames=['RSI','MACD','Stochastic','CCI','MFI','OBV','Williams %R','AO'];
  const exchanges=['binance','bybit','bingx','bitget'];
  const times=[['15m','15m'],['1h','1H'],['4h','4H']];
  const labels={approach:'Подход',breakout:'Пробой',retest:'Ретест',sweep:'Свип',volume:'Объём',oi:'OI',multi_divergence:'Мульти-дивергенция'};
  const filters={stochastic:'Stochastic',rsi:'RSI',rsi_slope:'Наклон RSI',level_score:'Вес уровня',multi_divergence:'Мульти-дивергенция',price_comparison:'Цена и EMA / VWAP',adx:'ADX',rvol:'RVOL',turnover:'Оборот свечи',candle_body:'Тело свечи',oi_change:'Изменение OI',funding:'Фандинг'};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const defaultDivergence=()=>({indicators:[...indicators],quorum:2});
  const defaults={stochastic:()=>({kind:'stochastic',timeframe:'15m',minimum:0,maximum:15}),rsi:()=>({kind:'rsi',timeframe:'15m',minimum:0,maximum:30}),funding:()=>({kind:'funding',timeframe:'15m',minimum:-0.1,maximum:0.02}),rsi_slope:()=>({kind:'rsi_slope',timeframe:'15m',direction:'rising'}),level_score:()=>({kind:'level_score',minimum:7}),multi_divergence:()=>({kind:'multi_divergence',timeframe:'15m',divergence:defaultDivergence()}),price_comparison:()=>({kind:'price_comparison',timeframe:'15m',indicator:'ema50',side:'above'}),adx:()=>({kind:'adx',timeframe:'15m',side:'above',value:25}),rvol:()=>({kind:'rvol',timeframe:'15m',minimum:1.5}),turnover:()=>({kind:'turnover',timeframe:'15m',minimum:300000}),candle_body:()=>({kind:'candle_body',timeframe:'15m',maximum_pct:5}),oi_change:()=>({kind:'oi_change',timeframe:'15m',minimum_pct:-15,maximum_pct:20})};
  function createDefault(){return {version:1,name:'Новая связка',enabled:false,scope:{exchanges:['binance','bybit','bingx','bitget'],pool:'whitelist',direction:'both'},context:null,trigger:{timeframe:'15m',kind:'retest',divergence:null},conditions:[],synchronization_bars:1,cooldown_minutes:60,priority:'normal'};}
  function open(options={}) {
    const draft=clone(options.strategy||createDefault()), original=JSON.stringify(draft);
    let step=0,busy=false;
    const dialog=document.createElement('dialog');dialog.className='builder-sheet';
    const form=document.createElement('form');form.method='dialog';dialog.append(form);
    const header=document.createElement('header'),title=document.createElement('h3'),close=button('×',()=>dismiss());
    close.setAttribute('aria-label','Закрыть конструктор');header.append(title,close);
    const main=document.createElement('main'),footer=document.createElement('footer'),back=button('Назад',()=>{step--;render()}),next=button('Далее',advance);
    const error=document.createElement('p');error.className='builder-error';error.setAttribute('role','alert');footer.append(back,next);form.append(header,main,footer);document.body.append(dialog);
    function button(text,callback){const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',callback);return b;}
    function heading(parent,text){const h=document.createElement('h4');h.textContent=text;parent.append(h);}
    function note(parent,text){const p=document.createElement('p');p.textContent=text;parent.append(p);}
    function choices(parent,text,values,current,change,multi=false){
      heading(parent,text);const box=document.createElement('div');box.className='builder-chips';
      values.forEach(([value,label])=>{const b=button(label,()=>change(value));b.setAttribute('aria-pressed',String(multi?current.includes(value):current===value));box.append(b)});parent.append(box);
    }
    function slider(parent,text,obj,key,min,max,increment=1){
      heading(parent,text);const wrap=document.createElement('label');wrap.className='builder-range';
      const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=increment;input.value=obj[key];input.setAttribute('aria-label',text);
      const output=document.createElement('output');output.textContent=obj[key];input.addEventListener('input',()=>{obj[key]=Number(input.value);output.textContent=input.value});wrap.append(input,output);parent.append(wrap);
    }
    function pick(parent,text,obj,key,values){choices(parent,text,values,obj[key],value=>{obj[key]=value;render()});}
    function divergence(parent,div){
      choices(parent,'Индикаторы',indicators.map((x,i)=>[x,indicatorNames[i]]),div.indicators,value=>{
        if(div.indicators.includes(value)){if(div.indicators.length===1)return;div.indicators=div.indicators.filter(x=>x!==value);div.quorum=Math.min(div.quorum,div.indicators.length)}else div.indicators.push(value);render();
      },true);
      slider(parent,'Минимум совпадений',div,'quorum',1,div.indicators.length);
    }
    function range(parent,c,key,min,max,inc,label){slider(parent,label,c,key,min,max,inc)}
    function condition(parent,c,index){
      const panel=document.createElement('div');panel.className='builder-filter';heading(panel,filters[c.kind]);
      if(c.kind!=='level_score')pick(panel,'Таймфрейм',c,'timeframe',c.kind==='oi_change'?times.slice(0,2):times);
      if(['stochastic','rsi','funding'].includes(c.kind)){
        const f=c.kind==='funding';range(panel,c,'minimum',f?-1:0,f?1:100,f?0.01:1,'Минимум');range(panel,c,'maximum',f?-1:0,f?1:100,f?0.01:1,'Максимум');
      } else if(c.kind==='rsi_slope')pick(panel,'Направление',c,'direction',[['rising','Растёт'],['falling','Падает']]);
      else if(c.kind==='level_score')slider(panel,'Минимальный вес',c,'minimum',5,12);
      else if(c.kind==='multi_divergence')divergence(panel,c.divergence);
      else if(c.kind==='price_comparison'){pick(panel,'Индикатор',c,'indicator',[['ema20','EMA 20'],['ema50','EMA 50'],['ema200','EMA 200'],['vwap','VWAP UTC']]);pick(panel,'Цена',c,'side',[['above','Выше'],['below','Ниже']]);}
      else if(c.kind==='adx'){pick(panel,'ADX',c,'side',[['above','Выше'],['below','Ниже']]);slider(panel,'Порог ADX',c,'value',0,100);}
      else if(c.kind==='rvol')slider(panel,'Минимум RVOL, ×',c,'minimum',1.5,8,.1);
      else if(c.kind==='turnover')slider(panel,'Минимум оборота, USDT',c,'minimum',300000,5000000,100000);
      else if(c.kind==='candle_body')slider(panel,'Максимум тела свечи, %',c,'maximum_pct',0,100,.5);
      else if(c.kind==='oi_change'){slider(panel,'Минимальное изменение OI, %',c,'minimum_pct',-15,20,.5);slider(panel,'Максимальное изменение OI, %',c,'maximum_pct',-15,20,.5);}
      panel.append(button('Удалить условие',()=>{draft.conditions.splice(index,1);render()}));parent.append(panel);
    }
    function render(){
      main.replaceChildren();error.textContent='';title.textContent=['1 / Область сканирования','2 / Контекст','3 / Триггер','4 / Дополнительные фильтры','5 / Уведомления'][step];
      back.hidden=step===0;next.textContent=step===4?'Сохранить':'Далее';next.disabled=busy;
      if(step===0){
        heading(main,'Название связки');const name=document.createElement('input');name.type='text';name.maxLength=64;name.value=draft.name;name.setAttribute('aria-label','Название связки');name.addEventListener('input',()=>draft.name=name.value);main.append(name);
        choices(main,'Биржи',exchanges.map(x=>[x,x.toUpperCase()]),draft.scope.exchanges,value=>{const selected=draft.scope.exchanges;if(selected.includes(value)){if(selected.length===1)return;draft.scope.exchanges=selected.filter(x=>x!==value)}else selected.push(value);render()},true);
        pick(main,'Пул монет',draft.scope,'pool',[['whitelist','Весь whitelist'],['top30','Топ-30'],['volatile_alts','Волатильные альты']]);
        pick(main,'Направление',draft.scope,'direction',[['long','Лонг'],['short','Шорт'],['both','Оба']]);
      } else if(step===1){
        choices(main,'Контекст старшего таймфрейма',[['none','Без контекста'],['level','Уровень'],['ema50','EMA 50'],['ema200','EMA 200'],['vwap','VWAP UTC'],['squeeze','Сжатие']],draft.context?.kind||'none',kind=>{draft.context=kind==='none'?null:{kind,timeframe:'4h',side:['ema50','ema200','vwap'].includes(kind)?'above':null,min_score:kind==='level'?7:null};render()});
        if(draft.context){pick(main,'Старший таймфрейм',draft.context,'timeframe',times.slice(1));if(draft.context.kind==='level')slider(main,'Минимальный вес уровня',draft.context,'min_score',5,12);if(draft.context.side)pick(main,'Цена',draft.context,'side',[['above','Выше'],['below','Ниже']]);}
      } else if(step===2){
        pick(main,'Рабочий таймфрейм',draft.trigger,'timeframe',times.slice(0,2));
        choices(main,'Событие',Object.entries(labels),draft.trigger.kind,kind=>{draft.trigger.kind=kind;draft.trigger.divergence=kind==='multi_divergence'?defaultDivergence():null;render()});
        if(draft.trigger.divergence)divergence(main,draft.trigger.divergence);
      } else if(step===3){
        note(main,'Все выбранные фильтры должны выполняться. Можно добавить до четырёх условий.');draft.conditions.forEach((c,i)=>condition(main,c,i));
        if(draft.conditions.length<4)choices(main,'Добавить условие',Object.entries(filters),null,kind=>{draft.conditions.push(defaults[kind]());render()});
      } else {
        pick(main,'Окно синхронизации',draft,'synchronization_bars',[[1,'Одна свеча'],[2,'2 свечи'],[3,'3 свечи'],[4,'4 свечи']]);
        pick(main,'Кулдаун на монету',draft,'cooldown_minutes',[[30,'30 мин'],[60,'1 час'],[120,'2 часа'],[240,'4 часа']]);
        pick(main,'Приоритет',draft,'priority',[['normal','Обычный'],['high','Приоритетный']]);
        note(main,draft.enabled?'Изменения применятся к включённой связке.':'Новая связка сохраняется выключенной; её можно включить после сохранения.');
      }
      main.append(error);
    }
    function validate(){
      if(!draft.name.trim())return 'Укажите название связки.';
      if(draft.context?.timeframe==='1h'&&draft.trigger.timeframe==='1h')return 'Контекст должен быть на таймфрейме старше триггера.';
      for(const c of draft.conditions)if((c.minimum!==undefined&&c.maximum!==undefined&&c.minimum>c.maximum)||(c.minimum_pct!==undefined&&c.maximum_pct!==undefined&&c.minimum_pct>c.maximum_pct))return 'Минимум диапазона не может быть больше максимума.';
      return '';
    }
    async function advance(){
      if(step<4){step++;render();return;}
      const message=validate();if(message){error.textContent=message;return;}
      busy=true;next.disabled=true;error.textContent='';
      try{await options.onSave(clone(draft));dialog.close();dialog.remove()}catch(_){error.textContent='Не удалось сохранить связку. Проверьте настройки и повторите.';}finally{busy=false;next.disabled=false}
    }
    function dismiss(){if(busy)return;if(JSON.stringify(draft)!==original&&!window.confirm('Отменить несохранённые изменения связки?'))return;dialog.close();dialog.remove();}
    dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss()});render();dialog.showModal();
  }
  window.scannyBuilderEditor={open,createDefault,defaults,indicators};
})();
