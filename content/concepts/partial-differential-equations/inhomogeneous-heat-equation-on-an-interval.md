---
title: 구간 위의 비동차 열방정식
title_en: The Inhomogeneous Heat Equation on an Interval
aliases: [비동차 열방정식, 열원이 있는 열방정식, 열원이 있는 막대, 정상상태의 온도, 열방정식의 정상상태, inhomogeneous heat equation, nonhomogeneous heat equation, heat equation with a source, steady state temperature]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20"]
level: undergrad
summary: "안에서 열이 나는 막대의 방정식 ∂₂u = ∂₁∂₁u + g 를 두 끝의 온도가 0 일 때 푼다. 해는 많아야 하나이고 크기가 최대 원리로 어림된다. 열원이 시간에 따라 변하지 않으면 해는 정상상태로 간다. 열원이 x 에 대하여 두 번 연속미분가능하고 끝에서 0 이면 해는 시간의 함수를 계수로 갖는 사인 급수이고, 열원을 순간마다의 처음 온도로 보아 만든 뒤아멜 적분과 같다."
requires: [euclidean-metric-on-rn, partial-differential-equation, sine-series-solution-of-the-heat-equation, heat-equation-on-an-interval, derivative-of-duhamel-integral, maximum-principle-for-the-heat-equation, fundamental-theorem-of-calculus-second-form, decay-for-the-heat-equation, integration-by-parts, continuity-of-parameter-integral, first-order-linear-equation, comparison-test, termwise-partial-differentiation-of-series, uniform-convergence-and-integral, cosine-and-sine-series-examples]
proof: full
sources:
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, Nonhomogeneous Problems 문단, book/chapters/12/12.1.tex:348–434 (Example 12.1.5 포함), 627–641 (Exercise 12.1.47), 645–659 (Exercises 12.1.48–12.1.53)"
    checked: original
    note: "열원 h(x) 가 시간에 따라 변하지 않고 두 끝의 온도가 정해진 문제에서, a²q″ + h = 0 이고 끝값이 같은 q 를 빼 동차 문제로 바꾼다. h 를 두 번 적분하고 적분 상수를 골라 q 를 구한다. (2)가 a = 1 이고 두 끝의 온도가 0 인 경우이고, q 를 적분 식으로 적는다. Exercise 12.1.47 의 (a)는 그런 q 가 언제나 있음을 보이라고 한다. 예시 '고르게 데우는 막대'의 열원은 상수이고, Example 12.1.5 와 Exercise 12.1.49 의 열원도 상수 −2 이다. 두 끝의 온도 u₀, u_L 까지 q 에 맡기는 것은 확인 질문 '두 끝의 온도가 0 이 아닌 수로 정해져 있으면 어떻게 하는가?'의 방법을 함께 쓴 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Separation of Variables 절, Cartesian Coordinates 소절, heat.tex:1629–1756"
    checked: original
    note: "끝의 온도가 시간에 따라 변하는 예 하나를 비동차 문제로 바꾸고, 해를 Σ T_n(t) sin(nπx/L) 꼴로 두어 T_n 의 1계 선형 방정식을 푼다. (3)의 방법이 이것과 같다. 그 예의 오른쪽 변 2(x − L)t/L 은 t > 0 이면 x = 0 에서 0 이 아니므로 (3)의 가정을 만족하지 않는다. 예에서는 급수를 항마다 미분해 방정식에 넣는다. 이 항목은 (3)의 가정 아래에서 항별 편미분을 증명한다."
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.4 소절 Exercises, Exercises 4.6.6, 4.6.7 (p.241); 4.9절 Steady-state temperature and the Laplacian (p.258)"
    checked: original
    note: "Exercise 4.6.6 은 두 끝의 온도가 0 과 100 인 막대의 문제에서 해 100x 를 빼고 중첩의 원리를 쓰라고 한다. 확인 질문 '두 끝의 온도가 0 이 아닌 수로 정해져 있으면 어떻게 하는가?'의 방법이다. Exercise 4.6.7 과 p.258 은 시간에 따라 변하지 않는 해를 steady-state 온도라 부르고, 열원이 없으면 두 끝값을 잇는 일차함수라고 적는다. (2)의 정상상태는 열원이 있고 두 끝이 0 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. $S = [0, \pi] \times [0, \infty)$, $S^\circ = (0, \pi) \times (0, \infty)$이다. 방정식의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 사인 계수 $b_n(\varphi)$는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]], 디리클레 문제의 해는 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 것이다. $f : [0, \pi] \to \mathbb{R}$는 $f(0) = f(\pi) = 0$인 연속함수이고, $g : S \to \mathbb{R}$는 연속함수이다.

