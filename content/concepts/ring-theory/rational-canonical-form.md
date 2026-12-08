---
title: 유리 표준형
title_en: Rational Canonical Form
aliases: [유리 표준형 정리, 블록 대각행렬, 프로베니우스 표준형, rational canonical form, Frobenius normal form, block diagonal matrix]
kind: theorem
field: ring-theory
msc: ["15A21", "13C05"]
level: undergrad
summary: 체 F 위의 정사각행렬은 모두, 대각선을 따라 동반행렬 C_{f₁}, …, C_{fₛ} 를 차례로 놓은 블록 대각행렬과 닮았다. 여기서 f₁ | f₂ | ⋯ | fₛ 는 그 행렬이 정하는 F[X]-가군의 모닉 불변 인자이고, 이런 꼴의 행렬로서 주어진 행렬과 닮은 것은 하나뿐이다. 따라서 두 행렬이 닮은 것은 유리 표준형이 같을 때이다. 직합의 성분마다 기저를 잡아 이어 붙이면 X 곱하기 사상의 행렬이 블록 대각행렬이 된다는 것을 함께 증명한다.
requires: [set, function, ring, field, ideal, polynomial-ring, degree-of-a-polynomial, euclidean-domain, matrix-over-a-ring, matrix-product-over-a-ring, matrix, block-triangular-determinant, vector-space-over-a-field, basis-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, jordan-block-over-a-ring, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring, companion-matrix, module, module-homomorphism, submodule, quotient-module, restriction-of-scalars, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, structure-theorem-invariant-factor-form, uniqueness-of-invariant-factors-of-modules, module-of-a-linear-map, similarity-and-isomorphism-of-modules, characteristic-matrix-presents-the-module, invariant-factors-and-minimal-polynomial]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Rational Heads Prevail 소절, Definition 'Block Diagonal Matrix'(def-block-diagonal-matrix), source/main.ptx:17851–17858; Theorem 'Rational Canonical Form'(thm-rcf), 17864–17891; 그 뒤의 remark, 17896–17901; Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(exe-back-to-mat_2times-2q), 17913–17927; Corollary 'Every Matrix Similar to Unique RCF Matrix'(cor-every-matrix-similar-to-unique-rcf-matrix), 17931–17934; Example 'Similarity Classes of $4\\times 4$ Matrices'(exe-similarity-classes-of-4times-4-matrices), 17939–17983; 'RCF and Cokernels' 앞의 remark, 17991–17995; Example 'Finding IFs and RCF'(exe-finding-ifs-and-rcf), 18095–18124; Qualifying Exams 부록, January 2023 절, Problem 6, 23869–23901; January 2022 절, Problem 6, 24958; May 2022 절, Problem 6, 24281; January 2019 절, Problem 6, 27878–27879"
    checked: original
    note: "출처 Definition 'Block Diagonal Matrix'(main.ptx:17854)는 정사각행렬 A_1, …, A_m 의 블록 대각행렬을 A_1 ⊕ ⋯ ⊕ A_m 으로 쓴다. 이 강의는 ⊕ 를 가군의 직합에 쓰므로 이 항목은 '블록이 차례로 B_1, …, B_r 인 블록 대각행렬'이라고 말로 쓰고, 자리는 조르당 행렬과 같은 첨수 s_k 로 정한다. 출처 Theorem 'Rational Canonical Form'(17868–17871)은 연산자 g 에 대하여 [g]_B^B = C(f_1) ⊕ ⋯ ⊕ C(f_s)(f_1 | ⋯ | f_s 는 차수 1 이상인 모닉)인 기저가 있고 이 행렬이 하나뿐이라고 진술한다. 출처의 증명은 각 F[x]/f_i 의 기저 {1, x, …, x^{deg(f_i)−1}} 을 차례로 늘어놓은 기저에서 x 곱하기 사상의 행렬이 C(f_1) ⊕ ⋯ ⊕ C(f_s) 라고 적고(17882–17886) 유일성은 'I will omit the details'(17891)라고만 한다. 이 항목의 (2)는 그 '차례로 늘어놓은 기저'의 행렬을 진술한 것이고, (4)는 생략된 유일성을 가군의 불변 인자의 유일성으로 증명한다. 출처의 C(f) 는 이 항목의 C_f 의 전치이고 기저도 1, x, … 대신 호너 기저를 쓴다(동반행렬 항목의 (3)). 출처 증명의 17877 은 'Corollary )' 로 가리키는 번호가 비어 있고, 17884 의 줄 수식은 B_{2\\} \\cup} 로 괄호가 어긋나 있으며, 17886 은 직합을 F[x]/(f_1) ⊕ ⋯ ⊕ F[x]/(f_k) 로 적는데 앞뒤의 첨수는 s 이다. 그 뒤의 remark(17898–17901)는 항등사상의 행렬이 모든 기저에서 I_n 이고 I_n 이 C(x − 1) ⊕ ⋯ ⊕ C(x − 1) 이라고 적는데, 확인 질문 'cI_n 의 유리 표준형은 무엇인가?'가 이것을 c 로 넓힌 것이다. Corollary 'Every Matrix Similar to Unique RCF Matrix'(17934)가 (3), (4)에 해당하고, (5)의 닮음 판정은 출처 Example 'Similarity Classes of $4\\times 4$ Matrices'(17948–17951)가 닮음류를 C(f_1) ⊕ ⋯ ⊕ C(f_k) 의 개수로 세는 근거이다. 그 예는 k = 3 인 경우를 p^3 으로 적어(17975) 합을 p^4 + p^2 + p^3 + p^3 + p 로 내는데(17983), 그 경우는 차수 1 인 모닉 f_1 의 p 가지와 차수 1 인 모닉 g 의 p 가지로 p^2 이고 합은 p^4 + p^3 + 2p^2 + p 이다. 예 '제곱이 단위행렬인 3 × 3 행렬'은 출처 Example 'Finding IFs and RCF'(18095–18124)의 행렬 A 와 같은 행렬이다. 출처는 xI_3 − A 의 스미스 표준형 diag(1, x − 1, x^2 − 1) 을 'messy row and column operations' 로 얻고(18110–18111) 그 뒤에 소행렬식의 gcd 로 다시 구한다(18118–18123). 이 예는 최소다항식과 특성다항식으로 구한다. 출처가 적은 유리 표준형(18114)은 이 항목의 것과 같은 행렬인데, C(x^2 − 1) 과 C_{X^2 − 1} 이 둘 다 대각성분이 0 이고 나머지가 1 인 대칭행렬이기 때문이다. Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(17921)의 유리 표준형 C(x^2 − 2x + 1) 은 행이 (0, −1), (1, 2) 이고 이 항목의 C_{X^2 − 2X + 1} 은 그 전치이다. 'RCF and Cokernels' 앞의 remark(17993–17995)는 연산자 g 의 불변 인자가 F[x]-가군 V_g 의 불변 인자와 같다고 적으며 (6)이 이에 해당한다. (5)의 (ㄱ)과 (ㄴ)의 동치는 출처 부록 Qualifying Exams 의 January 2022 Problem 6 풀이(24958)가 'Matrices are similar if and only if they share the same invariant factors' 로 쓰고, January 2023 Problem 6(23869–23901)은 이미 유리 표준형 꼴인 행렬 C((x − 2)^2) ⊕ C((x − 2)^2) 의 불변 인자를 블록에서 읽어(23894–23895) 닮음을 판정한다. 같은 부록 May 2022 Problem 6 의 풀이(24281)도 'Two matrices are similar if and only if they share the same invariant factors' 라 쓰고, January 2019 Problem 6 의 풀이(27878–27879)는 모든 행렬이 하나뿐인 유리 표준형 행렬과 닮으므로 불변 인자가 같은 두 행렬은 닮는다고 적어 (5)와 같은 사실을 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 상수 다항식, 부정원 $X$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. $F^n$, 표준 단위벡터 $e_k$, 행렬과 그 성분·열은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 좌표 동형사상 $C_{\mathcal{B}}$, 좌표벡터 $[v]_{\mathcal{B}}$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 자리 $s_k$, 첨수의 집합 $\Lambda$, 차례로 이어 붙인 열, 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 것이고, 동반행렬 $C_f$와 호너 기저는 [[companion-matrix|체 위의 동반행렬]]과 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 것이다. 가군의 직합 $\bigoplus$, 포함 $\iota_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 가군 $V_T$, $F^n_A$, $X$를 곱하는 사상 $\xi_M$, $\kappa$를 따라 본 벡터공간은 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것이며, $F[X]$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. $\mathcal{Z}(d; r)$과 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 것이다. $A \in M_{n \times n}(F)$에 대한 열 $f_1, \dots, f_s$는 [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 것, 곧 모든 항이 모닉인 $F^n_A$의 불변 인자의 열이다.

