import { Link } from 'react-router-dom';
import { formatDate } from '../lib/content';
import type { Fact } from '../lib/types';
import { FactList } from './FactList';

export function EmergencyNote({ signs }: { signs: Fact[] }) {
  if (signs.length === 0) {
    return (
      <p className="emergency-mini">🚨 If you feel very unwell or symptoms get worse quickly, get medical help right away.</p>
    );
  }
  return (
    <section className="emergency" aria-labelledby="emergency-title">
      <h2 id="emergency-title">🚨 Seek emergency care</h2>
      <p className="emergency-lead">Get medical help right away at the nearest hospital if you notice:</p>
      <FactList facts={signs} />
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
