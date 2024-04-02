import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()

export const getCarbonPlan = (year) => $get(`/plan/carbon_plan`, { year })

export const getCarbonPlanInfo = (year) => $get(`/plan/carbon_plan_info`)
/**
 * @param "user_id": 0,
 * @param  "year": 0,
 * @param  "data": {}
 */
export const editCarbonPlan = data => $post(`/plan/carbon_plan`, data)
export const editCarbonPlanInfo = data => $post(`/plan/carbon_plan_info_update`, data)
export default {
  getCarbonPlan,
  getCarbonPlanInfo,
  editCarbonPlan,
  editCarbonPlanInfo
}
