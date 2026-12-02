let financeSortOrder = { income: 'desc', expense: 'desc' };


    /* Tombol catat / edit membuka halaman tambahPemasukan.html atau tambahPengeluaran.html */
    function openFinanceModal(type, editId = '') {
      const page = type === 'income' ? 'tambahPemasukan.html' : 'tambahPengeluaran.html';
      goTo(page + (editId ? '?id=' + encodeURIComponent(editId) : ''));
    }

    function compareTransactionsByDate(a, b, order = 'desc') {
      const diff = (a.date || '').localeCompare(b.date || '');
      if (diff !== 0) return order === 'asc' ? diff : -diff;
      return String(a.id || '').localeCompare(String(b.id || ''));
    }

    function toggleFinanceSort(type) {
      financeSortOrder[type] = financeSortOrder[type] === 'desc' ? 'asc' : 'desc';
      renderFinance();
    }

    function renderFinance() {
      const incBtn = document.getElementById('btnSortIncomeDate');
      if (incBtn) incBtn.innerHTML = `<span>${financeSortOrder.income === 'asc' ? '↑ Terlama' : '↓ Terbaru'}</span>`;

      const expBtn = document.getElementById('btnSortExpenseDate');
      if (expBtn) expBtn.innerHTML = `<span>${financeSortOrder.expense === 'asc' ? '↑ Terlama' : '↓ Terbaru'}</span>`;

      const monthFilter = document.getElementById('financeMonthFilter').value || '2026-11';
      const monthTx = appState.transactions.filter(t => t.date.startsWith(monthFilter));
      const incomes = monthTx.filter(t => t.type === 'income').sort((a, b) => compareTransactionsByDate(a, b, financeSortOrder.income));
      const expenses = monthTx.filter(t => t.type === 'expense').sort((a, b) => compareTransactionsByDate(a, b, financeSortOrder.expense));

      const gross = incomes.reduce((s, t) => s + Number(t.amount), 0);
      const expense = expenses.reduce((s, t) => s + Number(t.amount), 0);
      const net = gross - expense;

      document.getElementById('finGrossIncome').textContent = formatRupiah(gross);
      document.getElementById('finTotalExpense').textContent = formatRupiah(expense);
      document.getElementById('finNetProfit').textContent = formatRupiah(net);
      document.getElementById('incomeCountBadge').textContent = `${incomes.length} Transaksi`;
      document.getElementById('expenseCountBadge').textContent = `${expenses.length} Item`;

      document.getElementById('incomeTableBody').innerHTML = incomes.length === 0
        ? `<tr><td colspan="4" style="text-align:center; padding:24px; color:#94a3b8;">Belum ada pemasukan di bulan ini.</td></tr>`
        : incomes.map(t => `
          <tr>
            <td style="font-size:12px; color:#64748b; white-space:nowrap;">${formatDateID(t.date)}</td>
            <td style="font-size:12px; font-weight:600;">${t.desc}</td>
            <td style="font-size:12px; font-weight:700; color:#059669; text-align:right; white-space:nowrap;">+${formatRupiah(t.amount)}</td>
            <td style="text-align:right; white-space:nowrap;">
              <button onclick="openFinanceModal('income', '${t.id}')" style="color:#94a3b8; padding:4px;">✏️</button>
              <button onclick="deleteTransaction('${t.id}')" style="color:#e11d48; padding:4px;">🗑️</button>
            </td>
          </tr>
        `).join('');

      document.getElementById('expenseTableBody').innerHTML = expenses.length === 0
        ? `<tr><td colspan="4" style="text-align:center; padding:24px; color:#94a3b8;">Belum ada pengeluaran di bulan ini.</td></tr>`
        : expenses.map(t => `
          <tr>
            <td style="font-size:12px; color:#64748b; white-space:nowrap;">${formatDateID(t.date)}</td>
            <td style="font-size:12px; font-weight:600;">${t.desc}</td>
            <td style="font-size:12px; font-weight:700; color:#e11d48; text-align:right; white-space:nowrap;">-${formatRupiah(t.amount)}</td>
            <td style="text-align:right; white-space:nowrap;">
              <button onclick="openFinanceModal('expense', '${t.id}')" style="color:#94a3b8; padding:4px;">✏️</button>
              <button onclick="deleteTransaction('${t.id}')" style="color:#e11d48; padding:4px;">🗑️</button>
            </td>
          </tr>
        `).join('');
    }

    function deleteTransaction(id) {
      openConfirmModal('Hapus Transaksi?', 'Data transaksi ini akan dihapus dari laporan keuangan.', () => {
        appState.transactions = appState.transactions.filter(t => t.id !== id);
        saveState();
        closeModal('confirmModal');
        showToast('Transaksi dihapus.', 'success');
      });
    }


    function pageInit() {
      document.getElementById('financeMonthFilter').value = '2026-11';
    }

    function pageRender() {
      renderFinance();
    }
