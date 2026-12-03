---
title: 연속 주기함수로 평균제곱 근사
title_en: Mean-Square Approximation by Continuous Periodic Functions
aliases: [연속함수로 L² 근사, 연속 주기함수에 의한 근사, 꺾은선 근사, approximation by continuous periodic functions, L2 approximation by continuous periodic functions]
kind: theorem
field: harmonic-analysis
msc: ["26A42", "42A99"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 와 모든 실수에서 |f| ≤ B 인 실수 B 에 대하여, 모든 ε > 0 에 연속인 2π-주기함수 g 가 있어 L² 반노름 ‖f − g‖₂ 와 |f − g| 의 평균이 ε 보다 작고 |g| ≤ B 이며, f 가 실숫값이면 g 도 실숫값이다. 다르부 합의 차가 작은 분할 하나의 점에서의 값을 선분으로 이어 g 를 만든다."
requires: [interval, finite-set, image-of-finite-set, maximum-of-finite-set, recursion-theorem, real-valued-function, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, partition-of-an-interval, finite-sum-of-reals, linearity-and-order-of-finite-sums, darboux-sums, riemann-integral, integrability-criterion, additivity-of-the-integral, linearity-of-the-integral, product-is-integrable, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, continuity-of-complex-operations, integral-of-complex-valued-function, periodic-function, fourier-coefficients, fourier-coefficients-of-basic-functions, integral-inner-product, cauchy-schwarz-for-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.7소절 Exercises, Exercise 11.8.4 (p.206); 11.8.6소절 Parseval's theorem, Theorem 11.8.13 의 증명 (p.204); 11.8.2소절 Fourier series, Example 11.8.3 (p.194)"
    checked: original
    note: "Exercise 11.8.4 (p.206)는 [−π, π] 에서 리만 적분가능한 2π-주기함수 f : ℝ → ℂ 와 ε > 0 에 대하여 ‖f − g‖₂ < ε 인 연속인 2π-주기함수 g : ℝ → ℂ 가 있음을 보이게 한다. (1)과 (2)의 첫 부등식이 이 연습문제의 진술이고, (2)의 둘째 부등식과 (3), (4)는 이 항목이 더했다. 출처는 이것을 연습문제로 두며, 증명(다르부 합의 차가 작은 분할 하나를 잡고 그 점에서의 값을 조각마다 선분으로 잇는 것)은 이 항목이 썼다. 출처는 파스발 정리(Theorem 11.8.13)의 증명을 이 연습문제로 ‖f − h‖₂ < ε 인 연속인 2π-주기함수 h 를 잡는 것으로 시작하고(p.204), 같은 소절 첫머리에서 이런 수렴을 'in the L² sense' 라 부른다(p.203). 예시 '계단함수 h 를 꺾은선으로 잇기' 와 반례 '계단함수 h 를 고른 거리로 근사하기' 의 h 는 출처 Example 11.8.3 (p.194)의 계단함수(0 ≤ x ≤ π 에서 1, −π < x < 0 에서 −1 인 함수의 주기적 연장)와 π 의 홀수배인 점에서만 값이 다르다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Lebl II 연습 11.8.4 의 위치와 사인·코사인 급수의 계수 셋을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수와 실숫값은 [[fourier-coefficients|푸리에 계수]]의 것이고, L² 반노름 $\|f\|_2$는 [[integral-inner-product|적분 내적]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 연속과 $f - g$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이고, $2\pi$-주기는 [[periodic-function|주기함수]]의 것이다. 복소수의 절댓값은 [[modulus-of-complex-number]]의 것이고, 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수라 하고, $B$를 모든 실수 $x$에서 $|f(x)| \le B$를 만족하는 실수라 하자. 그런 $B$가 있다는 것은 [[fourier-coefficients|푸리에 계수]]의 머리말에 있다. 그러면 $0 \le B$이고, 모든 실수 $\varepsilon > 0$에 대하여 다음 (1)–(4)를 모두 만족하는 함수 $g : \mathbb{R} \to \mathbb{C}$가 있다.

1. (연속 주기함수) $g$는 연속인 $2\pi$-주기함수이고, 적분가능한 $2\pi$-주기함수이다.
2. (평균제곱 근사) $f - g$는 적분가능한 $2\pi$-주기함수이고
   $$
   \begin{gathered}
   \|f - g\|_2 < \varepsilon, \\
   \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - g(x)|\,dx < \varepsilon
   \end{gathered}
   $$
   이다.
3. (같은 상계) 모든 실수 $x$에서 $|g(x)| \le B$이다.
4. (실숫값) $f$가 실숫값이면 $g$도 실숫값이다.
:::

:::english
Integrable $2\pi$-periodic functions and real-valuedness are those of the entry on Fourier coefficients, and the L² seminorm $\|f\|_2$ is that of the entry on the integral inner product. Continuity of functions $\mathbb{R} \to \mathbb{C}$ and $f - g$ are those of the entry on continuity of complex operations, and $2\pi$-periodicity is that of the entry on periodic functions. The modulus of a complex number is that of the corresponding entry, and integrals of complex-valued functions are those of the entry on integrals of complex-valued functions.

Let $f$ be an integrable $2\pi$-periodic function and let $B$ be a real number with $|f(x)| \le B$ for every real number $x$. That such a $B$ exists is stated in the preamble of the entry on Fourier coefficients. Then $0 \le B$, and for every real number $\varepsilon > 0$ there is a function $g : \mathbb{R} \to \mathbb{C}$ satisfying all of the following (1)–(4).

1. (Continuous periodic function) $g$ is a continuous $2\pi$-periodic function and an integrable $2\pi$-periodic function.
2. (Mean-square approximation) $f - g$ is an integrable $2\pi$-periodic function and
   $$
   \begin{gathered}
   \|f - g\|_2 < \varepsilon, \\
   \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - g(x)|\,dx < \varepsilon.
   \end{gathered}
   $$
3. (Same bound) $|g(x)| \le B$ for every real number $x$.
4. (Real values) If $f$ is real-valued, then so is $g$.
:::

## 직관

적분가능한 함수는 점프를 가질 수 있어서, 연속함수로 모든 점에서 가깝게 만들 수는 없을 수 있습니다(아래 반례). 그래도 적분으로 재는 거리 $\|f - g\|_2$로는 얼마든지 가깝게 만들 수 있다는 것이 이 정리입니다. 점프 근처의 짧은 구간에서는 차이가 크게 남지만, 그 구간이 짧으면 적분에는 조금밖에 들어가지 않습니다.

만드는 방법은 그래프 위에 못을 박고 이웃한 못을 팽팽한 줄로 잇는 것과 같습니다. 못은 $[-\pi, \pi]$의 분할 $P$의 점 $x_k$에서의 높이 $f(x_k)$이고, 줄은 한 조각 $[x_{k-1}, x_k]$ 위의 일차식입니다. 줄의 높이는 두 끝 못의 높이를 섞은 값이라 그 조각에서 $\operatorname{Re} f$의 하한과 상한 사이에 있습니다. 그래서 줄이 $\operatorname{Re} f$에서 크게 벗어나는 곳은 그 조각에서 $\operatorname{Re} f$가 크게 출렁이는 조각, 곧 $M_k - m_k$가 큰 조각뿐이고, 그런 조각의 길이를 곱해 더한 것이 다르부 합의 차 $U(P, \operatorname{Re} f) - L(P, \operatorname{Re} f)$입니다. 이 차를 작게 하는 분할이 있다는 것이 리만 적분가능성의 판정입니다.

차이를 제곱하는 것이 이 어림을 가능하게 합니다. 한 조각에서 차이 $d$는 $M_k - m_k$ 이하이고 동시에 $2B$ 이하이므로 $d^2 \le 2B(M_k - m_k)$입니다. 한쪽은 진동으로, 다른 쪽은 상계로 누르는 것입니다. 또 $f$가 $\mathbb{R}$ 위의 $2\pi$-주기함수라서 $f(-\pi) = f(\pi)$이고, 줄의 두 끝 높이가 같으므로 주기적으로 넓혀도 끊기지 않습니다. 줄의 높이는 늘 두 못 높이의 사이에 있어서, $f$의 값이 복소수여도 $|g| \le B$가 그대로 남습니다. 이 정리는 $\varepsilon$ 하나마다 그런 $g$가 있다는 것을 말합니다.

## 증명

:::idea
$\operatorname{Re} f$와 $\operatorname{Im} f$의 다르부 합의 차가 함께 작은 $[-\pi, \pi]$의 분할 하나를 잡고, 그 점에서의 $f$의 값을 조각마다 선분으로 이어 $g$를 만든다. 한 조각에서 $\operatorname{Re} f$와 $\operatorname{Re} g$의 차의 제곱은 $2B(M_k - m_k)$ 이하이므로, 그 적분은 $2B$에 다르부 합의 차를 곱한 것 이하이다.
:::

:::hint
$f$는 $\mathbb{R}$ 위의 $2\pi$-주기함수이므로 $f(\pi) = f(-\pi)$입니다. 그래서 $[-\pi, \pi]$ 위의 꺾은선은 두 끝값이 같고, [[periodic-function|주기함수]]의 (5)로 연속인 주기함수로 넓어집니다.
:::

:::hint
조각 $[x_{k-1}, x_k]$ 위에서 꺾은선의 값은 $t = (x - x_{k-1})/(x_k - x_{k-1})$에 대하여 $(1 - t)f(x_{k-1}) + t f(x_k)$이고 $0 \le t \le 1$입니다. 실수부도 같은 비로 섞이므로 그 조각의 하한 $m_k$와 상한 $M_k$ 사이에 있습니다. 꺾은선의 연속은, 모든 조각의 길이가 어떤 양수 $\delta_0$ 이상이므로 거리가 $\delta_0$보다 가까운 두 점이 같은 조각이나 이웃한 두 조각에 있다는 것으로 보입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]], "절댓값 (n)"은 [[modulus-of-complex-number]], "실수 절댓값 (n)"은 [[absolute-value]], "분할 (n)"은 [[partition-of-an-interval]], "다르부 (n)"은 [[darboux-sums]], "주기 (n)"은 [[periodic-function]]의 번호이다. 실수의 덧셈, 곱셈, 나눗셈은 [[real-number-arithmetic]]으로 하고, 실수를 복소수 자리에 쓰는 것은 [[complex-field]]의 (3)의 약속대로 읽는다.

