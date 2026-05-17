import { ChevronRight, Package, Truck, CheckCircle, MapPin, CreditCard, RotateCcw } from 'lucide-react';
import { Order } from '../types';

interface OrderDetailsPageProps {
  order: Order;
  onNavigate: (page: string, data?: unknown) => void;
}

const statusSteps = ['Order placed', 'Processing', 'Shipped', 'Delivered'];

function getStepIndex(status: Order['status']): number {
  switch (status) {
    case 'Processing': return 1;
    case 'Shipped': return 2;
    case 'Delivered': return 3;
    default: return 0;
  }
}

export default function OrderDetailsPage({ order, onNavigate }: OrderDetailsPageProps) {
  const activeStep = getStepIndex(order.status);

  return (
    <div className="bg-[#eaeded] min-h-screen py-6">
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-[#1A6496] mb-4">
          <button onClick={() => onNavigate('home')} className="hover:text-[#c45500] hover:underline">
            Amazon.com
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <button onClick={() => onNavigate('orders')} className="hover:text-[#c45500] hover:underline">
            Your Orders
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-600">Order Details</span>
        </nav>

        {/* Page title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
            <p className="text-sm text-gray-600 mt-0.5">
              Placed on {order.date} &nbsp;|&nbsp; Order# <span className="font-mono">{order.id}</span>
            </p>
          </div>
          <button
            onClick={() => onNavigate('invoice', order)}
            className="self-start sm:self-auto bg-white hover:bg-[#f7fafa] border border-[#d5d9d9] rounded px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors"
          >
            View invoice
          </button>
        </div>

        {/* Tracking / status */}
        <div className="bg-white border border-[#d5d9d9] rounded shadow-sm p-5 mb-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-lg">
              {order.status === 'Delivered'
                ? `Delivered ${order.deliveredDate}`
                : order.status === 'Shipped'
                ? `Arriving ${order.estimatedDelivery}`
                : order.status}
            </h2>
            {order.trackingNumber && (
              <div className="text-right">
                <p className="text-xs text-gray-500">Tracking number</p>
                <p className="text-sm font-mono text-[#1A6496] hover:underline cursor-pointer">{order.trackingNumber}</p>
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div className="relative mb-8">
            <div className="flex items-center justify-between">
              {statusSteps.map((step, i) => {
                const done = i <= activeStep;
                const active = i === activeStep;
                return (
                  <div key={step} className="flex flex-col items-center flex-1">
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      done
                        ? 'bg-[#067D62] border-[#067D62] text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    } ${active ? 'ring-4 ring-green-100' : ''}`}>
                      {i === 0 && <Package className="w-4 h-4" />}
                      {i === 1 && <RotateCcw className="w-4 h-4" />}
                      {i === 2 && <Truck className="w-4 h-4" />}
                      {i === 3 && <CheckCircle className="w-4 h-4" />}
                    </div>
                    <span className={`text-xs mt-2 text-center font-medium ${done ? 'text-[#067D62]' : 'text-gray-400'}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Connecting line */}
            <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200 -z-0">
              <div
                className="h-full bg-[#067D62] transition-all duration-500"
                style={{ width: `${(activeStep / (statusSteps.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          {/* Items in this shipment */}
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 border-t border-gray-100 pt-4 first:border-0 first:pt-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover border border-gray-200 rounded flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 hover:text-[#c45500] cursor-pointer leading-snug mb-1">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">Sold by: {item.seller}</p>
                  <p className="text-sm font-bold text-gray-900 mt-1">${item.price.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button className="bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-full px-3 py-1 text-xs font-medium text-gray-900 transition-colors whitespace-nowrap">
                    Buy again
                  </button>
                  {order.status === 'Delivered' && (
                    <button className="bg-white hover:bg-[#f7fafa] border border-[#d5d9d9] rounded-full px-3 py-1 text-xs font-medium text-gray-700 transition-colors whitespace-nowrap">
                      Return
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {/* Shipping address */}
          <div className="bg-white border border-[#d5d9d9] rounded shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-gray-500" />
              <h3 className="font-bold text-gray-900 text-sm">Shipping address</h3>
            </div>
            <div className="text-sm text-gray-700 space-y-0.5">
              <p className="font-medium">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Payment method */}
          <div className="bg-white border border-[#d5d9d9] rounded shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="w-4 h-4 text-gray-500" />
              <h3 className="font-bold text-gray-900 text-sm">Payment method</h3>
            </div>
            <div className="text-sm text-gray-700 space-y-1">
              <p>{order.paymentMethod}</p>
              <p className="text-xs text-gray-500 mt-2">Billing address same as shipping</p>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-white border border-[#d5d9d9] rounded shadow-sm p-4">
            <h3 className="font-bold text-gray-900 text-sm mb-3">Order summary</h3>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-700">
                <span>Item(s) subtotal:</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping & handling:</span>
                <span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax collected:</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-1.5 flex justify-between font-bold text-gray-900">
                <span>Order total:</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Return policy */}
        {order.status === 'Delivered' && (
          <div className="bg-white border border-[#d5d9d9] rounded shadow-sm p-4 mb-4">
            <h3 className="font-bold text-gray-900 text-sm mb-2">Returns</h3>
            <p className="text-sm text-gray-600">
              Items in this order are eligible for return until{' '}
              <span className="font-medium text-gray-800">{order.items[0].returnDeadline}</span>.
            </p>
            <button className="mt-2 text-[#1A6496] text-sm hover:text-[#c45500] hover:underline">
              Start a return
            </button>
          </div>
        )}

        {/* Nav back */}
        <div className="mt-2">
          <button
            onClick={() => onNavigate('orders')}
            className="text-[#1A6496] hover:text-[#c45500] hover:underline text-sm"
          >
            &larr; Back to all orders
          </button>
        </div>
      </div>
    </div>
  );
}
