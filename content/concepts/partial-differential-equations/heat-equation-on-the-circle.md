---
title: 원 위의 열방정식
title_en: The Heat Equation on the Circle
aliases: [주기적 열방정식, 2π-주기인 열방정식의 해, 고리 위의 열방정식, periodic heat equation, heat equation with periodic boundary conditions, heat equation on a ring]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35A02", "42A10"]
level: undergrad
summary: "연속인 2π-주기함수 f 를 처음 온도로 하는 열방정식의 주기해는 정확히 하나이고, t > 0 에서는 f 의 푸리에 계수로 쓴 급수이다. f 의 푸리에 급수가 수렴하는지는 묻지 않는다. 페예르 평균으로 만든 유한 합들이 t ≥ 0 전체에서 해로 고르게 수렴한다는 것으로 증명한다. 최대 원리, 안정성, 짝홀의 보존, 시각 옮기기도 적는다."
requires: [euclidean-metric-on-rn, partial-differential-equation, periodic-function, k-times-continuously-differentiable, complex-field, fourier-coefficients, even-and-odd-functions, maximum-principle-for-the-heat-equation, separated-solutions-of-the-heat-equation, trigonometric-polynomial, fejer-mean, fejer-theorem, uniformly-cauchy-sequence-of-maps, uniform-limit-of-continuous-maps, sine-series-solution-of-the-heat-equation, ratio-test-for-series, linear-change-of-variables-in-pde, uniform-convergence]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절의 Example 4.6.2 (p.238), 4.6.4 소절 Exercises, Exercise 4.6.4 (p.241), Exercise 4.6.10 (p.242)"
    checked: original
    note: "둥근 철사에서 양 끝의 값과 기울기가 맞는다는 조건 u(0, t) = u(L, t), u_x(0, t) = u_x(L, t) 를 두고 급수해를 찾으라는 연습문제이다. 이 항목은 이 문제를 ℝ 위의 2π-주기함수의 말로 진술한다. 출처의 문제는 급수를 구하는 데까지이고, 해의 유일성과 초깃값까지의 연속은 묻지 않는다. 길이 L 과 계수 k 를 그대로 둔 문제이므로 확인 질문 '둘레가 L 이고 계수가 k 인 고리에서는 해를 어떻게 얻는가?'의 상황이다. Example 4.6.2 와 Exercise 4.6.4 는 막대에서 초깃값이 사인이나 코사인 둘의 합인 경우이고, 예시 '유한 합인 초깃값'처럼 항마다 지수함수를 곱해 푼다."
  - ref: laugesen-harmonic-analysis
    loc: "2장 Fourier series: summability in norm, Theorem 2.6 (p.21), Connection to PDEs, 2 (p.23)"
    checked: original
    note: "원 위의 적분가능한 f 와 가우스 핵 G_s 의 합성곱 w(s, t) 가 w_s = w_tt 를 풀고 처음 값이 f 라고 적는다. s 가 시각이고 t 가 원 위의 자리이다. 증명은 w 를 e^{−j²s} 이 곱해진 푸리에 급수로 적고 항마다 미분하는 것이고, 이 급수가 (2)의 급수의 복소 꼴이다. 처음 값은 Theorem 2.6 의 뜻이다. f 가 연속이면 s 가 0 으로 갈 때 고르게 f 로 가까워진다. (1)의 존재 부분에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이고, $2\pi$-주기와 실함수의 최댓값·최솟값은 [[periodic-function|주기함수]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 함수 $\iota$는 [[complex-field]]의 것이다.

$f : \mathbb{R} \to \mathbb{R}$가 연속인 $2\pi$-주기함수라 하자. $0$ 이상인 정수 $n$에 대하여 실수
$$
\begin{aligned}
\alpha_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx, \\
\beta_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx
\end{aligned}
$$
를 둔다. [[fourier-coefficients|푸리에 계수]]의 (4)의 (ii)에 의해 $a_n(\iota \circ f) = \iota(\alpha_n)$이고, $n \ge 1$이면 $b_n(\iota \circ f) = \iota(\beta_n)$이다.

**원 위의 열방정식의 초깃값 문제.** 다음 네 조건을 만족하는 함수 $u : \mathbb{R} \times [0, \infty) \to \mathbb{R}$를 **$f$를 초깃값으로 하는 원 위의 열방정식의 해**라 한다.

