---
title: 짝수 위수의 순환 방진에는 횡단이 없다
title_en: Cyclic Latin Squares of Even Order Have No Transversal
aliases: [순환 라틴 방진, 법 n의 덧셈표의 횡단, 아벨군의 연산표의 횡단, cyclic Latin square, transversals of Cayley tables, transversals in the addition table modulo n]
kind: theorem
field: combinatorics
msc: ["05B15", "20D60"]
level: undergrad
summary: 유한 아벨군의 연산표에 횡단이 있으면 모든 원소의 합이 0이다. 그래서 n이 짝수이면 법 n의 덧셈표에는 횡단이 없고 그 방진과 직교하는 라틴 방진도 없다. n이 홀수이면 덧셈표는 n개의 횡단으로 나누어진다.
requires: [set, cartesian-product, function, injective-surjective-bijective, mathematical-induction, prime-number, prime-power-divisors, even-and-odd, divisibility, congruence-modulo-n, congruence-cancellation, integers-modulo-n, finite-set, group, group-basic-properties, number-groups, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, latin-square, orthogonal-latin-squares, bound-on-orthogonal-latin-squares]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.5절, 첫 두 문단과 Proposition 17.10 과 증명 p.183; Remark 17.3 p.184; Theorem 17.2 뒤의 문단 p.181"
    checked: original
    note: "Proposition 17.10 은 q 와 변수의 개수 n 이 짝수일 때 법 q 의 합으로 정한 라틴 초입방체에 횡단이 없다는 것이고, 변수가 둘이면 (2)의 첫 문장이다. 증명은 횡단의 좌표의 합을 두 방법으로 세는 것으로 (1)과 같은 생각이다. 이 항목은 유한 아벨군의 연산표에 대하여 먼저 쓴다. Remark 17.3 은 유한군의 연산표에 횡단이 있는 것이 실로우 2-부분군이 자명하거나 순환군이 아닐 때와 같다는 정리를 증명 없이 적는다. (1), (2)와 확인 질문의 거꾸로 방향에 관련된다. p.181 은 위수 2 인 직교하는 두 방진이 없다고 적는다. (4)의 둘째 부분이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Theorem 4.3.9 와 증명 pp.79–80, 위수 4 의 두 방진 p.82, Exercises 4.3 의 5 p.82"
    checked: original
    note: "n 이 홀수일 때 법 n 의 덧셈표 i + j 와 2i + j 의 표가 직교함을 보인다. 이 항목의 (3)은 덧셈표와 y − x 의 표를 쓰고, 그 기호마다의 칸을 횡단으로 적는다. p.82 의 위수 4 인 첫 방진은 반례 '횡단이 있는 위수 4의 방진'의 표와 같고, 그것과 직교하는 방진이 함께 적혀 있다. 연습문제 5 는 (4)의 둘째 부분이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라틴 방진과 행, 열, 기호, 칸은 [[latin-square|라틴 방진]]의 것이고, 직교한다는 것과 라틴 방진의 횡단은 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 것이고, 아벨군의 덧셈 표기는 [[number-groups|수로 이루어진 군]]의 것이다. 유한집합 위의 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$G$가 덧셈 표기로 쓰는 유한 아벨군일 때 $L(x, y) = x + y$인 함수 $L : G \times G \to G$를 $G$의 **덧셈표**라 하자. 이것은 $G$ 위의 라틴 방진이다. 다음이 성립한다.

1. (횡단이 있을 필요조건) 유한 아벨군 $G$의 덧셈표에 횡단이 있으면 $\sum_{g \in G} g = 0$이다.
2. (짝수 위수) $n$이 짝수인 자연수이면 $\mathbb{Z}_n$의 덧셈표에는 횡단이 없다. 따라서 $\mathbb{Z}_n$의 덧셈표와 직교하는 라틴 방진은 없다.
3. (홀수 위수) $n$이 홀수인 자연수이면 $M(x, y) = y - x$인 함수 $M : \mathbb{Z}_n \times \mathbb{Z}_n \to \mathbb{Z}_n$은 $\mathbb{Z}_n$의 덧셈표와 직교하는 라틴 방진이다. $c \in \mathbb{Z}_n$마다
   $$D_c = \{(x, x + c) : x \in \mathbb{Z}_n\}$$
   는 $\mathbb{Z}_n$의 덧셈표의 횡단이고, 칸마다 그 칸이 속하는 $D_c$의 $c$가 정확히 하나이다.
4. (위수 $2$) 위수 $2$인 라틴 방진에는 횡단이 없고, 위수 $2$인 라틴 방진 둘은 직교하지 않는다.
:::

:::english
Latin squares and their rows, columns, symbols and cells are as in the entry on Latin squares; orthogonality and transversals of a Latin square are as in the entry on orthogonal Latin squares and orthogonal arrays. The group $\mathbb{Z}_n$, additive notation for abelian groups, and the sum $\sum_{g \in G}$ over a finite set are as in the respective entries.