**$0 \le B$.** 절댓값 (1)에 의해 $0 \le |f(0)|$이고 가정에 의해 $|f(0)| \le B$이므로 순서 (1)의 (v)에 의해 $0 \le B$이다.

이제 $\varepsilon > 0$을 정하자. $u = \operatorname{Re} f$, $v = \operatorname{Im} f$로 두면 이것은 함수 $\mathbb{R} \to \mathbb{R}$이다. $f$가 $[-\pi, \pi]$에서 적분가능하므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 "더 큰 정의역"의 문단에 의해 $u$와 $v$는 [[riemann-integral]]의 (4)의 뜻으로 $[-\pi, \pi]$에서 적분가능하다. 절댓값 (6)에 의해 모든 실수 $x$에서 $|u(x)| \le |f(x)| \le B$이고 $|v(x)| \le B$이다. $B + 1 \ge 1 > 0$이므로
$$
\eta = \frac{\pi\varepsilon^2}{2(B + 1)}
$$
은 양수이다(순서 (5)의 (i), (6)의 (i), (4)의 (i)).

**1단계: 분할.** [[integrability-criterion|적분가능성의 판정]]의 (3)을 $u$와 $v$의 $[-\pi, \pi]$로의 제한에 쓰면
$$
\begin{gathered}
U(P, u) - L(P, u) < \eta, \\
U(P, v) - L(P, v) < \eta
\end{gathered}
$$
인 $[-\pi, \pi]$의 분할 $P$가 있다. 다르부 합은 다르부 (8)의 약속대로 제한의 것이다. $P$의 점을 $x_0, \dots, x_n$이라 하면 분할 (1)에 의해 $n \ge 1$, $x_0 = -\pi$, $x_n = \pi$이고, $0 \le i, j \le n$에서 $x_i \le x_j$인 것은 정확히 $i \le j$일 때이다. $1 \le k \le n$인 정수 $k$마다 다르부 (8)의 뜻으로 $m_k(u) = \inf u([x_{k-1}, x_k])$, $M_k(u) = \sup u([x_{k-1}, x_k])$, $m_k(v)$, $M_k(v)$를 둔다.

