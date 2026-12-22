---
title: 매개변수에 대해 정칙인 적분
title_en: Integrals Depending Holomorphically on a Parameter
aliases: [매개변수에 대한 정칙성, 적분으로 정한 정칙함수, "holomorphic parameter integral", "holomorphic functions via integrals"]
kind: theorem
field: complex-analysis
msc: ["30E20", "30A99"]
level: undergrad
summary: "닫힌구간 [a, b] 와 복소평면의 열린집합 G 위에서 두 변수에 대해 연속인 함수 h(t, s) 가 t 마다 s 에 대해 정칙이면, t 로 적분한 H(s) 도 G 에서 정칙이다. 같은 길이의 조각으로 만든 유한 합이 H 로 국소적으로 고르게 수렴한다는 것을 콤팩트성으로 보이고 바이어슈트라스 정리를 쓴다. H 의 도함수는 h 를 s 로 미분해 적분한 것과 같다."
requires: [interval, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, metric-space-examples, continuous-map, open-set-in-metric-space, complex-derivative, integral-of-complex-valued-function, complex-finite-sum, locally-uniform-convergence, weierstrass-convergence-theorem, continuity-of-complex-operations, closed-interval-is-compact, product-of-compact-spaces, max-metric-and-product-topology, metric-subspace-topology, continuous-on-compact-is-uniformly-continuous, properties-of-integral-of-complex-valued-function, complex-derivative-rules, compact-subsets-of-complex-plane, archimedean-property, holomorphic-derivatives-and-cauchy-estimates, convergence-of-complex-sequences, uniformly-continuous-map, compact-space, compact-metric-space-sequences, open-ball, continuity-in-metric-spaces, complex-power-of-a-positive-real, continuity-of-complex-exponential, calculus-of-complex-powers, fundamental-theorem-for-complex-valued-functions]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.4.1 소절 Holomorphic functions via integrals, Lemma 3.4.1 과 두 증명(Proof A, Proof B), pp.81–82, Corollary 3.4.2, p.82, Exercise 3.4.3 과 3.4.4, p.83; 9.2절 Runge's theorem, Lemma 9.2.1 의 증명, pp.209–210; B.2.3 소절 Differentiation under the integral, Theorem B.2.3 과 Example B.2.4, pp.276–277"
    checked: original
    note: "출처 Lemma 3.4.1 은 구간이 [0, 1] 이고 변수의 차례가 (z, t) 인 것 말고는 (1)과 같은 진술이고, Exercise 3.4.3 은 일반 구간 [a, b] 에서 |g(z, t)| ≤ M 을 더 가정하고 정칙성과 |f(z)| ≤ M(b − a) 를 함께 묻는다. 증명은 다르다. 출처의 Proof A 는 푸비니 정리로 적분의 순서를 바꾸어 모레라 정리를 쓰고, Proof B 는 적분 안에서 편미분해 코시–리만 방정식을 쓴다. 이 항목은 유한 합이 국소적으로 고르게 수렴한다는 것과 바이어슈트라스 정리를 쓴다. 매개변수를 갖는 적분의 유한 합이 콤팩트 집합 위에서 고르게 수렴한다는 (2)의 논법은, 출처 Lemma 9.2.1 의 증명(pp.209–210)이 코시 적분에 대해 K × [0, 1] 위의 고른 연속으로 하는 것과 같은 길이다. 출처 Lemma 3.4.1 은 도함수의 식을 진술하지 않는다. (3)과 닮은 것은 실수 변수에 대한 Theorem B.2.3(라이프니츠의 적분 법칙)이고, 그 정리는 편도함수가 두 변수에 대해 연속이라고 가정한다. 예시 '$[1, 2]$ 위의 $t^{s-1}$'의 피적분함수는 출처 Example B.2.4(p.277)에서 y 로 미분하는 x^y 와 같은 종류이다. 확인 질문 '$1/(t - s)$의 적분은 어디에서 정칙입니까?'의 함수는 출처 Exercise 3.4.4(p.83)의 ∫_{−1}^{1} g(t)/(t − z)dt 에서 g 를 상수 1 로, 구간을 [0, 1] 로 둔 것이다."
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, Theorem 9.1.1 (Leibniz integral rule), pp.65–66"
    checked: original
    note: "출처 Theorem 9.1.1 은 실함수 f : [a, b] × [c, d] → ℝ 와 그 y 에 대한 편도함수가 연속이면 적분 안에서 미분할 수 있다고 진술한다. (3)은 복소 매개변수의 판이다. (3)에서는 도함수가 t 에 대해 연속이라는 것을 가정하지 않고 코시 부등식으로 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
