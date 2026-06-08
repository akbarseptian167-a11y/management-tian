const STORAGE_KEY = "tian_finance_manager";

let appData = JSON.parse(
    localStorage.getItem(STORAGE_KEY)
) || {

    saldoUtama: 0,
    saldoToko: 0,

    saldoFazzpay: 0,
    saldoAgenPulsa: 0,
    saldoPasarKuota: 0,

    pemasukan: [],
    pengeluaran: [],

    tabungan: {
        saldo: 0,
        target: 0
    },

    penjualan: [],
    rekapHarian: [],

    profitHariIni: 0

};

function saveData(){

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(appData)
    );

}

function formatRupiah(angka){

    return "Rp " +
    Number(angka)
    .toLocaleString("id-ID");

}

function scrollToSection(id){

    document
    .getElementById(id)
    .scrollIntoView({
        behavior:"smooth"
    });

}

function totalPemasukan(){

    return appData.pemasukan.reduce(
        (a,b)=>a+b.nominal,
        0
    );

}

function totalPengeluaran(){

    return appData.pengeluaran.reduce(
        (a,b)=>a+b.nominal,
        0
    );

}

function updateDashboard(){

    const saldoUtama =
    Number(appData.saldoUtama) || 0;

    const saldoToko =
    Number(appData.saldoToko) || 0;

    const totalTabungan =
    Number(appData.tabungan.saldo) || 0;

    const pemasukan =
    totalPemasukan() || 0;

    const pengeluaran =
    totalPengeluaran() || 0;

    const sisaUang =

    saldoUtama +
    saldoToko +
    pemasukan -
    pengeluaran -
    totalTabungan;

    document.getElementById(
        "saldoUtamaText"
    ).textContent =
    formatRupiah(saldoUtama);

    document.getElementById(
        "saldoToko"
    ).textContent =
    formatRupiah(saldoToko);

    document.getElementById(
        "totalPemasukan"
    ).textContent =
    formatRupiah(pemasukan);

    document.getElementById(
        "totalPengeluaran"
    ).textContent =
    formatRupiah(pengeluaran);

    document.getElementById(
        "totalTabunganDashboard"
    ).textContent =
    formatRupiah(totalTabungan);

    document.getElementById(
        "sisaUang"
    ).textContent =
    formatRupiah(sisaUang);

}

function renderPemasukan(){

    const tbody =
    document.getElementById(
        "pemasukanTable"
    );

    if(!tbody) return;

    tbody.innerHTML = "";

    appData.pemasukan
    .slice()
    .reverse()
    .forEach(item=>{

        const row =
        document.createElement("tr");

        row.innerHTML = `
            <td>${item.tanggal}</td>
            <td>${item.nama}</td>
            <td>${formatRupiah(item.nominal)}</td>
        `;

        tbody.appendChild(row);

    });

}

function renderPengeluaran(){

    const tbody =
    document.getElementById(
        "pengeluaranTable"
    );

    if(!tbody) return;

    tbody.innerHTML = "";

    appData.pengeluaran
    .slice()
    .reverse()
    .forEach(item=>{

        const row =
        document.createElement("tr");

        row.innerHTML = `
            <td>${item.tanggal}</td>
            <td>${item.nama}</td>
            <td>${formatRupiah(item.nominal)}</td>
        `;

        tbody.appendChild(row);

    });

}

document
.getElementById(
    "tambahPemasukan"
)
.addEventListener(
    "click",
    ()=>{

        const nama =
        document
        .getElementById(
            "namaPemasukan"
        )
        .value;

        const nominal =
        Number(
            document
            .getElementById(
                "jumlahPemasukan"
            )
            .value
        );

        if(!nama || nominal <= 0){
            return;
        }

        appData.pemasukan.push({

            nama,
            nominal,

            tanggal:
            new Date()
            .toLocaleDateString(
                "id-ID"
            )

        });

        saveData();

        renderPemasukan();

        updateDashboard();

        document
        .getElementById(
            "namaPemasukan"
        )
        .value = "";

        document
        .getElementById(
            "jumlahPemasukan"
        )
        .value = "";

    }
);

document
.getElementById(
    "tambahPengeluaran"
)
.addEventListener(
    "click",
    ()=>{

        const nama =
        document
        .getElementById(
            "namaPengeluaran"
        )
        .value;

        const nominal =
        Number(
            document
            .getElementById(
                "jumlahPengeluaran"
            )
            .value
        );

        if(!nama || nominal <= 0){
            return;
        }

        appData.pengeluaran.push({

            nama,
            nominal,

            tanggal:
            new Date()
            .toLocaleDateString(
                "id-ID"
            )

        });

        saveData();

        renderPengeluaran();

        updateDashboard();

    }
);

