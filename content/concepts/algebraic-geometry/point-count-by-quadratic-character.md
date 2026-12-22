---
title: 제곱 판정값으로 세는 점의 개수
title_en: Counting Points by the Quadratic Character
aliases: [유한체 위의 타원곡선의 점의 개수, 점의 개수 공식, number of points of an elliptic curve over a finite field, point counting by the quadratic character]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체 위의 타원곡선의 점의 개수는 q + 1 에 x³ + ax + b 의 제곱 판정값을 모든 x 에 대해 더한 것이다. x좌표를 삼차식의 근, 값이 0 이 아닌 제곱인 것, 제곱이 아닌 것으로 나누어 개수를 다시 적고, 개수가 1 이상 2q + 1 이하라는 것과 그 홀짝이 근의 개수로 정해진다는 것을 보인다.
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, set-operations, number-groups, sum-over-a-finite-set-in-an-abelian-group, field, characteristic-of-a-ring, order-of-a-finite-field, elliptic-curve, points-of-an-elliptic-curve, squares-in-a-finite-field, points-of-elliptic-curves-examples]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.3.2 소절 Motivation for the Elliptic Curve Method (pp.132–133); 6.4.3 소절 The Elliptic Curve Discrete Logarithm Problem, Problem 6.4.3 뒤의 문단 (p.139); 6.6절 Exercises, 연습문제 6.3 (p.146)과 그 답 (p.153)"
    checked: original
    note: "p.139 는 'The naive algorithm to compute #E(Z/pZ) is to try each value of x ∈ Z/pZ and count how often x³ +ax+b is a perfect square mod p' 라고 적는다. (1)은 이 세는 방법을 제곱 판정값의 합으로 적은 것이고, 이 항목은 원소가 p 개인 체 대신 표수가 2 도 3 도 아닌 유한체에서 다룬다. pp.132–133 은 #E(Z/pZ) = p + 1 ± s 이고 s < 2√p 라는 것을 [Sil86, §V.1] 을 가리키며 증명 없이 적는다. 이 항목의 (3)은 그보다 약한 범위이다. 예시 '원소가 5개인 체 위의 $y^2 = x^3 + x + 1$을 공식으로 세기'의 곡선은 점 9개를 모두 적으라는 연습문제 6.3 의 곡선과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 표수가 $2$도 $3$도 아니라 하자. $q = |F|$로 쓴다. $(a, b)$는 $F$ 위의 [[elliptic-curve|타원곡선]]이고, $E_{a,b}(F)$와 무한원점 $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이며, 제곱 판정값 $s_F$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 것이다. 이 항목에서 $c \in F$에 대하여
