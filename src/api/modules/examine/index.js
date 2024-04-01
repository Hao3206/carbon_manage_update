import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()
/**
 * 活动模版
 * @param {String} activity_template_name 模板名称
 * @param {String} activity_category 模板分类
 * @param {String} activity_scope 活动范围
 * @param {String} emission_source 排放源
 * @param {Number} formula_id	公式ID
 */
export const createActTemp = (data) => $post(`/activities/templates`, data)
export const editActTemp = (template_id, data) =>
  $post(`/activities/templates/${template_id}`, data)

export const getOneActTemp = (template_id) =>
  $get(`/activities/templates/${template_id}`)
/**增加数据项
 * @param {Object} data
 * @param {Number} data.activity_template_id 活动ID
 * @param {String} data.dataitem_name  数据项名称
 * @param {String} data.dataitem_name_eng 数据项英文名称
 * @param {String} data.data_type 数据类型
 * @param {String} data.default_value 默认值
 * @param {String} data.unit 单位
 * @param {Number} data.factor_id	 因子ID
 */

export const addTempDataItem = (data) =>
  $post(`/activities/templates/dataitems`, data)
/**
 * 
{
  "activity_template_id": 0,
  "data_items": [
    {
      "dataitem_name": "string",
      "dataitem_name_eng": "string",
      "data_type": "string",
      "default_value": "string",
      "unit": "string",
      "factor_id": 0
    }
  ]} 
 */
export const addDataItemsBatch = (data) => {
  $post(`/activities/templates/dataitems/batch`, data)
}

export const deleteTempDataItem = (dataitem_id) =>
  $delete(`/activities/templates/dataitems/${dataitem_id}`)

export const editTempDataItem = (dataitem_id, data) =>
  $post(`/activities/templates/dataitems/${dataitem_id}`, data)
/**获取所有活动模板，编辑活动的时候用 */
export const getTemplateAct = () => $get(`/activities/templates/list_new`)

/**
 * 活动项相关操作
 */
/**
 * 添加活动或者模板
 * @param {Object} data
 * @param {String} data.activity_name 名称
 * @param {String} data.template_id 模板id
 * @param {Number} data.report_id 报告ID
 * @param {Array} data.report_data 填报的数据
 */
export const addActivity = (data) => {
  return $post(`/useractivities/`, data)
}
/** 计算碳排 */
export const calculatePreview = ({ template_id, activity_data, formula_id }) =>
  $post(`/useractivities/calculate_preview`, {
    template_id,
    activity_data,
    formula_id,
  })

export const updateActivity = (activity_id, data) =>
  $post(`/useractivities/${activity_id}`, data)

// 获得指定活动的详情，包括数据项，公式
export const getOneActivity = (activity_id) =>
  $get(`/useractivities/${activity_id}`)

/**
 * 报告相关
  "year": 0,
  "category": "string",
  "user_id": 0,
  "report_name": "string"
 */
export const addReport = (data) => $post(`/reports/add_report`, data)
/** 列出所有报告*/
export const getAllReports = () => $get(`/reports/`)
export const deleteActivity = (report_id, activity_id) =>
  $delete(`/reports/${report_id}/activities/${activity_id}`)
/**筛选活动 */
export const getActivivties = (report_id) =>
  $get(`/reports/${report_id}/details`)

/**
 * 公式相关
 */
export const getFormulas = () => $get(`/tools/all_formulas`)
export const getFactors = () => $get(`/tools/carbon_factor_options`)
export const getUnits = () => $get(`/tools/data_unit_options`)

export const getIndustry = () => $get(`/tools/industry_options`)

export const getFactorsList = (data) =>
  $get(`/emissionfactors/paginated-list`, data)
export const getFactorLibraries = (data) =>
  $get(`/emissionfactors/carbon-factor-libraries`, data)
export const downloadReport = (report_id) =>
  $get(`/reports/${report_id}/download_report`, '', 'blob')
export const getTemplateListChildren = (v) =>
  $get(`/activities/templates/list_children`, { category: v })

export const createFormula = (data) => $post(`/tools/formula`,data)
export const editFormula = (formula_id, data) =>
  $post(`/tools/formula_edit/${formula_id}`, data)
export const delFormula = (formula_id) =>
  $delete(`/tools/formula/${formula_id}`)
export const getOneFormula = (formula_id) =>
  $get(`/tools/formula_one/${formula_id}`)
export default {
  createActTemp,
  editActTemp,
  getOneActTemp,
  addTempDataItem,
  deleteTempDataItem,
  editTempDataItem,
  getTemplateAct,
  addActivity,
  updateActivity,
  deleteActivity,
  getOneActivity,
  getActivivties,
  addReport,
  getAllReports,
  getFormulas,
  getFactors,
  getUnits,
  getIndustry,
  calculatePreview,
  addDataItemsBatch,
  getFactorsList,
  getFactorLibraries,
  downloadReport,
  getTemplateListChildren,
  createFormula,
  editFormula,
  delFormula,
  getOneFormula,
}
