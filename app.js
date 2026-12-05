const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n);
const assets=[
  {symbol:'BTCUSDT',code:'BTC',name:'Bitcoin',mark:'₿'},
  {symbol:'ETHUSDT',code:'ETH',name:'Ethereum',mark:'◆'},
  {symbol:'BNBUSDT',code:'BNB',name:'BNB',mark:'◆'},
  {symbol:'SOLUSDT',code:'SOL',name:'Solana',mark:'◎'},
  {symbol:'XRPUSDT',code:'XRP',name:'XRP',mark:'✕'},
  {symbol:'ADAUSDT',code:'ADA',name:'Cardano',mark:'₳'}
];
async function loadCrypto(){
  const ticker=document.getElementById('cryptoTicker');
  try{
    const rows=await Promise.all(assets.map(async asset=>{
      const response=await fetch('https://api.binance.com/api/v3/ticker/24hr?symbol='+asset.symbol,{cache:'no-store'});
      if(!response.ok) throw new Error('Market feed unavailable');
      return {...asset,...await response.json()};
    }));
    if(ticker){
      const cards=rows.map(asset=>{
        const change=Number(asset.priceChangePercent),up=change>=0;
        const price='$'+fmt(Number(asset.lastPrice));
        return '<article class="ticker-item"><div class="ticker-card-top"><span class="coin-badge coin-'+asset.code.toLowerCase()+'">'+asset.mark+'</span><span class="ticker-name"><b>'+asset.code+' <i>/ USDT</i></b><small>'+asset.name+'</small></span><span class="ticker-live">LIVE</span></div><strong class="ticker-price">'+price+'</strong><div class="ticker-card-bottom"><span class="ticker-change '+(up?'is-up':'is-down')+'">'+(up?'▲':'▼')+' '+Math.abs(change).toFixed(2)+'%</span><svg class="ticker-spark '+(up?'is-up':'is-down')+'" viewBox="0 0 90 28" aria-hidden="true"><path d="'+(up?'M1 22 L12 18 L22 20 L34 11 L45 15 L57 7 L68 11 L79 4 L89 6':'M1 5 L12 9 L22 7 L34 16 L45 12 L57 20 L68 16 L79 24 L89 21')+'" /></svg></div></article>';
      }).join('');
      ticker.innerHTML=cards+cards;
      ticker.classList.add('ticker-ready');
    }
    for(const [id,symbol] of [['phoneBTC','BTCUSDT'],['phoneETH','ETHUSDT'],['phoneSOL','SOLUSDT']]){
      const el=document.getElementById(id),asset=rows.find(x=>x.symbol===symbol);
      if(el&&asset)el.textContent='$'+fmt(Number(asset.lastPrice));
    }
  }catch(error){
    if(ticker&&!ticker.classList.contains('ticker-ready'))ticker.innerHTML='<div class="ticker-error">Market prices are temporarily unavailable. Please refresh shortly.</div>';
  }
}
loadCrypto();
setInterval(loadCrypto,60000);
const menu=document.querySelector('.menu-toggle');
if(menu)menu.addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
function bindVideo(inputId,videoId,emptyId){
  const input=document.getElementById(inputId),video=document.getElementById(videoId),empty=document.getElementById(emptyId);
  if(!input||!video)return;
  let oldUrl;
  input.addEventListener('change',()=>{
    const file=input.files&&input.files[0];if(!file)return;
    if(!file.type.startsWith('video/')){alert('Please choose a video file.');return;}
    if(oldUrl)URL.revokeObjectURL(oldUrl);
    oldUrl=URL.createObjectURL(file);video.src=oldUrl;video.style.display='block';
    if(empty)empty.style.display='none';video.load();
  });
}
bindVideo('heroVideoFile','heroVideo','videoEmpty');
bindVideo('uploadVideoFile','uploadPreview','uploadEmpty');
