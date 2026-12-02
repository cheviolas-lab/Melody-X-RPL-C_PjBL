function updateDynamicGreeting() {
      const hour = new Date().getHours();
      let greeting = 'Selamat Pagi, Admin!';
      if (hour >= 11 && hour < 15) greeting = 'Selamat Siang, Admin!';
      else if (hour >= 15 && hour < 18) greeting = 'Selamat Sore, Admin!';
      else if (hour >= 18 || hour < 4) greeting = 'Selamat Malam, Admin!';
      document.getElementById('dynamicGreetingText').textContent = greeting;

      const op = appState.operational;
      const dot = document.getElementById('opStatusDot');
      const label = document.getElementById('opStatusLabel');
      const hoursEl = document.getElementById('opHoursDisplay');
      const btn = document.getElementById('btnToggleOp');

      hoursEl.textContent = `${op.openTime} - ${op.closeTime} WIB`;
      document.getElementById('settingOpenTime').value = op.openTime;
      document.getElementById('settingCloseTime').value = op.closeTime;

      if (op.isOpen) {
        dot.className = 'status-dot open';
        label.textContent = 'Buka';
        btn.textContent = 'Tutup Salon';
        btn.className = 'btn btn-soft-emerald btn-xs';
      } else {
        dot.className = 'status-dot closed';
        label.textContent = 'Tutup';
        btn.textContent = 'Buka Salon';
        btn.className = 'btn btn-soft-rose btn-xs';
      }
    }

    function toggleOperationalStatus() {
      appState.operational.isOpen = !appState.operational.isOpen;
      saveState();
      showToast(appState.operational.isOpen ? 'Status Salon diubah menjadi BUKA.' : 'Status Salon diubah menjadi TUTUP.', 'info');
    }

    function renderDashboard() {
      updateDynamicGreeting();

      const activeMonth = '2026-11';
      const monthBookings = appState.bookings.filter(b => b.date.startsWith(activeMonth) && b.status !== 'Ditolak');
      const pendingDPCount = appState.bookings.filter(b => b.status === 'Menunggu DP').length;
      const processCount = appState.bookings.filter(b => b.status === 'Terkonfirmasi' || b.status === 'Dalam Proses').length;
      const doneCount = appState.bookings.filter(b => b.status === 'Selesai').length;
      const unrepliedReviews = appState.reviews.filter(r => !r.reply).length;

      const monthTx = appState.transactions.filter(t => t.date.startsWith(activeMonth));
      const grossIncome = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
      const totalExpense = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
      const netProfit = grossIncome - totalExpense;

      document.getElementById('statTotalOrders').textContent = `${monthBookings.length} Pesanan`;
      document.getElementById('statPendingDP').textContent = `${pendingDPCount} Booking`;
      document.getElementById('statGrossIncome').textContent = formatRupiah(grossIncome);
      document.getElementById('statTotalExpense').textContent = formatRupiah(totalExpense);
      document.getElementById('statNetProfit').textContent = formatRupiah(netProfit);

      document.getElementById('chartSummaryGross').textContent = formatRupiah(grossIncome);
      document.getElementById('chartSummaryExpense').textContent = formatRupiah(totalExpense);
      document.getElementById('chartSummaryNet').textContent = formatRupiah(netProfit);

      const uniqueNovCustomers = new Set(monthBookings.map(b => b.customerName.toLowerCase())).size;
      const avgRating = appState.reviews.length
        ? (appState.reviews.reduce((s, r) => s + r.rating, 0) / appState.reviews.length).toFixed(1)
        : '5.0';
      document.getElementById('custSummaryTotal').textContent = `${appState.customers.length} Pelanggan`;
      document.getElementById('custSummaryMonth').textContent = `${uniqueNovCustomers} Pelanggan`;
      document.getElementById('custSummaryRating').textContent = `${avgRating} ★`;

      document.getElementById('perfPendingCount').textContent = `${pendingDPCount} Pesanan Baru`;
      document.getElementById('perfProcessCount').textContent = `${processCount} Terjadwal / Proses`;
      document.getElementById('perfDoneCount').textContent = `${doneCount} Perawatan Selesai`;

      document.getElementById('dashboardRecentReviews').innerHTML = appState.reviews.slice(0, 2).map(r => `
        <div style="padding:12px 14px; border-radius:14px; background:#f8fafc; border:1px solid #f1f5f9; display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="font-size:12px;">${r.customerName}</strong>
              <span style="color:#f59e0b; font-size:12px; font-weight:700;">${'★'.repeat(r.rating)}</span>
            </div>
            <p style="font-size:11px; color:#e15b78; font-weight:600;">${r.serviceName}</p>
            <p style="font-size:12px; color:#475569; margin-top:4px;">"${r.comment}"</p>
          </div>
          <span class="badge ${r.reply ? 'badge-emerald' : 'badge-amber'}">${r.reply ? 'Dibalas' : 'Baru'}</span>
        </div>
      `).join('');

      renderCharts(grossIncome, netProfit, uniqueNovCustomers);
    }

    function renderCharts(novGross, novNet, novCust) {
      const labels = [...appState.monthlyBaseline.map(m => m.label), 'Nov'];
      const grossSeries = [...appState.monthlyBaseline.map(m => m.gross), novGross];
      const netSeries = [...appState.monthlyBaseline.map(m => m.gross - m.expense), novNet];
      const custSeries = [...appState.monthlyBaseline.map(m => m.customers), Math.max(novCust, 6)];

      drawPureBarChart('profitChart', labels, grossSeries, netSeries);
      drawPureLineChart('customerChart', labels, custSeries);
    }

    function drawPureBarChart(canvasId, labels, grossData, netData) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const parent = canvas.parentElement;
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth || 500;
      const height = parent.clientHeight || 240;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const padLeft = 56, padRight = 16, padTop = 18, padBottom = 28;
      const chartW = width - padLeft - padRight;
      const chartH = height - padTop - padBottom;
      const maxVal = Math.max(...grossData, ...netData, 1000000);
      const stepCount = 4;

      ctx.font = '10px system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      for (let i = 0; i <= stepCount; i++) {
        const val = (maxVal / stepCount) * i;
        const y = padTop + chartH - (chartH * (i / stepCount));
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Rp ' + Math.round(val / 1000) + 'k', padLeft - 8, y);
      }

      const groupW = chartW / labels.length;
      const barW = Math.min(20, groupW * 0.28);

      labels.forEach((lbl, idx) => {
        const centerX = padLeft + groupW * idx + groupW / 2;
        const grossH = (grossData[idx] / maxVal) * chartH;
        const netH = (Math.max(0, netData[idx]) / maxVal) * chartH;

        ctx.fillStyle = '#f48fa5';
        ctx.fillRect(centerX - barW - 2, padTop + chartH - grossH, barW, grossH);

        ctx.fillStyle = '#e15b78';
        ctx.fillRect(centerX + 2, padTop + chartH - netH, barW, netH);

        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(lbl, centerX, padTop + chartH + 8);
      });
    }

    function drawPureLineChart(canvasId, labels, values) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const parent = canvas.parentElement;
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth || 360;
      const height = parent.clientHeight || 200;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const padLeft = 34, padRight = 16, padTop = 18, padBottom = 26;
      const chartW = width - padLeft - padRight;
      const chartH = height - padTop - padBottom;
      const maxVal = Math.max(...values, 10) + 5;

      ctx.font = '10px system-ui, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const val = Math.round((maxVal / 4) * i);
        const y = padTop + chartH - (chartH * (i / 4));
        ctx.strokeStyle = '#f1f5f9';
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(val), padLeft - 8, y);
      }

      const stepX = labels.length > 1 ? chartW / (labels.length - 1) : chartW;
      const points = values.map((v, i) => ({
        x: padLeft + stepX * i,
        y: padTop + chartH - (v / maxVal) * chartH
      }));

      ctx.beginPath();
      ctx.moveTo(points[0].x, padTop + chartH);
      points.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(points[points.length - 1].x, padTop + chartH);
      ctx.closePath();
      ctx.fillStyle = 'rgba(225, 91, 120, 0.14)';
      ctx.fill();

      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = '#e15b78';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      points.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#e15b78';
        ctx.fill();

        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(labels[i], p.x, padTop + chartH + 8);
      });
    }


    function pageRender() {
      renderDashboard();
    }

    window.addEventListener('resize', () => { renderDashboard(); });
