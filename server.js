import express from 'express';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const STATIC_ALLOWLIST = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/studio.js', { file: 'studio.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
  ['/studio-video.html', { file: 'studio-video.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
  ['/studio.css', { file: 'studio.css', type: 'text/css; charset=utf-8', cache: 'no-cache' }],
  ['/assets/cards/winter_love.jpg', { file: 'public/assets/cards/winter_love.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' }],
  ['/assets/cards/wedding.jpg', { file: 'public/assets/cards/wedding.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' }],
  ['/assets/cards/starry_night.jpg', { file: 'public/assets/cards/starry_night.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' }],
  ['/assets/cards/sakura.jpg', { file: 'public/assets/cards/sakura.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' }],
  ['/assets/cards/beach.jpg', { file: 'public/assets/cards/beach.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' }],
]);

// Shared Gemini client (default v1 endpoint in @google/genai 3.x) for text & structured JSON
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
}) : null;

// Dedicated v1beta client for Gemini 3.8 TTS models
const audioAi = process.env.GEMINI_API_KEY ? new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
}) : null;
const hasAi = () => Boolean(process.env.GEMINI_API_KEY && ai);

const VOICE_CATALOG = [
  { id: 'female_warm', voice: 'Kore', gender: 'female', label: 'Эмэгтэй · Зөөлөн дулаан', styleHint: 'Warm, gentle, affectionate female voice' },
  { id: 'female_bright', voice: 'Zephyr', gender: 'female', label: 'Эмэгтэй · Цовоо гэрэлтэй', styleHint: 'Bright, cheerful, expressive young female voice' },
  { id: 'male_friendly', voice: 'Puck', gender: 'male', label: 'Эрэгтэй · Залуу найрсаг', styleHint: 'Warm, friendly, youthful male voice' },
  { id: 'male_calm', voice: 'Charon', gender: 'male', label: 'Эрэгтэй · Тайван гүн', styleHint: 'Calm, deep, sincere male voice' },
  { id: 'male_dramatic', voice: 'Fenrir', gender: 'male', label: 'Эрэгтэй · Хүчтэй өгүүлэгч', styleHint: 'Rich, resonant, cinematic dramatic male voice' },
  { id: 'narrator_female', voice: 'Kore', gender: 'narrator', label: 'Өгүүлэгч · Эмэгтэй уянгын', styleHint: 'Soft poetic female storyteller narrator, calm pacing' },
  { id: 'narrator_male', voice: 'Charon', gender: 'narrator', label: 'Өгүүлэгч · Эрэгтэй уянгын', styleHint: 'Gentle reflective male storyteller narrator, steady cinematic pacing' },
];

const EMOTION_CATALOG = [
  { id: 'romantic', label: 'Хайрласан', style: 'Tender, loving, softly smiling romantic tone' },
  { id: 'happy', label: 'Баяртай', style: 'Joyful, bright, genuinely happy and smiling' },
  { id: 'excited', label: 'Догдолсон', style: 'Excited, breathless, enthusiastic with lively energy' },
  { id: 'warm', label: 'Дулаахан', style: 'Warm, comforting, calm and heartfelt' },
  { id: 'playful', label: 'Тоглоомтой', style: 'Playful, teasing, lighthearted with a soft chuckle' },
  { id: 'shy', label: 'Ичимхий', style: 'Shy, hesitant, sweet and softly spoken' },
  { id: 'sad', label: 'Гунигтай', style: 'Emotional, tender, slightly sad and vulnerable' },
  { id: 'dramatic', label: 'Драматик', style: 'Deeply emotional, cinematic, paused dramatic delivery' },
  { id: 'whisper', label: 'Шивнээ', style: 'Intimate, gentle, soft whispered confession' },
  { id: 'neutral', label: 'Энгийн', style: 'Natural, clear, conversational tone' },
];

const ALLOWED_SCENES = new Set(['wedding', 'beach', 'night', 'sakura', 'garden', 'snow', 'city', 'purple', 'tree']);
const ALLOWED_POSES = new Set(['bench', 'proposal', 'hug', 'holding', 'dance', 'wave', 'titanic', 'gift', 'family', 'armsup']);
const ALLOWED_CAMERAS = new Set([
  'wide', 'closeupA', 'closeupB', 'overShoulder', 'orbit', 'lowHero', 'topRomantic', 'sideProfile', 'zoomIn'
]);

