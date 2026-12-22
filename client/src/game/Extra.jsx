// The claim builder. Not graded and not sent to the server.
import { useState } from 'react';

const FOLDERS = ['Disputed Returns', 'The Bargain', 'Tired North', 'Court’s Retreat', 'Terror at the Ballot Box', 'Scandal File'];
const CLAIMS = [
  'a deal ended it',
  'violence ended it, and Washington stopped fighting back',
  'the North quit first',
  'the courts took away its tools',
  'all of these worked together',
];

export default function Extra() {
  const [claim, setClaim] = useState(null);
  const [picked, setPicked] = useState([]);
  const [built, setBuilt] = useState(false);
  const toggle = (f) => { setBuilt(false); setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f])); };
  const ready = claim !== null && picked.length >= 3;
  return (
    <div className="claim">
      <h3>Build your claim (not graded)</h3>
      <p><b>1. Who or what ended Reconstruction?</b></p>
      {CLAIMS.map((c, i) => (
        <button key={c} type="button" className={`choice-btn ${claim === i ? 'picked' : ''}`} aria-pressed={claim === i} onClick={() => { setClaim(i); setBuilt(false); }}>{claim === i ? '✔ ' : ''}{c[0].toUpperCase() + c.slice(1)}</button>
      ))}
      <p><b>2. Pick at least three folders as support.</b></p>
      {FOLDERS.map((f) => (
        <button key={f} type="button" className={`choice-btn ${picked.includes(f) ? 'picked' : ''}`} aria-pressed={picked.includes(f)} onClick={() => toggle(f)}>{picked.includes(f) ? '✔ ' : ''}{f}</button>
      ))}
      <button type="button" className="btn big" disabled={!ready} onClick={() => setBuilt(true)}>Build my claim</button>
      {built && ready && (
        <div className="claim-report" role="status">
          <p><b>My claim:</b> On the end of Reconstruction, I say {CLAIMS[claim]}. My evidence: {picked.join(', ')}.</p>
          <h3>How many historians see it</h3>
          <ol className="how-list">
            <li>Violence and threats kept voters from the polls.</li>
            <li>Court rulings weakened the federal government’s tools.</li>
            <li>A tired, distracted North stopped backing protection.</li>
            <li>The 1877 deal sealed the ending.</li>
          </ol>
          <p>Historians still argue about which link weighed most.</p>
        </div>
      )}
    </div>
  );
}
