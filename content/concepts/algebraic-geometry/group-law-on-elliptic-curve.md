---
title: 타원곡선의 점은 아벨군을 이룬다
title_en: The Points of an Elliptic Curve Form an Abelian Group
aliases: [타원곡선의 군 구조, 타원곡선의 군 법칙, 타원곡선 덧셈의 결합법칙, group law on an elliptic curve, associativity of elliptic curve addition]
kind: theorem
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 점의 집합은 덧셈으로 아벨군이다. 결합법칙은 세 점이 겹치거나 부호가 반대인 경우를 나누어 처리하고, 나머지 경우에는 세 점의 합의 공식이 양 끝의 두 점에 대해 대칭이라는 것으로 증명한다. 점의 정수배와 위수, 체를 옮기는 함수가 단사 준동형이라는 것, 유한체 위에서 유한 아벨군이 된다는 것도 적는다.
requires: [field, ring-homomorphism, group, number-groups, power-in-a-group, laws-of-exponents, order-of-an-element, order-divides-group-order, cyclic-subgroup, subgroup, homomorphism-kernel-and-image, group-homomorphism, group-isomorphism, order-of-a-finite-field, elliptic-curve, points-of-an-elliptic-curve, points-of-elliptic-curves-examples, addition-on-elliptic-curve, cancellation-for-elliptic-curve-addition, slope-identity-on-elliptic-curve, sum-of-three-points-on-elliptic-curve, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, Theorem 1.3 과 그 뒤의 문단 (p.1), Theorem 1.4 (p.2); 3절 Proof of Theorem 1.4, Lemma 3.1 (p.4–5), Proof of Theorem 1.4 (p.5)"
    checked: original
    note: "결합법칙의 증명은 출처의 것을 따른다. 출처는 O 가 있는 경우, P₃ = P₁, P₃ = −P₁, P₂ = −P₁, P₂ = −P₃, P₁ + P₂ = −P₃ 의 경우와 나머지로 나눈다. P₂ + P₃ = −P₁ 인 경우에는 앞 경우에서 P₁ 과 P₃ 을 바꾸면 P₁ + P₂ = −P₃ 과 같은 말임을 보이고 마지막 경우로 넘어간다. 이 항목은 이것을 경우 6 으로 따로 적는다. (4)와 (5)는 이 출처가 다루지 않는다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Theorem 6.2.2 (p.126), Proposition 6.2.4 의 증명 뒤의 문단들 (p.127–128), SAGE Example 6.2.5 (p.128)"
    checked: original
    note: "출처는 같은 정리를 진술하고 역원과 교환법칙을 설명한 뒤, 결합법칙을 이해하는 세 길로 평면기하로 옮기는 것, 식을 확인하는 것, 대수곡선의 인자의 이론을 든다. Example 6.2.5 는 P₁, P₂, P₃, P₁ + P₂, P₂ + P₃ 이 모두 다르고 0 이 아닌 경우의 등식을 컴퓨터로 확인한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$, 무한원점 $\mathbf{o}$, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다.

1. (결합법칙) 모든 $P_1, P_2, P_3 \in E_{a,b}(F)$에 대하여
   $$
   \begin{aligned}
   &(P_1 + P_2) + P_3 \\
   &\quad = P_1 + (P_2 + P_3)
   \end{aligned}
   $$
   이다.
2. (아벨군) $(E_{a,b}(F), +)$는 [[group|아벨군]]이다. 항등원은 $\mathbf{o}$이고 $P$의 역원은 $-P$이다.

이 군에는 [[number-groups|수로 이루어진 군]]의 덧셈 표기를 쓴다. 다만 항등원은 $0$ 대신 $\mathbf{o}$로 쓴다. 세 점의 합은 괄호 없이 $P_1 + P_2 + P_3$으로 쓰고, 정수 $n$과 점 $P$에 대하여 $n \cdot P$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 $n$배이다.

3. (정수배와 위수) $0 \cdot P = \mathbf{o}$, $1 \cdot P = P$이고 모든 정수 $m$, $n$과 모든 점 $P$, $Q$에 대하여 $(m + n) \cdot P = m \cdot P + n \cdot P$, $(mn) \cdot P = m \cdot (n \cdot P)$, $(-n) \cdot P = -(n \cdot P)$, $n \cdot (P + Q) = n \cdot P + n \cdot Q$이다. 점 $P$의 [[order-of-an-element|위수]]가 유한한 것은 정확히 $n \cdot P = \mathbf{o}$인 자연수 $n$이 있을 때이고, 그때 위수 $\operatorname{ord}(P)$는 그런 자연수 가운데 가장 작은 것이다.
4. (체를 옮기기) $K$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, 타원곡선의 점과 무한원점의 (4)의 함수 $\varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K)$는 단사인 [[group-homomorphism|군 준동형]]이다. 따라서 그 상은 $E_{\varphi(a),\varphi(b)}(K)$의 [[subgroup|부분군]]이고 $E_{a,b}(F)$와 동형이다. 정수 $n$과 점 $P \in E_{a,b}(F)$에 대하여 $\varphi_*(n \cdot P) = n \cdot \varphi_*(P)$이고, $n \cdot P = \mathbf{o}$인 것은 정확히 $n \cdot \varphi_*(P) = \mathbf{o}$일 때이다.
5. (유한체) $F$가 [[order-of-a-finite-field|유한체]]이면 $E_{a,b}(F)$는 유한 아벨군이다. 모든 점 $P$의 위수는 유한하고 $|E_{a,b}(F)|$의 약수이며, $|E_{a,b}(F)| \cdot P = \mathbf{o}$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and use the addition of that curve.

