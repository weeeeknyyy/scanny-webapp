/* The editor and runtime are staged separately; never imply that signals run. */
(() => {
  'use strict';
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
      case 'level_score':return 'Вес уровня ≥ '+c.minimum;
      case 'stochastic':return 'Stochastic '+c.minimum+'–'+c.maximum+tf;
      case 'rsi':return 'RSI '+c.minimum+'–'+c.maximum+tf;
      case 'funding':return 'Фандинг '+c.minimum+'–'+c.maximum+'%'+tf;
      case 'rsi_slope':return 'RSI '+(c.direction==='rising'?'растёт':'падает')+tf;
      case 'multi_divergence':return 'Дивергенция ≥ '+c.divergence.quorum+tf;
      case 'price_comparison':return 'Цена '+(c.side==='above'?'выше ':'ниже ')+c.indicator.toUpperCase()+tf;
      case 'adx':return 'ADX '+(c.side==='above'?'> ':'< ')+c.value+tf;
      case 'rvol':return 'RVOL ≥ '+c.minimum+'×'+tf;
      case 'turnover':return 'Оборот ≥ '+Number(c.minimum).toLocaleString('ru-RU')+' USDT'+tf;
      case 'candle_body':return 'Тело ≤ '+c.maximum_pct+'%'+tf;
      case 'oi_change':return 'OI '+c.minimum_pct+'–'+c.maximum_pct+'%'+tf;
      default:return 'Условие'+tf;
    }
  }
  function conditionLabelV30(c){
    const value=(n,suffix='')=>typeof n==='number'&&Number.isFinite(n)?String(n)+suffix:'—';
    const confluence=()=>Array.isArray(c.confluences)&&c.confluences.length
      ? ' · '+c.confluences.map(x=>({ema50:'EMA 50',ema200:'EMA 200',hvn:'HVN'}[x]||x)).join(', '):'';
    if(c.kind==='level')return ({approach:'Подход',breakout:'Пробой',daily_weekly_extreme:'Дневной / недельный экстремум'}[c.event]||'Уровень')+' ≥ '+value(c.min_score)+'/12'+confluence();
    if(c.kind==='retest')return 'Ретест · '+value(c.wait_bars,' св.')+confluence();
    if(c.kind==='volume'){
      if(c.event==='spike')return 'RVOL ≥ '+value(c.rvol,'×');
      if(c.event==='sweep')return 'Свип · '+value(c.lookback,' св.');
      return 'Объём у уровня · HVN';
    }
    if(c.kind==='futures')return ({
      oi_growth:'Рост OI ≥ '+value(c.oi_growth_pct,'%'),
      oi_drop:'Снижение OI ≤ '+value(c.oi_drop_pct,'%'),
      funding_extreme:'Фандинг ±'+value(c.funding_pct,'%'),
      oi_price_divergence:'Расхождение цены и OI',
      top_trader_ratio:'Топ-трейдеры > '+value(c.top_trader_pct,'%')
    })[c.event]||'Деривативы';
    if(c.kind==='technical')return ({
      rsi_divergence:'Дивергенция RSI · '+value(c.rsi_extreme),
      rsi_zone:'Зона RSI · '+value(c.rsi_extreme),
      squeeze:'TTM Squeeze · '+value(c.squeeze_bars,' св.'),
      ema_position:({'above':'Цена выше ','below':'Цена ниже ','retest':'Ретест '}[c.ema_position]||'')+'EMA '+value(c.ema)
    })[c.event]||'Индикаторы';
    return 'Условие';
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
      ? [Math.floor(minutes/60)?Math.floor(minutes/60)+' ч':'',minutes%60?minutes%60+' мин':''].filter(Boolean).join(' ')
      : '—';
    details.textContent=record.strategy.scope.exchanges.map(x=>x.toUpperCase()).join(' · ')+' / '+(isV30?record.strategy.timeframes.join(', '):record.strategy.trigger.timeframe)+' · Кулдаун: '+cooldown;
    card.append(details);
    const tags=document.createElement('div');tags.className='builder-condition-tags';
    const context=record.strategy.context;
    const labels=[];
    if(context){
      const timeframe=context.timeframe.toUpperCase();
      if(context.kind==='level')labels.push('Уровень ≥ '+context.min_score+' · '+timeframe);
      else if(context.kind==='squeeze')labels.push('Сжатие · '+timeframe);
      else labels.push('Цена '+(context.side==='above'?'выше ':'ниже ')+context.kind.toUpperCase()+' · '+timeframe);
    }
    if(isV30){
      for(const [index,step] of [record.strategy.first,record.strategy.second].entries()){
        if(!step)continue;if(index)labels.push('→');
        for(const group of step.groups)labels.push(group.any_of.map(conditionLabelV30).join(' или '));
      }
    }else{
      const trigger=record.strategy.trigger;
      labels.push((triggerNames[trigger.kind]||'Сигнал')+(trigger.divergence?' ≥ '+trigger.divergence.quorum:'')+' · '+trigger.timeframe.toUpperCase());
      (record.strategy.conditions||[]).forEach(c=>labels.push(conditionLabel(c)));
    }
    labels.forEach((label,index)=>{
      if(index && label!=='→' && labels[index-1]!=='→'){
        const separator=document.createElement('span');separator.className='builder-separator';separator.textContent='+';separator.setAttribute('aria-hidden','true');tags.append(separator);
      }
      const tag=document.createElement('span');tag.textContent=label;
      if(label==='→'){tag.className='builder-separator';tag.setAttribute('aria-label','Затем');}
      tags.append(tag);
    });
    card.append(tags);
    const state=document.createElement('p');state.className='builder-warning';
    state.textContent=record.execution_available?'Сохранена':'Сохранена · исполнение пока недоступно';card.append(state);
    const unavailable=record.availability?.unavailable;
    if(unavailable && Object.keys(unavailable).length){
      const eligible=new Set(record.availability?.eligible_exchanges||[]);
      for(const [partial,title] of [[false,'Недоступно для связки'],[true,'Недоступные альтернативы']]){
        const entries=Object.entries(unavailable).filter(([exchange])=>eligible.has(exchange)===partial);
        if(!entries.length)continue;
        const note=document.createElement('p');note.className='builder-warning';
        note.textContent=title+': '+entries.map(([exchange,conditions])=>exchange.toUpperCase()+' — '+Object.keys(conditions).map(key=>dataNames[key]||'необходимые данные').join(', ')).join('; ')+'.';
        card.append(note);
      }
    }
    if(record.availability?.limitations?.bingx){
      const note=document.createElement('p');note.className='builder-warning';
      note.textContent='BingX: если нижняя граница оборота не подтверждает порог, сигнал пропускается.';card.append(note);
    }
    const exactOnly=Object.entries(record.availability?.limitations||{})
      .filter(([,conditions])=>Object.values(conditions||{}).includes('same_candle_only'))
      .map(([exchange])=>exchange.toUpperCase());
    if(exactOnly.length){
      const note=document.createElement('p');note.className='builder-warning';
      note.textContent=exactOnly.join(', ')+': сигнал пропускается, если точный оборот свечи недоступен.';card.append(note);
    }
    const actions=document.createElement('div');actions.className='builder-item-actions';
    const editButton=document.createElement('button');editButton.type='button';editButton.textContent='Редактировать';editButton.addEventListener('click',()=>edit(record));actions.append(editButton);card.append(actions);
    const message=document.createElement('p');message.setAttribute('role','status');card.append(message);
    const share=document.createElement('button');share.type='button';share.textContent='Поделиться';share.addEventListener('click',async()=>{
      share.disabled=true;message.textContent='';
      try{const result=await request('/strategies/'+record.id+'/share','POST');if(!/^SCAN-[0-9A-F]{16}$/.test(result.code))throw new Error('Invalid code');message.className='builder-share-code';message.textContent='Код: '+result.code;const link=document.createElement('a');link.href='https://t.me/scanny_screener_bot?start=combo_'+result.code;link.textContent='Ссылка на связку';link.target='_blank';link.rel='noopener noreferrer';message.append(document.createElement('br'),link);}
      catch(_){message.className='builder-warning';message.textContent='Не удалось получить код. Попробуйте ещё раз.';}finally{share.disabled=false;}
    });actions.append(share);
    const remove=document.createElement('button');remove.type='button';remove.textContent='Удалить';remove.addEventListener('click',async()=>{
      if(!window.confirm('Удалить связку «'+record.strategy.name+'»?'))return;
      remove.disabled=true;message.textContent='';
      try{await request('/strategies/'+record.id,'DELETE');await load();}
      catch(_){message.className='builder-warning';message.textContent='Не удалось удалить связку. Попробуйте ещё раз.';}finally{remove.disabled=false;}
    });actions.append(remove);
    const toggleLabel=document.createElement('label');toggleLabel.className='builder-enabled';
    const unsupported=Array.isArray(record.availability?.eligible_exchanges)&&record.availability.eligible_exchanges.length===0;
    const disabled=()=>!record.strategy.enabled&&(!record.execution_available||unsupported);
    const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=record.strategy.enabled;toggle.disabled=disabled();
    toggle.addEventListener('change',async()=>{
      const desired=toggle.checked;toggle.disabled=true;message.textContent='';
      try{await request('/strategies/'+record.id,'PUT',{...record.strategy,enabled:desired});record.strategy.enabled=desired;card.classList.toggle('is-enabled',desired);}
      catch(_){toggle.checked=!desired;message.className='builder-warning';message.textContent='Не удалось изменить состояние связки.';}
      finally{toggle.disabled=disabled();}
    });
    const toggleText=document.createElement('span');toggleText.textContent='Сигналы по связке';toggleLabel.append(toggle,toggleText);card.append(toggleLabel);
    return card;
  }
  function renderPresets(){
    presets.replaceChildren();
    const definitions=[
      ['Ретест + RSI',strategy=>{strategy.first.groups=[{any_of:[{kind:'retest'}]},{any_of:[{kind:'technical',event:'rsi_zone'}]}];}],
      ['Пробой + объём',strategy=>{strategy.first.groups=[{any_of:[{kind:'level',event:'breakout'}]},{any_of:[{kind:'volume',event:'spike'}]}];}],
      ['Свип → ретест',strategy=>{strategy.mode='sequence';strategy.first.groups=[{any_of:[{kind:'volume',event:'sweep'}]}];strategy.second={groups:[{any_of:[{kind:'retest'}]}]};strategy.min_wait=2;strategy.max_wait=8;}],
      ['Уровень + RSI',strategy=>{strategy.first.groups=[{any_of:[{kind:'level',event:'approach'}]},{any_of:[{kind:'technical',event:'rsi_divergence'}]}];}],
    ];
    definitions.forEach(([name,configure])=>{
      const button=document.createElement('button');button.type='button';button.textContent=name;
      button.addEventListener('click',async()=>{
        button.disabled=true;toolsError.textContent='';const strategy=window.scannyBuilderEditorV30.createDefault();strategy.name=name;configure(strategy);
        try{await request('/strategies','POST',strategy);await load();}catch(_){toolsError.textContent='Не удалось добавить шаблон. Попробуйте ещё раз.';}finally{button.disabled=false;}
      });presets.append(button);
    });
  }
  async function load() {
    const id=++requestId;status.hidden=false;status.textContent='Проверяем доступ…';retry.hidden=true;create.hidden=true;tools.hidden=true;list.replaceChildren();count.textContent='';
    try {
      const data=await request('/strategies');
      if(id!==requestId)return;
      if(!Array.isArray(data.strategies))throw new Error('Invalid response');
      count.textContent=data.strategies.length+' / 15';
      create.hidden=data.strategies.length>=15;
      tools.hidden=false;importButton.disabled=data.strategies.length>=15;renderPresets();
      if(data.strategies.length>=15)presets.replaceChildren();
      if(data.strategies.length) {
        status.textContent=data.execution_available?'':'Исполнение связок пока недоступно.';
        status.hidden=!!data.execution_available;
        data.strategies.forEach(record=>list.append(item(record)));
      } else status.textContent=data.execution_available?'Сохранённых связок пока нет.':'Сохранённых связок пока нет. Исполнение связок ещё не подключено.';
    } catch (error) {
      if(id!==requestId)return;
      if(error.status===403){status.textContent='Конструктор доступен с активным тарифом Pro.';return;}
      status.textContent='Не удалось загрузить конструктор. Попробуйте ещё раз.';retry.hidden=false;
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
    if(!/^SCAN-[A-F0-9]{16}$/.test(value)){toolsError.textContent='Проверьте код связки.';return;}
    importButton.disabled=true;
    try{await request('/import','POST',{code:value});code.value='';await load();}
    catch(_){toolsError.textContent='Не удалось импортировать связку. Проверьте код и повторите.';importButton.disabled=false;}
  });
  window.scannyBuilder={showModules:()=>select(false)};
})();

