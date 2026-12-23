---
title: 특이점의 개수의 한계
title_en: A Bound on the Number of Singular Points of a Plane Curve
aliases: [기약곡선의 특이점의 개수, 특이점은 몇 개까지, 특이점의 중복도의 한계, number of singular points of a plane curve, bound on double points]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14H20"]
level: undergrad
summary: 단순점이 하나라도 있는 기약인 d차 곡선의 특이점은 많아야 (d−1)(d−2)/2개임을 아무 체에서 증명한다. 단순점이 없을 때와 곡선이 기약이 아닐 때의 한계도 구하고, 복소수 위에서는 단순점이 늘 있음을 보인다. 특이점마다 중복도를 넣어 센 더 정확한 부등식으로 진술하고 등호가 되는 곡선을 든다.
requires: [field, complex-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, characteristic-of-a-ring, frobenius-map, projective-plane-over-a-field, lines-in-the-projective-plane, homogenization, formal-partial-derivatives, plane-algebraic-curve, points-of-a-plane-curve, multiplicity-of-a-point-on-a-curve, singular-point-examples, quotient-by-two-coprime-forms, subspace-sum-over-a-field, dimension-over-a-field, intersection-multiplicity, intersection-multiplicity-lower-bound, order-along-a-curve-at-a-simple-point, bezout-inequality, bezout-theorem, linear-systems-of-plane-curves, classification-of-conics, eisenstein-criterion]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, 식 (1)과 그 뒤의 문단, p.10"
    checked: original
    note: "출처는 d차 곡선의 계수의 개수와, 점 하나를 지난다는 조건이 계수에 대한 일차방정식 하나라는 것을 적는다. (2)의 증명은 이 셈을 d − 1 차 곡선에 쓴다. 특이점에서는 중복도에 맞춘 조건을, 단순점 하나에서는 곡선 F 를 따라 여러 번 만난다는 조건을 준다."
  - ref: katz-curves-in-cages
    loc: "3절 high degree curves in cages, p.8"
    checked: original
    note: "출처는 (d² + 3d)/2 개의 점이 주어지면 그 점을 모두 지나는 d차 곡선이 있다는 것을 계수의 개수로 설명한다. d 를 d − 1 로 바꾸면 (d − 1)(d + 2)/2 이고, (2)의 증명에서 특이점과 단순점에 나누어 주는 조건의 개수가 이 수이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Remark 10.2, p.40; 20절 Rational surfaces. Del Pezzo surfaces., k = 7, 8 인 경우, p.93"
    checked: original
    note: "출처는 두 복소 곡선의 합집합이 교점에서 특이하다고 적는다. (4)와 (5)의 (ii)는 이런 특이점을 중복도까지 넣어 센 것이다. p.93 은 점 여덟 개를 정할 때 나오는 곡선으로, 한 점에서 특이한 삼차곡선, 세 점에서 특이한 사차곡선, 여섯 점에서 특이한 오차곡선을 증명 없이 든다. 1, 3, 6 은 d = 3, 4, 5 일 때 (2)의 한계 (d − 1)(d − 2)/2 와 같은 수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 곡선, 기약, 기약인수, 겹친 인수, 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, 중복도 $\mathsf{m}_P(F)$, 단순점, 특이점은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. 편도함수는 [[formal-partial-derivatives|형식적 편도함수와 오일러의 등식]]의 $\partial_XF$, $\partial_YF$, $\partial_ZF$이다. $\mathbb{C}$는 [[complex-field|복소수체]]이다.

$F$가 $k$ 위의 $d$차 곡선이고($d \ge 1$), $r \ge 0$이며 $P_1, \dots, P_r$이 [[projective-plane-over-a-field|체 위의 사영평면]] $\mathbb{P}^2(k)$의 서로 다른 점이라 하자. $m_i = \mathsf{m}_{P_i}(F)$라 하고
$$
\sigma = \sum_{i=1}^{r} m_i(m_i - 1)
$$
이라 한다. $F$의 특이점이 아닌 점의 항은 $0$이고 특이점의 항은 $2$ 이상이므로, $P_1, \dots, P_r$ 가운데 특이점은 많아야 $\frac{\sigma}{2}$개이다. 다음이 성립한다.

