import { BANK, BY_UNIT } from '../src/data/bank.js';
import { grade } from '../src/engine/grade.js';

console.log('total questions:', BANK.length);
const byType = BANK.reduce((a,q)=>{a[q.type]=(a[q.type]||0)+1;return a;},{});
console.log('by type:', byType);
console.log('by unit:', Object.fromEntries(Object.entries(BY_UNIT).map(([k,v])=>[k,v.length])));

// duplicate ids
const ids = BANK.map(q=>q.id);
const dup = ids.filter((x,i)=>ids.indexOf(x)!==i);
console.log('duplicate ids:', dup);

// structural validation
let errs=[];
for (const q of BANK){
  if(!q.id||!q.unit||!q.q||!q.type) errs.push(['missing field',q.id]);
  if(q.type==='mcq'){
    if(!Array.isArray(q.o)||q.o.length!==4) errs.push(['mcq needs 4 opts',q.id]);
    if(typeof q.c!=='number'||q.c<0||q.c>3) errs.push(['bad c',q.id]);
    if(!q.e) errs.push(['mcq no explanation',q.id]);
  }
  if(q.type==='numeric'){
    if(typeof q.a!=='number'||!isFinite(q.a)) errs.push(['bad numeric answer',q.id]);
  }
  if(q.type==='text'){
    if(!q.a||q.a.length<40) errs.push(['text answer short',q.id]);
    if(!Array.isArray(q.keys)||q.keys.length<3) errs.push(['text keys missing',q.id]);
  }
}
console.log('structural errors:', errs.length? errs : 'none');

// grading self-tests
const t=(name,got,want)=>console.log((JSON.stringify(got)===JSON.stringify(want)?'PASS':'FAIL')+' '+name+' got='+JSON.stringify(got));

// numeric parsing
t('sci e', grade({type:'numeric',a:250000,tol:0.03},'2.5e5').ok, true);
t('sci x10^', grade({type:'numeric',a:250000,tol:0.03},'2.5 x 10^5').ok, true);
t('plain', grade({type:'numeric',a:0.246,tol:0.03},'0.246').ok, true);
t('unichr mult', grade({type:'numeric',a:0.246,tol:0.03},'0.246').ok,true);
t('wrong', grade({type:'numeric',a:0.246,tol:0.03},'0.9').ok, false);
t('minus', grade({type:'numeric',a:-0.46,tol:0.05},'\u22120.46').ok, true);
t('thousand', grade({type:'numeric',a:3333,tol:0.03},'3.33×10³').ok , true);
t('fraction', grade({type:'numeric',a:0.5,tol:0.05},'1/2').ok, true);

// text checking with a realistic good answer
const q = BANK.find(x=>x.id==='bio-09');
const ans = `Primary structure: DNA is a polynucleotide of nucleotides joined by 3'-5' phosphodiester bonds; the sequence of bases is the primary structure. Secondary structure: Watson-Crick antiparallel double helix held by hydrogen bonds between complementary base pairs, A-T with 2 and G-C with 3 H-bonds; one turn every 3.4 nm with 10 base pairs.`;
const g = grade(q, ans);
console.log('text good answer ->', g.ok, g.score, `hits ${g.hits}/${g.total}`);

const bad = grade(q, 'DNA is a big molecule that stores genetic information and has two strands.');
console.log('text weak answer ->', bad.ok, bad.score);

// full sweep: correct answers grade as correct
let mcqFail=[]; let numFail=[];
for (const q of BANK){
  if(q.type==='mcq'){ if(!grade(q,q.c).ok) mcqFail.push(q.id); }
  if(q.type==='numeric'){ if(!grade(q,String(q.a)).ok) numFail.push(q.id); }
}
console.log('mcq self-grade failures:', mcqFail.length?mcqFail:'none');
console.log('numeric self-grade failures:', numFail.length?numFail:'none');
