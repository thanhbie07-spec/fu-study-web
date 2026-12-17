// Editorial ratings for the legacy bank, keyed by stable source IDs.
const ratings = new Map();
function rate(prefix, width, easy, hard) {
  for (const [level, ids] of Object.entries({easy,hard})) {
    for (const id of ids) ratings.set(prefix+String(id).padStart(width,'0'),level);
  }
}
rate('',0,[1,2,4,16,21,24,26,27,28,30,32,34],[3,9,13,15,18,19,25,33,41,43,44]);
rate('idx_',0,[1,16,17,18,19,20,21,27,33,35,36,38],[10,12,13,42,43]);
rate('pt3_d01_',3,[4],[3,12,13]);
rate('pt3_d02_',3,[3,4,5,7,9,10,12,13,14,16,23,26,49,51,54,55,57,59,63,78,84,98,101,108,117],
  [11,15,17,19,24,25,29,32,33,36,39,40,43,44,45,48,56,60,65,75,80,85,89,90,92,93,94,96,97,102,103,104,105,109,113]);
export function ratePT3(q) {
  return {...q,difficulty:q.difficulty || ratings.get(String(q.id)) || 'medium'};
}

const levels = ['easy','medium','hard'];
const schedule = [0,1,2,1,0,2,1,0,2,1];
function familyOf(q) {
  if (q.family) return q.family;
  const skill = q.question.match(/dijkstra|shortest path|prim|kruskal|minimum spanning|postfix|prefix|huffman|ancestors|isomorphic|bipartite|depth.first|breadth.first|cut vert|cut.edge|strongly connected|euler|hamilton/i);
  return skill ? skill[0].toLowerCase().replace('shortest path','dijkstra') :
    q.topic+' '+q.question.toLowerCase().replace(/\d+/g,'#').slice(0,38);
}

// Shuffle once upstream. Use queues per difficulty and skill to avoid rescanning all questions.
export function gradedSample(shuffled,count,progress,balance) {
  const buckets = levels.map(()=>new Map());
  const topics = new Map(), families = new Map();
  const used = (map,key) => map.get(key) || 0;
  for (const q of shuffled) {
    const level = levels.indexOf(q.difficulty);
    const bucket = buckets[level<0 ? 1 : level];
    const key = familyOf(q);
    if (!bucket.has(key)) bucket.set(key,[]);
    bucket.get(key).push(q);
  }
  const last = q => Math.max(progress?.practiceLatest?.[q.id]?.updatedAt || 0,
    progress?.examLatest?.[q.id]?.updatedAt || 0);
  for (const bucket of buckets) for (const group of bucket.values()) group.sort((a,b)=>last(b)-last(a));
  const result = levels.map(()=>[]);
  for (let i=0;i<count;i++) {
    const target = schedule[i%10];
    const level = [target,1,0,2].find(j=>buckets[j].size);
    if (level===undefined) break;
    const bucket = buckets[level];
    let best, min=Infinity;
    for (const [key,group] of bucket) {
      const q = group.at(-1);
      const score = used(families,key)*(balance?2:count+1) +
        used(topics,q.topic)*(balance?count+1:1) + (last(q)?0.5:0);
      if (score<min) { min=score; best=key; }
      if (!min) break;
    }
    const group = bucket.get(best);
    const q = group.pop();
    if (!group.length) bucket.delete(best);
    families.set(best,used(families,best)+1);
    topics.set(q.topic,used(topics,q.topic)+1);
    result[level].push(q);
  }
  return result.flat();
}
