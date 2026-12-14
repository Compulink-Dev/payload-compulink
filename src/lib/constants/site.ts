export const SITE_NAME = 'Compulink'
export const SITE_URL = 'https://compulink.co.zw'
export const SITE_DESCRIPTION =
  'Compulink IT Solutions - Leading IT company in Zimbabwe providing cloud computing, cybersecurity, software development, networking, and hardware solutions for over 30 years.'

export const SITE_DEFAULT_OG_IMAGE = `${SITE_URL}/images/logo.png`

export const CONTACT = {
  email: 'info@compulink.co.zw',
  supportEmail: 'support@compulink.co.zw',
  retailEmail: 'retail@compulink.co.zw',
  phone: '+263 867 710 5028',
  phoneAlt: '+263 719 494 407',
  whatsapp: '263719494407',
  address: '313 Samora Machel East, Eastlea, Harare, Zimbabwe',
} as const

type OrderProduct = {
  title: string
  sku?: string
  price?: string
  url?: string
}

export function whatsappOrderUrl(product?: OrderProduct) {
  const lines = [
    "Hi Compulink, I'd like to order:",
    product?.title ? `Product: ${product.title}` : null,
    product?.sku ? `SKU: ${product.sku}` : null,
    product?.price ? `Price: ${product.price}` : null,
    product?.url ? `Link: ${product.url}` : null,
    '',
    'Please confirm availability and delivery.',
  ].filter((line) => line !== null)
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function mailtoOrderUrl(product?: OrderProduct) {
  const subject = product?.title ? `Order inquiry: ${product.title}` : 'Product order inquiry'
  const bodyLines = [
    'Hi Compulink Retail,',
    '',
    "I'd like to place an order for:",
    product?.title ? `Product: ${product.title}` : null,
    product?.sku ? `SKU: ${product.sku}` : null,
    product?.price ? `Price: ${product.price}` : null,
    product?.url ? `Link: ${product.url}` : null,
    '',
    'Please confirm availability, total cost, and delivery options.',
    '',
    'My name:',
    'My phone:',
    'Delivery address:',
  ].filter((line) => line !== null)
  return `mailto:${CONTACT.retailEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
}

export function telOrderUrl() {
  return `tel:${CONTACT.phoneAlt.replace(/\s/g, '')}`
}
