// Each row follows the commission board. Keep the tactical hints in localized briefs.
(()=>{
const messages=[
['明早就要開學了，能幫我把教室裡的塵塵貓趕走嗎？','謝謝你，明天能開學了！','これで明日を迎えられます！','All ready for school!'],
['剛出爐的麵包又不見了！能幫我抓住那隻粉紅色的小偷嗎？','這次大家都吃到麵包了。','みんなにパンが届いたよ！','Bread for everyone!'],
['暴走熊衝進玫瑰園了！那間樹屋是我和爺爺一起蓋的……','爺爺的樹屋保住了！','祖父の小屋が無事です！','Our treehouse is safe!'],
['我追不上穿過花叢的果凍怪。拜託用長火力攔住牠們！','又能安心修剪花叢了。','また庭仕事ができます。','Back to gardening!'],
['我做的掃除機器人失控了！趁它撞牆暈眩時放炸彈！','下次我會裝緊急開關！','次は停止ボタンを付けます！','Next time, a stop switch!'],
['企鵝跑得太快，客人都不敢出門。請在牠前面埋伏！','大家都去玩雪了！','雪遊びに出かけました！','Time to play in the snow!'],
['雪寶寶連炸彈都會躲，請用連環爆炸把牠逼進角落！','山莊終於能迎接客人了。','またお客さんを迎えられます。','The lodge is open again!'],
['客人快到了！蛋糕怪的奶油太厚，要炸兩次才行。','趕上下午茶了，謝謝！','お茶に間に合いました！','Just in time for tea!'],
['糖果龍帶著大軍來了！能幫我守住最後一盤甜點嗎？','我替你留了一塊蛋糕。','ケーキを取っておいたよ。','I saved you some cake.'],
['地下室有機械蜘蛛！火焰會沿直線噴出，別站同一排！','烤箱又能開火了！','オーブンがまた使えます！','Our oven works again!'],
['鼓鼓兔追著觀眾跑！拜託救救這場演唱會，別被包圍了！','聽，掌聲又響起了！','拍手が聞こえるよ！','Hear that applause?'],
['積木堵住了店門，請用炸彈幫我開一條路吧！','第一位客人進來了！','最初のお客様が来たよ！','Our first customer is here!'],
['寶石蛋有危險！騎士得炸兩次。聽說掃乾淨就會見到她。','寶石蛋又亮起來了。','宝石の卵がまた輝き始めた。','The jewel glows again.'],
['請從四個缺口進入水晶迴廊。打掃到一塵不染，就會遇見她。','月光又照進迴廊了。','月明かりが戻りました。','Moonlight fills the halls.'],
['灰塵從研究所的機甲湧出來了。拜託你，守住大家的家！','今晚，全城都能好好休息了。','今夜はみんな、ゆっくり眠れる。','Tonight the city rests.']
];
const short={
 ja:['宝石を守って！騎士は二撃。掃除を極めると誰かに会える。','四つの隙間から中へ！塵を残さなければ彼女に会える。'],
 en:['Guard the egg! Hit knights twice. Sweep every speck to meet her.','Enter through the four gaps. Sweep every speck to meet her.']
};
window.clientLetter=i=>{
 const row=messages[i];
 return [LANG==='zh'?row[0]:short[LANG]?.[i-12]||joinLines(STAGES[i].brief),row[{zh:1,ja:2,en:3}[LANG]]];
};
})();
