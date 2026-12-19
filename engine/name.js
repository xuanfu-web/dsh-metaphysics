// 起名：字库五行匹配 + 候选组合（纯本地确定性），另附五格剖象、音韵检查、
// 生肖用字、三才十二项简断、七维参考评分与典籍出处匹配（知识框架参考「起名测名专家」）。
// 口径：字之五行按通行字义/偏旁归类（自建常用字库，未收录的字如实标注，不猜）；
//       喜用倾向取八字旺衰的简化判定（偏强喜克泄耗、偏弱喜生扶、中和不筛）。
//       五格按康熙字典繁体笔画计（见 name-data.js 的口径说明），81 数理取通行本；
//       音韵只做机械检查（同调、相邻同声母/同韵母、叠字），不做语义谐音判断。
import { buildBazi } from './bazi.js';
import { bool } from './bool.js';
import { assertCivil, assertObject } from './validate.js';
import { fail } from './fail.js';
import {
  READING, SURNAME_STROKES, SURNAME_READING, SURNAME_ALT_READING, DOUBLE_SURNAMES, SHULI_81,
} from './name-data.js';
import { EXTRA_LIB } from './name-extra.js';
import {
  ZODIAC_BY_BRANCH, componentsOf, NAME_CLASSICS, SHULI_81_DETAIL,
  NAME_STYLES, STYLE_LABEL, styleHitsOfChar, CHAR_IMAGERY, NAME_PACKS,
} from './name-knowledge.js';

const SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
const KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
const SHENG_BY = { 火: '木', 土: '火', 金: '土', 水: '金', 木: '水' }; // 生我者
const KE_BY = { 土: '木', 水: '土', 火: '水', 金: '火', 木: '金' }; // 克我者
const ALL = ['木', '火', '土', '金', '水'];
// 常用名用字（覆盖男女常见名与近年的热门用字）：只用于给候选/替换字加权，
// 不参与五行判定；字库扩大后靠它把生僻但笔画讨巧的字排到后面。
const COMMON_NAME_CHARS = new Set([...(
  '伟刚勇毅俊峰军强磊涛明超杰鹏华飞鑫波斌宇浩凯健帆帅旭宁龙林欢岩中志国建文博诚晨昊' +
  '天阳亮睿泽轩然煜宸涵楷桐瑞铭航辰一诺思远嘉懿沐梓奕安可欣哲德智靖翊豪虎兵立力禹予' +
  '以皓曦昱晟熠烨炜灿霖潇灏瀚渊澜澄澈润沛泓淇淳泰坤垚岳峻嵘峥岱崧翔翼羽麒麟骏骐骥腾' +
  '龙凤鸣翰武捷喆亦逸宜' +
  '芳娜秀英敏静丽艳娟霞桂华玲燕红梅兰珍淑云凤春丹萍慧惠巧美婷雪倩颖洁琳璐琪瑶妍彤' +
  '伊仪芯萱玥晴雨梦诗悦怡欣佳嘉思语诺溪若芷芮茉柠萌蕾薇菲蕊菁茜莎莲荷菡芸雯霏霓露' +
  '霜冰清沁汐湉淼泉温馨婉媛妮娅嫣妤姝姗娴嫦婵玫珂珮瑛璎璇瑾璟琦珊珠琬瑷瑢瑗瑀珺琇珞' +
  '琴瑟念慈爱恬甜暖曦晞晗昕虹映岚'
)]);

/**
 * 自建常用字库：[字, 五行, 释义, 性别倾向('m'|'f'|'n')]
 * 五行按字义与偏旁通行归类；同一字各派归类偶有出入，这里取最常见的一种。
 * 未收录的字在评估时一律标「未收录」，不推断五行。
 */
