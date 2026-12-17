/* The editor and runtime are staged separately; never imply that signals run. */
(() => {
  'use strict';
  const translations={"Подход":"Approach","Пробой":"Breakout","Ретест":"Retest","Свип":"Sweep","Объём":"Volume","Всплеск OI":"OI spike","Мульти-дивергенция":"Multi-divergence","объём открытого интереса":"open interest value","оборот свечи":"candle turnover","изменение открытого интереса":"open interest change","фандинг":"funding","оборот свечи 15m":"15m candle turnover","оборот свечи 1h":"1h candle turnover","всплеск объёма 15m":"15m volume spike","всплеск открытого интереса":"open interest spike","недельные уровни":"weekly levels","история ретеста":"retest history","профиль объёма HVN":"HVN volume profile","дельта сделок":"trade delta","изменение OI":"OI change","доля топ-трейдеров":"top trader share","подтверждение старшим ТФ":"higher-timeframe confirmation","последовательность":"sequence","Вес уровня ≥ ":"Level score ≥ ","Фандинг ":"Funding ","растёт":"rising","падает":"falling","Дивергенция ≥ ":"Divergence ≥ ","Цена ":"Price ","выше ":"above ","ниже ":"below ","Оборот ≥ ":"Turnover ≥ ","Тело ≤ ":"Body ≤ ","Условие":"Condition","Дневной / недельный экстремум":"Daily / weekly extreme","Уровень":"Level","Ретест · ":"Retest · "," св.":" candles","Свип · ":"Sweep · ","Объём у уровня · HVN":"Volume at level · HVN","Рост OI ≥ ":"OI increase ≥ ","Снижение OI ≤ ":"OI decrease ≤ ","Фандинг ±":"Funding ±","Расхождение цены и OI":"Price and OI divergence","Топ-трейдеры > ":"Top traders > ","Деривативы":"Derivatives","Дивергенция RSI · ":"RSI divergence · ","Зона RSI · ":"RSI zone · ","Цена выше ":"Price above ","Цена ниже ":"Price below ","Ретест ":"Retest ","Индикаторы":"Indicators"," ч":" h"," мин":" min"," · Кулдаун: ":" · Cooldown: ","Уровень ≥ ":"Level ≥ ","Сжатие · ":"Squeeze · "," или ":" or ","Сигнал":"Signal","Затем":"Then","Сохранена":"Saved","Сохранена · исполнение пока недоступно":"Saved · execution unavailable","Недоступно для связки":"Unavailable for this strategy","Недоступные альтернативы":"Unavailable alternatives","необходимые данные":"required data","BingX: если нижняя граница оборота не подтверждает порог, сигнал пропускается.":"BingX: signals are skipped if the turnover lower bound does not meet the threshold.",": сигнал пропускается, если точный оборот свечи недоступен.":": signals are skipped when exact candle turnover is unavailable.","Редактировать":"Edit","Поделиться":"Share","Код: ":"Code: ","Ссылка на связку":"Strategy link","Не удалось получить код. Попробуйте ещё раз.":"Could not obtain a code. Please retry.","Удалить":"Delete","Удалить связку «":"Delete strategy «","Не удалось удалить связку. Попробуйте ещё раз.":"Could not delete the strategy. Please retry.","Не удалось изменить состояние связки.":"Could not change the strategy status.","Сигналы по связке":"Strategy signals","Ретест + RSI":"Retest + RSI","Пробой + объём":"Breakout + volume","Свип → ретест":"Sweep → retest","Уровень + RSI":"Level + RSI","Не удалось добавить шаблон. Попробуйте ещё раз.":"Could not add the preset. Please retry.","Проверяем доступ…":"Checking access…","Исполнение связок пока недоступно.":"Strategy execution is currently unavailable.","Сохранённых связок пока нет.":"No saved strategies yet.","Сохранённых связок пока нет. Исполнение связок ещё не подключено.":"No saved strategies yet. Strategy execution is not connected.","Конструктор доступен с активным тарифом Pro.":"The builder requires an active Pro plan.","Не удалось загрузить конструктор. Попробуйте ещё раз.":"Could not load the builder. Please retry.","Проверьте код связки.":"Check the strategy code.","Не удалось импортировать связку. Проверьте код и повторите.":"Could not import the strategy. Check the code and retry."};
  const tr=text=>typeof currentLanguage==='function'&&currentLanguage()==='en'?(translations[text]||text):text;
  const byId=id=>document.getElementById(id);
  const modules=byId('filters-modules'), builder=byId('filters-builder');
  const moduleTab=byId('filters-modules-tab'), builderTab=byId('filters-builder-tab');
  const status=byId('builder-status'), list=byId('builder-list'), count=byId('builder-count'), retry=byId('builder-retry'), create=byId('builder-create');
  const tools=byId('builder-tools'),toolsError=byId('builder-tools-error'),code=byId('builder-code'),importButton=byId('builder-import'),presets=byId('builder-presets');
  const triggerNames={approach:'Подход',breakout:'Пробой',retest:'Ретест',sweep:'Свип',volume:'Объём',oi:'Всплеск OI',multi_divergence:'Мульти-дивергенция'};
  const dataNames={open_interest_value_usdt:'объём открытого интереса',candle_turnover_usdt:'оборот свечи',oi_change_pct:'изменение открытого интереса',funding_rate_pct:'фандинг',base_turnover_15m:'оборот свечи 15m',base_turnover_1h:'оборот свечи 1h',volume_spike_15m:'всплеск объёма 15m',oi_spike_usdt:'всплеск открытого интереса',weekly_extremes_v30:'недельные уровни',retest_history_v30:'история ретеста',hvn_profile_v30:'профиль объёма HVN',taker_delta_v30:'дельта сделок',oi_candle_comparison_v3:'изменение OI',builder_funding_snapshot:'фандинг',top_trader_ratio_v30:'доля топ-трейдеров',higher_confirmation:'подтверждение старшим ТФ',sequence:'последовательность',turnover:'оборот свечи'};
  function conditionLabel(c){
    const tf=c.timeframe?' · '+c.timeframe.toUpperCase():'';
    switch(c.kind){
      case 'level_score':return tr('Вес уровня ≥ ')+c.minimum;
      case 'stochastic':return 'Stochastic '+c.minimum+'–'+c.maximum+tf;
      case 'rsi':return 'RSI '+c.minimum+'–'+c.maximum+tf;
      case 'funding':return tr('Фандинг ')+c.minimum+'–'+c.maximum+'%'+tf;
      case 'rsi_slope':return 'RSI '+(c.direction==='rising'?tr('растёт'):tr('падает'))+tf;
      case 'multi_divergence':return tr('Дивергенция ≥ ')+c.divergence.quorum+tf;
      case 'price_comparison':return tr('Цена ')+(c.side==='above'?tr('выше '):tr('ниже '))+c.indicator.toUpperCase()+tf;
      case 'adx':return 'ADX '+(c.side==='above'?'> ':'< ')+c.value+tf;
      case 'rvol':return 'RVOL ≥ '+c.minimum+'×'+tf;
      case 'turnover':return tr('Оборот ≥ ')+Number(c.minimum).toLocaleString('ru-RU')+' USDT'+tf;
      case 'candle_body':return tr('Тело ≤ ')+c.maximum_pct+'%'+tf;
      case 'oi_change':return 'OI '+c.minimum_pct+'–'+c.maximum_pct+'%'+tf;
      default:return tr('Условие')+tf;
    }
  }
  function conditionLabelV30(c){
    const value=(n,suffix='')=>typeof n==='number'&&Number.isFinite(n)?String(n)+suffix:'—';
    const confluence=()=>Array.isArray(c.confluences)&&c.confluences.length
      ? ' · '+c.confluences.map(x=>({ema50:'EMA 50',ema200:'EMA 200',hvn:'HVN'}[x]||x)).join(', '):'';
    if(c.kind==='level')return ({approach:tr('Подход'),breakout:tr('Пробой'),daily_weekly_extreme:tr('Дневной / недельный экстремум')}[c.event]||tr('Уровень'))+' ≥ '+value(c.min_score)+'/12'+confluence();
    if(c.kind==='retest')return tr('Ретест · ')+value(c.wait_bars,tr(' св.'))+confluence();
    if(c.kind==='volume'){
      if(c.event==='spike')return 'RVOL ≥ '+value(c.rvol,'×');
      if(c.event==='sweep')return tr('Свип · ')+value(c.lookback,tr(' св.'));
      return tr('Объём у уровня · HVN');
    }
    if(c.kind==='futures')return ({
      oi_growth:tr('Рост OI ≥ ')+value(c.oi_growth_pct,'%'),
      oi_drop:tr('Снижение OI ≤ ')+value(c.oi_drop_pct,'%'),
      funding_extreme:tr('Фандинг ±')+value(c.funding_pct,'%'),
      oi_price_divergence:tr('Расхождение цены и OI'),
      top_trader_ratio:tr('Топ-трейдеры > ')+value(c.top_trader_pct,'%')
    })[c.event]||tr('Деривативы');
    if(c.kind==='technical')return ({
      rsi_divergence:tr('Дивергенция RSI · ')+value(c.rsi_extreme),
      rsi_zone:tr('Зона RSI · ')+value(c.rsi_extreme),
      squeeze:'TTM Squeeze · '+value(c.squeeze_bars,tr(' св.')),
      ema_position:({'above':tr('Цена выше '),'below':tr('Цена ниже '),'retest':tr('Ретест ')}[c.ema_position]||'')+'EMA '+value(c.ema)
    })[c.event]||tr('Индикаторы');
    return tr('Условие');
  }
  let requestId=0;
  const base=window.location.hostname.includes('github.io')?'https://157.228.127.251.nip.io':'';
  async function request(path,method='GET',body){
    const headers={'X-Telegram-Init-Data':window.Telegram?.WebApp?.initData||''};
    if(body!==undefined)headers['Content-Type']='application/json';
    const response=await fetch(base+'/api/builder'+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})});
    if(!response.ok){const error=new Error('HTTP '+response.status);error.status=response.status;throw error;}
    return response.json();
  }
  function edit(record){
    const editor=!record||record.strategy.version===3?window.scannyBuilderEditorV30:window.scannyBuilderEditor;
    editor.open({strategy:record?.strategy,onCheck:async strategy=>request('/v30/availability','POST',strategy),onSave:async strategy=>{
      await request(record?'/strategies/'+record.id:'/strategies',record?'PUT':'POST',strategy);
      await load();
    }});
  }
  function select(showBuilder) {
    if(showBuilder)window.comboV3?.closeSheet();
    modules.hidden=showBuilder; builder.hidden=!showBuilder;
    moduleTab.setAttribute('aria-selected',String(!showBuilder));
    builderTab.setAttribute('aria-selected',String(showBuilder));
    moduleTab.tabIndex=showBuilder?-1:0; builderTab.tabIndex=showBuilder?0:-1;
  }
  function item(record) {
    const card=document.createElement('article');card.className='builder-item';card.classList.toggle('is-enabled',record.strategy.enabled===true);
    const name=document.createElement('h4');name.textContent=record.strategy.name;card.append(name);
    const details=document.createElement('p');
    const isV30=record.strategy.version===3;
    const minutes=record.strategy.cooldown_minutes;
    const cooldown=Number.isInteger(minutes)&&minutes>0
      ? [Math.floor(minutes/60)?Math.floor(minutes/60)+tr(' ч'):'',minutes%60?minutes%60+tr(' мин'):''].filter(Boolean).join(' ')
      : '—';
    details.textContent=record.strategy.scope.exchanges.map(x=>x.toUpperCase()).join(' · ')+' / '+(isV30?record.strategy.timeframes.join(', '):record.strategy.trigger.timeframe)+tr(' · Кулдаун: ')+cooldown;
    card.append(details);
    const tags=document.createElement('div');tags.className='builder-condition-tags';
    const context=record.strategy.context;
    const labels=[];
    if(context){
      const timeframe=context.timeframe.toUpperCase();
      if(context.kind==='level')labels.push(tr('Уровень ≥ ')+context.min_score+' · '+timeframe);
      else if(context.kind==='squeeze')labels.push(tr('Сжатие · ')+timeframe);
      else labels.push(tr('Цена ')+(context.side==='above'?tr('выше '):tr('ниже '))+context.kind.toUpperCase()+' · '+timeframe);
    }
    if(isV30){
      for(const [index,step] of [record.strategy.first,record.strategy.second].entries()){
        if(!step)continue;if(index)labels.push('→');
        for(const group of step.groups)labels.push(group.any_of.map(conditionLabelV30).join(tr(' или ')));
      }
    }else{
      const trigger=record.strategy.trigger;
      labels.push((tr(triggerNames[trigger.kind]||tr('Сигнал')))+(trigger.divergence?' ≥ '+trigger.divergence.quorum:'')+' · '+trigger.timeframe.toUpperCase());
      (record.strategy.conditions||[]).forEach(c=>labels.push(conditionLabel(c)));
    }
    labels.forEach((label,index)=>{
      if(index && label!=='→' && labels[index-1]!=='→'){
        const separator=document.createElement('span');separator.className='builder-separator';separator.textContent='+';separator.setAttribute('aria-hidden','true');tags.append(separator);
      }
      const tag=document.createElement('span');tag.textContent=label;
      if(label==='→'){tag.className='builder-separator';tag.setAttribute('aria-label',tr('Затем'));}
      tags.append(tag);
    });
    card.append(tags);
    const state=document.createElement('p');state.className='builder-warning';
    state.textContent=record.execution_available?tr('Сохранена'):tr('Сохранена · исполнение пока недоступно');card.append(state);
    const unavailable=record.availability?.unavailable;
    if(unavailable && Object.keys(unavailable).length){
      const eligible=new Set(record.availability?.eligible_exchanges||[]);
      for(const [partial,title] of [[false,tr('Недоступно для связки')],[true,tr('Недоступные альтернативы')]]){
        const entries=Object.entries(unavailable).filter(([exchange])=>eligible.has(exchange)===partial);
        if(!entries.length)continue;
        const note=document.createElement('p');note.className='builder-warning';
        note.textContent=title+': '+entries.map(([exchange,conditions])=>exchange.toUpperCase()+' — '+Object.keys(conditions).map(key=>tr(dataNames[key]||tr('необходимые данные'))).join(', ')).join('; ')+'.';
        card.append(note);
      }
    }
    if(record.availability?.limitations?.bingx){
      const note=document.createElement('p');note.className='builder-warning';
      note.textContent=tr('BingX: если нижняя граница оборота не подтверждает порог, сигнал пропускается.');card.append(note);
    }
    const exactOnly=Object.entries(record.availability?.limitations||{})
      .filter(([,conditions])=>Object.values(conditions||{}).includes('same_candle_only'))
      .map(([exchange])=>exchange.toUpperCase());
    if(exactOnly.length){
      const note=document.createElement('p');note.className='builder-warning';
      note.textContent=exactOnly.join(', ')+tr(': сигнал пропускается, если точный оборот свечи недоступен.');card.append(note);
    }
    const actions=document.createElement('div');actions.className='builder-item-actions';
    const editButton=document.createElement('button');editButton.type='button';editButton.textContent=tr('Редактировать');editButton.addEventListener('click',()=>edit(record));actions.append(editButton);card.append(actions);
    const message=document.createElement('p');message.setAttribute('role','status');card.append(message);
    const share=document.createElement('button');share.type='button';share.textContent=tr('Поделиться');share.addEventListener('click',async()=>{
      share.disabled=true;message.textContent='';
      try{const result=await request('/strategies/'+record.id+'/share','POST');if(!/^SCAN-[0-9A-F]{16}$/.test(result.code))throw new Error('Invalid code');message.className='builder-share-code';message.textContent=tr('Код: ')+result.code;const link=document.createElement('a');link.href='https://t.me/scanny_screener_bot?start=combo_'+result.code;link.textContent=tr('Ссылка на связку');link.target='_blank';link.rel='noopener noreferrer';message.append(document.createElement('br'),link);}
      catch(_){message.className='builder-warning';message.textContent=tr('Не удалось получить код. Попробуйте ещё раз.');}finally{share.disabled=false;}
    });actions.append(share);
    const remove=document.createElement('button');remove.type='button';remove.textContent=tr('Удалить');remove.addEventListener('click',async()=>{
      if(!window.confirm(tr('Удалить связку «')+record.strategy.name+'»?'))return;
      remove.disabled=true;message.textContent='';
      try{await request('/strategies/'+record.id,'DELETE');await load();}
      catch(_){message.className='builder-warning';message.textContent=tr('Не удалось удалить связку. Попробуйте ещё раз.');}finally{remove.disabled=false;}
    });actions.append(remove);
    const toggleLabel=document.createElement('label');toggleLabel.className='builder-enabled';
    const unsupported=Array.isArray(record.availability?.eligible_exchanges)&&record.availability.eligible_exchanges.length===0;
    const disabled=()=>!record.strategy.enabled&&(!record.execution_available||unsupported);
    const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=record.strategy.enabled;toggle.disabled=disabled();
    toggle.addEventListener('change',async()=>{
      const desired=toggle.checked;toggle.disabled=true;message.textContent='';
      try{await request('/strategies/'+record.id,'PUT',{...record.strategy,enabled:desired});record.strategy.enabled=desired;card.classList.toggle('is-enabled',desired);}
      catch(_){toggle.checked=!desired;message.className='builder-warning';message.textContent=tr('Не удалось изменить состояние связки.');}
      finally{toggle.disabled=disabled();}
    });
    const toggleText=document.createElement('span');toggleText.textContent=tr('Сигналы по связке');toggleLabel.append(toggle,toggleText);card.append(toggleLabel);
    return card;
  }
  function renderPresets(){
    presets.replaceChildren();
    const definitions=[
      [tr('Ретест + RSI'),strategy=>{strategy.first.groups=[{any_of:[{kind:'retest'}]},{any_of:[{kind:'technical',event:'rsi_zone'}]}];}],
      [tr('Пробой + объём'),strategy=>{strategy.first.groups=[{any_of:[{kind:'level',event:'breakout'}]},{any_of:[{kind:'volume',event:'spike'}]}];}],
      [tr('Свип → ретест'),strategy=>{strategy.mode='sequence';strategy.first.groups=[{any_of:[{kind:'volume',event:'sweep'}]}];strategy.second={groups:[{any_of:[{kind:'retest'}]}]};strategy.min_wait=2;strategy.max_wait=8;}],
      [tr('Уровень + RSI'),strategy=>{strategy.first.groups=[{any_of:[{kind:'level',event:'approach'}]},{any_of:[{kind:'technical',event:'rsi_divergence'}]}];}],
    ];
    definitions.forEach(([name,configure])=>{
      const button=document.createElement('button');button.type='button';button.textContent=name;
      button.addEventListener('click',async()=>{
        button.disabled=true;toolsError.textContent='';const strategy=window.scannyBuilderEditorV30.createDefault();strategy.name=name;configure(strategy);
        try{await request('/strategies','POST',strategy);await load();}catch(_){toolsError.textContent=tr('Не удалось добавить шаблон. Попробуйте ещё раз.');}finally{button.disabled=false;}
      });presets.append(button);
    });
  }
  async function load() {
    const id=++requestId;status.hidden=false;status.textContent=tr('Проверяем доступ…');retry.hidden=true;create.hidden=true;tools.hidden=true;list.replaceChildren();count.textContent='';
    try {
      const data=await request('/strategies');
      if(id!==requestId)return;
      if(!Array.isArray(data.strategies))throw new Error('Invalid response');
      count.textContent=data.strategies.length+' / 15';
      create.hidden=data.strategies.length>=15;
      tools.hidden=false;importButton.disabled=data.strategies.length>=15;renderPresets();
      if(data.strategies.length>=15)presets.replaceChildren();
      if(data.strategies.length) {
        status.textContent=data.execution_available?'':tr('Исполнение связок пока недоступно.');
        status.hidden=!!data.execution_available;
        data.strategies.forEach(record=>list.append(item(record)));
      } else status.textContent=data.execution_available?tr('Сохранённых связок пока нет.'):tr('Сохранённых связок пока нет. Исполнение связок ещё не подключено.');
    } catch (error) {
      if(id!==requestId)return;
      if(error.status===403){status.textContent=tr('Конструктор доступен с активным тарифом Pro.');return;}
      status.textContent=tr('Не удалось загрузить конструктор. Попробуйте ещё раз.');retry.hidden=false;
    }
  }
  moduleTab.addEventListener('click',()=>select(false));
  builderTab.addEventListener('click',async()=>{
    if(!builder.hidden)return;
    if(!(await resolveUnsavedChanges('builder')))return;
    select(true);load();
  });
  [moduleTab,builderTab].forEach(tab=>tab.addEventListener('keydown',event=>{
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
    event.preventDefault();(tab===moduleTab?builderTab:moduleTab).click();
  }));
  retry.addEventListener('click',load);
  create.addEventListener('click',()=>edit(null));
  importButton.addEventListener('click',async()=>{
    const value=code.value.trim().toUpperCase();toolsError.textContent='';
    if(!/^SCAN-[A-F0-9]{16}$/.test(value)){toolsError.textContent=tr('Проверьте код связки.');return;}
    importButton.disabled=true;
    try{await request('/import','POST',{code:value});code.value='';await load();}
    catch(_){toolsError.textContent=tr('Не удалось импортировать связку. Проверьте код и повторите.');importButton.disabled=false;}
  });
  window.scannyBuilder={showModules:()=>select(false),refreshLanguage:()=>{if(!builder.hidden)load();}};
})();

