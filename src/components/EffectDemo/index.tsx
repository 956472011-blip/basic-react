import { useState, useEffect } from "react";
import "./EffectDemo.css";

/* ============================================================
 * useEffect 深入学习 —— 4 个核心场景
 *
 * 1. 基础副作用 —— 组件挂载时执行一次
 * 2. 依赖数组   —— 依赖变化时重新执行
 * 3. 清理函数   —— 组件卸载或依赖变化前执行清理
 * 4. fetch 请求 —— 用 useEffect 发起网络请求
 * ============================================================ */

/* ----------------------------------------------------------
 * 1. 基础副作用 —— 组件挂载时执行一次（空依赖数组）
 *
 * useEffect 接收一个回调函数，React 会在渲染完成后调用它。
 * 传空数组 [] 意味着：只在挂载时执行一次，不再重复执行。
 * 不传数组则每次渲染都会执行。
 * ---------------------------------------------------------- */
function MountEffect() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 这个函数在组件首次渲染到 DOM 后执行
    setMounted(true);
    console.log("[MountEffect] 组件已挂载！");
  }, []); // ← 空依赖数组 = 只执行一次

  return (
    <div className="demo-sub-card">
      <h4>1. 基础副作用（挂载时执行一次）</h4>
      <p>
        {mounted
          ? "✅ 组件已挂载，useEffect 已执行（看控制台）"
          : "⏳ 等待挂载..."}
      </p>
      <p>
        <small>useEffect(() =&gt; &#123;...&#125;, []) — 空数组表示只执行一次</small>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 2. 依赖数组 —— 依赖变化时重新执行 effect
 *
 * 依赖数组里的变量每次渲染后都会被检查：
 * 如果某个依赖的值和上次不同，effect 就会重新执行。
 * 这是 useEffect 最常用的模式。
 * ---------------------------------------------------------- */
function DependencyEffect() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);

  // 当 count 或 multiplier 变化时，重新计算并打印
  useEffect(() => {
    const result = count * multiplier;
    console.log(`[DependencyEffect] ${count} × ${multiplier} = ${result}`);
  }, [count, multiplier]); // ← 依赖数组：count 或 multiplier 变化时重新执行

  return (
    <div className="demo-sub-card">
      <h4>2. 依赖数组（依赖变化时重新执行）</h4>
      <p>
        count = <strong>{count}</strong>，multiplier = <strong>{multiplier}</strong>
      </p>
      <div className="button-group">
        <button className="primary-button" onClick={() => setCount(c => c + 1)}>
          count +1
        </button>
        <button className="primary-button" onClick={() => setMultiplier(m => m + 1)}>
          multiplier +1
        </button>
      </div>
      <p>
        <small>点按钮看控制台：两个依赖任意一个变化，effect 都会重新执行</small>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 3. 清理函数 —— 组件卸载或依赖变化前执行清理
 *
 * useEffect 的回调函数可以返回一个函数，这个返回的函数就是"清理函数"。
 * React 会在以下时机调用它：
 *   a) 组件卸载时
 *   b) 依赖变化、effect 重新执行前（先清理上一次的 effect）
 *
 * 常见用途：清除定时器、取消订阅、中止网络请求
 * ---------------------------------------------------------- */
function CleanupEffect() {
  const [visible, setVisible] = useState(true);
  const [seconds, setSeconds] = useState(0);

  return (
    <div className="demo-sub-card">
      <h4>3. 清理函数（定时器示例）</h4>
      <div className="button-group">
        <button className="primary-button" onClick={() => setVisible(v => !v)}>
          {visible ? "隐藏计时器" : "显示计时器"}
        </button>
      </div>
      {visible ? <Timer onTick={setSeconds} /> : <p>计时器已卸载（看控制台）</p>}
      <p>
        <small>隐藏时清理函数执行，定时器被 clearInterval 清除</small>
      </p>
      {visible ? (
        <p className="timer-display">已计时：{seconds} 秒</p>
      ) : null}
    </div>
  );
}

// 子组件：带清理的定时器
function Timer({ onTick }: { onTick: (s: number) => void }) {
  const [localSeconds, setLocalSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setLocalSeconds(prev => {
        const next = prev + 1;
        onTick(next);
        return next;
      });
    }, 1000);

    console.log("[Timer] 定时器已启动");

    // ↓ 这就是清理函数 —— 组件卸载时调用
    return () => {
      clearInterval(id);
      console.log("[Timer] 定时器已清理（组件卸载）");
    };
  }, [onTick]); // 依赖 onTick（稳定引用时只执行一次）

  return <p className="timer-running">⏱️ 计时中：{localSeconds} 秒</p>;
}

/* ----------------------------------------------------------
 * 4. fetch 请求 —— 用 useEffect 发起网络请求
 *
 * 最常见的 useEffect 场景：组件挂载后请求数据。
 * 注意：
 *   a) 要处理 loading 和 error 状态
 *   b) 要用清理函数处理"竞态"（组件卸载后不再 setState）
 *   c) 实际项目中推荐用 React Query 代替手动 fetch
 * ---------------------------------------------------------- */
function FetchEffect() {
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false; // 用于处理竞态的标志

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        // 请求一个免费的公开 API
        const res = await fetch("https://api.github.com/zen");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        if (!cancelled) {
          setData(text);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "请求失败");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // 清理：如果组件卸载了，就不要再 setState
    return () => {
      cancelled = true;
    };
  }, []); // 挂载时请求一次

  return (
    <div className="demo-sub-card">
      <h4>4. fetch 请求（组件挂载后请求数据）</h4>
      {loading ? (
        <p>⏳ 正在请求 GitHub Zen API...</p>
      ) : error ? (
        <p className="error-text">❌ 请求失败：{error}</p>
      ) : (
        <p>📡 GitHub Zen：{data}</p>
      )}
      <p>
        <small>用 cancelled 标志避免组件卸载后 setState；实际项目推荐 React Query</small>
      </p>
    </div>
  );
}

/* ============================================================
 * 主演示组件
 * ============================================================ */
export function EffectDemo() {
  return (
    <div className="effect-demo">
      <h2>useEffect 深入练习</h2>
      <p>以下 4 个卡片分别演示 useEffect 的核心用法</p>

      <MountEffect />
      <DependencyEffect />
      <CleanupEffect />
      <FetchEffect />
    </div>
  );
}
