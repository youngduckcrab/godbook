---
title: 삼차곡선에서 항등원으로 삼는 점의 변경
title_en: Change of Origin on a Plane Cubic
aliases: [항등원의 변경, 원점의 변경, 삼차곡선의 군과 항등원의 선택, change of origin, changing the identity element on a cubic]
kind: proposition
field: algebraic-geometry
msc: ["14H52"]
level: undergrad
proof: full
summary: 기약 삼차곡선의 단순점 O, O′ 를 항등원으로 하는 두 덧셈은 P +′ Q = P + Q − O′ 로 이어진다. 점마다 O′ 를 더하는 함수가 두 군 사이의 동형사상이므로 군은 동형을 빼면 항등원으로 삼은 점에 달려 있지 않다. 항등원이 변곡점일 때 다른 점이 변곡점인 것은 정확히 그 점의 세 배가 항등원일 때이다.
requires: [field, total-degree-and-homogeneous-polynomials, plane-algebraic-curve, projective-plane-over-a-field, multiplicity-of-a-point-on-a-curve, inflection-point, group-law-on-a-plane-cubic, group, group-isomorphism, number-groups, power-in-a-group, laws-of-exponents, injective-surjective-bijective]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.44의 첫 문단; p.45의 둘째 문단"
    checked: original
    note: "출처는 특이점이 없는 복소 삼차곡선에서 점 O 를 아무렇게나 하나 잡아 덧셈을 정하고, O 를 변곡점으로 잡는 것이 흔하다고 적으며, O 가 변곡점일 때와 아닐 때의 역원을 따로 말한다. 이 항목은 두 항등원이 정하는 군을 견준다. 출처의 O′ 은 O 에서의 접선의 셋째 교점이라 이 항목의 N 에 해당하고, 이 항목의 O′ 과는 뜻이 다르다. 증명은 삼차곡선 위의 군의 (4)와 (5)를 쓴다."
  - ref: katz-curves-in-cages
    loc: "p.4, 첫 문단"
    checked: original
    note: "출처는 특이점이 없는 삼차곡선의 군에서 평행이동이 항등원을 다른 점으로 옮기고 그 점이 새 군 구조의 항등원이 된다고 말한다. (2)가 이 말을 식으로 적고 증명한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $F \in k[X, Y, Z]$가 [[plane-algebraic-curve|기약]]인 $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. $F$의 [[multiplicity-of-a-point-on-a-curve|단순점]] 전체의 집합 $\mathsf{Sm}(F)$, 셋째 교점 $\mathsf{t}(P, Q)$, 덧셈 $+_O$, 한 직선과 $F$의 세 교점은 [[group-law-on-a-plane-cubic|삼차곡선 위의 군]]의 것이다. $O, O' \in \mathsf{Sm}(F)$라 하고 $O = O'$이어도 된다고 하자. $+$, $-$와 정수배 $n \cdot P$는 $(\mathsf{Sm}(F), +_O)$의 [[number-groups|덧셈 표기]]와 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이고, $P +' Q$는 $P +_{O'} Q$를 줄인 것이다. $P, Q, R \in \mathsf{Sm}(F)$이다.

