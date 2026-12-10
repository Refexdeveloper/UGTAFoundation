import CountUp from './CountUp';
import type { Metric } from '../../data/work';

export default function MetricValue({ metric, className }: { metric: Metric; className?: string }) {
  if (metric.to == null) {
    return <span className={className}>{metric.display}</span>;
  }
  return (
    <CountUp
      to={metric.to}
      prefix={metric.prefix}
      suffix={metric.suffix}
      className={className}
    />
  );
}