For a finite abelian group $G$ written additively, call the function $L : G \times G \to G$ with $L(x, y) = x + y$ the **addition table** of $G$. It is a Latin square on $G$.

1. (A necessary condition) If the addition table of a finite abelian group $G$ has a transversal, then $\sum_{g \in G} g = 0$.
2. (Even order) If $n$ is an even positive integer, the addition table of $\mathbb{Z}_n$ has no transversal. Hence no Latin square is orthogonal to the addition table of $\mathbb{Z}_n$.
3. (Odd order) If $n$ is an odd positive integer, the function $M : \mathbb{Z}_n \times \mathbb{Z}_n \to \mathbb{Z}_n$ with $M(x, y) = y - x$ is a Latin square orthogonal to the addition table of $\mathbb{Z}_n$. For each $c \in \mathbb{Z}_n$ the set
   $$D_c = \{(x, x + c) : x \in \mathbb{Z}_n\}$$
   is a transversal of the addition table of $\mathbb{Z}_n$, and for each cell there is exactly one $c$ such that the cell belongs to $D_c$.
4. (Order $2$) A Latin square of order $2$ has no transversal, and no two Latin squares of order $2$ are orthogonal.
:::

## 직관

시계의 덧셈표에서 칸 $n$개를 골라 행도 열도 기호도 한 번씩만 나오게 하려 한다고 합시다. 고른 칸에서는 행의 수와 열의 수를 더한 것이 기호입니다. 그러면 고른 칸 전체에서 행의 수를 모두 더한 것과 열의 수를 모두 더한 것의 합이 기호를 모두 더한 것과 같아야 합니다. 그런데 셋 다 $0$부터 $n - 1$까지를 한 번씩 더한 값입니다. 같은 값 $T$에 대하여 $T + T = T$이므로 $T = 0$이어야 합니다.

$n$이 짝수이면 $T$가 $0$이 아닙니다. $n = 4$이면 $0 + 1 + 2 + 3 = 6$이고 법 $4$로 $2$입니다. 일일이 골라 보지 않아도 횡단이 없다는 것을 알 수 있습니다. $n$이 홀수이면 이 걸림돌이 없고, 왼쪽 위에서 오른쪽 아래로 내려가는 대각선들이 바로 횡단입니다.

## 증명

:::idea
횡단 위에서 등식 $x + y = L(x, y)$를 모두 더한다. 횡단에서는 행도, 열도, 기호도 $G$의 모든 원소를 한 번씩 지나므로 세 합이 같다.
:::

:::hint
$n = 2m$일 때 $0 + 1 + \dots + (n - 1)$은 $m(2m - 1)$이다. 이것을 법 $2m$으로 계산하라.
:::

:::proof
$G$의 덧셈표는 라틴 방진의 (5)에 의해 $G$ 위의 라틴 방진이다.

**(1)의 증명.** $D$가 $G$의 덧셈표의 횡단이고 $T = \sum_{g \in G} g$라 하자. 횡단의 정의에 의해 $(x, y)$를 $x$로, $y$로, $x + y$로 보내는 세 함수 $D \to G$는 모두 전단사이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해 이 세 함수의 $D$ 위의 합은 모두 $T$이다. 같은 항목의 (4)의 (i)에 의해
$$
\begin{aligned}
T &= \sum_{(x, y) \in D} (x + y) \\
&= \sum_{(x, y) \in D} x + \sum_{(x, y) \in D} y \\
&= T + T
\end{aligned}
$$
이고, 양변에 $-T$를 더하면 $T = 0$이다.

**(2)의 증명.** 먼저 모든 자연수 $N$에 대하여
$$
\sum_{k=0}^{N-1} [k] = [t], \quad 2t = N(N - 1)
$$
인 정수 $t$가 있음을 $N$에 관한 [[mathematical-induction|귀납법]]으로 보인다. 왼쪽은 $\mathbb{Z}_n$의 원소의 합이다. $N = 1$이면 합은 $[0]$이고 $t = 0$이다. $N$에서 $t$가 있으면, $N + 1$에서의 합은 $[t] + [N] = [t + N]$이고
$$
\begin{aligned}
2(t + N) &= N(N - 1) + 2N \\
&= (N + 1)N
\end{aligned}
$$
이다.

$n = 2m$이고 $m$이 자연수라 하자. $k$를 $[k]$로 보내는 함수 $\{k \in \mathbb{Z} : 0 \le k \le n - 1\} \to \mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 전단사이므로, 아벨군 값의 유한집합 위의 합의 (3)과 (2)의 (i)에 의해 $\sum_{g \in \mathbb{Z}_n} g = \sum_{k=0}^{n-1} [k]$이다. 위에서 $N = n$으로 두면 이 합은 $2t = 2m(2m - 1)$인 정수 $t$, 곧 $t = m(2m - 1)$에 대한 $[t]$이다. $t = 2m(m - 1) + m$이므로 $[t] = [m]$이고, $0 < m < 2m = n$이므로 $[m] \ne [0]$이다. (1)에 의해 $\mathbb{Z}_n$의 덧셈표에는 횡단이 없다.