1. (두 덧셈의 관계)
   $$
   P +' Q = P + Q - O'
   $$
   이다. 군 $(\mathsf{Sm}(F), +_{O'})$에서 $P$의 역원은 $2 \cdot O' - P$이다.
2. (동형) $P$에 $P + O'$을 대응시키는 함수 $\theta : \mathsf{Sm}(F) \to \mathsf{Sm}(F)$는 [[group|군]] $(\mathsf{Sm}(F), +_O)$에서 군 $(\mathsf{Sm}(F), +_{O'})$으로의 [[group-isomorphism|동형사상]]이다. $\theta(O) = O'$이고, $\theta$의 역함수는 $P$를 $P - O'$으로 보낸다.
3. (덧셈이 같을 조건) $+_O$와 $+_{O'}$이 같은 연산인 것은 정확히 $O = O'$일 때이다.
4. (세 교점의 합) $N = \mathsf{t}(O, O)$, $N' = \mathsf{t}(O', O')$이라 하면 $N' = N - 2 \cdot O'$이다. $P, Q, R$이 어떤 직선과 $F$의 세 교점인 것, $P + Q + R = N$인 것, $(P +' Q) +' R = N'$인 것은 서로 동치이다.
5. (변곡점을 항등원으로) $O$가 $F$의 [[inflection-point|변곡점]]이라 하자. $O'$이 $F$의 변곡점인 것은 정확히 $3 \cdot O' = O$일 때이다. 이때 두 군 어느 쪽에서나, $P, Q, R$이 어떤 직선과 $F$의 세 교점인 것은 정확히 세 점의 합이 그 군의 항등원일 때이다. 곧 $P + Q + R = O$인 것과 $(P +' Q) +' R = O'$인 것은 동치이다.
:::

:::english
Let $k$ be a field and let $F \in k[X, Y, Z]$ be an irreducible homogeneous polynomial of degree $3$. The set $\mathsf{Sm}(F)$ of simple points of $F$, the third intersection point $\mathsf{t}(P, Q)$, the addition $+_O$, and the three intersection points of a line and $F$ are those of the entry on the group law on a plane cubic. Let $O, O' \in \mathsf{Sm}(F)$, where $O = O'$ is allowed. The signs $+$, $-$ and the multiples $n \cdot P$ refer to $(\mathsf{Sm}(F), +_O)$, and $P +' Q$ abbreviates $P +_{O'} Q$. Let $P, Q, R \in \mathsf{Sm}(F)$.

1. (Relation between the two additions) $P +' Q = P + Q - O'$. The inverse of $P$ in the group $(\mathsf{Sm}(F), +_{O'})$ is $2 \cdot O' - P$.
2. (Isomorphism) The map $\theta : \mathsf{Sm}(F) \to \mathsf{Sm}(F)$ sending $P$ to $P + O'$ is an isomorphism from the group $(\mathsf{Sm}(F), +_O)$ to the group $(\mathsf{Sm}(F), +_{O'})$. We have $\theta(O) = O'$, and the inverse of $\theta$ sends $P$ to $P - O'$.
3. (When the additions agree) $+_O$ and $+_{O'}$ are the same operation if and only if $O = O'$.
4. (Sum of three intersection points) Let $N = \mathsf{t}(O, O)$ and $N' = \mathsf{t}(O', O')$. Then $N' = N - 2 \cdot O'$. The following are equivalent: $P, Q, R$ are the three intersection points of some line and $F$; $P + Q + R = N$; $(P +' Q) +' R = N'$.
5. (An inflection point as identity) Suppose that $O$ is an inflection point of $F$. Then $O'$ is an inflection point of $F$ if and only if $3 \cdot O' = O$. In this case, in either group, $P, Q, R$ are the three intersection points of some line and $F$ if and only if the sum of the three points is the identity of that group. In other words, $P + Q + R = O$ if and only if $(P +' Q) +' R = O'$.
:::

## 직관

셋째 교점 $\mathsf{t}(P, Q)$를 정할 때는 항등원이 필요하지 않습니다. 직선과 곡선만 있으면 됩니다. $O$는 그 뒤에 직선을 한 번 더 그을 때 처음 쓰입니다. 그러니 $O$를 $O'$으로 바꾸면 마지막 직선만 달라지고, 그 차이는 어느 $P$, $Q$에서나 똑같이 $O'$을 한 번 빼는 것입니다.

수직선에서 눈금의 $0$을 다른 자리로 옮기는 일과 같습니다. $c$를 새 $0$으로 삼아 $x$와 $y$를 더하면 $c$에서 잰 위치 $x - c$와 $y - c$를 더해 다시 $c$에서 재므로 $x + y - c$가 됩니다. 덧셈의 결과는 달라지지만 눈금 전체를 $c$만큼 밀면 두 덧셈이 겹칩니다. (2)의 $\theta$가 이 밀기입니다.

그래서 삼차곡선의 군이 어떤 군인지를 물을 때는 $O$를 편한 점으로 잡아도 됩니다. 다만 "두 점의 합은 어느 점인가"의 답은 $O$에 따라 다릅니다. 변곡점을 항등원으로 쓰다가 다른 변곡점으로 바꾸면 "한 직선과의 세 교점의 합은 항등원"이라는 성질이 그대로 남습니다. 변곡점이 아닌 점으로 바꾸면 이 성질은 없어집니다.

## 증명

:::idea
$P$, $Q$의 셋째 교점은 $O$와 무관하다. 그것을 $O$의 덧셈으로 $N - P - Q$라 쓰고, 여기에 $O'$으로 한 번 더 직선을 그은 점을 다시 $O$의 덧셈으로 쓴다.
:::

:::hint
$\mathsf{t}(A, B) = N - A - B$를 $P +' Q = \mathsf{t}(O', \mathsf{t}(P, Q))$에 두 번 써 보십시오.
:::

