---
title: 막스 뇌터의 정리
title_en: Max Noether's Theorem
aliases: [뇌터의 기본정리 (평면곡선), AF + BG 정리, "Max Noether's fundamental theorem", AF+BG theorem]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14C17"]
level: undergrad
summary: 공통인수가 없는 두 동차다항식 F, G 의 교점의 중복도의 합이 차수의 곱과 같을 때, 동차다항식 H 가 AF + BG 꼴인지는 공통점마다 따로 확인하면 된다는 것을 아무 체에서나 증명한다. 점마다 확인할 조건을 쉬운 말로 바꾼 충분조건과, 합에 대한 가정을 뺄 수 없다는 것도 함께 보인다.
requires: [field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, plane-algebraic-curve, quotient-by-two-coprime-forms, saturation-of-two-coprime-forms, truncated-polynomials-at-points, intersection-multiplicity, local-membership-at-a-point, properties-of-intersection-multiplicity, multiplicity-of-a-point-on-a-curve, order-along-a-curve-at-a-simple-point, bezout-inequality, bezout-theorem, characteristic-of-a-ring, noetherian-ring]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, p.10–12, Theorem 7 (8 ⇒ 9 Theorem)과 그 증명, p.12의 첫 문단"
    checked: original
    note: "출처는 서로 다른 아홉 점에서 만나는 두 삼차곡선에 대하여, 그 가운데 여덟 점을 지나는 삼차곡선의 식이 두 식의 일차결합임을 보이고, 이것으로 아홉째 점도 지난다는 결론을 얻는다. 식이 F₃ = a₁F₁ + a₂F₂ 꼴이면 충분하다는 논법이 p.11 에 있다. 이 항목은 아무 차수에서 AF + BG 꼴이 되는 조건을 점마다의 조건으로 적는다. 진술은 여덟 점이 아니라 모든 공통점의 조건을 가정한다. 반례 '실수에서 만나지 않는 직선과 원'의 두 곡선은 p.9 에 실사영평면에서 만나지 않는 예로 나온다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "5절 Proof of Bezout's Theorem on intersection of plane curves, p.19"
    checked: original
    note: "출처는 두 식으로 나눈 몫 가군을 조각으로 나눌 때 나올 수 있는 소 아이디얼이 교점의 아이디얼과 'the irrelevant ideal' (x₀, x₁, x₂) 라고 적는다. (1)의 증명에서 앞 항목으로 WH 의 W 를 지우는 단계가, 뒤의 소 아이디얼이 실제로는 나오지 않는다는 데에 해당한다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "2.1. Noether’s fundamental theorem, p.4–5"
    checked: original
    note: "출처는 막스 뇌터의 기본정리를 역사와 함께 설명한다. 두 곡선의 교점을 지나는 곡선의 식은 교점이 단순하면 Aφ + Bψ 꼴이고((2)의 (가)), 그렇지 않으면 교점마다의 조건이 필요하다((1)). 두 점에서 접하는 두 이차곡선에서는 두 점을 지나는 직선의 식이 아니라 그 제곱이 두 식의 일차결합이라는 예를 든다. 반례 '공통점을 지나는 것만으로는 모자란 직선'에서도 X 는 안 되고 X² 은 된다. p.5 는 네토의 결과로, 교점을 모두 지나는 식의 거듭제곱이 그런 꼴이 되고 필요한 지수가 교점의 중복도의 최댓값 이하라고 전한다."
  - ref: katz-curves-in-cages
    loc: "3절 high degree curves in cages, Theorem 3.1 의 증명, p.7–8"
    checked: original
    note: "출처는 저마다 직선의 합집합인 d차, e차 곡선(d ≥ e)의 교점 가운데 정해진 일부에서 0 인 d차 이하의 다항식이 λR + B · Q 꼴임을, 직선을 하나씩 나누어 내며 보인다. R 과 B 가 두 곡선의 식이다. (1)에서 두 곡선이 직선들의 곱이고 m ≥ n 이며 H 의 차수가 m 인 경우의 결론과 같은 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $m, n \ge 0$이 정수이고 $F, G \in S$가 각각 $0$이 아닌 $m$차, $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이며 [[plane-algebraic-curve|공통인수]]가 없다고 하자. $S_d$와 $V_d$는 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 것이고 $d < 0$이면 $S_d = \{0\}$이다. $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]], 공통점은 [[bezout-inequality|베주 부등식]], "점 $P$에서 $F$와 $G$의 결합이다"는 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 것이다. $\mathbb{P}^2(k)$의 모든 공통점에서의 교점의 중복도의 합을 $\sigma$라 하자. $\sigma \le mn$이다.

