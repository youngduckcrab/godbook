---
title: 제곱근으로 얻는 유계 단사 정칙함수
title_en: A Bounded Injective Holomorphic Function from Square Roots
aliases: [제곱근 성질, square root property, 원판 안으로 가는 단사 정칙함수, 단일연결 영역을 원판 안에 넣기]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "0 이 되지 않는 모든 정칙함수가 정칙 제곱근을 갖는 열린집합이 평면 전체가 아니면, 그 열린집합에서 단위 원판으로 가는 단사 정칙함수가 있다. 주어진 점을 0 으로 보내고 그 점에서의 미분계수가 양의 실수이게 할 수 있다."
requires: [holomorphic-logarithm-and-roots, cauchy-theorem-for-simply-connected-regions, biholomorphic-function, injective-holomorphic-function, disk-automorphisms, complex-derivative, complex-derivative-rules, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, principal-logarithm, elementary-biholomorphic-maps, right-half-plane, simply-connected-regions-examples, riemann-removable-singularity-theorem, liouville-theorem]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Theorem 6.3.1 의 증명의 첫 문단과 둘째 문단 (p.157), Remark 6.3.4 (p.158), Exercise 6.3.8 (p.159)"
    checked: original
    note: "증명의 길은 출처와 같다. 출처는 z − q 의 정칙 제곱근 g 를 잡고, g(U) 와 −g(U) 가 만나지 않으므로 g(U) 의 여집합이 열린 원판 Δ_r(ξ) 를 품는다고 한 뒤 r/(g(z) − ξ) 를 쓰고, 원판의 자기동형을 합성해 p 를 0 으로 보낸다. 이 항목은 그 원판의 중심을 −g(p) 로 정하고 절댓값이 1/2 이하가 되게 s/2 를 곱했으며, 끝에 절댓값이 1 인 수를 곱해 p 에서의 미분계수를 양의 실수로 만든다. 출처 Remark 6.3.4 는 증명이 단일연결을 0 이 되지 않는 함수의 제곱근을 얻는 데에만 쓴다고 적는다. 그 성질을 '제곱근 성질'이라 부르는 것은 이 사이트이다. 출처는 U = ℂ 이면 리우빌 정리에 의해 이런 함수가 없다는 것도 적는다(p.157). 반례 '한 점을 뺀 평면'은 Exercise 6.3.8(p.159: 가산인 닫힌집합 S 를 뺀 ℂ − S 는 원판의 어느 부분집합과도 쌍정칙이 아님을 보이라)에서 S 가 한 점인 경우와 같은 대상이다."
  - ref: isabelle-hol-complex-analysis
    loc: "biholomorphic_to_disc, Riemann_Mapping.thy:609–675"
    checked: original
    note: "형식 증명의 앞부분이 같은 구성이다. 가정은 연결인 열린집합 S 가 ∅ 도 전체도 아니고 0 이 되지 않는 정칙함수마다 정칙 제곱근이 있다는 것이다. 원판의 중심을 −g(a) 로 잡고 (r/3)/(g(z) + g(a)) 에서 z = a 에서의 값을 뺀 함수를 쓴다. 값을 빼서 a 를 0 으로 보내므로 자기동형을 합성하지 않는다."
  - ref: mathlib4-complex-analysis
    loc: "Complex.exists_injective_not_dense_image_deriv_ne_zero, Mathlib/Analysis/Complex/RiemannMapping.lean:44–99; Complex.exists_mapsTo_unitBall_injOn_deriv_ne_zero, RiemannMapping.lean:113–138"
    checked: original
    note: "ℂ 전체가 아닌 단일연결 열린집합에서 단위 원판으로 가는 단사 정칙함수를 같은 두 걸음(제곱근의 상이 조밀하지 않다는 것, 그 바깥의 원판으로 뒤집는 것)으로 만든다. 여기서는 제곱근을 연속함수로 먼저 얻고 미분가능성을 따로 보인다."
  - ref: greene-kim-riemann-mapping
    loc: "1절 The Theorem's exact statement and the first steps in the proof, Theorem 1.1 뒤의 글 (p.3–4)"
    checked: original
    note: "출처는 U 를 옮겨 0 ∉ U 로 두고, 1/z 의 원시함수로 얻은 로그 L 로 단사인 함수 exp(L(z)/2) 를 만든다. 그 상에 드는 원판의 음은 상과 만나지 않으므로 일차분수변환으로 U 를 유계인 열린집합과 쌍정칙이 되게 한다. 증명의 길이 같고, 가정은 제곱근이 아니라 모든 정칙함수에 원시함수가 있다는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 정칙 제곱근은 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], $a \in \mathbb{D}$에 대한 $\varphi_a(z) = (z - a)/(1 - \overline{a}z)$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이고 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

