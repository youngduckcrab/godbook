---
title: 원판의 디리클레 문제
title_en: Dirichlet Problem on a Disc
aliases: [푸아송 적분, 푸아송 적분 공식, Poisson integral, Poisson integral formula]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "31A05", "31A10"]
level: undergrad
summary: "원 위의 연속함수마다 그것을 경계값으로 하는 원판의 디리클레 문제의 해가 정확히 하나 있고, 안의 값은 경계값을 푸아송 핵으로 평균한 푸아송 적분이다. 경계에 가까워질 때의 차를 핵의 어림으로 누르고, 조화함수가 원 위의 값으로 정해진다는 표현 공식과 조화함수가 몇 번이든 연속미분가능하다는 것, 중심에서의 편도함수의 어림을 얻는다."
requires: [real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, image-and-preimage, interval, norm-in-inner-product-space, triangle-inequality-for-norm, euclidean-metric-on-rn, open-ball, open-ball-is-open, open-set-in-metric-space, interior-and-closure, boundary, compact-metric-closed-and-bounded, closed-subset-of-compact, continuous-image-of-compact, closed-interval-is-compact, heine-borel-in-rn, continuous-map, continuity-criteria, continuity-in-metric-spaces, continuity-of-maps-into-rn, continuity-agrees-with-analysis, continuous-function, composition-of-continuous-maps, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, circle-curve, periodic-function, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, integral-of-periodic-function, parameter-integral-on-an-open-set, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, mean-value-property-of-harmonic-functions, harmonic-function-in-rn, maximum-principle-on-a-compact-set, poisson-kernel]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Theorem 7.2.3 (pp.172–174), Exercise 7.2.1, Corollary 7.2.4 (p.174), Exercise 7.2.2, 식 (7.1), Exercise 7.2.3, Exercise 7.2.4 (p.175), Exercise 7.2.7 (p.176); 7.3.2소절 Schwarz reflection principle, Exercise 7.3.10 (p.187)"
    checked: original
    note: "Theorem 7.2.3 은 단위원 위의 연속함수에 대한 해의 존재이고, 유일성은 그 앞의 Proposition 7.2.1 (p.171)이다. 출처의 핵은 1/(2π) 를 품고 있으므로 출처의 적분 앞에는 상수가 없다. 출처는 핵이 정칙함수의 실수부라는 것과 적분 기호 아래의 미분으로 조화임을 얻고, 이 항목은 핵의 두 번째 식을 직접 미분한다. 경계에서의 연속을 가까운 각과 먼 각으로 나누어 보이는 것은 출처와 같다. (3)은 그 어림을 부등식으로 따로 적은 것이다. Corollary 7.2.4 가 중심과 반지름이 아무것이나 되는 원판의 경우이고, 식 (7.1)이 (6)의 첫 식이다. Exercise 7.2.7 은 열린집합에서 양수인 조화함수로서 폐포에서 연속이고 경계에서 0 인 것을 다루고, 그 c)는 유계인 열린집합에는 그런 함수가 없음을 보이게 한다. 반례 '원의 한 점을 빼고 경계값이 0 인 핵'의 함수는 원의 한 점을 빼고서만 0 이다. Exercise 7.2.4 는 경계값이 유계이고 유한 개의 점을 뺀 곳에서 연속일 때 그 점들을 뺀 원 위에서 경계값을 갖는 조화함수가 있음을 보이게 하고, Exercise 7.3.10 의 b)는 유계인 것으로는 하나뿐임을 보이게 한다. 확인 질문 'φ̃ 가 유한 개의 점에서 불연속이고 유계일 때, 푸아송 적분의 식은 쓸 수 있는가?'와 겹친다."
  - ref: lebl-diffyqs
    loc: "4.10.3소절 Poisson kernel (pp.269–271), 4.10.4소절 Exercises, Exercise 4.10.4 (p.271), Exercise 4.10.8, Exercise 4.10.104 (p.272)"
    checked: original
    note: "출처는 급수해에서 u(r, θ) = (1/2π)∫P(r, θ, α)g(α)dα 를 얻고, 중심에서의 값이 경계값의 평균이라는 것을 말한다. 1/(2π) 를 적분 앞에 두는 것이 이 항목과 같다. 출처는 이 식을 급수의 계산으로 얻는다. Exercise 4.10.4 는 경계값이 끊어진 계단 모양인 문제의 해를 푸아송 적분으로 쓰게 한다. Exercise 4.10.8 은 반지름이 ρ 인 원판의 급수해, Exercise 4.10.104 는 그 핵을 묻고, (2)의 식이 뒤의 것의 답에 해당한다."
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, laplace.tex:2700–2772 (공의 디리클레 문제와 반지름이 ρ 인 공), laplace.tex:2864–3031 (증명)"
    checked: original
    note: "출처는 ℝⁿ 의 단위 공에서 같은 정리를 증명하고 반지름이 ρ 인 공의 식을 비고로 적는다. n = 2 이면 이 항목의 (2)이다. 핵은 그린 함수로부터 얻는다."
  - ref: mathlib4-harmonic-functions
    loc: "Complex/Harmonic/Poisson.lean:92 (HarmonicOnNhd.circleAverage_poissonKernel_smul), Complex/Harmonic/Poisson.lean:103 (HarmonicContOnCl.circleAverage_poissonKernel_smul)"
    checked: original
    note: "두 정리는 조화함수와 푸아송 핵의 곱의 원 위의 평균이 안쪽 점에서의 값이라는 표현 공식이고, 뒤의 것은 닫힌 원판에서 연속이고 안에서 조화인 함수에 대한 것이어서 (4)의 (i)에 해당한다. 출처의 원 위의 평균은 1/(2π) 를 품고 핵은 품지 않는다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Mean-Value and Maximum/Minimum Principle 절의 끝 문단, source/sec_harmonicmeanvalue.ptx:256–289; 같은 장의 연습문제 ex_poissonkernelapp, source/exercises-chap6.ptx:175–253"
    checked: original
    note: "끝 문단은 단위원 위의 연속함수마다 푸아송 적분이 닫힌 원판까지 연속이고 안에서 조화인 연장이라는 것을 증명 없이 적는다. 연습문제는 닫힌 단위 원판을 포함하는 열린집합에서 조화인 함수의 표현 공식을 뫼비우스 변환과 평균값 성질로 보이게 한다. (4)의 (i)은 닫힌 원판에서 연속이기만 한 함수에 대한 것이다."
  - ref: laugesen-harmonic-analysis
    loc: "2장의 Connection to PDEs 소절, 1 (p.22); Problem 15 (p.154)"
    checked: original
    note: "Problem 15 는 단위원 위의 연속함수의 푸아송 연장이 안에서 매끄럽고 조화이며 닫힌 원판에서 연속임을 보이게 한다. (2)의 존재에 해당한다."
  - ref: arcozzi-functional-analysis
    loc: "1.4절 Basic theory of harmonic functions, (vii) (pp.19–20), (viii) (pp.20–22)"
    checked: original
    note: "(vii)은 닫힌 원판을 포함하는 열린집합에서 조화인 함수의 표현 공식이고 코시 적분 공식으로 증명한다. (viii)은 원 위의 연속함수의 푸아송 적분이 안에서 조화이고 닫힌 원판에서 연속이라는 것이며, 경계의 점에서의 차를 가까운 각과 먼 각으로 나누는 증명이 이 항목의 것과 같은 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수와 디리클레 문제는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]과 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 것이고, 핵 $\mathfrak{p}_r$는 [[poisson-kernel|원판의 푸아송 핵]]의 것이다. 원 곡선의 연장 $\tilde{c}_{p,R}(t) = (p_1 + R\cos t,\ p_2 + R\sin t)$는 [[circle-curve|원 곡선]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 적분은 [[riemann-integral|리만 적분]]의 것이다.

