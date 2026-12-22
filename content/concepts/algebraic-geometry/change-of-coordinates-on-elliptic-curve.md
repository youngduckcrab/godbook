---
title: 타원곡선의 좌표 바꾸기
title_en: Change of Coordinates on an Elliptic Curve
aliases: [타원곡선의 계수 바꾸기, 정수 계수의 타원곡선으로 바꾸기, change of coordinates, scaling an elliptic curve, clearing denominators of an elliptic curve]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 체의 0 이 아닌 원소 u 로 x좌표에 u², y좌표에 u³ 을 곱하면 계수가 a, b 인 타원곡선의 점의 군이 계수가 u⁴a, u⁶b 인 타원곡선의 점의 군과 동형이 된다. 따라서 유리수 계수의 타원곡선은 점의 군을 바꾸지 않고 정수 계수의 타원곡선으로 바꿀 수 있다.
requires: [field, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, group-homomorphism, group-isomorphism, order-of-an-element, order-of-a-finite-field, inverse-function, rational-numbers-field, squares-in-a-finite-field]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.7 (p.147)과 그 답 (p.154)"
    checked: original
    note: "(5)가 연습문제 6.7 이다. 출처는 정수 계수의 방정식 가운데 해의 집합이 처음 방정식의 해의 집합과 일대일로 대응하는 것이 있음을 보이라고 하고, 답에서 방정식의 양변에 공통분모의 거듭제곱을 곱해 x 와 y 에 흡수시키라고 힌트를 준다. (1), (2)는 그 대응이 군의 동형사상임을 아무 체에서 보인 것이고, 증명은 이 항목이 썼다."
  - ref: dalawat-congruent-numbers
    loc: "1절 Congruent numbers, Corollary 9 뒤의 문단 (p.7); 6절 Elliptic curves : results and conjectures, THEOREM 18 뒤의, ℚ_p 위의 타원곡선을 다루는 문단 (p.15)"
    checked: original
    note: "출처는 y 에 √α y 를 대응시키면 곡선 αy² = x³ − x 와 y² = x³ − x 가 ℚ(√α) 위에서 동형이라고 적는다. (4)는 d 가 체 안의 제곱이면 계수가 d²a, d³b 인 곡선이 처음 곡선과 같은 군을 준다는, 같은 종류의 사실이다. p.15 는 ℚ_p 위의 타원곡선의 계수를 변수를 바꾸어 ℤ_p 의 원소로 둘 수 있다고 적으며, (5)의 정수 계수로 바꾸기와 같은 종류의 일이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $a, b \in F$라 하자. 원소 앞의 정수는 [[elliptic-curve|타원곡선의 방정식]]의 정수배이다. 점의 집합 $E_{a,b}(F)$와 무한원점 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 그 덧셈군은 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. $u \in F$이고 $u \ne 0$이라 하자.

1. (바꾼 계수) $4(u^4a)^3 + 27(u^6b)^2 = u^{12}(4a^3 + 27b^2)$이다. 따라서 $(a, b)$가 $F$ 위의 타원곡선인 것은 정확히 $(u^4a, u^6b)$가 $F$ 위의 타원곡선일 때이다.
2. (점의 군의 동형) $(a, b)$가 $F$ 위의 타원곡선이라 하자. 좌표를 갖는 점 $(x, y)$에 $(u^2x, u^3y)$를, $\mathbf{o}$에 $\mathbf{o}$를 대응시키는 것은 군의 [[group-isomorphism|동형사상]]
   $$
   \theta_u : E_{a,b}(F) \to E_{u^4a,\,u^6b}(F)
   $$
   이다. 그 역함수는 $E_{u^4a,\,u^6b}(F)$의 좌표를 갖는 점 $(x, y)$에 $(u^{-2}x, u^{-3}y)$를, $\mathbf{o}$에 $\mathbf{o}$를 대응시킨다.
