(function (root) {
  'use strict';

  var CURRENCY_SYMBOLS = { USD: '$', EUR: '€', GBP: '£' };

  function calculateInvoice(input) {
    var items = Array.isArray(input && input.items) ? input.items : [];
    if (items.length === 0) {
      throw new Error('At least one line item is required');
    }

    var subtotal = 0;
    var normalizedItems = items.map(function (it) {
      var qty = Number(it.qty);
      var price = Number(it.unitPrice);
      if (!Number.isFinite(qty) || qty <= 0) throw new Error('Item quantity must be > 0');
      if (!Number.isFinite(price) || price < 0) throw new Error('Item unitPrice must be >= 0');
      var lineTotal = Number((qty * price).toFixed(2));
      subtotal += lineTotal;
      return {
        description: String(it.description || 'Service').trim(),
        qty: qty,
        unitPrice: Number(price.toFixed(2)),
        lineTotal: lineTotal
      };
    });

    subtotal = Number(subtotal.toFixed(2));
    var taxRate = Number(input.taxRate || 0);
    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
      throw new Error('Tax rate must be between 0 and 100');
    }
    var taxAmount = Number(((subtotal * taxRate) / 100).toFixed(2));
    var total = Number((subtotal + taxAmount).toFixed(2));
    var currency = CURRENCY_SYMBOLS[input.currency] ? input.currency : 'USD';

    return {
      invoiceNumber: String(input.invoiceNumber || 'INV-2026-001').trim(),
      issueDate: String(input.issueDate || new Date().toISOString().slice(0, 10)),
      fromName: String(input.fromName || 'Your Business').trim(),
      toName: String(input.toName || 'Client Name').trim(),
      currency: currency,
      symbol: CURRENCY_SYMBOLS[currency],
      taxRate: taxRate,
      subtotal: subtotal,
      taxAmount: taxAmount,
      total: total,
      items: normalizedItems
    };
  }

  var api = {
    CURRENCY_SYMBOLS: CURRENCY_SYMBOLS,
    calculateInvoice: calculateInvoice
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.InvoiceSnapCore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
