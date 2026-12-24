import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Gamepad2, Wallet, Trophy, CircleHelp, Menu, X, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, Sparkles, Coins, ChevronRight} from 'lucide-react';
import './style.css';

const games = [
  {name:'Neon Blackjack',type:'TABLE GAMES',tag:'POPULAR',symbol:'♠',color:'violet'},
  {name:'Royal Roulette',type:'TABLE GAMES',tag:'LIVE SOON',symbol:'◎',color:'pink'},
  {name:'Cosmic Slots',type:'SLOTS',tag:'NEW',symbol:'✦',color:'blue'},
  {name:'Diamond Poker',type:'CARD GAMES',tag:'COMING SOON',symbol:'♦',color:'gold'}
];
function App(){
 const [tab,setTab]=useState('Lobby'),[modal,setModal]=useState(''),[amount,setAmount]=useState('25'),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false);
 const [balance,setBalance]=useState(0);
 function request(type){
   const n=Number(amount);
   if(!Number.isFinite(n)||n<=0){setNotice('Enter a valid amount.');return;}
   setNotice(`${type} request prepared for $${n.toFixed(2)}. Payment processing is not connected in this demo.`);
   setModal('');
 }
 return <div className="app">
  <header><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div>
   <nav>{['Lobby','Promotions','VIP Club'].map(x=><button className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</nav>
   <div className="head-actions"><button className="wallet" onClick={()=>setModal('wallet')}><Wallet size={17}/> Wallet <b>${balance.toFixed(2)}</b></button><button className="profile" onClick={()=>setModal('account')}>Sign in</button></div>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  {menu&&<div className="mobile-nav">{['Lobby','Promotions','VIP Club'].map(x=><button onClick={()=>{setTab(x);setMenu(false)}}>{x}</button>)}</div>}
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> A NEW ERA OF ENTERTAINMENT</div><h1>PLAY THE<br/><em>EXTRAORDINARY.</em></h1><p>Step into a world of bold games, electric atmosphere, and royal-level experiences.</p><div className="hero-buttons"><button className="primary" onClick={()=>document.getElementById('games').scrollIntoView({behavior:'smooth'})}>EXPLORE GAMES <ChevronRight size={17}/></button><button className="secondary" onClick={()=>setModal('account')}>CREATE ACCOUNT</button></div><div className="trust"><ShieldCheck size={15}/> Secure account experience <span>•</span> 18+ only</div></div><div className="hero-art"><div className="halo"></div><div className="card card-back">♛</div><div className="card card-front"><span>♛</span><b>ROYAL</b><small>YOUR MOMENT</small></div><div className="chip chip-one">NR</div><div className="chip chip-two">✦</div></div></section>
   <section className="stats"><div><strong>01</strong><span>ONE ROYAL DESTINATION</span></div><div><strong>∞</strong><span>ENTERTAINMENT POSSIBILITIES</span></div><div><strong>24/7</strong><span>YOUR LOBBY, ALWAYS OPEN</span></div></section>
   <section id="games" className="games-section"><div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR EXPERIENCE</div><h2>{tab==='Lobby'?'THE GAME LOUNGE':tab.toUpperCase()}</h2></div><button className="view-all" onClick={()=>setNotice('More experiences are being prepared.')}>VIEW ALL <ChevronRight size={16}/></button></div>
    <div className="games">{games.map(g=><article className={`game ${g.color}`}><div className="game-top"><span>{g.type}</span><label>{g.tag}</label></div><div className="game-symbol">{g.symbol}</div><h3>{g.name}</h3><p>Discover your next favorite experience.</p><button onClick={()=>setNotice(`${g.name} is a preview experience and is not yet available for wagering.`)}>EXPLORE <ChevronRight size={15}/></button></article>)}</div>
   </section>
   <section className="wallet-panel"><div><div className="eyebrow">YOUR ROYAL ACCOUNT</div><h2>WALLET & PAYMENTS</h2><p>Deposit and withdrawal entry points are preserved. Connect a licensed payment provider and approved gaming operations before accepting real funds.</p></div><div className="wallet-actions"><button onClick={()=>setModal('deposit')}><ArrowDownToLine/> DEPOSIT</button><button onClick={()=>setModal('withdraw')}><ArrowUpFromLine/> WITHDRAW</button><button onClick={()=>setModal('wallet')}><Wallet/> WALLET DETAILS</button></div></section>
   <section className="responsible"><ShieldCheck/><div><b>PLAY RESPONSIBLY</b><p>Neon Royale is a prototype. No real-money deposits, withdrawals, prizes, or wagering are processed. Availability of real-money gaming depends on licensing, age/location controls, and approved payment services.</p></div></section>
  </main>
  <footer><div className="brand"><div className="logo">NR</div><div>NEON<span> ROYALE</span><small>THE NEXT LEVEL OF PLAY</small></div></div><span>© 2026 NEON ROYALE. ALL RIGHTS RESERVED.</span><span>18+ • PLAY RESPONSIBLY</span></footer>
  {notice&&<div className="toast" onClick={()=>setNotice('')}>{notice} <button>×</button></div>}
  {modal&&<div className="overlay" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}>×</button><div className="eyebrow">NEON ROYALE</div><h2>{modal==='deposit'?'DEPOSIT FUNDS':modal==='withdraw'?'WITHDRAW FUNDS':modal==='wallet'?'YOUR WALLET':'ACCOUNT ACCESS'}</h2>
   {modal==='account'?<><p>Account registration will be enabled after secure authentication and compliance services are configured.</p><input placeholder="Email address"/><input placeholder="Password" type="password"/><button className="primary wide" onClick={()=>{setModal('');setNotice('Authentication is not connected in this prototype.')}}>CONTINUE</button></>:modal==='wallet'?<><div className="balance"><small>DEMO BALANCE</small><strong>${balance.toFixed(2)}</strong></div><p>Your wallet is in demo mode. No funds are held or transferred.</p><button className="primary wide" onClick={()=>setModal('deposit')}>OPEN DEPOSIT</button></>:<><p>{modal==='deposit'?'Choose an amount to prepare a deposit request.':'Choose an amount to prepare a withdrawal request.'}</p><label className="field-label">AMOUNT (USD)</label><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal"/><div className="amounts">{['10','25','50','100'].map(v=><button onClick={()=>setAmount(v)}>${v}</button>)}</div><button className="primary wide" onClick={()=>request(modal==='deposit'?'Deposit':'Withdrawal')}>CONTINUE</button><small className="fine">Demo only — no payment will be taken or sent.</small></>}
  </div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);