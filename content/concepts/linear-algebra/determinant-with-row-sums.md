---
title: 행마다 합인 행렬의 행렬식
title_en: Determinant of a Matrix Whose Rows Are Sums
aliases: [행렬식의 다중선형성, 행의 덧셈성, 행마다 나누어 더하기, multilinearity of the determinant, determinant of a matrix with rows given as sums]
kind: theorem
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 정사각행렬의 한 행이 유한집합 위의 행벡터들의 합이면, 행렬식은 그 행을 각 행벡터로 바꾼 행렬의 행렬식의 합이다. 모든 행이 그런 합이면, 행마다 하나씩 고르는 모든 방법에 대하여 고른 행벡터로 이룬 행렬의 행렬식을 더한 것이 행렬식이다.
requires: [set, function, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, mathematical-induction, real-function-space, sum-over-a-finite-set, number-of-functions, matrix, echelon-form, determinant]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.7 The Matrix-Tree Theorem: proof, Proof of Theorem 5.14.7 의 첫 문단, p.245 (g.txt:11562–11588)"
    checked: original
    note: "출처는 행렬-나무 정리의 증명 첫머리에서 한 행만 다른 두 n × n 행렬 M, N 에 대하여 M 의 j번째 행에 N 의 j번째 행을 더한 행렬을 M +_j N 으로 쓰고, 'the multilinearity of the determinant' 라는 잘 알려진 성질로 det(M +_j N) = det M + det N 이라고 적는다. 이것은 (1)에서 S 가 원소 둘인 경우이고, 이 사이트에서는 행렬식의 (1)의 (i)에 α = β = 1 을 넣은 것이다. 출처는 이 등식을 빨간 화살과 파란 화살로 나눈 두 방향 그래프에 써서, 한 꼭짓점에서 나가는 화살들을 두 묶음으로 나누는 귀납을 한다. 이 항목의 (2)는 모든 행을 한꺼번에 유한 개의 조각으로 나누어, 행렬-나무 정리에서 그 귀납 대신 쓰려고 둔 꼴이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
행렬, 성분, 행, 영행, 정사각행렬은 [[matrix|행렬]]과 [[echelon-form|사다리꼴]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]]의 것이다. $\mathbb{R}^m$의 원소는 함수 $\{1, \dots, m\} \to \mathbb{R}$이고([[real-function-space|실숫값 함수의 공간과 ℝⁿ]]), $b \in \mathbb{R}^m$의 $q$에서의 값을 $b(q)$로 쓴다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 함수 전체의 집합 $B^A$와 길이 $k$인 열은 [[number-of-functions|함수의 개수]]의 것이며, 제한 $f|_X$는 [[adding-or-removing-an-element]]의 것이다.

**행을 바꾼 행렬.** $m$이 자연수이고 $A$가 $m \times m$ 행렬이며 $p \in \{1, \dots, m\}$, $b \in \mathbb{R}^m$이라 하자. $p$번째 행이 $b$이고 $p$가 아닌 모든 $i$에서 $i$번째 행이 $A$의 $i$번째 행인 $m \times m$ 행렬, 곧 $(p, q)$ 성분이 $b(q)$이고 $i \ne p$인 $(i, q)$ 성분이 $a_{i,q}$인 행렬은 [[real-function-space|(G)]]에 의해 있고 [[matrix|행렬]]의 (2)에 의해 하나뿐이다. 이것을 $A$의 $p$번째 행을 $b$로 **바꾼 행렬**이라 한다.

다음이 성립한다. 아래에서 $m$은 자연수이고 $A$는 $m \times m$ 행렬이다.

1. (한 행이 합일 때) $p \in \{1, \dots, m\}$이고 $S$가 유한집합이며 $b : S \to \mathbb{R}^m$이 함수이고, 모든 $q \in \{1, \dots, m\}$에서
   $$
   a_{p,q} = \sum_{s \in S} b(s)(q)
   $$
   라 하자. $s \in S$마다 $A$의 $p$번째 행을 $b(s)$로 바꾼 행렬을 $B_s$라 하면
   $$
   \det A = \sum_{s \in S} \det B_s
   $$
   이다. 특히 $S = \emptyset$이면 $A$의 $p$번째 행은 영행이고 $\det A = 0$이다.
