function truthFragment(){
  const vars=['a','b','c','d','e','g','h'], masks=shuffle(Array.from({length:128},(_,i)=>i)).slice(0,4);
  const bit=(m,i)=>(m>>(6-i))&1, forms=masks.map((m,j)=>vars.map((v,i)=>(bit(m,i)?'':'¬')+v).join(j===3?' ∨ ':' ∧ '));
  const rows=shuffle(masks.slice(0,3)),answer=randint(0,3);
  // The first three functions each select one row. The disjunction is true
  // in at least two rows, so all four answer signatures are distinct.
  const f=(m,j)=>j===3?Number(m!==(127^masks[3])):Number(m===masks[j]);
  return numbered('Какое выражение соответствует F?',forms,forms[answer],P('Дан фрагмент таблицы истинности логического выражения F.'),table([...vars,'F'],rows.map(m=>[...vars.map((_,i)=>bit(m,i)),f(m,answer)])));
}
function robotProblem(){
  const width=randint(5,8),height=randint(4,7),west=sample([true,false]),north=sample([true,false]),horizontalFirst=sample([true,false]);
  const side=west?'влево':'вправо',up=north?'вверх':'вниз',reverseX=west?'вправо':'влево',reverseY=north?'вниз':'вверх';
  const go=horizontalFirst?[side,up,reverseX]:[up,side,reverseY],condition={'влево':'слева свободно','вправо':'справа свободно','вверх':'сверху свободно','вниз':'снизу свободно'};
  const graph={width,height,x:randint(1,width-2),y:randint(1,height-2),west,north,horizontalFirst};
  const program='нач\n  нц пока [1]\n    '+go[0]+'\n  кц\n  нц пока [2]\n    '+go[1]+'\n  кц\n  закрасить\n  нц пока [3]\n    '+go[2]+'\n    закрасить\n  кц\nкон';
  return task(go.map(d=>condition[d]),P('Исполнитель Робот перемещается по клетчатому полю. Между соседними клетками может стоять стена. При попытке пройти сквозь стену Робот разрушается.'),ref('Команды движения: вверх, вниз, влево, вправо. Команда «закрасить» закрашивает текущую клетку. Условия проверяют, свободен ли путь или есть стена с указанной стороны.'),P('На бесконечном поле имеется прямоугольник, ограниченный стенами. Длины его сторон неизвестны. Робот находится в произвольной внутренней клетке. На рисунке 1 показан один из возможных случаев.'),['robot',graph],ask('Вставьте в алгоритм три условия, чтобы при любых размерах прямоугольника и любом начальном положении внутри него Робот закрасил клетки, как на рисунке 2.'),code(['Алгоритмический язык'],[program]));
}
function gradeEight(n){
  if(n===1){let base=sample([8,8,16]),x=randint(70,158);return task(x.toString(base).toUpperCase(),ask('Переведите десятичное число '+x+' в '+(base===8?'восьмеричную':'шестнадцатеричную')+' систему счисления. Основание системы писать не нужно.'))}
  if(n===2){const x=randint(67,122),s=v=>v.toString(2);return numbered('Какое из чисел a, записанных в двоичной системе, удовлетворяет условию '+x.toString(8)+'₈ < a < '+(x+2).toString(16).toUpperCase()+'₁₆?',[x-1,x,x+1,x+2].map(s),s(x+1))}
  if(n===3){let a=randint(83,192),b=randint(55,140),c=randint(146,229);return task(a-b+c,ask('Найдите значение выражения.'),['formula',a.toString(2)+'₂ − '+b.toString(8)+'₈ + '+c.toString(16).toUpperCase()+'₁₆'],P('Ответ запишите в десятичной системе счисления. Укажите только число, без основания системы счисления.'))}
  if(n===4){const a=randint(34,63),b=randint(9,a-8);return task((a-b).toString(2),ask('Выполните вычитание: '+a.toString(2)+'₂ − '+b.toString(2)+'₂.'),P('Ответ запишите в двоичной системе счисления. Основание системы писать не нужно.'))}
  if(n===5){const groups=[['Анна','Алёна','Ирина'],['Олег','Антон','Иван'],['Вера','Марина','Нина'],['Роман','Максим','Борис']],names=groups.map(sample),i=randint(0,3);
    const expr=['(первая буква гласная) И (последняя буква гласная)','НЕ (первая буква согласная) И (последняя буква согласная)','(первая буква согласная) И НЕ (последняя буква согласная)','НЕ ((первая буква гласная) ИЛИ (последняя буква гласная))'][i];
    return task(names[i],P('Дано 4 имени: '+shuffle(names).join(', ')+'.'),ask('Для какого из приведённых имён ИСТИННО высказывание?'),['formula',expr],P('Запишите в ответ это имя.'))}
  if(n===6)return truthFragment();
  if(n===7){const sub=randint(2,5),b=randint(2,7),start=2*sub+randint(1,3),end=(start-2*sub)*b*b-sub;return task(b,P('У исполнителя Умножитель две команды, которым присвоены номера:'),ref('1. вычти '+sub+'\n2. умножь на b'),P('Здесь b — неизвестное натуральное число, b ≥ 2. Первая команда уменьшает число на экране на '+sub+', вторая умножает его на b. Программа для исполнителя — последовательность номеров команд.'),ask('Найдите значение b, при котором из числа '+start+' по алгоритму 11221 получено число '+end+'.'))}
  if(n===8){const a=randint(3,8),target=randint(3,5),ts=shuffle(Array.from({length:20},(_,i)=>i+1)).slice(0,6),pairs=shuffle([...ts.map(t=>[randint(a+1,18),t]),...Array.from({length:3},()=>[randint(1,a),randint(1,20)])]),key=[...ts].sort((u,v)=>u-v)[target-1]+1;
    return task(key,P('Ниже приведена программа, записанная на четырёх языках программирования. A — целочисленный параметр, значение которого известно при запуске.'),languages({a,b:'A',and:true}),P('Было проведено 9 запусков программы. В качестве значений переменных s и t вводились пары:'),P(pairText(pairs)),ask('Укажите наименьшее целое значение параметра A, при котором для указанных входных данных программа напечатает «YES» ровно '+target+' раз.'))}
  if(n===9){const k=randint(2,4),u=randint(1,5),v=randint(1,4),a=randint(1,5),b=-randint(1,4),e=randint(1,4),f=randint(-4,4),dx=k*(u+a)+e,dy=k*(v+b)+f;const shift=(x,y)=>'Сместиться на ('+x+', '+y+')';return numbered('На какую одну команду можно заменить этот алгоритм, чтобы Чертёжник оказался в той же точке?',[[dx,dy],[dx-2,dy],[dx,dy+2],[-dx,dy]].map(p=>shift(...p)),shift(dx,dy),P('Исполнитель Чертёжник перемещается по координатной плоскости, оставляя след в виде линии.'),ref('Команда Сместиться на (a, b) переводит Чертёжника из точки (x, y) в точку (x + a, y + b). Конструкция «Повтори k раз … Конец» повторяет указанные команды k раз.'),P('Чертёжнику был дан для исполнения следующий алгоритм:'),code(['Алгоритм'],['Повтори '+k+' раз\n    '+shift(u,v)+'\n    '+shift(a,b)+'\nКонец\n'+shift(e,f)]))}
  if(n===10)return robotProblem();
  const lim=randint(3,8),div=sample([true,false]),bad=div?'0':'N % 10',condition=div?'d % '+lim+' == 0':'d < '+lim;
  const qualifies=d=>div?d%lim===0:d<lim;
  const inputs=Array.from({length:75},()=>randint(101,989));const x=sample(inputs),digits=Array.from(String(x),Number);
  let m=div?0:x%10;for(const d of digits)if(qualifies(d)&&d>m)m=d;
  const prog='N = int(input())\nm = '+bad+'\nwhile N > 0:\n    d = N % 10\n    if '+condition+':\n        if d > m:\n            m = d\n    N = N // 10\nif m == 0:\n    print("NO")\nelse:\n    print(m)';
  return task([m||'NO','m = -1','if m == -1:'],P('С клавиатуры считывается натуральное число N, не превышающее 10⁹. Требуется вывести максимальную цифру числа, '+(div?'кратную '+lim:'меньшую '+lim)+'. Если таких цифр нет, требуется вывести «NO». Программист написал программу неправильно.'),code(['Python'],[prog]),ask('А. Запишите, что выведет приведённая программа при вводе числа '+x+'.'),ask('Б. Исправьте две строки программы: инициализацию m и проверку после цикла.'))
}