const VOICE_MAP = new Map(VOICE_CATALOG.map((v) => [v.id, v]));
const EMOTION_MAP = new Map(EMOTION_CATALOG.map((e) => [e.id, e]));

function ensureApiKey() { return true; } // API түлхүүр хэзээ ч шаардахгүй: байхгүй бол локал үүсгэнэ

function sendGeminiError(res, err, fallbackMsg) {
  let bodyMsg = '';
  if (err?.body) {
    try {
      const b = typeof err.body === 'string' ? JSON.parse(err.body) : err.body;
      const eObj = Array.isArray(b) ? b[0]?.error : b?.error;
      bodyMsg = eObj?.message || (typeof err.body === 'string' ? err.body.slice(0, 220) : '');
    } catch {
      bodyMsg = String(err.body).slice(0, 220);
    }
  }
  const raw = String(bodyMsg || err?.message || err || fallbackMsg);
  const status = Number(err?.status || err?.statusCode || 0);
  if (status === 401 || status === 403 || /PERMISSION_DENIED|API_KEY_INVALID|API key not valid/i.test(raw)) {
    return res.status(403).json({
      error: 'API түлхүүр буруу эсвэл зөвшөөрөлгүй байна. Settings > Secrets хэсгээ шалгана уу.',
      code: 'API_KEY_ERROR',
    });
  }
  if (status === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(raw)) {
    return res.status(429).json({
      error: 'Хүсэлтийн хязгаар түр хэтэрлээ. Хэсэг хүлээгээд дахин оролдоно уу эсвэл Settings > Secrets дээрх түлхүүрээ шалгана уу.',
      code: 'RATE_LIMIT',
    });
  }
  return res.status(500).json({
    error: fallbackMsg,
    detail: raw.slice(0, 260),
    code: 'AI_ERROR',
  });
}

function cleanStr(val, maxLen = 200) {
  return String(val ?? '').trim().slice(0, maxLen);
}

app.use(express.json({ limit: '2mb' }));

// Static allowlist (never exposes server.js, package.json, or .env)
app.get(Array.from(STATIC_ALLOWLIST.keys()), (req, res) => {
  const entry = STATIC_ALLOWLIST.get(req.path);
  if (!entry) return res.status(404).end();
  res.setHeader('Content-Type', entry.type);
  res.setHeader('Cache-Control', entry.cache || 'no-cache');
  return res.sendFile(path.join(__dirname, entry.file));
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: true, aiMode: hasAi() ? 'gemini' : 'local',
    ffmpeg: true,
  });
});

app.get('/api/voices', (_req, res) => {
  res.json({ voices: VOICE_CATALOG, emotions: EMOTION_CATALOG });
});


