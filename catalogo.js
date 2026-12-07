const PRODUCTS = [
  {
    "id": "home",
    "name": "Home Spray",
    "size": "250 ml",
    "price": 44.9,
    "image": "home",
    "frags": [
      "Alecrim",
      "Bamboo",
      "Especiarias do Brasil",
      "Flor de Algodão",
      "Flor de Cerejeira",
      "Flor de Figo",
      "Flor de Laranjeira",
      "Lavanda Francesa",
      "Ameixa Negra",
      "Cereja com Avelã",
      "Chá Branco",
      "Romã com Baunilha",
      "Vanilla Black",
      "Limão Siciliano",
      "Maçã e Canela",
      "Pimenta Rosa",
      "Vanilla Daslu",
      "Cravo e Canela",
      "Capim e Limão",
      "Trussardi"
    ],
    "desc": "Perfume o ambiente com praticidade e deixe a casa com sensação de cuidado.",
    "localPrice": 39.9,
    "stock": 6
  },
  {
    "id": "lencois",
    "name": "Água para Lençóis",
    "size": "250 ml",
    "price": 39.9,
    "image": "lencois",
    "frags": [
      "Alecrim",
      "Bamboo",
      "Flor de Algodão",
      "Flor de Cerejeira",
      "Flor de Figo",
      "Flor de Laranjeira",
      "Lavanda Francesa",
      "Cereja com Avelã",
      "Chá Branco",
      "Romã com Baunilha",
      "Vanilla Black",
      "Limão Siciliano",
      "Vanilla Daslu",
      "Comfort"
    ],
    "desc": "Fragrância suave para tecidos, roupas de cama e aquele toque de casa aconchegante.",
    "localPrice": 36.9,
    "stock": 6
  },
  {
    "id": "difusor",
    "name": "Difusor de Varetas",
    "size": "250 ml",
    "price": 56.9,
    "image": "difusor",
    "frags": [
      "Alecrim",
      "Bamboo",
      "Especiarias do Brasil",
      "Flor de Algodão",
      "Flor de Cerejeira",
      "Flor de Figo",
      "Flor de Laranjeira",
      "Lavanda Francesa",
      "Ameixa Negra",
      "Cereja com Avelã",
      "Chá Branco",
      "Romã com Baunilha",
      "Vanilla Black",
      "Limão Siciliano",
      "Maçã e Canela",
      "Pimenta Rosa",
      "Vanilla Daslu",
      "Cravo e Canela",
      "Capim e Limão",
      "Trussardi"
    ],
    "desc": "Perfuma continuamente o ambiente e também compõe a decoração.",
    "localPrice": 49.9,
    "stock": 6
  },
  {
    "id": "body60",
    "name": "Body Splash",
    "size": "60 ml",
    "price": 24.9,
    "image": "body",
    "frags": [
      "Manga Verde",
      "Melancia",
      "Pimenta Rosa"
    ],
    "desc": "Leve, perfumado e perfeito para usar ao longo do dia.",
    "localPrice": 21.9,
    "stock": 6
  },
  {
    "id": "body100",
    "name": "Body Splash",
    "size": "100 ml",
    "price": 29.9,
    "image": "body",
    "frags": [
      "Manga Verde",
      "Melancia",
      "Pimenta Rosa"
    ],
    "desc": "Mais produto para manter sua fragrância favorita sempre por perto.",
    "localPrice": 26.9,
    "stock": 6
  },
  {
    "id": "body250",
    "name": "Body Splash",
    "size": "250 ml",
    "price": 45.9,
    "image": "body",
    "frags": [
      "Manga Verde",
      "Melancia",
      "Pimenta Rosa"
    ],
    "desc": "Tamanho maior para quem já escolheu sua fragrância favorita.",
    "localPrice": 42.9,
    "stock": 6
  },
  {
    "id": "kit",
    "name": "Kit TBC",
    "size": "3 produtos",
    "price": 124.9,
    "image": "kit",
    "frags": [
      "Alecrim",
      "Bamboo",
      "Flor de Algodão",
      "Flor de Cerejeira",
      "Flor de Figo",
      "Flor de Laranjeira",
      "Lavanda Francesa",
      "Cereja com Avelã",
      "Chá Branco",
      "Romã com Baunilha",
      "Vanilla Black",
      "Limão Siciliano",
      "Vanilla Daslu"
    ],
    "desc": "Home Spray + Água para Lençóis + Difusor de Varetas. O trio completo com valor especial.",
    "localPrice": 119.9,
    "stock": 6
  },
  {
    "id": "essencia",
    "name": "Essência Concentrada",
    "size": "10 ml",
    "price": 19.9,
    "image": "essencia",
    "frags": [
      "Bamboo",
      "Pitanga Preta",
      "Cereja e Avelã",
      "Cravo e Canela",
      "Flor de Cerejeira",
      "Pitanga",
      "Cheirinho Bebê",
      "Lavanda",
      "Pimenta Rosa",
      "Flor de Laranjeira",
      "Flor de Figo",
      "Alecrim",
      "Limão Siciliano",
      "Chá Branco",
      "Manga Verde",
      "Madeiras Nobres",
      "Maçã e Canela",
      "Trussardi",
      "Romã com Baunilha",
      "Vanilla Black",
      "Vanilla Daslu"
    ],
    "desc": "Essência concentrada em frasco de 10 ml, disponível em várias fragrâncias.",
    "localPrice": 19.9,
    "stock": 6
  },
  {
    "id": "geleia",
    "name": "Geleia de Banho",
    "size": "200 ml",
    "price": 32.9,
    "localPrice": 29.9,
    "image": "geleia",
    "stock": 6,
    "frags": [
      "Maçã Verde",
      "Pêssego",
      "Melancia",
      "Maracujá",
      "Romã com Baunilha"
    ],
    "desc": "Seu momento de banho com a fragrância que você escolher."
  },
  {
    "id": "sache",
    "name": "Sachê Perfumado",
    "size": "20 g",
    "price": 12.9,
    "localPrice": 9.9,
    "image": "sache",
    "stock": 6,
    "frags": [
      "Comfort",
      "Lavanda Francesa",
      "Morango",
      "Cheirinho de Bebê",
      "New Car",
      "Maçã Verde"
    ],
    "desc": "Perfuma gavetas, bolsas e pequenos espaços. Não retira umidade."
  }
];
// Promoção do site: kits com 10% de desconto, pedidos pelo destaque abaixo da abertura.
// "base" lista os produtos somados para o preço cheio; o desconto é aplicado sobre essa soma.
const PROMO_OFF = 0.10;
for (const promo of [
  {id: 'kitPromo', name: 'Kit TBC', size: '3 produtos', base: ['kit'], images: ['kit'],
   desc: 'Home Spray + Água para Lençóis + Difusor de Varetas na mesma fragrância.'},
  {id: 'duoPromo', name: 'Kit Difusor + Home Spray', size: '2 produtos', base: ['difusor', 'home'], images: ['difusor', 'home'],
   desc: 'Difusor de Varetas + Home Spray na mesma fragrância.'}
]) {
  const items = promo.base.map(id => PRODUCTS.find(p => p.id === id));
  const off = key => Math.round(items.reduce((s, p) => s + p[key], 0) * (1 - PROMO_OFF) * 100) / 100;
  PRODUCTS.push({...promo, promo: true, image: promo.images[0], frags: items[0].frags, price: off('price'), localPrice: off('localPrice'), stock: 6});
}
const FREIGHT = {"Balneário Camboriú": 0, "Camboriú": 0, "Itajaí": 10, "Itapema": 15, "Brusque": 20, "Porto Belo": 20};
// Configure o endereço confirmado da marca para ativar os acessos ao Instagram.
const CONTACTS = { instagram: 'https://www.instagram.com/tbc.casaebemestar/' };
// Coleção de Natal 2026: kits com Difusor + Home Spray + pano de louça natalino.
// O botão abre o WhatsApp direto com o nome do kit. Para tirar a faixa depois do Natal, deixe a lista vazia: const NATAL = [];
// Selo dos kits. Perto de 18–19/12, trocar para 'Últimas unidades'.
const NATAL_BADGE = '🎁 Pronto para presentear';
const NATAL_PRICE = {local: 115, shopee: 124.9};
const NATAL = [
  {name: 'Brilho de Natal', image: 'natal-brilho', colors: ['#efe0c8', '#4a2f22', '#a8322d']},
  {name: 'Bosque Natalino', image: 'natal-bosque', colors: ['#d6e0cc', '#24392a', '#2f6b3f']},
  {name: 'Memórias de Dezembro', image: 'natal-memorias', colors: ['#ecd9bf', '#4b3424', '#9c5a2c']},
  {name: 'Doce Magia', image: 'natal-docemagia', colors: ['#f1d7d4', '#5a2a2e', '#b03a48']}
];
// Abertura que gira: com true, mostra só os 4 kits de Natal. Para voltar às cenas de antes (Kit TBC, Body Splash, Geleia), troque para false.
const NATAL_HERO = true;
