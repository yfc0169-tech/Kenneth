# Adds grade-1 English (新起点 1上/1下), grade-1 math (人教版 1上/1下) and 部编版 1下 课文 to data/lessons.js.
# Content recalled from memory: parent should check against the real books.
import json,os
H=os.path.dirname(os.path.abspath(__file__))
P=os.path.join(H,'..','data','lessons.js')
s=open(P).read();D=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
exec(open(os.path.join(H,'en_xqd.py')).read())

PIC={'pen':'🖊️','pencil':'✏️','book':'📕','ruler':'📏','eraser':'🧽','bag':'🎒','desk':'🪑','face':'🙂','eye':'👁️','ear':'👂','nose':'👃','mouth':'👄','head':'🧑',
'cat':'🐱','dog':'🐶','bird':'🐦','fish':'🐟','rabbit':'🐰','duck':'🦆','panda':'🐼','monkey':'🐵','one':'1️⃣','two':'2️⃣','three':'3️⃣','four':'4️⃣','five':'5️⃣','six':'6️⃣','seven':'7️⃣','eight':'8️⃣','nine':'9️⃣','ten':'🔟',
'red':'🔴','yellow':'🟡','blue':'🔵','green':'🟢','black':'⚫','white':'⚪','orange':'🍊','pink':'🌸','apple':'🍎','banana':'🍌','pear':'🍐','peach':'🍑','grape':'🍇','watermelon':'🍉',
'door':'🚪','window':'🪟','chair':'🪑','blackboard':'⬛','light':'💡','wall':'🧱','bed':'🛏️','lamp':'🪔','box':'📦','clock':'⏰','sofa':'🛋️','TV':'📺',
'ball':'⚽','car':'🚗','doll':'🪆','kite':'🪁','boat':'⛵','bus':'🚌','robot':'🤖','rice':'🍚','noodles':'🍜','bread':'🍞','egg':'🥚','milk':'🥛','water':'💧','juice':'🧃','cake':'🎂',
'father':'👨','mother':'👩','brother':'👦','sister':'👧','grandpa':'👴','grandma':'👵','baby':'👶','sunny':'☀️','rainy':'🌧️','windy':'🌬️','cloudy':'☁️','snowy':'❄️','hot':'🥵','cold':'🥶'}
MONS_EN=['文具怪','五官怪','动物怪','数字怪','彩色怪','水果怪','教室怪','房间怪','玩具怪','贪吃怪','家庭怪','天气怪']
def enbook(bid,name,units,start):
    L=[]
    for i,(title,words,sents,(st,lines)) in enumerate(units):
        items=[]
        for w in words.split('|'):
            en,zh=w.split(' ',1);zh=zh.replace('；','/')
            if en=='orange' and title.endswith('Colours'):p='🟠'
            else:p=PIC.get(en,'')
            assert p,en
            items.append({'en':en,'zh':zh,'pic':p})
        L.append({'id':f'{bid}{i+1}','name':title,'items':items,'sentences':sents,'stories':[{'t':st,'lines':[{'en':a,'zh':b} for a,b in lines]}],'mon':MONS_EN[start+i]})
    return {'id':bid,'name':name,'lessons':L}
D['en']=[b for b in D['en'] if b['id'] not in('g1en-a','g1en-b')]
D['en'].append(enbook('g1en-a','一年级英语上册（新起点）',EN_UP,0))
D['en'].append(enbook('g1en-b','一年级英语下册（新起点）',EN_DOWN,6))

MA=[('g1ma-a','一年级数学上册',[
 ('比多少','more','多多怪'),('位置：上下左右','pos','方向怪'),('1–5 的加减法','add5','加减小怪'),('认识图形（立体）','solid','积木怪'),
 ('6–10 的加法','add10','加法怪'),('6–10 的减法','sub10','减法怪'),('11–20 各数的认识','teen','十几怪'),('认识钟表','clock','钟表怪'),('20 以内的进位加法','add20','进位大王')]),
 ('g1ma-b','一年级数学下册',[
 ('20 以内的退位减法','sub20','退位大王'),('分类','odd','分类怪'),('100 以内数的认识','hundred','百数怪'),('认识人民币','money','钱币怪'),
 ('100 以内的加法','add100','百加怪'),('100 以内的减法','sub100','百减怪'),('找规律','pattern','规律怪')])]
D['ma']=[b for b in D['ma'] if not b['id'].startswith('g1ma')]
for bid,name,ls in MA:
    out=[]
    for i,(n,k,m) in enumerate(ls):
        L={'id':f'{bid}{i+1}','name':n,'mon':m}
        if k=='add5':L.update(kind='add',max=5)
        elif k=='add10':L.update(kind='add',max=10)
        elif k=='sub10':L.update(kind='sub',max=10)
        elif k=='solid':L.update(kind='shape',set='solid')
        else:L['kind']=k
        out.append(L)
    D['ma'].append({'id':bid,'name':name,'lessons':out})

exec(open(os.path.join(H,'bb1b_kewen.py')).read())
b=next(x for x in D['zh'] if x['id']=='bb1b')
shi=[l for l in b['lessons'] if l['id'] in ('b1b1','b1b2','b1b3','b1b4','b1b5','b1b6','b1b7','b1b8')]
kw=[{'id':f'b1bk{i+1}','name':f'课文{i+1} {t}','chars':c,'phrases':p.split(),**({'text':tx} if tx else {}),'stories':[{'t':st,'b':sb}]} for i,(t,c,p,tx,st,sb) in enumerate(KEWEN)]
for l in kw:
    for ch in l['chars']:
        if not any(ch in w and len(w)<=4 for w in l['phrases']) and ch not in D['extra']:raise SystemExit('no word for '+ch+' in '+l['name'])
b['lessons']=shi[:4]+kw[:4]+shi[4:]+kw[4:]
b['name']='部编版一年级下册'
open(P,'w').write('window.LESSONS='+json.dumps(D,ensure_ascii=False)+';\n')
print('en',[ (x['id'],len(x['lessons'])) for x in D['en']],'ma',[(x['id'],len(x['lessons'])) for x in D['ma']],'zh',[(x['id'],len(x['lessons'])) for x in D['zh']])