**제곱근 성질.** $\mathbb{C}$의 열린집합 $U$가 **제곱근 성질**(square root property)을 갖는다는 것은 정확히, 값이 모두 $0$이 아닌 모든 정칙함수 $h : U \to \mathbb{C}$가 정칙 제곱근을 가질 때, 곧 그런 $h$마다 $U$의 모든 $z$에서 $g(z)^2 = h(z)$인 정칙함수 $g : U \to \mathbb{C}$가 있을 때이다. 정칙 로그와 정칙 $n$제곱근의 (5)에 의해 모든 단일연결 영역은 제곱근 성질을 갖는다.

$U$가 제곱근 성질을 갖는 $\mathbb{C}$의 열린집합이고 $U \ne \mathbb{C}$이며 $p \in U$라 하자. $U$는 연결이 아니어도 된다. 다음이 성립한다.

1. (제곱근의 상) $q$가 $U$에 속하지 않는 복소수이고, $g : U \to \mathbb{C}$가 $U$의 모든 $z$에서 $g(z)^2 = z - q$인 정칙함수라 하자. 그러면 $g$는 단사이고, $U$의 모든 $z$, $w$에서($z = w$여도) $g(z) \ne -g(w)$이다. $B(g(p), s) \subseteq g(U)$인 양의 실수 $s$가 있고, 그런 $s$마다 $U$의 모든 $z$에서 $|g(z) + g(p)| \ge s$이다.
2. (원판 안으로) (1)의 $g$와 $s$에 대하여 $z \in U$에서의 값이
   $$
   h(z) = \frac{s}{2\,(g(z) + g(p))}
   $$
   인 함수 $h$는 단사인 정칙함수이고, $U$의 모든 $z$에서 $|h(z)| \le 1/2$이다.
3. (점과 방향을 맞추기) $h : U \to \mathbb{D}$가 단사인 정칙함수이면 $h'(p) \ne 0$이고, $\lambda = |h'(p)|/h'(p)$로 두면 $f_0 = \lambda\,(\varphi_{h(p)} \circ h) : U \to \mathbb{D}$는 단사인 정칙함수이며
   $$
   \begin{aligned}
   f_0(p) &= 0, \\
   f_0'(p) &= \frac{|h'(p)|}{1 - |h(p)|^2} > 0
   \end{aligned}
   $$
   이다. 이 문장에는 $U$의 제곱근 성질과 $U \ne \mathbb{C}$를 쓰지 않는다.
4. (**원판으로 가는 단사 정칙함수**) 단사인 정칙함수 $f_0 : U \to \mathbb{D}$로서 $f_0(p) = 0$이고 $f_0'(p)$가 양의 실수인 것이 있다. 특히 $U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $p \in U$이면 그렇다.
:::

:::english
**Square root property.** An open subset $U$ of $\mathbb{C}$ has the **square root property** if and only if every holomorphic function $h : U \to \mathbb{C}$ none of whose values is $0$ has a holomorphic square root, that is, for each such $h$ there is a holomorphic function $g : U \to \mathbb{C}$ with $g(z)^2 = h(z)$ for all $z$ in $U$. By (5) of the theorem on holomorphic logarithms and $n$th roots every simply connected region has the square root property.

Let $U$ be an open subset of $\mathbb{C}$ with the square root property, let $U \ne \mathbb{C}$ and $p \in U$. The set $U$ need not be connected. The following hold.

1. (Image of the square root) Let $q$ be a complex number not in $U$ and let $g : U \to \mathbb{C}$ be a holomorphic function with $g(z)^2 = z - q$ for all $z$ in $U$. Then $g$ is injective, and $g(z) \ne -g(w)$ for all $z$, $w$ in $U$ (even if $z = w$). There is a positive real number $s$ with $B(g(p), s) \subseteq g(U)$, and for each such $s$ we have $|g(z) + g(p)| \ge s$ for all $z$ in $U$.
2. (Into the disk) For $g$ and $s$ as in (1), the function $h$ whose value at $z \in U$ is
   $$
   h(z) = \frac{s}{2\,(g(z) + g(p))}
   $$
   is an injective holomorphic function, and $|h(z)| \le 1/2$ for all $z$ in $U$.
