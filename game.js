
"use strict";
const C=document.querySelector('canvas'),g=C.getContext('2d'),PI=Math.PI,T=PI*2,
{sin,cos,atan2,hypot,max,min,abs,round,floor,random}=Math,rand=(a,b)=>a+random()*(b-a),pick=a=>a[floor(random()*a.length)],clamp=(x,a,b)=>max(a,min(b,x)),dist=(a,b)=>hypot(a.x-b.x,a.y-b.y),aim=(a,b)=>atan2(b.y-a.y,b.x-a.x);
const cream='#fff4d9',gold='#ffcf74',mint='#83f8de',red='#ff7886',lilac='#d6a7ff',muted='#a3bed0',ink='#081527',font='"Noto Sans TC","Microsoft JhengHei",sans-serif',serif='"Noto Serif TC","PMingLiU",serif';
let title=new Image,arena=new Image,ice=new Image,forge=new Image,tide=new Image,shrine=new Image,sand=new Image,storm=new Image;
sand.src='sand.webp';storm.src='storm.webp';
tide.src='tide.webp';shrine.src='shrine.webp';
ice.src='ice.webp';forge.src='forge.webp';
title.src='title.webp';arena.src='arena.webp';
const track=new Audio('theme.mp3');track.loop=true;track.volume=.3;
let ctx,meta={best:0,wins:0,stars:0,level:[0,0,0],mute:false,shake:true,light:false},saved=true;
try{Object.assign(meta,JSON.parse(localStorage.getItem('moonscar_v1')))}catch{saved=false}
function save(){try{localStorage.setItem('moonscar_v1',JSON.stringify(meta))}catch{saved=false}}
function unlock(){if(meta.mute)return;try{if(!ctx)ctx=new AudioContext();if(ctx.state=='suspended')ctx.resume();if(track.paused&&track.getAttribute('src'))track.play().catch(()=>{})}catch{}}
function fx(f,end,d=.09,v=.035,type='sine'){
 if(!ctx||meta.mute)return;
 let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime;
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);
 a.gain.value=v;a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+d);
}
function toggle(){meta.mute=!meta.mute;if(meta.mute)track.pause();else unlock();save()}
function full(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function path(points,c,l=0){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(l){g.strokeStyle=c;g.lineWidth=l;g.stroke()}else{g.closePath();g.fillStyle=c;g.fill()}}
function line(x,y,X,Y,c,w=1){path([[x,y],[X,Y]],c,w)}
function circle(x,y,r,c,w=0,sy=1){g.beginPath();g.ellipse(x,y,r,r*sy,0,0,T);if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}}
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,a)}
function star(x,y,r,c=gold){path([[x,y-r],[x+r*.24,y-r*.24],[x+r*.8,y],[x+r*.24,y+r*.24],[x,y+r],[x-r*.24,y+r*.24],[x-r*.8,y],[x-r*.24,y-r*.24]],c)}
function diamond(x,y,r,c,w=0){path([[x,y-r],[x+r,y],[x,y+r],[x-r,y],[x,y-r]],c,w)}
function text(s,x,y,z=14,c=cream,align='center',weight=600,f=font,outline=0){
 g.font=weight+' '+z+'px '+f;g.textAlign=align;g.textBaseline='middle';if(outline){g.strokeStyle='#081225';g.lineWidth=outline;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)
}
function panel(x,y,w,h,fill='#09172bf8',edge='#907656',n=6){
 let a=[[x+n,y],[x+w-n,y],[x+w,y+n],[x+w,y+h-n],[x+w-n,y+h],[x+n,y+h],[x,y+h-n],[x,y+n],[x+n,y]];
 path(a,fill);path(a,edge,1.25)
}
let ghosts=[],flashes=[],kickDir=0;
let screen='title',time=0,buttons=[],mouse={x:-1,y:-1},held=false,keys={},focus=-1,run,p,enemies,shots,particles,hazards,slashes,words,loot,stats,bagFrom,sel=-1,over=-1,drag=-1,shake=0,notice='',nt=0,won=false,helpFrom,backTo;
function change(s){if(p){p.buffer=p.rollBuffer=p.castBuffer=0;p.cursor=null;}screen=s;focus=-1;held=false;keys={};buttons=[];drag=sel=over=-1;nt=0}
function msg(t){notice=t;nt=2.5}
function hit(x,y,w,h){let i=buttons.length;return focus<0?mouse.x>=x&&mouse.y>=y&&mouse.x<x+w&&mouse.y<y+h:focus===i}
function button(x,y,w,h,label,action,primary=false,z=15){
 let hot=hit(x,y,w,h);buttons.push({x,y,w,h,action});
 let c=primary?ink:(hot?gold:cream);
 panel(x,y+3,w,h,'#030a17','#030a17');
 panel(x,y,w,h,primary?hot?'#ffeda8':'#efbe69':hot?'#253656':'#0c1b32ea',primary?'#ffe9a8':hot?gold:'#647387');
 if(primary){panel(x+3,y+3,w-6,h-6,'#ffffff00','#b47f3e',4);diamond(x+17,y+h/2,3.5,'#906432');diamond(x+w-17,y+h/2,3.5,'#906432')}
 if(hot&&!primary){star(x+12,y+h/2,4);star(x+w-12,y+h/2,4)}
 text(label,x+w/2,y+h/2-.5,z,c,'center',750)
}
function ornament(x,y,w){for(let i of [-1,1]){line(x+i*13,y,x+i*w,y,'#cfab68');diamond(x+i*w,y,2,gold);diamond(x+i*18,y,3,gold)}star(x,y,8)}
function head(label,sub){text(label,480,76,32,cream,'center',900,serif);text(sub,480,118,14,muted);ornament(480,37,72)}


// Pixel sprites are drawn from small indexed patterns. Feet, tails and weapons animate separately.
const colors={k:'#100f26',o:'#f37b32',O:'#bf4228',a:'#ffb64d',w:'#fff2cb',W:'#ffe0ab',m:mint,t:'#1fc8b5',T:'#117186',b:'#284276',B:'#162447',g:gold,r:'#fb5464',R:'#a52551',p:'#a161db',P:'#563394',v:lilac,s:'#8798b5',S:'#42517b',l:'#cbeaff',G:'#93ec75',h:'#44af75',H:'#237067'};
const maps={
 phoenix:[
 '......k...k...k......',
 '.....kgk.kgk.kgk.....',
 '.....kvgkgwgkgvk.....',
 '..kk.kPvvgwgvvPk.kk..',
 '..kpkPppvlglvppPkpk..',
 '..kvvvppvvgvvppvvvk..',
 '...kklvPppgppPvlkk...',
 '...kPkkkPvgvPkkkPk...',
 '....kPgkkPvPkkgPk....',
 '....kvwggkgkggwvk....',
 '.....kvllkgkllvk.....',
 '.....kPvlkgklvPk.....',
 '....kppvllkllvppk....',
 '...kppPlggggglPppk...',
 '...kkPklgmwmglkPkk...',
 '....kkklgmmmglkkk....',
 '......kvlgtglvk......',
 '.......kvlglvk.......',
 '........kvvvk........',
 '.........kvk.........',
 '..........k..........'],
 queen:[
 '...k.....k.....k...',
 '..klk...kmk...klk..',
 '..ktlk.klwtk.kltk..',
 '..kTtlklwmltkltTk..',
 '...kmtmmtmtmmtmk...',
 '...kBbbgggggbbBk...',
 '..kltBkkkkkkkBtlk..',
 '..klbbkmmkmmkBblk..',
 '..kmbBkkkkkkkBtmk..',
 '..kTtBbklllkbBtTk..',
 '.kltBbltmgmtlbBtlk.',
 '.kmBblmtkgktmlbBmk.',
 'kmtkbmtBklkBtmbktmk',
 'ktkkmtBbkmkbBtmkktk',
 'kkkltBbbkTkbbBtlkkk',
 '..ktBbbtmwmtbbBtk..',
 '.klBbttmwgwmttbBlk.',
 '.kkkttmmtTtmmttkkk.',
 '....kkkkkkkkkkk....'],
 titan:[
 'k....kk.....kk....k',
 'kok.kgak...kagk.kok',
 'kOakgOOkkkkkOOgkaOk',
 '.kOgSkkSSSSSkkSgOk.',
 '..kkSkSSgggSSkSkk..',
 '.kSSgkBkrrrkBkgSSk.',
 'kgSkBkkkgggkkkBkSgk',
 'kOSkgkagkkkgakgkSOk',
 'kRkkSkkrgggrkkSkkRk',
 'kkkSSSkkkkkkkSSSkkk',
 'kgSkBkSSgggSSkBkSgk',
 'kSSkBSkgwwwgkSBkSSk',
 'kBkgkBkogwgokBkgkBk',
 'kgSBkBSkorokSBkBSgk',
 'kOOgkkSSkrkSSkkgOOk',
 'kkkkkBgSSSSSgBkkkkk',
 '...kSgggkkkgggSk...',
 '...kBBBBk.kBBBBk...',
 '...kkkkkk.kkkkkk...'],
 fox:[
 '..kk..........kk..',
 '..kbk........kbk..',
 '..kOok......koOk..',
 '..koWokkkkkkoaok..',
 '..koaoaaaaaaoWok..',
 '..kOoooaaaooooOk..',
 '.kOoooooaoooooook.',
 '.koookkoooookkook.',
 'kooowklowwwolkwoOk',
 '.kwwwkkwwkwwkkwwk.',
 '..kWWwwwkkkwwWWk..',
 '...kkWwwwwwwWkk...',
 '..kTtmmttttttTk...',
 '...kTtttttmTTk....',
 '..kBbTTTtgTBbok...',
 '..kOBbbBgbBBOWk...',
 '..kwkBgBBBBkgwk...',
 '...kgggggggggk....',
 '..kBBBBkWwkBBBk...',
 '..kkkkk.kk.kkkk...'],
 tail:['.kkk......','kwwwkk....','kwwwwak...','kWwaoook..','.kaaooook.','.koooooook','..kOooooOk','...kkOOOk.','.....kkk..'],
 bud:['........kk.....','...kkk.kGhk....','..kGGhkhHk.....','...kkkhkk......','....kHHHkkk....','..kkGmmGGhhk...','.kGmwwGGGGhhk..','.kGwGGGGGGGhhk.','kGGGhGGGGhGghk.','kGGkkGGGkkGghhk','kGhkkGhGkkGhhhK','khhGGkkkGGhhhHk','.kHhhhhhhhhHHk.','..kkHHHHHHHkk..','....kkkkkkk....'],
 bat:['..kk.......kk..','..kvk.....kvk..','..kpvkkkkkvpk..','..kppvvvvvppk..','.kPpppppppppPk.','.kPBkkkkkkkBPk.','kPPkrrkkkrrkPPk','kPPkggkkkggkPPk','.kPBkwkkkwkBPk.','..kkPPpppPPkk..','....kPk.kPk....','.....k...k.....'],
 wing:['kk........','kvkk......','kppvkk....','kPpppvkk..','.kPppppvkk','.kPPpPpPPk','..kPkPpkPk','..kk.kPk.k','......k...'],
 mage:['.......kk.......','......kllk......','.....kbllbk.....','....kbbssbbk....','...kBbmtmtbBk...','...kBBbmtbBBk...','..kkBBbgbbBBkk..','.kgsggggggggsgk.','kkBBkkkkkkkkBBkk','..kbkmmkkmmkbk..','..kBkttkkttkBk..','...kBkkkkkkBk...','..kbbBsggsBbbk..','.kBbBbBttBbBbBk.','.kgBBbBttBbBBgk.','..kBbBsggsBbBk..','.kBbsBBbbBBsbBk.','.kkkkkkkkkkkkkk.'],
 brute:['kk...............kk','kwk.............kwk','kWWkk..kkkkk..kkWWk','kgggkkgllsllgkkgggk','.kkgSSlllslllSSgkk.','..kSsssssWsssssSk..','..kSSSsssgsssSSSk..','..kgkkkkkgkkkkkgk..','..kSkrrrkkkrrrkSk..','..kSkgggkkkgggkSk..','.kkSkkkkkgkkkkkSkk.','kslgSSSgsssgSSSglsk','ksSkkSgSSSSSgSkkSsk','kSkkgkkkkrkkkkgkkSk','kgkSkgSsgggsSgkSkgk','kkkSkSSSSgSSSSkSkkk','..kkkgggggggggkkk..','...kSSSkk.kkSSSk...','...kkkkk...kkkkk...'],
 crown:['.kk...............kk.','.kgk......k......kgk.','.kWgk....kwk....kgWk.','.kWggk..kgwgk..kggWk.','..kgsgkkgggggkkgsgk..','..kggrggggvggggrggk..','...kkkkkkkkkkkkkkk...'],
 sword:['...........kwk','..........kmwk','.........kmwk.','........kmwk..','.......kmwk...','......kmwk....','..kk.kmwk.....','..kgkmwk......','...kgwk.......','....kgk.......','...kTkgk......','..kTk.kk......','.kgk..........','..k...........'],
 bow:['....kkk.......','....kagkkk....','....kWkoagk...','.....kWkkogk..','.....kw..kogk.','.....kw...kgk.','.....kw...ktk.','.....kw...ktk.','.....kw...kgk.','.....kw..kogk.','.....kWkkogk..','....kWkoagk...','....kagkkk....','....kkk.......'],
 staff:['.........kkk..','.......kkvmvk.','......kgkpmvk.','......kgPppkgk','......kggkkgk.','.......kgggk..','......kgkkk...','.....kgk......','....kbk.......','...kbk........','..kbk.........','.kgk..........','..k...........'],
 heart:['..kkk..kkk..','.kwwrkkrrrk.','kwrrrrrrrrrk','krwrrrrrrRrk','krrrrrrrRRRk','.krrrrrRRRk.','..krrrRRRk..','...krRRRk...','....kRRk....','.....kk.....'],
 gem:['.....kk.....','....kwwk....','...kwmmmk...','..kwmmtmtk..','.kwmmmtmttk.','kwmmmttttTTk','.kmttttTTTk.','..ktttTTTk..','...ktTTTk...','....kTTk....','.....kk.....'],
 leaf:['........kkk.','......kkGGk.','....kkGmGhk.','...kGmmGGhk.','..kGmmGkhHk.','..kGGGkhHk..','..khGkhHHk..','..kHkhHkk...','...kkkK.....','..kk........'],
 fire:['.....k......','.....krk....','....krork...','..k.krork...','.krkroaork..','.krroaagork.','kRroagwgaok.','kRrogwwggok.','.kRogwwgok..','..kRogook...','...kkkkk....'],
 rune:['..kkkkkkkk..','.kllssssssk.','.ksbbggbbSk.','.ksbgwwgbSk.','.ksgwmmtgSk.','.ksbgttgbSk.','.ksbbggbbSk.','.ksbbbbbbSk.','.kSSSggSSSk.','..kkkkkkkk..'],
 bolt:['......kkkk.','.....kwggk.','....kwggk..','...kwggk...','..kwggkkkk.','.kwgggggk..','.kkkkggk...','...kggk....','..kgak.....','.kgk.......','.kk........'],
 coin:['...kkkk...','..kwwwgk..','.kwgaagak.','kwgagagoak','kwgagagoak','kgaggggoak','.kgaaaook.','..kaoook..','...kkkk...'],
 vial:['...kkkk...','..kggggk..','...kwwk...','..klwwlk..','.klrrrrlk.','kwrrwrRRRk','klrwrrrrRk','klrrrrRRRk','.klRRRRlk.','..kkkkkk..']
};
// Rasterize each tiny palette once. A canvas filter per pixel is costly on hit.
const spriteCache=new Map();
let hitPalette=false;
function sprite(name,x,y,s=2,flip=false,pal=null){
 const id=name+(pal?JSON.stringify(pal):'')+(hitPalette?'!':'');
 let tile=spriteCache.get(id);
 if(!tile){
  const a=maps[name];
  tile=document.createElement('canvas');tile.width=a[0].length;tile.height=a.length;
  const b=tile.getContext('2d');
  for(let j=0;j<a.length;j++){
   for(let i=0;i<a[j].length;i++){
    let ch=a[j][i];if(ch==='.')continue;
    b.fillStyle=hitPalette?(ch==='k'?'#452641':'#fff8de'):pal?.[ch]||colors[ch]||colors.k;
    b.fillRect(i,j,1,1)
   }
  }
  spriteCache.set(id,tile)
 }
 g.save();g.translate(round(x),round(y));if(flip)g.scale(-1,1);
 g.imageSmoothingEnabled=false;
 g.drawImage(tile,-tile.width*s/2,-tile.height*s/2,tile.width*s,tile.height*s);
 g.restore()
}
const weapons=[
 ['sword','潮月刃','近戰 ・ 三段斬','第三擊環斬並斬落敵彈','月輪斬','大範圍連斬並擊退敵人',24,.31,4.5,mint],
 ['bow','逐風弓','遠程 ・ 貫穿','箭矢可貫穿三個目標','流星雨','連射三波扇形穿透箭',17,.24,5,gold],
 ['staff','星燼杖','魔法 ・ 爆破','命中時炸傷附近敵人','星隕術','在敵人腳下降下隕星',31,.49,5.5,lilac]
];
const relic=[
 ['fire','餘燼之心','攻擊力 +',18,'%',red],
 ['leaf','風精之葉','攻擊速度 +',20,'%',mint],
 ['gem','霜晶','暴擊率 +',14,'%',mint],
 ['heart','琥珀果','生命上限 +',28,'',red],
 ['bolt','雷鳥之羽','命中時有機率引雷 ',18,'%',gold],
 ['rune','月光石板','相鄰遺物效果 +',50,'%',gold],
 ['vial','緋紅露水','擊殺回復生命 +',2,'',red],
 ['bow','獵手之弦','技能冷卻縮短 ',15,'%',gold],
 ['staff','夜行枝','移速與閃避恢復 +',15,'%',lilac],
 ['sword','碎星鋒','暴擊傷害 +',70,'%',lilac]
];
const adjacent=(i,j)=>abs(floor(i/4)-floor(j/4))+abs(i%4-j%4)===1;
function power(i){let v=run.bag[i];if(v==null)return 0;let n=1;if(v!==5)run.bag.forEach((k,j)=>{if(k===5&&adjacent(i,j))n+=.5});return n}
function boost(){
 let a=relic.map(()=>0);run.bag.forEach((k,i)=>{if(k!=null)a[k]+=power(i)*relic[k][3]});
 if(run.perks){
  if(run.pact===2)a[7]+=15;
  if(run.pact===3){a[0]+=55;a[3]-=30;a[6]+=2}
  let l=run.perks;a[0]+=20*l[3];a[3]+=20*l[4];a[1]+=12*l[5];a[8]+=4*l[5];
  a[7]+=10*l[6];a[6]+=l[8];a[2]+=9*l[9];a[9]+=20*l[9]
 }
 if(run.bless){
  let k=run.bless;a[0]+=20*k[0];a[1]+=15*k[4];a[8]+=5*k[4];a[7]+=12*k[5]
 }
 let hp=100+meta.level[0]*10+a[3];
 stats={hp,dmg:weapons[run.w][6]*(1+meta.level[1]*.05+a[0]*.01+run.boon.filter(i=>i===0).length*.22),delay:weapons[run.w][7]/(1+a[1]*.01),crit:min(1,.1+a[2]*.01),zap:a[4]/100,heal:a[6],cd:weapons[run.w][8]*max(.35,1-a[7]/100),speed:163*(1+a[8]/100),dash:.95/(1+a[8]/100),mult:1.8+a[9]/100};
 if(run.pact===1)stats.dash*=.7;
 p.hp=min(p.hp,hp)
}


