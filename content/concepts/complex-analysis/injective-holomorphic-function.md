---
title: 단사인 정칙함수
title_en: Injective Holomorphic Functions
aliases: [단사인 정칙함수의 도함수, 정칙함수의 역함수, injective holomorphic function]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 단사인 정칙함수 f 는 도함수가 어디서도 0 이 아니고, 상 f(G) 는 열린집합이며, 역함수도 정칙함수이고 f(z) 에서의 미분계수가 1/f′(z) 이다. 거꾸로 한 점에서 f′ 이 0 이 아니면 그 점을 중심으로 하는 어떤 열린 공 위에서 f 는 단사이다. 증명은 값 w 를 얻는 점을 중복도로 세는 것이다."
requires: [open-mapping-theorem, number-of-zeros-in-a-disk, zeros-of-holomorphic-functions, zero-derivative-on-a-region, holomorphic-derivatives-and-cauchy-estimates, complex-derivative, complex-derivative-rules, continuity-of-complex-operations, composition-of-continuous-maps, complex-plane-as-metric-space, open-set-in-metric-space, inverse-function, bijective-iff-inverse-is-a-function, injective-surjective-bijective, finite-sum-of-reals, complex-triangle-inequality, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-is-onto, derivative-of-complex-exponential, definition-of-pi, derivative, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.6절 Inverses of holomorphic functions, Exercise 5.6.1, Lemma 5.6.1 과 그 증명, Theorem 5.6.3 과 그 증명, Exercise 5.6.2 (pp.145–147); 5.5절, Exercise 5.5.1 (p.145); 2.2.3 소절 Inverse function theorem and automorphisms, Theorem 2.2.8 과 그 뒤의 문단 (p.36), Exercise 2.2.16 (p.37)"
    checked: original
    note: "(1)은 출처 Lemma 5.6.1(p.146)과 같은 진술이고 증명도 같은 길이다. 출처는 f′(p) = 0 이면 p 를 뺀 작은 원판에서 f′ 이 0 이 아니고 f(z) − f(p) 가 p 에서 중복도 2 이상의 영점을 가지므로, 가까운 값 w 에서 f(z) − w 가 서로 다른 영점을 둘 이상 갖는다고 루셰 정리로 적는다. (2)는 출처 Theorem 5.6.3(p.147)과 같은 내용이다. 출처는 역함수를 국소적으로 적분으로 나타내어(Lemma 5.6.2) 정칙임을 얻고, 역함수 정리(Theorem 2.2.8)로도 얻을 수 있다고 적는다. Theorem 2.2.8(p.36)은 실함수의 역함수 정리(Theorem B.3.16)로 증명한다. 이 항목은 두 길을 쓰지 않는다. 출처 Exercise 5.6.1(p.146)은 실함수의 역함수 정리 없이 정칙함수의 역함수 정리를 세 단계(단순 영점에서 가까이의 단사, 상이 열려 있고 역함수가 연속, 차분몫)로 보이게 하고, (3)과 (2)의 증명은 그 세 단계와 같다. (4)는 Exercise 5.6.2(p.147)의 조건(f(z) − f(z₀) 의 영점의 개수를 주는 적분의 값)과 같은 발상이다. 반례 '실함수의 세제곱'은 출처 p.146 에 있는 예이고, 반례 '지수함수'는 Theorem 2.2.8 뒤의 문단(p.36)에 있는 예이다. Exercise 5.5.1(p.145)은 열린집합 사이의 전단사 정칙함수의 역함수가 연속임을 보이게 하는데, (2)의 증명의 한 단계이다. Exercise 2.2.16 의 a)(p.37)는 z² 이 ℂ − {0} 에서 도함수가 0 이 아니면서 2 대 1 임을 보이게 하는 문제로, 반례 '지수함수'와 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Differentiability and Holomorphicity 절, Proposition(inversederivative)과 그 증명, source/sec_diffholom.ptx:368–420"
    checked: original
    note: "출처는 전단사 f 가 g(w₀) 에서 미분가능하고 미분계수가 0 이 아니며 역함수 g 가 w₀ 에서 연속이면 g′(w₀) = 1/f′(g(w₀)) 임을 보인다. (2)의 증명에서 미분계수를 셈하는 부분은 출처와 같이 차분몫을 이어 메운 함수를 쓴다."
  - ref: isabelle-hol-complex-analysis
    loc: "Conformal_Mappings.thy: has_complex_derivative_locally_injective, 934–969행; holomorphic_injective_imp_regular, 990–1072행; holomorphic_has_inverse, 1092–1133행"
    checked: original
    note: "차례로 (3), (1), (2)에 해당하는 형식 증명이다. (1)에 해당하는 증명은 이 항목과 달리 f(w) − f(ξ) = ((w − ξ)g(w))ⁿ 꼴로 쓰는 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이고, 단사와 역함수는 [[injective-surjective-bijective|단사, 전사, 전단사]]와 [[inverse-function|역관계와 역함수]]의 것이다. $N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이다. $G$는 공집합이어도 되고 영역이 아니어도 된다. $f : G \to \mathbb{C}$가 단사이면 $f$를 $G$에서 $f(G)$로의 함수로 본 것은 전단사이고, 그 역함수를 $f^{-1} : f(G) \to G$로 쓴다.

1. (**도함수는 $0$이 아니다**) $f$가 단사이면 $G$의 모든 $z$에서 $f'(z) \ne 0$이다.
2. (**역함수**) $f$가 단사라 하자.
   - (i) $U \subseteq G$가 열린집합이면 $f(U)$는 열린집합이다. 특히 $f(G)$는 열린집합이다.
   - (ii) $f^{-1} : f(G) \to G$를 $f(G)$에서 $\mathbb{C}$로의 함수로 보면 정칙함수이고, $G$의 모든 $z$에서
     $$
     (f^{-1})'(f(z)) = \frac{1}{f'(z)}
     $$
     이다.
