---
title: 코시–비네 공식
title_en: Cauchy–Binet Formula
aliases: [코시-비네 공식, 코시–비네 정리, Cauchy-Binet formula, Cauchy–Binet theorem]
kind: theorem
field: linear-algebra
msc: ["15A15", "15A75"]
level: undergrad
summary: k × n 행렬 A 와 n × k 행렬 B 의 곱 AB 의 행렬식은, 번호 k개를 고르는 모든 방법에 대해 A 의 그 열들로 만든 행렬식과 B 의 그 행들로 만든 행렬식을 곱해 더한 것이다. k = n 이면 곱의 행렬식 공식이고, B 가 A 의 전치행렬이면 제곱의 합이 된다.
requires: [real-function-space, finite-sum-of-vectors, linear-map, linear-independence, standard-basis, matrix, matrix-product, matrix-vector-product, transpose, determinant, determinant-of-transpose, determinant-of-product, order-properties-of-reals, standard-inner-product, injective-surjective-bijective, increasing-listing-of-finite-set, number-of-subsets-of-given-size, sum-over-a-finite-set, alternating-form, basis-of-alternating-forms, wedge-product-properties, wedge-of-linear-forms]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "3. Tensors, 2절 Alternating Tensors, Exercise 9, 10, p.21"
    checked: original
    note: "증명에 쓰는 두 사실, 곧 1-교대형식 k개의 쐐기곱의 값이 행렬식이라는 것(연습문제 10)과 교대형식의 계수가 기저 벡터에서의 값이라는 것(연습문제 9)의 출처이다. 이 두 사실에서 공식을 얻는 증명은 이 사이트가 썼다."
  - ref: stacks-project-algebra
    loc: "Basic notions 절(태그 00AR) 의 목록 항목 item-cauchy-binet, algebra.tex:281–288 (2026-12-22 에 받은 파일의 줄)"
    checked: original
    note: "환 R 위의 m × n 행렬 A 와 n × m 행렬 B 에 대해 (1)의 식을 적는다. A_S 와 _SB 가 이 항목의 A_I 와 B^I 이다. 이 절은 아는 것으로 삼는 사실의 목록이고 이 식에 증명을 붙이지 않는다. 이 항목은 실수 행렬에서만 진술한다."
  - ref: liu-zhang-change-of-variables
    loc: "1. Introduction, p.1; 3. Domains with singly parametrized boundary, 식 (3.3), p.4"
    checked: original
    note: "p.1 은 증명에 쓸 도구로 'the Cauchy-Binet formula about the determinant of the product of two matrics' 를 든다. p.4 는 이 공식을 이름으로 인용해, m − 1행 m열 행렬과 m행 m − 1열 행렬의 곱의 행렬식을 열 하나와 행 하나를 뺀 행렬식들의 곱의 합으로 쓴다. (1)에서 n = m, k = m − 1 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$와 $n$은 자연수이다. $\mathscr{P}_k(\{1, \dots, n\})$은 $\{1, \dots, n\}$의 부분집합 가운데 원소가 $k$개인 것 전체의 집합이고([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]), 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $AB$는 [[matrix-product|행렬의 곱]], $A^T$는 [[transpose|전치행렬]], $\det$는 [[determinant|행렬식]]이다.

**열이나 행을 고른 행렬.** $A$가 $k \times n$ [[matrix|행렬]], $B$가 $n \times k$ 행렬이고 $I \in \mathscr{P}_k(\{1, \dots, n\})$의 [[increasing-listing-of-finite-set|크기순 나열]]이 $i_1 < \cdots < i_k$라 하자. $A_I$는 $(p, q)$ 성분이 $a_{p, i_q}$인 $k \times k$ 행렬이고, $B^I$는 $(p, q)$ 성분이 $b_{i_p, q}$인 $k \times k$ 행렬이다. 곧 $A_I$는 $A$에서 번호가 $I$에 속하는 열만, $B^I$는 $B$에서 번호가 $I$에 속하는 행만 순서대로 남긴 것이다.

$A$가 $k \times n$ 행렬이고 $B$가 $n \times k$ 행렬이면 다음이 성립한다.

1. (코시–비네 공식)
   $$
   \begin{aligned}
   &\det(AB) \\
   &\ = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} \det A_I \cdot \det B^I
   \end{aligned}
   $$
   이다.
