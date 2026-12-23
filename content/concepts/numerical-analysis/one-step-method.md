---
title: 한 단계 방법과 국소 절단오차
title_en: One-Step Methods and Local Truncation Error
aliases: [한 단계 방법, 증분함수, 수치해, 대역 오차, 국소 절단오차, 적합한 방법, 방법의 차수, one-step method, increment function, global error, local truncation error, consistency, order of a method]
kind: definition
field: numerical-analysis
msc: ["65L05", "65L70"]
level: undergrad
summary: "미분방정식 x′ = F(t, x) 의 해를 일정한 간격 h 의 시각에서 어림하는 점화식 X_{k+1} = X_k + hΦ(t_k, X_k) 를 증분함수 Φ 로 정하고, 그 수치해가 정확히 하나라는 것을 보인다. 해를 점화식에 넣었을 때 남는 양인 국소 절단오차와, 구간을 N 등분할 때의 대역 오차, 적합한 방법, 차수가 적어도 p 인 방법을 정의한다. 연립 방정식으로 진술하고 스칼라 방정식의 점화식이 n = 1 인 경우와 맞는다는 것, F 의 매끄러움에서 해의 매끄러움을 얻는 것을 보인다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, recursion-theorem, mathematical-induction, limit-of-sequence, maximum-of-finite-set, uniform-partition, real-function-space, standard-basis, norm-in-inner-product-space, finite-sum-of-vectors, continuous-map, composition-of-continuous-maps, continuity-of-maps-into-rn, rn-identifications-and-concatenation, curves-and-mean-value-inequality, total-derivative, jacobian-matrix, chain-rule-along-a-curve, continuously-differentiable-map, k-times-continuously-differentiable, k-times-continuously-differentiable-curve, system-of-first-order-equations]
sources:
  - ref: vaes-numerical-analysis
    loc: "One-step methods, notes/mainmatter/odes.typ:331-347; Analysis of general one-step methods, notes/mainmatter/odes.typ:510-536; Local truncation error and consistency, notes/mainmatter/odes.typ:538-557"
    checked: original
    note: "출처는 간격 Δ 를 고정하고 점화식 x_{n+1} = x_n + ΔΦ_Δ(t_n, x_n) 으로 한 단계 방법을 정한다. 이 항목의 h, Φ, X_k 가 출처의 Δ, Φ_Δ, x_n 이다. 출처의 Φ_Δ 는 ℝ × ℝⁿ 전체에서 정해지고, 이 항목은 한 걸음 뒤의 시각이 구간에 드는 시각에서만 정한다. 출처의 국소 절단오차 η_{n+1} 은 (2) 앞에서 정한 τ(t_n) 이고, 번호가 하나 어긋난다. 출처도 이 양이 걸음으로 나눈 것이어서 'per time unit' 의 오차라고 말한다. 출처는 Δ → 0 인 극한과 N = ⌊T/Δ⌋ 로 적합(consistent)과 차수를 정한다. 이 항목은 구간의 N 등분 h = (b − a)/N 만 쓰므로 N 이 커질 때의 말로 적는다. 출처는 'consistent with order p' 라고 하고, 이 항목은 '차수가 적어도 p' 라고 한다. 성질 (1), (4), (5)는 이 항목이 증명한다. 방정식을 미분해 해의 고계 도함수를 얻는 셈은 출처의 Taylor methods 절(notes/mainmatter/odes.typ:664-698)에 있고 (5)와 관계가 있다."
  - ref: dionne-numerical-analysis
    loc: "Euler's Method, init_value_probl.tex:185-201, 229-231"
    checked: original
    note: "출처는 f : [t₀, t_f] × ℝ → ℝ 인 스칼라 방정식에서 h = (t_f − t₀)/N, t_i = t₀ + ih 로 두고 오일러 방법을 정한다. 이 항목의 구간의 등분은 그 꼴이고, 연립 방정식으로 적었다. 스칼라 방정식과의 관계는 (4)에 있다. 229-231 행은 걸음으로 나누지 않은 한 걸음의 오차 y''(ξ_i)h²/2 를 local discretization error 라 부른다."
  - ref: trench-differential-equations-bvp
    loc: "3.1 Euler's Method, 소제목 Truncation Error in Euler's Method, book/chapters/03/3.1.tex:277-433"
    checked: original
    note: "출처는 해의 값에서 출발해 한 걸음 나간 값과 해의 값의 차 자체를 local truncation error 라 부른다. 이 항목의 국소 절단오차는 그것을 걸음 h 로 나눈 양이어서, 출처가 O(h²) 이라 적는 오일러 방법의 절단오차가 여기서는 h 의 상수배 이하이다. 두 양의 관계는 (2)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 주고, 연립 1계 미분방정식 $x' = F(t, x)$와 구간 위의 해, 초깃값 문제는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 아래에서 $I$는 [[interval|구간]], $F : I \times \mathbb{R}^n \to \mathbb{R}^n$는 함수이고, $\varphi : I \to \mathbb{R}^n$은 $I$ 위에서 $x' = F(t, x)$의 해이다.

