//设置cookie
export function setCookie(cname, cvalue, exdays) {
  var d = new Date()
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000)
  var expires = 'expires=' + d.toUTCString()
  document.cookie = cname + '=' + cvalue + '; ' + expires
}
//获取cookie
export function getCookie(cname) {
  var name = cname + '='
  var ca = document.cookie.split(';')
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i]
    while (c.charAt(0) == ' ') c = c.substring(1)
    if (c.indexOf(name) != -1) return c.substring(name.length, c.length)
  }
  return ''
}
//清除cookie
export function clearCookie(name) {
  setCookie(name, '', -1)
}
// hh:mm:ss
export const secondsFormat = (value) => {
  let second = value,
    minute = 0,
    hour = 0
  if (second >= 60) {
    minute += Math.floor(second / 60)
    second = Math.floor(second % 60)
  } else {
    second = Math.floor(second)
  }

  if (minute >= 60) {
    hour += Math.floor(minute / 60)
    minute = minute % 60
  } else {
    minute = Math.floor(minute)
  }
  if (hour == 0) {
    return (
      (minute > 9 ? minute : '0' + minute) +
      ':' +
      (second > 9 ? second : '0' + second)
    )
  }
  return (value =
    (hour > 9 ? hour : '0' + hour) +
    ':' +
    (minute > 9 ? minute : '0' + minute) +
    ':' +
    (second > 9 ? second : '0' + second))
}
export const timeLong = (value) => {
  let h = value / 1000 / 60 / 60
  if (h < 100) {
    h = Math.ceil(h * 10) / 10
  } else {
    h = Math.ceil(h)
  }
  return h
}

//滚动条在Y轴上的滚动距离
export const getScrollTop = () => {
  let scrollTop = 0,
    bodyScrollTop = 0,
    documentScrollTop = 0
  if (document.body) {
    bodyScrollTop = document.body.scrollTop
  }
  if (document.documentElement) {
    documentScrollTop = document.documentElement.scrollTop
  }
  scrollTop =
    bodyScrollTop - documentScrollTop > 0 ? bodyScrollTop : documentScrollTop
  return scrollTop
}
//文档的总高度
export const getScrollHeight = () => {
  let scrollHeight = 0,
    bodyScrollHeight = 0,
    documentScrollHeight = 0
  if (document.body) {
    bodyScrollHeight = document.body.scrollHeight
  }
  if (document.documentElement) {
    documentScrollHeight = document.documentElement.scrollHeight
  }
  scrollHeight =
    bodyScrollHeight - documentScrollHeight > 0
      ? bodyScrollHeight
      : documentScrollHeight
  return scrollHeight
}

//浏览器视口的高度
export const getWindowHeight = () => {
  let windowHeight = 0
  if (document.compatMode === 'CSS1Compat') {
    windowHeight = document.documentElement.clientHeight
  } else {
    windowHeight = document.body.clientHeight
  }
  return windowHeight
}

export const getAppScrollHeight = () => {
  let scrollHeight = document.getElementById('app').scrollHeight
  return scrollHeight
}
export const getAppScrollTop = () => {
  let scrollTop = document.getElementById('app').scrollTop
  return scrollTop
}
// export const exportErrorStaffInfo = errorKey => $get(`/admin-tenant/emp/downEmpErrorData/${errorKey}`, '', 'blob')
export const downloadFile = (api, { data, filename }) => {
  api(data).then((res) => {
    var blob = res
    window.URL = window.URL || window.webkitURL
    var url = window.URL.createObjectURL(blob)
    // var reader = new FileReader();
    // reader.readAsDataURL(blob); // 转换为base64，可以直接放入a标签href
    // reader.onload = function (e) {
    //   a.href = e.target.result
    // }
    // 转换完成后创建a标签下载
    var a = document.createElement('a')
    a.download = filename + '.xls'
    a.href = url
    document.body.append(a)
    a.click()
    document.body.removeChild(a)
  })
}
