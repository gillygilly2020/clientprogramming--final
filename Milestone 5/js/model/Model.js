export class Model {
    /**
     * Stores the model state across browser sessions.
     *
     * Uses Window.localStorage to save the model as a JSON string
     * under the key 'product'. The entire model object is serialized.
     *
     */
    store() {
        localStorage.setItem('product', JSON.stringify(this));
    }     
}