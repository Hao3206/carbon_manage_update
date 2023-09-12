import GetData from '@/utils/request.js'

const { $get, $post } = new GetData()

/**
 * 活动项相关操作
 */
/**
 * 添加活动或者模板
 * @param {Object} data
 * @param {String} data.activity_name 名称
 * @param {Array} data.activity_scope 活动范围
 * @param {String} data.emission_source 排放来源
 * @param {String} data.data_type 数据类型
 * @param {String} data.value 数值
 * @param {String} data.unit	单位
 * @param {Number} data.updated_at 更新时间
 * @param {Number} data.status 启用, [ 启用：0, 禁用：1 ]
 * @param {Number} data.report_id 报告ID
 * @param {Boolean} data.is_template 是否为活动模板
 */
export const addActivity = (data) => {
  return $post(`/activities/add_activity`, data)
}
export const updateActivity = (activity_id, data) =>
  $post(`/activities/update_activity/${activity_id}`, data)
//领取线下课报名票券
export const updateSignUpBysender = (data) => {
  return $post(`/h5/order/updateSignUpBysender`, data)
}
/**
 * 根据公式计算碳排放
 */
export const calculateEmission = (activity_id) =>
  $get(`/activities/calculate_emission/${activity_id}`)

export const deleteActivity = (activity_id) =>
  $post(`/activities/delete_activity/${activity_id}`)

// 获得指定活动的详情，包括数据项，公式
export const getOneActivity = (activity_id) =>
  $get(`/activities/get_activity_details`, { activity_id })

/**筛选活动 */
export const getActivivties = (report_id) =>
  $get(`/activities/get_report_activities`, { report_id })

/**模版列表，编辑活动的时候用 */
export const getTemplateAct = () => $get(`/activities/get_template_activities`)

/**
 * 数据项操作
 */
/**增加数据项
 * @param {Object} data
 * @param {Number} data.activity_id 活动ID
 * @param {String} data.dataitem_name  数据项名称
 * @param {String} data.dataitem_name_eng 数据项英文名称
 * @param {String} data.data_type 数据类型
 * @param {String} data.default_value 默认值
 * @param {String} data.unit 单位
 * @param {Number} data.factor_id	 因子ID
 */
const addDataItems = (data) => $post(`/dataitems/add_dataitem`, data)

/**获取数据项的列表模板 */
const getDataItems = () => $get(`/dataitems/dataItemsList`)

/**新增活动的数据项，和新增活动一起用 */
const dataItemEntry = ({ activity_id, data }) =>
  $post(`/dataitems/data_entry`, { activity_id, data })

/**删除数据项 */
const deleteDataItem = (dataitem_id) =>
  $post(`/dataitems/delete_dataitem/${dataitem_id}`)

/**更新 */
/**
 *  "dataitem_id": 0,
  "activity_id": 0,
  "dataitem_name": "string",
  "dataitem_name_eng": "string",
  "data_type": "string",
  "default_value": "string",
  "unit": "string",
  "factor_id": 0*/
const updateDataItem = ({ dataitem_id, data }) =>
  $post(`/dataitems/update_dataitem/${dataitem_id}`, { data })

/**获取指定活动的数据项 */
const getActivityDataItems = (activity_id) =>
  $get(`/dataitems/get_activity_dataitems`, { activity_id })

/**
 * 报告相关
  "year": 0,
  "category": "string",
  "user_id": 0,
  "report_name": "string"
 */
export const addReport = (data) => $post(`/reports/add_report`, data)
/**
 * 获取报告
 */
export const getAllReports = () => $get(`/reports/get_all_reports`)

/**
 * 公式相关
 */
export const getFormulas = () => $get(`/tools/all_formulas`)
export const getFactors = () => $get(`/tools/carbon_factor_options`)
export const getUnits = () => $get(`/tools/data_unit_options`)
export const calculatePreview = ({ activity_id, data }) => {
  $post(`/dataitems/calculate_preview`),
    {
      activity_id,
      data,
    }
}

export const getIndustry = () => $get(`/tools/industry_options`)

export default {
  addActivity,
  calculateEmission,
  deleteActivity,
  getOneActivity,
  getActivivties,
  getTemplateAct,
  addDataItems,
  getDataItems,
  updateDataItem,
  dataItemEntry,
  deleteDataItem,
  getActivityDataItems,
  addReport,
  getAllReports,
  getFormulas,
  getFactors,
  getUnits,
  getIndustry,
  calculatePreview,
}
