/**
 * 用户信息
 */
const get = function () {
  let res = localStorage.getItem('USER_INFO')
  if (!res) {
    return JSON.parse(res)
  } else {
    return null
  }
}
const set = function (data) {
  localStorage.setItem('USER_INFO', JSON.stringify(data))
}

const remove = function () {
  localStorage.removeItem('USER_INFO')
}
const setToken = function (data) {
  localStorage.setItem('USER_TOKEN', data)
}

const setRole = function (data) {
  localStorage.setItem('USER_ROLE', data)
}

const getToken = function () {
  let res = localStorage.getItem('USER_TOKEN')
  if (res) {
    return res
  } else {
    return null
  }
}

const getRole = function () {
  let res = localStorage.getItem('USER_ROLE')
  if (res) {
    return res
  } else {
    return null
  }
}

const removeToken = function() {
  localStorage.removeItem('USER_TOKEN')
}

export default {
  get,
  set,
  remove,
  removeToken,
  setToken,
  getToken,
  setRole,
  getRole
}