(1)–(3)에서 $\sigma = mn$이라고 가정한다. $k = \mathbb{C}$이면 [[bezout-theorem|베주 정리]]에 의해 이 가정은 늘 채워진다.

1. (막스 뇌터의 정리) $e \ge 0$이 정수이고 $H \in S_e$라 하자. 모든 공통점에서 $H$가 $F$와 $G$의 결합인 것은 정확히
   $$
   H = AF + BG
   $$
   인 $A \in S_{e-m}$, $B \in S_{e-n}$이 있을 때이다. 이때 $A' \in S_{e-m}$, $B' \in S_{e-n}$도 $H = A'F + B'G$를 만족하는 것은 정확히 $A' = A + cG$, $B' = B - cF$인 $c \in S_{e-m-n}$이 있을 때이다. 특히 $e < m + n$이면 $A$와 $B$는 하나뿐이다.
2. (충분조건) $e \ge 0$이고 $H \in S_e$라 하자. 공통점 $P$마다 다음 가운데 하나 이상이 성립하면 $H = AF + BG$인 $A \in S_{e-m}$, $B \in S_{e-n}$이 있다. 공통점마다 성립하는 조건이 달라도 된다.
   - (가) $\mathsf{i}_P(F, G) = 1$이고 $H(P) = 0$이다.
   - (나) $P$가 $F$의 [[multiplicity-of-a-point-on-a-curve|단순점]]이고, $P$를 지나는 $F$의 기약인수가 $H$를 나누거나 $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$이다.
   - (다) $P$가 $G$의 단순점이고, $P$를 지나는 $G$의 기약인수가 $H$를 나누거나 $\mathsf{i}_P(G, H) \ge \mathsf{i}_P(F, G)$이다.
   - (라) $H = 0$이거나 $\mathsf{m}_P(H) \ge \mathsf{i}_P(F, G)$이다.
3. (차수가 낮을 때) $e \ge 0$이고 $H \in S_e$가 모든 공통점에서 $F$와 $G$의 결합이라 하자.
   - (i) $e < n$이면 $F \mid H$이고, $e < m$이면 $G \mid H$이다. $e < m$이고 $e < n$이면 $H = 0$이다.
   - (ii) $e = m = n$이면 $H = cF + c'G$인 $c, c' \in k$가 있다. $e = m = n \ge 1$이면 이 $c$, $c'$은 하나뿐이다.
4. (가정이 꼭 필요하다) $\sigma = mn$이라고 가정하지 않으면, 다음 두 조건은 서로 동치이다.
   - (ㄱ) $\sigma = mn$이다.
   - (ㄴ) 모든 정수 $e \ge 0$과, 모든 공통점에서 $F$와 $G$의 결합인 모든 $H \in S_e$에 대하여 $H \in FS + GS$이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$. Let $m, n \ge 0$ be integers, and let $F, G \in S$ be nonzero homogeneous polynomials of degrees $m$ and $n$ with no common factor. The notation $S_d$, $V_d$ is that of the entry on the quotient by two coprime homogeneous polynomials, with $S_d = \{0\}$ for $d < 0$. The number $\mathsf{i}_P(F, G)$ is the intersection multiplicity, common points are those of the entry on Bézout's inequality, and "a combination of $F$ and $G$ at the point $P$" is the notion of the entry on local membership. Let $\sigma$ be the sum of the intersection multiplicities over all common points in $\mathbb{P}^2(k)$. We have $\sigma \le mn$.

In (1)–(3) assume that $\sigma = mn$. If $k = \mathbb{C}$, this always holds by Bézout's theorem.