2. (모든 행이 합일 때) $X$가 집합이고, $i \in \{1, \dots, m\}$마다 $X$의 유한 부분집합 $S_i$와 함수 $a_i : S_i \to \mathbb{R}^m$가 있어서, 모든 $i$, $q \in \{1, \dots, m\}$에서
   $$
   a_{i,q} = \sum_{s \in S_i} a_i(s)(q)
   $$
   라 하자. $X$의 원소의 길이 $m$인 열 $g$, 곧 $g \in X^{\{1, \dots, m\}}$ 가운데 모든 $i$에서 $g(i) \in S_i$인 것 전체의 집합을 $\mathcal{S}$라 하자. $\mathcal{S}$는 유한집합이다. $g \in \mathcal{S}$마다 $(i, q)$ 성분이 $a_i(g(i))(q)$인 $m \times m$ 행렬, 곧 $i$번째 행이 $a_i(g(i))$인 행렬을 $A_g$라 하면
   $$
   \det A = \sum_{g \in \mathcal{S}} \det A_g
   $$
   이다. 어떤 $i$에서 $S_i = \emptyset$이면 $\mathcal{S} = \emptyset$이고 $\det A = 0$이다.
:::

:::english
Matrices, entries, rows, zero rows and square matrices are as in the entries on matrices and echelon form, and $\det$ is as in the entry on determinants. Elements of $\mathbb{R}^m$ are functions $\{1, \dots, m\} \to \mathbb{R}$, and we write $b(q)$ for the value of $b \in \mathbb{R}^m$ at $q$. Sums $\sum_{x \in A}$ over finite sets are as in the entry on sums over finite sets, the set $B^A$ of all functions and sequences of length $k$ are as in the entry on the number of functions, and restrictions $f|_X$ are as in the entry on adding or removing an element.

**Replacing a row.** Let $m$ be a natural number, $A$ an $m \times m$ matrix, $p \in \{1, \dots, m\}$ and $b \in \mathbb{R}^m$. There is exactly one $m \times m$ matrix whose $p$-th row is $b$ and whose $i$-th row equals the $i$-th row of $A$ for every $i \ne p$. It is called the matrix obtained from $A$ by **replacing** the $p$-th row by $b$.

The following hold. Below, $m$ is a natural number and $A$ is an $m \times m$ matrix.

1. (One row is a sum) Let $p \in \{1, \dots, m\}$, let $S$ be a finite set and $b : S \to \mathbb{R}^m$ a function, and suppose $a_{p,q} = \sum_{s \in S} b(s)(q)$ for all $q \in \{1, \dots, m\}$. For $s \in S$ let $B_s$ be the matrix obtained from $A$ by replacing the $p$-th row by $b(s)$. Then $\det A = \sum_{s \in S} \det B_s$. In particular, if $S = \emptyset$, the $p$-th row of $A$ is a zero row and $\det A = 0$.
2. (Every row is a sum) Let $X$ be a set, and for each $i \in \{1, \dots, m\}$ let $S_i$ be a finite subset of $X$ and $a_i : S_i \to \mathbb{R}^m$ a function such that $a_{i,q} = \sum_{s \in S_i} a_i(s)(q)$ for all $i$, $q \in \{1, \dots, m\}$. Let $\mathcal{S}$ be the set of all sequences $g \in X^{\{1, \dots, m\}}$ of length $m$ in $X$ with $g(i) \in S_i$ for all $i$. Then $\mathcal{S}$ is finite. For $g \in \mathcal{S}$ let $A_g$ be the $m \times m$ matrix with $(i, q)$ entry $a_i(g(i))(q)$, that is, whose $i$-th row is $a_i(g(i))$. Then $\det A = \sum_{g \in \mathcal{S}} \det A_g$. If $S_i = \emptyset$ for some $i$, then $\mathcal{S} = \emptyset$ and $\det A = 0$.
:::

## 직관

행렬식은 한 행만 보면 그 행에 대하여 선형입니다([[determinant|행렬식]]의 (1)의 (i)). 그래서 한 행이 두 벡터의 합이면 행렬식도 두 행렬식의 합으로 나뉘고, 세 벡터, 네 벡터의 합이어도 같은 일을 되풀이하면 됩니다. 그것이 (1)입니다.