3. (Adjusting the point and the direction) If $h : U \to \mathbb{D}$ is an injective holomorphic function, then $h'(p) \ne 0$, and with $\lambda = |h'(p)|/h'(p)$ the function $f_0 = \lambda\,(\varphi_{h(p)} \circ h) : U \to \mathbb{D}$ is an injective holomorphic function with
   $$
   \begin{aligned}
   f_0(p) &= 0, \\
   f_0'(p) &= \frac{|h'(p)|}{1 - |h(p)|^2} > 0.
   \end{aligned}
   $$
   This statement does not use the square root property of $U$ or $U \ne \mathbb{C}$.
4. (**An injective holomorphic function into the disk**) There is an injective holomorphic function $f_0 : U \to \mathbb{D}$ such that $f_0(p) = 0$ and $f_0'(p)$ is a positive real number. In particular this holds if $U$ is a simply connected region other than all of $\mathbb{C}$ and $p \in U$.
:::

## 직관

$U$가 아주 커도 됩니다. 평면에서 반직선 하나만 뺀 집합도 $U$가 될 수 있습니다. 그런 집합을 어떻게 유계인 원판 안에 겹치지 않게 넣을까요?

빠진 점 하나 $q$가 실마리입니다. $z - q$는 $U$에서 $0$이 되지 않으므로 제곱근 $g$가 있습니다. 어떤 수 $w$와 $-w$는 제곱이 같으므로, $g$가 둘을 모두 값으로 가지면 같은 $z$에서 온 것이어야 합니다. 그런데 $g(z)$는 한 값뿐입니다. 그래서 $g$는 $w$와 $-w$ 가운데 많아야 하나만 값으로 갖습니다. 비유하자면 $g(U)$는 평면의 점을 $w$, $-w$씩 짝지었을 때 짝마다 많아야 한쪽만 차지합니다. $g(U)$가 작은 원판을 품으면 그 맞은편 원판은 통째로 비어 있습니다.

빈 원판이 하나 있으면 그 중심 $-g(p)$에서 뒤집습니다. $1/(w + g(p))$는 빈 원판 바깥을 유계인 집합으로 보내기 때문입니다. 남은 일은 크기와 위치와 방향을 맞추는 것뿐입니다.

## 증명

:::idea
$g(z) = \pm g(w)$이면 제곱해서 $z = w$를 얻는다. $g(U)$가 열린집합이라는 것에서 빈 원판을 얻고, 그 중심에서 뒤집은 뒤 $\varphi_{h(p)}$와 절댓값이 $1$인 수로 맞춘다.
:::

:::hint
$|g(z) + g(p)| < s$이면 $-g(z)$는 $B(g(p), s)$의 점이므로 $g$의 값이다.
:::

:::proof
**(1)** $z$, $w \in U$이고 $g(z) = g(w)$이거나 $g(z) = -g(w)$라 하자. 제곱하면 $z - q = w - q$이므로 $z = w$이다. 따라서 $g$는 단사이다. 또 $g(z) = -g(w)$라면 $z = w$이므로 $2g(z) = 0$, 곧 $g(z) = 0$이고 $z - q = g(z)^2 = 0$이 되어 $q \notin U$와 어긋난다. 따라서 $g(z) \ne -g(w)$이다.

$g$는 단사인 정칙함수이므로 [[injective-holomorphic-function|단사인 정칙함수]]의 (2)의 (i)에 의해 $g(U)$는 열린집합이고, $g(p) \in g(U)$이므로 $B(g(p), s) \subseteq g(U)$인 양의 실수 $s$가 있다. 그런 $s$에 대하여 $|g(z) + g(p)| < s$인 $z \in U$가 있다고 하자. 그러면 $|-g(z) - g(p)| < s$이므로 $-g(z) \in B(g(p), s) \subseteq g(U)$이고, $-g(z) = g(w)$인 $w \in U$가 있다. 이것은 앞 문단과 어긋난다.

**(2)** (1)에 의해 $U$의 모든 $z$에서 $|g(z) + g(p)| \ge s > 0$이므로 $h$가 정해지고 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)에 의해 정칙함수이며
$$
|h(z)| = \frac{s}{2\,|g(z) + g(p)|} \le \frac{1}{2}
$$
이다. $h(z) = h(w)$이면 $g(z) + g(p) = g(w) + g(p)$이므로 $g(z) = g(w)$이고, $g$가 단사이므로 $z = w$이다.

