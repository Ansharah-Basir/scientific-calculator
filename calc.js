    const display = document.getElementById('display');
    const historyDisplay = document.getElementById('history');
    let lastCalculation = '';
    let isDegreeMode = false;
    let isDarkMode = false;

    display.value = '';
    display.focus();

    function append(val) {
      if (display.value === '0' && val !== '.') {
        display.value = val;
      } else {
        display.value += val;
      }
    }

    function appendFunction(func, unit = '') {
      if (display.value === '0' || display.value === '') {
        display.value = func;
      } else {
        display.value += func;
      }
      if (unit) {
        historyDisplay.textContent = `(${unit})`;
        setTimeout(() => historyDisplay.textContent = '', 2000);
      }
    }

    function clearDisplay() {
      display.value = '0';
      setTimeout(() => display.value = '', 100);
    }

    function backspace() {
      display.value = display.value.length === 1 ? '0' : display.value.slice(0, -1);
      setTimeout(() => { if (display.value === '0') display.value = ''; }, 100);
    }

    function calculate() {
      try {
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        if (isDegreeMode) {
          expression = expression
            .replace(/Math\.sin\(([^)]+)\)/g, 'Math.sin($1*Math.PI/180)')
            .replace(/Math\.cos\(([^)]+)\)/g, 'Math.cos($1*Math.PI/180)')
            .replace(/Math\.tan\(([^)]+)\)/g, 'Math.tan($1*Math.PI/180)');
        }
        const result = eval(expression);
        if (isNaN(result) || !isFinite(result)) throw new Error();
        lastCalculation = `${display.value} = ${result}`;
        display.value = result.toString();
        historyDisplay.textContent = lastCalculation;
        setTimeout(() => historyDisplay.textContent = '', 3000);
      } catch {
        display.value = "Error";
        setTimeout(() => display.value = '0', 1000);
      }
    }

    function toggleTheme() {
      isDarkMode = !isDarkMode;
      document.body.classList.toggle('dark', isDarkMode);
      const icon = document.querySelector('.theme-toggle i');
      icon.classList.toggle('fa-sun', !isDarkMode);
      icon.classList.toggle('fa-moon', isDarkMode);
      
      // Store preference in localStorage
      localStorage.setItem('darkMode', isDarkMode);
    }

    // Check for saved theme preference
    if (localStorage.getItem('darkMode') === 'true') {
      toggleTheme();
    }

    document.addEventListener('keydown', function (e) {
      const key = e.key;
      if (/[0-9]/.test(key) || /[+\-*/().]/.test(key)) append(key);
      else if (key === "Enter" || key === "=") { e.preventDefault(); calculate(); }
      else if (key === "Backspace") backspace();
      else if (key === "Escape") clearDisplay();
    });

    display.addEventListener('input', function() {
      this.value = this.value.replace(/[^0-9+\-*/().^eπ√sincostanlogln]/g, '');
    });

    display.addEventListener('paste', function(e) {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text');
      const validText = text.replace(/[^0-9+\-*/().^eπ√sincostanlogln]/g, '');
      document.execCommand('insertText', false, validText);
    });

    // Improve display behavior
    display.addEventListener('focus', function() {
      if (this.value === '0') this.value = '';
    });

    display.addEventListener('blur', function() {
      if (this.value === '') this.value = '0';
    });