import fetch from 'node-fetch'

// ─── Base de datos LADA México (código de área → ciudad, estado, CP ref.) ────
const MX_LADA = {
  '55':  { city: 'Ciudad de México', state: 'Ciudad de México', zip: '06600' },
  '33':  { city: 'Guadalajara',      state: 'Jalisco',          zip: '44100' },
  '81':  { city: 'Monterrey',        state: 'Nuevo León',       zip: '64000' },
  '222': { city: 'Puebla',           state: 'Puebla',           zip: '72000' },
  '477': { city: 'León',             state: 'Guanajuato',       zip: '37000' },
  '998': { city: 'Cancún',           state: 'Quintana Roo',     zip: '77500' },
  '999': { city: 'Mérida',           state: 'Yucatán',          zip: '97000' },
  '664': { city: 'Tijuana',          state: 'Baja California',  zip: '22000' },
  '667': { city: 'Culiacán',         state: 'Sinaloa',          zip: '80000' },
  '614': { city: 'Chihuahua',        state: 'Chihuahua',        zip: '31000' },
  '656': { city: 'Ciudad Juárez',    state: 'Chihuahua',        zip: '32000' },
  '229': { city: 'Veracruz',         state: 'Veracruz',         zip: '91700' },
  '228': { city: 'Xalapa',           state: 'Veracruz',         zip: '91000' },
  '272': { city: 'Córdoba',          state: 'Veracruz',         zip: '94500' },
  '271': { city: 'Orizaba',          state: 'Veracruz',         zip: '94300' },
  '782': { city: 'Poza Rica',        state: 'Veracruz',         zip: '93230' },
  '921': { city: 'Coatzacoalcos',    state: 'Veracruz',         zip: '96400' },
  '923': { city: 'Minatitlán',       state: 'Veracruz',         zip: '96700' },
  '294': { city: 'Martínez de la Torre', state: 'Veracruz',     zip: '93600' },
  '232': { city: 'Tuxpan',           state: 'Veracruz',         zip: '92800' },
  '278': { city: 'Tantoyuca',        state: 'Veracruz',         zip: '92100' },
  '296': { city: 'Papantla',         state: 'Veracruz',         zip: '93400' },
  '231': { city: 'Perote',           state: 'Veracruz',         zip: '91270' },
  '273': { city: 'Huatusco',         state: 'Veracruz',         zip: '94100' },
  '274': { city: 'Fortín',           state: 'Veracruz',         zip: '94470' },
  '476': { city: 'Lagos de Moreno',  state: 'Jalisco',          zip: '47400' },
  '341': { city: 'Zamora',           state: 'Michoacán',        zip: '59600' },
  '443': { city: 'Morelia',          state: 'Michoacán',        zip: '58000' },
  '434': { city: 'Uruapan',          state: 'Michoacán',        zip: '60000' },
  '753': { city: 'Lázaro Cárdenas',  state: 'Michoacán',        zip: '60950' },
  '461': { city: 'Irapuato',         state: 'Guanajuato',       zip: '36500' },
  '462': { city: 'Salamanca',        state: 'Guanajuato',       zip: '36700' },
  '473': { city: 'Guanajuato',       state: 'Guanajuato',       zip: '36000' },
  '418': { city: 'Celaya',           state: 'Guanajuato',       zip: '38000' },
  '427': { city: 'San Juan del Río', state: 'Querétaro',        zip: '76800' },
  '442': { city: 'Querétaro',        state: 'Querétaro',        zip: '76000' },
  '744': { city: 'Acapulco',         state: 'Guerrero',         zip: '39300' },
  '747': { city: 'Chilpancingo',     state: 'Guerrero',         zip: '39000' },
  '733': { city: 'Iguala',           state: 'Guerrero',         zip: '40000' },
  '777': { city: 'Cuernavaca',       state: 'Morelos',          zip: '62000' },
  '735': { city: 'Cuautla',          state: 'Morelos',          zip: '62740' },
  '771': { city: 'Pachuca',          state: 'Hidalgo',          zip: '42000' },
  '775': { city: 'Tulancingo',       state: 'Hidalgo',          zip: '43600' },
  '246': { city: 'Tlaxcala',         state: 'Tlaxcala',         zip: '90000' },
  '241': { city: 'Apizaco',          state: 'Tlaxcala',         zip: '90300' },
  '951': { city: 'Oaxaca',           state: 'Oaxaca',           zip: '68000' },
  '971': { city: 'Salina Cruz',      state: 'Oaxaca',           zip: '70600' },
  '961': { city: 'Tuxtla Gutiérrez', state: 'Chiapas',          zip: '29000' },
  '962': { city: 'San Cristóbal',    state: 'Chiapas',          zip: '29200' },
  '916': { city: 'Villahermosa',     state: 'Tabasco',          zip: '86000' },
  '993': { city: 'Villahermosa',     state: 'Tabasco',          zip: '86000' },
  '938': { city: 'Ciudad del Carmen',state: 'Campeche',         zip: '24100' },
  '981': { city: 'Campeche',         state: 'Campeche',         zip: '24000' },
  '983': { city: 'Chetumal',         state: 'Quintana Roo',     zip: '77000' },
  '984': { city: 'Playa del Carmen', state: 'Quintana Roo',     zip: '77710' },
  '868': { city: 'Nuevo Laredo',     state: 'Tamaulipas',       zip: '88000' },
  '867': { city: 'Reynosa',          state: 'Tamaulipas',       zip: '88500' },
  '834': { city: 'Ciudad Victoria',  state: 'Tamaulipas',       zip: '87000' },
  '833': { city: 'Tampico',          state: 'Tamaulipas',       zip: '89000' },
  '871': { city: 'Torreón',          state: 'Coahuila',         zip: '27000' },
  '844': { city: 'Saltillo',         state: 'Coahuila',         zip: '25000' },
  '878': { city: 'Piedras Negras',   state: 'Coahuila',         zip: '26000' },
  '618': { city: 'Durango',          state: 'Durango',          zip: '34000' },
  '669': { city: 'Mazatlán',         state: 'Sinaloa',          zip: '82000' },
  '668': { city: 'Los Mochis',       state: 'Sinaloa',          zip: '81200' },
  '631': { city: 'Nogales',          state: 'Sonora',           zip: '84000' },
  '662': { city: 'Hermosillo',       state: 'Sonora',           zip: '83000' },
  '622': { city: 'Guaymas',          state: 'Sonora',           zip: '85400' },
  '686': { city: 'Mexicali',         state: 'Baja California',  zip: '21000' },
  '612': { city: 'La Paz',           state: 'Baja California Sur', zip: '23000' },
  '624': { city: 'Los Cabos',        state: 'Baja California Sur', zip: '23400' },
  '311': { city: 'Tepic',            state: 'Nayarit',          zip: '63000' },
  '322': { city: 'Puerto Vallarta',  state: 'Jalisco',          zip: '48300' },
  '321': { city: 'Autlán',           state: 'Jalisco',          zip: '48900' },
  '312': { city: 'Colima',           state: 'Colima',           zip: '28000' },
  '314': { city: 'Manzanillo',       state: 'Colima',           zip: '28200' },
  '449': { city: 'Aguascalientes',   state: 'Aguascalientes',   zip: '20000' },
  '492': { city: 'Zacatecas',        state: 'Zacatecas',        zip: '98000' },
  '495': { city: 'Fresnillo',        state: 'Zacatecas',        zip: '99010' },
  '488': { city: 'Matehuala',        state: 'San Luis Potosí',  zip: '78700' },
  '444': { city: 'San Luis Potosí',  state: 'San Luis Potosí',  zip: '78000' },
  '482': { city: 'Rioverde',         state: 'San Luis Potosí',  zip: '79600' },
  '238': { city: 'Tehuacán',         state: 'Puebla',           zip: '75700' },
  '243': { city: 'Atlixco',          state: 'Puebla',           zip: '74200' },
  '244': { city: 'Izúcar de Matamoros', state: 'Puebla',        zip: '74400' },
  '236': { city: 'Teziutlán',        state: 'Puebla',           zip: '73800' },
  '597': { city: 'Huauchinango',     state: 'Puebla',           zip: '73160' },
  '726': { city: 'Toluca',           state: 'Estado de México', zip: '50000' },
  '722': { city: 'Toluca',           state: 'Estado de México', zip: '50000' },
  '728': { city: 'Atlacomulco',      state: 'Estado de México', zip: '50450' },
  '721': { city: 'Texcoco',          state: 'Estado de México', zip: '56100' },
  '595': { city: 'Teotihuacán',      state: 'Estado de México', zip: '55800' },
  '713': { city: 'Tulancingo',       state: 'Hidalgo',          zip: '43600' },
  '776': { city: 'Tizayuca',         state: 'Hidalgo',          zip: '43800' },
  '588': { city: 'Tula',             state: 'Hidalgo',          zip: '42800' },
}

