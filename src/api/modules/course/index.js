
import GetData from "@/utils/request.js"

const {
  $get,
  $post
} = new GetData();

export const getUserSignUpList = (data) => {
  return $get(`/h5/goods/getUserSignUpList`, data);
}
//领取线下课报名票券
export const updateSignUpBysender = (data) => {
  return $post(`/h5/order/updateSignUpBysender`, data);
}
export default {
  getUserSignUpList,
  updateSignUpBysender,
}