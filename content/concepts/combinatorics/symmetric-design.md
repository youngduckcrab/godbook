---
title: 대칭 설계
title_en: Symmetric Design
aliases: [대칭 블록 설계, 대칭 2-설계, 쌍대 설계, symmetric design, symmetric block design, square design, dual design]
kind: definition
field: combinatorics
msc: ["05B05", "05B20"]
level: undergrad
summary: 블록의 개수가 점의 개수와 같은 블록 설계가 대칭 설계이다. 이때 서로 다른 두 블록은 언제나 점을 λ개 함께 담고, 점과 블록의 역할을 바꾼 것도 매개변수가 같은 대칭 설계이다.
proof: full
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, rational-numbers-field, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, rank-of-transpose-over-a-field, finite-projective-plane, block-design, design-incidence-matrix, fisher-inequality, complementary-design]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, p.6. 1.3.1절의 Theorem 1.3 뒤의 말, p.11"
    checked: original
    note: "점과 블록의 개수가 같은 2-design 을 square design 이라 하고, 관습으로 symmetric design 이라 부르지만 이 말이 설계에 대칭성이 있다는 뜻은 아니라고 적는다. p.11 은 v = b 이면 r = k 라고 적는다. (1)의 일부이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절, Proposition 18.8 과 그 뒤의 말, p.196; 20.2절, p.214; 20.5절 Problems, 164, 165, p.223"
    checked: original
    note: "Proposition 18.8 이 (5)이다. 출처는 결합행렬의 1 과 0 을 두 수 a, b 로 바꾸어 직교행렬을 만들고 그 전치도 직교행렬이라는 것으로 증명한다. 이 항목은 a, b 를 쓰지 않고 유리수 행렬 N 의 역행렬로 NᵀN 을 구한다. 문제 165 는 블록을 행으로 한 행렬로 (5)를 다시 묻고, 문제 164 는 강한 정칙 그래프의 인접행렬에서 대칭 설계를 얻으라고 묻는다. p.214 는 이웃한 두 꼭짓점과 이웃하지 않은 두 꼭짓점의 공통 이웃 수가 같은 강한 정칙 그래프에서 그 답을 적는다. 블록의 개수가 점의 개수와 같은 2-설계를 symmetric 이라 부른다."
  - ref: afp-design-theory
    loc: "locale symmetric_bibd, BIBD.thy:459; rep_value_sym, BIBD.thy:463; symmetric_condition_2, BIBD.thy:466; symmetric_bibdII, BIBD.thy:506; sym_block_intersections_index, BIBD.thy:805; sym_block_mult_one, BIBD.thy:823; general_fishers_inequality, Fishers_Inequality.thy:230. dual_blocks, Dual_Systems.thy:20; dual_incidence_mat_eq_trans, Dual_Systems.thy:97"
    checked: original
    note: "블록의 개수가 점의 개수와 같은 것으로 정한다. rep_value_sym 은 (1)의 (가)에서 (나)를 얻는 것이다. symmetric_condition_2 와 symmetric_bibdII 가 (1)의 (가)와 (다)가 같다는 것이고, sym_block_intersections_index 가 (4)이다. 출처는 한 블록과 나머지 블록의 교집합의 크기의 합과 제곱의 합을 세어 증명하고, 이 항목은 행렬로 증명한다. sym_block_mult_one 은 블록이 되풀이되지 않는다는 것이다. general_fishers_inequality 는 교집합의 크기가 일정한 서로 다른 블록의 모임에서 b ≤ v 라는 것이고, (7)의 증명은 이 부등식을 2-설계에서 유리수 행렬로 보인 뒤 피셔 부등식과 합친다. dual_incidence_mat_eq_trans 는 점과 블록을 맞바꾼 것의 결합행렬이 전치라는 것으로 (5)의 마지막 부분이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, Theorem 2.1.2 와 그 앞의 정의, p.33"
    checked: original
    note: "v = b 인 2-설계를 symmetric 이라 부르고, Theorem 2.1.2 는 그 결합행렬이 전치와 교환된다는 것을 다른 책을 인용해 증명 없이 적는다. (3)의 NNᵀ = NᵀN 이다. 정리에 인쇄된 식의 오른쪽은 (k − λ)I + J 로 λ 가 빠져 있고, p.34 에서 쓰는 식은 (k − λ)I + λJ 로 이 항목과 같다."
  - ref: nica-spectral-graph-theory
    loc: "design graph 의 정의와 매개변수의 식, p. 22"
    checked: original
    note: "색이 같은 두 꼭짓점의 공통 이웃의 수가 언제나 같은 정칙 이분그래프를 design graph 라 부른다. 점과 블록을 꼭짓점으로 하면 대칭 설계에서 (4)와 (5)가 말하는 성질이다. c(m − 1) = d(d − 1)이 (1)의 (다)이고, 길이가 2 인 길을 두 가지로 세어 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$2$-$(v, k, \lambda)$ 설계, 블록의 개수 $b = |T|$, 한 점을 담은 블록의 개수 $r$, $T_x = \{t \in T : x \in B_t\}$는 [[block-design|블록 설계]]의 것이다. $N$은 점과 첨수를 어떤 순서로 늘어놓은 [[design-incidence-matrix|점과 블록의 결합행렬]]이고, $J_v$는 모든 성분이 $1$인 $v \times v$ 행렬이다. 행렬은 모두 유리수체 $\mathbb{Q}$ 위에서 생각하고, $N^T$의 위첨자는 전치를 나타낸다.

