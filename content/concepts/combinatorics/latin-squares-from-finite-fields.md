---
title: 유한체에서 얻는 직교하는 라틴 방진
title_en: Orthogonal Latin Squares from Finite Fields
aliases: [소수 거듭제곱 위수의 직교하는 라틴 방진, 유한체로 만든 라틴 방진, MOLS of prime power order, complete set of mutually orthogonal Latin squares]
kind: theorem
field: combinatorics
msc: ["05B15", "12E20"]
level: undergrad
summary: 원소가 q개인 유한체에서 0이 아닌 a마다 ax + y를 적은 표는 위수 q인 라틴 방진이고, 이 q − 1개는 서로 직교한다. 따라서 소수의 거듭제곱인 위수에서는 서로 직교하는 라틴 방진의 최대 개수가 꼭 q − 1이다.
requires: [set, cartesian-product, function, ring, field, prime-number, prime-power-divisors, order-of-a-finite-field, existence-and-uniqueness-of-finite-fields, finite-set, number-of-elements-is-unique, disjoint-union-count, latin-square, orthogonal-latin-squares, bound-on-orthogonal-latin-squares]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Proposition 17.6, Corollary 17.3 과 증명 p.178; 17.3절, Example 17.2 p.175, Proposition 17.4 p.176"
    checked: original
    note: "Proposition 17.6 은 아벨군의 순열 π₁, …, π_k 의 두 개씩의 차가 다시 순열이면 x + π_i(y) 들이 직교한다는 것이고, Corollary 17.3 은 유한체에서 π_i(x) = ix 로 두어 q ≠ 2 인 소수의 거듭제곱 q 에 q − 1 개를 얻는다. 이 항목은 행과 열의 역할이 바뀐 ax + y 를 쓰고 일차방정식을 바로 푼다. (1)과 (2)는 q = 2 일 때도 성립하며 그때는 방진 하나이다. (2)의 상한 q − 1 은 Proposition 17.4 이다. Example 17.2 는 위수 4 인 서로 직교하는 세 방진의 표이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Theorem 4.3.9 와 증명 pp.79–80, 위수 4 의 두 방진 p.82, Exercises 4.3 의 6 p.82"
    checked: original
    note: "Theorem 4.3.9 의 두 방진 i + j 와 2i + j 는 n 이 홀수인 소수일 때 이 항목의 L_1, L_2 이다. p.82 의 위수 4 인 두 방진은 예시 '위수 4의 세 방진'의 앞의 둘에서 0, 1, ω, ω′ 을 1, 2, 3, 4 로 적은 것과 같다. 연습문제 6 은 위수 5 인 직교하는 두 방진을 적는 문제이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Example A.0.3 p.A-6; N(n) 의 목록 p.A-9; Example A.0.4 뒤의 위수 4 인 세 방진 p.A-10"
    checked: original
    note: "p.A-9 의 목록에 q 가 소수의 거듭제곱이면 N(q) = q − 1 이라는 것이 있다. (2)이고, 증명은 적지 않는다. p.A-10 의 위수 4 인 세 방진은 예시 '위수 4의 세 방진'에서 0, 1, ω, ω′ 을 1, 2, 3, 4 로 적은 것이고 둘째와 셋째의 차례가 바뀌어 있다. Example A.0.3 은 위수 5 인 서로 직교하는 네 방진도 표로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 것이고, 원소가 유한 개인 체를 유한체라 한다([[order-of-a-finite-field|유한체의 원소 개수]]). 거듭제곱 $p^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 라틴 방진은 [[latin-square|라틴 방진]]의 것이고, 직교한다는 것과 "위수 $q$인 서로 직교하는 라틴 방진 $s$개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다.

1. (일차식의 방진) $F$가 원소가 $q$개인 유한체라 하자. $a \in F$, $a \ne 0$이면
   $$L_a(x, y) = ax + y$$
   인 함수 $L_a : F \times F \to F$는 $F$ 위의 위수 $q$인 라틴 방진이다. $a, b \in F$가 $0$이 아니고 $a \ne b$이면 $L_a$와 $L_b$는 직교한다. 따라서 $q - 1$개의 $L_a$($a \ne 0$)는 서로 직교하는 라틴 방진이다.