3. (위수와 개수) (2)에서 점 $P \in E_{a,b}(F)$의 [[order-of-an-element|위수]]가 유한한 것은 정확히 $\theta_u(P)$의 위수가 유한할 때이고, 그때 두 위수는 같다. $F$가 [[order-of-a-finite-field|유한체]]이면 $|E_{a,b}(F)| = |E_{u^4a,\,u^6b}(F)|$이다.
4. (제곱인 $d$) $(a, b)$가 $F$ 위의 타원곡선이고 $d \in F$, $d \ne 0$이 $F$의 원소의 제곱이면, $(d^2a, d^3b)$는 $F$ 위의 타원곡선이고 $E_{d^2a,\,d^3b}(F)$는 $E_{a,b}(F)$와 동형이다.
5. (정수 계수) $a, b \in \mathbb{Q}$이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선이면, $u^4a$와 $u^6b$가 정수인 자연수 $u$가 있다. 이 $u$에 대하여 $A = u^4a$, $B = u^6b$라 하면 $(A, B)$는 정수 계수의 타원곡선이고 $E_{A,B}(\mathbb{Q})$는 $E_{a,b}(\mathbb{Q})$와 동형이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $a, b \in F$. Let $u \in F$ with $u \ne 0$.

1. (The new coefficients) $4(u^4a)^3 + 27(u^6b)^2 = u^{12}(4a^3 + 27b^2)$. Hence $(a, b)$ is an elliptic curve over $F$ exactly when $(u^4a, u^6b)$ is.
2. (Isomorphism of the groups of points) Let $(a, b)$ be an elliptic curve over $F$. Sending each point $(x, y)$ with coordinates to $(u^2x, u^3y)$ and $\mathbf{o}$ to $\mathbf{o}$ defines a group isomorphism
   $$
   \theta_u : E_{a,b}(F) \to E_{u^4a,\,u^6b}(F).
   $$
   Its inverse sends each point $(x, y)$ of $E_{u^4a,\,u^6b}(F)$ with coordinates to $(u^{-2}x, u^{-3}y)$ and $\mathbf{o}$ to $\mathbf{o}$.
3. (Orders and the number of points) In (2), a point $P \in E_{a,b}(F)$ has finite order exactly when $\theta_u(P)$ has finite order, and then the two orders are equal. If $F$ is a finite field, then $|E_{a,b}(F)| = |E_{u^4a,\,u^6b}(F)|$.
4. (When $d$ is a square) If $(a, b)$ is an elliptic curve over $F$ and $d \in F$, $d \ne 0$, is the square of an element of $F$, then $(d^2a, d^3b)$ is an elliptic curve over $F$ and $E_{d^2a,\,d^3b}(F)$ is isomorphic to $E_{a,b}(F)$.
5. (Integer coefficients) If $a, b \in \mathbb{Q}$ and $(a, b)$ is an elliptic curve over $\mathbb{Q}$, then there is a positive integer $u$ such that $u^4a$ and $u^6b$ are integers. With $A = u^4a$ and $B = u^6b$ for this $u$, the pair $(A, B)$ is an elliptic curve with integer coefficients, and $E_{A,B}(\mathbb{Q})$ is isomorphic to $E_{a,b}(\mathbb{Q})$.
:::

## 직관

모눈종이의 가로 눈금과 세로 눈금을 바꾸어 그리는 일입니다. 방정식 $y^2 = x^3 + ax + b$의 양쪽에 $u^6$을 곱하면
$$
\begin{aligned}
(u^3y)^2 &= (u^2x)^3 \\
&\quad + u^4a(u^2x) + u^6b
\end{aligned}
$$
이므로, 가로를 $u^2$배, 세로를 $u^3$배 한 점은 계수가 $u^4a$, $u^6b$인 곡선 위에 있습니다. $2$와 $3$이라는 지수는 $y^2$과 $x^3$에 같은 $u^6$이 붙게 하려고 고른 것입니다.

눈금을 바꾸어도 직선은 직선으로 가고, 세 점이 한 직선 위에 있다는 사실도 그대로입니다. 점의 덧셈은 직선으로 정했으므로 덧셈도 그대로 옮겨집니다. 기울기만 $u$배가 됩니다.

(5)의 쓰임은 분모를 없애는 것입니다. 유리수 계수의 곡선에서 유리수점의 군이 궁금하면 정수 계수의 곡선만 보아도 됩니다.

## 증명

:::idea
옮긴 점이 새 곡선 위에 있다는 것은 방정식에 $u^6$을 곱해 확인한다. 덧셈을 지킨다는 것은 옮긴 두 점의 기울기가 처음 기울기의 $u$배라는 것에서 나온다.
:::

:::hint
다른 두 점을 지날 때와 접선일 때로 나누어 $\lambda(\theta_u(P), \theta_u(Q))$를 $\lambda(P, Q)$로 적어 보라.
:::