$p = (p_1, p_2) \in \mathbb{R}^2$이고 $R$는 양수이며 $S = \{y \in \mathbb{R}^2 : \lVert y - p \rVert = R\}$라 하자. 콤팩트 집합 $C(p, R)$의 내부는 $B(p, R)$이고 경계는 $S$이다. 함수 $\varphi : S \to \mathbb{R}$에 대하여 함수 $\tilde{\varphi} : \mathbb{R} \to \mathbb{R}$를
$$
\tilde{\varphi}(t) = \varphi(\tilde{c}_{p,R}(t))
$$
로 정한다. $\tilde{\varphi}$는 원 위의 함수 $\varphi$를 각의 함수로 옮긴 것이다.

다음이 성립한다. (2)–(6)에서 $\varphi : S \to \mathbb{R}$는 연속이다.

1. (원 위의 함수와 주기함수) $\varphi : S \to \mathbb{R}$가 연속이면 $\tilde{\varphi}$는 연속인 $2\pi$-[[periodic-function|주기함수]]이다. 거꾸로 $g : \mathbb{R} \to \mathbb{R}$가 연속인 $2\pi$-주기함수이면 $\tilde{\varphi} = g$인 연속함수 $\varphi : S \to \mathbb{R}$가 정확히 하나 있다.
2. (존재와 유일성) $C(p, R)$에서 경계값이 $\varphi$인 디리클레 문제의 해 $u$는 정확히 하나 있다. $x \in B(p, R)$이면
   $$
   \begin{aligned}
   u(x) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \\
   &\quad \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - \tilde{c}_{p,R}(\alpha) \rVert^2}\,\tilde{\varphi}(\alpha)\,d\alpha
   \end{aligned}
   $$
   이다. 곧 $0 \le r < 1$이고 $\theta$가 실수이면
   $$
   \begin{aligned}
   &u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \mathfrak{p}_r(\theta - \alpha)\,\tilde{\varphi}(\alpha)\,d\alpha
   \end{aligned}
   $$
   이다. 이 적분을 $\varphi$의 **푸아송 적분**(Poisson integral)이라 한다.
