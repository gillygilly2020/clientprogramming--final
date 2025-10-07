import {Controller} from './Controller.js';

/**
 * CheckoutController handles interactions on the checkout page.
 *
 * Responsibilities:
 * - Creates form input elements in the view based on model data.
 * - Listens for user input changes and validates the data.
 * - Updates the model with valid values and persists state to localStorage.
 * - Handles form submission events.
 */


export class CheckoutController extends Controller {
    constructor(model, view) {
        super(model, view);

        this.view.createInputs(this.model.getInputData());

        // register one event handler for all input 'change' events
        this.view.inputs.forEach((input) => {
            input.addEventListener("change", this.handleInputChange);
        });

        // register form submit handler
        this.view.form.addEventListener("submit", this.handleFormSubmit);
    }

    /**
     * Handles input changes.
     * - Validates the new value.
     * - Updates the model if valid.
     * - Clears the field and shows an emoji if valid or not.
     *
     * @param {Event} event - The change event from an <input>.
     */
        handleInputChange = (event) => {
        const input = event.target;
        const value = input.value;
        const isValid = this.validateInput(input.name, value);

        // Ask the view to handle visuals
        this.view.showValidStatus(input, isValid);

        if (!isValid) {
            input.value = "";
            return;
        }

        // Update model (controller's responsibility)
        this.model[input.name] = input.value;
        this.model.store();
        };



    /**
     * Basic input validation by field type.
     * Only allows certain characters for each field.
     *
     * @param {string} field - The input name (e.g., "name", "phone", "email").
     * @param {string} value - The current input value.
     * @returns {boolean} true if valid, false otherwise.
     */
    validateInput(field, value) {
        switch (field) {
            case "name":
                return /^[a-zA-Z\s'-]+$/.test(value); // letters, spaces, apostrophes, hyphens
            case "phone":
                return /^[0-9+\-\s]+$/.test(value);   // digits, +, -, space
            case "email":
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); // simple email regex
            default:
                return true; // allow others if added
        }
    }

    handleFormSubmit = (event) => {
        event.preventDefault();
        this.view.showThankYouMessage();
        localStorage.removeItem("product");
    };


}