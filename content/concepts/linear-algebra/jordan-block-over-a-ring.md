---
title: 환 위의 조르당 블록과 조르당 행렬
title_en: Jordan Blocks and Jordan Matrices over a Ring
aliases: [체 위의 조르당 블록, 복소 조르당 블록, 복소 조르당 행렬, 차례로 이어 붙인 열, Jordan block over a field, Jordan matrix over a commutative ring]
kind: definition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 단위원을 갖는 가환환 R 의 원소 λ 와 자연수 p 에 대하여 대각성분이 모두 λ 이고 그 바로 오른쪽 성분이 1 이며 나머지가 0 인 p × p 행렬을 조르당 블록이라 하고, 블록 여럿을 대각선을 따라 차례로 놓은 행렬을 조르당 행렬이라 한다. 길이가 다른 열 여럿을 아무 집합에서 차례로 이어 붙이는 것과 그 합과 곱, 번호의 부분집합을 순증가 함수로 늘어놓는 것을 함께 세우고, 조르당 행렬의 열과 벡터와의 곱, 대각성분의 곱, 스칼라를 뺀 것과 성분을 환 준동형으로 옮긴 것을 정리한다.
requires: [set, function, cartesian-product, matrix, finite-set, number-of-elements-is-unique, injective-surjective-bijective, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem, group, finite-product-in-a-group, ring, ring-basic-properties, ring-homomorphism, ring-examples, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, vector-space, concatenating-bases, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, jordan-block, complex-number, complex-field, complex-conjugate]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.4 An important application 의 Corollary 3.9, p.264; 9장 4절 Structure of nilpotent operators, (4.1)–(4.3), p.266; 9장 5절 Jordan decomposition theorem, Theorem 5.1 과 (5.1), p.272"
    checked: original
    note: "출처 (4.1)(p.266)은 대각성분이 모두 0 이고 대각선 바로 위의 성분이 1 인 행렬을 (1 × 1 영행렬과 함께) 멱영 연산자의 'building blocks' 로 들고, 그 행렬이 기저 v₁, …, v_p 에서의 행렬이면 Av₁ = 0, Av_{k+1} = v_k ((4.2), (4.3))라고 적는다. 이것은 이 항목의 J_p(0) 과 그 열 (2)의 (iii)을 λ = 0 에서 쓴 것과 같다. 출처 Theorem 5.1(p.272)은 대각성분이 λ 이고 대각선 바로 위가 1 인 블록 (5.1) 들로 된 블록 대각 꼴을 진술하고 '크기가 1 인 블록은 그냥 λ' 라고 적는다. 이 항목은 출처처럼 1 을 대각선 위에 둔다. 출처의 블록은 성분이 스칼라인 행렬이고, 이 항목은 같은 꼴을 단위원을 갖는 가환환 위에서 정의한다. 블록 대각 꼴은 출처처럼 블록을 늘어놓는 그림 대신 블록의 자리를 첨자 s_k 로 정해 정의한다. 출처 Corollary 3.9(p.264)는 A = D + N, D 는 대각화 가능, N 은 멱영, DN = ND 인 분해를 진술한다. (5)는 조르당 행렬에서 같은 꼴의 분해와 교환을 진술한 것이다. 열을 차례로 이어 붙이는 것((1)의 (ii), (iii))과 번호의 부분집합을 늘어놓는 것((1)의 (iv))은 블록의 자리를 첨자로 다루려고 진술에 둔 셈의 도구이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 def:JordanBlock, src/jc/jc4.tex:2121–2129; IV.2 연습문제, src/jc/jc4.tex:3409–3469; th:JordanForm, src/jc/jc4.tex:2270–2286"
    checked: original
    note: "Hefferon 의 def:JordanBlock(jc4.tex:2121–2129)은 대각성분이 모두 λ ∈ ℂ 이고 대각선 바로 아래(subdiagonal)의 성분이 모두 1 이며 나머지가 0 인 정사각행렬, 또는 행렬 안의 정사각 블록을 Jordan block 이라 하고, 1 × 1 블록에는 대각선 아래의 1 이 없다고 적는다. 이 항목의 J_p(λ) 는 1 을 대각선 위에 두므로 Hefferon 의 블록은 J_p(λ) 의 전치행렬이다. 반례 '대각선 바로 아래에 1 이 있는 2 × 2 복소 행렬의 예'의 행렬은 Hefferon 의 꼴의 블록이다. th:JordanForm(jc4.tex:2270–2286)은 대각선을 따라 Jordan block 들이 놓이고 나머지가 0 인 행렬을 Jordan form 이라 한다. 이 항목의 조르당 행렬은 그 꼴을 1 을 대각선 위에 두고 가환환 위에서 정의한 것이다. 예시 '블록이 J₂(i), J₁(1 − i) 인 복소 조르당 행렬'은 IV.2 연습문제(jc4.tex:3409–3469)가 특성다항식과 최소다항식을 묻는 Jordan form 의 행렬 가운데 블록 크기가 2, 1 이고 고윳값이 서로 다른 (2 0 0; 1 2 0; 0 0 −1/2)(jc4.tex:3424–3428)과 같은 꼴을 1 을 대각선 위에 두어 쓴 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(반례의 결론 대조, 지휘자 결정의 수정은 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$R$가 단위원을 갖는 가환환이라 하자. $R^n$, $M_{m \times n}(R)$, 성분 $a_{i,l}$, 열, $e_l$, 단위행렬 $I_n$, 대각성분, 영행렬 $O$, $-A$, 대각행렬과 $\operatorname{diag}(d_1, \dots, d_n)$, 위삼각행렬, 성분마다 옮긴 행렬 $\varphi(A)$, 복소 행렬과 켤레 행렬 $\overline{M}$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱 $Ax$, $AB$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 행렬 $A$, $B$에 대하여 $A - B$는 $A + (-B)$이다. 덧셈 표기로 쓰는 아벨군의 열의 합과 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 가환환의 열의 곱과 $k$제곱 $a^k$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이다. 순증가인 함수는 [[basis-over-a-field|체 위의 기저와 좌표]]의 뜻이다. 아래에서 $p$와 $r$은 자연수이다.

**자리와 첨수의 집합.** $p_1, \dots, p_r$이 자연수의 열이라 하자. [[concatenating-bases|이어 붙인 기저]]의 (2)를 $d_k = p_k$로 써서 $s_0 = 0$, $1 \le k \le r$에서 $s_k = p_1 + \cdots + p_k$로 두고, $\Lambda = \{(k, j) \in \mathbb{Z} \times \mathbb{Z} : 1 \le k \le r,\ 1 \le j \le p_k\}$로 두며, $n = s_r$이라 하자. 그 (2)의 (i), (ii)는 이 수들에 관한 진술이다.