**대칭 설계.** $2$-$(v, k, \lambda)$ 설계 $(X, (B_t)_{t \in T})$가 $b = v$를 만족할 때 **대칭 설계**(symmetric design) 또는 **대칭 $2$-$(v, k, \lambda)$ 설계**라 한다. 결합행렬이 [[matrix-product-over-a-ring|전치]]와 같다는 뜻은 아니다.

1. (같은 조건) $2$-$(v, k, \lambda)$ 설계에 대하여 다음 세 조건은 서로 같다.
   - (가) $b = v$이다.
   - (나) $r = k$이다.
   - (다) $\lambda(v - 1) = k(k - 1)$이다.

다음 (2)–(5)에서 $(X, (B_t)_{t \in T})$는 대칭 $2$-$(v, k, \lambda)$ 설계이고 $n = k - \lambda$이다.

2. (수 $n$) $n \ge 1$이고 $k^2 = n + \lambda v$이며 $\lambda(v - 2k + \lambda) = n(n - 1)$이다. 특히 $v - 2k + \lambda \ge 0$이다. $n = 1$인 것은 정확히 $v = 2k - \lambda$일 때이고, 정확히 $k = v - 1$일 때이다. 이때 $\lambda = v - 2$이다.
3. (결합행렬) $N$은 $v \times v$ 행렬이고 가역이며
   $$
   \begin{aligned}
   NN^T &= N^T N = nI_v + \lambda J_v, \\
   J_v N &= N J_v = k J_v
   \end{aligned}
   $$
   이다.
4. (두 블록) $t, t' \in T$이고 $t \ne t'$이면 $|B_t \cap B_{t'}| = \lambda$이다. 특히 블록이 서로 다르다.
5. (쌍대) $(T, (T_x)_{x \in X})$도 대칭 $2$-$(v, k, \lambda)$ 설계이다. 이것을 처음 설계의 **쌍대 설계**(dual design)라 한다. 같은 순서에 대한 쌍대 설계의 결합행렬은 $N^T$이고, 쌍대 설계의 쌍대 설계는 처음 설계이다.
6. (블록끼리의 조건으로 판정하기) $v$, $k$, $\lambda$가 $v > k > \lambda \ge 1$인 정수라 하자.
   - (i) $X$와 $T$가 $|X| = |T| = v$인 유한집합이고 $(B_t)_{t \in T}$가 $X$의 부분집합의 족이라 하자. 모든 $t \in T$에서 $|B_t| = k$이고 서로 다른 모든 $t, t' \in T$에서 $|B_t \cap B_{t'}| = \lambda$이면, $(X, (B_t)_{t \in T})$는 대칭 $2$-$(v, k, \lambda)$ 설계이다.
   - (ii) $A \in M_{v \times v}(\mathbb{Q})$의 성분이 모두 $0$이거나 $1$이라 하자. $AA^T = (k - \lambda)I_v + \lambda J_v$이거나 $A^T A = (k - \lambda)I_v + \lambda J_v$이면, $A$는 어떤 대칭 $2$-$(v, k, \lambda)$ 설계의 결합행렬이다.
