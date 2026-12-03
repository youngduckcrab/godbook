---
title: 고계 방정식을 연립으로 바꾸기
title_en: Writing a Higher-Order Equation as a First-Order System
aliases: [n계 미분방정식, 고계 미분방정식의 해, 1계 연립으로 바꾸기, higher-order equation as a system, reduction to a first-order system]
kind: proposition
field: ordinary-differential-equations
msc: ["34A12", "34A34"]
level: undergrad
summary: "n계 방정식 y⁽ⁿ⁾ = H(t, y, y′, …, y⁽ⁿ⁻¹⁾) 와 그 해, 초깃값 문제를 정의하고, 마지막 성분만 H 이고 나머지는 상태 변수의 다음 성분인 연립 1계 방정식 x′ = F_H(t, x) 를 만든다. 해 f 에서 도함수들을 늘어놓은 곡선이 연립 방정식의 해이고, 거꾸로 연립 방정식의 해의 첫 성분이 n 번 미분가능한 해이며, 이 대응이 초깃값 문제의 해 사이에서 하나씩 맞는다는 것과, F_H 가 연속인 것은 H 가 연속일 때라는 것을 보인다."
requires: [mathematical-induction, real-number-arithmetic, interval, real-valued-function, derivative, higher-derivative, real-function-space, metric-space-examples, continuous-map, lipschitz-map, continuity-of-maps-into-rn, curves-and-mean-value-inequality, system-of-first-order-equations, exponential-function]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "3.1.3소절 Changing to first-order systems (pp.122–123), Example 3.1.4 (p.123); 3.1.5소절 Picard's theorem 의 끝 문단 (p.125); 1.1절 Example 1.1.6 (p.25); 3.1.6소절 연습문제 3.1.4, 3.1.5 (p.125), 3.1.103 (p.126); 0.2.4소절 Four fundamental equations (p.14); 3.1.3소절 Example 3.1.6 (p.123)"
    checked: original
    note: "출처 3.1.3소절(p.122)은 n계 방정식 y⁽ⁿ⁾ = F(y⁽ⁿ⁻¹⁾, …, y′, y, x) 에 새 변수 u₁, …, u_n 을 두어 u₁′ = u₂, …, u_{n−1}′ = u_n, u_n′ = F(u_n, …, u₁, x) 로 바꾸고, 연립을 푼 뒤 u₂ 부터 u_n 을 버리고 y = u₁ 로 두면 원래 방정식의 해라고 적는다. 출처는 Example 3.1.4(p.123)에서 u₃′ = u₂′′ = u₁′′′ 이라고 그 까닭을 적는다. 이 항목은 그 방향을 (2)에서 귀납으로 증명하고(첫 성분이 n 번 미분가능하다는 것을 포함한다), 거꾸로의 방향 (1)과 둘이 하나씩 맞는다는 (3)을 함께 진술한다. 출처는 독립 변수를 마지막 자리에 쓰고, 이 항목은 H(t, x) 로 처음 자리에 쓴다. 출처 3.1.5소절 끝(p.125)은 이 바꾸기로 연립 방정식의 존재와 유일성이 고계 방정식에도 옮겨진다고 적는다. 확인 질문 '연립 $x_1' = x_2$, $x_2' = 6t$의 해 $\\varphi(t) = (ttt, 3tt)$에서 얻는 2계 방정식의 해는 무엇인가?'는 출처 Example 1.1.6(p.25: x″ = t² 에 v = x′ 를 두어 1계 방정식 둘로 푼다)과 같은 꼴(오른쪽이 t 만의 함수인 2계 방정식)이다. 확인 질문 '3계 방정식 $y''' = ty + (y')^2$를 연립 1계 방정식으로 쓰면 무엇인가?'는 출처 Example 3.1.4(p.123, x‴ = 2x″ + 8x′ + x + t)와 연습문제 3.1.103(p.126, x‴ = x + t 를 1계 연립으로 쓰라)과 같은 꼴의 물음이고, 비선형인 오른쪽은 연습문제 3.1.5(p.125, x″ + y²y′ − x³ = sin(t) 등을 1계 연립으로 쓰라)와 같은 종류이다. 예시 '$y'' = y$를 평면의 연립 방정식으로'의 방정식과 해 exp 는 출처 2.1절(p.79)이 두 해 e^{kx}, e^{−kx} 와 함께 드는 y″ − k²y = 0 과 Example 2.2.1(p.85)의 같은 방정식에서 k = 1 인 것이고, Example 7.2.1(p.335)의 y″ − y = 0 과 같은 방정식이며, 0.2.4소절(p.14)의 y″ = k²y 와 그 일반해 C₁e^{kx} + C₂e^{−kx} 에서 k = 1 인 것이다. 출처 연습문제 3.1.4(p.125)는 ay″ + by′ + cy = f(x) 를 1계 연립으로 쓰라고 하며, 이 예시는 그 꼴이다. 확인 질문 '연립 $x_1' = x_2$, $x_2' = 6t$의 해 $\\varphi(t) = (ttt, 3tt)$에서 얻는 2계 방정식의 해는 무엇인가?'처럼 연립에서 고계 방정식으로 돌아가는 방향은 출처 Example 3.1.6(p.123)이 연립을 2계 방정식으로 바꾸어 푸는 것과 같은 방향이다. 반례 '첫 성분이 해여도 연립의 해가 아닌 곡선'의 방정식 y″ = 0 은 출처 연습문제 2.2.12(p.89, y″ = 0 의 일반해를 구하라)와 같은 방정식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.2절 Classification of differential equations, 식 (1.12)–(1.18) (pp.6–7), 연습문제 1.6 (p.8)"
    checked: original
    note: "출처는 (1.15)(p.6)의 꼴 x⁽ᵏ⁾ = f(t, x, x⁽¹⁾, …, x⁽ᵏ⁻¹⁾) 를 새 변수 y = (x, x⁽¹⁾, …, x⁽ᵏ⁻¹⁾) 로 (1.18)(p.7)의 1계 연립으로 바꾼다고 적는다. 출처의 해는 (1.14)에서 C^k 함수로 정의되고, 이 항목은 n 번 미분가능만 요구한다. 확인 질문 '3계 방정식 $y''' = ty + (y')^2$를 연립 1계 방정식으로 쓰면 무엇인가?'는 출처 연습문제 1.6(p.8, ẍ + t sin(ẋ) = x 와 ẍ = −y, ÿ = x 를 1계 연립으로 쓰라)과 같은 물음이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인((5)(ii) 증명이 선택 없이 되는지 통독). 자기 검토에서 거짓 문장 1건, 위치 1건, 출처 주장 6건, 이름 겹침 5건, 흐리던 설명 문장 10건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$, 곱집합 $\mathbb{R} \times \mathbb{R}^n$ 위의 거리, 연립 1계 미분방정식 $x' = F(t, x)$와 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 구간은 [[interval]]의 것이고, 실함수가 $k$번 미분가능하다는 것과 $k$계 도함수 $f^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $H : D \to \mathbb{R}$는 함수이다.