$\mathbb{Z}_n$의 덧셈표와 직교하는 라틴 방진 $M$이 있으면, $M$의 기호 하나가 적힌 칸 전체가 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (6)의 (i)에 의해 횡단이다. 횡단이 없으므로 그런 $M$은 없다.

**(3)의 증명.** $x, c \in \mathbb{Z}_n$이면 $y - x = c$인 $y$는 $x + c$ 하나이고, $y, c \in \mathbb{Z}_n$이면 $y - x = c$인 $x$는 $y - c$ 하나이다. 따라서 $M$은 라틴 방진이다. 두 칸 $(x, y)$, $(x', y')$에서 $x + y = x' + y'$이고 $y - x = y' - x'$이라 하자. 변마다 더하면 $y + y = y' + y'$이다. $y = [b]$, $y' = [b']$이라 하면 $2b \equiv 2b' \pmod n$이다. $n$이 홀수이므로 $2 \nmid n$이고 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(2, n) = 1$이다. [[congruence-cancellation|합동식의 소거 법칙]]에 의해 $b \equiv b' \pmod n$, 곧 $y = y'$이고, 첫째 등식에서 $x = x'$이다. 직교하는 라틴 방진과 직교 배열의 (1)의 (i)에 의해 $M$과 덧셈표는 직교한다.

$D_c$는 $M(x, y) = c$인 칸 $(x, y)$ 전체의 집합이므로, 직교하는 라틴 방진과 직교 배열의 (6)의 (i)에 의해 덧셈표의 횡단이고 칸마다 그 칸이 속하는 것이 정확히 하나이다.

**(4)의 증명.** $L$이 위수 $2$인 라틴 방진이고 행이 $x_1$, $x_2$, 열이 $y_1$, $y_2$라 하자. 횡단 $D$가 있으면 $D$는 행 $x_1$의 칸 하나와 행 $x_2$의 칸 하나로 되어 있고 두 칸의 열이 다르다. 그러므로 $D$는 $\{(x_1, y_1), (x_2, y_2)\}$이거나 $\{(x_1, y_2), (x_2, y_1)\}$이다. 라틴 방진의 (6)의 (ii)에 의해 어느 쪽이든 두 칸의 기호가 같으므로 $D$는 횡단이 아니다. 둘째 부분은 [[bound-on-orthogonal-latin-squares|서로 직교하는 라틴 방진의 개수의 상한]]의 (3)이다.
:::

## 예시와 반례

:::example[위수 5의 횡단]
$\mathbb{Z}_5$의 덧셈표를 대괄호 없이 적고 $D_1 = \{(x, x + 1)\}$의 칸에 네모를 치면 다음과 같습니다.
$$
\begin{matrix}
0 & \boxed{1} & 2 & 3 & 4 \\
1 & 2 & \boxed{3} & 4 & 0 \\
2 & 3 & 4 & \boxed{0} & 1 \\
3 & 4 & 0 & 1 & \boxed{2} \\
\boxed{4} & 0 & 1 & 2 & 3
\end{matrix}
$$
네모 친 기호는 위에서부터 $1, 3, 0, 2, 4$로 한 번씩 나옵니다. 네모를 옆으로 한 칸씩 밀면 다른 네 횡단을 얻습니다.
:::

:::counterexample[횡단이 있는 위수 4의 방진]
(2)는 덧셈표에 관한 것이고, 같은 짝수 위수의 다른 라틴 방진에는 횡단이 있을 수 있습니다. 위수 $4$인 라틴 방진
$$
\begin{matrix}
\boxed{1} & 2 & 3 & 4 \\
2 & 1 & \boxed{4} & 3 \\
3 & 4 & 1 & \boxed{2} \\
4 & \boxed{3} & 2 & 1
\end{matrix}
$$
에서 네모 친 네 칸은 행도 열도 기호도 한 번씩 지나는 횡단입니다.
:::

## 확인 질문

:::check[$n$이 짝수일 때 $\mathbb{Z}_n$의 덧셈표에서 $D_0 = \{(x, x)\}$의 칸에는 어떤 기호가 나올까요?]
$x + x$ 꼴의 기호만 나옵니다. $n = 6$이면 차례로 $0, 2, 4, 0, 2, 4$여서 짝수인 기호가 두 번씩 나오고 홀수인 기호는 나오지 않습니다. 행과 열은 한 번씩 지나지만 기호의 조건이 깨집니다.
:::

:::check[(1)의 거꾸로, 곧 모든 원소의 합이 $0$이면 횡단이 있다는 것을 이 정리가 말해 줄까요?]
아닙니다. (1)은 횡단이 있으면 합이 $0$이라는 한 방향만 말합니다. $n$이 홀수인 $\mathbb{Z}_n$에서는 횡단이 있다는 것을 (3)이 따로 증명하고, 그래서 (1)에 의해 합이 $0$이라는 것도 따라 나옵니다.
:::