const BASE_CHAR_LIB = [
  // 木
  ['梓', '木', '梓树，喻成长、手艺与念乡', 'n'], ['桐', '木', '梧桐，高洁、引来凤凰', 'n'],
  ['楠', '木', '楠木，坚韧贵重', 'n'], ['楷', '木', '楷模，端正可法', 'm'],
  ['松', '木', '松柏常青，坚韧长寿', 'm'], ['柏', '木', '柏树，刚直耐寒', 'm'],
  ['枫', '木', '枫叶，热烈与秋意', 'n'], ['榕', '木', '榕树，荫庇包容', 'n'],
  ['槿', '木', '木槿，朝开暮落、坚韧', 'f'], ['棠', '木', '海棠，明媚雅致', 'f'],
  ['楚', '木', '清楚、楚楚有致', 'n'], ['柯', '木', '草木枝干，条理分明', 'm'],
  ['桓', '木', '桓桓武貌，栋梁', 'm'], ['榆', '木', '榆树，安稳敦厚', 'n'],
  ['栩', '木', '栩栩生动', 'n'], ['榛', '木', '榛果，丰实', 'n'],
  ['芸', '木', '芸香，清雅好学', 'f'], ['芷', '木', '白芷，芳洁', 'f'],
  ['芮', '木', '草初生，柔而韧', 'f'], ['若', '木', '若木，从容', 'f'],
  ['茜', '木', '茜草，明丽', 'f'], ['茵', '木', '绿茵，葱茏', 'f'],
  ['茗', '木', '茶芽，清雅', 'f'], ['莎', '木', '莎草，柔韧', 'f'],
  ['茉', '木', '茉莉，素净芬芳', 'f'], ['筱', '木', '小竹，清秀有节', 'f'],
  ['蓉', '木', '芙蓉，明艳', 'f'], ['萱', '木', '萱草，忘忧', 'f'],
  ['蕙', '木', '蕙兰，芳心', 'f'], ['蕊', '木', '花蕊，含秀', 'f'],
  ['菲', '木', '芳菲，繁茂', 'f'], ['蔓', '木', '藤蔓，绵延', 'f'],
  ['荣', '木', '繁荣，荣光', 'm'], ['茂', '木', '茂盛，丰隆', 'm'],
  ['栋', '木', '栋梁', 'm'], ['梁', '木', '桥梁、栋梁', 'm'],
  ['朴', '木', '质朴', 'm'], ['本', '木', '根本', 'm'],
  // 火
  ['炎', '火', '火盛，热烈', 'm'], ['灿', '火', '灿烂', 'n'],
  ['炫', '火', '光彩炫目', 'm'], ['炜', '火', '光明', 'm'],
  ['烨', '火', '火光盛明', 'm'], ['煜', '火', '照耀', 'm'],
  ['熙', '火', '光明和乐', 'n'], ['煊', '火', '温暖显赫', 'm'],
  ['焕', '火', '焕然一新', 'm'], ['熠', '火', '熠熠生辉', 'n'],
  ['炅', '火', '日光', 'n'], ['昱', '火', '日光，明亮', 'm'],
  ['晗', '火', '天将明', 'f'], ['旭', '火', '旭日初升', 'm'],
  ['昊', '火', '广大如天', 'm'], ['晟', '火', '光明兴盛', 'm'],
  ['晨', '火', '清晨', 'n'], ['景', '火', '光景、景仰', 'n'],
  ['曜', '火', '日光照耀', 'm'], ['曦', '火', '晨曦', 'n'],
  ['朗', '火', '明朗', 'm'], ['昭', '火', '昭明', 'n'],
  ['昕', '火', '黎明', 'f'], ['昀', '火', '日光', 'f'],
  ['暖', '火', '温暖', 'f'], ['灵', '火', '灵秀', 'f'],
  ['丹', '火', '赤诚', 'f'], ['彤', '火', '朱红', 'f'],
  ['冉', '火', '冉冉上升', 'f'], ['南', '火', '南方，向阳', 'n'],
  // 土
  ['坤', '土', '大地，厚德', 'm'], ['垚', '土', '山高', 'm'],
  ['培', '土', '培育', 'm'], ['城', '土', '城池，坚固', 'm'],
  ['域', '土', '疆域', 'm'], ['坚', '土', '坚定', 'm'],
  ['墨', '土', '笔墨，文气', 'n'], ['均', '土', '均衡', 'm'],
  ['坦', '土', '坦荡', 'm'], ['基', '土', '根基', 'm'],
  ['堂', '土', '堂堂正正', 'm'], ['圣', '土', '圣明', 'm'],
  ['在', '土', '存在、自在', 'n'], ['岳', '土', '山岳', 'm'],
  ['峰', '土', '山峰', 'm'], ['峻', '土', '高峻', 'm'],
  ['岚', '土', '山间雾气', 'f'], ['岩', '土', '岩石，刚毅', 'm'],
  ['崇', '土', '崇高', 'm'], ['岐', '土', '岐山，分岔有路', 'm'],
  ['屿', '土', '小岛', 'n'], ['磊', '土', '磊落', 'm'],
  ['尧', '土', '古圣王，高远', 'm'], ['圆', '土', '圆满', 'f'],
  ['恩', '土', '恩厚', 'n'], ['惟', '土', '思惟', 'm'],
  // 金
  ['锋', '金', '锋芒', 'm'], ['钢', '金', '刚强', 'm'],
  ['钧', '金', '权衡、钧衡', 'm'], ['铭', '金', '铭记', 'm'],
  ['锐', '金', '锐进', 'm'], ['锡', '金', '赐予', 'm'],
  ['锦', '金', '锦绣', 'n'], ['鑫', '金', '兴盛（三金）', 'm'],
  ['键', '金', '关键、强健', 'm'], ['鉴', '金', '明鉴', 'm'],
  ['钦', '金', '钦敬', 'm'], ['镇', '金', '镇守', 'm'],
  ['铮', '金', '铮铮有声', 'm'], ['钰', '金', '珍宝', 'n'],
  ['铠', '金', '铠甲', 'm'], ['珊', '金', '珊瑚', 'f'],
  ['珠', '金', '明珠', 'f'], ['琳', '金', '美玉', 'f'],
  ['琦', '金', '美玉、奇伟', 'n'], ['琪', '金', '美玉', 'f'],
  ['瑜', '金', '美玉、瑜亮', 'n'], ['瑞', '金', '祥瑞', 'n'],
  ['瑄', '金', '璧玉', 'f'], ['璇', '金', '美玉', 'f'],
  ['璟', '金', '玉光', 'n'], ['璐', '金', '美玉', 'f'],
  ['瑾', '金', '美玉，谨守', 'f'], ['珏', '金', '双玉', 'n'],
  ['环', '金', '圆环，周全', 'f'], ['玲', '金', '玲珑', 'f'],
  ['珑', '金', '玲珑', 'f'], ['瑶', '金', '瑶华', 'f'],
  ['莹', '金', '晶莹', 'f'], ['铎', '金', '铃铎，传声', 'm'],
  // 水
  ['江', '水', '江河，开阔', 'm'], ['河', '水', '河流', 'm'],
  ['海', '水', '海纳百川', 'm'], ['洋', '水', '海洋，宽广', 'n'],
  ['波', '水', '波澜', 'm'], ['涛', '水', '波涛', 'm'],
  ['涵', '水', '包涵、涵养', 'f'], ['清', '水', '清澈', 'n'],
  ['澈', '水', '澄澈', 'm'], ['澄', '水', '澄明', 'n'],
  ['润', '水', '温润', 'm'], ['泽', '水', '恩泽', 'm'],
  ['沛', '水', '充沛', 'm'], ['沁', '水', '沁润', 'f'],
  ['泓', '水', '水深而广', 'm'], ['泉', '水', '源泉', 'n'],
  ['汐', '水', '潮汐', 'f'], ['淇', '水', '淇水', 'f'],
  ['鸿', '水', '鸿鹄、宏大', 'm'], ['滋', '水', '滋润', 'n'],
  ['淼', '水', '水势浩渺', 'n'], ['雨', '水', '甘霖', 'n'],
  ['雪', '水', '洁白', 'f'], ['霖', '水', '甘霖', 'm'],
  ['霏', '水', '雨雪纷飞', 'f'], ['露', '水', '露华', 'f'],
  ['霆', '水', '雷霆', 'm'], ['雯', '水', '云纹', 'f'],
  ['霓', '水', '虹霓', 'f'], ['湉', '水', '水流平缓', 'f'],
  // 常用名用字补录
  ['沐', '水', '沐浴，受润泽', 'n'], ['宸', '木', '屋宇、北极星所居，喻尊贵', 'm'],
  ['轩', '土', '高轩，气宇轩昂', 'm'], ['逸', '土', '安逸、超逸', 'm'],
  ['然', '火', '自然、坦然', 'n'], ['承', '金', '承继担当', 'm'],
  ['语', '木', '言语，温言', 'f'], ['诺', '火', '诺言，信守', 'n'],
  ['诗', '金', '诗书，文气', 'f'], ['梦', '木', '梦想', 'f'],
  ['思', '金', '思虑，才思', 'n'], ['悦', '金', '喜悦', 'f'],
  ['欣', '木', '欢欣', 'f'], ['嘉', '木', '嘉美', 'n'],
  ['佳', '木', '佳好', 'f'], ['博', '水', '博学', 'm'],
  ['文', '水', '文采', 'n'], ['睿', '金', '睿智', 'm'],
  ['宇', '土', '器宇、宇宙', 'm'], ['亦', '土', '也，从容', 'n'],
  ['知', '火', '知晓，明理', 'n'], ['星', '火', '星辰', 'n'],
  ['月', '木', '明月', 'f'], ['言', '木', '言语，信', 'n'],
  ['和', '水', '和顺', 'n'], ['安', '土', '安宁', 'n'],
  ['宁', '火', '安宁', 'f'],
  // ── 扩充：木 ──
  ['林', '木', '林木成片，茂盛有荫', 'n'], ['森', '木', '众木成林，森然', 'n'],
  ['枝', '木', '枝条，生发', 'n'], ['果', '木', '果实，有成', 'n'],
  ['禾', '木', '禾苗，五谷初生', 'n'], ['秀', '木', '禾吐穗，秀美出众', 'n'],
  ['穗', '木', '谷穗，丰实', 'n'], ['稼', '木', '庄稼，耕作有成', 'm'],
  ['颖', '木', '禾颖，聪颖', 'n'], ['苗', '木', '苗裔，初生有生机', 'n'],
  ['菁', '木', '菁华，草木茂盛', 'f'], ['菡', '木', '荷花含苞', 'f'],
  ['蕴', '木', '蕴积，含而不露', 'f'], ['蕾', '木', '花蕾，待放', 'f'],
  ['薇', '木', '蔷薇，细而韧', 'f'], ['薏', '木', '薏苡，清润', 'f'],
  ['菀', '木', '草木茂盛', 'f'], ['荷', '木', '荷花，出淤泥', 'f'],
  ['莲', '木', '莲花，清直', 'f'], ['菱', '木', '菱角，水生', 'f'],
  ['苇', '木', '芦苇，柔韧', 'n'], ['荻', '木', '荻草，秋声', 'n'],
  ['筠', '木', '竹皮，竹之青', 'n'], ['笛', '木', '竹笛，清音', 'n'],
  ['杉', '木', '杉木，挺拔', 'n'], ['柠', '木', '柠檬，清新', 'f'],
  ['桢', '木', '桢干，栋梁材', 'm'], ['樾', '木', '树荫，庇下', 'm'],
  ['柘', '木', '柘木，坚韧', 'n'], ['权', '木', '权衡，执中', 'm'],
  ['材', '木', '木材，成材', 'm'], ['杭', '木', '苏杭，舟行', 'n'],
  ['枚', '木', '衔枚，静而进', 'n'], ['梧', '木', '梧桐，栖凤', 'n'],
  ['竹', '木', '竹，有节而虚心', 'n'], ['简', '木', '简朴，简静', 'n'],
  ['策', '木', '策谋，鞭策', 'm'], ['筹', '木', '筹算，谋划', 'm'],
  ['芬', '木', '芬芳', 'f'], ['芳', '木', '芳华', 'f'],
  ['花', '木', '花，明媚', 'f'], ['菊', '木', '菊花，晚节', 'f'],
  ['兰', '木', '兰花，幽香', 'f'], ['芝', '木', '芝兰，瑞草', 'f'],
  ['芹', '木', '芹献，谦诚', 'f'], ['荃', '木', '荃草，香草', 'f'],
  ['萃', '木', '荟萃，聚合', 'n'], ['蓁', '木', '蓁蓁，草木盛', 'n'],
  ['荞', '木', '荞麦，实而不华', 'f'], ['莞', '木', '莞尔，浅笑', 'f'],
  ['萦', '木', '萦绕，绵长', 'f'], ['蔚', '木', '蔚然，文采盛', 'n'],
  ['芃', '木', '芃芃，草木茂', 'n'], ['芩', '木', '黄芩，草本', 'f'],
  ['苡', '木', '薏苡，清润', 'f'], ['莱', '木', '莱草，野而秀', 'n'],
  ['萌', '木', '萌芽，生机', 'n'], ['葆', '木', '永葆，守而不失', 'n'],
  ['萧', '木', '萧然，清疏', 'n'], ['樟', '木', '樟木，香而久', 'n'],
  ['樱', '木', '樱花，明丽', 'f'], ['栎', '木', '栎树，坚实', 'n'],
  ['棹', '木', '舟棹，行水', 'n'], ['楸', '木', '楸树，高直', 'n'],
  ['槐', '木', '槐树，三公之位', 'n'], ['橙', '木', '橙，明暖', 'n'],
  ['檀', '木', '檀香，沉静', 'n'],
  // ── 扩充：火 ──
  ['丰', '火', '丰盛、丰盈（繁体豐从豆，归火）', 'n'], ['日', '火', '太阳，光明', 'm'],
  ['阳', '火', '阳光，向阳而生', 'm'], ['光', '火', '光明', 'n'],
  ['亮', '火', '明亮，爽朗', 'm'], ['明', '火', '光明、明理', 'n'],
  ['晶', '火', '晶莹，三光', 'f'], ['晴', '火', '晴朗，天开', 'f'],
  ['夏', '火', '夏天，盛大', 'n'], ['智', '火', '智慧，明达', 'm'],
  ['卓', '火', '卓越，卓立', 'm'], ['乐', '火', '和乐', 'n'],
  ['恺', '火', '恺悌，和乐', 'm'], ['恬', '火', '恬静', 'f'],
  ['甜', '火', '甜美', 'f'], ['亭', '火', '亭亭，端立', 'f'],
  ['俊', '火', '俊朗，才俊', 'm'], ['丙', '火', '天干丙，阳火', 'm'],
  ['丁', '火', '天干丁，阴火', 'n'], ['鼎', '火', '鼎立，厚重', 'm'],
  ['陶', '火', '陶然，自得', 'n'], ['熹', '火', '熹微，晨光', 'n'],
  ['炀', '火', '火旺，炽盛', 'm'], ['烜', '火', '烜赫，显明', 'm'],
  ['暻', '火', '日光', 'n'], ['晖', '火', '日晖，光彩', 'n'],
  ['晔', '火', '光晔，明盛', 'n'], ['旻', '火', '秋天，天高', 'm'],
  ['晏', '火', '晏然，安和', 'n'], ['晓', '火', '拂晓，天将明', 'f'],
  ['暄', '火', '温暖，日暖', 'f'], ['昆', '火', '昆山，同也', 'm'],
  ['伶', '火', '伶俐，聪敏', 'f'],
  // ── 扩充：土 ──
  ['山', '土', '山，稳重', 'm'], ['岸', '土', '岸然，独立', 'm'],
  ['岑', '土', '小山，高而静', 'n'], ['巍', '土', '巍峨，高大', 'm'],
  ['嵩', '土', '嵩山，高峻', 'm'], ['岭', '土', '山岭，绵延', 'n'],
  ['奥', '土', '深奥，蕴藉', 'm'], ['宜', '土', '宜然，合度', 'n'],
  ['容', '土', '包容，容仪', 'n'], ['意', '土', '心意，诚意', 'f'],
  ['依', '土', '依倚，亲近', 'f'], ['悠', '土', '悠然，从容', 'f'],
  ['维', '土', '维系，纲维', 'n'], ['纬', '土', '经纬，有条', 'n'],
  ['永', '土', '永恒，久长', 'n'], ['远', '土', '高远', 'm'],
  ['辰', '土', '星辰、辰时', 'm'], ['壁', '土', '壁立，端正', 'm'],
  ['田', '土', '田野，耕获', 'm'], ['由', '土', '由来，自得', 'n'],
  ['画', '土', '图画，文采', 'f'], ['延', '土', '延展，绵长', 'm'],
  ['建', '土', '建立，树也', 'm'], ['音', '土', '音声，和鸣', 'f'],
  ['韵', '土', '韵致，余响', 'f'], ['玮', '土', '美玉，珍奇', 'm'],
  ['雍', '土', '雍容，和穆', 'm'], ['懿', '土', '懿德，美善', 'f'],
  // ── 扩充：金 ──
  ['金', '金', '金，坚而贵', 'm'], ['秋', '金', '秋收、成熟（秋属金，肃而收）', 'n'],
  ['书', '金', '书卷，文墨', 'n'], ['舒', '金', '舒展，从容', 'n'],
  ['善', '金', '善良，善成', 'n'], ['信', '金', '诚信，符信', 'm'],
  ['修', '金', '修远，修身', 'm'], ['素', '金', '素雅，本色', 'f'],
  ['静', '金', '安静，沉静', 'f'], ['心', '金', '心志，中藏', 'f'],
  ['新', '金', '新意，日新', 'n'], ['正', '金', '正直，端正', 'm'],
  ['世', '金', '世代，绵延', 'm'], ['少', '金', '少年，少壮', 'm'],
  ['西', '金', '西方，金位', 'n'], ['白', '金', '洁白，素净', 'n'],
  ['辛', '金', '天干辛，阴金', 'n'], ['成', '金', '成器，成事', 'm'],
  ['利', '金', '利落，锋利', 'm'], ['剑', '金', '剑，刚锐', 'm'],
  ['刚', '金', '刚强，不屈', 'm'], ['则', '金', '法则，有度', 'm'],
  ['初', '金', '初心，开端', 'n'], ['硕', '金', '硕大，学殖', 'm'],
  ['尚', '金', '崇尚，尚贤', 'n'], ['臣', '金', '臣，佐事', 'm'],
  ['川', '金', '川流，通达', 'n'], ['舟', '金', '舟行，济渡', 'n'],
  ['州', '金', '州，聚落', 'n'], ['祖', '金', '祖德，源远', 'm'],
  ['祥', '金', '吉祥，祥瑞', 'n'], ['禄', '金', '福禄，俸给', 'm'],
  ['禧', '金', '禧庆，福', 'n'], ['珍', '金', '珍宝，珍重', 'f'],
  ['宣', '金', '宣明，布达', 'n'], ['序', '金', '秩序，庠序', 'n'],
  ['谦', '金', '谦逊，有终', 'm'], ['赞', '金', '赞美，佐成', 'm'],
  ['超', '金', '超越，越过', 'm'], ['锴', '金', '精铁，坚刚', 'm'],
  // ── 扩充：水 ──
  ['水', '水', '水，润下', 'n'], ['冰', '水', '冰清，澄澈', 'f'],
  ['洁', '水', '洁净，洁身', 'f'], ['浩', '水', '浩大，广远', 'm'],
  ['瀚', '水', '浩瀚，无涯', 'm'], ['渊', '水', '渊深，有本', 'm'],
  ['澜', '水', '波澜，壮阔', 'n'], ['潮', '水', '潮涌，有信', 'n'],
  ['溪', '水', '溪流，清浅', 'f'], ['湘', '水', '湘水，清深', 'f'],
  ['渝', '水', '渝水，守而不变', 'n'], ['深', '水', '深厚，深藏', 'm'],
  ['湛', '水', '湛然，清深', 'm'], ['汇', '水', '汇聚，会归', 'n'],
  ['洲', '水', '洲渚，水中地', 'n'], ['湾', '水', '水湾，曲处', 'f'],
  ['云', '水', '云行，舒卷', 'n'], ['风', '水', '风雅，流动', 'n'],
  ['北', '水', '北方，水位', 'n'], ['冬', '水', '冬藏，静敛', 'f'],
  ['玄', '水', '玄远，幽深', 'n'], ['子', '水', '子，初生', 'm'],
  ['平', '水', '平和，坦易', 'n'], ['方', '水', '方正，有隅', 'n'],
  ['帆', '水', '风帆，顺行', 'n'], ['航', '水', '航行，济远', 'm'],
  ['敏', '水', '敏思，捷悟', 'f'], ['慧', '水', '慧心，明彻', 'f'],
  ['惠', '水', '惠泽，施与', 'f'], ['霈', '水', '霈雨，丰沛', 'm'],
  ['灏', '水', '灏气，广大', 'm'], ['湄', '水', '水湄，岸边', 'f'],
  ['滨', '水', '水滨，近水', 'n'], ['洛', '水', '洛水，清流', 'n'],
  ['津', '水', '津渡，要处', 'n'], ['泊', '水', '淡泊，自守', 'm'],
  ['沧', '水', '沧海，苍茫', 'm'], ['浦', '水', '浦，水滨', 'n'],
];