// ---------- Локал үүсгэгч (API түлхүүргүй үед) ----------
function hashStr(x){let h=0;for(const c of String(x))h=(h*31+c.charCodeAt(0))>>>0;return h;}
function pick(arr,seed,i){return arr[(seed+i*7)%arr.length];}
function localStories({topic,tone,name0,name1,count,avoidTitles}){
  const seed=hashStr(topic+name0+name1)+Math.floor(Math.random()*997);
  const scenes=['night','sakura','beach','garden','city','snow','tree','wedding','purple'];
  const poses=['holding','hug','bench','gift','dance','wave','proposal','family'];
  const place=['оддын дор','сакуран цэцгийн дор','далайн эрэг дээр','цэцэрлэгт','хотын гэрэл дунд','цасан дунд','гацуурын дэргэд','нар жаргах үед'];
  const titles=[
    `${name0}, ${name1} хоёрын анхны учрал`,`${topic} — зүрхний нууц`,`Дахин учирсан хоёр зүрх`,
    `Гэнэтийн бэлэг`,`Чиний инээмсэглэл`,`Тэр нэгэн орой`,`Хоёр хүний жижиг ертөнц`,`Амлалт`,
    `Санаандгүй танилцсан өдөр`,`Хайр эхэлсэн газар`];
  const hooks=[`${name0} санаандгүй нэгэнтэй мөргөлдөнө…`,`Нэгэн жижигхэн бэлэг бүхнийг өөрчилнө.`,`Тэд дахин таарахгүй гэж бодсон ч…`,`Бороо/цас тэднийг нэг дор хорогдуулна.`,`Нэгэн захиа нууцыг нээнэ.`];
  const endings=[`Тэд гараа хөтлөлцөн инээмсэглэнэ.`,`${name1} зүрх сэтгэлээ нээн хэлнэ.`,`Хоёр зүрх нэгэн хэмнэлээр цохилно.`,`Тэд хамтдаа шинэ эхлэлийг тэмдэглэнэ.`];
  const out=[];let i=0;
  while(out.length<count&&i<40){
    const title=pick(titles,seed,i);
    i++;
    if(avoidTitles.includes(title)||out.some(o=>o.title===title))continue;
    const pl=pick(place,seed,i+2);
    out.push({id:`story_${Date.now()}_${out.length}`,title,
      logline:`${topic}. ${name0}, ${name1} хоёр ${pl} учирч, жижигхэн мөчүүдээс том хайр өрнөнө. Уур амьсгал: ${tone}.`,
      mood:tone.split(',')[0]||'романтик',scene:pick(scenes,seed,i),suggestedPose:pick(poses,seed,i+3),
      hook:pick(hooks,seed,i+1),ending:pick(endings,seed,i+4)});
  }
  return out;
}
function localScript({topic,story,chars,lineCount,note}){
  const [a,b]=chars;const baseScene=ALLOWED_SCENES.has(story.scene)?story.scene:'night';
  const title=cleanStr(story.title,120)||'Хайрын түүх';
  const seq=[
    ['narrator','warm',`Энэ бол ${a.name}, ${b.name} хоёрын түүх. ${topic||title}`,'wide','holding'],
    ['char0','shy',`${b.name}, чи үнэхээр ирчихсэн үү? Би чамайг хүлээж байсан шүү.`,'closeupA','wave'],
    ['char1','happy',`Мэдээж, ${a.name}. Чамтай уулзах өдрийг би алгасаж чадахгүй.`,'closeupB','holding'],
    ['char0','playful','Чи үргэлж ингэж гоё үг хэлдэг үү?','overShoulder','bench'],
    ['char1','romantic','Зөвхөн чамд л. Чиний инээмсэглэл миний өдрийг гэрэлтүүлдэг.','closeupB','hug'],
    ['narrator','warm','Жижигхэн мөчүүд нийлээд том дурсамж болдог.','orbit','dance'],
    ['char0','excited','Өнөөдөр үнэхээр онцгой өдөр байна!','closeupA','armsup'],
    ['char1','shy',`Би чамд нэг зүйл өгмөөр байна, ${a.name}.`,'closeupB','gift'],
    ['char0','happy','Ваав, баярлалаа! Чи миний сэтгэлийг маш сайн мэддэг юм байна.','closeupA','gift'],
    ['char1','romantic','Би үргэлж чиний хажууд байхыг хүсдэг.','sideProfile','hug'],
    ['char0','romantic','Би ч бас. Хамтдаа байхад бүх зүйл сайхан.','closeupA','holding'],
    ['narrator','dramatic','Хайр гэдэг том үг биш, өдөр бүр сонгодог жижигхэн үйлдэл юм.','zoomIn','hug'],
    ['char1','happy','Тэгвэл өнөөдрөөс эхлээд өдөр бүр чамайг сонгоно.','closeupB','proposal'],
    ['char0','excited','Тийм ээ! Энэ бол бидний түүх.','wide','armsup'],
  ];
  if(note)seq.splice(2,0,['narrator','warm',note,'orbit','holding']);
  const lines=seq.slice(0,lineCount).map((x,idx)=>{
    const ch=x[0]==='char0'?a:x[0]==='char1'?b:null;
    return{id:`line_${Date.now()}_${idx}`,speakerId:x[0],speakerName:ch?ch.name:'Өгүүлэгч',gender:ch?ch.gender:'narrator',
      emotion:x[1],text:x[2],scene:baseScene,pose:x[4],cameraAngle:x[3],durationSec:Math.min(8,Math.max(2.6,x[2].length/14))};
  });
  return{title,summary:cleanStr(story.logline,320)||topic,defaultScene:baseScene,lines};
}

