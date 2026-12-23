---
title: 반평면의 유계인 조화함수
title_en: Bounded Harmonic Functions on the Half-Plane
aliases: [반평면의 최대 원리, 반평면의 디리클레 문제의 유일성, 반평면의 푸아송 핵의 반군 성질, maximum principle in the half-plane, uniqueness for the Dirichlet problem in the half-plane, semigroup property of the Poisson kernel]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35B50", "31A05"]
level: undergrad
summary: "닫힌 반평면에서 연속이고 안에서 조화이며 위로 유계인 함수는 경계인 직선 위의 값보다 커지지 않는다. 그래서 유계인 해는 경계값으로 정해지고 푸아송 적분과 같다. 유계라는 조건을 거리의 일차식으로 눌린다는 것으로 늦추면 해는 y 의 상수배만큼만 달라진다."
requires: [mean-value-property-of-harmonic-functions, poisson-kernel-of-the-half-plane, norm-in-inner-product-space, converse-of-mean-value-property, liouville-theorem-for-harmonic-functions, harmonic-function-in-rn, maximum-principle-on-a-compact-set, fourier-series-and-dirichlet-problem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem on the Half Space 소절, 유일성에 관한 비고 (laplace.tex:2299–2309)와 그다음 정리와 증명 (2311–2428)"
    checked: original
    note: "해에 c 곱하기 xₙ 을 더한 것도 해이므로 해가 하나가 아니며, 유계인 해는 하나뿐이고 푸아송 적분이라고 증명 없이 적는다. n = 2 인 경우가 (2)이다. (3)은 유계가 아닌 해 가운데 거리의 일차식으로 눌리는 것이 비고의 u + cxₙ 꼴뿐이라는 진술이다. 비고 다음의 정리는 경계값이 무한대에서 0 으로 갈 때 무한대에서 0 으로 가는 해가 푸아송 적분 하나뿐이라는 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2절의 Exercises 7.2.5, 7.2.7 a) (p.176), 7.3절의 Exercises 7.3.6, 7.3.9 (p.187)"
    checked: original
    note: "Exercise 7.2.5 는 직선 위에서 0 인 서로 다른 두 조화함수를 찾아 해가 하나가 아님을 보이라는 것이고, 반례 '유계가 아닌 해'가 그런 함수이다. Exercise 7.3.6 은 두 해의 차가 유계이면 같다는 것으로 (2)의 유일성에 해당한다. Exercise 7.2.7 a)는 반평면에서 양수이고 직선 위에서 0 인 조화함수를 찾으라는 것이고, Exercise 7.3.9 는 그런 함수가 z 의 허수부분의 양수배뿐이라는 것이다. (3)은 양수라는 조건 대신 일차식으로 눌린다는 조건에서 같은 꼴을 얻는다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절 The Dirichlet problem for the Laplace equation in the upper half plane, Proposition 1.4 와 증명의 끝 (pp.23, 26); 1.7절 Herglotz representation, Theorem 1.7 의 증명의 Step I (p.31)"
    checked: original
    note: "Proposition 1.4 는 유계인 해가 푸아송 적분 하나뿐이라는 것이고, 유일성은 반사 원리로 평면 전체에 넓힌 함수에 리우빌 정리를 써서 보인다. (3)의 증명이 같은 길이다. 이 항목의 (2)는 (1)의 최대 원리로 보인다. Step I 은 유계인 해의 높이 ε 에서의 값을 푸아송 적분하면 높이 y + ε 에서의 값이 된다는 것으로, (4)는 그 함수가 핵인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], 핵 $\mathfrak{q}_y$와 푸아송 적분은 [[poisson-kernel-of-the-half-plane|반평면의 푸아송 핵]], $\mathbb{R}^2$의 [[norm-in-inner-product-space|노름]]은 $\lVert(x, y)\rVert = \sqrt{x^2 + y^2}$이다. $G = \{(x, y) \in \mathbb{R}^2 : y > 0\}$, $E = \{(x, y) \in \mathbb{R}^2 : y \ge 0\}$라 하자.

1. (반평면의 최대 원리) $u : E \to \mathbb{R}$가 연속이고 $G$에서 조화이며 $\beta$가 실수라 하자.
   - (i) $u$가 $E$에서 위로 유계이고 모든 실수 $x$에서 $u(x, 0) \le \beta$이면, $E$에서 $u \le \beta$이다.
   - (ii) $u$가 $E$에서 아래로 유계이고 모든 실수 $x$에서 $u(x, 0) \ge \beta$이면, $E$에서 $u \ge \beta$이다.
2. (유계인 해의 유일성과 표현) $f : \mathbb{R} \to \mathbb{R}$가 연속이고 유계이면, $E$에서 연속이고 유계이며 $G$에서 조화이고 모든 실수 $x$에서 $u(x, 0) = f(x)$인 함수 $u : E \to \mathbb{R}$는 $f$의 푸아송 적분 하나뿐이다. 따라서 $E$에서 연속이고 유계이며 $G$에서 조화인 모든 함수 $u$와 모든 $(x, y) \in G$에서
   $$
   \begin{aligned}
   &u(x, y) \\
   &\ = \int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)\,u(s, 0)\,ds
   \end{aligned}
   $$
   이다.