**증분함수.** $h$가 양수일 때 $I^{[h]} = \{t \in I : t + h \in I\}$로 둔다. 함수 $\Phi : I^{[h]} \times \mathbb{R}^n \to \mathbb{R}^n$을 $I$ 위의 **걸음 $h$의 증분함수**(increment function with step size $h$)라 한다.

**수치해.** $t_0 \in I$, $\xi \in \mathbb{R}^n$이고 $\Phi$가 걸음 $h$의 증분함수라 하자. $0$ 이상인 정수 $k$마다 $t_k = t_0 + kh$로 두고 이것을 **격자점**(grid point)이라 하며, $\mathcal{K} = \{k : k\text{는 } 0 \text{ 이상인 정수이고 } t_k \in I\}$로 둔다. 다음 두 조건을 만족하는 함수 $X : \mathcal{K} \to \mathbb{R}^n$을 $(t_0, \xi)$에서 시작하는 $\Phi$의 **수치해**(numerical solution)라 하고, $k$에서의 값을 $X_k$로 쓴다.

- $X_0 = \xi$이다.
- $k + 1 \in \mathcal{K}$인 $0$ 이상인 모든 정수 $k$에서
  $$
  X_{k+1} = X_k + h\,\Phi(t_k, X_k)
  $$
  이다.

**국소 절단오차.** $t \in I^{[h]}$에서
$$
\tau(t) = \frac{\varphi(t + h) - \varphi(t)}{h} - \Phi(t, \varphi(t))
$$
로 정한 함수 $\tau : I^{[h]} \to \mathbb{R}^n$을 해 $\varphi$에서의 $\Phi$의 **국소 절단오차**(local truncation error)라 한다. $\Phi$를 밝혀야 할 때는 $\tau_\Phi$로 쓴다.

**$[a, b]$ 위의 한 단계 방법.** $a < b$이고 $I = [a, b]$라 하자. 자연수 $N$마다 $h_N = (b - a)/N$으로 둔다([[uniform-partition|균등 분할]]). $N_0$이 자연수이고, $N_0$ 이상인 자연수 $N$마다 걸음 $h_N$의 증분함수 $\Phi_N$이 정해져 있을 때(곧 $\Phi_N(t, x)$를 세 변수 $N$, $t$, $x$의 함수로 줄 때) $(\Phi_N)$을 $N_0$부터 정해진 $[a, b]$ 위의 **한 단계 방법**(one-step method)이라 한다. $\xi_N \in \mathbb{R}^n$이고 $X$가 $(a, \xi_N)$에서 시작하는 $\Phi_N$의 수치해일 때
$$
\begin{aligned}
&\operatorname{GE}_N \\
&= \max_{0 \le k \le N} \lVert X_k - \varphi(a + kh_N) \rVert, \\
&\operatorname{TE}_N \\
&= \max_{0 \le k \le N - 1} \lVert \tau_{\Phi_N}(a + kh_N) \rVert
\end{aligned}
$$
으로 둔다. $\operatorname{GE}_N$을 $\xi_N$에서 시작하는 이 방법의 **대역 오차**(global error)라 한다. $N_0$ 이상인 $N$마다 정해진 실수 $r_N$이 $0$**으로 간다**는 것은 정확히, 모든 양수 $\varepsilon$에 대하여 $N_0$ 이상인 자연수 $N_1$이 있어 $N_1$ 이상인 모든 $N$에서 $|r_N| < \varepsilon$일 때이다.