// ---------- Зоос / төлбөр / admin (data.json) ----------
import fsSync from 'node:fs';
const DATA_FILE=path.join(__dirname,'data.json');
const ADMIN_PIN=process.env.ADMIN_PIN||'1234';
const DEFAULT_PACKAGES=[
  {id:'p10',coins:10,price:2900,label:'Эхлэл'},
  {id:'p30',coins:30,price:7900,label:'Хамгийн их авдаг'},
  {id:'p100',coins:100,price:19900,label:'Хамгийн хэмнэлттэй'},
];
function loadData(){
  try{const d=JSON.parse(fsSync.readFileSync(DATA_FILE,'utf8'));
    return{packages:d.packages?.length?d.packages:DEFAULT_PACKAGES,orders:d.orders||[],users:d.users||{}};
  }catch{return{packages:DEFAULT_PACKAGES,orders:[],users:{}};}
}
function saveData(d){try{fsSync.writeFileSync(DATA_FILE,JSON.stringify(d,null,2));}catch(e){console.error('data save',e);}}
let DB=loadData();
const normPhone=p=>String(p||'').replace(/\D/g,'').slice(-8);
function userOf(phone,name){const k=normPhone(phone);if(!DB.users[k])DB.users[k]={phone:k,name:name||'',coins:0};if(name)DB.users[k].name=name;return DB.users[k];}
function requireAdmin(req,res){
  if(String(req.headers['x-admin-pin']||'')!==String(ADMIN_PIN)){res.status(401).json({error:'Admin PIN буруу байна.'});return false;}
  return true;
}
app.get('/api/packages',(_req,res)=>res.json({packages:DB.packages,costs:{stories:1,script:2,tts:3}}));
app.get('/api/balance',(req,res)=>{
  const phone=normPhone(req.query.phone);
  if(phone.length<8)return res.status(400).json({error:'Утасны дугаараа зөв оруулна уу.'});
  let u=DB.users[phone];
  if(!u){u={phone,name:'',coins:5};DB.users[phone]=u;saveData(DB);} // шинэ хэрэглэгчид 5 зоос үнэгүй
  res.json({phone,name:u.name||'',coins:u.coins||0});
});
app.post('/api/orders',(req,res)=>{
  const name=cleanStr(req.body?.name,60),phone=normPhone(req.body?.phone);
  const pkg=DB.packages.find(p=>p.id===req.body?.packageId);
  if(!name||phone.length<8||!pkg)return res.status(400).json({error:'Нэр, утас, багцаа бүрэн сонгоно уу.'});
  userOf(phone,name);
  const code='LS-'+String(100000+Math.floor(Math.random()*900000));
  const order={code,name,phone,packageId:pkg.id,coins:pkg.coins,amount:pkg.price,
    note:cleanStr(req.body?.note,200),status:'pending',createdAt:new Date().toISOString()};
  DB.orders.unshift(order);saveData(DB);
  res.json({order,instruction:`${pkg.price.toLocaleString()}₮ шилжүүлэхдээ гүйлгээний утга дээр ${code} гэж бичнэ үү. Admin баталгаажуулмагц ${pkg.coins} зоос орно.`});
});
app.post('/api/spend',(req,res)=>{
  const phone=normPhone(req.body?.phone);const amount=Math.max(0,Number(req.body?.amount)||0);
  if(phone.length<8)return res.status(400).json({error:'Эхлээд утасны дугаараа оруулж зоосоо шалгана уу.',code:'NO_PHONE'});
  const u=userOf(phone,req.body?.name);
  if(u.coins<amount)return res.status(402).json({error:`Зоос хүрэхгүй байна (${u.coins} байна, ${amount} хэрэгтэй). Зоос худалдаж аваарай.`,code:'NO_COINS',coins:u.coins});
  u.coins-=amount;saveData(DB);res.json({ok:true,coins:u.coins});
});
app.get('/api/admin/summary',(req,res)=>{
  if(!requireAdmin(req,res))return;
  const paid=DB.orders.filter(o=>o.status==='paid');
  res.json({totalSales:paid.reduce((s,o)=>s+o.amount,0),paidCount:paid.length,
    pendingCount:DB.orders.filter(o=>o.status==='pending').length,
    totalCoins:Object.values(DB.users).reduce((s,u)=>s+(u.coins||0),0),
    orders:DB.orders.slice(0,100),packages:DB.packages,
    users:Object.values(DB.users).slice(0,100)});
});
app.post('/api/admin/orders/:code/:action',(req,res)=>{
  if(!requireAdmin(req,res))return;
  const o=DB.orders.find(x=>x.code===req.params.code);
  if(!o)return res.status(404).json({error:'Захиалга олдсонгүй.'});
  if(req.params.action==='confirm'&&o.status!=='paid'){
    o.status='paid';o.paidAt=new Date().toISOString();userOf(o.phone,o.name).coins+=o.coins;
  }else if(req.params.action==='reject'&&o.status==='pending'){o.status='rejected';}
  saveData(DB);res.json({ok:true,order:o});
});
app.post('/api/admin/packages',(req,res)=>{
  if(!requireAdmin(req,res))return;
  const list=Array.isArray(req.body?.packages)?req.body.packages:[];
  for(const p of list){const cur=DB.packages.find(x=>x.id===p.id);
    if(cur){if(Number(p.price)>0)cur.price=Math.round(Number(p.price));if(Number(p.coins)>0)cur.coins=Math.round(Number(p.coins));}}
  saveData(DB);res.json({ok:true,packages:DB.packages});
});
app.post('/api/admin/grant',(req,res)=>{
  if(!requireAdmin(req,res))return;
  const u=userOf(req.body?.phone,req.body?.name);u.coins+=Math.round(Number(req.body?.coins)||0);saveData(DB);
  res.json({ok:true,user:u});
});

