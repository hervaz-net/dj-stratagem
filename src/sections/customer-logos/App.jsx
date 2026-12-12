"use client";

const logos = [
  [
    "Sony",
    "sony.svg"
  ],
  [
    "Aramco",
    "aramco.svg"
  ],
  [
    "Dolby",
    "dolby.svg"
  ],
  [
    "Accenture",
    "accenture.svg"
  ],
  [
    "Amazon",
    "amazon.svg"
  ],
  [
    "Essor",
    "essor.svg"
  ],
  [
    "40AU",
    "forty-au.svg"
  ],
  [
    "Hypersonica",
    "hypersonica.svg"
  ],
  [
    "SSI",
    "ssi.svg"
  ],
  [
    "Ruby Labs",
    "ruby-labs.svg"
  ],
  [
    "République Française",
    "republique-francaise.svg"
  ],
  [
    "Government of Lithuania",
    "gov-of-lithuania.svg"
  ],
  [
    "Mirador Therapeutics",
    "mirador-therapeutics.svg"
  ],
  [
    "Texelis",
    "texelis.svg"
  ],
  [
    "OptiGRÜN",
    "optigrun.svg"
  ],
  [
    "Stark Bank",
    "starkbank.svg"
  ],
  [
    "Datum",
    "datum.svg"
  ],
  [
    "Power Integrations",
    "power-integration.svg"
  ]
];

export default function App() {
  return <main><section id="logos" aria-label="Logos"><div className="container"><div className="logo-grid">{logos.map(([name, file]) => <div className="logo-cell" key={file}><img src={'/plane/customer-logos/' + file} alt={name} width="190" height="56" /></div>)}</div></div></section></main>;
}
