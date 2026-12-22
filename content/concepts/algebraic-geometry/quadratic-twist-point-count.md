---
title: 비튼 곡선의 점의 개수
title_en: Number of Points on a Twist
aliases: [비튼 곡선, 이차 비틂, quadratic twist, twist of an elliptic curve, point count of a quadratic twist]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 유한체 위의 타원곡선 y² = x³ + ax + b 와 0 이 아닌 d 에 대하여 y² = x³ + d²ax + d³b 를 d 로 비튼 곡선이라 한다. 비튼 곡선의 점의 개수가 q + 1 에서 떨어진 정도는 원래 곡선의 것에 d 의 제곱 판정값을 곱한 것이고, 따라서 d 가 제곱이 아니면 두 곡선의 점의 개수의 합은 2q + 2 이다.
requires: [integral-domain, function, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, number-groups, sum-over-a-finite-set-in-an-abelian-group, field, ring-basic-properties, characteristic-of-a-ring, finite-products-in-a-commutative-ring, order-of-a-finite-field, finite-field-examples, elliptic-curve, points-of-an-elliptic-curve, squares-in-a-finite-field, points-of-elliptic-curves-examples, point-count-by-quadratic-character, elliptic-curves-with-q-plus-one-points]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.4.3 소절 The Elliptic Curve Discrete Logarithm Problem, Problem 6.4.3 뒤의 문단 (p.139); 6.6절 Exercises, 연습문제 6.3 (p.146)"
    checked: original
    note: "p.139 는 x 마다 x³ + ax + b 가 제곱인지를 세어 #E(Z/pZ) 를 구하는 방법을 'The naive algorithm' 이라 부른다. 이 항목의 (2)는 그 셈에서 x 를 dx 로 바꾸면 각 항이 d 의 제곱 판정값만큼 부호가 바뀐다는 것을 적은 것이다. 출처의 이 문단은 비튼 곡선을 다루지 않는다. 예시 '원소가 5개인 체에서 2로 비튼 곡선'의 원래 곡선 y² = x³ + x + 1 은 연습문제 6.3 의 곡선이고, 확인 질문 '원소가 $7$개인 체에서 $(1, 1)$을 $3$으로 비튼 곡선은 무엇이고, 점은 몇 개입니까?'의 원래 곡선은 Problem 6.4.3 뒤의 예(점 5개)와 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 표수가 $2$도 $3$도 아니라 하자. $q = |F|$로 쓴다. $(a, b)$는 $F$ 위의 [[elliptic-curve|타원곡선]]이고, $E_{a,b}(F)$와 무한원점 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이며, 제곱 판정값 $s_F$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 것이다.

**비튼 곡선.** $d \in F$이고 $d \ne 0$일 때 순서쌍 $(d^2 a, d^3 b)$를 $(a, b)$를 **$d$로 비튼 곡선**(twist of $(a, b)$ by $d$)이라 한다. 곧 방정식 $y^2 = x^3 + d^2 a x + d^3 b$이다.

1. (타원곡선이다) $d \ne 0$이면 $(d^2 a, d^3 b)$는 $F$ 위의 타원곡선이다.
2. (점의 개수) $d \ne 0$이면
   $$
   \begin{aligned}
   &|E_{d^2 a, d^3 b}(F)| - (q + 1) \\
   &\quad = s_F(d)\bigl(|E_{a,b}(F)| - (q + 1)\bigr)
   \end{aligned}
   $$
   이다.
3. (제곱이 아닌 $d$) $s_F(d) = -1$이면
   $$
   \begin{aligned}
   &|E_{a,b}(F)| + |E_{d^2 a, d^3 b}(F)| \\
   &\quad = 2q + 2
   \end{aligned}
   $$
   이다. 그런 $d$는 $F$에 있다. $d$와 $d'$이 둘 다 제곱이 아니면 $(a, b)$를 $d$로 비튼 곡선과 $d'$으로 비튼 곡선은 점의 개수가 같다.
4. (제곱인 $d$) $d = e^2$이고 $e \ne 0$이면, $\mathbf{o}$에 $\mathbf{o}$를, 좌표를 갖는 점 $(x, y)$에 $(e^2 x, e^3 y)$를 대응시키는 것은 전단사인 함수 $E_{a,b}(F) \to E_{d^2 a, d^3 b}(F)$이다. 따라서 $|E_{d^2 a, d^3 b}(F)| = |E_{a,b}(F)|$이다.
:::

:::english
Let $F$ be a finite field whose characteristic is neither $2$ nor $3$, and write $q = |F|$. Let $(a, b)$ be an elliptic curve over $F$; $E_{a,b}(F)$ and $\mathbf{o}$ are those of the entry on points of an elliptic curve, and $s_F$ is the quadratic character.

**Twist.** For $d \in F$ with $d \ne 0$, the pair $(d^2 a, d^3 b)$ is called the **twist of $(a, b)$ by $d$**, that is, the equation $y^2 = x^3 + d^2 a x + d^3 b$.

