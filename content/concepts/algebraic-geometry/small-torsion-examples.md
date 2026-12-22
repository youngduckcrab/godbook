---
title: 위수가 작은 점의 예
title_en: Examples of Points of Small Order
aliases: [위수가 유한한 점의 예, 꼬임점의 예, examples of torsion points, points of small order on elliptic curves]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 유리수체 위의 타원곡선 네 개에서 위수가 2, 3, 4, 6, 7 인 점을 좌표로 보인다. 그 가운데 세 곡선에서는 위수가 2 인 유리수점을, 한 곡선에서는 위수가 3 인 유리수점도 모두 구한다. 원소가 7개인 체 위의 한 곡선에서는 무한원점이 아닌 여덟 점의 위수가 모두 3 이다.
requires: [rational-numbers-field, gauss-lemma, finite-integral-domain-is-a-field, elliptic-curve, points-of-an-elliptic-curve, points-of-elliptic-curves-examples, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, group-law-examples, doubling-formula, points-of-order-two, points-of-order-three, order-of-an-element, torsion-subsets-of-abelian-groups, cyclic-subgroup]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.1절 The Torsion Subgroup of E(Q), SAGE Example 6.5.3 (p.141); 6.6절 Exercises, 연습문제 6.4 (p.146)"
    checked: original
    note: "(4)의 곡선은 Example 6.5.3 에 있다. 출처는 Sage 로 이 곡선의 위수가 유한한 유리수점의 군이 원소 7개인 순환군과 동형이라는 출력만 보이고 점의 좌표는 적지 않는다. 이 항목은 위수가 7 인 점 하나와 그 배수를 적는다. (1)의 곡선은 연습문제 6.4 의 것인데, 출처는 거기에서 유한체 위의 점의 개수를 묻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
타원곡선은 [[elliptic-curve|타원곡선의 방정식]], 그 점과 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]], 덧셈과 정수배 $n \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이고, 위수 $\operatorname{ord}(P)$는 [[order-of-an-element|원소의 위수]]의 것이다. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고, $\mathbb{Z}_7$의 원소 $[k]$는 [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]에서처럼 $k$로 줄여 쓴다. $(x, \pm y)$는 두 점 $(x, y)$와 $(x, -y)$를 함께 적은 것이다.

1. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 1$에서 위수가 $2$인 점은 $(-1, 0)$뿐이고, 위수가 $3$인 점은 $(0, \pm 1)$뿐이다. $(2, \pm 3)$의 위수는 $6$이다.
2. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 4x$에서 위수가 $2$인 점은 $(0, 0)$뿐이다. $(2, \pm 4)$의 위수는 $4$이고 $2 \cdot (2, \pm 4) = (0, 0)$이다.
3. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 2x + 1$에서 위수가 $2$인 점은 $(1, 0)$뿐이다. $(0, \pm 1)$의 위수는 $4$이고 $2 \cdot (0, \pm 1) = (1, 0)$이다.
4. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 43x + 166$의 점 $P = (3, 8)$에 대하여
   $$
   \begin{aligned}
   2 \cdot P &= (-5, -16), \\
   3 \cdot P &= (11, -32), \\
   4 \cdot P &= (11, 32), \\
   5 \cdot P &= (-5, 16), \\
   6 \cdot P &= (3, -8)
   \end{aligned}
   $$
   이고 $7 \cdot P = \mathbf{o}$이다. 따라서 $\operatorname{ord}(P) = 7$이다.