2. (크기의 비교) $k > n$이면 $\det(AB) = 0$이다. $k = n$이면 (1)의 오른쪽은 $\det A \cdot \det B$이다.
3. (제곱의 합)
   $$
   \begin{aligned}
   &\det(AA^T) \\
   &\ = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} (\det A_I)^2 \ge 0
   \end{aligned}
   $$
   이고, $\det(AA^T) = 0$인 것은 정확히 $A$의 행을 차례로 늘어놓은 $\mathbb{R}^n$의 벡터의 열이 [[linear-independence|일차종속]]일 때이다. 마찬가지로
   $$
   \begin{aligned}
   &\det(B^T B) \\
   &\ = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} (\det B^I)^2 \ge 0
   \end{aligned}
   $$
   이고, $\det(B^T B) = 0$인 것은 정확히 $B$의 열을 차례로 늘어놓은 $\mathbb{R}^n$의 벡터의 열이 일차종속일 때이다.
4. (두 벡터의 경우) $x, y \in \mathbb{R}^n$이고 $D = \{(i, j) : 1 \le i < j \le n\}$이면
   $$
   \begin{aligned}
   &\langle x, x \rangle \langle y, y \rangle - \langle x, y \rangle^2 \\
   &\quad = \sum_{(i, j) \in D} (x_i y_j - x_j y_i)^2
   \end{aligned}
   $$
   이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.
:::

:::english
Let $k$ and $n$ be natural numbers, $A$ a $k \times n$ matrix and $B$ an $n \times k$ matrix. For a $k$-element subset $I$ of $\{1, \dots, n\}$ with elements $i_1 < \cdots < i_k$, let $A_I$ be the $k \times k$ matrix with $(p, q)$ entry $a_{p, i_q}$ (the columns of $A$ in $I$) and $B^I$ the $k \times k$ matrix with $(p, q)$ entry $b_{i_p, q}$ (the rows of $B$ in $I$). (1) (Cauchy–Binet formula) $\det(AB)$ is the sum of $\det A_I \cdot \det B^I$ over all $k$-element subsets $I$ of $\{1, \dots, n\}$. (2) If $k > n$, then $\det(AB) = 0$. If $k = n$, the right-hand side of (1) is $\det A \cdot \det B$. (3) $\det(AA^T)$ is the sum of the squares $(\det A_I)^2$, so $\det(AA^T) \ge 0$, and it is $0$ if and only if the rows of $A$ are linearly dependent. Likewise $\det(B^T B)$ is the sum of the squares $(\det B^I)^2$, so $\det(B^T B) \ge 0$, and it is $0$ if and only if the columns of $B$ are linearly dependent. (4) For $x, y \in \mathbb{R}^n$, $\langle x, x \rangle \langle y, y \rangle - \langle x, y \rangle^2$ is the sum of $(x_i y_j - x_j y_i)^2$ over the pairs with $1 \le i < j \le n$.
:::

## 직관

$A$의 행 하나는 $\mathbb{R}^n$의 벡터를 재는 $1$-교대형식이고 $B$의 열 하나는 $\mathbb{R}^n$의 벡터입니다. $AB$의 성분은 그 형식의 그 벡터에서의 값입니다. 그러면 $\det(AB)$는 형식 $k$개의 쐐기곱을 벡터 $k$개에서 잰 값입니다. 쐐기곱을 $dx_I$로 전개하면 계수가 $\det A_I$이고, $dx_I$로 $B$의 열들을 잰 값이 $\det B^I$입니다. 공식은 이 전개를 적은 것입니다.

(3)의 $\det(B^T B)$는 $\mathbb{R}^n$에 놓인 벡터 $k$개가 만드는 평행육면체의 $k$차원 부피의 제곱으로 읽을 수 있습니다. 공식은 그 제곱이 $k$개의 좌표로 된 공간에 내린 그림자들의 부피의 제곱의 합이라고 말합니다. $k = 1$이면 길이의 제곱이 성분의 제곱의 합이라는 피타고라스의 등식입니다. $k = 2$, $n = 3$이면 (4)의 오른쪽은 [[cross-product|외적]] $x \times y$의 성분의 제곱의 합이고, (4)는 외적의 (4)의 라그랑주 항등식과 같은 식입니다.

피보나치 수의 일반항을 주는 [[binet-formula|비네 공식]]은 이름이 비슷하지만 다른 정리입니다.

## 증명

:::idea
$A$의 행으로 $1$-교대형식 $\xi_1, \dots, \xi_k$를 만들고, $\xi_1 \wedge \cdots \wedge \xi_k$를 $B$의 열들에서 두 가지로 계산한다. 한 번은 행렬식 공식으로, 한 번은 $dx_I$로 전개해서 계산한다.
:::

:::hint
$\xi_p(x) = a_{p,1} x_1 + \cdots + a_{p,n} x_n$으로 둔다. $\xi_p(e_j)$와 $B$의 $q$번째 열에서의 값 $\xi_p(\mathbf{b}_q)$는 무엇인가?
:::

