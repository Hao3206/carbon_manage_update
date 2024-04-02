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
export const editPro = (product_id, data) => $post(`/carbon_footprint/product_info/${product_id}`, data)
export const getOnePro = (id) =>
  $get(`/carbon_footprint/product_info/${id}`, {
    id,
  })
export const getDataReport = (id) =>$get(`/carbon_footprint/product_footprints/${id}`)
export const delPro = (id) => $delete(`/carbon_footprint/product_info/${id}`)
export const getProSt = () => $get(`/options/product_status`)
export const getProTypes = () => $get(`/options/product_type`)
export const getDataSource = () => $get(`/options/data_source_list`)
export const getProcessList = (id) => $get(`/options/process/${id}`)
export const getFactorDataSource = () => $get(`/options/factor_source_list`)
export const getTraffics = () => $get(`/options/traffic_tools_list`)
export const getLife = (product_id) =>
  $get(`/lifecycle/lifecycle_modelings/${product_id}`)
export const addProcess = (data) => $post(`/lifecycle/process`, data)

export const editProcess = (process_id, data) =>
  $post(`/lifecycle/process/${process_id}`, data)
export const getOneProcess = (process_id) => $get(`/lifecycle/process/${process_id}`)
export const delProcess = (id) => $delete(`/lifecycle/process/${id}`)
export const createIo = (data) => $post(`/lifecycle/io`, data)
export const editIo = (id, data) => $post(`/lifecycle/io/update/${id}`, data)
export const deleIo = (id, data) => $delete(`/lifecycle/io/${id}`, data)
export const getOneIo = (io_id) => $get(`/lifecycle/io_info/${io_id}`)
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
  getLife,
  addProcess,
  editProcess,
  getOneProcess,
  delProcess,
  createIo,
  editIo,
  deleIo,
  getOneIo,
  getDataReport,
  editPro,
}
