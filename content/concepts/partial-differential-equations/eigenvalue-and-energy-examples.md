---
title: 고윳값과 에너지의 예
title_en: Examples of Eigenvalues and Energy
aliases: [직사각형의 푸앵카레 부등식, 에너지가 유계가 아닌 조화함수, 원판의 디리클레 에너지, 첫째 고윳값의 부호, Poincaré inequality on a rectangle, Dirichlet energy on a disc, sign of the first eigenvalue]
kind: proposition
field: partial-differential-equations
msc: ["35P15", "35J05", "35J20", "35K20"]
level: undergrad
summary: "앞에서 증명한 것을 네 곳에 쓴다. 사인의 곱의 유한 합을 오른쪽에 둔 푸아송 방정식의 가장 작은 에너지, 직사각형의 푸앵카레 부등식과 넓이가 같은 직사각형 가운데 정사각형의 자리, 원판의 디리클레 문제의 해의 에너지와 그것이 유계가 아닌 연속인 경계값, 그리고 첫째 고윳값의 부호로 온도가 줄지 커질지 가르는 부등식이다."
requires: [real-number-arithmetic, order-properties-of-reals, euclidean-metric-on-rn, open-ball, continuous-map, closed-box-in-rn, rn-identifications-and-concatenation, partial-derivative, second-partial-derivatives, vector-fields-and-forms, jordan-measurable-set, integral-over-a-jordan-measurable-set, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-box, iterated-integrals-on-a-box, polar-cylindrical-and-spherical-cubes, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, integration-by-parts, change-of-variables, sum-over-a-finite-set, sum-of-a-series, ratio-test-for-series, weierstrass-m-test, uniform-convergence-and-integral, uniform-limit-of-continuous-maps, termwise-partial-differentiation-of-series, normed-space-examples, maximum-principle-on-a-compact-set, dirichlet-problem-on-a-disc, fourier-series-and-dirichlet-problem, green-function-of-a-dirichlet-problem, sturm-liouville-eigenfunction-expansion, double-sine-series, laplacian-eigenvalues-on-a-square, poincare-inequality-on-a-square, dirichlet-principle, sturm-liouville-heat-equation]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, Two dimensions, 1. Rectangle, (a) (pp.16–17), Spectral features in 2 dim (p.18); Chapter 13, Reaction–diffusion PDEs, Stability of the zero steady state (pp.68–71), Theorem 13.1 과 증명 (pp.71–72)"
    checked: original
    note: "p.16–17 은 변의 길이가 L, M 인 직사각형의 고윳값 (jπ/L)² + (kπ/M)² 을 적는다. (2)의 상수는 j = k = 1 일 때의 값이고, 이 항목은 고윳값의 목록을 쓰지 않고 부등식을 직접 증명한다. 확인 질문 '변 하나를 짧게 하면 상수는 어떻게 되는가?' 는 p.18 이 M 을 0 으로 보낼 때를 말하는 것과 같다. 13장은 반응이 있는 확산방정식의 정상상태가 안정인지를 첫째 고윳값의 부호로 가르고, p.70 의 쌍선형 형식에 u′v′ − f′(U)uv 의 적분이 나온다. (4)는 f′(U) 자리에 −q 를 둔 것이다. Theorem 13.1 의 증명은 레일리 몫에 시험함수 하나를 넣어 값이 음수임을 보여 첫째 고윳값이 음수라고 결론짓는다. (4)의 (ii)가 sin x 를 넣은 같은 방법이다. p.69 가 정상상태의 예로 드는 X = π, f(y) = y, U(x) = sin x 는 확인 질문 '(4)의 (i)에서 q 가 값이 −1 인 상수함수이면 어떻게 되는가?'의 경우이다."
  - ref: dionne-partial-differential-equations
    loc: "Introduction to Variational Methods 절의 Existence and uniqueness of the weak solution 부분, elliptic.tex:163–177"
    checked: original
    note: "출처는 구간에서 −u″ + u = f 의 약한 해가 에너지를 최소로 한다는 것을 디리클레 원리라 부른다. (1)은 정사각형에서 라플라시안의 경우에 가장 작은 에너지의 값을 계수로 적은 것이다."
  - ref: laugesen-harmonic-analysis
    loc: "Assignment 2, Problem 16 (a) (p.154)"
    checked: original
    note: "매끄러운 경계값 f 의 푸아송 적분 v 에 대하여 단위원판에서 |∇v|² 의 적분을 2π 로 나눈 값이 |n||f̂(n)|² 의 합이라는 것을 그린의 공식으로 보이라는 문제이다. (3)의 (i)은 경계값이 연속이기만 할 때 반지름이 r < 1 인 원판에서 실수 계수로 적은 같은 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $Q$는 변의 길이가 $\pi$인 정사각형이고 $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$이다([[double-sine-series|정사각형 위의 이중 사인 급수]]). 닫힌 집합까지 두 번 연속미분가능하다는 말은 그 집합을 포함하는 어떤 열린집합 위의 두 번 연속미분가능한 함수의 제한이라는 뜻이고, 에너지 $\mathfrak{J}_g$는 [[dirichlet-principle|디리클레 원리]]의 것이다. $\mathcal{C}_0$은 $D = Q$, $w = 0$일 때의 $\mathcal{C}_w$, 곧 $Q$까지 두 번 연속미분가능하고 변에서 $0$인 함수 전체이다.

