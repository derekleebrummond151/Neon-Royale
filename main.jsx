import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Wallet, Menu, X, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, Sparkles, ChevronRight, Clock3} from 'lucide-react';
import './style.css';

const games = [
  {name:'Neon Blackjack',type:'TABLE GAMES',tag:'PLAY DEMO',symbol:'♠',color:'violet',id:'blackjack'},
  {name:'Royal Roulette',type:'TABLE GAMES',tag:'PLAY DEMO',symbol:'◎',color:'pink',id:'roulette'},
  {name:'Cosmic Slots',type:'SLOTS',tag:'PLAY DEMO',symbol:'✦',color:'blue',id:'slots'},
  {name:'Diamond Poker',type:'CARD GAMES',tag:'PLAY DEMO',symbol:'♦',color:'gold',id:'poker'},
  {name:'Neon Fish Table',type:'ARCADE • FISH TABLE',tag:'NEW GAME',symbol:'🐠',color:'blue',id:'fish'}
];
const STORE_KEY='neon-royale-demo-wallet-v1';
function loadWallet(){
  try { const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null'); if(saved&&Number.isFinite(saved.balance)&&Array.isArray(saved.history)) return saved; } catch {}
  return {balance:0,history:[]};
}
function App(){
 const [tab,setTab]=useState('Lobby'),[modal,setModal]=useState(''),[amount,setAmount]=useState('25'),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false),[selectedGame,setSelectedGame]=useState(null),[gameResult,setGameResult]=useState(''),[fishHits,setFishHits]=useState(0),[gameScore,setGameScore]=useState(0);
 const [wallet,setWallet]=useState(loadWallet);
 const balance=wallet.balance;
 const [fishTargets,setFishTargets]=useState(['🐠','🐡','🦀','🐟','🦑','🐠']);
 function openGame(game){setSelectedGame(game);setGameResult('');setFishHits(0);setGameScore(0);setModal('game');}
 function playDemo(){
  if(!selectedGame)return;
  const cards=['A♠','K♦','Q♣','J♥','10♠','9♦','8♣'];
  if(selectedGame.id==='slots'){const icons=['🍒','💎','7️⃣','⭐','🔔'];const spin=Array.from({length:3},()=>icons[Math.floor(Math.random()*icons.length)]);const win=spin.every(x=>x===spin[0]);setGameResult(spin.join('  ')+' — '+(win?'JACKPOT!':'Try another spin'));setGameScore(v=>v+(win?100:10));}
  else if(selectedGame.id==='roulette'){const n=Math.floor(Math.random()*37);setGameResult('Wheel result: '+n+' '+(n===0?'GREEN':([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n)?'RED':'BLACK')));setGameScore(v=>v+5);}
  else if(selectedGame.id==='blackjack'){const hand=Array.from({length:2},()=>cards[Math.floor(Math.random()*cards.length)]);setGameResult('Your demo hand: '+hand.join('  ')+' — draw again to practice.');setGameScore(v=>v+10);}
  else if(selectedGame.id==='poker'){const hand=Array.from({length:5},()=>cards[Math.floor(Math.random()*cards.length)]);setGameResult('Your five-card practice hand: '+hand.join('  '));setGameScore(v=>v+10);}
  else {const hit=Math.random()>.22;setFishHits(v=>v+(hit?1:0));setGameScore(v=>v+(hit?20:2));setFishTargets(old=>old.map(()=>['🐠','🐡','🦀','🐟','🦑','🐙'][Math.floor(Math.random()*6)]));setGameResult(hit?'Direct hit! You tagged a sea creature.':'Splash! Aim again.');}
 }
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
    <div className="games">{games.map(g=><article key={g.name} className={`game ${g.color}`}><div className="game-top"><span>{g.type}</span><label>{g.tag}</label></div><div className="game-symbol">{g.symbol}</div><h3>{g.name}</h3><p>Discover your next favorite experience.</p><button onClick={()=>openGame(g)}>EXPLORE <ChevronRight size={15}/></button></article>)}</div>
   </section>
   <section className="wallet-panel"><div><div className="eyebrow">YOUR ROYAL ACCOUNT</div><h2>DEMO WALLET</h2><p>Try the wallet flow with non-redeemable demo credits. No payment details are collected, and no real funds move.</p><div className="balance"><small>NON-REDEEMABLE DEMO BALANCE</small><strong>${balance.toFixed(2)}</strong></div></div><div className="wallet-actions"><button onClick={()=>{setModal('deposit');setAmount('25')}}><ArrowDownToLine/> ADD DEMO CREDITS</button><button onClick={()=>{setModal('withdraw');setAmount('10')}}><ArrowUpFromLine/> SIMULATE WITHDRAWAL</button><button onClick={()=>setModal('wallet')}><Wallet/> WALLET HISTORY</button></div></section>
   <section className="responsible"><ShieldCheck/><div><b>DEMO MODE — NO REAL MONEY</b><p>Demo credits have no cash value and cannot be redeemed, transferred, or wagered for prizes. Live-money features remain disabled pending required gaming approvals, licensed-operator arrangements, and payment-provider underwriting.</p></div></section>
  </main>
  <footer><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div><span>© 2026 NEON ROYALE. ALL RIGHTS RESERVED.</span><span>18+ • PLAY RESPONSIBLY</span></footer>
  {notice&&<div className="toast" role="status" onClick={()=>setNotice('')}>{notice} <button aria-label="Dismiss">×</button></div>}
  {modal&&<div className="overlay" onClick={()=>setModal('')}><div className={modal==='game'?'modal game-modal':'modal'} onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}>×</button><div className="eyebrow">NEON ROYALE</div><h2>{modal==='game'?selectedGame?.name:modal==='deposit'?'ADD DEMO CREDITS':modal==='withdraw'?'SIMULATE WITHDRAWAL':modal==='wallet'?'DEMO WALLET HISTORY':'ACCOUNT ACCESS'}</h2>
   {modal==='game'?<><div className="demo-game-stage">{selectedGame?.id==='fish'?<><div className="fish-ocean"><span className="fish-targets">{fishTargets.join('  ')}</span><span className="fish-bubbles">◦　•　◦　•　◦</span></div><p>Tap SHOOT to aim at the swimming sea creatures.</p><button className="primary wide" onClick={playDemo}>🎯 SHOOT</button><small className="fine">Hits: {fishHits} · Arcade score: {gameScore}</small></>:<><div className="game-symbol demo-symbol">{selectedGame?.symbol}</div><p>{selectedGame?.id==='slots'?'Spin the reels and see if the symbols match.':selectedGame?.id==='roulette'?'Spin a virtual wheel and reveal a random result.':selectedGame?.id==='blackjack'?'Draw a practice hand and learn the card flow.':'Draw a five-card practice hand.'}</p><button className="primary wide" onClick={playDemo}>{selectedGame?.id==='slots'?'SPIN REELS':selectedGame?.id==='roulette'?'SPIN WHEEL':selectedGame?.id==='blackjack'?'DEAL HAND':'DEAL FIVE CARDS'}</button></>}</div>{gameResult&&<div className="game-result" role="status">{gameResult}</div>}<div className="demo-score">PRACTICE SCORE <b>{gameScore}</b></div><small className="fine">Free-play demonstration only. No bets, prizes, cash value, or payouts.</small></>:modal==='account'?<><p>Secure registration and sign-in are not connected yet. No password is collected in this prototype.</p><button className="primary wide" onClick={()=>setModal('')}>CLOSE</button></>:modal==='wallet'?<><div className="balance"><small>NON-REDEEMABLE DEMO BALANCE</small><strong>${balance.toFixed(2)}</strong></div><section className="google-pay-notice" aria-label="Google Pay availability"><div className="google-pay-heading"><b>G Pay</b><span>Google Pay</span><small>NOT AVAILABLE FOR U.S. CASINO DEPOSITS</small></div><p>Google Pay has not approved U.S. real-money gambling integrations. This option is disabled and cannot accept payments. We can revisit it only after Google and the licensed operator/payment processor approve this exact use.</p><a href="https://developers.google.com/pay-wallet/products/payments/pay-api/web/support/faq" target="_blank" rel="noreferrer">Google Pay gambling policy</a></section><div className="history"><h3><Clock3 size={15}/> RECENT ACTIVITY</h3>{wallet.history.length===0?<p>No wallet activity yet.</p>:wallet.history.map(item=><div className="history-row" key={item.id}><span>{item.kind==='deposit'?'Demo credits added':'Demo withdrawal simulation'}<small>{new Date(item.createdAt).toLocaleString()}</small></span><b>{item.kind==='deposit'?'+':'−'}${item.amount.toFixed(2)}</b></div>)}</div><button className="primary wide" onClick={()=>{setModal('deposit');setAmount('25')}}>ADD DEMO CREDITS</button></>:<><p>{modal==='deposit'?'Add non-redeemable test credits to exercise the wallet.':'Simulate subtracting demo credits. No payout or transfer occurs.'}</p><label className="field-label">DEMO AMOUNT (USD DISPLAY)</label><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal"/><div className="amounts">{['10','25','50','100'].map(v=><button key={v} onClick={()=>setAmount(v)}>${v}</button>)}</div><button className="primary wide" onClick={()=>transact(modal)}>{modal==='deposit'?'ADD DEMO CREDITS':'SIMULATE WITHDRAWAL'}</button><small className="fine">No real payment is taken or sent. Demo credits have no cash value.</small></>}
  </div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
