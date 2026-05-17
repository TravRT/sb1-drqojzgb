import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { Order } from '../types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    setError(null);

    const { data: ordersData, error: ordersError } = await supabase
      .from('orders')
      .select('*')
      .order('sort_order', { ascending: true });

    if (ordersError) {
      setError(ordersError.message);
      setLoading(false);
      return;
    }

    const { data: itemsData, error: itemsError } = await supabase
      .from('order_items')
      .select('*');

    if (itemsError) {
      setError(itemsError.message);
      setLoading(false);
      return;
    }

    const mapped: Order[] = (ordersData || []).map((o) => ({
      id: o.id,
      date: o.date,
      status: o.status as Order['status'],
      total: o.total,
      subtotal: o.subtotal,
      shipping: o.shipping,
      tax: o.tax,
      deliveredDate: o.delivered_date ?? undefined,
      estimatedDelivery: o.estimated_delivery ?? undefined,
      trackingNumber: o.tracking_number ?? undefined,
      paymentMethod: o.payment_method,
      cancellationReason: o.cancellation_reason ?? undefined,
      deliveryNote: o.delivery_note ?? undefined,
      shippingAddress: {
        name: o.ship_to_name,
        line1: o.ship_to_line1,
        line2: o.ship_to_line2 ?? undefined,
        city: o.ship_to_city,
        state: o.ship_to_state,
        zip: o.ship_to_zip,
        country: o.ship_to_country,
      },
      items: (itemsData || [])
        .filter((i) => i.order_id === o.id)
        .map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
          seller: i.seller,
          returnDeadline: i.return_deadline ?? '',
        })),
    }));

    setOrders(mapped);
    setLoading(false);
  }

  return { orders, loading, error, refetch: fetchOrders };
}
