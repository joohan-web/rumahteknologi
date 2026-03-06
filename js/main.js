const produkContainer = document.getElementById("produk-container")

if(produkContainer){

fetch("content/produk/produk.json")
.then(res => res.json())
.then(data => {

let html = ""

for(let p of data){

html += `

<div class="card">

<img src="${p.gambar}">

<h3>${p.nama}</h3>

<p>${p.deskripsi}</p>

<a href="${p.link}" class="btn" target="_blank">Lihat Produk</a>

</div>

`

}

produkContainer.innerHTML = html

})

}