3. (일차식으로 눌린 해)
   - (i) $w : E \to \mathbb{R}$가 연속이고 $G$에서 조화이며 모든 실수 $x$에서 $w(x, 0) = 0$이라 하자. 실수 $A \ge 0$이 있어 $E$의 모든 점 $p$에서 $|w(p)| \le A(1 + \lVert p \rVert)$이면, 실수 $c$가 있어 $E$의 모든 점에서 $w(x, y) = cy$이다.
   - (ii) $f : \mathbb{R} \to \mathbb{R}$가 연속이고 유계이며 $u$가 $f$의 푸아송 적분이라 하자. $E$에서 연속이고 $G$에서 조화이며 모든 실수 $x$에서 $v(x, 0) = f(x)$이고, 어떤 $A \ge 0$에 대하여 $E$의 모든 점 $p$에서 $|v(p)| \le A(1 + \lVert p \rVert)$인 함수 $v : E \to \mathbb{R}$는 정확히, 실수 $c$에 대한 함수 $u(x, y) + cy$이다.
4. (핵을 두 번 쓰기) $y$, $t$가 양수이고 $x$가 실수이면
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)\,\mathfrak{q}_t(s)\,ds \\
   &\quad = \mathfrak{q}_{y+t}(x)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $G = \{(x, y) \in \mathbb{R}^2 : y > 0\}$ and $E = \{(x, y) \in \mathbb{R}^2 : y \ge 0\}$.

1. (Maximum principle) Let $u : E \to \mathbb{R}$ be continuous and harmonic in $G$, and let $\beta$ be real. (i) If $u$ is bounded above on $E$ and $u(x, 0) \le \beta$ for all $x$, then $u \le \beta$ on $E$. (ii) If $u$ is bounded below on $E$ and $u(x, 0) \ge \beta$ for all $x$, then $u \ge \beta$ on $E$.
2. (Bounded solutions) If $f : \mathbb{R} \to \mathbb{R}$ is continuous and bounded, its Poisson integral is the only bounded continuous function $u : E \to \mathbb{R}$ that is harmonic in $G$ and satisfies $u(x, 0) = f(x)$. Hence every bounded continuous function $u$ on $E$ that is harmonic in $G$ satisfies $u(x, y) = \int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)u(s, 0)\,ds$ for $y > 0$.
3. (Linear growth) (i) Let $w : E \to \mathbb{R}$ be continuous, harmonic in $G$, zero on $y = 0$, with $|w(p)| \le A(1 + \lVert p \rVert)$ on $E$ for some $A \ge 0$. Then $w(x, y) = cy$ for some real $c$. (ii) Let $f$ be continuous and bounded with Poisson integral $u$. The continuous functions $v$ on $E$ that are harmonic in $G$, equal $f$ on $y = 0$ and satisfy $|v(p)| \le A(1 + \lVert p \rVert)$ for some $A \ge 0$ are exactly the functions $u(x, y) + cy$ with $c$ real.
4. (Applying the kernel twice) For $y, t > 0$ and real $x$, $\int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)\mathfrak{q}_t(s)\,ds = \mathfrak{q}_{y+t}(x)$.
:::