:::hint
(3)에서 제곱의 합이 $0$이면 모든 $\det A_I$가 $0$이다. 이것은 $\xi_1 \wedge \cdots \wedge \xi_k$에 대해 무엇을 말하는가?
:::

:::proof
$p \in \{1, \dots, k\}$마다 $x \in \mathbb{R}^n$에서의 값이 $a_{p,1} x_1 + \cdots + a_{p,n} x_n$인 함수를 $\xi_p$라 하자. 이 값은 $Ax$의 $p$번째 값이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (1)) 같은 항목의 (2)에 의해 $\xi_p$는 선형사상이고, [[alternating-form|교대형식]]의 (6)에 의해 $\xi_p \in \operatorname{Alt}^1(\mathbb{R}^n)$이다. $j \in \{1, \dots, n\}$이면 $\xi_p(e_j) = a_{p,j}$이다. 따라서 [[wedge-of-linear-forms|1-교대형식의 쐐기곱과 행렬식]]의 (4)에 의해
$$
\begin{aligned}
&\xi_1 \wedge \cdots \wedge \xi_k \\
&\ = \sum_{I \in \mathscr{P}_k(\{1, \dots, n\})} \det A_I\,dx_I
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

**(1)** $B$의 열을 $\mathbf{b}_1, \dots, \mathbf{b}_k \in \mathbb{R}^n$이라 하자. 행렬의 곱의 (2)에 의해
$$
\begin{aligned}
(AB)_{p,q} &= a_{p,1} b_{1,q} + \cdots + a_{p,n} b_{n,q} \\
&= \xi_p(\mathbf{b}_q)
\end{aligned}
$$
이므로, 1-교대형식의 쐐기곱과 행렬식의 (1)에 의해 $\det(AB) = (\xi_1 \wedge \cdots \wedge \xi_k)(\mathbf{b}_1, \dots, \mathbf{b}_k)$이다. 한편 $I$의 크기순 나열이 $i_1 < \cdots < i_k$이면 $\mathbf{b}_q$의 $i_p$번째 값은 $b_{i_p, q}$이므로, [[basis-of-alternating-forms|교대형식의 기저]]에서 정한 대로 $dx_I(\mathbf{b}_1, \dots, \mathbf{b}_k) = \det B^I$이다. (가)의 양변을 $\mathbf{b}_1, \dots, \mathbf{b}_k$에서 계산하면 공식을 얻는다.

**(2)** $k > n$이면 $\mathscr{P}_k(\{1, \dots, n\}) = \emptyset$이므로 (1)의 오른쪽은 $0$이다. $k = n$이면 $I$는 $\{1, \dots, n\}$ 하나이고 $A_I = A$, $B^I = B$이다. 이때 (1)은 [[determinant-of-product|곱의 행렬식]]의 (1)과 같은 식이다.

**(3)** $B = A^T$라 하자. $B^I$의 $(p, q)$ 성분은 $b_{i_p, q} = a_{q, i_p}$이므로 $B^I = (A_I)^T$이고, [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det B^I = \det A_I$이다. (1)에 의해 첫째 등식이 성립하고, 제곱은 $0$ 이상이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)) 유한집합 위의 합의 (4)의 (ii)에 의해 합은 $0$ 이상이다.

모든 $\det A_I$가 $0$이면 합은 $0$이다. 거꾸로 어떤 $I$에서 $\det A_I \ne 0$이면, 유한집합 위의 합의 (5)의 (iii)을 $E = \{I\}$에 써서 합이 $(\det A_I)^2 > 0$ 이상임을 얻는다. 따라서 $\det(AA^T) = 0$인 것은 정확히 모든 $\det A_I$가 $0$일 때이고, (가)와 교대형식의 기저의 (4)에 의해 이것은 정확히 $\xi_1 \wedge \cdots \wedge \xi_k = 0$일 때이다. 1-교대형식의 쐐기곱과 행렬식의 (5)에 의해 이것은 정확히 $\xi_1, \dots, \xi_k$가 일차종속일 때이다.

끝으로 $c_1, \dots, c_k$가 실수이면, 선형사상 $c_1 \xi_1 + \cdots + c_k \xi_k$의 $e_j$에서의 값은 $c_1 a_{1,j} + \cdots + c_k a_{k,j}$이고, 이것은 $p$번째 행에 $c_p$를 곱해 더한 $A$의 행들의 일차결합의 $j$번째 값이다. 교대형식의 기저의 (3)에서 $k = 1$인 경우에 의해 앞의 선형사상이 $0$인 것은 정확히 모든 $j$에서 이 값이 $0$일 때이다. 그러므로 $\xi_1, \dots, \xi_k$가 일차종속인 것은 정확히 $A$의 행들이 일차종속일 때이다.

