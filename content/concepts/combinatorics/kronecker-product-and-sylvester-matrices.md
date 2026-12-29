---
title: 크로네커 곱과 실베스터의 아다마르 행렬
title_en: Kronecker Products and Sylvester's Hadamard Matrices
aliases: [실베스터의 아다마르 행렬, 실베스터 구성, Sylvester construction, Hadamard–Sylvester matrix, Kronecker product of Hadamard matrices]
kind: theorem
field: combinatorics
msc: ["05B20", "15B34", "15A69"]
level: undergrad
summary: 두 아다마르 행렬의 크로네커 곱은 아다마르 행렬이다. 위수 2인 정규형을 거듭 곱하면 2의 거듭제곱마다 대칭이고 정규형인 아다마르 행렬을 얻는다. 그 성분의 부호는 행 번호와 열 번호를 이진법으로 적었을 때 둘 다 1인 자리의 개수로 정해진다.
requires: [real-number-arithmetic, well-ordering-principle, mathematical-induction, division-theorem, prime-power-divisors, recursion-theorem, matrix, matrix-over-a-ring, matrix-product-over-a-ring, transpose, tensor-product-of-free-modules, hadamard-matrix]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.4절 Hadamard Matrices, Proposition 18.10 과 Example 18.3, p.198. 크로네커 곱의 정의와 곱셈 법칙은 5.1절, p.43"
    checked: original
    note: "Proposition 18.10 이 (1)이고 증명이 같다. 출처는 절댓값이 1 인 복소수를 성분으로 하는 행렬에서 말한다. 크로네커 곱의 행과 열을 출처는 번호의 쌍으로 나타내고, 이 항목은 쌍을 한 줄로 세우는 순서까지 정한 가군 강의의 정의를 쓴다. Example 18.3 의 8 × 8 행렬은 이 항목의 k = 3 인 행렬과 성분마다 같다. 출처는 2의 거듭제곱인 위수의 행렬을 지표의 값을 성분으로 하는 행렬로 정하고(p.197), 이 항목은 크로네커 곱으로 정한 뒤 (3)에서 그 부호의 식을 귀납법으로 증명한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "4.3절 Tensor-like constructions for Hadamard matrices, Proposition 4.3.1, p.82"
    checked: original
    note: "1의 거듭제곱근을 성분으로 하는 행렬에서 (1)의 첫 문장에 해당하는 명제를 Sylvester 의 것으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[hadamard-matrix|아다마르 행렬]], 위수, 정규형은 앞 항목의 것이고, 행렬은 실수를 성분으로 한다. 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고 $a^0 = 1$이다.

**크로네커 곱.** $A \otimes D$는 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]에서 정한 두 행렬의 크로네커 곱을 $R = \mathbb{R}$에서 쓴 것이다. $A$가 $m \times m$, $D$가 $n \times n$ 행렬이면 $A \otimes D$는 $mn \times mn$ 행렬이고, $1 \le i, k \le m$, $1 \le j, l \le n$인 모든 $i$, $j$, $k$, $l$에서
$$
\begin{aligned}
&(A \otimes D)_{(i-1)n + j,\ (k-1)n + l} \\
&\quad = a_{i,k}\, d_{j,l}
\end{aligned}
$$
이다. 곧 번호의 쌍 $(i, j)$를 $(1, 1), \dots, (1, n), (2, 1), \dots$의 순서로 세워 행 번호로 삼고, 열도 그렇게 한다.

**실베스터의 아다마르 행렬.** $0$ 이상인 정수 $k$마다 $2^k \times 2^k$ 행렬 $\mathsf{Had}_k$를
$$
\begin{aligned}
\mathsf{Had}_0 &= I_1, \\
\mathsf{Had}_{k+1} &= \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \otimes \mathsf{Had}_k
\end{aligned}
$$
로 정한다([[recursion-theorem|재귀 정리]]). $\mathsf{Had}_k$는 이 항목에서 쓰는 기호이다.

다음이 성립한다.

