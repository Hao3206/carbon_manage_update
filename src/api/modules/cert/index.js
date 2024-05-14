import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()

// export const getCarbonOverview = (report_id) =>
//   $get(`/stage/${report_id}/overview`)
// export const getCarbonMetrics = (report_id) =>
//   $get(`/stage/${report_id}/metrics`)
// export const getCarbonDetails = (report_id) =>
//   $get(`/stage/${report_id}/details`, {
//     report_id,
//   })

export const getCertInfo = () => $get(`/certification/all`)

export const submitCert = (data) => {
  $post(`/certification/`, data)
}

export const getCertDetail = (cert_id) =>
  $get(`/certification/${cert_id}`)

export default {
  getCertInfo,
  getCertDetail,
  submitCert,
}