$$
g(c) = c^3 + ac + b
$$
로 쓰고, $F$의 부분집합 세 개를
$$
\begin{aligned}
Z &= \{c \in F : g(c) = 0\}, \\
W &= \{c \in F : s_F(g(c)) = 1\}, \\
V &= \{c \in F : s_F(g(c)) = -1\}
\end{aligned}
$$
로 정한다. 합 $\sum_{c \in F}$는 덧셈군 $(\mathbb{Z}, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

1. (개수 공식)
   $$
   |E_{a,b}(F)| = q + 1 + \sum_{c \in F} s_F(g(c))
   $$
   이다.
2. (근과 제곱으로 나누기) $F$는 서로소인 세 집합 $Z$, $W$, $V$의 합집합이다. $u = |Z|$, $w = |W|$, $v = |V|$라 하면 $u + w + v = q$이고
   $$
   \begin{aligned}
   \sum_{c \in F} s_F(g(c)) &= w - v, \\
   |E_{a,b}(F)| &= 1 + u + 2w
   \end{aligned}
   $$
   이다. $y$좌표가 $0$인 좌표를 갖는 점은 정확히 $c \in Z$에 대한 $(c, 0)$이고, 그 개수는 $u$이다.
3. (범위) $1 + u \le |E_{a,b}(F)| \le 2q + 1 - u$이다. 특히 $1 \le |E_{a,b}(F)| \le 2q + 1$이다.
4. (홀짝) $|E_{a,b}(F)|$가 짝수인 것은 정확히 $u$가 홀수일 때이다.
:::

:::english
Let $F$ be a finite field whose characteristic is neither $2$ nor $3$, and write $q = |F|$. Let $(a, b)$ be an elliptic curve over $F$; $E_{a,b}(F)$, the point at infinity $\mathbf{o}$ and points with coordinates are those of the entry on points of an elliptic curve, and $s_F$ is the quadratic character of the entry on squares in a finite field. In this entry write $g(c) = c^3 + ac + b$ for $c \in F$, and define three subsets of $F$ by $Z = \{c \in F : g(c) = 0\}$, $W = \{c \in F : s_F(g(c)) = 1\}$, $V = \{c \in F : s_F(g(c)) = -1\}$. The sums $\sum_{c \in F}$ are sums over a finite set in the additive group $(\mathbb{Z}, +)$.

1. (Counting formula) $|E_{a,b}(F)| = q + 1 + \sum_{c \in F} s_F(g(c))$.
2. (Splitting by roots and squares) $F$ is the union of the disjoint sets $Z$, $W$, $V$. With $u = |Z|$, $w = |W|$, $v = |V|$ we have $u + w + v = q$, $\sum_{c \in F} s_F(g(c)) = w - v$ and $|E_{a,b}(F)| = 1 + u + 2w$. The points with coordinates whose $y$-coordinate is $0$ are exactly the $(c, 0)$ with $c \in Z$, and there are $u$ of them.
3. (Range) $1 + u \le |E_{a,b}(F)| \le 2q + 1 - u$. In particular $1 \le |E_{a,b}(F)| \le 2q + 1$.
4. (Parity) $|E_{a,b}(F)|$ is even exactly when $u$ is odd.
:::

## 직관

점을 셀 때는 $x$좌표마다 위에 놓인 점을 셉니다. $x = c$ 위의 점은 $y^2 = g(c)$의 해 $y$마다 하나씩이므로, $g(c)$가 $0$이 아닌 제곱이면 둘, $0$이면 하나, 제곱이 아니면 없습니다. 이 개수가 $1 + s_F(g(c))$이고, $q$개의 $x$좌표에서 이것을 더한 뒤 무한원점 하나를 보태면 (1)이 됩니다.

그래서 점의 개수가 $q + 1$에서 얼마나 떨어져 있는지는 합 $\sum_{c} s_F(g(c))$가 알려 줍니다. $g(c)$가 제곱인지 아닌지가 동전 던지기처럼 고르게 섞여 있다면 이 합은 $0$ 근처에 있을 것입니다. 하세 정리는 이 합의 절댓값이 $2\sqrt{q}$를 넘지 않는다는 정리입니다. 이 항목이 증명하는 (3)의 범위는 그보다 훨씬 약해서, 합이 $-q$와 $q$ 사이에 있다는 것만 말합니다.

(4)는 짝을 생각하면 보입니다. $y$좌표가 $0$이 아닌 점은 $(c, y)$와 $(c, -y)$로 짝지어지므로, 점의 개수의 홀짝은 무한원점 하나와 $y$좌표가 $0$인 점 $u$개가 정합니다.

## 증명

:::idea
좌표를 갖는 점을 $x$좌표로 나누어 더하고, 각 $x$좌표 위의 점의 개수에 제곱근의 개수를 쓴다.
:::

:::hint
$x$좌표가 $c$인 점의 집합과 $\{y \in F : y^2 = g(c)\}$ 사이의 전단사를 찾아라.
:::

:::proof
$C$를 좌표를 갖는 점 전체의 집합이라 하자. [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (5)에 의해 $E_{a,b}(F)$는 유한집합이고 $|E_{a,b}(F)| = |C| + 1$이다. $C$는 유한집합 $E_{a,b}(F)$의 부분집합이므로 유한집합이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)).

