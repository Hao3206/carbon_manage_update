import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()

export const getCarbonPlan = (year) => $get(`/plan/carbon_plan`, { year })

export const getCarbonPlanInfo = (year) => $get(`/plan/carbon_plan_info`)

export default {
  getCarbonPlan,
  getCarbonPlanInfo,
}