:::proof
"군 항목"은 [[group-law-on-a-plane-cubic|삼차곡선 위의 군]]을 뜻한다. $N = \mathsf{t}(O, O)$로 쓴다. 군 항목의 (4)에 의해 모든 $A, B \in \mathsf{Sm}(F)$에서 $\mathsf{t}(A, B) = N - A - B$이다.

**(1)** 정의에 의해
$$
\begin{aligned}
P +' Q &= \mathsf{t}(O', \mathsf{t}(P, Q)) \\
&= N - O' - (N - P - Q) \\
&= P + Q - O'
\end{aligned}
$$
이다. 군 $(\mathsf{Sm}(F), +_{O'})$의 항등원은 $O'$이고
$$
\begin{aligned}
&P +' (2 \cdot O' - P) \\
&\quad = P + (2 \cdot O' - P) - O' \\
&\quad = O'
\end{aligned}
$$
이므로 $2 \cdot O' - P$가 $P$의 역원이다.

**(2)** (1)에 의해
$$
\begin{aligned}
&\theta(P) +' \theta(Q) \\
&\quad = (P + O') + (Q + O') - O' \\
&\quad = (P + Q) + O' \\
&\quad = \theta(P + Q)
\end{aligned}
$$
이므로 $\theta$는 준동형이다. $P$를 $P - O'$으로 보내는 함수와 $\theta$를 어느 순서로 합성해도 항등함수이므로 $\theta$는 [[injective-surjective-bijective|전단사]]이고 그 역함수는 진술의 것이다. $O$는 $+$의 항등원이므로 $\theta(O) = O'$이다.

**(3)** 두 연산이 같으면 항등원도 같으므로 $O = O'$이다. 거꾸로 $O = O'$이면 정의가 같다.

**(4)** $N' = \mathsf{t}(O', O') = N - 2 \cdot O'$이다. 첫째와 둘째가 동치인 것은 군 항목의 (4)이다. (1)을 두 번 쓰면
$$
\begin{aligned}
&(P +' Q) +' R \\
&\quad = P + Q + R - 2 \cdot O'
\end{aligned}
$$
이므로 셋째는 $P + Q + R - 2 \cdot O' = N - 2 \cdot O'$, 곧 둘째와 같다.

**(5)** 군 항목의 (5)의 (ii)에 의해 $N = O$이고, 같은 (5)의 (i)에 의해 $O'$이 변곡점인 것은 정확히 $3 \cdot O' = N = O$일 때이다. 이때 (4)에 의해 $N' = O - 2 \cdot O' = O'$이다. 여기서 $3 \cdot O' = 2 \cdot O' + O'$을 썼다([[laws-of-exponents|지수법칙]]). $N = O$, $N' = O'$을 (4)에 넣으면 나머지가 나온다.
:::

## 예시와 반례

:::example[$X^3 + Y^3 - 9Z^3$에서 항등원을 변곡점으로 바꾸기]
삼차곡선 위의 군의 첫 예에서처럼 $\mathbb{Q}$ 위에서 $F = X^3 + Y^3 - 9Z^3$, $O = [1 : 2 : 1]$, $P = [2 : 1 : 1]$, $I = [1 : -1 : 0]$, $N = \mathsf{t}(O, O) = [-17 : 20 : 7]$이라 합시다. $X + Y = 0$ 위에서 $F = -9Z^3$이므로 $I$는 변곡점입니다.

$O' = I$로 두고 $P$를 두 번 더해 봅시다. $F$는 $X$와 $Y$를 바꾸어도 그대로이므로 $\mathsf{t}(P, P)$는 $N$의 앞의 두 좌표를 바꾼 $[20 : -17 : 7]$입니다. $I$, $N$, $[20 : -17 : 7]$은 직선 $7x + 7y = 3z$ 위에 있으므로

$$
\begin{aligned}
P +' P &= \mathsf{t}(I, [20 : -17 : 7]) \\
&= N
\end{aligned}
$$

입니다. $O$를 항등원으로 한 $P + P$는 $O$와 $[20 : -17 : 7]$의 셋째 교점 $[919 : -271 : 438]$이므로 $N$과 다릅니다. (1)은 $P + P - I = N$이라고 말합니다. 그 예에서 본 $P + I = N$과 견주면 $P + P = N + I$이고 $2 \cdot I = P$입니다. 실제로 $\mathsf{t}(I, I) = I$이고 $\mathsf{t}(O, I) = P$이므로 $I + I = P$입니다.

$I$를 항등원으로 하면 $O$와 $P$는 서로의 역원입니다. $O$, $P$, $I$가 한 직선과 $F$의 세 교점이기 때문입니다.
:::

:::example[점이 셋인 곡선의 세 가지 덧셈]
원소가 둘인 체 위의 $F = X^3 + Y^2Z + YZ^2$은 단순점이 $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[0 : 1 : 1]$의 셋이고 모두 변곡점입니다. 차례로 $A$, $B$, $C$라 합시다. $A$를 항등원으로 하면 $B + C = A$, $B + B = C$입니다. $B$를 항등원으로 하면 $A +' C = B$, $C +' C = A$입니다. 표는 다르지만 $\theta$가 $A, B, C$를 $B, C, A$로 옮겨 앞의 표를 뒤의 표로 바꿉니다. 세 점 가운데 어느 것을 항등원으로 삼아도 한 직선과 $F$의 세 교점의 합은 그 항등원입니다.
:::

:::counterexample[두 군 사이의 준동형이 아닌 항등함수]
첫 예에서 두 군은 같은 집합 $\mathsf{Sm}(F)$ 위에 있지만, $P$를 $P$로 보내는 항등함수는 $+_O$의 군에서 $+_I$의 군으로 가는 준동형이 아닙니다. 준동형은 항등원을 항등원으로 보내야 하는데 $O \ne I$이기 때문입니다. $\theta$로 한 번 밀어야 합니다.
:::

## 확인 질문

:::check[$O$가 변곡점이 아니어도 $3 \cdot O' = O$이면 $O'$은 변곡점입니까?]
아닙니다. $3 \cdot O' = O$이고 $O$가 변곡점이 아니면 $N \ne O$이므로 $3 \cdot O' \ne N$이고, 삼차곡선 위의 군의 (5)의 (i)에 의해 $O'$은 변곡점이 아닙니다. $O' = O$가 그런 예입니다. $O$에서는 늘 $3 \cdot O = O$입니다.
:::

:::check[변곡점 $O'$이 있는 곡선에서 변곡점이 아닌 $O$를 항등원으로 쓰고 있습니다. 한 직선과의 세 교점 $P, Q, R$의 합 $P + Q + R$을 $O'$으로 나타내면 무엇입니까?]
$3 \cdot O'$입니다. $O'$이 변곡점이므로 $3 \cdot O' = N$이고, 세 교점의 합은 $N$입니다. 변곡점이 여럿이면 그 가운데 어느 것을 넣어도 같은 점이 나옵니다.
:::

:::check[$\theta$ 말고도 두 군 사이의 동형사상이 있습니까?]
있을 수 있습니다. $(\mathsf{Sm}(F), +_O)$에서 $P$를 $-P$로 보내는 것은 자기 자신으로의 동형사상이므로, 이것에 $\theta$를 합성한 함수도 두 군 사이의 동형사상입니다. $P$를 $O' - P$로 보내는 함수입니다. $2 \cdot P = O$가 아닌 $P$가 있으면 이 함수는 $\theta$와 다릅니다. $O' - P = N - P - (N - O') = \mathsf{t}(P, \mathsf{t}(O, O'))$이므로, $\mathsf{t}(O, O')$을 한 번 구해 두면 이 함수의 값은 $P$마다 직선 하나를 그어 얻습니다.
:::