// 1. Story ideas from a user topic
app.post('/api/ai/stories', async (req, res) => {
  if (!ensureApiKey(res)) return;
  try {
    const topic = cleanStr(req.body?.topic, 300);
    if (!topic) {
      return res.status(400).json({ error: 'Эхлээд видеоны сэдвээ бичнэ үү.' });
    }
    const tone = cleanStr(req.body?.tone || 'романтик, дулаан', 80);
    const name0 = cleanStr(req.body?.names?.[0] || 'Сарнай', 30) || 'Сарнай';
    const name1 = cleanStr(req.body?.names?.[1] || 'Тэнгэр', 30) || 'Тэнгэр';
    const avoidTitles = Array.isArray(req.body?.avoidTitles)
      ? req.body.avoidTitles.slice(0, 12).map((t) => cleanStr(t, 80)).filter(Boolean)
      : [];
    const count = Math.min(5, Math.max(2, Number(req.body?.count) || 3));
    if (!hasAi()) return res.json({ stories: localStories({ topic, tone, name0, name1, count, avoidTitles }), mode: 'local' });

    const prompt = [
      `Сэдэв: "${topic}"`,
      `Уур амьсгал: ${tone}`,
      `Гол дүрүүд: ${name0} болон ${name1}`,
      `Нийт ${count} өөр, сонирхолтой, богино видеоны (30–60 секунд) түүхийн санааг байгалийн сайхан монгол хэлээр зохио.`,
      avoidTitles.length ? `Дараах өмнөх гарчгуудаас ӨӨР цоо шинэ санаа гарга: ${avoidTitles.join('; ')}` : '',
      `scene талбарт зөвхөн дараах утгуудын нэг байна: wedding, beach, night, sakura, garden, snow, city, purple, tree.`,
      `suggestedPose талбарт зөвхөн: bench, proposal, hug, holding, dance, wave, titanic, gift, family, armsup.`,
    ].filter(Boolean).join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Чи бол монгол хэлээр 3D хайрын түүх, богино киноны зохиол бичдэг чадварлаг найруулагч. Хариугаа зөвхөн цэвэр JSON хэлбэрээр өг. Бүх гарчиг, тайлбар, сэтгэл хөдлөл энгийн, дулаан, сонирхолтой монгол хэлээр байна.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            stories: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  logline: { type: 'string' },
                  mood: { type: 'string' },
                  scene: { type: 'string' },
                  suggestedPose: { type: 'string' },
                  hook: { type: 'string' },
                  ending: { type: 'string' },
                },
                required: ['title', 'logline', 'mood', 'scene', 'suggestedPose', 'hook', 'ending'],
              },
            },
          },
          required: ['stories'],
        },
      },
    });

    const parsed = JSON.parse(interaction.output_text?.trim() || '{"stories":[]}');
    const stories = (Array.isArray(parsed.stories) ? parsed.stories : []).slice(0, 5).map((s, idx) => ({
      id: `story_${Date.now()}_${idx}`,
      title: cleanStr(s.title, 100),
      logline: cleanStr(s.logline, 320),
      mood: cleanStr(s.mood, 60),
      scene: ALLOWED_SCENES.has(s.scene) ? s.scene : 'night',
      suggestedPose: ALLOWED_POSES.has(s.suggestedPose) ? s.suggestedPose : 'holding',
      hook: cleanStr(s.hook, 160),
      ending: cleanStr(s.ending, 160),
    }));

    return res.json({ stories });
  } catch (err) {
    const topic = cleanStr(req.body?.topic, 300);
    return res.json({ stories: localStories({ topic, tone: cleanStr(req.body?.tone || 'романтик, дулаан', 80),
      name0: cleanStr(req.body?.names?.[0] || 'Сарнай', 30), name1: cleanStr(req.body?.names?.[1] || 'Тэнгэр', 30),
      count: 3, avoidTitles: [] }), mode: 'local' });
  }
});