1. (Associativity) For all $P_1, P_2, P_3 \in E_{a,b}(F)$,
   $$
   \begin{aligned}
   &(P_1 + P_2) + P_3 \\
   &\quad = P_1 + (P_2 + P_3).
   \end{aligned}
   $$
2. (Abelian group) $(E_{a,b}(F), +)$ is an abelian group. Its identity element is $\mathbf{o}$ and the inverse of $P$ is $-P$.

We use additive notation for this group, except that the identity element is written $\mathbf{o}$ instead of $0$. The sum of three points is written $P_1 + P_2 + P_3$ without parentheses, and for an integer $n$ and a point $P$, $n \cdot P$ is the $n$th multiple of $P$ in the group.

3. (Multiples and orders) $0 \cdot P = \mathbf{o}$, $1 \cdot P = P$, and for all integers $m$, $n$ and all points $P$, $Q$ we have $(m + n) \cdot P = m \cdot P + n \cdot P$, $(mn) \cdot P = m \cdot (n \cdot P)$, $(-n) \cdot P = -(n \cdot P)$, and $n \cdot (P + Q) = n \cdot P + n \cdot Q$. A point $P$ has finite order if and only if $n \cdot P = \mathbf{o}$ for some natural number $n$, and then its order $\operatorname{ord}(P)$ is the least such natural number.
4. (Change of field) Let $K$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. Then the function $\varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K)$ is an injective group homomorphism. Hence its image is a subgroup of $E_{\varphi(a),\varphi(b)}(K)$ and is isomorphic to $E_{a,b}(F)$. For an integer $n$ and a point $P \in E_{a,b}(F)$ we have $\varphi_*(n \cdot P) = n \cdot \varphi_*(P)$, and $n \cdot P = \mathbf{o}$ if and only if $n \cdot \varphi_*(P) = \mathbf{o}$.
5. (Finite fields) If $F$ is a finite field, then $E_{a,b}(F)$ is a finite abelian group. Every point $P$ has finite order, this order divides $|E_{a,b}(F)|$, and $|E_{a,b}(F)| \cdot P = \mathbf{o}$.
:::

## 직관

아벨군의 조건 가운데 항등원, 역원, 교환법칙은 덧셈의 정의에서 바로 나왔습니다. 남은 하나가 결합법칙이고, 이 정리의 증명은 거의 모두 여기에 쓰입니다. 세 사람이 짐을 나를 때 누구의 짐을 먼저 합치든 결과가 같다는 것은 수의 덧셈에서는 당연해 보이지만, 여기서 "합친다"는 직선을 긋고 뒤집는 작도라서 증명이 필요합니다.

