---
title: 보스의 구성
title_en: Bose Construction
aliases: [보스 구성, Bose construction, 위수가 6m + 3인 슈타이너 삼중계]
kind: theorem
field: combinatorics
msc: ["05B07", "20N05"]
level: undergrad
summary: 0 이상인 정수 m마다 점이 6m + 3개인 슈타이너 삼중계를 식으로 만든다. 홀수 2m + 1을 법으로 하는 정수에서 두 수의 평균을 내는 연산을 쓰고, 점을 세 층으로 쌓는다.
requires: [set, set-operations, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, double-counting, binomial-coefficient, number-of-subsets-of-given-size, even-and-odd, integers-modulo-n, block-design, steiner-triple-system]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.2절 Theorem 18.1 의 증명 가운데 n 을 6으로 나눈 나머지가 3인 경우, p.193. 보스의 구성이라는 말은 p.194. 16.6절 Symmetric Latin Squares, Theorem 16.10, p.169–170"
    checked: original
    note: "블록의 두 종류와 두 점을 담은 블록을 찾는 길이 같다. 출처는 x ∘ x = x 이고 순서를 바꾸어도 값이 같은 연산(대칭인 준군)이 있다는 것을 Theorem 16.10 에서 가져오고, 이 항목은 그런 연산을 2로 나누는 식으로 바로 준다. 두 점을 담은 블록이 하나뿐이라는 것을 출처는 블록을 찾는 과정에서 한 가지로 정해진다고 적어 얻고, 이 항목은 블록의 개수를 세어 얻는다. Theorem 16.10 의 증명이 처음에 놓는 3 × 3 방진(p.170)은 '점이 아홉 개일 때'의 연산의 표와 같다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, Example 1.2, p.7–8"
    checked: original
    note: "점이 아홉 개인 2-(9, 3, 1) 설계를 블록 열두 개로 적고, 이름 바꾸기를 빼면 하나뿐이라고 적는다. '점이 아홉 개일 때'의 삼중계와 매개변수가 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m \ge 0$이 정수이고 $n = 2m + 1$이라 하자. $\mathbb{Z}_n$, $\mathbb{Z}_3$과 그 원소 $[a]$, 덧셈과 곱셈은 [[integers-modulo-n|법 n의 정수]]의 것이다. $i \in \mathbb{Z}_3$에 대하여 $i + 1$은 $i + [1]$을 뜻한다. $\operatorname{STS}(v)$는 위수 $v$인 [[steiner-triple-system|슈타이너 삼중계]]이고, $\mathscr{P}_2(\mathbb{Z}_n)$은 원소가 $2$개인 $\mathbb{Z}_n$의 부분집합 전체의 집합이다([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]).

$x, y \in \mathbb{Z}_n$에 대하여
$$
x \circ y = [m + 1](x + y)
$$
로 정한다. 이 기호 $\circ$는 이 항목에서 쓰는 연산이고 함수의 합성이 아니다.

1. (연산의 성질) 모든 $x, y \in \mathbb{Z}_n$에서 $x \circ y = y \circ x$이고 $x \circ x = x$이다. 모든 $x, z \in \mathbb{Z}_n$에 대하여 $x \circ y = z$인 $y \in \mathbb{Z}_n$이 정확히 하나 있고, $y = x$인 것은 정확히 $z = x$일 때이다.
2. (구성) $X = \mathbb{Z}_n \times \mathbb{Z}_3$이라 하고 다음 두 종류의 부분집합 전체의 집합을 $\mathcal{L}$이라 하자.
   - $x \in \mathbb{Z}_n$마다 $A_x = \{x\} \times \mathbb{Z}_3$
   - $\{x, y\} \in \mathscr{P}_2(\mathbb{Z}_n)$과 $i \in \mathbb{Z}_3$마다
     $$
     \begin{aligned}
     &B_{\{x, y\}, i} \\
     &\quad = \{(x, i),\ (y, i), \\
     &\qquad\quad (x \circ y,\ i + 1)\}
     \end{aligned}
     $$

   그러면 $(X, \mathcal{L})$은 $\operatorname{STS}(6m + 3)$이다. $m = 0$이면 점이 세 개이고 블록은 $X$ 하나이다.

따라서 $v \ge 3$이고 $v \equiv 3 \pmod 6$인 모든 정수 $v$에 대하여 $\operatorname{STS}(v)$가 있다.
:::

:::english
Let $m \ge 0$ be an integer and $n = 2m + 1$. The sets $\mathbb{Z}_n$, $\mathbb{Z}_3$, their elements $[a]$, and their addition and multiplication are those of the integers modulo $n$. For $i \in \mathbb{Z}_3$, $i + 1$ means $i + [1]$. $\operatorname{STS}(v)$ denotes a Steiner triple system of order $v$, and $\mathscr{P}_2(\mathbb{Z}_n)$ is the set of all subsets of $\mathbb{Z}_n$ with $2$ elements.

For $x, y \in \mathbb{Z}_n$ define
$$
x \circ y = [m + 1](x + y).
$$
The symbol $\circ$ denotes this operation in this item, not composition of functions.