2. (소수의 거듭제곱인 위수) $p$가 소수이고 $k$가 자연수이며 $q = p^k$이라 하자. 위수 $q$인 서로 직교하는 라틴 방진 $s$개가 있는 것은 정확히 $0 \le s \le q - 1$일 때이다.
3. (직교하는 쌍) (2)의 $q$에 대하여, 위수 $q$인 직교하는 라틴 방진 두 개가 있는 것은 정확히 $q \ge 3$일 때이다.
:::

:::english
Fields are as in the entry on units and fields, and a finite field is a field with finitely many elements. Latin squares, orthogonality and the phrase "there are $s$ mutually orthogonal Latin squares of order $q$" are as in the entries on Latin squares and on orthogonal Latin squares and orthogonal arrays.

1. (Squares of linear expressions) Let $F$ be a finite field with $q$ elements. If $a \in F$ and $a \ne 0$, the function $L_a : F \times F \to F$ with
   $$L_a(x, y) = ax + y$$
   is a Latin square of order $q$ on $F$. If $a, b \in F$ are nonzero and $a \ne b$, then $L_a$ and $L_b$ are orthogonal. Hence the $q - 1$ squares $L_a$ ($a \ne 0$) are mutually orthogonal Latin squares.
2. (Prime power orders) Let $p$ be a prime, $k$ a positive integer and $q = p^k$. There are $s$ mutually orthogonal Latin squares of order $q$ if and only if $0 \le s \le q - 1$.
3. (Orthogonal pairs) For $q$ as in (2), there are two orthogonal Latin squares of order $q$ if and only if $q \ge 3$.
:::

## 직관

중학교에서 푸는 연립일차방정식 $ax + y = s$, $bx + y = t$를 생각해 봅시다. $a \ne b$이면 해가 꼭 하나입니다. 이 문장을 표로 옮기면 "기호의 짝 $(s, t)$마다 칸 $(x, y)$가 꼭 하나"가 되고, 이것이 두 방진의 직교입니다. 그림으로 보면 기울기가 다른 두 직선이 꼭 한 점에서 만난다는 것입니다.

이 계산에 필요한 것은 더하고 빼고 곱하고, $0$이 아닌 $a - b$로 나누는 것뿐입니다. 그래서 실수 대신 원소가 유한 개인 체를 써도 됩니다. 원소가 $q$개인 체가 있는 것은 $q$가 소수의 거듭제곱일 때이므로 이 방법으로 얻는 위수도 그런 $q$입니다.

## 증명

:::idea
라틴 방진의 두 조건과 직교는 모두 체에서 일차방정식의 해가 꼭 하나라는 것이다. 개수가 최대라는 것은 앞에서 얻은 상한과 맞추어 본다.
:::

:::hint
$ax + y = s$와 $bx + y = t$를 변마다 빼면 $y$가 없어진다.
:::

:::proof
**(1)의 증명.** $a \ne 0$이라 하자. $x, s \in F$이면 $ax + y = s$인 $y \in F$는 $y = s - ax$ 하나뿐이다. $y, s \in F$이면 $ax + y = s$인 것은 정확히 $ax = s - y$일 때이고, 그런 $x \in F$는 [[field|가역원과 체]]의 (5)에 의해 정확히 하나 있다. 따라서 $L_a$는 라틴 방진이다.

$a \ne 0$, $b \ne 0$, $a \ne b$이고 $s, t \in F$라 하자. 칸 $(x, y)$가 $ax + y = s$이고 $bx + y = t$를 만족하면, 변마다 빼서
$$(a - b)x = s - t$$
이다. $a - b \ne 0$이므로 같은 (5)에 의해 $x$는 하나로 정해지고 $y = s - ax$도 하나로 정해진다. 거꾸로 $x$를 $(a - b)x = s - t$의 해, $y = s - ax$로 잡으면 $ax + y = s$이고
$$
\begin{aligned}
bx + y &= s - (a - b)x \\
&= s - (s - t) = t
\end{aligned}
$$
이다. 곧 $L_a(x, y) = s$이고 $L_b(x, y) = t$인 칸은 정확히 하나이므로 $L_a$와 $L_b$는 직교한다.