- 한 단계 방법이 해 $\varphi$에서 **적합하다**(consistent)는 것은 정확히 $\operatorname{TE}_N$이 $0$으로 갈 때이다.
- $p$가 자연수일 때, 한 단계 방법의 해 $\varphi$에서의 **차수가 적어도 $p$이다**(order at least $p$)는 것은 정확히, $0$ 이상인 실수 $C$가 있어 $N_0$ 이상인 모든 $N$에서 $\operatorname{TE}_N \le C h_N^p$일 때이다.

적합하다는 말과 차수는 방정식과 해 $\varphi$를 정한 뒤의 말이다.

다음이 성립한다.

1. (수치해는 정확히 하나) $0 \in \mathcal{K}$이고, $k \in \mathcal{K}$이고 $0 \le j \le k$이면 $j \in \mathcal{K}$이다. $k + 1 \in \mathcal{K}$이면 $t_k \in I^{[h]}$이다. $(t_0, \xi)$에서 시작하는 $\Phi$의 수치해는 정확히 하나 있다. $I = [a, b]$, $t_0 = a$, $h = h_N$이면 $\mathcal{K} = \{0, 1, \dots, N\}$이고 $I^{[h]} = [a, b - h_N]$이다($N = 1$이면 $I^{[h]} = \{a\}$).
2. (한 걸음의 오차) 모든 $t \in I^{[h]}$에서
   $$
   \begin{aligned}
   \varphi(t + h) &= \varphi(t) + h\,\Phi(t, \varphi(t)) \\
   &\quad + h\,\tau(t)
   \end{aligned}
   $$
   이다. 따라서 $k + 1 \in \mathcal{K}$이고 $X_k = \varphi(t_k)$이면 $\varphi(t_{k+1}) - X_{k+1} = h\,\tau(t_k)$이다.
3. (차수의 비교) 한 단계 방법의 $\varphi$에서의 차수가 적어도 $p$이면, $1 \le q \le p$인 모든 정수 $q$에서 차수가 적어도 $q$이고, 이 방법은 $\varphi$에서 적합하다.
4. (스칼라 방정식) $n = 1$이라 하고, $f : I \times \mathbb{R} \to \mathbb{R}$, $\psi : I^{[h]} \times \mathbb{R} \to \mathbb{R}$, $\eta \in \mathbb{R}$라 하자. $F(t, x) = f(t, x_1)e_1$, $\Phi(t, x) = \psi(t, x_1)e_1$이고 $u : I \to \mathbb{R}$가 $I$에서 미분가능하며 모든 $t \in I$에서 $u'(t) = f(t, u(t))$라 하자. 그러면 $t$에서의 값이 $u(t)e_1$인 곡선 $\varphi$는 $x' = F(t, x)$의 해이고, 모든 $t \in I^{[h]}$에서
   $$
   \begin{aligned}
   &\tau(t) = \Bigl( \frac{u(t + h) - u(t)}{h} \\
   &\qquad\quad - \psi(t, u(t)) \Bigr) e_1
   \end{aligned}
   $$
   이다. $(t_0, \eta e_1)$에서 시작하는 $\Phi$의 수치해는 $X_k = y_ke_1$이고, 여기서 $y : \mathcal{K} \to \mathbb{R}$는 $y_0 = \eta$이고 $k + 1 \in \mathcal{K}$이면 $y_{k+1} = y_k + h\,\psi(t_k, y_k)$인 단 하나의 함수이다. $\lVert X_k - \varphi(t_k) \rVert = |y_k - u(t_k)|$이다. 이 $y$도 스칼라 방정식 $u' = f(t, u)$의 수치해라 부른다.
5. (해의 매끄러움) $F$가 [[continuous-map|연속]]이라 하자. 곡선의 $r$번 연속미분가능은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이고 $r$은 $0$ 이상인 정수이다.
   - (i) $\varphi$는 연속미분가능하다. $\varphi$가 $r + 1$번 연속미분가능한 것은 정확히, $t$에서의 값이 $F(t, \varphi(t))$인 곡선이 $r$번 연속미분가능할 때이다.
   - (ii) $U$가 $\mathbb{R}^{1+n}$의 열린집합이고 $G : U \to \mathbb{R}^n$이 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 뜻으로 $r$번 연속미분가능한 사상이며, 모든 $t \in I$에서 $te_1 \frown \varphi(t) \in U$이고 $F(t, \varphi(t)) = G(te_1 \frown \varphi(t))$라 하자. 그러면 $\varphi$는 $r + 1$번 연속미분가능하다. 여기서 $te_1 \frown x$는 $\mathbb{R}^1$의 $te_1$과 $x \in \mathbb{R}^n$을 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$ carries the norm $\lVert \cdot \rVert$, and systems of first-order differential equations $x' = F(t, x)$, their solutions on intervals and initial value problems are those of the entry on systems of first-order differential equations. Throughout, $I$ is an interval, $F : I \times \mathbb{R}^n \to \mathbb{R}^n$ is a function, and $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = F(t, x)$ on $I$.

