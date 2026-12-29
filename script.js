    (function () {
      const WA_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis

      // Master Data Layanan sesuai spesifikasi
      const SERVICES = [
        // Kiloan
        { id: 'k-komplit-reg', category: 'kiloan', name: 'Cuci Komplit Reguler', unit: 'kg', eta: '48 jam', price: 8000, minQty: 3, desc: 'Cuci, kering, setrika uap, dan lipat rapi.' },
        { id: 'k-komplit-kilat', category: 'kiloan', name: 'Cuci Komplit Kilat', unit: 'kg', eta: '12 jam', price: 14000, minQty: 3, desc: 'Prioritas pengerjaan cepat di hari yang sama.' },
        { id: 'k-kering-lipat', category: 'kiloan', name: 'Cuci Kering Lipat', unit: 'kg', eta: '48 jam', price: 6500, minQty: 3, desc: 'Tanpa setrika, cocok untuk kaos dan pakaian rumah.' },
        { id: 'k-setrika-saja', category: 'kiloan', name: 'Setrika Saja Uap', unit: 'kg', eta: '24 jam', price: 6000, minQty: 3, desc: 'Pakaian sudah bersih dari rumah, langsung dirapikan.' },
        // Dry Cleaning & Satuan
        { id: 's-kemeja', category: 'satuan', name: 'Kemeja / Blus', unit: 'pcs', eta: '2 hari', price: 18000, minQty: 1, desc: 'Perawatan lembut dengan hanger dan plastik pelindung.' },
        { id: 's-jas', category: 'satuan', name: 'Jas / Blazer', unit: 'set', eta: '3 hari', price: 40000, minQty: 1, desc: 'Dry cleaning khusus untuk menjaga struktur bahu.' },
        { id: 's-gaun', category: 'satuan', name: 'Gaun / Kebaya', unit: 'pcs', eta: '3–4 hari', price: 45000, minQty: 1, desc: 'Penanganan manual untuk bahan payet, renda, atau sutra.' },
        { id: 's-sepatu', category: 'satuan', name: 'Sepatu Kanvas / Kulit', unit: 'pasang', eta: '3 hari', price: 35000, minQty: 1, desc: 'Deep clean bagian luar, sol, tali, dan pengeringan ruang.' },
        // Perlengkapan Rumah
        { id: 'r-bc-single', category: 'rumah', name: 'Bed Cover Single', unit: 'pcs', eta: '3 hari', price: 25000, minQty: 1, desc: 'Pencucian menyeluruh dengan pengeringan higienis.' },
        { id: 'r-bc-king', category: 'rumah', name: 'Bed Cover King', unit: 'pcs', eta: '3 hari', price: 35000, minQty: 1, desc: 'Ukuran besar, dikemas dalam tas resleting rapi.' },
        { id: 'r-gorden', category: 'rumah', name: 'Gorden per meter', unit: 'm²', eta: '3–4 hari', price: 12000, minQty: 1, desc: 'Perhitungan berdasarkan luas bidang gorden.' },
        { id: 'r-karpet', category: 'rumah', name: 'Karpet Standar per m²', unit: 'm²', eta: '4 hari', price: 18000, minQty: 1, desc: 'Pembersihan debu, pencucian, dan pengeringan penuh.' },
      ];

      // State Aplikasi
      const state = {
        filter: 'all',
        area: 'Bintaro Jaya',
        session: 'Pagi (08.00–11.00)',
        scent: 'Original Bersih',
        address: '',
        // Default 1 item awal agar kalkulator langsung informatif
        cart: {
          'k-komplit-reg': 5,
        },
      };

      // Helper format Rupiah
      function formatRupiah(num) {
        return 'Rp' + num.toLocaleString('id-ID');
      }

      // DOM Elements
      const serviceListEl = document.getElementById('service-list');
      const tabBtns = document.querySelectorAll('.tab-btn');
      const areaBtns = document.querySelectorAll('.area-btn');
      const selectedAreaLabel = document.getElementById('selected-area-label');
      const orderAreaSelect = document.getElementById('order-area');
      const orderSessionSelect = document.getElementById('order-session');
      const orderAddressInput = document.getElementById('order-address');
      const scentBtns = document.querySelectorAll('.scent-btn');
      const cartItemsEl = document.getElementById('cart-items');
      const cartEmptyMsg = document.getElementById('cart-empty-msg');
      const navCartCount = document.getElementById('nav-cart-count');
      const summarySubtotalEl = document.getElementById('summary-subtotal');
      const summaryShippingEl = document.getElementById('summary-shipping');
      const summaryTotalEl = document.getElementById('summary-total');
      const shippingNoteEl = document.getElementById('shipping-note');
      const waPreviewEl = document.getElementById('wa-preview');
      const waSendBtn = document.getElementById('wa-send-btn');
      const copyMsgBtn = document.getElementById('copy-msg-btn');
      const clearCartBtn = document.getElementById('clear-cart-btn');
      const toastEl = document.getElementById('toast');

      // Render Daftar Layanan
      function renderServices() {
        const filtered = state.filter === 'all'
          ? SERVICES
          : SERVICES.filter((s) => s.category === state.filter);

        serviceListEl.innerHTML = filtered.map((service) => {
          const inCartQty = state.cart[service.id] || 0;
          return `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 py-4 md:py-5 items-center hover:bg-linen-surface/50 transition-colors">
              <div class="md:col-span-5 space-y-0.5">
                <h3 class="font-medium text-base text-linen-ink">${service.name}</h3>
                <p class="text-xs sm:text-sm text-linen-muted">${service.desc}</p>
              </div>
              <div class="md:col-span-2 flex items-center gap-2 md:block text-sm text-linen-muted">
                <span class="md:hidden text-xs">Estimasi:</span>
                <span class="${service.eta === '12 jam' ? 'text-linen-terracotta font-medium' : ''}">${service.eta}</span>
              </div>
              <div class="md:col-span-2 md:text-right flex items-center justify-between md:block">
                <span class="md:hidden text-xs text-linen-muted">Tarif:</span>
                <span class="text-sm sm:text-base font-medium text-linen-ink">
                  ${formatRupiah(service.price)}<span class="text-xs font-normal text-linen-muted">/${service.unit}</span>
                </span>
              </div>
              <div class="md:col-span-3 md:text-right pt-1 md:pt-0">
                <button
                  type="button"
                  data-add-id="${service.id}"
                  class="add-service-btn w-full md:w-auto inline-flex items-center justify-center px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border ${inCartQty > 0 ? 'border-linen-sage text-linen-sage bg-linen-surface' : 'border-linen-border text-linen-ink bg-linen-bg hover:border-linen-sage'} transition-colors"
                >
                  ${inCartQty > 0 ? `+ Tambah (${inCartQty} ${service.unit})` : '+ Tambah ke Estimasi'}
                </button>
              </div>
            </div>
          `;
        }).join('');

        // Attach listeners
        document.querySelectorAll('.add-service-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-add-id');
            const service = SERVICES.find((s) => s.id === id);
            if (!service) return;
            if (!state.cart[id]) {
              state.cart[id] = service.minQty;
            } else {
              state.cart[id] += 1;
            }
            renderServices();
            renderCartAndSummary();
          });
        });
      }

      // Render Keranjang & Ringkasan WhatsApp
      function renderCartAndSummary() {
        const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
        navCartCount.textContent = entries.length;

        if (entries.length === 0) {
          cartItemsEl.innerHTML = '';
          cartEmptyMsg.classList.remove('hidden');
          summarySubtotalEl.textContent = 'Rp0';
          summaryShippingEl.textContent = 'Rp0';
          summaryTotalEl.textContent = 'Rp0';
          shippingNoteEl.textContent = 'Pilih minimal 1 layanan untuk melihat estimasi biaya.';
          const emptyMsg = buildWaMessage(entries, 0, 0, 0);
          waPreviewEl.textContent = emptyMsg;
          waSendBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(emptyMsg)}`;
          return;
        }

        cartEmptyMsg.classList.add('hidden');
        let subtotal = 0;
        let totalKilo = 0;

        cartItemsEl.innerHTML = entries.map(([id, qty]) => {
          const s = SERVICES.find((item) => item.id === id);
          if (!s) return '';
          const lineTotal = s.price * qty;
          subtotal += lineTotal;
          if (s.category === 'kiloan') {
            totalKilo += qty;
          }

          return `
            <div class="py-3.5 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-medium text-linen-ink truncate">${s.name}</p>
                <p class="text-xs text-linen-muted">${formatRupiah(s.price)} / ${s.unit}</p>
              </div>
              <div class="flex items-center gap-3 flex-shrink-0">
                <div class="inline-flex items-center border border-linen-border rounded-md bg-linen-bg">
                  <button type="button" data-dec="${id}" class="px-2.5 py-1 text-linen-muted hover:text-linen-ink" aria-label="Kurangi jumlah">−</button>
                  <input type="number" min="1" value="${qty}" data-input-id="${id}" class="w-10 text-center text-sm bg-transparent text-linen-ink focus:outline-none" aria-label="Jumlah ${s.name}" />
                  <button type="button" data-inc="${id}" class="px-2.5 py-1 text-linen-muted hover:text-linen-ink" aria-label="Tambah jumlah">+</button>
                </div>
                <span class="text-sm font-medium text-linen-ink w-20 text-right">${formatRupiah(lineTotal)}</span>
                <button type="button" data-del="${id}" class="text-linen-muted hover:text-linen-terracotta text-xs px-1" aria-label="Hapus ${s.name}">✕</button>
              </div>
            </div>
          `;
        }).join('');

        // Hitung biaya antar-jemput (gratis jika kiloan >= 5 kg)
        const isFreeShipping = totalKilo >= 5;
        const shippingFee = isFreeShipping ? 0 : 8000;
        const total = subtotal + shippingFee;

        summarySubtotalEl.textContent = formatRupiah(subtotal);
        summaryShippingEl.textContent = isFreeShipping ? 'Gratis' : formatRupiah(shippingFee);
        summaryTotalEl.textContent = formatRupiah(total);

        if (isFreeShipping) {
          shippingNoteEl.innerHTML = `<span class="text-linen-sage font-medium">Gratis antar-jemput berlaku</span> (total kiloan ${totalKilo} kg). Biaya akhir mengikuti timbangan di lokasi.`;
        } else {
          shippingNoteEl.textContent = `Tambah ${Math.max(0, 5 - totalKilo)} kg layanan kiloan lagi untuk gratis antar-jemput area Tangerang Selatan.`;
        }

        const msg = buildWaMessage(entries, subtotal, shippingFee, total);
        waPreviewEl.textContent = msg;
        waSendBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

        // Bind cart controls
        cartItemsEl.querySelectorAll('[data-dec]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-dec');
            if (state.cart[id] > 1) {
              state.cart[id] -= 1;
            } else {
              delete state.cart[id];
            }
            renderServices();
            renderCartAndSummary();
          });
        });

        cartItemsEl.querySelectorAll('[data-inc]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-inc');
            state.cart[id] = (state.cart[id] || 0) + 1;
            renderServices();
            renderCartAndSummary();
          });
        });

        cartItemsEl.querySelectorAll('[data-del]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-del');
            delete state.cart[id];
            renderServices();
            renderCartAndSummary();
          });
        });

        cartItemsEl.querySelectorAll('[data-input-id]').forEach((input) => {
          input.addEventListener('change', () => {
            const id = input.getAttribute('data-input-id');
            const val = parseInt(input.value, 10);
            if (!val || val < 1) {
              delete state.cart[id];
            } else {
              state.cart[id] = val;
            }
            renderServices();
            renderCartAndSummary();
          });
        });
      }

      // Susun Teks WhatsApp
      function buildWaMessage(entries, subtotal, shippingFee, total) {
        const lines = [];
        lines.push('Halo LipatRapi, saya ingin menjadwalkan penjemputan laundry:');
        lines.push('');

        if (entries.length > 0) {
          lines.push('Rincian Estimasi:');
          entries.forEach(([id, qty]) => {
            const s = SERVICES.find((item) => item.id === id);
            if (s) {
              lines.push(`- ${s.name}: ${qty} ${s.unit} (${formatRupiah(s.price * qty)})`);
            }
          });
          lines.push(`Ongkir antar-jemput: ${shippingFee === 0 ? 'Gratis' : formatRupiah(shippingFee)}`);
          lines.push(`Total estimasi: ${formatRupiah(total)}`);
          lines.push('');
        } else {
          lines.push('- (Layanan akan ditentukan saat kurir tiba)');
          lines.push('');
        }

        lines.push(`Area: ${state.area}`);
        lines.push(`Sesi jemput: ${state.session}`);
        lines.push(`Pilihan aroma: ${state.scent}`);
        lines.push(`Alamat: ${state.address.trim() || '(akan saya kirimkan setelah ini)'}`);
        lines.push('');
        lines.push('Mohon konfirmasi ketersediaan kurir. Terima kasih.');

        return lines.join('\n');
      }

      // Tab Filtering
      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.filter = btn.getAttribute('data-filter');
          tabBtns.forEach((b) => {
            const active = b === btn;
            b.setAttribute('aria-selected', String(active));
            b.classList.toggle('text-linen-ink', active);
            b.classList.toggle('text-linen-muted', !active);
          });
          renderServices();
        });
      });

      // Area Selector Sync
      function setArea(areaName) {
        state.area = areaName;
        selectedAreaLabel.textContent = areaName;
        orderAreaSelect.value = areaName;
        areaBtns.forEach((b) => {
          const isMatch = b.getAttribute('data-area') === areaName;
          b.classList.toggle('border-linen-sage', isMatch);
          b.classList.toggle('bg-linen-bg', isMatch);
          b.classList.toggle('border-linen-border', !isMatch);
          b.classList.toggle('bg-linen-bg/60', !isMatch);
        });
        renderCartAndSummary();
      }

      areaBtns.forEach((btn) => {
        btn.addEventListener('click', () => setArea(btn.getAttribute('data-area')));
      });

      orderAreaSelect.addEventListener('change', (e) => setArea(e.target.value));
      orderSessionSelect.addEventListener('change', (e) => {
        state.session = e.target.value;
        renderCartAndSummary();
      });
      orderAddressInput.addEventListener('input', (e) => {
        state.address = e.target.value;
        renderCartAndSummary();
      });

      // Scent Selector
      scentBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.scent = btn.getAttribute('data-scent');
          scentBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('border-linen-sage', active);
            b.classList.toggle('bg-linen-surface', active);
            b.classList.toggle('font-medium', active);
            b.classList.toggle('text-linen-ink', active);
            b.classList.toggle('border-linen-border', !active);
            b.classList.toggle('bg-linen-bg', !active);
            b.classList.toggle('text-linen-muted', !active);
          });
          renderCartAndSummary();
        });
      });

      // Clear Cart
      clearCartBtn.addEventListener('click', () => {
        state.cart = {};
        renderServices();
        renderCartAndSummary();
      });

      // Copy Message with fallback (iframe safe)
      copyMsgBtn.addEventListener('click', () => {
        const text = waPreviewEl.textContent;
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          toastEl.classList.remove('hidden');
          setTimeout(() => toastEl.classList.add('hidden'), 2400);
        } catch (err) {
          // silent fallback
        }
        document.body.removeChild(textarea);
      });

      // FAQ Accordion
      const faqItems = document.querySelectorAll('.faq-item');
      faqItems.forEach((item) => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
          const isOpen = item.getAttribute('data-open') === 'true';
          faqItems.forEach((other) => {
            other.setAttribute('data-open', 'false');
            other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.setAttribute('data-open', 'true');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });

      // Mobile Navigation Toggle
      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileLinks = document.querySelectorAll('.mobile-nav-link');

      mobileBtn.addEventListener('click', () => {
        const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!expanded));
        mobileMenu.classList.toggle('hidden');
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileBtn.setAttribute('aria-expanded', 'false');
          mobileMenu.classList.add('hidden');
        });
      });

      // Initial Render
      renderServices();
      renderCartAndSummary();
    })();