function getMxLada(number) {
  // number = número completo sin +, ej: 522281153507
  // quita el código de país 52
  if (!number.startsWith('52')) return null
  const local = number.slice(2) // ej: 2281153507
  // prueba LADA de 3 dígitos primero, luego 2
  for (const len of [3, 2]) {
    const lada = local.slice(0, len)
    if (MX_LADA[lada]) return { lada, ...MX_LADA[lada] }
  }
  return null
}

// ─── Colombia (indicativo de área 3 dígitos) ─────────────────────────────────
const CO_AREA = {
  '1':  { city: 'Bogotá',           state: 'Cundinamarca' },
  '2':  { city: 'Cali',             state: 'Valle del Cauca' },
  '4':  { city: 'Medellín',         state: 'Antioquia' },
  '5':  { city: 'Barranquilla',     state: 'Atlántico' },
  '6':  { city: 'Manizales',        state: 'Caldas' },
  '7':  { city: 'Bucaramanga',      state: 'Santander' },
  '8':  { city: 'Villavicencio',    state: 'Meta' },
}

// ─── Argentina (código de área) ───────────────────────────────────────────────
const AR_AREA = {
  '11':  { city: 'Buenos Aires',    state: 'Buenos Aires' },
  '351': { city: 'Córdoba',         state: 'Córdoba' },
  '341': { city: 'Rosario',         state: 'Santa Fe' },
  '261': { city: 'Mendoza',         state: 'Mendoza' },
  '381': { city: 'Tucumán',         state: 'Tucumán' },
  '342': { city: 'Santa Fe',        state: 'Santa Fe' },
  '299': { city: 'Neuquén',         state: 'Neuquén' },
  '387': { city: 'Salta',           state: 'Salta' },
  '388': { city: 'Jujuy',           state: 'Jujuy' },
  '291': { city: 'Bahía Blanca',    state: 'Buenos Aires' },
  '223': { city: 'Mar del Plata',   state: 'Buenos Aires' },
  '221': { city: 'La Plata',        state: 'Buenos Aires' },
  '264': { city: 'San Juan',        state: 'San Juan' },
  '266': { city: 'San Luis',        state: 'San Luis' },
  '280': { city: 'Comodoro Rivadavia', state: 'Chubut' },
  '376': { city: 'Posadas',         state: 'Misiones' },
  '379': { city: 'Corrientes',      state: 'Corrientes' },
  '343': { city: 'Paraná',          state: 'Entre Ríos' },
  '358': { city: 'Río Cuarto',      state: 'Córdoba' },
  '362': { city: 'Resistencia',     state: 'Chaco' },
}

