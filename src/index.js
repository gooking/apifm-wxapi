/* eslint-disable */
// 小程序开发api接口工具包，https://github.com/gooking/wxapi
var API_BASE_URL = 'https://api.it120.cc'
var COMMON_BASE_URL = 'https://common.apifm.com/'
var CMS_BASE_URL = 'https://cms.apifm.com/'
var subDomain = '-'
var merchantId = '0'

let request = (url, needSubDomain, method, data) => {
  let _url = API_BASE_URL + (needSubDomain ? '/' + subDomain : '') + url
  if (url.indexOf("http") == 0 ) {
    _url = url
  }
  const header = {
    'Content-Type': 'application/x-www-form-urlencoded'
  }
  return new Promise((resolve, reject) => {
    wx.request({
      url: _url,
      method: method,
      data: data,
      header,
      success(request) {
        resolve(request.data)
      },
      fail(error) {
        reject(error)
      },
      complete(aaa) {
        // 加载完成
      }
    })
  })
}

/**
 * 小程序的promise没有finally方法，自己扩展下
 */
// Promise.prototype.finally = function (callback) {
//   var Promise = this.constructor;
//   return this.then(
//     function (value) {
//       Promise.resolve(callback()).then(
//         function () {
//           return value;
//         }
//       );
//     },
//     function (reason) {
//       Promise.resolve(callback()).then(
//         function () {
//           throw reason;
//         }
//       );
//     }
//   );
// }

