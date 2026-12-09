import {dominoEnglish,dominoTraditional} from './domino-i18n.js?v=62';
import {pushoverEnglish} from './domino-i18n-pushover.js?v=4';
import {machineEnglish,machineTraditional} from './machine-i18n.js?v=48';
import {classicEnglish,classicTraditional} from './classic-i18n.js?v=48';
import {rescueEnglish} from './lemmings-i18n.js?v=48';
export const languages = [
  { code: 'zh-CN', name: '简体中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en', name: 'English' },
];
let currentLanguage = 'zh-CN';
// Module URLs may differ across entry points; in the browser the document owns the active language.
export function getLanguage() {
  const documentLanguage = typeof document === 'undefined' ? '' : document.documentElement?.lang;
  return normalizeLanguage(documentLanguage) || currentLanguage;
}
export function normalizeLanguage(value) {
  const code = String(value || '').toLowerCase();
  if (/^zh-(tw|hk|mo|hant)/.test(code)) return 'zh-TW';
  if (code === 'zh' || /^zh-(cn|sg|hans)/.test(code)) return 'zh-CN';
  return code.startsWith('en') ? 'en' : null;
}
export function setLanguage(code) {
  currentLanguage = normalizeLanguage(code) || 'en';
  if (typeof document !== 'undefined' && document.documentElement) document.documentElement.lang = currentLanguage;
}