3. (**한 점 가까이에서**) $p \in G$라 하자. $f'(p) \ne 0$인 것은 정확히 $B(p, r) \subseteq G$이고 $f$가 $B(p, r)$ 위에서 단사인 양의 실수 $r$이 있을 때이다. 그런 $r$이 있으면 그보다 작은 모든 양의 실수도 같은 성질을 갖는다.
4. (**값마다 많아야 한 번**) $f$가 단사이고 $p \in G$이며 $r$이 $C(p, r) \subseteq G$인 양의 실수라 하자. $w$가 복소수일 때, $z$에서의 값이 $f(z) - w$인 정칙함수를 $f - w$로 쓰면 $N(f - w; p, r)$가 정해지고, 그 값은 $w \in f(B(p, r))$이면 $1$, $w \notin f(B(p, r))$이면 $0$이다.
:::

:::english
Holomorphic functions and the derivative $f'$ are those of the entry on the complex derivative, and injectivity and inverse functions are those of the entries on injections, surjections and bijections and on inverse relations and inverse functions. $N(f; a, r)$ is that of the entry on the number of zeros in a disk. Complex numbers, the operations of the field $\mathbb{C}$ and the modulus are those of their entries. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in metric spaces, taken in $(\mathbb{C}, d)$.

Below, $G$ is an open set of $(\mathbb{C}, d)$ and $f : G \to \mathbb{C}$ is a holomorphic function. $G$ may be empty and need not be a region. If $f : G \to \mathbb{C}$ is injective, then $f$, viewed as a function from $G$ to $f(G)$, is a bijection, and its inverse function is written $f^{-1} : f(G) \to G$.

1. (**The derivative is not zero**) If $f$ is injective, then $f'(z) \ne 0$ for every $z$ in $G$.
2. (**The inverse function**) Suppose $f$ is injective.
   - (i) If $U \subseteq G$ is an open set, then $f(U)$ is an open set. In particular, $f(G)$ is an open set.
   - (ii) $f^{-1} : f(G) \to G$, viewed as a function from $f(G)$ to $\mathbb{C}$, is a holomorphic function, and for every $z$ in $G$
     $$
     (f^{-1})'(f(z)) = \frac{1}{f'(z)}.
     $$
