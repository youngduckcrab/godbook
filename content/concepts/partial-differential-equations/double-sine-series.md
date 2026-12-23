---
title: 정사각형 위의 이중 사인 급수
title_en: Double Sine Series on a Square
aliases: [이중 사인 계수, 이중 사인 급수의 파스발 등식, double sine coefficients, double Fourier sine series, Parseval identity for double sine series]
kind: theorem
field: partial-differential-equations
msc: ["42B05", "35C10", "42A16"]
level: undergrad
summary: "한 변의 길이가 π 인 정사각형 위의 연속함수를 sin(mx₁)sin(nx₂) 로 펼친다. 이중 사인 계수를 정하고, 계수의 제곱의 합이 함수의 제곱의 적분을 준다는 것, 계수가 함수를 정한다는 것을 증명한다. 정사각형까지 두 번 연속미분가능하고 변에서 0 인 함수는 라플라시안의 계수가 −(m² + n²) 배이고, 급수가 절대수렴하며 고르게 그 함수로 다가간다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, cartesian-product, finite-set, interval, euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, continuous-map, continuity-agrees-with-analysis, closed-interval-is-compact, uniform-convergence, uniform-limit-of-continuous-maps, dini-theorem, rn-identifications-and-concatenation, closed-box-in-rn, partial-derivative, second-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, continuous-implies-integrable, changing-finitely-many-values, integration-by-parts, fundamental-theorem-of-calculus-first-form, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box, fubini-theorem-on-a-box, iterated-integrals-on-a-box, uniqueness-for-the-dirichlet-problem, divergence-theorem-on-familiar-regions, harmonic-series-diverges, comparison-test, sum-of-a-series, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, complex-field, integral-of-complex-valued-function, fourier-coefficients, fourier-cosine-and-sine-series, even-and-odd-functions, parseval-theorem, sine-series-solution-of-the-heat-equation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Separation of Variables 절의 Cartesian Coordinates 소절, wave_equ_Rn.tex:1228–1380"
    checked: original
    note: "출처는 직사각형 위의 파동방정식을 풀면서 처음 모양 (4x − x²)(2y − y²) 을 두 변수의 사인으로 펼친다. 계수의 식(wave_equ_Rn.tex:1318–1328)은 4 를 직사각형의 넓이로 나눈 수를 이중 적분에 곱한 것이고, 변의 길이를 π 로 바꾸면 이 항목의 이중 사인 계수이다. 급수가 L² 에서 그 함수를 나타낸다는 것은 각주에서 'We leave it to the reader to generalize the concept of' 로 시작하는 문장으로 독자에게 맡긴다. 이 항목은 연속함수에 대하여 (2)와 (3)을, 변에서 0 인 매끄러운 함수에 대하여 (5)를 리만 적분으로 증명한다. 예시 '변에서 0 인 다항식'은 출처의 처음 모양과 같은 꼴의 함수이다."
  - ref: dionne-partial-differential-equations
    loc: "Eigenvalue Problems for the Laplacian Operator (continued) 소절, elliptic.tex:3174–3190"
    checked: original
    note: "출처의 예는 라플라시안의 고유함수로 f 를 펼치고 푸아송 방정식의 해의 계수가 고윳값으로 나눈 것이라고 말한다. (5)의 (i)이 정사각형에서 그 계수의 관계이고, 출처의 급수는 L² 노름으로 수렴한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $x = (x_1, x_2)$로 쓰고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], 라플라시안 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.
$$
\begin{aligned}
Q = \{x \in \mathbb{R}^2 :\ &0 \le x_1 \le \pi, \\
&0 \le x_2 \le \pi\}
\end{aligned}
$$
라 하자. $Q$는 비퇴화 [[closed-box-in-rn|닫힌 상자]]이고, 연속함수 $h : Q \to \mathbb{R}$의 적분 $\int_Q h$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]이다. $\partial Q$는 집합 $Q$의 [[boundary|경계]], 곧 $Q$의 점 가운데 $x_1$이나 $x_2$가 $0$ 또는 $\pi$인 점 전체이고, $\partial Q$의 점을 **변의 점**이라 한다.

자연수 $m$, $n$에 대하여
$$
s_{m,n}(x) = \sin(mx_1)\sin(nx_2)
$$
로 정한 함수를 $s_{m,n} : \mathbb{R}^2 \to \mathbb{R}$라 하고, $Q$로 제한한 함수도 같은 기호로 쓴다. 연속함수 $u : Q \to \mathbb{R}$에 대하여 실수
$$
c_{m,n}(u) = \frac{4}{\pi^2}\int_Q u\,s_{m,n}
$$
을 $u$의 **이중 사인 계수**(double sine coefficient)라 한다. $s_{m,n}$과 $c_{m,n}(u)$는 이 단원에서 이 뜻으로 쓴다.

