---
title: 블록 설계의 결합행렬
title_en: Incidence Matrix of a Block Design
aliases: [점과 블록의 결합행렬, incidence matrix of a design, point-block incidence matrix]
kind: theorem
field: combinatorics
msc: ["05B05", "05B20", "15A24"]
level: undergrad
summary: 점을 행으로, 블록을 열로 하고 점이 블록에 들면 1, 아니면 0을 적은 행렬 N이 점과 블록의 결합행렬이다. 2-(v, k, λ) 설계에서는 NNᵀ = (r − λ)I + λJ이고, 이 식과 열의 합이 모두 k라는 것이 거꾸로 설계를 정한다.
proof: full
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, set-operations, mathematical-induction, well-ordering-principle, rational-numbers-field, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, finite-projective-plane, block-design]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, 결합행렬, p.6. 1.7절 Exercises 의 (8)의 풀이, p.26"
    checked: original
    note: "p.6 의 결합행렬은 행이 블록이고 열이 점인 b × v 행렬이어서 이 항목의 N 의 전치이고, 점과 블록에 붙인 번호에 따라 달라지지만 행과 열의 치환을 빼면 하나라고 적는다. (6)에 해당한다. (8)의 풀이에서는 두 점을 함께 담은 블록을 세어 AAᵗ = (r − λ)I + λJ 를 얻는데, 여기서 A 는 행이 점인 쪽이다. (3)의 (i)과 같은 셈이다."
  - ref: afp-design-theory
    loc: "inc_mat_of, Incidence_Matrices.thy:61; transpose_N_mult_diag, Incidence_Matrices.thy:1499; transpose_N_mult_off_diag, Incidence_Matrices.thy:1595; bibd_exists, Incidence_Matrices.thy:1972"
    checked: original
    note: "출처의 행렬도 행이 점이고 열이 블록이다. transpose_N_mult_diag 와 transpose_N_mult_off_diag 가 (3)의 (i)의 대각성분과 나머지 성분이다. bibd_exists 는 0, 1 행렬이 NNᵀ 의 식과 열의 합의 조건을 만족하면 설계의 결합행렬이라는 것이고 (4)에 해당한다. 이 항목은 대각성분에 관한 가정을 '어떤 유리수 a'로 두고 그것이 r − λ 라는 것을 결론에 적는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절, Proposition 18.8 의 증명, p.196; 18.5절 Problems, 157, p.200"
    checked: original
    note: "p.196 의 행렬은 블록의 개수가 v 인 설계의 것이고 행이 점, 열이 블록이다. 문제 157 은 MMᵀ = λ(J + (n − k)/(k − 1) I)를 보이라는 것이다. r − λ = λ(v − k)/(k − 1)이므로 (3)의 (i)과 같은 식이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "1절, p.1"
    checked: original
    note: "블록마다 점이 k개이고 두 점을 함께 담은 블록이 λ개이면 MᵀM = (k − λ)I + λJ 라고 적는다. 행이 블록이고 열이 점인 행렬이며, 대각성분이 k 이므로 r = k 인 경우의 식이다. 이 항목은 r 와 k 를 구별해 r − λ 로 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, 결합행렬의 정의와 곱의 성분, p.30; Theorem 2.1.1 의 증명, p.33"
    checked: original
    note: "행이 점이고 열이 블록인 행렬이다. 두 순서의 결합행렬이 치환행렬 P, Q 로 PAQ = A′ 이 된다는 것이 (6)이고, AAᵀ 의 성분이 두 점을 함께 담은 블록의 개수라는 것이 (1)의 앞부분이다. p.33 의 NNᵀ = (r − λ)I + λJ 가 (3)의 (i)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[block-design|블록 설계]]에서처럼 유한집합 $T$로 첨수가 붙은 $X$의 부분집합의 족을 $(B_t)_{t \in T}$로 쓰고 $T_x = \{t \in T : x \in B_t\}$로 쓴다. 행렬과 단위행렬 $I_v$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 모든 행렬은 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위에서 생각한다. $N^T$의 위첨자는 전치를 나타내고, 첨수의 집합 $T$와 관계가 없다.

**점과 블록의 결합행렬.** $X$와 $T$가 공집합이 아닌 유한집합이고 $(B_t)_{t \in T}$가 $X$의 부분집합의 족이라 하자. $v = |X|$, $b = |T|$로 두고, $X$의 원소를 $x_1, \dots, x_v$로, $T$의 원소를 $t_1, \dots, t_b$로 겹치지 않게 모두 늘어놓자. $(i, j)$ 성분이 $x_i \in B_{t_j}$이면 $1$이고 아니면 $0$인 $N \in M_{v \times b}(\mathbb{Q})$를, 늘어놓은 이 순서에 대한 **점과 블록의 결합행렬**(incidence matrix)이라 한다. 자연수 $m$, $n$에 대하여 모든 성분이 $1$인 $M_{m \times n}(\mathbb{Q})$의 원소를 $J_{m \times n}$으로 쓰고 $J_m = J_{m \times m}$으로 둔다.