7. (교집합의 크기가 일정한 설계) $(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계이고, 어떤 정수 $\mu$가 있어 서로 다른 모든 $t, t' \in T$에서 $|B_t \cap B_{t'}| = \mu$이면, 이 설계는 대칭 설계이고 $\mu = \lambda$이다.
8. (여설계) $(X, (B_t)_{t \in T})$가 대칭 $2$-$(v, k, \lambda)$ 설계이고 $k - \lambda \ge 2$이면 [[complementary-design|여설계]]가 있고, 그것은 대칭 $2$-$(v, v - k, v - 2k + \lambda)$ 설계이다. $(v - k) - (v - 2k + \lambda) = k - \lambda$이다.
9. ($\lambda = 1$인 경우) $m \ge 2$가 정수이면, 위수 $m$인 [[finite-projective-plane|유한 사영평면]]은 대칭 $2$-$(m^2 + m + 1, m + 1, 1)$ 설계이다. 거꾸로 $(X, (B_t)_{t \in T})$가 대칭 $2$-$(v, k, 1)$ 설계이고 $k \ge 3$이면 $(X, \{B_t : t \in T\})$는 위수 $k - 1$인 유한 사영평면이다.
:::

:::english
Here $b = |T|$ is the number of blocks, $r$ is the number of blocks containing a point, and $T_x = \{t \in T : x \in B_t\}$. $N$ is the incidence matrix of points and blocks with respect to some orderings, and $J_v$ is the $v \times v$ matrix all of whose entries are $1$. All matrices are over $\mathbb{Q}$, and the superscript in $N^T$ denotes the transpose.

**Symmetric design.** A $2$-$(v, k, \lambda)$ design $(X, (B_t)_{t \in T})$ is called a **symmetric design** or a **symmetric $2$-$(v, k, \lambda)$ design** if $b = v$. This does not mean that the incidence matrix equals its transpose.

1. (Equivalent conditions) For a $2$-$(v, k, \lambda)$ design the following three conditions are equivalent.
   - (a) $b = v$.
   - (b) $r = k$.
   - (c) $\lambda(v - 1) = k(k - 1)$.

In (2)–(5), $(X, (B_t)_{t \in T})$ is a symmetric $2$-$(v, k, \lambda)$ design and $n = k - \lambda$.