**Increment functions.** For a positive number $h$ put $I^{[h]} = \{t \in I : t + h \in I\}$. A function $\Phi : I^{[h]} \times \mathbb{R}^n \to \mathbb{R}^n$ is called an **increment function with step size $h$** on $I$.

**Numerical solutions.** Let $t_0 \in I$, $\xi \in \mathbb{R}^n$, and let $\Phi$ be an increment function with step size $h$. For every integer $k \ge 0$ put $t_k = t_0 + kh$, called a **grid point**, and let $\mathcal{K}$ be the set of integers $k \ge 0$ with $t_k \in I$. A function $X : \mathcal{K} \to \mathbb{R}^n$ satisfying the following two conditions is called the **numerical solution** of $\Phi$ starting at $(t_0, \xi)$, and its value at $k$ is written $X_k$.

- $X_0 = \xi$.
- For every integer $k \ge 0$ with $k + 1 \in \mathcal{K}$,
  $$
  X_{k+1} = X_k + h\,\Phi(t_k, X_k).
  $$

**Local truncation error.** The function $\tau : I^{[h]} \to \mathbb{R}^n$ given for $t \in I^{[h]}$ by
$$
\tau(t) = \frac{\varphi(t + h) - \varphi(t)}{h} - \Phi(t, \varphi(t))
$$
is called the **local truncation error** of $\Phi$ at the solution $\varphi$. It is written $\tau_\Phi$ when $\Phi$ has to be named.

**One-step methods on $[a, b]$.** Let $a < b$ and $I = [a, b]$. For every natural number $N$ put $h_N = (b - a)/N$ (uniform partition). If $N_0$ is a natural number and for every natural number $N \ge N_0$ an increment function $\Phi_N$ with step size $h_N$ is given (that is, $\Phi_N(t, x)$ is given as a function of the three variables $N$, $t$, $x$), then $(\Phi_N)$ is called a **one-step method** on $[a, b]$ defined from $N_0$ on. For $\xi_N \in \mathbb{R}^n$ and the numerical solution $X$ of $\Phi_N$ starting at $(a, \xi_N)$ put
$$
\begin{aligned}
&\operatorname{GE}_N \\
&= \max_{0 \le k \le N} \lVert X_k - \varphi(a + kh_N) \rVert, \\
&\operatorname{TE}_N \\
&= \max_{0 \le k \le N - 1} \lVert \tau_{\Phi_N}(a + kh_N) \rVert.
\end{aligned}
$$
$\operatorname{GE}_N$ is called the **global error** of the method starting at $\xi_N$. Real numbers $r_N$ given for $N \ge N_0$ **go to** $0$ exactly when for every positive $\varepsilon$ there is a natural number $N_1 \ge N_0$ such that $|r_N| < \varepsilon$ for all $N \ge N_1$.

- A one-step method is **consistent** at the solution $\varphi$ exactly when $\operatorname{TE}_N$ goes to $0$.
- For a natural number $p$, a one-step method has **order at least $p$** at the solution $\varphi$ exactly when there is a real number $C \ge 0$ with $\operatorname{TE}_N \le C h_N^p$ for all $N \ge N_0$.

Consistency and order are said only after the equation and the solution $\varphi$ have been fixed.

The following hold.