다음이 성립한다. (1), (6)에서 $N$은 위와 같은 족의 결합행렬이고, (3), (5)에서는 $(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계이며 $r$는 한 점을 담은 블록의 개수이다.

1. (곱의 성분) 모든 $i, l \in \{1, \dots, v\}$에서 $(NN^T)_{i,l}$은 $x_i$와 $x_l$을 모두 담은 $B_t$의 첨수 $t \in T$의 개수이다. 모든 $j, m \in \{1, \dots, b\}$에서 $(N^T N)_{j,m} = |B_{t_j} \cap B_{t_m}|$이다. 특히 $(NN^T)_{i,i} = |T_{x_i}|$이고 $(N^T N)_{j,j} = |B_{t_j}|$이다.
2. (행렬에서 족으로) $v$, $b$가 자연수이고 $A \in M_{v \times b}(\mathbb{Q})$의 성분이 모두 $0$이거나 $1$이면, $\{1, \dots, b\}$로 첨수가 붙은 $\{1, \dots, v\}$의 부분집합의 족 가운데 점과 첨수를 $1$, $2$, $\dots$의 순서로 늘어놓은 결합행렬이 $A$인 것이 정확히 하나 있다. 그 족은 $B_j = \{i \in \{1, \dots, v\} : A_{i,j} = 1\}$이다.
3. (설계의 식) $2$-$(v, k, \lambda)$ 설계에 대하여 다음이 성립한다.
   - (i) $NN^T = (r - \lambda) I_v + \lambda J_v$이다.
   - (ii) $J_v N = k J_{v \times b}$이다.
   - (iii) $N J_b = r J_{v \times b}$이다.
4. (거꾸로) $v$, $k$, $\lambda$가 $v > k \ge 2$, $\lambda \ge 1$인 정수이고, $N$이 $|X| = v$인 족 $(B_t)_{t \in T}$의 결합행렬이라 하자. $J_v N = k J_{v \times b}$이고 어떤 유리수 $a$에 대하여 $NN^T = a I_v + \lambda J_v$이면, $(X, (B_t)_{t \in T})$는 $2$-$(v, k, \lambda)$ 설계이고 $a = r - \lambda$이다.
5. (제곱의 합) $2$-$(v, k, \lambda)$ 설계와 모든 $u \in \mathbb{Q}^v$에 대하여
   $$
   \begin{aligned}
   &\sum_{j=1}^{b} (N^T u)_j^2 \\
   &\quad = (r - \lambda) \sum_{i=1}^{v} u_i^2 \\
   &\qquad\quad + \lambda \Bigl(\sum_{i=1}^{v} u_i\Bigr)^2
   \end{aligned}
   $$
   이다.
6. (늘어놓는 순서) $x'_1, \dots, x'_v$와 $t'_1, \dots, t'_b$가 $X$와 $T$의 원소를 겹치지 않게 모두 늘어놓은 다른 순서이고 $N'$이 그 순서에 대한 결합행렬이면, 모든 $i$, $j$에서 $x'_i = x_{\sigma(i)}$이고 $t'_j = t_{\pi(j)}$인 전단사 $\sigma : \{1, \dots, v\} \to \{1, \dots, v\}$와 $\pi : \{1, \dots, b\} \to \{1, \dots, b\}$가 있고 $N'_{i,j} = N_{\sigma(i), \pi(j)}$이다.

$(X, \mathcal{L})$이 유한 사영평면이고 $T = \mathcal{L}$, $B_L = L$이면 이 결합행렬은 [[finite-projective-plane|유한 사영평면]]의 (7)의 점과 직선의 결합행렬이다.
:::

:::english
As in the item on block designs, we write $(B_t)_{t \in T}$ for a family of subsets of $X$ indexed by a finite set $T$, and $T_x = \{t \in T : x \in B_t\}$. All matrices are considered over the field $\mathbb{Q}$ of rational numbers. The superscript in $N^T$ denotes the transpose and has nothing to do with the index set $T$.

**Incidence matrix of points and blocks.** Let $X$ and $T$ be nonempty finite sets and let $(B_t)_{t \in T}$ be a family of subsets of $X$. Put $v = |X|$ and $b = |T|$, and list the elements of $X$ as $x_1, \dots, x_v$ and those of $T$ as $t_1, \dots, t_b$, each exactly once. The matrix $N \in M_{v \times b}(\mathbb{Q})$ whose $(i, j)$ entry is $1$ if $x_i \in B_{t_j}$ and $0$ otherwise is called the **incidence matrix** of points and blocks with respect to these orderings. For natural numbers $m$, $n$ we write $J_{m \times n}$ for the element of $M_{m \times n}(\mathbb{Q})$ all of whose entries are $1$, and put $J_m = J_{m \times m}$.

The following hold. In (1) and (6), $N$ is the incidence matrix of a family as above; in (3) and (5), $(X, (B_t)_{t \in T})$ is a $2$-$(v, k, \lambda)$ design and $r$ is the number of blocks containing a point.

1. (Entries of the products) For all $i, l \in \{1, \dots, v\}$, $(NN^T)_{i,l}$ is the number of indices $t \in T$ such that $B_t$ contains both $x_i$ and $x_l$. For all $j, m \in \{1, \dots, b\}$, $(N^T N)_{j,m} = |B_{t_j} \cap B_{t_m}|$. In particular $(NN^T)_{i,i} = |T_{x_i}|$ and $(N^T N)_{j,j} = |B_{t_j}|$.
2. (From matrices to families) If $v$, $b$ are natural numbers and every entry of $A \in M_{v \times b}(\mathbb{Q})$ is $0$ or $1$, then there is exactly one family of subsets of $\{1, \dots, v\}$ indexed by $\{1, \dots, b\}$ whose incidence matrix, with points and indices listed in the order $1$, $2$, $\dots$, is $A$. It is given by $B_j = \{i \in \{1, \dots, v\} : A_{i,j} = 1\}$.
3. (Equations of a design) For a $2$-$(v, k, \lambda)$ design the following hold.
   - (i) $NN^T = (r - \lambda) I_v + \lambda J_v$.
   - (ii) $J_v N = k J_{v \times b}$.
   - (iii) $N J_b = r J_{v \times b}$.
4. (Converse) Let $v$, $k$, $\lambda$ be integers with $v > k \ge 2$ and $\lambda \ge 1$, and let $N$ be the incidence matrix of a family $(B_t)_{t \in T}$ with $|X| = v$. If $J_v N = k J_{v \times b}$ and $NN^T = a I_v + \lambda J_v$ for some rational number $a$, then $(X, (B_t)_{t \in T})$ is a $2$-$(v, k, \lambda)$ design and $a = r - \lambda$.
5. (Sum of squares) For a $2$-$(v, k, \lambda)$ design and every $u \in \mathbb{Q}^v$, $\sum_{j=1}^{b} (N^T u)_j^2 = (r - \lambda) \sum_{i=1}^{v} u_i^2 + \lambda \bigl(\sum_{i=1}^{v} u_i\bigr)^2$.
6. (Orderings) Let $x'_1, \dots, x'_v$ and $t'_1, \dots, t'_b$ be other listings of the elements of $X$ and $T$, each exactly once, and let $N'$ be the incidence matrix with respect to them. Then there are bijections $\sigma : \{1, \dots, v\} \to \{1, \dots, v\}$ and $\pi : \{1, \dots, b\} \to \{1, \dots, b\}$ with $x'_i = x_{\sigma(i)}$ and $t'_j = t_{\pi(j)}$ for all $i$, $j$, and $N'_{i,j} = N_{\sigma(i), \pi(j)}$.

If $(X, \mathcal{L})$ is a finite projective plane and $T = \mathcal{L}$, $B_L = L$, this is the incidence matrix of points and lines in (7) of the item on finite projective planes.
:::

## 직관

동아리의 출석부를 떠올려 봅시다. 줄마다 회원 한 사람, 칸마다 모임 한 번이 있고, 나온 모임에는 $1$, 나오지 않은 모임에는 $0$을 적습니다. 결합행렬은 점을 회원으로, 블록을 모임으로 읽은 출석부입니다. 두 회원의 줄을 나란히 놓고 같은 칸끼리 곱해 더하면, 둘이 모두 나온 모임에서만 $1$이 나오므로 함께 나온 횟수가 됩니다. 이것이 $NN^T$의 성분입니다. 한 회원의 줄을 자기 자신과 곱하면 그 회원이 나온 횟수가 됩니다. $N^T N$은 줄 대신 칸을 나란히 놓은 것이어서, 두 모임에 모두 나온 회원의 수를 셉니다.

블록 설계에서는 서로 다른 두 줄의 곱이 언제나 $\lambda$이고 자기 자신과의 곱은 언제나 $r$입니다. 그래서 $NN^T$은 대각성분만 $r$이고 나머지가 모두 $\lambda$인 단순한 행렬입니다. 세는 조건이 행렬의 등식 하나로 바뀌었으므로 선형대수를 쓸 수 있습니다.

그러나 $N^T N$은 이렇게 단순하지 않을 수 있습니다. 두 블록이 점을 몇 개 함께 담는지는 설계의 조건에 없고, 블록의 쌍마다 다를 수 있습니다.

## 증명

:::idea
성분이 $0$과 $1$뿐이면 곱의 합은 두 인수가 모두 $1$인 자리의 개수이다. 설계의 조건을 이 개수로 옮겨 읽으면 (3)과 (4)를 얻고, (5)는 $NN^T$의 양쪽에 $u$를 곱한 것이다.
:::

:::hint
$(NN^T)_{i,l} = \sum_{j=1}^{b} N_{i,j} N_{l,j}$에서 항이 $1$인 것은 $j$가 어떤 번호일 때입니까?
:::

:::hint
(5)에서는 $u$를 열이 하나인 행렬 $U$로 보고 $(N^T U)^T (N^T U)$를 두 가지로 계산해 보세요.
:::

:::proof
합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 항이 모두 $0$이거나 $1$인 유리수의 합 $\sum_{j=1}^{n} a_j$는 $a_j = 1$인 $j$의 개수이다. 끝항을 하나씩 떼어 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 알 수 있다. 이것을 (가)라 하자.

**(1)의 증명.** $(NN^T)_{i,l} = \sum_{j=1}^{b} N_{i,j} N_{l,j}$이다. $N_{i,j} N_{l,j}$는 $x_i \in B_{t_j}$이고 $x_l \in B_{t_j}$이면 $1$이고 아니면 $0$이다. $j$에 $t_j$를 대응시키는 함수가 $T$로의 전단사이므로 (가)에 의해 이 합은 $x_i$와 $x_l$을 모두 담은 $B_t$의 첨수의 개수이다. 마찬가지로 $(N^T N)_{j,m} = \sum_{i=1}^{v} N_{i,j} N_{i,m}$은 $x_i \in B_{t_j} \cap B_{t_m}$인 $i$의 개수이고 $|B_{t_j} \cap B_{t_m}|$과 같다. $i = l$과 $j = m$으로 두면 나머지를 얻는다.

**(2)의 증명.** 점과 첨수를 순서대로 늘어놓은 결합행렬이 $A$라는 것은, 모든 $i$, $j$에서 $i \in B_j$인 것이 정확히 $A_{i,j} = 1$일 때라는 것이다. $A$의 성분이 $0$이거나 $1$이기 때문이다. 이것을 만족하는 $B_j$는 $\{i : A_{i,j} = 1\}$ 하나뿐이다.

**(3)의 증명.** [[block-design|블록 설계]]의 (3)에 의해 $T \ne \emptyset$이므로 $N$이 정해진다. (i) (1)에 의해 $NN^T$의 대각성분은 $|T_{x_i}| = r = (r - \lambda) + \lambda$이고, 나머지 성분은 서로 다른 두 점을 모두 담은 블록의 개수 $\lambda$이다. (ii) $J_v N$의 $(i, j)$ 성분은 $\sum_{l=1}^{v} N_{l,j}$이고 (가)에 의해 $|B_{t_j}| = k$이다. (iii) $N J_b$의 $(i, j)$ 성분은 $\sum_{m=1}^{b} N_{i,m}$이고 (가)에 의해 $|T_{x_i}| = r$이다.

**(4)의 증명.** $|X| = v$이다. 모든 $j$에서 $J_v N$의 $(1, j)$ 성분은 $|B_{t_j}|$이므로 $|B_{t_j}| = k$이다. $i \ne l$이면 $aI_v + \lambda J_v$의 $(i, l)$ 성분이 $\lambda$이므로, (1)에 의해 $x_i$와 $x_l$을 모두 담은 $B_t$의 첨수는 $\lambda$개이다. 따라서 $2$-$(v, k, \lambda)$ 설계이다. $(1, 1)$ 성분을 견주면 $a + \lambda = |T_{x_1}| = r$이다.

**(5)의 증명.** $U \in M_{v \times 1}(\mathbb{Q})$를 $(i, 1)$ 성분이 $u_i$인 행렬이라 하고 $s = \sum_{i=1}^{v} u_i$로 두자. $N^T U$의 $(j, 1)$ 성분은 $(N^T u)_j$이므로 $(N^T U)^T (N^T U)$의 하나뿐인 성분은 $\sum_{j=1}^{b} (N^T u)_j^2$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4), (5)와 이 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
&(N^T U)^T (N^T U) = U^T (NN^T) U \\
&\quad = (r - \lambda) U^T U + \lambda U^T J_v U
\end{aligned}
$$
이다. $U^T U$의 성분은 $\sum_{i=1}^{v} u_i^2$이다. $J_v U$의 성분은 모두 $s$이므로 $U^T J_v U$의 성분은 $\sum_{i=1}^{v} u_i s = s^2$이다.

