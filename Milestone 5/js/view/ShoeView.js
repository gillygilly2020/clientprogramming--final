/**
 * ProductView is responsible for rendering and updating the UI.
 *
 * Responsibilities:
 * - Rendering <select> elements dynamically into #selects-div
 * - Displaying the selected shoe image in #shoe-image
 * - Updating page headings (h1, h2) from labels provided by the controller
 * - Enabling/disabling the checkout button (#submit-btn)
 *
 * The view never talks directly to the model. It only updates the DOM,
 * and gets its data via the controller.
 */

export class ShoeView {
    constructor(labels) {

        this.productImage = document.querySelector("#shoe-image");

        this.selects = [];

        this.checkoutButton = document.querySelector("#submit-btn");

        this.renderLabels(labels);

        
    }

    /**
     * Renders a new <select> with its options into #selects-div.
     *
     * @param {String} selectID - the ID of the new <select>
     * @param {Array} options - values for the <option> tags
     */
    createSelect(selectID, options) {
        let selectsDiv = document.querySelector("#selects-div");

        selectsDiv.insertAdjacentHTML("beforeend", `
            <select id="${selectID}">
                <option value="undefined">-- Select a ${selectID} --</option>
            </select>
        `);

        let select = selectsDiv.querySelector(`#${selectID}`);

        options.forEach((option) => {
            select.insertAdjacentHTML("beforeend", `
                <option value=${option}>${option}</option>
            `)
        });

        
        
        this.selects.push(select);
    }

    /**
     * Updates the preview image source based on the model data.
     * Size is ignored since it does not affect image file names.
     *
     * @param {Array} data - array holding model values [type, colour, size]
     */

    renderProductImage(data) {
        const [type, colour] = data;
        console.log(`media/${type}-${colour}.png`)
        let imgSrc = `media/${type}-${colour}.png`;
        this.productImage.src = imgSrc;
    }
    /**
     * Updates page headings from label data provided by the controller.
     *
     * @param {Object} labels - e.g., { productTagline: "...", productLegend: "..." }
     */

    renderLabels(labels) {
        document.querySelector("h1").textContent = labels.headline;
        document.querySelector("h2").textContent = labels.formTitle;
    }

    /**
     * Enables/disables the checkout button (#submit-btn)
     * depending on whether all selects have valid values.
     */
    toggleCheckoutButton() {
        const hasUndefined = this.selects.some(select => select.value === "undefined");
        this.checkoutButton.disabled = hasUndefined;
    }
}