$B$에 대한 말은 $A$ 자리에 $B^T$를 넣은 것이다. [[transpose|전치행렬]]의 (1)과 (2)에 의해 $(B^T)^T = B$이고 $B^T$의 $q$번째 행은 $B$의 $q$번째 열이며, $(B^T)_I = (B^I)^T$이므로 $\det (B^T)_I = \det B^I$이다.

**(4)** $n = 1$이면 $D = \emptyset$이라 오른쪽은 $0$이고, 왼쪽은 $x_1^2 y_1^2 - (x_1 y_1)^2 = 0$이다. $n \ge 2$라 하고, $A$를 첫째 행이 $x$, 둘째 행이 $y$인 $2 \times n$ 행렬이라 하자. $AA^T$의 성분은 $\langle x, x \rangle$, $\langle x, y \rangle$, $\langle y, x \rangle$, $\langle y, y \rangle$이므로 $\det(AA^T)$가 왼쪽이다([[determinant|행렬식]]의 (4)). $(i, j)$를 $\{i, j\}$로 보내는 함수는 $D$에서 $\mathscr{P}_2(\{1, \dots, n\})$으로의 전단사이고 $\det A_{\{i, j\}} = x_i y_j - x_j y_i$이다. (3)의 합을 유한집합 위의 합의 (3)으로 $D$ 위의 합으로 옮기면 된다.
:::

## 예시와 반례

:::example[2 × 3 행렬과 3 × 2 행렬]
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & 2 & 0 \\ -1 & 1 & 3 \end{pmatrix}, \\
B &= \begin{pmatrix} 2 & 1 \\ 0 & 1 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
이라 합시다. $AB$의 첫째 행은 $(2, 3)$, 둘째 행은 $(1, -3)$이므로 $\det(AB) = -6 - 3 = -9$입니다. $I$가 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$일 때 $\det A_I$는 차례로 $3$, $3$, $6$이고 $\det B^I$는 $2$, $-3$, $-1$입니다. 공식의 오른쪽은 $6 - 9 - 6 = -9$입니다.
:::

:::example[네 성분인 두 행]
$x = (1, 1, 1, 1)$, $y = (1, 2, 3, 4)$를 행으로 하는 $2 \times 4$ 행렬 $A$에서 $\det(AA^T) = 4 \cdot 30 - 10^2 = 20$입니다. $i < j$인 쌍마다 $x_i y_j - x_j y_i = j - i$이고, 이 값은 $1$이 세 번, $2$가 두 번, $3$이 한 번 나옵니다. 제곱의 합은 $3 + 8 + 9 = 20$입니다.
:::

:::counterexample[곱하는 순서를 바꾼 행렬식]
첫 예시의 $A$, $B$에서 $BA$는 $3 \times 3$ 행렬입니다. $B$를 $3 \times 2$ 행렬, $A$를 $2 \times 3$ 행렬로 보고 (2)를 쓰면 $3 > 2$이므로 $\det(BA) = 0$입니다. $\det(AB) = -9$와 다릅니다. 정사각이 아닌 두 행렬에서는 $\det(AB) = \det(BA)$가 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[행과 열이 하나일 때]
$k = 1$이면 (1)은 무엇을 말합니까?

**답.** $A$는 성분이 $a_{1,1}, \dots, a_{1,n}$인 $1 \times n$ 행렬, $B$는 성분이 $b_{1,1}, \dots, b_{n,1}$인 $n \times 1$ 행렬입니다. $I = \{j\}$이면 $\det A_I = a_{1,j}$, $\det B^I = b_{j,1}$이므로, $1 \times 1$ 행렬 $AB$의 성분이 $a_{1,1}b_{1,1} + \cdots + a_{1,n}b_{n,1}$이라는 곱의 정의와 같은 말입니다.
:::

:::check[부등식 하나]
(4)에서 $\langle x, y \rangle^2 \le \langle x, x \rangle \langle y, y \rangle$를 얻을 수 있습니까? 등호는 언제 성립합니까?

**답.** 얻을 수 있습니다. (4)의 오른쪽이 제곱의 합이라 $0$ 이상이기 때문입니다. $n \ge 2$이면 왼쪽은 $x$, $y$를 행으로 하는 행렬의 $\det(AA^T)$이므로, (3)에 의해 등호는 정확히 $x, y$가 일차종속일 때 성립합니다. $n = 1$이면 두 벡터는 늘 일차종속이고 등호도 늘 성립합니다.
:::