:::proof
$F$가 체이므로 $u \ne 0$이면 $u$의 모든 거듭제곱은 $0$이 아니다.

**1의 증명.** $4u^{12}a^3 + 27u^{12}b^2 = u^{12}(4a^3 + 27b^2)$이고 $u^{12} \ne 0$이므로 한쪽이 $0$이 아닌 것과 다른 쪽이 $0$이 아닌 것은 같다.

**2의 증명.** (1)에 의해 $(u^4a, u^6b)$는 타원곡선이다. $x, y \in F$에 대하여
$$
\begin{aligned}
&(u^3y)^2 - (u^2x)^3 \\
&\qquad - u^4a(u^2x) - u^6b \\
&\ = u^6(y^2 - x^3 - ax - b)
\end{aligned}
$$
이므로, $(x, y)$가 $E_{a,b}(F)$의 점인 것은 정확히 $(u^2x, u^3y)$가 $E_{u^4a,\,u^6b}(F)$의 점일 때이다. 따라서 $\theta_u$는 $E_{a,b}(F)$에서 $E_{u^4a,\,u^6b}(F)$로의 함수이다. $u^{-1}$과 타원곡선 $(u^4a, u^6b)$에 같은 말을 쓰면, 진술에 적은 반대 방향의 대응 $\theta'$은 $E_{u^4a,\,u^6b}(F)$에서 $E_{a,b}(F)$로의 함수이다. $u^{-2}u^2 = 1$, $u^{-3}u^3 = 1$이므로 두 함수를 어느 순서로 합성해도 항등함수이다. 그러므로 $\theta_u$는 전단사이고 $\theta'$은 그 [[inverse-function|역함수]]이다.

$P, Q \in E_{a,b}(F)$에 대하여 $\theta_u(P + Q) = \theta_u(P) + \theta_u(Q)$임을 보인다. 합은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 세 경우로 나누어 계산한다.

*경우 1. $P$나 $Q$가 $\mathbf{o}$.* $\theta_u(\mathbf{o}) = \mathbf{o}$이므로 양쪽이 $\theta_u(Q)$ 또는 $\theta_u(P)$로 같다.

*경우 2. $P$가 좌표를 갖는 점이고 $Q = -P$.* $P = (x, y)$이면 $\theta_u(-P) = (u^2x, -u^3y) = -\theta_u(P)$이다. 양쪽이 모두 $\mathbf{o}$이다.

*경우 3. $P = (x_1, y_1)$, $Q = (x_2, y_2)$이고 $Q \ne -P$.* $\theta_u$가 단사이고 $\theta_u(-P) = -\theta_u(P)$이므로 $\theta_u(Q) \ne -\theta_u(P)$이다. $\lambda = \lambda(P, Q)$를 [[slope-of-chord-or-tangent|기울기]]라 하고, $\theta_u(P)$와 $\theta_u(Q)$의 기울기를 $\lambda'$이라 하자. $x_1 \ne x_2$이면 $u^2x_1 \ne u^2x_2$이고
$$
\lambda' = \frac{u^3y_2 - u^3y_1}{u^2x_2 - u^2x_1} = u\lambda
$$
이다. $x_1 = x_2$이면 $u^2x_1 = u^2x_2$이고, 새 곡선의 계수가 $u^4a$이므로
$$
\lambda' = \frac{3u^4x_1^2 + u^4a}{2u^3y_1} = u\lambda
$$
이다. $P + Q = (x_3, y_3)$이라 하면 $\theta_u(P) + \theta_u(Q)$의 $x$좌표는
$$
\begin{aligned}
&u^2\lambda^2 - u^2x_1 - u^2x_2 \\
&\quad = u^2x_3
\end{aligned}
$$
이고 $y$좌표는
$$
\begin{aligned}
&-u^3y_1 - u\lambda(u^2x_3 - u^2x_1) \\
&\quad = u^3\bigl(-y_1 - \lambda(x_3 - x_1)\bigr) \\
&\quad = u^3y_3
\end{aligned}
$$
이다. 따라서 $\theta_u(P) + \theta_u(Q) = \theta_u(P + Q)$이다.

그러므로 $\theta_u$는 전단사인 [[group-homomorphism|군 준동형]], 곧 동형사상이다.