$\mathbb{N} \times \mathbb{N}$ 위의 함수의 합 $\sum_{(m,n)}$은 값이 모두 $0$ 이상이면 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]], 그 밖에는 [[absolutely-summable-function|절대합가능한 함수의 합]]의 것이고, 짝 $(m, n)$을 늘어놓는 차례를 정하지 않는다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고 두 뜻이 같다.

1. (사인의 곱)
   - (i) $s_{m,n}$은 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $|s_{m,n}| \le 1$이며, $\partial Q$에서 $s_{m,n} = 0$이고
     $$
     -\operatorname{lap} s_{m,n} = (m^2 + n^2)\,s_{m,n}
     $$
     이다.
   - (ii) $F$가 $\mathbb{N} \times \mathbb{N}$의 유한 부분집합이고 $a : F \to \mathbb{R}$이며
     $$
     v = \sum_{(k,l) \in F} a(k, l)\,s_{k,l}
     $$
     이라 하자. $(m, n) \in F$이면 $c_{m,n}(v) = a(m, n)$이고, $(m, n) \notin F$이면 $c_{m,n}(v) = 0$이다. $F = \emptyset$이면 $v$는 영함수이다.
2. (파스발 등식) $u, v : Q \to \mathbb{R}$가 연속이라 하자.
   - (i) $\sum_{(m,n)} c_{m,n}(u)^2$은 실수이고
     $$
     \int_Q u^2 = \frac{\pi^2}{4}\sum_{(m,n)} c_{m,n}(u)^2
     $$
     이다.
   - (ii) $(m, n)$에서의 값이 $c_{m,n}(u)\,c_{m,n}(v)$인 함수는 절대합가능하고
     $$
     \begin{aligned}
     &\int_Q uv \\
     &\ = \frac{\pi^2}{4}\sum_{(m,n)} c_{m,n}(u)\,c_{m,n}(v)
     \end{aligned}
     $$
     이다.
3. (유일성) $u, v : Q \to \mathbb{R}$가 연속이고 모든 자연수 $m$, $n$에서 $c_{m,n}(u) = c_{m,n}(v)$이면 $u = v$이다. 특히 계수가 모두 $0$인 연속함수는 영함수이다. $u$, $v$가 변에서 $0$일 필요는 없다.
4. (급수로 만든 함수) $\gamma : \mathbb{N} \times \mathbb{N} \to \mathbb{R}$가 절대합가능하면, $Q$의 모든 점 $x$에서 $(m, n)$에서의 값이 $\gamma(m, n)\,s_{m,n}(x)$인 함수는 절대합가능하다. 그 합
   $$
   v(x) = \sum_{(m,n)} \gamma(m, n)\,s_{m,n}(x)
   $$
   으로 정한 $v : Q \to \mathbb{R}$는 연속이고 $\partial Q$에서 $0$이며, 모든 $m$, $n$에서 $c_{m,n}(v) = \gamma(m, n)$이다. 또 모든 양의 실수 $\varepsilon$에 대하여 $\mathbb{N} \times \mathbb{N}$의 유한 부분집합 $F_0$이 있어, $F_0 \subseteq F$인 $\mathbb{N} \times \mathbb{N}$의 모든 유한 부분집합 $F$와 $Q$의 모든 점 $x$에서
   $$
   \begin{aligned}
   &\Bigl|v(x) - \sum_{(m,n) \in F} \gamma(m, n)\,s_{m,n}(x)\Bigr| \\
   &\quad < \varepsilon
   \end{aligned}
   $$
   이다.
5. (변에서 $0$인 매끄러운 함수) $W$가 $Q$를 포함하는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이고, $u : W \to \mathbb{R}$가 두 번 연속미분가능하며 $\partial Q$의 모든 점에서 $u = 0$이라 하자. $c_{m,n}(u)$와 $c_{m,n}(-\operatorname{lap} u)$는 $Q$로 제한한 함수의 계수이다.
   - (i) 모든 자연수 $m$, $n$에서
     $$
     \begin{aligned}
     &c_{m,n}(-\operatorname{lap} u) \\
     &\quad = (m^2 + n^2)\,c_{m,n}(u)
     \end{aligned}
     $$
     이다.
   - (ii) $\sum_{(m,n)} |c_{m,n}(u)| < \infty$이고, $Q$의 모든 점 $x$에서
     $$
     u(x) = \sum_{(m,n)} c_{m,n}(u)\,s_{m,n}(x)
     $$
     이다. 이 급수는 $\gamma(m, n) = c_{m,n}(u)$로 둔 (4)의 뜻으로 $Q$에서 고르게 $u$에 다가간다.