updateDashboard();

renderPemasukan();

renderPengeluaran();

function updateTabungan(){

    const totalTabungan =
    document.getElementById(
        "totalTabungan"
    );

    if(totalTabungan){

        totalTabungan.textContent =
        formatRupiah(
            appData.tabungan.saldo
        );

    }

    const dashboardTabungan =
    document.getElementById(
        "totalTabunganDashboard"
    );

    if(dashboardTabungan){

        dashboardTabungan.textContent =
        formatRupiah(
            appData.tabungan.saldo
        );

    }

    let persen = 0;

    if(
        appData.tabungan.target > 0
    ){

        persen =
        (
            appData.tabungan.saldo /
            appData.tabungan.target
        ) * 100;

    }

    if(
        persen > 100
    ){

        persen = 100;

    }

    const progressFill =
    document.getElementById(
        "progressFill"
    );

    if(progressFill){

        progressFill.style.width =
        persen + "%";

    }

    const progressText =
    document.getElementById(
        "progressText"
    );

    if(progressText){

        progressText.textContent =
        persen.toFixed(1) + "%";

    }

}

document
.getElementById(
    "simpanSaldoUtama"
)
.addEventListener(
    "click",
    ()=>{

        const saldo =
        Number(
            document
            .getElementById(
                "saldoUtamaInput"
            )
            .value
        );

        appData.saldoUtama =
        saldo;

        saveData();

        updateDashboard();

        alert(
            "Saldo utama berhasil disimpan"
        );

    }
);

document
.getElementById(
    "simpanTarget"
)
.addEventListener(
    "click",
    ()=>{

        const target =
        Number(
            document
            .getElementById(
                "targetTabungan"
            )
            .value
        );

        appData.tabungan.target =
        target;

        saveData();

        updateTabungan();

    }
);

document
.getElementById(
    "tambahTabungan"
)
.addEventListener(
    "click",
    ()=>{

        const nominal =
        Number(
            document
            .getElementById(
                "tabungMasuk"
            )
            .value
        );

        if(
            nominal <= 0
        ){
            return;
        }

        appData.tabungan.saldo +=
        nominal;

        saveData();

        updateTabungan();

        updateDashboard();

        document
        .getElementById(
            "tabungMasuk"
        )
        .value = "";

    }
);

document
.getElementById(
    "tarikTabungan"
)
.addEventListener(
    "click",
    ()=>{

        const nominal =
        Number(
            document
            .getElementById(
                "tabungKeluar"
            )
            .value
        );

        if(
            nominal <= 0
        ){
            return;
        }

        if(
            nominal >
            appData.tabungan.saldo
        ){

            alert(
                "Saldo tabungan tidak cukup"
            );

            return;

        }

        appData.tabungan.saldo -=
        nominal;

        saveData();

        updateTabungan();

        updateDashboard();

        document
        .getElementById(
            "tabungKeluar"
        )
        .value = "";

    }
);

function updateProviderSaldo(){

    const fazz =
    document.getElementById(
        "saldoFazzpay"
    );

    if(fazz){

        fazz.textContent =
        formatRupiah(
            appData.saldoFazzpay
        );

    }

    const agen =
    document.getElementById(
        "saldoAgenPulsa"
    );

    if(agen){

        agen.textContent =
        formatRupiah(
            appData.saldoAgenPulsa
        );

    }

    const pasar =
    document.getElementById(
        "saldoPasarKuota"
    );

    if(pasar){

        pasar.textContent =
        formatRupiah(
            appData.saldoPasarKuota
        );

    }

}

document
.getElementById(
    "ubahSaldo"
)
.addEventListener(
    "click",
    ()=>{

        const provider =
        document
        .getElementById(
            "editSaldoProvider"
        )
        .value;

        const saldo =
        Number(
            document
            .getElementById(
                "saldoBaru"
            )
            .value
        );

        if(
            saldo < 0
        ){
            return;
        }

        if(
            provider ===
            "fazzpay"
        ){

            appData.saldoFazzpay =
            saldo;

        }

        if(
            provider ===
            "agenpulsa"
        ){

            appData.saldoAgenPulsa =
            saldo;

        }

        if(
            provider ===
            "pasarkuota"
        ){

            appData.saldoPasarKuota =
            saldo;

        }

        saveData();

        updateProviderSaldo();

        document
        .getElementById(
            "saldoBaru"
        )
        .value = "";

    }
);

const saldoInput =
document.getElementById(
    "saldoUtamaInput"
);

if(saldoInput){

    saldoInput.value =
    appData.saldoUtama;

}

const targetInput =
document.getElementById(
    "targetTabungan"
);

if(targetInput){

    targetInput.value =
    appData.tabungan.target;

}

