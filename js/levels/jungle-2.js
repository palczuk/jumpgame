(function(){
// Fase 2 da Jungle: trilha inferior de 333 blocos e retorno alto depois do E3.
const width=333,height=15,skyRows=7,returnFloor=2,arenaFloor=5,secretFloor=5,gateColumn=279;
const trailPlatformRow=10;
const tiles=Array.from({length:height},()=>Array(width).fill(' '));
const gaps=[[27,7],[69,9],[113,10],[161,10],[213,12],[259,8]];

// O piso deixa seis fossos abertos; nenhuma linha de blocos tampa os vaos.
for(let column=0;column<width;column++){
  if(gaps.some(([start,size])=>column>=start&&column<start+size))continue;
  tiles[13][column]='#';
  tiles[14][column]='#';
}

// Plataformas curtas variam os saltos sem deixar os fossos impossiveis de cruzar.
const platforms=[
  [19,23],[35,39],[47,51],[60,64],[81,85],
  [94,99],[106,110],[125,129],
  [176,180],[192,196],[204,208],[228,232],[242,246]
];
for(const [start,end] of platforms){
  for(let column=start;column<=end;column++)tiles[trailPlatformRow][column]='#';
}

// Pisadas elevadas mantem cada salto dentro do alcance do heroi.
const pitSteps=[
  [[28,30],[32,33]],
  [[70,72],[74,76]],
  [[114,116],[118,120],[122,122]],
  [[162,164],[166,168],[170,170]],
  [[214,216],[218,220],[222,224]],
  [[260,262],[264,266]]
];
for(const steps of pitSteps){
  for(const [start,end] of steps){
    for(let column=start;column<=end;column++)tiles[12][column]='#';
  }
}

// A escada do lado direito sobe da trilha inferior ate a arena do E3.
for(const [start,end,row] of [[314,319,trailPlatformRow],[309,313,9],[304,308,7],[279,303,arenaFloor]]){
  for(let column=start;column<=end;column++)tiles[row][column]='#';
}

// O retorno comeca no portao e tem vaos para saltar ate a bandeira.
const finishColumn=140;
const returnPlatforms=[[finishColumn,144],[148,174],[178,200],[204,229],[233,253],[257,278]];
for(const [start,end] of returnPlatforms){
  for(let column=start;column<=end;column++)tiles[returnFloor][column]='#';
}
// O vao diante da bandeira leva a uma plataforma discreta abaixo da rota.
for(let column=145;column<=147;column++)tiles[secretFloor][column]='#';
for(let row=0;row<arenaFloor;row++)tiles[row][gateColumn]='K';

// Setenta moedas ficam distribuidas entre a ida e a volta.
const coinGroups=[
  [10,12],[37,trailPlatformRow-1],[55,12],[83,trailPlatformRow-1],[100,12],
  [127,trailPlatformRow-1],[147,12],[178,trailPlatformRow-1],[240,12],[312,12],
  [269,returnFloor-1],[239,returnFloor-1],[216,returnFloor-1],[165,returnFloor-1]
];
for(const [center,row] of coinGroups){
  for(let offset=-2;offset<=2;offset++)tiles[row][center+offset]='o';
}

// G e nivel 1, E e nivel 2 e B e o inimigo azul nivel 3 que fecha a passagem.
const enemies=[
  [17,12,'G'],[49,trailPlatformRow-1,'G'],[61,12,'E'],[92,12,'G'],
  [103,12,'E'],[135,12,'G'],[151,12,'E'],[185,12,'G'],
  [199,12,'E'],[226,12,'G'],[244,trailPlatformRow-1,'E'],
  [249,returnFloor-1,'G'],[207,returnFloor-1,'G'],
  [156,returnFloor-1,'E'],[169,returnFloor-1,'G'],[286,arenaFloor-1,'B']
];
for(const [column,row,kind] of enemies)tiles[row][column]=kind;

// A bandeira encerra a rota alta na metade do caminho de volta.
tiles[12][184]='H';
tiles[12][173]='C';
tiles[returnFloor-1][finishColumn]='F';
const sky=Array.from({length:skyRows},()=>Array(width).fill(' '));
for(const row of sky)row[gateColumn]='K';

window.GameLevelJungle2={
  id:'jungle-2',
  name:'Jungle - Fase 2',
  world:'Jungle',
  phase:2,
  repeats:1,
  checkpointBlock:174,
  healthCells:4,
  startingHealth:2,
  ammoDropEnemies:[3,6,10],
  ammoDropEnemyLevels:[2],
  healthDropEnemies:[16],
  healthPickupColumns:[],
  goalKills:4,
  goalCoinRatio:.5,
  bossColumn:286,
  gateColumn,
  gateRows:skyRows+arenaFloor,
  returnRow:skyRows+returnFloor,
  returnStartColumn:150,
  extraLifeColumn:finishColumn+2,
  extraLifeRow:skyRows+returnFloor-1,
  entryMinRow:skyRows+secretFloor+1,
  finalRequiresReturn:true,
  regions:[
    {start:0,end:111,name:'Jungle Trail',background:'edge'},
    {start:111,end:222,name:'Deep Jungle',background:'deep'},
    {start:222,end:333,name:'Jungle Clearing',background:'clearing'}
  ],
  rows:[...sky,...tiles].map(row=>row.join(''))
};
})();
