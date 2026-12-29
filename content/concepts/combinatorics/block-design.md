---
title: 블록 설계
title_en: Block Design
aliases: [2-설계, "2-(v, k, λ) 설계", 균형 불완비 블록 설계, 블록 설계의 매개변수, block design, 2-design, balanced incomplete block design]
kind: definition
field: combinatorics
msc: ["05B05"]
level: undergrad
summary: 유한 개의 점에서 크기가 같은 블록을 여러 개 골라, 서로 다른 두 점을 함께 담은 블록의 개수가 언제나 λ이게 한 것이 2-(v, k, λ) 설계이다. 한 점을 담은 블록의 개수 r와 블록의 개수 b는 r(k − 1) = λ(v − 1)과 bk = vr로 정해진다.
proof: full
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, number-of-functions, double-counting, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, integers-modulo-n, finite-projective-plane]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, Definition 1.1, 1.2, p.5; p.6; Example 1.3, p.8; Lemma 1.1, p.10; Lemma 1.2, 1.3, p.11. 1.7절 Exercises 의 (8)의 풀이, p.26"
    checked: original
    note: "Definition 1.2 는 t-(v, k, λ) design 을 점의 k-부분집합의 집합으로 정하고 되풀이되는 블록을 허용하지 않는다. t = 2 이고 k < v 인 것이 이 항목에서 블록이 서로 다른 경우이다. 이 항목은 블록을 첨수가 붙은 족으로 두고, 집합으로 준 것과의 관계를 (7)에 적는다. Lemma 1.2 의 (a)와 (c)가 (1), (2)의 등식이고, 두 가지로 세기로 얻는다는 말만 Lemma 1.1 앞에 있다. (2)의 둘째 등식은 Lemma 1.2 의 (b)에 t = 2 를 넣은 것이다. (3)의 k < v 이면 λ < r 라는 것은 1.7절 Exercises 의 (8)의 풀이(p.26)가 r = λ 이면 v = k 라는 꼴로 쓴다. (8)에 해당하는 사영평면의 매개변수는 Definition 1.1 과 Example 1.3(p.8)에 있다."
  - ref: afp-design-theory
    loc: "locale bibd, BIBD.thy:14; r_constant, BIBD.thy:103; necessary_condition_two, BIBD.thy:171; index_lt_replication, BIBD.thy:199; block_num_gt_rep, BIBD.thy:216; multiple_bibd, BIBD.thy:297. locale incomplete_design, Block_Designs.thy:113; index_1_imp_mult_1, Block_Designs.thy:196"
    checked: original
    note: "블록의 모임을 중복집합으로 두므로 되풀이되는 블록을 허용하고, k < v 를 가정한다. 이 항목의 조건과 같은 범위이다. r_constant 와 necessary_condition_two 가 (1), (2)의 등식, index_lt_replication 이 (3)의 λ < r, block_num_gt_rep 이 (3)의 r < b, index_1_imp_mult_1 이 (5)에서 블록이 서로 다르다는 부분에 해당한다. multiple_bibd 는 모든 블록을 n번씩 되풀이하면 지표가 n배인 설계가 된다는 것이고, 예시 '되풀이되는 블록'과 같은 발상이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절, p.189; Proposition 18.6, p.192; 18.3절, p.195"
    checked: original
    note: "p.189 는 블록을 k-부분집합의 collection 이라 하고 되풀이에 관하여 말하지 않는다. Proposition 18.6 의 증명은 블록과 t-부분집합 사이의 이분그래프의 변을 두 가지로 세는 것이고, 이 항목의 (1), (2)와 같은 셈이다. p.195 는 사영평면이 S(2, k + 1, k² + k + 1)이라고 적는다. (8)에 해당한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, Definition 2.1.1, p.30; 사영평면의 매개변수와 Lemma 2.1.1, p.31; Lemma 2.1.2 와 그 뒤의 두 식, p.32"
    checked: original
    note: "점과 블록과 결합관계로 정하므로 점의 집합이 같은 블록이 둘 있어도 된다. k ∈ {v − 1, v}이거나 k ≤ 1 인 것은 trivial 이라 부른다. p.32 의 bk = rv 와 λ(v − 1) = r(k − 1)이 (2)의 첫째 등식과 (1)이다. 고른 점을 담은 t-부분집합과 블록의 쌍을 두 가지로 세어 증명한다. p.31 은 위수 n 인 사영평면이 2-(n² + n + 1, n + 1, 1) 설계를 준다고 적는다. (8)의 한 방향이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(X)$는 [[set|집합]], [[subset|부분집합]], [[set-operations|집합 연산]], [[power-set|멱집합]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**블록 설계.** $v$, $k$, $\lambda$가 $v > k \ge 2$이고 $\lambda \ge 1$인 정수라 하자. $X$와 $T$가 유한집합이고 $B : T \to \mathscr{P}(X)$가 [[function|함수]]라 하자. $t \in T$에서의 값을 $B_t$로 쓰고 이 함수를 $(B_t)_{t \in T}$로도 써서, $T$로 첨수가 붙은 $X$의 부분집합의 **족**이라 한다. 쌍 $(X, (B_t)_{t \in T})$가 다음 세 조건을 만족할 때 **$2$-$(v, k, \lambda)$ 설계** 또는 **블록 설계**(block design)라 한다.

