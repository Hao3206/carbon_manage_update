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
  return $post(`/certification/`, data)
}

export const uploadCert = (formData) => {
  return $post(`/certification/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'

      // 同样注意，通常你不需要手动设置 'Content-Type': 'multipart/form-data'
      // 除非你的 API 抽象层需要这样做或者你需要指定特别的边界
    }
  });
};


export const getCertDetail = (cert_id) =>
  $get(`/certification/${cert_id}`)

export default {
  getCertInfo,
  getCertDetail,
  submitCert,
  uploadCert,
}