**비동차 문제.** 다음을 모두 만족하는 함수 $u : S \to \mathbb{R}$를 $f$와 $g$의 **비동차 문제의 해**라 한다.

- (가) $u$는 $S$에서 연속이다.
- (나) $u$는 $S^\circ$에서 $\partial_2 u = \partial_1\partial_1 u + g$의 해이다. 곧 $\partial_1 u$, $\partial_1\partial_1 u$, $\partial_2 u$가 $S^\circ$에서 있고 연속이며 등식이 성립한다.
- (다) 모든 $t > 0$에서 $u(0, t) = u(\pi, t) = 0$이다.
- (라) $[0, \pi]$의 모든 $x$에서 $u(x, 0) = f(x)$이다.

$g$를 **열원**이라 한다. $g = 0$이면 비동차 문제의 해는 $f$를 초깃값으로 하는 디리클레 문제의 해이다.

1. (유일성과 크기) $f$와 $g$의 비동차 문제의 해는 많아야 하나이다. $u$가 해이고 $T > 0$이며 실수 $M$이 $[0, \pi] \times [0, T]$에서 $|g| \le M$을 만족하면, $0 \le x \le \pi$, $0 \le t \le T$에서
   $$
   |u(x, t)| \le \max |f| + Mt
   $$
   이다.
2. (시간에 따라 변하지 않는 열원) $\rho : [0, \pi] \to \mathbb{R}$가 연속이고 $g(x, t) = \rho(x)$라 하자.
   $$
   \begin{aligned}
   q(x) &= \frac{x}{\pi}\int_0^\pi (\pi - s)\rho(s)\,ds \\
   &\quad - \int_0^x (x - s)\rho(s)\,ds
   \end{aligned}
   $$
   로 정한 $q : [0, \pi] \to \mathbb{R}$는 두 번 미분가능하고 $q'' = -\rho$, $q(0) = q(\pi) = 0$이며, 이런 함수는 $q$뿐이다. $q$를 이 열원의 **정상상태**(steady state)라 한다. 비동차 문제의 해 $u$가 있고, $f - q$를 초깃값으로 하는 디리클레 문제의 해를 $w$라 하면 $u(x, t) = q(x) + w(x, t)$이다. 또 $S$의 모든 점에서
   $$
   \begin{aligned}
   &|u(x, t) - q(x)| \\
   &\quad \le 4\max |f - q| \cdot \exp(-t)
   \end{aligned}
   $$
   이다.
