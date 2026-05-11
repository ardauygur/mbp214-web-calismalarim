let harfSayisi = 0;

async function bilgiCek() {
    try {

        let cevap = await fetch("https://catfact.ninja/fact");
        let veri = await cevap.json();

        document.getElementById("kediYazisi").innerHTML = veri.fact;
        document.getElementById("liste").innerHTML += "<li>" + veri.fact + "</li>";
        harfSayisi = veri.length;

    } catch (hata) {
        alert("Hata!");
    }
}

function detay() {
    alert("Bu metin tam " + harfSayisi + " harften oluşmaktadır.");
}

bilgiCek();