**블록 대각행렬.** $r$가 자연수이고 $p_1, \dots, p_r$가 자연수의 열이며, 환 위의 조르당 블록의 첨수로 $s_0 = 0$, $s_k = p_1 + \cdots + p_k$, $\Lambda$, $n = s_r$를 정하자. $1 \le k \le r$에서 $B_k \in M_{p_k \times p_k}(F)$라 하자. 환 위의 조르당 블록의 (1)의 (i)에 의해 $\{1, \dots, n\}$의 모든 원소는 $(k, i) \in \Lambda$인 $s_{k-1} + i$로 정확히 한 가지로 쓰인다. 그래서 모든 $(k, i), (k', j) \in \Lambda$에서 $(s_{k-1} + i,\ s_{k'-1} + j)$ 성분이, $k = k'$이면 $B_k$의 $(i, j)$ 성분이고 $k \ne k'$이면 $0$인 $M_{n \times n}(F)$의 원소가 정확히 하나 있다. 이 행렬을 블록이 차례로 $B_1, \dots, B_r$인 **블록 대각행렬**(block diagonal matrix)이라 한다.

**유리 표준형 꼴.** $t$가 자연수이고 $g_1, \dots, g_t$가 차수가 $1$ 이상인 모닉 다항식의 열로서 $1 \le i < t$에서 $g_i \mid g_{i+1}$이라 하자. 블록이 차례로 $C_{g_1}, \dots, C_{g_t}$인 블록 대각행렬을 **유리 표준형 꼴**의 행렬이라 한다. 그 크기는 $\deg g_1 + \cdots + \deg g_t$이다.