export const CHAR_LIB = [...BASE_CHAR_LIB, ...EXTRA_LIB];

const EL_INDEX = new Map();
const EXTRA_INDEX = new Map();
for (const [c, py, tone, st] of READING) {
  if (!EXTRA_INDEX.has(c)) EXTRA_INDEX.set(c, { py, tone, st });
}
for (const c of CHAR_LIB) {
  if (!EL_INDEX.has(c[0])) {
    const x = EXTRA_INDEX.get(c[0]) || {};
    EL_INDEX.set(c[0], {
      c: c[0], el: c[1], meaning: c[2], g: c[3], order: EL_INDEX.size,
      py: x.py || null, tone: x.tone || null, strokes: x.st || null,
    });
  }
}

const NUM_ELEMENT = { 1: '木', 2: '木', 3: '火', 4: '火', 5: '土', 6: '土', 7: '金', 8: '金', 9: '水', 0: '水' };
const WX_REL = (a, b) => (a === b ? '同' : SHENG[a] === b ? '生' : KE[a] === b ? '克' : SHENG[b] === a ? '被生' : '被克');

/** 数理超过 81 按传统「减 80 循环」取（如 104 → 24）。 */
export function shuliOf(n) {
  // 用取模代替 while 递减：strokeOverrides 允许用户给任意正整数，
  // 以前给 1e12 会在这里空转一百多亿次，整次排盘卡死。
  const x = n > 81 ? ((n - 1) % 80) + 1 : n;
  if (!(x >= 1)) return null;
  const row = SHULI_81[x];
  return row ? { num: x, level: row[0], name: row[1] } : null;
}

/** 合并两处笔画覆盖：surnameStrokes（按姓给的）+ strokeOverrides（逐字覆盖），后者优先。
 *  笔画值允许数字串（`{"秋":"9"}`）：模型经 JSON 传参时常见，只在入口归一还不够——
 *  这里再兜一层，免得「用户给了笔画却被静默按字库算」这种错法又冒出来。 */
function overridesOf(input) {
  const out = {};
  for (const src of [input && input.surnameStrokes, input && input.strokeOverrides]) {
    if (!src || typeof src !== 'object') continue;
    for (const [k, raw] of Object.entries(src)) {
      const v = typeof raw === 'string' ? Number(raw.trim()) : raw;
      if (Number.isInteger(v) && v > 0) out[k] = v;
    }
  }
  return Object.keys(out).length ? out : undefined;
}

function strokeOf(ch, overrides, kind) {
  if (overrides && Number.isInteger(overrides[ch]) && overrides[ch] > 0) {
    return { strokes: overrides[ch], source: 'user' };
  }
  const info = EL_INDEX.get(ch);
  if (info && info.strokes) return { strokes: info.strokes, source: 'lib' };
  if (kind === 'surname' && SURNAME_STROKES[ch]) return { strokes: SURNAME_STROKES[ch], source: 'surname' };
  return null;
}

function readingOf(ch, kind) {  const info = EL_INDEX.get(ch);
  if (info && info.py) return { py: info.py, tone: info.tone };
  if (kind === 'surname' && SURNAME_READING[ch]) {
    const [py, tone] = SURNAME_READING[ch];
    return { py, tone };
  }
  return null;
}

/**
 * 五格剖象：天格 / 人格 / 地格 / 外格 / 总格 + 81 数理 + 三才。
 * 单姓单名、单姓双名、复姓都按通行算法；任一字缺笔画就整体返回 uncomputable，不半算。
 * @param {string} surname
 * @param {string} given
 * @param {Object<string, number>} [overrides] 字 → 康熙笔画，覆盖数据表（会被标为「用户指定」）
 */
export function wuge(surname, given, overrides) {
  const s = [...String(surname || '')];
  const g = [...String(given || '')];
  if (!s.length || !g.length) return { available: false, reason: '需要姓与名才能排五格' };
  if (s.length > 2) return { available: false, reason: '姓超过两字：五格只算单姓与常见复姓' };

  // 复姓两字的笔画取自复姓表（逐字存，人格要用姓末字）；表里有但用户又覆盖时以用户为准
  const dbl = s.length === 2 ? DOUBLE_SURNAMES[surname] : null;
  const useDbl = dbl && !s.some((ch) => overrides && overrides[ch]);
  const sInfo = useDbl
    ? dbl.s.map((n) => ({ strokes: n, source: 'table' }))
    : s.map((ch) => strokeOf(ch, overrides, 'surname'));
  const gInfo = g.map((ch) => strokeOf(ch, overrides, 'given'));
  const missing = [...s, ...g].filter((ch, i) => !(i < s.length ? sInfo[i] : gInfo[i - s.length]));
  if (missing.length) {
    return {
      available: false,
      reason: `这些字没有康熙笔画数据，五格算不了：${missing.join('、')}——可用 strokeOverrides 传入笔画后再算`,
      missing,
    };
  }

  const sStroke = sInfo.map((x) => x.strokes);
  const gStroke = gInfo.map((x) => x.strokes);
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const isDouble = s.length === 2;
  const tian = isDouble ? sum(sStroke) : sStroke[0] + 1;
  const ren = sStroke[s.length - 1] + gStroke[0];
  const di = sum(gStroke) + (g.length === 1 ? 1 : 0);
  const zong = sum(sStroke) + sum(gStroke);
  // 单姓单名没有「外侧」，通行本固定记 2；其余情形（单姓双名 / 复姓单名 / 复姓双名）都是 总−人+1
  const wai = s.length === 1 && g.length === 1 ? 2 : zong - ren + 1;

  const rows = [['天格', tian], ['人格', ren], ['地格', di], ['外格', wai], ['总格', zong]].map(([key, n]) => ({
    key, strokes: n, ...shuliOf(n),
    // 通行本 81 数理简释（原字库只有吉凶档位与四字名称）
    detail: SHULI_81_DETAIL[shuliOf(n) ? shuliOf(n).num : 0] || '',
  }));
  const sancaiNums = [tian, ren, di].map((n) => n % 10);
  const sancaiEl = sancaiNums.map((n) => NUM_ELEMENT[n]);
  const rels = [
    { pair: '天与人', rel: WX_REL(sancaiEl[0], sancaiEl[1]) },
    { pair: '人与地', rel: WX_REL(sancaiEl[1], sancaiEl[2]) },
  ];
  const ordered = sancaiEl[0] === sancaiEl[1] && sancaiEl[1] === sancaiEl[2]
    ? '三才同气，气脉集中'
    : rels.every((x) => x.rel === '生' || x.rel === '被生' || x.rel === '同')
      ? '一路相生，传统看作顺遂'
      : rels.every((x) => x.rel === '克' || x.rel === '被克')
        ? '相连相克，传统看作内外拉扯'
        : `${rels.map((x) => `${x.pair}${x.rel}`).join('、')}，吉凶各派看法不一`;

  const source = [...sInfo, ...gInfo].some((x) => x.source === 'user') ? 'mixed' : 'table';
  return {
    available: true,
    surnameStyle: isDouble ? '复姓' : '单姓',
    strokes: [
      ...s.map((ch, i) => ({ char: ch, strokes: sInfo[i].strokes, source: sInfo[i].source, kind: '姓' })),
      ...g.map((ch, i) => ({ char: ch, strokes: gInfo[i].strokes, source: gInfo[i].source, kind: '名' })),
    ],
    rows,
    sancai: {
      elements: sancaiEl,
      text: `${sancaiEl.join('')}（${ordered}）`,
      relations: rels,
    },
    summary: rows.map((r) => `${r.key}${r.strokes}${r.level}`).join('　'),
    source,
  };
}