3. (시간에 따라 변하는 열원) $g$가 다음을 만족한다고 하자. 모든 $t \ge 0$에서 $g(0, t) = g(\pi, t) = 0$이고, $x$에서의 값이 $g(x, t)$인 함수 $[0, \pi] \to \mathbb{R}$는 두 번 미분가능하며, 그 이계 도함수의 $x$에서의 값을 $h(x, t)$라 할 때 $h : S \to \mathbb{R}$는 연속이다. $x$에서의 값이 $g(x, s)$인 함수의 사인 계수를 $g_n(s)$라 하고, $t \ge 0$에서
   $$
   \begin{aligned}
   &g_n(s) = \frac{2}{\pi}\int_0^\pi g(x, s) \\
   &\qquad\quad \cdot \sin(nx)\,dx, \\
   &T_n(t) = \int_0^t \exp(-n^2(t - s)) \\
   &\qquad\quad \cdot g_n(s)\,ds
   \end{aligned}
   $$
   로 둔다.
   - (i) $g_n : [0, \infty) \to \mathbb{R}$는 연속이고, $T_n$은 $[0, \infty)$에서 미분가능하며 $T_n' = -n^2T_n + g_n$, $T_n(0) = 0$이다. $T > 0$이고 실수 $K_T$가 $[0, \pi] \times [0, T]$에서 $|h| \le K_T$를 만족하면 $0 \le t \le T$에서 $|g_n(t)| \le 2K_T/n^2$이고 $|T_n(t)| \le 2K_T/n^4$이다.
   - (ii) $S$의 모든 점에서 $n$번째 항이 $T_n(t)\sin(nx)$인 급수는 절대수렴하고,
     $$
     v(x, t) = \sum_{n=1}^{\infty} T_n(t)\sin(nx)
     $$
     로 정한 $v : S \to \mathbb{R}$는 영함수와 $g$의 비동차 문제의 해이다. $S^\circ$에서 $\partial_1 v$, $\partial_1\partial_1 v$, $\partial_2 v$는 $S$에서 연속인 함수의 제한이고, 그 연속함수들의 $(x, 0)$에서의 값은 차례로 $0$, $0$, $g(x, 0)$이다.
   - (iii) $f$와 $g$의 비동차 문제의 해가 정확히 하나 있고, 그것은 (ii)의 $v$와 $f$를 초깃값으로 하는 디리클레 문제의 해의 합이다. $0 \le x \le \pi$, $t > 0$에서 그 값은
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \sum_{n=1}^{\infty} \bigl(b_n(f)\exp(-n^2t) \\
     &\qquad\quad + T_n(t)\bigr)\sin(nx)
     \end{aligned}
     $$
     이다.
4. (뒤아멜 적분으로 적기) $g$가 (3)의 가정을 만족한다고 하자. $s \ge 0$마다 $x$에서의 값이 $g(x, s)$인 함수를 초깃값으로 하는 디리클레 문제의 해의 $(x, \tau)$에서의 값을 $P(x, \tau, s)$로 쓰면, $P : [0, \pi] \times [0, \infty) \times [0, \infty) \to \mathbb{R}$는 연속이고 $S$의 모든 점에서
   $$
   v(x, t) = \int_0^t P(x, t - s, s)\,ds
   $$
   이다. 곧 $v$는 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]에서 $X = [0, \pi]$, $I = [0, \infty)$로 둔 $P$의 뒤아멜 적분이다.
:::

:::english
Put $S = [0, \pi] \times [0, \infty)$ and $S^\circ = (0, \pi) \times (0, \infty)$. Let $f : [0, \pi] \to \mathbb{R}$ be continuous with $f(0) = f(\pi) = 0$ and let $g : S \to \mathbb{R}$ be continuous. A **solution of the inhomogeneous problem** for $f$ and $g$ is a function $u : S \to \mathbb{R}$ that is continuous on $S$, solves $\partial_2 u = \partial_1\partial_1 u + g$ on $S^\circ$ (so $\partial_1 u$, $\partial_1\partial_1 u$, $\partial_2 u$ exist and are continuous there), satisfies $u(0, t) = u(\pi, t) = 0$ for all $t > 0$, and $u(x, 0) = f(x)$ on $[0, \pi]$. The function $g$ is called the source.

