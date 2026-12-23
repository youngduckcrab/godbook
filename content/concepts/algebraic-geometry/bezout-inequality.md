---
title: 베주 부등식
title_en: Bézout's Inequality
aliases: [두 곡선의 교점의 개수의 상한, 베주의 부등식, 공통인수의 판정, Bezout inequality, upper bound for the number of intersections of two plane curves]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14C17"]
level: undergrad
summary: 공통인수가 없는 m차, n차 동차다항식의 공통점은 유한 개이고, 그 점들에서의 교점의 중복도를 모두 더하면 mn 이하임을 아무 체에서나 증명한다. 합이 mn 에서 모자라는 만큼이 무엇의 차원인지도 밝히고, 공통점이 너무 많은 두 곡선에 공통인수가 있다는 판정을 얻는다.
requires: [field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, plane-algebraic-curve, quotient-by-two-coprime-forms, intersection-multiplicity, local-membership-at-a-point, properties-of-intersection-multiplicity, line-and-plane-curve, intersection-multiplicity-lower-bound, multiplicity-of-a-point-on-a-curve, dimension-over-a-field, basis-extension-over-a-field, finite-set, number-of-elements-is-unique, well-ordering-principle, finite-integral-domain-is-a-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: Bézout's theorem 장, Non-radical ideals 절, tex/alg-geom/bezout.tex:16–57; Applications 절, :443–449, Corollary [Bézout's theorem for curves]; 장 끝의 문제 [USA TST 2016/6], :549–578"
    checked: original
    note: "출처는 복소수 위의 사영평면에서 공통인 기약 성분이 없는 두 곡선의 교점의 개수가 차수의 곱 이하라고 진술한다. 힐베르트 함수로 증명한 일반 차원의 베주 정리의 따름이다. (1)은 같은 개수의 상한을 아무 체에서 말하고, (2)는 교점마다 중복도를 넣어 센다. :16–57 은 포물선 zy = x² 이 y = z 와 두 점에서, y = 0 과 겹친 점 하나에서 만나는 것을 보인다. 예시 '실수 위에서 포물선과 수평선'의 c = 1 과 c = 0 인 경우이다. 장 끝의 문제의 풀이는 두 삼차곡선의 공통점이 많아야 아홉이라는 것으로 답을 정한다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "1절 Introduction, p.2, Theorem 1 다음 문단"
    checked: original
    note: "출처는 대수적 폐포 위의 등식 Theorem 1 에서 z = 1 로 둔 좌표평면의 교점이 많아야 mn 개라는 것을 끌어낸다. 이 항목은 등식을 쓰지 않고 부등식을 먼저 증명한다."
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, Theorem 7 의 증명, p.11"
    checked: original
    note: "출처는 삼차곡선이 직선과 '4 > (3)(1)' 개의 점에서 만나면 직선이 그 곡선의 성분이라고 하고, 다섯 점을 함께 지나는 두 이차곡선이 성분을 함께 갖는다고도 한다(확인 질문 '두 이차곡선이 서로 다른 다섯 점에서 만나면 두 곡선은 같습니까?'). (4)가 이 논법을 일반으로 적은 것이다. p.9 는 포물선 yz = x² 과 직선 y = t²z 가 두 점에서 만나고 t 가 0 으로 가면 두 점이 하나로 모이는 것으로 중복도 2 를 설명한다. 예시 '실수 위에서 포물선과 수평선'의 두 곡선이다."
  - ref: katz-curves-in-cages
    loc: "1절 Introduction, p.1"
    checked: original
    note: "출처는 공통인 성분이 없는 d차, e차 평면곡선의 교점이 많아야 d · e 개라고 증명 없이 적는다. (1)이 이것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $m, n \ge 0$이 정수이고 $F, G \in S$가 각각 $0$이 아닌 $m$차, $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. 공통인수, $F(P) = 0$이라는 말은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, $S_d$와 $V_d$는 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 것이다. $\mathsf{i}_P(F, G)$와 그것이 정해진다는 말은 [[intersection-multiplicity|교점의 중복도]], "점 $P$에서 $F$와 $G$의 결합이다"는 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 것이다. $F(P) = G(P) = 0$인 $P \in \mathbb{P}^2(k)$를 $F$와 $G$의 **공통점**이라 한다.

