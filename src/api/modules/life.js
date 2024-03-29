import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()
export const getProducts = ({
  page = 1,
  pageSize = 15,
  name = '',
  status = null,
}) =>
  $get(`/carbon_footprint/product_info`, {
    page,
    name,
    status,
  })
export const createPro = (data) => $post(`/carbon_footprint/product_info`, data)
export const getOnePro = (id) =>
  $get(`/carbon_footprint/product_info/${id}`, {
    id,
  })
export const delPro = (id) => $delete(`/carbon_footprint/product_info/${id}`)
export const getProSt = () => $get(`/options/product_status`)
export const getProTypes = () => $get(`/options/product_type`)
export const getDataSource = () => $get(`/options/data_source_list`)
export const getProcessList = () => $get(`/options/process_list`)
export const getFactorDataSource = () => $get(`/options/factor_source_list`)
export const getTraffics = () => $get(`/options/traffic_tools_list`)
export default {
  getProducts,
  createPro,
  getOnePro,
  delPro,
  getProSt,
  getProTypes,
  getDataSource,
  getProcessList,
  getFactorDataSource,
  getTraffics,
}