1. (Properties of the operation) For all $x, y \in \mathbb{Z}_n$ we have $x \circ y = y \circ x$ and $x \circ x = x$. For all $x, z \in \mathbb{Z}_n$ there is exactly one $y \in \mathbb{Z}_n$ with $x \circ y = z$, and $y = x$ if and only if $z = x$.
2. (Construction) Let $X = \mathbb{Z}_n \times \mathbb{Z}_3$ and let $\mathcal{L}$ be the set of all subsets of the following two kinds.
   - $A_x = \{x\} \times \mathbb{Z}_3$ for each $x \in \mathbb{Z}_n$
   - for each $\{x, y\} \in \mathscr{P}_2(\mathbb{Z}_n)$ and each $i \in \mathbb{Z}_3$,
     $$
     \begin{aligned}
     &B_{\{x, y\}, i} \\
     &\quad = \{(x, i),\ (y, i), \\
     &\qquad\quad (x \circ y,\ i + 1)\}
     \end{aligned}
     $$

   Then $(X, \mathcal{L})$ is an $\operatorname{STS}(6m + 3)$. If $m = 0$, there are three points and the only block is $X$.

Hence an $\operatorname{STS}(v)$ exists for every integer $v \ge 3$ with $v \equiv 3 \pmod 6$.
:::

## 직관

점을 세 층짜리 건물의 방으로 생각합니다. 층마다 방이 $n$개씩 있고, 방 번호는 $\mathbb{Z}_n$의 원소입니다. $3$층 위는 다시 $1$층이라고 칩니다.

블록은 두 가지입니다. 하나는 번호가 같은 세 방을 세로로 묶은 것입니다. 다른 하나는 같은 층의 두 방을 고르고, 바로 위층에서 두 번호의 평균에 해당하는 방을 하나 더한 것입니다. $\mathbb{Z}_n$에서 $n = 2m + 1$이면 $[2][m + 1] = [1]$이므로 $[m + 1]$을 곱하는 것은 $2$로 나누는 것이고, $x \circ y$는 $x$와 $y$의 평균입니다.

두 방이 주어지면 그 둘이 함께 든 블록을 이렇게 찾습니다. 번호가 같으면 세로 블록입니다. 층이 같으면 위층의 평균이 셋째 점입니다. 번호도 층도 다르면 한 방은 다른 방의 바로 위층에 있고, 아래층 번호 $x$와 평균이 위층 번호 $z$가 되는 짝 $y$를 찾습니다. 평균 $z$와 한쪽 끝 $x$를 알면 다른 끝 $y$를 알 수 있습니다.

$n$이 홀수여야 하는 까닭은 평균에 있습니다. 짝수를 법으로 하면 $2$로 나눌 수 없습니다.

## 증명

:::idea
서로 다른 두 점을 함께 담은 블록이 적어도 하나 있다는 것을 세 경우로 나누어 보이고, 블록의 개수를 세어 슈타이너 삼중계의 판정을 쓴다.
:::

:::hint
$x \circ y = z$의 양쪽에 $[2]$를 곱하면 $y$에 관한 어떤 식이 됩니까?
:::

:::hint
$\mathbb{Z}_3$의 서로 다른 두 원소 $i$, $j$에 대하여 $j = i + 1$이거나 $i = j + 1$입니다.
:::

:::proof
**(1).** $\mathbb{Z}_n$에서 $[2][m + 1] = [2m + 2] = [n + 1] = [1]$이다. 덧셈의 교환법칙에 의해 $x \circ y = y \circ x$이고, $x + x = [2]x$이므로 $x \circ x = [m + 1][2]x = x$이다. $x \circ y = z$의 양쪽에 $[2]$를 곱하면 $x + y = [2]z$이고, 이 식의 양쪽에 $[m + 1]$을 곱하면 처음 식으로 돌아온다. 따라서 $x \circ y = z$인 $y$는 $[2]z - x$ 하나이다. $x \circ x = x$이므로 $z = x$이면 이 $y$는 $x$이고, 거꾸로 $y = x$이면 $z = x \circ x = x$이다.

**(2).** $x \circ y = y \circ x$이므로 $B_{\{x, y\}, i}$는 $x$와 $y$를 적는 순서와 관계없이 정해진다. 두 종류의 첨수에 서로 다른 표를 붙여 모은 유한집합을 $T$라 하면 $\mathcal{L}$은 $T$로 첨수가 붙은 족의 블록 전체의 집합이다. [[steiner-triple-system|슈타이너 삼중계]]의 (4)의 세 조건을 확인하자. $v = |X| = 3n = 6m + 3 \ge 3$이다([[double-counting|두 가지로 세기]]의 (4)).

(가) $|A_x| = 3$이다. $x \ne y$이고 $i \ne i + 1$이므로 $B_{\{x, y\}, i}$의 세 점은 서로 다르다.