// 2. Full dialogue script with emotions, poses, camera angles & scene direction
app.post('/api/ai/script', async (req, res) => {
  if (!ensureApiKey(res)) return;
  try {
    const topic = cleanStr(req.body?.topic, 300);
    const story = req.body?.story || {};
    const storyTitle = cleanStr(story.title, 120);
    const storyLogline = cleanStr(story.logline, 400);
    const storyMood = cleanStr(story.mood || 'романтик', 80);
    const baseScene = ALLOWED_SCENES.has(story.scene) ? story.scene : 'night';
    const note = cleanStr(req.body?.regenerateNote, 240);
    const lineCount = Math.min(14, Math.max(4, Number(req.body?.lineCount) || 8));

    const chars = Array.isArray(req.body?.characters) && req.body.characters.length >= 2
      ? req.body.characters.slice(0, 2).map((c, i) => ({
          id: i === 0 ? 'char0' : 'char1',
          name: cleanStr(c.name || (i === 0 ? 'Сарнай' : 'Тэнгэр'), 30),
          gender: c.gender === 'male' ? 'male' : 'female',
        }))
      : [
          { id: 'char0', name: 'Сарнай', gender: 'female' },
          { id: 'char1', name: 'Тэнгэр', gender: 'male' },
        ];

    if (!hasAi()) return res.json({ ...localScript({ topic, story, chars, lineCount, note }), mode: 'local' });
    const prompt = [
      `Сэдэв: "${topic || storyTitle}"`,
      `Сонгосон түүх: "${storyTitle}" — ${storyLogline}`,
      `Уур амьсгал: ${storyMood}`,
      `Үндсэн орчин: ${baseScene}`,
      `Дүр 1 (char0): ${chars[0].name} (${chars[0].gender === 'female' ? 'эмэгтэй' : 'эрэгтэй'})`,
      `Дүр 2 (char1): ${chars[1].name} (${chars[1].gender === 'female' ? 'эмэгтэй' : 'эрэгтэй'})`,
      `Өгүүлэгч: narrator`,
      note ? `Нэмэлт засвар / хүсэлт: ${note}` : '',
      `Яг ${lineCount} мөр бүхий богино видеоны (TikTok/Reels) бүрэн яриа, өгүүлэмжийн скрипт бич.`,
      `Мөр бүрийг яг 1-2 богино, амьд, дуу оруулахад тохиромжтой монгол өгүүлбэрээр бич.`,
      `speakerId нь зөвхөн: "char0", "char1", "narrator".`,
      `emotion нь зөвхөн: romantic, happy, excited, warm, playful, shy, sad, dramatic, whisper, neutral.`,
      `scene нь зөвхөн: wedding, beach, night, sakura, garden, snow, city, purple, tree.`,
      `pose нь зөвхөн: bench, proposal, hug, holding, dance, wave, titanic, gift, family, armsup.`,
      `cameraAngle нь зөвхөн: wide, closeupA, closeupB, overShoulder, orbit, lowHero, topRomantic, sideProfile, zoomIn.`,
      `Өнцөг болон позыг мөр бүрд кино найруулгатай өөрчилж, төгсгөлд нь дулаахан сэтгэл хөдөлгөсөн мөр оруул.`,
    ].filter(Boolean).join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction:
        'Чи бол 3D богино хайрын киноны скрипт зохиолч ба дуу найруулагч. Хариугаа зөвхөн цэвэр JSON хэлбэрээр өг. Яриа бүр байгалийн, сэтгэлд хүрэх монгол хэлээр, хэт урт биш, дуу оруулахад тод сонсогдохоор байна.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            summary: { type: 'string' },
            defaultScene: { type: 'string' },
            lines: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  speakerId: { type: 'string' },
                  emotion: { type: 'string' },
                  text: { type: 'string' },
                  scene: { type: 'string' },
                  pose: { type: 'string' },
                  cameraAngle: { type: 'string' },
                  durationSec: { type: 'number' },
                },
                required: ['speakerId', 'emotion', 'text', 'scene', 'pose', 'cameraAngle', 'durationSec'],
              },
            },
          },
          required: ['title', 'summary', 'defaultScene', 'lines'],
        },
      },
    });

    const parsed = JSON.parse(interaction.output_text?.trim() || '{"lines":[]}');
    const charById = new Map([
      ['char0', chars[0]],
      ['char1', chars[1]],
    ]);

    const lines = (Array.isArray(parsed.lines) ? parsed.lines : []).slice(0, 16).map((ln, idx) => {
      const sp = ln.speakerId === 'char0' || ln.speakerId === 'char1' ? ln.speakerId : 'narrator';
      const emotion = EMOTION_MAP.has(ln.emotion) ? ln.emotion : 'warm';
      const ch = charById.get(sp);
      return {
        id: `line_${Date.now()}_${idx}`,
        speakerId: sp,
        speakerName: ch ? ch.name : 'Өгүүлэгч',
        gender: ch ? ch.gender : 'narrator',
        emotion,
        text: cleanStr(ln.text, 320),
        scene: ALLOWED_SCENES.has(ln.scene) ? ln.scene : baseScene,
        pose: ALLOWED_POSES.has(ln.pose) ? ln.pose : 'holding',
        cameraAngle: ALLOWED_CAMERAS.has(ln.cameraAngle) ? ln.cameraAngle : (idx === 0 ? 'wide' : sp === 'char0' ? 'closeupA' : sp === 'char1' ? 'closeupB' : 'orbit'),
        durationSec: Math.min(12, Math.max(2.2, Number(ln.durationSec) || 4.0)),
      };
    });

    return res.json({
      title: cleanStr(parsed.title || storyTitle, 120),
      summary: cleanStr(parsed.summary || storyLogline, 320),
      defaultScene: ALLOWED_SCENES.has(parsed.defaultScene) ? parsed.defaultScene : baseScene,
      lines,
    });
  } catch (err) {
    const story = req.body?.story || {};
    const chars = [{ name: cleanStr(req.body?.characters?.[0]?.name || 'Сарнай', 30), gender: req.body?.characters?.[0]?.gender === 'male' ? 'male' : 'female' },
      { name: cleanStr(req.body?.characters?.[1]?.name || 'Тэнгэр', 30), gender: req.body?.characters?.[1]?.gender === 'male' ? 'male' : 'female' }];
    return res.json({ ...localScript({ topic: cleanStr(req.body?.topic, 300), story, chars,
      lineCount: Math.min(14, Math.max(4, Number(req.body?.lineCount) || 8)), note: '' }), mode: 'local' });
  }
});

