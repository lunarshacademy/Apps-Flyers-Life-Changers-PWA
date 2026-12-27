const COUNTRIES = [
  {
    "code": "af",
    "name": "Afghanistan"
  },
  {
    "code": "za",
    "name": "Afrique du Sud"
  },
  {
    "code": "al",
    "name": "Albanie"
  },
  {
    "code": "dz",
    "name": "Algérie"
  },
  {
    "code": "de",
    "name": "Allemagne"
  },
  {
    "code": "ad",
    "name": "Andorre"
  },
  {
    "code": "ao",
    "name": "Angola"
  },
  {
    "code": "ai",
    "name": "Anguilla"
  },
  {
    "code": "aq",
    "name": "Antarctique"
  },
  {
    "code": "ag",
    "name": "Antigua-et-Barbuda"
  },
  {
    "code": "sa",
    "name": "Arabie saoudite"
  },
  {
    "code": "ar",
    "name": "Argentine"
  },
  {
    "code": "am",
    "name": "Arménie"
  },
  {
    "code": "aw",
    "name": "Aruba"
  },
  {
    "code": "au",
    "name": "Australie"
  },
  {
    "code": "at",
    "name": "Autriche"
  },
  {
    "code": "az",
    "name": "Azerbaïdjan"
  },
  {
    "code": "bs",
    "name": "Bahamas"
  },
  {
    "code": "bh",
    "name": "Bahreïn"
  },
  {
    "code": "bd",
    "name": "Bangladesh"
  },
  {
    "code": "bb",
    "name": "Barbade"
  },
  {
    "code": "be",
    "name": "Belgique"
  },
  {
    "code": "bz",
    "name": "Belize"
  },
  {
    "code": "bj",
    "name": "Bénin"
  },
  {
    "code": "bm",
    "name": "Bermudes"
  },
  {
    "code": "bt",
    "name": "Bhoutan"
  },
  {
    "code": "by",
    "name": "Biélorussie"
  },
  {
    "code": "bo",
    "name": "Bolivie"
  },
  {
    "code": "ba",
    "name": "Bosnie-Herzégovine"
  },
  {
    "code": "bw",
    "name": "Botswana"
  },
  {
    "code": "br",
    "name": "Brésil"
  },
  {
    "code": "bn",
    "name": "Brunei"
  },
  {
    "code": "bg",
    "name": "Bulgarie"
  },
  {
    "code": "bf",
    "name": "Burkina Faso"
  },
  {
    "code": "bi",
    "name": "Burundi"
  },
  {
    "code": "kh",
    "name": "Cambodge"
  },
  {
    "code": "cm",
    "name": "Cameroun"
  },
  {
    "code": "ca",
    "name": "Canada"
  },
  {
    "code": "cv",
    "name": "Cap-Vert"
  },
  {
    "code": "cl",
    "name": "Chili"
  },
  {
    "code": "cn",
    "name": "Chine"
  },
  {
    "code": "cy",
    "name": "Chypre"
  },
  {
    "code": "co",
    "name": "Colombie"
  },
  {
    "code": "km",
    "name": "Comores"
  },
  {
    "code": "cg",
    "name": "Congo-Brazzaville"
  },
  {
    "code": "cd",
    "name": "Congo-Kinshasa"
  },
  {
    "code": "kp",
    "name": "Corée du Nord"
  },
  {
    "code": "kr",
    "name": "Corée du Sud"
  },
  {
    "code": "cr",
    "name": "Costa Rica"
  },
  {
    "code": "ci",
    "name": "Côte d’Ivoire"
  },
  {
    "code": "hr",
    "name": "Croatie"
  },
  {
    "code": "cu",
    "name": "Cuba"
  },
  {
    "code": "cw",
    "name": "Curaçao"
  },
  {
    "code": "dk",
    "name": "Danemark"
  },
  {
    "code": "dg",
    "name": "Diego Garcia"
  },
  {
    "code": "dj",
    "name": "Djibouti"
  },
  {
    "code": "dm",
    "name": "Dominique"
  },
  {
    "code": "eg",
    "name": "Égypte"
  },
  {
    "code": "ae",
    "name": "Émirats arabes unis"
  },
  {
    "code": "ec",
    "name": "Équateur"
  },
  {
    "code": "er",
    "name": "Érythrée"
  },
  {
    "code": "es",
    "name": "Espagne"
  },
  {
    "code": "ee",
    "name": "Estonie"
  },
  {
    "code": "sz",
    "name": "Eswatini"
  },
  {
    "code": "va",
    "name": "État de la Cité du Vatican"
  },
  {
    "code": "us",
    "name": "États-Unis"
  },
  {
    "code": "et",
    "name": "Éthiopie"
  },
  {
    "code": "fj",
    "name": "Fidji"
  },
  {
    "code": "fi",
    "name": "Finlande"
  },
  {
    "code": "fr",
    "name": "France"
  },
  {
    "code": "ga",
    "name": "Gabon"
  },
  {
    "code": "gm",
    "name": "Gambie"
  },
  {
    "code": "ge",
    "name": "Géorgie"
  },
  {
    "code": "gs",
    "name": "Géorgie du Sud-et-les Îles Sandwich du Sud"
  },
  {
    "code": "gh",
    "name": "Ghana"
  },
  {
    "code": "gi",
    "name": "Gibraltar"
  },
  {
    "code": "gr",
    "name": "Grèce"
  },
  {
    "code": "gd",
    "name": "Grenade"
  },
  {
    "code": "gl",
    "name": "Groenland"
  },
  {
    "code": "gp",
    "name": "Guadeloupe"
  },
  {
    "code": "gu",
    "name": "Guam"
  },
  {
    "code": "gt",
    "name": "Guatemala"
  },
  {
    "code": "gg",
    "name": "Guernesey"
  },
  {
    "code": "gn",
    "name": "Guinée"
  },
  {
    "code": "gq",
    "name": "Guinée équatoriale"
  },
  {
    "code": "gw",
    "name": "Guinée-Bissau"
  },
  {
    "code": "gy",
    "name": "Guyana"
  },
  {
    "code": "gf",
    "name": "Guyane française"
  },
  {
    "code": "ht",
    "name": "Haïti"
  },
  {
    "code": "hn",
    "name": "Honduras"
  },
  {
    "code": "hu",
    "name": "Hongrie"
  },
  {
    "code": "bv",
    "name": "Île Bouvet"
  },
  {
    "code": "cx",
    "name": "Île Christmas"
  },
  {
    "code": "cp",
    "name": "Île Clipperton"
  },
  {
    "code": "im",
    "name": "Île de Man"
  },
  {
    "code": "nf",
    "name": "Île Norfolk"
  },
  {
    "code": "ax",
    "name": "Îles Åland"
  },
  {
    "code": "ky",
    "name": "Îles Caïmans"
  },
  {
    "code": "ic",
    "name": "Îles Canaries"
  },
  {
    "code": "cc",
    "name": "Îles Cocos"
  },
  {
    "code": "ck",
    "name": "Îles Cook"
  },
  {
    "code": "fo",
    "name": "Îles Féroé"
  },
  {
    "code": "hm",
    "name": "Îles Heard-et-MacDonald"
  },
  {
    "code": "fk",
    "name": "Îles Malouines"
  },
  {
    "code": "mp",
    "name": "Îles Mariannes du Nord"
  },
  {
    "code": "mh",
    "name": "Îles Marshall"
  },
  {
    "code": "um",
    "name": "Îles mineures éloignées des États-Unis"
  },
  {
    "code": "pn",
    "name": "Îles Pitcairn"
  },
  {
    "code": "sb",
    "name": "Îles Salomon"
  },
  {
    "code": "tc",
    "name": "Îles Turques-et-Caïques"
  },
  {
    "code": "vg",
    "name": "Îles Vierges britanniques"
  },
  {
    "code": "vi",
    "name": "Îles Vierges des États-Unis"
  },
  {
    "code": "in",
    "name": "Inde"
  },
  {
    "code": "id",
    "name": "Indonésie"
  },
  {
    "code": "iq",
    "name": "Irak"
  },
  {
    "code": "ir",
    "name": "Iran"
  },
  {
    "code": "ie",
    "name": "Irlande"
  },
  {
    "code": "is",
    "name": "Islande"
  },
  {
    "code": "il",
    "name": "Israël"
  },
  {
    "code": "it",
    "name": "Italie"
  },
  {
    "code": "jm",
    "name": "Jamaïque"
  },
  {
    "code": "jp",
    "name": "Japon"
  },
  {
    "code": "je",
    "name": "Jersey"
  },
  {
    "code": "jo",
    "name": "Jordanie"
  },
  {
    "code": "kz",
    "name": "Kazakhstan"
  },
  {
    "code": "ke",
    "name": "Kenya"
  },
  {
    "code": "kg",
    "name": "Kirghizstan"
  },
  {
    "code": "ki",
    "name": "Kiribati"
  },
  {
    "code": "xk",
    "name": "Kosovo"
  },
  {
    "code": "kw",
    "name": "Koweït"
  },
  {
    "code": "re",
    "name": "La Réunion"
  },
  {
    "code": "la",
    "name": "Laos"
  },
  {
    "code": "ls",
    "name": "Lesotho"
  },
  {
    "code": "lv",
    "name": "Lettonie"
  },
  {
    "code": "lb",
    "name": "Liban"
  },
  {
    "code": "lr",
    "name": "Liberia"
  },
  {
    "code": "ly",
    "name": "Libye"
  },
  {
    "code": "li",
    "name": "Liechtenstein"
  },
  {
    "code": "lt",
    "name": "Lituanie"
  },
  {
    "code": "lu",
    "name": "Luxembourg"
  },
  {
    "code": "mk",
    "name": "Macédoine du Nord"
  },
  {
    "code": "mg",
    "name": "Madagascar"
  },
  {
    "code": "my",
    "name": "Malaisie"
  },
  {
    "code": "mw",
    "name": "Malawi"
  },
  {
    "code": "mv",
    "name": "Maldives"
  },
  {
    "code": "ml",
    "name": "Mali"
  },
  {
    "code": "mt",
    "name": "Malte"
  },
  {
    "code": "ma",
    "name": "Maroc"
  },
  {
    "code": "mq",
    "name": "Martinique"
  },
  {
    "code": "mu",
    "name": "Maurice"
  },
  {
    "code": "mr",
    "name": "Mauritanie"
  },
  {
    "code": "yt",
    "name": "Mayotte"
  },
  {
    "code": "mx",
    "name": "Mexique"
  },
  {
    "code": "fm",
    "name": "Micronésie"
  },
  {
    "code": "md",
    "name": "Moldavie"
  },
  {
    "code": "mc",
    "name": "Monaco"
  },
  {
    "code": "mn",
    "name": "Mongolie"
  },
  {
    "code": "me",
    "name": "Monténégro"
  },
  {
    "code": "ms",
    "name": "Montserrat"
  },
  {
    "code": "mz",
    "name": "Mozambique"
  },
  {
    "code": "mm",
    "name": "Myanmar (Birmanie)"
  },
  {
    "code": "na",
    "name": "Namibie"
  },
  {
    "code": "un",
    "name": "Nations Unies"
  },
  {
    "code": "nr",
    "name": "Nauru"
  },
  {
    "code": "np",
    "name": "Népal"
  },
  {
    "code": "ni",
    "name": "Nicaragua"
  },
  {
    "code": "ne",
    "name": "Niger"
  },
  {
    "code": "ng",
    "name": "Nigeria"
  },
  {
    "code": "nu",
    "name": "Niue"
  },
  {
    "code": "no",
    "name": "Norvège"
  },
  {
    "code": "nc",
    "name": "Nouvelle-Calédonie"
  },
  {
    "code": "nz",
    "name": "Nouvelle-Zélande"
  },
  {
    "code": "om",
    "name": "Oman"
  },
  {
    "code": "ug",
    "name": "Ouganda"
  },
  {
    "code": "uz",
    "name": "Ouzbékistan"
  },
  {
    "code": "pk",
    "name": "Pakistan"
  },
  {
    "code": "pw",
    "name": "Palaos"
  },
  {
    "code": "pa",
    "name": "Panama"
  },
  {
    "code": "pg",
    "name": "Papouasie-Nouvelle-Guinée"
  },
  {
    "code": "py",
    "name": "Paraguay"
  },
  {
    "code": "nl",
    "name": "Pays-Bas"
  },
  {
    "code": "bq",
    "name": "Pays-Bas caribéens"
  },
  {
    "code": "pc",
    "name": "PC"
  },
  {
    "code": "pe",
    "name": "Pérou"
  },
  {
    "code": "ph",
    "name": "Philippines"
  },
  {
    "code": "pl",
    "name": "Pologne"
  },
  {
    "code": "pf",
    "name": "Polynésie française"
  },
  {
    "code": "pr",
    "name": "Porto Rico"
  },
  {
    "code": "pt",
    "name": "Portugal"
  },
  {
    "code": "qa",
    "name": "Qatar"
  },
  {
    "code": "hk",
    "name": "R.A.S. chinoise de Hong Kong"
  },
  {
    "code": "mo",
    "name": "R.A.S. chinoise de Macao"
  },
  {
    "code": "cf",
    "name": "République centrafricaine"
  },
  {
    "code": "do",
    "name": "République dominicaine"
  },
  {
    "code": "ro",
    "name": "Roumanie"
  },
  {
    "code": "gb",
    "name": "Royaume-Uni"
  },
  {
    "code": "ru",
    "name": "Russie"
  },
  {
    "code": "rw",
    "name": "Rwanda"
  },
  {
    "code": "eh",
    "name": "Sahara occidental"
  },
  {
    "code": "bl",
    "name": "Saint-Barthélemy"
  },
  {
    "code": "kn",
    "name": "Saint-Christophe-et-Niévès"
  },
  {
    "code": "sm",
    "name": "Saint-Marin"
  },
  {
    "code": "mf",
    "name": "Saint-Martin"
  },
  {
    "code": "sx",
    "name": "Saint-Martin (partie néerlandaise)"
  },
  {
    "code": "pm",
    "name": "Saint-Pierre-et-Miquelon"
  },
  {
    "code": "vc",
    "name": "Saint-Vincent-et-les Grenadines"
  },
  {
    "code": "sh",
    "name": "Sainte-Hélène"
  },
  {
    "code": "lc",
    "name": "Sainte-Lucie"
  },
  {
    "code": "sv",
    "name": "Salvador"
  },
  {
    "code": "ws",
    "name": "Samoa"
  },
  {
    "code": "as",
    "name": "Samoa américaines"
  },
  {
    "code": "st",
    "name": "Sao Tomé-et-Principe"
  },
  {
    "code": "sn",
    "name": "Sénégal"
  },
  {
    "code": "rs",
    "name": "Serbie"
  },
  {
    "code": "sc",
    "name": "Seychelles"
  },
  {
    "code": "sl",
    "name": "Sierra Leone"
  },
  {
    "code": "sg",
    "name": "Singapour"
  },
  {
    "code": "sk",
    "name": "Slovaquie"
  },
  {
    "code": "si",
    "name": "Slovénie"
  },
  {
    "code": "so",
    "name": "Somalie"
  },
  {
    "code": "sd",
    "name": "Soudan"
  },
  {
    "code": "ss",
    "name": "Soudan du Sud"
  },
  {
    "code": "lk",
    "name": "Sri Lanka"
  },
  {
    "code": "se",
    "name": "Suède"
  },
  {
    "code": "ch",
    "name": "Suisse"
  },
  {
    "code": "sr",
    "name": "Suriname"
  },
  {
    "code": "sj",
    "name": "Svalbard et Jan Mayen"
  },
  {
    "code": "sy",
    "name": "Syrie"
  },
  {
    "code": "tj",
    "name": "Tadjikistan"
  },
  {
    "code": "tw",
    "name": "Taïwan"
  },
  {
    "code": "tz",
    "name": "Tanzanie"
  },
  {
    "code": "td",
    "name": "Tchad"
  },
  {
    "code": "cz",
    "name": "Tchéquie"
  },
  {
    "code": "tf",
    "name": "Terres australes françaises"
  },
  {
    "code": "io",
    "name": "Territoire britannique de l’océan Indien"
  },
  {
    "code": "ps",
    "name": "Territoires palestiniens"
  },
  {
    "code": "th",
    "name": "Thaïlande"
  },
  {
    "code": "tl",
    "name": "Timor oriental"
  },
  {
    "code": "tg",
    "name": "Togo"
  },
  {
    "code": "tk",
    "name": "Tokelau"
  },
  {
    "code": "to",
    "name": "Tonga"
  },
  {
    "code": "tt",
    "name": "Trinité-et-Tobago"
  },
  {
    "code": "tn",
    "name": "Tunisie"
  },
  {
    "code": "tm",
    "name": "Turkménistan"
  },
  {
    "code": "tr",
    "name": "Turquie"
  },
  {
    "code": "tv",
    "name": "Tuvalu"
  },
  {
    "code": "ua",
    "name": "Ukraine"
  },
  {
    "code": "eu",
    "name": "Union européenne"
  },
  {
    "code": "uy",
    "name": "Uruguay"
  },
  {
    "code": "vu",
    "name": "Vanuatu"
  },
  {
    "code": "ve",
    "name": "Venezuela"
  },
  {
    "code": "vn",
    "name": "Viêt Nam"
  },
  {
    "code": "wf",
    "name": "Wallis-et-Futuna"
  },
  {
    "code": "ye",
    "name": "Yémen"
  },
  {
    "code": "zm",
    "name": "Zambie"
  },
  {
    "code": "zw",
    "name": "Zimbabwe"
  }
];
