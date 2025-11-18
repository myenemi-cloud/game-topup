let selectedGame = '';
let selectedPayment = '';
let selectedPackage = '';
let selectedMembership = '';

function calculateTotal(price, fee) {
    // Parse harga dan biaya admin, asumsikan format "Rp XXX.XXX"
    const priceNum = parseInt(price.replace(/[^\d]/g, ''));
    const feeNum = parseInt(fee.replace(/[^\d]/g, ''));
    const total = priceNum + feeNum;
    return `Rp ${total.toLocaleString('id-ID')}`;
}

const gameOptions = {
    'Mobile Legends': [
        { value: '50k', text: '50.000 Diamonds', price: 'Rp 50.000' },
        { value: '100k', text: '100.000 Diamonds', price: 'Rp 100.000' },
        { value: '250k', text: '250.000 Diamonds', price: 'Rp 250.000' },
        { value: '500k', text: '500.000 Diamonds', price: 'Rp 500.000' }
    ],
    'PUBG Mobile': [
        { value: '60', text: '60 UC', price: 'Rp 10.000' },
        { value: '325', text: '325 UC', price: 'Rp 50.000' },
        { value: '660', text: '660 UC', price: 'Rp 100.000' },
        { value: '1800', text: '1.800 UC', price: 'Rp 250.000' }
    ],
    'Free Fire': [
        { value: '100', text: '100 Diamonds', price: 'Rp 10.000' },
        { value: '310', text: '310 Diamonds', price: 'Rp 30.000' },
        { value: '520', text: '520 Diamonds', price: 'Rp 50.000' },
        { value: '1080', text: '1.080 Diamonds', price: 'Rp 100.000' }
    ],
    'Valorant': [
        { value: '475', text: '475 VP', price: 'Rp 50.000' },
        { value: '1000', text: '1.000 VP', price: 'Rp 100.000' },
        { value: '2050', text: '2.050 VP', price: 'Rp 200.000' },
        { value: '4100', text: '4.100 VP', price: 'Rp 400.000' }
    ],
    'Genshin Impact': [
        { value: '60', text: '60 Genesis Crystals', price: 'Rp 15.000' },
        { value: '300', text: '300 Genesis Crystals', price: 'Rp 75.000' },
        { value: '980', text: '980 Genesis Crystals', price: 'Rp 240.000' },
        { value: '1980', text: '1.980 Genesis Crystals', price: 'Rp 480.000' }
    ],
    'Arena of Valor': [
        { value: '100', text: '100 Vouchers', price: 'Rp 10.000' },
        { value: '520', text: '520 Vouchers', price: 'Rp 50.000' },
        { value: '1060', text: '1.060 Vouchers', price: 'Rp 100.000' },
        { value: '2180', text: '2.180 Vouchers', price: 'Rp 200.000' }
    ],
    'Call of Duty Mobile': [
        { value: '80', text: '80 CP', price: 'Rp 10.000' },
        { value: '400', text: '400 CP', price: 'Rp 50.000' },
        { value: '850', text: '850 CP', price: 'Rp 100.000' },
        { value: '1800', text: '1.800 CP', price: 'Rp 200.000' }
    ],
    'League of Legends': [
        { value: '650', text: '650 RP', price: 'Rp 50.000' },
        { value: '1380', text: '1.380 RP', price: 'Rp 100.000' },
        { value: '2850', text: '2.850 RP', price: 'Rp 200.000' },
        { value: '5750', text: '5.750 RP', price: 'Rp 400.000' }
    ],
    'Dota 2': [
        { value: '1', text: '1 Battle Pass', price: 'Rp 25.000' },
        { value: '2', text: '2 Battle Pass', price: 'Rp 50.000' },
        { value: '5', text: '5 Battle Pass', price: 'Rp 125.000' },
        { value: '10', text: '10 Battle Pass', price: 'Rp 250.000' }
    ],
    'Overwatch 2': [
        { value: '1000', text: '1.000 Credits', price: 'Rp 50.000' },
        { value: '2100', text: '2.100 Credits', price: 'Rp 100.000' },
        { value: '4400', text: '4.400 Credits', price: 'Rp 200.000' },
        { value: '8900', text: '8.900 Credits', price: 'Rp 400.000' }
    ],
    'Apex Legends': [
        { value: '280', text: '280 Apex Coins', price: 'Rp 25.000' },
        { value: '550', text: '550 Apex Coins', price: 'Rp 50.000' },
        { value: '1150', text: '1.150 Apex Coins', price: 'Rp 100.000' },
        { value: '2400', text: '2.400 Apex Coins', price: 'Rp 200.000' }
    ],
    'Fortnite': [
        { value: '1000', text: '1.000 V-Bucks', price: 'Rp 50.000' },
        { value: '2800', text: '2.800 V-Bucks', price: 'Rp 150.000' },
        { value: '5000', text: '5.000 V-Bucks', price: 'Rp 250.000' },
        { value: '13500', text: '13.500 V-Bucks', price: 'Rp 650.000' }
    ]
};