(5)의 가정에서 $u$가 $Q$ 밖에서 갖는 값은 결론에 나오지 않는다. $Q$를 포함하는 열린집합에서 두 번 연속미분가능하다는 것은 편도함수가 변의 점까지 정해지고 연속이라는 데에 쓴다.
:::

:::english
Write points of $\mathbb{R}^2$ as $x = (x_1, x_2)$, let $Q$ be the closed square $0 \le x_1 \le \pi$, $0 \le x_2 \le \pi$, and let $\partial Q$ be its boundary. For natural numbers $m$, $n$ put $s_{m,n}(x) = \sin(mx_1)\sin(nx_2)$, and for a continuous $u : Q \to \mathbb{R}$ let $c_{m,n}(u) = \frac{4}{\pi^2}\int_Q u\,s_{m,n}$ be its **double sine coefficients**. Sums over $\mathbb{N} \times \mathbb{N}$ are unordered sums of nonnegative or absolutely summable functions; no enumeration of the pairs is chosen.

1. (Products of sines) (i) $s_{m,n}$ is twice continuously differentiable on $\mathbb{R}^2$, $|s_{m,n}| \le 1$, $s_{m,n} = 0$ on $\partial Q$, and $-\operatorname{lap} s_{m,n} = (m^2 + n^2)s_{m,n}$. (ii) If $F \subseteq \mathbb{N} \times \mathbb{N}$ is finite and $v = \sum_{(k,l) \in F} a(k, l)s_{k,l}$, then $c_{m,n}(v) = a(m, n)$ for $(m, n) \in F$ and $c_{m,n}(v) = 0$ otherwise.
2. (Parseval) For continuous $u, v : Q \to \mathbb{R}$: (i) $\sum c_{m,n}(u)^2$ is finite and $\int_Q u^2 = \frac{\pi^2}{4}\sum c_{m,n}(u)^2$; (ii) $c_{m,n}(u)c_{m,n}(v)$ is absolutely summable and $\int_Q uv = \frac{\pi^2}{4}\sum c_{m,n}(u)c_{m,n}(v)$.
3. (Uniqueness) Continuous functions $u, v : Q \to \mathbb{R}$ with the same coefficients are equal. They need not vanish on the sides.
4. (Functions defined by series) If $\gamma : \mathbb{N} \times \mathbb{N} \to \mathbb{R}$ is absolutely summable, then $v(x) = \sum \gamma(m, n)s_{m,n}(x)$ converges absolutely at every point of $Q$, $v$ is continuous and vanishes on $\partial Q$, and $c_{m,n}(v) = \gamma(m, n)$. For every $\varepsilon > 0$ there is a finite $F_0$ such that for every finite $F \supseteq F_0$ the partial sum over $F$ differs from $v$ by less than $\varepsilon$ everywhere on $Q$.
5. (Smooth functions vanishing on the sides) Let $W \supseteq Q$ be open and let $u : W \to \mathbb{R}$ be twice continuously differentiable with $u = 0$ on $\partial Q$. Then (i) $c_{m,n}(-\operatorname{lap} u) = (m^2 + n^2)c_{m,n}(u)$ for all $m$, $n$; (ii) $\sum |c_{m,n}(u)| < \infty$ and $u(x) = \sum c_{m,n}(u)s_{m,n}(x)$ on $Q$, uniformly in the sense of (4).
:::

## 직관

구간 $[0, \pi]$ 위의 함수를 사인으로 펼치는 일을 두 번 하면 정사각형 위의 함수가 펼쳐집니다. 먼저 $x_2 = t$를 붙들어 두고 $x_1$에 대해 펼치면 사인 계수 $\beta_m(t)$가 나옵니다. 이 계수는 $t$에 따라 연속으로 변하므로, 이번에는 그것을 $t$의 함수로 보고 다시 사인으로 펼칩니다. 두 번째 계수가 $c_{m,n}(u)$입니다.

한 변수의 파스발 등식을 $t$마다 쓴 다음 $t$에 대해 적분하려면 무한합과 적분의 순서를 바꾸어야 합니다. $\beta_m(t)^2$의 부분합은 $m$이 커질 때 늘어나기만 하고, 그 극한이 $t$의 연속함수라는 것을 이미 압니다. 디니 정리는 이 두 가지에서 고른 수렴을 끌어내고, 고르게 수렴하면 적분과 순서를 바꿀 수 있습니다.