// ─── Venezuela ────────────────────────────────────────────────────────────────
const VE_AREA = {
  '212': { city: 'Caracas',         state: 'Distrito Capital' },
  '241': { city: 'Valencia',        state: 'Carabobo' },
  '261': { city: 'Maracaibo',       state: 'Zulia' },
  '251': { city: 'Barquisimeto',    state: 'Lara' },
  '243': { city: 'Maracay',         state: 'Aragua' },
  '281': { city: 'Barcelona',       state: 'Anzoátegui' },
  '286': { city: 'Ciudad Guayana',  state: 'Bolívar' },
  '274': { city: 'Mérida',          state: 'Mérida' },
  '276': { city: 'San Cristóbal',   state: 'Táchira' },
  '285': { city: 'Maturín',         state: 'Monagas' },
  '293': { city: 'Cumaná',          state: 'Sucre' },
  '271': { city: 'Coro',            state: 'Falcón' },
  '255': { city: 'Acarigua',        state: 'Portuguesa' },
  '257': { city: 'Guanare',         state: 'Portuguesa' },
  '273': { city: 'Valera',          state: 'Trujillo' },
}

// ─── Chile ────────────────────────────────────────────────────────────────────
const CL_AREA = {
  '2':  { city: 'Santiago',         state: 'Región Metropolitana' },
  '32': { city: 'Valparaíso',       state: 'Valparaíso' },
  '41': { city: 'Concepción',       state: 'Biobío' },
  '45': { city: 'Temuco',           state: 'La Araucanía' },
  '51': { city: 'La Serena',        state: 'Coquimbo' },
  '52': { city: 'Antofagasta',      state: 'Antofagasta' },
  '55': { city: 'Arica',            state: 'Arica y Parinacota' },
  '63': { city: 'Valdivia',         state: 'Los Ríos' },
  '65': { city: 'Puerto Montt',     state: 'Los Lagos' },
  '71': { city: 'Talca',            state: 'Maule' },
  '72': { city: 'Rancagua',         state: "O'Higgins" },
}

