let barang = JSON.parse(localStorage.getItem("barang")) || [];

function showData() {
    const table = document.getElementById("dataTable");
    table.innerHTML = "";

    barang.forEach((item, index) => {
        let row = `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kategori}</td>
            <td>${item.jumlah}</td>
            <td>${item.harga}</td>
            <td>${item.jumlah * item.harga}</td>
            <td>
                <button class="edit" onclick="editData(${index})">Edit</button>
                <button class="delete" onclick="deleteData(${index})">Hapus</button>
            </td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

document.getElementById("btnAdd").addEventListener("click", () => {
    const nama = document.getElementById("nama").value;
    const kategori = document.getElementById("kategori").value;
    const jumlah = document.getElementById("jumlah").value;
    const harga = document.getElementById("harga").value;

    if (nama === "" || kategori === "" || jumlah === "" || harga === "") {
        alert("Semua field wajib diisi!");
        return;
    }

    barang.push({
        nama,
        kategori,
        jumlah: Number(jumlah),
        harga: Number(harga)
    });

    localStorage.setItem("barang", JSON.stringify(barang));
    showData();
    clearForm();
});

function clearForm() {
    document.getElementById("nama").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("harga").value = "";
}

function deleteData(index) {
    if (confirm("Yakin ingin menghapus data ini?")) {
        barang.splice(index, 1);
        localStorage.setItem("barang", JSON.stringify(barang));
        showData();
    }
}

function editData(index) {
    const item = barang[index];
    document.getElementById("nama").value = item.nama;
    document.getElementById("kategori").value = item.kategori;
    document.getElementById("jumlah").value = item.jumlah;
    document.getElementById("harga").value = item.harga;

    document.getElementById("btnAdd").style.display = "none";

    let btnUpdate = document.createElement("button");
    btnUpdate.textContent = "Update Data";
    btnUpdate.id = "btnUpdate";
    document.querySelector(".form-box").appendChild(btnUpdate);

    btnUpdate.onclick = function () {
        item.nama = document.getElementById("nama").value;
        item.kategori = document.getElementById("kategori").value;
        item.jumlah = Number(document.getElementById("jumlah").value);
        item.harga = Number(document.getElementById("harga").value);

        localStorage.setItem("barang", JSON.stringify(barang));
        showData();
        clearForm();

        btnUpdate.remove();
        document.getElementById("btnAdd").style.display = "inline-block";
    };
}

showData();