1. (Uniqueness and size) There is at most one solution. If $u$ is a solution and $|g| \le M$ on $[0, \pi] \times [0, T]$, then $|u(x, t)| \le \max|f| + Mt$ for $0 \le t \le T$.
2. (Source independent of time) Let $g(x, t) = \rho(x)$ with $\rho$ continuous on $[0, \pi]$. There is exactly one twice differentiable $q : [0, \pi] \to \mathbb{R}$ with $q'' = -\rho$ and $q(0) = q(\pi) = 0$. It is given by the displayed formula and is called the **steady state**. The solution $u$ exists and equals $q(x) + w(x, t)$, where $w$ solves the Dirichlet problem with initial value $f - q$, and $|u(x, t) - q(x)| \le 4\max|f - q| \cdot \exp(-t)$ on $S$.
3. (Source depending on time) Assume that $g(0, t) = g(\pi, t) = 0$ for all $t \ge 0$, that $g$ is twice differentiable in $x$ on $[0, \pi]$, and that this second derivative $h$ is continuous on $S$. Let $g_n(s)$ be the $n$-th sine coefficient of the function with value $g(x, s)$ at $x$, and $T_n(t) = \int_0^t \exp(-n^2(t - s))g_n(s)\,ds$. (i) $g_n$ is continuous, $T_n$ is differentiable on $[0, \infty)$ with $T_n' = -n^2T_n + g_n$ and $T_n(0) = 0$, and if $|h| \le K_T$ on $[0, \pi] \times [0, T]$, then $|g_n| \le 2K_T/n^2$ and $|T_n| \le 2K_T/n^4$ on $[0, T]$. (ii) The series $v(x, t) = \sum_{n=1}^{\infty} T_n(t)\sin(nx)$ converges absolutely on $S$ and solves the inhomogeneous problem for the zero function and $g$. The derivatives $\partial_1 v$, $\partial_1\partial_1 v$, $\partial_2 v$ extend continuously to $S$, with values $0$, $0$, $g(x, 0)$ at $(x, 0)$. (iii) The inhomogeneous problem for $f$ and $g$ has exactly one solution, namely $v$ plus the solution of the Dirichlet problem with initial value $f$. For $t > 0$ it is the sum over $n \ge 1$ of $(b_n(f)\exp(-n^2t) + T_n(t))\sin(nx)$.
4. (Duhamel integral) Under the assumptions of (3), let $P(x, \tau, s)$ be the value at $(x, \tau)$ of the solution of the Dirichlet problem whose initial value at $x$ is $g(x, s)$. Then $P$ is continuous and $v(x, t) = \int_0^t P(x, t - s, s)\,ds$ on $S$.
:::

## 직관

막대 안에서 열이 난다고 합시다. 자리 $x$, 시각 $t$에서 열이 나는 세기가 $g(x, t)$입니다. 두 끝은 여전히 온도 $0$에 붙들려 있습니다.

열원이 시간에 따라 변하지 않으면 온도는 언젠가 자리를 잡습니다. 자리를 잡은 온도 $q$에서는 안에서 나는 열과 퍼져 나가는 열이 맞먹어 $q'' = -\rho$입니다. 지금의 온도와 $q$의 차는 열원이 없는 막대의 온도이고, 그런 온도가 $\exp(-t)$의 빠르기로 사라진다는 것은 이미 압니다. 이것이 (2)입니다.

열원이 시간에 따라 변하면 물결마다 따로 봅니다. 열원의 $n$번째 사인 계수 $g_n(t)$는 $n$번째 물결만 키우고, 그 물결은 그와 함께 $-n^2$의 비율로 줄어듭니다. 그래서 $n$번째 물결의 크기는 $T_n' = -n^2T_n + g_n$을 따릅니다. 이 방정식의 해가 $T_n$입니다. 식을 보면 시각 $s$에 더해진 $g_n(s)$가 남은 시간 $t - s$ 동안 줄어든 것을 모두 더하고 있습니다.

(4)는 같은 말을 물결로 나누지 않고 한 것입니다. 시각 $s$에 더해진 열 $g(\cdot, s)$를 그 순간의 처음 온도로 보고, 남은 시간 동안 열원 없이 퍼지게 한 뒤 모든 $s$에 대하여 더합니다.

