/* ============================================
   Funzione: mostra step desiderato
============================================ */
function showStep(stepNumber: number): void {
    const steps = document.querySelectorAll(".step-card");

    steps.forEach(step => step.classList.remove("active"));
    const target = document.getElementById(`step${stepNumber}`);
    if (target) target.classList.add("active");
}

/* ============================================
   Funzione: valida un singolo campo
============================================ */
function validateField(input: HTMLInputElement, condition: boolean): boolean {
    if (!condition) {
        input.classList.add("is-invalid");
        return false;
    }
    input.classList.remove("is-invalid");
    return true;
}

/* ============================================
   Funzione: esegue validazione Bootstrap
============================================ */
function validateForm(form: HTMLFormElement): boolean {
    form.classList.add("was-validated");
    return form.checkValidity();
}

/* ============================================
   STEP 1
============================================ */
const formStep1 = document.getElementById("formStep1") as HTMLFormElement;
document.querySelector('[data-next="2"]')!.addEventListener("click", () => {

    if (!validateForm(formStep1)) return;

    const email = document.getElementById("regEmail") as HTMLInputElement;
    validateField(email, email.value.includes("@"));

    if (!formStep1.checkValidity()) return;

    showStep(2);
});

/* ============================================
   STEP 2
============================================ */
const formStep2 = document.getElementById("formStep2") as HTMLFormElement;

document.querySelector('[data-prev="1"]')!.addEventListener("click", () => showStep(1));

document.querySelector('[data-next="3"]')!.addEventListener("click", () => {

    if (!validateForm(formStep2)) return;

    const cap = document.getElementById("regCAP") as HTMLInputElement;
    validateField(cap, /^[0-9]{5}$/.test(cap.value));

    if (!formStep2.checkValidity()) return;

    showStep(3);
});

/* ============================================
   STEP 3
============================================ */
const formStep3 = document.getElementById("formStep3") as HTMLFormElement;

document.querySelector('[data-prev="2"]')!.addEventListener("click", () => showStep(2));

formStep3.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm(formStep3)) return;

    const pwd1 = document.getElementById("regPassword") as HTMLInputElement;
    const pwd2 = document.getElementById("regPassword2") as HTMLInputElement;

    const pwdMatch = validateField(pwd2, pwd1.value === pwd2.value);

    if (!pwdMatch) return;

    alert("Registrazione completata!");
});