**(3)** 단사인 정칙함수의 (1)에 의해 $h'(p) \ne 0$이다. $a = h(p) \in \mathbb{D}$로 두자. $|\lambda| = 1$이다. $\varphi_a : \mathbb{D} \to \mathbb{D}$는 쌍정칙 자기동형이고 $|\lambda\varphi_a(h(z))| = |\varphi_a(h(z))| < 1$이므로 $f_0$은 $U$에서 $\mathbb{D}$로의 함수이다. $\lambda \ne 0$이고 $\varphi_a$와 $h$가 단사인 정칙함수이므로 $f_0$도 단사인 정칙함수이다. $f_0(p) = \lambda\varphi_a(a) = 0$이고, 단위 원판의 쌍정칙 자기동형의 (1)에 의해 $\varphi_a'(a) = 1/(1 - |a|^2)$이므로, 복소 미분의 법칙의 (5)에 의해
$$
\begin{aligned}
f_0'(p) &= \lambda\,\varphi_a'(a)\,h'(p) \\
&= \frac{|h'(p)|}{1 - |a|^2} > 0
\end{aligned}
$$
이다.

**(4)** $U \ne \mathbb{C}$이므로 $U$에 속하지 않는 복소수 $q$가 있다. $z$에서의 값이 $z - q$인 함수는 $U$에서 $0$이 되지 않는 정칙함수이므로, 제곱근 성질에 의해 (1)의 가정을 만족하는 $g$가 있다. (1)의 $s$를 잡으면 (2)의 $h$는 $U$에서 $\mathbb{D}$로의 단사인 정칙함수이고, 이 $h$에 (3)을 쓰면 된다. 단일연결 영역은 제곱근 성질을 가지므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[$0$과 음의 실수를 뺀 평면]
$U = \Omega$([[principal-logarithm|주 로그]]의 것), $p = 1$, $q = 0$으로 두고 $g(z) = \exp(\tfrac{1}{2}\operatorname{Log} z)$를 씁니다. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (3)의 (i)에 의해 $g(U)$는 [[right-half-plane|오른쪽 반평면]] $\mathbb{H}_0$입니다. $g(1) = 1$이고 $B(1, 1) \subseteq \mathbb{H}_0$이므로 $s = 1$로 잡을 수 있습니다. 그러면 $h(z) = 1/(2(g(z) + 1))$이고 $h(1) = 1/4$입니다.

(3)으로 맞추면 $f_0(z) = \dfrac{2(g(z) - 1)}{8g(z) + 7}$이고 $f_0'(1) = 1/15$입니다. 이 함수는 원판을 다 채우지 못합니다. 예컨대 $f_0(z) = -2/7$이려면 $g(z) = 0$이어야 하는데 그런 $z$는 $U$에 없습니다.
:::

:::counterexample[평면 전체]
$U = \mathbb{C}$는 단일연결 영역이어서([[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)) 제곱근 성질을 갖습니다. 그러나 $\mathbb{C}$에서 $\mathbb{D}$로의 정칙함수는 [[liouville-theorem|리우빌 정리]]의 (1)에 의해 상수함수뿐이고 단사가 아닙니다. 증명에서 $U \ne \mathbb{C}$는 빠진 점 $q$를 얻는 데 쓰였습니다.
:::

:::counterexample[한 점을 뺀 평면]
$U = \mathbb{C} - \{0\}$은 $\mathbb{C}$ 전체가 아니지만 (4)의 결론이 성립하지 않습니다. $f : U \to \mathbb{D}$가 정칙함수이면 $0$ 둘레에서 유계이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]에 의해 $\mathbb{C}$ 위의 유계인 정칙함수로 넓혀지고, 리우빌 정리에 의해 상수함수입니다. 여기서는 $z$의 정칙 제곱근이 없습니다([[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (7)의 (ii)). 빠진 점이 있어도 제곱근 성질이 없으면 이렇게 될 수 있습니다.
:::

## 확인 질문

:::check[$U$가 유계인 열린집합이면 제곱근 없이도 (4)의 함수를 얻을 수 있습니까?]
그렇습니다. $U \subseteq B(0, R)$이면 $h(z) = z/R$이 $U$에서 $\mathbb{D}$로의 단사인 정칙함수이므로 (3)만 쓰면 됩니다. 제곱근은 유계가 아닌 $U$를 유계로 만드는 데 필요합니다.
:::

:::check[(1)에서 $s$는 얼마나 클 수 있습니까?]
$s \le 2|g(p)|$입니다. (1)의 부등식에 $z = p$를 넣으면 $|2g(p)| \ge s$이기 때문입니다. $|g(p)|^2 = |p - q|$이므로 $s \le 2\sqrt{|p - q|}$입니다.
:::