1. (Exactly one numerical solution) $0 \in \mathcal{K}$, and if $k \in \mathcal{K}$ and $0 \le j \le k$ then $j \in \mathcal{K}$. If $k + 1 \in \mathcal{K}$ then $t_k \in I^{[h]}$. There is exactly one numerical solution of $\Phi$ starting at $(t_0, \xi)$. If $I = [a, b]$, $t_0 = a$ and $h = h_N$, then $\mathcal{K} = \{0, 1, \dots, N\}$ and $I^{[h]} = [a, b - h_N]$ (for $N = 1$, $I^{[h]} = \{a\}$).
2. (The error of one step) For all $t \in I^{[h]}$,
   $$
   \begin{aligned}
   \varphi(t + h) &= \varphi(t) + h\,\Phi(t, \varphi(t)) \\
   &\quad + h\,\tau(t).
   \end{aligned}
   $$
   Hence if $k + 1 \in \mathcal{K}$ and $X_k = \varphi(t_k)$, then $\varphi(t_{k+1}) - X_{k+1} = h\,\tau(t_k)$.
3. (Comparing orders) If a one-step method has order at least $p$ at $\varphi$, then it has order at least $q$ for every integer $q$ with $1 \le q \le p$, and it is consistent at $\varphi$.
4. (Scalar equations) Let $n = 1$, $f : I \times \mathbb{R} \to \mathbb{R}$, $\psi : I^{[h]} \times \mathbb{R} \to \mathbb{R}$ and $\eta \in \mathbb{R}$. Let $F(t, x) = f(t, x_1)e_1$, $\Phi(t, x) = \psi(t, x_1)e_1$, and let $u : I \to \mathbb{R}$ be differentiable on $I$ with $u'(t) = f(t, u(t))$ for all $t \in I$. Then the curve $\varphi$ with value $u(t)e_1$ at $t$ is a solution of $x' = F(t, x)$, and for all $t \in I^{[h]}$
   $$
   \begin{aligned}
   &\tau(t) = \Bigl( \frac{u(t + h) - u(t)}{h} \\
   &\qquad\quad - \psi(t, u(t)) \Bigr) e_1.
   \end{aligned}
   $$
   The numerical solution of $\Phi$ starting at $(t_0, \eta e_1)$ is $X_k = y_ke_1$, where $y : \mathcal{K} \to \mathbb{R}$ is the only function with $y_0 = \eta$ and $y_{k+1} = y_k + h\,\psi(t_k, y_k)$ whenever $k + 1 \in \mathcal{K}$. Moreover $\lVert X_k - \varphi(t_k) \rVert = |y_k - u(t_k)|$. This $y$ is also called a numerical solution of the scalar equation $u' = f(t, u)$.
5. (Smoothness of the solution) Let $F$ be continuous. Being $r$ times continuously differentiable is, for curves, that of the entry on k times continuously differentiable curves, and $r$ is an integer with $r \ge 0$.
   - (i) $\varphi$ is continuously differentiable. $\varphi$ is $r + 1$ times continuously differentiable exactly when the curve with value $F(t, \varphi(t))$ at $t$ is $r$ times continuously differentiable.
   - (ii) Let $U$ be an open subset of $\mathbb{R}^{1+n}$, let $G : U \to \mathbb{R}^n$ be a map that is $r$ times continuously differentiable in the sense of the entry on k times continuously differentiable functions, and suppose that $te_1 \frown \varphi(t) \in U$ and $F(t, \varphi(t)) = G(te_1 \frown \varphi(t))$ for all $t \in I$. Then $\varphi$ is $r + 1$ times continuously differentiable. Here $te_1 \frown x$ is the concatenation of $te_1 \in \mathbb{R}^1$ and $x \in \mathbb{R}^n$.
:::

## 직관

해를 식으로 구할 수 없을 때는 시각을 $h$씩 끊어, 지금의 값에서 다음 값을 셈하는 규칙을 되풀이합니다. 증분함수 $\Phi(t, x)$는 "시각 $t$에 $x$에 있으면 앞으로 $h$ 동안 어떤 평균 속도로 갈 것인가"에 대한 답입니다. 이 비유에서 $h\,\Phi(t_k, X_k)$는 그 속도로 $h$ 동안 간 거리이고, 점화식은 그만큼 옮겨 가라는 말입니다. 진짜 해의 평균 속도는 $(\varphi(t + h) - \varphi(t))/h$이므로, 국소 절단오차 $\tau(t)$는 진짜 평균 속도에서 방법이 답한 속도를 뺀 것입니다. 단위가 거리가 아니라 속도여서, 한 걸음에 실제로 생기는 위치의 차이는 (2)처럼 $h\,\tau(t)$입니다.