// 3. Expressive TTS audio generation (returns WAV base64)
app.post('/api/ai/tts', async (req, res) => {
  if (!ensureApiKey(res)) return;
  try {
    const text = cleanStr(req.body?.text, 500);
    if (!text) {
      return res.status(400).json({ error: 'Дуу оруулах текст хоосон байна.' });
    }
    const voiceId = cleanStr(req.body?.voiceId, 40);
    const voiceSpec = VOICE_MAP.get(voiceId) || VOICE_CATALOG[0];
    const emotionId = cleanStr(req.body?.emotion, 40);
    const emotionSpec = EMOTION_MAP.get(emotionId) || EMOTION_MAP.get('warm');
    const speakerName = cleanStr(req.body?.speakerName || 'Speaker', 32).replace(/[:\r\n]/g, ' ').trim() || 'Speaker';
    const style = `${voiceSpec.styleHint}. Emotion and delivery: ${emotionSpec.style}. Speak clearly and naturally in Mongolian.`;
    if (!hasAi()) return res.json({ fallback: 'browser', text, voiceId: voiceSpec.id, gender: voiceSpec.gender, emotion: emotionSpec.id });

    // Use flagship expressive gemini-3.8-flash-tts on v1beta for emotion & vocal nuance
    let interaction;
    try {
      interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-tts',
        input: [
          {
            type: 'text',
            text: `${speakerName}: ${text}`,
            annotations: [
              {
                type: 'speech_metadata',
                speaker: speakerName,
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: {
            speakers: [
              {
                speaker: speakerName,
                voice: voiceSpec.voice,
              },
            ],
          },
        },
        store: false,
      });
    } catch (primaryErr) {
      // Fall back to gemini-3.8-flash-lite-tts if flash-tts rejects speaker formatting
      const status = Number(primaryErr?.status || primaryErr?.statusCode || 0);
      if (status === 401 || status === 403 || status === 429) throw primaryErr;
      interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice: voiceSpec.voice }],
        },
        store: false,
      });
    }

    const audio = interaction?.output_audio;
    if (!audio?.data) {
      return res.status(502).json({ error: 'Дуу хоолойны өгөгдөл ирсэнгүй. Дахин оролдоно уу.' });
    }

    return res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
      voiceId: voiceSpec.id,
      voice: voiceSpec.voice,
      emotion: emotionSpec.id,
    });
  } catch (err) {
    return res.json({ fallback: 'browser', text: cleanStr(req.body?.text, 500), voiceId: cleanStr(req.body?.voiceId, 40), emotion: cleanStr(req.body?.emotion, 40) });
  }
});

