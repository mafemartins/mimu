/* ===== Configuração da loja (edite aqui) ===== */
const STORE_PHONE = '5500000000000'; // DDI + DDD + número, só dígitos
const STORE_NAME = 'MIMU Doces';

/* ===== Cardápio (edite aqui) ===== */
const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const MENU = [
  { cat:'cookie', name:'Cookie Clássico', art:'cookie-branco', badge:'Queridinho', photo:img('1558961363-fa8fdf82db35'),
    desc:'Massa amanteigada com gotas de chocolate ao leite, dourado nas bordas e macio no meio.',
    size:'90 g', tags:['Contém glúten','Contém leite','Contém ovos'], price:12.00, unit:'un.' },
  { cat:'cookie', name:'Cookie Meio Amargo', art:'cookie-chocolate', badge:'Novo', photo:img('1499636136210-6f4ee915583e'),
    desc:'Pedaços de chocolate 54% derretendo, finalizado com uma pitadinha de flor de sal.',
    size:'100 g', tags:['Contém glúten','Contém leite','Contém ovos'], price:14.00, unit:'un.' },
  { cat:'cookie', name:'Cookie Confete', art:'cookie-mm', photo:img('1621236378699-8597faf6a176'),
    desc:'Chocolate branco e confeitos coloridos. Pura festa de aniversário em forma de cookie.',
    size:'90 g', tags:['Contém glúten','Contém leite','Contém ovos'], price:13.00, unit:'un.' },
  { cat:'cookie', name:'Cookie Triplo Chocolate', art:'cookie-triplo', photo:img('1499636136210-6f4ee915583e'),
    desc:'Massa de cacau com chocolate meio amargo, ao leite e branco. Para quem ama chocolate de verdade.',
    size:'100 g', tags:['Contém glúten','Contém leite','Contém ovos','Pode conter castanhas'], price:15.00, unit:'un.' },
  { cat:'cookie', name:'Brookie', badge:'Monte o seu', photo:img('1499636136210-6f4ee915583e'),
    desc:'Metade brownie, metade cookie, numa só mordida. Escolha o sabor de cada camada.',
    size:'120 g', tags:['Contém glúten','Contém leite','Contém ovos'], price:16.00, unit:'un.',
    options:[
      { label:'Brownie', choices:['Chocolate ao leite'] },
      { label:'Cookie', choices:['Chips tradicional com chocolate','Limão com chocolate branco','Chocolate negro'] },
    ] },
  { cat:'brigadeiro', name:'Brigadeiro Tradicional', art:'brigadeiro', badge:'Clássico', photo:img('1702982852429-e0d0b27eb990'),
    desc:'Chocolate cremoso enrolado na hora e coberto com granulado macio.',
    size:'25 g', tags:['Contém leite','Sem glúten'], price:3.50, unit:'un.' },
  { cat:'brigadeiro', name:'Brigadeiro Ferrero', art:'brigadeiro-ferrero', photo:img('1702982852429-e0d0b27eb990'),
    desc:'Brigadeiro de chocolate ao leite com crocante de avelã por fora. Crocante, cremoso e viciante.',
    size:'25 g', tags:['Contém leite','Contém avelã','Pode conter amendoim'], price:5.50, unit:'un.' },
  { cat:'brigadeiro', name:'Brigadeiro Belga', photo:img('1702982841001-f65535a5a40b'),
    desc:'Chocolate belga 70% com toque de baunilha. Intenso, sedoso e bem pouco doce.',
    size:'25 g', tags:['Contém leite','Sem glúten'], price:5.00, unit:'un.' },
  { cat:'brigadeiro', name:'Caixinha Festa (6 un.)', badge:'Para presentear', photo:img('1767396867485-7e41ee6fec97'),
    desc:'Sortido de brigadeiros: tradicional, ninho com coco, confete e chocolate crocante, em forminhas.',
    size:'6 × 25 g', tags:['Contém leite','Pode conter amendoim'], price:24.00, unit:'caixa' },
];
const brl = v => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