1. (It is an elliptic curve) If $d \ne 0$, then $(d^2 a, d^3 b)$ is an elliptic curve over $F$.
2. (Number of points) If $d \ne 0$, then $|E_{d^2 a, d^3 b}(F)| - (q + 1) = s_F(d)\bigl(|E_{a,b}(F)| - (q + 1)\bigr)$.
3. (Nonsquare $d$) If $s_F(d) = -1$, then $|E_{a,b}(F)| + |E_{d^2 a, d^3 b}(F)| = 2q + 2$. Such a $d$ exists in $F$. If $d$ and $d'$ are both nonsquares, the twists of $(a, b)$ by $d$ and by $d'$ have the same number of points.
4. (Square $d$) If $d = e^2$ with $e \ne 0$, then sending $\mathbf{o}$ to $\mathbf{o}$ and a point $(x, y)$ with coordinates to $(e^2 x, e^3 y)$ is a bijection $E_{a,b}(F) \to E_{d^2 a, d^3 b}(F)$. Hence $|E_{d^2 a, d^3 b}(F)| = |E_{a,b}(F)|$.
:::

## 직관

$y^2 = x^3 + d^2 a x + d^3 b$에 $x = dX$를 넣으면 오른쪽이 $d^3(X^3 + aX + b)$가 됩니다. 그래서 비튼 곡선의 $x$좌표 $dX$ 위에 점이 몇 개인지는 원래 곡선의 삼차식의 값에 $d^3$을 곱한 것이 제곱인지로 정해집니다. $d$가 제곱이면 $d^3$도 제곱이어서 아무것도 바뀌지 않고, $d$가 제곱이 아니면 $d^3$도 제곱이 아니어서 $0$이 아닌 값마다 "제곱이다"와 "아니다"가 맞바뀝니다.

$d$가 제곱이 아닐 때, 삼차식의 값이 $0$이 아닌 $x$좌표마다 원래 곡선의 $x$좌표 위의 점의 수와 비튼 곡선의 대응하는 $x$좌표 위의 점의 수를 더하면 $2 + 0$이거나 $0 + 2$이고, 값이 $0$이면 $1 + 1$입니다. 어느 경우든 둘을 더하면 $2$이므로, 두 곡선의 좌표를 갖는 점을 모두 합하면 $2q$개, 무한원점 둘을 보태면 $2q + 2$개입니다. (3)은 이것을 말합니다. 한 곡선이 $q + 1$보다 많이 가지면 비튼 곡선은 꼭 그만큼 적게 가집니다.

## 증명

:::idea
비튼 곡선의 점의 개수 공식에서 $c = dx$로 바꾸어 각 항을 원래 곡선의 항에 $s_F(d)$를 곱한 것으로 적는다.
:::

:::hint
$s_F(d^3 t) = s_F(d)^3 s_F(t)$이고 $s_F(d)$는 $1$이거나 $-1$이다.
:::

:::proof
$g(c) = c^3 + ac + b$, $g'(c) = c^3 + d^2 a c + d^3 b$로 쓴다. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고 그 (6)의 지수법칙을 쓴다.

**1의 증명.**
$$
\begin{aligned}
&4(d^2 a)^3 + 27(d^3 b)^2 \\
&\quad = d^6 (4a^3 + 27b^2)
\end{aligned}
$$
이다. $d \ne 0$이므로 그 (7)에 의해 $d^6 \ne 0$이고, $4a^3 + 27b^2 \ne 0$이며 체는 [[integral-domain|정역]]이므로 곱은 $0$이 아니다.

