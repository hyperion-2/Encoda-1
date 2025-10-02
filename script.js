const SOURCE = Array.from({length: 95}, (_,i)=>String.fromCharCode(i+32));
const HIRAGANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".split("");
const CYRILLIC = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя".split("");
const GREEK = "αβγδεζηθικλμνξοπρστυφχψω".split("");
const SYMBOLS = "@#&*!?~-=+/%\\|<>():;.,$^`\"'".split("");
let TARGET_POOL = [...HIRAGANA, ...CYRILLIC, ...GREEK, ...SYMBOLS];

while (TARGET_POOL.length < SOURCE.length) {
  TARGET_POOL.push(String.fromCharCode(0x2500 + TARGET_POOL.length));
}

function shuffle(pool, passphrase) {
  let seed = sha256(passphrase);
  let arr = pool.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    let j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function sha256(str) {
  const buffer = new TextEncoder().encode(str);
  let h = 0;
  for (let i = 0; i < buffer.length; i++) {
    h = (h*31 + buffer[i]) >>> 0;
  }
  return h;
}

function buildMaps(passphrase) {
  let shuffled = shuffle(TARGET_POOL, passphrase);
  let chosen = shuffled.slice(0, SOURCE.length);
  let enc = {}, dec = {};
  for (let i=0;i<SOURCE.length;i++) {
    enc[SOURCE[i]] = chosen[i];
    dec[chosen[i]] = SOURCE[i];
  }
  return {enc, dec};
}

function encode() {
  let pw = document.getElementById("passphrase").value;
  let txt = document.getElementById("inputText").value;
  let {enc} = buildMaps(pw);
  let out = txt.split("").map(ch=>enc[ch]||ch).join("");
  document.getElementById("outputText").value = out;
}

function decode() {
  let pw = document.getElementById("passphrase").value;
  let txt = document.getElementById("inputText").value;
  let {dec} = buildMaps(pw);
  let out = txt.split("").map(ch=>dec[ch]||ch).join("");
  document.getElementById("outputText").value = out;
}

function copyOutput() {
  let out = document.getElementById("outputText");
  out.select();
  document.execCommand("copy");
  alert("Copied to clipboard!");
}
