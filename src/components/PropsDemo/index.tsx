import './PropsDemo.css';

import { type ReactNode, type InputHTMLAttributes } from "react";

/* ----------------------------------------------------------
 * 1. children prop —— 组合模式
 * 父组件把任意内容"塞进"子组件的插槽里
 * ---------------------------------------------------------- */
interface CardProps {
  title: string;
  children: ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div className="demo-card">
      <h3>{title}</h3>
      <div className="demo-card-body">{children}</div>
    </div>
  );
}

/* ----------------------------------------------------------
 * 2. Props 默认值 —— 解构时赋默认值（推荐写法）
 * ---------------------------------------------------------- */
interface GreetingProps {
  name: string;
  enthusiasm?: number;
}

function Greeting({ name, enthusiasm = 1 }: GreetingProps) {
  const marks = "!".repeat(enthusiasm);
  return (
    <p>
      你好，{name}
      {marks}
    </p>
  );
}

/* ----------------------------------------------------------
 * 3. 条件 Props（联合类型 / discriminated union）
 *    variant === "text" → 只需 label
 *    variant === "icon" → 还需要 icon
 * ---------------------------------------------------------- */
type ButtonProps =
  | { variant: "text"; label: string; onClick: () => void }
  | { variant: "icon"; label: string; icon: string; onClick: () => void };

function SmartButton(props: ButtonProps) {
  if (props.variant === "icon") {
    return (
      <button className="primary-button" onClick={props.onClick} aria-label={props.label}>
        {props.icon}
      </button>
    );
  }
  return (
    <button className="primary-button" onClick={props.onClick}>
      {props.label}
    </button>
  );
}

/* ----------------------------------------------------------
 * 4. Props 透传（spread props）
 *    原生 HTML 属性通过 ...rest 原封不动传给内部元素
 * ---------------------------------------------------------- */
interface StyledInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function StyledInput({ label, ...rest }: StyledInputProps) {
  return (
    <label className="styled-input-label">
      {label}
      <input className="styled-input" {...rest} />
    </label>
  );
}

/* ----------------------------------------------------------
 * 5. 回调 Props —— 子 → 父 通信
 *    父传函数给子，子在适当时机调用它
 * ---------------------------------------------------------- */
interface CounterProps {
  initialValue?: number;
  onChange: (newValue: number) => void;
}

function Counter({ initialValue = 0, onChange }: CounterProps) {
  const handleClick = () => {
    const next = initialValue + 1;
    onChange(next);
  };

  return (
    <button className="primary-button" onClick={handleClick}>
      点击次数：{initialValue}
    </button>
  );
}

/* ============================================================
 * 主演示组件
 * ============================================================ */
export function PropsDemo() {
  const handleCounterChange = (newValue: number) => {
    console.log("Counter changed:", newValue);
  };

  return (
    <div className="props-demo">
      <h2>Props 深入练习</h2>
      <p>以下 5 个卡片分别演示 Props 的核心概念</p>

      <Card title="1. children prop">
        <p>这段内容是通过 children 传进来的！</p>
        <Greeting name="同学" enthusiasm={3} />
      </Card>

      <Card title="2. Props 默认值">
        <Greeting name="默认热情度" />
        <Greeting name="超高热情度" enthusiasm={5} />
        <p><small>第一个没传 enthusiasm，默认值为 1；第二个传了 5</small></p>
      </Card>

      <Card title="3. 条件 Props（联合类型）">
        <SmartButton variant="text" label="文字按钮" onClick={() => alert("文字按钮被点击")} />
        <SmartButton variant="icon" label="图标按钮" icon="🚀" onClick={() => alert("图标按钮被点击")} />
        <p><small>variant=&quot;text&quot; 只需 label；variant=&quot;icon&quot; 还需要 icon</small></p>
      </Card>

      <Card title="4. Props 透传（spread）">
        <StyledInput
          label="姓名"
          placeholder="请输入姓名"
          onChange={(e) => console.log("输入:", e.target.value)}
        />
        <StyledInput
          label="密码"
          type="password"
          placeholder="请输入密码"
          onChange={(e) => console.log("密码:", e.target.value)}
        />
        <p><small>placeholder、type、onChange 等原生属性通过 ...rest 透传</small></p>
      </Card>

      <Card title="5. 回调 Props（子→父通信）">
        <Counter initialValue={0} onChange={handleCounterChange} />
        <p><small>点击按钮后，子组件调用 onChange 回调通知父组件</small></p>
      </Card>
    </div>
  );
}
