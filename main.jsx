import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Wallet, Menu, X, ArrowDownToLine, ArrowUpFromLine, Gift, ShieldCheck, Sparkles, ChevronRight, Clock3} from 'lucide-react';
import './style.css';
import GameRoom from './GameRoom.jsx';

const games = [
  {name:'Neon Blackjack',type:'TABLE GAMES',tag:'PLAY DEMO',symbol:'♠',color:'violet',id:'blackjack'},
  {name:'Royal Roulette',type:'TABLE GAMES',tag:'PLAY DEMO',symbol:'◎',color:'pink',id:'roulette'},
  {name:'Cosmic Slots',type:'SLOTS',tag:'PLAY DEMO',symbol:'✦',color:'blue',id:'slots'},
  {name:'Diamond Poker',type:'CARD GAMES',tag:'PLAY DEMO',symbol:'♦',color:'gold',id:'poker'},
  {name:'Neon Fish Table',type:'ARCADE • FISH TABLE',tag:'NEW GAME',symbol:'🐠',color:'blue',id:'fish'},
  {name:'Neon Reflex',type:'SKILL CHALLENGE',tag:'NEW CHALLENGE',symbol:'⚡',color:'gold',id:'reflex'}
];
const STORE_KEY='neon-royale-coins-v1';
const EVENTS_KEY='neon-royale-events-v1';
const events=[{id:'reef-rush',name:'Reef Rush',type:'Fish arcade challenge',description:'Score as many fish-target points as you can in a practice session.',players:'Practice event',date:'Open practice'},{id:'lightning',name:'Lightning Reflex',type:'Reaction-time challenge',description:'Test your reaction speed in a timed skill challenge.',players:'Solo challenge',date:'Open practice'},{id:'royal-arcade',name:'Royal Arcade Cup',type:'Arcade leaderboard',description:'Play free arcade demos and track your personal best locally.',players:'Local scores only',date:'Open practice'}];
function loadWallet(){
  try { const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null'); if(saved&&Number.isFinite(saved.goldCoins)&&Number.isFinite(saved.redCoins)&&Array.isArray(saved.history)) return saved; } catch {}
  return {redCoins:0,goldCoins:1000,history:[]};
}
function App(){
 const [tab,setTab]=useState('Lobby'),[modal,setModal]=useState(''),[amount,setAmount]=useState('25'),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false),[selectedGame,setSelectedGame]=useState(null),[gameResult,setGameResult]=useState(''),[fishHits,setFishHits]=useState(0),[gameScore,setGameScore]=useState(0);
 const [wallet,setWallet]=useState(loadWallet);
 const [joinedEvents,setJoinedEvents]=useState(()=>{try{return JSON.parse(localStorage.getItem(EVENTS_KEY)||'[]')}catch{return []}});
 const balance=wallet.goldCoins;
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
 useEffect(()=>{try{localStorage.setItem(EVENTS_KEY,JSON.stringify(joinedEvents));}catch{}},[joinedEvents]);
 function joinEvent(id){if(joinedEvents.includes(id)){setNotice('You are already registered for this local practice event.');return;}setJoinedEvents(v=>[...v,id]);setNotice('Practice event saved on this device. Online multiplayer matchmaking is not connected.');}
 function transact(kind){
   const n=Number(amount);
   if(!Number.isSafeInteger(n)||n<=0||n>100000){setNotice('Enter an amount between $0.01 and $10,000.00.');return;}
   const cents=n, value=n;
   if(kind==='withdraw'&&cents>balance){setNotice('Insufficient demo credits.');return;}
   const nextBalance=balance+(kind==='deposit'?Math.round(value): -Math.round(value));
   const entry={id:Date.now(),kind,amount:Math.round(value),balance:nextBalance,createdAt:new Date().toISOString()};
   setWallet({...wallet,goldCoins:nextBalance,history:[entry,...wallet.history].slice(0,30)});
   setNotice(kind==='deposit'?`Added ${Math.round(value)} Gold Coins for free-play testing.`:`Removed ${Math.round(value)} Gold Coins from the demo wallet. No money moved.`);
   setModal('');
 }
 return <div className="app">
  <header><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div>
   <nav>{['Lobby','Tournaments','Leaderboard'].map(x=><button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</nav>
   <div className="head-actions"><button className="wallet" onClick={()=>setModal('wallet')}><Wallet size={17}/> Coin Wallet <b>{balance.toLocaleString()} GC</b></button><button className="profile" onClick={()=>setModal('account')}>Sign in</button></div>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  {menu&&<div className="mobile-nav">{['Lobby','Tournaments','Leaderboard'].map(x=><button key={x} onClick={()=>{setTab(x);setMenu(false)}}>{x}</button>)}</div>}
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> A NEW ERA OF ENTERTAINMENT</div><h1>PLAY THE<br/><em>EXTRAORDINARY.</em></h1><p>Step into a world of bold games, electric atmosphere, and royal-level experiences.</p><div className="hero-buttons"><button className="primary" onClick={()=>document.getElementById('games').scrollIntoView({behavior:'smooth'})}>EXPLORE GAMES <ChevronRight size={17}/></button><button className="secondary" onClick={()=>setModal('account')}>CREATE ACCOUNT</button></div><div className="trust"><ShieldCheck size={15}/> Demo experience <span>•</span> 18+ only</div></div><div className="hero-art"><div className="halo"></div><div className="card card-back">♛</div><div className="card card-front"><span>♛</span><b>ROYAL</b><small>YOUR MOMENT</small></div><div className="chip chip-one">NR</div><div className="chip chip-two">✦</div></div></section>
   <section className="stats"><div><strong>01</strong><span>ONE ROYAL DESTINATION</span></div><div><strong>∞</strong><span>ENTERTAINMENT POSSIBILITIES</span></div><div><strong>24/7</strong><span>YOUR LOBBY, ALWAYS OPEN</span></div></section>
   <section id="games" className="games-section"><div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR EXPERIENCE</div><h2>{tab==='Lobby'?'THE GAME LOUNGE':tab==='Tournaments'?'PRACTICE TOURNAMENTS':'PRACTICE LEADERBOARD'}</h2></div><button className="view-all" onClick={()=>setNotice('More experiences are being prepared.')}>VIEW ALL <ChevronRight size={16}/></button></div>
    <div className="games">{tab==='Tournaments'?events.map(event=><article key={event.id} className="game tournament-card"><div className="game-top"><span>{event.type}</span><label>{joinedEvents.includes(event.id)?'REGISTERED':'FREE PRACTICE'}</label></div><div className="game-symbol">🏆</div><h3>{event.name}</h3><p>{event.description}</p><div className="event-meta"><span>{event.players}</span><span>{event.date}</span></div><button onClick={()=>joinEvent(event.id)}>{joinedEvents.includes(event.id)?'REGISTERED':'JOIN PRACTICE'} <ChevronRight size={15}/></button></article>):tab==='Leaderboard'?<div className="leaderboard-panel"><div className="eyebrow">LOCAL DEMO BOARD</div><h3>Your practice profile</h3><p>Online rankings and multiplayer score syncing are not connected in this prototype. Your game results remain local to your device.</p><div className="leaderboard-empty">🏅 <span>Play a game to build your personal practice record.</span></div></div>:games.map(g=><article key={g.name} className={`game ${g.color}`}><div className="game-top"><span>{g.type}</span><label>{g.tag}</label></div><div className="game-symbol">{g.symbol}</div><h3>{g.name}</h3><p>Discover your next favorite experience.</p><button onClick={()=>openGame(g)}>EXPLORE <ChevronRight size={15}/></button></article>)}</div>
   </section>
   <section className="wallet-panel"><div><div className="eyebrow">YOUR ROYAL ACCOUNT</div><h2>COIN WALLET</h2><p>Gold Coins are entertainment-only credits. Red Coins are promotional points; redemption is unavailable until a compliant, approved program is in place.</p><div className="coin-balances"><div className="balance"><small>GOLD COINS · NON-REDEEMABLE</small><strong>{balance.toLocaleString()} GC</strong></div><div className="balance red-balance"><small>RED COINS · PROMOTIONAL</small><strong>{wallet.redCoins.toLocaleString()} RC</strong></div></div></div><div className="wallet-actions"><button onClick={()=>{setModal('deposit');setAmount('100')}}><ArrowDownToLine/> ADD TEST GOLD COINS</button><button onClick={()=>{setModal('withdraw');setAmount('10')}}><ArrowUpFromLine/> REMOVE TEST COINS</button><button onClick={()=>setModal('redeem')}><Gift/> REDEMPTION STATUS</button><button onClick={()=>setModal('wallet')}><Wallet/> COIN HISTORY</button></div></section>
   <section className="responsible"><ShieldCheck/><div><b>COIN MODEL — REDEMPTION NOT ENABLED</b><p>Gold Coins are non-purchasable test entertainment credits with no cash value. Red Coins are promotional points only in this prototype. No deposits, paid entries, prize awards, transfers, or cash-outs are enabled. Any future sweepstakes program requires independent legal review, official rules, free alternative entry, eligibility controls, and licensed/payment partner approvals where required.</p></div></section>
  </main>
  <footer><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div><span>© 2026 NEON ROYALE. ALL RIGHTS RESERVED.</span><span>18+ • PLAY RESPONSIBLY</span></footer>
  {notice&&<div className="toast" role="status" onClick={()=>setNotice('')}>{notice} <button aria-label="Dismiss">×</button></div>}
  {modal&&<div className="overlay" onClick={()=>setModal('')}><div className={modal==='game'?'modal game-modal':'modal'} onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}>×</button><div className="eyebrow">NEON ROYALE</div><h2>{modal==='game'?selectedGame?.name:modal==='deposit'?'ADD TEST GOLD COINS':modal==='withdraw'?'REMOVE TEST GOLD COINS':modal==='redeem'?'RED COIN REDEMPTION STATUS':modal==='wallet'?'COIN WALLET HISTORY':'ACCOUNT ACCESS'}</h2>
   {modal==='game'?<><GameRoom game={selectedGame}/><small className="fine">Free-play only. No wagering, cash value, prizes, deposits, or payouts.</small></>:modal==='account'?<><p>Secure registration and sign-in are not connected yet. No password is collected in this prototype.</p><button className="primary wide" onClick={()=>setModal('')}>CLOSE</button></>:modal==='redeem'?<><div className="coin-balances"><div className="balance red-balance"><small>RED COINS AVAILABLE</small><strong>{wallet.redCoins.toLocaleString()} RC</strong></div></div><p>Redemption requests are not being accepted or paid in this build. Red Coins have no guaranteed cash value here. This screen is informational only; it does not submit a request or create a balance payable to you.</p><div className="redemption-status"><ShieldCheck size={18}/><span><b>REDEMPTION DISABLED</b><small>Awaiting legal review, approved operator partnership, official rules, eligibility/AML controls, and payment-provider approval.</small></span></div><button className="secondary wide" onClick={()=>setModal('')}>CLOSE</button></>:modal==='wallet'?<><div className="coin-balances"><div className="balance"><small>GOLD COINS</small><strong>{balance.toLocaleString()} GC</strong></div><div className="balance red-balance"><small>RED COINS</small><strong>{wallet.redCoins.toLocaleString()} RC</strong></div></div><section className="google-pay-notice" aria-label="Google Pay availability"><div className="google-pay-heading"><b>G Pay</b><span>Google Pay</span><small>NOT AVAILABLE FOR U.S. CASINO DEPOSITS</small></div><p>Google Pay has not approved U.S. real-money gambling integrations. This option is disabled and cannot accept payments. We can revisit it only after Google and the licensed operator/payment processor approve this exact use.</p><a href="https://developers.google.com/pay-wallet/products/payments/pay-api/web/support/faq" target="_blank" rel="noreferrer">Google Pay gambling policy</a></section><div className="history"><h3><Clock3 size={15}/> RECENT ACTIVITY</h3>{wallet.history.length===0?<p>No wallet activity yet.</p>:wallet.history.map(item=><div className="history-row" key={item.id}><span>{item.kind==='deposit'?'Test Gold Coins added':'Test Gold Coins removed'}<small>{new Date(item.createdAt).toLocaleString()}</small></span><b>{item.kind==='deposit'?'+':'−'}{item.amount.toLocaleString()} GC</b></div>)}</div><button className="primary wide" onClick={()=>{setModal('deposit');setAmount('100')}}>ADD TEST GOLD COINS</button></>:<><p>{modal==='deposit'?'Add free test Gold Coins to explore the wallet.':'Remove test Gold Coins from this local demo wallet.'}</p><label className="field-label">GOLD COIN AMOUNT</label><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal"/><div className="amounts">{['100','250','500','1000'].map(v=><button key={v} onClick={()=>setAmount(v)}>{v} GC</button>)}</div><button className="primary wide" onClick={()=>transact(modal)}>{modal==='deposit'?'ADD TEST GOLD COINS':'REMOVE TEST GOLD COINS'}</button><small className="fine">Local test balances only. No payment, prize, transfer, or payout is processed.</small></>}
  </div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