1. (유한 합과 가장 작은 에너지) $F$가 $\mathbb{N} \times \mathbb{N}$의 유한 부분집합이고 $\gamma : F \to \mathbb{R}$라 하자.
   $$
   \begin{aligned}
   g &= \sum_{(m,n) \in F} \gamma(m, n)\,s_{m,n}, \\
   u &= -\sum_{(m,n) \in F} \frac{\gamma(m, n)}{m^2 + n^2}\,s_{m,n}
   \end{aligned}
   $$
   로 두면 $u$는 $\mathcal{C}_0$에서 $\operatorname{lap} u = g$인 하나뿐인 함수이고, $\mathcal{C}_0$에서 $\mathfrak{J}_g$의 최솟값은
   $$
   \mathfrak{J}_g(u) = -\frac{\pi^2}{8}\sum_{(m,n) \in F} \frac{\gamma(m, n)^2}{m^2 + n^2}
   $$
   이다.
2. (직사각형) $\ell_1$, $\ell_2$가 양수이고 $R$는 $0 \le x_1 \le \ell_1$, $0 \le x_2 \le \ell_2$인 점 $x$ 전체의 닫힌 상자라 하자.
   - (i) $u$가 $R$까지 두 번 연속미분가능하고 $R$의 변에서 $0$이면
     $$
     \begin{aligned}
     &\int_R \lVert \operatorname{grad} u \rVert^2 \\
     &\ \ge \pi^2\Bigl(\frac{1}{\ell_1^2} + \frac{1}{\ell_2^2}\Bigr)\int_R u^2
     \end{aligned}
     $$
     이다. 등호가 성립하는 것은 정확히 $R$에서 $u(x) = \alpha\sin(\pi x_1/\ell_1)\sin(\pi x_2/\ell_2)$인 실수 $\alpha$가 있을 때이다.
   - (ii) (i)의 상수는 $2\pi^2/(\ell_1\ell_2)$ 이상이고, 같은 것은 정확히 $\ell_1 = \ell_2$일 때이다. 곧 넓이가 같은 직사각형 가운데 상수가 가장 작은 것은 정사각형이다.
3. (원판의 에너지) $\varphi : \{x : \lVert x \rVert = 1\} \to \mathbb{R}$가 연속이고, $u : C(0, 1) \to \mathbb{R}$가 경계값이 $\varphi$인 [[maximum-principle-on-a-compact-set|디리클레 문제]]의 해라 하자. $\alpha_n$, $\beta_n$은 $p = 0$, $R = 1$로 둔 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 계수이다.
   - (i) $0 < r < 1$이면
     $$
     \begin{aligned}
     &\int_{C(0, r)} \lVert \operatorname{grad} u \rVert^2 \\
     &\quad = \pi\sum_{n=1}^{\infty} n\,r^{2n}(\alpha_n^2 + \beta_n^2)
     \end{aligned}
     $$
     이고, 오른쪽의 급수는 수렴한다.
   - (ii) 모든 실수 $\theta$에서
     $$
     \begin{aligned}
     &\varphi(\cos\theta, \sin\theta) \\
     &\quad = \sum_{k=1}^{\infty} 2^{-k}\cos(4^k\theta)
     \end{aligned}
     $$
     인 연속함수 $\varphi$가 있다. 이 $\varphi$에서 (i)의 적분은 $\pi\sum_{k=1}^{\infty} r^{2 \cdot 4^k}$이고, $r$이 $0 < r < 1$에서 움직일 때 위로 유계가 아니다.
   - (iii) (ii)의 $\varphi$에 대하여, $C(0, 1)$까지 두 번 연속미분가능하고 $\lVert x \rVert = 1$인 모든 점에서 $\varphi$와 같은 함수는 없다.