(1)–(3)에서 $F$와 $G$에 공통인수가 없다고 하자. 그러면 모든 점 $P$에서 $\mathsf{i}_P(F, G)$가 정해진다.

1. (유한 개) $F$와 $G$의 공통점 전체의 집합은 [[finite-set|유한집합]]이고 원소의 개수가 $mn$ 이하이다.
2. (부등식) $r \ge 0$이고 $P_1, \dots, P_r$이 $\mathbb{P}^2(k)$의 서로 다른 점이면
   $$
   \begin{aligned}
   &\mathsf{i}_{P_1}(F, G) + \cdots \\
   &\quad + \mathsf{i}_{P_r}(F, G) \le mn
   \end{aligned}
   $$
   이다. 특히 모든 공통점에서의 교점의 중복도의 합은 $mn$ 이하이다.
3. (모자라는 만큼) $P_1, \dots, P_r$이 모든 공통점을 한 번씩 늘어놓은 열이고($r \ge 0$) $\sigma$가 이 점들에서의 교점의 중복도의 합이라 하자. $d$가 $d \ge 0$, $d \ge m + n - 2$, $d \ge rmn - 1$인 정수이고, $R_d$가 모든 공통점에서 $F$와 $G$의 결합인 $H \in S_d$ 전체의 집합이라 하자. $r = 0$이면 $R_d = S_d$이다. $R_d$는 $S_d$의 부분공간이고 $V_d \subseteq R_d$이며
   $$
   mn - \sigma = \dim_k R_d - \dim_k V_d
   $$
   이다. 따라서 $\sigma = mn$인 것은 정확히 $R_d = V_d$일 때이다.

(4)와 (5)에서는 $F$와 $G$에 공통인수가 있어도 된다.

4. (공통인수의 판정) $P_1, \dots, P_r$이 서로 다른 점이고 $e_1, \dots, e_r \ge 1$이 정수이며, 각 $i$에서 $\mathsf{i}_{P_i}(F, G)$가 정해지지 않거나 $e_i$ 이상이라 하자. $e_1 + \cdots + e_r > mn$이면 $F$와 $G$에 공통인수가 있다. 특히 서로 다른 공통점이 $mn$개보다 많으면 공통인수가 있다. 이때 $F$가 기약이면 $F \mid G$이다.
5. (점의 중복도로 쓴 꼴) $P_1, \dots, P_r$이 서로 다른 점이고
   $$
   \begin{aligned}
   &\mathsf{m}_{P_1}(F)\,\mathsf{m}_{P_1}(G) + \cdots \\
   &\quad + \mathsf{m}_{P_r}(F)\,\mathsf{m}_{P_r}(G) > mn
   \end{aligned}
   $$
   이면 $F$와 $G$에 공통인수가 있다. $\mathsf{m}_P$는 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도]]이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$. Let $m, n \ge 0$ be integers, and let $F, G \in S$ be nonzero homogeneous polynomials of degrees $m$ and $n$. Common factors and the condition $F(P) = 0$ are those of the entry on plane algebraic curves; $S_d$ and $V_d$ are those of the entry on the quotient by two coprime homogeneous polynomials; $\mathsf{i}_P(F, G)$ is the intersection multiplicity, and "$H$ is a combination of $F$ and $G$ at the point $P$" is the notion of the entry on local membership. A point $P \in \mathbb{P}^2(k)$ with $F(P) = G(P) = 0$ is called a common point of $F$ and $G$.

In (1)–(3) assume that $F$ and $G$ have no common factor. Then $\mathsf{i}_P(F, G)$ is defined at every point $P$.

