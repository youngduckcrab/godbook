---
title: 정칙함수의 열린 사상 정리
title_en: Open Mapping Theorem for Holomorphic Functions
aliases: [열린 사상 정리, 복소해석의 열린 사상 정리, open mapping theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 정칙함수 f 와 G 에 드는 닫힌 공 C(p, r) 에서 원 |z − p| = r 위의 모든 z 가 f(z) ≠ f(p) 이고 그 위에서 양수 δ 가 δ ≤ |f(z) − f(p)| 를 만족하면, 열린 공 B(f(p), δ) 는 f(B(p, r)) 에 포함되고 그 안의 w 마다 f − w 의 영점의 개수는 f − f(p) 의 것과 같다. 그래서 영역 위의 상수함수가 아닌 정칙함수는 열린집합을 열린집합으로 옮긴다. 증명은 루셰 정리의 고전판을 상수 f(p) − w 와 f − f(p) 에 쓰는 것이다."
requires: [rouche-theorem, number-of-zeros-in-a-disk, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, compact-subsets-of-complex-plane, path-in-the-complex-plane, complex-plane-as-metric-space, open-set-in-metric-space, subspace-topology, topology-examples, homeomorphism, maximum-modulus-principle, finite-sum-of-reals, complex-triangle-inequality, modulus-of-complex-number, complex-conjugate, power-of-a-complex-number, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.5절 The open mapping theorem, Theorem 5.5.1 과 그 증명, 증명 뒤의 문단, Exercise 5.5.3, 5.5.4 (pp.144–145); 5.4.2 소절, Exercise 5.4.12 (p.142); 2.1절, Exercise 2.1.5 (p.29); 5.6절 Inverses of holomorphic functions, Exercise 5.6.1, Lemma 5.6.1 과 그 증명 (p.146)"
    checked: original
    note: "(3)은 출처 Theorem 5.5.1(p.144: 영역 U 위의 상수함수가 아닌 정칙함수 f 에 대해 모든 열린 V ⊂ U 에서 f(V) 가 열려 있다)과 같은 진술이다. 출처의 증명은 'U 가 연결이므로 f 는 모든 점 근처에서 상수가 아니다'라고 적고 f(z) ≠ f(p) 인 원을 잡은 뒤, 원 위에서 |f(z) − f(p)| ≥ δ 인 δ > 0 을 두고 w ∈ Δ_δ(f(p)) 마다 |(f(z) − w) − (f(z) − f(p))| = |f(p) − w| < δ ≤ |f(z) − f(p)| 로 루셰 정리를 써서 f − w 가 원판에 영점을 갖는다고 한다. 이 항목의 증명은 같은 길이고, '모든 점 근처에서 상수가 아니다'와 원을 잡는 단계를 일치 정리의 (4)와 고립된 영점으로 적고 δ 를 원 위의 최솟값으로 얻는다. 출처는 증명 뒤의 문단(p.145)에서 증명이 명시적인 어림, 곧 원 위에서 |f(z) − f(p)| ≥ δ 이면 Δ_δ(f(p)) ⊂ f(Δ_r(p)) 라는 것을 준다고 적는다. 이 항목의 (1)이 그 어림이다. 같은 문단은 열린 사상 정리가 최대 절댓값 원리의 더 강한 꼴이라고 적는다. 확인 질문 '열린 사상 정리에서 최대 절댓값 원리를 얻을 수 있는가?'는 그 문단과 같은 발상이다. 출처 Exercise 5.5.4(p.145)는 |f″| ≤ M 일 때 원 위의 어림으로 δ = r|f′(p)| − (M/2)r² 을 두고 Δ_δ(f(p)) ⊂ f(Δ_r(p)) 를 보이게 한다. 이 항목의 (1)의 (ii)를 그 δ 에 쓰는 것과 같은 결론이다. 출처 Exercise 5.5.3(p.145)은 영역 위에서 모든 z 에서 |Im f(z)| = |Re f(z)| 인 정칙함수, 곧 값이 두 직선 위에 갇힌 정칙함수가 상수임을 보이게 한다. 반례 '켤레와의 곱'이 값이 모두 실수인 함수가 정칙이 아님을 (3)으로 보이는 것은 같은 발상이고, 출처 Exercise 2.1.5(p.29)는 영역 위의 실숫값 정칙함수가 상수임을 보이게 한다. 출처 Exercise 5.4.12(p.142)는 단위원 위에서 |f| ≥ 1 이고 f(p) ∈ 𝔻 인 p ∈ 𝔻 가 있으면 𝔻 ⊂ f(𝔻) 임을 보이게 한다. 원 위에서 f − w 를 f 와 견주는 루셰 정리의 쓰임이 (1)의 (ii)와 같은 발상이다. (2)의 둘째 문장은 출처 Exercise 5.6.1 a)(p.146)의 힌트(f(z) − f(p) 는 p 에서 단순 영점을 갖는다)와 같은 발상이다. 출처 Lemma 5.6.1(p.146)의 증명은 f′(p) = 0 이면 f(z) − f(p) 의 중복도가 2 이상이고 Δ_δ(f(p)) − {f(p)} 의 w 에서 f(z) − w 가 원판에 중복도로 세어 2 개 이상의 영점을 갖는다고 루셰 정리로 적는다. 이 항목의 (2)의 첫 문장이 그 개수의 꼴이고, 예시 'z²의 원점 근처'는 그것을 z² 으로 본 것이다. 같은 쪽의 Lemma 5.6.1 앞 문단은 정칙함수가 국소적으로 z^k 와 같고 z^k 는 k = 1 일 때만 단사라고 적는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이고, 루셰 정리의 고전판은 [[rouche-theorem|루셰 정리]]의 (2)이다. 영점, 영점의 분류의 (나)와 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이고, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 부분공간 위상은 [[subspace-topology]]의 것이고, 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이다.

1. (**명시적 꼴**) $p \in G$이고 $r$이 양의 실수이며 $C(p, r) \subseteq G$이고, $|z - p| = r$인 모든 $z$에서 $f(z) \ne f(p)$라 하자.
   - (i) 양의 실수 $\delta$가 있어 $|z - p| = r$인 모든 $z$에서 $\delta \le |f(z) - f(p)|$이다.
   - (ii) (i)의 $\delta$ 가운데 아무것이나 잡으면 $B(f(p), \delta) \subseteq f(B(p, r))$이다. 또 $w \in B(f(p), \delta)$마다, $z$에서의 값이 $f(z) - w$인 정칙함수를 $f - w$로 쓰면 $N(f - w; p, r)$와 $N(f - f(p); p, r)$가 정해지고 둘은 같으며 $1$ 이상이다.
2. (**개수**) (1)의 가정에 더해 $0 < |z - p| \le r$인 모든 $z$에서 $f(z) \ne f(p)$라 하자. 그러면 $f - f(p)$의 영점 $p$에서 (나)가 성립하고, 그 중복도를 $m$이라 하면 (1)의 (i)의 $\delta$와 $B(f(p), \delta)$의 모든 $w$에서 $N(f - w; p, r) = m$이다. 특히 $f'(p) \ne 0$이면 $m = 1$이고, $B(f(p), \delta)$의 모든 $w$에 대하여 $f(z) = w$인 $z \in B(p, r)$가 정확히 하나 있다.
3. (**열린 사상 정리**) $G$가 영역이고 $f$가 상수함수가 아니라 하자. 곧 $f(z_1) \ne f(z_2)$인 $z_1, z_2 \in G$가 있다고 하자. 그러면
   - (i) 모든 $p \in G$에 대하여 (2)의 가정을 만족하는 양의 실수 $r$이 있다. 이 $r$은 미리 주어진 아무 양의 실수보다 작게 잡을 수 있다.
   - (ii) $U \subseteq G$가 열린집합이면 $f(U)$는 열린집합이다. 특히 $f(G)$는 열린집합이다.
4. (**열린 사상**) (3)의 가정에서 $G$에 $(\mathbb{C}, d)$의 거리위상의 부분공간 위상을 주면 $f : G \to \mathbb{C}$는 열린 사상이다.
:::

:::english
$N(f; a, r)$ is that of the entry on the number of zeros in a disk, and the classical form of Rouché's theorem is (2) of the entry on Rouché's theorem. Zeros, alternative (나) of the classification of zeros, and multiplicities are those of the entry on zeros of holomorphic functions. Complex numbers, the operations of the field $\mathbb{C}$ and the modulus are those of their entries. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in metric spaces, taken in $(\mathbb{C}, d)$. Holomorphic functions and the derivative $f'$ are those of the entry on the complex derivative, and regions are those of the entry on regions and functions with zero derivative. The subspace topology is that of its entry, and open maps are those of the entry on homeomorphisms.

Below, $G$ is an open set of $(\mathbb{C}, d)$ and $f : G \to \mathbb{C}$ is a holomorphic function.

1. (**Explicit form**) Let $p \in G$, let $r$ be a positive real number with $C(p, r) \subseteq G$, and suppose $f(z) \ne f(p)$ for every $z$ with $|z - p| = r$.
   - (i) There is a positive real number $\delta$ with $\delta \le |f(z) - f(p)|$ for every $z$ with $|z - p| = r$.
   - (ii) For any $\delta$ as in (i), $B(f(p), \delta) \subseteq f(B(p, r))$. Moreover, for each $w \in B(f(p), \delta)$, writing $f - w$ for the holomorphic function whose value at $z$ is $f(z) - w$, the numbers $N(f - w; p, r)$ and $N(f - f(p); p, r)$ are defined, equal, and at least $1$.
2. (**The count**) In addition to the hypotheses of (1), suppose $f(z) \ne f(p)$ for every $z$ with $0 < |z - p| \le r$. Then alternative (나) holds at the zero $p$ of $f - f(p)$, and if $m$ is its multiplicity, then $N(f - w; p, r) = m$ for every $\delta$ as in (1)(i) and every $w$ in $B(f(p), \delta)$. In particular, if $f'(p) \ne 0$, then $m = 1$, and for every $w$ in $B(f(p), \delta)$ there is exactly one $z \in B(p, r)$ with $f(z) = w$.
3. (**Open mapping theorem**) Suppose $G$ is a region and $f$ is not a constant function, that is, there are $z_1, z_2 \in G$ with $f(z_1) \ne f(z_2)$. Then
   - (i) For every $p \in G$ there is a positive real number $r$ satisfying the hypotheses of (2). This $r$ can be chosen smaller than any given positive real number.
   - (ii) If $U \subseteq G$ is an open set, then $f(U)$ is an open set. In particular, $f(G)$ is an open set.
4. (**Open map**) Under the hypotheses of (3), if $G$ is given the subspace topology of the metric topology of $(\mathbb{C}, d)$, then $f : G \to \mathbb{C}$ is an open map.
:::

## 직관

연속함수는 열린집합의 역상을 열린집합으로 보내지만 열린집합의 상은 열려 있지 않을 수 있습니다. 실함수 $x^2$은 열린 구간 $(-1, 1)$을 열려 있지 않은 $[0, 1)$로 보냅니다. 영역 위의 정칙함수는 상수함수가 아닌 한 이런 일이 없다는 것이 열린 사상 정리입니다.

까닭은 루셰 정리에 있습니다. 점 $p$를 둘러싼 작은 원 위에서 $f(z) - f(p)$가 $0$이 아니면, 그 절댓값은 원 위에서 어떤 양수 $\delta$ 이상입니다. $w$가 $f(p)$에 $\delta$보다 가까우면 $f(z) - w$는 $f(z) - f(p)$에 상수 $f(p) - w$를 더한 것이고 그 상수의 절댓값은 $\delta$보다 작습니다. 그래서 루셰 정리에 의해 $f - w$는 원판 안에 $f - f(p)$와 같은 수의 영점을 갖습니다. $f - f(p)$는 $p$에서 $0$이므로 그 수는 $1$ 이상이고, 곧 원판 안의 어떤 $z$에서 $f(z) = w$입니다.

이 논법은 값 $w$를 얻는다는 것에 더해 그 횟수까지 셉니다. $f - f(p)$의 영점 $p$의 중복도가 $m$이고 원판을 $p$ 말고는 $f(z) = f(p)$인 점이 없게 잡으면, $f(p)$ 근처의 모든 값을 그 원판 안에서 중복도로 세어 $m$번 얻습니다. $m = 1$이면 정확히 한 번입니다((2)).

가정 가운데 영역(연결)과 "상수가 아님"은 원을 잡는 데 쓰입니다. 일치 정리에 의해, 영역 위에서 상수함수가 아닌 정칙함수는 어느 점 근처에서도 상수가 아니므로 $f(z) \ne f(p)$인 작은 원이 있습니다.

## 증명

:::idea
$h = f - f(p)$를 원 위에서 최소인 절댓값 $\delta$로 아래에서 누르고, 상수 $f(p) - w$를 작은 쪽으로 두어 루셰 정리의 고전판을 씁니다. $h$는 원판 안의 $p$에서 $0$이므로 개수가 $1$ 이상이고, 그래서 $f - w$에 영점이 있습니다. 열린 사상 정리는 이것을 각 점에서 일치 정리로 원을 잡아 쓰는 것입니다.
:::

:::hint
$|z - p| = r$이면 $|f(p) - w| < \delta \le |f(z) - f(p)|$입니다.
:::

:::proof
$w$가 복소수이면 $z$에서의 값이 $f(z) - w$인 함수 $f - w : G \to \mathbb{C}$는 [[complex-derivative|복소 미분]]의 (5)(상수함수는 정칙이고 미분계수가 $0$)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수이고, 모든 $z$에서 $(f - w)'(z) = f'(z)$입니다. 아래에서 $h = f - f(p)$로 씁니다($h$는 이 증명 안의 이름이다).

**1의 증명.** (i) $K = \{z \in \mathbb{C} : |z - p| = r\}$로 둡니다. [[path-in-the-complex-plane|경로]]의 (3)에 의해 $K$는 원 경로 $\gamma_{p,r}$의 상이고, 같은 항목의 (1)에 의해 공집합이 아닌 $\mathbb{C}$의 콤팩트 부분집합입니다. $|z - p| = r$이면 $z \in C(p, r) \subseteq G$이므로 $K \subseteq G$이고, 복소 미분의 (3)에 의해 $h : G \to \mathbb{C}$는 연속입니다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 부분집합]]의 (4)의 (ii)에 의해 모든 $z \in K$에서 $|h(c')| \le |h(z)|$인 $c' \in K$가 있습니다. 가정에 의해 $h(c') \ne 0$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $\delta = |h(c')|$는 양의 실수이고 (i)을 만족합니다.

(ii) $\delta$가 (i)을 만족하고 $w \in B(f(p), \delta)$라 합시다. $g$를 값이 $f(p) - w$인 상수함수 $G \to \mathbb{C}$로 두면(복소 미분의 (5)에 의해 정칙) $h + g = f - w$입니다. $|z - p| = r$인 모든 $z$에서, [[complex-plane-as-metric-space|복소평면의 거리]]의 (3)과 절댓값의 (2)에 의해
$$
|g(z)| = |f(p) - w| < \delta \le |h(z)|
$$
입니다. [[rouche-theorem|루셰 정리]]의 (2)를 $a = p$로 쓰면 $N(h; p, r)$와 $N(f - w; p, r)$가 정해지고 $N(f - w; p, r) = N(h; p, r)$입니다. $h(p) = 0$이고 $p \in B(p, r)$이며, 루셰 정리가 $N(h; p, r)$가 정해진다고 하므로 $p$에서 (나)가 성립합니다. 그 중복도를 $m$이라 하면 $m$은 자연수이고 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (2)의 (ii)에 의해 $1 \le m \le N(h; p, r)$입니다. 따라서 $N(f - w; p, r) \ge 1$이고, 원판 안의 영점의 개수의 (2)의 (i)에 의해 $f(z) - w = 0$인 $z \in B(p, r)$가 있습니다. 곧 $w = f(z) \in f(B(p, r))$입니다.

**2의 증명.** (1)의 (ii)의 증명에 의해 $p$에서 (나)가 성립합니다. 가정에 의해 $C(p, r)$에 있는 $h$의 영점은 $p$ 하나이므로, $B(p, r)$에 있는 $h$의 영점 전체를 늘어놓은 열은 $p$ 하나($n = 1$)입니다. 원판 안의 영점의 개수의 (1)과 [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 $N(h; p, r) = m$이고, (1)의 (ii)에 의해 $B(f(p), \delta)$의 모든 $w$에서 $N(f - w; p, r) = m$입니다.

$f'(p) \ne 0$이면 $h'(p) = f'(p) \ne 0$이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 $m = 1$입니다. 그러면 $N(f - w; p, r) = 1$이므로 원판 안의 영점의 개수의 (2)의 (iii)에 의해 $B(p, r)$에 있는 $f - w$의 영점, 곧 $f(z) = w$인 $z \in B(p, r)$는 정확히 하나입니다.

**3의 증명.** (i) $p \in G$와 양의 실수 $s$가 주어졌다고 합시다. $h$가 영함수이면 모든 $z \in G$에서 $f(z) = f(p)$가 되어 $f(z_1) \ne f(z_2)$와 어긋나므로, $h(u) \ne 0$인 $u \in G$가 있습니다. $G$는 영역이므로 [[identity-theorem|일치 정리]]의 (4)에 의해 $h$의 영점 $p$에서 (나)가 성립하고, 정칙함수의 영점의 (2)에 의해 양의 실수 $r_1$이 있어 $B(p, r_1) \subseteq G$이고 $0 < |z - p| < r_1$인 모든 $z$에서 $h(z) \ne 0$입니다. $r$을 $r_1/2$과 $s/2$ 가운데 작은 것으로 두면 $0 < r < r_1$이고 $r < s$입니다. $|z - p| \le r$이면 $|z - p| < r_1$이므로 $z \in B(p, r_1) \subseteq G$이고, 곧 $C(p, r) \subseteq G$입니다. $0 < |z - p| \le r$이면 $h(z) \ne 0$, 곧 $f(z) \ne f(p)$입니다. 따라서 $r$은 (2)의 가정(그리고 (1)의 가정)을 만족합니다.

(ii) $U \subseteq G$가 열린집합이고 $f(p) \in f(U)$, $p \in U$라 합시다. $U$는 열린집합이므로 $B(p, s) \subseteq U$인 양의 실수 $s$가 있습니다. (i)에 의해 (2)의 가정을 만족하고 $r < s$인 $r$이 있고, (1)의 (i)의 $\delta$를 잡으면 (1)의 (ii)에 의해
$$
B(f(p), \delta) \subseteq f(B(p, r)) \subseteq f(U)
$$
입니다($B(p, r) \subseteq B(p, s) \subseteq U$). $f(U)$의 모든 점은 이런 $f(p)$이므로 $f(U)$는 열린집합입니다. $U = \emptyset$이면 $f(U) = \emptyset$은 열린집합입니다. $G$ 자신은 열린집합이므로 $f(G)$도 열린집합입니다.

**4의 증명.** $U$가 부분공간 위상을 준 $G$의 열린집합이라 합시다. $G$는 $(\mathbb{C}, d)$의 열린집합이므로 [[topology-examples]]의 (4)에 의해 거리위상에서 열려 있고, [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $U$는 거리위상에서 열려 있으며, 다시 [[topology-examples]]의 (4)에 의해 $U$는 $(\mathbb{C}, d)$의 열린집합입니다. (3)의 (ii)에 의해 $f(U)$는 $(\mathbb{C}, d)$의 열린집합이고, [[topology-examples]]의 (4)에 의해 거리위상에서 열려 있습니다. 따라서 $f$는 [[homeomorphism|위상동형사상]]의 뜻으로 열린 사상입니다.
:::

## 예시와 반례

:::example[z²의 원점 근처]
$f(z) = z^2$인 $f : \mathbb{C} \to \mathbb{C}$와 $p = 0$, $r = 1$을 봅시다. $f - f(0)$의 값은 $z^2$이고, $0 < |z| \le 1$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)와 절댓값의 (1)에 의해 $|z^2| = |z|^2 > 0$입니다. $|z| = 1$이면 $|z^2| = 1$이므로 $\delta = 1$로 둘 수 있습니다. $z^2 = (z - 0)^2 \cdot 1$이므로 영점 $0$의 중복도는 $m = 2$입니다(영점의 분류의 (나)를 $g = 1$로).

(2)에 의해 $|w| < 1$인 모든 $w$에서 $N(f - w; 0, 1) = 2$입니다. 실제로 $w \ne 0$이면 $z_1^2 = w$인 $z_1 \in B(0, 1)$이 ((1)의 (ii)에 의해) 있고, $-z_1$도 $(-z_1)^2 = w$를 만족하며, $z_1 \ne 0$이므로 $z_1 \ne -z_1$입니다. 두 영점에서 $(f - w)'(z) = 2z \ne 0$이므로 중복도는 각각 $1$이고, 합 $2$가 $N(f - w; 0, 1)$와 맞습니다. 그래서 $f$는 원점의 어느 근방에서도 단사가 아닙니다. $w = 0$이면 영점은 $0$ 하나이고 중복도가 $2$입니다.
:::

:::counterexample[상이 한 점인 상수함수]
$f$가 값이 $c$인 상수함수이면 모든 공집합이 아닌 $U$에서 $f(U) = \{c\}$입니다. 모든 양의 실수 $\varepsilon$에서 $c + \varepsilon/2 \in B(c, \varepsilon)$이지만 $c + \varepsilon/2 \ne c$이므로 $\{c\}$는 열린집합이 아닙니다. (3)의 "상수함수가 아니다"를 뺄 수 없습니다. (1)과 (2)는 상수함수에도 참이지만, 원 위에서 $f(z) \ne f(p)$인 원이 없으므로 아무것도 말하지 않습니다.
:::

:::counterexample[두 원판 위의 함수]
$G = B(0, 1) \cup B(3, 1)$로 두고, $B(0, 1)$에서 값이 $0$이고 $B(3, 1)$에서 값이 $z$인 $f : G \to \mathbb{C}$를 생각합시다. 두 열린 공은 서로소이므로($|z| < 1$이고 $|z - 3| < 1$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $3 \le |z| + |3 - z| < 2$가 되어 어긋난다) $f$는 잘 정의되고, 복소 미분의 (5)와 (4)의 (ii)에 의해 정칙함수입니다. $f(0) = 0 \ne 3 = f(3)$이므로 상수함수가 아닙니다. 그런데 $f(G) = \{0\} \cup B(3, 1)$입니다. 모든 양의 실수 $\varepsilon$에서 $t$를 $\varepsilon/2$와 $1/2$ 가운데 작은 것으로 두면 $t \in B(0, \varepsilon)$이지만 $t \ne 0$이고 $|t - 3| \ge 5/2 > 1$이어서 $t$는 $f(G)$에 없습니다. 따라서 $f(G)$는 열린집합이 아니고, (3)의 "영역"을 뺄 수 없습니다. 이 $G$에서는 $f$가 $B(0, 1)$ 위에서 상수여서 일치 정리로 원을 잡는 단계가 깨집니다.
:::

:::counterexample[켤레와의 곱]
$f(z) = z\overline{z}$인 $f : \mathbb{C} \to \mathbb{C}$는 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $f(z) = \iota(|z|^2)$이므로 모든 값이 실수인 복소수이고, $f(0) = 0 \ne 1 = f(1)$입니다. $f(\mathbb{C})$는 $0$을 품지만 어느 $\varepsilon > 0$에서도 허수부가 $\varepsilon/2$인 $i\varepsilon/2 \in B(0, \varepsilon)$를 품지 않으므로 열린집합이 아닙니다. $\mathbb{C}$는 영역이므로([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) (3)의 (ii)에 의해 $f$는 정칙함수가 아닙니다. [[complex-conjugate|켤레]]를 쓰는 함수는 연속이어도 이 정리의 결론을 갖지 않을 수 있습니다.
:::

## 확인 질문

:::check[열린 사상 정리에서 최대 절댓값 원리를 얻을 수 있는가?]
얻을 수 있습니다. $G$가 영역이고 $f$가 상수함수가 아니며 $a \in G$에서 모든 $z \in G$에 대해 $|f(z)| \le |f(a)|$라 해 봅시다. (3)의 (ii)에 의해 $f(G)$는 열린집합이므로 $B(f(a), \varepsilon) \subseteq f(G)$인 $\varepsilon > 0$이 있습니다. $f(a) \ne 0$이면 $u = f(a) + (\varepsilon/2) f(a)/|f(a)|$, $f(a) = 0$이면 $u = \varepsilon/2$로 두면 $u \in B(f(a), \varepsilon)$이고 $|u| = |f(a)| + \varepsilon/2 > |f(a)|$입니다. $u = f(z)$인 $z \in G$가 있으므로 가정과 어긋납니다. 이것은 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)와 같은 결론입니다.
:::

:::check[(2)에서 $f'(p) = 0$이면 무엇을 알 수 있는가?]
$f'(p) = 0$이면 $h = f - f(p)$는 $h(p) = 0$, $h'(p) = 0$이므로 정칙함수의 영점의 (3)의 (ii)에 의해 중복도 $m$은 $2$ 이상입니다. 따라서 $B(f(p), \delta)$의 모든 $w$에서 $f - w$는 $B(p, r)$에 중복도로 세어 $m \ge 2$개의 영점을 갖습니다. 예시 'z²의 원점 근처'에서는 이 영점들이 서로 다른 두 점이어서 $f$가 단사가 아니었습니다. 일반적으로 그 영점들이 서로 다른 점인지는 (2)만으로는 알 수 없습니다.
:::
