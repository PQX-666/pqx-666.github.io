const projects = [
 ['computer-knowledge-atlas','知途 · 计算机学习地图','计算机','从一次点击追到网络、操作系统和数据库，看看 17 个计算机领域如何协作。','computer-science knowledge-graph visualization','学习地图'],
 ['root-word-weave','词根织网','英语','从一个词根展开整组单词，合上释义做回忆练习，再按间隔复习。','english vocabulary spaced-repetition','单词'],
 ['essay-atlas','四六级作文集','英语','从 80 张手绘导图里挑一篇，试着复述结构，把学到的表达换到新题目里。','english cet4 cet6 mind-map','作文'],
 ['cet-translation-trainer','四六级翻译训练','英语','先独立完成一段汉译英，再对照参考表达，找出下一次要练的句型。','english translation cet4 cet6','翻译'],
 ['cet-writing-reflex','写作有据','英语','用真题练写作，查双语素材、修改原文，再换一道题检验。','english writing cet4 cet6','写作'],
 ['c-type','C-Type 编程打字','计算机','照着代码练输入，把常用语法、符号和缩进练熟。','typing programming education','代码'],
 ['ccf-csp-200-sprint','CCF CSP 200 分冲刺','计算机','围绕前两题安排 10 小时练习，配有真题、限时训练与 C++ 语法卡。','cpp algorithms ccf-csp','算法'],
 ['personal-growth-system','长路有光','工具与创意','把每天的任务、读书笔记和思考留在一起，按周和月回看变化。','productivity journal reading','成长'],
 ['todolist-new','NEON TaskFlow','工具与创意','用看板安排任务，切到日历查看截止日，再开一个番茄钟。桌面应用，需本地安装。','electron productivity task-management','桌面'],
 ['chenxuan','这一年，我与 AI 的故事','工具与创意','深入学习 AI 一年，我用它做了二十多个作品。想和你聊聊其中的弯路、收获，还有我为什么想教大家用 AI。','portfolio ai 教育 辰轩','个人自述'],
 ['goodnight-bunny','晚安兔','工具与创意','藏在玩偶商店里的互动恐怖短篇。含突发画面和音效，按 Esc 退出。','interactive-fiction horror web-audio','互动'],
 ['campus','我的大学，十二幕青春','西科大','写给学弟学妹的十二幕校园故事。沿着画面向下滚动，也可以打开配乐，自动播放。','swust campus 辰轩 电影版','个人自述'],
 ['campus/classic','我的十种个人主页','西科大','同一份自述，试着用终端、星空、杂志等十种界面来讲。','swust campus portfolio react design 辰轩','十种风格'],
 ['swuststudentsqanda','西科大新生问答','西科大','按关键词检索报到、选课和校园生活中的常见问题。','swust campus faq','新生'],
 ['swust-entry-review','入学考试复习','西科大','围绕西南科技大学校史、校规和新生入学考试整理的个人复习资料。','swust freshman exam-preparation','入学'],
 ['freshman-midterm-practice','大一期中上机','西科大','用 18 道 SWUST OJ 练习题复习大一期中上机考点。','swust programming online-judge','上机'],
 ['eng-review-system','大学英语期末复习','西科大','按本校大学英语课程内容集中复习课文和考点。','swust english exam-preparation','英语'],
 ['ds-sprint-','数据结构期末冲刺','西科大','结合课堂重点和学习通题型，练概念、作图与算法设计。','swust data-structures algorithms','专业课'],
 ['physics','大学物理 C1','西科大','围绕三套卷练习 39 个核心公式，做限时回忆和真题训练。','swust physics exam-preparation','物理'],
 ['physics-b2','大学物理 B2','西科大','用 11 节课、30 张导图串起考点，再进入真题训练与模拟考试。','swust physics mind-map','物理'],
 ['probability-final-review','概率论与数理统计','西科大','按三天计划复习 23 个考点，结合三套试题练习。','swust probability statistics','数学']
].map(([id,title,group,desc,topics,tag])=>{
 const school=group==='西科大',local=['chenxuan','campus','campus/classic'].includes(id)
 const repo='https://github.com/PQX-666/'+(local?'pqx-666.github.io/tree/main/'+id:id)
 const url=id==='todolist-new'?'':'https://pqx-666.github.io/'+id+'/'
 return {id,title,group,desc,topics:topics.split(' '),tag,school,repo,url,local,
   intro:(school?'仅供西科大学生使用｜':'')+title+' · '+desc}
})
if(typeof module!=='undefined')module.exports=projects
