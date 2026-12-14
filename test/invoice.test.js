const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { calculateInvoice } = require('../core/invoice.js');

describe('InvoiceSnapCore calculation', () => {
  it('computes subtotal, tax, and total in EUR', () => {
    const inv = calculateInvoice({
      currency: 'EUR',
      taxRate: 19,
      items: [
        { description: 'Design', qty: 2, unitPrice: 100 },
        { description: 'Hosting', qty: 1, unitPrice: 50 }
      ]
    });
    assert.equal(inv.symbol, '€');
    assert.equal(inv.subtotal, 250);
    assert.equal(inv.taxAmount, 47.5);
    assert.equal(inv.total, 297.5);
  });

  it('rejects empty items or invalid tax rate', () => {
    assert.throws(() => calculateInvoice({ items: [] }), /At least one line item/);
    assert.throws(() => calculateInvoice({ taxRate: 120, items: [{ qty: 1, unitPrice: 10 }] }), /Tax rate/);
  });
});
