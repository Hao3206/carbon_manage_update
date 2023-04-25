/**
 * 用户信息
 */
const get = function () {
    let res = localStorage.getItem('USER_INFO');
    if (!res) return {};
    try {
      let p = JSON.parse(res);
      if (Object.prototype.toString.call(p) == '[object Object]') {
        return p;
      } else {
        return {}
      }
    } catch (e) {
      return {}
    }
  };
  const set = function (data) {
    localStorage.setItem('USER_INFO', JSON.stringify(data))
  };
  
  const remove = function () {
    localStorage.removeItem('USER_INFO');
  }
  
  const getAuth = function () {
    let info = get();
    if (info.tokenHead && info.token) {
      return info.tokenHead + ' ' + info.token;
    } else {
      return '';
    }
  }
  
  export default {
    get,
    set,
    remove,
    getAuth
  }