const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];

/** 按拼写切声母韵母：先匹配双字母声母（zh/ch/sh），其余取单字母；y/w 按拼写当声母处理。 */
export function splitPinyin(py) {
  const p = String(py || '').toLowerCase();
  for (const ini of INITIALS) {
    if (p.startsWith(ini)) return { ini, fin: p.slice(ini.length) };
  }
  return { ini: '', fin: p };
}

const TONE_LABEL = { 1: '一', 2: '二', 3: '三', 4: '四' };

/**
 * 音韵的机械检查：全名同调 / 相邻同声母 / 相邻同韵母 / 相邻同音（叠字）。
 * 只报可数的事实，不替人判断好不好听，也不查语义谐音（那需要词库，没做就说没做）。
 * surnameLen：姓占几个字（复姓传 2），这些位置才允许查姓氏表读音——葛、拉 这类字不在起名用字库里。
 */
export function phonetics(fullName, surnameLen = 1) {
  const chars = [...String(fullName || '')];
  if (chars.length < 2) return { available: false, reason: '至少两个字才谈得上音韵' };
  const surLen = Math.min(Math.max(1, surnameLen | 0), chars.length);
  const items = chars.map((ch, i) => {
    const r = readingOf(ch, i < surLen ? 'surname' : 'given');
    return r ? { char: ch, py: r.py, tone: r.tone, ...splitPinyin(r.py) } : { char: ch, py: null, tone: null, ini: null, fin: null };
  });
  const missing = items.filter((x) => !x.py).map((x) => x.char);
  if (missing.length) {
    return { available: false, reason: `这些字没有读音数据：${missing.join('、')}`, missing };
  }

  const issues = [];
  const tones = new Set(items.map((x) => x.tone));
  if (tones.size === 1 && items.length >= 2) {
    issues.push({ type: 'tone', text: `全名都是${TONE_LABEL[items[0].tone]}声，声调没有起伏` });
  }
  for (let i = 1; i < items.length; i++) {
    const a = items[i - 1];
    const b = items[i];
    if (a.py === b.py && a.tone === b.tone) {
      issues.push({ type: 'same', text: `「${a.char}${b.char}」同音同调（叠字或撞音）` });
      continue;
    }
    if (a.ini && a.ini === b.ini) issues.push({ type: 'initial', text: `「${a.char}${b.char}」同声母 ${a.ini}` });
    if (a.fin === b.fin) issues.push({ type: 'final', text: `「${a.char}${b.char}」同韵母 ${a.fin}` });
  }
  const inis = new Set(items.map((x) => x.ini).filter(Boolean));
  if (items.length >= 3 && inis.size === 1) {
    issues.push({ type: 'initial', text: `三字同声母 ${[...inis][0]}，连着读容易黏在一起` });
  }
  const level = issues.length === 0 ? '顺口' : issues.length === 1 ? '略拗' : '拗口';
  const alt = chars.slice(0, surLen)
    .filter((ch) => SURNAME_READING[ch] && SURNAME_ALT_READING[ch])
    .map((ch) => ({ char: ch, py: SURNAME_ALT_READING[ch][0], tone: SURNAME_ALT_READING[ch][1] }));
  return {
    available: true,
    chars: items.map((x) => ({ char: x.char, py: x.py, tone: x.tone })),
    tonePattern: items.map((x) => x.tone).join('-'),
    issues,
    alt,
    level,
  };
}

/** 用户可自带某字的五行（字库未收时用，按你信的那派算；传了就算「用户指定」）。 */
function userElement(input, ch) {
  const map = input && input.charElements;
  if (!map || typeof map !== 'object') return null;
  const v = map[ch];
  return ALL.includes(v) ? v : null;
}

/** 喜用五行里挑几个可替换的常用字（同性别倾向优先），给未收录字一个落点。 */
function suggestFor(element, genderPref, exclude, count = 3) {
  const pool = CHAR_LIB.filter((c) => c[1] === element && !exclude.has(c[0]));
  pool.sort((a, b) => {
    const fit = (x) => (x[3] === genderPref || x[3] === 'n' ? 1 : 0);
    const common = (x) => (COMMON_NAME_CHARS.has(x[0]) ? 1 : 0);
    return (common(b) - common(a)) || (fit(b) - fit(a));
  });
  return pool.slice(0, count).map((c) => ({ char: c[0], element: c[1], meaning: c[2] }));
}

const KIND_LABEL = { m: '男', f: '女', n: '中' };

/** 喜用五行（简化判定：旺衰 + 生克泄耗）。 */
export function favorableElements(strength) {
  const level = strength && strength.level ? strength.level : null;
  const dayEl = strength && strength.dayElement ? strength.dayElement : null;
  if (!dayEl || !level) return { list: ALL.slice(), basis: '未取得旺衰：不筛五行，只做用字与字义建议' };
  if (level === '身强' || level === '偏强') {
    return {
      list: [KE_BY[dayEl], SHENG[dayEl], KE[dayEl]].filter(Boolean),
      basis: `${level}（${dayEl}）：宜克、泄、耗——用${KE_BY[dayEl]}（克我）、${SHENG[dayEl]}（我生）、${KE[dayEl]}（我克）`,
    };
  }
  if (level === '身弱' || level === '偏弱') {
    return {
      list: [dayEl, SHENG_BY[dayEl]].filter(Boolean),
      basis: `${level}（${dayEl}）：宜生、扶——用${dayEl}（同我）、${SHENG_BY[dayEl]}（生我）`,
    };
  }
  return { list: ALL.slice(), basis: `${level}：中和不偏，五行皆可用，以字义与音形为先` };
}


/** 起名风格归一：接受英文 key 与「现代型 / 温润型 / 大气型 / 诗意型」。 */
export function normalizeStyle(v) {
  if (v == null || v === '') return null;
  const k = String(v).trim().toLowerCase();
  const alias = {
    modern: 'modern', '现代': 'modern', '现代型': 'modern', '时尚': 'modern', '简洁': 'modern',
    gentle: 'gentle', '温润': 'gentle', '温润型': 'gentle', '温婉': 'gentle', '雅致': 'gentle',
    grand: 'grand', '大气': 'grand', '大气型': 'grand', '开阔': 'grand', '格局': 'grand',
    poetic: 'poetic', '诗意': 'poetic', '诗意型': 'poetic', '古风': 'poetic', '诗书': 'poetic',
  };
  const out = alias[k] || null;
  if (!out) throw fail('E_INPUT', `起名 style 只支持 modern / gentle / grand / poetic（现代型 / 温润型 / 大气型 / 诗意型），收到「${String(v).slice(0, 24)}」`);
  return out;
}

/** 由八字年支取生肖档案（立春换年口径，与八字盘一致）。 */
function zodiacProfileOf(bazi) {
  const branch = bazi && bazi.pillars && bazi.pillars.year && bazi.pillars.year.branch;
  return branch && ZODIAC_BY_BRANCH[branch] ? ZODIAC_BY_BRANCH[branch] : null;
}

/** 单字卡片：保留原有字段，补读音/声调/康熙笔画/偏旁标签/风格标签/常用度。 */
function describeChar(ch, opts) {
  const o = opts || {};
  const hasBirth = o.hasBirth === true;
  const favorable = Array.isArray(o.favorable) ? o.favorable : [];
  const info = charInfo(ch);
  const givenEl = userElement(o.input, ch);
  let out;
  if (info) {
    out = {
      char: ch, element: info.el, meaning: info.meaning,
      genderHint: KIND_LABEL[info.g], favorable: hasBirth ? favorable.includes(info.el) : null,
      source: 'lib', note: null,
    };
  } else if (givenEl) {
    out = {
      char: ch, element: givenEl, meaning: '字库未收录；五行按你指定的「' + givenEl + '」计',
      genderHint: null, favorable: hasBirth ? favorable.includes(givenEl) : null,
      source: 'user', note: '此字五行由调用方指定，不是字库推断',
    };
  } else {
    out = {
      char: ch, element: '未收录', meaning: '字库未收录，未推断五行（不猜）',
      genderHint: null, favorable: null, source: 'none',
      note: hasBirth ? '若想贴合命局，可换用下面的同喜用字' : '字库未收录：给出生辰后可以看同喜用的替换字',
      suggest: hasBirth && o.withSuggest !== false
        ? favorable.flatMap((el) => suggestFor(el, o.genderPref || 'm', o.taken || new Set(), 2))
        : [],
    };
  }
  const stroke = strokeOf(ch, o.overrides, o.kind || 'given');
  const reading = info && info.py ? { pinyin: info.py, tone: info.tone } : null;
  return {
    ...out,
    pinyin: reading ? reading.pinyin : null,
    tone: reading ? reading.tone : null,
    strokes: stroke ? stroke.strokes : null,
    strokeSource: stroke ? stroke.source : null,
    components: componentsOf(ch),
    styleTags: info ? styleHitsOfChar(ch, info.meaning) : [],
    common: COMMON_NAME_CHARS.has(ch),
    imagery: CHAR_IMAGERY[ch] || '',
  };
}

/** 生肖用字匹配：五行 + 已收录偏旁（不重新判字之五行）。 */
function zodiacAssess(profile, chars) {
  if (!profile || !Array.isArray(chars) || !chars.length) return null;
  let judged = 0;
  let favEl = 0;
  let badEl = 0;
  const favorHits = new Set();
  const avoidHits = new Set();
  const elFavor = [];
  const elAvoid = [];
  const details = chars.map((c) => {
    const el = c.element;
    const comps = c.components || componentsOf(c.char);
    const fc = comps.filter((t) => profile.favorComponents.includes(t));
    const ac = comps.filter((t) => profile.avoidComponents.includes(t));
    fc.forEach((t) => favorHits.add(t));
    ac.forEach((t) => avoidHits.add(t));
    let eFit = 0;
    if (el && el !== '未收录') {
      judged++;
      if (profile.favorElements.includes(el)) { eFit = 1; favEl++; elFavor.push(el); }
      else if (profile.avoidElements.includes(el)) { eFit = -1; badEl++; elAvoid.push(el); }
    }
    if (fc.length || ac.length) judged++;
    return { char: c.char, element: el, elementFit: eFit, favorComponents: fc, avoidComponents: ac };
  });
  if (!judged) {
    return {
      available: false, name: profile.name, branch: profile.branch, element: profile.element,
      score: null, reason: '名字用字都没有可判五行或偏旁数据，生肖匹配未评分',
      traits: profile.traits, advice: profile.advice,
    };
  }
  // 中性基准落在「平」档：没命中宜忌不等于需要留意。
  let score = 68 + favEl * 12 - badEl * 15 + (favorHits.size ? 8 : 0) - (avoidHits.size ? 12 : 0);
  // 回避项一票扣分封顶，不因多命中几个同类部件而无限放大
  score = Math.max(8, Math.min(98, score));
  const level = score >= 82 ? '较合' : score >= 66 ? '平' : '需留意';
  const bits = [];
  if (elFavor.length) bits.push(`五行 ${[...new Set(elFavor)].join('、')} 在宜用之列`);
  if (elAvoid.length) bits.push(`五行 ${[...new Set(elAvoid)].join('、')} 落在少用之列`);
  if (favorHits.size) bits.push(`偏旁命中宜用：${[...favorHits].join('、')}`);
  if (avoidHits.size) bits.push(`偏旁命中忌用：${[...avoidHits].join('、')}`);
  if (!bits.length) bits.push('未命中已整理的宜忌部件，按中性看');
  return {
    available: true,
    name: profile.name, branch: profile.branch, element: profile.element,
    traits: profile.traits, favorElements: profile.favorElements, avoidElements: profile.avoidElements,
    score, level,
    text: `生肖${profile.name}（${profile.branch}·${profile.element}）：${bits.join('；')}。`,
    matches: {
      elements: { favor: [...new Set(elFavor)], avoid: [...new Set(elAvoid)] },
      components: { favor: [...favorHits], avoid: [...avoidHits] },
    },
    chars: details,
    advice: profile.advice,
    note: '生肖宜忌取通行口诀（本气五行 + 生克扶抑 + 字形偏旁），各派有异；只作筛选提示。',
  };
}

