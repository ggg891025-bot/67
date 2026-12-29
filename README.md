# 月痕之塔  Moonscar

**[線上遊玩](https://ggg891025-bot.github.io/67/)**　建議使用電腦鍵盤與滑鼠。

繁體中文單人動作 Roguelite 試玩版。下載 [Moonscar.html](./Moonscar.html) 後用桌面版 Chrome 或 Edge 開啟，即可離線遊玩。也可以下載整個專案，解壓縮後開啟 index.html。

![月痕之塔戰鬥畫面](./gameplay.png)

## 玩法

### v0.6 裂隙試煉

在主畫面右下角進入「裂隙試煉」。可直接選第 1 至 10 關，數字鍵 0 對應第 10 關。預設為進階難度。主畫面右上方或試煉地圖下方可切換煉獄。難度會影響所有模式。煉獄的敵人、彈幕與追擊速度更快，傷害提高，部分起始護盾減少。

原地停留容易招來落點追擊。按空白鍵或 Shift 閃避，在移動中穿過攻擊會觸發**完美閃避**，使武器技能剩餘冷卻縮短 1.25 秒，並更快恢復閃避。每次閃避最多觸發一次。

- **十關連破** 從第一關打到底，保留生命、藥水與刻印。過關回復 18 點生命，再選一枚刻印。戰敗、退出或重整會結束本次連破，已完成的關卡評級會保留。
- **每日三試** 依裝置日期輪換兩關與一場頭目戰，附帶雷雨、孤軍、逆風或灼血規則。首度完成當日挑戰額外獲得進階 8 或煉獄 16 星火，兩種難度分別記錄。
- **個人紀錄** 各難度分別記錄單關最快時間、最高評級和連破紀錄。限時內受傷不超過一次可得 S，其他通關成績按受傷次數評為 A 或 B。提高評級只領星火差額。
- **旅人衣櫥** 通過三個不同試煉解鎖紫電，五個不同試煉達 S 級解鎖琥珀，煉獄十關連破解鎖霜凰。造型為純外觀。

| 沙時計神殿 | 過關訣竅 |
| --- | --- |
| 01 流沙避難 | 跟著青色結界撐過 26 秒，離開太久會受傷。 |
| 02 銅砂哨塔 | 砲塔開火前會顯示射線，側移並摧毀四座塔。 |
| 03 落雷封印 | 站在金色封印上定位落雷，紫圈出現後立刻離開。 |
| 04 逆時迴廊 | 躲開旋轉指針，迎著星砂的移動方向收集六枚。 |
| 05 暮鐘王座 | 指針會逆轉，沙暴會落在你先前停留的位置。 |

| 雷雲天宮 | 過關訣竅 |
| --- | --- |
| 06 雷誓雙衛 | 先壓低兩名守衛的生命。第一名倒下後七秒內必須擊倒另一名。 |
| 07 浮空祭壇 | 跟隨三個風印，各蓄能兩秒。 |
| 08 穿雷試煉 | 朝紫色雷牆正面閃避，累積五次完美閃避。 |
| 09 鎖天之獄 | 先破壞連接獄卒的兩座供能塔。 |
| 10 萬雷之巔 | 雷凰重生後會同時施放旋轉指針與雷牆，留好閃避。 |

### v0.5 潮汐群島

從主畫面選「潮汐群島」。按 1 至 8 選已解鎖的關卡，或在航線圖按 Enter 前往下一關。選武器後立即出發。每關獨立補給，通關可解鎖下一關。

群島專用的 **L 回潮反彈** 會震開敵人，短暫抵擋傷害，並把附近的敵彈反射回去。也能用滑鼠點畫面右下方施放。反射成功會加快技能恢復。

| 關卡 | 目標 |
| --- | --- |
| 01 拾潮碼頭 | 按箭頭撿珍珠，每次帶一顆回中央貝殼。 |
| 02 破浪棧橋 | 用移動鍵配合空白鍵，依序閃避穿過五個光環。穿環成功會重置閃避。 |
| 03 燈船海峽 | 在左右兩側的砲火中消滅三波守軍。 |
| 04 沉錨港灣 | 擊敗巨鉗領主。沿垂直方向離開夾擊範圍。 |
| 05 楓火參道 | 從中央取火，再順著箭頭點亮四盞石燈。 |
| 06 霧隱社庭 | 守燈 30 秒。優先攔住紫色噬火靈，漏掉五隻就會失敗。 |
| 07 赤葉狩場 | 擊倒三位金冠守衛，留意腳下的火陣。 |
| 08 千狐本殿 | 擊敗九尾祭司。看準分身射擊的時機，按 L 反彈。 |

通關得一星，達到目標時間、受傷不超過兩次各加一星。保留每關的最高星等和最快通關紀錄。初航每新增一星可領兩點星火。初航全破後開啟暴風航線，敵人生命提高 32%，有追蹤隕火，出發時只有一瓶藥水且沒有護盾。暴風的 24 星獨立計算，每新增一星可領三點星火。

### v0.4 無盡遠征

從主畫面選「無盡遠征」。每層選一條路取得強化，每五層挑戰頭目，通過第 3、5、10 層後會永久解鎖新的開局星契。每十層在天穹星臺迎戰觀星者，第 11 層起留意星蝕光帶，第 21 層起會出現交叉光帶。

無盡遠征會自動儲存至選路畫面。戰鬥中離開會保留該層開始前的進度。戰敗或選擇「結算離塔」後領取星火並結束該局。群島和其他遠征都能在保留無盡進度的情況下遊玩。

### v0.3.1 普攻流暢度更新

按住 J 或滑鼠左鍵會持續攻擊。快速點按時，收招期間會記住下一次攻擊，最多排一擊。命中時移動與攻擊計時照常進行。武器、敵人與命中閃光改用預先繪製的圖像。

若畫面仍不順，按 Esc 開啟「效能模式」。遊戲會從 1080p 調至 720p，減少火花、刀光細節和環境粒子，保留敵人預警與傷害判定。此設定會儲存在目前的瀏覽器。

### v0.3 冰湖與熔爐

按 Enter 開始遠征，再按 1、2 或 3 選擇模式和武器。

- **十二層遠征** 從苔光庭院出發，選擇路線、鍛造武器，挑戰塔頂的焚星巨像。
- **冰湖遠征** 從第七層直接開始，帶著七件遺物、第一項武器強化與守夜護盾。
- **頭目連戰** 連續迎戰三位生命值提高的頭目。只計戰鬥時間，保留個人最快紀錄。

| 樓層 | 過關方式 |
| --- | --- |
| 1、2、4、8 | 清完所有波次。第八層還要留意冰晶砲擊。 |
| 3、10 | 站進三個金色法陣，各累積 1.6 秒。點亮時會震退敵人並回復 8 點生命。 |
| 5、11 | 分別撐過 20 秒和 28 秒。離開紅圈，讓敵人追著你跑。 |
| 7 | 拾取七顆帶光圈的青色晶石。紫色獨眼晶體會瞄準你腳下攻擊。 |
| 6、9、12 | 擊敗蝕月王、冰鏡巫后與焚星巨像。前兩場戰後可在營地選擇攻擊、護盾或補給。 |

### 武器與操作

選「潮月刃」後，按住 J 或滑鼠左鍵連斬。腳下兩顆菱形亮起後，下一擊是金色環斬，能斬落身邊的敵彈。按 K 的月輪斬也能清彈。敵人蓄力衝撞或地面出現紅圈時，仍要靠走位或閃避躲開。

空白鍵可取消收招。在閃避途中點一下攻擊，落地就會接刀。連續命中同一目標時，短時間內的傷害會合併顯示。想固定畫面可按 Esc 關閉震動。

使用 WASD 或方向鍵移動，按住 J 會自動瞄準最近的敵人，滑鼠左鍵可指定方向。K 或右鍵施放武器技能，空白鍵或 Shift 閃避，Q 喝藥水，B 或 Tab 開背包，Esc 暫停，M 切換聲音，F 切換全螢幕。

初次遊玩建議選逐風弓。用貫穿箭清掉追上來的小怪，等守衛停下來蓄力時繞到側面，近距離施放流星雨。同一波箭可以命中同一隻怪物多次。

每層清場後可選一件遺物或回復生命。把遺物放在月光石板上下左右的格子，可獲得額外 50% 效果。多塊石板可疊加。移走生命加成會降低生命上限。第四層結束後選守夜可在接下來的每一層抵擋兩次傷害。

第十二層擊敗焚星巨像即可通關。戰敗和通關均可累積星火。主畫面最深層數與通關次數沿用舊版紀錄，新版只有十二層遠征會更新這兩項。手動放棄或重新整理會結束當局，不會取得該局星火。永久祝福、星火與通關紀錄使用瀏覽器 localStorage 的 moonscar_v1 鍵。換瀏覽器、移動檔案或清除網站資料可能會使原本的紀錄無法讀取。

## 修改遊戲

- index.html 提供畫布，game.js 包含全部遊戲邏輯與像素角色。無需額外安裝套件。
- weapons 和 relic 控制武器、遺物的基礎數值，boost 計算相鄰格加成，gifts 和 takeRoute 處理鍛爐及分岔。
- waves 的每個字串是一波怪物，0 是芽怪，1 是蝙蝠，2 是法師，3 是重甲守衛，4 是頭目，5 是晶眼，6 是火靈。enemy 設定生命與移動速度，act 和 bossPattern 控制行為，objective 控制過關條件和增援。
- maps 和 colors 定義像素圖案與色票。title.webp 是標題插圖，arena.webp、ice.webp、forge.webp、tide.webp、shrine.webp、sand.webp、storm.webp 是七個區域的場景，theme.mp3 是配樂。
- 修改後可在解壓縮目錄執行 python pack.py 產生可獨立開啟的 Moonscar.html。此步驟僅需 Python 3。

## 素材紀錄

標題插圖和七張場景使用 ImageGen 生成。天穹星臺、角色、怪物、武器、遺物與戰鬥特效由遊戲程式繪製。配樂由 Sound 生成後轉為 MP3，按鍵與命中音效使用 Web Audio 即時合成。

<details>
<summary>裂隙試煉場景生成提示詞</summary>

Wide landscape 16:9. High quality polished hand-crafted 16-bit PIXEL ART game background asset for a top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axes, no perspective, no horizon. Centered composition. Crucially the flat walkable EMPTY FLOOR spans 90 percent of image width and 80 percent of height, a huge clear rectangle. Sunset over an ancient clockwork temple half buried in a desert. The huge flat rectangular floor is medium-dark burnt umber stone tiles with subtle sandy grit and a very faint giant ancient clock with 12 tick marks and a stylized hourglass engraved in its center, very low contrast and with no numerals. Only on the thin perimeter: ornate ticking golden gears, giant brass hourglasses with luminous sand, turquoise gemstones set in sandstone braziers. Golden dunes, tiny cacti and scrolls. A bronze arched gate at center top. Rust, golden amber and turquoise. Bright richly colored pixel clusters at extreme edges, moody lighting. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO user interface, no icons, no lettering, text, HUD or borders.

Wide landscape 16:9. High quality polished hand-crafted 16-bit PIXEL ART game background asset for a top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axes, no perspective, no horizon. Centered composition. Crucially the flat walkable EMPTY FLOOR spans 90 percent of image width and 80 percent of height, a huge clear rectangle. A floating storm citadel in the clouds at midnight, palace of the thunder phoenix. Very flat unobstructed rectangular muted dark blue-violet obsidian tiled floor with an extremely faint central circular engraved phoenix seal, very low contrast. Only on the thin perimeter: luminous violet thunder clouds far below, teal lightning bolts, ornate ivory and gold Greco-Roman marble parapets, dark blue hanging banners with golden feathers, ancient columns topped with lilac crystals, symmetrical brasiers burning cool blue flames, sparse patches of tiny electric violet flowers, an arch with golden wings at top center. Beautiful rich twilight colors. Bright richly colored pixel clusters at extreme edges, moody lighting. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO user interface, no icons, no lettering, text, HUD or borders.

</details>

<details>
<summary>潮汐群島場景生成提示詞</summary>

Landscape 16:9. A gorgeous detailed highly polished 16-bit PIXEL ART background for a top-down action JRPG battle. Entire image a single EMPTY rectangular arena seen from high overhead, orthographic top-down view, straight grid axis, no horizon, no perspective, no sky. Crucial: huge flat rectangular unobstructed floor taking up 90% of whole image width and 78% of height, centered. A floating pirate harbor dock in a turquoise lagoon at dusk. EMPTY FLOOR made of rows of dark muted warm weathered wooden planks with subtle details of old nails, and a very faint compass rose painted in center, almost invisible. Narrow bright teal tropical ocean with white pixel surf reflections all around the edges, brass lanterns tied to old timber pilings with ropes, sea stars, red sails, fishing nets around very outer edges. A short wooden gangway goes out at top center. Surrounding elements stay off the floor, only in very thin margins near edges. Keep the center flat, dark and low contrast so characters added later are visible. Luminous highlights at extreme perimeter, rich pixel clusters, moody atmospheric lighting. No characters, no creatures, no obstacles or props on the floor, no UI, HUD, icons, words, symbols, text, lettering, no border.

Landscape 16:9. A gorgeous detailed highly polished 16-bit PIXEL ART background for a top-down action JRPG battle. Entire image a single EMPTY rectangular arena seen from high overhead, orthographic top-down view, straight grid axis, no horizon, no perspective, no sky. Crucial: huge flat rectangular unobstructed floor taking up 90% of whole image width and 78% of height, centered. Hidden Japanese island temple in autumn beneath the moon, a torchlit cliffside shrine. EMPTY FLOOR of dark muted gray indigo slate flagstones with a tiny scattering of dry golden maple leaves and a very faint circular inlay of stylized fox masks. In a thin perimeter at outermost edges, dense banks of scarlet and orange maple leaves, bright warm ornate lanterns hanging from red posts and golden braided ropes, dark blue rocks, shadows, red bridge railings along the bottom edge. Small vermilion torii at top center, short steps. Surrounding elements stay off the floor, only in very thin margins near edges. Keep the center flat, dark and low contrast so characters added later are visible. Luminous highlights at extreme perimeter, rich pixel clusters, moody atmospheric lighting. No characters, no creatures, no obstacles or props on the floor, no UI, HUD, icons, words, symbols, text, lettering, no border.

</details>

<details>
<summary>新版場景生成提示詞</summary>

**冰湖**

Wide landscape 16:9. High quality gorgeous detailed 16-bit PIXEL ART environment asset for playable top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axis, no perspective, no horizon, no sky. Centered composition. Crucially the flat walkable FLOOR spans 90 percent of image width and 80 percent of image height, unobstructed rectangle. Frozen moon lake shrine. The flat dark blue ice floor is translucent with fine hairline fractures, faint trapped bubbles, and subtle scattered snow dust, a very faint huge circular snowflake engraved at center, very low contrast. The extreme edges are ringed by an enchanting luminous ice cavern, pointed turquoise ice crystals clustered like flowers amongst deep cobalt cliffs, falling snow, ice capped dark slate pillars glowing sapphire, warm lanterns, delicate luminous frozen branches. Keep perimeter thin. At the exact center of TOP edge is a dark archway gate with two lamps and short stairs. Bright richly colored pixel clusters around perimeter, twilight lighting, beautiful polished professional game tileset. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO interface, NO lettering, no icons, no text, no HUD or borders.

**熔爐**

Wide landscape 16:9. High quality gorgeous detailed 16-bit PIXEL ART environment asset for playable top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axis, no perspective, no horizon, no sky. Centered composition. Crucially the flat walkable FLOOR spans 90 percent of image width and 80 percent of image height, unobstructed rectangle. Volcanic dwarven forge temple. Flat walkable dark charcoal basalt flagstone floor, with subtle faint hairline orange cracks and scattered ash, very faint giant central circular engraved sun compass with 8 rays, very low contrast. The extreme edges show bright molten gold lava waterfalls and rivers of lava surrounding the stone platform, huge dark chains hanging at corners, iron and brass dwarven pillars, flaming braziers, bronze and black stone hourglass motifs and gears, molten sparks. Keep perimeter thin. At the exact center of TOP edge is a dark archway gate with two lamps and short stairs. Bright richly colored pixel clusters around perimeter, twilight lighting, beautiful polished professional game tileset. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO interface, NO lettering, no icons, no text, no HUD or borders.

</details>
