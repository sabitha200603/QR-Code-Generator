let scannerStarted = false;

window.onload = () => {
loadHistory();
};

// Generate Normal QR

function generateQR(){

let text =
document.getElementById("text").value.trim();

let size =
document.getElementById("size").value;

if(text === ""){

alert("Please Enter Text or URL");

return;
}

createQR(text,size);

saveHistory(text);

}

// Common QR Function

function createQR(data,size=250){

document.getElementById("qrcode").innerHTML="";

new QRCode(

document.getElementById("qrcode"),

{
text:data,
width:Number(size),
height:Number(size)
}

);

}

// File QR

function generateFileQR(){

let file =
document.getElementById("fileInput").files[0];

if(!file){

alert("Please Select File");

return;
}

let fileURL =
URL.createObjectURL(file);

createQR(fileURL);

saveHistory("📁 " + file.name);

}

// WhatsApp QR

function createWhatsappQR(){

let number =
prompt(
"Enter WhatsApp Number with Country Code\nExample: 919876543210"
);

if(!number) return;

let url =
"https://wa.me/" + number;

createQR(url);

saveHistory("📱 WhatsApp : " + number);

}

// Gmail QR

function createEmailQR(){

let email =
prompt(
"Enter Gmail Address"
);

if(!email) return;

let mail =
"mailto:" + email;

createQR(mail);

saveHistory("📧 " + email);

}

// Website QR

function createWebsiteQR(){

let site =
prompt(
"Enter Website URL"
);

if(!site) return;

createQR(site);

saveHistory("🌐 " + site);

}

// Download QR

function downloadQR(){

let qrImage =
document.querySelector("#qrcode img");

if(!qrImage){

alert("Generate QR First");

return;
}

let link =
document.createElement("a");

link.href =
qrImage.src;

link.download =
"QRCode.png";

link.click();

}

// Copy Text

function copyText(){

let value =
document.getElementById("text").value;

if(value === ""){

alert("Nothing To Copy");

return;
}

navigator.clipboard.writeText(value);

alert("Copied Successfully");

}

// Clear QR

function clearQR(){

document.getElementById("text").value="";

document.getElementById("qrcode").innerHTML="";

}

// Dark Mode

function toggleDark(){

document.body.classList.toggle("dark");

}

// Save History

function saveHistory(data){

let history =

JSON.parse(
localStorage.getItem("qrHistory")
)

|| [];

history.push(data);

localStorage.setItem(

"qrHistory",

JSON.stringify(history)

);

loadHistory();

}

// Load History

function loadHistory(){

let history =

JSON.parse(
localStorage.getItem("qrHistory")
)

|| [];

let list =
document.getElementById("historyList");

list.innerHTML="";

history.slice().reverse().forEach(

(item,index)=>{

let li =
document.createElement("li");

li.style.display="flex";
li.style.justifyContent="space-between";
li.style.alignItems="center";
li.style.gap="10px";

let text =
document.createElement("span");

text.innerHTML=item;

text.style.cursor="pointer";
text.style.whiteSpace="nowrap";

text.style.overflow="hidden";

text.style.textOverflow="ellipsis";

// Click History -> Reopen QR

text.onclick=()=>{

let qrText=item
.replace("📱 WhatsApp : ","https://wa.me/")
.replace("📧 ","mailto:")
.replace("🌐 ","")
.replace("📁 ","");

createQR(qrText);

};

// Delete Button

let delBtn =
document.createElement("button");

delBtn.innerHTML="🗑";

delBtn.style.padding="8px";

delBtn.style.minWidth="45px";

delBtn.onclick=()=>{

let originalIndex =
history.length-1-index;

history.splice(
originalIndex,
1
);

localStorage.setItem(

"qrHistory",

JSON.stringify(history)

);

loadHistory();

};

li.appendChild(text);
li.appendChild(delBtn);

list.appendChild(li);

}

);

}

// Clear All History

function clearHistory(){

let ok =
confirm(
"Delete Entire QR History?"
);

if(!ok) return;

localStorage.removeItem(
"qrHistory"
);

loadHistory();

}

// QR Scanner

function startScanner(){

if(scannerStarted) return;

scannerStarted=true;

const scanner =

new Html5QrcodeScanner(

"reader",

{
fps:10,
qrbox:250
}

);

scanner.render(

(success)=>{

alert(
"Scanned Result:\n\n"
+ success
);

},

(error)=>{

}

);

}