import GetData from "@/utils/request.js"

const {
  $get,
  $post
} = new GetData();

export const userLoginInfo = () => {
  return $post('/h5/account/userLoginInfo');
}


export default {
  userLoginInfo,
}