const membershipOptions = {
    'Battle Pass Mobile Legends': [
        { value: 'weekly', text: 'Weekly Battle Pass', price: 'Rp 25.000' },
        { value: 'monthly', text: 'Monthly Battle Pass', price: 'Rp 100.000' }
    ],
    'Weekly Pass PUBG': [
        { value: 'weekly', text: 'Weekly Pass', price: 'Rp 30.000' },
        { value: 'monthly', text: 'Monthly Pass', price: 'Rp 120.000' }
    ],
    'Elite Pass Free Fire': [
        { value: 'weekly', text: 'Weekly Elite Pass', price: 'Rp 20.000' },
        { value: 'monthly', text: 'Monthly Elite Pass', price: 'Rp 80.000' }
    ],
    'Battle Pass Valorant': [
        { value: 'monthly', text: 'Monthly Battle Pass', price: 'Rp 150.000' }
    ]
};

const paymentMethods = [
    { name: 'Bank Transfer', price: 'Rp 0' },
    { name: 'GoPay', price: 'Rp 2.000' },
    { name: 'OVO', price: 'Rp 2.000' },
    { name: 'Dana', price: 'Rp 2.000' },
    { name: 'ShopeePay', price: 'Rp 2.000' }
];

function selectGame(game) {
    selectedGame = game;
    document.getElementById('games').style.display = 'none';
    document.getElementById('topup-form').style.display = 'block';
    document.getElementById('game-title').textContent = `Top Up ${game}`;
    updateDiamondOptions(game);
    updatePaymentMethods('payment-methods');
    updateServerField(game);
}

function updateServerField(game) {
    const serverGroup = document.getElementById('server-id-group');
    if (game === 'Mobile Legends' || game === 'Genshin Impact') {
        serverGroup.style.display = 'block';
    } else {
        serverGroup.style.display = 'none';
    }
}

function updateServerFieldMembership(membership) {
    const serverGroup = document.getElementById('server-id-group-membership');
    if (membership === 'Battle Pass Mobile Legends') {
        serverGroup.style.display = 'block';
    } else {
        serverGroup.style.display = 'none';
    }
}

function updateDiamondOptions(game) {
    const container = document.getElementById('diamond-options');
    container.innerHTML = '<h3>Pilih Nominal</h3>';
    if (gameOptions[game]) {
        gameOptions[game].forEach(option => {
            const div = document.createElement('div');
            div.className = 'diamond-option';
            div.innerHTML = `
                <div class="diamond-amount">${option.text}</div>
                <div class="diamond-price">${option.price}</div>
            `;
            div.onclick = () => selectDiamond(option.value, option.text, option.price);
            container.appendChild(div);
        });
    }
}

function selectDiamond(value, text, price) {
    document.querySelectorAll('.diamond-option').forEach(el => el.classList.remove('selected'));
    event.target.closest('.diamond-option').classList.add('selected');
    selectedAmount = { value, text, price };
}

function updatePaymentMethods(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    paymentMethods.forEach(method => {
        const div = document.createElement('div');
        div.className = 'payment-method';
        div.innerHTML = `
            <div>${method.name}</div>
            <div class="payment-fee">${method.price}</div>
        `;
        div.onclick = () => selectPayment(method.name, method.price);
        container.appendChild(div);
    });
}