// ─── Perú ─────────────────────────────────────────────────────────────────────
const PE_AREA = {
  '1':  { city: 'Lima',             state: 'Lima' },
  '54': { city: 'Arequipa',         state: 'Arequipa' },
  '44': { city: 'Trujillo',         state: 'La Libertad' },
  '74': { city: 'Chiclayo',         state: 'Lambayeque' },
  '64': { city: 'Huancayo',         state: 'Junín' },
  '73': { city: 'Piura',            state: 'Piura' },
  '84': { city: 'Cusco',            state: 'Cusco' },
  '65': { city: 'Iquitos',          state: 'Loreto' },
  '43': { city: 'Chimbote',         state: 'Áncash' },
  '66': { city: 'Ayacucho',         state: 'Ayacucho' },
}

// ─── Ecuador ──────────────────────────────────────────────────────────────────
const EC_AREA = {
  '2':  { city: 'Quito',            state: 'Pichincha' },
  '4':  { city: 'Guayaquil',        state: 'Guayas' },
  '7':  { city: 'Cuenca',           state: 'Azuay' },
  '6':  { city: 'Ibarra',           state: 'Imbabura' },
  '3':  { city: 'Ambato',           state: 'Tungurahua' },
  '5':  { city: 'Portoviejo',       state: 'Manabí' },
}

// ─── Brasil ───────────────────────────────────────────────────────────────────
const BR_AREA = {
  '11': { city: 'São Paulo',        state: 'São Paulo' },
  '21': { city: 'Rio de Janeiro',   state: 'Rio de Janeiro' },
  '31': { city: 'Belo Horizonte',   state: 'Minas Gerais' },
  '41': { city: 'Curitiba',         state: 'Paraná' },
  '51': { city: 'Porto Alegre',     state: 'Rio Grande do Sul' },
  '61': { city: 'Brasília',         state: 'Distrito Federal' },
  '71': { city: 'Salvador',         state: 'Bahia' },
  '81': { city: 'Recife',           state: 'Pernambuco' },
  '85': { city: 'Fortaleza',        state: 'Ceará' },
  '91': { city: 'Belém',            state: 'Pará' },
  '92': { city: 'Manaus',           state: 'Amazonas' },
  '62': { city: 'Goiânia',          state: 'Goiás' },
  '48': { city: 'Florianópolis',    state: 'Santa Catarina' },
  '47': { city: 'Joinville',        state: 'Santa Catarina' },
  '19': { city: 'Campinas',         state: 'São Paulo' },
  '13': { city: 'Santos',           state: 'São Paulo' },
  '16': { city: 'Ribeirão Preto',   state: 'São Paulo' },
  '17': { city: 'São José do Rio Preto', state: 'São Paulo' },
  '98': { city: 'São Luís',         state: 'Maranhão' },
  '86': { city: 'Teresina',         state: 'Piauí' },
  '83': { city: 'João Pessoa',      state: 'Paraíba' },
  '84': { city: 'Natal',            state: 'Rio Grande do Norte' },
  '82': { city: 'Maceió',           state: 'Alagoas' },
  '79': { city: 'Aracaju',          state: 'Sergipe' },
  '73': { city: 'Ilhéus',           state: 'Bahia' },
  '75': { city: 'Feira de Santana', state: 'Bahia' },
  '67': { city: 'Campo Grande',     state: 'Mato Grosso do Sul' },
  '65': { city: 'Cuiabá',           state: 'Mato Grosso' },
  '69': { city: 'Porto Velho',      state: 'Rondônia' },
  '95': { city: 'Boa Vista',        state: 'Roraima' },
  '96': { city: 'Macapá',           state: 'Amapá' },
  '68': { city: 'Rio Branco',       state: 'Acre' },
  '63': { city: 'Palmas',           state: 'Tocantins' },
}

