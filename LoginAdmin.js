
    function toggleLoginPassword() {
      const input = document.getElementById('loginPassword');
      const icon = document.getElementById('loginPassIcon');
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
      } else {
        input.type = 'password';
        icon.textContent = '👁️';
      }
    }

    function fillDemoAdminCredentials() {
      const acc = getAdminAccountData();
      document.getElementById('loginUsername').value = acc.email;
      document.getElementById('loginPassword').value = acc.password;
      document.getElementById('loginErrorAlert').classList.add('hidden');
    }


    function showLoadingThenEnterApp(message = 'Memuat sesi Admin Dashboard...') {
      document.getElementById('loginScreen').classList.add('hidden');
      document.getElementById('loadingScreenText').textContent = message;
      document.getElementById('loadingScreen').classList.remove('hidden');
      setTimeout(() => { goTo('berandaAdmin.html'); }, 650);
    }

    function handleAdminLogin(e) {
      e.preventDefault();
      const user = document.getElementById('loginUsername').value.trim().toLowerCase();
      const pass = document.getElementById('loginPassword').value.trim();
      const remember = document.getElementById('loginRememberMe').checked;
      const errEl = document.getElementById('loginErrorAlert');
      const acc = getAdminAccountData();

      if (!user) {
        errEl.textContent = 'Username atau email tidak boleh kosong.';
        errEl.classList.remove('hidden');
        return;
      }

      if (pass !== acc.password) {
        errEl.textContent = `Kata sandi salah. Masukkan password: ${acc.password}`;
        errEl.classList.remove('hidden');
        return;
      }

      // Sinkronkan email/username yang dimasukkan agar tampil di profil sidebar
      if (user !== acc.email.toLowerCase()) {
        localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify({ ...acc, email: user }));
      }

      errEl.classList.add('hidden');
      const sessionPayload = JSON.stringify({ loggedIn: true, user, loginAt: new Date().toISOString() });
      if (remember) {
        localStorage.setItem(AUTH_SESSION_KEY, sessionPayload);
      } else {
        sessionStorage.setItem(AUTH_SESSION_KEY, sessionPayload);
      }

      showLoadingThenEnterApp('Login berhasil! Menyiapkan Dashboard Admin...');
    }


    function checkAdminAuthOnBoot() {
      const savedSession = localStorage.getItem(AUTH_SESSION_KEY) || sessionStorage.getItem(AUTH_SESSION_KEY);
      if (savedSession) {
        showLoadingThenEnterApp('Sesi admin ditemukan, memuat dashboard...');
      } else {
        document.getElementById('loadingScreen').classList.add('hidden');
        document.getElementById('loginScreen').classList.remove('hidden');
      }
    }

    function pageInit() {
      checkAdminAuthOnBoot();
    }