(5)에서 변의 값이 $0$이라는 가정은 부분적분의 경계항을 없애는 데 쓰입니다. 두 번 미분하면 계수에 $m^2$이나 $n^2$이 곱해지므로, 두 번 미분한 함수의 계수가 제곱합이 유한하다는 것만으로도 원래 계수가 절대합가능할 만큼 작다는 것이 나옵니다.

## 증명

:::idea
한 변수 사인 계수의 파스발 등식을 $x_1$ 방향으로 한 번, $x_2$ 방향으로 한 번 씁니다. 사이의 무한합과 적분은 디니 정리로 바꿉니다. 유일성은 파스발 등식에서 바로 나오고, (5)는 부분적분으로 얻은 계수의 관계와 $2|ab| \le a^2 + b^2$으로 증명합니다.
:::

:::hint
연속함수 $\varphi : [0, \pi] \to \mathbb{R}$의 사인 계수를 $b_n(\varphi)$라 할 때 $\frac{2}{\pi}\int_0^\pi \varphi^2 = \sum_{n=1}^{\infty} b_n(\varphi)^2$을 먼저 보이세요. $\varphi$의 끝값이 $0$이 아니어도 됩니다.
:::

:::hint
$\beta_m(t)$를 $x_2 = t$인 선분에서 $u$의 $m$번째 사인 계수라 하세요. $\beta_m$은 연속이고 그 $n$번째 사인 계수는 $c_{m,n}(u)$입니다.
:::

:::hint
(5)의 (ii)에서는 $|c_{m,n}(u)| = (m^2 + n^2)^{-1}\,|c_{m,n}(-\operatorname{lap} u)|$를 두 수의 곱으로 보고 $m^2 + n^2 \ge 2mn$을 쓰세요.
:::