// ─── Lookup por código de área para cualquier país ────────────────────────────
const COUNTRY_AREA_DB = {
  '52': { db: MX_LADA, lens: [3, 2] },
  '57': { db: CO_AREA, lens: [1] },
  '54': { db: AR_AREA, lens: [3, 2] },
  '58': { db: VE_AREA, lens: [3] },
  '56': { db: CL_AREA, lens: [2, 1] },
  '51': { db: PE_AREA, lens: [2, 1] },
  '593':{ db: EC_AREA, lens: [1] },
  '55': { db: BR_AREA, lens: [2] },
}

function getAreaInfo(number) {
  // Detecta el código de país y busca en la DB correspondiente
  for (const [cc, { db, lens }] of Object.entries(COUNTRY_AREA_DB)) {
    if (!number.startsWith(cc)) continue
    const local = number.slice(cc.length)
    for (const len of lens) {
      const area = local.slice(0, len)
      if (db[area]) return { area, cc, ...db[area] }
    }
    return null // país detectado pero área no en DB
  }
  return null
}

const PHONE_PREFIXES = {
  '1':   { country: 'Estados Unidos / Canadá', flag: '🇺🇸', region: 'América del Norte' },
  '52':  { country: 'México',       flag: '🇲🇽', region: 'América del Norte' },
  '54':  { country: 'Argentina',    flag: '🇦🇷', region: 'América del Sur' },
  '55':  { country: 'Brasil',       flag: '🇧🇷', region: 'América del Sur' },
  '56':  { country: 'Chile',        flag: '🇨🇱', region: 'América del Sur' },
  '57':  { country: 'Colombia',     flag: '🇨🇴', region: 'América del Sur' },
  '58':  { country: 'Venezuela',    flag: '🇻🇪', region: 'América del Sur' },
  '51':  { country: 'Perú',         flag: '🇵🇪', region: 'América del Sur' },
  '593': { country: 'Ecuador',      flag: '🇪🇨', region: 'América del Sur' },
  '591': { country: 'Bolivia',      flag: '🇧🇴', region: 'América del Sur' },
  '595': { country: 'Paraguay',     flag: '🇵🇾', region: 'América del Sur' },
  '598': { country: 'Uruguay',      flag: '🇺🇾', region: 'América del Sur' },
  '502': { country: 'Guatemala',    flag: '🇬🇹', region: 'América Central' },
  '503': { country: 'El Salvador',  flag: '🇸🇻', region: 'América Central' },
  '504': { country: 'Honduras',     flag: '🇭🇳', region: 'América Central' },
  '505': { country: 'Nicaragua',    flag: '🇳🇮', region: 'América Central' },
  '506': { country: 'Costa Rica',   flag: '🇨🇷', region: 'América Central' },
  '507': { country: 'Panamá',       flag: '🇵🇦', region: 'América Central' },
  '509': { country: 'Haití',        flag: '🇭🇹', region: 'Caribe' },
  '53':  { country: 'Cuba',         flag: '🇨🇺', region: 'Caribe' },
  '34':  { country: 'España',       flag: '🇪🇸', region: 'Europa' },
  '33':  { country: 'Francia',      flag: '🇫🇷', region: 'Europa' },
  '49':  { country: 'Alemania',     flag: '🇩🇪', region: 'Europa' },
  '39':  { country: 'Italia',       flag: '🇮🇹', region: 'Europa' },
  '44':  { country: 'Reino Unido',  flag: '🇬🇧', region: 'Europa' },
  '351': { country: 'Portugal',     flag: '🇵🇹', region: 'Europa' },
  '31':  { country: 'Países Bajos', flag: '🇳🇱', region: 'Europa' },
  '32':  { country: 'Bélgica',      flag: '🇧🇪', region: 'Europa' },
  '41':  { country: 'Suiza',        flag: '🇨🇭', region: 'Europa' },
  '43':  { country: 'Austria',      flag: '🇦🇹', region: 'Europa' },
  '7':   { country: 'Rusia / Kazajistán', flag: '🇷🇺', region: 'Europa/Asia' },
  '81':  { country: 'Japón',        flag: '🇯🇵', region: 'Asia' },
  '82':  { country: 'Corea del Sur',flag: '🇰🇷', region: 'Asia' },
  '86':  { country: 'China',        flag: '🇨🇳', region: 'Asia' },
  '91':  { country: 'India',        flag: '🇮🇳', region: 'Asia' },
  '62':  { country: 'Indonesia',    flag: '🇮🇩', region: 'Asia' },
  '63':  { country: 'Filipinas',    flag: '🇵🇭', region: 'Asia' },
  '66':  { country: 'Tailandia',    flag: '🇹🇭', region: 'Asia' },
  '84':  { country: 'Vietnam',      flag: '🇻🇳', region: 'Asia' },
  '60':  { country: 'Malasia',      flag: '🇲🇾', region: 'Asia' },
  '65':  { country: 'Singapur',     flag: '🇸🇬', region: 'Asia' },
  '92':  { country: 'Pakistán',     flag: '🇵🇰', region: 'Asia' },
  '880': { country: 'Bangladesh',   flag: '🇧🇩', region: 'Asia' },
  '90':  { country: 'Turquía',      flag: '🇹🇷', region: 'Asia/Europa' },
  '20':  { country: 'Egipto',       flag: '🇪🇬', region: 'África' },
  '27':  { country: 'Sudáfrica',    flag: '🇿🇦', region: 'África' },
  '234': { country: 'Nigeria',      flag: '🇳🇬', region: 'África' },
  '254': { country: 'Kenia',        flag: '🇰🇪', region: 'África' },
  '212': { country: 'Marruecos',    flag: '🇲🇦', region: 'África' },
  '213': { country: 'Argelia',      flag: '🇩🇿', region: 'África' },
  '216': { country: 'Túnez',        flag: '🇹🇳', region: 'África' },
  '966': { country: 'Arabia Saudita', flag: '🇸🇦', region: 'Medio Oriente' },
  '971': { country: 'Emiratos Árabes', flag: '🇦🇪', region: 'Medio Oriente' },
  '972': { country: 'Israel',       flag: '🇮🇱', region: 'Medio Oriente' },
  '98':  { country: 'Irán',         flag: '🇮🇷', region: 'Medio Oriente' },
  '964': { country: 'Irak',         flag: '🇮🇶', region: 'Medio Oriente' },
  '61':  { country: 'Australia',    flag: '🇦🇺', region: 'Oceanía' },
  '64':  { country: 'Nueva Zelanda',flag: '🇳🇿', region: 'Oceanía' },
}