1. (블록 대각행렬의 열과 작은 경우) $D$가 블록이 차례로 $B_1, \dots, B_r$인 블록 대각행렬이라 하자.
   - (i) $(k, j) \in \Lambda$이고 $l = s_{k-1} + j$이면, $B_k$의 $(i, j)$ 성분을 $b^{(k)}_{i,j}$로 쓸 때
   $$
   De_l = \sum_{i=1}^{p_k} b^{(k)}_{i,j}\, e_{s_{k-1}+i}
   $$
   이다.
   - (ii) $r = 1$이면 $D = B_1$이다.
   - (iii) $\lambda_1, \dots, \lambda_r \in F$이면, 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬은 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 블록 대각행렬이다.
   - (iv) (실수의 경우) $F = \mathbb{R}$이고 $r = 2$이면 $D$는 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 블록으로 쓴 꼴로 $g = p_1$, $h = p_2$에 대하여 $D = \begin{pmatrix} B_1 & O \\ O & B_2 \end{pmatrix}$이고, 그 항목의 뜻에서 블록 대각행렬이다.
2. (이어 붙인 기저) $M_1, \dots, M_r$가 $F[X]$-가군의 열이고, 각 $k$에서 $\kappa$를 따라 본 벡터공간 $M_k$에 길이 $p_k$인 기저 $\mathcal{B}_k = b^{(k)}_1, \dots, b^{(k)}_{p_k}$가 있다고 하자. $N = \bigoplus_{k=1}^{r} M_k$로 두고, $(k, j) \in \Lambda$에서 $c_{s_{k-1}+j} = \iota_k(b^{(k)}_j)$인 $N$의 원소의 길이 $n$인 열을 $c$라 하자. 곧 $c$는 $\iota_1(\mathcal{B}_1), \dots, \iota_r(\mathcal{B}_r)$를 차례로 이어 붙인 열이다.
   - (i) $c$는 $\kappa$를 따라 본 벡터공간 $N$의 기저이다.
   - (ii) $[\xi_N]_c$는 블록이 차례로 $[\xi_{M_1}]_{\mathcal{B}_1}, \dots, [\xi_{M_r}]_{\mathcal{B}_r}$인 블록 대각행렬 $D$이다.
   - (iii) $N \cong F^n_D$이다. 특히 $B_k \in M_{p_k \times p_k}(F)$이고 $D$가 블록이 차례로 $B_1, \dots, B_r$인 블록 대각행렬이면 $\bigoplus_{k=1}^{r} F^{p_k}_{B_k} \cong F^n_D$이다.
3. (존재) $n$이 자연수이고 $A \in M_{n \times n}(F)$라 하자. 블록이 차례로 $C_{f_1}, \dots, C_{f_s}$인 블록 대각행렬 $R$은 유리 표준형 꼴의 $n \times n$ 행렬이고, $A$는 $R$와 닮았다. $R$을 $A$의 **유리 표준형**(rational canonical form)이라 한다.
4. (유일성) $A$가 유리 표준형 꼴의 $n \times n$ 행렬 $R'$과 닮았고, $R'$이 블록이 차례로 $C_{g_1}, \dots, C_{g_t}$인 블록 대각행렬이라 하자($g_1, \dots, g_t$는 유리 표준형 꼴의 정의의 열). 그러면 $t = s$이고 모든 $i$에서 $g_i = f_i$이며, $R'$은 $A$의 유리 표준형이다. 곧 $A$와 닮은 유리 표준형 꼴의 행렬은 $A$의 유리 표준형 하나뿐이다. 특히 유리 표준형 꼴의 행렬의 유리 표준형은 그 행렬 자신이다.
5. (닮음 판정) $A, B \in M_{n \times n}(F)$라 하자. 다음 셋은 서로 동치이다.
   - (ㄱ) $A$와 $B$는 닮았다.
   - (ㄴ) 모든 항이 모닉인 $F^n_A$의 불변 인자의 열과 $F^n_B$의 불변 인자의 열이 같다.
   - (ㄷ) $A$의 유리 표준형과 $B$의 유리 표준형이 같다.

   또 $A$의 유리 표준형 $R$에 대하여 $m_R = f_s$이고 $\det(R - XI_n) = (-1)^n f_1 \cdots f_s$이다. 여기서 $m_R$은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 최소다항식이다.
