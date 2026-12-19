'use client';
import { useState } from 'react';
const stages = ['Formato','Incontri','Programmazione','Controllo'];
const teams = ['Real Napoli','Sporting Club','Olympique','City FC'];
const rounds = [[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
export default function WizardDemo(){
 const [step,setStep]=useState(0);
 const [fields,setFields]=useState(2);
 return <div className="mm-wizard-demo">
 <div className="mm-demo-top"><strong>Calendar Wizard</strong><small>SIMULAZIONE</small></div>
 <div className="mm-progress" aria-label={`Passaggio ${step+1} di 4`}>{stages.map((s,i)=><button type="button" key={s} onClick={()=>setStep(i)} aria-current={i===step?'step':undefined} className={i<=step?'active':''}><span>{i+1}</span>{s}</button>)}</div>
 <div className="mm-demo-content" key={step}>
 {step===0?<><h4>Girone unico · 4 squadre</h4><div className="mm-team-grid">{teams.map(t=><div key={t}>{t}</div>)}</div><p>6 incontri in 3 giornate.</p></>:step===1?<><h4>Accoppiamenti generati</h4>{rounds.map((r,i)=><div className="mm-match-row" key={i}><strong>G{i+1}</strong><span>{r.map(([a,b])=>`${teams[a]} – ${teams[b]}`).join(' / ')}</span></div>)}</>:step===2?<><h4>Configura la programmazione</h4><label className="mm-field-label">Campi disponibili <select value={fields} onChange={e=>setFields(Number(e.target.value))}><option value={1}>1 campo</option><option value={2}>2 campi</option></select></label><p>3 giornate · dalle 18:00 · slot di 60 minuti</p></>:<><h4>Anteprima calendario</h4>{rounds.map((r,i)=><div key={i} className="mm-match-row"><strong>G{i+1}</strong><div>{r.map(([a,b],j)=><div key={j}>{fields===1&&j===1?'19:00':'18:00'} · Campo {fields===2?j+1:1} · {teams[a]} – {teams[b]}</div>)}</div></div>)}</>}
 </div><button type="button" className="mm-button" onClick={()=>setStep(s=>(s+1)%4)}>{['Genera incontri','Configura calendario','Programma incontri','Ricomincia'][step]} →</button><small className="mm-demo-note">Esempio illustrativo, non collegato al gestionale.</small></div>
}
