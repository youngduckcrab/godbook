---
title: 타원곡선의 점의 예
title_en: Examples of Points of Elliptic Curves
aliases: [작은 체 위의 타원곡선의 점, points of elliptic curves over small fields]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 5개, 7개인 체 위의 네 타원곡선에서 x좌표마다 삼차식의 값이 제곱인지 살펴 점을 모두 적는다. 점의 개수는 9, 5, 8, 6 이고, 계수가 둘 다 0 인 방정식은 해가 있어도 타원곡선이 아님을 함께 본다.
requires: [number-of-elements-is-unique, integers-modulo-n, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, elliptic-curve, points-of-an-elliptic-curve, line-and-elliptic-curve, squares-in-a-finite-field]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.1절 The Definition, Figure 6.2 (p.125); 6.4.3 소절 The Elliptic Curve Discrete Logarithm Problem, Problem 6.4.3 뒤의 예와 그 뒤의 문단 (p.139); 6.6절 Exercises, 연습문제 6.3, 6.4 (p.146), Answers and Hints, Chapter 6 의 3 (p.153)"
    checked: original
    note: "출처 6.4.3 소절은 Z/7Z 위의 y² = x³ + x + 1 에서 E(Z/7Z) = {O, (2, 2), (0, 1), (0, 6), (2, 5)} 라고 적고, 연습문제 6.3 에서 Z/5Z 위의 같은 방정식의 원소 9개를 모두 적게 하며 답에 {O, (4, 2), (3, 4), (2, 4), (0, 4), (0, 1), (2, 1), (3, 1), (4, 3)} 을 적는다. (1)과 (2)는 이 두 목록과 같다. x 마다 x³ + ax + b 가 제곱인지 세는 방법은 p.139 의 'The naive algorithm' 이다. 확인 질문 '$\\mathbb{Z}_7$ 위의 타원곡선 $y^2 = x^3 + 1$의 점을 모두 구하라.' 의 개수 12 는 연습문제 6.4 가 적는 N₇ = 12 와 같은 값이다. 확인 질문 '$\\mathbb{Z}_5$ 위의 타원곡선 $y^2 = x^3 + x$의 점을 모두 구하라.' 의 방정식은 출처가 Figure 6.2 에서 Z/37Z 위의 점을 그린 것과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p = 5$ 또는 $p = 7$이라 하고, [[finite-integral-domain-is-a-field|체]] $\mathbb{Z}_p$의 원소 $[k]$를 이 항목에서는 $k$로 줄여 쓴다($k$는 정수). 따라서 등호는 $\mathbb{Z}_p$에서의 같음이고, $-1$은 $\mathbb{Z}_5$에서 $4$, $\mathbb{Z}_7$에서 $6$이다. $\mathbb{Z}_p$의 표수는 $p$이므로 $2$도 $3$도 아니다. 타원곡선은 [[elliptic-curve|타원곡선의 방정식]], 점의 집합 $E_{a,b}(\mathbb{Z}_p)$와 무한원점 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이다. $(x, \pm y)$는 두 점 $(x, y)$와 $(x, -y)$를 함께 적은 것이다.

1. $\mathbb{Z}_5$에서 $(1, 1)$은 타원곡선이고, $E_{1,1}(\mathbb{Z}_5)$의 원소는 $\mathbf{o}$, $(0, \pm 1)$, $(2, \pm 1)$, $(3, \pm 1)$, $(4, \pm 2)$의 $9$개이다.
2. $\mathbb{Z}_7$에서 $(1, 1)$은 타원곡선이고, $E_{1,1}(\mathbb{Z}_7)$의 원소는 $\mathbf{o}$, $(0, \pm 1)$, $(2, \pm 2)$의 $5$개이다.
3. $\mathbb{Z}_5$에서 $(-1, 0)$은 타원곡선이고, $E_{-1,0}(\mathbb{Z}_5)$의 원소는 $\mathbf{o}$, $(0, 0)$, $(1, 0)$, $(4, 0)$, $(2, \pm 1)$, $(3, \pm 2)$의 $8$개이다.
4. $\mathbb{Z}_7$에서 $(2, 3)$은 타원곡선이고, $E_{2,3}(\mathbb{Z}_7)$의 원소는 $\mathbf{o}$, $(2, \pm 1)$, $(3, \pm 1)$, $(6, 0)$의 $6$개이다.
5. $\mathbb{Z}_5$에서 $(0, 0)$은 타원곡선이 아니다. 방정식 $y^2 = x^3$을 만족하는 $(x, y) \in \mathbb{Z}_5 \times \mathbb{Z}_5$는 $(0, 0)$, $(1, \pm 1)$, $(4, \pm 2)$의 $5$개이다.
:::