$0$이 아닌 $F$의 원소는 $q - 1$개이고([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2), 그 원소를 $a_1, \dots, a_{q-1}$로 늘어놓으면 $L_{a_1}, \dots, L_{a_{q-1}}$이 서로 직교하는 라틴 방진이다.

**(2)의 증명.** $p \ge 2$이고 $k \ge 1$이므로 $q \ge p \ge 2$이다(소수의 거듭제곱과 그 약수의 (2)). [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $q$개인 체 $F$가 있다. (1)에 의해 위수 $q$인 서로 직교하는 라틴 방진 $q - 1$개가 있고, [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (4)에 의해 $0 \le s \le q - 1$인 모든 $s$에서 $s$개가 있다. 거꾸로 $q \ge 2$이므로 [[bound-on-orthogonal-latin-squares|서로 직교하는 라틴 방진의 개수의 상한]]의 (1)에 의해 $s$개가 있으면 $s \le q - 1$이다.

**(3)의 증명.** (2)를 $s = 2$로 쓴다. $2 \le q - 1$인 것은 정확히 $q \ge 3$일 때이다.
:::

## 예시와 반례

:::example[위수 4의 세 방진]
원소가 $4$개인 체 $F$를 잡고 $0$, $1$이 아닌 원소를 $\omega$, $\omega'$이라 합시다. $F$에서는 $1 + 1 = 0$이고, $\omega + 1$은 $0$, $1$, $\omega$가 아니므로 $\omega' = \omega + 1$입니다. $\omega\omega'$은 $0$이 아니고, $\omega$와 $\omega'$이 $1$이 아니므로 $\omega'$도 $\omega$도 아닙니다. 그래서 $\omega\omega' = 1$이고 $\omega^2 = \omega\omega' - \omega = \omega'$입니다. 행과 열을 $0, 1, \omega, \omega'$의 순서로 놓으면 $L_1$, $L_{\omega}$, $L_{\omega'}$은 차례로 다음과 같습니다.
$$
\begin{matrix}
0 & 1 & \omega & \omega' \\
1 & 0 & \omega' & \omega \\
\omega & \omega' & 0 & 1 \\
\omega' & \omega & 1 & 0
\end{matrix}
$$
$$
\begin{matrix}
0 & 1 & \omega & \omega' \\
\omega & \omega' & 0 & 1 \\
\omega' & \omega & 1 & 0 \\
1 & 0 & \omega' & \omega
\end{matrix}
$$
$$
\begin{matrix}
0 & 1 & \omega & \omega' \\
\omega' & \omega & 1 & 0 \\
1 & 0 & \omega' & \omega \\
\omega & \omega' & 0 & 1
\end{matrix}
$$
첫 행은 셋이 모두 같고, 나머지 세 행은 같은 세 행을 차례만 바꾼 것입니다. 이 셋은 둘씩 직교합니다.
:::

:::counterexample[법 4의 정수로 만든 두 방진]
$\mathbb{Z}_4$에서 $L_{[1]}(x, y) = x + y$와 $L_{[3]}(x, y) = [3]x + y$는 둘 다 라틴 방진입니다. 그러나 두 칸 $([0], [0])$과 $([2], [2])$에서 $L_{[1]}$의 값은 모두 $[0]$이고, $L_{[3]}$의 값도 $[0]$과 $[8] = [0]$으로 같습니다. 그래서 두 방진은 직교하지 않습니다. 두 계수의 차 $[1] - [3] = [2]$가 $\mathbb{Z}_4$에서 가역원이 아니어서 $[2]x = [0]$의 해가 둘입니다. 원소가 $4$개인 체는 $\mathbb{Z}_4$가 아닙니다.
:::

## 확인 질문

:::check[$a = 0$도 끼워 $L_0(x, y) = y$를 더하면 왜 안 될까요?]
$L_0$에서는 열 $y$의 모든 칸에 같은 기호 $y$가 적힙니다. $q \ge 2$이므로 열마다 같은 기호가 두 번 이상 나와 라틴 방진이 아닙니다. 상한이 $q - 1$이라는 것과도 맞습니다.
:::

:::check[위수 $5$에서 서로 직교하는 라틴 방진 네 개를 적어 보세요.]
$\mathbb{Z}_5$는 원소가 $5$개인 체이므로 $x + y$, $[2]x + y$, $[3]x + y$, $[4]x + y$입니다. 예를 들어 $[2]x + y = [1]$이고 $[4]x + y = [0]$인 칸은, 빼서 $[2]x = [-1] = [4]$이므로 $x = [2]$이고 $y = [1] - [4] = [2]$인 하나뿐입니다.
:::