**도함수를 늘어놓은 곡선.** $I'$이 구간이고 실함수 $f : I' \to \mathbb{R}$가 $n - 1$번 미분가능하면, $t \in I'$마다 $k \in \{1, \dots, n\}$에서의 값이 $f^{(k-1)}(t)$인 $\mathbb{R}^n$의 원소가 정해진다([[real-function-space|(G)]]). $t$에서의 값이 이 원소인 곡선 $I' \to \mathbb{R}^n$을 $\Phi_f$로 쓴다. 곧
$$
\begin{aligned}
\Phi_f(t) = \bigl(&f(t), f'(t), \\
&\dots, f^{(n-1)}(t)\bigr)
\end{aligned}
$$
이다. $n = 1$이면 $\Phi_f(t) = f(t)e_1$이다.

**$n$계 미분방정식과 그 해.** 이 $H$로 정한 **$n$계 미분방정식**($n$th-order differential equation)을
$$
y^{(n)} = H\bigl(t, y, y', \dots, y^{(n-1)}\bigr)
$$
로 쓴다. 글자 $y$는 찾는 실함수의 이름일 뿐이다. $I'$이 구간이고 $f : I' \to \mathbb{R}$가 실함수일 때, $f$가 $I'$ 위에서 이 방정식의 **해**라는 것은 정확히 다음 셋이 모두 성립할 때이다.

- (a) $f$는 $n$번 미분가능하다.
- (b) 모든 $t \in I'$에서 $(t, \Phi_f(t)) \in D$이다.
- (c) 모든 $t \in I'$에서 $f^{(n)}(t) = H(t, \Phi_f(t))$이다.

(a)와 [[higher-derivative|고계 도함수]]의 (2)에 의해 $f$는 $n - 1$번 미분가능하므로 $\Phi_f$가 정해진다. $t_0$이 실수이고 $c \in \mathbb{R}^n$일 때 $f$가 $I'$ 위에서 **초깃값 문제**
$$
\begin{gathered}
y^{(n)} = H\bigl(t, y, \dots, y^{(n-1)}\bigr), \\
y(t_0) = c_1,\ \dots,\ y^{(n-1)}(t_0) = c_n
\end{gathered}
$$
의 **해**라는 것은 정확히 $t_0 \in I'$이고 $f$가 $I'$ 위에서 위 방정식의 해이며 $\Phi_f(t_0) = c$일 때이다.

**연립으로 바꾼 방정식.** $(t, x) \in D$에서의 값이, $k \in \{1, \dots, n - 1\}$에서의 값은 $x_{k+1}$이고 $n$에서의 값은 $H(t, x)$인 $\mathbb{R}^n$의 원소인 함수를 $F_H : D \to \mathbb{R}^n$로 쓴다. 곧
$$
\begin{aligned}
F_H(t, x) = \bigl(&x_2, x_3, \dots, x_n, \\
&H(t, x)\bigr)
\end{aligned}
$$
이고, $n = 1$이면 $F_H(t, x) = H(t, x)e_1$이다. 연립 1계 미분방정식 $x' = F_H(t, x)$를 성분으로 쓰면 $x_1' = x_2$, …, $x_{n-1}' = x_n$, $x_n' = H(t, x)$이다.

다음이 성립한다. 아래에서 $I'$은 구간이다.

1. (해에서 연립의 해로) $f : I' \to \mathbb{R}$가 $I'$ 위에서 $y^{(n)} = H(t, y, \dots, y^{(n-1)})$의 해이면 $\Phi_f$는 $I'$ 위에서 $x' = F_H(t, x)$의 해이다. $f$가 위 초깃값 문제의 해이면 $\Phi_f$는 $I'$ 위에서 초깃값 문제 $x' = F_H(t, x)$, $x(t_0) = c$의 해이다.
2. (연립의 해에서 해로) $\varphi : I' \to \mathbb{R}^n$이 $I'$ 위에서 $x' = F_H(t, x)$의 해이고 $f = \varphi_1$이라 하자. 그러면 $f$는 $n$번 미분가능하고, 모든 $k \in \{1, \dots, n\}$에서 $f^{(k-1)} = \varphi_k$이며, 따라서 $\Phi_f = \varphi$이다. $f$는 $I'$ 위에서 $y^{(n)} = H(t, y, \dots, y^{(n-1)})$의 해이다. $\varphi$가 초깃값 문제 $x' = F_H(t, x)$, $x(t_0) = c$의 해이면 $f$는 위 초깃값 문제의 해이다.
3. (하나씩 맞는다) $t_0$이 실수이고 $c \in \mathbb{R}^n$이라 하자. $I'$ 위에서 위 $n$계 초깃값 문제의 해 $f$마다 $\Phi_f$는 $I'$ 위에서 $x' = F_H(t, x)$, $x(t_0) = c$의 해이고, 이 연립 초깃값 문제의 해 $\varphi$마다 $\varphi_1$은 $n$계 초깃값 문제의 해이다. 또 $(\Phi_f)_1 = f$이고 $\Phi_{\varphi_1} = \varphi$이다. 따라서 두 초깃값 문제의 $I'$ 위의 해는 $f$와 $\Phi_f$로 하나씩 맞는다.
4. (연속) $F_H$가 연속인 것은 정확히 $H$가 연속일 때이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$, the metric on the product $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations $x' = F(t, x)$ and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations. Intervals are those of the entry on intervals, and "$k$ times differentiable" and the $k$th derivative $f^{(k)}$ of a real-valued function are those of the entry on higher derivatives. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and $H : D \to \mathbb{R}$ is a function.

**The curve of derivatives.** If $I'$ is an interval and the real-valued function $f : I' \to \mathbb{R}$ is $n - 1$ times differentiable, then for each $t \in I'$ there is the element of $\mathbb{R}^n$ whose value at $k \in \{1, \dots, n\}$ is $f^{(k-1)}(t)$. The curve $I' \to \mathbb{R}^n$ whose value at $t$ is this element is written $\Phi_f$; that is,
$$
\begin{aligned}
\Phi_f(t) = \bigl(&f(t), f'(t), \\
&\dots, f^{(n-1)}(t)\bigr).
\end{aligned}
$$
If $n = 1$, then $\Phi_f(t) = f(t)e_1$.

**$n$th-order differential equations and their solutions.** The **$n$th-order differential equation** given by $H$ is written
$$
y^{(n)} = H\bigl(t, y, y', \dots, y^{(n-1)}\bigr).
$$
The letter $y$ merely names the unknown real-valued function. For an interval $I'$ and a real-valued function $f : I' \to \mathbb{R}$, $f$ is a **solution** of this equation on $I'$ exactly when all three of the following hold.

- (a) $f$ is $n$ times differentiable.
- (b) $(t, \Phi_f(t)) \in D$ for every $t \in I'$.
- (c) $f^{(n)}(t) = H(t, \Phi_f(t))$ for every $t \in I'$.

By (a) and item (2) of the entry on higher derivatives, $f$ is $n - 1$ times differentiable, so $\Phi_f$ is defined. For a real number $t_0$ and $c \in \mathbb{R}^n$, $f$ is a **solution** on $I'$ of the **initial value problem**
$$
\begin{gathered}
y^{(n)} = H\bigl(t, y, \dots, y^{(n-1)}\bigr), \\
y(t_0) = c_1,\ \dots,\ y^{(n-1)}(t_0) = c_n
\end{gathered}
$$
exactly when $t_0 \in I'$, $f$ is a solution of the equation above on $I'$, and $\Phi_f(t_0) = c$.

**The equation written as a system.** Write $F_H : D \to \mathbb{R}^n$ for the function whose value at $(t, x) \in D$ is the element of $\mathbb{R}^n$ whose value at $k \in \{1, \dots, n - 1\}$ is $x_{k+1}$ and whose value at $n$ is $H(t, x)$; that is,
$$
\begin{aligned}
F_H(t, x) = \bigl(&x_2, x_3, \dots, x_n, \\
&H(t, x)\bigr),
\end{aligned}
$$
and if $n = 1$, then $F_H(t, x) = H(t, x)e_1$. In components the system $x' = F_H(t, x)$ reads $x_1' = x_2$, …, $x_{n-1}' = x_n$, $x_n' = H(t, x)$.

The following hold. Below, $I'$ is an interval.

1. (From solutions to solutions of the system) If $f : I' \to \mathbb{R}$ is a solution of $y^{(n)} = H(t, y, \dots, y^{(n-1)})$ on $I'$, then $\Phi_f$ is a solution of $x' = F_H(t, x)$ on $I'$. If $f$ is a solution of the initial value problem above, then $\Phi_f$ is a solution on $I'$ of the initial value problem $x' = F_H(t, x)$, $x(t_0) = c$.
2. (From solutions of the system to solutions) Let $\varphi : I' \to \mathbb{R}^n$ be a solution of $x' = F_H(t, x)$ on $I'$ and let $f = \varphi_1$. Then $f$ is $n$ times differentiable, $f^{(k-1)} = \varphi_k$ for every $k \in \{1, \dots, n\}$, and hence $\Phi_f = \varphi$. $f$ is a solution of $y^{(n)} = H(t, y, \dots, y^{(n-1)})$ on $I'$. If $\varphi$ is a solution of the initial value problem $x' = F_H(t, x)$, $x(t_0) = c$, then $f$ is a solution of the initial value problem above.
3. (One-to-one correspondence) Let $t_0$ be a real number and $c \in \mathbb{R}^n$. For every solution $f$ on $I'$ of the $n$th-order initial value problem above, $\Phi_f$ is a solution on $I'$ of $x' = F_H(t, x)$, $x(t_0) = c$, and for every solution $\varphi$ of this system initial value problem, $\varphi_1$ is a solution of the $n$th-order initial value problem. Moreover $(\Phi_f)_1 = f$ and $\Phi_{\varphi_1} = \varphi$. Hence the solutions on $I'$ of the two initial value problems correspond one to one via $f$ and $\Phi_f$.
4. (Continuity) $F_H$ is continuous exactly when $H$ is continuous.
:::

## 직관

$n$계 방정식은 함수의 $n$계 도함수를 그 함수와 낮은 계수의 도함수들로 정해 줍니다. 그런데 $f$, $f'$, …, $f^{(n-1)}$을 한꺼번에 하나의 상태로 보면, 그 상태가 어떻게 변하는지는 1계의 말로 적을 수 있습니다. $f$의 변화율은 $f'$, $f'$의 변화율은 $f''$이고, 이렇게 한 칸씩 올라가다 마지막 $f^{(n-1)}$의 변화율만 방정식이 정해 줍니다. 이것이 $F_H$의 모양입니다. 앞의 $n - 1$개 성분은 "다음 성분이 내 도함수"라는 말이고, 마지막 성분이 방정식 자신입니다.

움직이는 물체로 말하면, 가속도를 위치와 속도로 정해 주는 2계 방정식은 "위치와 속도의 쌍"이 변하는 1계 연립 방정식과 같습니다. 위치의 변화율은 속도이고, 속도의 변화율은 방정식이 주는 가속도입니다. 초깃값도 처음 위치 하나가 아니라 처음 위치와 처음 속도의 쌍이 됩니다.

거꾸로 갈 때는 조심할 곳이 하나 있습니다. 연립 방정식의 해 $\varphi$의 첫 성분만 보면, 그것이 $n$번 미분가능하다는 것은 처음에 알 수 없습니다. 연립 방정식의 앞쪽 식들이 "$\varphi_1$의 도함수가 $\varphi_2$, $\varphi_2$의 도함수가 $\varphi_3$, …"을 말해 주므로, 이것을 한 단계씩 쌓아 $\varphi_1$이 $n$번 미분가능하고 그 도함수들이 바로 $\varphi$의 성분들이라는 것을 얻습니다((2)). 아래 반례처럼 첫 성분이 $n$계 방정식의 해 $f$인 곡선이라도 연립 방정식의 해가 아닐 수 있습니다. 첫 성분이 $f$인 곡선 가운데 연립 방정식의 해는 (2)에 의해 $\Phi_f$뿐입니다.

## 증명

:::idea
(1)은 고계 도함수의 점화 $f^{(k)} = (f^{(k-1)})'$을 성분마다 읽은 것이다. (2)는 "$f^{(k-1)} = \varphi_k$"를 $k$에 대한 귀납으로 쌓고, 마지막 성분의 식이 $n$계 방정식이 된다.
:::

:::hint
연립 방정식의 $k$번째 식($k < n$)은 $\varphi_k' = \varphi_{k+1}$입니다. $f^{(k-1)} = \varphi_k$를 알면 $f^{(k-1)}$이 미분가능하고 그 도함수가 무엇인지 압니다.
:::

:::hint
(4)에서 $F_H$의 앞 $n - 1$개 성분 함수는 $H$와 상관없이 늘 연속입니다. $(t, x)$를 $x_{k+1}$로 보내는 함수를 사영과 좌표 함수의 합성으로 봅니다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호이다. $F_H(t, x)$의 $k$번째 값을 $F_{H,k}(t, x)$로 쓰면, $k < n$이면 $F_{H,k}(t, x) = x_{k+1}$이고 $F_{H,n}(t, x) = H(t, x)$이다.

**(1).** $f$가 해라고 하자. $k \in \{1, \dots, n\}$이라 하면 $k \le n$이고 (a)에 의해 $f$는 $n$번 미분가능하므로, 고계 (2)에 의해 $f$는 $k$번 미분가능하고 고계 (1)에 의해 $f^{(k-1)}$은 미분가능한 함수이며 $f^{(k)} = (f^{(k-1)})'$이다. $\Phi_f$의 $k$번째 성분 함수는 $f^{(k-1)}$이므로, 모든 $t \in I'$에서 $(\Phi_f)_k'(t) = f^{(k)}(t)$이다. $k < n$이면 이것은 $\Phi_f(t)$의 $k + 1$에서의 값, 곧 $F_{H,k}(t, \Phi_f(t))$이다. $k = n$이면 (c)에 의해 $f^{(n)}(t) = H(t, \Phi_f(t)) = F_{H,n}(t, \Phi_f(t))$이다. (b)는 연립 방정식의 해의 조건 (a)와 같으므로, 연립 (1)에 의해 $\Phi_f$는 $I'$ 위에서 $x' = F_H(t, x)$의 해이다. $f$가 초깃값 문제의 해이면 $t_0 \in I'$이고 $\Phi_f(t_0) = c$이므로 $\Phi_f$는 연립 초깃값 문제의 해이다.

**(2).** $\varphi$가 해이므로 연립 (1)에 의해 모든 $\varphi_k$는 미분가능한 함수이고, 모든 $t \in I'$에서 $k < n$이면 $\varphi_k'(t) = \varphi_{k+1}(t)$, $k = n$이면 $\varphi_n'(t) = H(t, \varphi(t))$이다. [[real-valued-function]]의 (2)에 의해 $k < n$이면 $\varphi_k' = \varphi_{k+1}$이다.

자연수 $i$에 대한 명제 $Q(i)$를 "$i \le n$이면 $f$는 $i - 1$번 미분가능하고 $f^{(i-1)} = \varphi_i$이다"로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다. $Q(1)$: $f$는 언제나 $0$번 미분가능하고 고계 (1)에 의해 $f^{(0)} = f = \varphi_1$이다. $Q(i)$를 가정하고 $i + 1 \le n$이라 하자. 그러면 $i \le n$이고 $i < n$이므로, $Q(i)$에 의해 $f$는 $i - 1$번 미분가능하고 $f^{(i-1)} = \varphi_i$이며, $\varphi_i$는 미분가능한 함수이고 $\varphi_i' = \varphi_{i+1}$이다. 고계 (2)에 의해 $f$는 $i$번 미분가능하고, 고계 (1)에 의해 $f^{(i)} = (f^{(i-1)})' = \varphi_i' = \varphi_{i+1}$이다. 이것이 $Q(i + 1)$이다. 따라서 모든 $k \in \{1, \dots, n\}$에서 $Q(k)$에 의해 $f$는 $k - 1$번 미분가능하고 $f^{(k-1)} = \varphi_k$이다.

특히 $f$는 $n - 1$번 미분가능하고 $\Phi_f$의 $k$번째 성분 함수는 $f^{(k-1)} = \varphi_k$이므로 $\Phi_f = \varphi$이다. 또 $f^{(n-1)} = \varphi_n$은 미분가능한 함수이므로 고계 (2)에 의해 $f$는 $n$번 미분가능하고, 고계 (1)에 의해 모든 $t$에서 $f^{(n)}(t) = \varphi_n'(t) = H(t, \varphi(t)) = H(t, \Phi_f(t))$이다. 연립 방정식의 해의 조건 (a)에 의해 모든 $t$에서 $(t, \Phi_f(t)) = (t, \varphi(t)) \in D$이다. 그러므로 $f$는 (a), (b), (c)를 만족한다. $\varphi$가 연립 초깃값 문제의 해이면 $t_0 \in I'$이고 $\Phi_f(t_0) = \varphi(t_0) = c$이므로 $f$는 $n$계 초깃값 문제의 해이다.

**(3).** 앞의 두 문장은 (1)과 (2)이다. $\Phi_f$의 첫 성분 함수는 $f^{(0)} = f$이고, (2)에 의해 $\Phi_{\varphi_1} = \varphi$이다. 그러므로 $f$를 $\Phi_f$로 보내는 대응과 $\varphi$를 $\varphi_1$로 보내는 대응은 서로의 역이다.

**(4).** $D$에는 [[metric-space-examples]]의 (4)의 최대 거리의 부분공간 거리를 준다. $k < n$이라 하자. 사영 $\mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n$은 [[lipschitz-map|립시츠 사상]]의 (6)의 (iv)에 의해 $1$-립시츠이고, 같은 항목의 (5)에 의해 그것을 $D$로 제한한 것도 $1$-립시츠이다. $\mathbb{R}^n$의 $(k + 1)$번째 좌표 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $1$-립시츠이다. 같은 항목의 (4)에 의해 두 함수의 합성 $F_{H,k}$는 $1$-립시츠이고, (3)에 의해 연속이다. $F_{H,n} = H$이다. ℝᵐ 값 함수의 연속의 (1)에 의해 $F_H$가 연속인 것은 정확히 모든 성분 함수 $F_{H,k}$가 연속일 때이고, 앞의 $n - 1$개는 늘 연속이므로 이것은 정확히 $H$가 연속일 때이다. $n = 1$이면 앞의 성분이 없고 같은 판정이 바로 결론을 준다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' = y$를 평면의 연립 방정식으로]
$n = 2$, $D = \mathbb{R} \times \mathbb{R}^2$, $H(t, x) = x_1$이라 하면 $n$계 방정식은 $y'' = y$이고, 연립으로 바꾼 방정식은 $F_H(t, x) = (x_2, x_1)$, 곧 $x_1' = x_2$, $x_2' = x_1$입니다.

지수함수 $\exp$는 [[exponential-function|지수함수]]의 (3)에 의해 미분가능하고 $\exp' = \exp$이므로, [[higher-derivative|고계 도함수]]의 (9)에 의해 무한 번 미분가능하고 $\exp'' = \exp$입니다. 그래서 $\exp$는 $\mathbb{R}$ 위에서 $y'' = y$의 해이고, (1)에 의해 $\Phi_{\exp}(t) = (\exp(t), \exp(t))$는 연립 방정식의 해입니다. 실제로 두 성분의 도함수가 각각 다른 성분과 같습니다. 지수함수의 (1)에 의해 $\exp(0) = 1$이므로, 이것은 초깃값 $y(0) = 1$, $y'(0) = 1$에 맞는 해이고, 연립의 초깃값은 $x(0) = (1, 1)$입니다.
:::

:::counterexample[첫 성분이 해여도 연립의 해가 아닌 곡선]
$n = 2$, $D = \mathbb{R} \times \mathbb{R}^2$, $H$가 상수 $0$이라 하면 방정식은 $y'' = 0$이고 연립으로 바꾼 방정식은 $x_1' = x_2$, $x_2' = 0$입니다. $f(t) = t$는 [[derivative]]의 (1)에 의해 $f' = 1$이고 $f'$도 미분가능한 함수로서 도함수가 $0$이므로, [[higher-derivative|고계 도함수]]의 (2)와 (1)에 의해 두 번 미분가능하고 $f'' = 0$인 해이며, (1)에 의해 $\Phi_f(t) = (t, 1)$은 연립의 해입니다.

곡선 $\psi(t) = (t, 0)$의 첫 성분도 같은 해 $f$이지만, $\psi$는 연립의 해가 아닙니다. 첫째 식이 $\psi_1' = \psi_2$를 요구하는데 $\psi_1' = 1$이고 $\psi_2 = 0$입니다. (3)이 맞추는 것은 $f$와 $\Phi_f$이지, 첫 성분이 $f$인 아무 곡선이 아닙니다.
:::

## 확인 질문

:::check[3계 방정식 $y''' = ty + (y')^2$를 연립 1계 방정식으로 쓰면 무엇인가?]
$n = 3$, $D = \mathbb{R} \times \mathbb{R}^3$, $H(t, x) = tx_1 + x_2x_2$로 둡니다. 연립으로 바꾼 방정식은 $F_H(t, x) = (x_2, x_3, tx_1 + x_2x_2)$, 곧 $x_1' = x_2$, $x_2' = x_3$, $x_3' = tx_1 + x_2x_2$입니다. (3)에 의해 그 해의 첫 성분이 3계 방정식의 해이고, 둘째·셋째 성분은 그 해의 $1$계·$2$계 도함수입니다.
:::

:::check[연립 $x_1' = x_2$, $x_2' = 6t$의 해 $\varphi(t) = (ttt, 3tt)$에서 얻는 2계 방정식의 해는 무엇인가?]
이 연립은 $n = 2$, $H(t, x) = 6t$인 $F_H$입니다. 먼저 $\varphi$가 해인지 봅니다. $\varphi_1' = 3tt = \varphi_2$이고 $\varphi_2' = 6t$이므로 해입니다. (2)에 의해 $f(t) = ttt$는 두 번 미분가능하고 $f' = \varphi_2$이며 $y'' = 6t$의 해입니다. 실제로 $f''(t) = 6t$입니다.
:::
