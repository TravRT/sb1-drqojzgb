import { Printer, Download, ChevronRight } from 'lucide-react';
import { Order } from '../types';

interface InvoicePageProps {
  order: Order;
  onNavigate: (page: string, data?: unknown) => void;
}

export default function InvoicePage({ order, onNavigate }: InvoicePageProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-[#eaeded] min-h-screen py-6">
      <div className="max-w-3xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-[#1A6496] mb-4 print:hidden">
          <button onClick={() => onNavigate('home')} className="hover:text-[#c45500] hover:underline">Amazon.com</button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <button onClick={() => onNavigate('orders')} className="hover:text-[#c45500] hover:underline">Your Orders</button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <button onClick={() => onNavigate('order-details', order)} className="hover:text-[#c45500] hover:underline">Order Details</button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-600">Invoice</span>
        </nav>

        {/* Action buttons */}
        <div className="flex gap-3 mb-5 print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded px-4 py-2 text-sm font-medium text-gray-900 shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print invoice
          </button>
          <button className="flex items-center gap-2 bg-white hover:bg-[#f7fafa] border border-[#d5d9d9] rounded px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>

        {/* Invoice document */}
        <div id="invoice-doc" className="bg-white border border-[#d5d9d9] rounded shadow-sm print:shadow-none print:border-0">
          {/* Invoice header */}
          <div className="border-b border-gray-200 px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                {/* Amazon logo text */}
                <div className="mb-3">
                  <span className="text-gray-900 font-extrabold text-3xl tracking-tight">amazon</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="w-12 h-0.5 bg-[#ff9900] rounded-full" />
                    <div className="w-1 h-1 rounded-full bg-[#ff9900]" />
                  </div>
                </div>
                <div className="text-sm text-gray-600 space-y-0.5">
                  <p className="font-medium text-gray-800">Amazon.com Services LLC</p>
                  <p>P.O. Box 81226</p>
                  <p>Seattle, WA 98108-1226</p>
                  <p>United States</p>
                </div>
              </div>
              <div className="text-right">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Invoice</h1>
                <div className="text-sm text-gray-600 space-y-0.5">
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-gray-500">Invoice date:</span>
                    <span className="font-medium text-gray-800">{order.date}</span>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-gray-500">Invoice #:</span>
                    <span className="font-mono font-medium text-gray-800">INV-{order.id.replace(/-/g, '').slice(0, 10).toUpperCase()}</span>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-gray-500">Order #:</span>
                    <span className="font-mono font-medium text-gray-800">{order.id}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bill to / Ship to */}
          <div className="px-8 py-6 grid grid-cols-2 gap-8 border-b border-gray-200">
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Bill To</h3>
              <div className="text-sm text-gray-700 space-y-0.5">
                <p className="font-medium text-gray-900">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.line1}</p>
                {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Ship To</h3>
              <div className="text-sm text-gray-700 space-y-0.5">
                <p className="font-medium text-gray-900">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.line1}</p>
                {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>
          </div>

          {/* Payment info */}
          <div className="px-8 py-4 border-b border-gray-200 bg-[#fafafa]">
            <div className="flex flex-wrap gap-6 text-sm">
              <div>
                <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Payment method</span>
                <p className="text-gray-800 font-medium mt-0.5">{order.paymentMethod}</p>
              </div>
              <div>
                <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Order status</span>
                <p className="text-gray-800 font-medium mt-0.5">{order.status}</p>
              </div>
              {order.deliveredDate && (
                <div>
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Delivery date</span>
                  <p className="text-gray-800 font-medium mt-0.5">{order.deliveredDate}</p>
                </div>
              )}
              {order.trackingNumber && (
                <div>
                  <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Tracking #</span>
                  <p className="text-gray-800 font-mono font-medium mt-0.5">{order.trackingNumber}</p>
                </div>
              )}
            </div>
          </div>

          {/* Line items table */}
          <div className="px-8 py-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200 text-left">
                  <th className="pb-3 font-bold text-gray-700 w-16 text-center">Qty</th>
                  <th className="pb-3 font-bold text-gray-700">Item description</th>
                  <th className="pb-3 font-bold text-gray-700 text-right">Unit price</th>
                  <th className="pb-3 font-bold text-gray-700 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover border border-gray-200 rounded flex-shrink-0"
                        />
                        <div>
                          <p className="text-gray-900 font-medium leading-snug">{item.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">Sold by: {item.seller}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-right text-gray-700">${item.price.toFixed(2)}</td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="mt-6 flex justify-end">
              <div className="w-72 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping & handling</span>
                  <span className={order.shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900 border-t-2 border-gray-900 pt-2">
                  <span>Grand Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-gray-200 bg-[#f7f7f7]">
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              This is a tax invoice for your purchase at Amazon.com. For questions about your order or this invoice,
              please visit <span className="text-[#1A6496]">amazon.com/contact-us</span> or call 1-800-201-7575.
            </p>
            <p className="text-xs text-gray-400 text-center mt-2">
              Amazon.com Services LLC · P.O. Box 81226 · Seattle, WA 98108-1226 · amazon.com
            </p>
          </div>
        </div>

        {/* Nav back */}
        <div className="mt-4 print:hidden">
          <button
            onClick={() => onNavigate('order-details', order)}
            className="text-[#1A6496] hover:text-[#c45500] hover:underline text-sm"
          >
            &larr; Back to order details
          </button>
        </div>
      </div>
    </div>
  );
}
