import GetData from '@/utils/request.js'

const { $get, $post, $put, $delete } = new GetData()

export const getTradeInfo = () => $get(`/trade_data/trade_info`)

export const getHistoryData = (start_date, end_date) =>
  $get(`/trade_data/historical_data`, {
    start_date,
    end_date,
  })

export default {
  getTradeInfo,
  getHistoryData,
}