// 4. Convert recorded WebM/video stream (with embedded mixed audio) to true H.264/AAC MP4
app.post(
  '/api/export/mp4',
  express.raw({ type: ['video/webm', 'video/mp4', 'application/octet-stream'], limit: '80mb' }),
  async (req, res) => {
    const buf = req.body;
    if (!Buffer.isBuffer(buf) || buf.length < 1024) {
      return res.status(400).json({ error: 'Видео өгөгдөл хоосон эсвэл хэт богино байна.' });
    }
    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    const inputExt = contentType.includes('mp4') ? '.mp4' : '.webm';

    let tmpDir = '';
    try {
      tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'love-mp4-'));
      const inPath = path.join(tmpDir, `input${inputExt}`);
      const outPath = path.join(tmpDir, 'output.mp4');
      await fs.writeFile(inPath, buf);

      await new Promise((resolve, reject) => {
        const args = [
          '-y',
          '-i', inPath,
          '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2',
          '-c:v', 'libx264',
          '-preset', 'veryfast',
          '-crf', '23',
          '-pix_fmt', 'yuv420p',
          '-c:a', 'aac',
          '-b:a', '128k',
          '-ar', '44100',
          '-movflags', '+faststart',
          '-shortest',
          outPath,
        ];
        const proc = spawn('ffmpeg', args, { shell: false });
        let stderr = '';
        const timer = setTimeout(() => {
          proc.kill('SIGKILL');
          reject(new Error('ffmpeg хугацаа хэтэрлээ.'));
        }, 120000);

        proc.stderr.on('data', (chunk) => {
          if (stderr.length < 4000) stderr += chunk.toString();
        });
        proc.on('error', (err) => {
          clearTimeout(timer);
          reject(err);
        });
        proc.on('close', (code) => {
          clearTimeout(timer);
          if (code === 0) resolve();
          else reject(new Error(`ffmpeg алдаа (${code}): ${stderr.slice(-300)}`));
        });
      });

      const mp4Buf = await fs.readFile(outPath);
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', 'attachment; filename="love-story-video.mp4"');
      res.setHeader('Content-Length', String(mp4Buf.length));
      return res.send(mp4Buf);
    } catch (err) {
      return res.status(500).json({
        error: 'MP4 хөрвүүлэхэд алдаа гарлаа.',
        detail: String(err?.message || err).slice(0, 240),
      });
    } finally {
      if (tmpDir) {
        await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
      }
    }
  }
);

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html') && !req.path.startsWith('/api/')) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