3. (**Near one point**) Let $p \in G$. Then $f'(p) \ne 0$ exactly when there is a positive real number $r$ with $B(p, r) \subseteq G$ such that $f$ is injective on $B(p, r)$. If such an $r$ exists, every smaller positive real number has the same property.
4. (**Each value at most once**) Suppose $f$ is injective, $p \in G$, and $r$ is a positive real number with $C(p, r) \subseteq G$. For a complex number $w$, write $f - w$ for the holomorphic function whose value at $z$ is $f(z) - w$. Then $N(f - w; p, r)$ is defined, and its value is $1$ if $w \in f(B(p, r))$ and $0$ if $w \notin f(B(p, r))$.
:::

## 직관

실함수 $x^3$은 단사이지만 $0$에서 미분계수가 $0$입니다. 정칙함수에서는 이런 일이 없습니다. $f'(p) = 0$이면 $f - f(p)$는 $p$에서 중복도가 $2$ 이상인 영점을 갖고, [[open-mapping-theorem|열린 사상 정리]]의 개수 세기에 의해 $f(p)$에 가까운 값 $w$도 $p$ 가까이에서 중복도로 세어 $2$번 이상 나옵니다. $p$를 뺀 가까운 점에서는 $f'$이 $0$이 아니므로 그 영점들은 겹친 하나가 아니라 서로 다른 점입니다. 그래서 $f$는 단사일 수 없습니다.

도함수가 $0$이 아니라는 것을 알고 나면 역함수는 어렵지 않습니다. 열린 사상 정리가 역함수의 연속을 주고, 역함수의 차분몫은 $f$의 차분몫의 역수이므로 극한이 $1/f'(p)$입니다. (1)이 필요한 곳은 이 역수를 취하는 자리입니다.

(1)의 역은 전체에서는 거짓입니다. 도함수가 어디서도 $0$이 아니어도 멀리 떨어진 두 점에서 값이 같을 수 있습니다. 참인 것은 (3)의 가까이에서의 역입니다.

## 증명

:::idea
단사이면 $f(p)$를 $p$에서만 얻으므로 열린 사상 정리의 명시적 꼴을 모든 작은 원에 쓸 수 있다. (1)은 $f'(p) = 0$이라 하고 가까운 값 $w$에서 $N(f - w; p, r)$를 두 가지로 세어 어긋남을 얻는다. (2)는 열린 사상 정리로 역함수의 연속을 얻고, [[complex-derivative|복소 미분]]의 카라테오도리 꼴로 미분계수를 셈한다. (3)은 중복도가 $1$인 경우의 열린 사상 정리이다.
:::

:::hint
$f(z) - f(p) = \varphi(z)(z - p)$로 쓰면, 단사이고 $f'(p) \ne 0$일 때 $\varphi$는 $0$이 되지 않는다.
:::

:::proof
$w$가 복소수이면 복소 미분의 (5)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $f - w$는 정칙함수이고 모든 $z \in G$에서 $(f - w)'(z) = f'(z)$이다.

**(1)** $f$가 단사이고 $f'(p) = 0$인 $p \in G$가 있다고 하자. $h = f - f(p)$로 두면 $h(p) = 0$이고 $h'(p) = 0$이다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (가)가 성립하면 $B(p, t) \subseteq G$인 $t > 0$이 있어 그 위에서 $f$의 값이 모두 $f(p)$인데, $p + t/2 \in B(p, t)$이고 $p + t/2 \ne p$이므로 단사와 어긋난다. 따라서 (나)가 성립한다. 그 중복도를 $m$이라 하면, $0$계와 $1$계 도함수의 값 $h(p)$, $h'(p)$가 모두 $0$이므로 정칙함수의 영점의 (3)의 (ii)에 의해 $m \ge 2$이다.

