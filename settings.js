// Choice indices are stable across sessions. Music and radar retain their existing keys.
const yes=['Não','Sim'], volumes=Array.from({length:11},(_,i)=>i*10+'%')
export const pages=[
 ['Áudio','Volume geral, música, motor e efeitos',[
  ['master','Volume geral',volumes,10,'Ajusta todos os sons do jogo.'],
  ['music','Música',['Desligada','Baixa','Média','Alta'],2,'O atalho M também alterna a música.'],
  ['engine','Motor',volumes,10,'Controla o som do seu motor durante a partida.'],
  ['effects','Efeitos',volumes,10,'Ajusta sons de armas e impactos.']]],
 ['Controles','Direção, gatilhos e vibração',[
  ['steer','Direção',['Suave','Padrão','Ágil'],1,'Muda a resposta do analógico perto do centro.'],
  ['wheel','Volante VR',['Preciso','Assistido','Curto'],1,'Giro para virar tudo no VR    66°   /   46°   /   32°.'],
  ['dead','Zona morta',['5%','12%','20%','30%'],1,'Ignora pequenos desvios do analógico.'],
  ['triggers','Metralhadora VR',['Direita','Esquerda'],0,'A outra arma usa o gatilho do lado oposto.'],
  ['haptic','Vibração VR',yes,1,'Vibra ao segurar o volante ou o manche.']]],
 ['Gráficos','Qualidade, sombras e retrovisores',[
  ['quality','Qualidade',['Automática','Alta','Média','Leve'],0,'Ajusta os detalhes e, fora do VR, a resolução.'],
  ['shadows','Sombras',['Padrão','Econômicas'],0,'O modo econômico atualiza sombras com menos frequência.'],
  ['mirrors','Retrovisores',['Automático','Alta','Média','Leve'],0,'Controla resolução e frequência dos reflexos.'],
  ['smoke','Fumaça da arena',yes,1,'Mostra a fumaça das fábricas e dos prédios.']]],
 ['Acessibilidade','Leitura dos avisos e minimapa',[
  ['contrast','Alto contraste',yes,0,'Reforça o contraste do painel na tela e dos menus.'],
  ['messages','Avisos na tela',['Normal','Longos','Estendidos'],0,'Mantém os avisos de itens por mais tempo na tela.'],
  ['radar','Minimapa VR',yes,1,'Um toque no analógico direito também alterna o mapa.'],
  ['size','Tamanho do mapa',['Padrão','Grande','Extra'],0,'Amplia o minimapa no modo VR.']]],
 ['Conforto VR','Vinheta, capotagem e visão traseira',[
  ['vignette','Vinheta',['Desligada','Leve','Média','Forte'],0,'Escurece as bordas em curvas, arrancadas e derrapagens.'],
  ['roll','Capotagem',['Normal','Protegida'],0,'Escurece as bordas quando o carro vira.'],
  ['rear','Visão traseira',['Direta','Suave'],0,'Suaviza a troca de visão com um breve escurecimento.']]]
]
const choices=pages.flatMap(p=>p[2])
const storageKey='cc-settings-v1'
export function preferences(storage){
 let saved={}
 try{saved=JSON.parse(storage.getItem(storageKey))||{}}catch{}
 const values={}
 for(const [id,,options,initial] of choices){
  const v=saved[id]
  values[id]=Number.isInteger(v)&&v>=0&&v<options.length?v:initial
 }
 let persisted=!!storage
 function save(){
  const {music,radar,...rest}=values
  try{storage.setItem(storageKey,JSON.stringify(rest));persisted=true}catch{persisted=false}
 }
 return {values,save,get persisted(){return persisted}}
}
export function steerAxis(value,prefs){
 const magnitude=Math.abs(value||0)
 if(magnitude<[.05,.12,.2,.3][prefs.dead])return 0
 return Math.sign(value)*Math.min(1,magnitude)**[1.55,1,.72][prefs.steer]
}

// Reuse the same canvas and hit targets for touch, controller and XR rays.
export function settingsPanel(prefs,apply){
 const data=prefs.values
 let page=-2,revision=0
 function go(index,focus=0){page=index;revision++;return focus}
 function back(){return page<0?go(-2):go(-1,page)}
 function change(row,dir=0){
  const [id,,options]=row
  if(options===volumes&&dir){
   data[id]=Math.max(0,Math.min(10,data[id]+dir))
  }else data[id]=(data[id]+(dir||1)+options.length)%options.length
  prefs.save();apply(id);revision++
 }
 function draw({rect,text,items,focus,navigate,gamepad}){
  const gold='#ffca32',ice='#91e7ff',dark='#081524',white='#ffffff'
  const title=page<0?'Configurações':pages[page][0]
  text(title,32,116,44,white,'Bar')
  text(page<0?'CROWN CRASH   /   PREFERÊNCIAS':'CONFIGURAÇÕES    /    0'+(page+1),34,152,17,ice)
  function row(y,h,label,fn,value='',desc='',adjust=null){
   const active=focus===items.length
   items.push({x:32,y,w:416,h,fn,adjust})
   const ink=active?dark:white,accent=active?'#182837':ice
   rect(32,y,416,h,active?gold:data.contrast?'#000913':'#20354a')
   if(!active)rect(32,y,4,h,data.contrast?white:'#3d647b')
   text(label,49,y+(desc?32:h*.62),22,ink,'Bar',value?210:343)
   if(desc)text(desc,49,y+56,16,accent,'Bar',346)
   if(value){
    rect(250,y+8,42,h-16,active?'#ffdc75':'#14283c')
    rect(398,y+8,42,h-16,active?'#ffdc75':'#14283c')
    text('−',263,y+h*.62,22,accent)
    text(value,300,y+h*.62,19,ink,'Bar',91)
    text('+',412,y+h*.62,22,accent)
   }else text('›',418,y+h*.64,29,accent)
  }
  if(page<0){
   pages.forEach(([name,desc],i)=>row(178+i*79,70,name,()=>navigate(go(i)),'',desc))
  }else{
   const fields=pages[page][2]
   fields.forEach((field,i)=>{
    const [id,name,options]=field
    const y=179+i*(fields.length===5?60:73)
    row(y,fields.length===5?55:64,name,()=>change(field),options[data[id]],'',d=>change(field,d))
    if(options===volumes||id==='music'){
     rect(49,y+50,181,4,'#0c1927')
     rect(49,y+50,181*data[id]/(options.length-1),4,focus===i?'#11657d':ice)
    }
   })
   const hint=fields[focus]?.[4]||'As mudanças são aplicadas ao selecionar.'
   text(hint,34,499,17,white,'Bar',412)
   row(523,54,'Restaurar esta categoria',()=>{
    for(const [id,,,initial] of fields){data[id]=initial;apply(id)}
    prefs.save();revision++
   })
  }
  row(601,58,page<0?'Menu inicial':'Voltar',()=>navigate(back()))
  text(gamepad?"↑↓  Navegar    ← →  Ajustar    A  OK    B  Voltar":prefs.persisted?'Salvo neste dispositivo':'Alterações válidas nesta sessão',34,696,17,ice)
 }
 return {draw,back,open:()=>go(-1),close:()=>go(-2),get active(){return page!==-2},get revision(){return revision}}
}