닫힌구간 $[a, b]$는 [[interval]]의 것이고, 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, $\mathbb{R} \times \mathbb{C}$에는 이 둘로 만든 [[metric-space-examples|최대 거리]]를, 그 부분집합에는 부분공간 거리를 준다. 곧 두 점 $(t, s)$와 $(t', s')$ 사이의 거리는 $|t - t'|$와 $|s - s'|$ 가운데 크거나 같은 쪽이다. 연속은 이 거리의 거리위상에 대한 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이고, 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 복소수의 유한 합은 [[complex-finite-sum]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다.

$a < b$인 실수 $a$, $b$와 $(\mathbb{C}, d)$의 열린집합 $G$, 함수 $h : [a, b] \times G \to \mathbb{C}$가 다음을 만족한다고 하자.

- $h$는 연속이다.
- $[a, b]$의 모든 $t$에서, $s$에서의 값이 $h(t, s)$인 함수 $h_t : G \to \mathbb{C}$는 정칙함수이다.

그러면 다음이 성립한다.

1. (**정칙**) $G$의 모든 $s$에서 $t$에서의 값이 $h(t, s)$인 함수 $[a, b] \to \mathbb{C}$는 연속이고 따라서 적분가능하며,
   $$
   H(s) = \int_a^b h(t, s)\,dt
   $$
   로 정한 함수 $H : G \to \mathbb{C}$는 정칙함수이다.
2. (**유한 합의 국소적으로 고른 수렴**) 자연수 $n$에 대하여
   $$
   \begin{aligned}
   H_n(s) &= \frac{b - a}{n} \sum_{k=1}^{n} h(t_{n,k}, s), \\
   t_{n,k} &= a + \frac{k(b - a)}{n}
   \end{aligned}
   $$
   로 정한 함수 $H_n : G \to \mathbb{C}$는 정칙함수이고, 사상의 열 $(H_n)$은 $H$로 국소적으로 고르게 수렴한다.
3. (**적분 안의 미분**) $G$의 모든 $s$에서 $t$에서의 값이 $h_t'(s)$인 함수 $[a, b] \to \mathbb{C}$는 연속이고
   $$
   H'(s) = \int_a^b h_t'(s)\,dt
   $$
   이다.
:::

:::english
The closed interval $[a, b]$ is that of the entry on intervals; complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, and the absolute value that of the entry on the modulus. $\mathbb{R}$ is given the standard metric and $\mathbb{C}$ the metric of the entry on the complex plane as a metric space, $\mathbb{R} \times \mathbb{C}$ is given the max metric made from these two, and its subsets the subspace metric. That is, the distance between two points $(t, s)$ and $(t', s')$ is the larger of $|t - t'|$ and $|s - s'|$. Continuity is that of the entry on continuous maps between topological spaces, for the metric topologies of these metrics. Open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$; holomorphic functions and derivatives are those of the entry on the complex derivative, integrals of complex-valued functions those of the entry on the integral of a complex-valued function, finite sums of complex numbers those of the entry on complex finite sums, and locally uniform convergence that of the entry on locally uniform convergence.

Suppose that real numbers $a$, $b$ with $a < b$, an open set $G$ of $(\mathbb{C}, d)$ and a function $h : [a, b] \times G \to \mathbb{C}$ satisfy the following.

- $h$ is continuous.
- For every $t$ in $[a, b]$, the function $h_t : G \to \mathbb{C}$ whose value at $s$ is $h(t, s)$ is holomorphic.

Then the following hold.

1. (Holomorphy) For every $s$ in $G$ the function $[a, b] \to \mathbb{C}$ whose value at $t$ is $h(t, s)$ is continuous, hence integrable, and the function $H : G \to \mathbb{C}$ defined by
   $$
   H(s) = \int_a^b h(t, s)\,dt
   $$
   is holomorphic.
2. (Locally uniform convergence of the finite sums) For a natural number $n$, the function $H_n : G \to \mathbb{C}$ defined by
   $$
   \begin{aligned}
   H_n(s) &= \frac{b - a}{n} \sum_{k=1}^{n} h(t_{n,k}, s), \\
   t_{n,k} &= a + \frac{k(b - a)}{n}
   \end{aligned}
   $$
   is holomorphic, and the sequence of maps $(H_n)$ converges locally uniformly to $H$.
3. (Differentiation under the integral) For every $s$ in $G$ the function $[a, b] \to \mathbb{C}$ whose value at $t$ is $h_t'(s)$ is continuous, and
   $$
   H'(s) = \int_a^b h_t'(s)\,dt .
   $$
:::

## 직관

정칙함수를 유한 개 더하면 정칙함수입니다. 적분은 $t$마다 하나씩 있는 정칙함수 $h_t$를 모두 "더한" 것이므로 결과도 정칙이리라고 기대할 수 있습니다. 이 정리는 그 기대가 $h$의 연속성만 더하면 맞다는 것을 말합니다.

유한 합에서 적분으로 넘어가는 다리는 $H_n$입니다. $[a, b]$를 $n$등분해 조각의 오른쪽 끝점 $t_{n,k}$에서 $h$의 값을 읽고 조각의 길이를 곱해 더한 것이 $H_n$이고, 이것은 정칙함수의 유한 합이라 정칙입니다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]에 의해 $H_n$이 $H$로 국소적으로 고르게 수렴하기만 하면 $H$도 정칙입니다.