- (가) $u$는 $\mathbb{R} \times [0, \infty)$에서 연속이다.
- (나) 모든 $x$와 모든 $t \ge 0$에서 $u(x + 2\pi, t) = u(x, t)$이다.
- (다) $u$는 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해이다.
- (라) 모든 $x$에서 $u(x, 0) = f(x)$이다.

다음이 성립한다.

1. (존재와 유일성) $f$를 초깃값으로 하는 원 위의 열방정식의 해는 정확히 하나 있다. 아래에서 이것을 $u$로 쓴다.
2. (급수의 꼴과 매끄러움) 모든 실수 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} \exp(-n^2t) \\
   &\quad \cdot \bigl(\alpha_n\cos(nx) \\
   &\qquad + \beta_n\sin(nx)\bigr)
   \end{aligned}
   $$
   이고 급수는 절대수렴한다. $u$는 $\mathbb{R} \times (0, \infty)$에서 모든 $m$에 대하여 $m$번 연속미분가능하다.
3. (최대 원리와 안정성) 모든 $(x, t) \in \mathbb{R} \times [0, \infty)$에서
   $$
   \min f \le u(x, t) \le \max f
   $$
   이다. $\tilde{f}$도 연속인 $2\pi$-주기 실함수이고 $\tilde{u}$가 $\tilde{f}$를 초깃값으로 하는 해이며, 실수 $\eta$가 모든 $x$에서 $|f(x) - \tilde{f}(x)| \le \eta$를 만족하면, 모든 $(x, t)$에서 $|u(x, t) - \tilde{u}(x, t)| \le \eta$이다.
4. (짝과 홀) $f$가 [[even-and-odd-functions|짝함수]]이면 모든 $(x, t)$에서 $u(-x, t) = u(x, t)$이고, $f$가 홀함수이면 $u(-x, t) = -u(x, t)$이다.
5. (유한 합으로 고르게 가까이 가기) 자연수 $N$에 대하여
   $$
   \begin{aligned}
   v_N(x, t) &= \frac{\alpha_0}{2} \\
   &+ \sum_{n=1}^{N-1} \Bigl(1 - \frac{n}{N}\Bigr) \\
   &\quad \cdot \exp(-n^2t) \\
   &\quad \cdot \bigl(\alpha_n\cos(nx) \\
   &\qquad + \beta_n\sin(nx)\bigr)
   \end{aligned}
   $$
   로 두자. $N = 1$이면 합은 $0$이다. 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N_0$이 있어, $N \ge N_0$인 모든 자연수 $N$과 모든 $(x, t) \in \mathbb{R} \times [0, \infty)$에서 $|v_N(x, t) - u(x, t)| < \varepsilon$이다.
6. (시각 옮기기) $s \ge 0$이고 $f_s(x) = u(x, s)$라 하자. $f_s$는 연속인 $2\pi$-주기함수이고, $(x, t)$에서의 값이 $u(x, s + t)$인 함수는 $f_s$를 초깃값으로 하는 원 위의 열방정식의 해이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and $2\pi$-periodic, and for integers $n \ge 0$ put $\alpha_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx$ and $\beta_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx$; these are the real forms of the Fourier coefficients $a_n(\iota \circ f)$, $b_n(\iota \circ f)$. A **solution of the heat equation on the circle with initial value $f$** is a function $u : \mathbb{R} \times [0, \infty) \to \mathbb{R}$ that is continuous, satisfies $u(x + 2\pi, t) = u(x, t)$, solves $\partial_2 u = \partial_1\partial_1 u$ on $\mathbb{R} \times (0, \infty)$, and satisfies $u(x, 0) = f(x)$ for all $x$.

