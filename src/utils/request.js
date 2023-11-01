import Axios from 'axios'
import { getCookie } from './common'
import constants from '@/utils/constants'
import urls from '@/config'
import auth from '@/utils/auth'

var url = urls[process.env.NODE_ENV]

var httpData = {
  timeout: 30000,
  // withCredentials: true,
}
httpData.baseURL = url
const http = Axios.create(httpData)
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTY5NzY5ODU2MSwianRpIjoiOTg3MzE1NDAtZjVmNy00MDU5LWJlMTktMTMzNDgyOWNiYzEyIiwidHlwZSI6ImFjY2VzcyIsInN1YiI6ImFkbWluIiwibmJmIjoxNjk3Njk4NTYxLCJleHAiOjE2OTc2OTk0NjF9.B7hHeR_A5gP2HOojzGK1N2U9l8IM0WUc5XrcABGtilc";

http.interceptors.request.use(
  (config) => {
    if (config.url != '/users/login') {
      // 需要后台添加允许的头
      config.headers.Authorization  ='Bearer ' + auth.getToken()
    }
    if (config.method.toLowerCase() === 'get' && config.data) {
      config.params = {
        ...config.data,
      }
    }
    // 过滤空格
    for (let p in config.params) {
      if (typeof config.params[p] == 'string') {
        config.params[p] = config.params[p].trim()
      }
    }
    for (let p in config.data) {
      if (typeof config.data[p] == 'string') {
        config.data[p] = config.data[p].trim()
      }
    }
    return config
  },
  (err) => {
    return Promise.reject(err)
  }
)
http.interceptors.response.use(
  (res) => {
    if (res.status === 200) {
      if (res.request.responseType != 'blob') {
        // if (code == 200) {
        // } else {
        // }
      }
      return res.data
    } else {
    }
  },
  (error) => {
    let errorInfo = {}
    if (error.response) {
      if (error.response.data) {
        let code = error.response.data.code
        errorInfo = error.response.data
        switch (code) {
          case 401: {
            if (process.env.NODE_ENV === 'development') {
              // alert("开发环境");
            } else if (process.env.NODE_ENV === 'test') {
              location.href =
                constants.hostname +
                '/login?reURL=' +
                encodeURIComponent(location.href)
            } else {
              location.href =
                constants.hostname +
                '/login?reURL=' +
                encodeURIComponent(location.href)
            }

            break
          }
          case 500: {
            // alert('错误500' + errorInfo.message)
            break
          }
          default:
            errorInfo.message = '请求失败'
        }
      }
    }
    return Promise.reject(errorInfo)
  }
)
class RequestMethod {
  constructor() {
    this.$get = this.$get.bind(this)
    this.$post = this.$post.bind(this)
    this.$put = this.$put.bind(this)
    this.$delete = this.$delete.bind(this)
    this.$upload = this.$upload.bind(this)
    this._method = this._method.bind(this)
  }

  /**
   * 整合请求方法
   * @param { String } url 接口路由
   * @param { Object } axios配置 请求参数
   */
  _method(url, options) {
    // 处理请求

    return new Promise((resolve, reject) => {
      http(url, options)
        .then((res) => {
          resolve(res)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  /**
   * get方法
   * @param { String } url 接口路由
   * @param { Object } data 请求参数
   */
  $get(url, data, responseType) {
    return this._method(url, {
      params: data,
      method: 'get',
      responseType: responseType || '',
    })
  }

  /**
   * post方法
   * @param { String } url 接口路由
   * @param { Object } data 请求参数
   */
  $post(url, data) {
    return this._method(url, {
      data: data,
      method: 'post',
      type: 'json',
    })
  }

  /**
   * put方法
   * @param { String } url 接口路由
   * @param { Object } data 请求参数
   */
  $put(url, data) {
    return this._method(url, {
      data: data,
      method: 'put',
      type: 'json',
    })
  }

  /**
   * delete方法
   * @param { String } url 接口路由
   * @param { Object } data 请求参数
   */
  $delete(url, data) {
    return this._method(url, {
      params: data,
      method: 'delete',
    })
  }

  /**
   * 上传方法
   * @param { String } url 接口路由
   * @param { Object } data 请求参数
   */
  $upload(url, data) {
    return this._method(url, {
      body: data,
      method: 'post',
      type: 'formData',
    })
  }
}
export default RequestMethod

// export default http;