1. (크로네커 곱) $m$, $n$이 자연수이고 $H$가 위수 $m$인 아다마르 행렬, $K$가 위수 $n$인 아다마르 행렬이면 $H \otimes K$는 위수 $mn$인 아다마르 행렬이다. $H$와 $K$가 둘 다 정규형이면 $H \otimes K$도 정규형이다.
2. (실베스터의 아다마르 행렬) $0$ 이상인 모든 정수 $k$에서 $\mathsf{Had}_k$는 위수 $2^k$인 정규형 아다마르 행렬이고 $\mathsf{Had}_k^T = \mathsf{Had}_k$이다. $2^k \times 2^k$ 행렬 넷을 이어 붙인 꼴로 쓰면
   $$
   \mathsf{Had}_{k+1} = \begin{pmatrix} \mathsf{Had}_k & \mathsf{Had}_k \\ \mathsf{Had}_k & -\mathsf{Had}_k \end{pmatrix}
   $$
   이다.
3. (성분의 부호) $k$가 자연수이고 $a_0, \dots, a_{k-1}$과 $b_0, \dots, b_{k-1}$이 모두 $0$이거나 $1$이라 하자. $a = \sum_{i=0}^{k-1} a_i 2^i$, $b = \sum_{i=0}^{k-1} b_i 2^i$이면 $0 \le a, b \le 2^k - 1$이고
   $$
   \begin{aligned}
   &(\mathsf{Had}_k)_{a+1,\, b+1} = (-1)^{t}, \\
   &t = \sum_{i=0}^{k-1} a_i b_i
   \end{aligned}
   $$
   이다. $t$는 $a_i = b_i = 1$인 $i$의 개수이다. $0 \le a \le 2^k - 1$인 모든 정수 $a$는 이런 꼴로 쓰인다.
4. (위수) 위수 $n$인 아다마르 행렬이 있으면 $0$ 이상인 모든 정수 $k$에서 위수 $2^k n$인 아다마르 행렬이 있다. 특히 모든 $k$에서 위수 $2^k$인 아다마르 행렬이 있다.
:::

:::english
Hadamard matrices, their order and normalized matrices are those of the preceding item, and matrices have real entries. Powers of integers are the usual ones, with $a^0 = 1$.

**Kronecker product.** $A \otimes D$ is the Kronecker product of two matrices defined in the item on tensor products of free modules, used with $R = \mathbb{R}$. If $A$ is an $m \times m$ matrix and $D$ is an $n \times n$ matrix, then $A \otimes D$ is an $mn \times mn$ matrix, and for all $i$, $j$, $k$, $l$ with $1 \le i, k \le m$ and $1 \le j, l \le n$,
$$
\begin{aligned}
&(A \otimes D)_{(i-1)n + j,\ (k-1)n + l} \\
&\quad = a_{i,k}\, d_{j,l}.
\end{aligned}
$$
That is, the pairs of indices $(i, j)$, listed in the order $(1, 1), \dots, (1, n), (2, 1), \dots$, serve as row numbers, and likewise for columns.

**Sylvester's Hadamard matrices.** For each integer $k \ge 0$, define a $2^k \times 2^k$ matrix $\mathsf{Had}_k$ by
$$
\begin{aligned}
\mathsf{Had}_0 &= I_1, \\
\mathsf{Had}_{k+1} &= \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \otimes \mathsf{Had}_k
\end{aligned}
$$
(recursion theorem). The symbol $\mathsf{Had}_k$ is used in this item.

The following hold.