4. (첫째 고윳값의 부호) $q : [0, \pi] \to \mathbb{R}$가 연속이고, $\lambda_1$이 $[a, b] = [0, \pi]$일 때의 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 첫째 고윳값이라 하자. 해는 [[sturm-liouville-heat-equation|스투름–리우빌 전개로 푸는 열방정식]]의 $\partial_2u = \partial_1\partial_1u - qu$의 해이다.
   - (i) 모든 $x$에서 $q(x) \ge -1$이고 $q$가 값이 $-1$인 상수함수가 아니면 $\lambda_1 > 0$이다. 따라서 모든 해가 $t$가 커질 때 $0$으로 고르게 다가간다.
   - (ii) $\int_0^\pi (1 + q(x))\sin^2x\,dx < 0$이면 $\lambda_1 < 0$이고, 초깃값이 $\sin x$인 해는 유계가 아니다.
   - (iii) $\alpha$가 실수이고 $q(x) = -\alpha\sin x$라 하자. $\alpha \le 1$이면 (i)이, $\alpha > 3\pi/8$이면 (ii)가 성립한다.
:::

:::english
Let $Q$ be the square with side length $\pi$ and $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$. A function is twice continuously differentiable up to a closed set if it is the restriction of a twice continuously differentiable function on some open set containing it. Let $\mathcal{C}_0$ be the set of functions that are twice continuously differentiable up to $Q$ and vanish on the sides, and let $\mathfrak{J}_g$ be the energy from the Dirichlet principle.

1. (Finite sums and the least energy) Let $F \subseteq \mathbb{N} \times \mathbb{N}$ be finite, let $\gamma : F \to \mathbb{R}$, and let $g = \sum_F \gamma(m, n)\,s_{m,n}$. Then $u = -\sum_F \gamma(m, n)/(m^2 + n^2)\,s_{m,n}$ is the only function in $\mathcal{C}_0$ with $\operatorname{lap} u = g$, and the minimum of $\mathfrak{J}_g$ on $\mathcal{C}_0$ is $\mathfrak{J}_g(u) = -\frac{\pi^2}{8}\sum_F \gamma(m, n)^2/(m^2 + n^2)$.
2. (Rectangles) Let $R$ be the closed box $0 \le x_1 \le \ell_1$, $0 \le x_2 \le \ell_2$. (i) If $u$ is twice continuously differentiable up to $R$ and vanishes on the sides, then $\int_R \lVert \operatorname{grad} u \rVert^2 \ge \pi^2(1/\ell_1^2 + 1/\ell_2^2)\int_R u^2$, with equality exactly when $u = \alpha\sin(\pi x_1/\ell_1)\sin(\pi x_2/\ell_2)$ for some real $\alpha$. (ii) The constant is at least $2\pi^2/(\ell_1\ell_2)$, with equality exactly when $\ell_1 = \ell_2$. So among rectangles of the same area the square has the smallest constant.
3. (Energy on the disc) Let $\varphi$ be continuous on the unit circle, let $u$ solve the Dirichlet problem on $C(0, 1)$ with boundary values $\varphi$, and let $\alpha_n$, $\beta_n$ be the Fourier coefficients of $\varphi$. (i) For $0 < r < 1$, $\int_{C(0, r)} \lVert \operatorname{grad} u \rVert^2 = \pi\sum_{n=1}^{\infty} n\,r^{2n}(\alpha_n^2 + \beta_n^2)$, and the series converges. (ii) There is a continuous $\varphi$ with $\varphi(\cos\theta, \sin\theta) = \sum_{k=1}^{\infty} 2^{-k}\cos(4^k\theta)$. For it the integral in (i) equals $\pi\sum_{k=1}^{\infty} r^{2 \cdot 4^k}$, which is not bounded above for $0 < r < 1$. (iii) For this $\varphi$ there is no function that is twice continuously differentiable up to $C(0, 1)$ and equals $\varphi$ on the circle.
4. (Sign of the first eigenvalue) Let $q$ be continuous on $[0, \pi]$, and let $\lambda_1$ be the first eigenvalue of $-h'' + qh = \lambda h$, $h(0) = h(\pi) = 0$. Solutions are those of $\partial_2u = \partial_1\partial_1u - qu$. (i) If $q \ge -1$ and $q$ is not the constant function $-1$, then $\lambda_1 > 0$, so every solution tends to $0$ uniformly as $t$ grows. (ii) If $\int_0^\pi (1 + q(x))\sin^2x\,dx < 0$, then $\lambda_1 < 0$, and the solution with initial value $\sin x$ is unbounded. (iii) For $q(x) = -\alpha\sin x$, (i) applies if $\alpha \le 1$ and (ii) applies if $\alpha > 3\pi/8$.
:::