const SANCAI_SECTION_LABELS = ['总论', '性格', '意志', '事业', '家庭', '婚姻', '子女', '社交', '精神', '财运', '健康', '老运'];
const E_TRAIT = {
  木: '木主仁，生发舒展，重成长与原则',
  火: '火主礼，明朗热烈，重表达与行动',
  土: '土主信，厚重承载，重稳定与信用',
  金: '金主义，刚毅决断，重条理与担当',
  水: '水主智，灵动通达，重思考与变通',
};
const REL_CN = { 生: '相生', 克: '相克', 同: '同气', 被生: '被生', 被克: '被克' };

/** 三才十二项简断：由三才五行与两组生克关系按固定模板生成，不查个人八字。 */
export function sancaiSections(wu) {
  if (!wu || !wu.available || !wu.sancai || !Array.isArray(wu.sancai.elements)) return null;
  const [t, r, d] = wu.sancai.elements;
  const rels = wu.sancai.relations || [];
  const rel1 = rels[0] ? rels[0].rel : '同';
  const rel2 = rels[1] ? rels[1].rel : '同';
  const good = [rel1, rel2].filter((x) => x === '生' || x === '被生' || x === '同').length;
  const bad = [rel1, rel2].filter((x) => x === '克' || x === '被克').length;
  const tone = good === 2 ? '顺' : bad === 2 ? '逆' : 'mixed';
  const toneLabel = tone === '顺' ? '偏顺' : tone === '逆' ? '偏逆' : '吉凶参半';
  const elements = `${t}／${r}／${d}`;
  const r1 = REL_CN[rel1] || rel1;
  const r2 = REL_CN[rel2] || rel2;
  const help1 = rel1 === '生' || rel1 === '被生' || rel1 === '同';
  const help2 = rel2 === '生' || rel2 === '被生' || rel2 === '同';
  const one = {
    总论: tone === '顺'
      ? `三才 ${elements}（天${t}·人${r}·地${d}），天人、人地两组关系以相生同类为主，外部条件、自身行动与家庭根基较能衔接；属三才配置里的顺格。`
      : tone === '逆'
        ? `三才 ${elements}（天${t}·人${r}·地${d}），天与人${r1}、人与地${r2}，两组都偏克，外部要求与自身节奏容易拉扯；传统视为三才逆格，更依赖后天沟通与选择。`
        : `三才 ${elements}（天${t}·人${r}·地${d}），天与人${r1}、人与地${r2}，一边有助、一边有制，属吉凶参半之格；取长补短比硬碰更合适。`,
    性格: `人格属${r}，${E_TRAIT[r]}；天格属${t}与之${r1}，${help1 ? '待人处事先讲和气与秩序，容易得到长辈或环境的理解。' : '对外表达与内在节奏未必同步，遇到强势环境时更要有自己的定盘星。'}`,
    意志: good >= 1
      ? '有支撑的一侧能提供耐力，遇事倾向先稳住再推进；顺境中要防松劲，逆境中反能沉住气。'
      : '外部助力偏少，意志更靠自我训练；目标一旦拆小、节奏稳定，反而比一味硬扛走得更远。',
    事业: rel1 === '被生'
      ? `天格${t}与人格${r}为${r1}（人格生天格），个人投入较容易先流向平台或他人；适合方向清楚、能长期积累专业与口碑的岗位，也要守住自己的节奏和回报。`
      : help1
        ? `天格${t}对人格${r}为${r1}，外部平台、长辈或组织关系较易给到台阶；适合在规则清楚、能积累口碑的环境里做长线。`
        : `天格${t}对人格${r}为${r1}，外部环境给的压力多于现成助力；选平台宜看长期机制，先立专业再谈扩张。`,
    家庭: help2
      ? `人格${r}与地格${d}为${r2}，家庭根基与自身行动较能互相成全；成家后重分工、留出各自空间更顺。`
      : `人格${r}与地格${d}为${r2}，家内事务容易消耗个人精力；重大决定宜先把账目、边界和照护责任说清。`,
    婚姻: good === 2
      ? '三才偏顺，亲密关系里较容易形成互相补位的分工；仍要看双方八字与沟通，三才只作参考。'
      : bad === 2
        ? '三才偏逆，亲密关系里对节奏和边界更敏感；把期待说具体、少用猜测，比问「合不合」更有用。'
        : '三才一助一制，亲密关系里既有互补也有摩擦；把分歧变成具体安排而非对错之争，更利长久。',
    子女: `地格属${d}，${E_TRAIT[d]}；与人格${r}${r2}，亲子相处宜多给稳定回应与清楚规则，少用情绪化比较。`,
    社交: help1
      ? '对外交往较易遇到愿意提携的人，但贵人多不等于可依赖；守信与分寸感是长期资产。'
      : '社交上更宜小而深，先建立可验证的合作，再逐步扩大圈子；不必勉强融入不合拍的群体。',
    精神: tone === '顺'
      ? '内在安全感相对容易建立，压力来时有可回旋的余地；保持作息和独处时间，能让优势更稳。'
      : tone === '逆'
        ? '容易想得多、对评价敏感，需要主动给情绪找出口；书写、运动或固定兴趣都能起作用。'
        : '内心常有两股力量拉扯：一边想稳、一边想变；定好阶段目标，比反复比较更省力。',
    财运: bad > 0
      ? '求财更适合靠技能、专业和长期复利，少碰高杠杆与短期投机；现金流要留缓冲。'
      : '求财以稳中有进为主，靠口碑、合作与持续积累较顺；仍要防人情借贷与冲动消费。',
    健康: good === 2
      ? '三才五行相对流通，日常保养重在规律；若某一行在八字里偏旺偏弱，仍以命局与体检为准。'
      : `三才里${t}、${r}、${d}的偏性较明显，作息与情绪管理比进补重要；具体体质仍需结合八字五行与医嘱。`,
    老运: tone === '顺'
      ? '地格得助，晚运偏向安稳积累，越早把家庭与财务安排理顺，后半程越从容。'
      : '晚运更看重早年的边界与储蓄安排；把重要关系与资产提前规划好，可减少后段波动。',
  };
  if (tone === 'mixed') {
    one.婚姻 = '三才一助一制，亲密关系里既有互补也有摩擦；把分歧变成具体安排而非对错之争，更利长久。';
  }
  return {
    elements: [t, r, d], relations: [rel1, rel2], tone, toneLabel,
    text: `三才 ${elements}（${r1}、${r2}），简断：${toneLabel}。`,
    sections: SANCAI_SECTION_LABELS.map((label) => ({ label, text: one[label] })),
    note: '十二项为三才五行生克的规则化简断（民俗参考），不替代个人八字与大运；具体吉凶各派看法有异。',
  };
}

const CLASSIC_STOP = new Set([...'之乎者也而以于与其为不无有在吾我尔汝兮矣焉哉']);
/** 诗句出处匹配：只找原句含名字用字的典籍名句，按命中字数与出现次数排序。 */
export function classicsForName(given, limit = 6) {
  const chars = [...new Set([...String(given || '')])].filter((c) => !CLASSIC_STOP.has(c));
  if (!chars.length) return [];
  const hits = [];
  for (const q of NAME_CLASSICS) {
    const matched = chars.filter((c) => q.text.includes(c));
    if (!matched.length) continue;
    let w = matched.length * 10;
    for (const c of matched) w += Math.min(3, q.text.split(c).length - 1);
    hits.push({
      score: w, chars: matched.join(''), text: q.text, book: q.book, author: q.author || '',
      kind: q.kind, source: q.author ? `${q.author}《${q.book}》` : `《${q.book}》`,
    });
  }
  hits.sort((a, b) => (b.score - a.score) || (a.text.length - b.text.length));
  const seen = new Set();
  const out = [];
  for (const x of hits) {
    const k = x.text;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(x);
    if (out.length >= limit) break;
  }
  return out;
}

