---
title: 점의 개수의 예
title_en: Examples of Point Counts
aliases: [유한체 위의 타원곡선의 점의 개수의 예, examples of point counts of elliptic curves, point counts over small prime fields]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 p 개인 체 위에서 y² = x³ + 1 과 y² = x³ − x 의 점이 p + 1 개인 소수 p 들, 원소가 13 개인 체 위의 y² = x³ + 1 과 그것을 2 로 비튼 곡선의 점의 개수 12 와 16, 원소가 17 개인 체 위의 y² = x³ + 2x + 2 의 점이 19 개여서 무한원점이 아닌 모든 점이 군을 생성한다는 것과 점 (5, 1) 의 몇 배수를 적는다.
requires: [prime-number, congruence-modulo-n, integers-modulo-n, finite-integral-domain-is-a-field, characteristic-of-a-ring, order-of-an-element, cyclic-subgroup, order-divides-group-order, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, squares-in-a-finite-field, point-count-by-quadratic-character, elliptic-curves-with-q-plus-one-points, quadratic-twist-point-count]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.4 (p.146); Answers and Hints, Chapter 6 의 4 (p.153); 6.3.2 소절 Motivation for the Elliptic Curve Method (pp.132–133)"
    checked: original
    note: "연습문제 6.4 는 y² = x³ + 1 의 N_p 를 'N5 = 6, N7 = 12, N11 = 12, N13 = 12, N17 = 18, N19 = 12, N23 = 24, and N29 = 30' 이라 적고 증명하지 않아도 된다고 한다. (1)의 y² = x³ + 1 부분은 이 가운데 p ≡ 2 (mod 3) 인 다섯 값이고, (2)와 반례 '원소가 13개인 체 위의 $y^2 = x^3 + 1$'의 12 는 N13 과 같다. pp.132–133 은 원소가 59 개인 체 위의 y² = x³ + x + 54 가 점이 57 개인 순환군이라고 점을 세어 알 수 있다고 적는다. (3)도 점의 개수가 소수여서 군이 순환군인 곡선이고, 곡선과 체는 다르다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$가 소수이면 $\mathbb{Z}_p$는 [[finite-integral-domain-is-a-field|체]]이고 표수가 $p$이다. 이 항목에서 $\mathbb{Z}_p$의 원소 $[k]$는 $k$로 줄여 쓴다($k$는 정수). 타원곡선, $E_{a,b}(\mathbb{Z}_p)$, $\mathbf{o}$, 덧셈과 정수배 $n \cdot P$, 위수 $\operatorname{ord}(P)$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다.

1. (점이 $p + 1$개) $p = 5, 11, 17, 23, 29$이면 $|E_{0,1}(\mathbb{Z}_p)| = p + 1$이다. $p = 7, 11, 19, 23$이면 $|E_{-1,0}(\mathbb{Z}_p)| = p + 1$이다.
2. (원소가 $13$개인 체) $|E_{0,1}(\mathbb{Z}_{13})| = 12$이고 $|E_{0,8}(\mathbb{Z}_{13})| = 16$이다. $(0, 8)$은 $(0, 1)$을 $2$로 비튼 곡선이다.
3. (원소가 $17$개인 체) $(2, 2)$는 $\mathbb{Z}_{17}$ 위의 타원곡선이고 $|E_{2,2}(\mathbb{Z}_{17})| = 19$이다. 따라서 군 $E_{2,2}(\mathbb{Z}_{17})$은 순환군이고, $\mathbf{o}$가 아닌 모든 점은 위수가 $19$이며 이 군의 생성원이다. $G = (5, 1)$은 점이고
   $$
   \begin{aligned}
   2 \cdot G &= (6, 3), \\
   3 \cdot G &= (10, 6), \\
   4 \cdot G &= (3, 1), \\
   6 \cdot G &= (16, 13), \\
   7 \cdot G &= (0, 6), \\
   12 \cdot G &= (0, 11)
   \end{aligned}
   $$
   이다.
:::

:::english
If $p$ is prime, $\mathbb{Z}_p$ is a field of characteristic $p$. In this entry an element $[k]$ of $\mathbb{Z}_p$ is written $k$ ($k$ an integer). Elliptic curves, $E_{a,b}(\mathbb{Z}_p)$, $\mathbf{o}$, addition, multiples $n \cdot P$ and orders are those of the entry on the group of points.