국소 절단오차는 해 위에서 출발한 한 걸음만 봅니다. 수치해는 첫 걸음 뒤로 해 위에 있지 않을 수 있으므로, 대역 오차 $\operatorname{GE}_N$은 $\operatorname{TE}_N$만으로 정해지지 않습니다. 둘을 잇는 데에는 $\Phi$가 상태의 차이를 얼마나 키우는지가 더 필요하고, 그것은 이 항목에서 다루지 않습니다.

차수는 해 $\varphi$마다 묻습니다. 같은 방법이라도 해가 덜 매끄러우면 차수가 떨어질 수 있기 때문입니다. (5)는 $F$가 매끄러우면 해도 한 번 더 매끄럽다는 것이고, 차수의 가정을 $F$에서 확인할 때 씁니다. $I$가 끝점을 가지면 $I \times \mathbb{R}^n$은 열린집합이 되지 않으므로, (ii)에서는 해의 그래프를 품는 열린집합 $U$ 위의 함수 $G$를 따로 두었습니다.

## 성질의 증명

:::proof
**(1).** $t_0 \in I$이므로 $0 \in \mathcal{K}$이다. $k \in \mathcal{K}$이고 $0 \le j \le k$이면 $t_0 \le t_j \le t_k$이다. $j = 0$이거나 $j = k$이면 $t_j \in I$이고, 아니면 [[interval|구간]]의 (4)에 의해 $t_j \in [t_0, t_k] \subseteq I$이다. $k + 1 \in \mathcal{K}$이면 $k \in \mathcal{K}$이고 $t_k + h = t_{k+1} \in I$이므로 $t_k \in I^{[h]}$이다.

*존재.* 자연수 $m$과 $x \in \mathbb{R}^n$에 대하여, $t_{m-1} \in I^{[h]}$이면 $g(m, x) = x + h\,\Phi(t_{m-1}, x)$, 아니면 $g(m, x) = x$로 정한다. [[recursion-theorem|재귀 정리]]에 의해 $w(1) = \xi$이고 모든 자연수 $m$에서 $w(m + 1) = g(m, w(m))$인 $w : \mathbb{N} \to \mathbb{R}^n$이 있다. $k \in \mathcal{K}$에서 $X_k = w(k + 1)$로 두면 $X_0 = \xi$이고, $k + 1 \in \mathcal{K}$이면 $t_k \in I^{[h]}$이므로 $X_{k+1} = g(k + 1, w(k + 1)) = X_k + h\,\Phi(t_k, X_k)$이다.

*유일.* $X$, $X'$이 모두 수치해이면 "$k \in \mathcal{K}$이면 $X_k = X'_k$"가 $k$에 대한 [[mathematical-induction|귀납]]으로 나온다. $k = 0$이면 둘 다 $\xi$이고, $k + 1 \in \mathcal{K}$이면 $k \in \mathcal{K}$이므로 같은 $X_k$에서 같은 식으로 다음 값이 정해진다.

*등분.* $I = [a, b]$, $t_0 = a$, $h = h_N$이면 $t_N = b$이고 $k > N$이면 $t_k > b$이므로 $\mathcal{K} = \{0, \dots, N\}$이다. $t \in I^{[h]}$인 것은 정확히 $a \le t$이고 $t + h_N \le b$일 때이고, $N = 1$이면 $b - h_1 = a$이다.

**(2).** $\tau$의 정의의 양변에 $h$를 곱하고 옮긴 것이다. $t_k \in I^{[h]}$이고 $X_k = \varphi(t_k)$이면 $X_{k+1} = \varphi(t_k) + h\,\Phi(t_k, \varphi(t_k))$이므로 $\varphi(t_{k+1})$에서 이것을 빼면 $h\,\tau(t_k)$가 남는다.