const rooms=['苔光庭院','徘徊石廊','暮色迴廊','星落花園','寂靜王庭','蝕月祭壇','琉璃冰湖','霜雪長橋','冰鏡神殿','熾鐵工坊','流火深井','焚星熔爐','天穹星臺'];
const waves=[['0000','0010'],['00110','02011'],['00101'],['102210','300321'],['13021'],['4'],['51015'],['155203','315251','35135'],['4'],['61063'],['61325'],['4'],['4']];
const bosses={5:'蝕月王  ・  赫冕',8:'冰鏡巫后  ・  凜華',11:'焚星巨像  ・  燼鐵',12:'觀星者  ・  朔瞳',16:'巨鉗領主  ・  銅錨',20:'九尾祭司  ・  丹霞',25:'沙時計守衛  ・  晝砂',30:'萬雷之凰  ・  鳴霄'};
const modes=['十二層遠征','冰湖遠征','頭目連戰','無盡遠征','潮汐群島','裂隙試煉'];
let mode=0;
// The endless expedition stores its depth separately from the arena artwork index.
const trials={
 fight:['掃蕩','擊敗兩波守衛'],seal:['封印','站進三座金色法陣'],collect:['尋寶','拾取七顆青色晶石'],
 survive:['堅守','撐到倒數結束'],hunt:['狩獵','擊敗金冠精英'],guide:['引路','跟著白狐累積 12 秒'],boss:['王座','擊敗守塔頭目']
};
const risks=['平穩','疾行','隕火','伏兵'];
const talents=[
 ['gem','衛星','增加一顆環繞攻擊的星體',mint,4],
 ['bolt','落雷','每 3 秒雷擊最近的敵人',gold,5],
 ['fire','焰步','閃避落地時爆炸',red,5],
 ['sword','磨刃','基礎攻擊力 +20%',gold,Infinity],
 ['heart','生機','生命上限 +20，回復 35',red,Infinity],
 ['leaf','迅風','攻速 +12%，移速 +4%',mint,6],
 ['staff','星詠','技能冷卻縮短 10%',lilac,5],
 ['rune','冰甲','每層增加一面護盾','#99dfff',3],
 ['vial','汲取','擊殺敵人回復 1 點生命',red,3],
 ['bow','穿心','暴擊率 +9%，暴傷 +20%',gold,7],
 ['crown','迴響','施放技能時射出一圈穿透箭',lilac,4]
];
const oaths=[
 ['rune','守夜',0,'每層獲得兩面護盾，另帶一瓶藥水。',mint],
 ['fire','焰行',3,'閃避冷卻縮短 30%，開局取得焰步。',gold],
 ['gem','星使',5,'開局取得衛星與落雷，技能冷卻縮短 15%。',lilac],
 ['heart','血月',10,'生命上限 −30，基礎攻擊 +55%，每次擊殺回復 2。',red]
];
let oath=0;
function endless(){mode=3;if(meta.trail)resumeTrail();else change('oaths')}
function oathsMenu(){
 head('無 盡 星 契','最高通過 '+(meta.depth||0)+' 層　◆　每局挑一份星契。突破指定層數後，往後開局都能選用。');
 oaths.forEach(([icon,n,req,desc,c],i)=>{
  let y=147+i*75,on=(meta.depth||0)>=req,b=hit(139,y,682,64);
  buttons.push({x:139,y,w:682,h:64,action:()=>{
   if(!on)return msg('無盡遠征通過 '+req+' 層即可解鎖');
   oath=i;change('choose')
  }});
  panel(139,y,682,64,b?'#1d3145':'#09172bf7',b?gold:on?c:'#4c5671');
  sprite(icon,179,y+32,2.55);
  text(n,218,y+32,18,on?c:muted,'left');
  text(desc,291,y+32,14,on?cream:muted,'left');
  text(on?'選擇  '+(i+1):req+' 層解鎖',794,y+32,14,on?gold:muted,'right')
 });
 button(390,464,180,41,'返回主畫面',()=>change('title'))
}
function checkpoint(){
 let {w,f,pact,cleared,kills,bonus,art,charm,coins,bag,elapsed,perks,offers}=run;
 meta.trail={w,f,pact,cleared,kills,bonus,art,charm,coins,bag:bag.slice(),elapsed,perks:perks.slice(),offers,hp:p.hp,pots:p.pots};
 meta.depth=max(meta.depth||0,cleared);save()
}
function resumeTrail(){
 let {hp,pots,...r}=meta.trail;
 run={...r,bag:r.bag.slice(),perks:r.perks.slice(),mode:3,boon:[],stars:0,hard:false};
 p={hp,pots,r:11,face:1,ang:0,walk:0};
 boost();change('crossroads')
}
function draft(){
 const depth=run.cleared+1,king=depth%5===0;
 let pool=talents.map((_,i)=>i).filter(i=>run.perks[i]<talents[i][4]);
 let tasks=['hunt','guide','fight','seal','collect','survive'];
 const take=a=>a.splice(floor(random()*a.length),1)[0];
 let biomes=[0,1,2],mods=[1,2,3];
 run.offers=Array.from({length:3},(_,i)=>{
  let area=take(biomes),task=king?'boss':take(tasks),f=depth%10===0?12:king?[5,8,11][area]:pick([[0,1,2,3,4],[6,7],[9,10]][area]);
  let perk=take(pool);
  if(!pool.length)pool.push(3,4);
  return {f,task,perk,risk:i===0?0:take(mods),coins:[18,35,35][i]}
 });
 checkpoint()
}
function newTrail(){
 run.perks=talents.map(()=>0);run.f=0;run.coins=25;run.offers=[];run.pact=oath;
 if(oath===0)p.pots++;else run.charm=-1;
 if(oath===1)run.perks[2]=1;
 if(oath===2)run.perks[0]=run.perks[1]=1;
 boost();p.hp=stats.hp;
 change('crossroads');draft()
}
function embark(i){
 const choice=run.offers[i];
 run.path=choice;run.f=choice.f;run.perks[choice.perk]++;boost();
 if(choice.perk===4)p.hp=min(stats.hp,p.hp+35);
 room()
}
function prepareTrail(){
 const {task,risk}=run.path,d=run.cleared;
 run.task=task;run.goal=task==='guide'?12:18+min(14,d);run.escort=0;
 run.lightning=1.5;run.event=2.7;run.eclipse=3.5;run.rays=[];run.storm=3;run.wisp={x:480,y:285};
 p.shield+=run.perks[7];
 const types=['00112','33110','02051','63021','51203','56011','31621'];
 const pack=()=>pick(types)+(d>=6?pick(['1','2','5','6']):'')+(d>=15?'3':'');
 run.set=task==='boss'?['4']:task==='fight'?[pack(),pack()]:[pack()];
 run.hard=false
}
function beginHunt(){
 const e=enemies.find(e=>e.t===3)||enemies[0];
 e.marked=e.elite=true;e.hp=e.max=round(590*(1+run.cleared*.17+run.cleared**2*.005));e.r+=4
}
function clearTrail(){
 run.coins+=run.path.coins;run.bonus+=run.path.risk?1:0;
 if(run.cleared%5===0){
  run.bonus+=3;p.hp=min(stats.hp,p.hp+45);p.pots++;
  let j=run.bag.indexOf(null);
  if(j>=0){run.bag[j]=pick([0,1,2,3,4,5,6,7,8,9]);boost()}else run.coins+=60
 }
 let unlocked=oaths.find(o=>o[2]===run.cleared&&o[2]>(meta.depth||0));
 change('crossroads');draft();fx(410,1100,.33);
 if(unlocked)msg('已永久解鎖「'+unlocked[1]+'」星契，下局可選！')
}
function tally(){return run.bonus+run.cleared+floor(run.kills/12)}
function bankTrail(retire){
 won=false;run.stars=tally();run.retired=retire;
 meta.stars+=run.stars;meta.depth=max(meta.depth||0,run.cleared);
 delete meta.trail;save();change('end');fx(330,retire?900:80,.55)
}
// A band hits only its red zone. The green gap and both sides stay safe.
function eclipse(dt){
 if(run.cleared<10||run.wait)return;
 if((run.eclipse-=dt)<=0){
  run.eclipse=max(3.4,6.5-.085*run.cleared);
  const vertical=random()<.5;
  const ray=(v,t)=>({v,axis:v?p.x:p.y,gap:v?rand(163,411):rand(165,795),t,max:t});
  run.rays.push(ray(vertical,1.38));
  if(run.cleared>=20)run.rays.push(ray(!vertical,1.92));
  fx(333,677,.38)
 }
 for(let b of run.rays){
  b.t-=dt;
  if(b.t<=0){
   let d=abs((b.v?p.x:p.y)-b.axis),along=abs((b.v?p.y:p.x)-b.gap);
   if(d<49&&along>57)hurt(23);
   if(screen!=='play')return;
   for(let k=b.v?90:61;k<(b.v?490:909);k+=26)
    if(abs(k-b.gap)>57)burst(b.v?b.axis:k,b.v?k:b.axis,lilac,4,135);
   fx(690,90,.21)
  }
 }
 run.rays=run.rays.filter(r=>r.t>0)
}
function drawRays(){
 for(let b of run.rays){
  const t=1-b.t/b.max;
  g.save();
  if(b.v)g.transform(0,1,1,0,0,0);
  const lo=b.v?85:51,hi=b.v?487:909;
  g.translate(0,b.axis);
  for(let [a,z] of [[lo,b.gap-57],[b.gap+57,hi]]){
   rect(a,-49,z-a,98,'#ea367544');
   rect(a,-49*t,z-a,98*t,'#ff456372');
   for(let d of [-49,49])line(a,d,z,d,red,2);
   for(let k=a+12;k<z-6;k+=28)diamond(k,0,3+6*t,cream);
  }
  rect(b.gap-57,-49,114,98,'#50eec53b');
  for(let d of [-57,57])line(b.gap+d,-49,b.gap+d,49,mint,3);
  g.restore();
  text('安全通道',b.v?b.axis:b.gap,b.v?b.gap:b.axis,13,mint,'center',800,font,4)
 }
}
function trailLogic(dt){
 const {task,risk}=run.path;
 if((run.event-=dt)<=0){
  run.event=risk===2?2.5:5;
  if(risk===2){danger(p.x,p.y,54,.95);danger(rand(125,835),rand(145,415),62,1.24)}
  if(risk===3&&enemies.length<8)spawn(pick(['11','60','52']))
 }
 if(task==='guide'){
  const w=run.wisp,t=run.timer;
  w.x=480+287*sin(.48*t);w.y=285+125*sin(.96*t);
  if(dist(w,p)<=85)run.escort+=dt;
  if(run.escort>=run.goal)return true
 }
 return task==='hunt'&&!enemies.some(e=>e.marked)
}
function orbit(i){
 let a=run.timer*3.4+T*i/run.perks[0];
 return {x:p.x+cos(a)*83,y:p.y+sin(a)*83}
}
function companions(dt){
 let l=run.perks;
 if(l[1]&&(run.lightning-=dt)<=0){
  const e=nearest(p);
  if(e&&e.spawn<=0){
   run.lightning=3;
   slashes.push({line:true,x:e.x-20,y:e.y-155,X:e.x,Y:e.y,t:.2,max:.2,col:gold});
   sweep(e,0,PI,72,stats.dmg*(1.5+l[1]),gold,36);burst(e.x,e.y,gold,14)
  }
 }
 for(let i=0;i<l[0];i++){
  let b=orbit(i);
  for(let e of enemies)if(e.spawn<=0&&e.hp>0&&dist(e,b)<e.r+12&&run.timer>=(e.orbitHit||0)){
   e.orbitHit=run.timer+.31;damage(e,stats.dmg*.84,aim(p,e),37)
  }
 }
}
function drawTrail(){
 if(run.task==='guide'){
  const w=run.wisp,c=dist(w,p)<=85?mint:gold;
  circle(w.x,w.y,85,c+'24');circle(w.x,w.y,85,c,2);
  glow(w.x,w.y,48,c+'99');sprite('fox',w.x,w.y+sin(time*6)*3,1.6,cos(run.timer*.48)<0,{o:'#e4fbff',a:'#fcfffd',O:'#63afcf',B:'#4474b3',k:'#152745'});
  text('跟隨白狐',w.x,w.y-31,13,c,'center',800,font,4)
 }
 for(let i=0;i<run.perks[0];i++){
  let b=orbit(i);glow(b.x,b.y,20,'#7bfaffbb');diamond(b.x,b.y,10,mint);star(b.x,b.y,8,cream)
 }
 for(let e of enemies)if(e.marked){
  sprite('crown',e.x,e.y-47,1.7);
  circle(e.x,e.y+12,e.r+9,gold,1.6,.43)
 }
}
function crossroads(){
 let depth=run.cleared+1,king=depth%5===0;
 ornament(480,29,76);
 text('無盡遠征　·　第 '+depth+' 層'+(king?'　王座':'　廊道'),480,67,29,cream,'center',900,serif);
 text('生命 '+p.hp+' / '+stats.hp+'　　藥水 '+p.pots+'　　金幣 '+run.coins+'　　星火 '+tally()+'　　最高通過 '+(meta.depth||0)+' 層',480,105,14,gold);
 text(depth>10?'星蝕降臨　◆　離開紅色光帶或躲入綠色缺口。'+(depth>20?'留意第二道交叉光帶！':'小心險路上的額外攻擊。'):'進入前取得卡片強化，持續至本次遠征結束。險路過關多得 1 星火。',480,135,14,muted);
 run.offers.forEach(({f,task,perk,risk,coins},i)=>{
  let x=73+i*275,w=264,y=160,b=hit(x,y,w,233),X=x+w/2;
  let [icon,name,desc,c]=talents[perk];
  buttons.push({x,y,w,h:233,action:()=>embark(i)});
  panel(x,y,w,233,b?'#18304a':'#0a192efa',b?gold:risk?'#ae6965':'#578f99',10);
  text((i+1)+'　'+(king?bosses[f].split(' ')[0]:rooms[f])+' · '+trials[task][0],X,187,18,cream);
  text(king?bosses[f]:trials[task][1],X,215,14,muted);
  line(x+22,239,x+w-22,239,'#445570');diamond(X,239,4,gold);
  glow(X-52,282,35,c+'51');sprite(icon,X-52,282,2.5);
  text(name+'  '+(run.perks[perk]+1)+' 級',X+23,282,17,c);
  text(desc,X,317,14,cream);
  text(['平穩','敵人加速','隕火追擊','伏兵增援'][risk]+'　◆　+'+coins+' 金',X,364,14,risk?red:mint)
 });
 const shop=(cost,fn)=>{
  if(run.coins<cost)return msg('金幣不足');
  run.coins-=cost;fn();checkpoint()
 };
 button(73,413,153,39,'買藥水　60 金',()=>shop(60,()=>p.pots++),false,14);
 button(238,413,153,39,'換路線　30 金',()=>shop(30,draft),false,14);
 button(403,413,153,39,'背包與強化  B',()=>openBag('crossroads'),false,14);
 button(568,413,153,39,'存檔回主畫面',()=>{checkpoint();if(saved)change('title');else msg('無法保存，請先結算星火')},false,14);
 button(733,413,153,39,'結算離塔',()=>change('retire'),false,14);
 text(saved?'已自動儲存　◆　下次從主畫面選「繼續無盡」　◆　每五層擊敗頭目可補血、補藥':'無法保存進度，離開前請先結算',480,488,13,saved?muted:red)
}
function retire(){
 panel(240,152,480,233);
 text('結算無盡遠征？',480,208,24,gold);
 text('領取 '+tally()+' 星火後，本局結束並清除本次無盡存檔。',480,255,15,cream);
 button(283,303,182,44,'繼續遠征',()=>change('crossroads'),true);
 button(495,303,182,44,'確認結算',()=>bankTrail(true))
}
function trailStats(){
 head('遠 征 強 化',oaths[run.pact][1]+'星契　◆　'+oaths[run.pact][3]);
 talents.forEach(([icon,name,desc,c],i)=>{
  let x=89+i%2*403,y=152+floor(i/2)*47,k=run.perks[i];
  panel(x,y,379,41,'#0b192e',k?c:'#364459');
  sprite(icon,x+24,y+21,1.85);
  text(name+' ×'+k,x+50,y+21,14,k?c:muted,'left');
  text(desc,x+143,y+21,13,k?cream:muted,'left')
 });
 button(390,460,180,41,'回到背包',()=>change('bag'),true)
}

