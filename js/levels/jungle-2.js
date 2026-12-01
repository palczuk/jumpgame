(function(){
// Fase 2 da Jungle: trilha inferior de 333 blocos e retorno alto depois do E3.
const width=333,height=15;
const tiles=Array.from({length:height},()=>Array(width).fill(' '));
const gaps=[[27,7],[69,9],[113,10],[161,10],[213,12],[259,8]];

// O piso deixa seis fossos abertos; nenhuma linha de blocos tampa os vaos.
for(let column=0;column<width;column++){
  if(gaps.some(([start,size])=>column>=start&&column<start+size))continue;
  tiles[13][column]='#';
  tiles[14][column]='#';
}

// Plataformas curtas variam os saltos e formam a escada para a rota superior.
const platforms=[
  [19,23,11],[35,39,10],[47,51,11],[60,64,10],[81,85,11],
  [94,99,10],[106,110,11],[125,129,10],[145,149,11],
  [176,180,10],[192,196,11],[204,208,10],[228,232,11],
  [242,246,10],[251,255,11],[270,274,10],[279,282,11],
  [297,301,11],[294,298,9],[291,295,7],[282,290,5],
  [20,24,7],[15,19,9],[10,14,11]
];
for(const [start,end,row] of platforms){
  for(let column=start;column<=end;column++)tiles[row][column]='#';
}

// O corredor elevado termina no portao; a plataforma do E3 fica separada pela escada.
for(let column=25;column<=278;column++)tiles[5][column]='#';
for(let row=0;row<=4;row++)tiles[row][279]='K';

// Setenta moedas ficam distribuidas pelos fossos, plataformas e trechos de chao.
const coinGroups=[
  [10,12],[40,9],[55,12],[78,10],[101,12],[124,9],[147,12],
  [174,10],[198,12],[221,9],[244,12],[266,10],[286,9],[310,12]
];
for(const [center,row] of coinGroups){
  for(let offset=-2;offset<=2;offset++)tiles[row][center+offset]='o';
}

// G e nivel 1, E e nivel 2 e B e o inimigo azul nivel 3 que fecha a passagem.
const enemies=[
  [17,12,'G'],[49,10,'G'],[61,12,'E'],[92,12,'G'],
  [103,10,'E'],[135,12,'G'],[151,11,'E'],[185,9,'G'],
  [199,12,'E'],[226,12,'G'],[244,10,'E'],[286,4,'B']
];
for(const [column,row,kind] of enemies)tiles[row][column]=kind;

// H recupera energia, C ativa o checkpoint, L revela a vida extra no retorno.
tiles[10][185]='H';
tiles[12][6]='L';
tiles[12][173]='C';
tiles[12][0]='F';

window.GameLevelJungle2={
  id:'jungle-2',
  name:'Jungle - Fase 2',
  world:'Jungle',
  phase:2,
  repeats:1,
  checkpointBlock:174,
  healthCells:4,
  startingHealth:2,
  ammoDropEnemies:[3,6,8],
  ammoPickupColumns:[],
  healthDropEnemies:[12],
  healthPickupColumns:[],
  goalKills:4,
  goalCoinRatio:.5,
  bossColumn:286,
  gateColumn:279,
  returnRow:5,
  returnStartColumn:278,
  secretLifeColumn:6,
  finalRequiresReturn:true,
  regions:[
    {start:0,end:111,name:'Jungle Trail',background:'edge'},
    {start:111,end:222,name:'Deep Jungle',background:'deep'},
    {start:222,end:333,name:'Jungle Clearing',background:'clearing'}
  ],
  rows:tiles.map(row=>row.join(''))
};
})();