모든 행이 합이면 행마다 이 나눔을 차례로 합니다. 첫 행을 나누면 행렬이 $|S_1|$개가 되고, 그 각각의 둘째 행을 나누면 $|S_1||S_2|$개가 되는 식입니다. 끝에 남는 행렬은 "행마다 조각 하나씩"을 고른 행렬이고, 그런 고르기 하나가 함수 $g$ 하나입니다. 다항식의 곱 $(x_1 + y_1)(x_2 + y_2)$를 전개하면 괄호마다 항 하나씩 고른 곱이 모두 나오는 것과 같은 모양입니다.

## 증명

:::idea
(1)은 $|S|$에 대한 귀납이다. $S$에서 원소 $t$ 하나를 떼어 내면 $p$번째 행이 "나머지의 합" 더하기 $b(t)$이므로, 행렬식의 (1)의 (i)로 행렬식이 둘로 나뉘고 앞의 것에 귀납 가정을 쓴다. (2)는 처음 $k$개 행을 나눈 상태에 대한 귀납이다. 처음 $k$개 행을 고른 열마다 $(k + 1)$번째 행에 (1)을 쓰고, 곱집합 위의 합으로 모은 뒤 길이 $k + 1$인 열로 옮긴다.
:::

:::hint
(1)의 귀납 단계에서 $A'$을 $A$의 $p$번째 행을 "$s \in S - \{t\}$에 대한 $b(s)$의 합"으로 바꾼 행렬이라 하십시오. $A'$의 $p$번째 행을 $b(s)$로 바꾼 행렬은 $B_s$와 같습니다.
:::

:::hint
(2)에서 길이 $k + 1$인 열 $h$에 $(h|_{\{1, \dots, k\}}, h(k + 1))$을 대응시키는 함수는 [[number-of-functions|함수의 개수]]의 (2)의 $\Phi$입니다.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을, "행렬식의 (n)"은 [[determinant|행렬식]]의 (n)을, "함수의 개수의 (n)"은 [[number-of-functions|함수의 개수]]의 (n)을 뜻한다. 같은 크기의 두 행렬은 모든 행이 같으면 [[matrix|행렬]]의 (2)에 의해 같다.

**(1)의 증명.** $0$ 이상인 정수 $k$에 대하여 다음 명제를 $P(k)$라 하자: "모든 $m \times m$ 행렬 $A$, $p \in \{1, \dots, m\}$, 원소를 $k$개 갖는 집합 $S$, 함수 $b : S \to \mathbb{R}^m$에 대하여 (1)의 가정이 성립하면 (1)의 결론이 성립한다." [[mathematical-induction|수학적 귀납법]]으로 모든 $k$에서 $P(k)$를 보인다.

$k = 0$이면 $S = \emptyset$이다. 합의 (1)의 (ii)에 의해 모든 $q$에서 $a_{p,q} = 0$이므로 $A$의 $p$번째 행은 영행이고, 행렬식의 (7)의 (a)에 의해 $\det A = 0$이다. 합의 (1)의 (ii)에 의해 오른쪽 $\sum_{s \in \emptyset} \det B_s$도 $0$이다.