// Tidal islands. Routes, records and rewards are separate from the endless save.
const islands=[
 ['拾潮碼頭','歸港','撿起三顆珍珠，逐一送回中央貝殼。',20,'00112','pearl'],
 ['破浪棧橋','穿環','按方向和空白鍵，依序閃過五個光環。',17,'11051','gates'],
 ['燈船海峽','砲戰','清除三波守軍，按 L 將砲彈反射回去。',30,'13012','cannon'],
 ['沉錨港灣','王座','擊敗巨鉗領主，小心鉗擊和側面砲火。',28,'4','crab'],
 ['楓火參道','傳燈','從中央取火，依序點亮四盞石燈。',22,'12511','lantern'],
 ['霧隱社庭','守燈','守住中央燈火 30 秒，阻擋紫色噬火靈。',30,'01','guard'],
 ['赤葉狩場','追獵','擊倒三位金冠守衛，躲開追蹤火陣。',32,'1032','hunt3'],
 ['千狐本殿','王座','擊敗九尾祭司，辨認分身射出的交叉火線。',38,'4','kitsune']
];
let port=0, tempest=false;
const voyage=()=>meta.isles?.[tempest?1:0]||[];
const navigable=i=>i===0||!!voyage()[i-1];
const scoreSea=()=>voyage().reduce((n,o)=>n+(o?.stars||0),0);
const isBoss=i=>i===3||i===7;
function chart(){
 mode=4;change('chart')
}
function launch(i){
 if(!navigable(i))return msg('先通過前一關即可解鎖');
 port=i;change('choose')
}
function seaMap(){
 const pages=voyage();
 const active=pages.findIndex(x=>!x);
 const next=active<0?min(7,pages.length):active;
 panel(33,22,894,496,'#071428de','#8a7858',13);
 text('潮 汐 群 島',480,72,32,cream,'center',900,serif);
 text((tempest?'暴風航線':'初航')+'　◆　'+scoreSea()+' / 24 星　◆　'+(tempest?'敵人耐力提高、隕火追擊、無起始護盾':meta.isles?.[0]?.[7]?'暴風航線已解鎖':'通過第八關可開啟暴風航線'),480,105,14,gold);
 for(let row=0;row<2;row++){
  let y=139+row*143;
  for(let j=0;j<4;j++){
   let i=row*4+j,x=68+j*209,c=row?gold:mint,w=196,h=126;
   let rec=pages[i],open=navigable(i),b=hit(x,y,w,h);
   buttons.push({x,y,w,h,action:()=>launch(i)});
   panel(x,y,w,h,b?'#224051':row?'#2c1c30':'#0e2d40',b?gold:open?c:'#536078',8);
   g.save();g.beginPath();g.rect(x+5,y+5,w-10,47);g.clip();
   g.globalAlpha=open?.98:.38;g.drawImage(row?shrine:tide,x+4,y+4,w-8,101);
   rect(x+4,y+4,w-8,49,'#030c1759');g.restore();
   let X=x+w/2;
   text('0'+(i+1)+'　'+islands[i][0],X,y+31,17,open?cream:muted,'center',800,serif,3);
   text(islands[i][1]+'　·　'+(rec?(rec.best/10).toFixed(1)+' 秒':open?'可挑戰':'未解鎖'),X,y+74,14,open?c:muted);
   for(let k=0;k<3;k++)star(X+(k-1)*25,y+103,9,k<(rec?.stars||0)?gold:'#516278')
  }
 }
 let h=buttons.findIndex(inside),i=focus>=0&&focus<8?focus:h>=0?h:next;
 text(islands[i][2]+'　◆　目標 '+islands[i][3]+' 秒',480,430,14,cream);
 button(82,456,195,40,'返回主畫面',()=>change('title'));
 button(382,456,196,40,tempest?'切回初航':'暴風航線',()=>{
  if(!meta.isles?.[0]?.[7])return msg('初航第八關通關後開放');
  tempest=!tempest;chart()
 });
 button(682,456,195,40,'前往第 '+(next+1)+' 關',()=>launch(next),true)
}
function seaEnd(win){
 won=win;const v=run.sea,level=islands[port];
 v.time=Math.ceil((v.clock??run.timer)*10-1e-7);
 v.badges=win?1+Number(v.time<=level[3]*10)+Number(v.hits<=2):0;
 run.stars=0;
 if(win){
  meta.isles??=[[],[]];
  let rec=voyage()[port],stars=max(v.badges,rec?.stars||0);
  run.stars=(stars-(rec?.stars||0))*(tempest?3:2);
  meta.isles[+tempest][port]={stars,best:min(v.time,rec?.best??Infinity)};
  meta.stars+=run.stars;save()
 }
 change('end');fx(win?450:211,win?1270:55,.6)
}
function seaResults(){
 const v=run.sea;
 head(won?port===7?'群 島 重 明':'航 程 完 成':'挑 戰 結 束',islands[port][0]+'　◆　'+(tempest?'暴風航線':'初航')+'　◆　'+weapons[run.w][1]);
 panel(236,148,488,249);
 for(let i=0;i<3;i++){let x=390+90*i,c=i<v.badges?gold:'#384d66';glow(x,204,46,c+'61');star(x,204,26,c)}
 text('用時 '+(v.time/10).toFixed(1)+' 秒 ／ 目標 '+islands[port][3]+' 秒',480,263,16,v.time<=islands[port][3]*10?mint:cream);
 text('受傷 '+v.hits+' 次 ／ 目標 2 次以內',480,297,16,v.hits<=2?mint:cream);
 text(won?'獲得 '+run.stars+' 星火　◆　航線星數 '+scoreSea()+' / 24':v.flame===0?'燈火熄滅了，優先擊倒紫色噬火靈。':'按 L 反射身邊的子彈並短暫無敵。',480,353,15,gold);
 button(149,431,207,43,won&&port<7?'前往下一關':'重新挑戰',()=>{if(won&&port<7)port++;start(run.w)},true);
 button(378,431,202,43,'重選武器',()=>change('choose'));
 button(602,431,206,43,'返回航線圖',chart)
}
const hearth={x:480,y:284};
function readySea(){
 const level=islands[port];
 run.task=level[5];run.set=port===2?['13012','521131','325231']: [level[4]];
 run.sea={hits:0,cd:0,flame:5,carry:false,spawn:1.2,salvo:2,storm:2.3,side:1,images:[],pulse:0};
 run.nodes=[];run.coins=0;
 if(port===0)run.nodes=[[148,165],[806,269],[190,411]];
 if(port===1)run.nodes=[[755,360],[754,152],[263,162],[163,385],[525,391]];
 if(port===4)run.nodes=[[173,169],[786,397],[793,168],[173,403]];
 run.nodes=run.nodes.map(([x,y])=>({x,y,q:0}));
 if(tempest){p.shield=0;p.pots=1}
 if(port===1)p.dc=0
}
function parry(){
 let v=run.sea;
 if(v.cd>0||run.wait)return;
 p.inv=max(.32,p.inv);v.cd=3.8;v.pulse=.36;
 sweep(p,0,PI,131,stats.dmg*1.45,mint,230);
 burst(p.x,p.y,mint,25,188);fx(305,1020,.25,.06,'triangle')
}
function seaTick(dt){
 const v=run.sea;
 v.cd=max(0,v.cd-dt);
 if(v.pulse>0){
  v.pulse-=dt;
  for(let s of shots){
   if(s.t<=0||s.kind!=='foe'||dist(s,p)>140)continue;
   let e=nearest(s);
   s.a=e?aim(s,e):s.a+PI;s.v=550;s.d=stats.dmg*1.9;s.kind='arrow';s.r=9;s.t=1.8;
   s.x0=s.x;s.y0=s.y;burst(s.x,s.y,mint,6);v.cd=min(v.cd,1.4)
  }
 }
 v.images=v.images.filter(o=>(o.life-=dt)>0);
 for(let o of v.images)if(!o.fired&&o.life<=.35){
  o.fired=true;
  for(let i=-1;i<=1;i++)shot(o,o.a+i*.2,215,12,'foe',6,5)
 }
 if((tempest||port===6)&&(v.storm-=dt)<=0){
  danger(p.x,p.y,54,1.1);v.storm=tempest?2.3:3.3
 }
 if([1,2,3].includes(port)&&(v.salvo-=dt)<=0){
  v.salvo=port===3?3.2:2.5;v.side*=-1;
  let skip=floor(rand(0,7));
  for(let i=0;i<7;i++)if(i!==skip)shot({x:v.side===1?56:904,y:126+i*53},v.side===1?0:PI,154,12,'foe',7,6)
 }
 if(port===5&&(v.spawn-=dt)<=0&&run.timer<28){
  v.spawn=run.timer>16?1.65:2.15;
  const a=rand(0,T);
  for(let j=0;j<(run.timer>12?2:1);j++){
   let b=a+j*PI;
   enemy(7,480+cos(b)*389,284+sin(b)*175)
  }
 }
}
function seaObjective(dt){
 const v=run.sea,t=run.task,n=run.nodes[run.count];
 if(t==='crab'||t==='kitsune')return !enemies.some(e=>e.t===4);
 if(t==='cannon')return !enemies.length;
 if(t==='guard'){if(run.timer>=30-1e-8){v.clock=30;return true}return false}
 if(t==='hunt3'){
  if(!enemies.some(e=>e.marked)){
   if(++run.count===3)return true;
   spawn('31');markHunter()
  }
  return false
 }
 if((run.reinforce-=dt)<=0){
  if(enemies.length<6)spawn(pick(['01','21','15']));
  run.reinforce=4
 }
 function collect(){
  n.q=1;run.count++;v.carry=false;burst(p.x,p.y,gold,17);fx(380,660+run.count*86,.23);
  if(t==='gates')p.dc=0
 }
 if(t==='gates'){
  if((p.dash||p.follow>.14)&&dist(p,n)<43)collect()
 }else{
  let pickup=t==='pearl'?n:hearth,dest=t==='pearl'?hearth:n;
  if(!v.carry&&dist(p,pickup)<39){v.carry=true;fx(560,872,.13);burst(p.x,p.y,mint)}
  if(v.carry&&dist(p,dest)<47)collect()
 }
 return run.count>=run.nodes.length
}
function markHunter(){
 let e=enemies.find(e=>e.t===3&&e.hp>0);
 e.marked=e.elite=true;e.r=24;e.hp=e.max=530+180*run.count
}
function guardSpirit(e,dt){
 let a=aim(e,hearth);e.x+=cos(a)*dt*e.spd;e.y+=sin(a)*dt*e.spd;
 if(dist(e,hearth)<28){
  e.hp=0;burst(e.x,e.y,red,18);fx(155,40,.28);
  if(--run.sea.flame===0)finish(false)
 }
 bound(e)
}
function islandBossAI(e,fast){
 let v=run.sea;
 e.cool=fast?1.83:2.05;e.mode='rest';e.action=.68;
 if(port===3){
  if(e.phase%3===1){
   for(let sign of [-1,1]){
    for(let i=0;i<4;i++)danger(clamp(p.x+sign*(165-i*54),82,879),p.y,53,.76+i*.17)
   }
  }else if(e.phase%3===2){
   for(let k=-3;k<=3;k++)shot(e,e.aim+k*.31,148,13,'foe',8,5);
   if(fast)ring(e,12,e.z,98)
  }else{e.mode='wind';e.action=.79}
 }else if(e.phase%3===1){
  let n=fast?5:3;
  for(let i=0;i<n;i++){
   let a=T*i/n+e.z,o={x:480+354*cos(a),y:285+157*sin(a),life:1.32};
   o.a=aim(o,p);v.images.push(o)
  }
 }else if(e.phase%3===2){
  burst(e.x,e.y,lilac,21);e.x=p.x>480?226:734;e.y=p.y>284?192:378;
  e.spawn=.35;e.mode='nova';e.action=.72;e.aim=aim(e,p)
 }else{
  for(let i=0;i<8;i++){let a=i*PI/4;danger(p.x+105*cos(a),p.y+105*sin(a),45,.94)}
  danger(p.x,p.y,57,1.75);e.mode='wind';e.action=.87
 }
}
function islandBoss(e,x,y){
 let a=sin(e.z*5);
 if(port===3){
  glow(x,y,68,'#f3504252');
  for(let d of [-1,1]){
   g.save();g.translate(x,y);g.scale(d,1);
   for(let j=0;j<3;j++){
    let Y=6+j*9;
    path([[19,Y-8],[48-j*6,Y-7],[55-j*7,Y+9+a*4],[44-j*6,Y+1],[19,Y+4]],'#8d2940');
    line(22,Y-7,47-j*6,Y-6,gold,3)
   }
   g.translate(49,-12+a*4);g.rotate(.16*a);
   path([[-13,16],[-25,-3],[-19,-29],[-3,-5],[14,-35],[24,-1],[13,16]],ink);
   path([[-11,13],[-21,-4],[-18,-19],[-4,1],[13,-24],[20,0],[9,13]],'#ff6744');
   line(2,-3,12,-21,'#ffcb71',4);g.restore()
  }
  sprite('bud',x,y-5,4.2,false,{G:'#ffb445',h:'#e85126',H:'#a02338',m:cream});
  sprite('crown',x,y-36,2.4)
 }else{
  glow(x,y,99,'#eb5a8daa');
  for(let i=-4;i<=4;i++){
   g.save();g.translate(x,y+12);g.rotate(i*.38+sin(e.z*3+i)*.06);g.translate(0,-50+sin(i+e.z*3)*3);g.rotate(.3);
   sprite('tail',0,0,4.15,i>0,{o:'#f7b6bd',O:'#cc385b',w:'#fff2bc'});g.restore()
  }
  sprite('fox',x,y-2,3.6,false,{o:'#fff8db',O:'#f17777',a:'#eeaba8',t:'#da3c52',m:gold,B:'#6f193b',b:'#a5163b'});
  sprite('gem',x,y-17,1.2,false,{m:red,t:'#ca1659',T:'#ab0f63'})
 }
}
function islandScene(){
 const v=run.sea,n=run.nodes[run.count],t=run.task;
 if(v.pulse>0){circle(p.x,p.y,140,mint,2);circle(p.x,p.y,140*(1-v.pulse/.36),cream,3)}
 for(let o of v.images){
  g.save();g.globalAlpha=min(.75,o.life*2);
  sprite('fox',o.x,o.y,2.5,false,ghostPal);
  if(!o.fired)line(o.x,o.y,o.x+cos(o.a)*320,o.y+sin(o.a)*320,red,1.6);
  g.restore()
 }
 if(t==='hunt3')for(let e of enemies)if(e.marked){
  sprite('crown',e.x,e.y-50,1.8);circle(e.x,e.y+10,30,gold,1.8,.53)
 }
 if(t==='guard'||t==='lantern'||t==='pearl'){
  glow(480,284,63,'#ffca7370');circle(480,284,40,gold,2);
  if(t==='pearl'){
   for(let i=-3;i<=3;i++)line(480,298,480+sin(i*.36)*24,298-30*cos(i*.36),cream,4);
   circle(480,289,9,mint);if(v.carry)text('送回貝殼',480,231,13,gold,'center',700,font,4)
  }else{
   sprite('fire',480,284,3.5);
   if(t==='guard')for(let i=0;i<5;i++)diamond(448+i*16,318,6,i<v.flame?gold:'#583445');
   else text('取火',480,231,14,gold,'center',700,font,4)
  }
 }
 if(!n)return;
 for(let node of run.nodes){
  let {x,y,q}=node,active=n===node,c=active?mint:'#8491a2';
  if(t==='lantern'){
   rect(x-6,y+7,12,18,ink);panel(x-14,y-16,28,32,q?'#c34b26':ink,q?gold:c);
   if(q)sprite('fire',x,y,1.9)
  }else if(t==='pearl'&&!q&&(!active||!v.carry)){
   glow(x,y,36,'#55f3f679');circle(x,y,14,ink);circle(x,y,11,'#83c6ff');circle(x-3,y-4,6,cream)
  }
  if(!q){
   if(t==='gates'){circle(x,y,40,c,active?4:1);circle(x,y,34,c,1)}
   if(active&&t!=='gates'&&(!v.carry||t==='lantern'))circle(x,y,32+sin(time*5)*3,mint,2.5);
   if(t!=='pearl'||!active||!v.carry)text(run.nodes.indexOf(node)+1,x,t==='gates'?y:y-39,16,c,'center',850,font,4)
  }
 }
 let target=t==='gates'||(t==='pearl'?!v.carry:v.carry)?n:hearth;
 let a=aim(p,target);
 if(dist(p,target)>44){
  g.save();g.translate(p.x,p.y);g.rotate(a);
  path([[35,-9],[50,0],[35,9],[39,0]],mint);g.restore()
 }
 if(v.carry){if(t==='lantern')sprite('fire',p.x,p.y-41,1.9);else circle(p.x,p.y-41,9,cream)}
}
function islandHud(){
 const v=run.sea,t=run.task;
 if(!isBoss(port)){
  panel(287,12,386,49);
  text('0'+(port+1)+'  '+islands[port][0],304,35,16,gold,'left');
  const tip={pearl:v.carry?'送回中央':'取珍珠',lantern:v.carry?'點亮石燈':'中央取火',gates:'閃避穿環',hunt3:'金冠守衛',cannon:'砲戰波次'};
  let progress=t==='guard'?'燈火 '+v.flame+'　守住 '+Math.ceil(max(0,30-run.timer))+' 秒':tip[t]+'　'+(t==='cannon'?run.wave:run.count)+' / '+(run.nodes.length||3);
  text(progress,656,35,15,cream,'right')
 }
 text((tempest?'暴風　':'')+run.timer.toFixed(1)+' 秒　◆　受傷 '+v.hits+' 次',480,77,13,cream,'center',800,font,4);
 let lit=hit(753,493,131,37);
 buttons.push({x:753,y:493,w:131,h:37,action:parry});
 panel(753,493,131,37,lit?'#193f50':'#0a1a31',v.cd?'#536787':mint);
 text('L　'+(v.cd?v.cd.toFixed(1)+' 秒':'回潮反彈'),818,511,14,v.cd?muted:mint);
 if(run.timer<4)text(islands[port][2],480,467,14,cream,'center',700,font,4)
}
// Pressure and counterplay are shared across all modes.
const difficulty=()=>meta.inferno?'煉獄':'進階';
function flipDifficulty(){
 meta.inferno=!meta.inferno;save();
 msg(meta.inferno?'煉獄　◆　敵方加速、連續追擊、減少護盾':'進階　◆　敵人會追擊原地停留的玩家')
}
function pressure(dt){
 if(run.wait)return;
 let m=run.threat;
 if(dist(p,m)>83){m.x=p.x;m.y=p.y;m.still=0}
 m.still+=dt;
 if((m.cd-=dt)>0||run.timer<2)return;
 const high=meta.inferno,chief=!!bosses[run.f],idle=m.still>1.45;
 if(!idle&&!chief&&!high&&run.mode!==5){m.cd=.5;return}
 let r=high?71:59;
 danger(p.x,p.y,r,high?.83:.99);
 if(high||chief){
  let a=p.moving?move().a:aim(p,hearth);
  danger(clamp(p.x+cos(a)*115,70,890),clamp(p.y+sin(a)*115,110,466),r-10,1.32)
 }
 if(high&&m.turn++%2===0)danger(m.x,m.y,50,1.72);
 m.cd=high?2.65:chief?3.45:4.2
}
function perfect(){
 if(!p.dash||p.evaded||run.wait)return;
 p.evaded=true;p.cd=max(0,p.cd-1.25);p.dc=min(p.dc,.52);
 run.perfects++;burst(p.x,p.y,mint,13,155);
 word(p.x,p.y-46,'完美閃避',mint,16);fx(668,1540,.14);
 if(run.mode===5&&run.task==='reflect')run.count++;
 if(run.bless?.[3]){
  for(let j=0;j<10;j++)shot(p,T*j/10,520,stats.dmg*run.bless[3],'arrow',8)
 }
}
// Ten independent trials and one continuous climb. Times and grades are per difficulty.
const riftStages=[
 ['流沙避難','移動結界','跟緊青色結界撐過 26 秒。離開太久會受傷。','eye','0312',26,'leaf'],
 ['銅砂哨塔','摧毀砲陣','摧毀四座砲塔。砲口亮起時往側面移動。','guns','311',25,'bolt'],
 ['落雷封印','借雷破印','站上金色封印引雷，出現紫圈後閃開，炸掉三枚封印。','lure','1502',27,'rune'],
 ['逆時迴廊','旋轉指針','收集六枚移動星砂，閃過紅色指針。','dial','21503',24,'gem'],
 ['暮鐘王座','沙時計守衛','留意逆轉的指針，避開落在先前位置的沙暴。','clock','4',38,'crown'],
 ['雷誓雙衛','雙生連結','擊倒一名金冠守衛後，七秒內擊倒另一名，阻止復活。','twins','152',29,'sword'],
 ['浮空祭壇','喚醒風印','進入移動中的風印，分別蓄能兩秒。進度不會消失。','wind','3152',26,'gem'],
 ['穿雷試煉','完美閃避','迎著紫色雷牆按空白鍵閃避，成功五次。','reflect','11',25,'bolt'],
 ['鎖天之獄','破盾追獵','先拆除兩座供能塔，再擊敗金冠獄卒。','chain','152',32,'rune'],
 ['萬雷之巔','雷凰涅槃','雷凰會浴火重生。躲開雷牆和指針，擊敗兩個階段。','phoenix','4',53,'crown']
];
const insigs=[
 ['sword','碎甲','基礎傷害 +20%','每一擊都生效',gold],
 ['heart','甘露','回復 55 生命','補充一瓶藥水',red],
 ['gem','霜甲','每關多一面護盾','最多兩面',mint],
 ['bolt','驚雷','完美閃避射出十支箭','疊加會提高箭矢傷害',lilac],
 ['leaf','風切','攻速 +15%，移速 +5%','閃避恢復也會加速',mint],
 ['staff','星詠','技能冷卻縮短 12%','最多三次',lilac]
];
let trial=0,marathon=false,daily=null;
const contracts=[
 ['雷雨','每隔四秒出現一排落雷。'],
 ['孤軍','每關會有額外的蝙蝠與火靈追擊。'],
 ['逆風','每關都有紫色雷牆，迎著雷牆閃避。'],
 ['灼血','受傷加重 30%，首關只有一瓶藥水。']
];
function todayPlan(now=new Date()){
 let day=floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
 // Adjacent calendar days always rotate the first trial and contract.
 return {day,order:[day%4,5+(day+floor(day/4))%4,((day+floor(day/7))%2?4:9)],rule:(day+floor(day/5))%4}
}
function dailyLobby(){
 let plan=todayPlan(),rec=riftBook().today,rule=contracts[plan.rule];
 head('每 日 三 試',difficulty()+'　◆　依裝置日期每日輪替　◆　當日首次完成額外獲得 '+(tier()?16:8)+' 星火');
 panel(154,151,652,242,'#0b192ff5','#86745b');
 text(rule[0]+'　◆　'+rule[1],480,181,17,gold);
 plan.order.forEach((id,i)=>{
  let x=278+i*202,l=riftStages[id];
  if(i)text('›',x-101,268,25,gold);
  glow(x,246,39,(id<5?gold:lilac)+'52');sprite(l[6],x,244,3.6);
  text(l[0],x,294,18,cream);text(l[1],x,324,14,muted)
 });
 text(rec?.day===plan.day?'今日最佳 '+rec.time+' 秒　·　可再次挑戰':'三關共用生命與藥水，每次過關可選一枚刻印。',480,364,14,mint);
 button(243,430,218,44,'開始挑戰',()=>enterTrial(plan.order[0],true,plan),true);
 button(495,430,218,44,'返回試煉地圖',atlas)
}
function nextRift(){return daily?daily.order[run.cleared]:trial+1}
function contractTick(z,dt){
 if(!daily||daily.rule===3||(z.contract-=dt)>0)return;
 if(daily.rule===0){
  for(let j=-3;j<=3;j++)danger(p.x+j*94,p.y,49,1.08+abs(j)*.11)
 }else if(daily.rule===1){
  if(enemies.length<8)spawn('16')
 }else if(run.task!=='reflect')wall(z);
 z.contract=daily.rule===1?5.5:4
}
function tier(){return +!!meta.inferno}
function riftBook(){return meta.rifts?.[tier()]||{}}
function atlas(){mode=5;change('atlas')}
function enterTrial(i,all=false,plan=null){trial=i;marathon=all;daily=plan;mode=5;change('choose')}
function atlasMenu(){
 let book=riftBook();
 panel(30,21,900,498,'#071328ef','#967555',14);
 text('裂 隙 試 煉',480,64,30,cream,'center',900,serif);
 text('單關自由挑戰　◆　通過 '+riftStages.filter((_,i)=>book[i]).length+' / 10　◆　連破紀錄 '+(book.best||0)+' 關'+(book.time?' · '+book.time+' 秒':''),480,104,14,gold);
 for(let row=0;row<2;row++){
  let y=132+row*133,img=row?storm:sand,c=row?lilac:gold;
  for(let j=0;j<5;j++){
   const i=row*5+j,x=61+j*169,X=x+81,w=161,h=121;
   let level=riftStages[i],b=hit(x,y,w,h),rec=book[i];
   buttons.push({x,y,w,h,action:()=>enterTrial(i)});
   panel(x,y,w,h,b?'#243751':'#0c1c32',b?cream:rec?mint:'#665b74',6);
   g.save();g.beginPath();g.rect(x+3,y+4,w-6,48);g.clip();
   g.drawImage(img,x+2,y+4,w-4,89);
   rect(x+3,y+4,w-6,48,'#07112855');g.restore();
   text(String(i+1).padStart(2,'0'),x+11,y+23,14,cream,'left',800,font,4);
   sprite(level[6],X,y+32,2.35);
   if(rec)text(rec.grade,x+w-12,y+24,17,rec.grade==='S'?gold:mint,'right',900,font,4);
   text(level[0],X,y+71,17,c);text(rec?(rec.time/10).toFixed(1)+' 秒  ·  '+level[1]:level[1],X,y+99,12,rec?cream:muted)
  }
 }
 let i=focus<0?buttons.findIndex(inside):focus;
 text(i>=0&&i<10?riftStages[i][2]:'任選一關，或挑戰十關連破。連破會保留生命、藥水和刻印，戰敗即結束。',480,420,14,cream);
 button(65,454,170,43,'返回主畫面',()=>change('title'));
 button(249,454,188,43,'難度　'+difficulty()+'　⇄',flipDifficulty);
 button(451,454,192,43,'每日三試',()=>change('daily'));
 button(657,454,238,43,'十關連破　·　從頭開始',()=>enterTrial(0,true),true)
}
function inscribe(){
 head('連 破 刻 印','生命 '+p.hp+' / '+stats.hp+'　　藥水 '+p.pots+'　◆　選一項帶入下一關「'+riftStages[nextRift()][0]+'」');
 run.picks.forEach((id,i)=>{
  let [icon,name,desc,tag,c]=insigs[id];
  card(i,icon,name,desc,tag,'已取得 '+run.bless[id]+' 次','選擇　'+(i+1),c,()=>{
   run.bless[id]++;if(id===1){p.hp=min(stats.hp,p.hp+55);p.pots++}
   trial=nextRift();run.f=21+trial;boost();room()
  })
 })
}
function riftEnd(win){
 const z=run.rf;
 let t=Math.ceil((z.clear??run.timer)*10-1e-6),grade=z.hits<=1&&t<=riftStages[trial][5]*10?'S':z.hits<=3?'A':'B';
 meta.rifts??=[{},{}];
 let b=riftBook(),last=b[trial];
 if(win){
  let before=unlockedLooks();
  const amount={B:2,A:4,S:6};
  let improved=!last||amount[grade]>amount[last.grade];
  b[trial]={time:min(t,last?.time??Infinity),grade:improved?grade:last.grade};
  let gained=(amount[b[trial].grade]-(last?amount[last.grade]:0))*(tier()+1);
  meta.stars+=gained;run.stars+=gained;
  if(daily&&run.cleared===3){
   let first=b.today?.day!==daily.day;
   b.today={day:daily.day,time:min(Math.ceil(run.elapsed),first?Infinity:b.today.time)};
   if(first){let reward=tier()?16:8;meta.stars+=reward;run.stars+=reward}
  }
  if(marathon&&!daily){
   b.best=max(b.best||0,trial+1);
   if(trial===9)b.time=min(b.time||Infinity,Math.ceil(run.elapsed))
  }
  let unlock=unlockedLooks().findIndex((ready,i)=>ready&&!before[i]);
  if(unlock>0)run.outfit=looks[unlock][0];
  save();
  if(marathon&&run.cleared<(daily?3:10)){
   let pool=[0,1,3,4];if(run.bless[2]<2)pool.push(2);if(run.bless[5]<3)pool.push(5);
   run.picks=[];while(run.picks.length<3)run.picks.push(pool.splice(floor(random()*pool.length),1)[0]);
   p.hp=min(stats.hp,p.hp+18);change('inscribe');fx(440,1100,.45);return
  }
 }
 won=win;z.time=t;z.grade=win?grade:'敗';change('end');fx(win?396:190,win?1160:43,.6)
}
function riftResults(){
 let z=run.rf;
 head(won?daily?'三 試 達 成':marathon?'十 關 制 霸':'試 煉 突 破':'試 煉 結 束',difficulty()+'　◆　'+riftStages[trial][0]+'　◆　'+(marathon?'連破 '+run.cleared+' 關':'單關挑戰'));
 panel(205,153,550,237);
 let c=won?gold:red;glow(480,215,73,c+'52');text(z.grade,480,214,55,c,'center',900,serif);
 text('本關 '+(z.time/10).toFixed(1)+' 秒　◆　受傷 '+z.hits+' 次　◆　完美閃避 '+z.perfect+' 次',480,275,16,cream);
 text('S 級目標　'+riftStages[trial][5]+' 秒內完成，受傷不超過一次',480,315,14,muted);
 if(run.outfit)text('旅人衣櫥新造型　◆　'+run.outfit,480,402,14,gold);
 text('本局取得 '+run.stars+' 星火　◆　累計 '+meta.stars,480,355,15,gold);
 button(138,428,219,44,marathon?'重新連破':won&&trial<9?'挑戰下一關':'再次挑戰',()=>{
  if(marathon)trial=daily?daily.order[0]:0;else if(won&&trial<9)trial++;
  start(run.w)
 },true);
 button(376,428,207,44,'重選武器',()=>enterTrial(daily?daily.order[0]:marathon?0:trial,marathon,daily));
 button(602,428,218,44,'返回試煉地圖',atlas)
}
function readyRift(){
 const r=riftStages[trial];run.task=r[3];run.set=[r[4]];run.nodes=[];
 run.rf={hits:0,perfect:0,next:2,wind:1.2,contract:3.2,beams:[],delay:0,past:[],reborn:false,
  marks:[],outside:0,rot:0,wall:0,reinforce:5,spin:1};
 p.shield=run.bless[2];run.coins=0;
 if(run.task==='eye')run.rf.safe={x:480,y:284};
}
function riftEnemy(t,x,y,hp,tag){
 enemy(t,x,y);
 let e=enemies.at(-1);
 e.max=e.hp=round(hp*(tier()?1.24:1));e[tag]=true;
 if(t===8){e.r=21;e.cool=1.6+random()*1.2}
 else{e.elite=true;e.r+=4}
 return e
}
function placeRift(){
 let z=run.rf;
 if(run.task==='guns')for(let x of [179,781])for(let y of [168,402])riftEnemy(8,x,y,590,'tower');
 if(run.task==='lure')z.marks=[{x:203,y:382},{x:480,y:149},{x:757,y:382}];
 if(run.task==='dial'||run.task==='wind'){
  let n=run.task==='dial'?6:3;
  for(let i=0;i<n;i++)z.marks.push({a:T*i/n,x:0,y:0,q:0});
  moveMarks(z)
 }
 if(run.task==='twins'){
  riftEnemy(3,211,171,1610,'twin');
  riftEnemy(3,749,398,1610,'twin')
 }
 if(run.task==='chain'){
  for(let x of [174,786])riftEnemy(8,x,284,1110,'tower');
  riftEnemy(3,480,150,2580,'warden')
 }
}
function moveMarks(z){
 for(let o of z.marks){
  let a=o.a+run.timer*(run.task==='dial'?-.36:.29);
  o.x=480+302*cos(a);o.y=284+136*sin(a)
 }
}
function towerAI(e,a,dt){
 if(e.cool<=0){
  e.cool=tier()?2.1:2.65;e.aim=a;e.tell=.6
 }
 if(e.tell>0&&(e.tell-=dt)<=0){
  for(let j=-2;j<=2;j++)shot(e,e.aim+j*.25,208,16,'foe',6,5)
 }
}
function beamDistance(angle){
 let x=p.x-480,y=p.y-284;
 return abs(x*sin(angle)-y*cos(angle))
}
function beamSpeed(){
 return (run.task==='dial'?.74:run.task==='clock'?.96:1.13)*(tier()?1.14:1)*run.rf.spin
}
function hasHand(){
 return run.task==='dial'||run.task==='clock'||run.task==='phoenix'&&run.rf.reborn
}
function wall(z){
 const horizontal=z.wall++%2===0;
 z.beams.push({v:horizontal,dir:z.wall%4<2?1:-1,age:0,done:false})
}
function waveAxis(b){
 const d=b.v?860:402;
 return (b.v?50:85)+d*(b.dir>0?0:1)+b.dir*max(0,b.age-.85)*260
}
function riftTick(dt){
 const z=run.rf,t=run.task;
 contractTick(z,dt);
 if(hasHand()){
  z.rot+=dt*beamSpeed();
  if(run.timer>(z.grace||2)&&beamDistance(z.rot)<12&&dist(p,hearth)>33){
   if(p.dash)perfect();else hurt(19)
  }
 }
 if(t==='eye'){
  z.safe.x=480+274*sin(.54*run.timer);z.safe.y=284+123*sin(run.timer*1.08);
  if(dist(p,z.safe)>107){z.outside+=dt;if(z.outside>.77){hurt(20);z.outside=0}}else z.outside=0
 }
 if(t==='dial'||t==='wind'){
  moveMarks(z);
  for(let m of z.marks){
   if(m.q>=1||dist(m,p)>(t==='dial'?34:56))continue;
   m.q=min(1,m.q+(t==='dial'?1:dt/2));
   if(m.q===1){run.count++;burst(m.x,m.y,mint,15);fx(565,920+run.count*60,.18)}
  }
 }
 if(t==='lure'){
  if((z.next-=dt)<=0){z.next=3.25;z.impact={x:p.x,y:p.y,t:1.24}}
  let o=z.impact;
  if(o&&(o.t-=dt)<=0){
   if(dist(p,o)<76)hurt(24);
   for(let m of z.marks)if(!m.q&&dist(m,o)<=70){m.q=1;run.count++;fx(440,1200,.26);burst(m.x,m.y,gold,20)}
   burst(o.x,o.y,lilac,23,206);z.impact=null
  }
 }
 if(t==='twins'){
  let alive=enemies.filter(e=>e.twin&&e.hp>0);
  if(alive.length===1){
   if(!z.delay)z.delay=7;
   if((z.delay-=dt)<=0){
    z.delay=0;riftEnemy(3,alive[0].x>480?179:780,285,912,'twin');word(480,221,'雙衛復甦',red)
   }
  }
 }
 if(t==='clock'&&(z.wind-=dt)<=0){
  z.wind=.65;z.past.push({x:p.x,y:p.y});if(z.past.length>6)z.past.shift()
 }
 if(t==='reflect'&&(z.next-=dt)<=0){wall(z);z.next=2.41}
 for(let b of z.beams){
  b.age+=dt;let pos=waveAxis(b);
  if(!b.done&&b.age>=.85&&abs((b.v?p.x:p.y)-pos)<19){
   b.done=true;
   if(p.dash)perfect();else hurt(23)
  }
 }
 z.beams=z.beams.filter(b=>b.age<.85+(b.v?880:425)/260);
 if(!isRiftBoss()&&t!=='twins'&&t!=='chain'&&(z.reinforce-=dt)<=0){
  if(enemies.length<7)spawn(pick(t==='reflect'?['11','01']:['15','21','03','16']));
  z.reinforce=tier()?3.05:4.2
 }
}
function isRiftBoss(){return trial===4||trial===9}
function riftDone(){
 let t=run.task;
 switch(t){
  case 'eye':return run.timer>=26-1e-7;
  case 'guns':return !enemies.some(e=>e.tower);
  case 'lure':case 'dial':case 'wind':return run.count>=run.rf.marks.length;
  case 'twins':return !enemies.some(e=>e.twin);
  case 'reflect':return run.count>=5;
  case 'chain':return !enemies.some(e=>e.warden||e.tower);
  default:return !enemies.some(e=>e.t===4)
 }
}
function riftBossAI(e,fast){
 let z=run.rf;e.mode='rest';e.action=.64;
 e.cool=fast||z.reborn?1.68:2.15;
 if(run.task==='clock'){
  if(e.phase%3===1){
   for(let i=0;i<12;i++){
    let a=T*i/12+e.z;
    shot(e,a,i%2?104:163,15,'foe',6,6)
   }
  }else if(e.phase%3===2){
   z.spin*=-1;word(e.x,e.y-58,'逆轉',gold);
   z.past.forEach((o,i)=>danger(o.x,o.y,49,1.1+(5-i)*.12))
  }else{e.mode='wind';e.action=.76}
 }else{
  if(e.phase%3===1)wall(z);
  else if(e.phase%3===2){
   for(let i=-3;i<=3;i++){
    shot(e,e.aim+i*.26,210,17,'foe',7,4);
    if(z.reborn)shot(e,e.aim+.12+i*.26,122,13,'foe',5,5)
   }
  }else{
   burst(e.x,e.y,lilac,20);
   e.x=p.x<480?731:229;e.y=p.y>284?154:407;e.spawn=.39;
   e.aim=aim(e,p);e.mode='wind';e.action=.68;
   for(let i=-2;i<=2;i++)danger(p.x+i*102,p.y,55,.9+abs(i)*.1)
  }
 }
 fx(460,122,.2)
}
function drawRift(){
 let z=run.rf,t=run.task;
 if(t==='eye'){
  const {x,y}=z.safe;
  circle(x,y,107,'#44f1cf39');circle(x,y,107,mint,2.6);circle(x,y,101,mint+'99',1);
  for(let j=0;j<12;j++){let a=T*j/12+time*.42;diamond(x+104*cos(a),y+104*sin(a),5,cream)}
  if(z.outside>0)text('回到結界！',x,y-77,16,gold,'center',800,font,4)
 }
 for(let m of z.marks){
  const {x,y,q}=m;
  if(q===1){if(t!=='dial')star(x,y,10,mint);continue}
  if(t==='dial'){
   glow(x,y,38,'#ffbb35aa');star(x,y,19,ink);star(x,y,15,gold);star(x,y,8,cream)
  }else{
   const r=t==='lure'?37:56;
   circle(x,y,r,gold+'35');circle(x,y,r,gold,2);diamond(x,y,r*.78,gold,1.6);
   sprite(t==='lure'?'rune':'leaf',x,y,2.6);
   if(t==='wind'){
    g.beginPath();g.arc(x,y,r+4,-PI/2,q*T-PI/2);g.strokeStyle=mint;g.lineWidth=5;g.stroke()
   }
  }
 }
 if(t==='lure'){
  let o=z.impact;
  if(o){
   circle(o.x,o.y,70,'#c47aff50');circle(o.x,o.y,70,lilac,3);
   circle(o.x,o.y,70*o.t/1.24,cream,2);sprite('bolt',o.x,o.y,2.5);
   text('閃開',o.x,o.y-38,14,cream,'center',800,font,4)
  }else text('落雷 '+max(0,z.next).toFixed(1),p.x,p.y-48,13,lilac,'center',800,font,4)
 }
 if(hasHand()){
  g.save();g.beginPath();g.rect(50,85,860,402);g.clip();
  g.translate(480,284);g.rotate(z.rot);
  for(let i=0;i<2;i++){
   g.rotate(PI);let c=run.timer<2?gold:red;
   line(33,0,540,0,c+'66',23);line(33,0,540,0,c,5);line(33,0,540,0,cream,1.4);
   for(let j=53;j<491;j+=48)diamond(j,0,5,c)
  }
  g.restore();circle(480,284,33,'#10223ed0');circle(480,284,33,mint,2);
  star(480,284,13,cream);
  if(t==='clock')for(let o of z.past)diamond(o.x,o.y,6,'#ffc67c85',1.4)
 }
 for(let b of z.beams){
  g.save();g.beginPath();g.rect(50,85,860,402);g.clip();
  if(b.v)g.transform(0,1,1,0,0,0);
  const lo=b.v?85:50,hi=b.v?487:910;
  g.translate(0,waveAxis(b));g.scale(1,b.dir);
  line(lo,0,hi,0,'#c182ff88',36);line(lo,0,hi,0,lilac,7);line(lo,0,hi,0,cream,2);
  for(let j=lo+21;j<hi-5;j+=39){
   let y=b.age<.85?18+14*sin(b.age*8):12;
   path([[j-7,y],[j,y+8],[j+7,y]],cream,2.5)
  }
  g.restore()
 }
 for(let e of enemies){
  if(e.twin||e.warden)sprite('crown',e.x,e.y-48,1.85);
  if(e.warden&&enemies.some(n=>n.tower)){
   for(let n of enemies)if(n.tower)line(e.x,e.y,n.x,n.y,mint+'ba',1.8);
   circle(e.x,e.y,40,'#4dffff2b');circle(e.x,e.y,40,mint,2)
  }
  if(e.tower&&e.tell>0)for(let j=-2;j<=2;j++){
   let a=e.aim+j*.25;line(e.x,e.y,e.x+cos(a)*145,e.y+sin(a)*145,red,1.7)
  }
 }
}
function turret(e,x,y){
 glow(x,y,41,'#ffa23e88');panel(x-20,y-23,40,44,'#291836',gold);
 diamond(x,y-3,21,'#586184');diamond(x,y-3,16,ink);
 sprite('gem',x,y-4,2.2,false,{m:red,t:'#e34a37',T:'#83234a'});
 for(let j of [-1,1])rect(x+j*18-2,y-31,5,20,gold)
}
function riftBoss(e,x,y){
 let angle=e.z;
 if(run.task==='clock'){
  glow(x,y,90,'#ffc44e88');
  circle(x,y,45,'#291e37');circle(x,y,43,gold,2);
  for(let j=0;j<12;j++){
   let a=j*PI/6+angle*.52;diamond(x+cos(a)*46,y+sin(a)*46,6,gold)
  }
  g.save();g.translate(x,y);g.rotate(run.rf.spin<0?PI:0);
  for(let d of [-1,1]){
   g.save();g.scale(1,d);
   path([[-23,30],[-21,17],[0,0],[21,17],[23,30]],'#91f2dd');
   path([[-17,26],[-16,20],[0,5],[16,20],[17,26]],'#266077');
   if(d===1)path([[-17,26],[0,14],[17,26]],gold);else path([[-12,16],[0,3],[12,16]],gold);
   rect(-27,28,54,7,'#db8c48');rect(-26,28,52,3,cream);g.restore()
  }
  line(0,-3,0,18,gold,2);g.restore();star(x,y,9,cream)
 }else{
  let hot=run.rf.reborn,c=hot?gold:lilac;
  glow(x,y,99,hot?'#ffc14fa6':'#b772ffc4');
  for(let d of [-1,1]){
   g.save();g.translate(x+d*13,y-6);g.scale(d,1);g.rotate(sin(angle*7)*.28);
   for(let j=0;j<6;j++){
    let k=j*8;
    path([[1,k-17],[76-k,-55+k*1.7],[59-k,-20+k*1.34],[4,k]],ink);
    path([[3,k-14],[70-k,-49+k*1.7],[57-k,-21+k*1.34],[5,k-4]],j%2?c:hot?'#ed5739':'#8457e9');
    line(9,k-12,65-k,-44+k*1.69,cream,1.5)
   }
   g.restore()
  }
  for(let j=-1;j<=1;j++){
   let X=x+23*j+sin(angle*5)*5;
   path([[x,y-7],[X-9,y+32],[X,y+66-abs(j)*14],[X+9,y+32]],c)
  }
  sprite('phoenix',x,y-6,3.65,false,hot?{p:'#fa5741',P:'#9a2547',v:'#ff9e34',l:'#fff3c1',m:gold}:{v:lilac,l:'#a7e3ff',m:mint});
  star(x,y+9,7+sin(angle*4)*2,cream)
 }
}
function riftHud(){
 const z=run.rf,t=run.task;
 if(!isRiftBoss()){
  let progress={eye:'守住 '+Math.ceil(max(0,26-run.timer))+' 秒',guns:'砲塔 '+enemies.filter(e=>e.tower).length+' 座',lure:'封印 '+run.count+' / 3',dial:'星砂 '+run.count+' / 6',twins:z.delay?'復活 '+z.delay.toFixed(1)+' 秒':'擊倒雙衛',wind:'風印 '+run.count+' / 3',reflect:'完美閃避 '+run.count+' / 5',chain:enemies.some(e=>e.tower)?'拆除供能塔':'擊敗獄卒'};
  panel(288,12,384,49);text(String(trial+1).padStart(2,'0')+'  '+riftStages[trial][0],304,35,16,gold,'left');text(progress[t],654,35,15,cream,'right')
 }
 text(difficulty()+'　◆　'+(daily?contracts[daily.rule][0]+' '+(run.cleared+1)+' / 3':marathon?'連破 '+(trial+1)+' / 10':'單關')+'　◆　'+run.timer.toFixed(1)+' 秒　◆　受傷 '+z.hits,480,77,13,cream,'center',750,font,4);
 if(run.timer<4.7||t==='reflect'&&run.count===0)text(riftStages[trial][2],480,466,14,cream,'center',800,font,4)
}
function start(w){
 run={w,mode,f:[0,6,5,0,13+port,21+trial][mode],perfects:0,cleared:0,kills:0,bonus:0,hard:false,art:-1,charm:-1,coins:0,bag:Array(12).fill(null),elapsed:0,stars:0,boon:[]};
 run.bag[5]=5;run.bag[6]=w===1?1:0;
 p={r:11,hp:100+meta.level[0]*10,pots:1+meta.level[2],face:1,ang:0,walk:0};
 if(mode){
  run.art=0;run.charm=1;run.coins=50;
  run.bag[1]=1;run.bag[4]=0;run.bag[9]=3;run.bag[10]=2;
  if(mode===1){run.bag[2]=4;p.pots++}
  if(mode===5){run.bless=[0,0,0,0,0,0];run.charm=-1;p.pots=daily?.rule===3?1:marathon?2:tier()?0:1}
 }
 boost();p.hp=stats.hp;if(mode===3)newTrail();else room()
}
function room(){
 change('play');Object.assign(p,{swing:null,follow:0,step:0,trail:0,shield:run.charm===1?2:0,queued:false,x:480,y:329,inv:1.25,cd:0,dc:0,dash:0,atk:0,anim:0,combo:0,delay:0,burst:0});
 ghosts=[];flashes=[];enemies=[];shots=[];hazards=[];particles=[];slashes=[];words=[];run.wave=0;run.timer=0;run.wait=0;run.set=run.mode>=4?[]:[...waves[run.f]];if(run.hard)run.set.push(pick(["32103","23311","13032"]));shake=0;
 let f=run.f;
 run.task=([2,9].includes(f)?'seal':[4,10].includes(f)?'survive':f===6?'collect':'fight');
 run.goal=f===4?20:28;run.reinforce=4;run.storm=2.5;run.count=0;
 if(run.mode===3)prepareTrail();
 if(run.mode===4)readySea();
 if(run.mode===5)readyRift();
 run.threat={x:p.x,y:p.y,still:0,turn:0,cd:2.7};run.perfects??=0;
 spawn();if(run.task==='hunt3')markHunter();
 if(run.mode===5)placeRift();
 if(run.mode<4){
 if(run.task==='hunt')beginHunt();
 run.nodes=(run.task==='seal'?[[210,348],[480,165],[750,348]]:run.task==='collect'?[[156,186],[294,389],[468,139],[643,367],[803,191],[826,424],[136,415]]:[]).map(([x,y])=>({x,y,q:0}));
 }
 if(run.boon.includes(1))p.shield+=run.boon.filter(i=>i===1).length;
 if(tier())p.shield=max(0,p.shield-1);else if(run.mode===4||run.mode===1||run.mode===2)p.shield=max(0,p.shield-1)

}
function spawn(a=run.set[run.wave++]){
 let base=rand(0,T);
 for(let i=0;i<a.length;i++){
 let type=+a[i],ang=base+T*i/a.length;
 let x=480+cos(ang)*rand(258,365),y=276+sin(ang)*rand(122,154);
 if(dist({x,y},p)<163){x=960-x;y=y>270?130:420}
 enemy(type,type===4?480:x,type===4?173:y)
 }
}
function enemy(t,x,y){
 let elite=run.hard&&run.wave===3;
 let hp=t===4?({5:1830,8:2460,11:3280,12:2950,16:4400,20:5300,25:5350,30:5900})[run.f]:round([46,38,66,121,0,74,56,32,200][t]*(1+(run.mode===5?trial+3:run.mode===4?port:run.f)*.13)*(elite?1.3:1));
 if(run.mode===4&&tempest)hp=round(hp*1.32);
 if(t===4&&run.mode===2)hp=round(hp*2.25);
 if(run.mode===3){
  let depth=run.cleared;
  let scale=t===4?1+depth*.15+depth*depth*.005:1+depth*.14+depth*depth*.003;
  hp=round(hp*scale/(t===4?1:1+run.f*.09))
 }
 const speed=[49,84,40,37,33,36,54,32,0][t]+(run.mode===5?trial+4:run.mode===4?port:run.f)*3;
 hp=round(hp*(tier()?1.35:t===7?1:run.mode===5?1:1.15));
 enemies.push({elite,x,y,t,hp,max:hp,r:[14,13,15,20,33,15,16,13,21][t],spd:speed*(tier()?1.39:1.13),cool:rand(.65,1.7),z:rand(0,T),spawn:.65,flash:0,mode:'',action:0,phase:0,aim:0,kx:0,ky:0})
}
function finish(win){
 if(screen!=='play')return;if(run.mode===5)return riftEnd(win);if(run.mode===4)return seaEnd(win);if(run.mode===3)return bankTrail(false);won=win;run.stars=run.bonus+run.cleared+(win?5:1)+floor(run.kills/12);
 meta.stars+=run.stars;if(!run.mode){meta.best=max(meta.best,run.f+1);if(win)meta.wins++}
 if(win&&run.mode===2)meta.rush=min(meta.rush||Infinity,Math.ceil(run.elapsed));save();
 change('end');fx(win?390:195,win?1080:38,.75,.09)
}
function burst(x,y,col,n=10,speed=110){
 if(meta.light)n=Math.ceil(n*.5);
 for(let i=0;i<n;i++){let a=rand(0,T),s=rand(.25,1)*speed;particles.push({x,y,vx:cos(a)*s,vy:sin(a)*s-16,col,t:rand(.16,.48),r:rand(1.7,4)})}
}
function word(x,y,s,col,z=14){words.push({x:x+rand(-9,9),y,t:.65,s,col,z})}
function heal(n){let diff=min(stats.hp-p.hp,n);if(diff>0){p.hp+=diff;word(p.x,p.y-30,'+'+diff,mint);burst(p.x,p.y,mint,12)}}
function potion(){if(!p.pots)return msg('藥水已用完');if(p.hp>=stats.hp)return msg('生命已滿');p.pots--;heal(45);fx(355,817,.23)}
function bound(e){e.x=clamp(e.x,51+e.r,909-e.r);e.y=clamp(e.y,85+e.r,487-e.r)}
function hurt(n){
 if(p.dash>0)perfect();
 if(p.inv>0||p.hp<=0)return;
 n=round(n*(tier()?1.71:1.23));
 if(run.mode===5&&daily?.rule===3)n=round(n*1.3);
 if(run.mode===3)n=round(n*(1+floor(run.cleared/5)*.12));
 if(p.shield>0){p.shield--;p.inv=.88;burst(p.x,p.y,mint,22);word(p.x,p.y-30,'格擋',mint);fx(893,350,.2);return}if(run.mode===4)run.sea.hits++;if(run.mode===5)run.rf.hits++;p.hp=max(0,p.hp-n);p.inv=.88;shake=6;fx(170,31,.28,.075,'sawtooth');burst(p.x,p.y,red,16);word(p.x,p.y-33,'−'+n,red,20);
 if(!p.hp)finish(false)
}
function damage(e,d,ang,k=0,chain=true){
 if(e.hp<=0||e.spawn>0||e.warden&&enemies.some(n=>n.tower&&n.hp>0))return;
 let crit=random()<stats.crit,n=round(d*(crit?stats.mult:1));e.hp-=n;e.flash=.1;
 if(e.t!==4&&!e.tower&&e.mode!=='rush'){e.kx+=cos(ang)*k;e.ky+=sin(ang)*k}
 // Merge rapid ticks on the same target to keep the monster and its tell readable.
 let label=words.find(w=>w.owner===e&&w.t>.35);
 if(!label){
  word(e.x,e.y-e.r-16,'',cream);
  label=words[words.length-1];label.owner=e;label.sum=0
 }
 label.sum+=n;label.crit=label.crit||crit;label.t=.65;
 label.s=label.sum+(label.crit?'!':'');label.col=label.crit?gold:cream;
 label.z=label.crit?19:15;label.x=e.x;label.y=e.y-e.r-16;
 burst(e.x,e.y,crit?gold:mint,crit?10:5);fx(185,49,.105,.05,'triangle');
 if(e.hp<=0&&e.t===4&&run.task==='phoenix'&&!run.rf.reborn){
  run.rf.reborn=true;e.hp=e.max=round(e.max*.48);e.phase=0;e.spawn=1.22;e.cool=.42;e.mode='';
  shots=[];hazards=[];run.rf.beams=[];run.rf.grace=run.timer+1.8;
  word(e.x,e.y-38,'雷凰涅槃',gold,23);burst(e.x,e.y,gold,35);fx(255,1170,.5);return
 }
 if(e.hp<=0){
  run.kills++;run.coins+=e.t===3?9:5;burst(e.x,e.y,gold,14,130);heal(stats.heal);fx(650,1030,.15,.02);
 }
 if(chain&&random()<stats.zap){
 let b=nearest(e,e);if(!b&&e.hp>0)b=e;
 if(b){let sx=b===e?e.x-14:e.x,sy=b===e?e.y-85:e.y;slashes.push({line:true,x:sx,y:sy,X:b.x,Y:b.y,t:.16,max:.16,col:gold});damage(b,stats.dmg*1.25,ang,35,false);fx(1010,113,.17,.023,'square')}
 }
}
function nearest(o,except=null){let n=null,d=1e5;for(let e of enemies)if(e!==except&&e.hp>0&&!(e.warden&&enemies.some(n=>n.tower&&n.hp>0))&&dist(o,e)<d){n=e;d=dist(o,e)}return n}
function target(){
 let n=nearest(p);return held?aim(p,mouse):n?aim(p,n):p.ang
}
function shot(o,a,v,d,kind,r=5,life=2){
 if(kind==='foe')v*=tier()?1.29:1.11;
 shots.push({x:o.x,y:o.y,a,v,d,kind,r,t:life,hits:[],x0:o.x,y0:o.y})
}
function sweep(o,a,half,r,d,col,k){
 slashes.push({x:o.x,y:o.y,a,half,r,col,t:.19,max:.19});
 for(let e of enemies)if(e.spawn<=0&&e.hp>0&&dist(o,e)<=r+e.r&&(dist(o,e)<29||cos(aim(o,e)-a)>=cos(half))){damage(e,d,aim(o,e),k);if(r>=90)shake=max(1.2,shake)}
}

