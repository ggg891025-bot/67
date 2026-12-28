# 月痕之塔  Moonscar

**[線上遊玩](https://ggg891025-bot.github.io/67/)**　建議使用電腦鍵盤與滑鼠。

繁體中文單人動作 Roguelite 試玩版。下載 [Moonscar.html](./Moonscar.html) 後用桌面版 Chrome 或 Edge 開啟，即可離線遊玩。也可以下載整個專案，解壓縮後開啟 index.html。

![月痕之塔戰鬥畫面](./gameplay.png)

## 玩法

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
- maps 和 colors 定義像素圖案與色票。title.webp 是標題插圖，arena.webp、ice.webp、forge.webp 是三個區域的場景，theme.mp3 是配樂。
- 修改後可在解壓縮目錄執行 python pack.py 產生可獨立開啟的 Moonscar.html。此步驟僅需 Python 3。

## 素材紀錄

標題插圖和三張場景使用 ImageGen 生成。角色、怪物、武器、遺物與戰鬥特效由遊戲程式繪製。配樂由 Sound 生成後轉為 MP3，按鍵與命中音效使用 Web Audio 即時合成。

<details>
<summary>新版場景生成提示詞</summary>

**冰湖**

Wide landscape 16:9. High quality gorgeous detailed 16-bit PIXEL ART environment asset for playable top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axis, no perspective, no horizon, no sky. Centered composition. Crucially the flat walkable FLOOR spans 90 percent of image width and 80 percent of image height, unobstructed rectangle. Frozen moon lake shrine. The flat dark blue ice floor is translucent with fine hairline fractures, faint trapped bubbles, and subtle scattered snow dust, a very faint huge circular snowflake engraved at center, very low contrast. The extreme edges are ringed by an enchanting luminous ice cavern, pointed turquoise ice crystals clustered like flowers amongst deep cobalt cliffs, falling snow, ice capped dark slate pillars glowing sapphire, warm lanterns, delicate luminous frozen branches. Keep perimeter thin. At the exact center of TOP edge is a dark archway gate with two lamps and short stairs. Bright richly colored pixel clusters around perimeter, twilight lighting, beautiful polished professional game tileset. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO interface, NO lettering, no icons, no text, no HUD or borders.

**熔爐**

Wide landscape 16:9. High quality gorgeous detailed 16-bit PIXEL ART environment asset for playable top down action JRPG. A single completely EMPTY huge rectangular combat arena seen from high overhead, traditional orthographic top down RPG view, straight grid axis, no perspective, no horizon, no sky. Centered composition. Crucially the flat walkable FLOOR spans 90 percent of image width and 80 percent of image height, unobstructed rectangle. Volcanic dwarven forge temple. Flat walkable dark charcoal basalt flagstone floor, with subtle faint hairline orange cracks and scattered ash, very faint giant central circular engraved sun compass with 8 rays, very low contrast. The extreme edges show bright molten gold lava waterfalls and rivers of lava surrounding the stone platform, huge dark chains hanging at corners, iron and brass dwarven pillars, flaming braziers, bronze and black stone hourglass motifs and gears, molten sparks. Keep perimeter thin. At the exact center of TOP edge is a dark archway gate with two lamps and short stairs. Bright richly colored pixel clusters around perimeter, twilight lighting, beautiful polished professional game tileset. Keep floor open, simple and dark enough for bright characters to be added later. No obstacles on floor. No characters, no creatures, NO interface, NO lettering, no icons, no text, no HUD or borders.

</details>
