export async function estimatePricing(payload) {
const { data } = await api.post('/pricing/estimate', payload)
return data
}