// A single buffered press survives a short recovery or dash, including a mouse tap.
function requestAttack(pointer=false){
 p.buffer=max(.145,p.atk+.025,p.dash+.048);
 p.cursor=pointer?{x:mouse.x,y:mouse.y}:null;
 if(!p.atk&&!p.dash)attack()
}
let airNoise;
function swish(heavy,second=false){
 if(!ctx||meta.mute)return;
 if(!airNoise){
  airNoise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.3),ctx.sampleRate);
  let samples=airNoise.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=random()*2-1
 }
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),now=ctx.currentTime;
 let length=heavy?.215:.132;
 src.buffer=airNoise;filter.type='bandpass';filter.Q.value=1.05;
 filter.frequency.value=heavy?1700:second?4200:3100;
 filter.frequency.exponentialRampToValueAtTime(heavy?170:480,now+length);
 gain.gain.value=.001;gain.gain.linearRampToValueAtTime(heavy?.22:.145,now+.019);
 gain.gain.exponentialRampToValueAtTime(.0001,now+length);
 src.connect(filter).connect(gain).connect(ctx.destination);src.start(now);src.stop(now+length);
 fx(heavy?250:440,58,length,.04,'triangle')
}
function impact(e,angle,col,big=false){
 let life=big?.225:.15;
 flashes.push({x:e.x,y:e.y,a:angle+rand(-.26,.26),col,big,t:life,life});
 for(let j=0;j<(meta.light?5:big?13:7);j++){
  let a=angle+rand(-1.15,1.15)+(j%4===0?PI:0),v=rand(90,big?430:285);
  particles.push({x:e.x,y:e.y,vx:cos(a)*v,vy:sin(a)*v,col:j%3===1?cream:col,t:rand(.09,.235),r:rand(1.2,2.6),streak:true})
 }
}
function checkBlade(o){
 let heavy=o.spin, count=0;
 for(let e of enemies){
  if(e.hp<=0||e.spawn>0||o.hit.has(e))continue;
  let d=dist(o,e),a=aim(o,e);
  if(d>o.r+e.r||(!heavy&&d>28&&cos(a-o.a)<cos(o.half)))continue;
  o.hit.add(e);count++;damage(e,o.d,a,o.k);
  impact(e,a+o.dir*.74,o.col,heavy||e.hp<=0)
 }
 if(heavy){
  for(let s of shots){
   if(s.kind!=='foe'||s.t<=0||dist(o,s)>o.r+s.r)continue;
   s.t=0;burst(s.x,s.y,gold,6,128);count++
  }
 }
 if(!count||o.connected)return;
 o.connected=true;
 // Keep movement and attack clocks running during every hit.
 if(heavy){shake=max(shake,o.skill?2:1.4);kickDir=o.a}
 fx(heavy?157:245,42,heavy?.19:.114,heavy?.125:.083,'triangle');
 fx(heavy?1080:1560,365,.065,.031,'sine')
}
function blade(a,half,r,d,col,k,dir,skill=false){
 let spin=half===PI,life=skill?.195:spin?.265:.21;
 let o={blade:true,spin,skill,dir,a,half,r,d,col,k,x:p.x,y:p.y,hit:new Set(),t:life,max:life,active:spin?.10:.078};
 slashes.push(o);p.swing=o;swish(spin,dir<0);checkBlade(o)
}
function attack(){
 p.ang=p.cursor&&!held?aim(p,p.cursor):target();p.cursor=null;p.buffer=0;
 p.face=cos(p.ang)>=0?1:-1;p.combo=p.delay>0?(p.combo+1)%3:0;
 p.delay=.83;p.anim=.17;p.period=p.atk=stats.delay;
 let a=p.ang,d=stats.dmg,t=run.art;
 if(!run.w){
  let fin=p.combo===2,second=p.combo===1,lunging=p.follow>0;
  p.follow=0;
  let r=(fin?103:second?88:83)*(t===1?1.35:1);
  let m=move(),n=nearest(p);
  // Don't pull the player forward when retreating or already in contact.
  if(n&&dist(p,n)<r+45&&cos(aim(p,n)-a)>.6&&(!(m.x||m.y)||cos(m.a-a)>.3)){
   p.step=clamp(dist(p,n)-n.r-36,0,fin?12:second?18:14);p.stepA=a
  }
  p.period=p.atk*(fin?1.12:second?.79:.84);p.atk=p.period;
  p.anim=fin?.23:.19;
  let col=fin?gold:second?'#79ceff':mint;
  blade(a,fin?PI:1.53,r,d*(fin?1.55:1)*(t===1?1.15:1),col,fin?245:second?94:78,second?-1:1);
  if(t===0&&fin)shot(p,a,550,d*1.5,'arrow',19);
  if(lunging){burst(p.x,p.y,mint,12,135);p.swing.flashStep=true}
 }
 if(run.w===1){shot(p,a,t===1?750:590,d*(t===1?1.4:1),'arrow',6);if(t===0)for(let i of [-1,1])shot(p,a+i*.23,575,d*.55,'arrow',5);fx(770,145,.14,.035,'triangle')}
 if(run.w===2){shot(p,a,390,d,'orb',9);fx(238,710,.18,.025,'triangle')}
}
function skill(){
 if(p.cd>0){p.castBuffer=.13;return}p.castBuffer=0;if(p.dash>0){p.queued=true;return}
 p.cd=stats.cd;p.inv=max(p.inv,.32);p.skillA=p.ang=target();p.face=cos(p.ang)>=0?1:-1;
 fx(198,1065,.37,.05,'triangle');burst(p.x,p.y,weapons[run.w][9],22,180);
 if(run.perks?.[10]){
  const n=6+2*run.perks[10];
  for(let i=0;i<n;i++)shot(p,p.ang+T*i/n,510,stats.dmg*1.35,'arrow',8)
 }
 if(run.w===0){p.burst=3;p.next=0}
 if(run.w===1){p.burst=3;p.next=0}
 if(run.w===2){for(let e of enemies.filter(e=>e.hp>0).slice(0,8))hazards.push({x:e.x,y:e.y,r:95,t:.36,max:.36,friendly:true});if(!enemies.length)p.cd=0}
}
function move(){
 let x=+(keys.KeyD||keys.ArrowRight||false)-+(keys.KeyA||keys.ArrowLeft||false);
 let y=+(keys.KeyS||keys.ArrowDown||false)-+(keys.KeyW||keys.ArrowUp||false);
 return {x,y,a:atan2(y,x)}
}
function dodge(){
 if(p.dc>0){p.rollBuffer=.12;return}
 p.evaded=false;p.rollBuffer=0;p.step=0;p.anim=0;p.trail=0;p.swing=null;
 for(let o of slashes)if(o.blade)o.active=0;
 let m=move();p.da=m.x||m.y?m.a:held?aim(p,mouse):p.ang;p.dash=.163;p.dc=stats.dash;p.inv=max(p.inv,.31);
 p.face=cos(p.da)>=0?1:-1;burst(p.x,p.y,mint,9,85);fx(366,57,.2,.04,'triangle')
}
function danger(x,y,r,t){hazards.push({x,y,r,t,max:t})}
function ring(e,n,offset,speed){for(let i=0;i<n;i++)shot(e,offset+T*i/n,speed,14,'foe',6,5)}
// Cache the observatory stonework and the sky beneath it once per visit.
function skyFloor(b){
 b.setTransform(1672/960,0,0,941/540,0,0);
 let seed=5348;
 function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function halo(x,y,r,c){
  const a=b.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,c);a.addColorStop(1,'#26184400');
  b.fillStyle=a;b.fillRect(x-r,y-r,2*r,2*r)
 }
 function disc(x,y,r,c,w){
  b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.arc(x,y,r,0,T);b.stroke()
 }
 function square(x,y,w,h,c){b.fillStyle=c;b.fillRect(x,y,w,h)}
 square(0,0,960,540,'#0b0820');
 for(let i=0;i<38;i++)halo(rnd()*960,rnd()*540,110+rnd()*122,i%2?'#843fd885':'#3185ed79');
 for(let j=0;j<1750;j++){
  let x=rnd()*960,y=rnd()*540,r=rnd()*1.7+.3;
  square(x,y,r,r,'#fcf4ffac');
  if(j%13===0){halo(x,y,9,'#87bfffaa');square(x-3,y,7,1,cream);square(x,y-3,1,7,cream)}
 }
 for(let [d,c] of [[-8,'#140b28'],[-5,'#a267bd'],[-3,'#37215e'],[0,'#dbad79'],[2,'#281b45']])square(50+d,83+d,860-2*d,405-2*d,c);
 for(let y=0;y<9;y++)for(let x=0;x<19;x++){
  let X=53+x*45,Y=86+y*44.3;
  square(X,Y,44.4,43.8,pickShade());
  square(X,Y,44,1,'#ba8feb18')
 }
 function pickShade(){return ['#211d40','#1f1c3d','#221e42','#241f43'][floor(rnd()*4)]}
 halo(480,285,320,'#8044bc70');
 b.save();b.translate(480,285);
 for(let r of [76,81,143,157,176,180])disc(0,0,r,'#af89d456',1.35);
 for(let j=0;j<48;j++){
  b.rotate(PI/24);
  square(-1,158,2,j%4?7:16,'#e3bc9966');
  if(j%6===0){
   b.beginPath();b.moveTo(0,153);b.lineTo(31,76);b.lineTo(0,34);b.lineTo(-31,76);b.closePath();
   b.strokeStyle='#ac8bd762';b.stroke();
   disc(0,98,7,'#ecc19270',2)
  }
 }
 b.restore();
 for(let x of [49,911])for(let y of [85,218,352,487]){
  square(x-10,y-11,21,25,'#170e34');square(x-9,y-10,18,19,'#99759f');square(x-7,y-8,14,15,'#463361');
  halo(x,y-7,41,'#b67cffcf');
  for(let j=-13;j<=13;j++){let w=8-floor(abs(j)*.57);square(x-w,y+j-8,w,1,'#fff6ef');square(x,y+j-8,w,1,'#66dfff')}
 }
}
function astralBoss(x,y,e){
 let a=e.z*.82;
 glow(x,y,95,'#a549ffc4');
 for(let i=0;i<2;i++){
  g.save();g.translate(x,y);g.rotate((i?1:-1)*a);
  circle(0,0,52+i*5,i?gold:lilac,1.6);
  for(let j=0;j<6;j++){g.rotate(PI/3);diamond(0,52+i*5,i?5:10,ink);diamond(0,52+i*5,i?4:8,i?gold:lilac,2)}
  g.restore()
 }
 circle(x,y,38,'#0f0924');circle(x,y,36,'#865bd7',3);
 for(let k of [-1,1]){
  for(let j=0;j<4;j++){
   let X=x+k*(38+j*8),Y=y-8-j*6+sin(3*time+j)*4;
   path([[X-10*k,Y+16],[X+8*k,Y-23],[X+12*k,Y-14],[X+3*k,Y+13]],j%2?lilac:'#8352bf');
   line(X-7*k,Y+11,X+8*k,Y-23,cream,2)
  }
 }
 path([[x-35,y],[x-14,y-16],[x+14,y-16],[x+35,y],[x+14,y+16],[x-14,y+16]],hitPalette?cream:'#efb9fc');
 let X=x+cos(aim(e,p))*9,Y=y+sin(aim(e,p))*4;
 circle(X,Y,16,'#582096');diamond(X,Y,13,gold);diamond(X,Y,8,ink);star(X-4,Y-5,4,cream);
 sprite('crown',x,y-45,2.2)
}
function astralPattern(e,fast){
 let n=fast?10:8;
 if(e.phase%3===1){
  for(let j=0;j<n;j++){
   let a=e.aim+T*j/n;
   shot(e,a,105,14,'foe',6,6);shot(e,a+PI/n,175,14,'foe',6,4)
  }
 }else if(e.phase%3===2){
  for(let i=0;i<8;i++){
   let a=T*i/8;
   danger(clamp(p.x+cos(a)*144,70,890),clamp(p.y+sin(a)*144,95,470),46,1.2)
  }
  danger(p.x,p.y,59,1.78)
 }else{
  burst(e.x,e.y,lilac,18);
  e.x=p.x>480?240:720;e.y=p.y>280?173:387;e.spawn=.5;
  e.mode='wind';e.aim=aim(e,p);
  if(fast&&enemies.length<3)enemy(5,480,280)
 }
 fx(262,98,.24)
}
function bossPattern(e,fast){
 let phase=e.phase%3;
 e.mode='rest';e.action=.72;
 if(run.mode===5)return riftBossAI(e,fast);
 if(run.mode===4)return islandBossAI(e,fast);
 if(run.f===12)return astralPattern(e,fast);
 if(run.f===8){
  if(phase===1){
   // The gap in the curtain follows the hero's position at cast time.
   let gap=clamp(round((p.x-110)/92),0,8);
   for(let i=0;i<9;i++)if(i!==gap){
    let origin={x:110+i*92,y:92};
    shot(origin,PI/2,fast?156:121,14,'foe',8,4)
   }
   fx(900,388,.32)
  }else if(phase===2){
   burst(e.x,e.y,mint,30);e.x=p.x>480?215:745;e.y=p.y>280?165:381;
   e.spawn=.47;e.mode='nova';e.aim=aim(e,p);
  }else{
   for(let i=-3;i<=3;i++){
    danger(clamp(p.x+i*91,75,885),p.y,49,1+abs(i)*.1);
    if(i&&fast)danger(p.x,clamp(p.y+i*91,110,469),49,1+abs(i)*.1)
   }
  }
 }else{
  if(phase===1){
   for(let i=0;i<9;i++)danger(108+i*93,p.y,59,.9+i*.075);
   if(fast)for(let i=0;i<5;i++)danger(p.x,112+i*85,54,1.48+i*.08);
   fx(155,45,.5)
  }else if(phase===2){e.mode='wind';if(enemies.length<3)enemy(6,e.x>480?184:776,266)}
  else{
   danger(e.x,e.y,132,.98);
   for(let j=0;j<8;j++){
    let a=j*PI/4+e.aim;
    danger(e.x+cos(a)*166,e.y+sin(a)*166,48,1.44)
   }
   if(fast)ring(e,12,e.aim+.31,96)
  }
 }
}
function act(e,dt){
 let {t}=e,d=dist(e,p),a=aim(e,p),fast=e.hp<e.max*.5;e.z+=dt;e.flash-=dt;e.cool-=dt*(tier()?1.32:1.12);
 if(e.spawn>0){e.spawn-=dt;return}
 e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=Math.exp(-10*dt);e.ky*=Math.exp(-10*dt);
 if(t===7)return guardSpirit(e,dt);
 if(t===8)return towerAI(e,a,dt);
 if(e.mode){
 e.action-=dt;
 if(e.mode==='rush'){e.x+=cos(e.aim)*dt*412;e.y+=sin(e.aim)*dt*412;if(d<e.r+12)hurt(t===4?21:14);if(e.action<=0){e.mode='rest';e.action=.55}}
 else if(e.action<=0){
 let m=e.mode;e.mode='';
 if(m==='wind'){e.mode='rush';e.action=t===4?.72:.49;fx(112,40,.2)}
 if(m==='cast'){let spread=tier()?2:1;for(let i=-spread;i<=spread;i++)shot(e,e.aim+i*.25,153,11,'foe',5,5);fx(358,198,.1)}
 if(m==='nova'){ring(e,fast?18:13,e.aim,118);if(fast)ring(e,13,e.aim+.17,76);shake=4;fx(180,56,.31)}
 if(m==='bite'){if(d<e.r+32)hurt(t===0?10:12);burst(e.x,e.y,red,6)}
 }
 }else if(t===4&&e.cool<=0){
 e.phase++;e.aim=a;e.cool=fast?1.77:2.28;
 if(run.f>5)bossPattern(e,fast);
 else if(e.phase%3===1){e.mode='nova';e.action=.72}
 else if(e.phase%3===2){for(let i=0;i<(fast?6:4);i++)danger(clamp(p.x+cos(a+i*1.8)*i*45,80,880),clamp(p.y+sin(a+i*1.8)*i*45,109,462),57,.8+i*.11);e.mode='rest';e.action=.71}
 else if(e.phase%3===0){e.mode='wind';e.action=.71;if(enemies.length<4)enemy(pick([0,1,2]),e.x<480?770:190,180)}
 }else if(t===5&&e.cool<=0){
  danger(p.x,p.y,46,1.05);e.mode='rest';e.action=.77;e.cool=2.85;fx(443,711,.12)
 }else if(t===6&&e.cool<=0&&d<110){
  danger(e.x,e.y,88,.84);e.mode='rest';e.action=1.1;e.cool=2.65;e.kx=e.ky=0
 }else if(t===3&&e.cool<=0&&d<263){e.mode='wind';e.action=.65;e.aim=a;e.cool=2.6}
 else if(t===2&&e.cool<=0){e.mode='cast';e.action=.56;e.aim=a;e.cool=2.3}
 else if(t<2&&d<e.r+20&&e.cool<=0){e.mode='bite';e.action=.37;e.cool=1.17}
 else{
 let v=e.spd*(run.mode===3&&run.path.risk===1?1.4:1)*(t===2||t===5?(d>245?1:d<170?-.82:0):d>e.r+11?1:0);
 if(t===1&&d>55)a+=.59*sin(e.z*5);
 e.x+=v*cos(a)*dt;e.y+=v*sin(a)*dt;
 if((t===3||t===4)&&d<e.r+8)hurt(t===4?16:12)
 }
 bound(e)
}
function advance(dt){
 time+=dt;nt-=dt;if(screen!=='play')return;

 run.timer+=dt;run.elapsed+=dt;shake=max(0,shake-dt*42);
 let wasDash=p.dash;
 for(let k of ['inv','atk','dc','cd','delay','anim','dash','next','follow'])p[k]=max(0,(p[k]||0)-dt);
 ghosts=ghosts.filter(o=>(o.t-=dt)>0);
 flashes=flashes.filter(o=>(o.t-=dt)>0);
 if(p.rollBuffer>0&&!p.dc)dodge();
 if(wasDash>0){
  if((p.trail-=dt)<=0){ghosts.push({x:p.x,y:p.y,face:p.face,t:.158,a:p.da});p.trail=.023}
  let frac=dt=>dt/.163, speed=u=>u*.64+.36*u*u;
  let travel=110*(speed(frac(wasDash))-speed(frac(p.dash)));
  p.x+=cos(p.da)*travel;p.y+=sin(p.da)*travel;bound(p);
  if(!p.dash){
   p.follow=.18;
   if(!run.w)p.atk=0;
   if(run.perks?.[2]){
    sweep(p,0,PI,113,stats.dmg*(1+run.perks[2]*.85),'#ff9652',128);
    burst(p.x,p.y,gold,16,160)
   }
   if(run.charm===0)sweep(p,0,PI,101,stats.dmg*1.6,mint,130);
   if(p.queued){p.queued=false;skill()}
  }
 }
 let m=move();p.moving=m.x||m.y;
 if(!wasDash&&!p.dash&&p.moving){
  p.x+=cos(m.a)*dt*stats.speed;p.y+=sin(m.a)*dt*stats.speed;p.walk+=dt*17;
  if(m.x&&!p.anim)p.face=m.x;
  if(!held&&!keys.KeyJ&&!p.anim)p.ang=m.a
 }
 if(p.step>.1){
  let step=p.step*(1-Math.exp(-dt*39));p.step-=step;
  if(!(m.x||m.y)||cos(m.a-p.stepA)>.3){p.x+=cos(p.stepA)*step;p.y+=sin(p.stepA)*step}
 }
 bound(p);
 pressure(dt);
 if(run.mode===5&&!run.wait){riftTick(dt);if(screen!=='play')return}
 if(run.mode===4&&!run.wait)seaTick(dt);
 if(run.mode===3&&!run.wait){eclipse(dt);if(screen!=='play')return;companions(dt)}
 if(p.castBuffer>0&&!p.cd)skill();
 if((held||keys.KeyJ||p.buffer>0)&&!p.atk&&!p.dash)attack();
 for(let k of ['buffer','rollBuffer','castBuffer'])p[k]=max(0,p[k]-dt);
 if(!p.buffer)p.cursor=null;
 if(p.burst&&!p.next&&!p.dash){
  p.burst--;p.next=.14;
  if(!run.w){
   p.anim=.15;
   blade(p.skillA+p.burst*1.8,PI,[151,124,102][p.burst],stats.dmg*1.12,[gold,'#83d6ff',mint][p.burst],62,p.burst===1?-1:1,true);
  }else{
   p.anim=.17;p.ang=target();p.face=cos(p.ang)>=0?1:-1;
   for(let i=-3;i<=3;i++)shot(p,p.ang+i*.16,491,stats.dmg*.86,'arrow',8);
   fx(910-110*p.burst,165,.16,.034,'triangle')
  }
 }
 for(let o of slashes)if(o.blade&&o.max-o.t<o.active){
  if(!p.dash){o.x=p.x;o.y=p.y}
  checkBlade(o)
 }
 for(let i=0;i<enemies.length;i++){
 let e=enemies[i];if(e.hp<=0)continue;act(e,dt);if(screen!=='play')return;
 for(let j=0;j<i;j++){let b=enemies[j],d=dist(e,b),k=(e.r+b.r+4-d)*.5;if(k>0){let a=aim(e,b);e.x-=cos(a)*k;e.y-=sin(a)*k;b.x+=cos(a)*k;b.y+=sin(a)*k;bound(e);bound(b)}}
 }
 for(let s of shots){
 s.t-=dt;s.x+=cos(s.a)*s.v*dt;s.y+=sin(s.a)*s.v*dt;
 if(s.t<=0)continue;
 if(s.x<42||s.x>918||s.y<70||s.y>496)s.t=0;
 if(s.kind==='foe'){if(dist(p,s)<s.r+10){hurt(s.d);s.t=0;if(screen!=='play')return}}
 else for(let e of enemies){
 if(e.spawn>0||e.hp<=0||s.hits.includes(e)||dist(e,s)>e.r+s.r)continue;
 if(s.kind==='arrow'){
  damage(e,s.d,s.a,46);s.hits.push(e);
  let pierce=s.hits.length>1;
  impact(e,s.a,s.r>10||pierce?mint:gold,pierce);
  if(pierce){
   fx(550+s.hits.length*160,392,.091,.036,'sine');
   shake=max(shake,1.35);kickDir=s.a
  }
  if(s.hits.length===3){s.t=0;break}
 }
 else{sweep(s,0,PI,run.art===1?86:57,s.d*(run.art===1?1.25:1),lilac,90);if(run.art===0)hazards.push({x:s.x,y:s.y,r:62,t:.28,max:.28,friendly:true,echo:true});burst(s.x,s.y,lilac,16);s.t=0;break}
 }}
 shots=shots.filter(s=>s.t>0);
 for(let h of hazards)if((h.t-=dt)<=0){
 if(h.friendly){sweep(h,0,PI,h.r,stats.dmg*(h.echo?.8:2.3),lilac,130);burst(h.x,h.y,lilac,25)}
 else{if(dist(h,p)<h.r+6)hurt(18);burst(h.x,h.y,red,20,170);shake=4;if(screen!=='play')return}
 }
 hazards=hazards.filter(h=>h.t>0);
 particles=particles.filter(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=125*dt;return(o.t-=dt)>0});
 words=words.filter(o=>{o.y-=dt*45;return(o.t-=dt)>0});slashes=slashes.filter(o=>(o.t-=dt)>0);
 enemies=enemies.filter(e=>e.hp>0);
 if(objective(dt)){
 if(run.mode===5&&!run.wait)run.rf.clear=run.task==='eye'?26:run.timer;
 if(run.mode===4&&!run.wait&&run.wave===run.set.length)run.sea.clock??=run.timer;
 shots=[];hazards=[];enemies=[];run.wait+=dt;
 if(run.wait>.76){
  run.wait=0;
  if(run.wave<run.set.length)spawn();
  else{
   run.cleared++;if(run.hard)run.bonus+=3;
   if(run.mode>=4)finish(true);
   else if(run.mode===3)clearTrail();
   else if(run.f===11)finish(true);
   else if(bosses[run.f]){run.bonus+=2;heal(45);change('camp');fx(420,1240,.55)}
   else{change('loot');roll();fx(430,926,.3)}
  }
 }
 }
}
// A completed objective stays latched during the short transition.
function objective(dt){
 if(run.wait>0)return true;
 if(run.mode===5)return riftDone();
 if(run.mode===4)return seaObjective(dt);
 let {task,f,nodes}=run;
 if(run.mode===3&&trailLogic(dt))return true;
 if(bosses[f])return !enemies.some(e=>e.t===4);
 if(task==='fight'&&!enemies.length)return true;
 if(task==='survive'&&run.timer>=run.goal)return true;
 for(let n of nodes){
  if(n.q===1||dist(n,p)>(task==='seal'?50:29))continue;
  n.q=min(1,n.q+(task==='seal'?dt/1.6:1));
  if(n.q===1){
   run.count++;run.coins+=5;burst(n.x,n.y,mint,22,165);fx(550,720+run.count*92,.24);
   if(task==='seal'){heal(8);sweep(n,0,PI,119,stats.dmg*2,mint,160)}
  }
 }
 if(nodes.length&&run.count===nodes.length)return true;
 if(task!=='fight'&&(run.reinforce-=dt)<=0){
  run.reinforce=f<6?4:3.25;
  if(enemies.length<7)spawn(pick(f<6?['101','20','30']:f<9?['51','50','13']:['61','65','312']))
 }
 if(run.mode!==3&&f>=7&&(run.storm-=dt)<=0){
  run.storm=f===10?2.1:3.4;
  danger(p.x,p.y,49,.98);
  for(let j=0;j<(f===10?4:2);j++)danger(rand(100,860),rand(130,435),51,1.2+j*.09)
 }
 return false
}
function roll(){let pool=relic.map((_,i)=>i);loot=[];while(loot.length<3)loot.push(pool.splice(floor(random()*pool.length),1)[0])}
function reward(k){
 if(k===-1)heal(40);else{let i=[1,4,9,6,5,10,2,7,8,0,11,3].find(n=>run.bag[n]==null);run.bag[i]=k;boost();if(k===3)heal(round(28*power(i)))}
 fx(550,895,.17);openBag('next')
}
function openBag(from){bagFrom=from;change('bag')}
function closeBag(){if(bagFrom==='crossroads')checkpoint();if(bagFrom==='next'){if(run.f<4)change('route');else{run.hard=false;run.f++;room()}}else change(bagFrom)}
function camp(){
 let next=run.mode===2?run.f+3:run.f+1;
 head('星 火 營 地','休整回復 45 點生命　◆　選擇祝福後前往「'+rooms[next]+'」');
 const options=[['sword','熾刃','攻擊力 +22%','強化每一次攻擊',gold],['rune','霜盾','每層多抵擋一次傷害','可與守夜疊加',mint],['vial','甘露','立即補滿生命','另獲得兩瓶藥水',red]];
 options.forEach(([icon,name,a,b,c],i)=>card(i,icon,name,a,b,null,'選擇祝福   '+(i+1),c,()=>{
  run.boon.push(i);if(i===2){p.hp=stats.hp;p.pots+=2}
  run.f=next;boost();room()
 }));
 button(390,454,180,40,'查看背包  B',()=>openBag('camp'))
}
function swap(i,j){let a=run.bag;[a[i],a[j]]=[a[j],a[i]];boost();sel=-1;fx(554,293,.14)}