## 직관

콤팩트 집합에서는 경계값이 해를 정합니다. 반평면은 유계가 아니어서 사정이 다릅니다. $u(x, y) = y$는 직선 위에서 $0$인데 안에서는 $0$이 아닙니다. 경계인 직선에서 보이지 않는 무언가가 멀리서 들어온 셈입니다. 유계라는 조건은 멀리서 들어오는 것을 막습니다.

막는 방법은 조금씩 커지는 조화함수를 빼는 것입니다. $\ln\lVert(x, y + 1)\rVert$은 점 $(0, -1)$에서 잰 거리의 로그이고, 그 점이 $E$의 바깥에 있으므로 $G$에서 조화입니다. $E$에서는 $0$ 이상이고 멀리 가면 한없이 커집니다. $u$에서 이것의 $\varepsilon$배를 빼면 충분히 먼 곳에서는 음수가 되므로, 최대 원리를 콤팩트한 반원판에서 쓸 수 있습니다. 끝으로 $\varepsilon$을 $0$으로 보냅니다. 위로 유계라는 가정은 먼 곳에서 음수가 된다는 데에 쓰입니다.

해가 유계라는 조건을 조금 늦추면 무엇이 더 나올까요? 직선 위에서 $0$인 함수는 부호를 바꾸어 아래쪽으로 접어 넘기면 평면 전체의 조화함수가 됩니다. 평면 전체의 조화함수 가운데 거리의 일차식보다 빨리 커지지 않는 것은 일차함수뿐이고, 그 가운데 직선 위에서 $0$인 것은 $y$의 상수배입니다. 그래서 해의 불확실함은 수 하나 $c$입니다.

(4)는 (2)를 핵 자신에 쓴 것입니다. 높이 $t$에서 본 값을 경계값으로 삼아 다시 $y$만큼 올라가면, 처음부터 $y + t$만큼 올라간 것과 같습니다.

## 증명

:::idea
(1)은 $u - \beta - \varepsilon\ln\lVert(x, y + 1)\rVert$에 콤팩트한 반원판의 최대 원리를 쓰고 반지름을 키운 뒤 $\varepsilon$을 줄입니다. (2)는 두 해의 차에 (1)을 씁니다. (3)은 반사와 리우빌 정리입니다.
:::

:::hint
$E$에서 $\lVert(x, y + 1)\rVert \ge 1$입니다. $\lVert(x, y + 1)\rVert \le R$이고 $y \ge 0$인 점 전체는 콤팩트합니다.
:::

:::hint
(3)에서는 [[converse-of-mean-value-property|평균값 성질의 역]]의 (5)로 $w$를 평면 전체에 넓히고 [[liouville-theorem-for-harmonic-functions|조화함수의 리우빌 정리]]의 (2)를 쓰세요.
:::

:::proof
**1의 증명.** (i) $E$에서 $u \le M$인 실수 $M$을 잡자. $M \ge \beta$라 해도 된다. $\varepsilon > 0$이라 하고 $E$의 점에서
$$
\begin{aligned}
v(x, y) &= u(x, y) - \beta \\
&\quad - \varepsilon\ln\lVert(x, y + 1)\rVert
\end{aligned}
$$
라 하자. $y \ge 0$이면 $\lVert(x, y + 1)\rVert \ge y + 1 \ge 1$이므로 $v$는 $E$에서 정해지고 연속이며, 빼는 항은 $0$ 이상이다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)와 (3)에 의해 $\ln\lVert(x, y + 1)\rVert$은 점 $(0, -1)$을 뺀 평면에서 조화이므로 $v$는 $G$에서 조화이다.

