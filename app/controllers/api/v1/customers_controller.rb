class Api::V1::CustomersController < ApplicationController
  def me
    customer = current_customer || current_user&.customer
    return render json: { error: 'Not authenticated' }, status: :unauthorized if customer.nil?

    render json: {
      id:           customer.id,
      name:         customer.name,
      email:        customer.email,
      address:      customer.address,
      phone_number: customer.phone_number,
      provider:     customer.provider.presence || 'email',
      member_since: customer.created_at.strftime('%d %B %Y')
    }
  end

  def payments
    customer = current_customer || current_user&.customer
    return render json: { error: 'Not authenticated' }, status: :unauthorized if customer.nil?

    payments = Payment.where(customer_id: customer.id).order(created_at: :desc).limit(1)

    render json: payments.map { |p|
      digits = p.card_number.to_s.gsub(/\D/, '')
      {
        id:          p.id,
        card_name:   p.card_name,
        card_number: "**** **** **** #{digits.last(4)}",
        expiry_date: p.expiry_date,
        used_on:     p.created_at.strftime('%d %B %Y')
      }
    }
  end

  def shipments
    customer = current_customer || current_user&.customer
    return render json: { error: 'Not authenticated' }, status: :unauthorized if customer.nil?

    shipments = Shipment.where(customer_id: customer.id).order(created_at: :desc).limit(1)

    render json: shipments.map { |s|
      {
        id:          s.id,
        full_name:   s.full_name,
        address:     s.address,
        city:        s.city,
        postal_code: s.postal_code,
        country:     s.country,
        shipped_on:  s.created_at.strftime('%d %B %Y')
      }
    }
  end

  def orders
    customer = current_customer || current_user&.customer
    return render json: { error: 'Not authenticated' }, status: :unauthorized if customer.nil?

    orders = Order.includes(order_items: { product: :image })
                  .where(customer_id: customer.id)
                  .order(created_at: :desc)

    render json: orders.map { |o|
      {
        id:           o.id,
        cost_price:   o.cost_price.to_f,
        tax:          o.tax.to_f,
        courier_cost: o.courier_cost.to_f,
        total:        o.total.to_f,
        ordered_on:   o.created_at.strftime('%d %B %Y'),
        items:        o.order_items.map { |i|
          {
            product_name: i.product.image.image_name,
            quantity:     i.quantity,
            price:        i.price.to_f
          }
        }
      }
    }
  end
end