const gifts=[
 [['sword','遠潮','每次環斬額外射出一道貫穿劍氣。'],['fire','破浪','普通斬擊距離增加 35%，傷害提高 15%。']],
 [['bow','分羽','每次普攻另射兩支 55% 傷害的側箭。'],['bolt','穿雲','普通箭矢加速，基礎傷害提高 40%。']],
 [['staff','餘燼','普通法球爆炸後，原地再炸一次。'],['fire','焰潮','法球爆炸半徑增加 50%，傷害提高 25%。']],
 [['gem','踏月','閃避結束時釋放一次環形衝擊。'],['heart','守夜','每層獲得兩次抵擋傷害的護盾。']]
];
function route(){
 let f=run.f,road=f%2===0;
 head(road?'岔 路':'月 光 鍛 爐',road?'選擇通往第 '+(f+2)+' 層的路。':'選擇一項強化，持續到本次遠征結束。');
 let choices=road?[['leaf','靜泉小徑','補充一瓶藥水，沿原路前進。'],['crown','守衛密道','加戰一波精英守衛，清場獲得 3 星火。']]:gifts[f===1?run.w:3];
 choices.forEach(([icon,name,desc],i)=>{
 let x=133+i*355,c=i?gold:mint,b=hit(x,159,339,247);
 buttons.push({x,y:159,w:339,h:247,action:()=>takeRoute(i)});
 panel(x,159,339,247,b?'#1d3448':'#0b192ef7',b?gold:'#668297',10);
 let X=x+169.5;
 glow(X,227,62,c+'46');sprite(icon,X,227,4);
 text(name,X,295,23,c,'center',900,serif);text(desc,X,339,14,cream);text('選擇   '+(i+1),X,378,13,gold)
 });
 button(389,448,182,42,'查看背包  B',()=>openBag('route'))
}
function takeRoute(i){
 run.hard=false;
 if(run.f%2===0){run.hard=!!i;if(!i)p.pots++}
 else if(run.f===1)run.art=i;
 else run.charm=i;
 run.f++;room()
}