(나) 서로 다른 두 점 $(x, i)$, $(z, j)$를 잡자.
- $x = z$이면 둘 다 $A_x$에 든다.
- $x \ne z$이고 $i = j$이면 둘 다 $B_{\{x, z\}, i}$에 든다.
- $x \ne z$이고 $i \ne j$라 하자. $\mathbb{Z}_3 = \{[0], [1], [2]\}$에서 서로 다른 두 원소는 한쪽이 다른 쪽에 $[1]$을 더한 것이다. 두 점의 이름을 바꾸어 $j = i + 1$이라 해도 된다. (1)에 의해 $x \circ y = z$인 $y$가 있고 $z \ne x$이므로 $y \ne x$이다. 그러면 $(x, i)$와 $(z, i + 1) = (x \circ y, i + 1)$은 둘 다 $B_{\{x, y\}, i}$에 든다.

(다) 원소가 $k$개인 부분집합의 개수의 (1)과 [[binomial-coefficient|이항계수]]의 (2), (4)에 의해 $2\,|\mathscr{P}_2(\mathbb{Z}_n)| = n(n - 1)$이고, $n - 1 = 2m$이므로 $|\mathscr{P}_2(\mathbb{Z}_n)| = mn$이다. 따라서
$$
\begin{aligned}
6\,|T| &= 6(n + 3mn) \\
&= 3n(6m + 2) \\
&= (6m + 3)(6m + 2) \\
&= v(v - 1)
\end{aligned}
$$
이다.

그러므로 $(X, \mathcal{L})$은 $\operatorname{STS}(6m + 3)$이다. $m = 0$이면 $n = 1$이고 $\mathscr{P}_2(\mathbb{Z}_1) = \emptyset$이므로 블록은 $A_{[0]} = X$ 하나이다. $v \ge 3$이고 $v \equiv 3 \pmod 6$이면 $v = 6m + 3$인 정수 $m \ge 0$이 있으므로 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[점이 아홉 개일 때]
$m = 1$이면 $n = 3$이고 $x \circ y = [2](x + y)$입니다. 서로 다른 두 원소의 평균은 나머지 한 원소입니다. $[0] \circ [1] = [2]$, $[0] \circ [2] = [1]$, $[1] \circ [2] = [0]$입니다. 점 $([a], [i])$를 $a_i$로 적으면 블록은 다음 열두 개입니다.
$$
\begin{aligned}
&\{0_0, 0_1, 0_2\},\ \{1_0, 1_1, 1_2\}, \\
&\{2_0, 2_1, 2_2\}, \\
&\{0_0, 1_0, 2_1\},\ \{0_0, 2_0, 1_1\}, \\
&\{1_0, 2_0, 0_1\}, \\
&\{0_1, 1_1, 2_2\},\ \{0_1, 2_1, 1_2\}, \\
&\{1_1, 2_1, 0_2\}, \\
&\{0_2, 1_2, 2_0\},\ \{0_2, 2_2, 1_0\}, \\
&\{1_2, 2_2, 0_0\}
\end{aligned}
$$
두 점 $1_0$과 $2_1$을 담은 블록을 찾아봅시다. 아래층은 $1_0$이므로 $[1] \circ y = [2]$를 풀면 $y = [2][2] - [1] = [0]$입니다. 블록은 $\{0_0, 1_0, 2_1\}$입니다.
:::

:::counterexample[짝수를 법으로 하면]
$\mathbb{Z}_4$에서는 $x + x$가 언제나 $[0]$이나 $[2]$이므로 $[2]$를 곱해 $[1]$이 되는 원소가 없고, 위의 식을 쓸 수 없습니다. 식을 바꾸어도 (1)의 연산은 원소가 짝수 개인 집합에 없습니다. $n$이 짝수이고 $x \circ y = z$인 $y$가 언제나 하나씩 있다면, $z$를 고정할 때 $x \circ y = z$인 순서쌍 $(x, y)$는 $n$개입니다. $x \circ y = y \circ x$이면 $x \ne y$인 쌍은 둘씩 짝을 이루므로 $x \circ x = z$인 $x$의 개수는 짝수입니다. 그런데 $x \circ x = x$이면 그 개수는 $1$입니다.
:::

## 확인 질문

:::check[$m = 2$일 때 점 $([1], [2])$와 $([4], [0])$을 담은 블록은 무엇입니까?]
$n = 5$이고 $x \circ y = [3](x + y)$입니다. $[2] + [1] = [0]$이므로 층 $[0]$은 층 $[2]$의 바로 위층입니다. $x = [1]$, $z = [4]$에서 $y = [2][4] - [1] = [7] = [2]$이고, $[1] \circ [2] = [9] = [4]$입니다. 블록은 $\{([1], [2]), ([2], [2]), ([4], [0])\}$입니다.
:::

:::check[이 구성에서 한 점 $(x, i)$를 담은 블록은 종류별로 몇 개입니까?]
세로 블록 $A_x$가 하나입니다. $(x, i)$가 아래층의 두 점 가운데 하나인 블록은 짝 $y \ne x$마다 하나씩 $2m$개입니다. 위층의 점인 블록은 $i = i' + 1$인 층 $i'$에서 $y \circ y' = x$인 $\{y, y'\}$, $y \ne y'$마다 하나씩이고, $y \ne x$마다 $y'$이 하나이므로 $\frac{2m}{2} = m$개입니다. 모두 $3m + 1 = \frac{v - 1}{2}$개입니다.
:::