1. (Max Noether's theorem) Let $e \ge 0$ be an integer and $H \in S_e$. Then $H$ is a combination of $F$ and $G$ at every common point if and only if $H = AF + BG$ for some $A \in S_{e-m}$ and $B \in S_{e-n}$. In that case, $A' \in S_{e-m}$ and $B' \in S_{e-n}$ also satisfy $H = A'F + B'G$ if and only if $A' = A + cG$ and $B' = B - cF$ for some $c \in S_{e-m-n}$. In particular, $A$ and $B$ are unique if $e < m + n$.
2. (Sufficient conditions) Let $e \ge 0$ and $H \in S_e$. If at every common point $P$ at least one of the following holds, then $H = AF + BG$ for some $A \in S_{e-m}$ and $B \in S_{e-n}$. Different conditions may hold at different points.
   - (a) $\mathsf{i}_P(F, G) = 1$ and $H(P) = 0$.
   - (b) $P$ is a simple point of $F$, and either the irreducible factor of $F$ through $P$ divides $H$ or $\mathsf{i}_P(F, H) \ge \mathsf{i}_P(F, G)$.
   - (c) $P$ is a simple point of $G$, and either the irreducible factor of $G$ through $P$ divides $H$ or $\mathsf{i}_P(G, H) \ge \mathsf{i}_P(F, G)$.
   - (d) $H = 0$ or $\mathsf{m}_P(H) \ge \mathsf{i}_P(F, G)$.
3. (Low degrees) Let $e \ge 0$, and let $H \in S_e$ be a combination of $F$ and $G$ at every common point.
   - (i) If $e < n$, then $F \mid H$; if $e < m$, then $G \mid H$. If $e < m$ and $e < n$, then $H = 0$.
   - (ii) If $e = m = n$, then $H = cF + c'G$ for some $c, c' \in k$, and these are unique if moreover $e \ge 1$.
4. (The hypothesis is necessary) Without assuming $\sigma = mn$, the following are equivalent: (a) $\sigma = mn$; (b) for every integer $e \ge 0$, every $H \in S_e$ that is a combination of $F$ and $G$ at every common point belongs to $FS + GS$.
:::

## 직관

두 곡선 $F$, $G$의 공통점을 모두 지나는 곡선 $H$가 있을 때, $H$의 식이 $F$와 $G$의 식에서 나왔는지를 묻는 정리입니다. $H = AF + BG$이면 $H$는 당연히 모든 공통점을 지납니다. 거꾸로는 어떨까요. 지나는 것만으로는 모자라지만, 공통점마다 "그 점 가까이에서는 $F$와 $G$의 결합처럼 보인다"는 조건을 채우면 정말로 $F$와 $G$의 결합이라는 것이 (1)입니다. 점마다 따로 한 확인이 평면 전체의 식 하나로 모입니다.

왜 $\sigma = mn$이 필요한지는 실수에서 만나지 않는 직선과 원을 생각하면 보입니다. 공통점이 없으면 확인할 조건도 없으므로 모든 $H$가 조건을 채웁니다. 그런데 $1$은 직선의 식과 원의 식의 결합이 아닙니다. 확인할 점이 모자란 것입니다. $\sigma = mn$은 확인할 점이 빠짐없이 $k$ 위에 있다는 뜻이고, (4)는 이것이 꼭 필요한 만큼의 가정임을 말합니다.

"결합처럼 보인다"는 말은 그대로 확인하기 번거로우므로 (2)를 씁니다. 두 곡선이 공통점에서 접하지 않고 단순하게 만나면 $H$가 그 점을 지나는지만 보면 됩니다. 접하더라도 한쪽이 단순점이면, $H$가 그 곡선과 만나는 깊이를 다른 쪽이 만나는 깊이와 견주면 됩니다.

이 정리의 이름에 있는 막스 뇌터는 [[noetherian-ring|뇌터 환]]의 이름에 있는 에미 뇌터와 다른 사람입니다.

## 증명

:::idea
$d$를 $e$보다 크게 잡으면 베주 부등식의 (3)에서 $R_d = V_d$이다. $W \in S_{d-e}$를 $H$에 곱하면 $WH \in R_d = V_d$이고, 모든 $W$에 대하여 그러하므로 $W$를 지울 수 있다.
:::

:::hint
$H$가 모든 공통점에서 결합이면 $WH$도 그렇습니다. $W$의 차수를 크게 잡으면 $WH$에 대해서는 무엇을 알 수 있습니까?
:::

:::hint
$S_j$의 모든 $W$에서 $WH$가 $F$와 $G$의 결합일 때 $H$ 자신도 그렇다는 것은 어느 항목에서 증명했습니까?
:::

:::proof
"결합 항목"은 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]을 뜻한다. $P_1, \dots, P_r$이 모든 공통점을 한 번씩 늘어놓은 열이라 하자($r \ge 0$).

