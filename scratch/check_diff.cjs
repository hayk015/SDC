const fs = require('fs');

const tsData = fs.readFileSync('d:/projects/SDC/src/data/teamData.ts', 'utf8');
const jsData = fs.readFileSync('d:/projects/SDC/scratch/script_copy.js', 'utf8');

const tsMatch = tsData.match(/export const SDC_TEAM: TeamMember\[\] = (\[[\s\S]+\])\s*$/);
const jsMatch = jsData.match(/const SDC_TEAM = (\[[\s\S]+?\]);/);

if (tsMatch && jsMatch) {
  let tsStr = tsMatch[1];
  tsStr = tsStr.replace(/getMemberAvatar\([^)]*\)/g, '""');
  const ts = eval(tsStr);
  const js = eval(jsMatch[1]);
  
  let diff = 0;
  ts.forEach(t => {
    const jt = js.find(j => j.id === t.id);
    const ti = t.socials?.find(s => s.label === 'Instagram')?.href;
    const ji = jt?.socials?.find(s => s.label === 'Instagram')?.href;
    if (ti !== ji) {
      console.log(t.id, 'TS:', ti, 'JS:', ji);
      diff++;
    }
  });
  console.log('Diffs:', diff);
} else {
  console.log('Parse error');
}