$P(k)$를 가정하고 $|S| = k + 1$이라 하자. $S$는 공집합이 아니므로 $t \in S$가 있고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $S' = S - \{t\}$는 원소를 $k$개 갖는다. 모든 $q$에서 합의 (5)의 (ii)를 $E = \{t\}$에 쓰고 합의 (1)의 (iii)을 쓰면
$$
a_{p,q} = b(t)(q) + \sum_{s \in S'} b(s)(q)
$$
이다. $q$에서의 값이 $\sum_{s \in S'} b(s)(q)$인 $\mathbb{R}^m$의 원소를 $c$라 하고, $A$의 $p$번째 행을 $c$로 바꾼 행렬을 $A'$이라 하자. $A$, $A'$, $B_t$는 $p$번째 행을 뺀 모든 행에서 같고, 위 식에 의해 $A$의 $p$번째 행은 $1 \cdot$($A'$의 $p$번째 행) $+ 1 \cdot$($B_t$의 $p$번째 행)이다. 행렬식의 (1)의 (i)에 의해
$$
\det A = \det A' + \det B_t
$$
이다. $A'$, $p$, $S'$, 제한 $b|_{S'}$은 $P(k)$의 가정을 만족한다. $s \in S'$일 때 $A'$의 $p$번째 행을 $b(s)$로 바꾼 행렬은 $p$번째 행이 $b(s)$이고 나머지 행이 $A'$의 것, 곧 $A$의 것이므로 $B_s$이다. 따라서 $P(k)$에 의해 $\det A' = \sum_{s \in S'} \det B_s$이다. 다시 합의 (5)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
\sum_{s \in S} \det B_s &= \det B_t + \sum_{s \in S'} \det B_s \\
&= \det B_t + \det A' \\
&= \det A
\end{aligned}
$$
이다. 따라서 $P(k + 1)$이 성립한다.

$S = \emptyset$이면 $k = 0$의 경우에서 본 대로 $p$번째 행은 영행이고 $\det A = 0$이다.

**(2)의 증명.** $0 \le k \le m$인 정수 $k$마다 $X$의 원소의 길이 $k$인 열 $g$ 가운데 $1 \le i \le k$인 모든 $i$에서 $g(i) \in S_i$인 것 전체의 집합을 $\mathcal{S}_k$라 하자. 함수의 개수의 (4)에 의해 $\mathcal{S}_k$는 유한집합이고, $\mathcal{S}_m = \mathcal{S}$이다. $g \in \mathcal{S}_k$마다, $i \le k$이면 $i$번째 행이 $a_i(g(i))$이고 $i > k$이면 $i$번째 행이 $A$의 $i$번째 행인 $m \times m$ 행렬을 $A[g]$라 하자([[real-function-space|(G)]]와 [[matrix|행렬]]의 (2)에 의해 하나로 정해진다). $g \in \mathcal{S}_m$이면 $A[g] = A_g$이다. $0 \le k \le m$인 $k$에 대하여
$$
Q(k):\quad \det A = \sum_{g \in \mathcal{S}_k} \det A[g]
$$
를 $k$에 대한 귀납으로 보이면 $Q(m)$이 (2)이다.

$k = 0$이면 $\{1, \dots, 0\} = \emptyset$이므로 함수의 개수의 (1)에 의해 $X$의 원소의 길이 $0$인 열은 빈 함수 $\emptyset$ 하나뿐이고, 조건이 비어 있으므로 $\mathcal{S}_0 = \{\emptyset\}$이다. $A[\emptyset] = A$이므로 합의 (1)의 (iii)에 의해 $Q(0)$이 성립한다.

$0 \le k < m$이고 $Q(k)$가 성립한다고 하자. 함수의 개수의 (2)를 $\{1, \dots, k\}$, $x = k + 1$, $B = X$에 쓰면, $h \in X^{\{1, \dots, k+1\}}$에 $(h|_{\{1, \dots, k\}}, h(k+1))$을 대응시키는 함수 $\Phi$는 전단사이고, $(g, s)$에 대응하는 열은 $g \cup \{(k + 1, s)\}$이다. $h \in \mathcal{S}_{k+1}$인 것은 정확히 $h|_{\{1, \dots, k\}} \in \mathcal{S}_k$이고 $h(k + 1) \in S_{k+1}$일 때이므로, $\Phi$를 $\mathcal{S}_{k+1}$로 제한하고 공역을 $\mathcal{S}_k \times S_{k+1}$로 선언한 함수 $\Psi$는 전단사이다. $(g, s) \in \mathcal{S}_k \times S_{k+1}$에 대하여 $g^{+s} = g \cup \{(k + 1, s)\}$라 쓰자. 그러면 $g^{+s} \in \mathcal{S}_{k+1}$이고 $\Psi(g^{+s}) = (g, s)$이다.

$g \in \mathcal{S}_k$를 고정하자. $k + 1 > k$이므로 $A[g]$의 $(k + 1)$번째 행은 $A$의 것이고, 가정에 의해 모든 $q$에서 $a_{k+1,q} = \sum_{s \in S_{k+1}} a_{k+1}(s)(q)$이다. $s \in S_{k+1}$일 때 $A[g]$의 $(k + 1)$번째 행을 $a_{k+1}(s)$로 바꾼 행렬은, $i \le k$이면 $i$번째 행이 $a_i(g(i)) = a_i(g^{+s}(i))$, $(k + 1)$번째 행이 $a_{k+1}(g^{+s}(k + 1))$, $i > k + 1$이면 $A$의 $i$번째 행이므로 $A[g^{+s}]$이다. 따라서 (1)에 의해
$$
\det A[g] = \sum_{s \in S_{k+1}} \det A[g^{+s}]
$$
이다. $Q(k)$와 합의 (7)에 의해
$$
\begin{aligned}
\det A &= \sum_{g \in \mathcal{S}_k} \sum_{s \in S_{k+1}} \det A[g^{+s}] \\
&= \sum_{(g, s) \in \mathcal{S}_k \times S_{k+1}} \det A[g^{+s}]
\end{aligned}
$$
이다. $h \in \mathcal{S}_{k+1}$이고 $\Psi(h) = (g, s)$이면 $\Psi(h) = \Psi(g^{+s})$이고 $\Psi$가 단사이므로 $h = g^{+s}$이다. 따라서 합의 (3)을 전단사 $\Psi$에 쓰면 마지막 합은 $\sum_{h \in \mathcal{S}_{k+1}} \det A[h]$이고, $Q(k + 1)$이 성립한다.

어떤 $i$에서 $S_i = \emptyset$이면 $g(i) \in S_i$인 $g$가 없으므로 $\mathcal{S} = \emptyset$이고, 합의 (1)의 (ii)에 의해 $\det A = 0$이다.
:::

## 예시와 반례

:::example[두 행을 각각 둘로 나눈 2 × 2 행렬]
$$
A = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}
$$
의 첫째 행을 $(1, 0) + (0, 1)$로, 둘째 행을 $(2, 0) + (0, 3)$으로 나누면 (2)의 $\mathcal{S}$는 원소가 $2 \cdot 2 = 4$개이고, 행을 하나씩 고른 네 행렬의 행렬식은
$$
\begin{gathered}
\det \begin{pmatrix} 1 & 0 \\ 2 & 0 \end{pmatrix} = 0, \\
\det \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix} = 3, \\
\det \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} = -2, \\
\det \begin{pmatrix} 0 & 1 \\ 0 & 3 \end{pmatrix} = 0
\end{gathered}
$$
입니다. 더하면 $1$이고, $\det A = 1 \cdot 3 - 2 \cdot 1 = 1$과 같습니다.
:::