**(6)의 증명.** $x'_i$는 $x_1, \dots, x_v$ 가운데 꼭 하나와 같으므로 $x'_i = x_{\sigma(i)}$인 $\sigma(i)$가 하나로 정해지고, 두 순서가 모두 $X$의 원소를 겹치지 않게 모두 늘어놓은 것이므로 $\sigma$는 전단사이다. $\pi$도 같다. $N'_{i,j} = 1$인 것은 정확히 $x_{\sigma(i)} \in B_{t_{\pi(j)}}$일 때, 곧 $N_{\sigma(i), \pi(j)} = 1$일 때이다.

마지막 문장은 두 정의가 같은 조건 $x_i \in L_j$로 성분을 정한다는 것이다. 유한 사영평면의 (3)에 의해 직선의 개수가 $v$이므로 행렬의 크기도 같다.
:::

## 예시와 반례

:::example[네 점에서 고른 두 점짜리 블록]
$X = \{1, 2, 3, 4\}$이고 블록이 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$인 $2$-$(4, 2, 1)$ 설계를 봅시다. 이 순서로 늘어놓은 결합행렬은 다음과 같습니다.

$$
N = \begin{pmatrix}
1 & 1 & 1 & 0 & 0 & 0 \\
1 & 0 & 0 & 1 & 1 & 0 \\
0 & 1 & 0 & 1 & 0 & 1 \\
0 & 0 & 1 & 0 & 1 & 1
\end{pmatrix}
$$

