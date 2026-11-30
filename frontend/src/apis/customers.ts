import api from './request'
import { CustomerProfile, PaymentRecord, ShipmentRecord, OrderRecord } from '../modules/AccountDetails/types'

const rootUrl = import.meta.env.VITE_NODE_API_URL + '/api/v1'

export async function getCustomerProfileApi(): Promise<CustomerProfile> {
  const response = await api.get(`${rootUrl}/customers/me`)
  return response.body
}

export async function getCustomerPaymentsApi(): Promise<PaymentRecord[]> {
  const response = await api.get(`${rootUrl}/customers/payments`)
  return response.body
}

export async function getCustomerShipmentsApi(): Promise<ShipmentRecord[]> {
  const response = await api.get(`${rootUrl}/customers/shipments`)
  return response.body
}

export async function getCustomerOrdersApi(): Promise<OrderRecord[]> {
  const response = await api.get(`${rootUrl}/customers/orders`)
  return response.body
}