증명은 두 층으로 되어 있습니다. 세 점이 서로 얽혀 있을 때, 곧 같은 점이 있거나 부호가 반대인 점이 있거나 중간의 합이 나머지 점과 상쇄될 때는 [[cancellation-for-elliptic-curve-addition|타원곡선의 덧셈의 소거]]와 교환법칙, 합의 부호로 양쪽을 계산할 수 있습니다. 그렇지 않은 일반적인 경우에는 [[sum-of-three-points-on-elliptic-curve|세 점의 합의 공식]]이 있습니다. 그 공식이 $P_1$과 $P_3$을 바꾸어도 그대로이므로 $(P_1 + P_2) + P_3 = (P_3 + P_2) + P_1$이고, 교환법칙을 두 번 쓰면 오른쪽이 $P_1 + (P_2 + P_3)$입니다.

군이 되고 나면 앞에서 배운 군론을 그대로 쓸 수 있습니다. 한 점에서 시작해 정수배를 만들고, 위수를 묻고, 유한체 위에서는 점의 개수로 위수를 제한합니다. (4)는 작은 체의 점을 큰 체의 점으로 볼 때, 예를 들어 유리수점을 실수점으로 볼 때 군의 계산이 그대로 따라간다는 말입니다.

## 증명

:::idea
교환법칙 덕분에 결합법칙은 $(P_1 + P_2) + P_3 = (P_3 + P_2) + P_1$과 같은 말이다. 공식을 쓸 수 있는 경우에는 공식의 대칭성에서, 쓸 수 없는 경우에는 소거에서 이것을 얻는다.
:::

:::hint
세 점의 합의 공식을 $P_1$, $P_2$, $P_3$과 $P_3$, $P_2$, $P_1$에 모두 쓸 수 없는 경우를 빠짐없이 적어 보라.
:::

:::hint
$P_1 + P_2 = -P_3$이면 $P_3 = (-P_1) + (-P_2)$이다. $P_2 + P_3$을 소거로 계산하라.
:::

:::proof
"덧셈 항목"은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]을 뜻하고, "소거"는 [[cancellation-for-elliptic-curve-addition|타원곡선의 덧셈의 소거]]의 (2), 곧 모든 점 $P$, $Q$에서 $(P + Q) + (-P) = Q$라는 것을 뜻한다. 교환법칙은 덧셈 항목의 (1)이다. $-(-P) = P$도 쓴다.

**1의 증명.** 왼쪽을 $L = (P_1 + P_2) + P_3$, 오른쪽을 $R = P_1 + (P_2 + P_3)$이라 하고 경우를 나눈다. 뒤의 경우에서는 앞의 경우가 아니라고 가정한다.

*경우 1. 세 점 가운데 $\mathbf{o}$가 있다.* $\mathbf{o}$는 항등원이다. $P_1 = \mathbf{o}$이면 $L = P_2 + P_3 = R$이다. $P_2 = \mathbf{o}$이면 $L = P_1 + P_3 = R$이다. $P_3 = \mathbf{o}$이면 $L = P_1 + P_2 = R$이다.

*경우 2. $P_3 = P_1$이다.* 교환법칙을 두 번 쓰면
$$
\begin{aligned}
L &= (P_1 + P_2) + P_1 \\
&= P_1 + (P_1 + P_2) \\
&= P_1 + (P_2 + P_1) = R
\end{aligned}
$$
이다.

*경우 3. $P_3 = -P_1$이다.* 소거에 의해 $L = (P_1 + P_2) + (-P_1) = P_2$이다. 교환법칙과, 소거를 $-P_1$과 $P_2$에 쓴 것에 의해
$$
\begin{aligned}
R &= P_1 + \bigl(P_2 + (-P_1)\bigr) \\
&= \bigl((-P_1) + P_2\bigr) + P_1 = P_2
\end{aligned}
$$
이다. 따라서 $L = R$이다.

*경우 4. $P_2 = -P_1$이거나 $P_2 = -P_3$이다.* $P_2 = -P_1$이면 $L = \mathbf{o} + P_3 = P_3$이고, 소거를 $-P_1$과 $P_3$에 쓰면 $R = \bigl((-P_1) + P_3\bigr) + P_1 = P_3$이다. $P_2 = -P_3$이면 소거를 $-P_3$과 $P_1$에 써서
$$
\begin{aligned}
L &= \bigl(P_1 + (-P_3)\bigr) + P_3 \\
&= \bigl((-P_3) + P_1\bigr) + P_3 = P_1
\end{aligned}
$$
이고, $R = P_1 + \mathbf{o} = P_1$이다.

