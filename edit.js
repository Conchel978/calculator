// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('calculation') || document.getElementById('calculator');
  if (!display) {
    console.error('Display element with id="calculation" or "calculator" not found.');
    return;
  }

  const buttons = document.querySelectorAll('button');
  if (!buttons.length) return;

  let currentInput = "";

  const setDisplay = (v) => {
    if ('value' in display) display.value = v;
    else display.textContent = v;
  };

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      let value = button.innerText.trim();

      if (value === "AC") {
        currentInput = "";
        setDisplay("");
        return;
      }

      // normalize some button labels
      if (value === "()" ) { currentInput += "("; setDisplay(currentInput); return; }
      if (value === ",") value = ".";
      if (/^X$|×|x$/i.test(value)) value = "*";
      if (value === "÷") value = "/";
      if (value === "−") value = "-";
      if (value === "%") { currentInput += "%"; setDisplay(currentInput); return; }

      if (value === "=") {
        try {
          let expr = currentInput
            .replace(/,/g, '.')
            .replace(/×|x|X/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

          // convert "number%" into "(number/100)"
          expr = expr.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

          const result = eval(expr);
          currentInput = String(result);
          setDisplay(currentInput);
        } catch (error) {
          setDisplay("Error");
          currentInput = "";
        }
        return;
      }

      currentInput += value;
      setDisplay(currentInput);
    });
  });
});
// ...existing code...