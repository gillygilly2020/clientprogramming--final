/**
 * Application entry point (MVC-based).
 *
 * Responsibilities:
 * - Figures out which page the user is on and loads the matching MVC parts.
 * - Wires up the nav toggle (mobile menu).
 * - Keeps the code modular by using ES modules (import/export).
 *
 * This way each page only loads the scripts it actually needs.
 */
class App {
    constructor() {
        const page = window.location.pathname.split('/').pop();
        this.importMVC(page);

        // nav here as every page has it
        const toggle = document.querySelector(".nav-toggle");
        const links = document.querySelector(".nav-links");

        toggle.addEventListener("click", () => {
            links.classList.toggle("active");
        });


        
    }

    /**
     * Dynamically imports MVC modules for the given page.
     *
     * @param {string} page - current page file name (e.g. "index.html")
     */
    async importMVC(page) {
        switch (page) {
            case 'shop.html':
                const {ShoeController} = await import('./controller/ShoeController.js');
                const {ShoeModel} = await import('./model/ShoeModel.js');
                const {ShoeView} = await import('./view/ShoeView.js');
                const {selects} = await import('../data/selects.en.js');
                const {labels} = await import('../data/labels.en.js');
                new ShoeController(new ShoeModel(selects), new ShoeView(labels));
                break;
            case 'checkout.html':
                const {CheckoutController} = await import('./controller/CheckoutController.js');
                const {CheckoutModel} = await import('./model/CheckoutModel.js');
                const {CheckoutView} = await import('./view/CheckoutView.js');
                new CheckoutController(new CheckoutModel(), new CheckoutView());
                break;
        }
    }
}

const app = new App();