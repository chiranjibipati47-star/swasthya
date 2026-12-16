import { Link } from 'react-router-dom';
import { formatDate, safety } from '../lib/content';
import type { Fact } from '../lib/types';
import { FactList } from './FactList';
import { SourceChips } from './SourceChips';

export function EmergencyNote({ signs }: { signs: Fact[] }) {
  const n = safety.emergencyNumber;
  return (
    <section className="emergency" aria-labelledby="emergency-title">
      <h2 id="emergency-title">🚨 Seek emergency care</h2>
      <p className="emergency-lead">Call <a href={`tel:${n}`} className="emergency-number">{n}</a> or go to the nearest hospital right away if you notice:</p>
      <FactList facts={signs} />
      <div className="emergency-foot">
        <span>{safety.emergencyFact.text}</span>
        <SourceChips ids={safety.emergencyFact.sources} />
      </div>
    </section>
  );
}

export function DisclaimerBar() {
  return (
    <p className="disclaimer-bar">
      For education only, not medical advice. <Link to="/about">Read more</Link>
    </p>
  );
}

export function LastReviewed({ date }: { date: string }) {
  return <p className="reviewed">Last reviewed {formatDate(date)}</p>;
}
