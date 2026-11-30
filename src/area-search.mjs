import {areas} from './regions.mjs';
import {prefectures,prefectureAreaId} from './prefectures.mjs';
import {countries,countryIdeas,worldAreaId} from './world.mjs';
const aliases={BD:'バングラ বাংলা বাংলাদেশ Bangla',ID:'Indonesia インドネシア',MY:'Malaysia Melayu',MM:'Myanmar Burma ビルマ မြန်မာ',LK:'Sri Lanka Ceylon ලංකාව ශ්‍රී ලංකා இலங்கை',PH:'Philippines Pilipinas'};
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().trim().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const index=[...countries.flatMap(c=>[{id:worldAreaId(c.code),name:c.ja,en:c.en,extra:[c.code,aliases[c.code]]},...countryIdeas(c.code).map(p=>({id:p.id,name:p.name,en:p.en,extra:[c.ja,c.en,aliases[c.code]]}))]),...prefectures.map(p=>({id:prefectureAreaId(p.id),name:p.name,en:p.en,extra:[p.id]})),...areas.map(a=>({id:a.id,name:a.name,en:a.en,extra:[a.prefecture,a.ko,a.zhCN,a.zhTW]}))];
let remoteNames=new Map();
export function setCatalogRegions(items){remoteNames=new Map(items.filter(x=>typeof x.external_id==='string'&&typeof x.name==='string').map(x=>[x.external_id,x.name]));}
export function searchDestinations(query,limit=30){const q=norm(query);if(!q)return [];return index.map(x=>{const names=[x.name,x.en,...x.extra,remoteNames.get(x.id)].filter(Boolean).map(norm);return {x,score:names.some(n=>n===q)?0:names.some(n=>n.startsWith(q))?1:names.some(n=>n.includes(q))?2:99};}).filter(r=>r.score<99).sort((a,b)=>a.score-b.score).slice(0,limit).map(({x})=>({id:x.id,name:x.name,en:x.en}));}