3. (경계에 가까운 곳의 어림) $0 < \delta \le \pi/2$이고, $\omega$, $B$는 $|s - t| \le \delta$인 모든 실수 $s$, $t$에서 $|\tilde{\varphi}(s) - \tilde{\varphi}(t)| \le \omega$이고 $S$에서 $|\varphi| \le B$인 실수라 하자. $u$가 (2)의 해이면 $0 \le r < 1$인 모든 $r$와 모든 실수 $\theta$에서
   $$
   \begin{aligned}
   &|u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &\qquad - \tilde{\varphi}(\theta)| \\
   &\quad \le \omega + \frac{2B(1 - r^2)}{(\sin\delta)^2}
   \end{aligned}
   $$
   이다. 따라서 모든 양수 $\varepsilon$에 대하여 $0 \le r_0 < 1$인 $r_0$이 있어, $r_0 \le r < 1$인 모든 $r$와 모든 실수 $\theta$에서 왼쪽은 $\varepsilon$보다 작다.
4. (표현 공식과 매끄러움)
   - (i) $v : C(p, R) \to \mathbb{R}$가 연속이고 $B(p, R)$에서 조화이면, $B(p, R)$에서 $v$는 $v$의 $S$로의 제한의 푸아송 적분이다.
   - (ii) $U$가 $\mathbb{R}^2$의 열린집합이고 $v$가 $U$ 위의 조화함수이면, $v$는 $0$ 이상인 모든 정수 $m$에서 $m$번 연속미분가능하고 $\partial_1 v$와 $\partial_2 v$는 $U$ 위의 조화함수이다.
5. (값의 범위) 실수 $\beta_1$, $\beta_2$가 $S$에서 $\beta_1 \le \varphi \le \beta_2$를 만족하면 (2)의 해 $u$는 $C(p, R)$에서 $\beta_1 \le u \le \beta_2$를 만족한다.
6. (중심에서) (2)의 해 $u$는
   $$
   \begin{aligned}
   u(p) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\,d\alpha, \\
   \partial_1 u(p) &= \frac{1}{\pi R}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\cos\alpha\,d\alpha, \\
   \partial_2 u(p) &= \frac{1}{\pi R}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\sin\alpha\,d\alpha
   \end{aligned}
   $$
   를 만족한다. $S$에서 $|\varphi| \le B$이면 $j = 1, 2$에서 $|\partial_j u(p)| \le 2B/R$이다.
:::

:::english
Let $p = (p_1, p_2) \in \mathbb{R}^2$, $R > 0$ and $S = \{y \in \mathbb{R}^2 : \lVert y - p \rVert = R\}$. The compact set $C(p, R)$ has interior $B(p, R)$ and boundary $S$. For $\varphi : S \to \mathbb{R}$ define $\tilde{\varphi} : \mathbb{R} \to \mathbb{R}$ by $\tilde{\varphi}(t) = \varphi(\tilde{c}_{p,R}(t))$, where $\tilde{c}_{p,R}(t) = (p_1 + R\cos t,\ p_2 + R\sin t)$. In (2)–(6) the function $\varphi : S \to \mathbb{R}$ is continuous.