## 직관

네 번호는 모두 "기울기의 제곱의 적분"을 셈합니다.

(1)에서는 사인의 곱들이 서로 섞이지 않습니다. 그래서 $g$의 성분마다 따로 가장 작은 에너지를 구해 더하면 됩니다. $m^2 + n^2$이 분모에 있으므로 같은 크기의 $g$라도 촘촘히 물결치는 것일수록 에너지를 조금밖에 낮추지 못합니다.

(2)는 가로 방향과 세로 방향을 따로 봅니다. 길이가 $\ell$인 구간의 끝에서 $0$인 함수의 상수는 $(\pi/\ell)^2$이고, 두 방향의 상수를 더합니다. 넓이를 그대로 두고 한 변을 줄이면 그 방향의 상수가 커지는 만큼을 다른 방향이 줄이지 못합니다.

(3)은 디리클레 원리의 가정이 무엇을 요구하는지 보여 줍니다. 경계값이 연속이면 디리클레 문제의 해는 늘 있습니다. 그런데 경계값이 아주 촘촘히 물결치면 안쪽 원판을 넓힐 때 그 해의 에너지가 한없이 커집니다. 에너지를 가장 작게 하는 함수를 찾아 이런 해를 얻을 수는 없습니다.

(4)는 열이 나가는 빠르기와 생기는 빠르기를 견줍니다. 길이가 $\pi$인 막대의 두 끝으로 열이 나가는 비율은 적어도 $1$입니다. 어디서도 $1$보다 빠르게 열이 생기지 않고 한 곳에서라도 덜 생기면 온도는 줄어듭니다. 거꾸로 열이 충분히 생기는지는 $\sin x$ 모양의 온도 하나로 알아볼 수 있습니다.

## 증명

:::idea
(1)은 계수로 셈하고, (2)는 한 변수의 부등식을 가로줄과 세로줄마다 써서 적분합니다. (3)은 조화다항식의 기울기를 극좌표로 적분한 뒤 극한을 취하고, (4)는 $\lambda_1$이 레일리 몫의 최솟값이라는 것을 두 방향으로 씁니다.
:::

:::hint
(3)의 (i)에서는 번호가 $n$과 $k$인 두 항의 기울기의 내적을 먼저 셈해 보세요. $\cos((n - k)\theta)$와 $\sin((n - k)\theta)$만 남습니다.
:::

:::hint
(3)의 (iii)에서는 두 번 연속미분가능한 함수를 원 위에서 보면 푸리에 계수가 $1/n$의 상수배 이하라는 것을 쓰세요.
:::

:::proof
**1의 증명.** 이중 사인 급수의 (1)의 (i)에 의해 $u \in \mathcal{C}_0$이고 $\operatorname{lap} u = g$이다. 디리클레 원리의 (3)에 의해 이런 함수는 하나뿐이고 $\mathcal{C}_0$에서 $\mathfrak{J}_g$를 최소로 한다. [[poincare-inequality-on-a-square|정사각형 위의 푸앵카레 부등식]]의 (1)에 의해 $\int_Q \lVert \operatorname{grad} u \rVert^2 = -\int_Q u\operatorname{lap} u = -\int_Q gu$이므로 $\mathfrak{J}_g(u) = \frac{1}{2}\int_Q gu$이다. 이중 사인 급수의 (1)의 (ii)와 (2)의 (ii)에 의해
$$
\int_Q gu = -\frac{\pi^2}{4}\sum_{(m,n) \in F} \frac{\gamma(m, n)^2}{m^2 + n^2}
$$
이다.

