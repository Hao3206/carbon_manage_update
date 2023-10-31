import GetData from "@/utils/request.js"

const {
  $get,
  $post
} = new GetData();

export const userLoginInfo = (data) => {
  return $post('/users/login', data);
}

export const logout = () => {
  return $post('/users/logout', data);
 
}

export const getUserInfo = () =>{
  return $get(`/users/profile`)
}

export default {
  userLoginInfo,
  logout,
  getUserInfo,
}