:::english
Let $p = 5$ or $p = 7$. In this entry an element $[k]$ of the field $\mathbb{Z}_p$ is abbreviated to $k$ (where $k$ is an integer), so equality means equality in $\mathbb{Z}_p$, and $-1$ is $4$ in $\mathbb{Z}_5$ and $6$ in $\mathbb{Z}_7$. The characteristic of $\mathbb{Z}_p$ is $p$, hence neither $2$ nor $3$. Elliptic curves, the sets of points $E_{a,b}(\mathbb{Z}_p)$ and the point at infinity $\mathbf{o}$ are those of the entries on the equation and on the points of an elliptic curve. We write $(x, \pm y)$ for the two points $(x, y)$ and $(x, -y)$.

1. Over $\mathbb{Z}_5$, $(1, 1)$ is an elliptic curve, and $E_{1,1}(\mathbb{Z}_5)$ has the $9$ elements $\mathbf{o}$, $(0, \pm 1)$, $(2, \pm 1)$, $(3, \pm 1)$, $(4, \pm 2)$.
2. Over $\mathbb{Z}_7$, $(1, 1)$ is an elliptic curve, and $E_{1,1}(\mathbb{Z}_7)$ has the $5$ elements $\mathbf{o}$, $(0, \pm 1)$, $(2, \pm 2)$.
3. Over $\mathbb{Z}_5$, $(-1, 0)$ is an elliptic curve, and $E_{-1,0}(\mathbb{Z}_5)$ has the $8$ elements $\mathbf{o}$, $(0, 0)$, $(1, 0)$, $(4, 0)$, $(2, \pm 1)$, $(3, \pm 2)$.
4. Over $\mathbb{Z}_7$, $(2, 3)$ is an elliptic curve, and $E_{2,3}(\mathbb{Z}_7)$ has the $6$ elements $\mathbf{o}$, $(2, \pm 1)$, $(3, \pm 1)$, $(6, 0)$.
5. Over $\mathbb{Z}_5$, $(0, 0)$ is not an elliptic curve. The pairs $(x, y) \in \mathbb{Z}_5 \times \mathbb{Z}_5$ satisfying $y^2 = x^3$ are the $5$ pairs $(0, 0)$, $(1, \pm 1)$, $(4, \pm 2)$.
:::

## 직관

유한체 위의 타원곡선에는 매끄러운 그림이 없습니다. 점의 집합은 표에 찍힌 몇 개의 점과 무한원점일 뿐입니다. 그래도 위아래의 대칭은 남아 있어, $y$좌표가 $0$이 아닌 점은 $(x, y)$와 $(x, -y)$가 짝을 이룹니다.

점을 찾는 방법은 단순합니다. $x$를 하나씩 넣어 $x^3 + ax + b$를 계산하고, 그 값이 제곱인지 봅니다. $0$이 아닌 제곱이면 점이 둘, $0$이면 하나, 제곱이 아니면 없습니다. 이 개수는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (4)에 의해 $1$에 제곱 판정값을 더한 것입니다. 같은 방정식 $y^2 = x^3 + x + 1$이 $\mathbb{Z}_5$에서는 $9$개, 더 큰 체 $\mathbb{Z}_7$에서는 $5$개의 점을 가집니다. 체가 크다고 점이 늘 더 많은 것은 아닙니다.

## 증명

:::idea
체마다 제곱표를 만들고, $x$의 값마다 삼차식의 값을 구해 제곱표에서 $y$를 찾는다.
:::

:::hint
$\mathbb{Z}_5$에서 $0$이 아닌 제곱은 $1$, $4$뿐이고, $\mathbb{Z}_7$에서는 $1$, $2$, $4$뿐이다.
:::

:::proof
좌표를 갖는 점은 $x$마다 $y^2 = x^3 + ax + b$인 $y$를 모두 찾으면 빠짐없이 얻는다. $d \in \mathbb{Z}_p$에 대하여 $y^2 = d$인 $y$는 다음과 같다. $d = 0$이면 $y = 0$뿐이다. $\mathbb{Z}_5$에서는 $(\pm 1)^2 = 1$, $(\pm 2)^2 = 4$이므로 $d = 1$이면 $\pm 1$, $d = 4$이면 $\pm 2$이고, $d = 2, 3$이면 없다. $\mathbb{Z}_7$에서는 $(\pm 1)^2 = 1$, $(\pm 2)^2 = 4$, $(\pm 3)^2 = 9 = 2$이므로 $d = 1$이면 $\pm 1$, $d = 4$이면 $\pm 2$, $d = 2$이면 $\pm 3$이고, $d = 3, 5, 6$이면 없다. $\mathbb{Z}_5$의 원소는 $0, \pm 1, \pm 2$이고 $\mathbb{Z}_7$의 원소는 $0, \pm 1, \pm 2, \pm 3$이므로 이것이 전부이다.

**1의 증명.** $4 + 27 = 31 = 1 \ne 0$이다. $x^3 + x + 1$의 값은 다음과 같다. 표의 –는 그런 $y$가 없다는 표시이다.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 값 | 1 | 3 | 1 | 1 | 4 |
| $y$ | ±1 | – | ±1 | ±1 | ±2 |

