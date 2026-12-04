/* =========================================
   VESPERA RAIN HOTEL
   BILL CALCULATOR — compute, validate, receipt
========================================= */

const ROOM_NAMES = {
    2500: 'Standard Room',
    2800: 'Garden Twin Room',
    3500: 'Deluxe Room',
    4200: 'Family Loft Room',
    5500: 'Executive Suite',
    7200: 'Rainforest Villa',
    8500: 'Presidential Suite'
};

const SERVICE_CHARGE_RATE = 0.10; // 10% of discounted subtotal
const VAT_RATE = 0.12;            // 12% of (discounted subtotal + service charge)
const PROMO_CODES = { VESPERA10: 0.10 };

function peso(amount) {
    return '₱' + amount.toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getExtras() {
    const boxes = document.querySelectorAll('.extras-item input[type="checkbox"]');
    const chosen = [];
    boxes.forEach((box) => {
        if (box.checked) {
            chosen.push({
                id: box.id,
                price: Number(box.dataset.price)
            });
        }
    });
    return chosen;
}

/* ---- Live subtotal as the guest types (includes promo discount preview) ---- */

function computeLiveSubtotal() {
    const rate = Number(document.getElementById('roomType').value);
    const nights = Number(document.getElementById('nights').value) || 0;
    const guests = Number(document.getElementById('guests').value) || 0;

    let subtotal = rate * nights;

    getExtras().forEach((extra) => {
        if (extra.id === 'extraBreakfast') {
            subtotal += extra.price * guests * nights; // per guest, per night
        } else {
            subtotal += extra.price; // flat
        }
    });

    // Apply promo discount preview if valid code entered
    const promoInput = document.getElementById('promoCode').value.trim().toUpperCase();
    const discountRate = PROMO_CODES[promoInput] || 0;
    const discount = subtotal * discountRate;
    const discountedSubtotal = subtotal - discount;

    const liveEl = document.getElementById('liveSubtotal');
    if (discountRate > 0) {
        liveEl.innerHTML = `${peso(discountedSubtotal)} <span style="font-size:0.85em; color:#888;">(after ${Math.round(discountRate*100)}% promo)</span>`;
    } else {
        liveEl.textContent = peso(subtotal);
    }
}

/* ---- Validation ---- */

function setError(fieldId, hasError) {
    const field = document.getElementById(fieldId).closest('.form-field');
    field.classList.toggle('has-error', hasError);
    return !hasError;
}

function validateForm() {
    const name = document.getElementById('guestName').value.trim();
    const nightsRaw = document.getElementById('nights').value;
    const guestsRaw = document.getElementById('guests').value;

    // Support international names: letters, spaces, hyphens, apostrophes, accented characters
    // Unicode property escapes: \p{L} matches any Unicode letter
    const nameOk = /^[\p{L}\s\-'.]+$/u.test(name) && name.length >= 2;
    const nightsOk = /^\d+$/.test(nightsRaw) && Number(nightsRaw) >= 1 && Number(nightsRaw) <= 30;
    const guestsOk = /^\d+$/.test(guestsRaw) && Number(guestsRaw) >= 1 && Number(guestsRaw) <= 10;

    const a = setError('guestName', !nameOk);
    const b = setError('nights', !nightsOk);
    const c = setError('guests', !guestsOk);

    return a && b && c;
}

/* ---- Receipt ---- */

function computeBill(event) {
    event.preventDefault();
    if (!validateForm()) return;

    const guestName = document.getElementById('guestName').value.trim();
    const rate = Number(document.getElementById('roomType').value);
    const roomName = ROOM_NAMES[rate];
    const nights = Number(document.getElementById('nights').value);
    const guests = Number(document.getElementById('guests').value);

    /* 1–2. Room subtotal + extras */
    const roomCharge = rate * nights;
    let extrasTotal = 0;
    const lines = [{ label: `${roomName} × ${nights} night${nights > 1 ? 's' : ''}`, amount: roomCharge }];

    getExtras().forEach((extra) => {
        let amount;
        let label;
        if (extra.id === 'extraBreakfast') {
            amount = extra.price * guests * nights;
            label = `Breakfast buffet × ${guests} guest${guests > 1 ? 's' : ''} × ${nights} night${nights > 1 ? 's' : ''}`;
        } else if (extra.id === 'extraLaundry') {
            amount = extra.price;
            label = 'Laundry service (flat)';
        } else {
            amount = extra.price;
            label = 'Airport transfer (flat)';
        }
        extrasTotal += amount;
        lines.push({ label, amount });
    });

    let subtotal = roomCharge + extrasTotal;

    /* 3. Promo discount */
    const promoInput = document.getElementById('promoCode').value.trim().toUpperCase();
    const discountRate = PROMO_CODES[promoInput] || 0;
    const discount = subtotal * discountRate;
    const discountedSubtotal = subtotal - discount;

    /* 4. Service charge */
    const serviceCharge = discountedSubtotal * SERVICE_CHARGE_RATE;

    /* 5. VAT */
    const vat = (discountedSubtotal + serviceCharge) * VAT_RATE;

    /* 6. Total */
    const total = discountedSubtotal + serviceCharge + vat;

    fillReceipt({
        guestName, roomName, nights, guests, lines,
        subtotal, discount, hasPromo: discountRate > 0,
        promoCode: discountRate > 0 ? promoInput : '',
        serviceCharge, vat, total
    });
}

function fillReceipt(data) {
    document.getElementById('receiptNo').textContent =
        'VRH-' + String(Math.floor(1000 + Math.random() * 9000));

    document.getElementById('rGuestName').textContent = data.guestName;
    document.getElementById('rRoomType').textContent = data.roomName;
    document.getElementById('rStay').textContent =
        `${data.nights} night${data.nights > 1 ? 's' : ''} · ${data.guests} guest${data.guests > 1 ? 's' : ''}`;

    document.getElementById('receiptLines').innerHTML = data.lines
        .map((line) => `<tr><td>${line.label}</td><td>${peso(line.amount)}</td></tr>`)
        .join('');

    document.getElementById('rSubtotal').textContent = peso(data.subtotal);

    const discountRow = document.getElementById('rDiscountRow');
    discountRow.style.display = data.hasPromo ? 'flex' : 'none';
    document.getElementById('rDiscountLabel').textContent =
        `Promo Discount (${data.promoCode})`;
    document.getElementById('rDiscount').textContent = '−' + peso(data.discount);

    document.getElementById('rService').textContent = peso(data.serviceCharge);
    document.getElementById('rVat').textContent = peso(data.vat);
    document.getElementById('rTotal').textContent = peso(data.total);

    document.getElementById('receiptEmpty').classList.add('d-none');
    const card = document.getElementById('receiptCard');
    card.classList.remove('d-none');
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('billForm');
    if (!form) return; // not on the calculator page

    form.addEventListener('submit', computeBill);

    ['roomType', 'nights', 'guests'].forEach((id) => {
        document.getElementById(id).addEventListener('input', computeLiveSubtotal);
    });
    document.querySelectorAll('.extras-item input[type="checkbox"]').forEach((box) => {
        box.addEventListener('change', computeLiveSubtotal);
    });

    // Promo code live preview
    document.getElementById('promoCode').addEventListener('input', computeLiveSubtotal);

    document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());
});
