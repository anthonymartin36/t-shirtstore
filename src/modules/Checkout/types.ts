import { PaymentData, ShippingData, OrderData } from '../../pages/ProductCategory/types'

export type CheckoutPayload = {
  payment: PaymentData
  shipping: ShippingData
  cartIds: number[]
  order: OrderData
}