1. (기약곡선) $F$가 기약이고 $F$의 편도함수 가운데 $0$이 아닌 것이 있으면
   $$
   \sigma \le d(d - 1)
   $$
   이다. 따라서 $F$의 특이점은 유한 개이고 많아야 $\frac{d(d-1)}{2}$개이다. $F$가 기약이고 다음 가운데 하나가 성립하면 $0$이 아닌 편도함수가 있다.
   - (i) $\operatorname{char} k = 0$이다([[characteristic-of-a-ring|환의 표수]]).
   - (ii) $k$가 유한집합이다.
   - (iii) $F$의 단순점이 $\mathbb{P}^2(k)$에 있다.
2. (단순점이 있는 기약곡선) $F$가 기약이고 $F$의 단순점이 $\mathbb{P}^2(k)$에 하나라도 있으면
   $$
   \sigma \le (d - 1)(d - 2)
   $$
   이다. 따라서 $F$의 특이점은 많아야 $\frac{(d-1)(d-2)}{2}$개이다. 특히 $d \le 2$이면 $F$는 특이점이 없다.
3. (복소수) $k = \mathbb{C}$이고 $F$가 기약이면 $F$의 단순점은 무한히 많다. 따라서 (2)의 결론이 늘 성립한다.
4. (기약이 아닌 곡선) $F$가 겹친 인수를 갖지 않고 $F = H_1 \cdots H_s$이며 $s \ge 1$이고 $H_1, \dots, H_s$가 기약이라 하자.
   - (i) $H_j$마다 $0$이 아닌 편도함수가 있으면 $\sigma \le d(d - 1)$이다.
   - (ii) $H_j$마다 단순점이 $\mathbb{P}^2(k)$에 있으면 $\sigma \le (d - 1)(d - 2) + 2(s - 1)$이다.
   - (iii) $k = \mathbb{C}$이면 (i)과 (ii)의 가정이 늘 채워진다. 이때 $\sigma = d(d - 1)$인 $P_1, \dots, P_r$이 있는 것은 정확히 $F$가 서로 다른 $d$개의 직선의 식의 곱일 때이다.
5. (등호가 되는 곡선)
   - (i) $d \ge 2$이면 $F = Y^{d-1}Z - X^d$은 아무 체에서나 기약이고 $[1 : 1 : 1]$을 단순점으로 가지며 $\mathsf{m}_{[0 : 0 : 1]}(F) = d - 1$이다. 따라서 점 $[0 : 0 : 1]$ 하나로 $\sigma = (d - 1)(d - 2)$가 된다.
   - (ii) $k$가 아무 체이고 $F$가 서로 다른 $d$개의 직선의 식의 곱이면 $F$의 특이점은 유한 개이고, $P_1, \dots, P_r$이 특이점을 모두 늘어놓은 것일 때 $\sigma = d(d - 1)$이다.
6. (겹친 인수) $G \in S$가 $1$차 이상인 동차다항식이고 $G^2 \mid F$이면 $G$ 위의 점은 모두 $F$의 특이점이다. $k = \mathbb{C}$이면 이때 $F$의 특이점은 무한히 많다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates. Curves, irreducible curves, irreducible factors, repeated factors and the equation of a line are those of the entry on algebraic curves in the projective plane; the multiplicity $\mathsf{m}_P(F)$, simple points and singular points are those of the entry on the multiplicity of a point on a curve. The partial derivatives are the formal ones $\partial_XF$, $\partial_YF$, $\partial_ZF$, and $\mathbb{C}$ is the field of complex numbers.

Let $F$ be a curve of degree $d$ over $k$ ($d \ge 1$), let $r \ge 0$, and let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$. Put $m_i = \mathsf{m}_{P_i}(F)$ and
$$
\sigma = \sum_{i=1}^{r} m_i(m_i - 1).
$$
The term of a point that is not a singular point of $F$ is $0$, and the term of a singular point is at least $2$, so at most $\frac{\sigma}{2}$ of $P_1, \dots, P_r$ are singular points. The following hold.