1. (Finiteness) The set of common points of $F$ and $G$ is finite and has at most $mn$ elements.
2. (Inequality) If $r \ge 0$ and $P_1, \dots, P_r$ are distinct points of $\mathbb{P}^2(k)$, then $\mathsf{i}_{P_1}(F, G) + \cdots + \mathsf{i}_{P_r}(F, G) \le mn$. In particular, the sum of the intersection multiplicities over all common points is at most $mn$.
3. (The defect) Let $P_1, \dots, P_r$ list every common point exactly once ($r \ge 0$), and let $\sigma$ be the sum of the intersection multiplicities at these points. Let $d$ be an integer with $d \ge 0$, $d \ge m + n - 2$ and $d \ge rmn - 1$, and let $R_d$ be the set of all $H \in S_d$ that are combinations of $F$ and $G$ at every common point. If $r = 0$, then $R_d = S_d$. The set $R_d$ is a subspace of $S_d$, $V_d \subseteq R_d$, and $mn - \sigma = \dim_k R_d - \dim_k V_d$. Hence $\sigma = mn$ if and only if $R_d = V_d$.

In (4) and (5) we allow $F$ and $G$ to have a common factor.

4. (Criterion for a common factor) Let $P_1, \dots, P_r$ be distinct points and $e_1, \dots, e_r \ge 1$ integers such that, for each $i$, either $\mathsf{i}_{P_i}(F, G)$ is not defined or it is at least $e_i$. If $e_1 + \cdots + e_r > mn$, then $F$ and $G$ have a common factor. In particular, they have a common factor if there are more than $mn$ distinct common points. In that case $F \mid G$ if $F$ is irreducible.
5. (In terms of multiplicities of points) If $P_1, \dots, P_r$ are distinct points and $\mathsf{m}_{P_1}(F)\,\mathsf{m}_{P_1}(G) + \cdots + \mathsf{m}_{P_r}(F)\,\mathsf{m}_{P_r}(G) > mn$, then $F$ and $G$ have a common factor. Here $\mathsf{m}_P$ is the multiplicity of a point on a curve.
:::

## 직관

앞 단원에서 준비한 두 셈을 이어 붙이면 이 부등식이 됩니다. $d$가 크면 $\dim_k S_d - \dim_k V_d$는 언제나 $mn$입니다. 이것은 "$H$가 $aF + bG$ 꼴일 것"이 $H \in S_d$에 거는 조건의 개수라고 읽을 수 있습니다. 한편 공통점마다 "그 점에서 $F$와 $G$의 결합일 것"은 교점의 중복도만큼의 조건이고, $d$가 크면 서로 다른 점의 조건들은 서로 무관합니다.

$aF + bG$ 꼴이면 모든 점에서 결합입니다. 그러므로 점마다의 조건을 모두 모은 것은 앞의 조건보다 약하고, 개수도 더 많을 수 없습니다. 이것이 (2)입니다. (3)은 두 개수의 차를 그대로 적은 것입니다. 점마다 결합이지만 $aF + bG$ 꼴은 아닌 다항식이 얼마나 있는지가 그 차입니다.

(4)와 (5)는 (2)를 거꾸로 읽은 것이고, 쓸 때는 이 꼴이 편합니다. 차수가 낮은 두 곡선이 많은 점에서 만나거나 몇 점에서 깊이 만나면, 두 곡선은 어떤 곡선을 함께 품을 수밖에 없습니다. 한쪽이 직선일 때는 [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에서 이미 본 사실입니다.

## 증명

:::idea
$d$를 크게 잡고 $V_d \subseteq R_d \subseteq S_d$의 차원을 견준다. $S_d$와 $V_d$의 차원의 차는 $mn$이고, $S_d$와 $R_d$의 차원의 차는 교점의 중복도의 합이다. 유한 개라는 것은 서로 다른 공통점의 열의 길이에 상한이 있다는 데서 나온다.
:::

:::hint
$aF + bG$ 꼴인 다항식은 모든 점에서 $F$와 $G$의 결합입니다. 두 조건을 만족하는 다항식의 공간 가운데 어느 쪽이 더 큽니까?
:::

:::hint
공통점에서는 교점의 중복도가 $1$ 이상입니다. 공통점 가운데 서로 다른 $r$개를 골랐을 때 (2)는 $r$에 대하여 무엇을 말합니까?
:::

:::proof
"중복도 항목"은 [[intersection-multiplicity|교점의 중복도]], "결합 항목"은 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]], "몫 항목"은 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]을 뜻한다. (1)–(3)에서는 $F$와 $G$에 공통인수가 없으므로 $F$와 $G$의 공통인수가 지나는 점도 없고, 모든 점에서 $\mathsf{i}_P(F, G)$가 정해진다.

