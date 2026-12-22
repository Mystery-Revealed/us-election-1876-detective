export default function Visual({ stepIndex }) {
  const done = Math.min(6, Math.floor(stepIndex / 2));
  return <p className="case-count">Folders examined: <b>{done} of 6</b></p>;
}
