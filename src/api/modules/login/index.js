import GetData from "@/utils/request.js"

const {
  $get,
  $post
} = new GetData();

export const userLoginInfo = (data) => {
  return $post('/users/login', data);
}

export const logout = () => {
  return $post('/users/logout');
 
}

export const getUserInfo = () =>{
  return $get(`/users/profile`)
}

export const register = (data) => {
  return $post(`/users/register`,data)
}

export const apllyUse = (data) => {
  return $post(`/users/apply`,data)
}

export default {
  userLoginInfo,
  logout,
  getUserInfo,
  register,
  apllyUse,
}