**2의 증명.** (i) *한 변수의 부등식.* $\ell > 0$이고 $h : [0, \ell] \to \mathbb{R}$가 두 번 미분가능하며 $h''$이 연속이고 $h(0) = h(\ell) = 0$이면
$$
\int_0^\ell h'(s)^2\,ds \ge \frac{\pi^2}{\ell^2}\int_0^\ell h(s)^2\,ds
$$
이고, 등호는 정확히 $h(s) = \alpha\sin(\pi s/\ell)$인 실수 $\alpha$가 있을 때 성립한다. $f(\xi) = h(\ell\xi/\pi)$로 두고 정사각형 위의 푸앵카레 부등식의 (5)를 쓴 다음 [[change-of-variables|치환적분]]의 (3)으로 $s = \ell\xi/\pi$로 바꾸면 된다. $f'(\xi) = (\ell/\pi)\,h'(\ell\xi/\pi)$이기 때문이다.

*가로 방향.* $G = (\partial_1u)^2 - (\pi/\ell_1)^2u^2$은 $R$에서 연속이다. $t \in [0, \ell_2]$에서 $H(t) = \int_0^{\ell_1} G((s, t))\,ds$로 두자. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1), (2)와 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (6), [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2), [[riemann-integral-on-a-box-in-low-dimensions|낮은 차원에서 상자 위의 적분]]의 (1)에 의해 $H$는 연속이고 $\int_R G = \int_0^{\ell_2} H$이다. $t$를 고정하면 $s$에서의 값이 $u((s, t))$인 함수는 두 번 미분가능하고 이계 도함수가 연속이며 끝값이 $0$이므로, 한 변수의 부등식에 의해 $H(t) \ge 0$이다. 따라서 $\int_R (\partial_1u)^2 \ge (\pi/\ell_1)^2\int_R u^2$이다. 세로 방향에서도 같은 까닭으로 $\int_R (\partial_2u)^2 \ge (\pi/\ell_2)^2\int_R u^2$이고, 두 부등식을 더하면 (i)의 부등식이 나온다.

*등호.* 등호가 성립하면 두 방향에서 모두 등호가 성립한다. $H$는 $0$ 이상인 연속함수이고 적분이 $0$이므로 영함수이고([[normed-space-examples|노름공간의 예]]의 (1)의 (i)), 한 변수의 부등식의 등호에 의해 모든 $t \in [0, \ell_2]$에 대하여 $s$의 함수 $u((s, t))$는 $\sin(\pi s/\ell_1)$의 실수배이다. $s = \ell_1/2$를 넣으면 그 배수는 $u((\ell_1/2, t))$이다. 세로 방향에서도 같으므로 $u((\ell_1/2, t)) = \alpha\sin(\pi t/\ell_2)$인 실수 $\alpha$가 있다. 따라서 $R$에서 $u(x) = \alpha\sin(\pi x_1/\ell_1)\sin(\pi x_2/\ell_2)$이다. 거꾸로 $u$가 이 꼴이면 가로줄과 세로줄마다 한 변수의 등호가 성립하므로 (i)에서도 등호가 성립한다.

(ii) $\dfrac{1}{\ell_1^2} + \dfrac{1}{\ell_2^2} - \dfrac{2}{\ell_1\ell_2} = \Bigl(\dfrac{1}{\ell_1} - \dfrac{1}{\ell_2}\Bigr)^2$이다.

**3의 증명.** (i) 자연수 $n$에 대하여 $w_n = \alpha_n\operatorname{hc}_n + \beta_n\operatorname{hs}_n$으로 두고, $x = (s\cos\theta, s\sin\theta)$($s \ge 0$)로 쓰자. 푸리에 급수와 원판의 디리클레 문제의 (2)에 의해
$$
\begin{aligned}
\partial_1w_n(x) &= ns^{n-1}\bigl(\alpha_n\cos((n - 1)\theta) \\
&\qquad + \beta_n\sin((n - 1)\theta)\bigr), \\
\partial_2w_n(x) &= ns^{n-1}\bigl(\beta_n\cos((n - 1)\theta) \\
&\qquad - \alpha_n\sin((n - 1)\theta)\bigr)
\end{aligned}
$$
이다. $n = 1$이고 $s = 0$이면 $s^0 = 1$이다.

