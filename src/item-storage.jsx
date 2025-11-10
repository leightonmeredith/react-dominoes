export default {
    getItems() {
        let items = localStorage.getItem('todoItems');

        if (items) {
            return JSON.parse(items)
        } else {
            return []
        }
    },
    saveItems(items) {
        localStorage.setItem('todoItems', JSON.stringify(items))
    }
}