**집합의 원소의 열.** 집합 $X$와 $0$ 이상인 정수 $m$에 대하여 함수 $\{1, \dots, m\} \to X$를 $X$의 원소의 길이 $m$인 **열**이라 한다. $X$의 원소의 두 열 $a_1, \dots, a_m$과 $a'_1, \dots, a'_{m'}$을 **이어 붙인 열**은 $1 \le i \le m$에서 $i$번째 항이 $a_i$이고 $1 \le j \le m'$에서 $(m + j)$번째 항이 $a'_j$인 길이 $m + m'$인 열이다([[finite-product-in-a-group|군의 유한 곱]]의 (3)의 정의를 집합 $X$의 원소의 열에 쓴 것). 함수 $b : \Lambda \to X$의 값을 $b_{k,j}$로 쓰고, 각 $k$에서 $j \in \{1, \dots, p_k\}$를 $b_{k,j}$로 보내는 길이 $p_k$인 열을 $\mathcal{B}_k$로 쓴다.

**조르당 블록.** $\lambda \in R$라 하자. $(i, l)$ 성분이 $l = i$이면 $\lambda$, $l = i + 1$이면 $1$, 그 밖에는 $0$인 $M_{p \times p}(R)$의 원소가 정확히 하나 있다. 이 행렬을 크기가 $p$이고 대각성분이 $\lambda$인 **조르당 블록**(Jordan block)이라 하고 $J_p(\lambda)$로 쓴다. $J_1(\lambda)$는 $1 \times 1$ 행렬 $(\lambda)$이다.

**조르당 행렬.** $\lambda_1, \dots, \lambda_r$이 $R$의 원소의 열(같은 원소가 여러 번 나와도 된다)이고 $p_1, \dots, p_r$이 자연수의 열이라 하자. 아래 (1)의 (ii)를 $X = R$에 쓰면, 모든 $(k, j) \in \Lambda$에서 $\delta_{s_{k-1}+j} = \lambda_k$인 길이 $n$인 $R$의 원소의 열 $\delta$와, $(k, j) \in \Lambda$에서 $j < p_k$이면 $\varepsilon_{s_{k-1}+j} = 1$이고 $j = p_k$이면 $\varepsilon_{s_{k-1}+j} = 0$인 길이 $n$인 열 $\varepsilon$이 하나씩 있다. $(i, i)$ 성분이 $\delta_i$이고, $i < n$에서 $(i, i + 1)$ 성분이 $\varepsilon_i$이며, 그 밖의 성분이 모두 $0$인 $M_{n \times n}(R)$의 원소가 정확히 하나 있다. 이 행렬을 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 **조르당 행렬**(Jordan matrix)이라 한다.

다음이 성립한다.

1. (자리와 이어 붙인 열)
   - (i) $\{1, \dots, n\}$의 모든 $i$에 대하여 $i = s_{k-1} + j$인 $(k, j) \in \Lambda$가 정확히 하나 있다.
   - (ii) $X$가 집합이고 $b : \Lambda \to X$가 함수이면, 모든 $(k, j) \in \Lambda$에서 $c_{s_{k-1}+j} = b_{k,j}$인 길이 $n$인 $X$의 원소의 열 $c$가 정확히 하나 있다. 이 $c$를 $\mathcal{B}_1, \dots, \mathcal{B}_r$을 **차례로 이어 붙인 열**이라 한다. $r = 1$이면 $c = \mathcal{B}_1$이다. $r \ge 2$이면 $c$는, $b$를 $k \le r - 1$인 $(k, j)$로 제한한 것에 대하여 $\mathcal{B}_1, \dots, \mathcal{B}_{r-1}$을 차례로 이어 붙인 길이 $s_{r-1}$인 열과 $\mathcal{B}_r$을 이어 붙인 열이다.
   - (iii) (합과 곱) (ii)에서 $X$가 덧셈 표기로 쓰는 아벨군이면
     $$
     \sum_{i=1}^{n} c_i = \sum_{k=1}^{r} \Bigl(\sum_{j=1}^{p_k} b_{k,j}\Bigr)
     $$
     이다. $X$가 단위원을 갖는 가환환이면 $c$의 곱은 $k$번째 항이 $\mathcal{B}_k$의 곱인 길이 $r$인 열의 곱이다. 특히 모든 $(k, j) \in \Lambda$에서 $b_{k,j} = a_k$이면 $c$의 곱은 $k$번째 항이 $a_k^{p_k}$인 열의 곱 $a_1^{p_1} \cdots a_r^{p_r}$이다.
   - (iv) (번호의 부분집합) $r'$이 $0$ 이상인 정수이고 $K \subseteq \{1, \dots, r'\}$이면, $0$ 이상인 정수 $q$와 치역이 $K$인 순증가 함수 $\sigma : \{1, \dots, q\} \to \{1, \dots, r'\}$가 있다. 이런 $\sigma$는 어느 것이나 공역을 $K$로 두면 전단사이고, 따라서 $|K| = q$이다. 또 $\sigma$가 이런 함수이고 $a_1, \dots, a_{r'}$이 덧셈 표기로 쓰는 아벨군의 원소의 열로서 $k \notin K$인 모든 $k$에서 $a_k = 0$이면 $\sum_{k=1}^{r'} a_k = \sum_{t=1}^{q} a_{\sigma(t)}$이다. 단위원을 갖는 가환환의 원소의 열 $a_1, \dots, a_{r'}$이 $k \notin K$인 모든 $k$에서 $a_k = 1$이면 $a_1 \cdots a_{r'}$은 $t$번째 항이 $a_{\sigma(t)}$인 길이 $q$인 열의 곱이다.
2. (조르당 블록) $\lambda \in R$라 하자.
   - (i) $J_p(\lambda)$는 위삼각행렬이고 대각성분은 모두 $\lambda$이다.
   - (ii) $J_p(\lambda) = \lambda I_p + J_p(0)$이다.
   - (iii) (열) $J_p(\lambda) e_1 = \lambda e_1$이고, $2 \le j \le p$이면 $J_p(\lambda) e_j = e_{j-1} + \lambda e_j$이다. 곧 $J_p(\lambda)$의 첫째 열은 $\lambda e_1$이고 $j$번째 열은 $e_{j-1} + \lambda e_j$이다.
   - (iv) (곱) $x = (x_1, \dots, x_p) \in R^p$이면 $J_p(\lambda) x$의 $i$번째 값은 $i < p$이면 $\lambda x_i + x_{i+1}$이고 $i = p$이면 $\lambda x_p$이다.
3. (조르당 행렬) $M$이 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이라 하자.
   - (i) $M$은 위삼각행렬이고, 모든 $(k, j) \in \Lambda$에서 $(s_{k-1} + j, s_{k-1} + j)$ 성분은 $\lambda_k$이다. 곧 $M$의 $(i, i)$ 성분은 $\delta_i$이다.
   - (ii) (열) $(k, j) \in \Lambda$이고 $l = s_{k-1} + j$라 하자. $j = 1$이면 $Me_l = \lambda_k e_l$이고, $j \ge 2$이면 $Me_l = e_{l-1} + \lambda_k e_l$이다. 곧 $M$의 $l$번째 열은 $j = 1$이면 $\lambda_k e_l$, $j \ge 2$이면 $e_{l-1} + \lambda_k e_l$이다.
   - (iii) (곱) $x \in R^n$이고 $(k, j) \in \Lambda$, $i = s_{k-1} + j$라 하자. $Mx$의 $i$번째 값은 $j < p_k$이면 $\lambda_k x_i + x_{i+1}$이고 $j = p_k$이면 $\lambda_k x_i$이다.
   - (iv) (대각성분의 곱) $i$번째 항이 $M$의 $(i, i)$ 성분인 길이 $n$인 열의 곱은 $\lambda_1^{p_1} \cdots \lambda_r^{p_r}$이다.
4. (작은 경우)
   - (i) $r = 1$이면 $n = p_1$이고 $M = J_{p_1}(\lambda_1)$이다. 특히 모든 조르당 블록은 조르당 행렬이다.
   - (ii) 모든 $k$에서 $p_k = 1$이면 $n = r$이고 $M = \operatorname{diag}(\lambda_1, \dots, \lambda_r)$이다. 특히 모든 대각행렬과 모든 $1 \times 1$ 행렬은 조르당 행렬이다.
5. (대각부분과 나머지) $D = \operatorname{diag}(\delta_1, \dots, \delta_n)$이고 $N$이 블록이 차례로 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬이면 $M = D + N$이고 $DN = ND$이다.
6. (스칼라를 빼기와 성분을 옮기기)
   - (i) $\gamma \in R$이면 $M - \gamma I_n$은 블록이 차례로 $J_{p_1}(\lambda_1 - \gamma), \dots, J_{p_r}(\lambda_r - \gamma)$인 조르당 행렬이다. 특히 $J_p(\lambda) - \gamma I_p = J_p(\lambda - \gamma)$이다.
   - (ii) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $\varphi(M)$은 $S$ 위의 행렬로서 블록이 차례로 $J_{p_1}(\varphi(\lambda_1)), \dots, J_{p_r}(\varphi(\lambda_r))$인 조르당 행렬이고, $\varphi(J_p(\lambda)) = J_p(\varphi(\lambda))$이다. 특히 실수의 열 $\lambda_1, \dots, \lambda_r$로 정한 실행렬 $M$에 대하여 $\iota(M)$은 블록이 $J_{p_k}(\iota(\lambda_k))$인 조르당 행렬이고, 복소수의 열로 정한 복소 행렬 $M$에 대하여 $\overline{M}$은 블록이 $J_{p_k}(\overline{\lambda_k})$인 조르당 행렬이다.
7. (실수의 경우) $R = \mathbb{R}$([[ring-examples|환의 예]]의 (2))이면 $J_p(\lambda)$와 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 $J_p(\lambda)$와 조르당 행렬과 같은 행렬이다. 또 $V$가 [[vector-space|벡터공간]]이고 $b : \Lambda \to V$이면, (1)의 (ii)를 $X = V$에 쓴 차례로 이어 붙인 열은 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (iii)의 차례로 이어 붙인 열과 같다.
:::

:::english
Let $R$ be a commutative ring with unity. $R^n$, $M_{m \times n}(R)$, the entries $a_{i,l}$, columns, $e_l$, the identity matrix $I_n$, diagonal entries, the zero matrix $O$, $-A$, diagonal matrices and $\operatorname{diag}(d_1, \dots, d_n)$, upper triangular matrices, the matrix $\varphi(A)$ obtained by transporting entries, complex matrices and conjugate matrices $\overline{M}$ are those of the entry on matrices over a ring, and the products $Ax$, $AB$ are those of the entry on products and transposes of matrices over a ring. For matrices $A$, $B$, $A - B$ means $A + (-B)$. Sums of sequences in an abelian group written additively and the summation sign $\sum$ are those of the entry on finite sums in a ring, and products of sequences in a commutative ring and $k$th powers $a^k$ are those of the entry on finite products in a commutative ring. Strictly increasing functions are meant in the sense of the entry on bases and coordinates over a field. Below, $p$ and $r$ are natural numbers.

**Positions and the index set.** Let $p_1, \dots, p_r$ be a sequence of natural numbers. Using item (2) of the entry on concatenating bases with $d_k = p_k$, put $s_0 = 0$ and $s_k = p_1 + \cdots + p_k$ for $1 \le k \le r$, put $\Lambda = \{(k, j) \in \mathbb{Z} \times \mathbb{Z} : 1 \le k \le r,\ 1 \le j \le p_k\}$, and let $n = s_r$. Items (2)(i) and (2)(ii) of that entry are statements about these numbers.

**Sequences of elements of a set.** For a set $X$ and an integer $m \ge 0$, a function $\{1, \dots, m\} \to X$ is called a **sequence** of elements of $X$ of length $m$. The **concatenation** of two sequences $a_1, \dots, a_m$ and $a'_1, \dots, a'_{m'}$ of elements of $X$ is the sequence of length $m + m'$ whose $i$th term is $a_i$ for $1 \le i \le m$ and whose $(m + j)$th term is $a'_j$ for $1 \le j \le m'$ (the definition in item (3) of the entry on finite products in a group, applied to sequences of elements of the set $X$). For a function $b : \Lambda \to X$ we write its values as $b_{k,j}$, and for each $k$ we write $\mathcal{B}_k$ for the sequence of length $p_k$ sending $j \in \{1, \dots, p_k\}$ to $b_{k,j}$.

**Jordan block.** Let $\lambda \in R$. There is exactly one element of $M_{p \times p}(R)$ whose $(i, l)$ entry is $\lambda$ if $l = i$, $1$ if $l = i + 1$, and $0$ otherwise. This matrix is called the **Jordan block** of size $p$ with diagonal entry $\lambda$ and is written $J_p(\lambda)$. $J_1(\lambda)$ is the $1 \times 1$ matrix $(\lambda)$.

**Jordan matrix.** Let $\lambda_1, \dots, \lambda_r$ be a sequence of elements of $R$ (repetitions allowed) and $p_1, \dots, p_r$ a sequence of natural numbers. Applying item (1)(ii) below with $X = R$, there is exactly one sequence $\delta$ of elements of $R$ of length $n$ with $\delta_{s_{k-1}+j} = \lambda_k$ for all $(k, j) \in \Lambda$, and exactly one sequence $\varepsilon$ of length $n$ with $\varepsilon_{s_{k-1}+j} = 1$ if $j < p_k$ and $\varepsilon_{s_{k-1}+j} = 0$ if $j = p_k$, for $(k, j) \in \Lambda$. There is exactly one element of $M_{n \times n}(R)$ whose $(i, i)$ entry is $\delta_i$, whose $(i, i + 1)$ entry is $\varepsilon_i$ for $i < n$, and all of whose other entries are $0$. This matrix is called the **Jordan matrix** with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order.

The following hold.

1. (Positions and concatenated sequences)
   - (i) For every $i$ in $\{1, \dots, n\}$ there is exactly one $(k, j) \in \Lambda$ with $i = s_{k-1} + j$.
   - (ii) If $X$ is a set and $b : \Lambda \to X$ is a function, then there is exactly one sequence $c$ of elements of $X$ of length $n$ with $c_{s_{k-1}+j} = b_{k,j}$ for all $(k, j) \in \Lambda$. This $c$ is called the sequence obtained by **concatenating $\mathcal{B}_1, \dots, \mathcal{B}_r$ in order**. If $r = 1$ then $c = \mathcal{B}_1$. If $r \ge 2$ then $c$ is the concatenation of the sequence of length $s_{r-1}$ obtained by concatenating $\mathcal{B}_1, \dots, \mathcal{B}_{r-1}$ in order, for the restriction of $b$ to the pairs $(k, j)$ with $k \le r - 1$, with $\mathcal{B}_r$.
   - (iii) (Sums and products) In (ii), if $X$ is an abelian group written additively, then
     $$
     \sum_{i=1}^{n} c_i = \sum_{k=1}^{r} \Bigl(\sum_{j=1}^{p_k} b_{k,j}\Bigr).
     $$
     If $X$ is a commutative ring with unity, then the product of $c$ is the product of the sequence of length $r$ whose $k$th term is the product of $\mathcal{B}_k$. In particular, if $b_{k,j} = a_k$ for all $(k, j) \in \Lambda$, then the product of $c$ is the product $a_1^{p_1} \cdots a_r^{p_r}$ of the sequence whose $k$th term is $a_k^{p_k}$.
   - (iv) (Subsets of indices) If $r'$ is an integer with $r' \ge 0$ and $K \subseteq \{1, \dots, r'\}$, then there are an integer $q \ge 0$ and a strictly increasing function $\sigma : \{1, \dots, q\} \to \{1, \dots, r'\}$ whose image is $K$. Any such $\sigma$ is a bijection once its codomain is taken to be $K$, and hence $|K| = q$. Moreover, if $\sigma$ is such a function and $a_1, \dots, a_{r'}$ is a sequence of elements of an abelian group written additively with $a_k = 0$ for every $k \notin K$, then $\sum_{k=1}^{r'} a_k = \sum_{t=1}^{q} a_{\sigma(t)}$. If $a_1, \dots, a_{r'}$ is a sequence of elements of a commutative ring with unity with $a_k = 1$ for every $k \notin K$, then $a_1 \cdots a_{r'}$ is the product of the sequence of length $q$ whose $t$th term is $a_{\sigma(t)}$.
2. (Jordan blocks) Let $\lambda \in R$.
   - (i) $J_p(\lambda)$ is upper triangular and all its diagonal entries are $\lambda$.
   - (ii) $J_p(\lambda) = \lambda I_p + J_p(0)$.
   - (iii) (Columns) $J_p(\lambda) e_1 = \lambda e_1$, and $J_p(\lambda) e_j = e_{j-1} + \lambda e_j$ for $2 \le j \le p$. That is, the first column of $J_p(\lambda)$ is $\lambda e_1$ and its $j$th column is $e_{j-1} + \lambda e_j$.
   - (iv) (Products) If $x = (x_1, \dots, x_p) \in R^p$, then the $i$th value of $J_p(\lambda) x$ is $\lambda x_i + x_{i+1}$ if $i < p$ and $\lambda x_p$ if $i = p$.
3. (Jordan matrices) Let $M$ be the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order.
   - (i) $M$ is upper triangular, and for every $(k, j) \in \Lambda$ its $(s_{k-1} + j, s_{k-1} + j)$ entry is $\lambda_k$. That is, the $(i, i)$ entry of $M$ is $\delta_i$.
   - (ii) (Columns) Let $(k, j) \in \Lambda$ and $l = s_{k-1} + j$. If $j = 1$ then $Me_l = \lambda_k e_l$, and if $j \ge 2$ then $Me_l = e_{l-1} + \lambda_k e_l$. That is, the $l$th column of $M$ is $\lambda_k e_l$ if $j = 1$ and $e_{l-1} + \lambda_k e_l$ if $j \ge 2$.
   - (iii) (Products) Let $x \in R^n$, $(k, j) \in \Lambda$ and $i = s_{k-1} + j$. The $i$th value of $Mx$ is $\lambda_k x_i + x_{i+1}$ if $j < p_k$ and $\lambda_k x_i$ if $j = p_k$.
   - (iv) (Product of the diagonal entries) The product of the sequence of length $n$ whose $i$th term is the $(i, i)$ entry of $M$ is $\lambda_1^{p_1} \cdots \lambda_r^{p_r}$.
4. (Small cases)
   - (i) If $r = 1$ then $n = p_1$ and $M = J_{p_1}(\lambda_1)$. In particular every Jordan block is a Jordan matrix.
   - (ii) If $p_k = 1$ for every $k$, then $n = r$ and $M = \operatorname{diag}(\lambda_1, \dots, \lambda_r)$. In particular every diagonal matrix and every $1 \times 1$ matrix is a Jordan matrix.
5. (Diagonal part and the rest) If $D = \operatorname{diag}(\delta_1, \dots, \delta_n)$ and $N$ is the Jordan matrix with blocks $J_{p_1}(0), \dots, J_{p_r}(0)$ in this order, then $M = D + N$ and $DN = ND$.
6. (Subtracting a scalar and transporting entries)
   - (i) If $\gamma \in R$, then $M - \gamma I_n$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1 - \gamma), \dots, J_{p_r}(\lambda_r - \gamma)$ in this order. In particular $J_p(\lambda) - \gamma I_p = J_p(\lambda - \gamma)$.
   - (ii) If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi(M)$, as a matrix over $S$, is the Jordan matrix with blocks $J_{p_1}(\varphi(\lambda_1)), \dots, J_{p_r}(\varphi(\lambda_r))$ in this order, and $\varphi(J_p(\lambda)) = J_p(\varphi(\lambda))$. In particular, for a real matrix $M$ defined by a sequence of real numbers $\lambda_1, \dots, \lambda_r$, $\iota(M)$ is the Jordan matrix with blocks $J_{p_k}(\iota(\lambda_k))$, and for a complex matrix $M$ defined by a sequence of complex numbers, $\overline{M}$ is the Jordan matrix with blocks $J_{p_k}(\overline{\lambda_k})$.
7. (The real case) If $R = \mathbb{R}$ (item (2) of the entry on examples of rings), then $J_p(\lambda)$ and the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order are the same matrices as $J_p(\lambda)$ and the Jordan matrix of the entry on Jordan blocks and Jordan matrices. Moreover, if $V$ is a vector space and $b : \Lambda \to V$, then the sequence obtained by concatenating in order by (1)(ii) with $X = V$ is the same as the sequence obtained by concatenating in order in item (2)(iii) of the entry on concatenating bases.
:::

## 직관

조르당 블록은 대각선에 같은 원소 $\lambda$를 늘어놓고 그 바로 오른쪽에 $1$을 한 줄 더 놓은 행렬입니다($p = 1$이면 $1$을 놓을 자리가 없어 $(\lambda)$입니다).
$$
J_3(\lambda) = \begin{pmatrix} \lambda & 1 & 0 \\ 0 & \lambda & 1 \\ 0 & 0 & \lambda \end{pmatrix}
$$
선형대수 4 의 [[jordan-block|조르당 블록과 조르당 행렬]]은 이것을 실수 $\lambda$로만 정의했습니다. 이 항목은 같은 꼴을 단위원을 갖는 가환환 위에서 정의하므로, $\lambda$가 복소수이든 성분이 다항식이든 같은 정의를 씁니다. 그래서 복소 조르당 행렬에서 $\gamma I_n$을 빼거나((6)의 (i)) 성분을 $1$을 $1$로 보내는 환 준동형으로 다른 환에 옮겨도((6)의 (ii)) 다시 조르당 행렬이 됩니다.

조르당 행렬은 블록 여럿을 대각선을 따라 이어 붙인 것입니다. 블록 $k$는 행과 열의 번호가 $s_{k-1} + 1$부터 $s_k$까지인 자리를 차지합니다. 번호 $i$마다 그 자리가 몇 번째 블록의 몇 번째 자리인지가 하나로 정해지고((1)의 (i)), 그래서 블록마다 정한 값을 한 줄로 늘어놓은 열이 하나로 정해집니다((1)의 (ii)). 대각성분의 열 $\delta$와 대각선 바로 오른쪽 성분의 열 $\varepsilon$이 그렇게 정해집니다. 블록의 마지막이 아닌 자리에서는 $\varepsilon_i = 1$이고 블록의 마지막 자리에서는 $\varepsilon_i = 0$입니다. 그래서 두 블록이 만나는 자리의 대각선 바로 오른쪽 성분은 $0$입니다.

벡터에 조르당 행렬을 곱하면 $i$번째 값은 $\lambda_k x_i$에 같은 블록의 다음 성분 $x_{i+1}$을 더한 것이고, 블록의 마지막 자리에서는 더할 것이 없습니다((3)의 (iii)). (1)의 (iii)과 (iv)는 이렇게 블록마다 나눈 것을 셀 때 쓰는 도구입니다. 한 줄로 늘어놓은 열의 합과 곱은 블록마다 묶어 셈한 것과 같고, 번호의 부분집합은 작은 번호부터 차례로 늘어놓을 수 있습니다.

## 성질의 증명

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L1)로 인용한다. 환의 계산은 [[ring|환]]의 정의와 [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. 정의역이 같은 두 함수는 모든 점에서 값이 같으면 같다([[function|함수]]). 그래서 길이가 같은 두 열은 모든 자리에서 항이 같으면 같고, [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 같은 크기의 두 행렬은 모든 성분이 같으면 같다. 각 자리마다 이미 정해진 원소를 값으로 하는 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이다. 그래서 모든 $(k, j) \in \Lambda$에서 값이 $\lambda_k$인 함수 $\Lambda \to R$와, $j < p_k$이면 $1$이고 $j = p_k$이면 $0$인 함수 $\Lambda \to R$가 있고, $\delta$와 $\varepsilon$은 이 둘에 (1)의 (ii)를 쓴 열이다. 같은 이유로 조르당 블록과 조르당 행렬의 정의가 각각 행렬 하나를 정한다(정수 $i$, $l$에서 $l = i$와 $l = i + 1$은 (Z7)에 의해 함께 성립하지 않는다). 이어 붙인 열도 같은 이유로 있고, 길이 $m + m'$인 열의 자리 $i$는 (Z5)에 의해 $i \le m$이거나 $i = m + j$($1 \le j \le m'$)인 것 가운데 정확히 하나이다.

**(1).** (i) 있다는 것은 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (ii)이다. $(k, j), (k', j') \in \Lambda$이고 $s_{k-1} + j = s_{k'-1} + j'$이라 하자. $k < k'$이면 (Z1)과 (Z7)에 의해 $k \le k' - 1$이므로, 이어 붙인 기저의 (2)의 (ii)와 (i)에 의해 $s_{k-1} + j \le s_k \le s_{k'-1}$이다. $j' \ge 1$이므로 (Z7)에 의해 $s_{k'-1} < s_{k'-1} + j'$이고, (Z6)에 의해 $s_{k-1} + j < s_{k'-1} + j'$이 되어 (Z5)에 어긋난다. $k > k'$이어도 두 쌍의 자리를 바꾸어 같은 모순이 나온다. (Z5)에 의해 $k = k'$이고, 양변에서 $s_{k-1}$을 빼면 (Z7)에 의해 $j = j'$이다.

(ii) $i \in \{1, \dots, n\}$마다 (i)의 $(k, j)$는 하나로 정해진 대상이므로 $c_i = b_{k,j}$로 정한 열 $c$가 있고, 진술의 조건을 만족한다. 두 열 $c$, $c'$이 조건을 만족하면 (i)에 의해 모든 $i$가 어떤 $s_{k-1} + j$이고 $c_i = b_{k,j} = c'_i$이므로 $c = c'$이다.

$r = 1$이면 이어 붙인 기저의 (2)의 (i)에 의해 $n = s_1 = s_0 + p_1 = p_1$이고, $\Lambda$의 원소는 $(1, j)$($1 \le j \le p_1$)이므로 $c_j = c_{s_0+j} = b_{1,j}$이다. 따라서 $c = \mathcal{B}_1$이다.

$r \ge 2$라 하자. 처음 $r - 1$개의 $p_1, \dots, p_{r-1}$로 정한 자리는 $k \le r - 1$에서 같은 항의 합이므로 $s_k$와 같고, 첨수의 집합은 $\Lambda' = \{(k, j) \in \Lambda : k \le r - 1\}$이다. $b$를 $\Lambda'$로 제한한 것에 대하여 차례로 이어 붙인 길이 $s_{r-1}$인 열을 $c'$이라 하고, $c'$과 $\mathcal{B}_r$을 이어 붙인 열을 $d$라 하자. $d$의 길이는 $s_{r-1} + p_r = s_r = n$이다(이어 붙인 기저의 (2)의 (i)). $(k, j) \in \Lambda$이고 $k \le r - 1$이면 이어 붙인 기저의 (2)의 (ii), (i)에 의해 $s_{k-1} + j \le s_k \le s_{r-1}$이므로 $d_{s_{k-1}+j} = c'_{s_{k-1}+j} = b_{k,j}$이다. $k = r$이면 $d_{s_{r-1}+j} = (\mathcal{B}_r)_j = b_{r,j}$이다. 유일성에 의해 $d = c$이다.

(iii) $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 길이 $r$인 모든 자연수의 열 $p$와 모든 함수 $b$에 대하여 보인다. 합에 대해 먼저 보인다. [[finite-sums-in-a-ring|환의 유한 합]]의 정의에 의해 아벨군의 열의 합은 그 군에서의 [[finite-product-in-a-group|군의 유한 곱]]을 덧셈으로 쓴 것이고, 같은 항목의 (1)에 의해 $\sum_{i=1}^{n} c_i$는 열 $c$의 합, $\sum_{j=1}^{p_k} b_{k,j}$는 $\mathcal{B}_k$의 합이다. 이 $\mathcal{B}_k$의 합을 $S_k$로 쓴다.

$r = 1$이면 (ii)에 의해 $c = \mathcal{B}_1$이므로 왼쪽은 $S_1$이고, 환의 유한 합의 (1)에 의해 오른쪽 $\sum_{k=1}^{1} S_k$도 $S_1$이다. $r \ge 2$이면 (ii)에 의해 $c$는 $c'$과 $\mathcal{B}_r$을 이어 붙인 열이므로, 군의 유한 곱의 (3)을 덧셈으로 쓰면 $c$의 합은 ($c'$의 합) $+ S_r$이다. 귀납 가정(처음 $r - 1$개의 $p$와 $b$의 제한에 대한 것. 그 $\mathcal{B}_k$와 $S_k$는 $k \le r - 1$에서 같다)에 의해 $c'$의 합은 $\sum_{k=1}^{r-1} S_k$이고, 환의 유한 합의 (2)에 의해 $\sum_{k=1}^{r-1} S_k + S_r = \sum_{k=1}^{r} S_k$이다.

곱에 대해서도 같다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)에 의해 길이 $1$인 열의 곱은 그 항이고, 그 (3)에 의해 이어 붙인 열의 곱은 두 열의 곱의 곱이며, 그 (2)에 의해 길이 $r$인 열의 곱은 처음 $r - 1$개의 곱에 $r$번째 항을 곱한 것이다. 이것으로 위와 같은 귀납이 된다. 모든 $b_{k,j} = a_k$이면 $\mathcal{B}_k$는 모든 항이 $a_k$인 길이 $p_k$인 열이고, 그 곱은 $k$제곱의 정의에 의해 $a_k^{p_k}$이다.

