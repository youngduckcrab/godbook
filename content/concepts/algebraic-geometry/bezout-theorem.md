---
title: 베주 정리
title_en: Bézout's Theorem
aliases: [베주의 정리, 평면곡선의 베주 정리, 교점의 개수 정리, Bezout theorem, Bézout's theorem for plane curves]
kind: theorem
field: algebraic-geometry
msc: ["14H50", "14C17", "14N05"]
level: undergrad
summary: 복소수 위에서 공통인수가 없는 m차 곡선과 n차 곡선은 교점의 중복도까지 세어 정확히 mn 번 만남을 증명한다. 모든 교점에서 두 식의 결합인 동차다항식은 실제로 두 식의 결합이라는 것을 영점정리로 보이고, 이것으로 베주 부등식의 모자라는 만큼이 0 임을 얻는다. 좌표평면에서 만나는 횟수도 구한다.
requires: [complex-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, projective-plane-over-a-field, plane-algebraic-curve, points-of-a-plane-curve, quotient-by-two-coprime-forms, saturation-of-two-coprime-forms, intersection-multiplicity, local-membership-at-a-point, properties-of-intersection-multiplicity, intersection-multiplicity-lower-bound, multiplicity-of-a-point-on-a-curve, bezout-inequality, ideal, algebraic-set, vanishing-ideal, radical-of-an-ideal, strong-nullstellensatz, complex-conjugate, ring-homomorphism]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.16, Theorem 4.3; 5절 Proof of Bezout's Theorem on intersection of plane curves, p.18–22"
    checked: original
    note: "출처는 복소 사영평면에서 공통인 성분이 없는 두 곡선의 교점의 개수가 중복도까지 세어 차수의 곱과 같다고 진술한다. (1)이 이 진술이다. 출처의 증명은 두 식으로 나눈 몫을 등급이 있는 가군으로 보고 힐베르트 다항식을 두 가지로 센다. 이 항목은 차수 d 를 하나 크게 잡아 유한차원 공간의 차원만 견주고, 남는 일을 영점정리와 앞 항목 'X, Y, Z를 곱하면 아이디얼에 드는 다항식'으로 끝낸다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "1절 Introduction, p.2, Theorem 1 (Bézout's Theorem); 4절 Proof of Bézout's Theorem, p.11–12"
    checked: original
    note: "출처는 체의 대수적 폐포 위의 사영평면에서 같은 등식을 진술하고, 유클리드 호제법으로 한 부정원에 대한 차수를 줄여 가며 증명한다. 좌표평면의 교점이 많아야 mn 개라는 말도 p.2 에 있다. (4)는 그 개수에 중복도를 넣고, 언제 mn 과 같은지를 덧붙인 것이다. 출처는 이 정리가 y = f(x) 와 y = 0 의 자리에 아무 곡선 둘을 놓아 대수학의 기본정리를 넓힌 것이라고도 말한다(p.2)."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, p.9, Theorem 6 (Bézout's Theorem)"
    checked: original
    note: "출처는 복소 사영평면에서 공통인 성분이 없는 두 곡선이 알맞게 세어 d₁d₂ 개의 점에서 만난다고 진술하고 증명은 다른 책에 맡긴다. 이름에 관하여, 베주의 책보다 80년 넘게 앞서 뉴턴이 이 결과를 증명했다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S = \mathbb{C}[X, Y, Z]$가 [[complex-field|복소수체]] 위의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 공통인수와 곡선은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]], 공통점은 [[bezout-inequality|베주 부등식]]의 것이다. 단순점과 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다.

(1)과 (2)에서 $m, n \ge 0$이 정수이고, $F, G \in S$가 각각 $0$이 아닌 $m$차, $n$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이며 공통인수가 없다고 하자. 베주 부등식의 (1)에 의해 공통점은 유한 개이다. $P_1, \dots, P_r$이 모든 공통점을 한 번씩 늘어놓은 열이라 하자($r \ge 0$).

1. (베주 정리)
   $$
   \begin{aligned}
   &\mathsf{i}_{P_1}(F, G) + \cdots \\
   &\quad + \mathsf{i}_{P_r}(F, G) = mn
   \end{aligned}
   $$
   이다.
2. (공통점의 개수) $m, n \ge 1$이면 $1 \le r \le mn$이다. $r = mn$인 것은 정확히 모든 공통점에서 교점의 중복도가 $1$일 때이고, 정확히 모든 공통점이 $F$와 $G$ 모두의 단순점이고 거기서 두 곡선의 접선이 서로 다를 때이다.
3. (언제나 만난다) $\mathbb{C}$ 위의 두 곡선 $F$, $G$에는 (공통인수가 있든 없든) 공통점이 있다. 공통점 전체의 집합이 유한집합인 것은 정확히 $F$와 $G$에 공통인수가 없을 때이다.
4. (좌표평면에서) $f, g \in \mathbb{C}[X, Y]$가 $0$이 아니고 전체 차수가 각각 $m$, $n$이며, 둘을 모두 나누는 전체 차수 $1$ 이상의 다항식이 없다고 하자. $f(x, y) = g(x, y) = 0$인 $(x, y) \in \mathbb{C}^2$은 유한 개이고, 그 $(x, y)$마다 [[homogenization|동차화]] $f^{\mathrm{h}}$, $g^{\mathrm{h}}$의 점 $[x : y : 1]$에서의 교점의 중복도를 구해 모두 더한 것은 $mn$ 이하이다. 그 합이 $mn$인 것은 정확히 가장 높은 차수의 동차 부분 $f_{(m)}$과 $g_{(n)}$이 함께 $0$이 되는 $(x, y) \ne (0, 0)$이 없을 때이다.
:::

:::english
Let $S = \mathbb{C}[X, Y, Z]$ be the polynomial ring over the complex numbers. Common factors and curves are those of the entry on plane algebraic curves, $\mathsf{i}_P(F, G)$ is the intersection multiplicity, common points are those of the entry on Bézout's inequality, and simple points and tangent lines are those of the entry on the multiplicity of a point on a curve.

In (1) and (2), let $m, n \ge 0$ be integers and let $F, G \in S$ be nonzero homogeneous polynomials of degrees $m$ and $n$ with no common factor. By (1) of Bézout's inequality there are only finitely many common points. Let $P_1, \dots, P_r$ list every common point exactly once ($r \ge 0$).

1. (Bézout's theorem) $\mathsf{i}_{P_1}(F, G) + \cdots + \mathsf{i}_{P_r}(F, G) = mn$.
2. (Number of common points) If $m, n \ge 1$, then $1 \le r \le mn$. We have $r = mn$ if and only if the intersection multiplicity is $1$ at every common point, and if and only if every common point is a simple point of both $F$ and $G$ at which the two tangent lines are distinct.
3. (Curves always meet) Any two curves $F$, $G$ over $\mathbb{C}$ have a common point, whether or not they have a common factor. The set of common points is finite if and only if $F$ and $G$ have no common factor.
4. (In the coordinate plane) Let $f, g \in \mathbb{C}[X, Y]$ be nonzero of total degrees $m$ and $n$, and suppose that no polynomial of total degree at least $1$ divides both. There are only finitely many $(x, y) \in \mathbb{C}^2$ with $f(x, y) = g(x, y) = 0$, and the sum over these $(x, y)$ of the intersection multiplicities of the homogenizations $f^{\mathrm{h}}$, $g^{\mathrm{h}}$ at $[x : y : 1]$ is at most $mn$. The sum equals $mn$ if and only if there is no $(x, y) \ne (0, 0)$ at which the homogeneous components of highest degree $f_{(m)}$ and $g_{(n)}$ both vanish.
:::

## 직관

직선 $y = c$와 포물선 $y = x^2$을 실수에서 만나게 하면 만나는 점은 둘이거나 하나이거나 없습니다. $c < 0$일 때 잃어버린 두 점은 $x^2 = c$의 복소수해에 있고, $c = 0$일 때는 두 점이 하나로 겹쳐 있습니다. 평행한 두 직선이 만나지 않는 것은 만나는 점이 무한원점이기 때문입니다. 복소수를 허락하고, 겹친 만큼 세고, 무한원점까지 넣으면 만나는 횟수가 언제나 같아진다는 것이 이 정리입니다. 그 횟수는 두 차수의 곱이고, 곡선의 생김새는 상관이 없습니다.

증명할 일은 [[bezout-inequality|베주 부등식]]의 (3)이 정해 줍니다. 합이 $mn$에서 모자라는 만큼은, 모든 공통점에서 $F$와 $G$의 결합인데 실제로는 $aF + bG$ 꼴이 아닌 다항식이 있는 만큼입니다. 그러므로 그런 다항식 $H$가 없음을 보이면 됩니다.

$H$에 무엇을 곱하면 $aF + bG$ 꼴이 되는지를 생각합니다. 공통점 하나마다 거기서 $0$이 아닌 $W$가 하나씩 있고, 공통점이 아닌 점에서는 $F$나 $G$ 자신이 그런 $W$입니다. 그래서 $H$에 곱해도 좋은 다항식들이 함께 $0$이 되는 점은 사영평면에 하나도 없습니다. 복소수에서는 [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]이 이때 $X$, $Y$, $Z$의 높은 거듭제곱도 $H$에 곱해도 좋은 다항식이라고 말해 줍니다. 그러면 [[saturation-of-two-coprime-forms|X, Y, Z를 곱하면 아이디얼에 드는 다항식]]이 곱한 것을 지워 줍니다. 실수에서는 바로 영점정리가 성립하지 않아서 이 길이 막히고, 등식도 깨집니다.

## 증명

:::idea
모든 공통점에서 $F$와 $G$의 결합인 $H$에 대하여, $WH \in FS + GS$인 $W$ 전체의 아이디얼은 $(0, 0, 0)$이 아닌 공통 영점을 갖지 않는다. 영점정리로 $X$, $Y$, $Z$의 거듭제곱이 이 아이디얼에 속하고, 앞 항목으로 $H$ 자신이 $FS + GS$에 속한다. 그러면 베주 부등식의 (3)에서 모자라는 만큼이 $0$이다.
:::

:::hint
$H$가 한 공통점 $P$에서 $F$와 $G$의 결합이면 $W(P) \ne 0$이고 $WH \in FS + GS$인 $W$가 있습니다. $P$가 공통점이 아니면 $W$로 무엇을 쓸 수 있습니까?
:::

:::hint
$WH \in FS + GS$인 $W$ 전체는 아이디얼입니다. 이 아이디얼의 $\mathbb{C}^3$ 안의 공통 영점은 어떤 점뿐입니까?
:::

:::hint
$X^NH$, $Y^NH$, $Z^NH$가 모두 $FS + GS$에 속하면 $H$에 대하여 무엇을 말할 수 있습니까?
:::

:::proof
"결합"은 [[local-membership-at-a-point|한 점에서 두 다항식의 결합이 될 조건]]의 뜻으로 쓴다. 동차다항식의 공간 $S_d$와 $V_d$는 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 것이고 $V_d = (FS + GS) \cap S_d$이다($d \ge 0$일 때, 같은 항목의 (3)의 (ii)).

**(1)** 정수 $d$를 $d \ge 0$, $d \ge m + n - 2$, $d \ge rmn - 1$이 되게 잡고, 모든 공통점에서 $F$와 $G$의 결합인 $H \in S_d$ 전체의 집합을 $R_d$라 하자. 베주 부등식의 (3)에 의해 $V_d \subseteq R_d$이고, $R_d \subseteq V_d$임을 보이면 된다. $H \in R_d$라 하자.
$$
\mathfrak{a} = \{W \in S : WH \in FS + GS\}
$$
라 하면 $FS + GS$가 [[ideal|아이디얼]]이므로 $\mathfrak{a}$도 $S$의 아이디얼이고, $F, G \in \mathfrak{a}$이다.

$p \in \mathbb{C}^3$이고 $p \ne (0, 0, 0)$이면 $W(p) \ne 0$인 $W \in \mathfrak{a}$가 있음을 보이자. $P = [p]$라 하자. $P$가 공통점이 아니면 $F(p) \ne 0$이거나 $G(p) \ne 0$이므로 $W = F$나 $W = G$로 둔다. $P$가 공통점이면 $H$가 $P$에서 결합이므로, 한 점에서 결합이 될 조건의 (3)의 (나)에 의해 $W(P) \ne 0$이고 $WH \in FS + GS$인 동차다항식 $W$가 있다. 이 $W$는 $\mathfrak{a}$에 속하고 $W(p) \ne 0$이다.

따라서 $\mathbb{C}^3$ 안의 [[algebraic-set|공통 영점]]의 집합 $\mathbf{Z}(\mathfrak{a})$는 $\{(0, 0, 0)\}$에 포함된다. $X$, $Y$, $Z$는 $(0, 0, 0)$에서 $0$이므로 $\mathbf{Z}(\mathfrak{a})$의 [[vanishing-ideal|소멸 아이디얼]] $\operatorname{Van}(\mathbf{Z}(\mathfrak{a}))$에 속한다. 영점정리의 강한 꼴의 (1)에 의해 $\operatorname{Van}(\mathbf{Z}(\mathfrak{a})) = \operatorname{rad} \mathfrak{a}$이므로, $X$, $Y$, $Z$는 $\mathfrak{a}$의 [[radical-of-an-ideal|근기]]에 속한다. 곧 $X^{N_1}, Y^{N_2}, Z^{N_3} \in \mathfrak{a}$인 정수 $N_1, N_2, N_3 \ge 1$이 있다. $N = N_1 + N_2 + N_3$이라 하면 $X^N, Y^N, Z^N \in \mathfrak{a}$이고, 이것은 $X^NH$, $Y^NH$, $Z^NH$가 모두 $FS + GS$에 속한다는 뜻이다.

[[saturation-of-two-coprime-forms|X, Y, Z를 곱하면 아이디얼에 드는 다항식]]의 (3)에 의해 $H \in FS + GS$이다. $H \in S_d$이므로 $H \in V_d$이다. 그러므로 $R_d = V_d$이고, 베주 부등식의 (3)에 의해 합은 $mn$이다.

**(2)** (1)에서 합이 $mn \ge 1$이므로 $r \ge 1$이다. $r \le mn$은 베주 부등식의 (1)이다. [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (1)에 의해 공통점에서의 교점의 중복도는 $1$ 이상이다. $1$ 이상인 정수 $r$개의 합이 $mn$이므로, $r = mn$인 것은 정확히 이 정수가 모두 $1$일 때이다. 나머지 동치는 [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (3)이다.

**(3)** $F$와 $G$에 공통인수가 있다고 하자. 사영평면의 대수곡선의 (5)에 의해 둘을 모두 나누는 $S$의 기약원 $H$가 있고, 동차화의 (4)에 의해 $H$는 동차이므로 곡선이다. $H$ 위의 점은 모두 공통점이고([[plane-algebraic-curve|사영평면의 대수곡선]]의 (3)의 (i)), [[points-of-a-plane-curve|곡선의 점의 집합과 다항식]]의 (1)에 의해 $H$ 위의 점 전체는 유한집합이 아니다. 따라서 공통점이 있고, 공통점 전체의 집합은 유한집합이 아니다. 공통인수가 없으면 곡선의 차수는 $1$ 이상이므로 (2)에 의해 공통점이 있고, 베주 부등식의 (1)에 의해 유한 개이다.

**(4)** $F = f^{\mathrm{h}}$, $G = g^{\mathrm{h}}$라 하자. 동차화의 (1)과 (5)에 의해 $F$와 $G$는 각각 $0$이 아닌 $m$차, $n$차 동차다항식이고 공통인수가 없다. 사영평면의 대수곡선의 (1)에 의해 $F$와 $G$의 공통점은 $f(x, y) = g(x, y) = 0$인 $[x : y : 1]$과 $f_{(m)}(x, y) = g_{(n)}(x, y) = 0$인 무한원점 $[x : y : 0]$이 전부이다. 서로 다른 $(x, y)$는 서로 다른 점 $[x : y : 1]$을 주므로([[projective-plane-over-a-field|체 위의 사영평면]]의 (3)의 (i)) 처음의 $(x, y)$는 유한 개이다. (1)에 의해 앞의 점들에서의 합과 무한원점들에서의 합을 더하면 $mn$이다. 공통점에서의 교점의 중복도는 $1$ 이상이므로, 앞의 점들에서의 합이 $mn$인 것은 정확히 무한원점인 공통점이 없을 때이다.
:::

## 예시와 반례

:::example[네 점에서 만나는 두 포물선]
$F = YZ - X^2$, $G = XZ - Y^2$이라 합시다. $Z = 0$이면 $X = 0$, $Y = 0$이 되므로 무한원점인 공통점은 없습니다. $Z = 1$로 두면 $y = x^2$, $x = y^2$이고, $x = x^4$에서 $x = 0$이거나 $x^3 = 1$입니다. 공통점은 $[0 : 0 : 1]$과 $x^3 = 1$인 세 점 $[x : x^2 : 1]$로 모두 넷입니다. $mn = 4$이므로 (2)에 의해 모든 공통점에서 교점의 중복도가 $1$입니다. 접선을 구해 보지 않고도 알 수 있습니다. 실수점은 $[0 : 0 : 1]$과 $[1 : 1 : 1]$ 둘뿐입니다.
:::

:::example[모든 교점이 무한원점 하나에 모인 두 포물선]
$F = YZ - X^2$, $G = YZ - X^2 - Z^2$이라 합시다. 좌표평면에서 보면 $y = x^2$과 $y = x^2 + 1$이라 만나지 않습니다. $F - G = Z^2$이므로 공통점에서는 $Z = 0$이고, 따라서 $X = 0$입니다. 공통점은 $E = [0 : 1 : 0]$ 하나이고 (1)에 의해 $\mathsf{i}_E(F, G) = 4$입니다.

규칙으로도 확인됩니다. [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]의 (3)과 (4)에 의해 $\mathsf{i}_E(F, G) = \mathsf{i}_E(F, Z^2) = 2\,\mathsf{i}_E(F, Z)$이고, 직선 $z = 0$ 위에서 $F$는 $-X^2$이므로 $\mathsf{i}_E(F, Z) = 2$입니다.
:::

:::counterexample[실수에서 모자라는 두 포물선]
첫째 예시의 $F = YZ - X^2$, $G = XZ - Y^2$을 $\mathbb{R}$ 위에서 보면 공통점은 $[0 : 0 : 1]$과 $[1 : 1 : 1]$뿐입니다. 교점의 중복도는 체를 넓혀도 변하지 않으므로([[intersection-multiplicity|교점의 중복도]]의 (6)) 둘 다 $1$이고, 합은 $2$로 $mn = 4$보다 작습니다. (1)에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없습니다.
:::

:::counterexample[겹쳐 세지 않으면 $mn$개가 아니다]
포물선 $F = YZ - X^2$과 직선 $G = Y$는 $\mathbb{C}$ 위에서도 $[0 : 0 : 1]$ 한 점에서만 만납니다. $mn = 2$이고 이 점에서의 교점의 중복도가 $2$입니다. 공통점의 개수만 세면 등식이 성립하지 않습니다.
:::

## 역사와 맥락

이 정리의 이름은 프랑스의 수학자 베주에서 왔습니다. 이 정리를 소개한 한 글은, 널리 읽힌 베주의 책에 이 결과가 실려 있어 그의 이름이 붙었지만 뉴턴이 그 책보다 80년 넘게 앞서 증명했다고 적습니다.

## 확인 질문

:::check[첨점이 있는 삼차곡선 $Y^2Z - X^3$과 직선 $Y - Z$는 몇 점에서 만납니까?]
$Z = 0$이면 $Y = 0$, $X = 0$이 되므로 무한원점인 공통점은 없습니다. $Y = Z = 1$로 두면 $x^3 = 1$이고, $\mathbb{C}$에서 세 점 $[x : 1 : 1]$을 얻습니다. $mn = 3$이므로 세 점 모두에서 교점의 중복도가 $1$입니다.
:::

:::check[계수가 실수이고 $\mathbb{C}$ 위에서 공통인수가 없는 두 곡선의 차수가 모두 홀수이면, 실수점에서 만납니까?]
그렇습니다. [[complex-conjugate|켤레]]를 취하는 함수 $\mathbb{C} \to \mathbb{C}$는 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이고 실수 계수를 바꾸지 않습니다. 그래서 $P$가 공통점이면 좌표마다 켤레를 취한 $\overline{P}$도 공통점이고, [[intersection-multiplicity|교점의 중복도]]의 (6)에 의해 두 점에서의 교점의 중복도가 같습니다. $\overline{P} = P$이면 $P$의 대표에서 $0$이 아닌 좌표 하나를 $1$로 만들었을 때 다른 좌표가 모두 실수가 되므로, $P$는 실수 좌표를 갖습니다.

실수 좌표를 갖는 공통점이 없다면 공통점은 $P$와 $\overline{P}$의 쌍으로 나뉘고 교점의 중복도의 합은 짝수입니다. 그러나 (1)에 의해 합은 $mn$이고 이것은 홀수입니다.
:::