/** 七维参考评分（音律 / 字义 / 五格 / 五行 / 常用 / 时代 / 组合）；不是「吉名」判定。 */
export function scoreName(parts) {
  const chars = parts.chars || [];
  const wu = parts.wuge;
  const ph = parts.phonetics;
  const hasBirth = parts.hasBirth === true;
  const genderPref = parts.genderPref === 'f' ? '女' : '男';
  const style = parts.style || null;
  const dims = [];
  const add = (key, label, score, weight, desc) => {
    const valid = score != null && Number.isFinite(score);
    dims.push({ key, label, score: valid ? Math.max(0, Math.min(100, Math.round(score))) : null, weight, desc });
  };

  if (ph && ph.available) {
    const base = ph.level === '顺口' ? 92 : ph.level === '略拗' ? 70 : 46;
    add('phonetic', '音律读音', base, 1.1,
      `声调 ${ph.tonePattern}，判「${ph.level}」${ph.issues && ph.issues.length ? `：${ph.issues.map((x) => x.text).join('；')}` : ''}`);
  } else {
    add('phonetic', '音律读音', null, 1.1, ph && ph.reason ? ph.reason : '音韵未算');
  }

  const libComplete = chars.length > 0 && chars.every((c) => c.source === 'lib');
  if (libComplete) {
    let sc = 62;
    let fitGender = 0;
    let styleHit = 0;
    for (const c of chars) {
      sc += 9;
      if (c.meaning && c.meaning.length >= 8) sc += 4;
      else if (c.meaning) sc += 2;
      if (c.genderHint === genderPref || c.genderHint === '中') { sc += 5; fitGender++; }
      if (style && c.styleTags && c.styleTags.includes(style)) { sc += 7; styleHit++; }
    }
    add('semantic', '字义寓意', sc, 1.2,
      `${chars.map((c) => `${c.char}：${c.meaning}`).join('；')}${style ? `；风格命中 ${styleHit}/${chars.length}` : ''}`);
  } else if (chars.length) {
    const unknown = chars.filter((c) => c.source !== 'lib').map((c) => c.char);
    add('semantic', '字义寓意', null, 1.2, `${unknown.join('、')} 未收录字库释义${chars.some((c) => c.source === 'user') ? '（用户指定五行也不补字义）' : ''}，字义未评`);
  }

  if (wu && wu.available) {
    const pts = (wu.rows || []).reduce((n, row) => n + (row.level === '吉' ? 20 : row.level === '半吉' ? 10 : 0), 0);
    add('wuge', '五格数理', pts, 1.0, `五格 ${wu.summary}；三才 ${wu.sancai.text}`);
  } else {
    add('wuge', '五格数理', null, 1.0, wu && wu.reason ? wu.reason : '五格未算');
  }

  if (hasBirth) {
    const known = chars.filter((c) => c.element !== '未收录');
    if (known.length) {
      const fav = known.filter((c) => c.favorable === true).length;
      add('wuxing', '五行八字', (fav / known.length) * 100, 1.2,
        `喜用 ${parts.favorable && parts.favorable.length ? parts.favorable.join('、') : '未判定'}；用字合喜用 ${fav}/${known.length}`);
    } else {
      add('wuxing', '五行八字', null, 1.2, '用字都未收录，无法判断五行是否合喜用');
    }
  } else {
    add('wuxing', '五行八字', null, 1.2, '未给生辰，五行合否未评');
  }

  if (libComplete) {
    const avg = chars.reduce((n, c) => n + (COMMON_NAME_CHARS.has(c.char) ? 100 : 64), 0) / chars.length;
    add('commonness', '常用接受', avg, 0.7,
      chars.every((c) => COMMON_NAME_CHARS.has(c.char)) ? '用字都在常用名用字表内，辨识与书写负担较小'
        : chars.some((c) => COMMON_NAME_CHARS.has(c.char)) ? '部分字常用、部分字偏雅僻，读记负担中等'
          : '用字不在常用名用字表，辨识度较高但可能需解释');
  } else if (chars.length) {
    add('commonness', '常用接受', null, 0.7, '含字库未收录字，常用度未评');
  }

  if (libComplete) {
    const hits = chars.filter((c) => {
      const tags = c.styleTags || [];
      return style ? tags.includes(style) : (tags.includes('modern') || tags.includes('gentle'));
    }).length;
    const sc = style ? 55 + hits * 20 : 64 + hits * 8;
    add('modernity', '时代审美', sc, 0.7,
      style ? `按「${STYLE_LABEL[style] || style}」计：命中 ${hits}/${chars.length} 字` : `未指定风格：按现代/温润常用意象估，命中 ${hits}/${chars.length} 字`);
  } else if (chars.length) {
    add('modernity', '时代审美', null, 0.7, '含字库未收录字，时代风格未评');
  }

  if (libComplete) {
    let sc = 70;
    const els = new Set(chars.map((c) => c.element).filter((x) => x !== '未收录'));
    if (chars.length >= 2) {
      if (els.size >= 2) sc += 10; else if (els.size === 1) sc -= 4;
      const tones = chars.map((c) => c.tone).filter((x) => x != null);
      if (tones.length >= 2 && new Set(tones).size === tones.length) sc += 8;
      else if (tones.length >= 2 && new Set(tones).size === 1) sc -= 8;
      if (new Set(chars.map((c) => c.char)).size < chars.length) sc -= 25;
      const gf = chars.filter((c) => c.genderHint === genderPref || c.genderHint === '中').length;
      if (gf === chars.length) sc += 6; else if (gf === 0) sc -= 10;
      if (chars.length === 2 && chars[0].char === chars[1].char) sc -= 10;
    } else {
      sc += 4;
    }
    add('pairing', '组合自然', sc, 0.9,
      `五行 ${els.size >= 2 ? '有层次' : els.size === 1 ? '偏同气' : '未知'}；声调 ${chars.map((c) => c.tone == null ? '?' : c.tone).join('-')}；性别倾向 ${chars.every((c) => c.genderHint === genderPref || c.genderHint === '中') ? '协调' : '需再斟酌'}`);
  } else if (chars.length) {
    add('pairing', '组合自然', null, 0.9, '含字库未收录字，音调、五行层次与性别倾向未评');
  }

  // 七维都保留在结果里；缺生辰、缺笔画等未算项显式记 null，不参与加权，不悄悄少一维。
  const rated = dims.filter((d) => d.score != null);
  const totalW = rated.reduce((n, x) => n + x.weight, 0);
  const total = totalW ? Math.round(rated.reduce((n, x) => n + x.score * x.weight, 0) / totalW) : null;
  const grade = total == null ? '未评' : total >= 92 ? '上上' : total >= 85 ? '上' : total >= 78 ? '中上' : total >= 70 ? '中' : total >= 60 ? '中下' : '下';
  const sorted = rated.slice().sort((a, b) => b.score - a.score);
  const strengths = sorted.filter((d) => d.score >= 80).slice(0, 3);
  const weaknesses = sorted.filter((d) => d.score < 65).reverse().slice(0, 3);
  const summary = total == null
    ? '综合未评。七项都缺少可用字库、读音或笔画数据，不用默认分代替。'
    : `综合 ${total}/100（${grade}）。${strengths.length ? `较优：${strengths.map((d) => `${d.label} ${d.score}`).join('、')}` : '各项较平'}${weaknesses.length ? `；可再看：${weaknesses.map((d) => `${d.label} ${d.score}`).join('、')}` : '；未见明显低项'}。评分由字库/五格/音韵规则量化，只作参考，不是「吉名」判定。`;
  return {
    total, grade, band: grade, summary,
    dims: dims.map(({ key, label, score, desc }) => ({ key, label, score, desc })),
    strengths: strengths.map((d) => ({ key: d.key, label: d.label, score: d.score })),
    weaknesses: weaknesses.map((d) => ({ key: d.key, label: d.label, score: d.score })),
    note: '七维评分为确定性规则打分（音律/字义/五格/五行/常用/时代/组合），用于比较候选，不代表命运或绝对好坏。',
  };
}

function charInfo(ch) {
  return EL_INDEX.get(ch) || null;
}

/** 评估一个名字（姓 + 名 1–2 字）。给了生辰才做喜用匹配。 */
export function assessName(input) {
  assertObject(input, 'assessName 的参数', '{ surname, givenName, year?, month?, day?, style? }');
  const surname = String(input.surname || '').trim();
  if (!surname) throw fail('E_INPUT', '缺少姓氏：请给 surname（如「李」）');
  const given = String(input.givenName || '').trim();
  if (!given) throw fail('E_INPUT', '缺少名字：请给 givenName（1–2 个汉字，如「沐宸」）');
  if ([...given].length > 2) throw fail('E_INPUT', '名请给 1–2 个汉字；复姓请把复姓整体写在 surname，名只留 1–2 字');
  const style = normalizeStyle(input.style);

  let favorable = { list: [], basis: '' };
  let strength = null;
  let baziNote = null;
  let yongshen = null;
  let zodiacProfile = null;
  const hasBirth = Number.isInteger(input.year) && Number.isInteger(input.month) && Number.isInteger(input.day);
  if (hasBirth) {
    assertCivil(input, 'birth');
    const r = buildBazi({
      year: input.year, month: input.month, day: input.day,
      // 只给日期时与 datetime:'YYYY-MM-DD' 同一口径（00:00 占位）；引擎摘要会标明缺时刻，
      // 以前这里悄悄补 12:00，同一个生日走 datetime 和 year/month/day 会得到两档旺衰。
      hour: Number.isInteger(input.hour) ? input.hour : 0,
      minute: Number.isInteger(input.minute) ? input.minute : 0,
      gender: input.gender || 'male',
      lateZi: bool(input.lateZi, true),
      trueSolar: bool(input.trueSolar, true),
      dst: bool(input.dst, true),
      longitude: input.longitude, address: input.address, geo: input.geo,
    });
    strength = { level: r.strength.level, score: r.strength.score, dayElement: r.pillars.day.stemElement };
    favorable = favorableElements(strength);
    baziNote = {
      dayMaster: r.dayMaster, solarNote: r.solarTime ? r.solarTime.note : '',
      // 八字盘自带的喜用神（调候优先 + 扶抑校验）：只作附加参考，不改原有简化 favorable 口径
      ...(r.frame && r.frame.yongshen ? {
        yongshen: {
          method: r.frame.yongshen.method || '',
          level: r.frame.yongshen.level || '',
          favor: Array.isArray(r.frame.yongshen.favor) ? r.frame.yongshen.favor.slice() : [],
          avoid: Array.isArray(r.frame.yongshen.avoid) ? r.frame.yongshen.avoid.slice() : [],
          neutral: Array.isArray(r.frame.yongshen.neutral) ? r.frame.yongshen.neutral.slice() : [],
          favorRoles: r.frame.yongshen.favorRoles || [],
          avoidRoles: r.frame.yongshen.avoidRoles || [],
          neutralRoles: r.frame.yongshen.neutralRoles || [],
        },
      } : {}),
    };
    yongshen = baziNote.yongshen || null;
    zodiacProfile = zodiacProfileOf(r);
    if (zodiacProfile) baziNote.zodiac = { name: zodiacProfile.name, branch: zodiacProfile.branch, element: zodiacProfile.element };
  }

  const genderPref = input.gender === 'female' ? 'f' : 'm';
  const taken = new Set([surname, ...given]);
  const ov = overridesOf(input);
  const chars = [...given].map((ch) => describeChar(ch, {
    hasBirth, favorable: favorable.list, input, genderPref, taken, overrides: ov, kind: 'given', withSuggest: true,
  }));
  const known = chars.filter((c) => c.source === 'lib').length;
  const unknown = chars.filter((c) => c.source === 'none').length;
  const favCount = chars.filter((c) => c.favorable === true).length;
  const judged = chars.length - unknown;
  let verdict;
  if (!hasBirth) verdict = '只做了字义与五行归类；给出生年月日才能判断用字是否合喜用。';
  else if (unknown === chars.length) verdict = `名字用字都不在字库里，没法判断合不合喜用（喜用为 ${favorable.list.join('、')}）。下面给了可替换的常用字，或把你自己认定的五行传进来。`;
  else if (favCount === judged && judged > 0) verdict = `用字都落在喜用（${favorable.list.join('、')}）上，与命局方向一致。`;
  else if (favCount > 0) verdict = `部分用字合喜用（${favCount}/${judged}），其余可再斟酌；喜用为 ${favorable.list.join('、')}。`;
  else verdict = `用字未落在喜用（${favorable.list.join('、')}）上；不必然是坏名，但若想贴合命局可换字再看。`;

  const wu = wuge(surname, given, ov);
  const ph = phonetics(surname + given, [...String(surname || '')].length);
  const sancai = wu.available ? sancaiSections(wu) : null;
  if (wu.available && sancai) {
    wu.sancai.tone = sancai.tone;
    wu.sancai.toneLabel = sancai.toneLabel;
    wu.sancai.summary = sancai.text;
    wu.sancai.sections = sancai.sections;
    wu.sancai.note = sancai.note;
  }
  const zod = zodiacProfile ? zodiacAssess(zodiacProfile, chars) : null;
  const classics = classicsForName(given, 6);
  const score = scoreName({
    chars, wuge: wu, phonetics: ph, favorable: favorable.list, hasBirth, zodiac: zod, style, genderPref,
  });
  const advice = [];
  if (hasBirth) {
    advice.push(`用字方向：${favorable.basis}；可优先选五行属 ${favorable.list.join('、')} 的字。`);
    if (yongshen && yongshen.favor && yongshen.favor.length) {
      advice.push(`八字盘喜用神参考（${yongshen.method || '调候+扶抑'}）：喜 ${yongshen.favor.join('、')}${yongshen.avoid && yongshen.avoid.length ? `，忌 ${yongshen.avoid.join('、')}` : ''}；${yongshen.avoidRoles && yongshen.avoidRoles.length ? `忌神类十神：${yongshen.avoidRoles.join('、')}。` : ''}与上面简化喜用口径不同处，以盘面与原派为准。`);
    }
  } else {
    advice.push('未给生辰：先按字义、音形与常用度选；补出生年月日可再做五行与生肖匹配。');
  }
  if (zod) advice.push(`生肖${zod.name}：${zod.advice}`);
  if (wu.available) {
    const sLine = wu.rows.map((r) => `${r.key}${r.strokes}画${r.level}`).join('、');
    advice.push(`五格参考：${sLine}；三才 ${wu.sancai.elements.join('／')}（${wu.sancai.text}）。数理与三才只作传统参考，不替代读音与字义。`);
  }
  if (classics.length) advice.push(`若喜欢用典，可从「${classics.slice(0, 2).map((c) => c.source).join('、')}」等出处取意；原句见 classics 字段，务必核对语境与读音。`);

  return {
    system: 'name',
    action: 'assess',
    surname,
    givenName: given,
    fullName: surname + given,
    ...(style ? { style: { key: style, label: STYLE_LABEL[style] || style } } : {}),
    ...(hasBirth ? {
      bazi: {
        ...baziNote,
        strength,
        favorable: favorable.list,
        basis: favorable.basis,
      },
    } : {}),
    chars,
    wuge: wu,
    phonetics: ph,
    zodiac: zod,
    classics,
    imagery: chars.filter((c) => c.imagery).map((c) => ({ char: c.char, text: c.imagery })),
    score,
    advice,
    stats: {
      chars: chars.length, known, unknown, favorableCount: favCount,
      libSize: CHAR_LIB.length, wugeReady: wu.available === true,
      classicsMatched: classics.length, zodiacAvailable: !!(zod && zod.available),
    },
    verdict,
    notes: [
      `字之五行按通行字义/偏旁归类，自建字库共 ${CHAR_LIB.length} 字（常用名用字为主）；未收录的字不猜五行，如实标注，「用户指定」是你传入的归类。`,
      '五格按康熙字典繁体笔画计（氵→水4、艹→艸6、华→華14 这类换算），81 数理取通行本、各派对少数数取法有出入；姓氏笔画表没覆盖的姓或你想按别派算，可传 strokeOverrides 覆盖。',
      '音韵只做机械检查（全名同调、相邻同声母/同韵母、叠字），不做语义谐音判断——谐音、方言读法还得自己读三遍。',
      '生肖匹配按八字年支（立春换年）与通行宜忌口诀，偏旁只认已整理的常用部件；各派说法有异，只作提示。',
      '七维评分（音律/字义/五格/五行/常用/时代/组合）是确定性规则比较，不是「吉名」判定；典籍出处只列原句含名字用字的通行名句，不代表原命意。',
      '起名只做用字参考，不替父母做决定。',
    ],
  };
}