**(3).** $N_0$ 이상인 모든 $N$에서 $\operatorname{TE}_N \le Ch_N^p$라 하자. $0 < h_N \le b - a$이므로 [[power-of-a-real-number|거듭제곱]]의 (2)와 (6)에 의해 $h_N^p = h_N^{p-q}h_N^q \le (b - a)^{p-q}h_N^q$이고, 상수 $C(b - a)^{p-q}$로 차수가 적어도 $q$이다. 특히 $q = 1$로 $0 \le C'$인 상수 $C'$이 있어 $\operatorname{TE}_N \le C'h_N$이다. $\varepsilon > 0$이면 [[uniform-partition|균등 분할]]의 (2)에 의해 $h_{N'} < \varepsilon/(C' + 1)$인 자연수 $N'$이 있고, $N'$과 $N_0$ 이상인 모든 $N$에서 $0 \le \operatorname{TE}_N \le C'h_N < \varepsilon$이다.

**(4).** $\varphi$의 하나뿐인 성분 함수가 $u$이므로 $\varphi$는 미분가능하고 $\varphi'(t) = u'(t)e_1 = f(t, u(t))e_1 = F(t, \varphi(t))$이다. $\varphi(t)_1 = u(t)$를 $\tau$의 정의에 넣으면 둘째 식이 나온다. (1)의 증명에서 $\mathbb{R}^n$ 대신 $\mathbb{R}$로 같은 재귀를 쓰면 $y$가 정확히 하나 있다. $X_k = y_ke_1$로 두면 $X_0 = \eta e_1$이고 $y_{k+1}e_1 = y_ke_1 + h\,\psi(t_k, y_k)e_1 = X_k + h\,\Phi(t_k, X_k)$이므로 (1)의 유일성에 의해 이것이 $\Phi$의 수치해이다. 끝 등식은 [[rn-identifications-and-concatenation|ℝ¹ 과의 대응]]의 (2)이다.

**(5)의 (i).** [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (2)의 (iii)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(t) = F(t, \varphi(t))$이다. 그래서 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)가 뒤 문장이다.

**(5)의 (ii).** 먼저 다음을 보인다.

*보조 사실.* $m$, $n$이 자연수, $U$가 $\mathbb{R}^m$의 열린집합, $G : U \to \mathbb{R}^n$이 $r$번 연속미분가능한 사상, $\gamma : I \to \mathbb{R}^m$이 $r$번 연속미분가능한 곡선이고 모든 $t \in I$에서 $\gamma(t) \in U$이면, $G \circ \gamma : I \to \mathbb{R}^n$은 $r$번 연속미분가능하다.

$m$, $n$, $U$, $\gamma$를 정하고 $r$에 대한 귀납으로 모든 $G$에서 보인다. $r = 0$이면 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (i)과 연속함수의 [[composition-of-continuous-maps|합성]]이다. $r$에서 성립하고 $G$와 $\gamma$가 $r + 1$번 연속미분가능하다고 하자. 같은 항목의 (2)의 (iii)에 의해 $G$는 연속미분가능하고, 따라서 $U$의 모든 점에서 미분가능하므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)과 [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $G \circ \gamma$는 $I$에서 미분가능하고
$$
\begin{aligned}
&(G \circ \gamma)'(t) = DG(\gamma(t))\gamma'(t) \\
&\quad = \gamma_1'(t)\,\partial_1 G(\gamma(t)) + \cdots \\
&\qquad + \gamma_m'(t)\,\partial_m G(\gamma(t))
\end{aligned}
$$
이다($\gamma'(t) = \gamma_1'(t)e_1 + \cdots + \gamma_m'(t)e_m$에 선형사상 $DG(\gamma(t))$를 썼다). 모든 $j$에서 $\partial_j G$는 $r$번 연속미분가능하고(k번 연속미분가능한 함수의 (2)의 (i)), $\gamma$도 $r$번 연속미분가능하므로 귀납 가정에 의해 $\partial_j G \circ \gamma$는 $r$번 연속미분가능하다. $\gamma_j'$도 $r$번 연속미분가능하다. k번 연속미분가능한 곡선의 (2)의 (i)에 의해 곱과 합인 $(G \circ \gamma)'$은 $r$번 연속미분가능하고, 특히 연속이다. 그러므로 $G \circ \gamma$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (5)에 의해 연속미분가능하고, k번 연속미분가능한 곡선의 (1)의 (ii)에 의해 $r + 1$번 연속미분가능하다.

*해에 쓰기.* $0 \le q \le r$인 정수 $q$마다 $\varphi$가 $q + 1$번 연속미분가능함을 $q$에 대한 귀납으로 보인다. $q = 0$은 (i)의 첫 문장이다. $q + 1 \le r$이고 $\varphi$가 $q + 1$번 연속미분가능하다고 하자. $t$에서의 값이 $te_1 \frown \varphi(t)$인 곡선 $\gamma$의 성분 함수는 $t$와 $\varphi_1, \dots, \varphi_n$이므로 $\gamma$는 $q + 1$번 연속미분가능하다. $G$도 $q + 1$번 연속미분가능하므로(k번 연속미분가능한 함수의 (2)의 (ii)) 보조 사실에 의해, $t$에서의 값이 $F(t, \varphi(t)) = G(\gamma(t))$인 곡선은 $q + 1$번 연속미분가능하고, (i)에 의해 $\varphi$는 $q + 2$번 연속미분가능하다. $q = r$이 결론이다.
:::

## 예시와 반례

:::example[속도를 두 끝에서 재어 평균 낸 한 걸음]
스칼라 방정식 $u' = f(t, u)$에서 $f(t, y) = 6t^2$, $I = [0, 1]$, $u(t) = 2t^3$이라 합시다. 증분함수를 두 끝 시각의 속도의 평균 $\psi(t, y) = \tfrac{1}{2}(6t^2 + 6(t + h)^2)$로 정하면
$$
\begin{aligned}
&\frac{u(t + h) - u(t)}{h} \\
&\quad = 6t^2 + 6th + 2h^2, \\
&\psi(t, u(t)) \\
&\quad = 6t^2 + 6th + 3h^2
\end{aligned}
$$
이므로 (4)에 의해 국소 절단오차는 모든 $t$에서 $-h^2e_1$입니다. 그래서 $\operatorname{TE}_N = h_N^2$이고, 이 방법의 이 해에서의 차수는 적어도 $2$입니다. 적어도 $3$은 아닙니다. $h_N^2 \le Ch_N^3$이면 $N \le C$여야 하기 때문입니다.

이 예에서는 $\psi$가 $y$에 의존하지 않으므로 걸음마다의 오차가 그대로 더해집니다. $y_0 = 0$에서 시작하면 $y_k - u(t_k) = kh \cdot h^2 = t_kh^2$이고 $\operatorname{GE}_N = h_N^2$입니다.
:::

:::counterexample[속도를 잘못 답하는 증분함수]
$I = [0, 1]$에서 $u' = 1$, $u(t) = t$라 하고, 모든 $N$에서 $\psi_N(t, y) = \tfrac{1}{2}$이라 합시다. 국소 절단오차는 $(1 - \tfrac{1}{2})e_1$이므로 모든 $N$에서 $\operatorname{TE}_N = \tfrac{1}{2}$이고, 이 방법은 적합하지 않습니다. 한 걸음의 위치 오차 $\tfrac{1}{2}h_N$은 $N$이 커지면 $0$으로 갑니다. 그러나 $y_0 = 0$에서 시작하면 $y_N = \tfrac{1}{2}$이고 $u(1) = 1$이므로 $\operatorname{GE}_N = \tfrac{1}{2}$입니다. 한 걸음의 오차가 $0$으로 가는 것만으로는 모자라고, 걸음 $h$로 나눈 양이 $0$으로 가야 한다는 것이 적합의 뜻입니다.
:::

## 확인 질문

:::check[$I = [0, 1]$, $N = 1$일 때 $\operatorname{GE}_1$과 $\operatorname{TE}_1$은 무엇을 재는가?]
$h_1 = 1$이고 $I^{[1]} = \{0\}$입니다. $\operatorname{TE}_1 = \lVert \tau(0) \rVert$이고 $\operatorname{GE}_1$은 $\lVert X_0 - \varphi(0) \rVert$와 $\lVert X_1 - \varphi(1) \rVert$ 가운데 큰 쪽입니다. $X_0 = \varphi(0)$이면 (2)에 의해 $\operatorname{GE}_1 = \lVert \tau(0) \rVert = \operatorname{TE}_1$입니다.
:::

:::check[해 $\varphi$가 상수 곡선이고 모든 $t$에서 $\Phi(t, \varphi(t)) = 0$이면 $\varphi$의 첫 값에서 시작한 수치해는 어떤가?]
국소 절단오차는 $0 - 0 = 0$이고, (2)를 되풀이하면 모든 $k \in \mathcal{K}$에서 $X_k = \varphi(t_k)$입니다. 이때 수치해는 격자점에서 해와 같습니다.
:::