가정이 쓰이는 곳은 이렇습니다. $h$가 두 변수에 대해 연속이라는 것은 콤팩트한 $[a, b] \times K$ 위에서 고르게 연속이라는 결론을 얻는 데 씁니다. 그래서 $t$를 얼마나 촘촘히 나누면 되는지가 $K$의 점 $s$에 따르지 않습니다. $h_t$가 정칙이라는 것은 $H_n$이 정칙이라는 데와, (3)에서 $h_t - h_{t'}$에 코시 부등식을 쓰는 데 들어갑니다.

$[0, \infty)$ 위의 연속함수 $f$에 대한 [[truncated-laplace-transform|잘린 라플라스 변환]] $\int_0^T f(t)\exp(-zt)\,dt$가 정함수라는 것은 이 정리의 한 경우입니다. 그 항목은 $f$가 연속이 아니어도 되는 대신 피적분함수가 $f(t)\exp(-zt)$ 꼴일 때만 다룹니다.

## 증명

:::idea
$[a, b] \times K$ 위의 고른 연속으로, $K$의 모든 점 $s$에서 함께 통하는 등분의 촘촘함을 얻는다. 그러면 $H_n$이 $K$ 위에서 $H$로 고르게 수렴하고 바이어슈트라스 정리가 (1)과 (2)를 준다. (3)에서는 $h_t'(s)$가 $t$에 대해 연속이라는 것을 코시 부등식으로 얻은 뒤, $H_n'(s)$의 극한을 두 가지로 계산한다.
:::

:::hint
$|H(s) - H_n(s)|$를 조각마다 나누어 어림해 보자. 조각 위에서 $h(t, s)$와 $h(t_{n,k}, s)$의 차가 작아야 한다.
:::

:::hint
$C(p, r) \subseteq G$이면 $[a, b] \times C(p, r)$는 콤팩트이다. 그 위에서 연속함수 $h$는 고르게 연속이다.
:::

:::hint
(3)에서는 $h_t - h_{t'}$이 원판 위에서 작으면 그 중심에서의 미분계수도 작다는 것을 쓴다.
:::

:::proof
$L = b - a$로 둔다. $0 < L$이다.

**1단계: $s$를 고정한 함수의 연속.** $s \in G$이면 $(t, s)$와 $(t', s)$ 사이의 거리는 $|t - t'|$이다. $h$가 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해, $[a, b]$의 점 $t'$과 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어 $|t - t'| < \delta$인 $[a, b]$의 모든 $t$에서 $|h(t, s) - h(t', s)| < \varepsilon$이다. 따라서 $t$에서의 값이 $h(t, s)$인 함수는 연속이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 적분가능하다. $H$가 정해진다.

**2단계: 콤팩트 집합 위에서 $s$에 따르지 않는 $\delta$.** 다음을 보인다.

(가) $K \subseteq G$가 $\mathbb{C}$의 콤팩트 부분집합이고 $\varepsilon > 0$이면 $\delta > 0$이 있어, $|t - t'| < \delta$인 $[a, b]$의 모든 $t$, $t'$과 $K$의 모든 $s$에서 $|h(t, s) - h(t', s)| < \varepsilon$이다.

[[closed-interval-is-compact|닫힌구간이 콤팩트라는 정리]]의 (1)에 의해 $[a, b]$는 $\mathbb{R}$의 콤팩트 부분집합이다. [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (4)에 의해 $E = [a, b] \times K$는 곱위상을 준 $\mathbb{R} \times \mathbb{C}$의 콤팩트 부분집합이고, [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 이 곱위상은 최대 거리의 거리위상이다. [[metric-subspace-topology]]의 (1)에 의해 $E$의 부분공간 위상은 부분공간 거리의 거리위상이므로, $E$는 콤팩트 거리공간이다. $h$가 연속이므로 제한 $h|_E$도 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 연속이다(같은 $\delta$를 쓴다). [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상에 관한 정리]]의 (1)에 의해 $h|_E$는 고르게 연속이다. 곧 $\delta > 0$이 있어 거리가 $\delta$보다 작은 $E$의 두 점에서 $h$의 값의 차의 절댓값이 $\varepsilon$보다 작다. $s \in K$이면 $(t, s)$와 $(t', s)$ 사이의 거리는 $|t - t'|$이므로 (가)가 성립한다.

**3단계: 유한 합과 적분의 차.** 다음을 보인다.

(나) $u : [a, b] \to \mathbb{C}$가 연속이고, $\varepsilon > 0$, $\delta > 0$이며, $|t - t'| < \delta$인 $[a, b]$의 모든 $t$, $t'$에서 $|u(t) - u(t')| \le \varepsilon$이라 하자. 자연수 $n$이 $L/n < \delta$를 만족하면
$$
\Bigl| \int_a^b u - \frac{L}{n} \sum_{k=1}^{n} u(t_{n,k}) \Bigr| \le \varepsilon L
$$
이다.

$t_{n,0} = a$로 두면 $t_{n,n} = b$이고 $t_{n,k} - t_{n,k-1} = L/n$이다. $1 \le k \le n$이라 하고 $I_k = \int_{t_{n,k-1}}^{t_{n,k}} u$로 둔다. $[t_{n,k-1}, t_{n,k}]$의 모든 $t$에서 $|t - t_{n,k}| \le L/n < \delta$이므로 $|u(t) - u(t_{n,k})| \le \varepsilon$이다. 값이 $u(t_{n,k})$인 상수함수의 적분은 $u(t_{n,k})L/n$이므로([[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (5)), [[properties-of-integral-of-complex-valued-function|적분의 성질]]의 (1)과 (4)에 의해
$$
\Bigl| I_k - \frac{L}{n} u(t_{n,k}) \Bigr| \le \varepsilon \cdot \frac{L}{n}
$$
이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (4)의 (iii)에 의해 $2 \le m \le n$에서 $\int_a^{t_{n,m}} u = \int_a^{t_{n,m-1}} u + I_m$이므로, $m$에 대한 귀납법으로 $\int_a^{t_{n,m}} u = \sum_{k=1}^{m} I_k$이고, $m = n$이면 $\int_a^b u = \sum_{k=1}^{n} I_k$이다. 따라서 [[complex-finite-sum|복소수의 유한 합]]의 (4)와 (7)에 의해 (나)의 왼쪽은 $n$개의 $\varepsilon L/n$의 합 이하, 곧 $\varepsilon L$ 이하이다.

**4단계: (1)과 (2).** $n$을 자연수라 하자. $t_{n,k} \in [a, b]$이므로 $h_{t_{n,k}}$는 정칙함수이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 항의 개수에 대한 귀납법에 의해 $H_n$은 정칙함수이고 다음이 성립한다.

(다) 모든 $s \in G$에서 $\displaystyle H_n'(s) = \frac{L}{n} \sum_{k=1}^{n} h_{t_{n,k}}'(s)$이다.

$p \in G$라 하자. $G$가 열린집합이므로 $B(p, 2r) \subseteq G$인 실수 $r > 0$이 있고, 이때 $B(p, r) \subseteq C(p, r) \subseteq G$이다. $C(p, r)$는 $\mathbb{C}$의 콤팩트 부분집합이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)). $\varepsilon > 0$이라 하고 $K = C(p, r)$와 $\varepsilon$에 대한 (가)의 $\delta$를 잡는다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 자연수 $N$이 있어 $n \ge N$이면 $1/n < \delta/L$, 곧 $L/n < \delta$이다. $n \ge N$이고 $s \in C(p, r)$이면, $u(t) = h(t, s)$에 (나)를 써서
$$
|H(s) - H_n(s)| \le \varepsilon L
$$
을 얻는다. $N$은 $s$에 따르지 않고 $\varepsilon$은 임의의 양수이므로 $(H_n)$은 $B(p, r)$ 위에서 $H$로 고르게 수렴한다. $p$가 $G$의 임의의 점이었으므로 $(H_n)$은 $H$로 국소적으로 고르게 수렴한다. 이것이 (2)이다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $H$는 정칙함수이다. 이것이 (1)이다.

**5단계: (3).** $p \in G$라 하고 4단계의 $r$을 다시 잡는다. $u(t) = h_t'(p)$로 정한 $u : [a, b] \to \mathbb{C}$를 생각한다. $\varepsilon > 0$이라 하고, $K = C(p, r)$와 $r\varepsilon$에 대한 (가)의 $\delta$를 잡는다. $|t - t'| < \delta$이면 $h_t - h_{t'}$은 정칙함수이고 $B(p, r)$ 위에서 절댓값이 $r\varepsilon$ 이하이므로, [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)를 $n = 1$로 써서
$$
\begin{aligned}
|u(t) - u(t')| &= |(h_t - h_{t'})'(p)| \\
&\le \frac{r\varepsilon}{r} = \varepsilon
\end{aligned}
$$
을 얻는다. $\varepsilon$이 임의의 양수이므로 $u$는 연속이다. 또 $L/n < \delta$인 모든 자연수 $n$에서 (나)와 (다)에 의해
$$
\Bigl| \int_a^b u - H_n'(p) \Bigr| \le \varepsilon L
$$
이다. 이 조건은 어느 번호부터 모든 $n$에서 성립하므로, 복소수열 $(H_n'(p))$는 $\int_a^b u$로 수렴한다. 한편 (2)와 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $(H_n'(p))$는 $H'(p)$로 수렴한다. 극한은 하나뿐이므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)) $H'(p) = \int_a^b h_t'(p)\,dt$이다.
$\blacksquare$
:::

## 예시와 반례

:::example[$[1, 2]$ 위의 $t^{s-1}$]
$G = \mathbb{C}$, $[a, b] = [1, 2]$이고 $h(t, s) = t^{s-1} = \exp((s - 1)\ln t)$라 합시다([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]). $\ln t$와 $s - 1$은 $(t, s)$의 연속함수이므로 그 곱과 [[continuity-of-complex-exponential|복소 지수함수]]를 거친 $h$도 연속이고, $t$를 고정하면 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)에 의해 $h_t$는 정함수이며 $h_t'(s) = (\ln t)\,t^{s-1}$입니다. 따라서 $H(s) = \int_1^2 t^{s-1}\,dt$는 정함수입니다.

같은 항목의 (3)에서 $s$ 자리에 $1 - s$를 넣으면 모든 복소수 $s$에서
$$
s\,H(s) = 2^s - 1
$$
입니다. 그래서 $s \ne 0$이면 $H(s) = (2^s - 1)/s$입니다. $s = 0$에서는 이 몫을 쓸 수 없지만 $H(0) = \int_1^2 t^{-1}\,dt = \ln 2$입니다. $H$는 $(2^s - 1)/s$의 $0$에서의 구멍을 메운 정함수입니다. (3)에 의해
$$
\begin{aligned}
H'(0) &= \int_1^2 \frac{\ln t}{t}\,dt \\
&= \frac{(\ln 2)^2}{2}
\end{aligned}
$$
입니다. 마지막 등식은 $(\ln t)^2/2$의 도함수가 $(\ln t)/t$이기 때문입니다([[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)).
:::

:::counterexample[$t$마다 정칙이라는 가정을 뺀 두 함수]
$G = \mathbb{C}$, $[a, b] = [0, 1]$로 둡시다. $h(t, s) = \overline{s}$는 연속이고 $H(s) = \overline{s}$입니다. 켤레를 취하는 함수는 어느 점에서도 복소 미분가능하지 않으므로 $H$는 정칙함수가 아닙니다. 실제로 $z \ne z_0$에서 차분몫 $\overline{(z - z_0)}/(z - z_0)$은 $z - z_0$이 $0$이 아닌 실수이면 $1$, $0$이 아닌 실수의 $i$배이면 $-1$이어서 $z_0$에서 극한이 없습니다.

한편 $h(t, s) = (2t - 1)\overline{s}$이면 $t = 1/2$ 말고는 $h_t$가 정칙함수가 아니지만, $\int_0^1 (2t - 1)\,dt = 0$이므로 $H$는 값이 $0$인 상수함수, 곧 정함수입니다. 그러니 $h_t$가 정칙이라는 가정은 $H$가 정칙이기 위해 꼭 있어야 하는 조건은 아니고, 빼면 결론이 깨질 수 있는 조건입니다.
:::

## 확인 질문

:::check[$1/(t - s)$의 적분은 어디에서 정칙입니까?]
$G = \mathbb{C} - \iota([0, 1])$로 두고 $G$의 $s$에서 $H(s) = \int_0^1 \dfrac{1}{t - s}\,dt$로 정합시다. $H$는 $G$에서 정칙입니까? 그렇다면 $H'(s)$를 적분 기호 없이 쓰십시오.

**답.** 정칙입니다. $\iota([0, 1])$은 콤팩트이고 따라서 닫힌집합이므로 $G$는 열린집합입니다. $[0, 1] \times G$에서 $t - s$는 연속이고 $0$이 되지 않으므로 $h(t, s) = 1/(t - s)$는 연속이고, $t$마다 $s$에 대해 정칙이며 $h_t'(s) = 1/(t - s)^2$입니다. (1)에 의해 $H$는 정칙함수입니다. (3)에 의해 $H'(s) = \int_0^1 (t - s)^{-2}\,dt$이고, $t$에 대한 $-1/(t - s)$의 도함수가 $1/(t - s)^2$이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
H'(s) &= -\frac{1}{1 - s} - \frac{1}{s} \\
&= \frac{1}{s(s - 1)}
\end{aligned}
$$
입니다.
:::

:::check[예시의 $H_n$은 $\mathbb{C}$ 전체에서 고르게 수렴합니까?]
위의 예시 $h(t, s) = t^{s-1}$에서 $(H_n)$은 $\mathbb{C}$ 위에서 $H$로 고르게 수렴합니까?

**답.** 아닙니다. $x \ge 4n$인 실수 $x$를 $s$ 자리에 넣어 봅시다. $H_n(x)$는 양수의 합이고 그 가운데 $k = n$의 항이 $2^{x-1}$이므로 $H_n(x) \ge 2^{x-1}/n$입니다. 한편 $H(x) = (2^x - 1)/x < 2^x/x \le 2^x/(4n)$입니다. 그래서
$$
\begin{aligned}
H_n(x) - H(x) &\ge \frac{2^x}{2n} - \frac{2^x}{4n} \\
&= \frac{2^x}{4n}
\end{aligned}
$$
이고, $n$을 고정하고 $x$를 키우면 오른쪽은 얼마든지 커집니다. 증명에서 $\delta$를 콤팩트 집합 $K$마다 따로 잡은 것이 이 때문입니다. 정칙성은 점의 가까이에서만 따지면 되므로 국소적으로 고른 수렴으로 충분합니다.
:::