1. (Irreducible curves) If $F$ is irreducible and some partial derivative of $F$ is not $0$, then
   $$
   \sigma \le d(d - 1).
   $$
   Hence $F$ has finitely many singular points, at most $\frac{d(d-1)}{2}$. If $F$ is irreducible and one of the following holds, there is a nonzero partial derivative.
   - (i) $\operatorname{char} k = 0$.
   - (ii) $k$ is a finite set.
   - (iii) $F$ has a simple point in $\mathbb{P}^2(k)$.
2. (Irreducible curves with a simple point) If $F$ is irreducible and has at least one simple point in $\mathbb{P}^2(k)$, then
   $$
   \sigma \le (d - 1)(d - 2).
   $$
   Hence $F$ has at most $\frac{(d-1)(d-2)}{2}$ singular points. In particular, $F$ has no singular point if $d \le 2$.
3. (Complex numbers) If $k = \mathbb{C}$ and $F$ is irreducible, then $F$ has infinitely many simple points. Hence the conclusion of (2) always holds.
4. (Curves that need not be irreducible) Suppose that $F$ has no repeated factor and $F = H_1 \cdots H_s$ with $s \ge 1$ and $H_1, \dots, H_s$ irreducible.
   - (i) If each $H_j$ has a nonzero partial derivative, then $\sigma \le d(d - 1)$.
   - (ii) If each $H_j$ has a simple point in $\mathbb{P}^2(k)$, then $\sigma \le (d - 1)(d - 2) + 2(s - 1)$.
   - (iii) If $k = \mathbb{C}$, the assumptions of (i) and (ii) always hold. In this case there are $P_1, \dots, P_r$ with $\sigma = d(d - 1)$ if and only if $F$ is a product of equations of $d$ distinct lines.
5. (Curves attaining equality)
   - (i) If $d \ge 2$, then over any field $F = Y^{d-1}Z - X^d$ is irreducible, has $[1 : 1 : 1]$ as a simple point, and satisfies $\mathsf{m}_{[0 : 0 : 1]}(F) = d - 1$. Hence the single point $[0 : 0 : 1]$ gives $\sigma = (d - 1)(d - 2)$.
   - (ii) If $k$ is any field and $F$ is a product of equations of $d$ distinct lines, then $F$ has finitely many singular points, and $\sigma = d(d - 1)$ when $P_1, \dots, P_r$ lists all of them.
6. (Repeated factors) If $G \in S$ is homogeneous of degree at least $1$ and $G^2 \mid F$, then every point on $G$ is a singular point of $F$. If $k = \mathbb{C}$, then $F$ has infinitely many singular points in this case.
:::

## 직관

기약곡선 $F$의 특이점을 모두 지나는 다른 곡선 $G$를 하나 잡으면, 두 곡선은 특이점마다 여러 번 만납니다. 베주 부등식은 만나는 횟수의 합이 두 차수의 곱을 넘지 못한다고 말하므로 특이점이 너무 많을 수 없습니다. 특이점에서 만나는 횟수가 같다면, $G$의 차수가 낮을수록 그리고 다른 곳에서도 많이 만날수록 한계가 좋아집니다.

(1)은 $G$로 편도함수를 씁니다. 차수는 $d - 1$이고, 특이점에서 저절로 $0$이 됩니다. (2)는 같은 차수에서 $G$를 직접 만듭니다. $d - 1$차 곡선의 계수에는 자유가 $\frac{d(d+1)}{2}$만큼 있습니다. 특이점마다 필요한 만큼을 쓰고도 자유가 남으므로, 남은 것을 모두 단순점 하나에 써서 $G$가 거기서 $F$와 되도록 여러 번 만나게 합니다. 이 여분의 교점이 한계를 $d(d-1)$에서 $(d-1)(d-2)$로 낮춥니다.