*준비.* $P_1, \dots, P_r$이 서로 다른 점이고 $d \ge 0$, $d \ge m + n - 2$, $d \ge rmn - 1$이라 하자. 모든 $P_i$에서 $F$와 $G$의 결합인 $H \in S_d$ 전체의 집합을 $R$이라 하면 $R$은 $S_d$의 부분공간이고 $V_d \subseteq R$이며

$$
\begin{aligned}
&\mathsf{i}_{P_1}(F, G) + \cdots + \mathsf{i}_{P_r}(F, G) \\
&\quad = mn - \dim_k R + \dim_k V_d \quad (*)
\end{aligned}
$$

임을 보인다. 몫 항목의 (3)의 (ii)에 의해 $V_d = (FS + GS) \cap S_d$이고, 같은 항목의 (5)의 (ii)에 의해 $\dim_k S_d - \dim_k V_d = mn$이다. $r = 0$이면 $R = S_d$이므로 $(*)$의 양쪽이 $0$이다. $r \ge 1$이라 하자. 중복도 항목의 (4)에 의해 모든 $i$에서 $\mathsf{i}_{P_i}(F, G) \le mn$이다. 그러므로 결합 항목의 (5)를 $N = mn$으로 쓸 수 있다. $R$은 $S_d$의 부분공간이고 $V_d$를 포함하며, $d \ge Nr - 1$이므로 $\dim_k S_d - \dim_k R$은 교점의 중복도의 합과 같다. 두 등식에서 $(*)$가 나온다.

**(2)** $d$를 $0$, $m + n - 2$, $rmn - 1$ 가운데 가장 큰 수로 잡고 준비의 $R$을 쓰자. $V_d \subseteq R$이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\dim_k V_d \le \dim_k R$이다. $(*)$에 의해 합은 $mn$ 이하이다.

**(1)** $P_1, \dots, P_r$이 서로 다른 공통점이면 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)에 의해 각 $\mathsf{i}_{P_i}(F, G)$가 $1$ 이상이므로, (2)에 의해 $r \le mn$이다. 서로 다른 공통점의 열의 길이가 되는 정수 전체의 집합은 빈 열의 길이 $0$을 품고 $mn$보다 큰 수를 품지 않는다. [[well-ordering-principle|정렬 원리]]의 (나)에 의해 이 집합에는 최대 원소 $r$이 있다. 길이가 $r$인 서로 다른 공통점의 열 $P_1, \dots, P_r$을 잡자. 이 열에 없는 공통점이 있으면 그것을 덧붙여 길이 $r + 1$인 열을 얻으므로 모순이다. 따라서 공통점 전체의 집합은 $\{P_1, \dots, P_r\}$이고 [[number-of-elements-is-unique|원소의 개수]]가 $r \le mn$이다.

이제 (2)의 뒷부분은 앞부분을 공통점을 모두 늘어놓은 열에 쓴 것이다.

**(3)** 준비에서 $P_1, \dots, P_r$을 공통점을 모두 늘어놓은 열로 두면 $R = R_d$이고 $(*)$가 구하는 등식이다. $V_d \subseteq R_d$이므로 두 차원이 같은 것은 정확히 $V_d = R_d$일 때이다(기저로 늘리기와 줄이기의 (5)).

**(4)** 공통인수가 없다고 하자. 그러면 모든 $i$에서 $\mathsf{i}_{P_i}(F, G)$가 정해지므로 가정에 의해 $e_i$ 이상이고, 그 합은 $mn$보다 크다. 이것은 (2)와 어긋난다. $P_1, \dots, P_r$이 서로 다른 공통점이고 $r > mn$이면 모든 $e_i$를 $1$로 둔다. 교점의 중복도의 성질의 (1)에 의해 가정이 채워진다. $F$가 기약이고 $G$와 공통인수를 가지면 [[plane-algebraic-curve|사영평면의 대수곡선]]의 (5)에 의해 $F \mid G$이다.