function getCountryFromPhone(jid) {
  const number = jid.replace(/@.*/, '').replace(/\D/g, '')
  for (const len of [3, 2, 1]) {
    const prefix = number.slice(0, len)
    if (PHONE_PREFIXES[prefix]) return { ...PHONE_PREFIXES[prefix], prefix, number }
  }
  return null
}

const PHONE_LOOKUP_APIS = [
  // 1. libphonenumberapi.com — Google libphonenumber, sin key, sin rate limit estricto
  async (number) => {
    const r = await fetch(`https://libphonenumberapi.com/api/phone-numbers/%2B${number}`, { signal: AbortSignal.timeout(8000) })
    if (!r.ok) throw new Error('http ' + r.status)
    const d = await r.json()
    if (!d.is_possible) throw new Error('número inválido')
    return {
      countryName: d.country || null,
      regionName: d.geo_name || null,
      city: null,
      zip: null,
      lat: null, lon: null,
      timezone: d.timezone || null,
      carrier: d.carrier || null,
      numberType: d.type || null,
    }
  },
  // 2. phone-number-api.com/json/ — endpoint alternativo, sin key
  async (number) => {
    const url = `http://phone-number-api.com/json/?number=%2B${number}&fields=status,message,numberType,numberValid,countryName,country,regionName,city,zip,lat,lon,timezone,carrier,query&lang=es`
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) })
    const d = await r.json()
    if (d.status === 'fail') throw new Error(d.message || 'fail')
    return d
  },
  // 3. phone-number-api.com/newline/ — endpoint original
  async (number) => {
    const url = `http://phone-number-api.com/newline/?number=%2B${number}&fields=status,message,numberType,numberValid,countryName,country,regionName,city,zip,lat,lon,timezone,carrier,query&lang=es`
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) })
    const d = await r.json()
    if (d.status === 'fail') throw new Error(d.message || 'fail')
    return d
  },
  // 4. veriphone.io — sin key, 1000 req/mes gratis
  async (number) => {
    const r = await fetch(`https://api.veriphone.io/v2/verify?phone=%2B${number}`, { signal: AbortSignal.timeout(8000) })
    const d = await r.json()
    if (!d.phone_valid && !d.country) throw new Error('sin datos')
    return {
      countryName: d.country || null,
      regionName: null,
      city: null,
      zip: null,
      lat: null, lon: null,
      timezone: null,
      carrier: d.carrier || null,
      numberType: d.phone_type || null,
    }
  },
  // 5. ip-api.com phone lookup (vía campo extra)
  async (number) => {
    const r = await fetch(`https://phonevalidation.abstractapi.com/v1/?api_key=&phone=${number}`, { signal: AbortSignal.timeout(6000) })
    const d = await r.json()
    if (!d.country) throw new Error('sin datos')
    return {
      countryName: d.country?.name || null,
      regionName: null,
      city: null,
      zip: null,
      lat: null, lon: null,
      timezone: null,
      carrier: d.carrier || null,
      numberType: d.type || null,
    }
  },
]