**2의 증명.** 모든 $x \in F$에서
$$
\begin{aligned}
g'(dx) &= d^3 x^3 + d^3 a x + d^3 b \\
&= d^3 g(x)
\end{aligned}
$$
이다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (3)을 두 번 쓰면 $s_F(d^3 g(x)) = s_F(d)^3 s_F(g(x))$이다. $d \ne 0$이므로 $s_F(d)$는 $1$이거나 $-1$이고 $s_F(d)^3 = s_F(d)$이다. $x$에 $dx$를 대응시키는 함수 $F \to F$는 $c$에 $d^{-1} c$를 대응시키는 역함수를 가지므로 전단사이다([[bijective-iff-inverse-is-a-function|전단사일 조건]]). [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (3)과 (4)의 (ii)에 의해
$$
\begin{aligned}
\sum_{c \in F} s_F(g'(c)) &= \sum_{x \in F} s_F(g'(dx)) \\
&= \sum_{x \in F} s_F(d)\,s_F(g(x)) \\
&= s_F(d) \sum_{x \in F} s_F(g(x))
\end{aligned}
$$
이다. (1)에 의해 [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (1)을 두 곡선에 쓸 수 있고, 그것으로 양쪽 합을 $|E_{d^2 a, d^3 b}(F)| - (q + 1)$과 $|E_{a,b}(F)| - (q + 1)$로 바꾸면 (2)이다.

**3의 증명.** $s_F(d) = -1$을 (2)에 넣고 옮기면 첫 등식이다. 유한체의 제곱인 원소의 (1)에 의해 제곱이 아닌 원소는 $m \ge 1$개 있다. 그런 원소는 $0$이 아니다($0 = 0^2$). $d$, $d'$이 둘 다 제곱이 아니면 첫 등식에 의해 두 비튼 곡선의 점의 개수는 둘 다 $2q + 2 - |E_{a,b}(F)|$이다.

**4의 증명.** $d = e^2$이면 $d^2 a = e^4 a$, $d^3 b = e^6 b$이다. $(x, y)$가 $E_{a,b}(F)$의 좌표를 갖는 점이면
$$
\begin{aligned}
(e^3 y)^2 &= e^6 (x^3 + ax + b) \\
&= (e^2 x)^3 + e^4 a (e^2 x) + e^6 b
\end{aligned}
$$
이므로 $(e^2 x, e^3 y)$는 $E_{d^2 a, d^3 b}(F)$의 점이다. 거꾸로 $(X, Y)$가 $E_{d^2 a, d^3 b}(F)$의 좌표를 갖는 점이면 $e^{-1}$에 대한 같은 계산으로 $(e^{-2} X, e^{-3} Y)$는 $E_{a,b}(F)$의 점이다. 실제로 $(e^{-1})^4 \cdot e^4 a = a$이고 $(e^{-1})^6 \cdot e^6 b = b$이므로, $(a, b)$는 $(e^4 a, e^6 b)$를 $e^{-2}$로 비튼 것이다. 두 대응은 서로의 역함수이므로 전단사이다.
:::

## 예시와 반례

:::example[원소가 5개인 체에서 2로 비튼 곡선]
$\mathbb{Z}_5$에서 $[k]$를 $k$로 줄여 씁니다. $0$이 아닌 제곱은 $1, 4$뿐이므로 $s(2) = -1$입니다. $(1, 1)$을 $2$로 비튼 곡선은 $(4 \cdot 1, 8 \cdot 1) = (4, 3)$이고, [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (1)에 의해 $|E_{1,1}(\mathbb{Z}_5)| = 9$이므로 (3)에 의해 $|E_{4,3}(\mathbb{Z}_5)| = 12 - 9 = 3$입니다. 직접 세어 보면 $x^3 + 4x + 3$은 $x = 0, 1, 2, 3, 4$에서 $3, 3, 4, 2, 3$이므로 점은 $\mathbf{o}$, $(2, \pm 2)$의 셋입니다. 원래 곡선은 $5 + 1$보다 $3$개 많고 비튼 곡선은 $3$개 적습니다.
:::

:::counterexample[원소가 25개인 체에서는 개수가 그대로인 2로 비튼 곡선]
[[finite-field-examples|유한체의 예]]의 (2)의 원소가 $25$개인 체 $M$에는 $\beta^2 = 2 \cdot 1$인 $\beta$가 있습니다. 그래서 $M$에서는 $2 \cdot 1$이 제곱입니다. $M$의 표수는 $5$이므로 $4 \cdot 1 + 27 \cdot 1 = 31 \cdot 1 = 1 \ne 0$이고 $(1, 1)$은 $M$ 위의 타원곡선입니다. 따라서 (4)에 의해 $M$ 위의 $(1, 1)$과 그것을 $2 \cdot 1$로 비튼 곡선 $(4 \cdot 1, 3 \cdot 1)$은 점의 개수가 같습니다. 바로 앞의 예에서 $\mathbb{Z}_5$ 위의 두 곡선은 점이 $9$개와 $3$개로 달랐습니다. 같은 정수 $2$로 비틀어도 $2 \cdot 1$이 제곱인지는 체마다 다르고, 그에 따라 (3)과 (4) 가운데 쓰이는 것이 달라집니다.
:::

## 확인 질문

:::check[원소가 $7$개인 체에서 $(1, 1)$을 $3$으로 비튼 곡선은 무엇이고, 점은 몇 개입니까?]
$\mathbb{Z}_7$에서 $3^2 = 9 = 2$, $3^3 = 27 = 6$이므로 비튼 곡선은 $(2, 6)$입니다. $0$이 아닌 제곱은 $1, 2, 4$이므로 $3$은 제곱이 아닙니다. [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (2)에 의해 $|E_{1,1}(\mathbb{Z}_7)| = 5$이므로 (3)에 의해 $|E_{2,6}(\mathbb{Z}_7)| = 16 - 5 = 11$입니다.
:::

:::check[$a = 0$이거나 $b = 0$인 곡선을 비틀면 어떻게 됩니까?]
$(a, 0)$을 $d$로 비틀면 $(d^2 a, 0)$이고, $(0, b)$를 비틀면 $(0, d^3 b)$입니다. 계수가 $0$인 자리는 그대로 $0$입니다. 예를 들어 $q \equiv 3 \pmod 4$이면 [[elliptic-curves-with-q-plus-one-points|점이 q + 1 개인 타원곡선]]의 (1)에 의해 $(a, 0)$과 $(d^2 a, 0)$이 둘 다 점이 $q + 1$개이고, 이것은 (3)의 합 $2q + 2$와 맞습니다.
:::
