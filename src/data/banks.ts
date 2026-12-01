/**
 * Banks people can pick on "Connect To Your Bank". Picking one doesn't sign in or connect to the bank.
 * `logo` is in assets/images/banks: most are the bank's website icon (Google's favicon service, 128 px);
 * Citizens, Discover, Navy Federal, Truist and U.S. Bank use their official App Store app icon (256 px).
 * A bank without a logo shows a colored circle with its initials.
 */
export type Bank = { name: string; type: string; color: string; logo?: number };

export const banks: Bank[] = [
  { name: 'Chase', type: 'Bank', color: '#117ACA', logo: require('../../assets/images/banks/chase.jpg') },
  { name: 'Bank of America', type: 'Bank', color: '#E31837', logo: require('../../assets/images/banks/bankofamerica.png') },
  { name: 'Wells Fargo', type: 'Bank', color: '#D71E28', logo: require('../../assets/images/banks/wellsfargo.png') },
  { name: 'Citi', type: 'Bank', color: '#056DAE', logo: require('../../assets/images/banks/citi.png') },
  { name: 'Capital One', type: 'Bank', color: '#004977', logo: require('../../assets/images/banks/capitalone.png') },
  { name: 'U.S. Bank', type: 'Bank', color: '#0C2074', logo: require('../../assets/images/banks/usbank.jpg') },
  { name: 'PNC Bank', type: 'Bank', color: '#EF7622', logo: require('../../assets/images/banks/pnc.png') },
  { name: 'TD Bank', type: 'Bank', color: '#34A853', logo: require('../../assets/images/banks/td.png') },
  { name: 'Truist', type: 'Bank', color: '#2E1A47', logo: require('../../assets/images/banks/truist.jpg') },
  { name: 'Citizens', type: 'Bank', color: '#008555', logo: require('../../assets/images/banks/citizens.jpg') },
  { name: 'Santander', type: 'Bank', color: '#EC0000', logo: require('../../assets/images/banks/santander.png') },
  { name: 'Ally Bank', type: 'Online bank', color: '#8A3B8F', logo: require('../../assets/images/banks/ally.png') },
  { name: 'Discover Bank', type: 'Online bank', color: '#FF6000', logo: require('../../assets/images/banks/discover.jpg') },
  { name: 'Chime', type: 'Online bank', color: '#1EC677', logo: require('../../assets/images/banks/chime.png') },
  { name: 'SoFi', type: 'Online bank', color: '#00A2C7', logo: require('../../assets/images/banks/sofi.png') },
  { name: 'Charles Schwab', type: 'Bank', color: '#00A0DF', logo: require('../../assets/images/banks/schwab.png') },
  { name: 'Navy Federal Credit Union', type: 'Credit union', color: '#003B71', logo: require('../../assets/images/banks/navyfederal.jpg') },
  { name: 'USAA', type: 'Bank', color: '#12395B', logo: require('../../assets/images/banks/usaa.png') },
];

/** Two-letter badge text, e.g. "Bank of America" → "BA". */
export function bankInitials(name: string) {
  const words = name.replace(/[^A-Za-z ]/g, ' ').split(' ').filter((w) => w && w !== 'of');
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
}