*경우 5. $P_1 + P_2 = -P_3$이다.* $L = (-P_3) + P_3 = \mathbf{o}$이다. 덧셈 항목의 (2)에 의해 $P_3 = -(P_1 + P_2) = (-P_1) + (-P_2)$이므로, 소거를 $-P_2$와 $-P_1$에 써서
$$
\begin{aligned}
P_2 + P_3 &= \bigl((-P_2) + (-P_1)\bigr) + P_2 \\
&= -P_1
\end{aligned}
$$
을 얻는다. 따라서 $R = P_1 + (-P_1) = \mathbf{o} = L$이다.

*경우 6. $P_2 + P_3 = -P_1$이다.* $R = P_1 + (-P_1) = \mathbf{o}$이다. $P_1 = -(P_2 + P_3) = (-P_2) + (-P_3)$이므로 소거를 $-P_2$와 $-P_3$에 써서
$$
\begin{aligned}
P_1 + P_2 &= \bigl((-P_2) + (-P_3)\bigr) + P_2 \\
&= -P_3
\end{aligned}
$$
을 얻는다. 따라서 $L = (-P_3) + P_3 = \mathbf{o} = R$이다.

*경우 7. 앞의 어느 경우도 아니다.* 세 점은 모두 좌표를 갖고, $P_3 \ne P_1$, $P_3 \ne -P_1$, $P_2 \ne -P_1$, $P_2 \ne -P_3$, $P_1 + P_2 \ne -P_3$이다. 곧 $P_1$, $P_2$, $P_3$은 이 순서로 [[slope-identity-on-elliptic-curve|두 기울기의 등식]]의 조건 (G)를 만족한다. 또 $P_1 \ne P_3$이고, $P_3 \ne -P_1$에서 $P_1 \ne -P_3$이며, $P_3 + P_2 = P_2 + P_3 \ne -P_1$이다. 따라서 $P_3$, $P_2$, $P_1$도 이 순서로 (G)를 만족한다. [[sum-of-three-points-on-elliptic-curve|세 점의 합의 공식]]의 (2)와 교환법칙에 의해
$$
\begin{aligned}
L &= (P_3 + P_2) + P_1 \\
&= P_1 + (P_3 + P_2) \\
&= P_1 + (P_2 + P_3) = R
\end{aligned}
$$
이다.

경우 7은 경우 1–6 의 나머지 전부이므로 모든 세 점에서 결합법칙이 성립한다.

**2의 증명.** (1)과 덧셈 항목의 (1)에 의해 결합법칙, 항등원, 역원의 조건과 교환법칙이 모두 성립한다.

**3의 증명.** 첫 두 등식은 [[power-in-a-group|군의 거듭제곱]]의 (4)이고, 나머지 등식은 [[laws-of-exponents|지수법칙]]의 (6)이다. 위수에 대한 문장은 원소의 위수의 정의를 덧셈 표기로 적은 것이다([[order-of-an-element|원소의 위수]]의 (7)).

**4의 증명.** 덧셈 항목의 (4)에 의해 $\varphi_*$는 준동형이고, 타원곡선의 점과 무한원점의 (4)에 의해 단사이다. 상이 부분군이라는 것은 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4), 동형은 [[group-isomorphism|군의 동형]]의 (4)이다. $\varphi_*(n \cdot P) = n \cdot \varphi_*(P)$는 군 준동형의 (3)이다. $\varphi_*$는 단사이고 $\varphi_*(\mathbf{o}) = \mathbf{o}$이므로 $n \cdot P = \mathbf{o}$인 것은 정확히 $\varphi_*(n \cdot P) = \mathbf{o}$, 곧 $n \cdot \varphi_*(P) = \mathbf{o}$일 때이다.

**5의 증명.** 타원곡선의 점과 무한원점의 (5)에 의해 $E_{a,b}(F)$는 유한집합이므로 (2)에 의해 유한 아벨군이다. 나머지는 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1), (2)이다.
:::

## 예시와 반례