1. (Functions on the circle and periodic functions) If $\varphi$ is continuous, $\tilde{\varphi}$ is continuous and $2\pi$-periodic. Conversely, for every continuous $2\pi$-periodic $g : \mathbb{R} \to \mathbb{R}$ there is exactly one continuous $\varphi : S \to \mathbb{R}$ with $\tilde{\varphi} = g$.
2. (Existence and uniqueness) The Dirichlet problem on $C(p, R)$ with boundary values $\varphi$ has exactly one solution $u$. For $x \in B(p, R)$
   $$
   \begin{aligned}
   u(x) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \\
   &\quad \frac{R^2 - \lVert x - p \rVert^2}{\lVert x - \tilde{c}_{p,R}(\alpha) \rVert^2}\,\tilde{\varphi}(\alpha)\,d\alpha,
   \end{aligned}
   $$
   that is, for $0 \le r < 1$ and real $\theta$
   $$
   \begin{aligned}
   &u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \mathfrak{p}_r(\theta - \alpha)\,\tilde{\varphi}(\alpha)\,d\alpha.
   \end{aligned}
   $$
   This integral is called the **Poisson integral** of $\varphi$.
3. (Estimate near the boundary) Let $0 < \delta \le \pi/2$, let $|\tilde{\varphi}(s) - \tilde{\varphi}(t)| \le \omega$ whenever $|s - t| \le \delta$, and let $|\varphi| \le B$ on $S$. If $u$ is the solution in (2), then for all $0 \le r < 1$ and all real $\theta$
   $$
   \begin{aligned}
   &|u(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
   &\qquad - \tilde{\varphi}(\theta)| \\
   &\quad \le \omega + \frac{2B(1 - r^2)}{(\sin\delta)^2}.
   \end{aligned}
   $$
   Hence for every $\varepsilon > 0$ there is $r_0$ with $0 \le r_0 < 1$ such that the left side is less than $\varepsilon$ for all $r_0 \le r < 1$ and all real $\theta$.
4. (Representation and smoothness)
   - (i) If $v : C(p, R) \to \mathbb{R}$ is continuous and harmonic in $B(p, R)$, then on $B(p, R)$ it is the Poisson integral of its restriction to $S$.
   - (ii) If $v$ is harmonic on an open set $U \subseteq \mathbb{R}^2$, then $v$ is $m$ times continuously differentiable for every integer $m \ge 0$, and $\partial_1 v$ and $\partial_2 v$ are harmonic on $U$.
5. (Range of values) If $\beta_1 \le \varphi \le \beta_2$ on $S$, then the solution $u$ in (2) satisfies $\beta_1 \le u \le \beta_2$ on $C(p, R)$.
6. (At the centre) The solution $u$ in (2) satisfies
   $$
   \begin{aligned}
   u(p) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\,d\alpha, \\
   \partial_1 u(p) &= \frac{1}{\pi R}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\cos\alpha\,d\alpha, \\
   \partial_2 u(p) &= \frac{1}{\pi R}\int_{-\pi}^{\pi} \tilde{\varphi}(\alpha)\sin\alpha\,d\alpha.
   \end{aligned}
   $$
   If $|\varphi| \le B$ on $S$, then $|\partial_j u(p)| \le 2B/R$ for $j = 1, 2$.
:::

## 직관

둥근 판의 가장자리의 온도를 정해 놓고 오래 기다리면 안쪽의 온도가 정해집니다. 이 정리는 그 온도를 식으로 줍니다. 안쪽 한 점의 온도는 가장자리의 온도를 평균한 것이고, 가까운 가장자리에 더 큰 무게를 줍니다. 그 무게가 푸아송 핵입니다. 중심에서는 무게가 모두 같아서 보통의 평균이 됩니다((6)의 첫 식).

점이 가장자리의 $\tilde{c}_{p,R}(\theta)$ 쪽으로 다가가면 무게가 그 점 둘레로 모입니다. 그 둘레에서 경계값은 연속이므로 거의 일정하고((3)의 $\omega$), 먼 곳의 무게는 $1 - r^2$에 비례해 작아집니다((3)의 둘째 항). 그래서 평균이 $\tilde{\varphi}(\theta)$에 가까워집니다. 경계값이 연속이라는 가정은 여기에서 쓰입니다.

조화함수의 정의는 두 번 연속미분가능하다는 것만 요구합니다. 그런데 (4)에 의해 조화함수는 작은 원판마다 자기 경계값의 푸아송 적분이고, 푸아송 적분은 적분 안의 매끄러운 식을 미분하면 되므로 몇 번이든 미분할 수 있습니다.

## 증명

:::idea
푸아송 적분이 안에서 조화라는 것은 적분 기호 아래에서 미분해서 얻습니다. 경계에서 연속이라는 것은 핵의 적분이 $2\pi$라는 것으로 $\tilde{\varphi}(\theta)$를 적분 안에 넣고, 가까운 각과 먼 각에서 따로 어림해 얻습니다. 유일성은 최대 원리입니다. (4)는 유일성에서 나옵니다.
:::

:::hint
$\tilde{\varphi}(\theta) = \frac{1}{2\pi}\int_{-\pi}^{\pi}\mathfrak{p}_r(t)\,\tilde{\varphi}(\theta)\,dt$로 쓰고 $u - \tilde{\varphi}(\theta)$를 하나의 적분으로 모으세요.
:::

:::hint
경계의 점 $y_0$에 다가갈 때는 $x$를 중심에서 뻗은 반직선을 따라 원 위로 옮긴 점 $\sigma(x)$를 거쳐 가세요. $\lVert \sigma(x) - x \rVert \le \lVert x - y_0 \rVert$입니다.
:::

:::proof
**경계와 내부.** $C(p, R)$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. $B(p, R)$는 $C(p, R)$에 포함되는 열린집합이므로 내부에 포함된다. $\lVert y - p \rVert = R$이면 $y$를 중심으로 하는 모든 열린 공에는 $p + (1 + \varepsilon)(y - p)$ 꼴의 점($\varepsilon > 0$)이 있고, 이 점은 $p$에서의 거리가 $(1 + \varepsilon)R > R$이어서 $C(p, R)$에 없다. 그래서 $y$는 내부의 점이 아니다. 따라서 내부는 $B(p, R)$이고, 콤팩트 집합의 최대 원리의 (1)에 의해 경계는 $S$이다.

**1의 증명.** 원 곡선의 (1)의 (i)과 (2)의 (ii)에 의해 $\tilde{\varphi}$는 연속이고 $2\pi$-주기이다. 거꾸로 $g$가 주어졌다고 하자. 원 곡선의 (1)의 (iii)에 의해 $S$의 모든 점은 어떤 $t \in [0, 2\pi]$에서의 $\tilde{c}_{p,R}(t)$이다. $\tilde{c}_{p,R}(s) = \tilde{c}_{p,R}(t)$이면 $\cos s = \cos t$이고 $\sin s = \sin t$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $s - t$는 $2\pi$의 정수배이고, 따라서 $g(s) = g(t)$이다. 그러므로 $\varphi(\tilde{c}_{p,R}(t)) = g(t)$로 함수 $\varphi : S \to \mathbb{R}$가 정해지고, $\tilde{\varphi} = g$인 함수는 이것뿐이다.

$\varphi$가 연속임을 보이자. $F$가 $\mathbb{R}$의 닫힌집합이면 $T = \{t \in [0, 2\pi] : g(t) \in F\}$는 콤팩트 구간 $[0, 2\pi]$의 닫힌 부분집합이므로 콤팩트이고([[closed-interval-is-compact|닫힌구간의 콤팩트성]], [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]), $\varphi^{-1}(F) = \tilde{c}_{p,R}(T)$는 콤팩트 집합의 연속인 상이므로 콤팩트이다([[continuous-image-of-compact|콤팩트 집합의 연속인 상]]의 (1)). [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)에 의해 이것은 닫힌집합이다. 닫힌집합의 역상이 닫힌집합이므로 $\varphi$는 연속이다([[continuity-criteria|연속의 판정]]).

**푸아송 적분은 안에서 조화이다.** $x \in B(p, R)$에서 (2)의 첫 식의 오른쪽을 $u_0(x)$라 하자. 원판의 푸아송 핵의 (5)에 의해 둘째 식의 오른쪽과 같은 수이다($x = p$이면 $r = 0$이다).

$x \in B(p, R)$이고 $\alpha \in [-\pi, \pi]$이면 $s(x, \alpha) = \lVert x - \tilde{c}_{p,R}(\alpha) \rVert^2 > 0$이다. $x_1$, $x_2$, $\cos\alpha$, $\sin\alpha$의 거듭제곱의 곱에 실수를 곱해 유한 개 더한 식을 $Q(x, \alpha)$라 하고, $k$가 $0$ 이상인 정수일 때
$$
H(x, \alpha) = Q(x, \alpha)\,s(x, \alpha)^{-k}\,\tilde{\varphi}(\alpha)
$$
꼴인 함수 $H : B(p, R) \times [-\pi, \pi] \to \mathbb{R}$ 전체의 모임을 $\mathcal{H}$라 하자. $\mathcal{H}$의 함수는 연속이다. $\alpha$를 고정하고 $x_j$로 미분하면 $\partial_j s(x, \alpha) = 2(x_j - (\tilde{c}_{p,R}(\alpha))_j)$이므로
$$
\begin{aligned}
\partial_j H &= \bigl((\partial_j Q)\,s - k\,Q\,\partial_j s\bigr) \\
&\qquad \cdot s^{-(k+1)}\,\tilde{\varphi}
\end{aligned}
$$
이고, 이것도 $\mathcal{H}$의 함수이다. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (1)과 (2)에 의해, $\mathcal{H}$의 함수 $H$마다 $x$에서의 값이 $\int_{-\pi}^{\pi}H(x, \alpha)\,d\alpha$인 함수는 연속이고 그 $j$번째 편도함수는 $\int_{-\pi}^{\pi}\partial_j H(x, \alpha)\,d\alpha$이다. 그래서 $m$에 대한 귀납으로 이런 함수는 모두 $0$ 이상인 모든 정수 $m$에서 $m$번 연속미분가능하다.

$u_0$은 $H_0(x, \alpha) = \frac{1}{2\pi}(R^2 - \lVert x - p \rVert^2)\,s(x, \alpha)^{-1}\tilde{\varphi}(\alpha)$에 대한 이런 함수이다. 따라서 $u_0$은 모든 $m$에서 $m$번 연속미분가능하고, 원판의 푸아송 핵의 (6)에 의해 $\alpha$마다 $\partial_1\partial_1H_0 + \partial_2\partial_2H_0 = 0$이므로
$$
\begin{aligned}
&\partial_1\partial_1u_0(x) + \partial_2\partial_2u_0(x) \\
&= \int_{-\pi}^{\pi}(\partial_1\partial_1H_0 + \partial_2\partial_2H_0)(x, \alpha)\,d\alpha \\
&= 0
\end{aligned}
$$
이다. 곧 $u_0$은 $B(p, R)$ 위의 조화함수이다.

**(3)의 어림은 $u_0$에서 성립한다.** $\delta$, $\omega$, $B$가 (3)과 같고 $0 \le r < 1$이며 $\theta$가 실수라 하자. $\alpha$에서의 값이 $\mathfrak{p}_r(\theta - \alpha)\tilde{\varphi}(\alpha)$인 함수는 연속이고 $2\pi$-주기이므로 [[integral-of-periodic-function|주기함수의 적분]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi}\mathfrak{p}_r(\theta - \alpha)\tilde{\varphi}(\alpha)\,d\alpha \\
&\quad = \int_{-\pi}^{\pi}\mathfrak{p}_r(t)\tilde{\varphi}(\theta - t)\,dt
\end{aligned}
$$
이다. 원판의 푸아송 핵의 (3)에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi}\mathfrak{p}_r = 1$이므로
$$
\begin{aligned}
&u_0(p_1 + rR\cos\theta,\ p_2 + rR\sin\theta) \\
&\quad - \tilde{\varphi}(\theta) \\
&= \frac{1}{2\pi}\int_{-\pi}^{\pi}\mathfrak{p}_r(t) \\
&\qquad \cdot \bigl(\tilde{\varphi}(\theta - t) - \tilde{\varphi}(\theta)\bigr)\,dt
\end{aligned}
$$
이다. 피적분함수의 절댓값은 $|t| \le \delta$이면 $\omega\,\mathfrak{p}_r(t)$ 이하이고, $\delta \le |t| \le \pi$이면 원판의 푸아송 핵의 (4)에 의해 $2B(1 - r^2)(\sin\delta)^{-2}$ 이하이다. 그래서 $[-\pi, \pi]$의 모든 $t$에서 두 수의 합 이하이고, 적분하면([[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 (5)) 원하는 어림을 얻는다.

$\varepsilon > 0$이 주어졌다고 하자. $\tilde{\varphi}$는 연속인 $2\pi$-주기함수이므로 주기함수의 (6)과 (7)에 의해 $B$가 있고, $|s - t| \le \delta$이면 $|\tilde{\varphi}(s) - \tilde{\varphi}(t)| \le \varepsilon/2$인 $0 < \delta \le \pi/2$가 있다. $1 - r^2 \le 2(1 - r)$이므로 $r$이 $1$에 충분히 가까우면 둘째 항은 $\varepsilon/2$보다 작다.

**2와 3의 증명.** $B(p, R)$에서 $u = u_0$, $S$에서 $u = \varphi$로 $u : C(p, R) \to \mathbb{R}$를 정한다. $B(p, R)$에서 $u$는 조화이다. $S$의 점 $y_0$에서 연속임을 보이면 $u$는 $C(p, R)$에서 연속이고 디리클레 문제의 해이다.

$\varepsilon > 0$이라 하자. 앞에서 보인 것에 의해 $r_0$이 있어, $r_0 \le r < 1$이면 모든 $\theta$에서 $u(p_1 + rR\cos\theta, p_2 + rR\sin\theta)$와 $\tilde{\varphi}(\theta)$의 차는 $\varepsilon/2$보다 작다. $\varphi$는 $y_0$에서 연속이므로 양수 $\eta$가 있어 $\lVert y - y_0 \rVert < \eta$인 $S$의 점 $y$에서 $|\varphi(y) - \varphi(y_0)| < \varepsilon/2$이다. $x \in C(p, R)$이고 $\lVert x - y_0 \rVert$가 $\eta/2$, $R/2$, $(1 - r_0)R$보다 모두 작다고 하자. $\lVert x - p \rVert \ge R - \lVert x - y_0 \rVert > 0$이므로
$$
\sigma(x) = p + \frac{R}{\lVert x - p \rVert}(x - p)
$$
는 $S$의 점이고 $\lVert \sigma(x) - x \rVert = R - \lVert x - p \rVert \le \lVert x - y_0 \rVert$이다. 따라서 $\lVert \sigma(x) - y_0 \rVert \le 2\lVert x - y_0 \rVert < \eta$이고 $|\varphi(\sigma(x)) - \varphi(y_0)| < \varepsilon/2$이다. $x \in S$이면 $\sigma(x) = x$이므로 $|u(x) - \varphi(y_0)| < \varepsilon/2$이다. $x \in B(p, R)$이면 $r = \lVert x - p \rVert/R \ge 1 - \lVert x - y_0 \rVert/R > r_0$이고, $\sigma(x) = \tilde{c}_{p,R}(\theta)$인 $\theta$를 잡으면 $x = (p_1 + rR\cos\theta, p_2 + rR\sin\theta)$이므로 $|u(x) - \varphi(\sigma(x))| < \varepsilon/2$이다. 두 경우 모두 $|u(x) - u(y_0)| < \varepsilon$이다.

해가 많아야 하나라는 것은 콤팩트 집합의 최대 원리의 (4)이다. 이로써 (2)가 증명되었고, 해는 $B(p, R)$에서 $u_0$이므로 (3)도 증명되었다.

**4의 증명.** (i) $v$는 경계값이 $v|_S$인 디리클레 문제의 해이므로 (2)의 유일성에 의해 (2)의 식의 함수와 같다.

(ii) $q \in U$이면 $C(q, \rho) \subseteq U$인 양수 $\rho$가 있고, (i)과 앞에서 보인 것에 의해 $v$는 $B(q, \rho)$에서 모든 $m$에서 $m$번 연속미분가능하다. 편도함수의 존재와 연속은 점의 둘레에서 정해지므로 $U$에서도 그렇다. $j \in \{1, 2\}$라 하자. $v$와 $\partial_i v$는 두 번 연속미분가능하므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)를 두 번 써서
$$
\begin{aligned}
\partial_i\partial_i\partial_j v &= \partial_i\partial_j\partial_i v \\
&= \partial_j\partial_i\partial_i v
\end{aligned}
$$
이다. $i = 1, 2$에서 더하면 $\partial_1\partial_1(\partial_jv) + \partial_2\partial_2(\partial_jv) = \partial_j(\partial_1\partial_1v + \partial_2\partial_2v) = 0$이다.

**5의 증명.** 콤팩트 집합의 최대 원리의 (3)의 (i)에 의해 $S$의 점 $a$, $b$가 있어 $C(p, R)$에서 $\varphi(a) \le u \le \varphi(b)$이다.

**6의 증명.** 첫 식은 (2)의 둘째 식에서 $r = 0$으로 둔 것이다. $y = \tilde{c}_{p,R}(\alpha)$로 두면 원판의 푸아송 핵의 (6)에 의해 핵의 $x = p$에서의 편도함수는 $2(y_1 - p_1)/R^2 = 2(\cos\alpha)/R$와 $2(y_2 - p_2)/R^2 = 2(\sin\alpha)/R$이다. 앞에서 보인 대로 적분 기호 아래에서 미분하면 둘째 식과 셋째 식을 얻는다. $|\varphi| \le B$이면 두 피적분함수의 절댓값은 $B$ 이하이므로 $|\partial_ju(p)| \le \frac{1}{\pi R} \cdot 2\pi B = 2B/R$이다.
:::

## 예시와 반례

:::example[경계값이 일차함수인 해와 적분값]
단위원에서 $\varphi(y) = y_1$이라 하면 $\tilde{\varphi}(\alpha) = \cos\alpha$입니다. $x$에서의 값이 $x_1$인 함수는 닫힌 원판에서 연속이고 안에서 조화이며 경계값이 $\varphi$이므로, 유일성에 의해 이것이 해입니다. 이 해를 (2)의 둘째 식에 넣으면 $0 \le r < 1$에서
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi}\mathfrak{p}_r(\theta - \alpha)\cos\alpha\,d\alpha \\
&\quad = r\cos\theta
\end{aligned}
$$
입니다. (6)의 둘째 식은 $\partial_1u(p) = \frac{1}{\pi}\int_{-\pi}^{\pi}(\cos\alpha)^2\,d\alpha = 1$이 되어 맞습니다.
:::