**3의 증명.** [[group-isomorphism|군의 동형]]의 (3)(v)에 의해 정수 $n$에 대하여 $n \cdot P = \mathbf{o}$인 것은 정확히 $n \cdot \theta_u(P) = \mathbf{o}$일 때이므로, 위수가 유한한지와 그 값이 같다. $F$가 유한체이면 두 집합은 유한집합이고 $\theta_u$가 전단사이므로 원소의 개수가 같다.

**4의 증명.** $d = s^2$인 $s \in F$를 잡으면 $d \ne 0$이므로 $s \ne 0$이다. $d^2a = s^4a$, $d^3b = s^6b$이므로 (1)과 (2)를 $u = s$로 쓰면 된다.

**5의 증명.** 유리수체의 항목의 (3)에 의해 $ua$와 $ub$가 정수인 자연수 $u$가 있다. $u^4a = u^3(ua)$, $u^6b = u^5(ub)$는 정수이다. $\mathbb{Q}$의 표수는 $0$이고 $u \ne 0$이므로 (1)과 (2)를 $F = \mathbb{Q}$에 쓰면 된다.
:::

## 예시와 반례

:::example[분모를 없애기]
$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + \frac{1}{4}x$에는 점 $\left(\frac{1}{2}, \frac{1}{2}\right)$이 있습니다($\frac{1}{8} + \frac{1}{8} = \frac{1}{4}$). $u = 2$로 두면 $u^4 \cdot \frac{1}{4} = 4$이므로 새 곡선은 $y^2 = x^3 + 4x$이고, 이 점은 $(4 \cdot \frac{1}{2}, 8 \cdot \frac{1}{2}) = (2, 4)$로 갑니다. $16 = 8 + 8$로 확인됩니다. 접선의 기울기는 처음 곡선에서 $\frac{3/4 + 1/4}{1} = 1$이고 새 곡선에서 $\frac{12 + 4}{8} = 2$로, $u$배입니다.
:::

:::example[정수 계수를 더 작은 정수로 줄이기]
$u$는 $1$보다 작은 유리수여도 됩니다. $y^2 = x^3 + 64$에 $u = \frac{1}{2}$를 쓰면 $y^2 = x^3 + 1$이 되고, 점 $(8, 24)$는 $\left(\frac{8}{4}, \frac{24}{8}\right) = (2, 3)$으로 갑니다. 거꾸로 $y^2 = x^3 + 1$에 $u = 2$를 쓴 것이 $y^2 = x^3 + 64$입니다.
:::

:::counterexample[제곱이 아닌 d로 계수를 바꿀 때]
(4)에서 $d$가 제곱이라는 가정을 빼면 점의 개수가 달라질 수 있습니다. $\mathbb{Z}_5$ 위의 타원곡선 $y^2 = x^3 + x + 1$은 점이 $9$개입니다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]로 보면 $\mathbb{Z}_5$에서 $0$이 아닌 제곱은 $1$과 $4$이고, $d = 2$는 제곱이 아닙니다. $d^2 = 4$, $d^3 = 8 = 3$이므로 바꾼 곡선은 $y^2 = x^3 + 4x + 3$입니다. $x = 0, 1, 2, 3, 4$에서 오른쪽은 $3$, $3$, $4$, $2$, $3$이고 제곱인 것은 $x = 2$일 때의 $4$뿐이라 점은 $\mathbf{o}$와 $(2, \pm 2)$의 $3$개입니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - \frac{1}{3}x + \frac{1}{2}$을 정수 계수의 타원곡선으로 바꾸어라.]
$u = 6$이면 $u^4 = 1296$, $u^6 = 46656$이므로 $y^2 = x^3 - 432x + 23328$입니다. 점 $(x, y)$는 $(36x, 216y)$로 갑니다. $u = 6$보다 작은 자연수로는 되지 않습니다. $u^4$이 $3$의 배수이고 $u^6$이 $2$의 배수여야 하므로 $u$는 $2$와 $3$의 배수입니다.
:::

:::check[$u = -1$이면 $\theta_u$는 어떤 함수인가?]
$u^4 = u^6 = 1$이므로 곡선은 그대로이고, $(x, y)$는 $(x, -y)$로 갑니다. 곧 $\theta_{-1}(P) = -P$입니다. 아벨군에서 역원을 대응시키는 함수가 동형사상이라는 것의 한 예입니다.
:::