- (i) $|X| = v$이다.
- (ii) 모든 $t \in T$에서 $|B_t| = k$이다.
- (iii) 서로 다른 $x, y \in X$마다, $x \in B_t$이고 $y \in B_t$인 $t \in T$가 정확히 $\lambda$개 있다.

$X$의 원소를 **점**, $B_t$를 **블록**이라 한다. $t \ne t'$이면서 $B_t = B_{t'}$이어도 된다. 이때 같은 블록이 **되풀이된다**고 하고, 블록의 개수는 첨수로 센다. $t \ne t'$이면 언제나 $B_t \ne B_{t'}$일 때, 곧 $B$가 단사일 때 **블록이 서로 다르다**고 한다. $b = |T|$로 두고, $x \in X$에 대하여 $T_x = \{t \in T : x \in B_t\}$로 쓴다.

$(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계라 하자. 다음이 성립한다.

1. (한 점을 담은 블록) $|T_x|$는 모든 $x \in X$에서 같은 수이다. 이 수를 $r$로 쓰면 $r(k - 1) = \lambda(v - 1)$이다.
2. (블록의 개수) $bk = vr$이고 $bk(k - 1) = \lambda v(v - 1)$이다.
3. (크기의 비교) $1 \le \lambda < r < b$이다. 특히 $T$는 공집합이 아니다.
4. (매개변수) $v'$, $k'$, $\lambda'$에 대하여 $(X, (B_t)_{t \in T})$가 $2$-$(v', k', \lambda')$ 설계이기도 하면 $v' = v$, $k' = k$, $\lambda' = \lambda$이다.
5. ($\lambda = 1$인 경우) $\lambda = 1$이고 $t \ne t'$이면 $|B_t \cap B_{t'}| \le 1$이다. 특히 블록이 서로 다르다.

다음은 $v > k \ge 2$, $\lambda \ge 1$인 정수 $v$, $k$, $\lambda$에 대하여 성립한다.

