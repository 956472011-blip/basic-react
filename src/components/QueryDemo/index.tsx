import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import http from "../../services/http";
import "./QueryDemo.css";

/* ============================================================
 * axios + React Query 实战学习 —— 5 个核心概念
 *
 * 1. useQuery + axios     —— 最基本的查询模式
 * 2. Loading / Error 状态 —— React Query 自动管理
 * 3. 缓存与 staleTime     —— 数据什么时候重新请求
 * 4. useMutation          —— 提交/修改数据（POST/PUT/DELETE）
 * 5. 手动刷新 invalidate  —— mutation 后刷新列表
 * ============================================================ */

/* ----------------------------------------------------------
 * 1. useQuery + axios —— 最基本的查询模式
 *
 * React Query 的 useQuery 用来获取数据（GET 请求）。
 * queryFn 里用 axios 发请求，React Query 自动管理
 * loading、error、缓存、重试。
 *
 * 对比之前 EffectDemo 里手动 fetch 的写法：
 *   手动：自己写 loading/error/竞态处理 → 几十行代码
 *   React Query：一行 useQuery → 全自动
 * ---------------------------------------------------------- */

// 请求 GitHub 一个用户的公开信息
async function getUser() {
  const res = await http.get("/users/octocat");
  return res.data; // axios 自动解析 JSON，res.data 就是响应体
}