**(1)** $H = AF + BG$이면 $H \in FS + GS$이므로 결합 항목의 (4)의 (i)에 의해 $H$는 모든 공통점에서 결합이다.

거꾸로 $H$가 모든 공통점에서 결합이라 하자. 정수 $d$를 $d \ge e$, $d \ge m + n - 2$, $d \ge rmn - 1$이 되게 잡는다. $\sigma = mn$이므로 베주 부등식의 (3)에 의해, 모든 공통점에서 결합인 $S_d$의 원소는 $V_d$에 속한다. $W \in S_{d-e}$이면 $WH \in S_d$이고, 결합 항목의 (4)의 (i)에 의해 $WH$는 모든 공통점에서 결합이다. 따라서 모든 $W \in S_{d-e}$에서 $WH \in V_d$이고, [[saturation-of-two-coprime-forms|X, Y, Z를 곱하면 아이디얼에 드는 다항식]]의 (2)의 (ii)를 $j = d - e$로 쓰면 $H \in V_e$이다. 이것이 $A$, $B$가 있다는 뜻이다.

$H = AF + BG$이고 $A' \in S_{e-m}$, $B' \in S_{e-n}$이라 하자. $H = A'F + B'G$인 것은 $(A' - A)F + (B' - B)G = 0$인 것이다. 서로소인 두 동차다항식으로 나눈 몫의 차원의 (4)에 의해 이것은 $A' - A = cG$, $B' - B = -cF$인 $c \in S_{e-m-n}$이 있다는 것과 같다($c$가 이런 원소이면 등식이 성립하는 것은 바로 확인된다). $e < m + n$이면 $S_{e-m-n} = \{0\}$이므로 $A' = A$, $B' = B$이다.

**(2)** (가)–(라)가 저마다 "$H$가 $P$에서 결합이다"를 뜻함을 보이면 (1)에서 나온다. $M[0 : 0 : 1] = P$인 $M \in GL_3(k)$로 본 $P$에서의 $F$와 $G$의 식을 $f$, $g$라 하고, $h = (H \circ M)(X, Y, 1)$, $I = fA_0 + gA_0$이라 하자. 여기서 $A_0 = k[X, Y]$이고 $\mathfrak{m}^N \subseteq A_0$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 아이디얼이다. $\mathfrak{m}^N$은 $0$과, 차수가 $N$보다 작은 항이 없는 다항식으로 이루어진다.

(가) $H(P) = 0$이므로 $h(0, 0) = 0$, 곧 $h \in \mathfrak{m} \subseteq I + \mathfrak{m}^1$이다. $1 \ge \mathsf{i}_P(F, G)$이므로 결합 항목의 (3)의 (다)에 의해 $H$는 결합이다.