function selectMembership(membership) {
    selectedMembership = membership;
    document.getElementById('membership').style.display = 'none';
    document.getElementById('membership-form').style.display = 'block';
    document.getElementById('membership-title').textContent = membership;
    updateMembershipOptions(membership);
    updatePaymentMethods('membership-payment-methods');
    updateServerFieldMembership(membership);
}

function updateMembershipOptions(membership) {
    const container = document.getElementById('membership-options');
    container.innerHTML = '<h3>Pilih Paket</h3>';
    if (membershipOptions[membership]) {
        membershipOptions[membership].forEach(option => {
            const div = document.createElement('div');
            div.className = 'membership-option';
            div.innerHTML = `
                <div class="membership-name">${option.text}</div>
                <div class="membership-price">${option.price}</div>
            `;
            div.onclick = () => selectMembershipOption(option.value, option.text, option.price);
            container.appendChild(div);
        });
    }
}

function selectMembershipOption(value, text, price) {
    document.querySelectorAll('.membership-option').forEach(el => el.classList.remove('selected'));
    event.target.closest('.membership-option').classList.add('selected');
    selectedMembershipAmount = { value, text, price };
}

function closeTopupForm() {
    document.getElementById('topup-form').style.display = 'none';
    document.getElementById('games').style.display = 'block';
    // Reset form
    document.getElementById('buyer-name').value = '';
    document.getElementById('game-id').value = '';
    document.getElementById('server-id').value = '';
    document.querySelectorAll('.diamond-option').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    selectedAmount = null;
    selectedPayment = null;
}

function closeMembershipForm() {
    document.getElementById('membership-form').style.display = 'none';
    document.getElementById('membership').style.display = 'block';
    // Reset form
    document.getElementById('buyer-name-membership').value = '';
    document.getElementById('game-id-membership').value = '';
    document.getElementById('server-id-membership').value = '';
    document.querySelectorAll('.membership-option').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    selectedMembershipAmount = null;
    selectedPayment = null;
}

function selectPayment(payment, fee) {
    selectedPayment = { name: payment, fee: fee };
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    event.target.classList.add('selected');
}

function selectPackage(package) {
    selectedPackage = package;
    document.querySelectorAll('.package').forEach(el => el.classList.remove('selected'));
    event.target.classList.add('selected');
}

