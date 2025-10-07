import {Model} from './Model.js';

/**
 * Represents the product model in the MVC pattern.
 *
 * Responsibilities:
 * - Stores the current state of the product configuration (e.g., type, colour, size).
 * - Provides access to available options for each configurable property.
 * - Exposes methods for the controller to read/write state.
 *
 * Notes:
 * - The model never talks directly to the view.
 * - Select options are loaded from an external resource (passed into the constructor).
 */


export class ShoeModel extends Model {
    #selects = null; // external resource


    constructor(selects) {
        super();
        this.#selects = selects;

        // Initialise all product properties with "undefined"
        let properties = Object.keys(this.#selects);
        properties.forEach((property) => {
            this[property] = "undefined";
        });



        // try loading previously selected options from local storage - grants persistence
        //this.load()
    }

    // ask professor as i couldn't get this t p
    // also potentailly violating DRY as checkout has basically same thing
    // load() {
    //     const saved = JSON.parse(localStorage.getItem('product'));
    //     if(saved){
    //         // sick of seeing the word property -- fix pls 
    //         Object.keys(saved).forEach((property) =>{
    //             if (this.hasOwnProperty(property)) {
    //                 this[property] = saved[property];
    //             }
    //         })
    //     }

    // }


    /**
     * Returns the list of property names managed by the model.
     * Used by the View to know which <select> elements to create.
     *
     * @returns {Array<string>} Array of property names.
     */

    getProperties() {
        return Object.keys(this);
    }

    /**
     * Returns the list of current values for each property.
     * Used by the View to generate the product preview image.
     *
     * @returns {Array<string>} Array of property values.
     */
    getValues() {
        return Object.values(this);
    }

    /**
     * Returns the available options for a given property.
     *
     * @param {string} selectID - The property name (e.g., "type", "colour", "size").
     * @returns {Array<string>} Array of options for that property.
     */
    
    getOptions(selectID) {
        // 1. extract the data from the external resource (dataSource).
        let options = this.#selects[selectID];

        // 2. return select options.
        return options;
    }
       
}