const english = {
  ...rescueEnglish,
  ...classicEnglish,
  ...dominoEnglish,
  ...pushoverEnglish,
  ...machineEnglish,
  "按 1、2、3、5、8、13… 数列，只能合并相邻两数，例如 2＋3＝5。1＋1＝2；其他相同数不能合并。每个数字每次滑动仅合并一次。":"Use the sequence 1, 2, 3, 5, 8, 13… Only consecutive terms merge, such as 2 + 3 = 5. Also, 1 + 1 = 2; other equal numbers cannot merge. Each tile merges at most once per swipe.",
  "怎么玩":"How to play",
  "规则与限制":"Rules",
  "怎么算赢":"How to win",
  "目标与结算":"Goal & scoring",
  "玩法与目标":"Rules and goal",
  "玩法 ›":"Rules ›",
  "数字拼图":"15 Puzzle",
  "数字拼图棋盘":"15 Puzzle board",
  "滑动合并相同数字，合出 2048 达标。":"Merge matching numbers to make 2048.",
  "向上下左右滑动，整盘数字一起移动。两个相同数字相碰会合成它们的和。":"Swipe up, down, left or right to move all tiles. Matching numbers combine into their sum.",
  "每个数字在一次滑动中只能合并一次；有效移动后会出现一个新数字。无法移动时本局结束，可以撤销。":"Each tile can merge only once per swipe. A successful move adds a new tile. The round ends when no moves remain; you can undo.",
  "合出 2048 即达成目标；达标后可以继续挑战更大的数字。":"Make a 2048 tile to win. You can keep playing for larger numbers afterward.",
  "四张牌每张用一次，最后算出 24。":"Use each of the four cards once to make 24.",
  "点一张牌，选加、减、乘、除，再点另一张牌，把两张牌合成一张。也可以先选两张牌再选运算。":"Tap a card, choose +, −, × or ÷, then tap another card to merge them. You can also select two cards before the operation.",
  "四张原始牌都必须用，而且每张只能用一次。减法、除法按点选顺序计算；允许分数，不能除以 0。":"Use all four original cards exactly once. Subtraction and division follow selection order. Fractions are allowed; division by zero is not.",
  "经过三次合并，只剩一张牌且数值恰好等于 24，即获胜。走错可以撤销或重来这副牌。":"Win after three merges when the single remaining card equals exactly 24. Undo a move or reset the same hand to try again.",
  "相同水果最多拐 2 次弯连起来，全部配完获胜。":"Match identical fruit with up to 2 turns. Clear every pair to win.",
  "依次点两个相同的水果；如果能用一条符合规则的线连接，它们就会消除。":"Tap two identical fruit in turn. They disappear if a valid path connects them.",
  "连线只能横走或竖走，最多拐 2 次弯（3 段线）。不能穿过其他水果，可以绕棋盘外侧。":"The path runs horizontally or vertically, with at most 2 right-angle turns (3 straight segments). It cannot cross other fruit, but can go around the board.",
  "消除全部水果即获胜。没有可配对组合时，会自动重新排列剩余水果。":"Clear every fruit to win. If no matches remain, the remaining fruit are automatically reshuffled.",
  "至少 2 颗相邻同色星星成组；尽量清盘得高分。":"Match 2 or more adjacent stars. Clear as much as possible to score.",
  "点一组同色星星查看数量和得分，再点这组中的任意一颗消除。":"Tap a matching group to preview its size and score. Tap any star in that group again to clear it.",
  "至少 2 颗，上下左右相邻才算一组；斜着相邻不算。消除后上方星星落下，空列向左收拢。":"A group needs at least 2 matching stars joined horizontally or vertically, never diagonally. Stars fall after a clear, then empty columns close to the left.",
  "这是计分游戏：一次消除越多，得分越高。没有可消除的组时本局结束；尽量清空棋盘，剩余越少，结算奖励越高。":"This is a score game: larger groups earn more points. The round ends when no groups remain. Aim to clear the board; fewer remaining stars give a larger end bonus.",
  "点一格会翻转十字范围，把所有灯熄灭即获胜。":"Tap to toggle a cross of lights. Turn every light off to win.",
  "点任意一盏灯，会同时翻转它自己和上下左右紧邻的灯：亮变灭，灭变亮。":"Tap any light to toggle it and its immediate neighbors above, below, left and right. On becomes off; off becomes on.",
  "灭着的灯也可以点。边缘格只影响棋盘内的相邻灯，斜角不受影响；可以撤销，也可以查看下一步提示。":"Dark lights can be tapped too. Edge cells affect only neighbors inside the board, never diagonals. Undo and next-move hints are available.",
  "让棋盘上的所有灯同时熄灭，即获胜。":"Win when every light on the board is off at the same time.",
  "数字滑入空格，排好 1—15，空格留在右下角。":"Slide tiles into the gap. Order 1–15 with the gap at bottom right.",
  "这是数字滑块拼图。点空格旁的数字，让它滑入空格；也可以滑动棋盘或按方向按钮。":"This is a numbered sliding puzzle. Tap a tile beside the gap to slide it in. You can also swipe the board or use the direction buttons.",
  "每次只能把上下左右紧邻空格的一块数字移入，不能斜着移动。箭头与滑动方向都表示数字移动的方向。":"Only one tile immediately above, below, left or right of the gap can move into it. Diagonal moves are not allowed. Arrows and swipes describe the numbered tile’s direction.",
  "从左到右、从上到下排成 1—15，最后一个空格留在右下角，即获胜。可点“目标排列”查看示意。":"Win by ordering 1–15 from left to right, top to bottom, with the gap at bottom right. Open “Goal layout” to see the target.",
  "旋转管道，全部接通金色水源且没有漏口即获胜。":"Rotate pipes. Connect every tile to the gold source without leaks to win.",
  "点管道，让它顺时针旋转 90°。从中央金色水源开始，把管口与相邻管口接起来。":"Tap a pipe to rotate it 90° clockwise. Start at the central gold source and match openings on neighboring tiles.",
  "已接通水源的管道会变绿，红点表示漏口。每个管口都要和相邻管口对上，不能朝向棋盘外侧。":"Connected pipes turn green; red dots mark leaks. Every opening must meet a neighboring opening, with none pointing off the board.",
  "全部 25 格都连通水源，并且所有管口都没有漏口，即获胜。":"Win when all 25 tiles connect to the source and no openings leak.",
  "根据行列数字涂出隐藏图案，全部涂对即过关。":"Use row and column clues to fill the hidden picture. Fill it correctly to win.",
  "根据左侧和上方的数字涂格子；拖动可连续涂一行或一列。用“× 标空”记录确定不涂的格子。":"Fill cells using the clues on the left and top. Drag to paint a row or column. Use “× Empty” to mark cells you know should stay empty.",
  "数字表示按顺序连续涂色的格数。例如“2 1”表示连续涂 2 格，至少空 1 格，再涂 1 格。各行、各列的提示都要同时满足。":"Clues list filled runs in order. “2 1” means fill 2 consecutive cells, leave at least 1 gap, then fill 1 cell. All row and column clues must hold together.",
  "把隐藏图案的所有格子涂对，即过关。空格不必全部标 ×；一笔拖涂可以一次撤销。":"Reveal the hidden picture with exactly the correct filled cells to win. Empty cells do not all need × marks. Undo reverses an entire stroke.",
  "猜 4 个不重复数字，得到 4A 即获胜。":"Guess 4 different digits. Get 4A to win.",
  "用数字键盘输入 4 个不同数字，再点“猜一下”。可以点某一位修改数字，也可以删除重填。":"Enter 4 different digits on the keypad, then tap “Guess”. Tap a position to edit it, or delete and enter another digit.",
  "可以以 0 开头。A 表示数字和位置都对，B 表示数字对但位置不对。例如 1A2B 表示一位完全正确、另两位位置不对；不告诉你具体是哪几位。":"A leading 0 is allowed. A means a correct digit in the correct position; B means a correct digit in the wrong position. 1A2B means one exact match and two misplaced digits, without telling you which ones.",
  "四个数字及其位置都正确，得到 4A，即获胜。不限制猜测次数；根据每次 A/B 反馈逐步排除。":"Win with 4A: all four digits in their correct positions. Guesses are unlimited. Use each A/B result to eliminate possibilities.",
  "相邻斐波那契数可合并，合出 2584 达标。":"Merge consecutive Fibonacci numbers to make 2584.",
  "向上下左右滑动，整盘数字一起移动。有效移动后会出现一个新数字。":"Swipe up, down, left or right to move all tiles. A successful move adds a new tile.",
  "相邻的斐波那契数可以合并，例如 2＋3＝5、3＋5＝8。1＋1＝2；其他相同数字不能合并。":"Consecutive Fibonacci numbers merge, such as 2 + 3 = 5 and 3 + 5 = 8. 1 + 1 = 2; other equal numbers cannot merge.",
  "两个相同数字相碰会合成它们的和，例如 2＋2＝4。每个数字在一次滑动中只能合并一次。":"Matching numbers combine into their sum, such as 2 + 2 = 4. Each tile can merge only once per swipe.",

  '返回时自动保存到手机，下次继续。':'Automatically saved to your phone when you return. Continue next time.',
  '目标排列':'Goal layout','进度只保存在当前浏览器。':'Progress is saved in this browser only.',
  '排好 1—15，空格留在右下角。':'Order 1–15. Leave the gap at the bottom right.',
  '箭头和滑动方向表示数字移动的方向。':'Arrows and swipes move the numbered tiles in that direction.',
  '重新开始？':'Start over?', '本局进度将重新开始。':'This round will start over.',
  '继续玩':'Keep playing','重新开始':'Start over',
  '点选闪亮的两个水果。':'Tap the two highlighted fruit.',
  '点选一组同色星星，再点一次消除。':'Tap a matching group, then tap again to clear it.',
  '试试闪亮的格子。':'Try the highlighted light.',
  '转动闪亮的管道，试着接通它。':'Rotate the highlighted pipe to connect it.',
  '转动管道接通水源，红点表示漏口。':'Connect pipes to the source. Red dots mark leaks.',
  '拖动连续涂格；切换 × 标空。':'Drag to fill a line. Switch to × to mark empty cells.',
  '拖动连续涂格；一笔可以一次撤销。':'Drag to paint a line. Undo reverses the whole stroke.',
  '下一关':'Next puzzle', '删除数字':'Delete digit','猜测记录':'Guess history',
  '小小动脑场':'Brain Play', '游戏':'Games', '设置':'Settings', '返回':'Back', '帮助':'Help', '完成':'Done',
  '游戏设置':'Game settings', '棋盘大小':'Board size', '玩法':'Mode',
  '经典':'Classic', '斐波那契':'Fibonacci', '经典 2048':'Classic 2048', '斐波那契 2584':'Fibonacci 2584',
  '每种玩法和尺寸分别保存进度与最高分。':'Each mode and board size keeps its own progress and best score.',
  '合并相邻的斐波那契数，例如 2＋3＝5、3＋5＝8。':'Merge consecutive Fibonacci numbers, such as 2 + 3 = 5 and 3 + 5 = 8.',
  '1＋1＝2，其他相同数字不能合并。目标是 2584。':'1 + 1 = 2. Other equal numbers cannot merge. Reach 2584.',
  '合并相邻的斐波那契数，目标是 2584。':'Merge consecutive Fibonacci numbers to reach 2584.',
  '达到 2584！你也可以继续挑战更大的数字。':'You reached 2584! Keep going if you like.',
  '2584 棋盘':'2584 board',
  '返回 App':'Back to app', '请使用 App 顶部的返回按钮。':'Use the back button at the top of the app.',
  '语言':'Language', '国家／地区代码':'Country / region code', '音效':'Sound', '动画':'Animations',
  '自动识别':'Detect automatically', '自动':'Auto', '国家代码需要两位英文字母，例如 CA。':'Use a two-letter country code, such as CA.',
  '使用浏览器语言中的地区，可手动修改。':'Uses your browser’s language region. You can change it.',
  '开始玩':'Play', '继续':'Resume', '跳到主要内容':'Skip to content', '关闭设置':'Close settings', '关闭帮助':'Close help',
  '游戏加载遇到了问题，请刷新页面后重试。':'Could not load this game. Please refresh.',
  '24 点':'Make 24', '水果连连看':'Fruit Link', '消灭星星':'Pop Stars', '熄灯':'Lights Out',
  '数字华容道':'Sliding Puzzle', '接水管':'Pipe Connect', '迷你数织':'Nonogram', '猜数字':'Bulls & Cows',
  '5×5、10×10、15×15 多种棋盘，逐关解开像素图案。':'Three board sizes: 5×5, 10×10, and 15×15, with pixel-art puzzles.',
  '行列数字全部吻合即过关。空格不必全部标 ×；一笔拖涂可以一次撤销。可选 5×5、10×10 或 15×15 棋盘。':'Match all row and column clues to finish. Empty cells do not all need an ×; undo a whole stroke at once. Choose a 5×5, 10×10, or 15×15 board.',
  '滑动合并相同数字，目标是 2048。':'Swipe to merge matching numbers and reach 2048.',
  '可以撤销上一步。':'Undo is always available.',
  '点数字 → 选运算 → 点另一张牌，两张牌自动合并。':'Tap a number, an operation, and another card to merge them.',
  '也可以先选两张牌，再选运算。减法和除法按点选顺序计算。':'You can also pick two cards first. Subtraction and division follow your selection order.',
  '四张牌都要用，最后留下 24。分数可以继续参与运算。':'Use all four cards and finish with 24. Fractions are allowed.',
  '配对相同水果，连接路径最多转两次弯。':'Match identical fruit with a path of at most two turns.',
  '路径不能穿过水果，可以绕棋盘外侧。':'Paths cannot cross fruit, but may go around the board.',
  '点至少两颗相邻的同色星星，一起消除。':'Tap a group of at least two matching stars.',
  '一次消除越多，得分越高。':'Larger groups score more points.',
  '点一格，会同时翻转自己和上下左右的灯。':'Tap a light to toggle it and its four neighbors.',
  '让所有灯熄灭。':'Turn every light off.',
  '点击空格旁的数字，排好 1—15。':'Slide tiles into the empty space to order 1–15.',
  '空格最后留在右下角。':'Leave the empty space at the bottom right.',
  '点击管道旋转，让金色水源连通全部格子。':'Rotate pipes to connect every tile to the gold source.',
  '每个管口都要接上，不能有漏口。':'Connect every pipe opening without leaks.',
  '边上的数字表示连续涂色格的长度。':'Edge clues give the lengths of filled runs.',
  '两组之间至少空一格；用 × 标记空格。':'Leave a gap between runs. Use × to mark empty cells.',
  '猜四个不重复的数字，可以以 0 开头。':'Guess four different digits. A leading 0 is allowed.',
  'A：数字、位置都对；B：数字对、位置不对。':'A: correct digit and position. B: correct digit, wrong position.',
  '撤销':'Undo', '新一局':'New', '提示':'Hint', '重置':'Reset', '得分':'Score', '本机最高':'Best',
  '步数':'Moves', '亮灯':'Lights on', '已归位':'In place', '旋转':'Turns', '已连通':'Connected',
  '已涂格':'Filled', '已猜次数':'Guesses', '本机解题':'Solved', '猜一下':'Guess', '剩余对数':'Pairs left', '已消除':'Matched',
  '独立完成':'Solved', '本局合并':'Merges', '发新牌':'Deal', '↶ 撤销':'↶ Undo', '↺ 重来':'↺ Reset',
  '✧ 提示一步':'✧ Hint', '⇄ 交换两张牌的顺序':'⇄ Swap order', '再来一局 →':'Play again →',
  '加':'Add', '减':'Subtract', '乘':'Multiply', '除':'Divide', '另一张牌':'another card',
  '四张牌，每张用一次':'Use each card once', '漂亮，正好 24！':'Exactly 24!',
  '计算过程 · 还没开始':'Steps', '每次合并的结果会记录在这里。':'Your merges will appear here.',
  '正在发牌…':'Dealing…', '两张牌正在合并…':'Merging…', '牌发好了。点数字 → 选运算 → 点另一张牌。':'Tap a card, an operation, then another card.',
  '先点一张牌，再选运算和另一张牌。':'Tap a card, an operation, then another card.',
  '先点一张牌，再选运算和另一张牌':'Tap a card, an operation, then another card.',
  '点一张牌，开始你的第一步':'Tap a card to start', '选一个运算符，把这两张牌合成一张。':'Choose an operation to merge these cards.',
  '再点另一张牌，就会按这个顺序合并。':'Tap another card to merge in this order.',
  '可以选运算，也可以再选一张牌。':'Choose an operation or another card.',
  '已撤销上一步，可以换个思路。':'Move undone. Try another approach.',
  '当前这一步之后算不到 24 了。撤销一步，再试一条路。':'This position cannot reach 24. Undo and try another route.',
  '四张牌，三次合并，完成！':'Four cards, three merges. Solved!',
  '漂亮！三次合并，正好 24。':'Well done! Exactly 24 in three merges.',
  '借助提示完成了这一局，下一局试试自己解出来。':'Solved with a hint. Try the next hand on your own.',
  '借助提示完成了，下一局试试独立解出来。':'Solved with a hint. Try the next hand on your own.',
  '不能除以 0，换一张牌或换个运算吧。':'Cannot divide by zero. Choose another card or operation.',
  '同一张牌不能使用两次。':'You cannot use the same card twice.', '先选择一个运算符。':'Choose an operation first.',
  '请选择加、减、乘、除中的一种运算。':'Choose addition, subtraction, multiplication, or division.',
  '这张牌已经合并过了，请选择桌上的牌。':'That card has already been used. Pick a card on the table.',
  '这个结果超出了计算范围。':'This result is too large.',
  '把相同数字合在一起，慢慢向 2048 前进。':'Merge matching numbers to reach 2048.',
  '没有可以移动的格子了，试试撤销或新开一局。':'No moves left. Undo or start a new game.',
  '达到 2048！你也可以继续挑战更大的数字。':'You reached 2048! Keep going if you like.',
  '滑动棋盘，或使用方向键 / WASD':'Swipe or use arrow keys / WASD',
  '点一下，会同时翻转自己和上下左右的灯。':'Tap to toggle a light and its four neighbors.',
  '已选中一个可以点击的格子；提示不会替你移动。':'The focused light is a possible next move.',
  '按从左到右、从上到下的顺序，排好 1—15。':'Arrange 1–15 in order, left to right, top to bottom.',
  '点击空格旁的数字，或用方向键移动空格':'Tap beside the empty space or use arrow keys',
  '点击管道顺时针旋转，让水源连通所有格子，且没有漏口。':'Rotate pipes to connect every tile without leaks.',
  '已选中一个方向不对的管道，试着转动它。':'The focused pipe needs rotating.',
  '找两个一样的水果，用不超过两次转弯的路径连接。':'Match identical fruit with a path of at most two turns.',
  '高亮的水果，可以和焦点框里的水果配对。':'Match the highlighted fruit with the focused fruit.',
  '暂时没有可消除的组合，已自动重新排列剩余水果。':'No matches remained. The fruit has been reshuffled.',
  '这两枚还连不上：路径最多转两次弯，途中不能有水果。':'No valid path: at most two turns, without crossing fruit.',
  '全部配对成功！再来一盘？':'All pairs matched! Play again?',
  '至少两个相邻的同色星星才能消除。':'Choose at least two adjacent matching stars.',
  '点击至少两颗相邻的同色星星，连成一组越大，分数越高。':'Tap a matching group. Bigger groups score more.',
  '数字表示连续涂色格的长度；两组之间至少留一格。':'Clues show filled runs. Leave a gap between runs.',
  '■ 涂色':'■ Fill', '× 标空':'× Empty', '选择数织关卡':'Choose a puzzle',
  '先猜一组数字，让线索慢慢浮现。':'Make a guess to reveal the first clues.',
  'A：数字和位置都对　B：数字对，位置不对':'A: correct digit and place. B: correct digit, wrong place.',
  '请输入四个不重复的数字，可以以 0 开头。':'Enter four different digits. A leading 0 is allowed.',
  '这一组已经猜过了，试试别的组合。':'You already tried these digits. Try another combination.',
  '四个数字互不重复。每次猜测都会得到 A / B 提示。':'Guess four different digits. Each guess gives A / B clues.',
  '输入四个不重复的数字':'Enter four different digits',
  '小小爱心':'Heart', '一棵小树':'Tree', '小房子':'House', '小帆船':'Sailboat', '一枚箭头':'Arrow',
  '菱形':'Diamond', '一杯热茶':'Tea', '一朵小花':'Flower', '空格':'Empty', '未标记':'Unmarked',
  '已涂色':'Filled', '标为空':'Marked empty', '未连通':'Disconnected', '亮':'On', '灭':'Off',
  '绿':'Green', '黄':'Yellow', '橙':'Orange', '蓝':'Blue', '紫':'Purple',
  '向上':'Up', '向下':'Down', '向左':'Left', '向右':'Right', '方向控制':'Directions',
  '2048 棋盘':'2048 board', '熄灯棋盘':'Lights Out board', '数字华容道棋盘':'Sliding puzzle board',
  '接水管棋盘':'Pipe board', '连连看棋盘':'Fruit Link board', '消灭星星棋盘':'Pop Stars board',
  '数织棋盘':'Nonogram board', '24 点牌桌':'Make 24 table', '桌上的数字牌':'Cards on the table',
  '选择运算':'Choose an operation', '本局完成':'Hand complete',
  '本机存储不可用，本次仍可继续玩':'Progress could not be saved, but you can keep playing.',
};