1. (Curves with $p + 1$ points) $|E_{0,1}(\mathbb{Z}_p)| = p + 1$ for $p = 5, 11, 17, 23, 29$, and $|E_{-1,0}(\mathbb{Z}_p)| = p + 1$ for $p = 7, 11, 19, 23$.
2. (The field with $13$ elements) $|E_{0,1}(\mathbb{Z}_{13})| = 12$ and $|E_{0,8}(\mathbb{Z}_{13})| = 16$; $(0, 8)$ is the twist of $(0, 1)$ by $2$.
3. (The field with $17$ elements) $(2, 2)$ is an elliptic curve over $\mathbb{Z}_{17}$ and $|E_{2,2}(\mathbb{Z}_{17})| = 19$. Hence $E_{2,2}(\mathbb{Z}_{17})$ is cyclic, and every point other than $\mathbf{o}$ has order $19$ and generates the group. $G = (5, 1)$ is a point, and $2 \cdot G = (6, 3)$, $3 \cdot G = (10, 6)$, $4 \cdot G = (3, 1)$, $6 \cdot G = (16, 13)$, $7 \cdot G = (0, 6)$, $12 \cdot G = (0, 11)$.
:::

## 직관

점의 개수는 곡선과 체에 따라 들쭉날쭉합니다. (1)은 그 가운데 규칙이 보이는 경우들입니다. 연습문제로 나온 $y^2 = x^3 + 1$의 개수 목록에서 $p$를 $3$으로 나눈 나머지가 $2$인 것만 골라 보면 모두 $p + 1$입니다. 나머지가 $1$인 $p = 13$에서는 (2)처럼 $12$개여서 규칙에서 벗어나지만, 그 곡선을 비틀면 $q + 1 = 14$의 반대쪽인 $16$개가 됩니다.

(3)의 곡선은 점이 소수 개입니다. 그러면 군에는 진부분군이 $\{\mathbf{o}\}$밖에 없어서 어느 점에서 시작해도 배수를 계속 구하면 모든 점을 지납니다. 뒤 단원에서 점의 배수를 쓰는 절차들을 보일 때 이 곡선을 씁니다.

## 증명

:::idea
(1)은 [[elliptic-curves-with-q-plus-one-points|점이 q + 1 개인 타원곡선]]에 넣고, (2)와 (3)의 개수는 [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (2)로 표를 만들어 센다. (3)의 배수는 덧셈 공식으로 계산한다.
:::

:::hint
$\mathbb{Z}_{13}$에서 $0$이 아닌 제곱은 $1, 3, 4, 9, 10, 12$이고, $\mathbb{Z}_{17}$에서는 $1, 2, 4, 8, 9, 13, 15, 16$이다.
:::

:::proof
$5, 7, 11, 13, 17, 19, 23, 29$는 소수이다. $p$가 이 가운데 하나이면 $\mathbb{Z}_p$는 원소가 $p$개인 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)) 표수는 $p$이므로([[characteristic-of-a-ring|환의 표수]]의 (4)) $2$도 $3$도 아니다.

**1의 증명.** $5, 11, 17, 23, 29$에서 $2$를 빼면 $3, 9, 15, 21, 27$로 모두 $3$의 배수이므로 이 $p$는 $p \equiv 2 \pmod 3$이다. $1 \ne 0$이므로 [[elliptic-curves-with-q-plus-one-points|점이 q + 1 개인 타원곡선]]의 (2)에 의해 $|E_{0,1}(\mathbb{Z}_p)| = p + 1$이다. $7, 11, 19, 23$에서 $3$을 빼면 $4, 8, 16, 20$으로 모두 $4$의 배수이므로 $p \equiv 3 \pmod 4$이다. $-1 \ne 0$이므로 그 항목의 (1)에 의해 $|E_{-1,0}(\mathbb{Z}_p)| = p + 1$이다.

**2의 증명.** $\mathbb{Z}_{13}$에서 $1^2, \dots, 6^2$은 $1, 4, 9, 3, 12, 10$이고 $(-y)^2 = y^2$이므로 $0$이 아닌 제곱은 이 여섯 개뿐이다. $(0, 1)$은 [[elliptic-curve|타원곡선의 방정식]]의 (4)에 의해 타원곡선이다. $x^3$과 $g(x) = x^3 + 1$의 값은 다음과 같다. 표의 $s$는 $g(x)$의 제곱 판정값이다.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $x^3$ | $0$ | $1$ | $8$ | $1$ | $12$ | $8$ | $8$ | $5$ | $5$ | $1$ | $12$ | $5$ | $12$ |
| $g(x)$ | $1$ | $2$ | $9$ | $2$ | $0$ | $9$ | $9$ | $6$ | $6$ | $2$ | $0$ | $6$ | $0$ |
| $s$ | $1$ | $-1$ | $1$ | $-1$ | $0$ | $1$ | $1$ | $-1$ | $-1$ | $-1$ | $0$ | $-1$ | $0$ |