module.exports = {
  init2: (a, b) => {
    API_BASE_URL = a
    subDomain = b
  },
  init: (b) => {
    subDomain = b
  },
  setMerchantId: (mchid) => {
    merchantId = mchid
  },
  init3: ({
    apiBaseUrl = API_BASE_URL,
    subDomain: subD,
    request: req,
  }) => {
    // 某些需求需要定制化 request，需要保证传入自定义 reuqest 与默认 request 参数一致
    if (req) {
      request = req
    }
    API_BASE_URL = apiBaseUrl
    subDomain = subD
  },
  request,
  queryMobileLocation: (mobile = '') => {
    return request('/common/mobile-segment/location', false, 'get', { mobile })
  },
  nextMobileSegment: (data) => {
    return request('/common/mobile-segment/next', false, 'post', data)
  },
  queryMobileLocationV2: (mobile = '') => {
    return request(COMMON_BASE_URL + subDomain + '/common/mobile-segment/location', false, 'get', { mobile })
  },
  nextMobileSegmentV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/common/mobile-segment/next', false, 'post', data)
  },
  gpsDistance: (data) => {
    return request('/common/map/qq/distance', false, 'post', data)
  },
  commonIP: (ip) => {
    return request('/common/ip', false, 'get', { ip })
  },
  commonIPV2: (ip = '') => {
    return request(COMMON_BASE_URL + subDomain + '/common/ip', false, 'get', { ip })
  },
  commonIPV3: (ip = '') => {
    return request(COMMON_BASE_URL + subDomain + '/common/ip/v2', false, 'get', { ip })
  },
  forexRate: (fromCode, toCode) => {
    return request(COMMON_BASE_URL + subDomain + '/forex/rate', false, 'get', { fromCode, toCode })
  },
  queryConfigValue: (key) => {
    return request(COMMON_BASE_URL + subDomain + '/config/value', false, 'get', { key })
  },
  queryConfigBatch: (keys) => {
    return request(COMMON_BASE_URL + subDomain + '/config/values', false, 'get', { keys })
  },
  scoreRules: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/send/rule', false, 'post', data)
  },
  scoreSignRules: () => {
    return request(COMMON_BASE_URL + subDomain + '/score/sign/rules', false, 'get', {})
  },
  scoreSign: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/score/sign', false, 'post', {
      token
    })
  },
  scoreSignLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/sign/logs', false, 'post', data)
  },
  scoreTodaySignedInfo: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/score/today-signed', false, 'get', {
      token
    })
  },
  scoreExchange: (token, number) => {
    return request(COMMON_BASE_URL + subDomain + '/score/exchange', false, 'post', {
      number,
      token
    })
  },
  scoreExchangeCash: (token, deductionScore) => {
    return request(COMMON_BASE_URL + subDomain + '/score/exchange/cash', false, 'post', {
      deductionScore,
      token
    })
  },
  scoreLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/logs', false, 'post', data)
  },
  scoreDynamics: () => {
    return request(COMMON_BASE_URL + subDomain + '/score/dynamics', false, 'get')
  },
  shareGroupGetScore: (code, referrer, encryptedData, iv) => {
    return request(COMMON_BASE_URL + subDomain + '/score/share/wxa/group', false, 'post', {
      code,
      referrer,
      encryptedData,
      iv
    })
  },
  scoreDeductionRules: (type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/score/deduction/rules', false, 'get', { type })
  },
  scoreDailyFixedNum: token => {
    return request(COMMON_BASE_URL + subDomain + '/score/dailyFixedNum', false, 'post', { token })
  },
  scoreRank: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/rank', false, 'get', data)
  },
  scoreRankBydate: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/rankBydate', false, 'get', data)
  },
  scoreMyStatistics: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/myStatistics', false, 'get', data)
  },
  expireScorestatistics: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/score/expireScorestatistics', false, 'post', data)
  },
  scoreTaskList: token => {
    return request(COMMON_BASE_URL + subDomain + '/score/taskList', false, 'get', { token })
  },
  scoreTaskSuccess: (token, type) => {
    return request(COMMON_BASE_URL + subDomain + '/score/taskSuccess', false, 'post', { token, type })
  },
  kanjiaSet: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/set/v2', false, 'get', { goodsId })
  },
  kanjiaJoin: (token, kjid) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/join', false, 'post', {
      kjid,
      token
    })
  },
  kanjiaDetail: (kjid, joiner) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/info', false, 'get', {
      kjid,
      joiner
    })
  },
  kanjiaHelp: (token, kjid, joiner, remark = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/help', false, 'post', {
      kjid,
      joinerUser: joiner,
      token,
      remark
    })
  },
  kanjiaClear: (token, kjid) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/clear', false, 'post', {
      kjid,
      token
    })
  },
  kanjiaMyJoinInfo: (token, kjid) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/my', false, 'get', {
      kjid,
      token
    })
  },
  kanjiaHelpDetail: (token, kjid, joiner) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/myHelp', false, 'get', {
      kjid,
      joinerUser: joiner,
      token
    })
  },
  checkToken: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/check-token', false, 'get', {
      token
    })
  },
  checkReferrer: (referrer) => {
    return request('/user/check-referrer', true, 'get', {
      referrer
    })
  },
  addTempleMsgFormid: (token, type, formId) => {
    return request('/template-msg/wxa/formId', true, 'post', {
      token, type, formId
    })
  },
  sendTempleMsg: (data) => {
    return request('/template-msg/put', true, 'post', data)
  },
  payVariableUrl: (url, data) => {
    return request(url, true, 'post', data)
  },
  wxpay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/wxapp', false, 'post', data)
  },
  wxpayH5: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/h5', false, 'post', data);
  },
  wxpayJsapi: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/jsapi', false, 'post', data)
  },
  wxpayQrcode: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/qrcode', false, 'post', data);
  },
  wxpayCode: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/paymentCode', false, 'post', data)
  },
  wxpayApp: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/app', false, 'post', data);
  },
  wxpayRequestMerchantTransfer: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/requestMerchantTransfer', false, 'get', data);
  },
  wxpayFOMO: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/wxapp', false, 'post', data)
  },
  payNow: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/payNow', false, 'post', data)
  },
  fomoCheckout: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/checkout', false, 'post', data)
  },
  wxpayFWS: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wxfws/wxapp', false, 'post', data)
  },
  ttpay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/tt/microapp', false, 'post', data)
  },
  ttEcpay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/tt/ecpay', false, 'post', data)
  },
  payQuery: (token, outTradeId) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/query', false, 'get', { token, outTradeId })
  },
  wxpaySaobei: (data) => {
    return request('/pay/lcsw/wxapp', true, 'post', data)
  },
  wxpayWepayez: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wepayez/wxapp', false, 'post', data)
  },
  wxpayxpert: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/payxpert/wxapp', false, 'post', data)
  },
  wxpayIPaynow: (data) => {
    return request('/pay/ipaynow/wxapp', true, 'post', data)
  },
  ccvvPayWxapp: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/ccvv/wxapp', false, 'post', data)
  },
  wxpayAirwallex: (data) => {
    return request('/pay/airwallex/wxapp', true, 'post', data)
  },
  wxSphGetpaymentparams: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/wxsph/getpaymentparams', false, 'post', { token, orderId })
  },
  paypalCheckout: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/paypal/checkout', false, 'post', data)
  },
  alipay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/semiAutomatic/payurl', false, 'post', data)
  },
  alipayMP: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/mp', false, 'post', data)
  },
  alipayAPP: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/app', false, 'post', data)
  },
  alipayQrcode: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/qrcode', false, 'post', data)
  },
  alipayQrcode2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/paymentCode', false, 'post', data)
  },
  alipayH5: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/h5', false, 'post', data)
  },
  alipayPC: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/pc', false, 'post', data)
  },
  kasipayH5: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/kasipay/h5', false, 'post', data)
  },
  hmpayJsapi: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/pay/sandpay/hmpay/jsapi', false, 'post', data)
  },
  login_wx: (code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login', false, 'post', {
      code,
      type: 2
    })
  },
  loginWxV2: (code, appid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/v2', false, 'post', {
      code,
      appid
    })
  },
  login_tt: (code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/login', false, 'post', {
      code
    })
  },
  login_q: (code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/q/login', false, 'post', {
      code,
      type: 2
    })
  },
  loginWxaMobile: (code, encryptedData, iv) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile', false, 'post', {
      code,
      encryptedData,
      iv
    })
  },
  loginWxaMobileV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile', false, 'post', data)
  },
  loginWxaMobileV3: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile/v2', false, 'post', data)
  },
  fetchWxaMobile: (code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/getMobile', false, 'get', { code })
  },
  login_username: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/username/login', false, 'post', data)
  },
  bindUsername: (token, username, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/username/bindUsername', false, 'post', {
      token, username, pwd
    })
  },
  login_mobile: (mobile, pwd, deviceId = '', deviceName = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/login', false, 'post', {
      mobile, pwd, deviceId, deviceName
    })
  },
  loginMobileV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/login', false, 'post', data)
  },
  loginMobileSmsCode: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/loginMobile', false, 'post', data)
  },
  resetPwdUseMobileCode: (mobile, pwd, code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/reset-pwd', false, 'post', {
      mobile, pwd, code
    })
  },
  resetPwdUseEmailCode: (email, pwd, code) => {
    return request(COMMON_BASE_URL + subDomain + '/user/email/reset-pwd', false, 'post', {
      email, pwd, code
    })
  },
  wxmpAuth: data => {
    return request('/user/wxmp/auth', true, 'post', data)
  },
  wxmpLogin: data => {
    return request('/user/wxmp/login', true, 'post', data)
  },
  register_complex: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/register/complex', false, 'post', data)
  },
  register_tt: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/register', false, 'post', data)
  },
  registerQ: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/q/register', false, 'post', data)
  },
  qqAuthorize: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/q/authorize', false, 'post', data)
  },
  qqQrcode: (content) => {
    return request(COMMON_BASE_URL + subDomain + '/user/q/qrcode', false, 'post', { content })
  },
  register_simple: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/register/simple', false, 'post', data)
  },
  authorize: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/authorize', false, 'post', data)
  },
  ttAuthorize: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/authorize', false, 'post', data)
  },
  register_username: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/username/register', false, 'post', data)
  },
  register_mobile: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/register', false, 'post', data)
  },
  bannerTypes: () => {
    return request(COMMON_BASE_URL + subDomain + '/banner/types', false, 'get')
  },
  banners: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/banner/list', false, 'get', data)
  },
  goodsCategory: () => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/all', false, 'get')
  },
  goodsCategoryV2: (shopId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/all', false, 'get', { shopId })
  },
  goodsCategoryDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/info', false, 'get', { id })
  },
  goodsCategoryDetailV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/info', false, 'get', data)
  },
  goods: (data) => {
    if (!data) {
      data = {}
    }
    const shopIds = wx.getStorageSync('shopIds')
    if (shopIds) {
      data.shopId = shopIds
    }
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/list', false, 'post', data)
  },
  goodsv2: (data) => {
    if (!data) {
      data = {}
    }
    const shopIds = wx.getStorageSync('shopIds')
    if (shopIds) {
      data.shopId = shopIds
    }
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/list/v2', false, 'post', data)
  },
  goodsDetail: (id, token = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/detail', false, 'get', {
      id, token
    })
  },
  goodsDetailV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/detail', false, 'get', data)
  },
  goodsLimitations: (goodsId, priceId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/limitation', false, 'get', {
      goodsId, priceId
    })
  },
  goodsLimitationsV2: (goodsId, propertyChildIds = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/limitation', false, 'get', {
      goodsId, propertyChildIds
    })
  },
  goodsAddition: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/goodsAddition', false, 'get', {
      goodsId
    })
  },
  goodsShopStores: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/goodsShopStores', false, 'get', {
      goodsId
    })
  },
  goodsVideoEpisodesList: (goodsId, token = '') => {
    return request(COMMON_BASE_URL + subDomain + '/goodsVideoEpisodes/list', false, 'get', {
      goodsId, token
    })
  },
  goodsVideoEpisodesBuy: (goodsId, number, token) => {
    return request(COMMON_BASE_URL + subDomain + '/goodsVideoEpisodes/buy', false, 'post', {
      goodsId, number, token
    })
  },
  goodsStatistics: data => {
    return request('/shop/goods/statistics/days', true, 'post', data)
  },
  goodsUseless: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/useful', false, 'post', data)
  },
  pushNewGoods: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/putOrUpdate', false, 'post', data)
  },
  mygoods: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/mygoods', false, 'post', data)
  },
  deleteMyGoods: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/del', false, 'post', { token, id })
  },
  goodsPrice: (goodsId, propertyChildIds) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price', false, 'post', {
      goodsId, propertyChildIds
    })
  },
  goodsPriceV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price', false, 'post', data)
  },
  goodsPriceDaily: (goodsId, priceId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price/day', false, 'get', {
      goodsId, priceId
    })
  },
  goodsPriceFreight: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price/freight', false, 'get', data)
  },
  goodsPriceMultilevels: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/priceMultilevels', false, 'get', data)
  },
  goodsRebate: (token, goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/rebate/v2', false, 'get', {
      token, goodsId
    })
  },
  goodsReputation: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/reputation', false, 'post', data)
  },
  goodsReputationV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/reputation/v2', false, 'post', data)
  },
  myBuyGoodsHis: (data) => {
    return request('/shop/goods/his/list', true, 'post', data)
  },
  myBuyGoodsHisDelete: (token, id = '', goodsId = '') => {
    return request('/shop/goods/his/delete', true, 'post', {
      token, id, goodsId
    })
  },
  myBuyGoodsHisV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/his/list', false, 'post', data)
  },
  myBuyGoodsHisDeleteV2: (token, id = '', goodsId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/his/delete', false, 'post', {
      token, id, goodsId
    })
  },
  goodsFavList: data => {
    return request('/shop/goods/fav/list', true, 'post', data)
  },
  goodsFavListV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/list/v2', false, 'post', data)
  },
  goodsFavPut: (token, goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/add', false, 'post', {
      token, goodsId
    })
  },
  goodsFavAdd: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/add', false, 'post', data)
  },
  goodsFavCheck: (token, goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/check', false, 'get', {
      token, goodsId
    })
  },
  goodsFavCheckV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/check', false, 'get', data)
  },
  goodsFavDelete: (token, id = '', goodsId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/delete', false, 'post', {
      token, id, goodsId
    })
  },
  goodsFavDeleteV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/delete', false, 'post', data)
  },
  goodsSeckillGrab: (token, goodsId, seconds) => {
    return request(COMMON_BASE_URL + subDomain + '/goods/seckill/grab', false, 'post', { token, goodsId, seconds })
  },
  coupons: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/coupons', false, 'get', data)
  },
  couponDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/detail', false, 'get', {
      id
    })
  },
  couponStatistics: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/statistics', false, 'get', { token});
  },
  myCoupons: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/my', false, 'get', data)
  },
  mergeCouponsRules: () => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/merge/list', false, 'get')
  },
  mergeCoupons: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/merge', false, 'post', data)
  },
  fetchCoupons: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/fetch', false, 'post', data)
  },
  sendCoupons: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/send', false, 'post', data)
  },
  exchangeCoupons: (token, number, pwd, extJsonStr = '') => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/exchange', false, 'post', {
      token, number, pwd, extJsonStr
    })
  },
  couponsShareOpen: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/open', false, 'post', { token, id })
  },
  couponsShareClose: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/close', false, 'post', { token, id })
  },
  couponsShareFetch: (token, id, shareToken) => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/fetch', false, 'post', { token, id, shareToken })
  },
  couponsHX: data => {
    return request(COMMON_BASE_URL + subDomain + '/discounts/hx', false, 'post', data)
  },
  noticeList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/notice/list', false, 'post', data)
  },
  noticeLastOne: (type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/notice/last-one', false, 'get', {
      type
    })
  },
  noticeDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/notice/detail', false, 'get', {
      id
    })
  },
  addAddress: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/add', false, 'post', data)
  },
  updateAddress: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/update', false, 'post', data)
  },
  deleteAddress: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/delete', false, 'post', {
      id,
      token
    })
  },
  queryAddress: (token) => {
    return request('/user/shipping-address/list', true, 'get', {
      token
    })
  },
  queryAddressV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/list/v2', false, 'post', data)
  },
  defaultAddress: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/default/v2', false, 'get', {
      token
    })
  },
  addressDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/detail/v2', false, 'get', {
      id,
      token
    })
  },
  pingtuanSet: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/set', false, 'get', {
      goodsId
    })
  },
  pingtuanSets: (goodsIdArray) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/sets', false, 'get', {
      goodsId: goodsIdArray.join()
    })
  },
  goodsDefaultPingtuan: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/default', false, 'get', {
      goodsId
    });
  },
  pingtuanMultilevel: (goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/pingtuanMultilevel', true, 'get', {
      goodsId
    });
  },
  pingtuanOpen: (token, goodsId, extJsonStr = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/open', false, 'post', {
      goodsId,
      token,
      extJsonStr
    })
  },
  pingtuanTuanInfo: (tuanId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/tuanInfo', false, 'get', {
      tuanId
    });
  },
  pingtuanList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/list/v2', false, 'post', data)
  },
  pingtuanJoinUsers: (tuanId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/joiner', false, 'get', { tuanId })
  },
  pingtuanMyJoined: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/my-join-list', false, 'post', data)
  },
  friendlyPartnerList: (type = '') => {
    return request('/friendly-partner/list', true, 'post', {
      type
    })
  },
  friendlyPartnerListV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/friendly-partner/list', false, 'post', data)
  },
  friendList: (data) => {
    return request('/user/friend/list', true, 'post', data)
  },
  addFriend: (token, uid) => {
    return request('/user/friend/add', true, 'post', { token, uid })
  },
  deleteFriend: (token, uid) => {
    return request('/user/friend/delete', true, 'post', { token, uid })
  },
  friendUserDetail: (token, uid) => {
    return request('/user/friend/detail', true, 'get', { token, uid })
  },
  userImList: data => {
    return request(COMMON_BASE_URL + subDomain + '/userIm/list', false, 'post', data)
  },
  userImSendmessage: (token, uid, content) => {
    return request(COMMON_BASE_URL + subDomain + '/userIm/sendmessage', false, 'post', { token, uid, content })
  },
  userImEmpty: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/userIm/empty', false, 'post', { token, uid })
  },
  videoDetail: (videoId) => {
    return request(COMMON_BASE_URL + subDomain + '/media/video/detail', false, 'get', {
      videoId
    })
  },
  bindMobileWxa: (token, encryptedData, iv, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile', false, 'post', {
      token, encryptedData, iv, pwd
    })
  },
  bindMobileWxapp: (token, code, encryptedData, iv, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile', false, 'post', {
      token, code, encryptedData, iv, pwd
    })
  },
  bindMobileWxappV2: (token, code, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile/v2', false, 'post', {
      token, code, pwd
    })
  },
  bindMobileTta: (token, encryptedData, iv, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/bindMobile', false, 'post', {
      token, encryptedData, iv, pwd
    })
  },
  bindMobileSms: (token, mobile, code, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/m/bind-mobile', false, 'post', {
      token, mobile, code, pwd
    })
  },
  userDetail: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/detail', false, 'get', {
      token
    })
  },
  randomNick: (len = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/randomNick', false, 'get', {
      len
    })
  },
  userDetailSpreadUser: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/detail/spreadUser', false, 'get', {
      token, uid
    })
  },
  userWxinfo: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxinfo', false, 'get', {
      token
    })
  },
  userAliappInfo: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliappInfo', false, 'get', {
      token
    })
  },
  userAmount: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/amount', false, 'get', {
      token
    })
  },
  userAmountV2: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/amount', false, 'get', {
      token
    })
  },
  orderCreate: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/create', false, 'post', data)
  },
  orderList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/list', false, 'post', data)
  },
  orderDetail: (token, id, hxNumber = '', peisongOrderId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/order/detail', false, 'get', {
      id,
      token,
      hxNumber,
      peisongOrderId
    })
  },
  orderMtLocation: id => {
    return request(COMMON_BASE_URL + subDomain + '/order/mtlocation', false, 'get', {
      id
    })
  },
  orderDelivery: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/delivery', false, 'post', {
      orderId,
      token
    })
  },
  orderReputation: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation', false, 'post', data)
  },
  orderReputationList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/listReputation', false, 'post', data)
  },
  orderReputationDelete: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation/delete', false, 'post', data)
  },
  orderReputationModify: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation/modify', false, 'post', data)
  },
  orderClose: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/close', false, 'post', {
      orderId,
      token
    })
  },
  orderCloseV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/close', false, 'post', data)
  },
  orderDelete: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/delete', false, 'post', {
      orderId,
      token
    })
  },
  orderPay: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/pay', false, 'post', {
      orderId,
      token
    })
  },
  orderPayV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/pay', false, 'post', data)
  },
  jdjlOrderPay: (token, _token, couponId = '') => {
    return request('/jdjl/payOrder', true, 'post', {
      _token,
      token,
      couponId
    })
  },
  orderHX: (hxNumber) => {
    return request(COMMON_BASE_URL + subDomain + '/order/hx', false, 'post', {
      hxNumber
    })
  },
  orderHXV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/hx', false, 'post', data)
  },
  orderHXV3: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/hx/v2', false, 'post', data)
  },
  orderSet: () => {
    return request(COMMON_BASE_URL + subDomain + '/order/set', false, 'get')
  },
  orderRefunds: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/refund', false, 'get', {
      token,
      orderId
    })
  },
  withDrawApply: (token, money) => {
    return request('/user/withDraw/apply', true, 'post', {
      money,
      token
    })
  },
  withDrawApplyV2: data => {
    return request('/user/withDraw/apply', true, 'post', data)
  },
  withDrawDetail: (token, id) => {
    return request('/user/withDraw/detail', true, 'get', {
      token,
      id
    })
  },
  withDrawLogs: (data) => {
    return request('/user/withDraw/list', true, 'post', data)
  },
  withDrawSetting: () => {
    return request('/user/withDraw/setting', true, 'get')
  },
  withDrawApplyV3: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/apply', true, 'post', data)
  },
  withDrawDetailV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/detail', true, 'get', data)
  },
  withDrawLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/list', true, 'post', data)
  },
  withDrawSettingV2: () => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/setting', true, 'get')
  },
  wxpayRequestMerchantTransferV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/requestMerchantTransfer', true, 'get', data);
  },
  province: () => {
    return request('/common/region/v2/province', false, 'get')
  },
  city: () => {
    return request('/common/region/v2/city', false, 'get')
  },
  districts: () => {
    return request('/common/region/v2/districts', false, 'get')
  },
  streets: () => {
    return request('/common/region/v2/streets', false, 'get')
  },
  nextRegion: (pid) => {
    return request('/common/region/v2/child', false, 'get', {
      pid
    })
  },
  regionInfo: (id) => {
    return request('/common/region/v2/info', false, 'get', {
      id
    })
  },
  regionInfoBatch: (ids) => {
    return request('/common/region/v2/infoBatch', false, 'get', {
      ids
    })
  },
  regionSearch: data => {
    return request('/common/region/v2/search', false, 'post', data)
  },
  provinceV2: () => {
    return request(COMMON_BASE_URL + subDomain + '/region/province', false, 'get')
  },
  cityV2: () => {
    return request(COMMON_BASE_URL + subDomain + '/region/city', false, 'get')
  },
  districtsV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/region/districts', false, 'post', data)
  },
  streetsV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/region/streets', false, 'post', data)
  },
  nextRegionV2: pid => {
    return request(COMMON_BASE_URL + subDomain + '/region/child', false, 'get', { pid })
  },
  regionInfoV2: id => {
    return request(COMMON_BASE_URL + subDomain + '/region/info', false, 'get', { id })
  },
  regionInfoBatchV2: ids => {
    return request(COMMON_BASE_URL + subDomain + '/region/infoBatch', false, 'get', { ids })
  },
  regionSearchV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/region/search', false, 'post', data)
  },
  regionAnalysis: address => {
    return request(COMMON_BASE_URL + subDomain + '/region/analysis', false, 'post', { address })
  },
  cashLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog', false, 'post', data)
  },
  cashLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog/v2', false, 'post', data)
  },
  cashLogsV3: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog/v2', false, 'post', data)
  },
  statisticsComingOut: (data) => {
    return request('/user/statisticsComingOut', true, 'post', data)
  },
  statisticsComingOutV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/statisticsComingOut', false, 'post', data)
  },
  payLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/payLogs', false, 'post', data)
  },
  rechargeSendRules: () => {
    return request(COMMON_BASE_URL + subDomain + '/user/recharge/send/rule', false, 'get')
  },
  payBillDiscounts: () => {
    return request(COMMON_BASE_URL + subDomain + '/payBill/discounts', false, 'get')
  },
  payBill: (token, money, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/payBill/pay', false, 'post', { token, money, pwd })
  },
  payBillV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/payBill/pay', false, 'post', data)
  },
  vipLevel: () => {
    return request('/config/vipLevel', true, 'get')
  },
  fxApply: (token, name, mobile) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply', false, 'post', { token, name, mobile })
  },
  fxApplyV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/v2', false, 'post', data)
  },
  fxSetting: () => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/setting', false, 'get')
  },
  fxBuy: token => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/buy', false, 'post', { token })
  },
  fxApplyProgress: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/progress', false, 'get', { token })
  },
  fxApplyProgressV2: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/progress/v2', false, 'get', { token: token });
  },
  fxMembers: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/members', false, 'post', data)
  },
  fxCommisionLog: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/commision/log', false, 'post', data)
  },
  fxCommisionFreezeAmount: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/commission/freeze', false, 'get', { token })
  },
  fxSaleroomRankTotal: (page, pageSize) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/total', false, 'get', {
      page, pageSize
    })
  },
  fxSaleroomRankTotalTeam: (page, pageSize) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/team/total', false, 'get', {
      page, pageSize
    })
  },
  fxSaleroomRankDaily: (page, pageSize, day) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/daily', false, 'get', {
      page, pageSize, day
    })
  },
  fxStatisticsDays: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/statistics/days', false, 'get', data)
  },
  fxUpgrade: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/upgrade', false, 'post', { token })
  },
  fxMembersStatistics: token => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/members/statistics', false, 'get', { token })
  },
  fxMyCommisionStatistics: (token, days) => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/my/commision', false, 'get', { token, days })
  },
  fxGoods: data => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/goods', false, 'post', data)
  },
  fxTeamReport: data => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/team/report', false, 'post', data)
  },
  fxCities: token => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/city/list', false, 'get', { token })
  },
  fxCityReport: data => {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/city/report', false, 'post', data)
  },
  goodsSellNumberStatistics: (page, pageSize, goodsId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/site/goods/statistics', false, 'get', {
      page, pageSize, goodsId
    })
  },
  wxaQrcode: (data) => {
    return request('https://oss.apifm.com/' + subDomain + '/qrcode/wxa/unlimit', true, 'post', data)
  },
  ttaQrcode: (paramsJson, expireHours) => {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/qrcode', false, 'post', {
      content: JSON.stringify(paramsJson),
      expireHours
    })
  },
  commonQrcode: (data) => {
    return request('https://oss.apifm.com/' + subDomain + '/qrcode/content', true, 'post', data)
  },
  uploadFile: (token, tempFilePath, expireHours = '') => {
    const uploadUrl = API_BASE_URL + '/' + subDomain + '/dfs/upload/file'
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: uploadUrl,
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          'token': token,
          expireHours
        },
        success(res) {
          resolve(JSON.parse(res.data))
        },
        fail(error) {
          reject(error)
        },
        complete(aaa) {
          // 加载完成
        }
      })
    })
  },
  uploadFileV2: (token, tempFilePath, expireHours = '') => {
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: 'https://oss.apifm.com/upload2',
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          token,
          subDomain,
          expireHours
        },
        success(res) {
          resolve(JSON.parse(res.data))
        },
        fail(error) {
          reject(error)
        },
        complete(aaa) {
          // 加载完成
        }
      })
    })
  },
  uploadFileV22: (token, tempFilePath, expireHours = '') => {
    return new Promise((resolve, reject) => {
      tt.uploadFile({
        url: 'https://dfs.apifm.com/upload2',
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          token,
          subDomain,
          expireHours
        },
        success(res) {
          resolve(JSON.parse(res.data))
        },
        fail(error) {
          reject(error)
        },
        complete(aaa) {
          // 加载完成
        }
      })
    })
  },
  uploadFileV3: (data) => {
    let uploadUrl = 'https://oss.apifm.com/upload2'
    if (data.apiUrl) {
      uploadUrl = data.apiUrl
    }
    delete data.apiUrl
    const tempFilePath = data.tempFilePath
    delete data.tempFilePath
    data.subDomain = subDomain
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: uploadUrl,
        filePath: tempFilePath,
        name: 'upfile',
        formData: data,
        success(res) {
          resolve(JSON.parse(res.data))
        },
        fail(error) {
          reject(error)
        },
        complete(aaa) {
          // 加载完成
        }
      })
    })
  },
  uploadFileFromUrl: (remoteFileUrl = '', ext = '') => {
    return request('/dfs/upload/url', true, 'post', { remoteFileUrl, ext })
  },
  uploadFileFromUrlV2: data => {
    const _data = Object.assign(data, { subDomain })
    return request('https://oss.apifm.com/uploadByUrl', false, 'post', _data)
  },
  uploadFileFromUrlV22: data => {
    const _data = Object.assign(data, { subDomain })
    return request('https://dfs.apifm.com/uploadByUrl', false, 'post', _data)
  },
  uploadFileList: (path = '') => {
    return request('/dfs/upload/list', true, 'post', { path })
  },
  uploadFileListV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/dfs/upload/list/v2', false, 'post', data)
  },
  galleryList: data => {
    return request(COMMON_BASE_URL + subDomain + '/dfs/gallery', false, 'post', data)
  },
  refundApply: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/apply', false, 'post', data)
  },
  refundApplyDetail: (token, orderId, orderGoodsId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/info', false, 'get', {
      token,
      orderId,
      orderGoodsId
    })
  },
  refundApplyCancel: (token, orderId, orderGoodsId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/cancel', false, 'post', {
      token,
      orderId,
      orderGoodsId
    })
  },
  refundApplySetBackLogistics: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/setBackLogistics', false, 'post', data)
  },
  cmsCategories: () => {
    return request(COMMON_BASE_URL + subDomain + '/cms/category/list', false, 'get', {})
  },
  cmsCategoryDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/cms/category/info', false, 'get', { id })
  },
  cmsArticles: (data) => {
    return request('/cms/news/list', true, 'post', data)
  },
  cmsArticlesV2: (data) => {
    return request('/cms/news/list/v2', true, 'post', data)
  },
  cmsArticlesV3: (data) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/list/v2', true, 'post', data)
  },
  cmsArticleUsefulLogs: (data) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/useful/logs', false, 'post', data)
  },
  cmsArticleDetail: (id) => {
    return request('/cms/news/detail', true, 'get', { id })
  },
  cmsArticleDetailV2: (id, token = '') => {
    return request('/cms/news/detail/v2', true, 'get', { id, token })
  },
  cmsArticleDetailV3: data => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/detail/v2', true, 'get', data)
  },
  cmsArticlePreNext: (id) => {
    return request('/cms/news/preNext', true, 'get', { id })
  },
  cmsArticlePreNextV2: (id) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/preNext', true, 'get', { id })
  },
  cmsArticleCreate: (data) => {
    return request('/cms/news/put', true, 'post', data)
  },
  cmsArticleCreateV2: (data) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/put', true, 'post', data)
  },
  cmsArticleDelete: (token, id) => {
    return request('/cms/news/del', true, 'post', { token, id })
  },
  cmsArticleDeleteV2: (token, id) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/del', true, 'post', { token, id })
  },
  cmsArticleUseless: (data) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/useful', false, 'post', data)
  },
  cmsArticleModifyExtNumber: (data) => {
    return request('/cms/news/modifyExtNumber', true, 'post', data)
  },
  cmsArticleModifyExtNumberV2: (data) => {
    return request(CMS_BASE_URL + merchantId + '/cms/news/modifyExtNumber', true, 'post', data)
  },
  newsOwnerUserViewStatistics: (data) => {
    return request('/newsOwnerUserViewStatistics/list', true, 'post', data)
  },
  cmsPage: (key) => {
    return request(COMMON_BASE_URL + subDomain + '/cms/page/info/v2', true, 'get', { key })
  },
  cmsTags: () => {
    return request('/cms/tags/list', true, 'get', {  })
  },
  cmsTagsV2: data => {
    return request(CMS_BASE_URL + merchantId + '/newsTag/list', true, 'post', data)
  },
  cmsNewsSignUsers: (data) => {
    return request('/newsSign/signUsers', true, 'post', data)
  },
  cmsNewsSignOnline: (data) => {
    return request('/newsSign/signOnline', true, 'post', data)
  },
  cmsNewsSignOffline: (data) => {
    return request('/newsSign/signOffline', true, 'post', data)
  },
  cmsNewsSignCheck: (token, newsId) => {
    return request('/newsSign/check', true, 'get', { token, newsId })
  },
  invoiceList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/invoice/list', false, 'post', data)
  },
  invoiceApply: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/invoice/apply', false, 'post', data)
  },
  invoiceDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/invoice/info', false, 'get', { token, id })
  },
  depositList: (data) => {
    return request('/deposit/list', true, 'post', data)
  },
  payDeposit: (data) => {
    return request('/deposit/pay', true, 'post', data)
  },
  depositInfo: (token, id) => {
    return request('/deposit/info', true, 'get', { token, id })
  },
  depositBackApply: (token, id) => {
    return request('/deposit/back/apply', true, 'post', { token, id })
  },
  depositListV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/deposit/list', false, 'post', data)
  },
  payDepositV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/deposit/pay', false, 'post', data)
  },
  payStatusDepositV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/deposit/payStatus', false, 'post', data)
  },
  depositInfoV2: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/deposit/info', false, 'get', { token, id })
  },
  depositBackApplyV2: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/deposit/back/apply', false, 'post', { token, id })
  },
  shopAreaCities: () => {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/cities', false, 'get')
  },
  shopAreaList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/list', false, 'post', data)
  },
  shopAreaDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/detail', false, 'get', { id })
  },
  fetchShopsCities: () => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/cities', false, 'get')
  },
  fetchShops: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/list', false, 'post', data)
  },
  fetchShopsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/list/v2', false, 'post', data)
  },
  fetchMyShops: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/my', false, 'get', { token })
  },
  shopSubdetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/detail/v2', false, 'get', { id })
  },
  shopSubApply: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/apply', false, 'post', data)
  },
  pickPoints: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/pickPoints', false, 'post', data)
  },
  shopReputationList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/listReputation', false, 'post', data)
  },
  shopPicList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/shopPics', false, 'post', data)
  },
  shopPicAdd: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/addShopPic', false, 'post', data)
  },
  shopPicDelete: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/delShopPic', false, 'post', data)
  },
  shopFavPut: (token, shopId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/add', false, 'post', { token, shopId })
  },
  shopFavCheck: (token, shopId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/check', false, 'get', { token, shopId })
  },
  shopFavList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/list', false, 'post', data)
  },
  shopFavDelete: (token, shopId) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/delete', false, 'post', { token, shopId })
  },
  userAttendantFavPut: (token, attendantId) => {
    return request('/userAttendantFav/add', true, 'post', { token, attendantId })
  },
  userAttendantFavCheck: (token, attendantId) => {
    return request('/userAttendantFav/check', true, 'get', { token, attendantId })
  },
  userAttendantFavList: (data) => {
    return request('/userAttendantFav/list', true, 'post', data)
  },
  userAttendantFavDelete: (token, attendantId) => {
    return request('/userAttendantFav/delete', true, 'post', { token, attendantId })
  },
  addComment: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/comment/add', false, 'post', data)
  },
  commentList: (data) => {
    return request('/comment/list', true, 'post', data)
  },
  commentListV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/comment/list/v2', false, 'post', data)
  },
  delComment: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/comment/del', false, 'post', data)
  },
  modifyUserInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/modify', false, 'post', data)
  },
  modifyUserInfoV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/modify', false, 'post', data)
  },
  bindSaleman: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/bindSaleman', false, 'post', data)
  },
  modifyUserPassword: (token, pwdOld, pwdNew) => {
    return request(COMMON_BASE_URL + subDomain + '/user/modify/password', false, 'post', { token, pwdOld, pwdNew })
  },
  modifyUserPasswordByUserName: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/username/modifyPassword', false, 'post', data)
  },
  anonymousUserInfo: (id) => {
    return request('/user/anonymous/info', true, 'get', { id })
  },
  uniqueId: (type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/uniqueId/get', false, 'get', { type })
  },
  sequence: (type = '', defValue = '') => {
    return request(COMMON_BASE_URL + subDomain + '/uniqueId/sequence', false, 'get', { type, defValue })
  },
  queryBarcode: (barcode = '') => {
    return request(COMMON_BASE_URL + subDomain + '/barcode/info', false, 'get', { barcode })
  },
  luckyInfo: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/info/v2', false, 'get', { id })
  },
  luckyInfoJoin: (id, token) => {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join', false, 'post', { id, token })
  },
  luckyInfoJoinMy: (id, token) => {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join/my', false, 'get', { id, token })
  },
  luckyInfoJoinLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join/logs', false, 'post', data)
  },
  jsonList: (data) => {
    return request('/json/list', true, 'post', data)
  },
  jsonListV2: (data) => {
    return request('/json/list/v2', true, 'post', data)
  },
  jsonSet: (data) => {
    return request('/json/set', true, 'post', data)
  },
  jsonDelete: (token, id) => {
    return request('/json/delete', true, 'post', { token, id })
  },
  jsonTop: (token, id, isTop) => {
    return request('/json/top', true, 'post', { token, id, isTop })
  },
  jsonHighlight: (token, id, isHighlight) => {
    return request('/json/highlight', true, 'post', { token, id, isHighlight })
  },
  jsonListV3: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/json/list', true, 'post', data)
  },
  jsonSetV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/json/set', true, 'post', data)
  },
  jsonDeleteV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/json/delete', true, 'post', data)
  },
  jsonTopv2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/json/top', true, 'post', data)
  },
  jsonHighlightv2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/json/highlight', true, 'post', data)
  },
  graphValidateCodeUrl: (key = Math.random()) => {
    const _url = COMMON_BASE_URL + '/code?key=' + key
    return _url
  },
  graphValidateCodeCheck: (key = Math.random(), code) => {
    return request(COMMON_BASE_URL + '/check', true, 'post', { key, code })
  },
  shortUrl: (url = '') => {
    return request('/common/short-url/shorten', false, 'post', { url })
  },
  shortUrlV2: (content) => {
    return request('/common/short-url/shorten/v2', false, 'post', { content })
  },
  shortUrlExpand: (suffix) => {
    return request('/common/short-url/expand', false, 'post', { suffix })
  },
  smsValidateCode: (mobile, key = '', picCode = '') => {
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/get', false, 'get', { mobile, key, picCode })
  },
  smsValidateCodeByToken: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/get-by-token', false, 'get', { token })
  },
  smsValidateCodeCheck: (mobile, code) => {
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/check', false, 'post', { mobile, code })
  },
  mailValidateCode: (mail) => {
    return request(COMMON_BASE_URL + subDomain + '/verification/mail/get', false, 'get', { mail })
  },
  mailValidateCodeCheck: (mail, code) => {
    return request(COMMON_BASE_URL + subDomain + '/verification/mail/check', false, 'post', { mail, code })
  },
  mapDistance: (lat1, lng1, lat2, lng2) => {
    return request('/common/map/distance', false, 'get', { lat1, lng1, lat2, lng2 })
  },
  mapDistanceNavigation: (key, mode, from, to) => {
    return request('/common/map/qq/distance', false, 'post', { key, mode, from, to })
  },
  mapQQAddress: (location = '', coord_type = '5') => {
    return request('/common/map/qq/address', false, 'get', { location, coord_type })
  },
  mapQQAddressV2: (key, location, coord_type = '5') => {
    return request('/common/map/qq/address', false, 'get', { key, location, coord_type })
  },
  mapQQSearch: (data) => {
    return request('/common/map/qq/search', false, 'post', data)
  },
  mapQQSearchV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/search', false, 'post', data)
  },
  mapDistanceNavigationV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/distance', false, 'post', data)
  },
  mapQQAddressV3: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/address', false, 'post', data)
  },
  mapGeocoder: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/geocoder', false, 'post', data)
  },
  mapDrive: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/drive', false, 'post', data)
  },
  mapAddressToGps: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/map/addressToGps', false, 'post', data)
  },
  virtualTraderList: (data) => {
    return request('/virtualTrader/list', true, 'post', data)
  },
  virtualTraderDetail: (token, id) => {
    return request('/virtualTrader/info', true, 'get', { token, id })
  },
  virtualTraderBuy: (token, id) => {
    return request('/virtualTrader/buy', true, 'post', { token, id })
  },
  virtualTraderMyBuyLogs: (data) => {
    return request('/virtualTrader/buy/logs', true, 'post', data)
  },
  virtualTraderListV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/list', false, 'post', data)
  },
  virtualTraderDetailV2: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/info', false, 'get', { token, id })
  },
  virtualTraderBuyV2: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/buy', false, 'post', { token, id })
  },
  virtualTraderMyBuyLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/buy/logs', false, 'post', data)
  },
  queuingTypes: (status = '') => {
    return request(COMMON_BASE_URL + subDomain + '/queuing/types', false, 'get', { status })
  },
  queuingGet: (token, typeId, mobile = '') => {
    return request(COMMON_BASE_URL + subDomain + '/queuing/get', false, 'post', { token, typeId, mobile })
  },
  queuingMy: (token, typeId = '', status = '') => {
    return request(COMMON_BASE_URL + subDomain + '/queuing/my', false, 'get', { token, typeId, status })
  },
  idcardCheck: (token, name, idCardNo) => {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard', false, 'post', { token, name, idCardNo })
  },
  idcardCheckManualReview: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard/manualReview', false, 'post', data)
  },
  idcardCheckManualReviewInfo: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard/manualReview/info', false, 'get', { token })
  },
  userTagList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/userTag/list', false, 'post', data)
  },
  userTagCertificateQuery: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/userTag/certificate/query', false, 'get', { token })
  },
  userTagCertificate: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/userTag/certificate', false, 'post', data)
  },
  bindSeller: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/bindSeller', false, 'post', data)
  },
  loginout: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/loginout', false, 'get', { token })
  },
  userLogedList: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/logedUserList', false, 'get', { token })
  },
  userDelete: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/delete', false, 'post', { token })
  },
  dynamicUserCode: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/dynamicUserCode', false, 'get', { token })
  },
  userLevelList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/level/list', false, 'post', data)
  },
  userLevelDetail: (levelId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/level/info', false, 'get', { id: levelId })
  },
  userLevelPrices: (levelId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/level/prices', false, 'get', { levelId })
  },
  userLevelBuy: (token, priceId, isAutoRenew = false, remark = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/level/buy', false, 'post', {
      token,
      userLevelPriceId: priceId,
      isAutoRenew,
      remark
    })
  },
  userLevelBuyLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/level/buyLogs', false, 'post', data)
  },
  messageList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/message/list', false, 'post', data)
  },
  messageRead: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/message/read', false, 'post', { token, id })
  },
  messageDelete: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/message/del', false, 'post', { token, id })
  },
  bindOpenid: (token, code) => { // SDK文档到这里
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid', false, 'post', {
      token, code,
      type: 2
    })
  },
  bindOpenidV2: (token, code, appid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid/v2', false, 'post', {
      token, code, appid
    })
  },
  bindOpenidV11: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid', false, 'post', data)
  },
  encryptedData: (code, encryptedData, iv) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/decode/encryptedData', false, 'post', {
      code, encryptedData, iv
    })
  },
  voteItems: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/items', false, 'post', data)
  },
  voteItemDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/info', false, 'get', { id })
  },
  vote: (token, voteId, items, remark) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote', false, 'post', {
      token, voteId,
      items: items.join(),
      remark
    })
  },
  voteCategory: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/category', false, 'post', data)
  },
  myVote: (token, voteId) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/info', false, 'get', {
      token, voteId,
    })
  },
  myVoteV2: (token, voteId) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/info/v2', false, 'get', {
      token, voteId,
    })
  },
  voteLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/list', false, 'post', data)
  },
  voteGroups: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/groups', false, 'post', data)
  },
  voteGroupsDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/groups/detail', false, 'get', data)
  },
  myInviteVoteJoinList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vote/myInviteLoinList', false, 'post', data)
  },
  yuyueItemPublish: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/publish', false, 'post', data)
  },
  yuyueItems: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/items', false, 'post', data)
  },
  yuyueItemDetail: (id, token = '') => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info', false, 'get', { id, token })
  },
  yuyueItemDelete: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/del', false, 'post', { token, id })
  },
  yuyueJoin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join', false, 'post', data)
  },
  yuyueJoinPay: (token, joinId) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/pay', false, 'post', {
      token, joinId
    })
  },
  yuyueJoinUpdate: (token, joinId, extJsonStr) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/update', false, 'post', {
      token, joinId, extJsonStr
    })
  },
  yuyueLike: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/like', false, 'post', data)
  },
  yuyueJoinDelete: (token, joinId) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/delJoin', false, 'post', {
      token, id: joinId
    })
  },
  yuyueServered: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/servered', false, 'post', data)
  },
  yuyueMyJoinInfo: (token, joinId) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/info', false, 'post', {
      token, joinId
    })
  },
  yuyueMyJoinLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/list', false, 'post', data)
  },
  yuyueTeams: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/teams', false, 'post', data)
  },
  yuyueTeamDetail: (teamId) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team', false, 'get', { teamId })
  },
  yuyueTeamMembers: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team/members', false, 'post', data)
  },
  yuyueTeamDeleteMember: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team/members/del', false, 'post', data)
  },
  yuyueFavList: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/list', false, 'post', data)
  },
  yuyueFavAdd: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/add', false, 'post', data)
  },
  yuyueFavDelete: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/delete', false, 'post', data)
  },
  yuyueFavCheck: data => {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/check', false, 'get', data)
  },
  register_email: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/email/register', false, 'post', data)
  },
  login_email: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/email/login', false, 'post', data)
  },
  bindEmail: (token, email, code, pwd = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/email/bindEmail', false, 'post', {
      token, email, code, pwd
    })
  },  
  goodsDynamic: (type) => {
    return request(COMMON_BASE_URL + subDomain + '/site/goods/dynamic', false, 'get', { type })
  },
  goodsDynamicV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/site/goods/dynamic/v2', false, 'get', data)
  },
  usersDynamic: (type) => {
    return request(COMMON_BASE_URL + subDomain + '/site/user/dynamic', false, 'get', { type })
  },
  fetchSubDomainByWxappAppid: (appid) => {
    return request(COMMON_BASE_URL + '/subdomain/appid/wxapp', false, 'get', { appid })
  },
  cmsArticleFavPut: (token, newsId) => {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/add', false, 'post', { token, newsId })
  },
  cmsArticleFavCheck: (token, newsId) => {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/check', false, 'get', { token, newsId })
  },
  cmsArticleFavList: (data) => {
    return request('/cms/news/fav/list', true, 'post', data)
  },
  cmsArticleFavListV2: (data) => {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/list/v2', false, 'post', data)
  },
  cmsArticleFavDeleteById: (token, id) => {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/delete', false, 'post', { token, id })
  },
  cmsArticleFavDeleteByNewsId: (token, newsId) => {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/delete', false, 'post', { token, newsId })
  },
  shippingCarInfo: (token, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/info', false, 'get', {
      token, type
    })
  },
  shippingCarInfoAddItem: (token, goodsId, number, sku, addition, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/add', false, 'post', {
      token,
      goodsId,
      number,
      sku: sku && sku.length > 0 ? JSON.stringify(sku) : '',
      addition: addition && addition.length > 0 ? JSON.stringify(addition) : '',
      type
    })
  },
  shippingCarInfoAddItemV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/add', false, 'post', data)
  },
  shippingCarInfoModifyNumber: (token, key, number, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/modifyNumber', false, 'post', {
      token, key, number, type
    })
  },
  shippingCarInfoRemoveItem: (token, key, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/remove', false, 'post', {
      token, key, type
    })
  },
  shippingCartSelected: (token, key, selected, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/select', false, 'post', {
      token, key, selected, type
    })
  },
  shippingCarInfoRemoveAll: (token, type = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/empty', false, 'post', {
      token, type
    })
  },
  growthLogs: (data) => {
    return request('/growth/logs', true, 'post', data)
  },
  exchangeScoreToGrowth: (token, deductionScore) => {
    return request('/growth/exchange', true, 'post', {
      token, deductionScore
    })
  },
  growthLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/growthLog/logs', false, 'post', data)
  },
  exchangeScoreToGrowthV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/growthLog/exchange', false, 'post', data)
  },
  wxaMpLiveRooms: () => {
    return request(COMMON_BASE_URL + subDomain + '/wx/live/rooms', false, 'get')
  },
  wxaMpLiveRoomHisVedios: (roomId) => {
    return request(COMMON_BASE_URL + subDomain + '/wx/live/his', false, 'get', {
      roomId
    })
  },
  peisonFeeList: () => {
    return request(COMMON_BASE_URL + subDomain + '/fee/peisong/list', false, 'get')
  },
  peisongMembers: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/list', false, 'post', data)
  },
  peisongMemberInfo: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/info', false, 'get', {
      token
    })
  },
  peisongMemberChangeWorkStatus: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/change-work-status', false, 'post', {
      token
    })
  },
  peisongMemberStatistics: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/statistics', false, 'post', data)
  },
  peisongOrdersGrabbing: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/grabbing', false, 'get', { token })
  },
  peisongOrders: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/list', false, 'post', data)
  },
  peisongOrderGrab: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/grab', false, 'post', data)
  },
  peisongOrderDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/detail', false, 'get', { token, id })
  },
  peisongOrderEstimatedCompletionTime: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/estimatedCompletionTime', false, 'post', data)
  },
  peisongStartService: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/start-service', false, 'post', data)
  },
  peisongEndService: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/end-service', false, 'post', data)
  },
  peisongEndServiceRemark: (token, id, remarkEnd) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/end-service/remarkEnd', false, 'post', { token, id, remarkEnd })
  },
  peisongOrderAllocation: (token, id, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/allocation', false, 'post', {
      token, id, uid
    })
  },
  siteStatistics: () => {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics', false, 'get')
  },
  orderStatistics: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/order/statistics', false, 'get', {
      token
    })
  },
  orderStatisticsv2: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/statistics', false, 'get', data)
  },
  siteStatisticsSaleroom: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/saleroom', false, 'get', data)
  },
  siteStatisticsSaleroomYear: (year = '') => {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/saleroom/year', false, 'get', { year })
  },
  bonusLog: (data) => {
    return request('/bonusLog/list', true, 'post', data)
  },
  bonusLogV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/bonusLog/list', false, 'post', data)
  },
  mtjAsset: (token) => {
    return request('/mtj/asset', true, 'get', { token })
  },
  mtjSetting: () => {
    return request('/mtj/setting', true, 'get')
  },
  mtjLogs: (data) => {
    return request('/mtj/logs', true, 'post', data)
  },
  mtjStatistics: () => {
    return request('/site/statistics/mjt', true, 'get')
  },
  mtjTransfer: (data) => {
    return request('/mtj/transfer', true, 'post', data)
  },
  mtjTransferLogs: (data) => {
    return request('/mtj/transfer/logs', true, 'post', data)
  },
  mtjAssetV2: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/mtj/asset', true, 'get', { token })
  },
  mtjSettingV2: () => {
    return request(COMMON_BASE_URL + subDomain + '/mtj/setting', true, 'get')
  },
  mtjLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/mtj/logs', true, 'post', data)
  },
  mtjStatisticsV2: () => {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/mjt', true, 'get')
  },
  mtjTransferV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/mtj/transfer', true, 'post', data)
  },
  mtjTransferLogsV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/mtj/transfer/logs', true, 'post', data)
  },
  wxOpenAuthorization: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/authorization', false, 'post', data)
  },
  wxOpenRegister: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/register', false, 'post', data)
  },
  wxOpenBindOpenid: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/bindOpenid/v2', false, 'post', data)
  },
  wxOpenLogin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/login', false, 'post', data)
  },
  userAttentioncheck: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/check', false, 'get', {
      token, uid
    })
  },
  userAttentionAdd: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/add', false, 'post', {
      token, uid
    })
  },
  userAttentionRemove: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/remove', false, 'post', {
      token, uid
    })
  },
  userAttentionMeList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/attention-me', false, 'post', data)
  },
  userMyAttentionList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/my-attention', false, 'post', data)
  },
  userAttentionDetail: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/detail', false, 'get', {
      token, uid
    })
  },
  userAttentionStatistics: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/statistics', false, 'get', {
      token
    })
  },
  cyTableToken: (tableId, key) => {
    return request('/cyTable/token', true, 'post', {
      id: tableId,
      k: key
    })
  },
  cyTableAddOrder: data => {
    return request('/cyTable/add-order', true, 'post', data)
  },
  cyTablePayOrder: data => {
    return request('/cyTable/pay-order', true, 'post', data)
  },
  cyTableInfo: id => {
    return request('/cyTable/info', true, 'get', { id })
  },
  cyTableList: data => {
    return request('/cyTable/list', true, 'post', data)
  },
  goodsTimesSchedule: (goodsId = '', propertyChildIds = '', brandId = '', categoryId = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/schedule', false, 'post', { goodsId, propertyChildIds, brandId, categoryId })
  },
  goodsTimesDays: (goodsId, propertyChildIds = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/days', false, 'post', { goodsId, propertyChildIds })
  },
  goodsTimesDayItems: (day, goodsId, propertyChildIds = '') => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/items', false, 'post', { day, goodsId, propertyChildIds })
  },
  goodsBrandList: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/list', false, 'post', data)
  },
  goodsBrandDetail: id => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/detail', false, 'get', { id })
  },
  wxappServiceLogin: data => {
    return request('/user/wxappService/login', true, 'post', data)
  },
  wxappServiceLoginWxaMobile: data => {
    return request('/user/wxappService/login/mobile', true, 'post', data)
  },
  wxappServiceRegisterComplex: data => {
    return request('/user/wxappService/register/complex', true, 'post', data)
  },
  wxappServiceRegisterSimple: data => {
    return request('/user/wxappService/register/simple', true, 'post', data)
  },
  wxappServiceAuthorize: data => {
    return request('/user/wxappService/authorize', true, 'post', data)
  },
  wxappServiceBindMobile: data => {
    return request('/user/wxappService/bindMobile', true, 'post', data)
  },
  wxappServiceBindMobileV2: data => {
    return request('/user/wxappService/bindMobile/v2', true, 'post', data)
  },
  wxappServiceBindOpenid: data => {
    return request('/user/wxappService/bindOpenid', true, 'post', data)
  },
  wxappServiceEncryptedData: data => {
    return request('/user/wxappService/decode/encryptedData', true, 'post', data)
  },
  trtcUserSig: token => {
    return request('/trtc/userSig', true, 'get', { token })
  },
  setPayPassword: (token, pwd) => {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/set', false, 'post', { token, pwd })
  },
  modifyPayPassword: (token, pwdOld, pwdNew) => {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/modify', false, 'post', { token, pwdOld, pwdNew })
  },
  resetPayPassword: (mobile, code, pwd) => {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/reset', false, 'post', { mobile, code, pwd })
  },
  adPosition: key => {
    return request(COMMON_BASE_URL + subDomain + '/site/adPosition/info', false, 'get', { key })
  },
  adPositionBatch: keys => {
    return request(COMMON_BASE_URL + subDomain + '/site/adPosition/batch', false, 'get', { keys })
  },
  momentsCategory: () => {
    return request(COMMON_BASE_URL + subDomain + '/momentsCategory/list', false, 'get')
  },
  momentsList: data => {
    return request(COMMON_BASE_URL + subDomain + '/moments/list', false, 'post', data)
  },
  momentsdetail: id => {
    return request(COMMON_BASE_URL + subDomain + '/moments/detail', false, 'get', { id })
  },
  goodsVisitLog: data => {
    return request('/goods/visitLog', true, 'post', data)
  },
  goodsVisitLogAdd: data => {
    return request('/goods/visitLog/add', true, 'post', data)
  },
  goodsVisitLogDelete: data => {
    return request('/goods/visitLog/delete', true, 'post', data)
  },
  goodsVisitLogClear: token => {
    return request('/goods/visitLog/clear', true, 'post', { token })
  },
  goodsVisitLogV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog', false, 'post', data)
  },
  goodsVisitLogAddV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/add', false, 'post', data)
  },
  goodsVisitLogDeleteV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/delete', false, 'post', data)
  },
  goodsVisitLogClearV2: token => {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/clear', false, 'post', { token })
  },
  channelDataPush: (key, content) => {
    return request(COMMON_BASE_URL + subDomain + '/channelData/push', false, 'post', { key, content })
  },
  channelDataPull: (key) => {
    return request(COMMON_BASE_URL + subDomain + '/channelData/pull', false, 'get', { key })
  },
  bindPartner: (token, partnerId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/bindPartner', false, 'post', { token, uid: partnerId })
  },
  partnerSetting: () => {
    return request(COMMON_BASE_URL + subDomain + '/partner/setting', false, 'get')
  },
  partnerBindTeamLeader: (token, uid) => {
    return request(COMMON_BASE_URL + subDomain + '/partner/bindTeamLeader', false, 'post', { token, uid })
  },
  partnerBuyTeamLeader: token => {
    return request(COMMON_BASE_URL + subDomain + '/partner/buy', false, 'post', { token })
  },
  partnerBuyyPartner: token => {
    return request(COMMON_BASE_URL + subDomain + '/partner/buyPartner', false, 'post', { token })
  },
  partnerMembersStatistics: token => {
    return request(COMMON_BASE_URL + subDomain + '/partner/members/statistics', false, 'get', { token })
  },
  partnerMembers: data => {
    return request(COMMON_BASE_URL + subDomain + '/partner/members', false, 'post', data)
  },
  partnerWithdrawalLogList: data => {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/list', false, 'post', data)
  },
  partnerWithdrawalLogSuccess: data => {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/success', false, 'post', data)
  },
  partnerWithdrawalLogRefuse: data => {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/refuse', false, 'post', data)
  },
  myLiveRooms: data => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my', false, 'post', data)
  },
  liveRooms: data => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/list', false, 'post', data)
  },
  myLiveRoomsInfo: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my/info', false, 'get', { token, id })
  },
  liveRoomsInfo: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/info', false, 'get', { token, id })
  },
  liveRoomGoodsMainly: data => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/goods/mainly', false, 'post', data)
  },
  stopLiveRoom: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my/stop', false, 'post', { token, id })
  },
  likeLiveRoom: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/like', false, 'post', { token, id })
  },
  liveRoomOnlineUsers: (token, roomId) => {
    return request('/websocket/rest/liveRoom/onlines', false, 'get', { token, roomId })
  },
  liveRoomKickOutUser: (token, roomId, uid) => {
    return request('/websocket/rest/liveRoom/kickOut', false, 'post', { token, roomId, uid })
  },
  mockApi: (groupName, apiName, method) => {
    return request(COMMON_BASE_URL + subDomain + `/mock/${groupName}/${apiName}`, false, method)
  },
  tourJourneyList: (type, refId) => {
    return request(COMMON_BASE_URL + subDomain + '/tourJourney/list', false, 'get', { type, refId })
  },
  userBankSelectBanks: () => {
    return request(COMMON_BASE_URL + subDomain + '/userBank/banks', false, 'get')
  },
  userBankInfo: token => {
    return request(COMMON_BASE_URL + subDomain + '/userBank/info', false, 'get', { token })
  },
  userBankBind: data => {
    return request(COMMON_BASE_URL + subDomain + '/userBank/bind', false, 'post', data)
  },
  userBankUnBind: token => {
    return request(COMMON_BASE_URL + subDomain + '/userBank/unbind', false, 'post', { token })
  },
  // 京东VOP相关接口
  jdvopGoodsList: data => {
    return request(`/jdvop/${merchantId}/goods/list`, false, 'post', data)
  },
  jdvopGoodsListV2: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/list`, false, 'post', data)
  },
  jdvopGoodsListV3: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/v2/list`, false, 'post', data)
  },
  jdvopGoodsCheckCanBuy: data => {
    return request(`/jdvop/${merchantId}/goods/checkCanBuy`, false, 'post', data)
  },
  jdvopGoodsCheckCanBuyV2: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/checkCanBuy`, false, 'post', data)
  },
  jdvopGoodsCheckCanBuyV3: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/v2/getSkusAllSaleState`, false, 'post', data)
  },
  jdvopGoodsDetail: goodsId => {
    return request(`/jdvop/${merchantId}/goods/detail`, false, 'get', {
      skuId: goodsId,
      queryExts: 'wxintroduction'
    })
  },
  jdvopGoodsDetailV2: goodsId => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/detail`, false, 'get', {
      skuId: goodsId,
      queryExts: 'wxintroduction'
    })
  },
  jdvopGoodsDetailV3: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/v2/detail`, false, 'get', data)
  },
  jdvopGoodsSkuImages: goodsId => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/skuImages`, false, 'get', {
      skuId: goodsId
    })
  },
  jdvopGoodsSkuImagesV2: goodsId => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/v2/skuImages`, false, 'get', {
      skuId: goodsId
    })
  },
  jdVopSkuGoodsSaleRule: skuId => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/goods/v2/checkSkuSaleList`, false, 'get', { skuId })
  },
  jdvopCartInfo: token => {
    return request(`/jdvop/${merchantId}/shopping-cart/info`, false, 'get', {
      token
    })
  },
  jdvopCartAdd: data => {
    return request(`/jdvop/${merchantId}/shopping-cart/add`, false, 'post', data)
  },
  jdvopCartModifyNumber: (token, key, number) => {
    return request(`/jdvop/${merchantId}/shopping-cart/modifyNumber`, false, 'post', {
      token, key, number
    })
  },
  jdvopCartSelect: (token, key, selected) => {
    return request(`/jdvop/${merchantId}/shopping-cart/select`, false, 'post', {
      token, key, selected
    })
  },
  jdvopCartRemove: (token, key) => {
    return request(`/jdvop/${merchantId}/shopping-cart/remove`, false, 'post', {
      token, key
    })
  },
  jdvopCartEmpty: token => {
    return request(`/jdvop/${merchantId}/shopping-cart/empty`, false, 'post', {
      token
    })
  },
  jdvopCartInfoV2: token => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/info`, false, 'get', {
      token
    })
  },
  jdvopCartAddV2: data => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/add`, false, 'post', data)
  },
  jdvopCartModifyNumberV2: (token, key, number) => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/modifyNumber`, false, 'post', {
      token, key, number
    })
  },
  jdvopCartSelectV2: (token, key, selected) => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/select`, false, 'post', {
      token, key, selected
    })
  },
  jdvopCartRemoveV2: (token, key) => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/remove`, false, 'post', {
      token, key
    })
  },
  jdvopCartEmptyV2: token => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/shopping-cart/empty`, false, 'post', {
      token
    })
  },
  jdvopCategory: pid => {
    return request(`https://jdvop.apifm.com/jdvop/${merchantId}/category/list`, false, 'get', {
      pid
    })
  },
  jdvopCategory46: pid => {
    return request(`https://jdvop.apifm.com/jdvop/46/category/list`, false, 'get', {
      pid
    })
  },
  // 商家从区管进货
  jdvopJinhuoGoods: data => {
    return request('/vop/goods/list', true, 'post', data)
  },
  jdvopJinhuoGoodsDetail: (token, skuId) => {
    return request('/vop/goods/detail', true, 'get', { token, skuId })
  },
  // cps
  cpsJdGoodsCategory: (parentId, grade) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/category', false, 'get', { parentId, grade })
  },
  cpsJdGoodsSearch: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/search', false, 'post', data)
  },
  cpsJdGoodsDetail: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/detail', false, 'get', data)
  },
  cpsJdGoodsSetExt: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/ext/set', false, 'post', data)
  },
  cpsJdGoodsQueryExt: skuId => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/ext/query', false, 'get', { skuId })
  },
  cpsJdGoodsShotUrl: (token, skuId) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/shotUrl', false, 'get', { token, skuId })
  },
  cpsJdGoodsShotUrlSite: (token, materialUrl, couponUrl) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/shotUrl/site', false, 'post', { token, materialUrl, couponUrl })
  },
  cpsJdOrders: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdOrder/list', false, 'post', data)
  },
  cpsJdOrderDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdOrder/detail', false, 'get', { token, id })
  },
  cpsPddBeian: token => {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/beian', false, 'get', { token })
  },
  cpsPddGoodsDetail: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/detail', false, 'get', data)
  },
  cpsPddGoodsShotUrl: (token, goodsSign) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/shotUrl', false, 'get', { token, goodsSign })
  },
  cpsPddOrders: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddOrder/list', false, 'post', data)
  },
  cpsPddOrderDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddOrder/detail', false, 'get', { token, id })
  },
  cpsTaobaoGoodsDetail: data => {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/detail', false, 'get', data)
  },
  cpsTaobaoGoodsShotUrl: (token, content) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/shotUrl', false, 'post', { token, content })
  },
  cpsTaobaoGoodsKouling: (token, content) => {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/kouling', false, 'post', { token, content })
  },
  // 回收
  recycleOrders: data => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/list', false, 'post', data)
  },
  recycleOrderApply: data => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/apply', false, 'post', data)
  },
  recycleOrderDetail: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/detail', false, 'get', { token, id })
  },
  recycleOrderFahuo: data => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/fahuo', false, 'post', data)
  },
  recycleOrderClose: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/close', false, 'post', { token, id })
  },
  recycleOrderDelete: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/del', false, 'post', { token, id })
  },
  // 会员卡
  cardList: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/list', false, 'get', data)
  },
  cardInfo: id => {
    return request(COMMON_BASE_URL + subDomain + '/card/info', false, 'get', { id })
  },
  cardBuy: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/card/buy', false, 'post', { token, id })
  },
  cardMyList: token => {
    return request(COMMON_BASE_URL + subDomain + '/card/my', false, 'get', { token })
  },
  cardMyLogs: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/logs', false, 'post', data)
  },
  cardExchangeFromPwd: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/exchange', false, 'post', data)
  },
  cardShareOpen: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/share/open', false, 'post', data)
  },
  cardShareClose: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/share/close', false, 'post', data)
  },
  cardShareFetch: data => {
    return request(COMMON_BASE_URL + subDomain + '/card/share/fetch', false, 'post', data)
  },
  // 收藏卡片
  collectCardHis: data => {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/del', false, 'post', data)
  },
  collectCardInfo: (number) => {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/cardInfo', false, 'get', { number })
  },
  collectCardHisInfo: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/hisInfo', false, 'get', { token, id })
  },
  collectCardBind: data => {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/bind', false, 'post', data)
  },
  collectCardUnBind: (token, id, smsCode) => {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/unbind', false, 'post', { token, id, smsCode })
  },
  // 其他
  bengenSaleTongjiList: data => {
    return request('/bengenSaleTongji/list', true, 'post', data)
  },
  bengenSaleTongjiRank: data => {
    return request('/bengenSaleTongji/rank', true, 'get', data)
  },
  // 购买课程
  courseInfoList: data => {
    return request('/courseInfo/list', true, 'post', data)
  },
  courseInfo: id => {
    return request('/courseInfo/info', true, 'get', { id })
  },
  courseBuyLogPublic: data => {
    return request('/courseBuyLog/public', true, 'post', data)
  },
  courseBuyLogMy: data => {
    return request('/courseBuyLog/my', true, 'post', data)
  },
  courseInfoBuy: data => {
    return request('/courseBuyLog/buy', true, 'post', data)
  },
  courseInfoBuyLogPay: (token, orderId) => {
    return request('/courseBuyLog/pay', true, 'post', { token, orderId })
  },
  courseInfoBuyLogDetail: (token, id, hxNumber = '') => {
    return request('/courseBuyLog/detail', true, 'get', { token, id, hxNumber })
  },
  courseInfoBuyLogClose: (token, orderId) => {
    return request('/courseBuyLog/close', true, 'post', { token, orderId })
  },
  courseInfoBuyLogDelete: (token, orderId) => {
    return request('/courseBuyLog/del', true, 'post', { token, orderId })
  },
  courseInfoListV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/courseInfo/list', false, 'post', data)
  },
  courseInfoV2: id => {
    return request(COMMON_BASE_URL + subDomain + '/courseInfo/info', false, 'get', { id })
  },
  courseBuyLogPublicV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/public', false, 'post', data)
  },
  courseBuyLogMyV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/my', false, 'post', data)
  },
  courseInfoBuyV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/buy', false, 'post', data)
  },
  courseInfoBuyLogPayV2: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/pay', false, 'post', { token, orderId })
  },
  courseInfoBuyLogDetailV2: (token, id, hxNumber = '') => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/detail', false, 'get', { token, id, hxNumber })
  },
  courseInfoBuyLogCloseV2: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/close', false, 'post', { token, orderId })
  },
  courseInfoBuyLogDeleteV2: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/del', false, 'post', { token, orderId })
  },
  // 橱窗
  chuchuanSettingInfo: uid => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuan/info', false, 'get', { uid })
  },
  chuchuanSettingModify: data => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuan/modify', false, 'post', data)
  },
  chuchuanGoodsList: data => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/list', false, 'post', data)
  },
  chuchuanGoodsAdd: data => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/add', false, 'post', data)
  },
  chuchuanGoodsRemove: (token, goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/remove', false, 'post', { token, goodsId })
  },
  chuchuanGoodsCheck: (token, goodsId) => {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/check', false, 'get', { token, goodsId })
  },
  // 寄存
  jicunGoodsList: data => {
    return request(COMMON_BASE_URL + subDomain + '/jicunGoods/list', false, 'post', data)
  },
  jicunGoodsDetail: data => {
    return request(COMMON_BASE_URL + subDomain + '/jicunGoods/detail', false, 'get', data)
  },
  // stripe
  stripeAddCard: function stripeAddCard(data) {
    return request('/pay/stripe/addCard', true, 'post', data);
  },
  stripeCardList: function stripeCardList(token) {
    return request('/pay/stripe/cardList', true, 'get', { token });
  },
  stripeDelCard: function stripeDelCard(token, cardId) {
    return request('/pay/stripe/deleteCard', true, 'post', { token, cardId });
  },
  stripeCharge: function stripeCharge(data) {
    return request('/pay/stripe/charge', true, 'post', data);
  },
  // ocr
  ocrBusinessLicense: imageUrl => {
    return request(COMMON_BASE_URL + subDomain + '/ocr/businessLicense', false, 'post', { imageUrl })
  },
  ocrIdcard: imageUrl => {
    return request(COMMON_BASE_URL + subDomain + '/ocr/idcard', false, 'post', { imageUrl })
  },
  ocrBankcard: imageUrl => {
    return request(COMMON_BASE_URL + subDomain + '/ocr/bankcard', false, 'post', { imageUrl })
  },
  ocrDriverLicense: imageUrl => {
    return request(COMMON_BASE_URL + subDomain + '/ocr/driverLicense', false, 'post', { imageUrl })
  },
  // 朋友圈
  momentsPublish: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/publish', false, 'post', data)
  },
  userMomentsList: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/list', false, 'post', data)
  },
  momentsDetail: (token, momentsId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/detail', false, 'get', { token, momentsId })
  },
  momentsDelete: (token, momentsId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/del', false, 'post', { token, momentsId })
  },
  momentsDeleteComment: (token, commentId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/delCommon', false, 'post', { token, commentId })
  },
  momentsLike: (token, momentsId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/like', false, 'post', { token, momentsId })
  },
  momentsComment: (token, momentsId, uid = '', content) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/comment', false, 'post', { token, momentsId, uid, content })
  },
  momentsCommentLogs: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/logs', false, 'post', data)
  },
  momentsLogsRead: (token, logsIds) => {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/logRead', false, 'post', { token, logsIds })
  },
  bottleMsgPublish: data => {
    return request(COMMON_BASE_URL + subDomain + '/bottleMsg/publish', false, 'post', data)
  },
  bottleMsgSalvage: token => {
    return request(COMMON_BASE_URL + subDomain + '/bottleMsg/salvage', false, 'get', { token })
  },
  userInvoiceInfo: token => {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/info', false, 'get', { token })
  },
  userInvoiceUnbind: token => {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/unbind', false, 'post', { token })
  },
  userInvoiceBind: data => {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/bind', false, 'post', data)
  },
  goodsLendsList: data => {
    return request(COMMON_BASE_URL + subDomain + '/goodsLends/list', false, 'post', data)
  },
  goodsLendsLogs: data => {
    return request(COMMON_BASE_URL + subDomain + '/goodsLends/logs', false, 'post', data)
  },
  // 支付宝小程序
  aliappUserRegister: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/register', false, 'post', data)
  },
  aliappUserLogin: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/login', false, 'post', data)
  },
  aliappUserAuthorize: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/authorize', false, 'post', data)
  },
  aliappWebUserAuthorize: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliappweb/authorize', false, 'post', data)
  },
  aliappQrcode: content => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/qrcode', false, 'post', { content })
  },
  aliappMiniappBindMobile: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/bindMobile', false, 'post', data)
  },
  aliappBindMobile: data => {
    return request('/user/aliapp/bindMobile', true, 'post', data)
  },
  aliappGetMobile: (encryptedData) => {
    return request('/user/aliapp/getMobile', true, 'post', { encryptedData })
  },
  tempDataSet: (key, content) => {
    return request('/tempData/set', true, 'post', { key, content })
  },
  tempDataGet: key => {
    return request('/tempData/get', true, 'get', { key })
  },
  tempDataSetV2: (key, content) => {
    return request(COMMON_BASE_URL + merchantId + '/tempData/set', false, 'post', { key, content })
  },
  tempDataGetV2: key => {
    return request(COMMON_BASE_URL + merchantId + '/tempData/get', false, 'get', { key })
  },
  commonDatetime: () => {
    return request(COMMON_BASE_URL + subDomain + '/common/datetime', false, 'get')
  },
  commonDays: (startDay = '', days = '') => {
    return request(COMMON_BASE_URL + subDomain + '/common/days', false, 'get', { startDay, days })
  },
  commonDiffMillis: (d1 = '', d2 = '') => {
    return request(COMMON_BASE_URL + subDomain + '/common/diffMillis', false, 'get', { d1, d2 })
  },
  // 企业应用 组织/成员/网盘
  organizePrices: () => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/prices', true, 'get')
  },
  organizeCreate: data => {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/create', true, 'post', data)
  },
  organizeUpgrade: data => {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/upgrade', true, 'post', data)
  },
  organizeCreateV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/createV2', true, 'post', data)
  },
  organizeUpgradeV2: data => {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/upgradeV2', true, 'post', data)
  },
  organizeModify: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/modify', true, 'post', data)
  },
  organizeJoinKey: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/joinKey', true, 'get', data)
  },
  organizeJoin: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/join', true, 'post', data)
  },
  organizeGrantAdmin: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/grantAdmin', true, 'post', data)
  },
  organizeKick: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kick', true, 'post', data)
  },
  organizeKickAllMembers: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kickAllMembers', true, 'post', data)
  },
  organizeKickSelf: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kickSelf', true, 'post', data)
  },
  organizeNick: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/nick', true, 'post', data)
  },
  organizeDelete: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/deleteOrganize', true, 'post', data)
  },
  organizeMyOrganizeInfo: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/myOrganizeInfo', true, 'post', data)
  },
  organizeDetail: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/organizeDetail', true, 'get', data)
  },
  organizeMembers: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/members', true, 'post', data)
  },
  organizeNoticeList: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/list', true, 'post', data)
  },
  organizeNoticeDetail: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/detail', true, 'get', data)
  },
  organizeNoticeSave: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/save', true, 'post', data)
  },
  organizeNoticeDelete: data => {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/del', true, 'post', data)
  },
  organizePanUploadGetSignature: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/uploadGetSignature', true, 'post', data)
  },
  organizePanUploadV2: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/upload', true, 'post', data)
  },
  organizePanDownloadV2: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/download', true, 'get', data)
  },
  organizePanFiles: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/files', true, 'post', data)
  },
  organizePanModify: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/modify', true, 'post', data)
  },
  organizePanDelete: data => {
    return request(CMS_BASE_URL + subDomain + '/organizePan/del', true, 'post', data)
  },
  newsExtFieldList: (token, organizeId, newsId) => {
    return request('/newsExtField/extFields', true, 'get', { token, organizeId, newsId })
  },
  newsExtFieldDynamic: (token, newsId) => {
    return request('/newsExtField/dynamic', true, 'get', { token, newsId })
  },
  newsExtFieldSet: data => {
    return request('/newsExtField/setField', true, 'post', data)
  },
  newsExtFieldInit: data => {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/initFields', true, 'post', data)
  },
  newsExtFieldListV2: data => {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/extFields', true, 'get', data)
  },
  newsExtFieldDynamicV2: data => {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/dynamic', true, 'get', data)
  },
  newsExtFieldSetV2: data => {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/setField', true, 'post', data)
  },
  userAttendantList: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/list', false, 'post', data)
  },
  userAttendantDetail: (id, token = '') => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/detail', false, 'get', { id, token })
  },
  userAttendantGoods: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/goods', false, 'get', { id })
  },
  userAttendantGoodsSet: (token, ids) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/goodsSet', false, 'post', { token, ids })
  },
  userAttendantBindShop: (token, shopId) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/bindShop', false, 'post', { shopId, token })
  },
  userAttendantUnBindShop: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/unbindShop', false, 'post', { token })
  },
  userAttendantChangeStatus: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/changeStatus', false, 'post', data)
  },
  userAttendantDaysTimesAttendant: (goodsId, day) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant', false, 'get', { goodsId, day })
  },
  userAttendantDaysTimesAttendantSetQuery: (token, day) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant/set/query', false, 'get', { token, day })
  },
  userAttendantDaysTimesAttendantSet: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant/set', false, 'post', data)
  },
  userAttendantListReputation: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/listReputation', false, 'post', data)
  },
  userAttendantShowPics: id => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPics', false, 'get', { id })
  },
  userAttendantShowPicsAdd: (token, url) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPicsAdd', false, 'post', { token, url })
  },
  userAttendantShowPicsDel: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPicsDel', false, 'post', { token, id })
  },
  userAttendantUpdate: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/update', false, 'post', data)
  },
  userAttendantUpdatePosition: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/updatePosition', false, 'post', data)
  },
  userAttendantUpdateUseful: data => {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/useful', false, 'post', data)
  },
  userAttendantOrderServing: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/serving', false, 'post', { token, orderId })
  },
  userAttendantOrderRejectOrder: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/rejectOrder', false, 'post', { token, orderId })
  },
  userAttendantOrderSuccess: (token, orderId) => {
    return request(COMMON_BASE_URL + subDomain + '/order/success', false, 'post', { token, orderId })
  },
  shopCategory: () => {
    return request(COMMON_BASE_URL + subDomain + '/shopCategory/all', false, 'get')
  },
  shopCategoryDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/shopCategory/info', false, 'get', { id })
  },
  yudingStatistics: (day) => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/yudingStatistics', false, 'get', { day })
  },
  contactList: () => {
    return request(COMMON_BASE_URL + subDomain + '/contact/list', false, 'get')
  },
  distributedLock: (key, seconds) => {
    return request(COMMON_BASE_URL + subDomain + '/distributedLock/lock', false, 'get', { key, seconds })
  },
  distributedLockRelease: (key) => {
    return request(COMMON_BASE_URL + subDomain + '/distributedLock/lock', false, 'get', { key })
  },
  communitySetting: () => {
    return request(COMMON_BASE_URL + subDomain + '/community/setting', false, 'get')
  },
  communityLeaderApply: data => {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/apply', false, 'post', data)
  },
  communityLeaderApplyInfo: token => {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/apply/info', false, 'get', { token })
  },
  communityLeaderBuy: token => {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/buy', false, 'post', { token })
  },
  communityOrderFahuo: data => {
    return request(COMMON_BASE_URL + subDomain + '/communityOrder/fahuo', false, 'post', data)
  },
  wxmpOpenid: code => {
    return request('/user/wxmp/openid', true, 'get', { code })
  },
  listingSet: () => {
    return request(COMMON_BASE_URL + subDomain + '/listingSet/info', false, 'get')
  },
  listingMyListing: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/myListing', false, 'get', { token })
  },
  listingSave: data => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/save', false, 'post', data)
  },
  listingDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/detail', false, 'get', { id })
  },
  listingCancel: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/cancel', false, 'post', { token, id })
  },
  listingSuccess: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/success', false, 'post', { token, id })
  },
  listingDelete: (token, id) => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/delete', false, 'post', { token, id })
  },
  listingAddGoods: data => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/addGoods', false, 'post', data)
  },
  listingRemoveGoods: data => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/removeGoods', false, 'post', data)
  },
  listingJoinList: data => {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/joinList', false, 'post', data)
  },
  attendantAcceptOrder: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/acceptOrder', false, 'post', data)
  },
  orderCancelOrderPeriod: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/cancelOrderPeriod', false, 'post', data)
  },
  orderStartOrderPeriod: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/startOrderPeriod', false, 'post', data)
  },
  shansongCourierInfo: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/shansongCourierInfo', false, 'get', data)
  },
  shansongOrderInfo: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/shansongOrderInfo', false, 'get', data)
  },
  userAttendantOrderStatistics: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/statisticsJishi', false, 'get', data)
  },
  keloopOrderLogs: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/keloop/orderLogs', false, 'get', data)
  },
  keloopCourierTag: data => {
    return request(COMMON_BASE_URL + subDomain + '/order/keloop/courierTag', false, 'get', data)
  },
  workingHoursMySubmitLogs: data => {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/mySubmitLogs', false, 'post', data)
  },
  workingHoursSubmit: data => {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/submit', false, 'post', data)
  },
  workingHoursBossReport: data => {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/bossReport', false, 'post', data)
  },
  workingHoursMyProject: data => {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/myProject', false, 'post', data)
  },
  workingHoursProjectInfo: code => {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/project', false, 'get', { code })
  },
  bestpayProCreateOrder: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/bestpay/proCreateOrder', false, 'post', data)
  },
  bestpayH5: data => {
    return request(COMMON_BASE_URL + subDomain + '/pay/bestpay/h5', false, 'get', data)
  },
  shopIotDevices: data => {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/devices', false, 'get', data)
  },
  shopIotCmds: data => {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/cmds', false, 'get', data)
  },
  shopIotExecute: data => {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/execute', false, 'post', data)
  },
  wxTemplateNumberList: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/wxTemplateNumber/list', false, 'get', { token })
  },
  wxTemplateNumberSubscribe: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/wxTemplateNumber/subscribe', false, 'post', data)
  },
  errandsTaskPublish: (data) => {
    return request('/errandsTask/publish', true, 'post', data)
  },
  errandsTaskPay: (data) => {
    return request('/errandsTask/pay', true, 'post', data)
  },
  errandsTaskAccept: (data) => {
    return request('/errandsTask/accept', true, 'post', data)
  },
  errandsTaskFinish: (data) => {
    return request('/errandsTask/finish', true, 'post', data)
  },
  errandsTaskSuccess: (data) => {
    return request('/errandsTask/success', true, 'post', data)
  },
  activityVoteInfoList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/list', false, 'post', data)
  },
  activityVoteInfoJoinList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/joinList', false, 'post', data)
  },
  activityVoteInfoDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/detail', false, 'get', { id })
  },
  activityVoteInfoJoinDetail: (joinId) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/joinDetail', false, 'get', { joinId })
  },
  activityVoteInfoScoreToVotes: (activityId) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/scoreToVotes', false, 'get', { activityId })
  },
  activityVoteInfoFetchVoteNumber: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/fetchVoteNumber', false, 'post', data)
  },
  activityVoteInfoJoin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/join', false, 'post', data)
  },
  activityVoteInfoVote: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/vote', false, 'post', data)
  },
  activityVoteBlance: (token, activityId) => {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/balance', false, 'get', { token, activityId })
  },
  stringsToPlainText: (content, len = '') => {
    return request('/common/strings/plainText', true, 'post', { content, len })
  },
  blindBoxFriendsMatch: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/match', false, 'post', data)
  },
  blindBoxFriendsPush: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/push', false, 'post', data)
  },
  blindBoxFriendsPay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pay', false, 'post', data)
  },
  blindBoxFriendsChangeStatus: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/changeStatus', false, 'post', data)
  },
  blindBoxFriendsDelete: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/delete', false, 'post', data)
  },
  blindBoxFriendsPullLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pullLogs', false, 'post', data)
  },
  blindBoxFriendsPushLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pushLogs', false, 'post', data)
  },
  blindBoxFriendsRechargeRule: () => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/rechargeRule', false, 'get')
  },
  blindBoxFriendsBuyPullTimes: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/buyPullTimes', false, 'post', data)
  },
  blindBoxFriendsUnlock: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/unlock', false, 'post', data)
  },
  blindBoxFriendsBalance: (token) => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/balance', false, 'get', { token })
  },
  blindBoxFriendsSetting: () => {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/setting', false, 'get')
  },
  cpactivityInfoDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/detail', false, 'get', { id })
  },
  cpactivityUpdateUserInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/updateUserInfo', false, 'post', data)
  },
  cpactivityJoinDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/join', false, 'get', data)
  },
  cpactivityJoin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/join', false, 'post', data)
  },
  cpactivityJoinDynamics: (cpactivityId) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/joinDynamics', false, 'get', { cpactivityId })
  },
  cpactivityPay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/pay', false, 'post', data)
  },
  volcesArkCreateChatCompletion: (message) => {
    return request(COMMON_BASE_URL + subDomain + '/volcesArk/createChatCompletion', false, 'post', { message })
  },
  volcesArkChatCompletionResult: (key) => {
    return request(COMMON_BASE_URL + subDomain + '/volcesArk/result', false, 'get', { key })
  },
  fsmSetting: () => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/setting', false, 'get')
  },
  fsmDeviceModels: () => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/deviceModels', false, 'get')
  },
  fsmSaleOrderSubmit: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/submit', false, 'post', data)
  },
  fsmSaleOrderLeftNumber: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/leftNumber', false, 'get', data)
  },
  fsmSaleOrderList: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/list', false, 'post', data)
  },
  fsmSaleOrderInfo: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/info', false, 'get', data)
  },
  fsmCheck: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/check', false, 'post', data)
  },
  installOrderSubmit: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/submit', false, 'post', data)
  },
  installOrderList: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/list', false, 'post', data)
  },
  installOrderInfo: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/info', false, 'get', data)
  },
   installOrderShareBind: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/shareBind', false, 'post', data)
  },
  installOrderBind: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/bind', false, 'post', data)
  },
  fsmInstallOrderBindList: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderBind/list', false, 'post', data)
  },
  fsmInstallOrderBindExtendWarranty: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderBind/extendWarranty', false, 'post', data)
  },
  fsmInstallOrderSubsidyRecord: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderSubsidyRecord/list', false, 'post', data)
  },
  fsmReadProduct: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsm/readProduct', false, 'get', data)
  },
  fsmRepairSubmit: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/submit', false, 'post', data)
  },
  fsmRepairList: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/list', false, 'post', data)
  },
  fsmRepairInfo: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/info', false, 'get', data)
  },
  fsmRepairClose: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/close', false, 'post', data)
  },
  fsmRepairAdditionalInformation: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/additionalInformation', false, 'post', data)
  },
  fsmRepairUpload: data => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/upload', false, 'post', data)
  },
  compressImage: (src, quality) => {
    // https://developers.weixin.qq.com/miniprogram/dev/api/media/image/wx.compressImage.html
    return new Promise(function (resolve, reject) {
      wx.compressImage({
        src,
        quality,
        success: (res) => {
          resolve(res)
        },
        fail: (error) => {
          reject(error)
        },
      })
    })
  },
  fsmRepairReturnFactory: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/returnFactory', false, 'post', data)
  },
  activityMallInfoInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/activityMallInfo/info', false, 'get', data)
  },
  coachInfoList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/list', false, 'post', data)
  },
  coachInfoListReputation: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/listReputation', false, 'post', data)
  },
  coachInfoMy: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/my', false, 'get', data)
  },
  coachStudentList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/list/v2', false, 'post', data)
  },
  coachStudentPublicList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/publicList', false, 'post', data)
  },
  coachStudentMyCoachs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/myCoachs', false, 'post', data)
  },
  coachStudentDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/detail/v2', false, 'get', data)
  },
  trainingList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/list', false, 'post', data)
  },
  trainingPublicList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/publicList', false, 'post', data)
  },
  trainingSet: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/set', false, 'post', data)
  },
  trainingDel: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/del', false, 'post', data)
  },
  trainingItems: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/items', false, 'get', data)
  },
   trainingEnrollment: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/enrollment', false, 'get', data)
  },
  trainingEnrollmentSet: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/enrollment/set', false, 'post', data)
  },
  trainingComplete: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/complete', false, 'post', data)
  },
  trainingPhased: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/phased', false, 'post', data)
  },
  trainingPhasedSet: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/phased/set', false, 'post', data)
  },
  trainingOpposition: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/opposition', false, 'post', data)
  },
  trainingOppositionSet: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/opposition/set', false, 'post', data)
  },
  trainingMatch: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/match', false, 'post', data)
  },
  trainingMatchSet: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/training/match/set', false, 'post', data)
  },
  workSignList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workSign/list', false, 'post', data)
  },
  workSignSign: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workSign/sign', false, 'post', data)
  },
  riskAliyunGreenCheckText: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/riskAliyunGreen/check/text', false, 'post', data)
  },
  riskAliyunGreenCheckPic: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/riskAliyunGreen/check/pic', false, 'post', data)
  },
  vodBaseAuthAndAddress: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/vodBase/authAndAddress', false, 'post', data)
  },
  tournamentGroups: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/groups', false, 'get', data)
  },
  tournamentList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/list', false, 'post', data)
  },
  tournamentInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/info', false, 'get', data)
  },
  tournamentSchedule: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/schedule', false, 'post', data)
  },
  tournamentInfoSchedule: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/infoSchedule', false, 'get', data)
  },
  tournamentMembers: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/members', false, 'post', data)
  },
  tournamentJoin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/join', false, 'post', data)
  },
  tournamentDrawNumbers: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/draw', false, 'post', data)
  },
  tournamentMatchChart: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/matchChart', false, 'get', data)
  },
  tournamentSubmitScore: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/submitScore', false, 'post', data)
  },
  tournamentUpdateScore: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/updateScore', false, 'post', data)
  },
  tournamentMyJoinList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/myJoinList', false, 'post', data)
  }, 
  tournamentSetTable: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournament/setTable', false, 'post', data)
  },
  teacherInfoMy: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/teacherInfo/my', false, 'get', data)
  },
  teacherStudentList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/list', false, 'post', data)
  },
  teacherStudentListV2: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/v2/list', false, 'post', data)
  },
  teacherStudentSignLogsList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/myStudentSignLogs', false, 'post', data)
  },
  roomInfoList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/list', false, 'post', data)
  },
  roomInfoInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/info', false, 'get', data)
  },
  roomInfoSave: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/save', false, 'post', data)
  },
  roomInfoDel: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/del', false, 'post', data)
  },
  workDietList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/list', false, 'post', data)
  },
  workDietInfo: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/info', false, 'get', data)
  },
  workDietSave: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/save', false, 'post', data)
  },
  workDietDel: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/del', false, 'post', data)
  },
  workManageOtherList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/list', false, 'post', data)
  },
  workManageOtherAdd: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/add', false, 'post', data)
  },
  workManageOtherDel: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/del', false, 'post', data)
  },
  parentInfoMy: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/my', false, 'get', data)
  },
  parentInfoJoinKey: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/joinKey', false, 'get', data)
  },
  parentInfoJoin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/join', false, 'post', data)
  },
  parentStudentList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/list', false, 'post', data)
  },
  parentStudentSignLogsList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/myStudentSignLogs', false, 'post', data)
  },
  parentStudentDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/detail', false, 'get', data)
  },
  parentStudentMyParents: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/myParents', false, 'post', data)
  },
  gameNumberBombBegin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/begin', false, 'post', data)
  },
  gameNumberBombGuess: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/guess', false, 'post', data)
  },
  gameNumberBombLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/logs', false, 'post', data)
  },
  goodsBrandFavList: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/list', false, 'post', data)
  },
  goodsBrandFavAdd: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/add', false, 'post', data)
  },
  goodsBrandFavCheck: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/check', false, 'get', data)
  },
  goodsBrandFavDelete: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/delete', false, 'post', data)
  },
  trainingItemCategoryList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/trainingItemCategory/list', false, 'get', data)
  },
  trainingItemCategoryDetail: (id) => {
    return request(COMMON_BASE_URL + subDomain + '/trainingItemCategory/info', false, 'get', { id })
  },
  goodsOutofstockRegistration: data => {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/outofstockRegistration', false, 'post', data)
  },
  ventrataProducts: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/products', false, 'get', data)
  },
  ventrataProductDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/productDetail', false, 'get', data)
  },
  ventrataAvailability: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/availability', false, 'post', data)
  },
  ventrataBookings: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookings', false, 'post', data)
  },
  ventrataBookingsCancel: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsCancel', false, 'post', data)
  },
  ventrataBookingsConfirm: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsConfirm', false, 'post', data)
  },
  ventrataBookingsDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsDetail', false, 'get', data)
  },
  ventrataBookingsUpdate: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsUpdate', false, 'post', data)
  },
  dabAddressList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/dab/addressList', false, 'get', data)
  },
  dabAddressDetail: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/dab/addressDetail', false, 'get', data)
  },
  dabGetBusinessPartner: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/dab/getBusinessPartner', false, 'get', data)
  },
  dabGetInventories: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/dab/getInventories', false, 'get', data)
  },
  dabGetPrice: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/dab/getPrice', false, 'get', data)
  },
  yaduoBasicLogin: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yaduo/basicLogin', false, 'get', data)
  },
  yaduoUnbind: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/yaduo/unbind', false, 'post', data)
  },
  photoList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/photo/list', false, 'post', data)
  },
  photoBuyLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/photo/buyLogs', false, 'post', data)
  },
  photoBuyLogsLogs: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/photo/buyLogs/logs', false, 'get', data)
  },
  photoBuy: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/photo/buy', false, 'post', data)
  },
  photoPay: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/photo/pay', false, 'post', data)
  },
  tournamentScoreList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournamentScore/list', false, 'post', data)
  },
  tournamentScoreLogList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tournamentScore/logs', false, 'post', data)
  },
  centerUserAddressList: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/centerUserAddress/list', false, 'post', data)
  },
  tgBotAuthorize: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tg/bot/authorize', false, 'post', data)
  },
  tgBotPayStar: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/tg/bot/pay/star', false, 'post', data)
  },
  gameUserEnergyNeonBlockRush: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/gameUserEnergy/neonBlockRush', false, 'get', data)
  },
  neonBlockRushStart: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/start', false, 'post', data)
  },
  neonBlockRushFinish: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/finish', false, 'post', data)
  },
  neonBlockRushWeeklyLeaderboard: (data) => {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/weeklyLeaderboard', false, 'post', data)
  },
}