단순점이 있다는 가정은 여분의 조건을 둘 자리를 얻는 데에 쓰입니다. 자유가 모자라지 않다는 것을 (1)에서 가져올 때에도, 편도함수가 모두 $0$은 아니라는 것을 이 가정이 보장합니다. 점은 바탕체 안에서 찾아야 합니다. 복소수 위에서는 늘 있지만 실수나 유리수, 유한체에서는 곡선 위의 점이 모두 특이점일 수 있고, 그때는 한계 $(d-1)(d-2)$를 넘기도 합니다. 필요한 단순점은 하나뿐이고 체의 크기는 상관없습니다.

기약이 아닌 곡선에서는 조각끼리 만나는 점이 특이점으로 더해집니다. 조각이 많을수록 한계가 커지고, 모두 직선으로 쪼개질 때 가장 큽니다.

## 증명

:::idea
$d - 1$차 동차다항식 $G$를 잡아 $F$와의 교점을 베주 부등식으로 센다. (1)에서는 $G$가 편도함수이다. (2)에서는 특이점에서 중복도가 $m_i - 1$ 이상이고 단순점 하나에서 $F$를 따라 잰 차수가 큰 $G$를, 두 부분공간의 차원을 비교해 찾는다. (4)는 기약인수마다 (1)이나 (2)를 쓰고 인수끼리의 교점을 더한다.
:::

:::hint
(1)에서 $D$가 $0$이 아닌 편도함수이면 $D$의 차수는 얼마입니까? $P_i$에서 $D$의 중복도는 적어도 얼마입니까?
:::

:::hint
(2)에서 $S_{d-1}$의 두 부분공간의 차원의 합이 $S_{d-1}$의 차원보다 크면 두 부분공간에 공통인 $0$이 아닌 원소가 있습니다. 단순점에 조건을 몇 개까지 줄 수 있습니까?
:::

:::proof
"중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]을, "대수곡선 항목"은 [[plane-algebraic-curve|사영평면의 대수곡선]]을 뜻한다. $e \ge 0$에 대하여 $S_e$는 $e$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체에 $0$을 넣은 벡터공간이고 $2\dim_k S_e = (e + 1)(e + 2)$이다([[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 (2)). $m \ge 0$이 정수이면 $m(m - 1) \ge 0$이고, $m \le 1$이면 $m(m - 1) = 0$이다.

**(1)의 증명.** $D$가 $0$이 아닌 편도함수라 하자. 형식적 편도함수와 오일러의 등식의 (5)에 의해 $D$는 $d - 1$차 동차다항식이다. $D$의 차수가 $F$의 차수보다 작으므로 $F \nmid D$이고, $F$가 기약이므로 대수곡선 항목의 (5)에 의해 $F$와 $D$에 공통인수가 없다. 중복도 항목의 (7)의 (iii)에 의해 $\mathsf{m}_{P_i}(D) \ge m_i - 1$이다. [[bezout-inequality|베주 부등식]]의 (5)에 의해 공통인수가 없는 두 곡선에서 중복도의 곱의 합은 차수의 곱 이하이므로
$$
\begin{aligned}
\sigma &\le \sum_{i=1}^{r} m_i\,\mathsf{m}_{P_i}(D) \\
&\le d(d - 1)
\end{aligned}
$$
이다. 서로 다른 특이점을 아무렇게나 늘어놓아도 $\sigma \le d(d - 1)$이므로 그 개수는 $\frac{d(d-1)}{2}$ 이하이다.

이제 $0$이 아닌 편도함수가 있는 세 경우를 보인다. (i)은 형식적 편도함수와 오일러의 등식의 (6)의 (i)이고, (iii)은 중복도 항목의 (6)의 (i)이다. (ii) $k$가 유한집합이고 편도함수가 모두 $0$이라 하자. 유한군 $(k, +)$에서 $1$의 위수는 유한하므로 $\operatorname{char} k$는 $0$이 아니고, 환의 표수의 (3)에 의해 소수 $p$이다. $S$의 표수도 그 항목의 (5)의 (ii)에 의해 $p$이다. 형식적 편도함수와 오일러의 등식의 (6)의 (ii)에 의해 $F$에 나타나는 단항식의 지수는 모두 $p$의 배수이고, [[frobenius-map|프로베니우스 사상]]의 (3)에 의해 $F$의 계수는 모두 $k$의 원소의 $p$제곱이다. 따라서 $F$의 항은 저마다 $S$의 원소의 $p$제곱이고, 프로베니우스 사상의 (1)에 의해 $F$ 자신도 어떤 $E \in S$의 $p$제곱이다. $F$는 상수가 아니므로 $E$도 상수가 아니고, $p \ge 2$이므로 $F$는 기약이 아니다. 가정과 어긋난다.