*급수의 미분.* $0 < \rho < 1$이라 하고 $B$를 $|\varphi| \le B$인 실수라 하자. 같은 항목의 (1)에 의해 모든 실수 $\theta$에서 $|\alpha_n\cos(n\theta) + \beta_n\sin(n\theta)| \le 2B$이다. $\theta$가 움직이면 $n\theta$는 모든 실수가 될 수 있고, 각에 $\pi/2$를 더하면 $\alpha_n\cos + \beta_n\sin$은 $\beta_n\cos - \alpha_n\sin$이 된다. 그러므로 $\lVert x \rVert \le \rho$에서 $|w_n(x)| \le 2B\rho^n$이고 $|\partial_1w_n(x)|$와 $|\partial_2w_n(x)|$는 $2Bn\rho^{n-1}$ 이하이다. $n$번째 항이 $n\rho^{n-1}$인 급수는 이웃한 항의 비가 $\rho$로 수렴하므로 수렴한다([[ratio-test-for-series|급수의 비 판정법]]). $\rho$를 바꾸면 $\lVert x \rVert < \rho$인 열린 원판들이 $B(0, 1)$을 덮으므로, [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (3)과 푸리에 급수와 원판의 디리클레 문제의 (2)의 $u$의 급수에 의해 $B(0, 1)$에서 $\operatorname{grad} u$는 $\operatorname{grad} w_n$의 급수의 합이다. $u_N = \sum_{n=1}^{N} w_n$으로 두면 $C(0, r)$에서 $\partial_1u_N$과 $\partial_2u_N$은 각각 $\partial_1u$와 $\partial_2u$로 고르게 수렴하고([[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)) 모두 $2B\sum_{n=1}^{\infty} nr^{n-1}$로 눌리므로, $\lVert \operatorname{grad} u_N \rVert^2$도 $\lVert \operatorname{grad} u \rVert^2$으로 고르게 수렴한다. [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (5)로 두 함수의 적분을 상자 위의 적분으로 옮기고 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3), (4)를 쓰면, $N$이 커질 때 $\int_{C(0, r)} \lVert \operatorname{grad} u_N \rVert^2$은 $\int_{C(0, r)} \lVert \operatorname{grad} u \rVert^2$으로 수렴한다.

*유한 합의 적분.* 위의 편도함수의 식과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
&\langle \operatorname{grad} w_n(x), \operatorname{grad} w_k(x) \rangle \\
&\ = nk\,s^{n+k-2} \\
&\ \cdot \bigl((\alpha_n\alpha_k + \beta_n\beta_k)\cos((n - k)\theta) \\
&\quad + (\beta_n\alpha_k - \alpha_n\beta_k)\sin((n - k)\theta)\bigr)
\end{aligned}
$$
이다. $n \ne k$이면 이것을 $\theta$에 대해 $0$에서 $2\pi$까지 적분한 값은 $0$이고, $n = k$이면 $2\pi n^2s^{2n-2}(\alpha_n^2 + \beta_n^2)$이다. 원판, 원기둥, 공, 원환면의 입방체의 (1), (5)를 $p = 0$에 쓰고 (2)의 증명에서처럼 반복 적분으로 바꾸면
$$
\begin{aligned}
&\int_{C(0, r)} \lVert \operatorname{grad} u_N \rVert^2 \\
&\ = \int_0^r \Bigl(\sum_{n=1}^{N} 2\pi n^2s^{2n-2} \\
&\qquad \cdot (\alpha_n^2 + \beta_n^2)\Bigr)s\,ds \\
&\ = \pi\sum_{n=1}^{N} n\,r^{2n}(\alpha_n^2 + \beta_n^2)
\end{aligned}
$$
이다. $N$을 키우면 왼쪽이 수렴하므로 오른쪽도 수렴하고 (i)이 나온다.

(ii) $\lVert x \rVert = 1$에서 $\varphi(x) = \sum_{k=1}^{\infty} 2^{-k}\operatorname{hc}_{4^k}(x)$로 두자. 이 원에서 $|\operatorname{hc}_n| \le 1$이므로 급수는 고르게 수렴하고, 따라서 $\varphi$는 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]의 (2)). $\operatorname{hc}_n(\cos\theta, \sin\theta) = \cos(n\theta)$이므로 $\varphi$는 (ii)의 식을 만족한다. 고르게 수렴하는 급수에 $\cos(nt)$나 $\sin(nt)$를 곱해 항마다 적분하면([[uniform-convergence-and-integral|고른 수렴과 적분]]의 (2)) $\alpha_{4^k} = 2^{-k}$이고 나머지 $\alpha_n$과 모든 $\beta_n$은 $0$이다. $4^k \cdot (2^{-k})^2 = 1$이므로 (i)의 적분은 $\pi\sum_{k=1}^{\infty} r^{2 \cdot 4^k}$이다. $N$이 자연수일 때 $r^{2 \cdot 4^N} \ge 1/2$이도록 $r < 1$을 $1$에 가깝게 잡으면 $k \le N$에서 $r^{2 \cdot 4^k} \ge 1/2$이므로 적분은 $\pi N/2$ 이상이다. $N$은 아무 자연수이므로 위로 유계가 아니다.