(나) [[order-along-a-curve-at-a-simple-point|단순점에서 곡선을 따라 잰 차수]]의 (6)에 의해 $H$는 결합이다. (다)는 $F$와 $G$를 바꾼 것이다. $\mathsf{i}_P(G, F) = \mathsf{i}_P(F, G)$이고([[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (2)의 (i)), $FS + GS = GS + FS$이므로 결합이라는 말은 $F$와 $G$의 순서와 무관하다.

(라) $H = 0$이면 분명하다. $H \ne 0$이고 $N = \mathsf{i}_P(F, G)$라 하자. [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 정의에 의해 $H \circ M = \sum_{i=0}^{e} H_iZ^{e-i}$이고 $H_i \in k[X, Y]$는 $i$차 동차다항식이며, $i < \mathsf{m}_P(H)$이면 $H_i = 0$이다. $h = \sum_i H_i$이고 $\mathsf{m}_P(H) \ge N$이므로 $h \in \mathfrak{m}^N \subseteq I + \mathfrak{m}^N$이다. 결합 항목의 (3)의 (다)에 의해 $H$는 결합이다.

**(3)** (1)의 $A$, $B$를 잡는다. (i) $e < n$이면 $B \in S_{e-n} = \{0\}$이므로 $H = AF$이다. $e < m$이면 마찬가지로 $H = BG$이다. 둘 다이면 $A = B = 0$이므로 $H = 0$이다. (ii) $A, B \in S_0$은 상수이다. $e = m = n \ge 1$이면 $e < m + n$이므로 (1)에 의해 하나뿐이다.

**(4)** (ㄱ)이면 (1)에 의해 (ㄴ)이다. (ㄴ)이 성립한다고 하자. 정수 $d$를 $d \ge 0$, $d \ge m + n - 2$, $d \ge rmn - 1$이 되게 잡고, 모든 공통점에서 결합인 $H \in S_d$ 전체를 $R_d$라 하자. (ㄴ)에 의해 $R_d \subseteq (FS + GS) \cap S_d$이고, 오른쪽은 $V_d$이다(서로소인 두 동차다항식으로 나눈 몫의 차원의 (3)의 (ii)). 베주 부등식의 (3)에 의해 $V_d \subseteq R_d$이므로 $R_d = V_d$이고 $\sigma = mn$이다.
:::

## 예시와 반례

:::example[네 점에서 만나는 두 이차곡선]
[[characteristic-of-a-ring|표수]]가 $2$가 아닌 체에서 $F = X^2 - Z^2$, $G = Y^2 - Z^2$이라 합시다. 공통점은 $[1 : 1 : 1]$, $[1 : -1 : 1]$, $[-1 : 1 : 1]$, $[-1 : -1 : 1]$의 넷이고 $mn = 4$입니다. 교점의 중복도는 $1$ 이상이고 합이 $4$ 이하이므로 모두 $1$이고 $\sigma = 4$입니다.

그러므로 이 네 점에서 $0$이 되는 동차다항식은 모두 $AF + BG$ 꼴입니다. 예컨대 $H = X^2Y^2 - Z^4$은 네 점에서 $0$이고, 실제로 $H = Y^2F + Z^2G$입니다. $X^2Y^2 - Z^4 = Z^2F + X^2G$이기도 합니다. 두 표현의 차는 (1)의 $c = -1$인 경우입니다. 네 점을 모두 지나는 이차곡선은 (3)의 (ii)에 의해 $cF + c'G$ 꼴뿐이고, 네 점을 모두 지나는 직선은 (3)의 (i)에 의해 없습니다.
:::

:::counterexample[공통점을 지나는 것만으로는 모자란 직선]
$F = YZ - X^2$, $G = Y$라 합시다. 아무 체에서나 공통점은 $O = [0 : 0 : 1]$ 하나이고 $\mathsf{i}_O(F, G) = 2 = mn$입니다. 직선 $H = X$는 $O$를 지나지만 $AF + BG$ 꼴이 아닙니다. $Y$에 $0$을 대입하면 $AF + BG$는 $X^2$의 배수가 되는데 $X$는 그렇지 않기 때문입니다. $O$는 두 곡선 모두의 단순점이지만 $\mathsf{i}_O(F, X) = 1 < 2$이고 $\mathsf{i}_O(G, X) = 1 < 2$이므로 (2)의 (나)와 (다)가 채워지지 않습니다. $H = X^2$은 $\mathsf{i}_O(G, X^2) = 2$이므로 (다)를 채우고, $X^2 = -F + ZG$입니다.
:::

:::counterexample[실수에서 만나지 않는 직선과 원]
$k = \mathbb{R}$이고 $F = Y - 2Z$, $G = X^2 + Y^2 - Z^2$이라 합시다. 실수점에서 $Y = 2Z$이면 $X^2 + 3Z^2 = 0$이므로 공통점이 없고 $\sigma = 0 < 2$입니다. $H = 1$은 공통점마다의 조건을 저절로 채우지만 $1 \notin FS + GS$입니다. $F$와 $G$의 상수항이 $0$이므로 $FS + GS$의 원소의 상수항은 모두 $0$입니다.
:::

## 확인 질문

:::check[$F$와 $G$가 모든 공통점에서 교점의 중복도가 $1$이고 $\sigma = mn$이면, $H$가 $AF + BG$ 꼴인지는 어떻게 확인합니까?]
모든 공통점에서 $H(P) = 0$인지만 보면 됩니다. 그러면 (2)의 (가)에 의해 $AF + BG$ 꼴입니다. 거꾸로 $H = AF + BG$이면 공통점에서 $0$입니다. 이때 $\sigma = mn$이라는 가정은 공통점이 서로 다른 $mn$개라는 뜻입니다.
:::

:::check[$m = 0$이면 정리는 무엇을 말합니까?]
$F$가 $0$이 아닌 상수이므로 공통점이 없고 $\sigma = 0 = mn$입니다. 확인할 점이 없으므로 모든 $H \in S_e$가 $AF + BG$ 꼴이어야 하고, 실제로 $B = 0$, $A = F^{-1}H$로 두면 됩니다.
:::