function submitTopup() {
    const name = document.getElementById('buyer-name').value;
    const gameId = document.getElementById('game-id').value;
    const serverId = document.getElementById('server-id').value;

    if (!name || !gameId || !selectedAmount || !selectedPayment) {
        alert('Harap isi semua field, pilih nominal, dan metode pembayaran!');
        return;
    }

    if ((selectedGame === 'Mobile Legends' || selectedGame === 'Genshin Impact') && !serverId) {
        alert('Harap isi ID Server!');
        return;
    }

    // Auto-detect player name from game ID (simulated)
    let playerName = 'Player';
    if (gameId.length > 5) {
        playerName = 'Player_' + gameId.substring(0, 5);
    }

    // Auto-fill name field
    document.getElementById('buyer-name').value = playerName;

    let message = `Top up berhasil!\nGame: ${selectedGame}\nNama: ${playerName}\nID: ${gameId}`;
    if (selectedGame === 'Mobile Legends' || selectedGame === 'Genshin Impact') {
        message += `\nServer: ${serverId}`;
    }
    message += `\nNominal: ${selectedAmount.text} - ${selectedAmount.price}\nPembayaran: ${selectedPayment.name} (${selectedPayment.fee})`;

    alert(message);

    // Kirim notifikasi ke WhatsApp
    let waMessage = `*Pesanan Top Up Game*\n\nGame: ${selectedGame}\nNama Pembeli: ${playerName}\nID Game: ${gameId}`;
    if (selectedGame === 'Mobile Legends' || selectedGame === 'Genshin Impact') {
        waMessage += `\nID Server: ${serverId}`;
    }
    waMessage += `\nNominal: ${selectedAmount.text}\nHarga: ${selectedAmount.price}\nMetode Pembayaran: ${selectedPayment.name}\nBiaya Admin: ${selectedPayment.fee}\n\nTotal: ${calculateTotal(selectedAmount.price, selectedPayment.fee)}`;

    const waUrl = `https://wa.me/6285775440437?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
}

function submitMembership() {
    const name = document.getElementById('buyer-name-membership').value;
    const gameId = document.getElementById('game-id-membership').value;
    const serverId = document.getElementById('server-id-membership').value;

    if (!name || !gameId || !selectedMembershipAmount || !selectedPayment) {
        alert('Harap isi semua field, pilih paket, dan metode pembayaran!');
        return;
    }

    if (selectedMembership === 'Battle Pass Mobile Legends' && !serverId) {
        alert('Harap isi ID Server!');
        return;
    }

    let message = `Pembelian berhasil!\nItem: ${selectedMembership}\nNama: ${name}\nID: ${gameId}`;
    if (selectedMembership === 'Battle Pass Mobile Legends') {
        message += `\nServer: ${serverId}`;
    }
    message += `\nPaket: ${selectedMembershipAmount.text} - ${selectedMembershipAmount.price}\nPembayaran: ${selectedPayment.name} (${selectedPayment.fee})`;

    alert(message);

    // Kirim notifikasi ke WhatsApp
    let waMessage = `*Pesanan Membership/Item*\n\nItem: ${selectedMembership}\nNama Pembeli: ${name}\nID Game: ${gameId}`;
    if (selectedMembership === 'Battle Pass Mobile Legends') {
        waMessage += `\nID Server: ${serverId}`;
    }
    waMessage += `\nPaket: ${selectedMembershipAmount.text}\nHarga: ${selectedMembershipAmount.price}\nMetode Pembayaran: ${selectedPayment.name}\nBiaya Admin: ${selectedPayment.fee}\n\nTotal: ${calculateTotal(selectedMembershipAmount.price, selectedPayment.fee)}`;

    const waUrl = `https://wa.me/6285775440437?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
}

let currentSlide = 0;
const slides = document.querySelectorAll('.event-slide');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Initialize first slide
document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlide);
});

let selectedPulsaProvider = '';

const pulsaAmounts = {
    'Telkomsel': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '20k', text: 'Rp 20.000', price: 'Rp 20.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' },
        { value: '100k', text: 'Rp 100.000', price: 'Rp 100.000' }
    ],
    'XL': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '15k', text: 'Rp 15.000', price: 'Rp 15.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' },
        { value: '100k', text: 'Rp 100.000', price: 'Rp 100.000' }
    ],
    'Indosat': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '20k', text: 'Rp 20.000', price: 'Rp 20.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' },
        { value: '100k', text: 'Rp 100.000', price: 'Rp 100.000' }
    ],
    'Tri': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '15k', text: 'Rp 15.000', price: 'Rp 15.000' },
        { value: '20k', text: 'Rp 20.000', price: 'Rp 20.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' }
    ],
    'Smartfren': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '20k', text: 'Rp 20.000', price: 'Rp 20.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' },
        { value: '100k', text: 'Rp 100.000', price: 'Rp 100.000' }
    ],
    'Axis': [
        { value: '5k', text: 'Rp 5.000', price: 'Rp 5.000' },
        { value: '10k', text: 'Rp 10.000', price: 'Rp 10.000' },
        { value: '15k', text: 'Rp 15.000', price: 'Rp 15.000' },
        { value: '20k', text: 'Rp 20.000', price: 'Rp 20.000' },
        { value: '25k', text: 'Rp 25.000', price: 'Rp 25.000' },
        { value: '50k', text: 'Rp 50.000', price: 'Rp 50.000' }
    ]
};

function selectPulsaProvider(provider) {
    selectedPulsaProvider = provider;
    document.getElementById('pulsa-topup').style.display = 'none';
    document.getElementById('pulsa-form').style.display = 'block';
    document.getElementById('pulsa-title').textContent = `Top Up Pulsa ${provider}`;
    updatePulsaAmounts(provider);
    updatePaymentMethods('pulsa-payment-methods');
}

