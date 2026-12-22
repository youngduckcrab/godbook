---
title: 점이 q + 1 개인 타원곡선
title_en: Elliptic Curves with q + 1 Points
aliases: [점의 개수가 q + 1 인 타원곡선, y² = x³ + ax 와 y² = x³ + b 의 점의 개수, elliptic curves with q+1 points, number of points of y^2 = x^3 + 1]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체에서, q 를 4 로 나눈 나머지가 3 이면 a ≠ 0 인 타원곡선 y² = x³ + ax 의 점이 q + 1 개이고, q 를 3 으로 나눈 나머지가 2 이면 b ≠ 0 인 타원곡선 y² = x³ + b 의 점이 q + 1 개이다. 앞의 것은 x 를 −x 로 바꾸면 제곱 판정값의 부호가 바뀐다는 것으로, 뒤의 것은 세제곱하는 함수가 전단사라는 것으로 보인다.
requires: [divisibility, congruence-modulo-n, function, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, number-groups, sum-over-a-finite-set-in-an-abelian-group, field, ring-basic-properties, characteristic-of-a-ring, finite-products-in-a-commutative-ring, order-of-a-finite-field, elliptic-curve, points-of-an-elliptic-curve, squares-in-a-finite-field, points-of-elliptic-curves-examples, point-count-by-quadratic-character]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.4 (p.146); Answers and Hints, Chapter 6 의 4 (p.153)"
    checked: original
    note: "연습문제 6.4 는 y² = x³ + 1 에 대하여 p = 5, 7, 11, 13, 17, 19, 23, 29 일 때의 N_p 를 적고, p ≡ 2 (mod 3) 인 소수에서의 규칙을 짐작해 증명하라고 한다. 답은 'the pattern is that Np = p + 1' 이라 하고, 증명의 힌트로 'when p ≡ 2 (mod 3), the map x ↦ x³ on (Z/pZ)∗ is an automorphism, so x ↦ x³ + 1 is a bijection' 과 4장의 제곱에 관한 사실을 쓰라고 한다. (2)는 이것을 b ≠ 0 인 y² = x³ + b 와 원소가 q 개인 유한체로 넓힌 것이고, 세제곱의 역함수를 (c^k)³ = c 인 지수 k 로 직접 적는다. 예시 '원소가 11개인 체에서 두 조건이 함께 성립하는 경우'와 반례 '원소가 7개인 체 위의 $y^2 = x^3 + 1$'의 점의 개수 12 는 연습문제의 목록에 있는 N_11, N_7 과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 표수가 $2$도 $3$도 아니라 하자. $q = |F|$로 쓴다. 타원곡선은 [[elliptic-curve|타원곡선의 방정식]]의 것이고, $E_{a,b}(F)$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이며, 제곱 판정값 $s_F$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 것이다. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

1. ($q$를 $4$로 나눈 나머지가 $3$일 때) $q \equiv 3 \pmod 4$라 하자. 그러면 $s_F(-1) = -1$이다. $a \in F$이고 $a \ne 0$이면 $(a, 0)$은 타원곡선이고
   $$
   |E_{a,0}(F)| = q + 1
   $$
   이다.
2. ($q$를 $3$으로 나눈 나머지가 $2$일 때) $q \equiv 2 \pmod 3$이라 하자. 그러면 $2q - 1 = 3k$인 자연수 $k$가 있고, 모든 $c \in F$에서
   $$
   (c^3)^k = (c^k)^3 = c
   $$
   이다. 따라서 $c$에 $c^3$을 대응시키는 함수 $F \to F$는 전단사이다. $b \in F$이고 $b \ne 0$이면 $(0, b)$는 타원곡선이고
   $$
   |E_{0,b}(F)| = q + 1
   $$
   이다.
:::

:::english
Let $F$ be a finite field whose characteristic is neither $2$ nor $3$, and write $q = |F|$. Elliptic curves, $E_{a,b}(F)$ and the quadratic character $s_F$ are those of the entries on the equation of an elliptic curve, on points of an elliptic curve and on squares in a finite field; powers are those of finite products in a commutative ring.

1. (When $q \equiv 3 \pmod 4$) Suppose $q \equiv 3 \pmod 4$. Then $s_F(-1) = -1$. If $a \in F$ and $a \ne 0$, then $(a, 0)$ is an elliptic curve and $|E_{a,0}(F)| = q + 1$.
2. (When $q \equiv 2 \pmod 3$) Suppose $q \equiv 2 \pmod 3$. Then there is a natural number $k$ with $2q - 1 = 3k$, and $(c^3)^k = (c^k)^3 = c$ for all $c \in F$. Hence the function $F \to F$ sending $c$ to $c^3$ is a bijection. If $b \in F$ and $b \ne 0$, then $(0, b)$ is an elliptic curve and $|E_{0,b}(F)| = q + 1$.
:::

## 직관

