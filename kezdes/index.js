//   alert("hurrá")
// let ,const, var - ezzel deklarááljuk a változókat,nincsenek tipusok hatokörök vannek
let uzenetElem = document.getElementById("uzenet");
console.log(typeof uzenetElem);
uzenetElem.innerHTML = "<h1>sgdffdsfdsgsdfdf</h1>";

const afa = 0.27;

//afa = 0.17;

let a = 2; //number
let b = 3; //string

let osszeg = a + b;

console.log(osszeg);

let fizetekEAfat = false;
let ar =1234
/*ha fizetrek afat akkor azt írja ha nem akkor meg annakaz árát*/
if (fizetekEAfat==true){
    console.log(ar+ar*afa)

}else{
    console.log(ar)
}
//a 3=== az a tipust is nézi alabol meg nem

if(2==="2"){
    console.log(true)
}else{
     console.log(false)   
}