($2^3 = 8$, $4^3 = 64 = 12$, $5^3 = 125 = 8$, $6^3 = 216 = 8$, $7^3 = 343 = 5$이고, $x^3$은 $(13 - x)^3 = -x^3$을 써서 나머지를 얻는다.) [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (2)에서 $u = 3$, $w = 4$이므로 $|E_{0,1}(\mathbb{Z}_{13})| = 1 + 3 + 8 = 12$이다.

$2$는 위의 여섯 제곱에 없으므로 $s(2) = -1$이다. $(0, 1)$을 $2$로 비튼 곡선은 $(2^2 \cdot 0, 2^3 \cdot 1) = (0, 8)$이고, [[quadratic-twist-point-count|비튼 곡선의 점의 개수]]의 (3)에 의해 $|E_{0,8}(\mathbb{Z}_{13})| = 2 \cdot 13 + 2 - 12 = 16$이다.

**3의 증명.** $4 \cdot 2^3 + 27 \cdot 2^2 = 140 = 8 \cdot 17 + 4$이므로 $\mathbb{Z}_{17}$에서 $4 \ne 0$이고 $(2, 2)$는 타원곡선이다. $\mathbb{Z}_{17}$에서 $1^2, \dots, 8^2$은 $1, 4, 9, 16, 8, 2, 15, 13$이므로 $0$이 아닌 제곱은 이 여덟 개뿐이다. $g(x) = x^3 + 2x + 2$의 값은 다음과 같다.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|---|---|---|
| $g(x)$ | $2$ | $5$ | $14$ | $1$ | $6$ | $1$ | $9$ | $2$ | $3$ |
| $s$ | $1$ | $-1$ | $-1$ | $1$ | $-1$ | $1$ | $1$ | $1$ | $-1$ |

| $x$ | $9$ | $10$ | $11$ | $12$ | $13$ | $14$ | $15$ | $16$ |
|---|---|---|---|---|---|---|---|---|
| $g(x)$ | $1$ | $2$ | $12$ | $3$ | $15$ | $3$ | $7$ | $16$ |
| $s$ | $1$ | $1$ | $-1$ | $-1$ | $1$ | $-1$ | $-1$ | $1$ |

(예를 들어 $g(5) = 125 + 12 = 137 = 8 \cdot 17 + 1$, $g(13) = 2197 + 28 = 2225 = 130 \cdot 17 + 15$이다.) $g(x) = 0$인 $x$는 없으므로 $u = 0$이고, $s = 1$인 $x$는 $0, 3, 5, 6, 7, 9, 10, 13, 16$의 $w = 9$개이다. 제곱 판정값으로 세는 점의 개수의 (2)에 의해 $|E_{2,2}(\mathbb{Z}_{17})| = 1 + 0 + 18 = 19$이다.

[[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (5)에 의해 이 군은 원소가 $19$개인 유한군이고, $19$는 소수이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $\mathbf{o}$가 아닌 모든 점은 위수가 $19$이고 생성원이며 군은 순환군이다.

$g(5) = 1 = 1^2$이므로 $G = (5, 1)$은 점이다. 배수는 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)와 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 기울기로 구한다. 아래에서 역원은 $2 \cdot 9 = 18 = 1$, $6 \cdot 3 = 18 = 1$, $12 \cdot 10 = 120 = 7 \cdot 17 + 1$, $11 \cdot 14 = 154 = 9 \cdot 17 + 1$에서 얻는다. 각 덧셈에서 두 점은 부호가 반대가 아니다($y$좌표가 $0$이 아니거나 $x$좌표가 다르다).

- $2 \cdot G = G + G$: $\lambda = (3 \cdot 25 + 2) \cdot 2^{-1} = 77 \cdot 9$이고 $77 = 9$이므로 $\lambda = 81 = 13$. $x = 169 - 10 = 159 = 6$, $y = -1 - 13(6 - 5) = -14 = 3$.
- $3 \cdot G = 2 \cdot G + G$: $\lambda = (1 - 3)(5 - 6)^{-1} = (-2)(-1) = 2$. $x = 4 - 6 - 5 = -7 = 10$, $y = -3 - 2(10 - 6) = -11 = 6$.
- $4 \cdot G = 2 \cdot G + 2 \cdot G$: $\lambda = (3 \cdot 36 + 2) \cdot 6^{-1} = 110 \cdot 3$이고 $110 = 8$이므로 $\lambda = 24 = 7$. $x = 49 - 12 = 37 = 3$, $y = -3 - 7(3 - 6) = 18 = 1$.
- $6 \cdot G = 3 \cdot G + 3 \cdot G$: $\lambda = (3 \cdot 100 + 2) \cdot 12^{-1} = 302 \cdot 10$이고 $302 = 13$이므로 $\lambda = 130 = 11$. $x = 121 - 20 = 101 = 16$, $y = -6 - 11(16 - 10) = -72 = 13$.
- $7 \cdot G = 6 \cdot G + G$: $\lambda = (1 - 13)(5 - 16)^{-1} = (-12)(-11)^{-1} = 12 \cdot 11^{-1} = 12 \cdot 14 = 168 = 15$. $x = 225 - 16 - 5 = 204 = 0$, $y = -13 - 15(0 - 16) = 227 = 6$.

$4 \cdot G = 2 \cdot (2 \cdot G)$, $6 \cdot G = 2 \cdot (3 \cdot G)$인 것은 타원곡선의 점은 아벨군을 이룬다의 (3)의 $(mn) \cdot P = m \cdot (n \cdot P)$이다. 끝으로 같은 (3)과 $19 \cdot G = \mathbf{o}$에 의해 $12 \cdot G = 19 \cdot G + (-7) \cdot G = -(7 \cdot G) = (0, -6) = (0, 11)$이다.
:::

## 예시와 반례

:::example[원소가 17개인 체에서 $G$의 배수로 $x$좌표가 $0$인 점 찾기]
(3)에서 $7 \cdot G = (0, 6)$이고 $12 \cdot G = (0, 11) = -(7 \cdot G)$입니다. $x$좌표가 $0$인 점은 $y^2 = g(0) = 2$의 해마다 하나이고 $6^2 = 36 = 2$이므로 정확히 이 둘입니다. 군이 순환군이므로 $(0, 6) = k \cdot G$인 $k$는 $19$를 법으로 하나뿐이고 그것이 $7$입니다. 이렇게 배수를 차례로 구해 맞추어 보는 것 말고 $k$를 찾는 빠른 방법을 이 항목은 다루지 않습니다.
:::

:::counterexample[원소가 13개인 체 위의 $y^2 = x^3 + 1$]
(1)의 $y^2 = x^3 + 1$은 $p$를 $3$으로 나눈 나머지가 $2$일 때 점이 $p + 1$개였습니다. $13 = 3 \cdot 4 + 1$에서는 (2)에 의해 점이 $12$개로 $14$가 아닙니다. 표에서 $x^3$은 $0$이 아닌 값 $1, 5, 8, 12$를 세 번씩 가지므로 세제곱하는 함수가 전단사가 아닙니다.
:::

## 확인 질문

:::check[(3)의 군에서 $5 \cdot G$를 구하라.]
$5 \cdot G = 4 \cdot G + G = (3, 1) + (5, 1)$입니다. $\lambda = (1 - 1)(5 - 3)^{-1} = 0$이므로 $x = 0 - 3 - 5 = -8 = 9$, $y = -1 - 0 = -1 = 16$이고 $5 \cdot G = (9, 16)$입니다. $g(9) = 1$이고 $16^2 = 256 = 15 \cdot 17 + 1$이므로 점이 맞습니다.
:::

:::check[원소가 $13$개인 체 위의 $(0, 1)$을 $3$으로 비틀면 점은 몇 개입니까?]
$3 = 4^2$은 제곱이므로 $s(3) = 1$이고, [[quadratic-twist-point-count|비튼 곡선의 점의 개수]]의 (4)에 의해 비튼 곡선 $(0, 27) = (0, 1)$의 점은 $12$개입니다. 실제로 $27 = 2 \cdot 13 + 1$이어서 비튼 곡선은 원래 곡선과 같습니다.
:::