5. $\mathbb{Z}_7$ 위의 타원곡선 $y^2 = x^3 + 2$의 점은 $\mathbf{o}$, $(0, \pm 3)$, $(3, \pm 1)$, $(5, \pm 1)$, $(6, \pm 1)$의 $9$개이고, $\mathbf{o}$가 아닌 여덟 점의 위수는 모두 $3$이다. 따라서 $T_3(E_{0,2}(\mathbb{Z}_7)) = E_{0,2}(\mathbb{Z}_7)$이고([[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 표기), $E_{0,2}(\mathbb{Z}_7)$은 [[cyclic-subgroup|순환군]]이 아니다.
:::

:::english
We use the addition, multiples $n \cdot P$ and orders $\operatorname{ord}(P)$ of the group of points of an elliptic curve. The element $[k]$ of $\mathbb{Z}_7$ is abbreviated to $k$, and $(x, \pm y)$ stands for the two points $(x, y)$ and $(x, -y)$.

1. On the elliptic curve $y^2 = x^3 + 1$ over $\mathbb{Q}$, the only point of order $2$ is $(-1, 0)$, and the only points of order $3$ are $(0, \pm 1)$. The points $(2, \pm 3)$ have order $6$.
2. On the elliptic curve $y^2 = x^3 + 4x$ over $\mathbb{Q}$, the only point of order $2$ is $(0, 0)$. The points $(2, \pm 4)$ have order $4$, and $2 \cdot (2, \pm 4) = (0, 0)$.
3. On the elliptic curve $y^2 = x^3 - 2x + 1$ over $\mathbb{Q}$, the only point of order $2$ is $(1, 0)$. The points $(0, \pm 1)$ have order $4$, and $2 \cdot (0, \pm 1) = (1, 0)$.
4. On the elliptic curve $y^2 = x^3 - 43x + 166$ over $\mathbb{Q}$, the point $P = (3, 8)$ satisfies
   $$
   \begin{aligned}
   2 \cdot P &= (-5, -16), \\
   3 \cdot P &= (11, -32), \\
   4 \cdot P &= (11, 32), \\
   5 \cdot P &= (-5, 16), \\
   6 \cdot P &= (3, -8)
   \end{aligned}
   $$
   and $7 \cdot P = \mathbf{o}$. Hence $\operatorname{ord}(P) = 7$.
5. The points of the elliptic curve $y^2 = x^3 + 2$ over $\mathbb{Z}_7$ are the $9$ points $\mathbf{o}$, $(0, \pm 3)$, $(3, \pm 1)$, $(5, \pm 1)$, $(6, \pm 1)$, and each of the eight points other than $\mathbf{o}$ has order $3$. Hence $T_3(E_{0,2}(\mathbb{Z}_7)) = E_{0,2}(\mathbb{Z}_7)$, and $E_{0,2}(\mathbb{Z}_7)$ is not cyclic.
:::

## 직관

위수가 작은 점을 찾는 데는 두 가지 길이 있습니다. 하나는 방정식을 푸는 것입니다. 위수가 $2$인 점은 삼차식의 근에서, 위수가 $3$인 점은 사차식의 근에서 나옵니다. 이 길은 "이것뿐이다"까지 말해 줍니다. (1)의 앞부분이 그렇습니다.

다른 하나는 점 하나를 잡고 계속 더해 보는 것입니다. 위수가 $4$인 점은 두 배 한 점이 가로축 위에 놓이는 점이고, 위수가 $7$인 점은 $4 \cdot P$가 $3 \cdot P$를 뒤집은 점인 점입니다. (4)에서 $x$좌표가 $3, -5, 11, 11, -5, 3$으로 가운데에서 되돌아가는 것이 보입니다. 이 길은 찾은 점의 위수를 알려 줄 뿐, 다른 점이 더 없다고는 말하지 않습니다.

(5)는 위수가 $3$인 점이 가장 많은 경우입니다. 여덟 점 가운데 어느 점에서 접선을 그어도 접선이 곡선과 다른 점에서 만나지 않습니다.

## 증명

:::idea
위수가 $2$인 점과 $3$인 점은 앞의 두 항목의 다항식의 유리수 근을 모두 찾아 구한다. 위수가 $4$인 점은 두 배 한 점의 위수가 $2$임을 보이고, 위수가 $7$인 점은 배수를 차례로 계산한다.
:::

:::hint
$7 \cdot P = \mathbf{o}$를 보이려면 $4 \cdot P = -(3 \cdot P)$이면 된다.
:::

:::proof
$\mathbb{Q}$ 위의 다항식의 유리수 근은 [[gauss-lemma|가우스 보조정리]]의 (3)(유리근 정리)으로 찾는다. 모닉인 정수 계수 다항식의 유리수 근은 상수항의 약수인 정수이다.

**1의 증명.** $27 \ne 0$이므로 타원곡선이다. $X^3 + 1 = (X + 1)(X^2 - X + 1)$이고 $X^2 - X + 1$에 $1$, $-1$을 넣으면 $1$, $3$이라 유리수 근이 없다. [[points-of-order-two|위수가 2인 점]]의 (1)에 의해 위수가 $2$인 점은 $(-1, 0)$뿐이다. [[points-of-order-three|위수가 3인 점]]의 다항식은 $\delta = 3X^4 + 12X = 3X(X^3 + 4)$이고, $X^3 + 4$에 $\pm 1, \pm 2, \pm 4$를 넣으면 $5$, $3$, $12$, $-4$, $68$, $-60$이라 유리수 근이 없다. $\delta$의 유리수 근은 $0$뿐이고 $y^2 = 1$에서 $y = \pm 1$이므로, 그 항목의 (1)에 의해 위수가 $3$인 점은 $(0, \pm 1)$뿐이다. $(2, 3)$의 위수가 $6$이라는 것은 [[group-law-examples|타원곡선의 덧셈의 예]]의 (3)이고, $(2, -3) = -(2, 3)$의 위수도 원소의 위수의 (5)에 의해 $6$이다.

**2의 증명.** $4 \cdot 4^3 = 256 \ne 0$이므로 타원곡선이다. $x$가 유리수이면 $x^2 + 4 > 0$이므로 $x^3 + 4x = x(x^2 + 4)$가 $0$인 유리수 $x$는 $0$뿐이고, 위수가 $2$인 점은 $(0, 0)$뿐이다. $16 = 8 + 8$이므로 $P = (2, \pm 4)$는 점이다. [[doubling-formula|배점 공식]]의 (1)에서 $x$좌표의 분자는 $a = 4$, $b = 0$에서 $16 - 32 + 16 = 0$이고 $y \ne 0$이므로, $2 \cdot P$는 $x$좌표가 $0$인 점이다. $y^2 = 0$이므로 $2 \cdot P = (0, 0)$이다. 따라서 $4 \cdot P = 2 \cdot (0, 0) = \mathbf{o}$이다. $\operatorname{ord}(P)$는 $4$의 약수이고(원소의 위수의 (2)) $2 \cdot P \ne \mathbf{o}$이므로 $4$이다.

**3의 증명.** $4 \cdot (-2)^3 + 27 = -5 \ne 0$이므로 타원곡선이다. $X^3 - 2X + 1 = (X - 1)(X^2 + X - 1)$이고 $X^2 + X - 1$에 $1$, $-1$을 넣으면 $1$, $-1$이라 유리수 근이 없다. 따라서 위수가 $2$인 점은 $(1, 0)$뿐이다. $P = (0, \pm 1)$은 점이고, 배점 공식의 (1)에 $x = 0$, $a = -2$를 넣으면 $2 \cdot P$의 $x$좌표는 $\frac{a^2}{4y^2} = \frac{4}{4} = 1$이다. $1 - 2 + 1 = 0$이므로 $2 \cdot P = (1, 0)$이다. (2)에서와 같이 $4 \cdot P = \mathbf{o}$이고 $2 \cdot P \ne \mathbf{o}$이므로 $\operatorname{ord}(P) = 4$이다.

**4의 증명.** $4 \cdot (-43)^3 + 27 \cdot 166^2 = -318028 + 744012 = 425984 \ne 0$이므로 타원곡선이고, $27 - 129 + 166 = 64$이므로 $P$는 점이다. 합은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)로, $\lambda$는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 식으로 계산한다.

$P$와 $P$의 기울기는 $\frac{27 - 43}{16} = -1$이다. $2 \cdot P$의 $x$좌표는 $1 - 6 = -5$, $y$좌표는 $-8 + (-5 - 3) = -16$이다.

$P = (3, 8)$과 $2 \cdot P = (-5, -16)$의 기울기는 $\frac{-24}{-8} = 3$이다. $3 \cdot P$의 $x$좌표는 $9 - 3 + 5 = 11$, $y$좌표는 $-8 - 3(11 - 3) = -32$이다.

$P = (3, 8)$과 $3 \cdot P = (11, -32)$의 기울기는 $\frac{-40}{8} = -5$이다. $4 \cdot P$의 $x$좌표는 $25 - 3 - 11 = 11$, $y$좌표는 $-8 + 5(11 - 3) = 32$이다.

따라서 $4 \cdot P = -(3 \cdot P)$이고 $7 \cdot P = 4 \cdot P + 3 \cdot P = \mathbf{o}$이다. 그러므로 $5 \cdot P = -(2 \cdot P) = (-5, 16)$이고 $6 \cdot P = -P = (3, -8)$이다. $k = 1, \dots, 6$에서 $k \cdot P \ne \mathbf{o}$이므로 $\operatorname{ord}(P) = 7$이다.

**5의 증명.** $\mathbb{Z}_7$은 [[finite-integral-domain-is-a-field|체]]이다. $27 \cdot 4 = 108 = 3 \ne 0$이므로 타원곡선이다. $\mathbb{Z}_7$에서 $0, \pm 1, \pm 2, \pm 3$의 제곱은 $0$, $1$, $4$, $2$이다. $x = 0, 1, \dots, 6$에서 $x^3 + 2$는 차례로 $2$, $3$, $3$, $1$, $3$, $1$, $1$이다. $3$은 제곱이 아니므로 좌표를 갖는 점은 진술의 여덟 개이다. $\delta = 3X^4 + 24X = 3X(X^3 + 8) = 3X(X^3 + 1)$이고, $x = 0$은 그 근이다. $x = 3, 5, 6$에서는 $x^3 + 2 = 1$이므로 $x^3 + 1 = 0$이고, 역시 $\delta$의 근이다. 위수가 3인 점의 (1)에 의해 여덟 점의 위수는 모두 $3$이다. 순환군이면 생성원의 배수가 $9$개여야 하는데, 어느 점 $P$도 $3 \cdot P = \mathbf{o}$라 배수가 많아야 $3$개이므로 순환군이 아니다.
:::

## 예시와 반례

:::example[위수가 6인 점을 위수가 2와 3인 점으로 만들기]
(1)의 곡선에서 $(-1, 0)$의 위수는 $2$이고 $(0, 1)$의 위수는 $3$입니다. 둘을 더하면 기울기가 $\frac{1 - 0}{0 + 1} = 1$이라 $x$좌표가 $1 + 1 - 0 = 2$, $y$좌표가 $0 - (2 + 1) = -3$이고, 합은 위수가 $6$인 점 $(2, -3)$입니다.
:::

:::counterexample[좌표가 정수라는 것만으로 위수를 짐작할 때]
(1)–(4)의 위수가 유한한 점은 좌표가 모두 정수입니다. 거꾸로 좌표가 정수라고 해서 위수가 작은 것은 아닙니다. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 2$의 점 $(3, 5)$에서 타원곡선의 덧셈의 예의 (2)에 의해 $2 \cdot (3, 5)$와 $3 \cdot (3, 5)$는 $\mathbf{o}$가 아니고 좌표가 정수도 아닙니다. 따라서 $(3, 5)$의 위수는 $1$, $2$, $3$이 아닙니다.
:::

## 확인 질문

:::check[(4)의 $P$에 대하여 $50 \cdot P$를 구하라.]
$50 = 7 \cdot 7 + 1$이므로 $50 \cdot P = 7 \cdot (7 \cdot P) + P = P = (3, 8)$입니다.
:::

:::check[(2)의 곡선에서 $(2, 4) + (0, 0)$을 계산하지 않고 구하라.]
$P = (2, 4)$라 하면 $(0, 0) = 2 \cdot P$이므로 합은 $3 \cdot P = 4 \cdot P - P = -P = (2, -4)$입니다. 좌표로는 기울기가 $2$이고 $x$좌표가 $4 - 2 = 2$, $y$좌표가 $-4 - 2(2 - 2) = -4$로 같습니다.
:::