async function lookupPhone(number) {
  let lastErr
  for (const api of PHONE_LOOKUP_APIS) {
    try {
      const d = await api(number)
      if (d.countryName || d.regionName || d.city) return d
    } catch (e) { lastErr = e }
  }
  throw lastErr || new Error('todas las APIs fallaron')
}

// ─── APIs de geolocalización por IP ──────────────────────────────────────────
const APIS = [
  async (ip) => {
    const r = await fetch(`https://ipapi.co/${ip}/json/`, { signal: AbortSignal.timeout(6000) })
    const d = await r.json()
    if (d.error) throw new Error(d.reason)
    return { ip: d.ip, country: d.country_name, region: d.region, city: d.city, zip: d.postal, lat: d.latitude, lon: d.longitude, isp: d.org, timezone: d.timezone, currency: d.currency }
  },
  async (ip) => {
    const r = await fetch(`https://ip-api.com/json/${ip}?fields=status,message,country,regionName,city,zip,lat,lon,isp,org,timezone,query`, { signal: AbortSignal.timeout(6000) })
    const d = await r.json()
    if (d.status === 'fail') throw new Error(d.message)
    return { ip: d.query, country: d.country, region: d.regionName, city: d.city, zip: d.zip, lat: d.lat, lon: d.lon, isp: d.isp || d.org, timezone: d.timezone, currency: null }
  },
  async (ip) => {
    const r = await fetch(`https://ipwho.is/${ip}`, { signal: AbortSignal.timeout(6000) })
    const d = await r.json()
    if (!d.success) throw new Error(d.message)
    return { ip: d.ip, country: d.country, region: d.region, city: d.city, zip: d.postal, lat: d.latitude, lon: d.longitude, isp: d.connection?.isp, timezone: d.timezone?.id, currency: null }
  },
  async (ip) => {
    const r = await fetch(`https://freeipapi.com/api/json/${ip}`, { signal: AbortSignal.timeout(6000) })
    const d = await r.json()
    if (!d.ipAddress) throw new Error('sin datos')
    return { ip: d.ipAddress, country: d.countryName, region: d.regionName, city: d.cityName, zip: d.zipCode, lat: d.latitude, lon: d.longitude, isp: null, timezone: d.timeZone, currency: d.currency?.code }
  },
]

function isValidIP(str) {
  return /^(\d{1,3}\.){3}\d{1,3}$/.test(str) || /^[a-fA-F0-9:]+$/.test(str)
}

async function geolocateIP(ip) {
  for (const api of APIS) {
    try {
      const d = await api(ip)
      if (d.country || d.city) return d
    } catch {}
  }
  throw new Error('No se pudo obtener información para esa IP')
}

