/**
 * Таблица товаров
 */
Ext.define('ProductManagement.view.product.ProductsGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.productsgrid',
    
    requires: [
        'ProductManagement.store.Products'
    ],
    
    store: 'Products',
    
    columns: [{
        text: 'ID',
        dataIndex: 'id',
        width: 60,
        filter: {
            type: 'number'
        }
    }, {
        text: 'Наименование',
        dataIndex: 'name',
        flex: 1,
        renderer: function(value, meta, record) {
            return '<a href="#" style="color: #15428b; text-decoration: underline;">' + value + '</a>';
        },
        listeners: {
            click: function(grid, cell, rowIndex, colIndex, e) {
                e.stopEvent();
                var record = grid.getStore().getAt(rowIndex);
                
                var editWindow = Ext.ComponentQuery.query('producteditwindow')[0];
                if (!editWindow) {
                    editWindow = Ext.create('ProductManagement.view.window.ProductEditWindow');
                }
                
                editWindow.down('form').getForm().loadRecord(record);
                editWindow.show();
                editWindow.toFront();
            }
        }
    }, {
        text: 'Описание',
        dataIndex: 'description',
        flex: 2
    }, {
        text: 'Цена',
        dataIndex: 'price',
        width: 100,
                        renderer: function(value) {
                    return Ext.util.Format.number(value, '0,000.00') + ' ₽';
                }
    }, {
        text: 'Количество',
        dataIndex: 'quantity',
        width: 100,
        renderer: function(value, metaData, record) {
            if (value === 0) {
                metaData.tdCls = 'zero-quantity';
            }
            return value;
        }
    }],
    
    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: [{
            xtype: 'textfield',
            fieldLabel: 'ID товара',
            labelWidth: 70,
            width: 200,
            enableKeyEvents: true
        }, {
            xtype: 'textfield',
            fieldLabel: 'Описание',
            labelWidth: 70,
            width: 250,
            enableKeyEvents: true
        }]
    }]
});