(iv) $0$ 이상인 정수 $r'$에 대한 수학적 귀납법(시작점 $0$)으로, $\{1, \dots, r'\}$의 모든 부분집합 $K$에 대하여 "$q$와 치역이 $K$인 순증가 $\sigma$가 있고, 그런 $\sigma$마다 합과 곱의 등식이 성립한다"를 보인다. 먼저 순증가인 $\sigma$는 단사이다. $t \ne t'$이면 (Z5)에 의해 $t < t'$이거나 $t' < t$이고, 어느 쪽이든 $\sigma(t)$와 $\sigma(t')$ 가운데 하나가 다른 것보다 작으므로 (Z5)에 의해 둘은 다르다. 치역이 $K$이므로 공역을 $K$로 둔 $\sigma$는 전사이고, 따라서 [[injective-surjective-bijective|전단사]]이다. [[finite-set|유한집합]]의 정의에 의해 $K$는 원소를 $q$개 갖고, [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $|K| = q$이다.

$r' = 0$이면 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이므로 $K = \emptyset$이다. $q = 0$과 빈 함수 $\sigma$를 잡으면 $\sigma$는 순증가이고 치역은 $\emptyset$이다. 치역이 $\emptyset$인 함수 $\sigma : \{1, \dots, q\} \to \{1, \dots, 0\}$은 $q \ge 1$이면 $\sigma(1)$이 치역에 들므로 $q = 0$인 것뿐이고, 그때 두 합은 모두 빈 합 $0$이고 두 곱은 모두 빈 곱 $1$이다.

$r'$에서 성립한다고 하고 $K \subseteq \{1, \dots, r' + 1\}$이라 하자. (F1)에 의해 $\{1, \dots, r'+1\} = \{1, \dots, r'\} \cup \{r'+1\}$이므로 $K' = K - \{r' + 1\}$은 $\{1, \dots, r'\}$의 부분집합이다.
- 있음: 귀납 가정에 의해 $q'$과 치역이 $K'$인 순증가 $\sigma'$이 있다. $r' + 1 \notin K$이면 $K' = K$이고, $\sigma'$의 공역을 $\{1, \dots, r'+1\}$로 둔 것이 조건을 만족한다. $r' + 1 \in K$이면 $q = q' + 1$로 두고 $t \le q'$에서 $\sigma(t) = \sigma'(t)$, $\sigma(q'+1) = r' + 1$로 정한다. $t < t' \le q'$이면 $\sigma(t) < \sigma(t')$이고, $t \le q' < t' = q' + 1$이면 $\sigma(t) \le r' < r' + 1 = \sigma(t')$이므로 $\sigma$는 순증가이고, 치역은 $K' \cup \{r' + 1\} = K$이다.
- 합: $\sigma$를 치역이 $K$인 순증가 함수, $a_1, \dots, a_{r'+1}$을 $k \notin K$에서 $a_k = 0$인 열이라 하자. 환의 유한 합의 (2)에 의해 $\sum_{k=1}^{r'+1} a_k = \sum_{k=1}^{r'} a_k + a_{r'+1}$이다. $r' + 1 \notin K$이면 $\sigma$의 값은 모두 $r'$ 이하이고 공역을 $\{1, \dots, r'\}$로 둔 $\sigma$는 치역이 $K' = K$인 순증가 함수이다. $a_{r'+1} = 0$이고, $k \le r'$이고 $k \notin K'$이면 $a_k = 0$이므로 귀납 가정에 의해 합은 $\sum_{t=1}^{q} a_{\sigma(t)}$이다. $r' + 1 \in K$이면 $r' + 1 = \sigma(t_0)$인 $t_0$이 있다. $t_0 < q$이면 $\sigma(q) > \sigma(t_0) = r' + 1$이 되어 공역 $\{1, \dots, r'+1\}$에 어긋나므로 (Z5)에 의해 $t_0 = q$이고, 따라서 $q \ge 1$이다. 처음 $q - 1$개로 제한한 $\sigma$는 값이 $\sigma(q) = r' + 1$보다 작으므로 $\{1, \dots, r'\}$로의 순증가 함수이고 그 치역은 $K'$이다($\sigma$가 단사이므로 $r' + 1$은 $t = q$에서만 값이 된다). 첫째 경우와 같이 $k \le r'$이고 $k \notin K'$이면 $a_k = 0$이므로, 귀납 가정에 의해 $\sum_{k=1}^{r'} a_k = \sum_{t=1}^{q-1} a_{\sigma(t)}$이고, $a_{r'+1} = a_{\sigma(q)}$이므로 환의 유한 합의 (2)에 의해 $\sum_{t=1}^{q-1} a_{\sigma(t)} + a_{\sigma(q)} = \sum_{t=1}^{q} a_{\sigma(t)}$이다.
- 곱: 위의 합에 대한 논증에서 합을 곱으로, $a_k = 0$을 $a_k = 1$로, 빈 합을 빈 곱 $1$로, 환의 유한 합의 (2)를 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)로 바꾸면 된다($a_{r'+1} = 1$이면 $(a_1 \cdots a_{r'})\,1 = a_1 \cdots a_{r'}$이다).

아래에서 다음 사실을 (가)라 부른다.

> (가) $i \in \{1, \dots, n\}$이고 $(k, j)$가 (1)의 (i)로 $i = s_{k-1} + j$인 쌍이면 $\delta_i = \lambda_k$이고, $\varepsilon_i$는 $j < p_k$이면 $1$, $j = p_k$이면 $0$이다. 또 $j < p_k$이면 $i < s_k \le n$이고 $i + 1 = s_{k-1} + (j + 1)$, $(k, j + 1) \in \Lambda$이다.

앞부분은 $\delta$, $\varepsilon$의 정의이다. 뒷부분은 (Z7)과 이어 붙인 기저의 (2)의 (i)에 의해 $i = s_{k-1} + j < s_{k-1} + p_k = s_k \le s_r = n$이고 $j + 1 \le p_k$이기 때문이다.

**(5)의 첫 등식.** $N$은 같은 $p_1, \dots, p_r$로 정한 조르당 행렬이므로 그 $\varepsilon$은 $M$의 $\varepsilon$과 같고, (가)에 의해 그 $\delta$는 모든 항이 $0$이다. [[matrix-over-a-ring|환 위의 행렬]]의 (4)에 의해 $D$의 $(i, l)$ 성분은 $l = i$이면 $\delta_i$, 그 밖에는 $0$이다. 행렬의 덧셈의 정의에 의해 $D + N$의 $(i, l)$ 성분은 $l = i$이면 $\delta_i + 0 = \delta_i$, $l = i + 1$이면 $0 + \varepsilon_i = \varepsilon_i$, 그 밖에는 $0 + 0 = 0$이다. 이것은 $M$의 성분이다.

**(3).** (i) $i > l$이면 $l \ne i$이고, $l < i < i + 1$이므로 (Z5)에 의해 $l \ne i + 1$이다. 따라서 $(i, l)$ 성분은 $0$이고 $M$은 위삼각행렬이다. $(i, i)$ 성분은 정의에 의해 $\delta_i$이고, (가)에 의해 $\delta_{s_{k-1}+j} = \lambda_k$이다.

(ii) [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $Me_l$은 $M$의 $l$번째 열이고, 그 $i$번째 값은 $(i, l)$ 성분이다. 그것은 $i = l$이면 $\delta_l = \lambda_k$, $i + 1 = l$이면 $\varepsilon_{l-1}$, 그 밖에는 $0$이다. $j \ge 2$이면 $l - 1 = s_{k-1} + (j - 1)$이고 $(k, j - 1) \in \Lambda$, $j - 1 < p_k$이므로 (가)에 의해 $\varepsilon_{l-1} = 1$이다. 따라서 열의 값은 $(l - 1)$번째가 $1$, $l$번째가 $\lambda_k$, 나머지가 $0$이고, 이것은 $e_{l-1} + \lambda_k e_l$의 값이다($1 + \lambda_k 0 = 1$, $0 + \lambda_k 1 = \lambda_k$, $0 + \lambda_k 0 = 0$). $j = 1$이라 하자. $k = 1$이면 $l = s_0 + 1 = 1$이고 $i = 0$은 범위 밖이므로 열은 $\lambda_1 e_1$이다. $k \ge 2$이면 이어 붙인 기저의 (2)의 (i)에 의해 $l - 1 = s_{k-1} = s_{k-2} + p_{k-1}$이고, $(k - 1, p_{k-1}) \in \Lambda$이므로 (가)에 의해 $\varepsilon_{l-1} = 0$이다. 따라서 열은 $\lambda_k e_l$이다.

(iii) (5)의 첫 등식과 환 위의 행렬의 곱과 전치의 (2)에 의해 $Mx = Dx + Nx$이고, $R^n$의 덧셈의 정의에 의해 $i$번째 값은 $(Dx)_i + (Nx)_i$이다. 곱의 정의에 의해 $(Dx)_i = \sum_{l=1}^{n} d_{i,l} x_l$이고, $l \ne i$인 항은 $0 x_l = 0$([[ring-basic-properties|환의 기본 성질]]의 (1))이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 $(Dx)_i = \delta_i x_i = \lambda_k x_i$이다. 같은 방법으로, $i < n$이면 $l = i + 1$인 항만 $0$이 아닐 수 있으므로 $(Nx)_i = \varepsilon_i x_{i+1}$이고, $i = n$이면 모든 항이 $0$이므로 환의 유한 합의 (6)의 (iv)에 의해 $(Nx)_n = 0$이다. $j < p_k$이면 (가)에 의해 $i < n$이고 $\varepsilon_i = 1$이므로 $i$번째 값은 $\lambda_k x_i + x_{i+1}$이다. $j = p_k$이면 $\varepsilon_i = 0$이므로, $i < n$이든 $i = n$이든 $i$번째 값은 $\lambda_k x_i + 0 = \lambda_k x_i$이다.

(iv) (i)에 의해 대각성분의 열은 $\delta$이고, $\delta$는 (1)의 (ii)를 모든 $b_{k,j} = \lambda_k$인 $b$에 쓴 열이다. (1)의 (iii)을 가환환 $R$에 쓰면 결론이 나온다.

**(4).** (i) $r = 1$이면 (1)의 (ii)의 증명에서처럼 $n = p_1$이고 모든 $i$가 $s_0 + i$이므로, (가)에 의해 $\delta_i = \lambda_1$이고 $i < p_1$이면 $\varepsilon_i = 1$이다. 따라서 $M$의 $(i, l)$ 성분은 $l = i$이면 $\lambda_1$, $l = i + 1$이면 $1$, 그 밖에는 $0$이고, 이것은 $J_{p_1}(\lambda_1)$의 성분이다.

(ii) 모든 $p_k = 1$이면 이어 붙인 기저의 (2)의 (i)과 $k$에 대한 귀납으로 $s_k = k$이고 $n = r$이다. $\Lambda = \{(k, 1)\}$이므로 (가)에 의해 $\delta_k = \lambda_k$이고 $1 = p_k$이므로 $\varepsilon_k = 0$이다. 따라서 $M$의 성분은 $(k, k)$에서 $\lambda_k$, 그 밖에서 $0$이고, 환 위의 행렬의 (4)에 의해 $M = \operatorname{diag}(\lambda_1, \dots, \lambda_r)$이다. 대각행렬 $D'$은 환 위의 행렬의 (4)에 의해 $\operatorname{diag}(d'_{1,1}, \dots, d'_{n,n})$이므로 모든 $p_k = 1$, $\lambda_k = d'_{k,k}$인 조르당 행렬이다. $1 \times 1$ 행렬에는 $j \ne k$인 성분이 없으므로 대각행렬이다.

**(2).** (4)의 (i)에 의해 $J_p(\lambda)$는 $r = 1$, $p_1 = p$, $\lambda_1 = \lambda$인 조르당 행렬이고, 그때 $\Lambda$의 원소는 $(1, j)$, 자리는 $s_0 + j = j$이다. (i)은 (3)의 (i), (iii)은 (3)의 (ii), (iv)는 (3)의 (iii)을 이 경우에 쓴 것이다. (ii) $\lambda I_p + J_p(0)$의 $(i, l)$ 성분은 $l = i$이면 $\lambda 1 + 0 = \lambda$, $l = i + 1$이면 $\lambda 0 + 1 = 1$, 그 밖에는 $\lambda 0 + 0 = 0$이다(환의 기본 성질의 (1)). 이것은 $J_p(\lambda)$의 성분이다.

**(5)의 둘째 등식.** 곱의 정의와 환의 유한 합의 (6)의 (v)에 의해 $(DN)_{i,l} = \sum_{t=1}^{n} d_{i,t} n_{t,l} = \delta_i n_{i,l}$이고 $(ND)_{i,l} = \sum_{t=1}^{n} n_{i,t} d_{t,l} = n_{i,l} \delta_l$이다. $n_{i,l} = 0$이면 두 성분은 모두 $0$이다(환의 기본 성질의 (1)). $n_{i,l} \ne 0$이면 $l = i + 1$이고 $n_{i,l} = \varepsilon_i$이며, $\varepsilon_i$는 $0$이나 $1$이므로 $\varepsilon_i = 1$이다. (가)에 의해 $i = s_{k-1} + j$에서 $j < p_k$이고 $i + 1 = s_{k-1} + (j + 1)$이므로 $\delta_l = \delta_{i+1} = \lambda_k = \delta_i$이다. 따라서 $R$의 곱의 교환법칙에 의해 $\delta_i n_{i,l} = n_{i,l} \delta_l$이다.

**(6).** (i) $\gamma I_n$의 성분은 $(i, i)$에서 $\gamma 1 = \gamma$, 그 밖에서 $\gamma 0 = 0$이므로 $M - \gamma I_n = M + (-(\gamma I_n))$의 성분은 $(i, i)$에서 $\delta_i - \gamma$, $(i, i + 1)$에서 $\varepsilon_i + (-0) = \varepsilon_i$, 그 밖에서 $0 + (-0) = 0$이다. 블록이 차례로 $J_{p_k}(\lambda_k - \gamma)$인 조르당 행렬은 같은 $p_1, \dots, p_r$로 정하므로 그 $\varepsilon$은 $M$의 것과 같고, (가)를 두 행렬에 쓰면 그 대각성분은 $i = s_{k-1} + j$에서 $\lambda_k - \gamma = \delta_i - \gamma$이다. 성분이 모두 같으므로 두 행렬은 같다. 둘째 문장은 (4)의 (i)에 의해 $r = 1$인 경우이다.

(ii) $\varphi$는 환 준동형이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(0) = 0$이고, 가정에 의해 $\varphi(1) = 1$이다. 환 위의 행렬의 (6)에 의해 $\varphi(M)$의 성분은 $(i, i)$에서 $\varphi(\delta_i)$, $(i, i + 1)$에서 $\varphi(\varepsilon_i)$, 그 밖에서 $\varphi(0) = 0$이다. $S$ 위에서 블록이 $J_{p_k}(\varphi(\lambda_k))$인 조르당 행렬의 $\delta$와 $\varepsilon$은 (가)에 의해 $i = s_{k-1} + j$에서 $\varphi(\lambda_k) = \varphi(\delta_i)$와, $j < p_k$이면 $1 = \varphi(\varepsilon_i)$, $j = p_k$이면 $0 = \varphi(\varepsilon_i)$이다. 성분이 모두 같으므로 두 행렬은 같다. $J_p(\lambda)$에 대한 등식은 $r = 1$인 경우이다. 환 위의 행렬의 (8)의 (i)에 의해 $\iota$와 켤레를 취하는 함수는 둘 다 $1$을 $1$로 보내는 환 준동형이므로 끝 문장이 나온다.

**(7).** 환 위의 행렬의 (7)에 의해 $M_{n \times n}(\mathbb{R})$는 [[matrix|행렬]]의 $M_{n \times n}$과 같은 집합이고 성분이 같다. 두 항목의 조르당 블록은 같은 성분으로 정의된다. 두 항목의 $s_k$와 $\Lambda$는 모두 이어 붙인 기저의 (2)를 $d_k = p_k$로 쓴 것이다. [[jordan-block|조르당 블록과 조르당 행렬]]의 $\delta$는 이어 붙인 기저의 (2)의 (iii)을 벡터공간 $\mathbb{R}$에 쓴 열이므로 모든 $(k, j) \in \Lambda$에서 $\delta_{s_{k-1}+j} = \lambda_k$인 길이 $n$인 실수의 열이고, (1)의 (ii)의 유일성에 의해 이 항목의 $\delta$와 같다. $\varepsilon$도 같다. 두 조르당 행렬은 같은 $\delta$, $\varepsilon$으로 성분이 정해지므로 같다. 끝 문장도 같은 이유이다. 이어 붙인 기저의 (2)의 (iii)의 열은 모든 $(k, j)$에서 $c_{s_{k-1}+j} = b_{k,j}$인 길이 $n$인 $V$의 열이므로 (1)의 (ii)의 유일성에 의해 이 항목의 열과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[블록이 J₂(i), J₁(1 − i) 인 복소 조르당 행렬]
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 $\iota$로 옮겨 읽습니다. $R = \mathbb{C}$, $r = 2$, $\lambda_1 = i$, $\lambda_2 = 1 - i$, $p_1 = 2$, $p_2 = 1$이면 $s_0 = 0$, $s_1 = 2$, $s_2 = 3$이고 $\delta = (i, i, 1 - i)$, $\varepsilon = (1, 0, 0)$입니다. 따라서
$$
M = \begin{pmatrix} i & 1 & 0 \\ 0 & i & 0 \\ 0 & 0 & 1 - i \end{pmatrix}
$$
입니다. $x = (x_1, x_2, x_3) \in \mathbb{C}^3$이면 (3)의 (iii)에 의해 $Mx = (i x_1 + x_2,\ i x_2,\ (1 - i) x_3)$입니다. 둘째 자리는 첫째 블록의 마지막 자리여서 $x_3$을 더하지 않습니다. 대각성분의 곱은 (3)의 (iv)에 의해 $i^2 (1 - i)^1 = (-1)(1 - i) = -1 + i$입니다([[complex-field]]의 (5)). (6)의 (i)을 $\gamma = i$에 쓰면 $M - iI_3$은 블록이 $J_2(0)$, $J_1(1 - 2i)$인 조르당 행렬이고, (6)의 (ii)에 의해 켤레 행렬 $\overline{M}$은 블록이 $J_2(-i)$, $J_1(1 + i)$인 조르당 행렬입니다([[complex-conjugate|켤레복소수]]).
:::

:::example[정수 위의 조르당 블록을 법 3 으로 옮긴 것]
$R = \mathbb{Z}$이면 $J_2(4) = \begin{pmatrix} 4 & 1 \\ 0 & 4 \end{pmatrix}$입니다. [[ring-homomorphism|환 준동형]]의 (7)의 (i)에 의해 각 정수 $a$를 [[integers-modulo-n|법 3의 정수]]의 동치류 $[a]$로 보내는 함수 $f : \mathbb{Z} \to \mathbb{Z}_3$은 환 준동형이고 $f(1) = [1]$입니다. (6)의 (ii)에 의해 $f(J_2(4)) = J_2([4]) = J_2([1])$이고, 성분으로 쓰면
$$
f(J_2(4)) = \begin{pmatrix} [1] & [1] \\ [0] & [1] \end{pmatrix}
$$
입니다. 한편 (6)의 (i)에 의해 $J_2(4) - 4I_2 = J_2(0)$이고, $J_2(0)(x_1, x_2) = (x_2, 0)$입니다((2)의 (iv)).
:::

:::counterexample[대각선 바로 아래에 1 이 있는 2 × 2 복소 행렬의 예]
$A = \begin{pmatrix} i & 0 \\ 1 & i \end{pmatrix}$는 이 항목의 뜻의 조르당 행렬이 아닙니다. (3)의 (i)에 의해 모든 조르당 행렬은 위삼각행렬인데, $A$의 $(2, 1)$ 성분은 $1 \ne 0$이기 때문입니다. $A$는 1 을 대각선 바로 아래에 두는 꼴의 블록이고, 그 전치행렬이 $J_2(i)$입니다.
:::

## 확인 질문

:::check[정수 위에서 블록이 J₁(2), J₁(2), J₂(2) 인 조르당 행렬의 ε 와 대각성분의 곱은?]
$p = (1, 1, 2)$이므로 $s_0 = 0$, $s_1 = 1$, $s_2 = 2$, $s_3 = 4$이고, 첫째·둘째 블록의 자리 $1$, $2$는 블록의 마지막 자리이므로 $\varepsilon = (0, 0, 1, 0)$입니다. 따라서 $(3, 4)$ 성분만 $1$이고 대각성분은 모두 $2$입니다. (3)의 (iv)에 의해 대각성분의 곱은 $2^1 \, 2^1 \, 2^2 = 16$입니다.
:::

:::check[블록이 J₂(1), J₁(2) 인 정수 조르당 행렬에서 D 를 diag(1, 2, 2) 로 바꾸면 DN = ND 인가?]
아닙니다. $N$은 블록이 $J_2(0)$, $J_1(0)$인 조르당 행렬이므로 $(1, 2)$ 성분만 $1$이고 나머지 성분은 $0$입니다. $D' = \operatorname{diag}(1, 2, 2)$라 하면 곱의 정의([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]])에서 $0$이 아닐 수 있는 항은 하나뿐이므로 $(D'N)_{1,2} = d'_{1,1} n_{1,2} = 1$이고 $(ND')_{1,2} = n_{1,2} d'_{2,2} = 2$입니다. 이 블록들의 $\delta$는 $(1, 1, 2)$이므로 (5)의 $D$는 $\operatorname{diag}(1, 1, 2)$이고, 그때는 같은 계산으로 두 값이 모두 $1$입니다. 첫째 블록 안의 두 대각성분이 같다는 것이 교환에 쓰입니다.
:::