[[real-valued-function|실함수]]의 (1)에 의해 $k$에서의 값이 $\Delta x_k$인 함수 $\{1, \dots, n\} \to \mathbb{R}$가 있다. $\{1, \dots, n\}$은 [[finite-set|유한집합]]이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 그 상 $\{\Delta x_k : 1 \le k \le n\}$은 유한집합이고, $n \ge 1$이라 공집합이 아니며, 분할 (2)에 의해 원소가 모두 양수이다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 (5)에 의해 그 최솟값 $\delta_0$이 있고, $\delta_0 > 0$이며 모든 $k$에서 $\delta_0 \le \Delta x_k$이다. $L_0 = 2B/\delta_0$으로 두면 $0 \le B$이므로 $0 \le L_0$이다(순서 (6)의 (i), (4)의 (iv)).

**2단계: 조각 위의 일차식.** $1 \le k \le n$이고 $x \in [x_{k-1}, x_k]$일 때 실수 $t_k(x) = (x - x_{k-1})/\Delta x_k$와 복소수
$$
\begin{aligned}
\ell_k(x) &= \bigl(1 - t_k(x)\bigr)f(x_{k-1}) \\
&\quad + t_k(x)f(x_k)
\end{aligned}
$$
를 둔다. 다음이 성립한다.