:::proof
연속함수 $\varphi : [0, \pi] \to \mathbb{R}$와 자연수 $n$에 대하여
$$
b_n(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(\xi)\sin(n\xi)\,d\xi
$$
는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 사인 계수이다. 구간 위의 실함수의 두 뜻의 연속은 [[continuity-agrees-with-analysis]]의 (3)에 의해 같다.

**준비 1 (반복 적분).** $h : Q \to \mathbb{R}$가 연속이면, $t \in [0, \pi]$에서의 값이 $\int_0^\pi h((\xi, t))\,d\xi$인 함수 $[0, \pi] \to \mathbb{R}$는 연속이고
$$
\int_Q h = \int_0^\pi \Bigl(\int_0^\pi h((\xi, t))\,d\xi\Bigr)\,dt
$$
이다. 두 좌표의 자리를 바꾸어 $\int_0^\pi h((t, \xi))\,d\xi$로 두어도 같다.

$R = \{te_1 : 0 \le t \le \pi\} \subseteq \mathbb{R}^1$이라 하면 $Q = R \frown R$이고 $\xi e_1 \frown te_1 = (\xi, t)$이다([[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (6)의 (i)). [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1), (2)에 의해 $y \in R$에서의 값이 $H(y) = \int_R h(x \frown y)\,dx$인 함수 $H$는 연속이고 $\int_Q h = \int_R H$이다. 푸비니 정리의 (6)의 (ii)에 의해 $H(te_1) = \int_0^\pi h((\xi, t))\,d\xi$이다. $t$를 $te_1$로 보내는 사상은 거리를 보존하므로([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)) 이 값은 $t$의 연속함수이고, [[riemann-integral-on-a-box-in-low-dimensions|낮은 차원에서 상자 위의 적분]]의 (1)의 (iv)에 의해 그 $[0, \pi]$ 위의 적분은 $\int_R H$이다. 두 좌표의 자리를 바꾼 주장은 같은 두 항목의 다른 순서에서 나온다.

**준비 2 (한 변수의 파스발 등식).** $\varphi : [0, \pi] \to \mathbb{R}$가 연속이면, $n$번째 항이 $b_n(\varphi)^2$인 급수는 수렴하고
$$
\frac{2}{\pi}\int_0^\pi \varphi(\xi)^2\,d\xi = \sum_{n=1}^{\infty} b_n(\varphi)^2
$$
이다.

$\iota \circ \varphi : [0, \pi] \to \mathbb{C}$는 적분가능하다($\iota$는 [[complex-field]]의 것이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)). [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]에서 이 함수로 만든 $F_s$는 두 끝점의 값을 $0$으로 바꾼 함수의 홀인 주기적 연장이고, 값이 모두 실수이므로 실함수 $\psi : \mathbb{R} \to \mathbb{R}$에 대하여 $F_s = \iota \circ \psi$이다. $\psi$는 홀함수이고 $0 < \xi < \pi$에서 $\psi(\xi) = \varphi(\xi)$이다. 그 항목의 (5)에 의해 $F_s$는 적분가능한 $2\pi$-주기함수이고, $k \ge 0$에서 $a_k(F_s) = 0$, $n \ge 1$에서 $b_n(F_s) = \iota(b_n(\varphi))$이다. 그러므로 [[parseval-theorem|파스발 정리]]의 (4)에 의해
$$
\frac{1}{\pi}\int_{-\pi}^{\pi} \psi^2 = \sum_{n=1}^{\infty} b_n(\varphi)^2
$$
이고 오른쪽의 급수는 수렴한다. $\psi^2$은 짝함수이고, $[0, \pi]$에서 $\varphi^2$과 많아야 두 점에서만 다르므로 [[changing-finitely-many-values|유한 개의 값 바꾸기]]의 (1)에 의해 $[0, \pi]$에서 적분가능하고 적분이 $\varphi^2$의 것과 같다. [[even-and-odd-functions|짝함수와 홀함수]]의 (3)의 (ii), (iii)에 의해 왼쪽은 $\frac{2}{\pi}\int_0^\pi \varphi^2$이다.

**1의 증명.** (i) $x$에서의 값이 $\sin(mx_1)$과 $\sin(nx_2)$인 함수는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (6)에 의해 두 번 연속미분가능하고, 그 (2)에 의해 곱도 그렇다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\partial_1\partial_1 s_{m,n} = -m^2s_{m,n}$이고 $\partial_2\partial_2 s_{m,n} = -n^2s_{m,n}$이므로 라플라시안의 식이 나온다. 사인의 값은 $-1$ 이상 $1$ 이하이므로 $|s_{m,n}| \le 1$이다. 변의 점에서는 $\sin(mx_1)$과 $\sin(nx_2)$ 가운데 하나가 $0$이나 $\pi$의 정수배에서의 사인의 값이므로 $0$이다([[periodicity-of-trigonometric-functions|삼각함수의 주기]]의 (5)).

(ii) $\sigma_k(\xi) = \sin(k\xi)$로 정한 함수 $[0, \pi] \to \mathbb{R}$에 대하여, 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (iii)에 의해 $b_m(\sigma_k)$는 $m = k$이면 $1$이고 $m \ne k$이면 $0$이다. 준비 1에 의해
$$
c_{m,n}(s_{k,l}) = b_m(\sigma_k)\,b_n(\sigma_l)
$$
이므로, 이 수는 $(m, n) = (k, l)$이면 $1$이고 아니면 $0$이다. [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $c_{m,n}$은 합과 상수배를 지키므로 $c_{m,n}(v) = \sum_{(k,l) \in F} a(k, l)\,c_{m,n}(s_{k,l})$이고, 결론이 나온다.

**2의 증명.** (i) 자연수 $m$과 $t \in [0, \pi]$에 대하여
$$
\beta_m(t) = \frac{2}{\pi}\int_0^\pi u((\xi, t))\sin(m\xi)\,d\xi
$$
라 하자. $x$에서의 값이 $u(x)\sin(mx_1)$인 함수에 준비 1을 쓰면 $\beta_m : [0, \pi] \to \mathbb{R}$는 연속이다. $x$에서의 값이 $u(x)\,s_{m,n}(x)$인 함수에 준비 1을 쓰면
$$
\begin{aligned}
b_n(\beta_m) &= \frac{2}{\pi}\int_0^\pi \beta_m(t)\sin(nt)\,dt \\
&= \frac{4}{\pi^2}\int_Q u\,s_{m,n} = c_{m,n}(u)
\end{aligned}
$$
이다. 곧 $\beta_m$의 $n$번째 사인 계수는 $c_{m,n}(u)$이다.

$t \in [0, \pi]$라 하고 $g(t) = \frac{2}{\pi}\int_0^\pi u((\xi, t))^2\,d\xi$라 하자. $u^2$에 준비 1을 쓰면 $g$는 연속이고 $\int_0^\pi g = \frac{2}{\pi}\int_Q u^2$이다. $\xi$에서의 값이 $u((\xi, t))$인 연속함수에 준비 2를 쓰면
$$
g(t) = \sum_{m=1}^{\infty} \beta_m(t)^2
$$
이다. 자연수 $M$에 대하여 $P_M(t) = \sum_{m=1}^{M} \beta_m(t)^2$이라 하면, $P_M$은 연속이고 모든 $t$에서 $P_M(t) \le P_{M+1}(t)$이며 $(P_M)$은 연속함수 $g$로 점별 수렴한다. $[0, \pi]$는 [[closed-interval-is-compact|콤팩트]]이므로 [[dini-theorem|디니 정리]]의 (2)에 의해 $(P_M)$은 $g$로 고르게 수렴한다. 따라서 모든 양의 실수 $\varepsilon$에 대하여, 충분히 큰 모든 $M$에서 $0 \le g - P_M < \varepsilon$이고 $0 \le \int_0^\pi g - \int_0^\pi P_M \le \pi\varepsilon$이다. 그러므로
$$
\frac{2}{\pi}\int_0^\pi g = \sum_{m=1}^{\infty} \frac{2}{\pi}\int_0^\pi \beta_m^2
$$
이고 오른쪽의 급수는 수렴한다. 준비 2를 $\beta_m$에 쓰면 $\frac{2}{\pi}\int_0^\pi \beta_m^2 = \sum_{n=1}^{\infty} c_{m,n}(u)^2$이다. 그래서
$$
\frac{4}{\pi^2}\int_Q u^2 = \sum_{m=1}^{\infty}\sum_{n=1}^{\infty} c_{m,n}(u)^2
$$
이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (ii)에 의해 오른쪽의 두 급수의 합은 $\mathbb{N}$ 위의 합이고, 그 (9)에 의해 이것은 $\sum_{(m,n)} c_{m,n}(u)^2$이다.

(ii) $u + v$와 $u - v$는 연속이고, $c_{m,n}(u + v) = c_{m,n}(u) + c_{m,n}(v)$, $c_{m,n}(u - v) = c_{m,n}(u) - c_{m,n}(v)$이다. 실수 $a$, $b$에서 $4ab = (a + b)^2 - (a - b)^2$이므로
$$
\begin{aligned}
&4c_{m,n}(u)\,c_{m,n}(v) \\
&\quad = c_{m,n}(u + v)^2 - c_{m,n}(u - v)^2
\end{aligned}
$$
이다. (i)에 의해 오른쪽의 두 함수의 합은 실수이므로 [[absolutely-summable-function|절대합가능한 함수의 합]]의 (2), (3)에 의해 $c_{m,n}(u)\,c_{m,n}(v)$는 절대합가능하고, (i)을 $u + v$와 $u - v$에 쓰면
$$
\begin{aligned}
&\frac{\pi^2}{4}\sum_{(m,n)} 4c_{m,n}(u)\,c_{m,n}(v) \\
&\quad = \int_Q (u + v)^2 - \int_Q (u - v)^2 \\
&\quad = 4\int_Q uv
\end{aligned}
$$
이다.

**3의 증명.** $w = u - v$는 연속이고 모든 $m$, $n$에서 $c_{m,n}(w) = 0$이다. (2)의 (i)에 의해 $\int_Q w^2 = 0$이다. $w^2$은 연속이고 $0$ 이상이므로 [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $Q$의 모든 점에서 $w^2 = 0$이다. $Q$는 포함 입방체가 매개하는 영역이므로 그 (1)을 쓸 수 있다([[divergence-theorem-on-familiar-regions|익숙한 영역의 발산 정리]]의 (1)). 그러므로 $u = v$이다.

**4의 증명.** $A = \mathbb{N} \times \mathbb{N}$이라 하자. $|\gamma(m, n)\,s_{m,n}(x)| \le |\gamma(m, n)|$이므로 절대합가능한 함수의 합의 (4)의 (iii)에 의해 $v(x)$가 정해진다. $x \in \partial Q$이면 모든 항이 $0$이므로 $v(x) = 0$이다.

$\varepsilon > 0$이라 하자. $\sum_{F_0} |\gamma| > \sum_A |\gamma| - \varepsilon$인 유한집합 $F_0 \subseteq A$가 있다. 오른쪽이 음수이면 $F_0 = \emptyset$이면 되고, 아니면 집합 위의 0 이상인 항의 합의 (2)의 (iv)에 의해 그런 $F_0$이 있다. 그 (6)에 의해 $\sum_{A - F_0} |\gamma| < \varepsilon$이다. $F_0 \subseteq F \subseteq A$이고 $F$가 유한집합이면, 절대합가능한 함수의 합의 (5)와 (4)의 (ii)에 의해 $Q$의 모든 점 $x$에서
$$
\begin{aligned}
&\Bigl|v(x) - \sum_{(m,n) \in F} \gamma(m, n)\,s_{m,n}(x)\Bigr| \\
&\quad \le \sum_{(m,n) \in A - F} |\gamma(m, n)| \\
&\quad \le \sum_{(m,n) \in A - F_0} |\gamma(m, n)| < \varepsilon
\end{aligned}
$$
이다. 이것이 마지막 주장이다. 유한 합은 연속이므로 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (7)에 의해 $v$는 연속이다.

$m$, $n$이 자연수라 하고 $F = F_0 \cup \{(m, n)\}$, $v_F = \sum_{(k,l) \in F} \gamma(k, l)\,s_{k,l}$이라 하자. (1)의 (ii)에 의해 $c_{m,n}(v_F) = \gamma(m, n)$이고, $Q$에서 $|(v - v_F)\,s_{m,n}| \le \varepsilon$이며 $Q$의 부피는 $\pi^2$이므로
$$
|c_{m,n}(v) - \gamma(m, n)| \le \frac{4}{\pi^2} \cdot \pi^2\varepsilon = 4\varepsilon
$$
이다. $\varepsilon$은 아무 양수이므로 $c_{m,n}(v) = \gamma(m, n)$이다.

**5의 증명.** (i) $t \in [0, \pi]$를 붙들고 $\xi \in [0, \pi]$에서 $f(\xi) = u((\xi, t))$라 하자. $(\xi, t) \in Q \subseteq W$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)와 [[second-partial-derivatives|이계 편도함수]]의 (2)에 의해 $f$와 $f'$은 끝점 $0$, $\pi$에서도 미분가능하고 $f'(\xi) = \partial_1 u((\xi, t))$, $f''(\xi) = \partial_1\partial_1 u((\xi, t))$이며, $f'$과 $f''$은 연속이다. $u$가 변에서 $0$이므로 $f(0) = f(\pi) = 0$이고, $\sin 0 = \sin(m\pi) = 0$이다. [[integration-by-parts|부분적분]]의 (1)을 두 번 쓰면
$$
\begin{aligned}
&\int_0^\pi f''(\xi)\sin(m\xi)\,d\xi \\
&\quad = -m\int_0^\pi f'(\xi)\cos(m\xi)\,d\xi \\
&\quad = -m^2\int_0^\pi f(\xi)\sin(m\xi)\,d\xi
\end{aligned}
$$
이다. 첫째 줄의 경계항은 $\sin$ 때문에, 둘째 줄의 경계항은 $f$ 때문에 $0$이다. 양변에 $\sin(nt)$를 곱하고 $t$에 대하여 적분하면 준비 1에 의해
$$
\int_Q (\partial_1\partial_1 u)\,s_{m,n} = -m^2\int_Q u\,s_{m,n}
$$
이다. 첫째 변수를 붙들고 같은 계산을 하면 $\int_Q (\partial_2\partial_2 u)\,s_{m,n} = -n^2\int_Q u\,s_{m,n}$이다. 둘을 더해 $-\frac{4}{\pi^2}$을 곱하면 결론이 나온다.

(ii) $d_{m,n} = c_{m,n}(-\operatorname{lap} u)$라 하자. $\operatorname{lap} u$는 $Q$에서 연속이므로 (2)의 (i)에 의해 $\sum_{(m,n)} d_{m,n}^2$은 실수이다. $(m - n)^2 \ge 0$이므로 $m^2 + n^2 \ge 2mn$이고, (i)과 $2|ab| \le a^2 + b^2$에 의해
$$
\begin{aligned}
|c_{m,n}(u)| &= \frac{|d_{m,n}|}{m^2 + n^2} \\
&\le \frac{1}{2}\Bigl(d_{m,n}^2 + \frac{1}{(m^2 + n^2)^2}\Bigr) \\
&\le \frac{1}{2}d_{m,n}^2 + \frac{1}{8m^2n^2}
\end{aligned}
$$
이다. [[comparison-test|비교 판정법]]의 (6)에 의해 $\sum_{m=1}^{\infty} m^{-2}$은 수렴하므로, 집합 위의 0 이상인 항의 합의 (9)에 의해 $\sum_{(m,n)} m^{-2}n^{-2}$은 이 합의 제곱이고 실수이다. 그러므로 그 (3), (4)에 의해 $\sum_{(m,n)} |c_{m,n}(u)| < \infty$이다.

$\gamma(m, n) = c_{m,n}(u)$로 두고 (4)의 함수 $v$를 만들면, $v$와 $u$의 $Q$로의 제한은 연속이고 이중 사인 계수가 모두 같다. (3)에 의해 $Q$에서 $u = v$이고, 고르게 다가간다는 것은 (4)의 마지막 주장이다.
:::

## 예시와 반례

:::example[변에서 0 인 다항식]
$u(x) = x_1(\pi - x_1)\,x_2(\pi - x_2)$는 (5)의 가정을 만족합니다. 부분적분을 두 번 하면
$$
\begin{aligned}
&\int_0^\pi \xi(\pi - \xi)\sin(m\xi)\,d\xi \\
&\quad = \frac{2(1 - (-1)^m)}{m^3}
\end{aligned}
$$
이므로, $m$과 $n$이 모두 홀수이면
$$
c_{m,n}(u) = \frac{4}{\pi^2} \cdot \frac{4}{m^3} \cdot \frac{4}{n^3} = \frac{64}{\pi^2m^3n^3}
$$
이고 하나라도 짝수이면 $c_{m,n}(u) = 0$입니다. 가장 큰 계수는 $c_{1,1}(u) = 64/\pi^2$이고 그다음인 $c_{1,3}(u)$와 $c_{3,1}(u)$는 그 $27$분의 $1$입니다.
:::

:::counterexample[변에서 0 이 아닌 상수함수]
$u = 1$이라 합니다. $m$과 $n$이 모두 홀수이면 $c_{m,n}(u) = \frac{16}{\pi^2mn}$이고 아니면 $0$입니다. $u$는 연속이므로 (2)와 (3)은 그대로 성립합니다. 그러나 (5)의 두 결론은 모두 성립하지 않습니다. $\operatorname{lap} u = 0$이므로 $c_{1,1}(-\operatorname{lap} u) = 0$인데 $2c_{1,1}(u) = 32/\pi^2$입니다. 또 $m = 2k - 1$이면 $1/m \ge \frac{1}{2k}$이고 [[harmonic-series-diverges|조화급수는 발산하므로]] $\sum_{(m,n)} |c_{m,n}(u)| = \infty$입니다. $s_{m,n}$은 모두 변에서 $0$이어서 어떤 유한 합도 변의 점에서 $u$와 $1$만큼 떨어져 있습니다.
:::

:::example[상수함수의 파스발 등식에서 나오는 합]
$u = 1$에 (2)의 (i)을 쓰면 $\int_Q 1 = \pi^2$이므로, 홀수인 자연수 전체의 집합을 $O$라 할 때
$$
\pi^2 = \frac{\pi^2}{4} \cdot \frac{256}{\pi^4}\Bigl(\sum_{m \in O} \frac{1}{m^2}\Bigr)^2
$$
입니다. 그러므로 $\sum_{m \in O} m^{-2} = \pi^2/8$입니다. 한 변수의 파스발 등식으로 얻는 값과 같습니다.
:::

## 확인 질문

:::check[2 sin(x₁)cos(x₁)sin(3x₂) 의 이중 사인 계수와 제곱의 적분은 무엇인가?]
$2\sin x_1\cos x_1 = \sin(2x_1)$이므로 이 함수는 $s_{2,3}$입니다. (1)의 (ii)에 의해 $c_{2,3} = 1$이고 나머지 계수는 모두 $0$입니다. (2)의 (i)에 의해 제곱의 적분은 $\pi^2/4$입니다.
:::

:::check[두 좌표를 맞바꾸어도 값이 같은 연속함수의 이중 사인 계수에는 어떤 관계가 있는가?]
$u((x_1, x_2)) = u((x_2, x_1))$이면 모든 $m$, $n$에서 $c_{m,n}(u) = c_{n,m}(u)$입니다. $Q$ 위의 적분을 두 순서의 반복 적분으로 쓰고 변수의 이름을 바꾸면 $\int_Q u\,s_{m,n} = \int_Q u\,s_{n,m}$이기 때문입니다. 거꾸로 모든 계수가 이 관계를 만족하면 $x$에서의 값이 $u((x_2, x_1))$인 함수의 계수가 $u$의 계수와 같으므로, (3)에 의해 두 함수가 같습니다.
:::

:::check[(5)에서 u 가 변에서 0 이라는 것은 어디에 쓰이는가?]
(i)의 둘째 부분적분에서 경계항 $\cos(m\pi)f(\pi) - f(0)$을 $0$으로 만드는 데 쓰입니다. 첫째 부분적분의 경계항은 사인이 두 끝에서 $0$이어서 사라지므로 $u$의 값과 관계가 없습니다. (ii)는 (i)을 거쳐서만 이 가정을 씁니다.
:::
