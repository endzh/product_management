/**
 * Хранилище данных для товаров
 */
Ext.define('ProductManagement.store.Products', {
    extend: 'Ext.data.Store',
    
    model: 'ProductManagement.model.Product',
    
    data: [
        {id: 1, name: 'Ноутбук', description: 'Lenovo Lеgiоn 5 Prо', price: 220000, quantity: 5},
        {id: 2, name: 'Мышь', description: 'Logitech M170', price: 999, quantity: 0},
        {id: 3, name: 'Смартфон', description: 'Apple iPhone 16 256GB', price: 90000, quantity: 12},
        {id: 4, name: 'Смарт-часы', description: 'Apple Watch Series', price: 36999, quantity: 3},
        {id: 5, name: 'Наушники', description: 'Samsung Galaxy Buds', price: 9900, quantity: 0}
    ],
    
    autoLoad: true
});




