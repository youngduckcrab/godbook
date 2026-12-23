---
title: 정칙함수의 국소 꼴
title_en: Local Form of a Holomorphic Function
aliases: [국소적으로 거듭제곱인 정칙함수, 정칙함수의 국소 표준형, local normal form]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "f − f(p) 가 p 에서 중복도 m 인 영점을 가지면, p 의 작은 근방에서 f = f(p) + ζᵐ 이 되는 단사인 정칙함수 ζ 가 있다. 그래서 f(p) 와 다르고 가까운 값마다 그 근방의 서로 다른 점 m 개에서 정확히 나오고, m = 1 인 것은 f 가 p 가까이에서 단사인 것과 같다."
requires: [injective-holomorphic-function, biholomorphic-function, holomorphic-functions-preserve-angles, open-mapping-theorem, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, holomorphic-derivatives-and-cauchy-estimates, cauchy-theorem-for-star-shaped-sets, primitive-and-path-integral, complex-exponential-is-onto, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-exponential-function, nth-roots-of-complex-numbers, complex-derivative, complex-derivative-rules, continuity-of-complex-operations, subspace-topology, topology-examples, power-of-a-complex-number, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-real-number, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.1절 Zeros of holomorphic functions, Theorem 5.1.3 과 그 증명 (p.123); 5.6절, Lemma 5.6.1 앞의 문단 (p.146), Exercise 5.6.4 (p.147); 2.3.1 소절 The function zⁿ (pp.39–40)"
    checked: original
    note: "(1)은 출처 Theorem 5.1.3(p.123)의 꼴을 f − f(p) 에 쓴 것이다. 출처는 영점의 중복도가 k 이면 f(z) = (g(z))ᵏ, g(p) = 0, g′(p) ≠ 0 인 정칙함수 g 가 p 의 근방에 있다고 진술하고, 바로 뒤에 g 가 국소적으로 쌍정칙인 변수 바꾸기라고 적는다. 증명은 (z − p)ᵏ 을 떼어 낸 함수의 k 제곱근을 원판에서 잡는 것이고 이 항목도 같다. 출처는 제곱근의 존재를 단일연결에서 인용하고, 이 항목은 원판 위의 원시함수로 만든다. 출처 p.146 의 문단은 정칙함수가 국소적으로 z^k 와 같아서 단사이려면 k = 1 이어야 한다고 적는다. (3)이 그 내용이다. (2)의 개수는 Exercise 5.6.4(p.147: 모든 값의 원상이 서로 다른 k 개의 점이면 f′ 이 0 이 되지 않는다)와 거꾸로 짝이 된다. 2.3.1 소절은 zⁿ 이 0 이 아닌 값을 n 번 갖고 원점에서 각을 n 배로 한다고 설명하는데, 예시 '거듭제곱 자신'과 확인 질문 'p 에서 나가는 반직선 사이의 각은 f 에 의해 어떻게 바뀌는가?'의 내용과 겹친다."
  - ref: isabelle-hol-complex-analysis
    loc: "Conformal_Mappings.thy: holomorphic_factor_order_of_zero_strong, 510–517행"
    checked: original
    note: "f(w) − f(ξ) = ((w − ξ)g(w))ⁿ 이고 g 가 0 이 되지 않는다는 꼴의 형식화한 진술이다. ζ(w) = (w − ξ)g(w) 로 읽으면 (1)의 등식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이고, 영점의 분류의 (나)와 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 복소수의 거듭제곱은 [[power-of-a-complex-number]], 절댓값은 [[modulus-of-complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합, $f : G \to \mathbb{C}$는 정칙함수, $p \in G$이고, $f - f(p)$의 영점 $p$에서 (나)가 성립한다고 하자. 그 중복도를 $m$이라 한다. $G$가 [[zero-derivative-on-a-region|영역]]이고 $f$가 상수함수가 아니면 [[identity-theorem|일치 정리]]의 (4)에 의해 이 가정은 모든 $p \in G$에서 성립한다.

1. (**국소 꼴**) $\varepsilon$이 양의 실수이면 $p \in V \subseteq B(p, \varepsilon)$이고 $V \subseteq G$인 열린집합 $V$, 양의 실수 $s$, 단사인 정칙함수 $\zeta : V \to \mathbb{C}$가 있어 $\zeta(p) = 0$, $\zeta(V) = B(0, s)$이고 $V$의 모든 $z$에서
   $$
   f(z) = f(p) + \zeta(z)^m
   $$
   이다.
2. (**$m$개의 점**) $V$, $s$, $\zeta$가 (1)의 것이면 $f(V) = B(f(p), s^m)$이다. $0 < |w - f(p)| < s^m$인 모든 복소수 $w$에 대하여 $f(z) = w$인 $z \in V$는 정확히 $m$개이고 그 모든 점에서 $f'(z) \ne 0$이다. $f(z) = f(p)$인 $z \in V$는 $p$ 하나이다.
3. (**$m = 1$인 경우**) 다음 셋은 서로 같다. (가) $m = 1$이다. (나) $f'(p) \ne 0$이다. (다) $B(p, r) \subseteq G$이고 $f$가 $B(p, r)$ 위에서 단사인 양의 실수 $r$이 있다.
:::

:::english
Holomorphic functions and derivatives are those of the entry on the complex derivative, and alternative (나) of the classification of zeros and multiplicities are those of the entry on zeros of holomorphic functions. Powers of complex numbers, the modulus and the operations of the field $\mathbb{C}$ are those of their entries. Open balls $B(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in metric spaces, taken in $(\mathbb{C}, d)$.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $f : G \to \mathbb{C}$ is a holomorphic function, $p \in G$, and we suppose that alternative (나) holds at the zero $p$ of $f - f(p)$. Its multiplicity is denoted $m$. If $G$ is a region and $f$ is not a constant function, then by (4) of the identity theorem this hypothesis holds at every $p \in G$.

1. (**Local form**) If $\varepsilon$ is a positive real number, there are an open set $V$ with $p \in V \subseteq B(p, \varepsilon)$ and $V \subseteq G$, a positive real number $s$, and an injective holomorphic function $\zeta : V \to \mathbb{C}$ such that $\zeta(p) = 0$, $\zeta(V) = B(0, s)$, and for every $z$ in $V$
   $$
   f(z) = f(p) + \zeta(z)^m.
   $$
2. (**The $m$ points**) If $V$, $s$, $\zeta$ are as in (1), then $f(V) = B(f(p), s^m)$. For every complex number $w$ with $0 < |w - f(p)| < s^m$ there are exactly $m$ points $z \in V$ with $f(z) = w$, and $f'(z) \ne 0$ at all of them. The only $z \in V$ with $f(z) = f(p)$ is $p$.
3. (**The case $m = 1$**) The following three are equivalent. (가) $m = 1$. (나) $f'(p) \ne 0$. (다) There is a positive real number $r$ with $B(p, r) \subseteq G$ such that $f$ is injective on $B(p, r)$.
:::

## 직관

상수가 아닌 정칙함수를 한 점 가까이에서 보면, 알맞은 좌표에서 $z^m$과 같은 모양입니다. 좌표를 바꾸는 함수가 $\zeta$이고, 그것은 단사인 정칙함수이므로 [[biholomorphic-function|쌍정칙 함수]]로 $V$를 원판 $B(0, s)$로 옮깁니다. 그 원판에서 보면 $f$는 점 $\xi$를 $f(p) + \xi^m$으로 보내는 함수입니다.

그래서 [[open-mapping-theorem|열린 사상 정리]]가 중복도로 세던 개수를 서로 다른 점의 개수로 읽을 수 있습니다. $w$가 $f(p)$가 아니면 $w - f(p)$의 $m$제곱근은 서로 다른 $m$개이고, 그 하나하나가 $V$의 점 하나에 대응됩니다.

$m = 1$이면 $f$ 자신이 좌표가 됩니다. $m \ge 2$이면 $f$는 $p$의 어느 근방에서도 단사가 아닙니다.

## 증명

:::idea
$f(z) - f(p) = (z - p)^m g(z)$에서 $g$의 $m$제곱근 $u$를 $p$를 중심으로 하는 원판에서 만들고 $\zeta(z) = (z - p) u(z)$로 둔다. $\zeta'(p) = u(p) \ne 0$이므로 $\zeta$는 $p$ 가까이에서 단사이다. 그 상에 드는 원판 $B(0, s)$의 역상으로 $V$를 줄인다.
:::

:::hint
$g$가 원판에서 $0$이 되지 않으면 $g'/g$의 원시함수 $L$로 $g = \exp \circ L$ 꼴을 만든다. $u(z) = \exp(L(z)/m)$이다.
:::

:::proof
**(1)** (나)에 의해 정칙함수 $g : G \to \mathbb{C}$가 있어 $g(p) \ne 0$이고 모든 $z \in G$에서 $f(z) - f(p) = (z - p)^m g(z)$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 $R > 0$이 있어 $D = B(p, R) \subseteq G$이고 $D$ 위에서 $g$는 $0$이 아니다.

$g'$은 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 정칙함수이고, 복소 미분의 법칙의 (3)의 (iv)에 의해 $g'/g$는 $D$ 위의 정칙함수이다. [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $D$ 위에 $g'/g$의 복소 원시함수 $L_0$이 있다. [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(c) = g(p)$인 복소수 $c$가 있다. $L(z) = L_0(z) - L_0(p) + c$로 두면 $L' = g'/g$이고 $\exp(L(p)) = g(p)$이다. $k(z) = g(z)\exp(-L(z))$의 도함수는 곱의 법칙과 연쇄법칙, [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해
$$
\bigl(g'(z) - g(z) L'(z)\bigr) \exp(-L(z)) = 0
$$
이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (2)에 의해 $D$ 위에서 $k(z) = k(p) = 1$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $D$의 모든 $z$에서 $g(z) = \exp(L(z))$이다.

$u(z) = \exp(L(z)/m)$, $\zeta_0(z) = (z - p) u(z)$로 정한 두 함수 $D \to \mathbb{C}$는 정칙함수이다. 같은 항목의 (3)에 의해 $u(z)^m = \exp(L(z)) = g(z)$이고 (2)에 의해 $u(p) \ne 0$이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)에 의해 $D$의 모든 $z$에서
$$
\begin{aligned}
\zeta_0(z)^m &= (z - p)^m g(z) \\
&= f(z) - f(p)
\end{aligned}
$$
이다. $\zeta_0(p) = 0$이고 곱의 법칙에 의해 $\zeta_0'(p) = u(p) \ne 0$이다.

[[injective-holomorphic-function|단사인 정칙함수]]의 (3)에 의해, $r \le \varepsilon$이고 $B(p, r) \subseteq D$이며 $\zeta_0$이 $B(p, r)$ 위에서 단사인 $r > 0$이 있다. 같은 항목의 (2)의 (i)에 의해 $\zeta_0(B(p, r))$은 열린집합이고 $0$을 품으므로 $B(0, s) \subseteq \zeta_0(B(p, r))$인 $s > 0$이 있다. $V = \{z \in B(p, r) : |\zeta_0(z)| < s\}$로 두고 $\zeta = \zeta_0|_V$라 하자. $\zeta_0$은 연속이므로 $V$는 $B(p, r)$의 부분공간 위상에서 열려 있고, $B(p, r)$가 열린집합이므로 $V$는 열린집합이다([[subspace-topology|부분공간 위상]]의 (3)의 (ii), [[topology-examples|위상의 예]]의 (4)). $\zeta$는 단사인 정칙함수이고 $p \in V$이며, $B(0, s) \subseteq \zeta_0(B(p, r))$이므로 $\zeta(V) = B(0, s)$이다.

**(2)** $z \in V$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $|f(z) - f(p)| = |\zeta(z)|^m < s^m$이다. $w$가 $|w - f(p)| < s^m$인 복소수라 하자. $\zeta : V \to B(0, s)$가 전단사이므로, $f(z) = w$인 $z \in V$ 전체의 집합은 $\zeta$에 의해 $\xi^m = w - f(p)$인 $\xi \in B(0, s)$ 전체의 집합과 일대일로 대응된다. $\xi^m = w - f(p)$이면 $|\xi|^m = |w - f(p)| < s^m$이므로 $|\xi| < s$이다($s \le |\xi|$이면 $s^m \le |\xi|^m$이다). 따라서 그런 $\xi$는 $w - f(p)$의 $m$제곱근 전체이다. $w \ne f(p)$이면 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (1)에 의해 정확히 $m$개이고, $w = f(p)$이면 같은 항목의 (2)에 의해 $0$ 하나이며 $\zeta(p) = 0$이므로 대응되는 점은 $p$이다. 어느 경우에나 하나는 있으므로 $f(V) = B(f(p), s^m)$이다.

$z \in V$이고 $f(z) \ne f(p)$이면 $\zeta(z) \ne 0$이다. $f'(z) = m\,\zeta(z)^{m-1}\zeta'(z)$이고 [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 $\zeta'(z) \ne 0$이므로 $f'(z) \ne 0$이다.

**(3)** (나)이면 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 (가)이고, (가)이면 같은 항목의 (3)의 (ii)에 의해 $f - f(p)$의 $p$에서의 미분계수 $f'(p)$는 $0$이 아니다. (나)와 (다)가 같다는 것은 단사인 정칙함수의 (3)이다.
:::

## 예시와 반례

:::example[삼차 다항식의 두 점]
$f(z) = z^3 - 3z$와 $p = 1$을 봅시다. $f(1) = -2$이고
$$
f(z) + 2 = (z - 1)^2 (z + 2)
$$
이므로 $m = 2$입니다. $B(1, 3)$ 위에서 $z + 2$는 실수부가 양수이므로 $0$이 아닙니다. (1)의 증명에서처럼 그 위에 $u(z)^2 = z + 2$인 정칙함수 $u$가 있어 $\zeta(z) = (z - 1)u(z)$를 $1$의 작은 근방으로 제한한 것이 (1)의 함수입니다. $-2$에 가깝고 $-2$가 아닌 값 $w$는 $1$ 가까이의 서로 다른 두 점에서 나옵니다. $f(z) = w$의 셋째 근은 $-2$ 가까이에 있습니다. 실제로 $f(-2) = -2$이고, $f'(-2) = 9 \ne 0$이므로 $-2$에서는 중복도가 $1$입니다.
:::

:::example[거듭제곱 자신]
$f(z) = z^m$이고 $p = 0$이면 $\zeta(z) = z$, $V = B(0, s)$로 둘 수 있습니다. $a \ne 0$인 점에서는 $f'(a) = m a^{m-1} \ne 0$이므로 중복도가 $1$입니다. $z^m$은 $0$에서만 $m$이 크고 다른 점에서는 가까이에서 단사입니다.
:::

:::counterexample[실함수의 세제곱]
실함수 $x^3$은 $0$에서 미분계수와 이계 미분계수가 $0$이지만 단사입니다. 실수 $y \ne 0$의 세제곱근 가운데 실수는 하나뿐이기 때문입니다. 복소수로 넓힌 $z^3$은 $0$에서 $m = 3$이고, $0$이 아닌 값마다 서로 다른 세 점에서 나옵니다. (2)와 (3)의 (다)는 실함수에서는 성립하지 않습니다.
:::

:::counterexample[상수함수]
$f$가 $G$ 위의 상수함수이면 $f - f(p)$는 영함수이고 모든 점에서 (나)가 성립하지 않습니다. $f(z) = f(p)$인 점은 $p$의 어느 근방에도 무한히 많으므로 어떤 자연수 $m$으로도 (1)의 꼴이 되지 않습니다.
:::

## 확인 질문

:::check[같은 f 와 p 에서 (1)의 ζ 는 하나뿐인가?]
$m \ge 2$이면 하나가 아닙니다. $u^m = 1$인 복소수 $u$를 곱한 $u\zeta$도 단사인 정칙함수이고 $(u\zeta)^m = \zeta^m$이며 상은 여전히 $B(0, s)$입니다. $m = 1$이면 $\zeta(z) = f(z) - f(p)$로 정해집니다. 다만 $V$와 $s$는 더 작게 잡을 수 있습니다.
:::

:::check[p 에서 나가는 반직선 사이의 각은 f 에 의해 어떻게 바뀌는가?]
$f(z) = z^m$, $p = 0$이면 $0 < t$에서 $f(t\exp(i\theta)) = t^m \exp(im\theta)$이므로 편각이 $m$배가 됩니다. 방향이 $1$과 $\exp(i\theta)$인 두 반직선은 방향이 $1$과 $\exp(im\theta)$인 두 반직선으로 갑니다. [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 (2)에 의해 $\zeta$는 각을 보존하므로, 일반적인 $f$에서도 $p$에서 나가는 방향의 편각은 상수만큼 도는 것을 빼면 $m$배가 됩니다. $m \ge 2$이면 그대로가 아닌 각이 있고, 예컨대 $\theta = \pi/m$인 각은 $\pi$가 됩니다.
:::