(iii) 그런 함수 $v$가 있다고 하자. $\psi(t) = v(\cos t, \sin t)$로 두면 $\psi$는 연속미분가능하고 $2\pi$-주기이며, $\psi(t) = \varphi(\cos t, \sin t)$이다. $\psi'$도 연속이고 $2\pi$-주기이므로 모든 실수 $t$에서 $|\psi'(t)| \le M$인 실수 $M$이 있다. [[integration-by-parts|부분적분]]의 (1)에 의해 자연수 $n$에서
$$
\begin{aligned}
\alpha_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} \psi(t)\cos(nt)\,dt \\
&= -\frac{1}{\pi n}\int_{-\pi}^{\pi} \psi'(t)\sin(nt)\,dt
\end{aligned}
$$
이다. $t = \pm\pi$에서 $\sin(nt) = 0$이기 때문이다. 따라서 $|\alpha_n| \le 2M/n$이다. $n = 4^k$로 두면 모든 자연수 $k$에서 $2^k = 4^k\alpha_{4^k} \le 2M$이 되어 모순이다.

**4의 증명.** (i) $e_1$을 첫째 고유함수라 하자. 전개 항목의 (6)에 의해 $\lambda_1 = \int_0^\pi (e_1'^2 + qe_1^2)$이고, 정사각형 위의 푸앵카레 부등식의 (5)에 의해 $\int_0^\pi e_1'^2 \ge \int_0^\pi e_1^2$이다. 그러므로
$$
\lambda_1 \ge \int_0^\pi (1 + q)\,e_1^2
$$
이다. $1 + q \ge 0$이고 $q$는 상수함수 $-1$이 아니므로, 연속성에 의해 $1 + q(x) > 0$인 $x \in (0, \pi)$가 있다. 스투름–리우빌 전개로 푸는 열방정식의 (7)에 의해 $e_1(x) > 0$이다. $(1 + q)e_1^2$은 $0$ 이상인 연속함수이고 영함수가 아니므로 적분은 양수이다(노름공간의 예의 (1)의 (i)). 나머지는 그 항목의 (6)이다.

(ii) $f(x) = \sin x$로 두면 $\int_0^\pi \cos^2x\,dx = \int_0^\pi \sin^2x\,dx > 0$이다. 등호는 정사각형 위의 푸앵카레 부등식의 (5)의 등호의 경우이다. 그러므로
$$
\begin{aligned}
&\int_0^\pi (f'^2 + qf^2) \\
&\quad = \int_0^\pi (1 + q(x))\sin^2x\,dx < 0
\end{aligned}
$$
이고, 전개 항목의 (6)에 의해 $\lambda_1 < 0$이다. $f \ge 0$이고 영함수가 아니므로 스투름–리우빌 전개로 푸는 열방정식의 (7)에 의해 $c_1(f) > 0$이고, 그 (6)에 의해 해는 유계가 아니다.

(iii) $[0, \pi]$에서 $0 \le \sin x \le 1$이다. $\alpha \le 1$이면 $\alpha\sin x \le 1$이므로 $q \ge -1$이고, $q(0) = 0$이므로 $q$는 상수함수 $-1$이 아니다. $\int_0^\pi \sin^2x\,dx = \pi/2$이고, $\sin^3x = \sin x - \cos^2x\sin x$는 $-\cos x + \frac{1}{3}\cos^3x$의 도함수이므로 $\int_0^\pi \sin^3x\,dx = 4/3$이다. 따라서 (ii)의 적분은 $\pi/2 - 4\alpha/3$이고, 이것은 정확히 $\alpha > 3\pi/8$일 때 음수이다.
:::

## 예시와 반례

:::example[두 성분이 낮추는 에너지]
$g = s_{1,1} + 3s_{1,2}$이면 $u = -\frac{1}{2}s_{1,1} - \frac{3}{5}s_{1,2}$이고, 가장 작은 에너지는
$$
\begin{aligned}
&-\frac{\pi^2}{8}\Bigl(\frac{1}{2} + \frac{9}{5}\Bigr) \\
&\quad = -\frac{23\pi^2}{80}
\end{aligned}
$$
입니다. $\mathcal{C}_0$의 어떤 함수도 이보다 작은 에너지를 갖지 않습니다. $F = \emptyset$이면 $g = 0$이고 최솟값은 영함수의 에너지 $0$입니다.
:::

:::example[넓이가 같은 두 직사각형]
변의 길이가 $\pi$, $\pi$인 정사각형의 상수는 $1 + 1 = 2$입니다. 변의 길이가 $2\pi$, $\pi/2$인 직사각형은 넓이가 같고, 상수는 $\frac{1}{4} + 4 = \frac{17}{4}$입니다.
:::

:::example[조화다항식 hc₃ + 2hs₁ 의 에너지]
$u(x) = x_1^3 - 3x_1x_2^2 + 2x_2$는 $\operatorname{hc}_3 + 2\operatorname{hs}_1$입니다. $\alpha_3 = 1$, $\beta_1 = 2$이고 나머지 계수는 $0$이므로 (3)의 (i)에 의해
$$
\int_{C(0, r)} \lVert \operatorname{grad} u \rVert^2 = \pi(4r^2 + 3r^6)
$$
입니다. $r$이 $1$로 가면 이 값은 $7\pi$로 갑니다. 계수가 유한 개만 $0$이 아니면 적분은 유계입니다.
:::

:::counterexample[(4)의 두 판정이 답하지 않는 q]
$q(x) = -\alpha\sin x$이고 $\alpha = 1.1$이라 합시다. $3\pi/8 = 1.178\cdots$이므로 (iii)의 두 조건이 모두 성립하지 않습니다. 가운데에서는 $q < -1$이고, (ii)의 적분은 $\pi/2 - 4.4/3 > 0$입니다. (ii)는 $\sin x$라는 함수 하나만 시험하므로, 적분이 음수가 아니라는 것에서 $\lambda_1 \ge 0$이 나오지 않습니다.
:::

## 확인 질문

:::check[변 하나를 짧게 하면 상수는 어떻게 되는가?]
$\ell_1$을 그대로 두고 $\ell_2$를 $0$으로 보내면 $\pi^2/\ell_2^2$이 한없이 커지므로 상수도 한없이 커집니다. 좁은 직사각형에서는 변에서 $0$인 함수가 $0$이 아닌 값을 가지려면 짧은 방향으로 가파르게 변해야 합니다.
:::

:::check[(3)의 (ii)의 해는 에너지가 유계가 아닌데도 디리클레 문제의 해인가?]
그렇습니다. 디리클레 문제의 해는 원판의 안쪽에서 조화이고 닫힌 원판에서 연속인 함수입니다. 도함수가 경계 가까이에서 어떻게 되는지는 묻지 않습니다. (iii)에 의해 이 해는 $C(0, 1)$까지 두 번 연속미분가능하지 않습니다.
:::

:::check[(4)의 (i)에서 q 가 값이 −1 인 상수함수이면 어떻게 되는가?]
$\lambda_1 = 1 + (-1) = 0$입니다. 이때 해는 $0$이 아니라 $c_1(f)\,e_1$로 다가갑니다. 처음 온도가 $\sin x$이면 온도가 시각에 따라 변하지 않습니다. 그래서 이 경우를 (i)에서 뺐습니다.
:::
