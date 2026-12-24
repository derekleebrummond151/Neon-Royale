import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Wallet, Menu, X, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, Sparkles, ChevronRight, Clock3} from 'lucide-react';
import './style.css';

const games = [
  {name:'Neon Blackjack',type:'TABLE GAMES',tag:'POPULAR',symbol:'♠',color:'violet'},
  {name:'Royal Roulette',type:'TABLE GAMES',tag:'LIVE SOON',symbol:'◎',color:'pink'},
  {name:'Cosmic Slots',type:'SLOTS',tag:'NEW',symbol:'✦',color:'blue'},
  {name:'Diamond Poker',type:'CARD GAMES',tag:'COMING SOON',symbol:'♦',color:'gold'}
];
const STORE_KEY='neon-royale-demo-wallet-v1';
function loadWallet(){
  try { const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null'); if(saved&&Number.isFinite(saved.balance)&&Array.isArray(saved.history)) return saved; } catch {}
  return {balance:0,history:[]};
}
function App(){
 const [tab,setTab]=useState('Lobby'),[modal,setModal]=useState(''),[amount,setAmount]=useState('25'),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false);
 const [wallet,setWallet]=useState(loadWallet);
 const balance=wallet.balance;
 useEffect(()=>{try{localStorage.setItem(STORE_KEY,JSON.stringify(wallet));}catch{}},[wallet]);
 function transact(kind){
   const n=Number(amount);
   if(!Number.isFinite(n)||!Number.isSafeInteger(Math.round(n*100))||n<=0||n>10000){setNotice('Enter an amount between $0.01 and $10,000.00.');return;}
   const cents=Math.round(n*100), value=cents/100;
   if(kind==='withdraw'&&cents>Math.round(balance*100)){setNotice('Insufficient demo credits.');return;}
   const nextBalance=Math.round((balance+(kind==='deposit'?value:-value))*100)/100;
   const entry={id:Date.now(),kind,amount:value,balance:nextBalance,createdAt:new Date().toISOString()};
   setWallet({balance:nextBalance,history:[entry,...wallet.history].slice(0,30)});
   setNotice(kind==='deposit'?`Added $${value.toFixed(2)} in NON-REDEEMABLE demo credits.`:`Simulated a $${value.toFixed(2)} demo-credit withdrawal. No money was sent.`);
   setModal('');
 }
 return <div className="app">
  <header><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div>
   <nav>{['Lobby','Promotions','VIP Club'].map(x=><button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</nav>
   <div className="head-actions"><button className="wallet" onClick={()=>setModal('wallet')}><Wallet size={17}/> Demo Wallet <b>${balance.toFixed(2)}</b></button><button className="profile" onClick={()=>setModal('account')}>Sign in</button></div>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  {menu&&<div className="mobile-nav">{['Lobby','Promotions','VIP Club'].map(x=><button key={x} onClick={()=>{setTab(x);setMenu(false)}}>{x}</button>)}</div>}
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> A NEW ERA OF ENTERTAINMENT</div><h1>PLAY THE<br/><em>EXTRAORDINARY.</em></h1><p>Step into a world of bold games, electric atmosphere, and royal-level experiences.</p><div className="hero-buttons"><button className="primary" onClick={()=>document.getElementById('games').scrollIntoView({behavior:'smooth'})}>EXPLORE GAMES <ChevronRight size={17}/></button><button className="secondary" onClick={()=>setModal('account')}>CREATE ACCOUNT</button></div><div className="trust"><ShieldCheck size={15}/> Demo experience <span>•</span> 18+ only</div></div><div className="hero-art"><div className="halo"></div><div className="card card-back">♛</div><div className="card card-front"><span>♛</span><b>ROYAL</b><small>YOUR MOMENT</small></div><div className="chip chip-one">NR</div><div className="chip chip-two">✦</div></div></section>
   <section className="stats"><div><strong>01</strong><span>ONE ROYAL DESTINATION</span></div><div><strong>∞</strong><span>ENTERTAINMENT POSSIBILITIES</span></div><div><strong>24/7</strong><span>YOUR LOBBY, ALWAYS OPEN</span></div></section>
   <section id="games" className="games-section"><div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR EXPERIENCE</div><h2>{tab==='Lobby'?'THE GAME LOUNGE':tab.toUpperCase()}</h2></div><button className="view-all" onClick={()=>setNotice('More experiences are being prepared.')}>VIEW ALL <ChevronRight size={16}/></button></div>
    <div className="games">{games.map(g=><article key={g.name} className={`game ${g.color}`}><div className="game-top"><span>{g.type}</span><label>{g.tag}</label></div><div className="game-symbol">{g.symbol}</div><h3>{g.name}</h3><p>Discover your next favorite experience.</p><button onClick={()=>setNotice(`${g.name} is a preview experience and is not yet available for wagering.`)}>EXPLORE <ChevronRight size={15}/></button></article>)}</div>
   </section>
   <section className="wallet-panel"><div><div className="eyebrow">YOUR ROYAL ACCOUNT</div><h2>DEMO WALLET</h2><p>Try the wallet flow with non-redeemable demo credits. No payment details are collected, and no real funds move.</p><div className="balance"><small>NON-REDEEMABLE DEMO BALANCE</small><strong>${balance.toFixed(2)}</strong></div></div><div className="wallet-actions"><button onClick={()=>{setModal('deposit');setAmount('25')}}><ArrowDownToLine/> ADD DEMO CREDITS</button><button onClick={()=>{setModal('withdraw');setAmount('10')}}><ArrowUpFromLine/> SIMULATE WITHDRAWAL</button><button onClick={()=>setModal('wallet')}><Wallet/> WALLET HISTORY</button></div></section>
   <section className="responsible"><ShieldCheck/><div><b>DEMO MODE — NO REAL MONEY</b><p>Demo credits have no cash value and cannot be redeemed, transferred, or wagered for prizes. Live-money features remain disabled pending required gaming approvals, licensed-operator arrangements, and payment-provider underwriting.</p></div></section>
  </main>
  <footer><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div><span>© 2026 NEON ROYALE. ALL RIGHTS RESERVED.</span><span>18+ • PLAY RESPONSIBLY</span></footer>
  {notice&&<div className="toast" role="status" onClick={()=>setNotice('')}>{notice} <button aria-label="Dismiss">×</button></div>}
  {modal&&<div className="overlay" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}>×</button><div className="eyebrow">NEON ROYALE</div><h2>{modal==='deposit'?'ADD DEMO CREDITS':modal==='withdraw'?'SIMULATE WITHDRAWAL':modal==='wallet'?'DEMO WALLET HISTORY':'ACCOUNT ACCESS'}</h2>
   {modal==='account'?<><p>Secure registration and sign-in are not connected yet. No password is collected in this prototype.</p><button className="primary wide" onClick={()=>setModal('')}>CLOSE</button></>:modal==='wallet'?<><div className="balance"><small>NON-REDEEMABLE DEMO BALANCE</small><strong>${balance.toFixed(2)}</strong></div><section className="google-pay-notice" aria-label="Google Pay availability"><div className="google-pay-heading"><b>G Pay</b><span>Google Pay</span><small>NOT AVAILABLE FOR U.S. CASINO DEPOSITS</small></div><p>Google Pay has not approved U.S. real-money gambling integrations. This option is disabled and cannot accept payments. We can revisit it only after Google and the licensed operator/payment processor approve this exact use.</p><a href="https://developers.google.com/pay-wallet/products/payments/pay-api/web/support/faq" target="_blank" rel="noreferrer">Google Pay gambling policy</a></section><div className="history"><h3><Clock3 size={15}/> RECENT ACTIVITY</h3>{wallet.history.length===0?<p>No wallet activity yet.</p>:wallet.history.map(item=><div className="history-row" key={item.id}><span>{item.kind==='deposit'?'Demo credits added':'Demo withdrawal simulation'}<small>{new Date(item.createdAt).toLocaleString()}</small></span><b>{item.kind==='deposit'?'+':'−'}${item.amount.toFixed(2)}</b></div>)}</div><button className="primary wide" onClick={()=>{setModal('deposit');setAmount('25')}}>ADD DEMO CREDITS</button></>:<><p>{modal==='deposit'?'Add non-redeemable test credits to exercise the wallet.':'Simulate subtracting demo credits. No payout or transfer occurs.'}</p><label className="field-label">DEMO AMOUNT (USD DISPLAY)</label><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal"/><div className="amounts">{['10','25','50','100'].map(v=><button key={v} onClick={()=>setAmount(v)}>${v}</button>)}</div><button className="primary wide" onClick={()=>transact(modal)}>{modal==='deposit'?'ADD DEMO CREDITS':'SIMULATE WITHDRAWAL'}</button><small className="fine">No real payment is taken or sent. Demo credits have no cash value.</small></>}
  </div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