function drawEnemy(e){
 let {x,y,r,t}=e,b=sin(e.z*6)*2;
 circle(x,y+r*.78,r+2,'#020a18a8',0,.35);
 g.save();
 if(e.spawn>0){circle(x,y,r+e.spawn*25,'#e8a7fd',1,.48);g.globalAlpha=1-e.spawn}
 hitPalette=e.flash>.035;
 if(t===1){
 y+=sin(e.z*9)*4-6;
 for(let d of [-1,1]){
 g.save();g.translate(x+d*8,y);g.scale(d,1);g.rotate(sin(e.z*16)*.51);sprite('wing',9,-4,1.8,true);g.restore()}
 }
 if(e.elite){glow(x,y,42,'#ffa53188');star(x,y-e.r-17,6,gold)}
 if(t===8)turret(e,x,y+b);
 else if(t===4&&run.mode===5)riftBoss(e,x,y+b);
 else if(t===4&&run.mode===4)islandBoss(e,x,y+b);
 else if(t===7){glow(x,y,34,'#c63dff99');sprite('fire',x,y+b,2.6,false,{r:'#c392ff',R:'#933ff1',o:'#8b4fc2',a:'#e5c9ff',g:'#eeccff'})}
 else if(t===4&&run.f===12)astralBoss(x,y+b,e);
 else if(t===4&&run.f===8){
  glow(x,y,84,'#6defff88');
  for(let i=0;i<5;i++){
   let a=e.z*1.5+T*i/5;
   sprite('gem',x+cos(a)*54,y+sin(a)*28,1.6)
  }
  sprite('queen',x,y-10+2*b,4.1)
 }else if(t===4&&run.f===11){
  glow(x,y,86,'#fc661589');
  for(let d of [-1,1]){
   sprite('fire',x+d*34,y-34+b,3.3);
   let Y=y+13+d*b*2;
   panel(x+d*48-14,Y-15,28,32,'#412333','#15101b');
   for(let i=-1;i<=1;i++)rect(x+d*48+i*7-2,Y-8,4,17,'#ff9846')
  }
  sprite('titan',x,y-7+b,4.6,false,{S:'#714348',B:'#39203b'})
 }else if(t===5){
  glow(x,y,42,'#ce57ff88');sprite('gem',x,y-4+b*2,3.3,false,{m:lilac,t:'#b257ef',T:'#562a93'});
  let Y=y-5+b*2;
  diamond(x,y-5+b*2,11,ink);diamond(x,Y,7,red);diamond(x,Y,3,cream);
  for(let i of [-1,1])diamond(x+i*22,Y+sin(e.z*4)*6,5,lilac)
 }else if(t===6){
  sprite('fire',x,y-14+2*b,2.7);
  sprite('bud',x,y+b,2.25,false,{G:'#fda041',h:'#e74d28',H:'#7c2034',m:gold})
 }else if(t===4){
 for(let dir of [-1,1]){
 g.save();g.translate(x+dir*24,y-14);g.scale(dir,1);g.rotate(sin(time*4)*.12);
 sprite('wing',29,-3,6,true,{p:'#a3316c',P:'#461e45',v:gold});g.restore()
 }
 glow(x,y,79,'#db3c8155');sprite('crown',x,y-52+b,3);
 sprite('brute',x,y-4+b,4,false,{l:'#fcc3ff',s:'#ab63ba',S:'#4f275f',r:'#ff2050',g:'#ffaf58'});
 }else sprite(['bud','bat','mage','brute'][t],x,y-4+b,t===3?2.5:2.12);
 hitPalette=false;g.restore();
 if(e.hp<e.max&&t!==4){let Y=y-r-14;rect(x-17,Y,34,5,ink);rect(x-16,Y+1,32*max(0,e.hp/e.max),3,red)}
}
function fox(){
 let {x,y,face,walk}=p,m=p.moving?sin(walk):0,b=abs(m)*3+sin(time*4)*1.1;
 circle(x,y+13,19,'#020b1b99',0,.34);
 glow(x,y,44,'#45f7d42f');
 g.save();g.translate(round(x),round(y));if(p.inv>.35&&run.timer>1.25&&sin(time*42)>.25)g.globalAlpha=.56;
 if(p.dash)g.rotate(cos(p.da)*.26);else if(!run.w&&p.anim)g.rotate(face*.12*sin(PI*p.anim/.23));
 g.scale(face,1);
 const look=meta.look||0,pal=looks[look][3];
 finery(look,0,-b,1.17);
 sprite('tail',-18,1-b+sin(time*7)*3,2.12,false,pal);
 for(let j of [-1,1]){let Y=8+abs(m)*2+j*m*4;rect(j*7-4,Y,10,7,colors.k);rect(j*7-2,Y,6,5,'#905038')}
 path([[-6,-5-b],[-26,-2-b],[-34,sin(time*9)*4],[-25,5-b],[-5,0]],colors.T);
 sprite('fox',0,-7-b,2.15,false,pal);
 g.restore();
 g.save();g.translate(x,y+2-b);
 let cutting=!run.w&&p.swing&&p.swing.t>0&&p.anim>0;
 let rot=cutting?bladeAngle(p.swing):p.anim?p.ang:face<0?PI-.28:.28;
 g.rotate(rot);if(!p.anim&&face<0)g.scale(1,-1);
 let recoil=run.w&&p.anim?sin(PI*min(1,(.17-p.anim)/.108)):0;
 g.translate(cutting?36:p.anim?30-8*recoil:22,0);
 if(run.w&&p.anim){
  let c=run.w===1?gold:lilac,bloom=p.anim/.17;
  glow(12,0,19*bloom+4,c+'8a');
  if(run.w===1){
   g.scale(1+.19*recoil,1-.12*recoil);
   for(let side of [-1,1])line(9,side*3,9+18*bloom,side*10*bloom,'#fff6cea0',1.5);
  }else star(16,0,11*bloom,cream)
 }
 if(cutting){
  glow(11,0,27,p.swing.col+'63');path([[-12,0],[8,-5],[p.swing.r-31,0],[8,5]],p.swing.col);line(0,0,p.swing.r-36,0,cream,1.7)
 }
 g.rotate(run.w===1?0:p.anim?.78:.02);sprite(weapons[run.w][0],0,0,cutting?2.65:2.1);g.restore();
 if(p.shield)for(let j=0;j<p.shield;j++){let a=time*3+j*T/p.shield;diamond(x+cos(a)*32,y+sin(a)*18,5,mint);diamond(x+cos(a)*32,y+sin(a)*18,3,ink)}
 if(p.dash>0)circle(x,y,25,mint,1.5);
}
function warning(e){
 if(e.mode==='wind'){
 g.save();g.translate(e.x,e.y);g.rotate(e.aim);
 let w=e.t===4?299:201;rect(0,-e.r,w,2*e.r,'#f2385744');for(let j of [-1,1])line(0,j*e.r,w,j*e.r,red,1.5);
 for(let i=39;i<w;i+=43)path([[i,-7],[i+7,0],[i,7]],red,2);g.restore()
 }
 if(e.mode==='bite'||e.mode==='nova'){
 let r=e.mode==='bite'?e.r+32:68;circle(e.x,e.y,r,'#f44f6338');circle(e.x,e.y,r,red,1.6);circle(e.x,e.y,r*(1-e.action/(e.mode==='bite'?.37:.72)),'#ff576338')
 }
 if(e.mode==='cast')for(let i of (tier()?[-2,-1,0,1,2]:[-1,0,1])){let a=e.aim+i*.25;line(e.x,e.y,e.x+cos(a)*102,e.y+sin(a)*102,'#ff9a93a5',1.5)}
 if(['wind','bite','cast','nova'].includes(e.mode))text('!',e.x,e.y-e.r-(e.t===4?49:19),21,red,'center',900,font,3)
}