(3)의 가정에서 끝값이 $0$이라는 것은 부분적분을 두 번 할 때 끝점의 항을 없애는 자리에 쓰입니다. 그 덕분에 $g_n(t)$가 $1/n^2$의 크기로 줄고, 급수를 $x$로 두 번, $t$로 한 번 미분해도 수렴합니다. (3)은 $\partial_2\partial_2 u$에 대해서는 아무 말도 하지 않습니다. $g$가 $t$에 대하여 미분가능하다고 하지 않았기 때문입니다.

## 증명

:::idea
유일성과 크기는 최대 원리입니다. (2)는 정상상태를 빼는 것이고, (3)은 $T_n$의 크기를 어림한 뒤 급수의 항별 편미분을 쓰는 것입니다. 마지막에 $\sum g_n(t)\sin(nx)$가 정말로 $g(x, t)$인지를 확인해야 합니다. (4)에서는 급수와 적분의 순서를 바꿉니다.
:::

:::hint
두 해의 차는 어떤 방정식을 만족하고, 처음과 두 끝에서 값이 얼마일까요?
:::

:::hint
$g_n(s)$의 적분을 $x$에 대하여 두 번 부분적분하세요. $\int_0^t \exp(-n^2(t - s))\,ds \le 1/n^2$입니다.
:::

:::hint
사인 계수의 급수가 절대수렴하고 끝값이 $0$인 연속함수는 그 사인 급수의 합입니다.
:::

:::proof
**1의 증명.** $u_1$, $u_2$가 둘 다 해라 하고 $T > 0$이라 하자. $[0, \pi] \times [0, T]$의 포물 경계에서 $u_1 = u_2$이고, 안쪽에서 $\partial_2 u_1 - \partial_1\partial_1 u_1 = g = \partial_2 u_2 - \partial_1\partial_1 u_2$이다. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (3)에 의해 $u_1 = u_2$이고, $T$는 아무 양수이다. 어림은 그 항목의 (4)를 $\beta = \max|f|$로 쓴 것이다. $|g| \le M$이므로 $M \ge 0$이다.

**2의 증명.** $x \in [0, \pi]$에서
$$
\begin{aligned}
&\int_0^x (x - s)\rho(s)\,ds \\
&\quad = x\int_0^x \rho(s)\,ds - \int_0^x s\rho(s)\,ds
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 이 함수는 미분가능하고 도함수는 $\int_0^x \rho(s)\,ds + x\rho(x) - x\rho(x) = \int_0^x \rho(s)\,ds$이며, 그 도함수는 $\rho(x)$이다. 따라서 $q$는 두 번 미분가능하고 $q'' = -\rho$이다. $q(0) = 0$이고 $q(\pi) = \int_0^\pi (\pi - s)\rho(s)\,ds - \int_0^\pi (\pi - s)\rho(s)\,ds = 0$이다. $\tilde{q}$도 그런 함수이면 $(q - \tilde{q})'' = 0$이므로 $q - \tilde{q}$는 일차 이하의 다항함수이고, $0$과 $\pi$에서 $0$이므로 영함수이다.

$f - q$는 끝값이 $0$인 연속함수이므로 구간 위의 열방정식의 초기–경계값 문제의 (1)에 의해 $w$가 있다. $u(x, t) = q(x) + w(x, t)$로 두면 (가), (다), (라)가 성립하고, $S^\circ$에서
$$
\begin{aligned}
&\partial_2 u - \partial_1\partial_1 u \\
&\quad = \partial_2 w - \partial_1\partial_1 w - q'' = \rho
\end{aligned}
$$
이므로 (나)도 성립한다. $q'' = -\rho$가 연속이므로 여기의 편도함수는 모두 연속이다. 어림은 $w$에 [[decay-for-the-heat-equation|열방정식의 해가 줄어드는 속도]]의 (6)의 (i)을 쓴 것이다.

