import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()
export const getCarbonOverview = (report_id) =>
  $get(`/stage/${report_id}/overview`)
export const getCarbonMetrics = (report_id) =>
  $get(`/stage/${report_id}/metrics`)
export const getCarbonDetails = (report_id) =>
  $get(`/stage/${report_id}/details`)

export default {
    getCarbonOverview,
    getCarbonMetrics,
    getCarbonDetails
  }