// Tapered ribbons follow the tip. They share phase and reach with the weapon.
function phase(o){return clamp(1-o.t/o.max,0,1)}
function bladeAngle(o){
 let u=phase(o),arc=1-Math.pow(max(0,1-u*1.83),2);
 return o.a+o.dir*(o.spin?(-.7+T*arc):(-.54+2.07*arc))
}
// Reuse the inner contour instead of allocating dozens of points per ribbon.
const contour=new Float32Array(70);
function trailBand(radius,ang,span,width,color,lift=0){
 const steps=meta.light?18:34;
 g.beginPath();
 for(let i=0;i<=steps;i++){
  let u=i/steps,a=ang-span*(1-u),f=(.48+u)*sin(PI*u);
  let rr=radius-(1-u)*(1-u)*lift,x=cos(a),y=sin(a);
  g.lineTo(x*rr,y*rr);
  contour[2*i]=x*(rr-f*width);contour[2*i+1]=y*(rr-f*width)
 }
 for(let i=steps;i>=0;i--)g.lineTo(contour[2*i],contour[2*i+1]);
 g.closePath();g.fillStyle=color;g.fill()
}
function paintBlade(o){
 let u=phase(o),dir=o.dir,rotation=bladeAngle(o),spin=o.spin;
 let r=o.r*(.91+.10*min(1,u*4)+.05*u),wide=spin?24:18;
 let length=dir*(spin?3.86:2.92)*(.64+.36*min(1,u*5))*(1-.54*u*u);
 let a=rotation+dir*.12,c=o.col;
 g.save();g.translate(o.x,o.y);g.globalAlpha=max(0,1-u*u);
 for(let b=0;b<(spin?2:1);b++){
  let ang=a+PI*b;
  trailBand(r+3,ang,length,wide*2.4,c+'28',14);
  trailBand(r,ang,length,wide*1.36,spin&&o.col===gold?'#ff913499':'#2197fb91',13);
  trailBand(r,ang,length*.93,wide*.87,c,15);
  trailBand(r-.3,ang,length*.81,wide*.4,'#f8ffff',11);
  trailBand(r+6,ang-dir*.26,length*.58,2.2,c,8);
  if(!meta.light)trailBand(r-wide-7,ang-dir*.09,length*.73,2.9,c+'df',13);
  if(!meta.light)trailBand(r-wide-12,ang-dir*.34,length*.52,1.2,cream,11);
  if(o.flashStep)trailBand(r+9,ang,length,4,cream,12);
  for(let j=0;j<9;j+=meta.light?2:1){
   let k=ang-length*(j+.3)/10,rr=r+4+(j*29%17)+u*14;
   let x=cos(k)*rr,y=sin(k)*rr;
   if(j%4===1)star(x,y,(1-u)*5,c);
   else line(x,y,x+sin(k)*dir*7,y-cos(k)*dir*7,c+'bc',1.25)
  }
  let x=cos(ang)*r,y=sin(ang)*r;
  glow(x,y,23,c+'90');star(x,y,spin?8:6,cream)
 }
 if(spin){
  g.globalAlpha=.72*(1-u);
  circle(0,0,r*(.41+u*.67),c,1.4);
  for(let i=0;i<6;i++){let k=i*PI/3+o.a,rr=r*(.67+.45*u);star(cos(k)*rr,sin(k)*rr,8*(1-u),c)}
 }
 g.restore()
}
function drawGhost(o){
 g.save();let f=o.t/.158;g.globalAlpha=.38*f;g.translate(o.x,o.y);
 g.rotate(o.a);path([[-47,0],[4,-11],[12,0],[1,11]],'#44ebce9b');
 for(let i of [-1,1])line(-45,i*13,13,i*13,mint,1.5);
 g.rotate(-o.a);
 sprite('fox',0,-7,2.13,o.face<0,ghostPal);
 g.restore()
}
const ghostPal=Object.fromEntries(Object.keys(colors).map((k,i)=>[k,i%3?'#60faff':'#0b829a']));
function drawImpact(o){
 let u=1-o.t/o.life,r=(o.big?46:31)*(1-u*.48);
 g.save();g.translate(o.x,o.y);g.rotate(o.a);
 g.globalAlpha=1-u;glow(0,0,r*1.55,o.col+'9d');
 for(let i=0;i<2;i++){
  let w=i===0?r:r*.52;
  path([[-w*1.3,0],[0,-6],[w,0],[0,6]],o.col);
  path([[-w,0],[0,-3],[w*1.38,0],[0,3]],'#ffffff');
  g.rotate(PI*.53)
 }
 if(o.big)circle(0,0,9+u*35,cream,1.35);
 g.restore()
}
function comboPips(){
 if(run.w||!p.delay||p.dash)return;
 let y=p.y+23;
 g.save();g.globalAlpha=min(1,p.delay*6);
 for(let i=0;i<3;i++){
  let x=p.x+(i-1)*11,c=i===2?gold:mint;
  diamond(x,y,5,ink);diamond(x,y,3.4,i<=p.combo?c:'#415168');
  if(i===2&&p.combo===1){glow(x,y,11,'#ffbd4e99');star(x,y,5+sin(time*20),gold)}
 }
 g.restore()
}

function paintFX(){
 for(let o of slashes)if(o.blade)paintBlade(o);
 for(let o of flashes)drawImpact(o);
 for(let s of shots){
 let c=s.kind==='foe'?red:s.kind==='orb'?lilac:gold;
 if(s.kind!=='foe'){
  g.save();g.translate(s.x,s.y);g.rotate(s.a);
  let w=s.kind==='orb'?7:s.hits.length?5:3;
  if(s.hits.length)c=mint;
  let length=min(62,hypot(s.x-s.x0,s.y-s.y0));
  path([[-length,0],[0,-w],[0,w]],c+'92');line(-length*.7,0,0,0,cream,1.1);
  if(s.kind==='orb'){star(-17,5*sin(time*23),4,cream);star(-33,-6*cos(time*23),3,lilac)}
  g.restore()
 }
 glow(s.x,s.y,21,c+'9a');
 if(s.kind==='arrow'&&s.r>10){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.translate(-15,0);trailBand(30,1.25,2.5,12,mint,0);trailBand(31,1.25,2.5,4,cream,0);g.restore()}
 else if(s.kind==='arrow'){
  let {x,y,a}=s;g.save();g.translate(x,y);g.rotate(a);rect(-28,-1,26,2,c);
  path([[-10,-5],[6,0],[-10,5],[-6,0]],cream);
  for(let j=0;j<s.hits.length;j++)star(-21-j*13,0,5,c);
  g.restore()
 }
 else{circle(s.x,s.y,s.r+1,c);circle(s.x,s.y,s.r-1,s.kind==='foe'?'#e12956':'#9c64ee');circle(s.x-1,s.y-1,s.r*.54,'#fff5dc')}
 }
 for(let o of slashes){
 if(o.blade)continue;
 g.save();let q=o.t/o.max;g.globalAlpha=q;
 if(o.line)path([[o.x,o.y],[(o.x+o.X)/2+12,(o.y+o.Y)/2-10],[(o.x+o.X)/2-11,(o.y+o.Y)/2+4],[o.X,o.Y]],gold,4);
 else{
 g.translate(o.x,o.y);g.rotate(o.a);let r=o.r*(1-.26*q);
 for(let j=0;j<3;j++){
 g.beginPath();g.arc(0,0,r-j*6,-o.half,o.half);g.lineWidth=j===0?3:7;g.strokeStyle=[cream,o.col,o.col+'55'][j];g.stroke()}
 g.lineTo(0,0);g.fillStyle=o.col+'31';g.fill()
 }
 g.restore()
 }
 for(let o of particles){g.globalAlpha=min(1,o.t*5);if(o.streak){let dx=o.vx*.048,dy=o.vy*.048;path([[o.x-dx,o.y-dy],[o.x-dy*.11,o.y+dx*.11],[o.x+dx*.36,o.y+dy*.36],[o.x+dy*.11,o.y-dx*.11]],o.col)}else rect(o.x,o.y,o.r,o.r,o.col)}g.globalAlpha=1;
 for(let o of words){
  g.globalAlpha=min(1,o.t*5);
  let size=o.z*(1+.29*max(0,(o.t-.53)/.12));
  text(o.s,o.x,max(72,o.y),size,o.col,'center',850,font,3)
 }g.globalAlpha=1
}
function motes(menu=false){
 g.save();
 for(let i=0;i<(meta.light?14:menu?76:36);i++){
 let x=(i*153.789+sin(time*.63+i)*15+25)%960,y=540-((i*391.21+time*(6+i%9))%540);
 g.globalAlpha=.47+.43*sin(i*21+time*1.7);let c=i%5?gold:mint;
 if(i%3===0){glow(x,y,10,c+'80');star(x,y,2.9,c)}else rect(x,y,1.8,1.8,c)
 }g.restore()
}
function drawNodes(){
 for(let {x,y,q} of run.nodes){
  if(run.task==='collect'){
   if(q===1)continue;
   let Y=y+sin(time*4+x)*4;
   glow(x,y,47,'#69f4ff99');circle(x,y+13,17,mint,1.5,.42);
   sprite('gem',x,Y-5,2.6);star(x+13,Y-18,6,cream);
   continue
  }
  let c=q===1?mint:gold;
  circle(x,y,50,c+'22');circle(x,y,50,c,1.6);circle(x,y,42,c+'98',1.4);
  for(let j=0;j<8;j++){
   let a=time*.4+j*T/8;diamond(x+46*cos(a),y+46*sin(a),j%2?2:5,c)
  }
  diamond(x,y,30,c+'99',1.4);star(x,y,18,c);
  g.beginPath();g.arc(x,y,54,-PI/2,T*q-PI/2);g.strokeStyle=mint;g.lineWidth=5;g.stroke();
  text(q===1?'已點亮':q>0?floor(q*100)+'%':'站入法陣',x,y+66,13,c,'center',800,font,4)
 }
}
let floorCache,cacheNumber=-1;
function stage(){
 g.save();
 if(shake&&meta.shake&&screen==='play'){
  let kick=shake*sin(83*run.timer+1);
  g.translate(kick*cos(kickDir)+shake*.32*cos(177*run.timer),kick*sin(kickDir)+shake*.39*sin(159*run.timer))
 }
 if(cacheNumber!==run.f){
 floorCache=document.createElement('canvas');floorCache.width=1672;floorCache.height=941;
 let bg=floorCache.getContext('2d');cacheNumber=run.f;
 if(run.mode===5){
  bg.filter=['none','hue-rotate(-12deg)','saturate(.82)','hue-rotate(16deg)','saturate(1.18)','none','hue-rotate(-28deg)','hue-rotate(20deg)','hue-rotate(-15deg)','saturate(1.35)'][trial];
  bg.drawImage(trial<5?sand:storm,-57,-57,1787,1064)
 }
 else if(run.mode===4){bg.filter=['none','hue-rotate(12deg)','hue-rotate(-18deg)','saturate(1.3)','none','hue-rotate(-24deg)','hue-rotate(22deg)','saturate(1.25)'][port];bg.drawImage(port<4?tide:shrine,0,0,1672,941)}
 else if(run.f===12)skyFloor(bg);else{
 bg.filter=['none','hue-rotate(30deg)','hue-rotate(74deg)','hue-rotate(-36deg)','hue-rotate(114deg)','hue-rotate(145deg) saturate(1.3)','none','hue-rotate(-22deg)','hue-rotate(24deg)','none','hue-rotate(-15deg)','saturate(1.35)'][run.f];
 bg.drawImage(run.f<6?arena:run.f<9?ice:forge,0,0,1672,941)}}g.drawImage(floorCache,0,0,960,540);
 if(run.f<6||run.f===12||run.mode>=4)motes();
 else for(let i=0;i<(meta.light?22:75);i++){
  let y=(i*381+time*(25+i%39))%540;
  let x=(25+i*157+sin(time+i)*16)%960;
  if(run.f<9)circle(x,y,1+i%3*.45,'#e4f7ff91');
  else rect(x,540-y,2,i%4+1,i%3?'#ff984989':'#ffd562b5')
 }
 if(run.mode===5)drawRift();else if(run.mode===4)islandScene();else drawNodes();
 if(run.mode===3){drawRays();drawTrail()}
 for(let h of hazards){
 let c=h.friendly?lilac:red;circle(h.x,h.y,h.r,c+'3d');circle(h.x,h.y,h.r,c,2);circle(h.x,h.y,h.r*(1-h.t/h.max),c+'66');star(h.x,h.y,10,c)
 }
 ghosts.forEach(drawGhost);
 enemies.forEach(warning);
 for(let e of [...enemies,p].sort((a,b)=>a.y-b.y))if(e===p)fox();else drawEnemy(e);
 paintFX();comboPips();g.restore();
 if(p.inv>.64&&run.timer>1.4){let a=g.createRadialGradient(480,270,193,480,270,527);a.addColorStop(0,'#cc123300');a.addColorStop(1,'#ec234855');rect(0,0,960,540,a)}
 if(screen==='play')hud()
}
function hud(){
 panel(14,12,232,49);sprite('heart',39,36,2.45);rect(64,23,166,13,'#391d34');rect(64,23,166*p.hp/stats.hp,13,'#ea4967');rect(64,23,166*p.hp/stats.hp,3,'#ff9a90');
 text(p.hp+' / '+stats.hp,65,47,12,cream,'left',800);sprite('coin',179,47,1.35);text(run.coins,192,47,12,gold,'left');
 if(run.mode===3)text('無盡 '+(run.cleared+1)+' 層　◆　'+risks[run.path.risk],480,77,13,cream,'center',800,font,4);
 if(run.mode===2)text('連戰  '+run.elapsed.toFixed(1)+' 秒',480,78,14,cream,'center',800,font,4);
 if(bosses[run.f]){
 let e=enemies.find(e=>e.t===4);
 if(e){panel(307,12,346,51);text(bosses[run.f],480,29,15,gold);rect(321,44,318,8,'#401c38');rect(321,44,318*e.hp/e.max,8,'#f15679')}
 }else if(run.mode<4){
  panel(302,12,356,49);text(String(run.mode===3?run.cleared+1:run.f+1).padStart(2,'0')+'   '+rooms[run.f],321,35,16,gold,'left');
  let label={guide:'跟隨白狐',hunt:'金冠精英',seal:'點亮法陣',collect:'拾取晶石',survive:'生存倒數',fight:run.hard?'密道':'清敵波次'}[run.task];
  let progress=run.task==='hunt'?(run.wait?'1 / 1':'0 / 1'):run.task==='guide'?Math.ceil(max(0,12-run.escort))+' 秒':run.task==='survive'?Math.ceil(max(0,run.goal-run.timer))+' 秒':run.nodes.length?run.count+' / '+run.nodes.length:run.wave+' / '+run.set.length;
  text(label+'   '+progress,639,35,15,cream,'right');
  let pct=run.task==='guide'?min(1,run.escort/12):run.task==='survive'?min(1,run.timer/run.goal):run.nodes.length?run.nodes.reduce((s,n)=>s+n.q,0)/run.nodes.length:(run.wave-1)/run.set.length;
  if(pct)rect(313,55,334*pct,2,mint)
 }
 button(754,13,99,36,'背包  B',()=>openBag('play'),false,13);
 button(861,13,85,36,'暫停 Ⅱ',()=>change('pause'),false,13);
 let labels=[['J',weapons[run.w][1],p.atk,p.period||stats.delay],['K',weapons[run.w][4],p.cd,stats.cd],['空白','閃避',p.dc,stats.dash],['Q','藥水 × '+p.pots,0,1]];
 labels.forEach(([k,name,cd,total],i)=>{
 let x=216+133*i;panel(x,493,126,37,'#09142bf5',cd?'#566279':'#a19067');
 rect(x+7,501,33,21,cd?'#34374c':'#244258');text(k,x+23,511,12,cd?muted:mint);
 text(cd>.36&&i?cd.toFixed(1)+' s':name,x+81,511,13,cd?muted:cream);
 if(cd)rect(x+6,526,114*clamp(1-cd/total,0,1),2,mint)
 });
 if(run.mode===5)riftHud();else if(run.mode===4)islandHud();
 if(!run.mode&&run.f===0&&run.timer<6){text('WASD 移動　按住 J 自動瞄準攻擊　空白鍵閃避',480,466,13,cream,'center',700,font,4)}
}