1. (Kronecker products) If $m$, $n$ are natural numbers, $H$ is a Hadamard matrix of order $m$ and $K$ is a Hadamard matrix of order $n$, then $H \otimes K$ is a Hadamard matrix of order $mn$. If $H$ and $K$ are both normalized, so is $H \otimes K$.
2. (Sylvester's Hadamard matrices) For every integer $k \ge 0$, $\mathsf{Had}_k$ is a normalized Hadamard matrix of order $2^k$, and $\mathsf{Had}_k^T = \mathsf{Had}_k$. Written as four $2^k \times 2^k$ matrices put together,
   $$
   \mathsf{Had}_{k+1} = \begin{pmatrix} \mathsf{Had}_k & \mathsf{Had}_k \\ \mathsf{Had}_k & -\mathsf{Had}_k \end{pmatrix}.
   $$
3. (Signs of the entries) Let $k$ be a natural number and let each of $a_0, \dots, a_{k-1}$ and $b_0, \dots, b_{k-1}$ be $0$ or $1$. If $a = \sum_{i=0}^{k-1} a_i 2^i$ and $b = \sum_{i=0}^{k-1} b_i 2^i$, then $0 \le a, b \le 2^k - 1$ and
   $$
   \begin{aligned}
   &(\mathsf{Had}_k)_{a+1,\, b+1} = (-1)^{t}, \\
   &t = \sum_{i=0}^{k-1} a_i b_i.
   \end{aligned}
   $$
   Here $t$ is the number of $i$ with $a_i = b_i = 1$. Every integer $a$ with $0 \le a \le 2^k - 1$ can be written in this form.
4. (Orders) If a Hadamard matrix of order $n$ exists, then for every integer $k \ge 0$ a Hadamard matrix of order $2^k n$ exists. In particular, a Hadamard matrix of order $2^k$ exists for every $k$.
:::

## 직관

무늬가 있는 타일 한 장과, 타일을 바닥에 까는 방법을 적은 도면 한 장을 떠올려 봅니다. 도면의 칸이 $1$이면 타일을 그대로 놓고, $-1$이면 두 색을 맞바꾼 타일을 놓습니다. 이렇게 깐 바닥이 크로네커 곱입니다. 도면이 $H$, 타일이 $K$입니다.

바닥의 두 행을 견주어 봅시다. 두 행이 타일의 서로 다른 줄을 지나면, 타일 한 장 안에서 이미 같은 칸과 다른 칸이 반반입니다. 타일의 같은 줄을 지나면 타일마다 모두 같거나 모두 다르고, 어느 쪽인지는 도면의 두 행이 정합니다. 도면의 두 행도 반반이므로 전체에서도 반반이 됩니다.

실베스터의 아다마르 행렬은 가장 작은 도면으로 이 일을 되풀이한 것입니다. 한 번 되풀이할 때마다 행 번호와 열 번호에 이진법 자리가 하나씩 늘고, 두 번호의 새 자리가 모두 $1$일 때만 부호가 한 번 뒤집힙니다. 이 부호는 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 성분에 나오는 $(-1)^{x \cdot y}$와 같은 규칙입니다.

다항식의 종결식에 쓰는 [[sylvester-matrix-and-resultant|실베스터 행렬]]은 이름만 같은 다른 행렬입니다. 그래서 여기서는 언제나 "실베스터의 아다마르 행렬"이라고 씁니다.

## 증명

:::idea
크로네커 곱의 곱셈 법칙에 의해 $(H \otimes K)(H \otimes K)^T = (HH^T) \otimes (KK^T)$이다. 성분의 식은 가장 높은 이진법 자리를 떼어 내는 귀납법으로 얻는다.
:::

:::hint
$(mI_m) \otimes (nI_n)$의 성분은 무엇입니까?
:::

:::hint
(3)에서 $a = a_k 2^k + a'$, $0 \le a' \le 2^k - 1$이면 $\mathsf{Had}_{k+1}$의 $a + 1$번째 행은 크로네커 곱의 어느 쌍 $(i, j)$에 해당합니까?
:::

:::proof
실행렬의 곱과 전치, 단위행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 $R = \mathbb{R}$에서의 것과 같으므로, 자유 가군의 텐서곱의 (3)의 (ii)를 실행렬에 쓴다. [[division-theorem|나눗셈 정리]]에 의해 $1$ 이상 $mn$ 이하인 정수는 $1 \le i \le m$, $1 \le j \le n$인 $i$, $j$로 $(i-1)n + j$의 꼴로 정확히 한 가지로 쓰인다.

**(1).** $H \otimes K$의 성분은 $H$의 성분과 $K$의 성분의 곱이므로 $1$이거나 $-1$이다. 또 자유 가군의 텐서곱의 (3)의 (ii)에 의해
$$
\begin{aligned}
&(H \otimes K)(H \otimes K)^T \\
&\quad = (H \otimes K)(H^T \otimes K^T) \\
&\quad = (HH^T) \otimes (KK^T) \\
&\quad = (mI_m) \otimes (nI_n)
\end{aligned}
$$
이다. 마지막 행렬의 성분은 $I_m \otimes I_n = I_{mn}$의 같은 자리의 성분에 $mn$을 곱한 것이므로 이 행렬은 $mnI_{mn}$이다. 따라서 $H \otimes K$는 위수 $mn$인 아다마르 행렬이다.

첫째 행은 $i = j = 1$인 행이고 그 성분은 $h_{1,k}k_{1,l}$이다. 첫째 열의 성분은 $h_{i,1}k_{j,1}$이다. $H$와 $K$가 정규형이면 이들은 모두 $1$이다.

**(2).** $\mathsf{Had}_k$가 정해지는 것을 먼저 본다. $X$를 모든 자연수 $n$에 걸친 $n \times n$ 행렬 전체의 집합이라 하고, $A \in X$를 위의 $2 \times 2$ 행렬과 $A$의 크로네커 곱으로 보내는 함수에 재귀 정리를 쓴다. 재귀 정리의 $x(k + 1)$이 $\mathsf{Had}_k$이다.

$k$에 관한 [[mathematical-induction|귀납법]]으로 증명한다. $\mathsf{Had}_0 = I_1$은 위수 $1 = 2^0$인 정규형 아다마르 행렬이고 대칭이다. $\mathsf{Had}_k$에서 성립한다고 하자. 아다마르 행렬의 (6)의 (ii)에 의해 위의 $2 \times 2$ 행렬은 위수 $2$인 정규형 아다마르 행렬이므로 (1)에 의해 $\mathsf{Had}_{k+1}$은 위수 $2 \cdot 2^k = 2^{k+1}$인 정규형 아다마르 행렬이다. 두 인수가 대칭이고 $(A \otimes D)^T = A^T \otimes D^T$이므로 $\mathsf{Had}_{k+1}$도 대칭이다. 이어 붙인 꼴은 크로네커 곱의 성분 식에서 $m = 2$, $n = 2^k$로 둔 것이다.

**(3).** 마지막 문장을 포함해 $k$에 관한 귀납법으로 증명한다. $k = 1$이면 $a = a_0$, $b = b_0$이고, $a$와 $b$는 $0$이거나 $1$이다. $\mathsf{Had}_1$은 위의 $2 \times 2$ 행렬과 $I_1$의 크로네커 곱이므로 그 $2 \times 2$ 행렬 자신이고, $(a + 1, b + 1)$ 성분은 $a = b = 1$일 때만 $-1$이다. 이것은 $(-1)^{a_0b_0}$이다.

$k$에서 성립한다고 하고 $a = \sum_{i=0}^{k} a_i 2^i$, $b = \sum_{i=0}^{k} b_i 2^i$라 하자. $a' = \sum_{i=0}^{k-1} a_i 2^i$, $b' = \sum_{i=0}^{k-1} b_i 2^i$로 두면 $a = a_k 2^k + a'$이고 귀납 가정에 의해 $0 \le a' \le 2^k - 1$이다. 따라서 $0 \le a \le 2^{k+1} - 1$이고 $b$도 같다. 또
$$
a + 1 = \bigl((a_k + 1) - 1\bigr)2^k + (a' + 1)
$$
이므로 $n = 2^k$인 크로네커 곱의 성분 식에서 행 번호의 쌍은 $(a_k + 1, a' + 1)$이고, 열 번호의 쌍은 $(b_k + 1, b' + 1)$이다. 그러므로
$$
\begin{aligned}
&(\mathsf{Had}_{k+1})_{a+1,\, b+1} \\
&\quad = (-1)^{a_k b_k} (\mathsf{Had}_k)_{a'+1,\, b'+1}
\end{aligned}
$$
이고, 귀납 가정과 지수법칙에서 원하는 식을 얻는다. $0 \le a \le 2^{k+1} - 1$인 정수 $a$는 $a \le 2^k - 1$이면 $a_k = 0$, 아니면 $a_k = 1$로 두고 $a - a_k 2^k$에 귀납 가정을 쓰면 원하는 꼴로 쓰인다. $t$가 $a_i = b_i = 1$인 $i$의 개수인 것은 $a_ib_i$가 그런 $i$에서 $1$, 다른 $i$에서 $0$이기 때문이다.

**(4).** $H$가 위수 $n$인 아다마르 행렬이면 (1)과 (2)에 의해 $\mathsf{Had}_k \otimes H$는 위수 $2^kn$인 아다마르 행렬이다. 둘째 문장은 (2)이다.
:::

## 예시와 반례

:::example[위수 4와 8]
$\mathsf{Had}_2$는
$$
\begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 1 & -1 \\ 1 & 1 & -1 & -1 \\ 1 & -1 & -1 & 1 \end{pmatrix}
$$
입니다. $\mathsf{Had}_3$의 $(6, 8)$ 성분을 (3)으로 구해 봅니다. $a = 5 = 1 + 4$이므로 $(a_0, a_1, a_2) = (1, 0, 1)$이고, $b = 7 = 1 + 2 + 4$이므로 $(b_0, b_1, b_2) = (1, 1, 1)$입니다. 둘 다 $1$인 자리는 $0$번과 $2$번 두 개이므로 성분은 $(-1)^2 = 1$입니다. 이어 붙인 꼴로 확인하면, $6 = 4 + 2$이고 $8 = 4 + 4$이므로 이 성분은 오른쪽 아래의 $-\mathsf{Had}_2$의 $(2, 4)$ 성분, 곧 $-(-1) = 1$입니다.
:::

:::counterexample[곱하는 순서를 바꾸면 다른 행렬이 될 수 있다]
$H = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $K = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$이면
$$
\begin{aligned}
H \otimes K &= \begin{pmatrix} 1 & 1 & 1 & 1 \\ -1 & 1 & -1 & 1 \\ 1 & 1 & -1 & -1 \\ -1 & 1 & 1 & -1 \end{pmatrix}, \\
K \otimes H &= \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 1 & -1 \\ -1 & -1 & 1 & 1 \\ -1 & 1 & 1 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 두 행렬은 둘째 행부터 다릅니다. 둘 다 (1)에 의해 위수 $4$인 아다마르 행렬입니다.
:::

:::counterexample[행렬의 곱으로 바꾸면]
위수가 $n \ge 2$로 같은 두 아다마르 행렬 $H$, $K$의 보통의 곱 $M = HK$는 아다마르 행렬이 아닙니다. $MM^T = H(KK^T)H^T = n^2I_n$이므로 행마다 성분의 제곱의 합이 $n^2$인데, 성분이 모두 $1$이거나 $-1$이면 그 합은 $n$이어야 하기 때문입니다. 예를 들어 $\mathsf{Had}_1\mathsf{Had}_1 = 2I_2$의 성분은 $2$와 $0$입니다.
:::

## 확인 질문

:::check[$\mathsf{Had}_4$의 $(12, 14)$ 성분은 무엇인가?]
$a = 11 = 1 + 2 + 8$이고 $b = 13 = 1 + 4 + 8$입니다. 둘 다 $1$인 자리는 $1$의 자리와 $8$의 자리 두 개이므로 성분은 $(-1)^2 = 1$입니다.
:::

:::check[위수 $12$인 아다마르 행렬이 있다는 것을 알면 어떤 위수를 더 얻는가?]
(4)에 의해 $24, 48, 96, \dots$처럼 $2^k \cdot 12$인 위수를 얻습니다. (1)을 그 행렬 둘에 쓰면 $144$도 얻고, 여기에 다시 (4)를 쓸 수 있습니다.
:::
