/**
 * Модель данных для товара
 */
Ext.define('ProductManagement.model.Product', {
    extend: 'Ext.data.Model',
    
    fields: [
        {name: 'id', type: 'int'},
        {name: 'name', type: 'string'},
        {name: 'description', type: 'string'},
        {name: 'price', type: 'float'},
        {name: 'quantity', type: 'int'}
    ],
    
    validators: [
        {type: 'presence', field: 'name'},
        {type: 'presence', field: 'price'},
        {type: 'presence', field: 'quantity'},
        {type: 'range', field: 'price', min: 0},
        {type: 'range', field: 'quantity', min: 0}
    ]
});