1. (Existence and uniqueness) There is exactly one such solution; call it $u$.
2. (Series form and smoothness) For $t > 0$ we have $u(x, t) = \frac{\alpha_0}{2} + \sum_{n=1}^{\infty} \exp(-n^2t)\bigl(\alpha_n\cos(nx) + \beta_n\sin(nx)\bigr)$, the series converging absolutely, and $u$ is $m$ times continuously differentiable on $\mathbb{R} \times (0, \infty)$ for every $m$.
3. (Maximum principle and stability) $\min f \le u(x, t) \le \max f$ for all $(x, t)$ with $t \ge 0$. If $\tilde{u}$ is the solution with initial value $\tilde{f}$ and $|f - \tilde{f}| \le \eta$ on $\mathbb{R}$, then $|u - \tilde{u}| \le \eta$ on $\mathbb{R} \times [0, \infty)$.
4. (Even and odd) If $f$ is even, then $u(-x, t) = u(x, t)$; if $f$ is odd, then $u(-x, t) = -u(x, t)$.
5. (Uniform approximation by finite sums) For natural numbers $N$ put $v_N(x, t) = \frac{\alpha_0}{2} + \sum_{n=1}^{N-1} \bigl(1 - \frac{n}{N}\bigr)\exp(-n^2t)\bigl(\alpha_n\cos(nx) + \beta_n\sin(nx)\bigr)$. For every $\varepsilon > 0$ there is $N_0$ such that $|v_N(x, t) - u(x, t)| < \varepsilon$ for all $N \ge N_0$ and all $(x, t) \in \mathbb{R} \times [0, \infty)$.
6. (Shifting time) If $s \ge 0$ and $f_s(x) = u(x, s)$, then $f_s$ is continuous and $2\pi$-periodic, and the function with value $u(x, s + t)$ at $(x, t)$ is the solution with initial value $f_s$.
:::

## 직관

가는 철사를 둥글게 이어 고리로 만들었다고 합시다. 고리를 따라 잰 자리를 $x$라 하고 한 바퀴를 $2\pi$로 두면, 온도는 $x$에 대하여 $2\pi$-주기인 함수입니다. 고리에는 끝이 없으므로 끝에서 무엇을 정해 줄 일이 없습니다. 처음 온도 $f$만 주면 됩니다. "원 위"라는 말은 이 뜻이고, 여기서 다루는 것은 모두 $\mathbb{R}$ 위의 주기함수입니다.

$t > 0$에서 해가 무엇이어야 하는지는 금방 짐작할 수 있습니다. $f$의 푸리에 급수의 $n$번째 항에 $\exp(-n^2t)$를 곱하면 됩니다. 어려운 것은 $t$가 $0$으로 갈 때입니다. 급수에 $t = 0$을 그냥 넣으면 $f$의 푸리에 급수가 되는데, $f$가 연속이라는 것만으로는 이 급수가 $f(x)$로 수렴한다고 말할 수 없습니다.

증명은 이 문제를 비켜 갑니다. $f$에 고르게 가까이 가는 것이 이미 알려진 페예르 평균을 처음 온도로 삼습니다. 이것은 유한 합이므로 해도 유한 합이고, $t = 0$에서 아무 문제가 없습니다. 최대 원리는 처음에 $\varepsilon$만큼 가까운 두 해가 끝까지 $\varepsilon$만큼 가깝다고 말합니다. 그래서 $t = 0$에서의 고른 수렴이 모든 시각으로 옮겨지고, 극한은 $t = 0$까지 연속입니다. 푸리에 급수가 수렴하는지는 끝내 묻지 않아도 됩니다.

(3)은 온도가 처음의 가장 낮은 값과 가장 높은 값 사이를 벗어나지 않는다는 말입니다. (6)은 어느 순간의 온도만 알면 그 뒤가 정해지고, 그 전에 무슨 일이 있었는지는 상관없다는 말입니다.

## 증명

:::idea
유한 합 $v_N$은 $t = 0$에서 $f$의 페예르 평균입니다. 최대 원리로 $(v_N)$이 $t \ge 0$ 전체에서 고르게 코시임을 보이고, 그 극한이 $t > 0$에서 급수와 같음을 확인합니다.
:::

:::hint
$v_N - v_M$도 열방정식의 주기해입니다. $t = 0$에서의 크기를 알면 모든 시각에서의 크기를 압니다.
:::

:::hint
$t > 0$에서 급수와 $v_N$의 $n$번째 항의 차에는 $n \le N - 1$이면 $n/N$이, $n \ge N$이면 $1$이 붙습니다. $1 \le n/N$으로 어림해 하나의 식으로 만드세요.
:::

:::proof
$K$를 $|f|$의 최댓값이라 하자. 주기함수의 (6)에 의해 있다. 푸리에 계수의 (5)에 의해 모든 $n$에서 $|\alpha_n| \le 2K$, $|\beta_n| \le 2K$이다.

**1의 증명.** *유일성.* $u$와 $w$가 모두 조건 (가)–(라)를 만족한다고 하자. 모든 $T > 0$에서 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (5)의 (ii)를 $\eta = 0$으로 쓰면 $\mathbb{R} \times [0, T]$에서 $u = w$이다. $T$는 아무 양수이므로 $u = w$이다.

