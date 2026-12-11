// Each block retains the structure of the corresponding archived task.
const P=s=>['p',s], ask=s=>['ask',s], table=(headers,rows)=>['table',headers,rows],
      choices=rows=>['choices',rows], code=(names,examples)=>['code',names,examples],
      ref=s=>['ref',s], sample=a=>random(a);
function task(key,...blocks){return {key:(Array.isArray(key)?key:[key]).map(String),blocks}}
function numbered(prompt,list,answer,...before){
  const rows=shuffle(list);
  return task(rows.indexOf(answer)+1,...before,ask(prompt),choices(rows));
}
function pairText(pairs){return pairs.map(([s,t])=>'('+s+'; '+t+')').join(', ')}
function languages(condition){
  const [op,opPy,opPas,opAlg]=condition.and?['&&','and','and','и']:['||','or','or','или'];
  const {a,b,first='s',second='t',cmp='>',cmp2='<',yes='YES',no='NO'}=condition;
  const l=first+' '+cmp+' '+a,r=second+' '+cmp2+' '+b;
  return code(['Алгоритмический язык','Python','C++','Паскаль'],[
    'алг\nнач\n  цел '+first+', '+second+'\n  ввод '+first+', '+second+'\n  если ('+l+') '+opAlg+' ('+r+')\n    то вывод "'+yes+'"\n    иначе вывод "'+no+'"\n  все\nкон',
    first+' = int(input())\n'+second+' = int(input())\nif ('+l+') '+opPy+' ('+r+'):\n    print("'+yes+'")\nelse:\n    print("'+no+'")',
    '#include <iostream>\nint main() {\n  int '+first+', '+second+';\n  std::cin >> '+first+' >> '+second+';\n  if (('+l+') '+op+' ('+r+'))\n    std::cout << "'+yes+'";\n  else std::cout << "'+no+'";\n}',
    'var '+first+', '+second+': integer;\nbegin\n  readln('+first+'); readln('+second+');\n  if ('+l+') '+opPas+' ('+r+') then\n    writeln(\''+yes+'\')\n  else writeln(\''+no+'\');\nend.'
  ])
}
function decodeCount(bits,codes){
  const ways=Array(bits.length+1).fill(0);ways[0]=1;
  for(let i=0;i<bits.length;i++)for(let c of codes)if(bits.startsWith(c,i))ways[i+c.length]=Math.min(2,ways[i+c.length]+ways[i]);
  return ways.at(-1);
}
function cipher(){
  const letters=Array.from('АДКНОРС'),base=['01','100','101','10','111','010','000'];
  const words=['АНОНС','СОСНА','НАСОС','ДОСАДА','ОСАДОК','АНАНАС','ДОСКА','НОРКА','КОРОНА','СОРОКА','ДОНОС','КРОНА'];
  for(;;){
    const codes=shuffle(base), bits=w=>Array.from(w,c=>codes[letters.indexOf(c)]).join('');
    const valid=words.filter(w=>decodeCount(bits(w),codes)===1);
    if(!valid.length)continue;const answer=sample(valid),others=new Set();
    for(let i=0;i<150&&others.size<3;i++){
      const s=Array.from({length:5},()=>sample(codes)).join('');
      if(decodeCount(s,codes)>1)others.add(s);
    }
    if(others.size!==3)continue;
    return task(answer,P('Катя шифрует русские слова, записывая вместо каждой буквы её код.'),table(letters,[codes]),P('Некоторые цепочки можно расшифровать несколькими способами. Даны четыре кодовые цепочки:'),['lines',shuffle([bits(answer),...others])],ask('Найдите цепочку, которая расшифровывается однозначно, и запишите в ответе расшифрованное слово.'));
  }
}
function gradeSeven(n){
  if(n===1)return cipher();
  if(n===2){const d=randint(4,7),length=8*randint(5,15);return task(length*d/8,P('Сообщение, записанное буквами '+(2**d)+'-символьного алфавита, содержит '+length+' символов. Для каждого символа используется минимально возможное одинаковое количество бит.'),ask('Чему равен информационный объём этого сообщения в байтах?'))}
  if(n===3){const devices=[['клавиатура','сканер','мышь','микрофон','джойстик'],['принтер','наушники','монитор','проектор','колонки'],['оперативная память','SSD-диск','flash-карта','жёсткий диск']];const t=randint(0,2),k=randint(2,3),rows=shuffle([...shuffle(devices[t]).slice(0,k),...shuffle(devices.filter((_,i)=>i!==t).flat()).slice(0,7-k)]);return task(rows.flatMap((v,i)=>devices[t].includes(v)?[i+1]:[]).join(''),ask('Выберите устройства '+['ввода информации','вывода информации','памяти'][t]+'.'),choices(rows))}
  if(n===4){const items=shuffle([['Видеофайл длительностью '+sample([60,90,120])+' минут в формате MP4',sample([2,3,4])+' Гбайт'],['Текстовый документ из '+sample([10,20,30])+' страниц без изображений в формате DOCX',sample([50,100,150])+' Кбайт'],sample([['Фотография 2400 × 3000 px в формате JPG','3 Мбайт'],['Звуковой файл длительностью 15 минут в формате MP3','25 Мбайт']])]);return task(items.map(r=>r[1]),ask('Установите соответствие между описанием файла и его наиболее вероятным размером. Каждый предложенный размер используйте один раз.'),table(['Описание файла','Размер файла'],items.map(([name],i)=>[name,'['+(i+1)+']'])))}
  if(n===5){const outer=sample(['Документы','Практика','Проекты']),inner=sample(['Алгебра','История','Химия']),year=String(randint(2023,2028)),file=sample(['Отчёт.docx','Задание.odt','Решение.txt']),whole=sample([true,false]);
    const target=whole?[year,inner,outer,file]:[year,inner,file],rows=shuffle([[year,inner,outer,file],[year,inner,file],[outer,year,inner,file],[outer,year,file]]),prompt='В каталоге '+outer+' хранился файл '+file+'. Позднее '+(whole?'этот каталог':'этот файл')+' перенесли в каталог '+inner+', расположенный в каталоге '+year+'.';
    return task(rows.findIndex(v=>v.join('/')===target.join('/'))+1,P('Выполните задание для одной из операционных систем: Windows или МОС 12 (Linux).'),ask('Укажите возможное полное имя файла после перемещения.'),P(prompt),table(['№','Для Windows','Для Linux'],rows.map((v,i)=>[i+1,'D:'+String.fromCharCode(92)+v.join(String.fromCharCode(92)),'/home/user/'+v.join('/')])));}
  if(n===6){const file=sample(['chem','index','lesson','task']),ext=sample(['.htm','.pdf','.txt']),host=sample(['library.','school.','class.']),zone=sample(['text','info','net']),proto=sample(['http','https','ftp']);const parts=shuffle([file,ext,host,zone+'/',proto+':','/']);const url=[proto+':','/','/',host,zone+'/',file,ext];return task(url.map(v=>parts.indexOf(v)+1).join(''),P('Доступ к файлу '+file+ext+', находящемуся на сервере '+host+zone+', осуществляется по протоколу '+proto+'. Фрагменты адреса файла закодированы цифрами от 1 до 6.'),ask('Запишите последовательность цифр, которая соответствует адресу файла в интернете. Цифры могут повторяться.'),table(['Цифра','Фрагмент'],parts.map((p,i)=>[i+1,p])))}
  if(n===7){const t=randint(8,18),r=randint(3,9),t2=t+sample([-3,-2,3,4]);return task(r*t2,P('Файл размером '+r*t+' Мбайт передаётся через некоторое соединение в течение '+t+' секунд.'),ask('Определите размер файла (в Мбайт), который можно передать через это же соединение за '+t2+' секунд. Считайте скорость постоянной.'))}
  if(n===8){const p=sample([4,8,12,16]),l=sample([16,32,64]),k=sample([32,48,64,80]);return task(p*l*k/1024,P('Статья, набранная на компьютере, содержит '+p+' страниц, на каждой странице '+l+' стр., в каждой строке '+k+' символов.'),ask('Определите информационный объём статьи (в Кбайт) в кодировке КОИ-8, в которой каждый символ кодируется 8 битами.'))}
  if(n===9){const w=sample([64,96,128,192]),h=sample([128,256,512]),b=randint(2,8);return task(2**b,P('Имеется растровое изображение размером '+w+' × '+h+' пикселей и объёмом '+(w*h*b/8192)+' Кбайт. Данные хранятся без сжатия, на каждый пиксель отводится одинаковое число бит.'),ask('Определите максимально возможное количество цветов в палитре изображения.'))}
  if(n===10){const c=sample([1,2]),d=sample([8,16,24]),f=sample([22,32,44,48]),t=sample([64,128,256]);return task(c*d*f*1000*t/8192,P('Производится '+(c===1?'одноканальная (моно)':'двухканальная (стерео)')+' запись звука с разрешением '+d+' бит и частотой дискретизации '+f+' кГц. Длительность звука '+t+' с. Сжатие данных не используется.'),ask('Определите информационный объём (в Кбайт) полученной записи.'))}
  if(n===11){const [id,q]=sample(Object.entries(bank).filter(([,v])=>v.g===7&&v.n===11)),order=shuffle([0,1,2,3,4,5,6]);return {...task(order.map(i=>q.key[i]),['archive',id]),order}}
  if(n===12){const a=randint(-4,4),b=randint(-3,4),and=sample([false,true]),pairs=shuffle([[a+1,b-1],[a,b],[a-1,b+1],[a+1,b+1],[a-2,b-1],...Array.from({length:4},()=>[randint(-6,7),randint(-6,7)])]);return task(pairs.filter(([s,k])=>and?s>a&&k<b:s>a||k<b).length,P('Ниже приведена программа, записанная на четырёх языках программирования.'),languages({a,b,and,second:'k',yes:'ДА',no:'НЕТ'}),P('Было проведено 9 запусков программы. В качестве значений переменных s и k вводились следующие пары чисел:'),P(pairText(pairs)),ask('Сколько было запусков, при которых программа напечатала «ДА»?'))}
  const mod=randint(4,10),rem=randint(1,mod-1),end=randint(19,42),sum=Array.from({length:end},(_,i)=>i%mod===rem?i:0).reduce((a,b)=>a+b,0);
  return task(sum,P('Ниже приведена программа, записанная на четырёх языках программирования.'),code(['Алгоритмический язык','Python','C++','Паскаль'],['алг\nнач\n  цел s, i\n  s := 0\n  нц для i от 0 до '+(end-1)+'\n    если mod(i, '+mod+') = '+rem+'\n      то s := s + i\n    все\n  кц\n  вывод s\nкон','s = 0\nfor i in range('+end+'):\n    if i % '+mod+' == '+rem+':\n        s += i\nprint(s)','#include <iostream>\nint main() {\n  int s = 0;\n  for (int i = 0; i < '+end+'; i++)\n    if (i % '+mod+' == '+rem+') s += i;\n  std::cout << s;\n}','var s, i: integer;\nbegin\n  s := 0;\n  for i := 0 to '+(end-1)+' do\n    if i mod '+mod+' = '+rem+' then s := s + i;\n  writeln(s);\nend.']),ask('Определите, что выведет программа на экран.'))
}