const traditionalPairs = [
  ['并且','並且'],
  ['设置','設定'],['默认','預設'],['保存','儲存'],['提示','提示'],['本机','本機'],['界面','介面'],['重复','重複'],
];
const traditionalCharacters = Object.fromEntries(`园園 墙牆 钥鑰 苹蘋 烂爛 兽獸 药藥 弹彈 毁毀 节節 喂餵 锁鎖 设設 语語 国國 区區 码碼 动動 戏戲 数數 点點 连連 灭滅 华華 龙龍 织織 猜猜 简簡 体體 选選 运運 算算 张張 牌牌 这這 个個 为為 来來 发發 合合 并併 过過 关關 页頁 进進 度度 当當 前前 浏瀏 览覽 器器 自自 动動 识識 别別 写寫 处處 时時 间間 线線 传傳 递遞 阅閱 读讀 转轉 换換 复復 开開 够夠 获獲 得得 剩剩 余餘 对對 消消 还還 值值 样樣 录錄 验驗 护護 让讓 从從 顺順 负負 结結 果果 块塊 邻鄰 橙橙 蓝藍 绿綠 黄黃 树樹 热熱 杯杯 帆帆 花花 朵朵 箭箭 头頭 图圖 案案 爱愛 心心 复復 标標 记記 涂塗 长長 两兩 组組 计計 显顯 获獲 单單 级級 达達 到到 战戰 继繼 续續 边邊 缘緣 移移 换換 脑腦 脑腦 场場 声聲 音音 证證 误誤 试試 无無 解解 键鍵 盘盤 后後 台臺 确確 实實 准準 请請 检檢 查查 括括 号號 没沒 有有 给給 把把 闭閉 仅僅 式式 练練 习習 启啟 画畫 户戶 断斷 输輸 入入 待待 击擊 应應 注註 帐帳 号號 奖獎 励勵 层層 独獨 立立 与與 会會 侧側 储儲 内內 减減 参參 围圍 帮幫 弯彎 归歸 径徑 择擇 晓曉 暂暫 机機 条條 灯燈 游遊 种種 经經 绕繞 着著 载載 里裡 针針 销銷 闪閃 问問 题題 双雙 莲蓮 苏蘇 断斷 错錯 满滿 尝嘗 颗顆 总總 终終 局局 获獲 关關 胜勝 顶頂 笔筆 实實 测測 删刪 将將 赢贏 么麼 规規 则則 隐隱 横橫 竖豎 紧緊 盏盞 尽盡 红紅 许許 须須 诉訴 们們 现現 于於 拢攏 变變 响響 钮鈕 据據 几幾 馈饋` .split(' ').filter(Boolean).map(pair => [pair[0], pair[1]]));
const rescueChars=Object.fromEntries('营營 矿礦 伞傘 轻輕 灾災 夹夾 难難 砖磚 库庫 铁鐵 炉爐 够夠 队隊 桥橋 挡擋 领領 随隨 鉴鑑 钢鋼 脚腳 铺鋪 门門 却卻 车車 楼樓'.split(' ').map(p=>[p[0],p[1]]));
function traditional(text) {
  if(Object.hasOwn(rescueEnglish,text))return [...text].map(c=>rescueChars[c]||traditionalCharacters[c]||c).join('');
  if(classicTraditional[text])return classicTraditional[text];
  if(machineTraditional[text])return machineTraditional[text];
  if(dominoTraditional[text])return dominoTraditional[text];
  let result = text;
  for (const [a, b] of traditionalPairs) result = result.replaceAll(a, b);
  return [...result].map(char => traditionalCharacters[char] || char).join('');
}
const patterns = [
  [/^滑动合并相同数字，合出 (\d+) 达标。$/,m=>`Merge matching numbers to make ${m[1]}.`],
  [/^合出 (\d+) 即达成目标；达标后可以继续玩。没有合法移动时本局结束，可以撤销或新开一局。$/,m=>`Make a ${m[1]} tile to win, then keep playing if you like. The round ends when no legal moves remain; undo or start a new round.`],
  [/^选中 (\d+) 颗，再点一次得 (\d+) 分。$/,m=>`${m[1]} selected. Tap again for +${m[2]} points.`],
  [/^第 (\d+) 位数字$/,m=>`Digit ${m[1]}`],
  [/^目标 (\d+)$/, m => `Goal ${m[1]}`],
  [/^滑动合并相同数字，目标是 (\d+)。$/, m => `Swipe to merge matching numbers and reach ${m[1]}.`],
  [/^达到 (\d+)！你也可以继续挑战更大的数字。$/, m => `You reached ${m[1]}! Keep going if you like.`],
  [/^计算过程 · (\d+) 步$/, m => `Steps · ${m[1]}`],
  [/^已合并 (\d+) 步，共 3 步$/, m => `${m[1]} of 3 merges complete`],
  [/^(.+) 已选好，再点另一张数字牌。$/, m => `${m[1]} selected. Tap another card.`],
  [/^合成了 (.+)，还剩 (\d+) 张牌。$/, m => `Made ${m[1]}. ${m[2]} cards left.`],
  [/^最后是 (.+)，还没到 24。撤销一步，再试一种运算。$/, m => `The last card is ${m[1]}. Undo and try another operation.`],
  [/^最后是 (.+)。点「撤销」换个思路，或重来这副牌。$/, m => `The last card is ${m[1]}. Undo or reset this hand.`],
  [/^试试 (.+)。再点闪亮的那张牌完成这一步。$/, m => `Try ${m[1]}. Tap the highlighted card to merge.`],
  [/^全部熄灭！用了 (\d+) 步。$/, m => `All lights off in ${m[1]} moves!`],
  [/^排列完成！用了 (\d+) 步。$/, m => `Solved in ${m[1]} moves!`],
  [/^所有管道都连通了！用了 (\d+) 次旋转。$/, m => `All pipes connected in ${m[1]} turns!`],
  [/^消除了 (\d+) 颗星星，获得 (\d+) 分！$/, m => `${m[1]} stars cleared. +${m[2]} points!`],
  [/^本局结束！剩 (\d+) 颗星星，最终得分 (\d+)。$/, m => `Game over. ${m[1]} stars left. Score: ${m[2]}.`],
  [/^图案揭晓：(.+)。完成了！$/, m => `Picture revealed: ${translate(m[1], 'en')}. Solved!`],
  [/^猜中了 (\d+)！你用了 (\d+) 次。$/, m => `You found ${m[1]} in ${m[2]} guesses!`],
  [/^第 (\d+) 关$/, m => `Puzzle ${m[1]}`],
  [/^数字 (\d+)$/, m => `Tile ${m[1]}`],
  [/^第(\d+)张牌：(.+?)(?:，来自(.+))?$/, m => `Card ${m[1]}: ${m[2]}${m[3] ? ', from ' + m[3] : ''}`],
  [/^第(\d+)行第(\d+)列，水源，(.+)$/, m => `Row ${m[1]}, column ${m[2]}, source, ${translate(m[3], 'en')}`],
  [/^第(\d+)行第(\d+)列，(.+)$/, m => `Row ${m[1]}, column ${m[2]}, ${translate(m[3], 'en')}`],
  [/^第(\d+)行第(\d+)列 (.+)$/, m => `Row ${m[1]}, column ${m[2]}, ${translate(m[3], 'en')}`],
  [/^第(\d+)(行|列)提示 (.+)$/, m => `${m[2] === '行' ? 'Row' : 'Column'} ${m[1]} clue: ${m[3].replaceAll('、', ', ')}`],
  [/^(.+)色星星$/, m => `${translate(m[1], 'en')} star`],
];
export function translate(value, language = getLanguage()) {
  const text = String(value ?? '');
  if (language === 'zh-TW') return traditional(text);
  if (language !== 'en') return text;
  if (english[text]) return english[text];
  for (const [regex, render] of patterns) {
    const match = text.match(regex);
    if (match) return render(match);
  }
  return text;
}
export const t = translate;