[[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (1)에 의해 점이 $q + 1$개라는 것은 합 $\sum_{c} s_F(g(c))$가 $0$이라는 것입니다. 두 경우 모두 이 합을 직접 계산하지 않고, 합의 모양을 바꾸어 $0$임을 보입니다.

$y^2 = x^3 + ax$에서 $g(c) = c^3 + ac$는 홀함수입니다. $c$를 $-c$로 바꾸면 값의 부호가 바뀌고, $-1$이 제곱이 아닌 체에서는 부호를 바꾸면 "제곱이다"와 "제곱이 아니다"가 맞바뀝니다. 그러면 $x$좌표 $c$ 위의 점의 수와 $-c$ 위의 점의 수의 합이 늘 $2$가 되어, 둘씩 짝지은 $x$좌표가 평균 한 개씩의 점을 가집니다.

$y^2 = x^3 + b$에서는 세제곱이 $F$의 원소를 뒤섞기만 하는 체가 있습니다. 그런 체에서는 $c^3 + b$가 $c$를 따라 $F$의 원소를 정확히 한 번씩 지나가므로, 그 제곱 판정값을 모두 더한 것은 $F$ 전체의 제곱 판정값의 합, 곧 $0$입니다.

## 증명

:::idea
(1)은 $c$에 $-c$를 대응시키는 전단사로 합을 다시 적어 합이 자기 자신의 $-1$배임을 보이고, (2)는 세제곱의 역함수로 합을 $F$ 전체의 제곱 판정값의 합으로 바꾼다.
:::

:::hint
(1)에서 $q = 4j + 3$이면 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)의 $m$은 무엇인가? (2)에서 $c^{2q - 1}$을 $c^q$를 써서 계산해 보라.
:::

:::proof
$g$와 합의 기호는 [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 것이다. 그 항목의 (1)에 의해, 두 경우 모두 $\sum_{c \in F} s_F(g(c)) = 0$을 보이면 점의 개수가 $q + 1$이다. 두 순서쌍이 타원곡선이라는 것은 [[elliptic-curve|타원곡선의 방정식]]의 (4)이다.

**1의 증명.** $q \equiv 3 \pmod 4$이므로 $q - 3 = 4j$인 정수 $j$가 있다. $q \ge 1$이므로 $j \ge 0$이다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $q = 2m + 1$인 자연수 $m$은 하나뿐이고, $q = 2(2j + 1) + 1$이므로 $m = 2j + 1$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)에 의해 $(-1)^m = \bigl((-1)^2\bigr)^j (-1) = 1^j (-1) = -1$이다. 유한체의 제곱인 원소의 (2)에 의해 $s_F(-1) \cdot 1 = (-1)^m = -1 = (-1) \cdot 1$이고, 그 (2)의 마지막 문장에 의해 $s_F(-1) = -1$이다.

$g(c) = c^3 + ac$이므로 모든 $c \in F$에서 $g(-c) = -c^3 - ac = (-1)g(c)$이다. 유한체의 제곱인 원소의 (3)에 의해
$$
\begin{aligned}
s_F(g(-c)) &= s_F(-1)\,s_F(g(c)) \\
&= -s_F(g(c))
\end{aligned}
$$
이다. $c$에 $-c$를 대응시키는 함수 $F \to F$는 자기 자신이 역함수이므로 전단사이다([[bijective-iff-inverse-is-a-function|전단사일 조건]]). $S = \sum_{c \in F} s_F(g(c))$라 하면 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
S &= \sum_{c \in F} s_F(g(-c)) \\
&= \sum_{c \in F} \bigl(-s_F(g(c))\bigr) = -S
\end{aligned}
$$
이다. 따라서 $2S = 0$이고, $S$는 정수이므로 $S = 0$이다.

**2의 증명.** $q \equiv 2 \pmod 3$이므로 $q - 2 = 3i$인 정수 $i$가 있고, $q \ge 1$이므로 $i \ge 0$이다. $2q - 1 = 6i + 3 = 3(2i + 1)$이므로 $k = 2i + 1$은 자연수이고 $2q - 1 = 3k$이다. 유한체의 제곱인 원소의 (7)에 의해 모든 $c \in F$에서 $c^q = c$이다. $q - 1 \ge 0$이므로 가환환의 유한 곱과 거듭제곱의 (6)의 (ii)를 두 번 쓰면
$$
\begin{aligned}
c^{2q-1} &= c^q\,c^{q-1} = c\,c^{q-1} \\
&= c^{1 + (q-1)} = c^q = c
\end{aligned}
$$
이다. 그 (6)의 (iii)에 의해 $(c^3)^k = c^{3k} = c^{2q-1} = c$이고 $(c^k)^3 = c^{3k} = c$이다. 그러므로 $c$에 $c^k$를 대응시키는 함수는 $c$에 $c^3$을 대응시키는 함수 $\kappa : F \to F$의 역함수이고, $\kappa$는 전단사이다.

$g(c) = c^3 + b$이다. 유한집합 위의 합의 (3)을 $\kappa$에 쓰고, 다시 $x$에 $x + b$를 대응시키는 전단사(역함수는 $x$에 $x - b$를 대응시키는 함수)에 쓰면
$$
\begin{aligned}
\sum_{c \in F} s_F(c^3 + b) &= \sum_{x \in F} s_F(x + b) \\
&= \sum_{x \in F} s_F(x) = 0
\end{aligned}
$$
이다. 마지막 등호는 유한체의 제곱인 원소의 (5)이다.
:::

## 예시와 반례

:::example[원소가 11개인 체에서 두 조건이 함께 성립하는 경우]
$11 = 4 \cdot 2 + 3 = 3 \cdot 3 + 2$이므로 $\mathbb{Z}_{11}$에서는 (1)과 (2)가 둘 다 쓰입니다. $y^2 = x^3 + x$와 $y^2 = x^3 + 1$은 모두 점이 $12$개입니다. (2)의 $k$는 $(2 \cdot 11 - 1)/3 = 7$이고, 예를 들어 $[2]^3 = [8]$에서 $[8]^7 = [2]$입니다($8^2 = 64 = 5 \cdot 11 + 9$, $8^4 \equiv 81 \equiv 4$, $8^7 = 8^4 \cdot 8^2 \cdot 8 \equiv 4 \cdot 9 \cdot 8 = 288 = 26 \cdot 11 + 2$).
:::

:::example[원소가 5개인 체의 세제곱]
$q = 5$이면 $k = 3$입니다. $\mathbb{Z}_5$에서 세제곱은 $0, 1, 4$를 그대로 두고 $[2]^3 = [8] = [3]$, $[3]^3 = [27] = [2]$로 $[2]$와 $[3]$을 맞바꿉니다. 그래서 $x^3 + 1$은 $x = 0, 1, 2, 3, 4$에서 $1, 2, 4, 3, 0$으로 $\mathbb{Z}_5$의 원소를 한 번씩 지나고, 제곱 판정값의 합은 $1 - 1 + 1 - 1 + 0 = 0$입니다. 점은 $6$개입니다.
:::

:::counterexample[원소가 5개인 체 위의 $y^2 = x^3 - x$]
$5 \equiv 1 \pmod 4$이므로 (1)은 쓰이지 않습니다. 실제로 [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (3)에 의해 이 곡선의 점은 $8$개이고 $5 + 1 = 6$이 아닙니다. $\mathbb{Z}_5$에서는 $[2]^2 = [4] = [-1]$이어서 $-1$이 제곱이고, $c$를 $-c$로 바꾸어도 제곱 판정값이 그대로입니다.
:::

:::counterexample[원소가 7개인 체 위의 $y^2 = x^3 + 1$]
$7 \equiv 1 \pmod 3$이므로 (2)는 쓰이지 않습니다. $\mathbb{Z}_7$에서 $x^3$은 $x = 0$에서 $0$, $x = 1, 2, 4$에서 $1$, $x = 3, 5, 6$에서 $6$이므로 세제곱하는 함수는 전단사가 아닙니다. $x^3 + 1$의 값은 $1$이 한 번, $2$가 세 번, $0$이 세 번이고, $1$과 $2 = [3]^2$은 $0$이 아닌 제곱입니다. [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (2)에서 $u = 3$, $w = 4$이므로 점은 $1 + 3 + 8 = 12$개이고 $7 + 1 = 8$이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $a \ne 0$이라는 가정은 어디에 쓰입니까? $a = 0$이면 무엇이 달라집니까?]
점의 개수를 세는 계산에는 쓰이지 않습니다. $a = 0$이어도 $\sum_c s_F(c^3) = 0$이고 방정식 $y^2 = x^3$의 해는 $q$개입니다. 가정은 $(a, 0)$이 타원곡선이기 위해 필요합니다. $(0, 0)$은 [[elliptic-curve|타원곡선의 방정식]]의 (4)에 의해 타원곡선이 아니므로 $E_{0,0}(F)$는 정의되지 않습니다.
:::

:::check[$q \equiv 3 \pmod 4$일 때 $y^2 = x^3 + ax$의 좌표를 갖는 점 가운데 $y$좌표가 $0$인 것은 몇 개입니까? $a$가 $-1$일 때와 $1$일 때를 비교하라.]
$y$좌표가 $0$인 점은 $c^3 + ac = c(c^2 + a) = 0$인 $c$마다 하나입니다. $c = 0$은 늘 근입니다. $a = 1$이면 $c^2 = -1$인데 (1)에 의해 $-1$은 제곱이 아니므로 근은 $0$ 하나뿐이고 점은 $1$개입니다. $a = -1$이면 $c^2 = 1$에서 $c = \pm 1$이 더해져 점이 $3$개입니다. 두 경우 모두 점의 총수는 $q + 1$이고, $u$가 홀수이므로 [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (4)대로 짝수입니다.
:::
