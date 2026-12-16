import type { Fact } from '../lib/types';
import { SourceChips } from './SourceChips';

export function FactList({ facts, bullets = true }: { facts: Fact[]; bullets?: boolean }) {
  return (
    <ul className={`facts ${bullets ? 'bulleted' : ''}`}>
      {facts.map((f, i) => (
        <li key={i}>
          <span>{f.text}</span>
          <SourceChips ids={f.sources} needsSource={f.needsSource} />
        </li>
      ))}
    </ul>
  );
}