6. (이름 바꾸기) $X$, $X'$, $T$, $T'$이 유한집합이고 $(B_t)_{t \in T}$가 $X$의 부분집합의 족이며, $\varphi : X \to X'$과 $\tau : T \to T'$이 [[injective-surjective-bijective|전단사]]라 하자. $X'$의 부분집합의 족 $(B'_{s})_{s \in T'}$이 모든 $t \in T$에서 $B'_{\tau(t)} = \varphi(B_t)$이면, 한쪽이 $2$-$(v, k, \lambda)$ 설계인 것은 정확히 다른 쪽이 $2$-$(v, k, \lambda)$ 설계일 때이다.
7. (블록의 집합) $X$가 유한집합이고 $\mathcal{L} \subseteq \mathscr{P}(X)$이면 $\mathcal{L}$은 유한집합이다. $T = \mathcal{L}$이고 $L \in \mathcal{L}$에서의 값이 $L$ 자신인 족 $(L)_{L \in \mathcal{L}}$을 잡아, $(X, (L)_{L \in \mathcal{L}})$이 $2$-$(v, k, \lambda)$ 설계일 때 $(X, \mathcal{L})$이 $2$-$(v, k, \lambda)$ 설계라고 한다. 이것은 $|X| = v$이고, 모든 $L \in \mathcal{L}$에서 $|L| = k$이며, 서로 다른 $x, y \in X$마다 둘을 모두 담은 $L \in \mathcal{L}$이 정확히 $\lambda$개라는 것과 같다. 유한집합 $T$로 첨수가 붙은 족 $(B_t)_{t \in T}$의 블록이 서로 다르면, $(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계인 것은 정확히 $(X, \{B_t : t \in T\})$가 $2$-$(v, k, \lambda)$ 설계일 때이다.
8. (유한 사영평면) $n \ge 2$가 정수이고 $X$가 유한집합이라 하자.
   - (i) $\mathcal{L} \subseteq \mathscr{P}(X)$일 때, $(X, \mathcal{L})$이 [[finite-projective-plane|위수 n인 유한 사영평면]]인 것은 정확히 $(X, \mathcal{L})$이 $2$-$(n^2 + n + 1, n + 1, 1)$ 설계일 때이다.
   - (ii) $(X, (B_t)_{t \in T})$가 $2$-$(n^2 + n + 1, n + 1, 1)$ 설계이면, 블록이 서로 다르고 $(X, \{B_t : t \in T\})$는 위수 $n$인 유한 사영평면이며 $r = k = n + 1$, $b = v = n^2 + n + 1$이다.
:::

:::english
**Block design.** Let $v$, $k$, $\lambda$ be integers with $v > k \ge 2$ and $\lambda \ge 1$. Let $X$ and $T$ be finite sets and let $B : T \to \mathscr{P}(X)$ be a function. We write $B_t$ for the value at $t \in T$, write the function also as $(B_t)_{t \in T}$, and call it a **family** of subsets of $X$ indexed by $T$. The pair $(X, (B_t)_{t \in T})$ is called a **$2$-$(v, k, \lambda)$ design** or a **block design** if the following three conditions hold.

- (i) $|X| = v$.
- (ii) $|B_t| = k$ for every $t \in T$.
- (iii) For any distinct $x, y \in X$ there are exactly $\lambda$ indices $t \in T$ with $x \in B_t$ and $y \in B_t$.

The elements of $X$ are called **points** and the sets $B_t$ are called **blocks**. It is allowed that $B_t = B_{t'}$ with $t \ne t'$. In that case we say that the block is **repeated**, and blocks are counted by their indices. We say that the **blocks are distinct** if $B_t \ne B_{t'}$ whenever $t \ne t'$, that is, if $B$ is injective. We put $b = |T|$ and write $T_x = \{t \in T : x \in B_t\}$ for $x \in X$.

Let $(X, (B_t)_{t \in T})$ be a $2$-$(v, k, \lambda)$ design. The following hold.

1. (Blocks containing a point) $|T_x|$ is the same number for all $x \in X$. If this number is written $r$, then $r(k - 1) = \lambda(v - 1)$.
2. (Number of blocks) $bk = vr$ and $bk(k - 1) = \lambda v(v - 1)$.
3. (Comparison) $1 \le \lambda < r < b$. In particular $T$ is not empty.
4. (Parameters) If $(X, (B_t)_{t \in T})$ is also a $2$-$(v', k', \lambda')$ design, then $v' = v$, $k' = k$ and $\lambda' = \lambda$.
5. (The case $\lambda = 1$) If $\lambda = 1$ and $t \ne t'$, then $|B_t \cap B_{t'}| \le 1$. In particular the blocks are distinct.

The following hold for integers $v$, $k$, $\lambda$ with $v > k \ge 2$ and $\lambda \ge 1$.

6. (Renaming) Let $X$, $X'$, $T$, $T'$ be finite sets, let $(B_t)_{t \in T}$ be a family of subsets of $X$, and let $\varphi : X \to X'$ and $\tau : T \to T'$ be bijections. If a family $(B'_{s})_{s \in T'}$ of subsets of $X'$ satisfies $B'_{\tau(t)} = \varphi(B_t)$ for every $t \in T$, then one of the two is a $2$-$(v, k, \lambda)$ design if and only if the other is.
7. (Sets of blocks) If $X$ is a finite set and $\mathcal{L} \subseteq \mathscr{P}(X)$, then $\mathcal{L}$ is finite. Taking $T = \mathcal{L}$ and the family $(L)_{L \in \mathcal{L}}$ whose value at $L \in \mathcal{L}$ is $L$ itself, we say that $(X, \mathcal{L})$ is a $2$-$(v, k, \lambda)$ design if $(X, (L)_{L \in \mathcal{L}})$ is one. This means that $|X| = v$, that $|L| = k$ for every $L \in \mathcal{L}$, and that for any distinct $x, y \in X$ exactly $\lambda$ elements $L \in \mathcal{L}$ contain both. If a family $(B_t)_{t \in T}$ indexed by a finite set $T$ has distinct blocks, then $(X, (B_t)_{t \in T})$ is a $2$-$(v, k, \lambda)$ design if and only if $(X, \{B_t : t \in T\})$ is one.
8. (Finite projective planes) Let $n \ge 2$ be an integer and $X$ a finite set.
   - (i) For $\mathcal{L} \subseteq \mathscr{P}(X)$, the pair $(X, \mathcal{L})$ is a finite projective plane of order $n$ if and only if $(X, \mathcal{L})$ is a $2$-$(n^2 + n + 1, n + 1, 1)$ design.
   - (ii) If $(X, (B_t)_{t \in T})$ is a $2$-$(n^2 + n + 1, n + 1, 1)$ design, then its blocks are distinct, $(X, \{B_t : t \in T\})$ is a finite projective plane of order $n$, and $r = k = n + 1$, $b = v = n^2 + n + 1$.
:::

## 직관

차 여러 종류를 맛보고 서로 비교하는 모임을 생각해 봅시다. 한 사람이 모든 차를 맛보기는 어려우니 한 사람에게 몇 종류씩만 줍니다. 그래도 공평하게 비교하려면 어느 두 종류를 고르든 그 둘을 함께 맛본 사람의 수가 같아야 합니다. 차의 종류가 점이고, 한 사람이 맛본 종류의 모임이 블록이며, 두 종류를 함께 맛본 사람의 수가 $\lambda$입니다. 두 사람이 똑같은 종류를 맛보아도 되므로, 블록은 집합이 아니라 사람마다 이름표를 붙인 족으로 셉니다. 그 이름표가 첨수 $t$입니다.

조건에는 한 점이 블록 몇 개에 드는지가 적혀 있지 않습니다. (1)은 그 수가 저절로 일정하다는 것입니다. 점 $x$를 고정하고 "다른 점 하나와, 그 점과 $x$를 함께 담은 블록"의 짝을 셉니다. 다른 점마다 짝이 $\lambda$개이고, $x$를 담은 블록마다 짝이 $k - 1$개이므로 두 셈이 같아야 합니다.

(1)과 (2)는 설계가 없다는 것을 보이는 데에도 쓰입니다. $v$, $k$, $\lambda$에서 $r$와 $b$를 구했을 때 정수가 아니면 그런 설계는 없습니다. 거꾸로 $r$와 $b$가 정수라고 해서 설계가 있는 것은 아닙니다.

$k < v$를 요구하는 까닭은 점을 모두 담은 블록만으로는 배열이라 할 것이 없기 때문입니다. $k \ge 2$를 요구하는 까닭은 점이 하나뿐인 블록에는 두 점이 함께 들 수 없기 때문입니다.

## 증명

:::idea
점과 블록의 짝을 두 가지로 센다. 한 점을 고정한 셈이 (1)을, 모든 점에 대한 셈이 (2)를 준다. 크기의 비교는 두 등식에 $k < v$를 넣어 얻고, 이름을 바꾸어도 조건이 그대로라는 것에서 족과 집합의 관계가 나온다.
:::

:::hint
점 $x$를 고정하고, $y \ne x$이고 $x$와 $y$가 모두 $B_t$에 드는 쌍 $(y, t)$를 세어 보세요. $y$마다 몇 개이고 $t$마다 몇 개입니까?
:::

:::hint
$r(k - 1) = \lambda(v - 1)$에서 $v - 1$을 $k - 1$로 바꾸면 오른쪽이 어떻게 됩니까? 여기서 $\lambda$와 $r$의 크기를 비교할 수 있습니다.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. $T$가 유한집합이므로 그 부분집합 $T_x$는 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다.

**(1)의 증명.** $x \in X$라 하고
$$
\begin{aligned}
R = \{(y, t) \in {}& (X - \{x\}) \times T_x \\
&: y \in B_t\}
\end{aligned}
$$
라 하자. $y \in X - \{x\}$이면 $(y, t) \in R$인 $t$는 $x$와 $y$를 모두 담은 블록의 첨수이고, (iii)에 의해 $\lambda$개이다. $t \in T_x$이면 $(y, t) \in R$인 $y$는 $B_t - \{x\}$의 원소이고, $x \in B_t$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $k - 1$개이다. 같은 까닭으로 $|X - \{x\}| = v - 1$이다. [[double-counting|두 가지로 세기]]의 (5)에 의해
$$
(v - 1)\lambda = |T_x|(k - 1)
$$
이다. $k - 1 \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]의 2에 의해 이 등식을 만족하는 정수 $|T_x|$는 하나뿐이다. 따라서 $|T_x|$는 $x$에 따라 달라지지 않는다. $v > 0$이어서 점이 있으므로 $r$가 정해진다.

**(2)의 증명.** $\{(x, t) \in X \times T : x \in B_t\}$에서 점 $x$마다 $t$가 $|T_x| = r$개, 첨수 $t$마다 $x$가 $|B_t| = k$개 있다. 두 가지로 세기의 (5)에 의해 $vr = bk$이다. 양쪽에 $k - 1$을 곱하고 (1)을 쓰면 $bk(k - 1) = vr(k - 1) = \lambda v(v - 1)$이다.

**(3)의 증명.** $v > k$이고 $\lambda \ge 1$이므로 $r(k - 1) = \lambda(v - 1) > \lambda(k - 1)$이고, $k - 1 > 0$이므로 $r > \lambda$이다. 특히 $r > 0$이므로 $bk = vr > kr$이고, $k > 0$이므로 $b > r$이다. $b > 0$이므로 $T \ne \emptyset$이다.

**(4)의 증명.** $v' = |X| = v$이다. (3)에 의해 $t \in T$가 있고 $k' = |B_t| = k$이다. $v \ge 3$이므로 서로 다른 두 점이 있고, 그 두 점을 모두 담은 블록의 첨수의 개수가 $\lambda'$이면서 $\lambda$이다.

**(5)의 증명.** $B_t \cap B_{t'}$에 서로 다른 두 점이 있으면 그 두 점을 모두 담은 블록의 첨수가 $t$, $t'$으로 둘 이상이어서 $\lambda = 1$에 어긋난다. 따라서 $|B_t \cap B_{t'}| \le 1$이다. $B_t = B_{t'}$이면 $|B_t \cap B_{t'}| = k \ge 2$이므로 $B_t \ne B_{t'}$이다.

**(6)의 증명.** $(B_t)_{t \in T}$가 $2$-$(v, k, \lambda)$ 설계라 하자. $|X'| = |X| = v$이다. $T'$의 원소는 모두 $\tau(t)$ 꼴이고, $\varphi$가 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|B'_{\tau(t)}| = |\varphi(B_t)| = k$이다. $X'$의 서로 다른 두 점은 $X$의 서로 다른 두 점 $x$, $y$로 $\varphi(x)$, $\varphi(y)$로 쓸 수 있다. $\varphi$가 단사이므로 $\varphi(x) \in \varphi(B_t)$인 것은 정확히 $x \in B_t$일 때이다. 따라서 $\varphi(x)$와 $\varphi(y)$를 모두 담은 블록의 첨수의 집합은 $x$와 $y$를 모두 담은 블록의 첨수의 집합을 $\tau$로 옮긴 상이고, 원소가 $\lambda$개이다. 거꾸로는 [[inverse-function|역함수]] $\varphi^{-1}$과 $\tau^{-1}$에 같은 논증을 쓴다. $\varphi$가 단사이므로 $\varphi^{-1}(B'_{\tau(t)}) = \varphi^{-1}(\varphi(B_t)) = B_t$이기 때문이다.

**(7)의 증명.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)에 의해 $\mathscr{P}(X)$는 유한집합이므로 그 부분집합 $\mathcal{L}$도 유한집합이다. 세 조건은 족 $(L)_{L \in \mathcal{L}}$에 (i)–(iii)을 쓴 것이다. $B$가 단사이고 $\mathcal{L} = \{B_t : t \in T\}$이면 $t$에 $B_t$를 대응시키는 함수 $\tau : T \to \mathcal{L}$은 전단사이다. $\varphi$를 $X$의 항등함수로 하고, 족 $(L)_{L \in \mathcal{L}}$의 $\tau(t)$에서의 값이 $B_t$라는 것을 쓰면 (6)에서 결론을 얻는다.

**(8)의 증명.** $n \ge 2$이므로 $n^2 + n + 1 > n + 1 \ge 3$이고 매개변수의 조건이 성립한다. (i) $v = n^2 + n + 1$, $k = n + 1$, $\lambda = 1$로 둔 (7)의 세 조건은 유한 사영평면의 정의의 (가), (나), (다)와 같다.

(ii) (5)에 의해 블록이 서로 다르고, (7)과 (i)에 의해 $(X, \{B_t : t \in T\})$는 위수 $n$인 유한 사영평면이다. (1)에 의해 $rn = n^2 + n = (n + 1)n$이므로 $r = n + 1 = k$이고, (2)의 $bk = vr$에서 $b = v$이다.
:::

## 예시와 반례

:::example[점 여섯 개와 세 점짜리 블록 열 개]
$\mathbb{Z}_5$는 [[integers-modulo-n|법 5의 정수]]이고 $X = \mathbb{Z}_5 \cup \{\infty\}$라 합시다. $\infty$는 $\mathbb{Z}_5$에 들지 않는 점의 이름입니다. $i \in \mathbb{Z}_5$마다 블록을 두 개씩 둡니다.

$$
\{\infty, i, i + 1\}, \qquad \{i, i + 1, i + 3\}
$$

$\mathbb{Z}_5$의 원소 $[0], \dots, [4]$를 $0, \dots, 4$로 줄여 쓰면 블록은 다음 열 개입니다.

$$
\begin{aligned}
&\{\infty, 0, 1\},\ \{\infty, 1, 2\},\ \{\infty, 2, 3\}, \\
&\{\infty, 3, 4\},\ \{\infty, 4, 0\}, \\
&\{0, 1, 3\},\ \{1, 2, 4\},\ \{2, 3, 0\}, \\
&\{3, 4, 1\},\ \{4, 0, 2\}
\end{aligned}
$$

점 $\infty$와 $i$는 첫째 꼴의 블록 두 개에 함께 듭니다. $i$와 $i + 1$은 $\{\infty, i, i + 1\}$과 $\{i, i + 1, i + 3\}$에 함께 듭니다. $i$와 $i + 2$는 둘째 꼴의 블록 가운데 $\{i - 1, i, i + 2\}$와 $\{i + 2, i + 3, i\}$에 함께 듭니다. 서로 다른 두 점은 이 세 경우 가운데 하나이므로 $2$-$(6, 3, 2)$ 설계입니다. $r = 5$이고 $b = 10$이며, $5 \cdot 2 = 2 \cdot 5$와 $10 \cdot 3 = 6 \cdot 5$로 (1), (2)와 맞습니다.
:::

:::example[되풀이되는 블록]
$X = \{1, 2, 3, 4\}$라 하고, 두 점짜리 부분집합 여섯 개를 블록으로 삼으면 $2$-$(4, 2, 1)$ 설계입니다. 같은 블록을 두 번씩 쓰면, 곧 두 점짜리 부분집합 $S$와 $e \in \{1, 2\}$의 쌍 $(S, e)$를 첨수로 하고 $B_{(S, e)} = S$로 두면, $2$-$(4, 2, 2)$ 설계입니다. 이때 $b = 12$이고 $r = 6$입니다. 블록의 집합 $\{B_t : t \in T\}$만 보면 원소가 여섯 개이고 $\lambda$가 $1$인 설계가 됩니다. 되풀이되는 블록이 있을 때는 족을 그 상의 집합으로 바꾸면 블록의 개수가 줄어듭니다. $b$는 $v$, $k$, $\lambda$로 정해지므로 같은 매개변수의 설계일 수 없습니다. 그래서 (7)은 블록이 서로 다른 족에 대해서만 말합니다.
:::

:::counterexample[한 점을 담은 블록의 개수만 일정한 경우]
$X = \{1, 2, 3, 4\}$이고 블록이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$라 합시다. 블록마다 점이 두 개이고 점마다 블록 두 개에 듭니다. $bk = 4 \cdot 2 = vr$도 성립합니다. 그러나 $1$과 $2$를 함께 담은 블록은 하나이고 $1$과 $3$을 함께 담은 블록은 없으므로 (iii)이 깨집니다. (1)은 (iii)에서 $r$가 일정하다는 것을 얻지만, 거꾸로는 성립하지 않습니다.
:::

:::counterexample[점을 모두 담은 블록 하나]
$X = \{1, 2, 3\}$이고 블록이 $X$ 하나뿐이라 합시다. 서로 다른 두 점을 함께 담은 블록은 언제나 하나이지만 $v = k = 3$이므로 이 항목의 설계가 아닙니다. 이때는 $\lambda = r = b = 1$이어서 (3)의 $\lambda < r$도 $r < b$도 성립하지 않습니다.
:::

## 확인 질문

:::check[$2$-$(10, 4, 1)$ 설계가 있습니까?]
없습니다. 있다면 (1)에 의해 $3r = 9$이므로 $r = 3$이고, (2)에 의해 $4b = 10 \cdot 3 = 30$이어야 하는데 이런 정수 $b$는 없습니다.
:::

:::check[$2$-$(v, 2, 1)$ 설계의 블록은 무엇입니까?]
서로 다른 두 점의 집합 전부이고, 저마다 한 번씩 나옵니다. $k = 2$이므로 서로 다른 $x$, $y$를 모두 담은 블록은 $\{x, y\}$입니다. $\lambda = 1$이므로 이 집합이 블록으로 정확히 한 번 나옵니다. $v \ge 3$이면 이렇게 둔 것이 실제로 설계이고, $r = v - 1$, $b = v(v - 1)/2$입니다.
:::