**1의 증명.** $c \in F$마다 $C_c = \{(x, y) \in C : x = c\}$로 두고, $Y_c = \{y \in F : y^2 = g(c)\}$라 하자. $y \in Y_c$에 $(c, y)$를 대응시키는 함수 $Y_c \to C_c$는 전단사이다. 값이 $C_c$에 속하는 것은 $E_{a,b}(F)$의 정의 그대로이고, 첫 성분이 같은 두 순서쌍은 둘째 성분이 같을 때만 같으므로 단사이며, $(c, y) \in C_c$이면 $y^2 = c^3 + ac + b = g(c)$이므로 전사이다. 따라서 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (4)에 의해 $|C_c| = |Y_c| = 1 + s_F(g(c))$이다.

$C$의 원소 $(x, y)$에 $x$를 대응시키는 함수 $C \to F$를 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (8)에 쓰면, $c \in F$에 대한 조각이 $C_c$이다. 모든 값이 $1$인 함수의 합은 (4)의 (iii)에 의해 원소의 개수이므로
$$
\begin{aligned}
|C| &= \sum_{P \in C} 1 = \sum_{c \in F} \sum_{P \in C_c} 1 \\
&= \sum_{c \in F} |C_c| \\
&= \sum_{c \in F} \bigl(1 + s_F(g(c))\bigr)
\end{aligned}
$$
이다. 유한집합 위의 합의 (4)의 (i)과 (iii)에 의해 마지막 합은 $q + \sum_{c \in F} s_F(g(c))$이고, $1$을 더하면 (1)이다.

**2의 증명.** 제곱 판정값의 정의에 의해 $s_F(g(c))$는 $g(c) = 0$일 때 $0$, $g(c)$가 $0$이 아닌 제곱일 때 $1$, 제곱이 아닐 때 $-1$이고, 모든 $c$는 이 셋 가운데 정확히 하나에 해당한다. 따라서 $Z$, $W$, $V$는 서로소이고 합집합이 $F$이다. 서로소인 합집합의 원소의 개수의 (1)을 두 번 쓰면 $u + w + v = q$이다. 유한집합 위의 합의 (7)의 (i)로 합을 세 조각으로 나누고 각 조각에 (4)의 (iii)을 쓰면
$$
\begin{aligned}
&\sum_{c \in F} s_F(g(c)) \\
&\quad = u \cdot 0 + w \cdot 1 + v \cdot (-1) \\
&\quad = w - v
\end{aligned}
$$
이다. (1)에 넣고 $q = u + w + v$를 쓰면 $|E_{a,b}(F)| = u + w + v + 1 + w - v = 1 + u + 2w$이다.

마지막 문장: 타원곡선의 점과 무한원점의 (3)에 의해 $c \in F$에 대하여 $(c, 0)$이 점인 것은 정확히 $g(c) = 0$일 때이다. 따라서 $y$좌표가 $0$인 좌표를 갖는 점의 집합은 $\{(c, 0) : c \in Z\}$이고, $c$에 $(c, 0)$을 대응시키는 함수 $Z \to \{(c, 0) : c \in Z\}$는 전단사이므로 그 개수는 $u$이다.

**3의 증명.** (2)에서 $w \ge 0$이므로 $|E_{a,b}(F)| \ge 1 + u$이다. 또 $v \ge 0$이므로 $w \le q - u$이고 $|E_{a,b}(F)| = 1 + u + 2w \le 1 + u + 2(q - u) = 2q + 1 - u$이다. $u \ge 0$이므로 둘째 문장이 나온다.

