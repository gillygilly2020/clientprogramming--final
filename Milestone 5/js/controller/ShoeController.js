import {Controller} from './Controller.js';

/**
 * 
 * Remember to ask professor why there is a superclass here
 * 
 * ProductController mediates between the ProductModel and ProductView.
 *
 * Responsibilities:
 * - Creates <select> elements in the view based on model properties.
 * - Listens for user interactions (e.g., select changes).
 * - Updates the model when the user makes a selection.
 * - Updates the view when the model changes (e.g., preview image, checkout button state).
 *
 */
export class ShoeController extends Controller {

    constructor(model, view) {
        super(model, view);

        // render selects using view
        let properties = this.model.getProperties();
        
        properties.forEach((property) => {
            this.view.createSelect(property, this.model.getOptions(property));
        });

        // register event handlers
        this.view.selects.forEach((select) => {
            select.addEventListener('change', this.handleSelectChange);
        });
    }

    /**
     * Handles the 'change' event from a select element.
     * Updates the model with the new value, stores it,
     * and then updates the view (image + checkout button).
     *
     * @param {Event} event - The change event triggered by the select.
     */
    handleSelectChange = (event) => {
        let select = event.target;

        //1. Update & store the model
        this.model[select.id] = select.value;
        this.model.store();

        //2. Update the view  & toggle Checkout button
        this.view.renderProductImage(this.model.getValues());
        this.view.toggleCheckoutButton();
    }
}