:::example[경계에서 미분할 수 없는 경계값]
단위원에서 $\varphi(y) = |y_1|$이라 합니다. 원의 점 $(0, 1)$ 둘레에서 $\tilde{\varphi}(\alpha) = |\cos\alpha|$는 $\alpha = \pi/2$에서 미분가능하지 않습니다. 그래도 (2)에 의해 해 $u$가 있고, 안에서는 (4)의 (ii)에 의해 몇 번이든 연속미분가능합니다. 중심의 값은
$$
u(0, 0) = \frac{1}{2\pi}\int_{-\pi}^{\pi}|\cos\alpha|\,d\alpha = \frac{2}{\pi}
$$
이고, (5)에 의해 $0 \le u \le 1$입니다.
:::

:::counterexample[원의 한 점을 빼고 경계값이 0 인 핵]
$p = (0, 0)$, $R = 1$, $y = (1, 0)$이라 하고 $x$가 닫힌 단위 원판에서 $y$를 뺀 집합의 점일 때 $h(x) = (1 - \lVert x \rVert^2)/\lVert x - y \rVert^2$이라 합니다. $h$는 연속이고 안에서 조화이며, 원의 점 가운데 $y$가 아닌 곳에서는 모두 $0$입니다. 그러나 안에서는 양수여서 상수함수 $0$과 다릅니다. $x = (s, 0)$에서의 값이 $(1 + s)/(1 - s)$이므로 $h$는 $y$에서 연속이 되도록 값을 정할 수 없습니다. 경계의 한 점에서만 연속이 깨져도 (2)의 유일성을 쓸 수 없습니다.
:::

## 확인 질문

:::check[φ̃ 가 유한 개의 점에서 불연속이고 유계일 때, 푸아송 적분의 식은 쓸 수 있는가?]
그런 $\tilde{\varphi}$도 리만 적분가능하므로 적분의 값은 정해집니다. 그러나 이 항목의 정리는 연속인 $\varphi$에 대한 것이므로 그대로 인용할 수 없습니다. 경계의 점에서 연속인 $u : C(p, R) \to \mathbb{R}$는 경계값도 연속이어야 하므로, $\varphi$가 불연속이면 이 항목의 뜻의 해는 없습니다.
:::

:::check[해 u 의 중심에서의 값이 경계값의 최댓값과 같으면 u 는 어떤 함수인가?]
상수함수입니다. 최댓값을 $\beta$라 하면 (6)의 첫 식에서 $\beta - \tilde{\varphi}$의 한 주기의 적분이 $0$입니다. $\beta - \tilde{\varphi}$는 연속이고 $0$ 이상이므로, 어느 한 점에서 양수라면 그 둘레에서도 양수여서 적분이 양수가 됩니다. 따라서 $\varphi$는 값이 $\beta$인 상수함수이고, 유일성에 의해 $u$도 그렇습니다.
:::
