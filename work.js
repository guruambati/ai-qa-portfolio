export const github='https://github.com/guruambati/';
export const icon=id=>'<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
const outbound=' target="_blank" rel="noopener noreferrer"';
export const projects=[
  {
    id:'agent',name:'Agent Evaluation Platform',repo:'agent-evaluation-platform',
    topic:'Agent evaluation',stack:'Python, pytest',
    question:'What does 90% accuracy hide?',
    intro:'For each synthetic security report, I check the verdict, the evidence behind it and the sequence of tools the agent used. A plausible explanation can still contain an invented detail.',
    note:'The reference policy passes the release threshold. All three errors came from the four cases designed to challenge its rules. That group is tiny, so I’d add more examples and track it separately.',
    detail:'I compared the rubric with 24 human ratings. It matched 18 exactly but missed an invented family name in one explanation. I check those names against the tool output separately.',
    scope:'30 synthetic reports · reference-v1 · deterministic policy',
    evidence:['View results','#results'],
    report:true
  },
  {
    id:'retrieval',name:'RAG Testing Framework',repo:'rag-testing-framework',
    topic:'Retrieval quality',stack:'Python, pytest',
    question:'Does the source back the claim?',
    intro:'I separate two questions. Did the retriever find the right passage? Did the answer faithfully use it? Here’s a fictional service contract.',
    note:'If the passage contains the correct timeout and the answer changes it, I investigate generation. If the passage is missing, I start with retrieval.',
    detail:'The offline pipeline splits text, uses hash embeddings and ranks chunks by cosine similarity. Its overlap checks make regressions repeatable, but shared words alone can’t establish that a claim is true.',
    scope:'6 failure modes · offline retrieval tests',
    evidence:['Explore the test design','#problem-this-solves']
  },
  {
    id:'speed',report:true,name:'LLM Performance Lab',repo:'llm-performance-lab',
    topic:'Agent reliability',stack:'Locust, k6, Prometheus',
    question:'Which latency reading do I trust?',
    intro:'I ran Locust with 20 users for 60 seconds. It recorded 1,704 requests and a p95 of 150 ms. The server histogram put p95 at 159 ms.',
    note:'I use the client reading to check response time and the server histogram to investigate delays. Prometheus estimates the percentile from histogram buckets.',
    detail:'I compare the client and server over the same test window. CI also checks the latency budget, error rate, throughput and drift from the accepted baseline. The figures here describe a test service with simulated model delay.',
    scope:'Local HTTP tests · simulated model delay',
    evidence:['View performance thresholds','#performance-gate']
  }
];
const barData=[
  {mode:'Steady',request:'1,704',p50:98,p95:150,p99:180,profile:'Locust · 20 users for 60 seconds'},
  {mode:'Spike',request:'3,041',p50:97,p95:150,p99:180,profile:'Locust · up to 60 users'},
  {mode:'Burst',request:'1,776',p50:102,p95:157,p99:183,profile:'k6 · 20 then 60 requests per second'}
];
function tiles(total,misses){
  return Array.from({length:total},(_,i)=>i<total-misses?'<i>'+icon('check')+'</i>':'<i class="fail-tile">'+icon('close')+'</i>').join('');
}
const bars=row=>'<span class="perf-bars">'+['p50','p95','p99'].map(k=>'<span>'+k+' <i style="width:'+row[k]/2.87+'%;--size:'+row[k]/2+'%"></i>'+row[k]+' ms</span>').join('')+'</span>';
const panels={
  agent:{
    label:'Baseline results',controls:['All cases','Hard cases'],
    html(i){
      const total=i?4:30,success=total-3;
      return '<div class="result-main"><strong>'+Math.round(success*100/total)+'%</strong><span>'+success+' of '+total+' correct verdicts</span></div>'+
      '<div class="squares '+(i?'four':'')+'" aria-hidden="true">'+tiles(total,3)+'</div>'+
      '<p>Missed cases · C028, C029, C030</p>';
    }
  },
  retrieval:{
    label:'Example service contract',controls:['Supported','Wrong amount','Missing context'],
    html(i){return '<p class="mono">Retrieved excerpt</p><div class="snippet">“'+(i===2?'The service returns a JSON response.':'The deductible for collision damage is $500 per claim.')+'”</div><p class="mono">Generated answer</p><div class="snippet">“The request timeout is <mark>'+(i===1?'200 ms':'500 ms')+'</mark>.”</div><p>'+['Supported by the retrieved passage.','Contradiction. The source specifies 500 ms.','Unsupported. The excerpt only covers glass damage.'][i]+'</p>';}
  },
  speed:{
    label:'Recorded load profiles',controls:barData.map(d=>d.mode),
    html(i){const r=barData[i];return '<p class="mono">'+r.profile+'</p>'+bars(r)+'<p>'+r.request+' requests · 0 unexpected failures</p>';}
  }
};
export function openStudy(p,dialog){
  const panel=panels[p.id],repo=github+p.repo;
  dialog.querySelector('#study-topic').textContent=p.topic;
  const body=dialog.querySelector('#study-content');
  body.innerHTML='<h2 id="study-name">'+p.name+'</h2><p class="scope mono">'+p.scope+'</p>'+
    '<h3>'+p.question+'</h3><p>'+p.intro+'</p>'+
    '<div class="interactive '+p.id+'-study"><div class="switches" role="group" aria-label="'+panel.label+'">'+
    panel.controls.map((c,i)=>'<button type="button" data-set="'+i+'" aria-pressed="'+(i===0)+'">'+c+'</button>').join('')+
    '</div><div class="view" aria-live="polite">'+panel.html(0)+'</div></div>'+
    '<p>'+p.note+'</p><h3>What I learned</h3><p>'+p.detail+'</p>'+
    '<div class="sources"><a class="text-source" href="'+repo+p.evidence[1]+'"'+outbound+'>'+p.evidence[0]+'</a>'+
    (p.report?'<a class="text-source" href="Agent-Evaluation-Study.pdf">Read the study (PDF)</a>':'')+
    '<a class="text-source" href="'+repo+'"'+outbound+'>'+icon('github')+'GitHub repository</a></div>';
  body.querySelector('.switches').addEventListener('click',e=>{
    const b=e.target.closest('[data-set]');if(!b)return;
    body.querySelectorAll('[data-set]').forEach(t=>t.setAttribute('aria-pressed',t===b));
    body.querySelector('.view').innerHTML=panel.html(Number(b.dataset.set));
  });
  dialog.showModal();
  dialog.scrollTop=0;
}
