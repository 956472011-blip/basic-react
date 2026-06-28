/* ============================================================
 * axios 实例 + 拦截器
 *
 * 实际项目中，我们不会直接用 axios.get()，
 * 而是创建一个"实例"，统一配置 baseURL、超时、拦截器。
 * 这样每个请求自动带上公共配置，不用重复写。
 * ============================================================ */

import axios from "axios";

// 1. 创建 axios 实例
const http = axios.create({
  // baseURL: 所有请求的公共前缀
  // 比如 baseURL = "https://api.example.com"
  // 调用 http.get("/users") 实际请求 https://api.example.com/users
  baseURL: "https://api.github.com",

  // timeout: 请求超时时间（毫秒），超过就自动取消
  timeout: 10_000, // 10 秒
});

// 2. 请求拦截器 —— 在请求发出前执行
//    最常见用途：自动加 token
http.interceptors.request.use(
  (config) => {
    // 假设你有一个 getToken() 函数获取登录 token
    // const token = getToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // 学习阶段：只打印日志，让你看到每次请求的 URL
    console.log(`[axios 请求] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);

    return config; // 必须返回 config，否则请求不会发出
  },
  (error) => {
    // 请求配置出错时走这里（很少触发）
    return Promise.reject(error);
  }
);

// 3. 响应拦截器 —— 在收到响应后执行
//    最常见用途：统一处理错误码、提取 data
http.interceptors.response.use(
  (response) => {
    // 2xx 状态码走这里
    // response.data 是 axios 自动解析的 JSON
    // 很多团队习惯在这里直接返回 response.data，这样调用方不用再 .data
    console.log(`[axios 响应] ${response.config.url} → 状态 ${response.status}`);
    return response;
  },
  (error) => {
    // 非 2xx 状态码走这里（axios 和 fetch 的关键区别！）
    // fetch 的 4xx/5xx 不会抛错，axios 会自动抛错进这里
    if (error.response) {
      // 服务器返回了响应，但状态码是 4xx/5xx
      const status = error.response.status;
      if (status === 401) {
        console.warn("[axios] 未授权，需要重新登录");
        // window.location.href = "/login";
      } else if (status === 404) {
        console.warn("[axios] 请求的资源不存在");
      } else {
        console.error(`[axios] 请求失败，状态码: ${status}`);
      }
    } else if (error.code === "ERR_CANCELED") {
      console.log("[axios] 请求被取消");
    } else {
      console.error("[axios] 网络错误，请检查网络连接");
    }

    return Promise.reject(error);
  }
);

export default http;