$R > 1$이고 $\varepsilon\ln R \ge M - \beta$인 실수 $R$를 잡고
$$
\begin{aligned}
K_R &= \{(x, y) : y \ge 0, \\
&\qquad \lVert(x, y + 1)\rVert \le R\}
\end{aligned}
$$
라 하자. $K_R$는 닫혀 있고 유계이므로 콤팩트이고, $(0, 0) \in K_R$이다. $y > 0$이고 $\lVert(x, y + 1)\rVert < R$인 점은 $K_R$의 내부의 점이므로, [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (1)에 의해 $\partial K_R$의 점에서는 $y = 0$이거나 $\lVert(x, y + 1)\rVert = R$이다. $y = 0$이면 $v(x, 0) \le u(x, 0) - \beta \le 0$이고, $\lVert(x, y + 1)\rVert = R$이면 $v(x, y) \le M - \beta - \varepsilon\ln R \le 0$이다. $\operatorname{Int} K_R \subseteq G$이므로($y = 0$인 점의 어느 근방에도 $y < 0$인 점이 있다) $v$는 $\operatorname{Int} K_R$에서 조화이고, 콤팩트 집합의 최대 원리의 (3)의 (i)에 의해 $K_R$에서 $v \le 0$이다.

$E$의 점 $(x, y)$를 고정하자. $R$를 $\lVert(x, y + 1)\rVert$ 이상으로 잡으면 $(x, y) \in K_R$이므로 $v(x, y) \le 0$, 곧
$$
u(x, y) \le \beta + \varepsilon\ln\lVert(x, y + 1)\rVert
$$
이다. 이것이 모든 $\varepsilon > 0$에서 성립하므로 $u(x, y) \le \beta$이다.

(ii) $-u$와 $-\beta$에 (i)을 쓴다.

**2의 증명.** 반평면의 푸아송 핵의 (4)와 (5)에 의해 $f$의 푸아송 적분은 조건을 모두 만족한다. $u$, $\tilde{u}$가 조건을 만족하면 $u - \tilde{u}$는 $E$에서 연속이고 유계이며 $G$에서 조화이고 $y = 0$에서 $0$이다. $\beta = 0$으로 (1)의 (i), (ii)를 쓰면 $u - \tilde{u} = 0$이다. 둘째 문장은 $f(s) = u(s, 0)$으로 둔 것이다. 이 $f$는 연속이고 유계이다.

**3의 증명.** (i) 평균값 성질의 역의 (5)에서 $G$ 자리에 $\mathbb{R}^2$을 두면, $y \ge 0$에서 $\tilde{w}(x, y) = w(x, y)$, $y < 0$에서 $\tilde{w}(x, y) = -w(x, -y)$로 정한 $\tilde{w}$는 $\mathbb{R}^2$ 위의 조화함수이다. $\lVert(x, -y)\rVert = \lVert(x, y)\rVert$이므로 $\mathbb{R}^2$의 모든 점 $p$에서 $|\tilde{w}(p)| \le A(1 + \lVert p \rVert)$이다. 조화함수의 리우빌 정리의 (2)에서 $m = 1$로 두고, [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 정의에서 $\operatorname{hc}_1(x, y) = x$, $\operatorname{hs}_1(x, y) = y$인 것을 쓰면 실수 $\alpha$, $a_1$, $b_1$이 있어 $\tilde{w}(x, y) = \alpha + a_1x + b_1y$이다. 모든 $x$에서 $\alpha + a_1x = \tilde{w}(x, 0) = 0$이므로 $\alpha = a_1 = 0$이다. $c = b_1$로 둔다.

(ii) $|f| \le B$이면 $E$에서 $|u| \le B$이다(반평면의 푸아송 핵의 (5)). $v$가 조건을 만족하면 $w = v - u$는 $y = 0$에서 $0$이고 $|w(p)| \le (A + B)(1 + \lVert p \rVert)$이므로 (i)에 의해 $w = cy$ 꼴이다. 거꾸로 $c$가 실수이면 $u(x, y) + cy$는 $E$에서 연속이고 $G$에서 조화이며 $y = 0$에서 $f(x)$이고, 그 절댓값은 $B + |c|\lVert(x, y)\rVert$ 이하이다.

**4의 증명.** $t > 0$을 고정하고 $E$에서 $u(x, y) = \mathfrak{q}_{y+t}(x)$라 하자. 반평면의 푸아송 핵의 (3)에 의해 $\mathfrak{q}_{y+t}(x)$는 $y > -t$인 점 전체의 열린집합에서 $(x, y)$의 조화함수이다. 따라서 $u$는 $E$에서 연속이고 $G$에서 조화이다. 그 항목의 (1)에 의해 $0 < u(x, y) \le 1/(\pi(y + t)) \le 1/(\pi t)$이므로 $u$는 유계이다. $u(s, 0) = \mathfrak{q}_t(s)$이므로 (2)의 표현이 구하는 등식이다.
:::

## 예시와 반례

:::example[f(s) = cos(ks)인 경우]
$k$가 실수이고 $f(s) = \cos(ks)$라 합니다. $u(x, y) = \exp(-|k|y)\cos(kx)$는 $E$에서 연속이고 유계이며, $\partial_1\partial_1 u = -k^2u$이고 $\partial_2\partial_2 u = k^2u$이므로 조화입니다. $u(x, 0) = f(x)$이므로 (2)에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty}\mathfrak{q}_y(x - s)\cos(ks)\,ds \\
&\quad = \exp(-|k|y)\cos(kx)
\end{aligned}
$$
입니다. 적분을 직접 셈하지 않고 값을 얻었습니다. $\exp(ky)\cos(kx)$도 $k > 0$일 때 조화이고 경계값이 같지만 유계가 아니므로 이 적분의 값이 아닙니다.
:::

:::example[f(s) = 1/(1 + s²)인 경우]
$f = \pi\,\mathfrak{q}_1$이므로 (4)에서 $t = 1$로 두면
$$
u(x, y) = \pi\,\mathfrak{q}_{1+y}(x) = \frac{1 + y}{x^2 + (1 + y)^2}
$$
입니다. $x = 0$이면 $1/(1 + y)$이고, $y = 0$이면 $1/(1 + x^2)$입니다.
:::

:::counterexample[유계가 아닌 해]
$f = 0$이면 $u = 0$과 $u(x, y) = y$는 모두 $E$에서 연속이고 $G$에서 조화이며 $y = 0$에서 $0$입니다. 둘째 함수는 위로 유계가 아니므로 (1)의 (i)과 (2)에 어긋나지 않습니다. 아래로는 유계이고, (1)의 (ii)대로 $u \ge 0$입니다.
:::

:::counterexample[거리의 제곱으로 커지는 해]
$w(x, y) = xy$는 $E$에서 연속이고 $G$에서 조화이며 $y = 0$에서 $0$입니다. $|w(p)| \le \frac{1}{2}\lVert p \rVert^2$이지만 $y$의 상수배가 아닙니다. (3)에서 $1 + \lVert p \rVert$를 $(1 + \lVert p \rVert)^2$으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[E 에서 연속이고 G 에서 조화인 u 가 위로 유계이기만 하면 (2)의 표현이 성립하는가?]
성립하지 않을 수 있습니다. $u(x, y) = -y$는 위로 유계이고 $y = 0$에서 $0$이므로 오른쪽의 적분은 $0$이지만 $u(x, 1) = -1$입니다. 위로만 유계이면 (1)의 (i)만 쓸 수 있습니다.
:::

:::check[(1)의 증명에서 ln‖(x, y + 1)‖ 대신 ln‖(x, y)‖를 빼면 무엇이 잘못되는가?]
$\ln\lVert(x, y)\rVert$은 $E$의 점인 원점에서 정해지지 않고, 원점에 가까운 곳에서 한없이 작아집니다. 그래서 $\varepsilon$배를 빼면 원점 가까이에서 한없이 커지고, $y = 0$인 점에서 $v \le 0$이라는 것도 깨집니다. 중심을 $(0, -1)$로 옮기면 $E$에서 거리가 $1$ 이상이므로 로그가 $0$ 이상입니다.
:::