**(5)** 공통인수가 없다고 하자. [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (1)에 의해 모든 $i$에서 $\mathsf{m}_{P_i}(F)\,\mathsf{m}_{P_i}(G) \le \mathsf{i}_{P_i}(F, G)$이다. (2)에 의해 왼쪽의 합은 $mn$ 이하이므로 가정과 어긋난다.
:::

## 예시와 반례

:::example[실수 위에서 포물선과 수평선]
$k = \mathbb{R}$이고 $F = YZ - X^2$, $G = Y - cZ$라 합시다. $mn = 2$입니다. $Z = 0$인 공통점은 $Y = 0$, $X = 0$이 되어 없으므로, 공통점은 $x^2 = c$인 $[x : c : 1]$입니다.

- $c > 0$이면 공통점이 둘이고 교점의 중복도는 각각 $1$입니다. 합이 $2$입니다.
- $c = 0$이면 공통점은 $[0 : 0 : 1]$ 하나입니다. $G = Y$는 이 점에서의 접선이고 교점의 중복도는 $2$입니다.
- $c < 0$이면 공통점이 없고 합은 $0$입니다.

셋째 경우에 (3)의 두 차원을 $d = 1$에서 세어 봅시다. $r = 0$이므로 $R_1 = S_1$은 $3$차원이고, $V_1$은 $Y - cZ$의 상수배 전체라서 $1$차원입니다. 차는 $2 = mn - 0$입니다.
:::

:::example[깊이 만나는 두 이차곡선]
두 이차곡선이 네 점에서 만나고 그 가운데 한 점에서 접선도 같다고 합시다. 접선이 같은 점에서는 교점의 중복도가 정해지지 않거나 $2$ 이상입니다([[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (3)). 나머지 세 점에서는 정해지지 않거나 $1$ 이상입니다. $2 + 1 + 1 + 1 = 5 > 4$이므로 (4)에 의해 두 이차곡선은 공통인수를 갖습니다. 둘 가운데 하나가 기약이면 두 곡선은 같습니다.
:::

:::counterexample[공통인수가 있는데 공통점이 $mn$개보다 많지 않은 두 곡선]
$k$가 원소가 둘인 [[finite-integral-domain-is-a-field|체]] $\mathbb{Z}_2$이고 $F = XY$, $G = XZ$라 합시다. 공통점은 직선 $x = 0$의 세 점과 $[1 : 0 : 0]$으로 모두 넷이고, $mn = 4$입니다. $X$가 공통인수이지만 공통점은 $mn$개를 넘지 않습니다. (4)는 공통인수가 있기 위한 충분조건일 뿐입니다. $k$가 유한집합이 아니면 직선 $x = 0$에 점이 무한히 많으므로 이 $F$와 $G$의 공통점은 $mn$개보다 많습니다.
:::

## 확인 질문

:::check[$F$가 $0$이 아닌 상수이면 (1)–(3)은 무엇을 말합니까?]
$m = 0$이므로 $mn = 0$입니다. $F$가 $0$이 되는 점이 없어 공통점은 없고, 모든 점에서 $\mathsf{i}_P(F, G) = 0$입니다. $V_d = S_d$이고 $R_d = S_d$이므로 (3)의 양쪽은 $0$입니다.
:::

:::check[두 이차곡선이 서로 다른 다섯 점에서 만나면 두 곡선은 같습니까?]
꼭 그렇지는 않습니다. $5 > 4$이므로 공통인수가 있습니다. 한쪽이 기약이면 그쪽이 다른 쪽을 나누고, 차수가 같으므로 두 곡선은 같습니다. 그러나 $XY$와 $XZ$처럼 직선 하나를 함께 품는 서로 다른 두 이차곡선은, $k$가 원소가 넷 이상인 체이면 그 직선에서만 이미 다섯 점 이상에서 만납니다.
:::
