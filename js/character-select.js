// Imagens usadas nos retratos da tela de selecao.
const selectionPortraitSheets = {
  original: new Image(),
  caricature: new Image()
};
selectionPortraitSheets.original.src = 'assets/selection-portraits-original.png';
selectionPortraitSheets.caricature.src = 'assets/selection-portraits.png';

const difficultyStyles = {
  difficultyEasy: { accent: '#b8ec92', background: '#254936' },
  difficultyMedium: { accent: '#ffc185', background: '#503522' },
  difficultyHard: { accent: '#ffabab', background: '#53282d' }
};

// Organiza, troca e desenha as opcoes de personagem.
window.CharacterSelect = {
  list() {
    return Object.values(window.GameCharacters).sort((a,b)=>a.selectionOrder-b.selectionOrder);
  },
  move(currentId, direction) {
    const roster = this.list();
    const index = roster.findIndex(character => character.id === currentId);
    return roster[(index + direction + roster.length) % roster.length].id;
  },
  cards(width) {
    const roster = this.list();
    const step = Math.min(250, (width - 40) / roster.length);
    return roster.map((character, i) => ({
      character,
      x: (width - roster.length * step) / 2 + i * step + 8,
      y: 127,
      w: step - 16,
      h: 248
    }));
  },
  draw(ctx, selectedId, width, height) {
    ctx.save();
    ctx.fillStyle = 'rgba(10, 25, 33, .90)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px system-ui,sans-serif';
    ctx.fillText(window.GameI18n.t('selectTitle'), width / 2, 85);

    const t = window.GameI18n.t;
    for (const { character, x, y, w, h } of this.cards(width)) {
      const selected = character.id === selectedId;
      const { rangeBlocks } = character.projectile;
      const easy = rangeBlocks === Infinity;
      const difficultyKey = easy ? 'difficultyEasy' : rangeBlocks === 7 ? 'difficultyHard' : 'difficultyMedium';
      const { accent, background } = difficultyStyles[difficultyKey];
      ctx.fillStyle = background;
      ctx.strokeStyle = accent;
      ctx.lineWidth = selected ? 3 : 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 16);
      ctx.fill();
      ctx.stroke();
      const cx = x + w / 2;
      const spritePortrait=character.selectionPortraitSet==='sprite';
      const portraitSheet=spritePortrait?character.image:selectionPortraitSheets[character.selectionPortraitSet];
      if (portraitSheet?.complete && portraitSheet.naturalWidth) {
        const cellWidth=portraitSheet.naturalWidth/(spritePortrait?character.gridColumns:4);
        const cellHeight=portraitSheet.naturalHeight/(spritePortrait?character.gridRows:1);
        const scale=Math.min((w-28)/cellWidth,138/cellHeight);
        const drawWidth=cellWidth*scale,drawHeight=cellHeight*scale;
        const sourceX=spritePortrait?0:character.selectionPortraitIndex*cellWidth;
        ctx.drawImage(portraitSheet,sourceX,0,cellWidth,cellHeight,
          cx-drawWidth/2,y+5+(138-drawHeight)/2,drawWidth,drawHeight);
      }
      ctx.fillStyle = '#fff';
      ctx.font = character.id === 'superSkinny' ? 'bold 15px system-ui,sans-serif' : character.id === 'ssg12' ? 'bold 19px system-ui,sans-serif' : 'bold 21px system-ui,sans-serif';
      ctx.fillText(t(character.nameKey), cx, y + 159, w - 12);
      ctx.fillStyle = '#cddfe0';
      ctx.font = '17px system-ui,sans-serif';
      ctx.fillText(t(character.projectile.labelKey), cx, y + 183, w - 12);
      const difficulty = t(difficultyKey);
      const range = easy ? t('rangeUnlimited') : t('rangeBlocks').replace('{blocks}', rangeBlocks);
      ctx.fillStyle = accent;
      ctx.font = 'bold 13px system-ui,sans-serif';
      ctx.fillText(difficulty + ' · ' + range, cx, y + 207, w - 12);
      if (selected) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 15px system-ui,sans-serif';
        ctx.fillText(t('selected'), cx, y + 230);
      }
    }

    ctx.fillStyle = '#fff';
    ctx.font = '16px system-ui,sans-serif';
    ctx.fillText(window.GameI18n.t('selectHint'), width / 2, 412);
    ctx.restore();
  }
};