updateTabungan();

updateProviderSaldo();

updateDashboard();

function renderPenjualan(){

    const tbody =
    document.getElementById(
        "penjualanTable"
    );

    if(!tbody){
        return;
    }

    tbody.innerHTML = "";

    appData.penjualan
    .slice()
    .reverse()
    .forEach(item=>{

        const row =
        document.createElement(
            "tr"
        );

        row.innerHTML = `
            <td>${item.tanggal}</td>
            <td>${item.kategori}</td>
            <td>${item.nama}</td>
            <td>${formatRupiah(item.modal)}</td>
            <td>${formatRupiah(item.jual)}</td>
            <td>${item.jumlah}</td>
            <td>${formatRupiah(item.profit)}</td>
        `;

        tbody.appendChild(
            row
        );

    });

    document
    .getElementById(
        "profitHariIni"
    )
    .textContent =
    formatRupiah(
        appData.profitHariIni
    );

}

function tambahPenjualan(
    kategori,
    nama,
    modal,
    jual,
    jumlah
){

    const profit =
    (
        jual - modal
    ) * jumlah;

    appData.penjualan.push({

        tanggal:
        new Date()
        .toLocaleDateString(
            "id-ID"
        ),

        kategori,
        nama,
        modal,
        jual,
        jumlah,
        profit

    });

    appData.profitHariIni +=
    profit;

    saveData();

    renderPenjualan();

    updateDashboard();

}

document
.getElementById(
    "simpanElektrik"
)
.addEventListener(
    "click",
    ()=>{

        const provider =
        document
        .getElementById(
            "providerElektrik"
        )
        .value;

        const nama =
        document
        .getElementById(
            "namaElektrik"
        )
        .value;

        const modal =
        Number(
            document
            .getElementById(
                "modalElektrik"
            )
            .value
        );

        const jual =
        Number(
            document
            .getElementById(
                "jualElektrik"
            )
            .value
        );

        const jumlah =
        Number(
            document
            .getElementById(
                "jumlahElektrik"
            )
            .value
        );

        if(
            !nama ||
            modal <= 0 ||
            jual <= 0 ||
            jumlah <= 0
        ){
            return;
        }

        const totalModal =
        modal * jumlah;

        if(
            provider ===
            "agenpulsa"
        ){

            if(
                appData.saldoAgenPulsa <
                totalModal
            ){
                alert(
                    "Saldo AgenPulsa tidak cukup"
                );
                return;
            }

            appData.saldoAgenPulsa -=
            totalModal;

        }

        if(
            provider ===
            "pasarkuota"
        ){

            if(
                appData.saldoPasarKuota <
                totalModal
            ){
                alert(
                    "Saldo PasarKuota tidak cukup"
                );
                return;
            }

            appData.saldoPasarKuota -=
            totalModal;

        }

        updateProviderSaldo();

        tambahPenjualan(
            "Elektrik",
            nama,
            modal,
            jual,
            jumlah
        );

    }
);

document
.getElementById(
    "simpanTf"
)
.addEventListener(
    "click",
    ()=>{

        const provider =
        document
        .getElementById(
            "providerTf"
        )
        .value;

        const nominal =
        Number(
            document
            .getElementById(
                "nominalTf"
            )
            .value
        );

        const admin =
        Number(
            document
            .getElementById(
                "adminTf"
            )
            .value
        );

        if(
            nominal <= 0
        ){
            return;
        }

        if(
            provider ===
            "fazzpay"
        ){

            if(
                appData.saldoFazzpay <
                nominal
            ){
                alert(
                    "Saldo FazzPay tidak cukup"
                );
                return;
            }

            appData.saldoFazzpay -=
            nominal;

            updateProviderSaldo();

        }

        tambahPenjualan(
            "Transfer",
            provider.toUpperCase(),
            nominal,
            nominal + admin,
            1
        );

    }
);

document
.getElementById(
    "simpanVoucher"
)
.addEventListener(
    "click",
    ()=>{

        const nama =
        document
        .getElementById(
            "namaVoucher"
        )
        .value;

        const modal =
        Number(
            document
            .getElementById(
                "modalVoucher"
            )
            .value
        );

        const jual =
        Number(
            document
            .getElementById(
                "jualVoucher"
            )
            .value
        );

        const jumlah =
        Number(
            document
            .getElementById(
                "jumlahVoucher"
            )
            .value
        );

        if(
            !nama ||
            modal <= 0 ||
            jual <= 0 ||
            jumlah <= 0
        ){
            return;
        }

        tambahPenjualan(
            "Voucher",
            nama,
            modal,
            jual,
            jumlah
        );

    }
);