export default {
  command: ['ip', 'geoip', 'ipinfo', 'origen'],
  category: 'utils',
  run: async (client, m, args, usedPrefix, command) => {
    try {
      const input = args[0]?.trim()

      // ── Modo 1: sin argumento → detecta origen del remitente por número ──
      if (!input) {
        const target = m.mentionedJid?.[0] || m.quoted?.sender || m.sender
        const name = global.db.data.users[target]?.name || target.split('@')[0]
        const number = target.replace(/@.*/, '').replace(/\D/g, '')
        const prefixInfo = getCountryFromPhone(target)

        await m.react('🕒')

        let text = `ꕥ *Origen del número* 📱\n\n*Usuario:* ${name}\n*Número:* +${number}\n`

        try {
          const d = await lookupPhone(number)
          // Enriquece con DB local si la API no trajo ciudad/estado
          const areaInfo = getAreaInfo(number)
          const city = d.city || areaInfo?.city || null
          const state = d.regionName || areaInfo?.state || null
          const zip = d.zip || areaInfo?.zip || null
          const mapsUrl = d.lat && d.lon ? `https://www.google.com/maps?q=${d.lat},${d.lon}` : null
          text +=
            `*País:* ${prefixInfo?.flag || ''} ${d.countryName || prefixInfo?.country || 'Desconocido'}\n` +
            `*Estado/Región:* ${state || 'N/A'}\n` +
            `*Ciudad:* ${city || 'N/A'}\n` +
            `*Código postal:* ${zip || 'N/A'}\n` +
            `*Zona horaria:* ${d.timezone || 'N/A'}\n` +
            (d.carrier ? `*Operadora:* ${d.carrier}\n` : '') +
            (d.numberType ? `*Tipo:* ${d.numberType}\n` : '') +
            (areaInfo?.area ? `*Código de área:* ${areaInfo.area}\n` : '') +
            (mapsUrl ? `\n*Mapa:* ${mapsUrl}\n` : '') +
            `\n> ⚠️ Basado en el número telefónico. Solo con fines educativos.`
        } catch {
          const areaInfo = getAreaInfo(number)
          if (!prefixInfo && !areaInfo) return m.reply(`ꕥ No se pudo detectar el origen de *${name}*.`)
          text +=
            `*País:* ${prefixInfo?.flag || ''} ${prefixInfo?.country || 'Desconocido'}\n` +
            `*Región:* ${prefixInfo?.region || 'N/A'}\n` +
            (areaInfo ? `*Estado:* ${areaInfo.state}\n*Ciudad:* ${areaInfo.city}\n` + (areaInfo.zip ? `*Código postal:* ${areaInfo.zip}\n` : '') + `*Código de área:* ${areaInfo.area}\n` : '') +
            `\n> ⚠️ Datos obtenidos por código de área local.`
        }

        await m.reply(text)
        return await m.react('✔️')
      }

      // ── Modo 2: con IP → geolocalización ──
      if (!isValidIP(input)) {
        return m.reply(`ꕥ *"${input}"* no es una IP válida.\n\nEjemplo: *${usedPrefix + command} 8.8.8.8*`)
      }
      if (/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|127\.|::1)/.test(input)) {
        return m.reply(`ꕥ *${input}* es una IP privada/local, no tiene geolocalización pública.`)
      }

      await m.react('🕒')
      const d = await geolocateIP(input)
      const mapsUrl = d.lat && d.lon ? `https://www.google.com/maps?q=${d.lat},${d.lon}` : null

      await m.reply(
        `ꕥ *IP Lookup* 🌐\n\n` +
        `*IP:* ${d.ip || input}\n` +
        `*País:* ${d.country || 'Desconocido'}\n` +
        `*Región:* ${d.region || 'N/A'}\n` +
        `*Ciudad:* ${d.city || 'N/A'}\n` +
        `*Código postal:* ${d.zip || 'N/A'}\n` +
        `*Coordenadas:* ${d.lat && d.lon ? `${d.lat}, ${d.lon}` : 'N/A'}\n` +
        `*ISP/Org:* ${d.isp || 'N/A'}\n` +
        `*Zona horaria:* ${d.timezone || 'N/A'}\n` +
        (d.currency ? `*Moneda:* ${d.currency}\n` : '') +
        (mapsUrl ? `\n*Mapa:* ${mapsUrl}\n` : '') +
        `\n> ⚠️ Ubicación aproximada, solo con fines educativos.`
      )
      await m.react('✔️')
    } catch (e) {
      await m.react('✖️')
      await m.reply(`> An unexpected error occurred while executing command *${usedPrefix + command}*. Please try again or contact support if the issue persists.\n> [Error: *${e.message}*]`)
    }
  }
}