**(2)의 증명.** $Q$가 $F$의 단순점이라 하자. $d = 1$이면 중복도 항목의 (2)의 (i)에 의해 $m_i \le 1$이므로 $\sigma = 0$이고 결론이 성립한다. $d \ge 2$라 하자. $m_i \le 1$인 점을 빼도 $\sigma$는 같으므로 모든 $m_i \ge 2$라고 해도 된다. 그러면 $Q$는 $P_1, \dots, P_r$과 다르다.

$m_i(m_i - 1)$은 짝수이고 $(d - 1)(d + 2) = d(d + 1) - 2$도 짝수이므로
$$
2t = (d - 1)(d + 2) - \sigma
$$
인 정수 $t$가 있다. (1)의 (iii)에 의해 (1)을 쓸 수 있어 $\sigma \le d(d - 1) \le (d - 1)(d + 2)$이므로 $t \ge 0$이다. $S_{d-1}$의 두 부분집합을 생각한다.

- $W$는 $G = 0$이거나 모든 $i$에서 $\mathsf{m}_{P_i}(G) \ge m_i - 1$인 $G \in S_{d-1}$ 전체이다. [[linear-systems-of-plane-curves|조건을 만족하는 곡선의 공간]]의 (1)과 (2)에 의해 $W$는 부분공간이고 $2\dim_k W \ge d(d + 1) - \sigma$이다. 거기의 $e_i$가 $m_i - 1$이고 $e_i(e_i + 1) = m_i(m_i - 1)$이기 때문이다.
- $U$는 $F \mid G$이거나 $\mathsf{i}_Q(F, G) \ge t$인 $G \in S_{d-1}$ 전체이다($F \mid 0$이다). $Q$를 지나는 $F$의 기약인수는 $F$ 자신이므로, [[order-along-a-curve-at-a-simple-point|단순점에서 곡선을 따라 잰 차수]]의 (4)에 의해 $U$는 부분공간이고 $2\dim_k U \ge 2\dim_k S_{d-1} - 2t$이다.

$2\dim_k S_{d-1} = d(d + 1)$이므로
$$
\begin{aligned}
&2\dim_k W + 2\dim_k U \\
&\quad \ge 2d(d + 1) - \sigma - 2t \\
&\quad = d(d + 1) + 2 \\
&\quad > 2\dim_k S_{d-1}
\end{aligned}
$$
이다. $W \cap U = \{0\}$이면 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (iii)에 의해 $\dim_k W + \dim_k U = \dim_k(W + U) \le \dim_k S_{d-1}$이 되어 어긋난다([[dimension-over-a-field|체 위의 차원]]). 따라서 $0$이 아닌 $G \in W \cap U$가 있다.

