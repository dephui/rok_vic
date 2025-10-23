function start() {
	document.getElementById('q1').style.display = "block";
	document.getElementById('start').style.display = "none";
	document.getElementById('restart').style.display = "block";
}

/*function restart(){
	document.getElementById('result').innerHTML = " ";
	document.getElementById('q1').style.display = "none";
	document.getElementById('q2').style.display = "none";
	document.getElementById('qinf').style.display = "none";
	document.getElementById('qcav').style.display = "none";
	document.getElementById('qarch').style.display = "none";
	document.getElementById('qsiege').style.display = "none";
	document.getElementById('qqinf').style.display = "none";
	document.getElementById('qcavd').style.display = "none";
	document.getElementById('qqsiege').style.display = "none";
	document.getElementById('qqcav').style.display = "none";
	document.getElementById('q').style.display = "none";
	document.getElementById('lcav').style.display = "none";
	document.getElementById('ccav').style.display = "none";
	document.getElementById('q1').style.display = "block";
}*/

function a_no() {
	document.getElementById('q1').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Поздравляю, твое мнение нам не интерсно";
}

function a_yes() {
	document.getElementById('q1').style.display = "none";
	document.getElementById("q2").style.display = "block";
}

function inf() {
	document.getElementById('q2').style.display = "none";
	document.getElementById('qinf').style.display = "block";
}

function cav() {
	document.getElementById('q2').style.display = "none";
	document.getElementById('qcav').style.display = "block";
}

function arch() {
	document.getElementById('q2').style.display = "none";
	document.getElementById('qarch').style.display = "block";
}

function siege() {
	document.getElementById('q2').style.display = "none";
	document.getElementById('qsiege').style.display = "block";
}

function a_inf() {
	document.getElementById('qinf').style.display = "none";
	document.getElementById('qqinf').style.display = "block";
}

function b_inf() {
	document.getElementById('qinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты не пехотинец, а дебил. Пожалуйста, удали игру плииииз";
}

function c_inf() {
	document.getElementById('qinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Поздравляю! Ты Максончик";
}

function a_dcav() {
	document.getElementById('qcavd').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ладно, ты кавалерист";
}

function b_dcav() {
	document.getElementById('qcavd').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Говно ты, а не кавалерист";
}

function a_cav() {
	document.getElementById('qcav').style.display = "none";
	document.getElementById('qcavd').style.display = "block";
}

function b_cav() {
	document.getElementById('qcav').style.display = "none";
	document.getElementById('ccav').style.display = "block";
}

function c_cav() {
	document.getElementById('qcav').style.display = "none";
	document.getElementById('lcav').style.display = "block";
}

function l_cav() {
	document.getElementById('lcav').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты Леша";
}

function d_cav() {
	document.getElementById('qcav').style.display = "none";
	document.getElementById('qqcav').style.display = "block";
}

function a_qinf() {
	document.getElementById('qqinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты истинный пехотинец";
}

function a_sinf() {
	document.getElementById('sinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты Севчик";
}

function b_sinf() {
	document.getElementById('sinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Забей на эту чепуху, ты истинный пехотинец";
}

function b_qinf() {
	document.getElementById('qqinf').style.display = "none";
	document.getElementById('sinf').style.display = "block";
}

function c_qinf() {
	document.getElementById('qqinf').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты Максончик, но без деспасито";
}

function a_ccav() {
	document.getElementById('ccav').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты чанибой, что ты здесь делаешь?";
}

function b_ccav() {
	document.getElementById('ccav').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Тогда ты донатор, проваливай отсюда";
}

function nek() {
	document.getElementById('q1').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Некитоос.....Некитос ";
}

function a_siege() {
	document.getElementById('qsiege').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "ОПА, Ты КНВ";
}

function b_siege() {
	document.getElementById('qsiege').style.display = "none";
	document.getElementById('qqsiege').style.display = "block";
}

function isi() {
	document.getElementById('qqsiege').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Ты странный";
}

function kleo() {
	document.getElementById('qqsiege').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Я вижу тут гангстера. Я доволен тобой. Продолжай дальше. Ты прошел эту жизнь. Победа!!!!";
}

function son() {
	document.getElementById('qqsiege').style.display = " none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Да тебе только ресурсы собирать. Ты фермер, брат";
}

function a_salad() {
	document.getElementById('qqcav').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "куда там, ты его не получишь. переходи на пехоту";
}

function b_salad() {
	document.getElementById('qqcav').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "ну ты и дибил, переходи на пехоту или удали игру нафиг";
}

function a_arch() {
	document.getElementById('qarch').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "ПИ**А. Надо было за пехоту начать";
}

function b_arch() {
	document.getElementById('qarch').style.display = "none";
	document.getElementById('result').style.display = "block";
	document.getElementById('result').innerHTML = "Мамке передай привет. Бери пехоту.";
}