function QueryBasic() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["github-user", "octocat"], // 缓存键，唯一标识这个查询
    queryFn: getUser,                      // 请求函数
  });

  return (
    <div className="demo-sub-card">
      <h4>1. useQuery + axios 基本查询</h4>
      {isLoading ? (
        <p>⏳ 正在请求 GitHub API...</p>
      ) : error ? (
        <p className="error-text">❌ 请求失败：{error.message}</p>
      ) : data ? (
        <div className="user-info">
          <img src={data.avatar_url} alt={data.login} className="user-avatar" />
          <div>
            <p><strong>{data.name}</strong></p>
            <p>{data.bio || "No bio"}</p>
            <p>公开仓库数：<strong>{data.public_repos}</strong></p>
            <p>关注者：<strong>{data.followers}</strong></p>
          </div>
        </div>
      ) : null}
      <p><small>queryKey = 缓存键；queryFn 用 axios 发 GET 请求；React Query 自动管 loading/error</small></p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 2. Loading / Error 状态 —— React Query 自动管理
 *
 * useQuery 返回的状态对象包含很多字段：
 *   isLoading  — 首次加载（还没有缓存数据）
 *   isFetching — 正在请求（包括后台刷新）
 *   error      — 请求失败的错误信息
 *   data       — 成功的响应数据
 *   isSuccess  — 请求成功
 *   isError    — 请求失败
 *
 * 这些状态不需要你手动 useState，React Query 全自动管理。
 * ---------------------------------------------------------- */

async function getRepos() {
  const res = await http.get("/users/octocat/repos?per_page=5");
  return res.data;
}

function QueryStates() {
  const { data, isLoading, isFetching, error, isError, isSuccess } = useQuery({
    queryKey: ["github-repos", "octocat"],
    queryFn: getRepos,
  });

  return (
    <div className="demo-sub-card">
      <h4>2. Loading / Error 状态自动管理</h4>
      <div className="state-badges">
        <span className={isSuccess ? "badge badge-success" : "badge badge-muted"}>isSuccess</span>
        <span className={isLoading ? "badge badge-warning" : "badge badge-muted"}>isLoading</span>
        <span className={isFetching ? "badge badge-warning" : "badge badge-muted"}>isFetching</span>
        <span className={isError ? "badge badge-danger" : "badge badge-muted"}>isError</span>
      </div>
      {isError ? (
        <p className="error-text">❌ {error?.message}</p>
      ) : isLoading ? (
        <p>⏳ 首次加载...</p>
      ) : data ? (
        <ul className="repo-list">
          {data.map((repo: { id: number; name: string; description: string }) => (
            <li key={repo.id}>
              <strong>{repo.name}</strong>
              <span>{repo.description || "No description"}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p><small>isLoading = 首次加载；isFetching = 正在请求（含后台刷新）；这些状态 React Query 全自动</small></p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 3. 缓存与 staleTime —— 数据什么时候重新请求
 *
 * React Query 的核心优势是缓存：
 *   - 默认 staleTime = 0 → 数据一拿到就标记为"过期"，下次组件挂载会后台刷新
 *   - 设置 staleTime = 30_000 → 30 秒内认为数据是"新鲜的"，不会重新请求
 *   - gcTime = 缓存多久后删除（默认 5 分钟）
 *
 * 4 种刷新时机：
 *   mount     — 组件挂载时（如果数据 stale）
 *   windowFocus — 窗口重新获得焦点时（如果数据 stale）
 *   network   — 网络从离线恢复在线时
 *   manual    — 手动 invalidateQueries()
 * ---------------------------------------------------------- */

async function getZen() {
  const res = await http.get("/zen");
  return res.data;
}

function QueryCache() {
  const { data, isLoading, isFetching, dataUpdatedAt } = useQuery({
    queryKey: ["github-zen"],
    queryFn: getZen,
    staleTime: 30_000, // 30 秒内不会重新请求
  });

  const timeStr = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "暂无";

  return (
    <div className="demo-sub-card">
      <h4>3. 缓存与 staleTime</h4>
      {isLoading ? (
        <p>⏳ 首次加载...</p>
      ) : (
        <div>
          <p>📡 GitHub Zen：{data}</p>
          <p>缓存更新时间：<strong>{timeStr}</strong></p>
          <p>当前状态：{isFetching ? "🔄 后台刷新中" : "✅ 数据新鲜"}</p>
        </div>
      )}
      <p><small>staleTime = 30 秒 → 30 秒内不会重新请求；你可以切换页面再回来试试，数据不会重新加载</small></p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 4. useMutation —— 提交/修改数据（POST/PUT/DELETE）
 *
 * useQuery 只用来"读"数据，useMutation 用来"写"数据。
 * 它不自动执行，需要你手动调用 mutation()。
 * 适用于：提交表单、创建资源、更新数据、删除数据。
 * ---------------------------------------------------------- */

// 用 GitHub API 搜索仓库（POST-like 行为，这里用 GET 模拟搜索）
async function searchRepo(keyword: string) {
  const res = await http.get(`/search/repositories?q=${keyword}&per_page=3`);
  return res.data.items;
}

function QueryMutation() {
  const [keyword, setKeyword] = useState("react");
  const [searched, setSearched] = useState(false);

  const mutation = useMutation({
    mutationFn: searchRepo,
    onSuccess: () => {
      setSearched(true);
    },
  });

  const handleSearch = () => {
    if (keyword.trim()) {
      mutation.mutate(keyword.trim());
    }
  };

  return (
    <div className="demo-sub-card">
      <h4>4. useMutation（手动触发请求）</h4>
      <div className="search-bar">
        <input
          className="styled-input"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索仓库关键词"
        />
        <button
          className="primary-button"
          onClick={handleSearch}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "搜索中..." : "搜索"}
        </button>
      </div>
      {mutation.isError ? (
        <p className="error-text">❌ 搜索失败：{mutation.error.message}</p>
      ) : mutation.isSuccess ? (
        <ul className="repo-list">
          {mutation.data.map((repo: { id: number; full_name: string; description: string }) => (
            <li key={repo.id}>
              <strong>{repo.full_name}</strong>
              <span>{repo.description || "No description"}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p><small>useMutation 不自动执行，调用 mutate() 才触发；isPending = 正在请求；onSuccess = 成功回调</small></p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 5. 手动刷新 invalidate —— mutation 后刷新列表
 *
 * 最常见的场景：提交了一个新数据后，需要让列表刷新。
 * useQueryClient().invalidateQueries() 可以标记某个 queryKey 为"过期"，
 * 正在使用该 queryKey 的组件会自动重新请求。
 * ---------------------------------------------------------- */

async function getEmoji() {
  const res = await http.get("/emojis");
  // 返回前 8 个 emoji 的名字
  return Object.keys(res.data).slice(0, 8);
}

function QueryInvalidate() {
  const queryClient = useQueryClient();

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["github-emojis"],
    queryFn: getEmoji,
  });

  const handleRefresh = () => {
    // invalidateQueries 标记缓存为"过期"
    // React Query 发现数据过期 → 自动重新请求
    queryClient.invalidateQueries({ queryKey: ["github-emojis"] });
  };

  return (
    <div className="demo-sub-card">
      <h4>5. invalidateQueries 手动刷新</h4>
      {isLoading ? (
        <p>⏳ 首次加载...</p>
      ) : data ? (
        <div>
          <ul className="emoji-list">
            {data.map((name: string) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p>状态：{isFetching ? "🔄 正在刷新..." : "✅ 数据新鲜"}</p>
        </div>
      ) : null}
      <button className="primary-button" onClick={handleRefresh}>
        手动刷新缓存
      </button>
      <p><small>invalidateQueries 标记缓存过期 → React Query 自动重新请求；这是 mutation 后刷新列表的标准方式</small></p>
    </div>
  );
}

/* ============================================================
 * 主演示组件
 * ============================================================ */
export function QueryDemo() {
  return (
    <div className="query-demo">
      <h2>axios + React Query 实战</h2>
      <p>以下 5 个卡片演示 React Query + axios 的核心用法，打开控制台看请求日志</p>

      <QueryBasic />
      <QueryStates />
      <QueryCache />
      <QueryMutation />
      <QueryInvalidate />
    </div>
  );
}