$G$의 차수 $d - 1$은 $d$보다 작으므로 $F \nmid G$이다. $F$가 기약이므로 $F$와 $G$에 공통인수가 없고 $\mathsf{i}_Q(F, G) \ge t$이다. [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (1)에 의해 [[intersection-multiplicity|교점의 중복도]] $\mathsf{i}_{P_i}(F, G)$는 $m_i(m_i - 1)$ 이상이다. 서로 다른 점 $P_1, \dots, P_r, Q$에 베주 부등식의 (2)를 쓰면 $\sigma + t \le d(d - 1)$이다. 두 배 하면
$$
\begin{aligned}
2\sigma &+ (d - 1)(d + 2) - \sigma \\
&\le 2d(d - 1)
\end{aligned}
$$
이고, 정리하면 $\sigma \le (d - 1)(2d - d - 2) = (d - 1)(d - 2)$이다. 특이점의 개수는 (1)에서처럼 따라온다. $d \le 2$이면 $\sigma \le 0$이므로 특이점이 없다.

**(3)의 증명.** [[points-of-a-plane-curve|곡선의 점의 집합과 다항식]]의 (1)에 의해 $F$ 위의 점은 무한히 많고, (1)에 의해 $F$의 특이점은 유한 개이다. $F$ 위의 점은 단순점이거나 특이점이므로 단순점이 무한히 많다.

**(4)의 증명.** $H_j$의 차수를 $d_j$라 하면 $d_1 + \cdots + d_s = d$이다. $F$가 겹친 인수를 갖지 않으므로 $j \ne l$이면 $H_j$는 $H_l$의 상수배가 아니고, 대수곡선 항목의 (4)와 (5)에 의해 $H_j$와 $H_l$에 공통인수가 없다. $m_{i,j} = \mathsf{m}_{P_i}(H_j)$라 하자. 중복도 항목의 (2)의 (ii)에 의해 $m_i = m_{i,1} + \cdots + m_{i,s}$이므로 $m_i(m_i - 1)$은
$$
m_{i,j}(m_{i,j} - 1) \quad (1 \le j \le s)
$$
과
$$
2m_{i,j}m_{i,l} \quad (1 \le j < l \le s)
$$
을 모두 더한 것이다. $i$에 대하여 더하자. $j < l$이면 $H_j$와 $H_l$에 베주 부등식의 (5)를 써서 $m_{i,j}m_{i,l}$의 합은 $d_jd_l$ 이하이다. $m_{i,j}(m_{i,j} - 1)$의 합은 $H_j$에 대한 $\sigma$이다.

(i) $H_j$에 (1)을 쓰면 $m_{i,j}(m_{i,j} - 1)$의 합은 $d_j^2 - d_j$ 이하이다. 따라서 $\sigma$는 모든 $d_j^2 - d_j$와 $j < l$인 모든 $2d_jd_l$을 더한 것 이하이고, 그 합은 $(d_1 + \cdots + d_s)^2 - (d_1 + \cdots + d_s) = d(d - 1)$이다.

(ii) $H_j$에 (2)를 쓰면 $m_{i,j}(m_{i,j} - 1)$의 합은 $d_j^2 - 3d_j + 2$ 이하이다. 같은 셈으로 $\sigma \le d^2 - 3d + 2s = (d - 1)(d - 2) + 2(s - 1)$이다.

(iii) $\operatorname{char} \mathbb{C} = 0$이므로 (1)의 (i)에 의해 (i)의 가정이, (3)에 의해 (ii)의 가정이 채워진다. $\sigma = d(d - 1)$이면 (ii)에 의해 $d(d - 1) \le (d - 1)(d - 2) + 2(s - 1)$, 곧 $2(d - 1) \le 2(s - 1)$이므로 $s \ge d$이다. $d_j \ge 1$이고 합이 $d$이므로 $s = d$이고 모든 $d_j = 1$이다. $H_1, \dots, H_d$는 서로 상수배가 아니므로 서로 다른 직선의 식이다. 거꾸로는 아래 (5)의 (ii)이다.

**(5)의 증명.** (i) $F = AB$라 하자. [[homogenization|동차화]]의 (4)에 의해 $A$와 $B$는 동차이다. $Z$에 대한 차수는 곱에서 더해지고([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)) $F$에서 $1$이므로, $A$와 $B$ 가운데 하나에는 $Z$가 나타나지 않는다. 그것을 $A$라 하고 $B = B_1Z + B_0$이라 쓰자. $B_0, B_1$에는 $Z$가 나타나지 않는다. $AB_1 = Y^{d-1}$이고 $AB_0 = -X^d$이다. $S$는 유일 인수분해 정역이고([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $X$와 $Y$는 서로 상수배가 아닌 기약원이므로, $Y^{d-1}$과 $X^d$을 모두 나누는 $A$는 상수이다. 따라서 $F$는 기약이다. $\partial_ZF = Y^{d-1}$은 $(1, 1, 1)$에서 $1$이고 $F(1, 1, 1) = 0$이므로 중복도 항목의 (6)의 (i)에 의해 $[1 : 1 : 1]$은 단순점이다. $F(X, Y, 1) = Y^{d-1} - X^d$의 $0$이 아닌 동차 부분의 가장 작은 차수는 $d - 1$이므로 그 항목의 (2)의 (iv)에 의해 $\mathsf{m}_{[0 : 0 : 1]}(F) = d - 1$이다.

(ii) $F = L_1 \cdots L_d$이고 $L_j$가 직선 $\ell_j$의 식이라 하자. $1$차 곡선의 중복도는 그 위의 점에서 $1$, 다른 점에서 $0$이므로(중복도 항목의 (2)의 (i)) $\mathsf{m}_P(F)$는 $P \in \ell_j$인 $j$의 개수이다. 따라서 $\mathsf{m}_P(F)(\mathsf{m}_P(F) - 1)$은 $j \ne l$이고 $\ell_j$와 $\ell_l$이 모두 $P$를 지나는 순서쌍 $(j, l)$의 개수이다. 특이점은 이런 순서쌍이 있는 점이다. $j \ne l$인 순서쌍은 모두 $d(d - 1)$개이고, 순서쌍마다 두 직선은 정확히 한 점에서 만난다([[lines-in-the-projective-plane|사영평면의 직선]]의 (2)). 그러므로 특이점은 유한 개이고, 모든 특이점에서 순서쌍의 개수를 더하면 $d(d - 1)$이다.

**(6)의 증명.** 앞 문장은 중복도 항목의 (7)의 (i)이고, 뒤 문장은 곡선의 점의 집합과 다항식의 (1)을 $G$에 쓴 것이다.
:::

## 예시와 반례

:::example[특이점이 셋인 복소 사차곡선]
$k = \mathbb{C}$이고 $F = X^2Y^2 + Y^2Z^2 + Z^2X^2$이라 합시다. [[singular-point-examples|특이점의 예]]의 (3)에 의해 특이점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$의 셋이고 중복도는 모두 $2$입니다. 따라서 $\sigma = 6 = (4 - 1)(4 - 2)$입니다.

$F$는 기약입니다. $F = AB$이고 $A$, $B$가 상수가 아니라고 해 봅시다. 특이점이 유한 개이므로 (6)에 의해 $F$에는 겹친 인수가 없고, $A$와 $B$에는 공통인수가 없습니다. $A$와 $B$의 공통점은 $F$의 특이점이고, 거기서 중복도의 합이 $2$이므로 $A$와 $B$ 모두의 단순점입니다. $[0 : 0 : 1]$에서 $F$의 가장 낮은 부분은 $X^2 + Y^2$이므로 접선이 둘이고, 다른 두 점에서도 같습니다. 그래서 공통점에서 $A$와 $B$의 접선은 서로 다르고, 교점의 중복도와 점의 중복도의 (3)에 의해 교점의 중복도는 $1$입니다. 공통점이 많아야 셋이므로 합은 $3$ 이하입니다. [[bezout-theorem|베주 정리]]의 (1)에 의해 이 합은 두 차수의 곱이고, 차수의 합이 $4$이므로 곱은 $3$이나 $4$입니다. 따라서 곱은 $3$이고, $A$와 $B$ 가운데 하나는 세 특이점을 모두 지나는 직선의 식입니다. 세 점은 한 직선 위에 있지 않으므로 이런 직선은 없습니다.
:::

:::example[실수점이 넷뿐인 사차곡선]
$k = \mathbb{R}$이고
$$
F = (X^2 - Z^2)^2 + (Y^2 - Z^2)^2
$$
이라 합시다. $F(x, y, z) = 0$이면 $x^2 = z^2$이고 $y^2 = z^2$이므로, $F$ 위의 점은 $[1 : 1 : 1]$, $[1 : -1 : 1]$, $[-1 : 1 : 1]$, $[-1 : -1 : 1]$의 넷입니다. $\varepsilon, \delta \in \{1, -1\}$일 때 $F(X + \varepsilon, Y + \delta, 1) = (X^2 + 2\varepsilon X)^2 + (Y^2 + 2\delta Y)^2$의 가장 낮은 부분은 $4X^2 + 4Y^2$이므로 네 점의 중복도는 모두 $2$입니다. $\sigma = 8$이고, $(4 - 1)(4 - 2) = 6$보다 큽니다.

$F$는 $\mathbb{R}$ 위에서 기약입니다. 계수를 복소수로 옮기면 $F$는
$$
C = X^2 + iY^2 - (1 + i)Z^2
$$
과 $X^2 - iY^2 - (1 - i)Z^2$의 곱입니다. 두 이차곡선은 [[classification-of-conics|이차곡선의 분류]]의 (3)에 의해 기약입니다. $F$가 $\mathbb{R}$ 위에서 상수가 아닌 두 식의 곱이라면, 그 한 인수는 $\mathbb{C}$ 위에서 $C$의 상수배입니다. $X^2$의 계수가 실수이고 $0$이 아니면 $Y^2$의 계수는 실수가 아니므로 그럴 수 없습니다.

이 곡선의 단순점은 $\mathbb{P}^2(\mathbb{R})$에 하나도 없으므로 (2)의 가정이 깨집니다. (1)의 한계 $12$는 지킵니다. $\mathbb{C}$ 위에서는 기약인수가 둘이고, (4)의 (ii)의 한계 $6 + 2 = 8$과 꼭 같습니다.
:::

:::counterexample[점이 하나뿐인 유리수 위의 기약곡선]
$k = \mathbb{Q}$, $d \ge 2$이고 $F = X^d - 2Y^d$이라 합시다. [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $X^d - 2$는 $\mathbb{Q}$ 위에서 기약입니다. $F = AB$이면 $Z$에 대한 차수를 보아 $A$와 $B$에는 $Z$가 나타나지 않고, $Y$에 $1$을 넣으면 $A(X, 1)$과 $B(X, 1)$ 가운데 하나가 상수입니다. $A(X, 1)$이 상수이면 동차다항식 $A$는 $cY^j$ 꼴인데 $Y \nmid F$이므로 $j = 0$입니다. 따라서 $F$는 기약입니다.

$X^d - 2$는 차수가 $2$ 이상인 기약 다항식이라 유리수인 근이 없으므로 $F$ 위의 점은 $[0 : 0 : 1]$ 하나이고 그 중복도는 $d$입니다. 따라서 $\sigma = d(d - 1)$입니다. 단순점이 없는 기약곡선에서는 (2)의 한계가 성립하지 않을 수 있고, (1)의 한계는 더 줄일 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{C}$ 위의 기약인 오차곡선에 중복도가 $3$인 점이 둘 있을 수 있습니까?]
없습니다. $\sigma$만 보면 $6 + 6 = 12$이고 한계도 $(5 - 1)(5 - 2) = 12$이므로 (2)로는 막히지 않습니다. 그러나 두 점을 지나는 직선은 기약인 $F$를 나누지 않으므로, 점에서 곡선의 중복도, 특이점과 접선의 (8)의 (iii)에 의해 두 중복도의 합은 $5$ 이하입니다. $3 + 3 = 6$이라 어긋납니다. (2)의 부등식을 채우는 중복도가 모두 실제로 나타나는 것은 아닙니다.
:::

:::check[$\mathbb{C}$ 위의 겹친 인수가 없는 삼차곡선의 특이점은 몇 개까지 있을 수 있습니까? 기약인수의 개수에 따라 답해 보세요.]
(4)의 (ii)에서 $d = 3$이면 $\sigma \le 2 + 2(s - 1) = 2s$이고, 특이점은 많아야 $s$개입니다. 기약이면 하나, 기약인수가 이차곡선과 직선이면 둘, 직선 셋이면 셋입니다. 모두 나타납니다. $Y^2Z - X^3$의 특이점은 하나, $(XY - Z^2)(X - Y)$의 특이점은 $[1 : 1 : 1]$과 $[-1 : -1 : 1]$의 둘, $XYZ$의 특이점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$의 셋입니다.
:::