**4의 증명.** (2)에 의해 $|E_{a,b}(F)| - (1 + u) = 2w$는 짝수이다. 따라서 $|E_{a,b}(F)|$가 짝수인 것은 정확히 $1 + u$가 짝수일 때, 곧 $u$가 홀수일 때이다.
:::

## 예시와 반례

:::example[원소가 5개인 체 위의 $y^2 = x^3 + x + 1$을 공식으로 세기]
$F = \mathbb{Z}_5$이고 $[k]$를 $k$로 줄여 씁니다. $x = 0, 1, 2, 3, 4$에서 $g(x) = x^3 + x + 1$은 $1, 3, 1, 1, 4$이고, $\mathbb{Z}_5$에서 $0$이 아닌 제곱은 $1$과 $4$뿐입니다. 그래서 제곱 판정값은 $1, -1, 1, 1, 1$이고 합은 $3$입니다. (1)에 의해 점은 $5 + 1 + 3 = 9$개이고, [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (1)에서 모두 적은 개수와 같습니다. $u = 0$, $w = 4$, $v = 1$이므로 (2)의 $1 + u + 2w$도 $9$이고, 근이 없으니 (4)대로 홀수입니다.
:::

:::example[근이 셋인 곡선의 홀짝]
$\mathbb{Z}_5$ 위의 $y^2 = x^3 - x$에서는 $g(x) = (x - 1)x(x + 1)$이 $x = 0, 1, 4$에서 $0$이므로 $u = 3$입니다. (4)에 의해 점의 개수는 짝수이고, 실제로 타원곡선의 점의 예의 (3)에서 $8$개입니다. 나머지 $x = 2, 3$에서 $g$의 값은 $1$과 $4$로 둘 다 $0$이 아닌 제곱이므로 $w = 2$이고, $1 + 3 + 4 = 8$입니다.
:::

:::counterexample[점이 8개인데 근의 개수가 다른 두 곡선]
$F = \mathbb{Z}_7$이고 $[k]$를 $k$로 줄여 씁니다. $0$이 아닌 제곱은 $1, 2, 4$입니다. $y^2 = x^3 + x$에서 $g(x)$는 $x = 0, \dots, 6$에서 $0, 2, 3, 2, 5, 4, 5$이므로 $u = 1$, $w = 3$이고 점은 $1 + 1 + 6 = 8$개입니다. $y^2 = x^3 - x$에서 $g(x)$는 $0, 0, 6, 3, 4, 1, 0$이므로 $u = 3$, $w = 2$이고 점은 $1 + 3 + 4 = 8$개입니다. 점의 개수가 같아도 $u$는 $1$과 $3$으로 다릅니다. (4)가 개수에서 알려 주는 것은 $u$의 홀짝뿐입니다.
:::

## 확인 질문

:::check[(2)에서 $u = 0$이고 $v = 0$이면 점은 몇 개입니까? 이것은 (3)의 위 끝과 어떤 관계입니까?]
$u + w + v = q$이므로 $w = q$이고, 점은 $1 + 0 + 2q = 2q + 1$개입니다. 이것이 (3)의 위 끝 $2q + 1 - u$에 $u = 0$을 넣은 값입니다. 거꾸로 점이 $2q + 1$개이면 (3)에 의해 $u = 0$이고, $1 + 2w = 2q + 1$에서 $w = q$, 곧 $v = 0$입니다. 이 항목은 그런 곡선이 있는지는 말하지 않습니다.
:::

:::check[원소가 $7$개인 체에서 $y^2 = x^3 + 2x + 3$의 $u$, $w$, $v$를 구하라.]
$x = 0, \dots, 6$에서 $g(x)$는 차례로 $3, 6, 1, 1, 5, 5, 0$입니다. $0$이 아닌 제곱은 $1, 2, 4$이므로 $u = 1$($x = 6$), $w = 2$($x = 2, 3$), $v = 4$입니다. $1 + 1 + 4 = 6$이고, [[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (4)가 적은 개수와 같습니다.
:::