const looks=[
 ['月痕','初始造型',mint,null],
 ['紫電','通過三個不同試煉',lilac,{o:'#9666ea',a:'#c8adff',O:'#532b9c',b:'#4a4480',B:'#231d4d',t:'#f450b4',m:'#ffb7d7',T:'#89184a',W:'#f5d7ff'}],
 ['琥珀','五個不同試煉達 S 級',gold,{o:'#ffbf3c',a:'#fff4a8',O:'#b86419',b:'#8a4832',B:'#452229',t:'#fc582d',m:'#fff6cb',T:'#be3920',W:'#fff5c4'}],
 ['霜凰','煉獄十關連破通關','#92ecff',{o:'#b9faff',a:'#effdff',O:'#539adb',b:'#7654c0',B:'#2b2756',t:'#236ee2',m:'#ffdb93',T:'#5450ae',W:'#e5e8ff',w:'#fdfbff'}]
];
function unlockedLooks(){
 let clears=0,top=0;
 for(let i=0;i<10;i++){
  let a=meta.rifts?.[0]?.[i],b=meta.rifts?.[1]?.[i];
  if(a||b)clears++;
  if(a?.grade==='S'||b?.grade==='S')top++
 }
 return [true,clears>=3,top>=5,meta.rifts?.[1]?.best===10]
}
function finery(id,x,y,k){
 if(!id)return;
 g.save();g.translate(x,y);g.scale(k,k);
 if(id===1)for(let side of [-1,1]){
  let y=sin(5*time+side)*3;
  diamond(24*side,y,5,lilac);star(24*side,y,3,cream)
 }
 if(id===2)sprite('crown',0,-24,1.1);
 if(id===3)for(let d of [-1,1]){
  g.save();g.scale(d,1);g.rotate(.13*sin(time*5));
  sprite('wing',22,-6,1.85,true,{p:'#68d5ff',P:'#6057c8',v:cream});g.restore()
 }
 g.restore()
}
function wardrobe(){
 let open=unlockedLooks();
 head('旅 人 衣 櫥','達成裂隙試煉目標可永久解鎖。造型不影響戰鬥數值。');
 looks.forEach(([name,req,c,pal],i)=>{
  let x=65+i*211,X=x+98,b=hit(x,156,196,253),selected=(meta.look||0)===i;
  buttons.push({x,y:156,w:196,h:253,action:()=>{
   if(!open[i])return msg(req+'後解鎖');
   meta.look=i;save();fx(550,900,.2)
  }});
  panel(x,156,196,253,b?'#1d2e49':'#09172bf9',selected?gold:b?c:'#51637a',9);
  glow(X,236,73,c+'46');
  finery(i,X,242,2.7);
  sprite('tail',X-44,251,4.2,false,pal);sprite('fox',X,232,4.2,false,pal);
  text(name,X,306,21,c);text(req,X,340,13,cream);
  text(selected?'穿戴中':open?'穿戴  '+(i+1):'未解鎖',X,379,14,selected?gold:open?mint:muted)
 });
 button(383,452,194,42,'返回主畫面',()=>change('title'),true)
}
function home(){
 text('v0.6',925,517,12,cream,'right',600,font,3);
 let x=237;
 g.save();g.shadowColor='#010514';g.shadowBlur=18;g.shadowOffsetY=6;
 let fill=g.createLinearGradient(0,126,0,211);fill.addColorStop(0,'#fffbea');fill.addColorStop(.53,'#fff0c6');fill.addColorStop(1,'#e0a052');
 text('月痕之塔',x,167,80,fill,'center',900,serif);
 g.restore();
 ornament(x,95,83);text('M O O N S C A R',x,233,18,gold,'center',600,'Georgia,serif');
 button(117,269,240,45,'開 始 遠 征',()=>change('modes'),true,18);
 button(117,325,240,41,meta.trail?'繼續無盡　·　第 '+(meta.trail.cleared+1)+' 層':'無 盡 遠 征',endless);
 button(117,377,240,39,'潮 汐 群 島　·　八 關',chart,false,15);
 button(117,427,115,39,'星火祝福',()=>change('meta'),false,14);
 button(242,427,115,39,'操作指南',()=>{helpFrom='title';change('guide')},false,14);
 const hot=hit(619,411,287,79);
 buttons.push({x:619,y:411,w:287,h:79,action:atlas});
 panel(619,411,287,79,hot?'#292445':'#0a142cf5',hot?cream:gold,9);
 g.save();g.beginPath();g.rect(625,417,275,67);g.clip();
 g.globalAlpha=.42;g.drawImage(storm,625,417,275,152);g.restore();
 glow(661,451,34,'#9563e389');sprite('bolt',661,450,3.6);
 text('裂 隙 試 煉',782,438,22,cream,'center',900,serif,3);
 text('十關連破　◆　'+difficulty(),782,468,13,gold,'center',800,font,3);
 button(531,20,99,33,'旅人衣櫥',()=>change('wardrobe'),false,13);
 button(640,20,133,33,'難度　'+difficulty()+'  ⇄',flipDifficulty,false,13);
 button(784,20,72,33,meta.mute?'靜音':'音效 開',toggle,false,12);
 button(866,20,73,33,'全螢幕',full,false,12);
 text('遠征 '+meta.best+' 層　◆　通關 '+meta.wins+' 次　◆　無盡 '+(meta.depth||0)+' 層　◆　星火 '+meta.stars,x,492,12,cream,'center',600,font,3);
 if(!saved)text('此瀏覽器無法保留進度',x,511,12,red)
}
function card(i,icon,name,tag,l1,l2,l3,c,cb){
 let x=110+i*255,y=155,w=230,h=265,b=hit(x,y,w,h);buttons.push({x,y,w,h,action:cb});
 if(b)y-=5;
 panel(x,y,w,h,b?'#152d43':'#0b192ef7',b?gold:'#6b7583',10);
 panel(x+5,y+5,w-10,h-10,'#0000',b?'#987647':'#233a53',7);
 let X=x+w/2;
 glow(X,y+63,66,c+'42');diamond(X,y+61,44,c+'55',1);sprite(icon,X,y+62,4.3);
 text(name,X,y+130,23,c,'center',900,serif);text(tag,X,y+166,14,cream);
 text(l1,X,y+191,13,muted);
 if(l2)text(l2,X,y+221,14,gold);
 text(l3,X,y+242,12,cream);
 diamond(x+17,y+17,3,c);diamond(x+w-17,y+17,3,c)
}
function selectMode(){
 head('選 擇 遠 征','從林中庭院出發，或帶著強化武器直闖冰湖與頭目戰。');
 let trials=[
  ['leaf','第 1 層 → 第 12 層','選路、鍛造、搭配遺物','完整旅程',mint],
  ['gem','第 7 層 → 第 12 層','收集晶石、守法陣、闖熔爐','強化武器・守夜・7 件遺物','#91dfff'],
  ['crown','連續挑戰三位頭目','只計戰鬥時間，營地可休整',meta.rush?'最快紀錄  '+meta.rush+' 秒':'強化武器・守夜・6 件遺物',gold]
 ];
 trials.forEach(([icon,a,b,c,color],i)=>card(i,icon,modes[i],a,b,c,'選擇   '+(i+1),color,()=>{mode=i;change('choose')}));
 button(258,455,224,40,meta.trail?'4　繼續無盡':'4　無盡遠征',endless,true);
 button(502,455,200,40,'返回主畫面',()=>change('title'))
}
function selectWeapon(){
 head('選 擇 武 器',modes[mode]+'　◆　'+(mode===5?(daily?'每日三試 · '+contracts[daily.rule][0]:marathon?'十關連破':riftStages[trial][0])+'　·　'+difficulty()+'　·　閃避穿過攻擊可加快技能恢復。':mode===4?islands[port][0]+'　·　L 回潮反彈，反射成功縮短冷卻。':mode===3?oaths[oath][1]+'星契　·　已裝備第一項武器強化。':mode?'已裝備守夜護盾與第一項武器強化。':'穿越庭院、冰湖與熔爐，擊敗焚星巨像。'));
 weapons.forEach(([icon,n,a,b,d,e,,,,c],i)=>card(i,icon,n,a,b,'K  ·  '+d,e,c,()=>start(i)));
 button(392,455,176,40,mode===5?'返回試煉地圖':mode===4?'返回航線圖':mode===3?'重選星契':'重選遠征',()=>change(mode===5?'atlas':mode===4?'chart':mode===3?'oaths':'modes'));
}
function chooseLoot(){
 head('第 '+(run.f+1)+' 層完成',(run.hard?'密道獎勵 ＋3 星火　':'')+'選一件遺物放進背包，或放棄獎勵回復生命。');
 loot.forEach((k,i)=>{let [icon,n,desc,v,u,c]=relic[k];card(i,icon,n,desc+v+u,k===5?'強化上、下、左、右四格':'放在石板旁可提高效果',null,'取得遺物   '+(i+1),c,()=>reward(k))});
 button(146,457,206,41,'重抽  25 金  /  持有 '+run.coins,()=>{if(run.coins<25)return msg('金幣不足');run.coins-=25;roll()},false,13);
 button(376,457,208,41,'查看背包  B',()=>openBag('loot'));
 button(609,457,204,41,'休息   +40 生命',()=>{if(p.hp===stats.hp)return msg('生命已滿，可以選擇遺物');reward(-1)});
}
function bag(){
 head('遺 物 背 包','拖曳或依序點擊兩格來交換位置。金色石板能強化上下左右的遺物。');
 panel(102,149,366,288);panel(488,149,368,288);
 let hover=-1;
 for(let i=0;i<12;i++){
 let x=126+i%4*81,y=172+floor(i/4)*82,k=run.bag[i],b=hit(x,y,74,74);if(b)hover=i;
 buttons.push({x,y,w:74,h:74,slot:i,action:()=>{if(sel<0){if(k!=null)sel=i}else swap(sel,i)}});
 let enhanced=run.bag.some((v,j)=>v===5&&adjacent(i,j));
 panel(x,y,74,74,k===5?'#43362b':enhanced?'#13383d':'#122339',b||sel===i?cream:k===5?gold:enhanced?'#48b9aa':'#36506a');
 if(sel===i)panel(x+3,y+3,68,68,'#fff1',gold);
 if(k!=null){sprite(relic[k][0],x+37,y+34,3.2);if(power(i)>1)text('×'+power(i),x+63,y+62,11,mint,'right')}
 else if(enhanced)star(x+37,y+37,8,'#46817f')
 }
 let h=hover>=0&&run.bag[hover]!=null?hover:sel>=0?sel:run.bag.findIndex(v=>v===5);
 let k=run.bag[h],[icon,name,desc,v,u,c]=relic[k];
 sprite(icon,537,197,3.2);text(name,576,181,19,c,'left',800);text(desc+v*power(h)+u,576,211,14,cream,'left');
 text(k===5?'多塊石板的加成可以累計，石板彼此不強化。':power(h)>1?'月光加成生效中，移開會失去加成。':'移到綠色格子來提高效果。',514,247,13,muted,'left');
 line(514,270,830,270,'#334660');
 [['生命',p.hp+' / '+stats.hp],['攻擊力',round(stats.dmg)],['暴擊率',round(stats.crit*100)+'%'],['攻速',(1/stats.delay).toFixed(1)+' 次／秒'],['技能冷卻',stats.cd.toFixed(1)+' 秒'],['移速',round(stats.speed)]].forEach(([s,v],i)=>{
 let x=514+(i%2)*167,y=303+floor(i/2)*44;text(s,x,y,13,muted,'left');text(v,x+144,y,14,cream,'right')
 });
 button(354,462,252,43,bagFrom==='next'?(run.f>=4?'前往'+rooms[run.f+1]:run.f%2?'前往月光鍛爐':'選擇路線'):'返回',closeBag,true);
 if(run.mode===3)button(107,462,180,43,'遠征強化',()=>change('talents'));
 if(run.art>=0){text(gifts[run.w][run.art][1]+(run.charm>=0?'　◆　'+gifts[3][run.charm][1]:''),752,484,15,gold)}
 if(drag>=0&&run.bag[drag]!=null)sprite(relic[run.bag[drag]][0],mouse.x,mouse.y,3.3)
}
function blessing(){
 head('星 火 祝 福','遠征結束時取得星火，祝福會永久保留。　持有星火  '+meta.stars);
 ['星月護符','黎明鋒刃','旅行藥箱'].forEach((n,i)=>{
 let y=153+i*94,k=meta.level[i],cost=2+k*2,cap=i===2?2:5;
 panel(176,y,608,78);sprite(['heart','sword','vial'][i],224,y+38,3);
 text(n,268,y+26,17,cream,'left');text(['每級增加 10 點初始生命','每級增加 5% 攻擊力','每級多帶一瓶藥水'][i],268,y+53,13,muted,'left');
 text(k+' / '+cap,542,y+39,15,mint);
 button(604,y+19,158,39,k>=cap?'已滿級':'祈願   '+cost+' 星火',()=>{if(k>=cap)return;if(meta.stars<cost)return msg('星火不足，完成遠征可獲得星火');meta.stars-=cost;meta.level[i]++;save();fx(550,1100,.32)},k<cap&&meta.stars>=cost,14)
 });
 button(383,455,194,40,'返回主畫面',()=>change('title'))
}
function guide(){
 head('操 作 指 南','看上方目標過關。站入金圈點亮法陣，靠近晶石拾取，生存關撐到倒數結束。');
 panel(168,150,624,273);
 [['W A S D  ／  方向鍵','移動'],['J  ／  滑鼠左鍵','按住連續攻擊。J 自動瞄準，滑鼠指定方向。'],['K  ／  滑鼠右鍵','施放武器技能，短暫無敵。'],['空白鍵  ／  Shift','朝移動方向閃避，可穿過攻擊。'],['Q','喝藥水，回復 45 點生命。'],['B  ／  Tab','整理背包。開啟時戰鬥暫停。'],['Esc  ／  M  ／  F','暫停或返回  ／  音效開關  ／  全螢幕']].forEach(([a,b],i)=>{text(a,203,182+i*35,14,gold,'left');text(b,387,182+i*35,14,cream,'left')});
 button(390,455,180,41,'返回',()=>change(helpFrom),true)
}
function pauseMenu(){
 head('暫 停　·　'+difficulty(),run.mode===5?riftStages[trial][0]+'　◆　'+riftStages[trial][2]:run.mode===4?islands[port][0]+'　◆　'+islands[port][2]:(run.mode===3?'無盡遠征　':'')+'第 '+(run.mode===3?run.cleared+1:run.f+1)+' 層　・　'+rooms[run.f]);
 button(355,153,250,44,'繼續遠征',()=>change('play'),true);
 button(355,210,250,40,'遺物背包',()=>openBag('pause'));
 button(355,263,250,40,'操作指南',()=>{helpFrom='pause';change('guide')});
 button(355,316,119,40,meta.mute?'音效 關':'音效 開',toggle);
 button(486,316,119,40,meta.shake?'震動 開':'震動 關',()=>{meta.shake=!meta.shake;save()});
 button(355,369,250,40,meta.light?'效能模式　開  ·  720p':'效能模式　關  ·  1080p',()=>{meta.light=!meta.light;save()});
 if(run.mode===5)button(355,437,250,40,marathon?'結束連破 · 返回試煉地圖':'退出本關 · 返回試煉地圖',()=>marathon?change('confirm'):atlas());
 else if(run.mode===4)button(355,437,250,40,'退出本關 · 返回航線圖',chart);
 else if(run.mode===3)button(355,437,250,40,'回主畫面 · 保留層前存檔',()=>{if(saved)change('title');else msg('目前無法保存進度')});
 else button(355,437,250,40,'放棄本次遠征',()=>change('confirm'))
}
function confirmExit(){
 panel(255,160,450,216);text('要放棄遠征嗎？',480,215,25,gold);text(run.mode===5?'連破進度會結束，已取得的紀錄與星火會保留。':'本局的遺物與金幣會消失，也不會取得星火。',480,257,14,muted);
 button(308,302,157,40,'繼續遠征',()=>change('play'),true);button(496,302,157,40,'放棄',()=>run.mode===5?atlas():change('title'))
}
function end(){
 if(run.mode===5)return riftResults();
 if(run.mode===4)return seaResults();
 if(run.mode===3)head(run.retired?'攜 星 歸 來':'無 盡 遠 征 結 束','通過 '+run.cleared+' 層　◆　最高紀錄 '+meta.depth+' 層　◆　擊敗頭目 '+floor(run.cleared/5)+' 位');
 else head(won?'月 光 歸 來':'遠 征 結 束',won?(run.mode===2?'連戰完成！本次用時 '+Math.ceil(run.elapsed)+' 秒　◆　最快紀錄 '+meta.rush+' 秒':'焚星巨像已倒下。月光穿過塔頂，重新照亮林中的小徑。'):'星火會照亮下一次的旅途。');
 panel(240,158,480,236);glow(480,215,65,'#ffce7940');sprite(won?'crown':'fire',480,215,4);
 text('獲得  '+run.stars+'  星火',480,271,21,gold);
 let s=Math.ceil(run.elapsed);text((run.mode===3?weapons[run.w][1]:'第 '+(run.f+1)+' 層')+'     ・     擊敗 '+run.kills+' 隻     ・     '+floor(s/60)+' 分 '+s%60+' 秒',480,323,15,cream);
 text(modes[run.mode]+'　◆　累積星火 '+meta.stars,480,360,14,muted);
 button(262,430,205,45,'再次遠征',()=>change('choose'),true);
 button(492,430,205,45,'返回主畫面',()=>change('title'))
}
function draw(){
 const width=meta.light?1280:1920;
 if(C.width!==width){C.width=width;C.height=width*9/16}
 buttons=[];g.setTransform(width/960,0,0,width/960,0,0);rect(0,0,960,540,'#030c1b');
 let level=['play','route','camp','pause','loot','bag','end','confirm'].includes(screen)||screen==='guide'&&helpFrom==='pause';
 if(level&&!run.retired&&!(screen==='bag'&&bagFrom==='crossroads'))stage();else{g.drawImage(title,0,0,960,540);motes(true)}
 if(screen!=='play'&&screen!=='title')rect(0,0,960,540,'#030d21d6');
 let fn={title:home,wardrobe,atlas:atlasMenu,daily:dailyLobby,inscribe,chart:seaMap,oaths:oathsMenu,crossroads,retire,talents:trailStats,modes:selectMode,camp,choose:selectWeapon,bag,route,loot:chooseLoot,pause:pauseMenu,meta:blessing,guide,end,confirm:confirmExit}[screen];if(fn)fn();
 if(nt>0){panel(294,7,372,43,'#301e29',gold);text(notice,480,28,14,cream)}
 C.style.cursor=buttons.some(b=>inside(b))?'pointer':screen==='play'?'crosshair':'default'
}


function inside(b){return mouse.x>=b.x&&mouse.x<b.x+b.w&&mouse.y>=b.y&&mouse.y<b.y+b.h}
function point(e){let r=C.getBoundingClientRect();mouse.x=(e.clientX-r.left)*960/r.width;mouse.y=(e.clientY-r.top)*540/r.height;focus=-1}
function click(b){if(!b)return;fx(468,623,.07,.027);b.action();draw()}
C.onpointermove=point;
C.oncontextmenu=e=>e.preventDefault();
C.onpointerdown=e=>{
 e.preventDefault();unlock();point(e);C.setPointerCapture(e.pointerId);let b=buttons.find(inside);
 if(b){if(b.slot!==undefined)drag=b.slot;else click(b);return}
 if(screen==='play'){if(e.button===0){held=true;requestAttack(true)}if(e.button===2)skill()}
};
C.onpointerup=e=>{point(e);held=false;if(drag>=0){let b=buttons.find(inside);if(b&&b.slot!==undefined){if(drag!==b.slot)swap(drag,b.slot);else click(b)}drag=-1}};
C.onpointercancel=()=>{held=false;drag=-1};
function pauseBlur(){keys={};held=false;drag=-1;if(screen==='play')change('pause')}
window.onblur=pauseBlur;
document.onvisibilitychange=()=>{if(document.hidden){pauseBlur();track.pause()}else if(!meta.mute&&ctx)unlock()};
window.onkeyup=e=>keys[e.code]=false;
window.onkeydown=e=>{
 let k=e.code;if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(k))e.preventDefault();
 if(e.repeat)return;unlock();keys[k]=true;
 if(k==='KeyM')return toggle();if(k==='KeyF')return full();
 if(k==='Escape'){
 if(screen==='wardrobe')change('title');else if(screen==='daily')atlas();else if(screen==='atlas')change('title');else if(screen==='end'&&run.mode===5)atlas();else if(screen==='chart')change('title');else if(screen==='end'&&run.mode===4)chart();else if(screen==='oaths')change('title');else if(screen==='retire')change('crossroads');else if(screen==='talents')change('bag');else if(screen==='play')change('pause');else if(screen==='pause')change('play');else if(screen==='bag')closeBag();else if(screen==='guide')change(helpFrom);else if(screen==='confirm')change('pause');else if(screen==='choose')change(mode===5?'atlas':mode===4?'chart':mode===3?'oaths':'modes');else if(['end','modes','meta'].includes(screen))change('title');return
 }
 if(k==='KeyB'||k==='Tab'){if(screen==='talents')change('bag');else if(screen==='bag')closeBag();else if(['play','loot','pause','route','camp','crossroads'].includes(screen))openBag(screen);return}
 if(screen==='play'){
 if(k==='Space'||k.startsWith('Shift'))dodge();
 if(k==='KeyL'&&run.mode===4)parry();
 if(k==='KeyJ')requestAttack();
 if(k==='KeyK')skill();if(k==='KeyQ')potion();return
 }
 if(screen==='atlas'&&/^Digit[0-9]$/.test(k))return enterTrial((+k.at(-1)||10)-1);
 if(screen==='chart'&&/^Digit[1-8]$/.test(k))return launch(+k.at(-1)-1);
 if(screen==='route'&&/^Digit[12]$/.test(k))return click(buttons[+k.at(-1)-1]);
 if((screen==='oaths'||screen==='wardrobe')&&/^Digit[1234]$/.test(k))return click(buttons[+k.at(-1)-1]);
 if(screen==='modes'&&k==='Digit4')return endless();
 if(['inscribe','crossroads','modes','camp','choose','loot'].includes(screen)&&/^Digit[123]$/.test(k))return click(buttons[+k.at(-1)-1]);
 if(k==='Enter'||k==='Space')return click(buttons[focus<0?screen==='bag'?12:screen==='chart'?10:0:focus]);
 if(k.startsWith('Arrow')){let n=buttons.length,step=(screen==='bag'&&(k==='ArrowDown'||k==='ArrowUp'))?4:1;
 focus=focus<0?0:(focus+(['ArrowUp','ArrowLeft'].includes(k)?-step:step)+n)%n;fx(287,389,.055)}
};
let last=0;
function loop(t){let d=min(.06,(t-last)/1000);last=t;while(d>0){let slice=min(d,1/90);advance(slice);d-=slice}draw();requestAnimationFrame(loop)}
Promise.all([title.decode(),arena.decode(),ice.decode(),forge.decode(),tide.decode(),shrine.decode(),sand.decode(),storm.decode()]).then(()=>requestAnimationFrame(loop));