$f'$은 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 정칙함수이고 $p$는 $f'$의 영점이다. $f'$의 영점 $p$에서 (가)가 성립하면 어떤 $B(p, t) \subseteq G$ 위에서 $f'$이 $0$이고, [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (2)에 의해 $f$가 $B(p, t)$ 위에서 상수가 되어 다시 단사와 어긋난다. 따라서 $f'$의 영점 $p$에서 (나)가 성립하고, 정칙함수의 영점의 (2)에 의해 $r_1 > 0$이 있어 $B(p, r_1) \subseteq G$이고 $0 < |z - p| < r_1$인 모든 $z$에서 $f'(z) \ne 0$이다.

$r = r_1/2$로 두자. $C(p, r) \subseteq B(p, r_1) \subseteq G$이고, 단사이므로 $0 < |z - p| \le r$인 모든 $z$에서 $f(z) \ne f(p)$이다. [[open-mapping-theorem|열린 사상 정리]]의 (1)의 (i)의 $\delta$를 잡고 $w = f(p) + \delta/2$로 두면 $w \in B(f(p), \delta)$이고 $w \ne f(p)$이며, 같은 항목의 (2)에 의해
$$
N(f - w; p, r) = m \ge 2
$$
이다. 그러면 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (2)의 (i)에 의해 $f(z_1) = w$인 $z_1 \in B(p, r)$가 있다. $f$가 단사이므로 $f - w$의 영점은 $z_1$ 하나이다. $w \ne f(p)$이므로 $z_1 \ne p$이고, $0 < |z_1 - p| < r_1$이므로 $(f - w)'(z_1) = f'(z_1) \ne 0$이다. 정칙함수의 영점의 (3)의 (iii)에 의해 $z_1$의 중복도는 $1$이고, 원판 안의 영점의 개수의 (1)을 영점이 하나인 열에 쓰면 [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 $N(f - w; p, r) = 1$이다. 이것은 $N(f - w; p, r) \ge 2$와 어긋난다. 따라서 $G$의 모든 점에서 $f'$은 $0$이 아니다.

**(2)** 먼저 다음을 보인다.

(★) $p \in G$이고 $\varepsilon > 0$이면, $0 < r < \varepsilon$이고 $C(p, r) \subseteq G$인 $r$과 $\delta > 0$이 있어 $B(f(p), \delta) \subseteq f(B(p, r))$이다.

$G$가 열린집합이므로 $B(p, s) \subseteq G$인 $s > 0$이 있다. $r$을 $s/2$와 $\varepsilon/2$ 가운데 작은 것으로 두면 $C(p, r) \subseteq B(p, s) \subseteq G$이고 $r < \varepsilon$이다. 단사이므로 $|z - p| = r$인 모든 $z$에서 $f(z) \ne f(p)$이고, 열린 사상 정리의 (1)의 (i)과 (ii)가 (★)의 $\delta$를 준다.

(i) $U \subseteq G$가 열린집합이고 $p \in U$라 하자. $B(p, \varepsilon) \subseteq U$인 $\varepsilon > 0$을 잡고 (★)를 쓰면 $B(f(p), \delta) \subseteq f(B(p, r)) \subseteq f(U)$이다. $f(U)$의 모든 점은 이런 $f(p)$이므로 $f(U)$는 열린집합이다. $U = \emptyset$이면 $f(U) = \emptyset$이다.

(ii) $H = f(G)$라 하고 $g = f^{-1} : H \to G$로 쓰자. $f$를 $G$에서 $H$로의 함수로 본 것은 전단사이므로 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 $g$가 있다. (i)에 의해 $H$는 열린집합이다. $w_0 \in H$이고 $p = g(w_0)$이라 하자. 그러면 $f(p) = w_0$이다.

$g$는 $w_0$에서 연속이다: $\varepsilon > 0$이면 (★)의 $r < \varepsilon$과 $\delta$를 잡는다. $w \in H$이고 $|w - w_0| < \delta$이면 $w = f(z)$인 $z \in B(p, r)$가 있고, $f$가 단사이므로 $z = g(w)$이다. 따라서 $|g(w) - g(w_0)| < r < \varepsilon$이고, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 $g$는 $w_0$에서 연속이다.

복소 미분의 (2)의 (ii)에 의해 $p$에서 연속인 $\varphi : G \to \mathbb{C}$가 있어 모든 $z \in G$에서 $f(z) - f(p) = \varphi(z)(z - p)$이고 $\varphi(p) = f'(p)$이다. (1)에 의해 $\varphi(p) \ne 0$이고, $z \ne p$이면 단사이므로 $\varphi(z)(z - p) = f(z) - f(p) \ne 0$이 되어 $\varphi(z) \ne 0$이다. 곧 $\varphi$의 모든 값은 $0$이 아니다. $w \in H$에서 $z = g(w)$를 넣으면 $w - w_0 = \varphi(g(w))(g(w) - g(w_0))$, 곧
$$
g(w) - g(w_0) = \frac{1}{\varphi(g(w))}\,(w - w_0)
$$
이다. $\varphi \circ g$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (2)에 의해 $w_0$에서 연속이다. $c_0 = \varphi(g(w_0)) = f'(p) \ne 0$이므로, $w_0$ 가까이에서 $|\varphi(g(w)) - c_0| < |c_0|/2$이고 그런 $w$에서 $|c_0|/2 < |\varphi(g(w))|$이다([[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)). 그래서
$$
\begin{aligned}
&\left| \frac{1}{\varphi(g(w))} - \frac{1}{c_0} \right| \\
&\quad = \frac{|c_0 - \varphi(g(w))|}{|\varphi(g(w))|\,|c_0|} \\
&\quad \le \frac{2\,|\varphi(g(w)) - c_0|}{|c_0|^2}
\end{aligned}
$$
이고, 오른쪽은 $w$가 $w_0$에 가까우면 얼마든지 작다. 곧 $w$에서의 값이 $1/\varphi(g(w))$인 함수는 $w_0$에서 연속이다. 복소 미분의 (2)의 (i)에 의해 $g$는 $w_0$에서 미분가능하고 $g'(w_0) = 1/c_0 = 1/f'(p)$이다. $w_0 = f(p)$이고 $p$는 $G$의 아무 점이므로 (ii)가 성립한다.

**(3)** $B(p, r) \subseteq G$이고 $f$가 $B(p, r)$ 위에서 단사이면, 복소 미분의 (4)의 (i)에 의해 $f|_{B(p, r)}$는 단사인 정칙함수이고 $p$에서의 미분계수가 $f'(p)$이므로 (1)에 의해 $f'(p) \ne 0$이다. $0 < r' < r$이면 $f$는 $B(p, r') \subseteq B(p, r)$ 위에서도 단사이다.

거꾸로 $f'(p) \ne 0$이라 하자. $h = f - f(p)$는 $h(p) = 0$, $h'(p) \ne 0$이므로 정칙함수의 영점의 (3)의 (iii)과 (2)에 의해, $s_1 > 0$이 있어 $B(p, s_1) \subseteq G$이고 $0 < |z - p| < s_1$인 모든 $z$에서 $f(z) \ne f(p)$이다. $s = s_1/2$로 두면 $s$는 열린 사상 정리의 (2)의 가정을 만족한다. 그 (1)의 (i)의 $\delta$를 잡으면 $B(f(p), \delta)$의 모든 $w$에 대하여 $f(z) = w$인 $z \in B(p, s)$가 정확히 하나이다. $f$는 $p$에서 연속이므로(복소 미분의 (3)) $0 < r \le s$인 $r$이 있어 $B(p, r)$의 모든 $z$에서 $|f(z) - f(p)| < \delta$이다. $z_1$, $z_2 \in B(p, r)$이고 $f(z_1) = f(z_2)$이면 이 값은 $B(f(p), \delta)$에 들고 $z_1$, $z_2 \in B(p, s)$이므로 $z_1 = z_2$이다.

**(4)** $f$가 단사이므로 $f - w$의 영점은 많아야 하나이다. 영점 $z_1$이 있으면 (1)에 의해 $(f - w)'(z_1) = f'(z_1) \ne 0$이므로 정칙함수의 영점의 (3)의 (iii)에 의해 $z_1$에서 (나)가 성립하고 중복도는 $1$이다. 따라서 $C(p, r)$에 있는 $f - w$의 영점마다 (나)가 성립하여 $N(f - w; p, r)$가 정해진다. $w \in f(B(p, r))$이면 $B(p, r)$에 있는 영점은 정확히 하나이고 그 중복도가 $1$이므로 원판 안의 영점의 개수의 (1)에 의해 $N(f - w; p, r) = 1$이다. $w \notin f(B(p, r))$이면 $B(p, r)$에 영점이 없으므로 같은 항목의 (2)의 (i)에 의해 $N(f - w; p, r) = 0$이다.
:::

## 예시와 반례

:::example[이차 다항식이 단사인 원판]
$f(z) = z + z^2/2$인 $f : \mathbb{C} \to \mathbb{C}$를 봅시다. $z$, $w$가 복소수이면
$$
\begin{aligned}
&f(z) - f(w) \\
&\quad = (z - w)\left(1 + \frac{z + w}{2}\right)
\end{aligned}
$$
입니다. $z$, $w \in B(0, 1)$이면 $|z + w| < 2$이므로 둘째 인수는 $0$이 아니고, 따라서 $f$는 $B(0, 1)$ 위에서 단사입니다. $1 < R$이면 $-1 \in B(0, R)$이고 $f'(-1) = 1 + (-1) = 0$이므로, (1)에 의해 $f$는 $B(0, R)$ 위에서 단사가 아닙니다. $0$을 중심으로 하고 $f$가 단사인 열린 공 가운데 가장 큰 것은 $B(0, 1)$입니다.
:::

:::example[지수함수의 한 조각과 역함수]
$G = B(0, 1)$ 위에서 $\exp$를 봅시다. $z$, $w \in G$이고 $\exp(z) = \exp(w)$이면 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 $z - w = 2\pi k i$인 정수 $k$가 있습니다. $|z - w| < 2 < 2\pi$이므로([[definition-of-pi|원주율]]의 (4)) $k = 0$이고 $z = w$입니다. 곧 $\exp$는 $G$ 위에서 단사입니다. (2)에 의해 $\exp(G)$는 열린집합이고 역함수 $g : \exp(G) \to G$는 정칙함수입니다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $w = \exp(z)$에서
$$
g'(w) = \frac{1}{\exp(z)} = \frac{1}{w}
$$
입니다.
:::

:::counterexample[지수함수]
$\exp : \mathbb{C} \to \mathbb{C}$의 도함수 $\exp$는 어디서도 $0$이 아니지만 $\exp(0) = \exp(2\pi i) = 1$이므로 $\exp$는 단사가 아닙니다. (1)의 역은 성립하지 않습니다. 영역 $\mathbb{C}$ 위에서도 그렇습니다. (3)이 말하는 것은 점마다 $\exp$가 단사인 열린 공이 있다는 것까지입니다.
:::

:::counterexample[실함수의 세제곱]
$x$에서의 값이 $x^3$인 실함수 $\mathbb{R} \to \mathbb{R}$는 전단사이고 미분가능하지만 $0$에서 [[derivative|미분계수]]가 $0$이고, 역함수는 $0$에서 미분가능하지 않습니다. 실함수에서는 (1)도 (2)의 (ii)도 성립하지 않습니다. 복소수로 넓힌 $z^3$은 $1$의 세제곱근 $u \ne 1$을 잡으면 $u^3 = 1^3$이므로 단사가 아니고, (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 G 가 영역이라는 가정이 필요 없는 까닭은?]
[[open-mapping-theorem|열린 사상 정리]]의 (3)이 영역과 "상수함수가 아니다"를 쓰는 곳은 점 $p$마다 $f(z) \ne f(p)$인 작은 원을 잡는 자리입니다. $f$가 단사이면 $C(p, r) \subseteq G$인 모든 $r$에서 원 위의 $z$는 $p$와 다르므로 $f(z) \ne f(p)$입니다. 그래서 연결을 쓰지 않고 바로 (1)의 명시적 꼴로 갑니다. 예컨대 $B(0, 1) \cup B(3, 1)$ 위의 단사인 정칙함수의 상도 열린집합입니다.
:::

:::check[단사인 두 정칙함수의 합은 단사인가?]
아닐 수 있습니다. $\mathbb{C}$ 위에서 $z$와 $-z$는 단사이지만 합은 영함수입니다. 합이 상수함수가 아닌 예도 있습니다. $B(0, 1)$ 위에서 $f(z) = z + z^2/2$와 $g(z) = -z + z^2/2$는 단사인데(뒤의 것은 $g(z) = f(-z)$입니다), 합 $z^2$은 $z$와 $-z$에서 값이 같습니다. (1)로도 보입니다. $f'(0) = 1$, $g'(0) = -1$은 $0$이 아니지만 합의 $0$에서의 미분계수는 $0$입니다.
:::