행마다 $1$이 세 개이고 열마다 $1$이 두 개이며, 서로 다른 두 행이 함께 $1$인 열은 하나입니다. $r = 3$이므로 (3)의 (i)은 다음과 같습니다.

$$
NN^T = \begin{pmatrix}
3 & 1 & 1 & 1 \\
1 & 3 & 1 & 1 \\
1 & 1 & 3 & 1 \\
1 & 1 & 1 & 3
\end{pmatrix} = 2I_4 + J_4
$$

$N^T N$은 다릅니다. $\{1, 2\}$와 $\{1, 3\}$은 점 하나를 함께 담고 $\{1, 2\}$와 $\{3, 4\}$는 함께 담은 점이 없으므로, 대각성분이 아닌 성분에 $1$과 $0$이 섞여 있습니다.
:::

:::counterexample[열의 합을 가정하지 않으면]
$X = \{1, 2, 3\}$이고 블록이 $\{1, 2, 3\}$, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이라 합시다. 결합행렬은 다음과 같습니다.

$$
N = \begin{pmatrix}
1 & 1 & 1 & 0 \\
1 & 1 & 0 & 1 \\
1 & 0 & 1 & 1
\end{pmatrix}
$$

점마다 블록 세 개에 들고 서로 다른 두 점은 블록 두 개에 함께 들므로 $NN^T = I_3 + 2J_3$입니다. 그러나 열의 합이 $3$, $2$, $2$, $2$여서 블록의 크기가 일정하지 않고, 블록 설계가 아닙니다. (4)에서 $J_v N = k J_{v \times b}$를 뺄 수 없습니다.
:::

## 확인 질문

:::check[$2$-$(6, 3, 2)$ 설계의 $NN^T$은 무엇입니까?]
[[block-design|블록 설계]]의 (1)에 의해 $2r = 2 \cdot 5$이므로 $r = 5$이고, $NN^T = 3I_6 + 2J_6$입니다. 곧 대각성분은 $5$이고 나머지 성분은 $2$입니다.
:::

:::check[$N$의 열을 섞어도 $NN^T$이 그대로인 까닭은 무엇입니까?]
$(NN^T)_{i,l}$은 두 점을 모두 담은 블록의 개수이고, 블록을 어떤 순서로 늘어놓든 이 개수는 같기 때문입니다. 행을 섞으면 $NN^T$의 행과 열이 같은 방법으로 섞입니다. 설계에서는 $NN^T = (r - \lambda)I_v + \lambda J_v$의 대각성분이 모두 같고 나머지 성분도 모두 같으므로 그래도 같은 행렬입니다.
:::