2. (The number $n$) $n \ge 1$, $k^2 = n + \lambda v$ and $\lambda(v - 2k + \lambda) = n(n - 1)$. In particular $v - 2k + \lambda \ge 0$. We have $n = 1$ if and only if $v = 2k - \lambda$, and if and only if $k = v - 1$. In that case $\lambda = v - 2$.
3. (Incidence matrix) $N$ is an invertible $v \times v$ matrix, $NN^T = N^T N = nI_v + \lambda J_v$ and $J_v N = N J_v = k J_v$.
4. (Two blocks) If $t, t' \in T$ and $t \ne t'$, then $|B_t \cap B_{t'}| = \lambda$. In particular the blocks are distinct.
5. (Duality) $(T, (T_x)_{x \in X})$ is also a symmetric $2$-$(v, k, \lambda)$ design. It is called the **dual design** of the original design. Its incidence matrix with respect to the same orderings is $N^T$, and the dual design of the dual design is the original design.
6. (Criterion in terms of blocks) Let $v$, $k$, $\lambda$ be integers with $v > k > \lambda \ge 1$.
   - (i) Let $X$ and $T$ be finite sets with $|X| = |T| = v$ and let $(B_t)_{t \in T}$ be a family of subsets of $X$. If $|B_t| = k$ for every $t \in T$ and $|B_t \cap B_{t'}| = \lambda$ for all distinct $t, t' \in T$, then $(X, (B_t)_{t \in T})$ is a symmetric $2$-$(v, k, \lambda)$ design.
   - (ii) Let every entry of $A \in M_{v \times v}(\mathbb{Q})$ be $0$ or $1$. If $AA^T = (k - \lambda)I_v + \lambda J_v$ or $A^T A = (k - \lambda)I_v + \lambda J_v$, then $A$ is the incidence matrix of some symmetric $2$-$(v, k, \lambda)$ design.
7. (Designs with constant intersections) If $(X, (B_t)_{t \in T})$ is a $2$-$(v, k, \lambda)$ design and there is an integer $\mu$ with $|B_t \cap B_{t'}| = \mu$ for all distinct $t, t' \in T$, then the design is symmetric and $\mu = \lambda$.
8. (Complementary design) If $(X, (B_t)_{t \in T})$ is a symmetric $2$-$(v, k, \lambda)$ design and $k - \lambda \ge 2$, then it has a complementary design, which is a symmetric $2$-$(v, v - k, v - 2k + \lambda)$ design. We have $(v - k) - (v - 2k + \lambda) = k - \lambda$.
9. (The case $\lambda = 1$) If $m \ge 2$ is an integer, a finite projective plane of order $m$ is a symmetric $2$-$(m^2 + m + 1, m + 1, 1)$ design. Conversely, if $(X, (B_t)_{t \in T})$ is a symmetric $2$-$(v, k, 1)$ design and $k \ge 3$, then $(X, \{B_t : t \in T\})$ is a finite projective plane of order $k - 1$.
:::

## 직관

위원 몇 명이 위원회 몇 개를 꾸린다고 합시다. 위원회마다 사람 수가 두 명 이상으로 같고, 어느 두 사람이든 함께 속한 위원회의 수가 같습니다. 위원이 점이고 위원회가 블록입니다. 이때 "어느 두 위원회든 함께 속한 사람의 수가 같다"도 성립할까요? 두 사람에 관한 조건과 두 위원회에 관한 조건은 서로 다른 말이고, 보통은 앞의 것에서 뒤의 것이 나오지 않습니다. 그런데 위원회의 수가 위원의 수와 같기만 하면 (4)에 의해 나옵니다. 피셔 부등식 $b \ge v$에서 등호가 성립하는 경우입니다.

까닭은 행렬에 있습니다. $NN^T$은 두 점을 비교하고 $N^T N$은 두 블록을 비교합니다. $N$이 가역인 정사각행렬이면 $N^T N = N^{-1}(NN^T)N$이므로 한쪽을 알면 다른 쪽도 알 수 있습니다. $NN^T$이 $I_v$와 $J_v$만으로 이루어져 있고 $N$이 $J_v$와 곱해질 때 순서를 가리지 않으므로, 두 곱은 같은 행렬이 됩니다.

그래서 점과 블록을 바꾸어 읽어도 매개변수가 같은 설계가 됩니다. "대칭"이라는 이름을 점들을 옮기는 대칭이 있다는 뜻으로 읽으면 안 됩니다.

(6)은 거꾸로 쓰는 도구입니다. 블록의 수가 점의 수와 같은 배열을 만들었을 때, 점의 쌍 대신 블록의 크기와 블록의 쌍을 살펴도 설계인 것을 알 수 있습니다. 규칙 하나로 블록을 만들면 블록의 쌍을 살피는 쪽이 쉬울 때가 많습니다.

$n = k - \lambda$는 여설계로 바꾸어도 변하지 않는 수입니다. $n = 1$이면 (2)에 의해 블록마다 점이 하나만 빠져 있습니다. 이때는 여설계가 없습니다.

## 증명

:::idea
피셔 부등식에 의해 $N$이 가역이므로 $N^T N = N^{-1}(NN^T)N$이고, $N$과 $J_v$의 곱의 순서를 바꿀 수 있다는 것에서 이것이 $NN^T$과 같다. (6)에서는 한 점을 담은 블록의 개수가 일정하다는 것을 $NN^T$의 대각성분에서 얻는다.
:::

:::hint
$N J_v = k J_v$의 양쪽의 왼쪽에 $N^{-1}$을 곱하면 $N^{-1} J_v$는 무엇입니까?
:::

:::hint
(6)의 (i)에서 $N N^T = N(N^T N)N^{-1}$을 계산하고, $(i, i)$ 성분이 $N$의 $i$번째 행의 합이라는 것을 쓰세요.
:::

:::hint
(7)에서는 $N^T N$의 성분을 적고 $Nw = 0$인 $w$를 살펴보세요. $b$와 $v$의 크기가 피셔 부등식과 반대로 비교됩니다.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓰고, 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 먼저 다음을 보이자.

(라) $p$, $q$가 자연수이고 $M \in M_{q \times p}(\mathbb{Q})$이며, $c > 0$과 $d \ge 0$인 유리수 $c$, $d$에 대하여 $M^T M = cI_p + dJ_p$이면, $Mw = 0$인 $w \in \mathbb{Q}^p$는 $0$뿐이다.

$W \in M_{p \times 1}(\mathbb{Q})$를 $(i, 1)$ 성분이 $w_i$인 행렬이라 하자. $MW$가 영행렬이므로 $W^T(M^T M)W = (MW)^T(MW)$의 하나뿐인 성분은 $0$이다. 이 성분은 $c\sum_{i=1}^{p} w_i^2 + d\bigl(\sum_{i=1}^{p} w_i\bigr)^2$이다. 두 항이 모두 $0$ 이상이고 $c > 0$이므로 $\sum_{i=1}^{p} w_i^2 = 0$이고, 모든 $w_i$는 $0$이다.

**(1)의 증명.** [[fisher-inequality|피셔 부등식]]의 (2)에 의해 (가)와 (나)가 같고, (3)에 의해 (가)와 (다)가 같다.

**(2)의 증명.** (1)에 의해 $r = k$이고 블록 설계의 (3)에 의해 $\lambda < r$이므로 $n \ge 1$이다. (1)의 (다)에서 $k^2 = k + \lambda v - \lambda = n + \lambda v$이다. 따라서
$$
\begin{aligned}
&\lambda(v - 2k + \lambda) = k^2 - n - 2k\lambda + \lambda^2 \\
&\quad = (k - \lambda)^2 - n = n(n - 1)
\end{aligned}
$$
이다. $\lambda > 0$이고 $n(n - 1) \ge 0$이므로 $v - 2k + \lambda \ge 0$이고, $n \ge 1$이므로 $v - 2k + \lambda = 0$인 것은 정확히 $n = 1$일 때이다. $n = 1$이면 $\lambda = k - 1$이고 $v = 2k - \lambda = k + 1$이다. 거꾸로 $k = v - 1$이면 (다)에서 $\lambda(v - 1) = (v - 1)(v - 2)$이고 $\lambda = v - 2$이므로 $n = 1$이다.

**(3)의 증명.** $b = v$이므로 $N$은 $v \times v$ 행렬이고, 피셔 부등식의 (2)에 의해 가역이다. [[design-incidence-matrix|블록 설계의 결합행렬]]의 (3)에 $r = k$를 넣으면 $NN^T = nI_v + \lambda J_v$이고 $J_v N = N J_v = kJ_v$이다. $N J_v = kJ_v$의 왼쪽에 $N^{-1}$을 곱하면 $J_v = kN^{-1}J_v$이므로 $N^{-1}J_v = k^{-1}J_v$이다. 따라서
$$
\begin{aligned}
N^T N &= N^{-1}(NN^T)N \\
&= nI_v + \lambda N^{-1}(J_v N) \\
&= nI_v + \lambda k N^{-1} J_v \\
&= nI_v + \lambda J_v
\end{aligned}
$$
이다.

**(4)의 증명.** 블록 설계의 결합행렬의 (1)에 의해 $N^T N$의 대각성분이 아닌 성분은 서로 다른 두 첨수의 블록의 교집합의 원소의 개수이고, (3)에 의해 $\lambda$이다. $B_t = B_{t'}$이면 $|B_t \cap B_{t'}| = k > \lambda$이므로 $t = t'$이다.

**(5)의 증명.** $|T| = v$이고 모든 $x \in X$에서 $T_x \subseteq T$, $|T_x| = r = k$이다. 서로 다른 $t, t' \in T$를 모두 담은 $T_x$의 첨수 $x$는 $x \in B_t \cap B_{t'}$인 것이고, (4)에 의해 $\lambda$개이다. $v > k \ge 2$이고 $|X| = |T|$이므로 대칭 $2$-$(v, k, \lambda)$ 설계이다. 그 결합행렬의 $(j, i)$ 성분은 $t_j \in T_{x_i}$일 때, 곧 $x_i \in B_{t_j}$일 때 $1$이고 아니면 $0$이므로 $N_{i,j}$이다. $\{x \in X : t \in T_x\} = B_t$이므로 쌍대 설계의 쌍대 설계는 처음 설계이다.

**(6)의 증명.** $n = k - \lambda > 0$으로 두자. $\lambda \ge 1$이므로 $k \ge 2$이다.

(i) $N \in M_{v \times v}(\mathbb{Q})$을 이 족의 결합행렬이라 하자. 블록 설계의 결합행렬의 (1)에 의해 $N^T N = nI_v + \lambda J_v$이다. (라)에 의해 $Nw = 0$인 $w$는 $0$뿐이므로 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $N$은 가역이다. $J_v N$의 $(i, j)$ 성분은 $N$의 $j$번째 열의 합 $|B_{t_j}| = k$이므로 $J_v N = kJ_v$이고, 오른쪽에 $N^{-1}$을 곱하면 $J_v N^{-1} = k^{-1}J_v$이다. 따라서
$$
\begin{aligned}
NN^T &= N(N^T N)N^{-1} \\
&= nI_v + \lambda N J_v N^{-1} \\
&= nI_v + \lambda k^{-1} N J_v
\end{aligned}
$$
이다. $N$의 $i$번째 행의 합을 $r_i$라 하자. $NN^T$의 $(i, i)$ 성분은 $\sum_{j=1}^{v} N_{i,j}^2$이고, 성분이 $0$이거나 $1$이므로 $r_i$와 같다. $N J_v$의 $i$번째 행의 성분은 모두 $r_i$이다. 그러므로 $r_i = n + \lambda k^{-1} r_i$이고, $k$를 곱하면 $(k - \lambda) r_i = nk$이므로 $r_i = k$이다. 따라서 $N J_v = kJ_v$이고 $NN^T = nI_v + \lambda J_v$이다. 블록 설계의 결합행렬의 (4)에 의해 $2$-$(v, k, \lambda)$ 설계이고, $|T| = |X|$이므로 대칭 설계이다.

(ii) 블록 설계의 결합행렬의 (2)에 의해 $A$는 $\{1, \dots, v\}$로 첨수가 붙은 $\{1, \dots, v\}$의 부분집합의 족 $(B_j)$의 결합행렬이다. $A^T A = nI_v + \lambda J_v$이면 같은 항목의 (1)에 의해 $|B_j| = k$이고 $j \ne m$일 때 $|B_j \cap B_m| = \lambda$이므로 (i)에서 결론을 얻는다. $AA^T = nI_v + \lambda J_v$이면 $A^T$이 앞의 조건을 만족하므로 $A^T$은 대칭 $2$-$(v, k, \lambda)$ 설계의 결합행렬이고, (5)에 의해 $A = (A^T)^T$은 그 쌍대 설계의 결합행렬이다.

**(7)의 증명.** 블록 설계의 (3)에 의해 $b > r > 0$이다. $t \ne t'$인 두 첨수가 있으므로 $0 \le \mu \le k$이다. $\mu = k$이면 $|B_t \cap B_{t'}| = |B_t| = |B_{t'}|$이므로 모든 블록이 같은 집합이고, 그 집합의 점은 블록 $b$개에 모두 들어 $r = b$가 되므로 모순이다. 따라서 $k - \mu > 0$이고, 블록 설계의 결합행렬의 (1)에 의해 $N^T N = (k - \mu)I_b + \mu J_b$이다. (라)에 의해 $Nw = 0$인 $w \in \mathbb{Q}^b$는 $0$뿐이고, [[rank-of-transpose-over-a-field|전치행렬의 계수]]의 (3)을 $N \in M_{v \times b}(\mathbb{Q})$에 쓰면 $b \le v$이다. 피셔 부등식의 (2)에 의해 $b \ge v$이므로 $b = v$이다. (4)에 의해 $\mu = \lambda$이다.

**(8)의 증명.** (2)에 의해 $v - k = (k - \lambda) + (v - 2k + \lambda) \ge k - \lambda \ge 2$이다. 여설계의 (3)에 의해 여설계는 블록이 $b = v$개인 $2$-$(v, v - k, b - 2r + \lambda)$ 설계이고, $b = v$, $r = k$이다.

**(9)의 증명.** 앞 문장은 블록 설계의 (8)이다. 거꾸로 $m = k - 1 \ge 2$로 두면 (1)의 (다)에 의해 $v = k(k - 1) + 1 = m^2 + m + 1$이므로 같은 (8)의 (ii)에서 결론을 얻는다.
:::

## 예시와 반례

:::example[점이 하나씩 빠진 블록]
$v \ge 3$이고 $X = \{1, \dots, v\}$라 합시다. $T = X$로 두고 $B_t = X - \{t\}$로 정하면, 서로 다른 두 점을 모두 담은 블록은 $v - 2$개이고 블록의 크기는 $v - 1$이므로 대칭 $2$-$(v, v - 1, v - 2)$ 설계입니다. 서로 다른 두 블록 $X - \{s\}$와 $X - \{t\}$도 점을 $v - 2$개 함께 담습니다. $n = 1$인 경우이고, 결합행렬은 점과 첨수를 같은 순서로 늘어놓으면 $J_v - I_v$입니다. $T_x = X - \{x\}$이므로 쌍대 설계는 처음 설계와 같습니다. $v = 3$이면 점 세 개와 두 점짜리 블록 세 개인 $2$-$(3, 2, 1)$ 설계입니다. $\lambda = 1$이지만 $k = 2$이므로 (9)의 사영평면은 아닙니다.
:::

:::counterexample[블록이 점보다 많으면 교집합의 크기가 일정하지 않다]
$X = \{\infty, 0, 1, 2, 3, 4\}$이고 블록이 다음 열 개인 $2$-$(6, 3, 2)$ 설계에서는 $b = 10 > 6 = v$입니다.

$$
\begin{aligned}
&\{\infty, 0, 1\},\ \{\infty, 1, 2\},\ \{\infty, 2, 3\}, \\
&\{\infty, 3, 4\},\ \{\infty, 4, 0\}, \\
&\{0, 1, 3\},\ \{1, 2, 4\},\ \{2, 3, 0\}, \\
&\{3, 4, 1\},\ \{4, 0, 2\}
\end{aligned}
$$

$\{\infty, 0, 1\}$과 $\{0, 1, 3\}$은 점 두 개를, $\{\infty, 0, 1\}$과 $\{1, 2, 4\}$는 점 하나를 함께 담습니다. 대칭 설계가 아니면 교집합의 크기가 하나로 일정할 수 없다는 것이 (7)입니다.
:::

:::counterexample[(6)에서 블록의 개수를 빼면]
$X = \{1, 2, 3\}$이고 블록이 $\{1, 2\}$와 $\{1, 3\}$ 두 개라 합시다. 블록의 크기는 모두 $2$이고 두 블록은 점 하나를 함께 담으므로, $|T| = v$를 뺀 (6)의 (i)의 조건을 $v = 3$, $k = 2$, $\lambda = 1$로 만족합니다. 그러나 $2$와 $3$을 함께 담은 블록이 없어 설계가 아닙니다. $\{2, 3\}$을 더해 블록이 세 개가 되면 $2$-$(3, 2, 1)$ 설계입니다.
:::

## 확인 질문

:::check[$k = 5$이고 $\lambda = 2$인 대칭 설계의 점은 몇 개입니까? 그 여설계의 매개변수는 무엇입니까?]
(1)의 (다)에서 $2(v - 1) = 20$이므로 $v = 11$입니다. $n = 3 \ge 2$이므로 (8)에 의해 여설계는 $v - k = 6$, $v - 2k + \lambda = 3$인 대칭 $2$-$(11, 6, 3)$ 설계입니다. (2)로 확인하면 $2 \cdot 3 = 3 \cdot 2$입니다.
:::

:::check[대칭 설계에서 블록 하나를 두 번 쓴 것이 나올 수 있습니까?]
없습니다. (4)에 의해 첨수가 다른 두 블록은 점을 정확히 $\lambda$개 함께 담는데, 같은 집합이면 $k$개를 함께 담습니다. $n = k - \lambda \ge 1$이므로 $k \ne \lambda$입니다.
:::
