import { formatNumber, formatPercent } from '../utils/format.js';

export default function BarChart({ data, label, orientation = 'vertical', unit = 'visites' }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const max = Math.max(...data.map((item) => item.value), 1);

  if (orientation === 'horizontal') {
    return (
      <ul className="hchart" aria-label={label}>
        {data.map((item) => {
          const share = total > 0 ? (item.value / total) * 100 : 0;
          return (
            <li
              className="hchart__row"
              key={item.label}
              title={`${item.label} : ${formatNumber(item.value)} ${unit} (${formatPercent(share)})`}
            >
              <div className="hchart__head">
                <span className="hchart__label">{item.label}</span>
                <span className="hchart__value">
                  {formatNumber(item.value)}
                  <span className="hchart__share"> · {formatPercent(share)}</span>
                </span>
              </div>
              <div className="hchart__track" aria-hidden="true">
                <span className="hchart__bar" style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="vchart" aria-label={label}>
      {data.map((item) => (
        <li className="vchart__col" key={item.label} title={`${item.label} : ${formatNumber(item.value)} ${unit}`}>
          <div className="vchart__plot">
            <span className="vchart__value" aria-hidden="true">
              {formatNumber(item.value)}
            </span>
            <span
              className="vchart__bar"
              style={{ height: `${Math.max((item.value / max) * 100, 2.5)}%` }}
              aria-hidden="true"
            />
          </div>
          <span className="vchart__axis" aria-hidden="true">
            <span className="vchart__axisLong">{item.axis}</span>
            <span className="vchart__axisShort">{item.initial}</span>
          </span>
          <span className="visually-hidden">
            {item.label} : {formatNumber(item.value)} {unit}
          </span>
        </li>
      ))}
    </ul>
  );
}
