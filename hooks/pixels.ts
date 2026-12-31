// @ts-nocheck: plain drawing code, shared with previews
// Grimdark pixel art. Each layer is a left half (the right is its mirror) plus
// a palette; weapons are drawn on one side. Two pixels share a character cell.
export const COMPANIONS = ["fairy", "demoness", "angel", "priestess", "banshee", "gorgon", "vampire", "mermaid", "reaper", "kitsune", "necromancer", "witch"];
export const ART_W = 28, ART_H = 24, MINI_W = 20, MINI_H = 16;
const at = (first, rows) => Object.fromEntries(rows.map((r, i) => [first + i, r]));
// h H k hair, s S skin, e brow, i eye, w glint, m mouth, A B armour, T trim,
// b blush, g gem, c C cloth, W V v wings, x y z horns, halo or crown
const BIG = {
  w: ART_W, h: ART_H, step: 2,
  body: at(2, [
    ".........hhhhh",
    "........hhhkkk",
    ".......hhhhhhh",
    ".......hhhhsss",
    ".......hheeess",
    ".......hhswiss",
    ".......hhsiiss",
    ".......hhbssss",
    ".......hhssssm",
    ".......hhhssss",
    "......TThhhHSS",
    ".....TAAhhhTTT",
    ".....TABhhhAAA",
    "......TThhhHAg",
    "......AA.hhBAA",
    "......AB.hhH.A",
    "......sS.hH.TT",
    "..........AAcc",
    ".........AAAcc",
    "........AAABcC",
    ".......TTTTBcC",
    "..........AA..",
  ]),
  faces: {
    open: {},
    closed: at(6, [".......hhsssss", ".......hhsssss", ".......hheeess"]),
    happy: at(6, [".......hhsssss", ".......hhseess", ".......hhesses"]),
  },
  wings: {
    witch: at(12, ["....WWW.......", "...WVVWW......", "..WVVVVW......", "..WVvVVVW.....", "..WVVVVVW.....", ".WVVVVvVW.....", ".WVvVVVVVW....", ".WVVVVVVVW....", "WVVVVvVVVW....", "WVvVVVVVVW....", "W.WW.WW.WW...."]),
    necromancer: at(9, ["...W..........", "...WW.........", "...WVW........", "....WVW.......", "....WVVW......", "....WVVV......", "....WWVVV.....", ".....WVVV.....", ".....WVVV.....", ".....WVVVV....", "....WWVVVV....", "....WVVVVV....", "...WWVVVVV....", "...WVV.VVV....", "...W..V..V...."]),
    kitsune: at(3, ["...vv.........", "..vvVV........", "..vVVVW.......", "..VVVVW.......", "...VVVVW......", "vv..VVVW......", "vvVV.VVVW.....", "vVVVVWVVW.....", ".VVVVVWVVW....", "..WVVVVWVW....", "....WVVVWVW...", "vvv...VVVWW...", "vvVVVV.WVVW...", ".VVVVVVVWVW...", "..WWVVVVVWW...", "....WWWVVVW...", ".......WWW...."]),
    reaper: at(11, ["....WWW.......", "...WVVWW......", "...WVVVW......", "..WVVVVW......", "..WVVVVVW.....", "..WVvVVVW.....", ".WVVvVVVVW....", ".WVVvVVVVW....", ".WVVVvVVVW....", "WVV.VvVV.VW...", "WV..VV.VV.V...", "W...V...V..W.."]),
    mermaid: at(6, ["W.............", "WW..W.........", "WVW.WW........", "WvVWVVW.......", ".WvVvVVW......", ".WVvVvVVW.....", "..WVvVvVW.....", "WWWVVvVVW.....", "WVvvVvVW......", ".WVVvVW.......", "..WWVVW.......", "....WW........"]),
    vampire: at(8, ["....WV........", "....WVV.......", "....WVVV......", ".....WVVV.....", ".....WWVVV....", "....WWWWVVV...", "....WWWVVVV...", "...WWWWVVVV...", "...WWWVVVVV...", "..WWWWVVVVV...", "..WWWWVVVVVV..", ".WWWWVVVVVVV..", ".WWWWVVVVVVV..", ".WWWVVVVVVV...", "WWWWVVVVVV....", "WW.WW.WW.W...."]),
    priestess: at(2, ["v.v...........", "VWV...........", ".VW...........", "..VW..........", "...VW.........", "...VW.........", "..VW..........", "..VW..........", "...VWW........", "....VVWW......", "......VVWW....", "..............", ".......VVW....", "...VVVVW......", "..VW..........", ".VW...........", "vWv...........", "V.V..........."]),
    banshee: at(3, ["....WW........", "..WWVW........", ".WVVVVW.......", "WVvVVVVW......", "WVvvVVVW......", ".WVvvVVVW.....", "..WVVvVVW.....", ".WVVvVVVW.....", "WVVvVVVW......", "WVvVVVW.......", ".WVvVW........", "..WVVW........", ".WVVW.........", "WVW...........", ".W............"]),
    gorgon: at(3, ["..VV..........", ".VyVV.........", ".z..VV........", "VV...VVV......", "yVV...WVV.....", "z.VV..WWV.....", "..WVVVVV......", "...WWVVVV.....", "..VV..WWVV....", ".VyVV...WV....", ".z.WVV.WVV....", "....WVVVV.....", ".....WWWV....."]),
    fairy: at(3, ["WW............", "WVWW..........", "WVVVWW........", "WVvvVVWW......", ".WVvyvVVW.....", ".WVVvvVVVW....", "..WVVVVVVW....", "...WWVVVVW....", "....WVVVW.....", "...WVVVVW.....", "..WVvvVW......", "..WVyvVW......", "..WVvVW.......", "...WVW........", "...WW.........", "...W.........."]),
    angel: at(2, ["..WW..........", ".WVVWW........", "WVVVVVWW......", "WVVVVVVVWW....", "WVvVVVVVVW....", "WVvVvVVVVW....", "WVvVvVvVVW....", "WVvVvVvVVW....", ".WvVvVvVVW....", ".WvWvVvVVW....", ".W.WvVvVW.....", "...WvWvVW.....", "...W.WvW......", ".....WvW......", ".....WW......."]),
    demoness: at(2, ["W.............", "WW............", "WVW...........", "WVVWW.........", "WVVVVWW.......", "WVvVVVVWW.....", "WVvVvVVVVW....", "WVvVvVvVVW....", "WVvVvVvVVW....", "WVvVvVvVVW....", "WWvVvVvVW.....", "W.WvWVvVW.....", "W..WW.WvW.....", "...W...WW.....", ".......W......"]),
  },
  extras: {
    witch: at(0, ["...........xxx", "..........xxxx", ".........xxxxx", ".........zzzzg", "....xxxxxxxxxx", "...xxxyyyyyyyy"]),
    necromancer: at(0, [".......x..x..x", ".......xx.xx.x", "........xxxxxg"]),
    kitsune: at(0, [".......x......", ".......xx.....", ".......xzx....", ".......xzzx...", ".......xxxx..."]),
    reaper: at(0, ["...........xxx", ".........xxxyy", "........xxyyyy", ".......xxyyzzz", "......xxyzz...", "......xyyz....", "......xy......", "......xy......", "......xy......", "......xy......", "......xy......", "......xy......", ".....xxy......"]),
    mermaid: at(0, [".......x...x.z", ".......xx.xxxg", ".......zxxzxxx"]),
    vampire: at(0, [".............x", "..........x.xg"]),
    priestess: at(0, [".......xx..xx.", ".......xxxxxxx", "......xx......"]),
    banshee: at(0, [".......h..h..h", "........hhhhhh"]),
    gorgon: at(0, []),
    fairy: at(0, [".......x...x..", "........x..xx.", ".........xzxxz"]),
    angel: at(0, [".......x..x..x", "........xxxxxx", ".......xx....."]),
    demoness: at(0, [".....x........", ".....xx.......", ".....xxx......", "......yxx.....", ".......yyx...."]),
  },
  weapon: {
    witch: [["n", 22, 8, 17], ["p", 21, 18, 18], ["p", 22, 18, 18], ["p", 23, 18, 18], ["l", 21, 19, 20], ["l", 22, 19, 20], ["l", 23, 19, 20], ["l", 20, 21, 23], ["l", 21, 21, 23], ["l", 22, 21, 23], ["l", 23, 21, 23], ["l", 24, 21, 23], ["q", 21, 20, 23], ["q", 23, 20, 23]],
    necromancer: [["n", 22, 7, 23]],
    kitsune: [],
    reaper: [["n", 22, 1, 23], ["p", 21, 6, 6], ["p", 23, 6, 6]],
    mermaid: [["n", 22, 11, 23], ["q", 22, 0, 9], ["l", 22, 2, 2], ["l", 22, 4, 4], ["l", 22, 6, 6], ["l", 22, 8, 8], ["l", 23, 5, 9], ["q", 23, 6, 6], ["q", 23, 8, 8], ["p", 21, 10, 10], ["p", 22, 10, 10], ["p", 23, 10, 10], ["p", 24, 9, 9], ["p", 20, 9, 9]],
    vampire: [["l", 22, 5, 16], ["p", 21, 17, 17], ["p", 22, 17, 17], ["p", 23, 17, 17], ["n", 22, 18, 19], ["p", 22, 20, 20]],
    priestess: [["n", 22, 5, 23], ["l", 21, 1, 5], ["l", 22, 1, 5], ["l", 23, 1, 5], ["l", 20, 3, 3], ["l", 24, 3, 3], ["l", 22, 0, 6], ["q", 22, 3, 3]],
    banshee: [["n", 22, 16, 17], ["p", 21, 18, 18], ["p", 22, 18, 18], ["p", 23, 18, 18], ["l", 21, 19, 21], ["l", 22, 19, 21], ["l", 23, 19, 21], ["q", 22, 19, 20], ["p", 22, 22, 22]],
    gorgon: [["n", 22, 7, 23], ["l", 20, 2, 5], ["l", 22, 1, 5], ["l", 24, 2, 5], ["p", 20, 6, 6], ["p", 21, 6, 6], ["p", 22, 6, 6], ["p", 23, 6, 6], ["p", 24, 6, 6]],
    fairy: [["n", 22, 7, 23], ["l", 22, 2, 6], ["l", 21, 3, 5], ["l", 23, 3, 5], ["q", 22, 4, 4]],
    angel: [["l", 22, 4, 17], ["q", 23, 5, 17], ["p", 21, 18, 18], ["p", 22, 18, 18], ["p", 23, 18, 18], ["p", 24, 18, 18], ["n", 22, 19, 21], ["p", 22, 22, 22]],
    demoness: [["n", 22, 3, 23], ["l", 23, 3, 9], ["l", 24, 2, 10], ["q", 25, 2, 10], ["l", 21, 5, 7], ["p", 22, 2, 2]],
  },
  // drawn last, one set for each beat; "_" rubs out
  over: {
    mermaid: [{ ...at(7, [".....v........", "....vVV.......", ".....vV......."]), ...at(17, ["......AB.hhHAA", "......sS.hHTTT", ".........h____", ".........H____", "........______", ".......____...", "..........__.."]) }, { ...at(7, ["....v.........", "....vVV.......", ".....vV......."]), ...at(17, ["......AB.hhHAA", "......sS.hHTTT", ".........h____", ".........H____", "........______", ".......____...", "..........__.."]) }],
    vampire: [{ ...at(1, ["y...y.........", "yyzyy.........", ".y.y.........."]), ...at(5, [".............h"]) }, { ...at(2, [".yzy..........", "yy.yy........."]), ...at(5, [".............h"]) }],
    banshee: [{ ...at(21, [".......AAAABcA", ".......A_A_A_B", "........_A__B_"]) }, { ...at(21, ["........AAABcA", ".......A_AA_B_", ".......A__A__B"]) }],
    gorgon: [{ ...at(0, ["......VV..VV..", "......yVV.yVV.", "........VV.VVV"]), ...at(6, [".......k......", "........k.....", ".......k......", "........k.....", ".......k......", "........k.....", "..............", "........k.....", ".........k....", "..........k..."]) }, { ...at(0, ["........VV..VV", "........yVV.yV", ".......VV.VVVV"]), ...at(6, ["........k.....", ".......k......", "........k.....", ".......k......", "........k.....", ".......k......", "..............", ".........k....", "........k.....", ".........k...."]) }],
  },
  // not mirrored, one set for each beat
  whole: {
    witch: [{ ...at(17, ["a..a........................", "aaaa........................", "jaaj........................", "aaaa..a.....................", ".aaaa.a.....................", ".aaaaaa.....................", ".a.aa......................."]), ...at(0, [".................xx.........", "...................xx.......", "....................z......."]) }, { ...at(17, ["a..a........................", "aaaa........................", "jaaj.a......................", "aaaa.a......................", ".aaaaa......................", ".aaaaa......................", ".a.aa......................."]), ...at(0, [".................xx.........", "...................xx.......", "....................z......."]) }],
    necromancer: [{ ...at(15, [".xxx........................", "xgxgx.......................", "xxxxx.......................", ".x.x........................", "xxxxx.......................", "x.x.x.......................", ".xxx........................", ".x.x........................", ".x.x........................"]), ...at(0, ["......................q.....", "......................qq....", ".....................qq.....", ".....................xxx....", "....................xgxgx...", "....................xxxxx...", ".....................x.x...."]) }, { ...at(15, [".xxx........................", "xgxgx.......................", "xxxxx.x.....................", ".x.x..x.....................", "xxxxxx......................", "x.x.........................", ".xxx........................", ".x.x........................", ".x.x........................"]), ...at(0, [".....................q......", ".....................qq.....", "......................qq....", ".....................xxx....", "....................xgxgx...", "....................xxxxx...", ".....................x.x...."]) }],
    kitsune: [{ ...at(11, ["........................l...", "........................l...", ".......................ll...", "......................llql..", "......................lqql..", ".......................ll..."]) }, { ...at(10, [".......................l....", ".......................l.l..", ".......................ll...", "......................llql..", "......................lqql..", ".......................ll..."]) }],
    reaper: [{ ...at(0, ["...................qqqqqq...", "...................lllllqqq.", "........................llqq", "..........................lq", "..........................lq", "...........................l"]) }, { ...at(0, ["...................qqqqqq...", "...................lllllqqq.", "........................llqq", "..........................lq", "..........................lq", "...........................l"]) }],
    mermaid: [at(18, ["VV..VV......................", "VvVVvV....cvccccvc..........", ".VvvV.....ccvccvcc..........", "..VVc....cccCccccc..........", "...cccccccvcccccC...........", "....cCCcccccCCC............."]), at(19, ["VV...VV...cvccccvc..........", "VvV.VvV...ccvccvcc..........", ".VvvVV...cccCccccc..........", "..VVcccccccvccccC...........", "....cCCcccccCCC............."])],
  },
  spots: {
    kitsune: [["y", 10, 9, 9], ["y", 17, 9, 9], ["y", 13, 5, 5], ["y", 14, 5, 5]],
    "vampire": [["m", 12, 10, 10], ["m", 15, 10, 10], ["w", 12, 11, 11], ["w", 15, 11, 11]], "priestess": [["n", 15, 7, 9], ["n", 16, 7, 9], ["n", 17, 7, 9], ["n", 18, 8, 8], ["z", 16, 8, 8], ["z", 17, 8, 8]]},
};
const MINI = {
  w: MINI_W, h: MINI_H, step: 1,
  body: at(2, [
    "......hhhh",
    ".....hhhkk",
    ".....hhses",
    ".....hhsis",
    ".....hhbss",
    ".....hhssm",
    "....ThhHss",
    "...TAhhTTT",
    "....AhhHAg",
    "....ThhBAA",
    "....shH.TT",
    "......AAcc",
    ".....AABcC",
    "....TTTBcC",
  ]),
  faces: {
    open: {},
    closed: at(4, [".....hhsss", ".....hhees"]),
    happy: at(4, [".....hhses", ".....hhess"]),
  },
  wings: {
    witch: at(8, ["..WWW.....", ".WVVW.....", ".WVvW.....", ".WVVVW....", "WVVVVW....", "WVvVVW....", "WVVVVVW...", "W.WW.W...."]),
    necromancer: at(6, ["..W.......", "..WW......", "..WVW.....", "...WVW....", "...WVW....", "..WVVW....", "..WVVVW...", "..WVVVW...", ".WVVVVW...", ".W.V.VW..."]),
    kitsune: at(2, ["..vv......", "..vVW.....", "...VVW....", "vv.VVW....", "vVVWVVW...", ".VVVWVW...", "..WVVWW...", "vv..VVW...", "vVVVWVW...", ".WVVVVW...", "...WWW...."]),
    reaper: at(7, ["..WWW.....", "..WVVW....", ".WVVVW....", ".WVvVW....", ".WVvVVW...", "WVVvVVW...", "WVVVvVW...", "WV.VV.VW..", "W..V...V.."]),
    mermaid: at(4, ["W.........", "WW.W......", "WvVWW.....", ".WvVVW....", ".WVvVW....", "WWVvVW....", "WVvVW.....", ".WWVW.....", "...W......"]),
    vampire: at(5, ["..WV......", "..WVV.....", "..WWVV....", "..WWWVV...", "..WWVVV...", ".WWWVVV...", ".WWVVVV...", ".WWVVVVV..", "WWWVVVV...", "WWVVVVV...", "W.WW.W...."]),
    priestess: at(1, ["v.v.......", "VWV.......", ".VW.......", "..VW......", "..VW......", ".VW.......", "..VWW.....", "...VVW....", "..........", "..VVW.....", ".VW.......", "vWv......."]),
    banshee: at(2, ["..WW......", ".WVVW.....", "WVvVVW....", "WVvvVW....", ".WVvVW....", "WVvVW.....", "WVVvW.....", ".WVvW.....", "..WVW.....", ".WVW......", "..W......."]),
    gorgon: at(2, [".VV.......", "VyVV......", "z..VV.....", "VV..VV....", "yVV.WV....", "z.VVVV....", "...WWVV...", ".VV..WV...", "VyVVVV....", "z..WW....."]),
    fairy: at(2, ["WW........", "WVWW......", "WVvVWW....", ".WVyvVW...", ".WVVVVW...", "..WWVVW...", "..WVVW....", ".WVvVW....", ".WVyW.....", "..WVW.....", "..WW......"]),
    angel: at(2, [".WW.......", "WVVWW.....", "WVVVVWW...", "WVvVVVW...", "WVvVvVW...", "WVvVvVW...", ".WvVvVW...", ".WvWvW....", "..W.WvW...", "....WW...."]),
    demoness: at(1, ["W.........", "WW........", "WVWW......", "WVVVWW....", "WVvVVVW...", "WVvVvVW...", "WVvVvVW...", "WWvVvW....", "W.WvWW....", "W..W.W....", "...W......"]),
  },
  extras: {
    witch: at(0, [".......xxx", "......xxxx", "......zzzg", "..xxxxxxxx"]),
    necromancer: at(0, [".....x..x.", "......xxxg"]),
    kitsune: at(0, [".....x....", ".....xx...", ".....xzx..", ".....xxx.."]),
    reaper: at(0, [".......xxx", ".....xxyyy", "....xxyyyy", "....xyyz..", "....xy....", "....xy....", "....xy....", "....xy....", "...xxy...."]),
    mermaid: at(0, [".....x..x.", "......xxzg"]),
    vampire: at(0, [".........x", "......x.xg"]),
    priestess: at(0, [".....xx.xx", "......xxxx"]),
    banshee: at(0, [".....h..h.", "......hhhh"]),
    gorgon: at(0, []),
    fairy: at(0, [".....x..x.", "......x.xx", "......xzxz"]),
    angel: at(0, [".....x..x.", "......xxxx", ".....x...."]),
    demoness: at(0, ["...x......", "...xx.....", "....xx....", ".....y...."]),
  },
  weapon: {
    witch: [["n", 16, 5, 11], ["l", 15, 12, 13], ["l", 16, 12, 13], ["l", 17, 12, 13], ["l", 14, 14, 15], ["l", 15, 14, 15], ["l", 16, 14, 15], ["l", 17, 14, 15], ["l", 18, 14, 15], ["q", 15, 13, 15], ["q", 17, 13, 15]],
    necromancer: [["n", 16, 5, 15]],
    kitsune: [],
    reaper: [["n", 16, 1, 15]],
    mermaid: [["n", 16, 8, 15], ["q", 16, 0, 6], ["l", 16, 1, 1], ["l", 16, 3, 3], ["l", 16, 5, 5], ["p", 15, 7, 7], ["p", 16, 7, 7], ["p", 17, 7, 7]],
    vampire: [["l", 16, 4, 11], ["p", 15, 12, 12], ["p", 16, 12, 12], ["p", 17, 12, 12], ["n", 16, 13, 13], ["p", 16, 14, 14]],
    priestess: [["n", 16, 5, 15], ["l", 15, 1, 3], ["l", 16, 0, 4], ["l", 17, 1, 3], ["l", 14, 2, 2], ["l", 18, 2, 2], ["q", 16, 2, 2]],
    banshee: [["p", 15, 12, 12], ["p", 16, 12, 12], ["p", 17, 12, 12], ["l", 15, 13, 14], ["l", 16, 13, 14], ["l", 17, 13, 14], ["q", 16, 13, 13], ["p", 16, 15, 15]],
    gorgon: [["n", 16, 5, 15], ["l", 14, 1, 3], ["l", 16, 0, 3], ["l", 18, 1, 3], ["p", 14, 4, 4], ["p", 15, 4, 4], ["p", 16, 4, 4], ["p", 17, 4, 4], ["p", 18, 4, 4]],
    fairy: [["n", 16, 5, 15], ["l", 16, 1, 4], ["l", 15, 2, 3], ["l", 17, 2, 3], ["q", 16, 3, 3]],
    angel: [["l", 16, 3, 11], ["p", 15, 12, 12], ["p", 16, 12, 12], ["p", 17, 12, 12], ["n", 16, 13, 14]],
    demoness: [["n", 16, 2, 15], ["l", 17, 2, 6], ["q", 18, 1, 7], ["l", 15, 3, 5]],
  },
  // drawn last, one set for each beat; "_" rubs out
  over: {
    mermaid: [{ ...at(5, ["...vV.....", "....V....."]), ...at(12, ["....shHTTT", "......____", "....._____", "....______"]) }, { ...at(5, ["...vV.....", "....V....."]), ...at(12, ["....shHTTT", "......____", "....._____", "....______"]) }],
    vampire: [{ ...at(1, ["y.y.......", ".y........"]) }, { ...at(1, [".y........", "y.y......."]) }],
    banshee: [{ ...at(14, [".....AAAcA", "....A_A_B_"]) }, { ...at(14, [".....AAAcA", "....__A_AB"]) }],
    gorgon: [{ ...at(0, ["....VV.VV.", "....yVVyVV"]), ...at(4, [".....k....", "......k...", ".....k....", "......k...", "..........", "......k..."]) }, { ...at(0, [".....VV.VV", ".....yV.yV"]), ...at(4, ["......k...", ".....k....", "......k...", ".....k....", "..........", ".....k...."]) }],
  },
  // not mirrored, one set for each beat
  whole: {
    witch: [{ ...at(11, ["a.a.................", "aaa.................", "jaj.a...............", "aaaaa...............", ".a.a................"]), ...at(0, [".............x......", "..............x....."]) }, { ...at(11, ["a.a.................", "aaa.a...............", "jaj.a...............", "aaaa................", ".a.a................"]), ...at(0, [".............x......", "..............x....."]) }],
    necromancer: [{ ...at(10, ["xxx.................", "gxg.................", "xxx.................", ".x..................", "xxx.................", "x.x................."]), ...at(0, ["................q...", "................qq..", "...............xxx..", "...............gxg..", "...............xxx.."]) }, { ...at(10, ["xxx.................", "gxg.................", "xxx.x...............", ".x.x................", "xxx.................", "x.x................."]), ...at(0, [".................q..", "................q...", "...............xxx..", "...............gxg..", "...............xxx.."]) }],
    kitsune: [{ ...at(8, [".................l..", "................ll..", "................lql.", ".................l.."]) }, { ...at(7, ["..................l.", ".................l..", "................lll.", "................lql.", ".................l.."]) }],
    reaper: [{ ...at(0, ["..............qqqqq.", "...............llqqq", "..................lq", "...................l"]) }, { ...at(0, ["..............qqqqq.", "...............llqqq", "..................lq", "...................l"]) }],
    mermaid: [at(12, ["V..V................", "VvVV...cvccvc.......", ".VVc..ccccccC.......", "...cccccvccC........"]), at(13, ["VV.VV..cvccvc.......", ".VvVc.ccccccC.......", "..VccccvccC........."])],
  },
  spots: {"vampire": [], "priestess": [["n", 11, 4, 4], ["n", 12, 4, 5], ["n", 11, 6, 6], ["z", 11, 5, 5]]},
};
const PALETTES = {
  // a thorn-crowned warrior of the wild wood
  fairy: { h: "#a8325e", H: "#6e1c40", k: "#d65c88", s: "#e9c6a8", S: "#b98a6c", e: "#3a1526", i: "#5dffb0", w: "#d8ffec", m: "#e0708c", b: "#e89a90", A: "#3f6b4a", B: "#22402c", T: "#b08a45", g: "#5dffb0", c: "#5a3a6e", C: "#3b2449", W: "#1f6f78", V: "#3fb3ad", v: "#8ce8d0", y: "#ffd76a", x: "#8a6a3c", z: "#e05a86", n: "#6b4a2c", l: "#9adfc4", q: "#eafff6", p: "#b08a45" },
  // a horned warlord in blackened plate and brass
  demoness: { h: "#3b2a5c", H: "#20153a", k: "#6b4fa0", s: "#ecc4ba", S: "#b5817c", e: "#1a0a18", i: "#ff5a1f", w: "#ffd27a", m: "#d6455c", b: "#c9807f", A: "#8f1822", B: "#4d0b14", T: "#c08a3a", g: "#ff7a2a", c: "#33242f", C: "#1f141d", W: "#4a1026", V: "#7c1c34", v: "#a83248", x: "#d8c8a8", y: "#8d7a5c", n: "#5b4a44", l: "#8b929e", q: "#d5dae2", p: "#c08a3a" },
  // a winged saint in black and gold
  angel: { h: "#e8e2d4", H: "#a89f8c", k: "#ffffff", s: "#efcdb0", S: "#bd9274", e: "#4a3a2c", i: "#4fc3ff", w: "#ffffff", m: "#e07386", b: "#eda597", A: "#3d4352", B: "#232733", T: "#e0b040", g: "#ff3b3b", c: "#a81c28", C: "#6f1019", W: "#8f9bb3", V: "#eef2fa", v: "#c3cde0", x: "#ffd24a", n: "#5a2a22", l: "#cfd8e6", q: "#ffffff", p: "#e0b040" },
  // a red-robed priestess of the machine: brass, steel arms, one lens for an eye
  priestess: { h: "#a3212b", H: "#6b121b", k: "#cf3f43", s: "#e3cdbf", S: "#a88f84", e: "#2a1a1e", i: "#58d0c0", w: "#d8fff8", m: "#d06878", b: "#dba097", A: "#7a1820", B: "#4a0d14", T: "#b98a3e", g: "#4dffc3", c: "#d9d0bd", C: "#a39a86", W: "#5c6672", V: "#98a3b0", v: "#4dffc3", x: "#b98a3e", z: "#ff3b30", n: "#4b545f", l: "#b98a3e", q: "#4dffc3", p: "#b98a3e" },
  // a drifting ghost with a corpse-light lantern
  banshee: { h: "#cfe6f5", H: "#7f9fc0", k: "#ffffff", s: "#b9d6e8", S: "#7d9dbb", e: "#1f3350", i: "#7df9ff", w: "#ffffff", m: "#4b6a9a", b: "#9dbbe0", A: "#6f93bd", B: "#46658f", T: "#a9c8e6", g: "#7df9ff", c: "#8fb2d6", C: "#5a7ba6", W: "#2b4468", V: "#456893", v: "#6f97c4", n: "#6b7688", l: "#3f4a5c", q: "#8dffcf", p: "#8a94a6" },
  // green scales, a living crown and a bronze trident
  gorgon: { h: "#2f7a3d", H: "#1b4a28", k: "#7cc95a", s: "#a9d08a", S: "#6d9a5c", e: "#17301c", i: "#ffc81f", w: "#fff3a0", m: "#b8476a", b: "#8fbf6a", A: "#8a6a2c", B: "#553f18", T: "#d9b04a", g: "#c04be0", c: "#5a2f78", C: "#3a1c50", W: "#1f5a30", V: "#46a04b", v: "#9ada6a", y: "#ffe14a", z: "#ff4a5a", n: "#6b5230", l: "#d9b04a", q: "#fff0b0", p: "#a87f30" },
  // a pale queen in black and crimson, with a rapier and two bats
  vampire: { h: "#30283f", H: "#1c1628", k: "#5d5078", s: "#eee3e6", S: "#b3a0ae", e: "#7d1f3a", i: "#ff2b45", w: "#ffffff", m: "#c22a48", b: "#dcb6c0", A: "#4a3358", B: "#2c1e38", T: "#c9ccd8", g: "#ff2b45", c: "#a3142c", C: "#6a0c1e", W: "#43283f", V: "#94162c", x: "#d8dbe6", y: "#7a5a8c", z: "#ff5a6a", n: "#5d5078", l: "#d5dae8", p: "#c9ccd8" },
  // a pearl-crowned guardian of the deep, with a narwhal-tusk lance
  mermaid: { h: "#1f9fae", H: "#126070", k: "#6fe0dc", s: "#f0c8ae", S: "#bd8c7a", e: "#123848", i: "#2f8cff", w: "#ffffff", m: "#e0607c", b: "#f0a092", A: "#2f5f9e", B: "#1b3a68", T: "#e6c068", g: "#fff4e6", c: "#f0705a", C: "#b8404e", W: "#8a3f7a", V: "#e0608a", v: "#ffb08a", x: "#e6c068", z: "#fff4e6", n: "#8a5a6a", l: "#b9a88c", q: "#fff6e0", p: "#e6c068" },
  // a hooded, silver-haired lady with a scythe
  reaper: { h: "#d9d6ea", H: "#9a95b8", k: "#ffffff", s: "#e6dbe4", S: "#a898ae", e: "#2c2440", i: "#a86bff", w: "#f3e6ff", m: "#a8486c", b: "#cfaec4", A: "#5a5478", B: "#37324e", T: "#b9b4cc", g: "#a86bff", c: "#4a4468", C: "#302b48", W: "#39344f", V: "#554e78", v: "#756da0", x: "#6d6694", y: "#484264", z: "#2b2640", n: "#7a6048", l: "#aeb6c8", q: "#eef3ff", p: "#b9b4cc" },
  // a fox lady with a fan of tails and a foxfire
  kitsune: { h: "#e8813a", H: "#a8501f", k: "#ffb066", s: "#f5d3b8", S: "#c4957a", e: "#4a1f16", i: "#ffb81f", w: "#fff6d0", m: "#d8344a", b: "#f0a090", A: "#f2ece4", B: "#b9aeb0", T: "#c8283c", g: "#ffd24a", c: "#c8283c", C: "#84182a", W: "#a8501f", V: "#e07a34", v: "#fff4e4", x: "#e8813a", y: "#d8344a", z: "#fff0e4", l: "#4fb8ff", q: "#e4f8ff" },
  // a bone-crowned sorceress and her small helper
  necromancer: { h: "#6b2f6e", H: "#431a48", k: "#a0509c", s: "#dcd3b8", S: "#a09878", e: "#2a1430", i: "#5dff6a", w: "#eaffe0", m: "#8a3a70", b: "#c4a898", A: "#3c4a48", B: "#232e2e", T: "#d8d0b4", g: "#5dff6a", c: "#4a2460", C: "#2e1440", W: "#3a2050", V: "#5c3480", v: "#7c4ca4", x: "#ece4cc", n: "#6a5c4c", q: "#7dff7a" },
  // a golden-haired witch, her broom and her cat
  witch: { h: "#f0c04a", H: "#b07a24", k: "#ffe48a", s: "#f2ccae", S: "#c0917a", e: "#4a2c18", i: "#3fc46a", w: "#eaffea", m: "#d84a6a", b: "#eaa088", A: "#6a3f9c", B: "#432468", T: "#f08a2c", g: "#ffd84a", c: "#3f7a4a", C: "#28502f", W: "#3c2464", V: "#5a3a8c", v: "#ffd84a", x: "#7a4cb4", y: "#48286e", z: "#f08a2c", a: "#5a5470", j: "#ffe04a", n: "#8a5c34", l: "#d8a850", q: "#a87430", p: "#c8283c" },
};
function draw(art, who, { flap = 0, face = "open" } = {}) {
  const colours = PALETTES[who], half = art.w / 2, px = Array.from({ length: art.h }, () => Array(art.w).fill(null));
  const layer = (rows, dx = 0) => {
    for (const [y, row] of Object.entries(rows)) for (let x = 0; x < half - dx; x++) if (row[x] !== ".") px[+y][x + dx] = px[+y][art.w - 1 - x - dx] = colours[row[x]] ?? null;
  };
  layer(art.wings[who], flap ? art.step : 0);
  layer({ ...art.body, ...art.faces[face] });
  layer(art.extras[who]);
  layer(art.over[who]?.[flap ? 1 : 0] ?? {});
  for (const [y, row] of Object.entries(art.whole?.[who]?.[flap ? 1 : 0] ?? {})) for (let x = 0; x < art.w; x++) if (row[x] !== ".") px[+y][x] = colours[row[x]] ?? null;
  for (const [k, x, from, to] of [...(art.spots[who] ?? []), ...art.weapon[who]]) for (let y = from; y <= to; y++) px[y][x] = colours[k];
  return px;
}
export const picture = (who, opts) => draw(BIG, who, opts);
export const mini = (who, opts) => draw(MINI, who, opts);
