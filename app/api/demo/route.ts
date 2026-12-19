import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { commercial } from '@/config/site';
export const runtime='nodejs';
let attempts:number[]=[];
const reply=(message:string,status:number)=>NextResponse.json({message},{status});
export async function POST(req:Request){
 if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS||process.env.DEMO_ENABLED!=='true')return reply('Invio online non ancora attivo. Contattaci via email o WhatsApp.',503);
 const origin=req.headers.get('origin');
 const allowedOrigins=[
  'https://www.maconmanager.com',
  'https://maconmanager.com',
  ...(process.env.DEMO_ALLOWED_ORIGINS||'').split(',').map(value=>value.trim()).filter(Boolean)
 ];
 if(!origin||!allowedOrigins.includes(origin))return reply('Origine non consentita.',403);
 if(!req.headers.get('content-type')?.includes('application/json'))return reply('Formato non valido.',415);
 const reader=req.body?.getReader();if(!reader)return reply('Richiesta non valida.',400);
 let size=0;const chunks:Uint8Array[]=[];try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16000){await reader.cancel();return reply('Richiesta troppo grande.',413);}chunks.push(value);}}catch{return reply('Richiesta non valida.',400);}
 let data:Record<string,unknown>;try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!data||typeof data!=='object'||Array.isArray(data))throw Error();}catch{return reply('Richiesta non valida.',400);}
 const field=(key:string,max:number)=>typeof data[key]==='string'?(data[key] as string).trim().slice(0,max):'';
 if(data.privacyRead!=='si')return reply('Leggi e conferma la presa visione della Privacy Policy.',400);
 if(field('website',200))return reply('Richiesta non valida.',400);
 const name=field('name',100),org=field('organization',150),email=field('email',254),phone=field('phone',40),competition=field('competition',50),teams=field('teams',10),message=field('message',3000);
 if(!name||!org||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||/[\r\n]/.test(email))return reply('Controlla nome, organizzazione ed email.',400);
 if(teams&&(!/^\d+$/.test(teams)||Number(teams)<2||Number(teams)>100000))return reply('Numero squadre non valido.',400);
 const now=Date.now();attempts=attempts.filter(t=>now-t<600000);if(attempts.length>=10)return reply('Troppe richieste. Riprova tra qualche minuto.',429);attempts.push(now);
 try{const port=Number(process.env.SMTP_PORT||587);const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:20000});await transport.sendMail({from:process.env.SMTP_FROM||process.env.SMTP_USER,to:commercial.email,replyTo:email,subject:'Nuova richiesta demo MaconManager',text:`Nome: ${name}\nOrganizzazione: ${org}\nEmail: ${email}\nTelefono: ${phone}\nCompetizione: ${competition}\nSquadre: ${teams}\nPersonalizzazione: ${field('custom',10)==='si'?'Sì':'No'}\n\n${message}`});return reply('Richiesta inviata.',200);}catch{return reply('Invio temporaneamente non disponibile. Contattaci via email o WhatsApp.',502);}
}