/**
 * 生成候选名：姓 + 两字（或单字），优先落在喜用五行上。
 * limit 1–20；同一字不重复；候选按「合喜用数 → 简洁 → 字库序」确定性排序。
 */
export function generateNames(input) {
  assertObject(input, 'generateNames 的参数', '{ surname, year, month, day, limit?, style?, fixed?, nameLength? }');
  const surname = String(input.surname || '').trim();
  if (!surname) throw fail('E_INPUT', '缺少姓氏：请给 surname（如「李」）');
  if (!Number.isInteger(input.year) || !Number.isInteger(input.month) || !Number.isInteger(input.day)) {
    throw fail('E_INPUT', '生成候选名需要完整出生年月日（公历）：不给生辰无法判断喜用五行');
  }
  assertCivil(input, 'birth');
  const gender = input.gender === 'female' ? 'female' : 'male';
  const limit = Math.max(1, Math.min(20, Number.isInteger(input.limit) ? input.limit : 10));
  const style = normalizeStyle(input.style);
  const nameLength = input.nameLength == null ? 2 : Number(input.nameLength);
  if (nameLength !== 1 && nameLength !== 2) throw fail('E_INPUT', `起名 nameLength 只支持 1（单字名）或 2（双字名），收到「${String(input.nameLength).slice(0, 12)}」`);
  const fixed = String(input.fixed == null ? '' : input.fixed).trim();
  if (fixed && [...fixed].length > 2) throw fail('E_INPUT', 'fixed（字辈 / 固定用字）最多 2 个汉字');
  const givenClash = [...fixed].filter((ch) => [...surname].includes(ch));
  if (givenClash.length) throw fail('E_INPUT', `固定用字「${[...new Set(givenClash)].join('')}」与姓氏「${surname}」重字，会把姓重复写进名里`);
  if (fixed && [...fixed].length === 2 && nameLength !== 2) throw fail('E_INPUT', 'fixed 给了两个字时按双字名整名固定，nameLength 需为 2');
  if (fixed && [...fixed].length > nameLength) throw fail('E_INPUT', 'fixed 的字数不能超过名字字数（nameLength）');

  const r = buildBazi({
    year: input.year, month: input.month, day: input.day,
    // 与 assessName 同一口径：缺时刻按 00:00 占位，由引擎摘要统一提示
    hour: Number.isInteger(input.hour) ? input.hour : 0,
    minute: Number.isInteger(input.minute) ? input.minute : 0,
    gender,
    lateZi: bool(input.lateZi, true),
    trueSolar: bool(input.trueSolar, true),
    dst: bool(input.dst, true),
    longitude: input.longitude, address: input.address, geo: input.geo,
  });
  const strength = { level: r.strength.level, score: r.strength.score, dayElement: r.pillars.day.stemElement };
  const fav = favorableElements(strength);
  const zodiacProfile = zodiacProfileOf(r);
  const yongshen = r.frame && r.frame.yongshen ? {
    method: r.frame.yongshen.method || '',
    favor: Array.isArray(r.frame.yongshen.favor) ? r.frame.yongshen.favor.slice() : [],
    avoid: Array.isArray(r.frame.yongshen.avoid) ? r.frame.yongshen.avoid.slice() : [],
    neutral: Array.isArray(r.frame.yongshen.neutral) ? r.frame.yongshen.neutral.slice() : [],
    favorRoles: r.frame.yongshen.favorRoles || [],
    avoidRoles: r.frame.yongshen.avoidRoles || [],
    neutralRoles: r.frame.yongshen.neutralRoles || [],
  } : null;
  const gPref = gender === 'male' ? 'm' : 'f';
  const genderLabel = gender === 'male' ? '男' : '女';
  const sChars = [...surname];
  const ov = overridesOf(input);
  // 与 wuge 同口径：复姓优先取表的逐字笔画；姓里任一字被覆盖时再逐字查。
  const sDbl = sChars.length === 2 ? DOUBLE_SURNAMES[surname] : null;
  const sUseDbl = sDbl && !sChars.some((ch) => ov && ov[ch]);
  const sStroke = sUseDbl
    ? sDbl.s.map((strokes) => ({ strokes }))
    : sChars.map((ch) => strokeOf(ch, ov, 'surname'));
  const sReady = sChars.length <= 2 && sStroke.every(Boolean);
  const sSum = sReady ? sStroke.reduce((x, y) => x + y.strokes, 0) : 0;
  const sLast = sReady ? sStroke[sStroke.length - 1].strokes : 0;
  const lv = (n) => { const r = shuliOf(n); return r ? (r.level === '吉' ? 2 : r.level === '半吉' ? 1 : 0) : 0; };
  const pool = CHAR_LIB.filter((c) => fav.list.includes(c[1]) && c[0] !== surname && !sChars.includes(c[0]));
  const poolStroke = new Map(pool.map((c) => [c[0], (strokeOf(c[0], ov, 'given') || {}).strokes || 0]));
  const packSet = style ? new Set((NAME_PACKS[style] && NAME_PACKS[style][gender]) || []) : null;
  const styleHit = new Map();
  const styleOf = (c) => {
    if (!style) return 0;
    if (!styleHit.has(c[0])) styleHit.set(c[0], styleHitsOfChar(c[0], c[2]).includes(style) ? 1 : 0);
    return styleHit.get(c[0]);
  };
  const fit = (c) => (c[3] === gPref || c[3] === 'n' ? 1 : 0);
  const commonOf = (c) => (COMMON_NAME_CHARS.has(c[0]) ? 1 : 0);

  // fixed（字辈）按字库元信息取一个四元组；未收录字用用户指定五行兜底
  const fixedChars = [...fixed];
  const fixedTupleOf = (ch) => {
    const found = CHAR_LIB.find((c) => c[0] === ch);
    if (found) return found;
    const el = userElement(input, ch);
    if (el) return [ch, el, '字库未收录；五行按你指定的「' + el + '」计', 'n'];
    return [ch, '未收录', '字库未收录，未推断五行（不猜）', 'n'];
  };
  const fixedFixedChar = fixedChars.length === 1 ? fixedTupleOf(fixedChars[0]) : null;

  const scored = [];
  if (nameLength === 1) {
    // 单字名：fixed 给 1 字时就是这一个字；否则从喜用字池里逐个打分
    const singles = fixedChars.length === 1 ? [fixedFixedChar] : pool;
    for (const a of singles) {
      const aSt = fixedChars.length === 1
        ? ((strokeOf(a[0], ov, 'given') || {}).strokes || 0)
        : (poolStroke.get(a[0]) || 0);
      let wuScore = 0;
      if (sReady && aSt) {
        const ren = sLast + aSt;
        const di = aSt + 1;
        const zong = sSum + aSt;
        wuScore = lv(ren) + lv(di) + lv(zong) + lv(zong - ren + 1);
      }
      const gScore = fit(a) - (a[3] !== gPref && a[3] !== 'n' ? 2 : 0);
      scored.push({
        name: a[0],
        allFavorable: fav.list.includes(a[1]),
        styleScore: styleOf(a),
        packScore: packSet && packSet.has(a[0]) ? 1 : 0,
        commonScore: commonOf(a),
        genderScore: gScore,
        wugeScore: wuScore,
        mixedScore: 0,
        order: (pool.indexOf(a) * 7 + 13) % 9973,
      });
    }
    scored.sort((x, y) => (y.allFavorable - x.allFavorable) || ((y.packScore || 0) - (x.packScore || 0)) || (y.styleScore - x.styleScore)
      || (y.commonScore - x.commonScore) || (y.wugeScore - x.wugeScore)
      || (y.genderScore - x.genderScore) || (x.order - y.order));
  } else if (fixedChars.length === 2) {
    // 双字名整名固定：只出这一条候选，但仍计算五行/五格/评分
    const a = fixedTupleOf(fixedChars[0]);
    const b = fixedTupleOf(fixedChars[1]);
    let wuScore = 0;
    if (sReady) {
      const aSt = (strokeOf(a[0], ov, 'given') || {}).strokes || 0;
      const bSt = (strokeOf(b[0], ov, 'given') || {}).strokes || 0;
      if (aSt && bSt) {
        const ren = sLast + aSt;
        const di = aSt + bSt;
        const zong = sSum + aSt + bSt;
        wuScore = lv(ren) + lv(di) + lv(zong) + lv(zong - ren + 1);
      }
    }
    scored.push({
      name: fixedChars.join(''),
      allFavorable: fav.list.includes(a[1]) && fav.list.includes(b[1]),
      styleScore: styleOf(a) + styleOf(b),
      packScore: packSet && packSet.has(fixedChars.join('')) ? 1 : 0,
      commonScore: (commonOf(a) && commonOf(b) ? 2 : 0) + (commonOf(a) || commonOf(b) ? 1 : 0),
      genderScore: fit(a) + fit(b),
      wugeScore: wuScore,
      mixedScore: a[1] !== b[1] ? 1 : 0,
      order: 1,
    });
  } else {
    // 双字名：无固定字时在原字池里组合；fixed 给 1 字（字辈）时放在名首，另一字从字池选
    const left = fixedChars.length === 1
      ? [{ tuple: fixedFixedChar, fixed: true }]
      : pool.map((c) => ({ tuple: c, fixed: false }));
    for (let i = 0; i < left.length; i++) {
      const aEntry = left[i];
      const a = aEntry.tuple;
      for (let j = 0; j < pool.length; j++) {
        const b = pool[j];
        if (aEntry.fixed) {
          if (b[0] === a[0]) continue;
        } else {
          if (i === j) continue;
        }
        // 性别倾向：两字都偏本性别/中性优先；固定字不参与同字去重之外的限制
        const gScore = fit(a) + fit(b) - (a[3] !== gPref && a[3] !== 'n' && b[3] !== gPref && b[3] !== 'n' ? 2 : 0);
        const ca = commonOf(a);
        const cb = commonOf(b);
        const commonScore = (ca && cb ? 2 : 0) + (ca || cb ? 1 : 0);
        const aSt = aEntry.fixed ? ((strokeOf(a[0], ov, 'given') || {}).strokes || 0) : (poolStroke.get(a[0]) || 0);
        const bSt = poolStroke.get(b[0]) || 0;
        let wuScore = 0;
        if (sReady && aSt && bSt) {
          const ren = sLast + aSt;
          const di = aSt + bSt;
          const zong = sSum + aSt + bSt;
          wuScore = lv(ren) + lv(di) + lv(zong) + lv(zong - ren + 1);
        }
        scored.push({
          name: a[0] + b[0],
          allFavorable: fav.list.includes(a[1]) && fav.list.includes(b[1]),
          styleScore: styleOf(a) + styleOf(b),
          packScore: packSet && packSet.has(a[0] + b[0]) ? 1 : 0,
          commonScore,
          genderScore: gScore,
          wugeScore: wuScore,
          mixedScore: a[1] !== b[1] ? 1 : 0,
          order: aEntry.fixed ? (j * 7 + 13) % 9973 : (i * 7 + j * 13) % 9973, // 打散字库顺序，避免候选清一色都是前几个字
        });
      }
    }
    scored.sort((x, y) => (y.allFavorable - x.allFavorable) || ((y.packScore || 0) - (x.packScore || 0)) || (y.styleScore - x.styleScore)
      || (y.mixedScore - x.mixedScore) || (y.commonScore - x.commonScore)
      || (y.wugeScore - x.wugeScore) || (y.genderScore - x.genderScore) || (x.order - y.order));
  }

  // 去重 + 用字轮换：先收「两个字都没出现过」的候选，再放宽——避免 20 个候选里 13 个都用同一个「梓」
  const out = [];
  const usedNames = new Set();
  const usedChars = new Set([...surname]);
  const fixedSet = new Set(fixedChars);
  const usedPairs = new Set();
  const surnameLen = [...String(surname || '')].length;
  const take = (cand, strict, freshPair) => {
    const key = [...cand.name].sort().join('');
    if (usedNames.has(key)) return false;
    const gChars = [...cand.name];
    // 固定字（字辈）每条候选都会出现，不参与用字轮换；其余字仍要与前几条错开。
    if (strict && gChars.some((x) => !fixedSet.has(x) && usedChars.has(x))) return false;
    if (freshPair) {
      // 五行组合去重：单字名按单字五行；固定字仍按两字五行组合
      const pairKey = gChars.map((x) => {
        const info = charInfo(x);
        return info ? info.el : (userElement(input, x) || '未');
      }).join('');
      if (usedPairs.has(pairKey)) return false;
      // 放进 usedPairs 的时机在确认收录时
      cand._pairKey = pairKey;
    }
    usedNames.add(key);
    if (cand._pairKey) usedPairs.add(cand._pairKey);
    gChars.forEach((x) => usedChars.add(x));
    const charsOut = gChars.map((ch) => describeChar(ch, {
      hasBirth: true, favorable: fav.list, input, genderPref: gPref, taken: new Set([surname, ...gChars.filter((y) => y !== ch)]),
      overrides: ov, kind: 'given', withSuggest: false,
    }));
    const wu = wuge(surname, cand.name, ov);
    const ph = phonetics(surname + cand.name, surnameLen);
    const zod = zodiacProfile ? zodiacAssess(zodiacProfile, charsOut) : null;
    const sc = scoreName({
      chars: charsOut, wuge: wu, phonetics: ph, favorable: fav.list, hasBirth: true, zodiac: zod, style, genderPref: gPref,
    });
    const sources = classicsForName(cand.name, 2);
    out.push({
      rank: out.length + 1, name: surname + cand.name, given: cand.name, chars: charsOut,
      wuge: wu, phonetics: ph, zodiac: zod, score: sc, sources,
      ...(cand.packScore ? { inStylePack: true } : {}),
      ...(style ? { style: { key: style, label: STYLE_LABEL[style] || style } } : {}),
    });
    return true;
  };
  const rounds = nameLength === 1 ? [[true, true], [true, false], [false, false]] : [[true, true], [true, false], [false, false]];
  for (const [strict, fresh] of rounds) {
    for (const cand of scored) {
      if (out.length >= limit) break;
      take(cand, strict, fresh);
    }
    if (out.length >= limit) break;
  }

  const styleNote = style
    ? `风格「${STYLE_LABEL[style] || style}」只用于候选排序（先看样例名，再看单字风格字/意象命中），不是吉名判定。`
    : '可传 style（modern / gentle / grand / poetic）按现代、温润、大气、诗意四型排序；不传则不做风格匹配，同分时用字库内散列序。';
  const fixedNote = fixed
    ? fixedChars.length >= nameLength
      ? `已整名固定用字「${fixed}」；只输出这一条并按喜用五行 ${fav.list.join('、')} 核对。`
      : nameLength === 2
        ? `已固定用字「${fixed}」置于名首（字辈位）；另一字只从喜用五行 ${fav.list.join('、')} 的字池里取。`
        : `已固定用字「${fixed}」；只输出这一条并按喜用五行 ${fav.list.join('、')} 核对。`
    : '';
  return {
    system: 'name',
    action: 'generate',
    surname,
    gender: gender === 'male' ? '男' : '女',
    ...(style ? { style: { key: style, label: STYLE_LABEL[style] || style } } : {}),
    ...(fixed ? { fixed } : {}),
    nameLength,
    bazi: {
      dayMaster: r.dayMaster, strength, favorable: fav.list, basis: fav.basis,
      ...(yongshen ? { yongshen } : {}),
      ...(zodiacProfile ? { zodiac: { name: zodiacProfile.name, branch: zodiacProfile.branch, element: zodiacProfile.element } } : {}),
    },
    candidates: out,
    notes: [
      `字库共 ${CHAR_LIB.length} 字，未固定的名用字只在喜用五行（${fav.list.join('、')}）里选；未覆盖的生僻好字可用 charElements 指定五行后评估。`,
      nameLength === 1
        ? '单字候选排序依次看：合喜用 → 指定风格样例库 → 单字风格命中 → 常用字优先 → 五格（人格/地格/总格/外格 吉多者先）→ 性别倾向 → 字库散列序，是排序不是「吉名」判定。'
        : `双字候选排序依次看：合喜用 → 指定风格样例库命中 → 单字风格命中（两字合计） → ${fixedChars.length === 2 ? '整名固定' : '两字异行'} → 常用字优先 → 五格（人格/地格/总格/外格 吉多者先）→ 性别倾向 → 字库散列序，是排序不是「吉名」判定。`,
      styleNote,
      ...(fixedNote ? [fixedNote] : []),
      '每个候选附七维参考评分、生肖用字匹配、音韵与少量典籍出处；评分口径同 assess，只用于横向比较。',
      sReady
        ? '五格按康熙字典繁体笔画与通行本 81 数理算；姓的笔画取自内置姓氏表，没覆盖的姓可传 surnameStrokes 或 strokeOverrides。'
        : '姓的笔画不在内置姓氏表里，这一轮没按五格排序（不半算）；可传 surnameStrokes 或 strokeOverrides 后重算。',
      '字库散列序是字库内的确定性打散（避免同风格候选挤在前几个字），不是字库原始行序；它只在前面几档都相同时决定先后。',
      '音韵只做机械检查（同调、相邻同声母/同韵母、叠字），不做语义谐音判断——候选的音韵结果随每条一起给出。',
    ],
  };
}

/** 主函数：action='assess'（默认）或 'generate'。 */
export function buildName(input) {
  if (!input || typeof input !== 'object') {
    throw fail('E_INPUT', '起名参数不能为空：评名要 surname / givenName，起名要 surname 与性别/生日');
  }
  if (input.action != null && input.action !== 'assess' && input.action !== 'generate') {
    throw fail('E_INPUT', `起名 action 只能是 assess / generate，收到「${String(input.action).slice(0, 24)}」`);
  }
  if (input.action === 'generate') return generateNames(input);
  return assessName(input);
}