document
.getElementById(
    "simpanEs"
)
.addEventListener(
    "click",
    ()=>{

        const jenis =
        document
        .getElementById(
            "jenisEs"
        )
        .value;

        const jumlah =
        Number(
            document
            .getElementById(
                "jumlahEs"
            )
            .value
        );

        if(
            jumlah <= 0
        ){
            return;
        }

        let totalJual = 0;

        if(
            jenis ===
            "kecil"
        ){

            totalJual =
            Math.floor(
                jumlah / 2
            ) * 5000;

            if(
                jumlah % 2 === 1
            ){

                totalJual +=
                3000;

            }

        }

        if(
            jenis ===
            "besar"
        ){

            totalJual =
            jumlah * 5000;

        }

        appData.penjualan.push({

            tanggal:
            new Date()
            .toLocaleDateString(
                "id-ID"
            ),

            kategori:
            "Es Teh",

            nama:
            jenis === "kecil"
            ? "Cup Kecil"
            : "Cup Besar",

            modal:0,

            jual:totalJual,

            jumlah,

            profit:totalJual

        });

        appData.profitHariIni +=
        totalJual;

        saveData();

        renderPenjualan();

        updateDashboard();

    }
);

renderPenjualan();

function renderRekap(){

    const tbody =
    document.getElementById(
        "rekapTable"
    );

    if(!tbody){
        return;
    }

    tbody.innerHTML = "";

    appData.rekapHarian
    .slice()
    .reverse()
    .forEach(item=>{

        const row =
        document.createElement(
            "tr"
        );

        row.innerHTML = `
            <td>${item.tanggal}</td>
            <td>${formatRupiah(item.profit)}</td>
        `;

        tbody.appendChild(
            row
        );

    });

}

document
.getElementById(
    "tutupToko"
)
.addEventListener(
    "click",
    ()=>{

        if(
            appData.profitHariIni <= 0
        ){
            alert(
                "Belum ada profit hari ini"
            );
            return;
        }

        appData.rekapHarian.push({

            tanggal:
            new Date()
            .toLocaleDateString(
                "id-ID"
            ),

            profit:
            appData.profitHariIni,

            penjualan:
            [...appData.penjualan]

        });

        appData.saldoToko +=
        appData.profitHariIni;

        appData.penjualan = [];

        appData.profitHariIni = 0;

        saveData();

        renderPenjualan();

        renderRekap();

        updateDashboard();

        updateCharts();

        alert(
            "Toko berhasil ditutup"
        );

    }
);

document
.getElementById(
    "toggleRekap"
)
.addEventListener(
    "click",
    ()=>{

        const box =
        document
        .getElementById(
            "rekapContainer"
        );

        if(
            box.style.display ===
            "block"
        ){

            box.style.display =
            "none";

        }else{

            box.style.display =
            "block";

        }

    }
);

let dailyChart;
let monthlyChart;
let yearlyChart;

function updateCharts(){

    if(
        typeof Chart ===
        "undefined"
    ){
        return;
    }

    const labels =
    appData.rekapHarian.map(
        item=>item.tanggal
    );

    const data =
    appData.rekapHarian.map(
        item=>item.profit
    );

    const dailyCanvas =
    document.getElementById(
        "dailyChart"
    );

    if(
        dailyCanvas
    ){

        if(
            dailyChart
        ){

            dailyChart.destroy();

        }

        dailyChart =
        new Chart(
            dailyCanvas,
            {

                type:"line",

                data:{

                    labels,

                    datasets:[{

                        label:
                        "Profit Harian",

                        data,

                        tension:0.3

                    }]

                }

            }
        );

    }

    const monthlyCanvas =
    document.getElementById(
        "monthlyChart"
    );

    if(
        monthlyCanvas
    ){

        if(
            monthlyChart
        ){

            monthlyChart.destroy();

        }

        monthlyChart =
        new Chart(
            monthlyCanvas,
            {

                type:"bar",

                data:{

                    labels,

                    datasets:[{

                        label:
                        "Profit Bulanan",

                        data

                    }]

                }

            }
        );

    }

    const yearlyCanvas =
    document.getElementById(
        "yearlyChart"
    );

    if(
        yearlyCanvas
    ){

        if(
            yearlyChart
        ){

            yearlyChart.destroy();

        }

        yearlyChart =
        new Chart(
            yearlyCanvas,
            {

                type:"bar",

                data:{

                    labels,

                    datasets:[{

                        label:
                        "Profit Tahunan",

                        data

                    }]

                }

            }
        );

    }

}

window.addEventListener(
    "load",
    ()=>{

        updateDashboard();

        updateTabungan();

        updateProviderSaldo();

        renderPemasukan();

        renderPengeluaran();

        renderPenjualan();

        renderRekap();

        updateCharts();

    }
);