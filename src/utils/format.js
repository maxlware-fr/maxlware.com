const numberFormatter = new Intl.NumberFormat('fr-FR');
const shareFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

export const formatNumber = (value) => numberFormatter.format(value);

export const formatPercent = (value) => `${shareFormatter.format(value)} %`;
