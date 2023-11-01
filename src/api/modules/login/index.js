import GetData from "@/utils/request.js"

const {
  $get,
  $post
} = new GetData();

export const userLoginInfo = () => {
  return $post('/users/login');
}


export default {
  userLoginInfo,
}