function updatePulsaAmounts(provider) {
    const container = document.getElementById('pulsa-amounts');
    container.innerHTML = '<h3>Pilih Nominal</h3>';
    if (pulsaAmounts[provider]) {
        pulsaAmounts[provider].forEach(amount => {
            const div = document.createElement('div');
            div.className = 'pulsa-amount';
            div.innerHTML = `
                <div class="amount-text">${amount.text}</div>
            `;
            div.onclick = () => selectPulsaAmount(amount.value, amount.text, amount.price);
            container.appendChild(div);
        });
    }
}

function selectPulsaAmount(value, text, price) {
    document.querySelectorAll('.pulsa-amount').forEach(el => el.classList.remove('selected'));
    event.target.closest('.pulsa-amount').classList.add('selected');
    selectedPulsaAmount = { value, text, price };
}

function closePulsaForm() {
    document.getElementById('pulsa-form').style.display = 'none';
    document.getElementById('pulsa-topup').style.display = 'block';
    // Reset form
    document.getElementById('pulsa-name').value = '';
    document.getElementById('pulsa-number').value = '';
    document.querySelectorAll('.pulsa-amount').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    selectedPulsaAmount = null;
    selectedPayment = null;
}

function submitPulsaTopup() {
    const name = document.getElementById('pulsa-name').value;
    const number = document.getElementById('pulsa-number').value;

    if (!name || !number || !selectedPulsaAmount || !selectedPayment) {
        alert('Harap isi semua field, pilih nominal, dan metode pembayaran!');
        return;
    }

    // Auto-detect customer name from phone number (simulated)
    let customerName = 'Customer';
    if (number.length > 5) {
        customerName = 'Customer_' + number.substring(number.length - 5);
    }

    // Auto-fill name field
    document.getElementById('pulsa-name').value = customerName;

    alert(`Top up pulsa ${selectedPulsaProvider} berhasil!\nNama: ${customerName}\nNomor: ${number}\nNominal: ${selectedPulsaAmount.text}\nPembayaran: ${selectedPayment.name} (${selectedPayment.fee})`);

    // Kirim notifikasi ke WhatsApp
    let waMessage = `*Pesanan Top Up Pulsa*\n\nProvider: ${selectedPulsaProvider}\nNama Pembeli: ${customerName}\nNomor HP: ${number}\nNominal: ${selectedPulsaAmount.text}\nHarga: ${selectedPulsaAmount.price}\nMetode Pembayaran: ${selectedPayment.name}\nBiaya Admin: ${selectedPayment.fee}\n\nTotal: ${calculateTotal(selectedPulsaAmount.price, selectedPayment.fee)}`;

    const waUrl = `https://wa.me/6285775440437?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
}

let selectedProvider = '';

const providerPackages = {
    'Telkomsel': [
        { value: '10GB', text: '10GB - 30 Hari', price: 'Rp 50.000' },
        { value: '25GB', text: '25GB - 30 Hari', price: 'Rp 100.000' },
        { value: '50GB', text: '50GB - 30 Hari', price: 'Rp 150.000' },
        { value: '100GB', text: '100GB - 30 Hari', price: 'Rp 250.000' }
    ],
    'XL': [
        { value: '15GB', text: '15GB - 30 Hari', price: 'Rp 60.000' },
        { value: '30GB', text: '30GB - 30 Hari', price: 'Rp 120.000' },
        { value: '50GB', text: '50GB - 30 Hari', price: 'Rp 180.000' },
        { value: '75GB', text: '75GB - 30 Hari', price: 'Rp 250.000' }
    ],
    'Indosat': [
        { value: '20GB', text: '20GB - 30 Hari', price: 'Rp 70.000' },
        { value: '40GB', text: '40GB - 30 Hari', price: 'Rp 140.000' },
        { value: '60GB', text: '60GB - 30 Hari', price: 'Rp 200.000' },
        { value: '100GB', text: '100GB - 30 Hari', price: 'Rp 300.000' }
    ],
    'Tri': [
        { value: '12GB', text: '12GB - 30 Hari', price: 'Rp 55.000' },
        { value: '25GB', text: '25GB - 30 Hari', price: 'Rp 110.000' },
        { value: '40GB', text: '40GB - 30 Hari', price: 'Rp 170.000' },
        { value: '65GB', text: '65GB - 30 Hari', price: 'Rp 250.000' }
    ],
    'Smartfren': [
        { value: '10GB', text: '10GB - 30 Hari', price: 'Rp 45.000' },
        { value: '20GB', text: '20GB - 30 Hari', price: 'Rp 90.000' },
        { value: '35GB', text: '35GB - 30 Hari', price: 'Rp 140.000' },
        { value: '50GB', text: '50GB - 30 Hari', price: 'Rp 200.000' }
    ],
    'Axis': [
        { value: '8GB', text: '8GB - 30 Hari', price: 'Rp 40.000' },
        { value: '15GB', text: '15GB - 30 Hari', price: 'Rp 75.000' },
        { value: '25GB', text: '25GB - 30 Hari', price: 'Rp 120.000' },
        { value: '40GB', text: '40GB - 30 Hari', price: 'Rp 180.000' }
    ]
};

function selectProvider(provider) {
    selectedProvider = provider;
    document.getElementById('quota-packages').style.display = 'none';
    document.getElementById('quota-form').style.display = 'block';
    document.getElementById('provider-title').textContent = `Paket Kuota ${provider}`;
    updateQuotaOptions(provider);
    updatePaymentMethods('quota-payment-methods');
}

function updateQuotaOptions(provider) {
    const container = document.getElementById('quota-options');
    container.innerHTML = '<h3>Pilih Paket</h3>';
    if (providerPackages[provider]) {
        providerPackages[provider].forEach(pkg => {
            const div = document.createElement('div');
            div.className = 'quota-option';
            div.innerHTML = `
                <div class="quota-name">${pkg.text}</div>
                <div class="quota-price">${pkg.price}</div>
            `;
            div.onclick = () => selectQuotaPackage(pkg.value, pkg.text, pkg.price);
            container.appendChild(div);
        });
    }
}

function selectQuotaPackage(value, text, price) {
    document.querySelectorAll('.quota-option').forEach(el => el.classList.remove('selected'));
    event.target.closest('.quota-option').classList.add('selected');
    selectedQuotaPackage = { value, text, price };
}

function closeQuotaForm() {
    document.getElementById('quota-form').style.display = 'none';
    document.getElementById('quota-packages').style.display = 'block';
    // Reset form
    document.getElementById('quota-name').value = '';
    document.getElementById('phone-number').value = '';
    document.querySelectorAll('.quota-option').forEach(el => el.classList.remove('selected'));
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    selectedQuotaPackage = null;
    selectedPayment = null;
}

function submitQuota() {
    const name = document.getElementById('quota-name').value;
    const phone = document.getElementById('phone-number').value;

    if (!name || !phone || !selectedQuotaPackage || !selectedPayment) {
        alert('Harap isi semua field, pilih paket, dan metode pembayaran!');
        return;
    }

    // Auto-detect customer name from phone number (simulated)
    let customerName = 'Customer';
    if (phone.length > 5) {
        customerName = 'Customer_' + phone.substring(phone.length - 5);
    }

    // Auto-fill name field
    document.getElementById('quota-name').value = customerName;

    alert(`Pembelian paket kuota berhasil!\nProvider: ${selectedProvider}\nNama: ${customerName}\nNomor HP: ${phone}\nPaket: ${selectedQuotaPackage.text}\nPembayaran: ${selectedPayment.name} (${selectedPayment.fee})`);

    // Kirim notifikasi ke WhatsApp
    let waMessage = `*Pesanan Paket Kuota*\n\nProvider: ${selectedProvider}\nNama Pembeli: ${customerName}\nNomor HP: ${phone}\nPaket: ${selectedQuotaPackage.text}\nHarga: ${selectedQuotaPackage.price}\nMetode Pembayaran: ${selectedPayment.name}\nBiaya Admin: ${selectedPayment.fee}\n\nTotal: ${calculateTotal(selectedQuotaPackage.price, selectedPayment.fee)}`;

    const waUrl = `https://wa.me/6285775440437?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
}