**3의 증명.** (i) $x$에서의 값이 $g(x, s)$인 함수를 $\gamma$라 하면 $\gamma'' = h(\cdot, s)$는 연속이고 $\gamma(0) = \gamma(\pi) = 0$이다. [[integration-by-parts|부분적분]]의 (1)을 두 번 쓴다. 첫 번째에서는 $\gamma$의 끝값이 $0$이므로, 두 번째에서는 $\sin 0 = \sin(n\pi) = 0$이므로 끝점의 항이 없고
$$
\begin{aligned}
&\int_0^\pi \gamma(x)\sin(nx)\,dx \\
&\quad = \frac{1}{n}\int_0^\pi \gamma'(x)\cos(nx)\,dx \\
&\quad = -\frac{1}{n^2}\int_0^\pi \gamma''(x)\sin(nx)\,dx
\end{aligned}
$$
이다. $0 \le s \le T$이면 마지막 적분의 절댓값은 $\pi K_T$ 이하이므로 $|g_n(s)| \le 2K_T/n^2$이다. $g_n$은 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)에 의해 $T > 0$마다 $[0, T]$에서 연속이므로 $[0, \infty)$에서 연속이다.

[[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (3)을 $I = [0, \infty)$, $a = -n^2$, $b = g_n$, 초깃값 $0$으로 쓰면 $T_n$은 $T_n' = -n^2T_n + g_n$, $T_n(0) = 0$의 해이다. $0 \le t \le T$에서
$$
\begin{aligned}
&\int_0^t \exp(-n^2(t - s))\,ds \\
&\quad = \frac{1 - \exp(-n^2t)}{n^2} \le \frac{1}{n^2}
\end{aligned}
$$
이므로 $|T_n(t)| \le 2K_T/n^4$이다.

(ii) $X = \mathbb{R} \times [0, \infty)$라 하고 $X$에서 $v_n(x, t) = T_n(t)\sin(nx)$로 둔다. $n$번째 항이 각각
$$
\begin{gathered}
T_n(t)\sin(nx), \quad nT_n(t)\cos(nx), \\
-n^2T_n(t)\sin(nx), \quad T_n'(t)\sin(nx)
\end{gathered}
$$
인 $X$ 위의 네 함수열을 생각한다. 모두 연속함수의 열이다. $T > 0$이고 $0 \le t < T$이면 (i)에 의해 $|T_n'(t)| \le n^2|T_n(t)| + |g_n(t)| \le 4K_T/n^2$이고, 네 열의 $n$번째 항의 절댓값은 모두 $4K_T/n^2$ 이하이다. $K_T$로는 $h$의 $[0, \pi] \times [0, T]$에서의 절댓값의 최댓값을 쓴다. $n$번째 항이 $1/n^2$인 급수는 수렴하고([[comparison-test|비교 판정법]]의 (6)), $\mathbb{R} \times [0, T)$ 꼴의 집합들은 $X$의 열린 덮개이므로 [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (1)에 의해 네 열은 $X$에서 국소적으로 지배된다. 그 항목의 (2)에 의해 네 급수는 절대수렴하고 그 합 $V_0$, $V_1$, $V_{11}$, $V_2 : X \to \mathbb{R}$는 연속이다. $v$는 $V_0$의 $S$로의 제한이다.

열린집합 $\mathbb{R} \times (0, \infty)$에서 네 열은 차례로 $v_n$, $\partial_1 v_n$, $\partial_1\partial_1 v_n$, $\partial_2 v_n$이다. 급수의 항별 편미분의 (4)를 목록 $\{\emptyset, (1), (2), (1, 1)\}$로 쓰면, 거기에서 $\partial_1 V_0 = V_1$, $\partial_1\partial_1 V_0 = V_{11}$, $\partial_2 V_0 = V_2$이고
$$
\begin{aligned}
&\partial_2 V_0 - \partial_1\partial_1 V_0 \\
&\quad = \sum_{n=1}^{\infty} \bigl(T_n'(t) + n^2T_n(t)\bigr)\sin(nx) \\
&\quad = \sum_{n=1}^{\infty} g_n(t)\sin(nx)
\end{aligned}
$$
이다. $t \ge 0$을 고정하면 $x$에서의 값이 $g(x, t)$인 함수는 끝값이 $0$인 연속함수이고 그 사인 계수 $g_n(t)$의 급수는 절대수렴한다. 열방정식의 해가 줄어드는 속도의 (1)의 (iii)에 의해 $0 \le x \le \pi$이고 $t \ge 0$이면
$$
\sum_{n=1}^{\infty} g_n(t)\sin(nx) = g(x, t)
$$
이다. 따라서 $v$는 (나)를 만족한다. (가)는 보였고, $T_n(0) = 0$이므로 $v(x, 0) = 0$이며, $\sin 0 = \sin(n\pi) = 0$이므로 (다)도 성립한다.

$S^\circ$에서의 세 편도함수는 $V_1$, $V_{11}$, $V_2$의 제한이다. $t = 0$에서 $T_n(0) = 0$이고 $T_n'(0) = g_n(0)$이므로, $V_1(x, 0) = V_{11}(x, 0) = 0$이고 $0 \le x \le \pi$에서 $V_2(x, 0) = \sum_{n=1}^{\infty} g_n(0)\sin(nx) = g(x, 0)$이다.

(iii) $f$를 초깃값으로 하는 디리클레 문제의 해를 $w$라 하면 $v + w$는 (가)–(라)를 만족한다. 유일성은 (1)이다. $w$의 급수에 $v$의 급수를 더하면 마지막 식이다.

**4의 증명.** 구간 위의 열방정식의 초기–경계값 문제의 (1)과 열방정식의 해가 줄어드는 속도의 (1)의 (iii)에 의해, $\tau > 0$일 때와 $\tau = 0$일 때 모두
$$
\begin{aligned}
P(x, \tau, s) &= \sum_{n=1}^{\infty} g_n(s)\exp(-n^2\tau) \\
&\qquad\quad \cdot \sin(nx)
\end{aligned}
$$
이다. $T > 0$이고 $0 \le s < T$이면 $n$번째 항의 절댓값은 $2K_T/n^2$ 이하이다. $s < T$인 점 전체의 집합들은 $P$의 정의역의 열린 덮개이므로, 급수의 항별 편미분의 (1)과 (2)에 의해 $P$는 연속이다.

$t = 0$이면 양쪽이 모두 $0$이다. $t > 0$이라 하자. $T > t$로 두면 $0 \le s \le t$에서
$$
\begin{aligned}
&\Bigl|P(x, t - s, s) \\
&\ - \sum_{n=1}^{N} g_n(s)\exp(-n^2(t - s)) \\
&\qquad\quad \cdot \sin(nx)\Bigr| \\
&\quad \le \sum_{n=N+1}^{\infty} \frac{2K_T}{n^2}
\end{aligned}
$$
이고, 오른쪽은 $s$에 따르지 않으며 $N \to \infty$일 때 $0$으로 수렴한다. [[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)에 의해 $[0, t]$에서 적분과 합의 순서를 바꿀 수 있고, $n$번째 항의 적분은 $T_n(t)\sin(nx)$이다.
:::

## 예시와 반례

:::example[고르게 데우는 막대]
$f = 0$이고 $g = 1$이라 합시다. (2)의 정상상태는
$$
q(x) = \frac{x(\pi - x)}{2}
$$
입니다. $x(\pi - x)$의 $n$번째 사인 계수는 $n$이 홀수이면 $8/(\pi n^3)$, 짝수이면 $0$이므로([[cosine-and-sine-series-examples|코사인 급수와 사인 급수의 예]]의 (1)의 (i)), $t > 0$에서
$$
\begin{aligned}
&u(x, t) = \frac{x(\pi - x)}{2} \\
&\ - \sum_{k=1}^{\infty} \frac{4\exp(-(2k - 1)^2t)}{\pi(2k - 1)^3} \\
&\qquad\quad \cdot \sin((2k - 1)x)
\end{aligned}
$$
입니다. 막대의 온도는 $0$에서 시작해 포물선 모양으로 다가가고, 가운데의 온도는 $\pi^2/8$로 갑니다.
:::

:::example[식는 빠르기와 같은 빠르기로 약해지는 열원]
$f = 0$이고 $g(x, t) = \exp(-t)\sin x$라 합시다. $g_1(t) = \exp(-t)$이고 나머지 계수는 $0$입니다. $T_1(t) = \int_0^t \exp(-(t - s))\exp(-s)\,ds = t\exp(-t)$이므로
$$
u(x, t) = t\exp(-t)\sin x
$$
입니다. 온도는 $t = 1$까지 올라갔다가 그 뒤에 내려갑니다.
:::

:::counterexample[끝에서 0 이 아닌 열원과 귀퉁이에서의 편도함수]
앞의 예의 $f = 0$, $g = 1$에서 해 $u$는 있지만 $\partial_2 u$는 $S$까지 연속으로 넓혀지지 않습니다. 넓힌 연속함수 $z : S \to \mathbb{R}$가 있다고 합시다. $0 < t' < t$이고 $0 < x < \pi$이면 $u(x, t) - u(x, t') = \int_{t'}^{t} z(x, s)\,ds$입니다. $x \to 0$으로 보내면 왼쪽은 $0$이 되므로 $\int_{t'}^{t} z(0, s)\,ds = 0$이고, 이것이 모든 $t' < t$에서 성립하므로 $s > 0$에서 $z(0, s) = 0$입니다. 따라서 $z(0, 0) = 0$입니다.

한편 $\partial_1\partial_1 u = \partial_2 u - 1$도 연속함수 $y = z - 1$로 넓혀집니다. $0 < x < \pi$이고 $\delta$가 작은 양수이면
$$
\begin{aligned}
&u(x + \delta, t) + u(x - \delta, t) - 2u(x, t) \\
&= \int_0^\delta (\delta - r)\bigl(y(x + r, t) \\
&\qquad\quad + y(x - r, t)\bigr)\,dr
\end{aligned}
$$
입니다. $t \to 0$으로 보내면 왼쪽은 $0$이 됩니다. $y(x, 0) \ne 0$이면 작은 $\delta$에서 오른쪽의 극한은 $0$이 아니므로 $y(x, 0) = 0$이고 $z(x, 0) = 1$입니다. $x \to 0$으로 보내면 $z(0, 0) = 1$이 되어 앞의 것과 어긋납니다. 이 열원은 (3)의 가정 가운데 끝값이 $0$이라는 것만 만족하지 않습니다.
:::

## 확인 질문

:::check[두 끝의 온도가 0 이 아닌 수로 정해져 있으면 어떻게 하는가?]
두 끝의 온도가 $\alpha$, $\beta$이고 처음 온도의 끝값도 $\alpha$, $\beta$이면, 일차함수 $\ell(x) = \alpha + (\beta - \alpha)x/\pi$를 뺍니다. $\ell'' = 0$이므로 $u - \ell$은 같은 열원 $g$를 갖고 처음 온도가 $f - \ell$인 비동차 문제의 해입니다.
:::

:::check[(4)의 P 에 뒤아멜 원리를 바로 쓰면 (3)이 나오는가?]
지금 가진 어림만으로는 나오지 않습니다. [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (5)는 $P$를 $\tau$로 미분한 함수가 $\tau = 0$까지 연속이라고 가정합니다. $P$의 급수를 $\tau$로 항마다 미분하면 $n$번째 항의 크기는 $n^2|g_n(s)|$까지 커질 수 있습니다. (3)의 (i)의 어림은 이것이 $2K_T$ 이하라고만 말하므로, 이 어림으로는 $\tau = 0$에서 급수가 수렴하는지 알 수 없습니다. $s$에 대하여 먼저 적분하면 $1/n^2$이 하나 더 생깁니다. (3)이 급수로 증명하는 까닭입니다.
:::
