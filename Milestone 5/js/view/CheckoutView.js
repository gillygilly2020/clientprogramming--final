/**
 * CheckoutView manages the checkout page UI.
 *
 * Responsibilities:
 * - Holds references to form and input elements the user interacts with.
 * - Dynamically generates input fields based on model data.
 * - Exposes methods for the controller to bind events and update the UI.
 */

export class CheckoutView {
    constructor() {
        this.inputs = [];
        this.form = document.querySelector("#checkout-form");
    }

    /**
     * Creates form inputs dynamically based on the provided data object.
     * Each property becomes a labelled <input> field inside #div-inputs.
     *
     * @param {Object} data - Key/value pairs of input names and values.
     *                       
     * @returns {void}
     */
    createInputs(data) {
        for (let property in data) {
            // the "status" span has an emoji appended to it in controller for validation
            this.form.querySelector('#input-div').insertAdjacentHTML("beforeend", `
                <label>${property}: </label>
                <input type="text" name="${property}" value="${data[property]}" size="30"/>
                <span class="status"></span>
                <br>
            `);
        }

        this.inputs = this.form.querySelectorAll('input[type=text]');
    }

    setInputValidity(input, isValid){
        input.classList.remove("valid", "invalid");
        input.classList.add(isValid ? "valid" : "invalid")
    }

    showValidStatus(input, isValid) {
    const status = input.parentElement.querySelector(".status");

    if (!status) return;

    if (isValid) {
            input.classList.add("valid");
            input.classList.remove("invalid");
            status.textContent = "✅ OK";
            status.style.color = "#4CAF50";
        } else {
            input.classList.add("invalid");
            input.classList.remove("valid");
            status.textContent = "❌ Invalid";
            status.style.color = "#E53935";
        }
    }



    showThankYouMessage() {
        this.form.innerHTML = `
        <div class="thank-you">
        <h2>✅ Thank you for your order!</h2>
        <p>We'll send you a confirmation email shortly.</p>
        <a href="index.html" class="btn-return">Return to Home</a>
        </div>
    `;
    }

}