($2$에서 $11 = 1$, $3$에서 $31 = 1$, $4$에서 $69 = 4$이다.) 점은 $2 \cdot 4 = 8$개에 $\mathbf{o}$를 더해 $9$개이다.

**2의 증명.** $31 = 3 \ne 0$이다. $x^3 + x + 1$의 값은 다음과 같다.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| 값 | 1 | 3 | 4 | 3 | 6 | 5 | 6 |
| $y$ | ±1 | – | ±2 | – | – | – | – |

($2$에서 $11 = 4$, $3$에서 $31 = 3$, $4$에서 $69 = 6$, $5$에서 $131 = 5$, $6 = -1$에서 $-1 = 6$이다.) 점은 $4$개에 $\mathbf{o}$를 더해 $5$개이다.

**3의 증명.** $4 \cdot (-1)^3 = -4 = 1 \ne 0$이다. $x^3 - x$의 값은 다음과 같다.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 값 | 0 | 0 | 1 | 4 | 0 |
| $y$ | 0 | 0 | ±1 | ±2 | 0 |

($2$에서 $6 = 1$, $3$에서 $24 = 4$, $4$에서 $60 = 0$이다.) 점은 $3 + 4 = 7$개에 $\mathbf{o}$를 더해 $8$개이다.

**4의 증명.** $4 \cdot 8 + 27 \cdot 9 = 275 = 2 \ne 0$이다($275 = 7 \cdot 39 + 2$). $x^3 + 2x + 3$의 값은 다음과 같다.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| 값 | 3 | 6 | 1 | 1 | 5 | 5 | 0 |
| $y$ | – | – | ±1 | ±1 | – | – | 0 |

($2$에서 $15 = 1$, $3$에서 $36 = 1$, $4$에서 $75 = 5$, $5$에서 $138 = 5$, $6 = -1$에서 $-1 - 2 + 3 = 0$이다.) 점은 $4 + 1 = 5$개에 $\mathbf{o}$를 더해 $6$개이다.

**5의 증명.** [[elliptic-curve|타원곡선의 방정식]]의 (4)에 의해 $(0, 0)$은 타원곡선이 아니다. $x = 0, 1, 2, 3, 4$에서 $x^3$은 차례로 $0$, $1$, $8 = 3$, $27 = 2$, $64 = 4$이다. 따라서 해는 $(0, 0)$, $(1, \pm 1)$, $(4, \pm 2)$이다.
:::

## 예시와 반례

:::example[원소가 5개인 체에서 직선이 만나는 세 점]
(1)의 곡선에서 점 $(2, 1)$과 $(3, 1)$을 지나는 직선은 $\lambda = 0$, $\nu = 1$입니다. [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]의 (2)에 의해 셋째 점의 $x$좌표는 $0 - 2 - 3 = 0$이고, 목록에 있는 $(0, 1)$입니다. 실제로 $\mathbb{Z}_5$에서 $x^3 + x + 1 - 1 = x(x^2 + 1) = x(x - 2)(x - 3)$입니다.
:::

:::counterexample[해가 다섯인데 타원곡선이 아닌 방정식]
(5)의 방정식은 해가 다섯이나 있고, 해의 목록만 보면 다른 예와 다를 것이 없어 보입니다. 타원곡선인지는 해의 개수가 아니라 $4a^3 + 27b^2$이 $0$이 아닌지로 정합니다. $a = b = 0$이면 삼차식이 $x^3$이어서 근 $0$이 겹칩니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$ 위의 타원곡선 $y^2 = x^3 + x$의 점을 모두 구하라.]
$4 \cdot 1^3 = 4 \ne 0$이므로 타원곡선입니다. $x = 0, 1, 2, 3, 4$에서 $x^3 + x$는 $0$, $2$, $10 = 0$, $30 = 0$, $68 = 3$입니다. $2$와 $3$은 제곱이 아니므로 점은 $\mathbf{o}$, $(0, 0)$, $(2, 0)$, $(3, 0)$의 네 개이고, 모두 $P = -P$인 점입니다.
:::

:::check[$\mathbb{Z}_7$ 위의 타원곡선 $y^2 = x^3 + 1$의 점을 모두 구하라.]
$27 \cdot 1^2 = 27 = 6 \ne 0$이므로 타원곡선입니다. $x^3$은 $x = 0$에서 $0$, $x = 1, 2, 4$에서 $1$, $x = 3, 5, 6$에서 $6$이므로 $x^3 + 1$은 차례로 $1$, $2$, $0$입니다. $y^2 = 1$이면 $\pm 1$, $y^2 = 2$이면 $\pm 3$, $y^2 = 0$이면 $0$이므로 점은 $\mathbf{o}$, $(0, \pm 1)$, $(1, \pm 3)$, $(2, \pm 3)$, $(4, \pm 3)$, $(3, 0)$, $(5, 0)$, $(6, 0)$의 $12$개입니다.
:::