*유한 합.* $v_N$은 (5)의 것이라 하자. $v_N$은 $\mathbb{R}^2$ 전체에서 정해지는 유한 합이고 연속이며, $x$에 대하여 $2\pi$-주기이고, [[separated-solutions-of-the-heat-equation|열방정식의 변수분리해]]의 (4)와 편미분방정식과 고전적 해의 (3)의 (i)에 의해 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해이다. [[trigonometric-polynomial|삼각다항식]]의 (4)의 (iii)과 (i), 푸리에 계수의 (4)의 (i), [[fejer-mean|페예르 평균]]의 (2)에 의해 모든 $x$에서
$$
\iota(v_N(x, 0)) = \sigma_N(\iota \circ f; x)
$$
이다. 두 쪽 모두 $0$번째 계수가 $\iota(\alpha_0)/2$이고, $1 \le n \le N - 1$에서 $\cos(nx)$, $\sin(nx)$의 계수가 $(1 - n/N)\iota(\alpha_n)$, $(1 - n/N)\iota(\beta_n)$인 삼각다항식이기 때문이다.

*고르게 코시.* $\varepsilon > 0$이라 하자. [[fejer-theorem|페예르 정리]]의 (1)에 의해 자연수 $N_0$이 있어 $N \ge N_0$이면 모든 $x$에서 $|v_N(x, 0) - f(x)| < \varepsilon/3$이다. $N, M \ge N_0$이면 모든 $x$에서 $|v_N(x, 0) - v_M(x, 0)| \le 2\varepsilon/3$이므로, 최대 원리의 (5)의 (ii)를 모든 $T > 0$에서 쓰면 모든 $(x, t) \in \mathbb{R} \times [0, \infty)$에서
$$
|v_N(x, t) - v_M(x, t)| \le \frac{2\varepsilon}{3} < \varepsilon
$$
이다. 곧 $(v_N)$은 $\mathbb{R} \times [0, \infty)$에서 고르게 코시이다. [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (4)에 의해 $(v_N)$은 어떤 함수 $u : \mathbb{R} \times [0, \infty) \to \mathbb{R}$로 고르게 수렴하고, [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $u$는 연속이다. $v_N(x + 2\pi, t) = v_N(x, t)$에서 극한을 얻으면 (나)이고, $v_N(x, 0)$은 $f(x)$로 수렴하므로 (라)이다.

*$t > 0$에서의 급수.* 계수 $\alpha_n$, $\beta_n$은 $2K$로 유계이므로, [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 (1)에 의해 (2)의 오른쪽 급수는 $\mathbb{R} \times (0, \infty)$에서 절대수렴한다. 그 합을 $S(x, t)$로 쓰자. $S$는 모든 $m$에서 $m$번 연속미분가능한 열방정식의 해이다. $t > 0$에서 $S - v_N$의 $n$번째 항은 $\exp(-n^2t)\bigl(\alpha_n\cos(nx) + \beta_n\sin(nx)\bigr)$에 $n \le N - 1$이면 $n/N$을, $n \ge N$이면 $1$을 곱한 것이다. 어느 경우에나 곱한 수는 $n/N$ 이하이고 $\exp(-n^2t) \le \exp(-nt)$이므로
$$
\begin{aligned}
&|S(x, t) - v_N(x, t)| \\
&\quad \le \frac{4K}{N}\sum_{n=1}^{\infty} n\exp(-nt)
\end{aligned}
$$
이다. 오른쪽 급수는 [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 수렴하고 그 합은 $N$에 무관하므로, $N$이 커질 때 오른쪽은 $0$으로 수렴한다. 따라서 $u(x, t) = S(x, t)$이다. 그러므로 $u$는 (다)를 만족한다.

**2의 증명.** 방금 보인 $u = S$와 $S$의 성질이다.

**3의 증명.** 최대 원리의 (5)의 (i)을 모든 $T > 0$에서 $u$에 쓰면, $\mathbb{R} \times [0, T]$에서 $u$의 값은 $t = 0$에서의 어떤 두 값, 곧 $f$의 어떤 두 값 사이에 있다. 안정성은 최대 원리의 (5)의 (ii)이다.

**4의 증명.** $w(x, t) = u(-x, t)$라 하자. $w$는 연속이고 $x$에 대하여 $2\pi$-주기이며, [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)의 (ii)에서 $x_0 = t_0 = 0$, $\lambda = -1$, $k = 1$로 두면 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해이다. $w(x, 0) = f(-x)$이다. $f$가 짝이면 $w$와 $u$는 초깃값이 같으므로 (1)에 의해 $w = u$이다. $f$가 홀이면 $-w$는 초깃값이 $f$인 해이므로 $-w = u$이다.

**5의 증명.** (1)의 증명에서 $u$는 $(v_N)$의 고른 극한이었고, 해는 하나뿐이다. [[uniform-convergence|고른 수렴]]의 (8)로 풀어 쓴 것이다.

**6의 증명.** (가)와 (나)에 의해 $f_s$는 연속이고 $2\pi$-주기이다. $w(x, t) = u(x, s + t)$는 $\mathbb{R} \times [0, \infty)$에서 연속이고 $x$에 대하여 $2\pi$-주기이며 $w(x, 0) = f_s(x)$이다. 일차 변수 바꾸기의 (3)의 (ii)에서 $x_0 = 0$, $t_0 = s$, $\lambda = k = 1$로 두면 $w$는 $t > -s$인 점에서, 따라서 $\mathbb{R} \times (0, \infty)$에서 해이다. (1)에 의해 이런 함수는 하나이다.
:::

## 예시와 반례

:::example[유한 합인 초깃값]
$f(x) = \cos x\sin(2x)$라 합시다. $f(x) = \frac{1}{2}\sin(3x) + \frac{1}{2}\sin x$이므로 해는
$$
\begin{aligned}
u(x, t) &= \tfrac{1}{2}\exp(-t)\sin x \\
&\quad + \tfrac{1}{2}\exp(-9t)\sin(3x)
\end{aligned}
$$
입니다. $f$가 홀함수이고 $u$도 모든 시각에서 $x$에 대하여 홀입니다. $t$가 커지면 $\sin(3x)$의 몫이 먼저 사라져 그래프가 사인 곡선 하나의 모양에 가까워집니다.
:::

:::example[꺾인 곳이 있는 초깃값]
$[-\pi, \pi]$에서 $f(x) = |x|$인 $2\pi$-주기함수 $f$를 생각합시다. $f$는 연속이고 $0$에서 미분가능하지 않습니다. 해 $u$는 $t > 0$에서 몇 번이든 연속미분가능하고 $0 \le u \le \pi$입니다. $f$가 짝함수이므로 $u(-x, t) = u(x, t)$이고, 이 식을 $x$로 미분하면 모든 $t > 0$에서 $\partial_1 u(0, t) = 0$입니다. 처음의 뾰족한 골은 바로 다음 순간에 매끄러워집니다.
:::

:::counterexample[주기 조건을 뺀 함수]
$w(x, t) = u(x, t) + x$는 $\mathbb{R} \times [0, \infty)$에서 연속이고 $t > 0$에서 열방정식의 해이지만, $x$에 대하여 $2\pi$-주기가 아닙니다. $f = 0$이면 $u = 0$이고 $w(x, t) = x$는 유계도 아닙니다. (나)는 (3)의 결론에 필요한 조건입니다.
:::

## 확인 질문

:::check[둘레가 L 이고 계수가 k 인 고리에서는 해를 어떻게 얻는가?]
$x$를 $2\pi/L$배, $t$를 $4\pi^2k/L^2$배 하면 됩니다. $g$가 연속인 $L$-주기함수이면 $f(y) = g(Ly/(2\pi))$는 $2\pi$-주기이고, $f$를 초깃값으로 하는 해 $u$에 대하여
$$
w(x, t) = u\Bigl(\frac{2\pi x}{L}, \frac{4\pi^2kt}{L^2}\Bigr)
$$
가 $\partial_2 w = k\,\partial_1\partial_1 w$의 해이고 $w(x, 0) = g(x)$입니다. 일차 변수 바꾸기의 (3)입니다.
:::

:::check[증명에서 푸리에 급수의 부분합 대신 페예르 평균을 쓴 까닭은 무엇인가?]
$t = 0$에서 $f$로 고르게 수렴하는 유한 합이 필요하기 때문입니다. 페예르 정리는 연속인 주기함수라면 언제나 그렇다고 말합니다. 부분합이 고르게 수렴한다는 앞 강의의 정리들은 연속보다 센 가정을 두었습니다. $t > 0$에서는 곱한 수 $1 - n/N$의 영향이 사라져 해가 푸리에 계수 그대로의 급수가 됩니다.
:::