- (가) $0 \le x - x_{k-1} \le \Delta x_k$이고 $\Delta x_k > 0$이므로 순서 (6)의 (i)과 (4)의 (iii)에 의해 $0 \le t_k(x) \le 1$이고, 따라서 $0 \le 1 - t_k(x)$이다. $t_k(x_{k-1}) = 0$, $t_k(x_k) = 1$이므로 $\ell_k(x_{k-1}) = f(x_{k-1})$이고 $\ell_k(x_k) = f(x_k)$이다.
- (나) [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 절댓값 (5)에 의해
  $$
  \begin{aligned}
  &|\ell_k(x)| \\
  &\quad \le \bigl(1 - t_k(x)\bigr)|f(x_{k-1})| \\
  &\qquad + t_k(x)|f(x_k)| \\
  &\quad \le \bigl(1 - t_k(x)\bigr)B + t_k(x)B \\
  &\quad = B
  \end{aligned}
  $$
  이다. 둘째 부등식은 (가)의 두 계수가 $0$ 이상이라는 것과 순서 (4)의 (iii), (2)의 (iii)이다.
- (다) [[complex-field]]의 (1)과 (2)의 (ii)에 의해 $\operatorname{Re}\ell_k(x) = (1 - t_k(x))u(x_{k-1}) + t_k(x)u(x_k)$이다. $x_{k-1}$과 $x_k$는 $[x_{k-1}, x_k]$의 점이므로 다르부 (1)에 의해 $u(x_{k-1})$과 $u(x_k)$는 $m_k(u)$ 이상이고 $M_k(u)$ 이하이다. (가)의 두 계수가 $0$ 이상이고 합이 $1$이므로 순서 (4)의 (iii)과 (2)의 (iii)에 의해 $m_k(u) \le \operatorname{Re}\ell_k(x) \le M_k(u)$이다. 같은 이유로 $m_k(v) \le \operatorname{Im}\ell_k(x) \le M_k(v)$이다.
- (라) $x$, $y \in [x_{k-1}, x_k]$이면 $t_k(y) - t_k(x) = (y - x)/\Delta x_k$이고
  $$
  \begin{aligned}
  &\ell_k(y) - \ell_k(x) \\
  &\quad = \bigl(t_k(y) - t_k(x)\bigr) \\
  &\qquad \cdot \bigl(f(x_k) - f(x_{k-1})\bigr)
  \end{aligned}
  $$
  이다(체 $\mathbb{C}$의 계산, [[complex-field]]의 (1)). 복소수의 삼각부등식의 (2)에 의해 $|f(x_k) - f(x_{k-1})| \le 2B$이고, $\delta_0 \le \Delta x_k$이므로 순서 (6)의 (ii)에 의해(두 수가 같으면 그대로) $1/\Delta x_k \le 1/\delta_0$이다. 절댓값 (3), (5)와 실수 절댓값 (4), 순서 (11)의 (i)에 의해 $|\ell_k(y) - \ell_k(x)| \le |y - x| \cdot 2B/\delta_0 = L_0|y - x|$이다.
- (마) $f(x_{k-1})$과 $f(x_k)$가 실수인 복소수이면 $\ell_k(x)$도 실수인 복소수이다. [[complex-field]]의 (2)의 (iii)에 의해 $\iota(\mathbb{R})$는 $\mathbb{C}$의 부분환이기 때문이다.

**3단계: 꺾은선 $g_0$.** $x \in [-\pi, \pi]$이면 분할 (3)의 (i)에 의해 $x \in [x_{k-1}, x_k]$인 $k$가 있다. 두 정수 $k < j$가 모두 그렇다면 분할 (3)의 (ii)에 의해 $j = k + 1$이고 $x = x_k$이며, (가)에 의해 $\ell_k(x_k) = f(x_k) = \ell_{k+1}(x_k)$이다. 따라서 $\ell_k(x)$는 $x$를 포함하는 조각을 어느 것으로 잡든 같은 복소수이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x \in [x_{k-1}, x_k]$인 모든 $k$에서 $g_0(x) = \ell_k(x)$인 함수 $g_0 : [-\pi, \pi] \to \mathbb{C}$가 있다. (가)에 의해 $g_0(-\pi) = \ell_1(x_0) = f(-\pi)$이고 $g_0(\pi) = \ell_n(x_n) = f(\pi)$이다. $f$가 $2\pi$-주기이므로 $f(\pi) = f(-\pi + 2\pi) = f(-\pi)$이고, 따라서 $g_0(-\pi) = g_0(\pi)$이다. (나)에 의해 모든 $x \in [-\pi, \pi]$에서 $|g_0(x)| \le B$이고, (마)에 의해 $f$가 실숫값이면 $g_0$의 값은 모두 실수인 복소수이다.

**4단계: $g_0$의 연속.** 먼저 $x$, $y \in [-\pi, \pi]$이고 $|y - x| < \delta_0$이면
$$
|g_0(y) - g_0(x)| \le L_0|y - x|
$$
임을 보인다. 두 변 모두 $x$와 $y$를 바꾸어도 같으므로(절댓값 (2), 실수 절댓값 (3)) $x \le y$라 해도 된다. $x \in [x_{k-1}, x_k]$인 $k$와 $y \in [x_{j-1}, x_j]$인 $j$를 잡는다.

- $j < k$이면 $j \le k - 1$이므로 분할 (1)에 의해 $y \le x_j \le x_{k-1} \le x \le y$이고, 순서 (1)의 (ii)에 의해 $x = y$이다. 두 변이 모두 $0$이다.
- $j = k$이면 (라)이다.
- $j = k + 1$이면 $x \le x_k \le y$이고 $x_k$는 두 조각에 모두 속하므로 3단계에 의해 $g_0(x_k) = \ell_k(x_k) = \ell_{k+1}(x_k)$이다. 복소수의 삼각부등식의 (5)와 (라)를 두 조각에 쓰면
  $$
  \begin{aligned}
  &|g_0(y) - g_0(x)| \\
  &\quad \le |g_0(y) - g_0(x_k)| \\
  &\qquad + |g_0(x_k) - g_0(x)| \\
  &\quad \le L_0(y - x_k) + L_0(x_k - x) \\
  &\quad = L_0(y - x)
  \end{aligned}
  $$
  이다.
- $j \ge k + 2$이면 $k + 1 \le j - 1$이고 $k + 1 < j \le n$이므로, 분할 (1)에 의해 $x_{k+1} \le x_{j-1} \le y$이고 $x \le x_k$이다. 그러면 $y - x \ge x_{k+1} - x_k = \Delta x_{k+1} \ge \delta_0$이 되어 $|y - x| < \delta_0$에 어긋난다. 이 경우는 일어나지 않는다.

이제 $p \in [-\pi, \pi]$와 실수 $\varepsilon_1 > 0$을 잡자. 실수 절댓값 (10)의 $\delta_1 = \min\{\delta_0, \varepsilon_1/(L_0 + 1)\}$은 양수이다. $x \in [-\pi, \pi]$이고 $|x - p| < \delta_1$이면 $|x - p| < \delta_0$이므로 위의 부등식과 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
|g_0(x) - g_0(p)| &\le L_0|x - p| \\
&\le \frac{L_0\,\varepsilon_1}{L_0 + 1} < \varepsilon_1
\end{aligned}
$$
이다. 마지막 부등식은 $L_0 < L_0 + 1$과 $\varepsilon_1 > 0$에서 나온다(순서 (4)의 (i), (6)의 (iv)). $[-\pi, \pi]$에 보통 거리의 부분공간 거리를 주면 두 점 사이의 거리는 $|x - p|$이므로, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 $g_0$은 $p$에서 연속이다. $p$는 아무것이었으므로 $g_0$은 연속이다.

**5단계: $g$와 (1), (3), (4).** 3단계에 의해 $g_0(-\pi) = g_0(\pi)$이므로, 주기 (5)를 $a = -\pi$, $p = 2\pi$로 쓰면 $g_0$의 $2\pi$-주기적 연장 $g : \mathbb{R} \to \mathbb{C}$는 연속이고 $[-\pi, \pi]$의 모든 $x$에서 $g(x) = g_0(x)$이다. 주기 (4)의 (ii)와 (iii)에 의해 모든 실수 $x$에서 $g(x) = g_0(x - 2\pi k)$인 정수 $k$($-\pi \le x - 2\pi k < \pi$)가 있으므로, $g$의 값은 모두 $g_0$의 값이다. 따라서 3단계에 의해 모든 실수 $x$에서 $|g(x)| \le B$이고, $f$가 실숫값이면 $g$도 실숫값이다. 이것이 (3)과 (4)이다. $g$를 $[-\pi, \pi]$로 제한한 것은 연속인 $g_0$이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 $g$는 $[-\pi, \pi]$에서 적분가능하고, $g$는 적분가능한 $2\pi$-주기함수이다. 이것이 (1)이다.

**6단계: 조각마다의 어림.** [[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $f - g$는 적분가능한 $2\pi$-주기함수이다. $[-\pi, \pi]$의 점 $x$에서 $d_1(x) = u(x) - \operatorname{Re} g(x)$, $d_2(x) = v(x) - \operatorname{Im} g(x)$로 두면, [[complex-field]]의 (1)에 의해 이것은 $f(x) - g(x)$의 실수부와 허수부이므로 절댓값 (1)에 의해
$$
|f(x) - g(x)|^2 = d_1(x)^2 + d_2(x)^2
$$
이다. $1 \le k \le n$이고 $x \in [x_{k-1}, x_k]$라 하자. 다르부 (1)에 의해 $m_k(u) \le u(x) \le M_k(u)$이고, $g(x) = g_0(x) = \ell_k(x)$이므로 (다)에 의해 $m_k(u) \le \operatorname{Re} g(x) \le M_k(u)$이다. 순서 (2)와 (3)에 의해 $-(M_k(u) - m_k(u)) \le d_1(x) \le M_k(u) - m_k(u)$이고, 실수 절댓값 (7)에 의해 $|d_1(x)| \le M_k(u) - m_k(u)$이다. 또 [[triangle-inequality|삼각부등식]]의 (3)과 절댓값 (6), (나)에 의해
$$
\begin{aligned}
|d_1(x)| &\le |u(x)| + |\operatorname{Re} g(x)| \\
&\le B + |g(x)| \le 2B
\end{aligned}
$$
이다. 두 부등식의 양변이 모두 $0$ 이상이므로 실수 절댓값 (5)와 순서 (11)의 (i)에 의해
$$
\begin{aligned}
d_1(x)^2 &= |d_1(x)|\,|d_1(x)| \\
&\le 2B\bigl(M_k(u) - m_k(u)\bigr)
\end{aligned}
$$
이다. 같은 방법으로 $d_2(x)^2 \le 2B(M_k(v) - m_k(v))$이다.

**7단계: 적분.** $u$의 $[-\pi, \pi]$로의 제한은 적분가능하고, $\operatorname{Re} g$의 제한은 $\operatorname{Re} g_0$이며 $g_0$이 적분가능하므로 적분가능하다. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $d_1$은 $[-\pi, \pi]$ 위의 적분가능한 함수이고, [[product-is-integrable|곱의 적분가능성]]의 (2)에 의해 $d_1^2$도 그렇다. [[additivity-of-the-integral|구간에 대한 가법성]]의 (3)에 의해 $d_1^2$은 모든 조각 $[x_{k-1}, x_k]$에서 적분가능하고, 6단계와 [[riemann-integral]]의 (2)의 (ii)에 의해 $\int_{x_{k-1}}^{x_k} d_1^2 \le 2B(M_k(u) - m_k(u))\Delta x_k$이다. 다시 가법성의 (3)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3), (1), (8), 다르부 (3)에 의해
$$
\begin{aligned}
\int_{-\pi}^{\pi} d_1^2 &= \sum_{k=1}^{n} \int_{x_{k-1}}^{x_k} d_1^2 \\
&\le 2B \sum_{k=1}^{n} \bigl(M_k(u) - m_k(u)\bigr) \\
&\qquad \cdot \Delta x_k \\
&= 2B\bigl(U(P, u) - L(P, u)\bigr) \\
&\le 2B\eta
\end{aligned}
$$
이다. 마지막 부등식은 $0 \le B$와 1단계, 순서 (4)의 (iii)이다. 같은 방법으로 $\int_{-\pi}^{\pi} d_2^2 \le 2B\eta$이다. 6단계에 의해 $[-\pi, \pi]$ 위에서 $x$에서의 값이 $|f(x) - g(x)|^2$인 함수는 $d_1^2 + d_2^2$와 같으므로 적분의 선형성의 (4)에 의해
$$
\int_{-\pi}^{\pi} |f(x) - g(x)|^2\,dx \le 4B\eta
$$
이다.

**8단계: (2).** [[integral-inner-product|적분 내적]]의 정의와 7단계에 의해
$$
\begin{aligned}
\|f - g\|_2^2 &\le \frac{4B\eta}{2\pi} = \frac{2B\eta}{\pi} \\
&= \frac{B\varepsilon^2}{B + 1} < \varepsilon^2
\end{aligned}
$$
이다. 마지막 부등식은 $B < B + 1$, $B + 1 > 0$, $\varepsilon^2 > 0$에서 나온다(순서 (4)의 (i), (6)의 (iv)). $\|f - g\|_2$와 $\varepsilon$은 $0$ 이상이므로 순서 (7)의 (iii)에 의해 $\|f - g\|_2 < \varepsilon$이다. 끝으로 [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]]의 (3)을 $f - g$에 쓰면
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - g(x)|\,dx \\
&\quad \le \|f - g\|_2 < \varepsilon
\end{aligned}
$$
이다. 이것이 (2)이다.
:::

## 예시와 반례

:::example[계단함수 h 를 꺾은선으로 잇기]
$h$를 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수라 합시다. $-\pi \le x < 0$에서 $-1$, $0 \le x < \pi$에서 $1$이고, $h(\pi) = -1$입니다. $B = 1$로 둘 수 있습니다. $0 < \delta < \pi$인 실수 $\delta$에 대하여 분할 $P = \{-\pi, -\delta, 0, \pi - \delta, \pi\}$의 점에서 $h$의 값은 차례로 $-1, -1, 1, 1, -1$이므로, 증명의 꺾은선 $g$는 $[-\pi, \pi]$에서 다음과 같습니다.

- $[-\pi, -\delta]$에서 $g(x) = -1$
- $[-\delta, 0]$에서 $g(x) = 1 + 2x/\delta$
- $[0, \pi - \delta]$에서 $g(x) = 1$
- $[\pi - \delta, \pi]$에서 $g(x) = 1 - 2(x - \pi + \delta)/\delta$

$g(-\pi) = g(\pi) = -1$이고 $|g| \le 1$이며 $g$는 실숫값입니다.

$h$와 $g$는 $[-\pi, -\delta]$와 $[0, \pi - \delta]$에서 같고, $[-\delta, 0]$과 $[\pi - \delta, \pi]$에서는 두 값이 모두 $-1$과 $1$ 사이에 있어 차가 $2$ 이하입니다. 그래서 $|h - g|^2$은 앞의 두 조각에서 $0$, 뒤의 두 조각에서 $4$ 이하이고, 구간에 대한 가법성과 [[riemann-integral]]의 (2)의 (ii)로 $\int_{-\pi}^{\pi} |h - g|^2 \le 4\delta + 4\delta = 8\delta$입니다. 따라서 $\|h - g\|_2^2 \le 8\delta/(2\pi) = 4\delta/\pi$이고, $\delta < \pi\varepsilon^2/4$로 잡으면 $\|h - g\|_2 < \varepsilon$입니다. 이 분할에서 $U(P, \operatorname{Re} h) - L(P, \operatorname{Re} h) = 2\delta + 2\delta = 4\delta$이므로 이것은 증명의 어림 $2B(U - L)$과 같은 값입니다.
:::

:::counterexample[계단함수 h 를 고른 거리로 근사하기]
위의 $h$와 연속인 $g : \mathbb{R} \to \mathbb{C}$가 모든 실수 $x$에서 $|h(x) - g(x)| < 1$을 만족한다고 해 봅시다. $h(0) = 1$이므로 절댓값 (6)에 의해 $|1 - \operatorname{Re} g(0)| < 1$이고 $\operatorname{Re} g(0) > 0$입니다. $g$가 $0$에서 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 $|x| < \delta$이면 $|g(x) - g(0)| < \operatorname{Re} g(0)$인 $\delta > 0$이 있습니다. $x = -\min\{\delta, \pi\}/2$에서는 $-\pi < x < 0$이라 $h(x) = -1$이고, $\operatorname{Re} g(x) \ge \operatorname{Re} g(0) - |g(x) - g(0)| > 0$입니다. 그런데 $|-1 - g(x)| < 1$에서 $|-1 - \operatorname{Re} g(x)| < 1$이므로 $\operatorname{Re} g(x) < 0$이어야 합니다. 모순이므로 그런 $g$는 없습니다.

반면 영함수 $g$는 모든 점에서 $|h(x) - g(x)| = 1$입니다. 곧 모든 점에서의 거리로는 연속함수가 $h$에 $1$보다 가까이 갈 수 없지만, (2)에 의해 L² 반노름으로는 얼마든지 가까이 갈 수 있습니다.
:::

## 확인 질문

:::check[f 가 처음부터 연속인 2π-주기함수이면 g 로 무엇을 잡으면 되는가?]
$g = f$로 두면 됩니다. $f - f$는 영함수이므로 [[integral-inner-product|적분 내적]]의 (3)에 의해 $\|f - f\|_2 = 0 < \varepsilon$이고, $|f - f|$의 적분도 $0$입니다([[riemann-integral]]의 (5)). (3)과 (4)는 가정 그대로입니다. 이 정리가 새로 말하는 것은 $f$가 연속이 아닐 때입니다.
:::

:::check[적분 내적의 (4)의 (ii)의 함수에는 어떤 g 를 잡을 수 있는가?]
그 함수는 $x$가 $2\pi$의 정수배이면 $1$, 아니면 $0$이고, [[integral-inner-product|적분 내적]]의 (4)의 (ii)에 의해 L² 반노름이 $0$입니다. 영함수 $g$를 잡으면 그 함수에서 $g$를 뺀 것은 그 함수 자신이므로 L² 반노름이 $0$이고, 모든 $\varepsilon > 0$에서 (2)의 첫 부등식이 성립합니다. 둘째 부등식은 [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]]의 (3)으로 따라옵니다. 이 경우에는 $\varepsilon$마다 다른 $g$가 필요하지 않습니다.
:::