:::counterexample[두 행렬의 합의 행렬식]
행렬식은 행렬의 덧셈에 대하여 더해지지 않습니다. $\det(I_2 + I_2) = \det \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 4$이지만 $\det I_2 + \det I_2 = 2$입니다. (2)로 보면 $I_2 + I_2$의 두 행이 각각 $e_1 + e_1$, $e_2 + e_2$라는 두 조각의 합이므로 행을 고르는 방법이 $4$가지이고, 네 행렬이 모두 $I_2$여서 합은 $4$입니다. $\det I_2 + \det I_2$는 그 가운데 "두 행 모두 첫째 조각"과 "두 행 모두 둘째 조각"의 두 항만 더한 것입니다. (1)이 한 행만 나누고 나머지 행은 그대로 두는 까닭이 이것입니다.
:::

## 확인 질문

:::check[(2)에서 S_i 가 모두 원소 하나이면 등식은 무엇을 말하는가?]
$S_i = \{s_i\}$이면 $g(i) = s_i$인 열 $g$ 하나만 $\mathcal{S}$에 있고, 가정은 $A$의 $i$번째 행이 $a_i(s_i)$라는 것이므로 $A_g = A$입니다. 등식은 $\det A = \det A$일 뿐입니다.
:::

:::check[(2)의 오른쪽 합에는 항이 몇 개인가?]
$|S_1| \, |S_2| \cdots |S_m|$개입니다. [[number-of-functions|함수의 개수]]의 (4)에 의해 $|\mathcal{S}|$가 이 곱입니다. 앞의 예에서는 $2 \cdot 2 = 4$개였습니다.
:::