:::example[순환군인 경우와 아닌 경우]
[[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (4)에 의해 $E_{2,3}(\mathbb{Z}_7)$은 원소가 $6$개입니다. $P = (2, 1)$의 배수를 차례로 구하면
$$
\begin{gathered}
P = (2, 1), \quad 2 \cdot P = (3, 6), \\
3 \cdot P = (6, 0), \quad 4 \cdot P = (3, 1), \\
5 \cdot P = (2, 6), \quad 6 \cdot P = \mathbf{o}
\end{gathered}
$$
입니다. 예를 들어 $2 \cdot P$는 $\lambda = \frac{3 \cdot 4 + 2}{2} = 0$에서 $x = -4 = 3$, $y = -1 = 6$입니다. $P$의 배수가 모든 점을 지나므로 이 군은 $P$가 생성하는 [[cyclic-subgroup|순환군]]입니다.

같은 항목의 (3)에 의해 $E_{-1,0}(\mathbb{Z}_5)$는 원소가 $8$개입니다. $(0, 0)$, $(1, 0)$, $(4, 0)$은 $y$좌표가 $0$이라 위수가 $2$입니다. $(2, 1)$에서는 $\lambda = \frac{3 \cdot 4 - 1}{2} = \frac{1}{2} = 3$이고 $2 \cdot (2, 1) = (0, 0)$이므로 $4 \cdot (2, 1) = \mathbf{o}$입니다. $(3, 2)$에서는 $\lambda = \frac{3 \cdot 9 - 1}{4} = \frac{1}{4} = 4$이고 $2 \cdot (3, 2) = (0, 0)$이므로 $4 \cdot (3, 2) = \mathbf{o}$입니다. 남은 두 점은 이 둘의 부호를 바꾼 것입니다. 모든 점에서 $4 \cdot P = \mathbf{o}$이므로 위수가 $8$인 점이 없고, 이 군은 순환군이 아닙니다.
:::

:::counterexample[무한원점을 뺀 집합]
$E_{a,b}(F)$에서 $\mathbf{o}$를 빼면 덧셈에 대하여 닫혀 있지 않을 수 있습니다. [[rational-numbers-field|유리수체]] 위의 $y^2 = x^3 + 1$에서 $(0, 1)$과 $(0, -1)$은 좌표를 갖지만 합은 $\mathbf{o}$입니다. 항등원도 사라집니다. 점 $P$ 하나에서라도 $P + R = P$이면 [[cancellation-for-elliptic-curve-addition|타원곡선의 덧셈의 소거]]의 (1)에 의해 $R = \mathbf{o}$이기 때문입니다. $\mathbf{o}$는 방정식의 해가 아니지만 군에는 꼭 있어야 하는 점입니다.
:::

## 확인 질문

:::check[좌표를 갖는 점 $P$, $Q$가 $P \ne -P$, $Q \ne P$, $Q \ne -P$를 만족할 때, 세 점 $P$, $P$, $Q$의 결합법칙은 증명의 어느 경우에 드는가?]
$P_1 = P_2 = P$, $P_3 = Q$입니다. $\mathbf{o}$가 없고 $Q \ne \pm P$이므로 경우 1, 2, 3 이 아닙니다. $P \ne -P$이고 $P \ne -Q$이므로 경우 4 도 아닙니다. $P + P = -Q$이면 경우 5 이고, 이때는 $P + Q = -P$도 성립합니다. $P + P \ne -Q$이면 경우 7 이어서 공식을 씁니다. 공식에서 첫째 기울기는 $P$에서의 접선의 기울기입니다.
:::

:::check[타원곡선 $y^2 = x^3 - 7x + 6$의 유리수점 $(1, 0)$, $(2, 0)$, $(-3, 0)$과 $\mathbf{o}$는 부분군을 이루는가?]
이룹니다. 세 점은 $y$좌표가 $0$이므로 $P + P = \mathbf{o}$이고, 직선 $y = 0$ 위의 서로 다른 세 점이므로 둘을 더하면 나머지 하나의 부호를 바꾼 점, 곧 나머지 하나입니다. 따라서 네 점의 집합은 덧셈과 부호 바꾸기에 대해 닫혀 있습니다. 어느 점의 위수도 $4$가 아니므로 이 군은 순환군이 아닙니다.
:::
