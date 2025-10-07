import {Model} from './Model.js';
/**
 * CheckoutModel represents the data structure for the checkout form.
 *
 * Responsibilities:
 * - Defines expected input fields (name, phone, email).
 * - Loads any saved product details from localStorage.
 * - Provides data for the view in a simple object form.
 */

export class CheckoutModel extends Model {
    constructor() {
        super();

        // initialising compulsory fields
        this.name = '';
        this.phone = '';
        this.email = '';

        /* load shit from lcoal storage*/
        this.loadSavedProduct();
    }

    /**
     * Loads product data from localStorage and merges it into this model.
     * Existing fields (name, phone, email) will be preserved if no data is found.
     *
     * @returns {void}
     */
    loadSavedProduct() {
        const product = JSON.parse(localStorage.getItem('product')) || {};
        Object.assign(this, product);            

    }

    /**
     * Returns a plain object copy of the model's data.
     * This is used by the view to render form inputs.
     *
     * @returns {Object} An object containing current input field values.
     */
    getInputData() {
        return JSON.parse(JSON.stringify(this));
    }
}