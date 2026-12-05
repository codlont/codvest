document.addEventListener("DOMContentLoaded",()=> {
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
 if(menu&&nav) menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 const assetInfo={
  metals:{title:"Metals",text:"Explore precious metals and follow global markets for instruments such as gold and silver.",symbol:"Au",link:"markets.html#metals"},
  futures:{title:"Futures",text:"Discover futures markets and instruments linked to global commodities and financial benchmarks.",symbol:"F",link:"markets.html#futures"},
  indices:{title:"Indices",text:"Follow major market indices and explore the performance of selected global economies.",symbol:"IDX",link:"markets.html#indices"},
  shares:{title:"Shares",text:"Explore listed companies and follow market activity across recognised global businesses.",symbol:"S",link:"markets.html#shares"},
  energy:{title:"Energy",text:"Keep track of energy markets, including oil and natural gas, and follow key market developments.",symbol:"E",link:"markets.html#energy"},
  etfs:{title:"ETFs",text:"Discover exchange-traded funds and explore instruments designed to track baskets of assets.",symbol:"ETF",link:"markets.html#etfs"},
  crypto:{title:"Cryptocurrencies",text:"Explore digital asset markets and learn about the instruments available in this developing category.",symbol:"₿",link:"markets.html#crypto"}
 };
 document.querySelectorAll("[data-asset]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("[data-asset]").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
  const d=assetInfo[btn.dataset.asset];if(!d)return;
  const title=document.getElementById("assetTitle"),copy=document.getElementById("assetText"),link=document.getElementById("assetLink"),symbol=document.querySelector(".asset-art-symbol");
  if(title)title.textContent=d.title;if(copy)copy.textContent=d.text;if(link){link.innerHTML="Explore "+d.title+" <b>↗</b>";link.href=d.link;}if(symbol)symbol.textContent=d.symbol;
 }));
 document.querySelectorAll(".nav-item>a").forEach(a=>a.addEventListener("click",e=>{
  if(window.innerWidth<=720){const panel=a.nextElementSibling;if(panel&&panel.classList.contains("nav-panel")){e.preventDefault();panel.style.display=panel.style.display==="block"?"none":"block";}}
 }));
 const filterButtons=[...document.querySelectorAll("[data-filter]")],rows=[...document.querySelectorAll("[data-market-row]")],search=document.getElementById("marketSearch"),empty=document.getElementById("marketEmpty");
 let activeFilter="all";
 function filterMarkets(){const term=(search?.value||"").trim().toLowerCase();let visible=0;rows.forEach(row=>{const category=row.dataset.kind||"";const matchesCategory=activeFilter==="all"||category===activeFilter;const matchesText=!term||row.textContent.toLowerCase().includes(term);row.hidden=!(matchesCategory&&matchesText);if(!row.hidden)visible++;});if(empty)empty.hidden=visible!==0;}
 filterButtons.forEach(btn=>btn.addEventListener("click",()=>{filterButtons.forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter||"all";filterMarkets();}));
 if(search)search.addEventListener("input",filterMarkets);
 const amount=document.getElementById("amount"),units=document.getElementById("units");
 if(amount&&units)amount.addEventListener("input",()=>{const n=Number(amount.value);units.value=n>0?(n/96420).toFixed(6):"—";});
 const status=document.getElementById("orderStatus");
 ["buyOrder","sellOrder"].forEach(id=>{const b=document.getElementById(id);if(b)b.addEventListener("click",()=>{if(status)status.textContent=(id==="buyOrder"?"Buy":"Sell")+" order details prepared. No order has been transmitted to a market.";});});
});