6. (선형사상) $V$가 $F$ 위의 유한차원 벡터공간이고 $\dim_F V = n \ge 1$이며 $T \in L(V, V)$, $\mathcal{B}$가 길이 $n$인 $V$의 기저이고 $R$이 $[T]_{\mathcal{B}}$의 유리 표준형이라 하자. 그러면 $[T]_{\mathcal{C}} = R$인 길이 $n$인 $V$의 기저 $\mathcal{C}$가 있다. 또 길이 $n$인 $V$의 기저 $\mathcal{C}'$에 대하여 $[T]_{\mathcal{C}'}$이 유리 표준형 꼴이면 $[T]_{\mathcal{C}'} = R$이다. 따라서 $R$은 $\mathcal{B}$에 의존하지 않는다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, divisibility, degree and monic polynomials are those of the entries on polynomial rings and degree. $F^n$, $e_k$, matrices with their entries and columns, matrix products, $L(V, V)$, $T_A$, $C_{\mathcal{B}}$, $[v]_{\mathcal{B}}$, $[T]_{\mathcal{B}}$ and similarity are those of the corresponding entries. The positions $s_k$, the index set $\Lambda$, concatenated sequences, Jordan blocks $J_p(\lambda)$ and Jordan matrices are those of the entry on Jordan blocks over a ring; $C_f$ and Horner bases are those of the entries on companion matrices and bases of quotients of polynomial rings. Direct sums $\bigoplus$ and inclusions $\iota_k$, modules $V_T$, $F^n_A$, the multiplication-by-$X$ map $\xi_M$, the vector space seen along $\kappa$, $F[X]$-homomorphisms and $\cong$, $\mathcal{Z}(d; r)$, the structure-theorem condition and sequences of invariant factors are those of the corresponding entries. For $A \in M_{n \times n}(F)$, the sequence $f_1, \dots, f_s$ is that of the entry on invariant factors and characteristic and minimal polynomials, that is, the sequence of invariant factors of $F^n_A$ all of whose terms are monic.

**Block diagonal matrices.** Let $r$ be a natural number, $p_1, \dots, p_r$ a sequence of natural numbers, and define $s_0 = 0$, $s_k = p_1 + \cdots + p_k$, $\Lambda$ and $n = s_r$ as in the entry on Jordan blocks over a ring. Let $B_k \in M_{p_k \times p_k}(F)$ for $1 \le k \le r$. By (1)(i) of that entry, every element of $\{1, \dots, n\}$ is written as $s_{k-1} + i$ with $(k, i) \in \Lambda$ in exactly one way. Hence there is exactly one element of $M_{n \times n}(F)$ whose $(s_{k-1} + i,\ s_{k'-1} + j)$ entry, for all $(k, i), (k', j) \in \Lambda$, is the $(i, j)$ entry of $B_k$ if $k = k'$ and $0$ if $k \ne k'$. This matrix is called the **block diagonal matrix** with blocks $B_1, \dots, B_r$ in order.

**Rational canonical shape.** Let $t$ be a natural number and $g_1, \dots, g_t$ a sequence of monic polynomials of degree at least $1$ with $g_i \mid g_{i+1}$ for $1 \le i < t$. The block diagonal matrix with blocks $C_{g_1}, \dots, C_{g_t}$ in order is called a matrix **in rational canonical shape**. Its size is $\deg g_1 + \cdots + \deg g_t$.

1. (Columns of block diagonal matrices; small cases) Let $D$ be the block diagonal matrix with blocks $B_1, \dots, B_r$.
   - (i) If $(k, j) \in \Lambda$ and $l = s_{k-1} + j$, then, writing $b^{(k)}_{i,j}$ for the $(i, j)$ entry of $B_k$,
   $$
   De_l = \sum_{i=1}^{p_k} b^{(k)}_{i,j}\, e_{s_{k-1}+i}.
   $$
   - (ii) If $r = 1$, then $D = B_1$.
   - (iii) If $\lambda_1, \dots, \lambda_r \in F$, the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ is the block diagonal matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$.
   - (iv) (The real case) If $F = \mathbb{R}$ and $r = 2$, then in the block form of the entry on determinants of block triangular matrices with $g = p_1$, $h = p_2$, we have $D = \begin{pmatrix} B_1 & O \\ O & B_2 \end{pmatrix}$, a block diagonal matrix in the sense of that entry.
2. (Concatenated bases) Let $M_1, \dots, M_r$ be a sequence of $F[X]$-modules such that, for each $k$, the vector space $M_k$ seen along $\kappa$ has a basis $\mathcal{B}_k = b^{(k)}_1, \dots, b^{(k)}_{p_k}$ of length $p_k$. Put $N = \bigoplus_{k=1}^{r} M_k$, and let $c$ be the sequence of length $n$ of elements of $N$ with $c_{s_{k-1}+j} = \iota_k(b^{(k)}_j)$ for $(k, j) \in \Lambda$; that is, $c$ is the concatenation of $\iota_1(\mathcal{B}_1), \dots, \iota_r(\mathcal{B}_r)$.
   - (i) $c$ is a basis of the vector space $N$ seen along $\kappa$.
   - (ii) $[\xi_N]_c$ is the block diagonal matrix $D$ with blocks $[\xi_{M_1}]_{\mathcal{B}_1}, \dots, [\xi_{M_r}]_{\mathcal{B}_r}$.
   - (iii) $N \cong F^n_D$. In particular, if $B_k \in M_{p_k \times p_k}(F)$ and $D$ is the block diagonal matrix with blocks $B_1, \dots, B_r$, then $\bigoplus_{k=1}^{r} F^{p_k}_{B_k} \cong F^n_D$.
3. (Existence) Let $n$ be a natural number and $A \in M_{n \times n}(F)$. The block diagonal matrix $R$ with blocks $C_{f_1}, \dots, C_{f_s}$ is an $n \times n$ matrix in rational canonical shape, and $A$ is similar to $R$. We call $R$ the **rational canonical form** of $A$.
4. (Uniqueness) Suppose $A$ is similar to an $n \times n$ matrix $R'$ in rational canonical shape, the block diagonal matrix with blocks $C_{g_1}, \dots, C_{g_t}$ (with $g_1, \dots, g_t$ as in the definition). Then $t = s$ and $g_i = f_i$ for all $i$, and $R'$ is the rational canonical form of $A$. That is, the only matrix in rational canonical shape similar to $A$ is the rational canonical form of $A$. In particular, the rational canonical form of a matrix in rational canonical shape is that matrix itself.
5. (Similarity criterion) Let $A, B \in M_{n \times n}(F)$. The following three conditions are equivalent.
   - (ㄱ) $A$ and $B$ are similar.
   - (ㄴ) The sequence of invariant factors of $F^n_A$ with monic terms equals that of $F^n_B$.
   - (ㄷ) The rational canonical forms of $A$ and $B$ are equal.

   Moreover, for the rational canonical form $R$ of $A$, $m_R = f_s$ and $\det(R - XI_n) = (-1)^n f_1 \cdots f_s$, where $m_R$ is the minimal polynomial of the entry on substituting a linear map into a polynomial over a field.
6. (Linear maps) Let $V$ be a finite-dimensional vector space over $F$ with $\dim_F V = n \ge 1$, $T \in L(V, V)$, $\mathcal{B}$ a basis of $V$ of length $n$, and $R$ the rational canonical form of $[T]_{\mathcal{B}}$. Then there is a basis $\mathcal{C}$ of $V$ of length $n$ with $[T]_{\mathcal{C}} = R$. Moreover, if $\mathcal{C}'$ is a basis of $V$ of length $n$ and $[T]_{\mathcal{C}'}$ is in rational canonical shape, then $[T]_{\mathcal{C}'} = R$. Hence $R$ does not depend on $\mathcal{B}$.
:::

## 직관

[[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (1)에 의해 $F^n_A$는 $F[X]/f_1F[X] \oplus \cdots \oplus F[X]/f_sF[X]$와 동형입니다. 직합의 성분마다 $X$를 곱하는 사상은 그 성분 안에서만 움직이므로, 성분마다 기저를 잡아 차례로 이어 붙이면 $X$ 곱하기의 행렬은 성분의 행렬을 대각선을 따라 늘어놓고 나머지를 $0$으로 채운 블록 대각행렬이 됩니다((2)). 성분 $F[X]/f_iF[X]$의 호너 기저에서 그 행렬은 동반행렬 $C_{f_i}$이므로, 이어 붙인 기저에서 $X$ 곱하기의 행렬은 블록이 $C_{f_1}, \dots, C_{f_s}$인 블록 대각행렬 $R$입니다. 가군이 동형이면 행렬이 닮으므로 $A$는 $R$과 닮습니다((3)).

블록이 동반행렬이고 나누어떨어짐의 순서로 놓였다는 조건이 붙으면 이런 행렬은 하나로 정해집니다((4)). 그런 행렬 $R'$이 $A$와 닮았다면 같은 논법으로 $F^n_A$가 $\mathcal{Z}(g_1, \dots, g_t; 0)$과 동형이 되고, 모닉 불변 인자의 열은 하나뿐이기 때문입니다. 이름의 "유리"는 $R$의 성분이 $A$의 성분에서 체의 연산만으로 나온다는 뜻입니다. 고윳값을 구하거나 특성다항식을 인수분해하지 않아도 되므로, 조르당 표준형과 달리 모든 체의 모든 정사각행렬에 유리 표준형이 있습니다.

## 증명

:::idea
(1)은 정의를 열마다, 성분마다 읽은 것이다. (2)는 직합이 포함의 상들의 내부 직합이라는 것으로 이어 붙인 열이 기저임을 보이고, $\iota_k$가 $X$ 곱하기와 바뀐다는 것으로 열을 계산한다. (3)은 (2)를 호너 기저에 쓴 것이고, (4)는 같은 계산으로 $F^n_A \cong \mathcal{Z}(g; 0)$을 얻어 불변 인자의 유일성을 쓴다. (5), (6)은 (3), (4)와 닮음의 추이성이다.
:::

:::hint
$\iota_k(b)$에 $X$를 곱하면 $\iota_k(Xb)$이다. $Xb = \xi_{M_k}(b)$를 $\mathcal{B}_k$의 일차결합으로 쓰고 $\iota_k$를 씌우면, 그 계수가 $c$의 어느 자리에 놓이는가?
:::

:::proof
**쓰는 사실.** "조르당의 (n)", "기저 행렬의 (n)", "직합의 (n)", "내부 직합의 (n)", "기저의 (n)", "가군의 (n)", "닮음의 (n)", "불변 인자의 (n)"은 차례로 [[jordan-block-over-a-ring|환 위의 조르당 블록]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], [[direct-sum-of-modules|가군의 유한 직합]], [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], [[independence-and-basis-of-modules|가군의 일차독립과 기저]], [[module-of-a-linear-map|선형사상이 정하는 가군]], [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]], [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (n)이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 행렬 $M$과 $e_l$의 곱 $Me_l$은 $M$의 $l$번째 열이고, [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 열이 모두 같은 두 행렬은 같다. 동형 $\cong$의 추이성은 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)이고, 닮음이 동치관계라는 것은 기저 행렬의 (7)이다.

**1의 증명.** (i) $1 \le m \le n$인 $m$을 $m = s_{k'-1} + i$($(k', i) \in \Lambda$)로 쓰자. $De_l$의 $m$번째 값은 $D$의 $(m, l)$ 성분이고, 정의에 의해 $k' = k$이면 $b^{(k)}_{i,j}$, $k' \ne k$이면 $0$이다. 오른쪽 $\sum_{i'=1}^{p_k} b^{(k)}_{i',j} e_{s_{k-1}+i'}$의 $m$번째 값은, 조르당의 (1)의 (i)의 유일성에 의해 $m = s_{k-1} + i'$인 $i'$이 있는 것은 정확히 $k' = k$일 때이고 그때 $i' = i$이므로, 역시 $k' = k$이면 $b^{(k)}_{i,j}$, $k' \ne k$이면 $0$이다.

(ii) $r = 1$이면 $s_0 = 0$, $n = p_1$이고 모든 자리가 $(1, i)$, $(1, j)$ 꼴이므로 $D$의 $(i, j)$ 성분은 $B_1$의 $(i, j)$ 성분이다.

(iii) $M$을 그 조르당 행렬, $D$를 그 블록 대각행렬이라 하고 $(k, j) \in \Lambda$, $l = s_{k-1} + j$라 하자. 조르당의 (2)의 (iii)에 의해 $J_{p_k}(\lambda_k)$의 $j$번째 열은 $j = 1$이면 $\lambda_k e_1$이고 $j \ge 2$이면 $e_{j-1} + \lambda_k e_j$이므로, (i)에 의해 $De_l$은 $j = 1$이면 $\lambda_k e_l$이고 $j \ge 2$이면 $e_{l-1} + \lambda_k e_l$이다. 이것은 조르당의 (3)의 (ii)의 $Me_l$과 같다. 열이 모두 같으므로 $M = D$이다.

(iv) [[matrix-over-a-ring|환 위의 행렬]]의 (7)에 의해 $M_{n \times n}(\mathbb{R})$의 원소는 [[matrix|행렬]]의 $n \times n$ 행렬과 같다. $g = p_1 = s_1$이므로 $i \le g$인 행은 $(1, i)$의 자리이고 $g < i$인 행은 $(2, i - g)$의 자리이며 열도 같다. 정의에 의해 $i, l \le g$이면 $D$의 $(i, l)$ 성분은 $B_1$의 $(i, l)$ 성분, $g < i$, $g < l$이면 $B_2$의 $(i - g, l - g)$ 성분이고, 나머지 두 경우에는 $0$이다. 이것은 블록 삼각행렬의 행렬식의 블록으로 쓴 꼴에서 $B = B_1$, $C = O$, $E = O$, $D = B_2$로 둔 것이고, 두 블록이 영행렬이므로 그 항목의 뜻에서 블록 대각행렬이다.

**2의 증명.** (i) 내부 직합의 (6)에 의해 $F[X]$-가군 $N$은 부분가군 $\operatorname{Ran}\iota_1, \dots, \operatorname{Ran}\iota_r$의 내부 직합이다. [[restriction-of-scalars|스칼라의 제한]]의 (5)의 (ii)에 의해 이 부분가군들은 $\kappa$를 따라 본 $N$의 부분가군이다. 내부 직합의 (2)의 (ii)의 조건은 $N$의 덧셈과 영원만으로 쓰인 조건이고, 두 쪽의 덧셈은 같으므로 $\kappa$를 따라 본 $N$도 이 부분가군들의 내부 직합이다. 직합의 (4)에 의해 $\iota_k$는 단사인 $F[X]$-준동형이므로 공역을 $\operatorname{Ran}\iota_k$로 둔 $\iota_k$는 $F[X]$-동형사상이고, [[module-homomorphism|가군 준동형]]의 (8)의 (i)에 의해 $\kappa$를 따라 본 준동형이기도 하고 전단사이므로 동형사상이다. 기저의 (6)의 (iv)에 의해 $\iota_k(\mathcal{B}_k)$는 $\kappa$를 따라 본 $\operatorname{Ran}\iota_k$의 기저이고, 기저의 (8)의 (iv)에 의해 그것들을 차례로 이어 붙인 $c$는 $\kappa$를 따라 본 $N$의 기저이다. 기저의 (9)에 의해 이것은 벡터공간 $N$의 기저이다.

(ii) $(k, j) \in \Lambda$, $l = s_{k-1} + j$라 하고, $[\xi_{M_k}]_{\mathcal{B}_k}$의 $(i, j)$ 성분을 $a_{i,j}$로 쓰자. 기저 행렬의 (2)와 (1)에 의해 $\xi_{M_k}(b^{(k)}_j) = \sum_{i=1}^{p_k} a_{i,j} b^{(k)}_i$이다. $\iota_k$는 $F[X]$-준동형이므로
$$
\begin{aligned}
\xi_N(c_l) &= X\iota_k(b^{(k)}_j) = \iota_k(Xb^{(k)}_j) \\
&= \sum_{i=1}^{p_k} a_{i,j}\, c_{s_{k-1}+i}
\end{aligned}
$$
이고, 기저 행렬의 (1)에 의해 $[\xi_N(c_l)]_c = \sum_{i=1}^{p_k} a_{i,j} e_{s_{k-1}+i}$이다. 기저 행렬의 (2)에 의해 이것이 $[\xi_N]_c$의 $l$번째 열이고, (1)의 (i)에 의해 $D$의 $l$번째 열과 같다. 열이 모두 같으므로 $[\xi_N]_c = D$이다.

(iii) 닮음의 (4)의 (iv)를 (i)의 기저 $c$에 쓰면 $N \cong F^n_{[\xi_N]_c} = F^n_D$이다. 특히 $M_k = F^{p_k}_{B_k}$이고 $\mathcal{B}_k$가 표준기저이면, 가군의 (3)의 (i)에 의해 $\xi_{M_k} = T_{B_k}$이고 기저 행렬의 (8)에 의해 $[T_{B_k}]_{\mathcal{B}_k} = B_k$이다.

**3의 증명.** 불변 인자의 (1)에 의해 $s \ge 1$이고 각 $f_i$는 차수가 $1$ 이상인 모닉 다항식이며 $f_i \mid f_{i+1}$이므로, $R$은 유리 표준형 꼴이고, 불변 인자의 (3)에 의해 그 크기 $\deg f_1 + \cdots + \deg f_s$는 $n$이다. $M_i = F[X]/f_iF[X]$로 두자. 가군의 (3)의 (ii)에 의해 $\kappa$를 따라 본 $M_i$는 몫환의 벡터공간이고 $\xi_{M_i} = \mu_X$이다. [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (5)의 (iii)에 의해 $f_i$의 호너 기저 $\mathcal{H}_i$는 길이 $\deg f_i$인 기저이고, [[companion-matrix|체 위의 동반행렬]]의 (3)에 의해 $[\mu_X]_{\mathcal{H}_i} = C_{f_i}$이다. (2)에 의해 $\bigoplus_{i=1}^{s} M_i \cong F^n_R$이다. 불변 인자의 (1)에 의해 $F^n_A \cong \mathcal{Z}(f_1, \dots, f_s; 0) = \bigoplus_{i=1}^{s} M_i$이므로 $F^n_A \cong F^n_R$이고, 닮음의 (3)에 의해 $A$와 $R$은 닮았다.

**4의 증명.** 3의 증명의 계산을 $g_1, \dots, g_t$에 하면 $F^n_{R'} \cong \bigoplus_{i=1}^{t} F[X]/g_iF[X] = \mathcal{Z}(g_1, \dots, g_t; 0)$이다. 닮음의 (3)에 의해 $F^n_A \cong F^n_{R'}$이므로 $F^n_A \cong \mathcal{Z}(g_1, \dots, g_t; 0)$이다. 각 $g_i$는 차수가 $1$ 이상이므로 영이 아니고 상수 다항식이 아니라 가역원이 아니며([[degree-of-a-polynomial|다항식의 차수]]의 (7)), $g_i \mid g_{i+1}$이므로 $g_1, \dots, g_t$와 $r = 0$은 구조 정리의 조건을 만족한다. 따라서 $g_1, \dots, g_t$는 모든 항이 모닉인 $F^n_A$의 불변 인자의 열이고, 불변 인자의 (1)의 유일성에 의해 $t = s$이고 모든 $i$에서 $g_i = f_i$이다. 그래서 $R'$은 블록이 차례로 $C_{f_1}, \dots, C_{f_s}$인 블록 대각행렬, 곧 $A$의 유리 표준형이다. 마지막 문장은 $R'$이 자기 자신과 닮았다는 것에 이 결론을 쓴 것이다.

**5의 증명.** (ㄴ)과 (ㄷ)의 동치: 유리 표준형은 열 $f_1, \dots, f_s$로 정해지므로 (ㄴ)이면 (ㄷ)이다. (ㄷ)이면 (3)에 의해 $A$는 $B$의 유리 표준형과 닮았으므로, (4)에 의해 $F^n_A$의 모닉 불변 인자의 열은 $B$의 유리 표준형을 만든 열, 곧 $F^n_B$의 것과 같다. (ㄱ)이면 $B$는 그 유리 표준형 $R_B$와 닮았으므로 닮음의 추이성에 의해 $A$도 $R_B$와 닮았고, (4)에 의해 $R_B$는 $A$의 유리 표준형이다. 그래서 (ㄷ)이다. (ㄷ)이면 $A$와 $B$가 같은 행렬과 닮았으므로 닮음의 추이성에 의해 (ㄱ)이다.

$R$은 $A$와 닮았으므로 (ㄱ)에서 (ㄴ)에 의해 $F^n_R$의 모닉 불변 인자의 열도 $f_1, \dots, f_s$이다. 불변 인자의 (2), (3)을 $R$에 쓰면 $m_R = f_s$이고 $\det(R - XI_n) = (-1)^n f_1 \cdots f_s$이다.

**6의 증명.** 닮음의 (1)에 의해 $V_T \cong F^n_{[T]_{\mathcal{B}}}$이고, (3)과 닮음의 (3)에 의해 $F^n_{[T]_{\mathcal{B}}} \cong F^n_R$이므로 $F[X]$-동형사상 $\varphi : F^n_R \to V_T$가 있다. 가군의 (5)에 의해 $\varphi$는 선형인 동형사상 $F^n \to V$이고 $\varphi \circ T_R = T \circ \varphi$이다. $\mathcal{C}$를 $c_l = \varphi(e_l)$인 열로 두면, 기저의 (6)의 (iv)를 $\kappa$를 따라 본 $F$-가군에 쓰고 기저의 (9)를 쓰면 $\mathcal{C}$는 길이 $n$인 $V$의 기저이다. $R$의 $(i, l)$ 성분을 $\rho_{i,l}$로 쓰면 $Tc_l = \varphi(Re_l) = \varphi\bigl(\sum_{i=1}^{n} \rho_{i,l} e_i\bigr) = \sum_{i=1}^{n} \rho_{i,l} c_i$이므로, 기저 행렬의 (1), (2)에 의해 $[T]_{\mathcal{C}}$의 $l$번째 열은 $R$의 $l$번째 열이고 $[T]_{\mathcal{C}} = R$이다. $[T]_{\mathcal{C}'}$이 유리 표준형 꼴이면, 기저 행렬의 (7)에 의해 $[T]_{\mathcal{C}'}$은 $[T]_{\mathcal{B}}$와 닮았으므로 (4)에 의해 $[T]_{\mathcal{C}'} = R$이다. 다른 기저 $\mathcal{B}'$에서 $[T]_{\mathcal{B}'}$의 유리 표준형 $R''$도 같은 까닭으로 $[T]_{\mathcal{C}''} = R''$인 기저 $\mathcal{C}''$가 있고, 이 행렬은 유리 표준형 꼴이므로 $R'' = R$이다.
:::

## 예시와 반례

:::example[제곱이 단위행렬인 3 × 3 행렬]
$F = \mathbb{Q}$이고
$$
A = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 하자. 직접 곱하면 $A^2 = I_3$이므로 $X^2 - 1$을 대입하면 $O$입니다. $A$는 $cI_3$ 꼴이 아니므로 $m_A$의 차수는 $1$이 아니고, $m_A$는 $X^2 - 1$을 나누는 차수 $2$인 모닉 다항식이므로 $m_A = X^2 - 1$입니다. 첫째 열 전개로 $\det(XI_3 - A) = (X - 1)(X^2 - 1)$입니다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (2)에 의해 $f_s = X^2 - 1$이고, (3)에 의해 $f_1 \cdots f_{s-1}(X^2 - 1) = (X - 1)(X^2 - 1)$입니다. $F[X]$는 정역이므로 $f_1 \cdots f_{s-1} = X - 1$이고, 각 $f_i$의 차수가 $1$ 이상이므로 $s = 2$, $f_1 = X - 1$입니다. 따라서 $A$의 유리 표준형은 블록이 차례로 $C_{X - 1} = (1)$, $C_{X^2 - 1}$인 블록 대각행렬
$$
R = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
$$
입니다.
:::

:::counterexample[블록의 순서를 바꾼 블록 대각행렬]
앞의 예의 두 블록을 거꾸로 놓은 블록 대각행렬
$$
R' = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
은 $A$와 닮았지만 유리 표준형 꼴이 아닙니다. (2)의 (iii)에 의해 $F^3_{R'} \cong F^2_{C_{X^2 - 1}} \oplus F^1_{C_{X - 1}}$이고 $F^3_{R} \cong F^1_{C_{X - 1}} \oplus F^2_{C_{X^2 - 1}}$입니다. [[direct-sum-of-modules|가군의 유한 직합]]의 (10)으로 두 성분의 순서를 바꾸면 두 직합은 동형이므로 $F^3_{R'} \cong F^3_R$이고, [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (3)에 의해 $R'$은 $R$과, 따라서 $A$와 닮았습니다. 그러나 열 $X^2 - 1, X - 1$에서 차수가 $2$인 $X^2 - 1$은 영이 아니고 차수가 $1$인 $X - 1$을 나누지 않으므로([[degree-of-a-polynomial|다항식의 차수]]의 (6)) 유리 표준형 꼴의 조건을 만족하지 않습니다. 블록 대각행렬의 블록은 순서를 바꿔도 닮은 행렬을 주므로, 유일성 (4)에는 나누어떨어짐의 순서가 꼭 필요합니다.
:::

## 확인 질문

:::check[cI_n 의 유리 표준형은 무엇인가?]
$cI_n$ 자신입니다. $X - c$를 대입하면 $O$이므로 $m_{cI_n}$은 $X - c$를 나누는 차수 $1$ 이상인 모닉 다항식, 곧 $X - c$입니다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (2)에 의해 모닉 불변 인자는 모두 $X - c$를 나누는 차수 $1$ 이상인 모닉 다항식이라 $X - c$이고, (3)의 차수의 합에 의해 $n$개입니다. $C_{X - c}$는 $1 \times 1$ 행렬 $(c)$이므로 유리 표준형은 블록이 모두 $(c)$인 블록 대각행렬이고, (1)의 (iii)과 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (4)의 (ii)에 의해 그것은 $\operatorname{diag}(c, \dots, c) = cI_n$입니다.
:::

:::check[diag(1, −1)은 유리 표준형 꼴인가?]
$F$에서 $1 + 1 \ne 0$이면 아닙니다. 블록이 $(1) = C_{X - 1}$, $(-1) = C_{X + 1}$인 블록 대각행렬이지만, 둘 다 차수 $1$인 모닉 다항식이라 $X - 1 \mid X + 1$이면 $X + 1 = X - 1$이 되어 $1 = -1$이기 때문입니다. $A = \operatorname{diag}(1, -1)$은 $(A - I_2)(A + I_2) = O$이고 $cI_2$ 꼴이 아니므로 $m_A = X^2 - 1$이고 차수가 $2$입니다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (6)에 의해 유리 표준형은 $C_{X^2 - 1} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$입니다. $1 + 1 = 0$이면 $-1 = 1$이라 이 행렬은 $I_2$이고, 앞의 확인 질문대로 그 자신이 유리 표준형입니다.
:::
