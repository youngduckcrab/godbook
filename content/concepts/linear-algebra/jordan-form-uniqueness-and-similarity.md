---
title: 조르당 꼴의 유일성과 닮음 판정
title_en: Uniqueness of the Jordan Form and the Similarity Criterion
aliases: [조르당 표준형의 유일성, 닮음의 판정, 계수로 하는 닮음 판정, uniqueness of Jordan normal form, similarity of matrices via ranks]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 선형사상 T 의 조르당 기저에서, 실수 μ 에 대한 T − μ 의 k 제곱의 계수를 사슬의 길이로 계산해, μ 에 속하고 길이가 k 인 사슬의 개수가 T − μ 의 거듭제곱의 핵의 차원으로 정해진다는 것을 보인다. 그래서 조르당 기저의 고윳값별·길이별 사슬의 개수는 기저를 어떻게 잡든 같고, 특성다항식이 완전히 인수분해되는 두 n × n 행렬이 닮은 것은 정확히 모든 실수 λ 와 1 ≤ k ≤ n 에서 (A − λI) 의 k 제곱과 (B − λI) 의 k 제곱의 계수가 같을 때이다. 준비로 조르당 사슬의 모임에서 사슬마다 앞부분을 잘라 낸 것들이 일차독립이라는 것과, 개수가 같은 두 번호 열 사이의 전단사를 둔다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, power-set, cartesian-product, prime-number, well-ordering-principle, real-function-space, real-number-arithmetic, vector-space, subspace, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, dimension, dimension-of-subspace, linear-map, linear-maps-form-a-vector-space, kernel-and-range, rank-and-nullity, rank-nullity-theorem, injective-iff-surjective-equal-dimension, linear-map-determined-by-basis, isomorphism, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, independent-subspaces, concatenating-bases, matrix, matrix-vector-product, matrix-of-a-linear-map, matrix-product, matrix-product-properties, invertible-matrix, inverse-matrix-properties, matrix-in-bases, change-of-basis-and-similarity, rank-of-a-matrix, eigenvalue-iff-root, algebraic-multiplicity, split-characteristic-polynomial, power-of-linear-map, polynomial-on-eigenvectors-and-invariant-subspaces, minimal-polynomial-of-linear-map, kernels-of-powers, generalized-eigenspace, dimension-of-generalized-eigenspace, minimal-polynomial-and-depth, finite-preimages-lemma, jordan-block, jordan-chain, chain-counts-and-kernel-dimensions, jordan-normal-form]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, 4.3 Dot diagrams. Uniqueness of the Jordan canonical form, pp.269–271; 5절 Jordan decomposition theorem 의 Theorem 5.1 뒤 문단과 5.1 Remarks about computing Jordan canonical basis, pp.272–273"
    checked: original
    note: "출처 4.3절(pp.269–271)은 멱영 연산자에 대하여 점 그림의 k 번째 줄의 점의 개수가 거듭제곱의 핵의 차원으로 정해지므로 블록의 순서를 정하면 조르당 표준형이 하나로 정해진다고 결론짓는다. 그 가운데 A^k 가 점 그림의 위 k 줄을 지운다는 것은 'it is not hard to see' 라고 적는다(chain-counts-and-kernel-dimensions 의 메모). 출처 5.1절(p.273)은 고윳값 λ 마다 Ker(A − λI)^k 를, 또는 (A − λI)^k 의 계수를 차례로 계산해 일반화된 고유공간 위의 멱영사상에 4.4절의 절차를 쓴다고 적는다. 이 항목의 (2)와 (3)은 일반화된 고유공간으로 제한하지 않고 T 의 조르당 기저 전체에서 (T − μ i_V)^k 의 계수를 사슬의 길이로 계산한다. μ 에 속하지 않는 사슬의 생성 위에서 (T − μ i_V)^k 가 전단사라는 것은 generalized-eigenspace 의 (4)의 (ii)로 보인다. (5)의 '블록의 순서만 다르다'는 출처의 'if we agree on the order of the blocks' 를 순서를 정하지 않고 전단사 σ 로 진술한 것이다. (6)의 닮음 판정은 출처 9장에 정리로 나오지 않는다(9장에서 'similar', 'equivalen', 'conjugat' 를 찾으면 나오는 곳(pp.254–256, 259, 267, 270, 271)에 닮음 판정은 없다. 9장의 연습문제는 1절과 2절 끝(pp.256, 258)에만 있다)."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 th:JordanForm 뒤 remark, src/jc/jc4.tex:2902–2914; IV.2 연습문제, src/jc/jc4.tex:4284–4318, 4380–4428, 4456–4478; III.2 연습문제, src/jc/jc3.tex:2019–2037"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. jc4.tex:2902–2914 의 remark 는 Jordan form 이 닮음의 표준형이 되려면 하나로 정해져야 하고, 블록을 정해진 순서로 놓으면 그렇게 할 수 있다고 적는다. 이 항목의 (5)는 순서를 정하지 않고 고윳값과 길이를 지키는 전단사로 진술한다. 연습문제(jc4.tex:4284–4318)는 두 2 × 2 행렬이 닮았는지를 특성다항식과 (T + I) 의 거듭제곱의 계산으로 정하게 하고, 연습문제(jc4.tex:4380–4428)는 고윳값이 −3 과 4 뿐인 3 × 3 행렬의 닮음 부류의 개수를 Jordan form 을 세어 구하며, 연습문제(jc4.tex:4456–4478)는 특성다항식과 최소다항식이 같아도 닮지 않은 두 4 × 4 행렬을 든다. 셋 다 (6)과 (7)을 쓰는 물음이다. 반례 '특성다항식과 고유공간의 차원이 같고 닮지 않은 두 행렬의 예'는 연습문제(jc4.tex:4456–4478)와 같은 발상(블록 J₂(3), J₂(3) 과 J₂(3), J₁(3), J₁(3) 의 4 × 4 조르당 꼴이 특성다항식과 최소다항식이 같고 닮지 않았다)이고, III.2 연습문제(jc3.tex:2019–2037)도 고윳값이 0 뿐인 2 × 2 영행렬과 영이 아닌 멱영행렬이 닮지 않았음을 든다. 예시 '고윳값과 사슬의 길이가 같은 두 조르당 기저'는 (6)의 (iii)에서 (i)로 가는 동형사상을 만드는 계산이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(p_A = (2 − t)³ 인 3 × 3 의 세 부류를 rank 로 대조, 판정의 두 방향, V = {0} 의 빈 모임). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. $T$의 조르당 사슬의 모임 $(\lambda, p, b)$, 그 이어 붙인 열, 자리 $s_i$와 첨수의 집합 $\Lambda$, $T$의 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다. 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], 계수 $\operatorname{rank}$는 [[rank-and-nullity|계수와 퇴화차수]]와 [[rank-of-a-matrix|행렬의 계수]], 생성은 [[linear-combination-and-span|일차결합과 생성]], 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]], 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. 일반화된 고유공간 $G_\mu(T)$와 깊이는 [[generalized-eigenspace|일반화된 고유공간]], 최소다항식 $m_T$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]], 두 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]], 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이다.

$T$의 조르당 사슬 $R$개의 모임 $(\lambda, p, b)$($R \ge 1$)의 $i$번째 사슬을 $b_{i,1}, \dots, b_{i,p_i}$로 쓴다. 실수 $\mu$와 자연수 $k$에 대하여 $\mu$에 속하고 길이가 $k$ 이상인 사슬, 정확히 $k$인 사슬의 번호의 집합을
$$
\begin{aligned}
P_{\mu,\ge k} &= \{i \in \{1, \dots, R\} : \\
&\qquad \lambda_i = \mu,\ p_i \ge k\}, \\
P_{\mu,=k} &= \{i \in \{1, \dots, R\} : \\
&\qquad \lambda_i = \mu,\ p_i = k\}
\end{aligned}
$$
로 쓴다. $0$ 이상인 정수 $k$와 $i \in \{1, \dots, R\}$에 대하여 정수 $t^{(\mu,k)}_i$를, $\lambda_i = \mu$이고 $p_i > k$이면 $p_i - k$, $\lambda_i = \mu$이고 $p_i \le k$이면 $0$, $\lambda_i \ne \mu$이면 $p_i$로 정한다. $i$번째 항이 $\lambda_i = \mu$일 때 $p_i$, 그 밖에는 $0$인 길이 $R$인 실수의 열의 합을 **$\mu$에 속하는 사슬의 길이의 합**이라 한다.

1. (사슬의 앞부분들의 생성) $(\lambda, p, b)$가 $T$의 조르당 사슬 $R$개의 모임이고 그 이어 붙인 열이 [[linear-independence|일차독립]]이라 하자. $t_1, \dots, t_R$이 모든 $i$에서 $0 \le t_i \le p_i$인 정수의 열이고 $U_i = \operatorname{span}(b_{i,1}, \dots, b_{i,t_i})$($t_i = 0$이면 $\{0_V\}$)라 하자. 그러면 부분공간들 $U_1, \dots, U_R$은 일차독립이고, $t_i \ge 1$이면 $b_{i,1}, \dots, b_{i,t_i}$는 $U_i$의 [[basis|기저]]이며, $U_1 + \cdots + U_R$은 유한차원이고 그 차원은 $t_1 + \cdots + t_R$이다.
2. (거듭제곱의 계수) $(\lambda, p, b)$가 사슬 $R$개로 된 $T$의 조르당 기저이고 $\mu$가 실수, $k \ge 0$이 정수이면
   $$
   \begin{aligned}
   &\operatorname{rank}(T - \mu\, i_V)^k \\
   &\quad = t^{(\mu,k)}_1 + \cdots + t^{(\mu,k)}_R
   \end{aligned}
   $$
   이다.
3. (고윳값별·길이별 개수) $(\lambda, p, b)$가 사슬 $R$개로 된 $T$의 조르당 기저이고 $\mu$가 실수라 하자. $0$ 이상인 정수 $k$에 대하여 $d_k = \dim \operatorname{Ker}(T - \mu\, i_V)^k$로 두면, 모든 자연수 $k$에서
   $$
   \begin{aligned}
   |P_{\mu,\ge k}| &= d_k - d_{k-1}, \\
   |P_{\mu,=k}| &= 2d_k - d_{k-1} - d_{k+1}
   \end{aligned}
   $$
   이다. 또 다음이 성립한다.
   - (i) $\mu$에 속하는 사슬의 개수 $|P_{\mu,\ge 1}|$은 $T$에서 $\mu$의 기하적 중복도이다.
   - (ii) $\mu$에 속하는 사슬의 길이의 합은 $\dim G_\mu(T)$이고, $T$에서 $\mu$의 대수적 중복도이다.
   - (iii) $\mu$가 $T$의 고윳값이고 그 깊이가 $e$이면, $\lambda_i = \mu$이고 $p_i = e$인 $i$가 있고, $\lambda_i = \mu$인 모든 $i$에서 $p_i \le e$이다. 곧 $\mu$에 속하는 가장 긴 사슬의 길이는 깊이 $e$이고, 이것은 $m_T$에서 $X - \mu$의 지수이다.
4. (고윳값과 길이를 지키는 전단사) $R$, $R'$이 자연수이고 $\lambda$, $\lambda'$이 각각 길이 $R$, $R'$인 실수의 열, $p$, $p'$이 각각 길이 $R$, $R'$인 자연수의 열이라 하자. 모든 실수 $\mu$와 모든 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \in \{1, \dots, R\} : \\
   &\qquad \lambda_i = \mu,\ p_i = k\}| \\
   &\quad = |\{i \in \{1, \dots, R'\} : \\
   &\qquad \lambda'_i = \mu,\ p'_i = k\}|
   \end{aligned}
   $$
   이면, $R = R'$이고 모든 $i$에서 $\lambda'_{\sigma(i)} = \lambda_i$, $p'_{\sigma(i)} = p_i$인 [[injective-surjective-bijective|전단사]] $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$가 있다.
5. (유일성) $(\lambda, p, b)$와 $(\lambda', p', b')$이 각각 사슬 $R$개, $R'$개로 된 $T$의 조르당 기저이고 $P'_{\mu,=k}$를 $(\lambda', p', b')$에 대해 같은 방법으로 정한 집합이라 하자. 그러면 모든 실수 $\mu$와 자연수 $k$에서 $|P_{\mu,=k}| = |P'_{\mu,=k}|$이고, 따라서 (4)에 의해 $R = R'$이며 모든 $i$에서 $\lambda'_{\sigma(i)} = \lambda_i$, $p'_{\sigma(i)} = p_i$인 전단사 $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$가 있다.
6. (닮음 판정) $n$이 자연수이고 $A$, $B$가 $n \times n$ [[matrix|행렬]]이며 $p_A$, $p_B$가 [[split-characteristic-polynomial|완전히 인수분해된다]]고 하자. $T_A$, $T_B$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다. 다음 세 조건은 서로 동치이다.
   - (i) $A$와 $B$는 닮았다.
   - (ii) 모든 실수 $\lambda$와 $1 \le k \le n$인 모든 정수 $k$에서 $\operatorname{rank}(A - \lambda I_n)^k = \operatorname{rank}(B - \lambda I_n)^k$이다.
   - (iii) $T_A$의 조르당 기저 $(\lambda, p, b)$(사슬 $R$개)와 $T_B$의 조르당 기저 $(\lambda', p', b')$(사슬 $R'$개)가 있어, $R = R'$이고 모든 $i$에서 $\lambda'_{\sigma(i)} = \lambda_i$, $p'_{\sigma(i)} = p_i$인 전단사 $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$가 있다.
   
   또 (i)이면 $T_A$의 모든 조르당 기저와 $T_B$의 모든 조르당 기저에 대하여 (iii)의 $R = R'$과 전단사 $\sigma$가 있다. (i)에서 (ii)로 가는 것은 $p_A$, $p_B$에 대한 가정 없이, $0$ 이상인 모든 정수 $k$에서 성립한다.
7. (조르당 행렬) $n$이 자연수이고 $M$, $M'$이 각각 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$와 $J_{p'_1}(\lambda'_1), \dots, J_{p'_{R'}}(\lambda'_{R'})$인 $n \times n$ 조르당 행렬이라 하자. $M$과 $M'$이 닮은 것은 정확히 $R = R'$이고 모든 $i$에서 $\lambda'_{\sigma(i)} = \lambda_i$, $p'_{\sigma(i)} = p_i$인 전단사 $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$가 있을 때이다. 특히 $n \times n$ 행렬 $A$가 가역행렬 $Q$, $Q'$에 대하여 $A = QMQ^{-1} = Q'M'Q'^{-1}$이면 그런 전단사가 있다. 곧 $A$와 닮은 조르당 행렬은 블록의 순서를 빼면 하나로 정해진다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and $T \in L(V, V)$. Collections $(\lambda, p, b)$ of Jordan chains of $T$, their concatenated sequences, the positions $s_i$ and index sets $\Lambda$, and Jordan bases of $T$ are as in the entry on Jordan chains, and Jordan matrices are as in the entry on Jordan blocks and Jordan matrices. Powers are as in the entry on powers of linear maps and matrices, rank as in the entries on rank and nullity and on the rank of a matrix, span as in the entry on linear combinations and span, sums and independence of sequences of subspaces as in the entry on independent subspaces, and the number of elements $|X|$ as in its entry. Generalized eigenspaces $G_\mu(T)$ and depths are as in the entry on generalized eigenspaces, the minimal polynomial $m_T$ as in its entry, the two multiplicities as in their entry, and similarity as in the entry on change of basis and similar matrices.

For a collection $(\lambda, p, b)$ of $R$ Jordan chains of $T$ ($R \ge 1$), we write the $i$th chain as $b_{i,1}, \dots, b_{i,p_i}$. For a real number $\mu$ and a natural number $k$ we write the sets of indices of chains belonging to $\mu$ of length at least $k$ and of length exactly $k$ as
$$
\begin{aligned}
P_{\mu,\ge k} &= \{i \in \{1, \dots, R\} : \\
&\qquad \lambda_i = \mu,\ p_i \ge k\}, \\
P_{\mu,=k} &= \{i \in \{1, \dots, R\} : \\
&\qquad \lambda_i = \mu,\ p_i = k\}.
\end{aligned}
$$
For an integer $k \ge 0$ and $i \in \{1, \dots, R\}$ we define the integer $t^{(\mu,k)}_i$ to be $p_i - k$ if $\lambda_i = \mu$ and $p_i > k$, $0$ if $\lambda_i = \mu$ and $p_i \le k$, and $p_i$ if $\lambda_i \ne \mu$. The sum of the sequence of real numbers of length $R$ whose $i$th term is $p_i$ if $\lambda_i = \mu$ and $0$ otherwise is called the **sum of the lengths of the chains belonging to $\mu$**.

1. (Spans of initial parts of chains) Let $(\lambda, p, b)$ be a collection of $R$ Jordan chains of $T$ whose concatenated sequence is linearly independent. Let $t_1, \dots, t_R$ be a sequence of integers with $0 \le t_i \le p_i$ for all $i$, and let $U_i = \operatorname{span}(b_{i,1}, \dots, b_{i,t_i})$ ($\{0_V\}$ if $t_i = 0$). Then the subspaces $U_1, \dots, U_R$ are linearly independent, $b_{i,1}, \dots, b_{i,t_i}$ is a basis of $U_i$ when $t_i \ge 1$, and $U_1 + \cdots + U_R$ is finite-dimensional of dimension $t_1 + \cdots + t_R$.
2. (Ranks of powers) If $(\lambda, p, b)$ is a Jordan basis of $T$ with $R$ chains, $\mu$ is a real number, and $k \ge 0$ is an integer, then
   $$
   \begin{aligned}
   &\operatorname{rank}(T - \mu\, i_V)^k \\
   &\quad = t^{(\mu,k)}_1 + \cdots + t^{(\mu,k)}_R.
   \end{aligned}
   $$
3. (Numbers by eigenvalue and length) Let $(\lambda, p, b)$ be a Jordan basis of $T$ with $R$ chains and $\mu$ a real number. With $d_k = \dim \operatorname{Ker}(T - \mu\, i_V)^k$ for integers $k \ge 0$, for every natural number $k$
   $$
   \begin{aligned}
   |P_{\mu,\ge k}| &= d_k - d_{k-1}, \\
   |P_{\mu,=k}| &= 2d_k - d_{k-1} - d_{k+1}.
   \end{aligned}
   $$
   Moreover:
   - (i) The number $|P_{\mu,\ge 1}|$ of chains belonging to $\mu$ is the geometric multiplicity of $\mu$ in $T$.
   - (ii) The sum of the lengths of the chains belonging to $\mu$ is $\dim G_\mu(T)$, which is the algebraic multiplicity of $\mu$ in $T$.
   - (iii) If $\mu$ is an eigenvalue of $T$ of depth $e$, then there is an $i$ with $\lambda_i = \mu$ and $p_i = e$, and $p_i \le e$ for every $i$ with $\lambda_i = \mu$. That is, the length of the longest chain belonging to $\mu$ is the depth $e$, which is the exponent of $X - \mu$ in $m_T$.
4. (A bijection preserving eigenvalues and lengths) Let $R$, $R'$ be natural numbers, $\lambda$, $\lambda'$ sequences of real numbers of lengths $R$, $R'$, and $p$, $p'$ sequences of natural numbers of lengths $R$, $R'$. If for every real number $\mu$ and every natural number $k$
   $$
   \begin{aligned}
   &|\{i \in \{1, \dots, R\} : \\
   &\qquad \lambda_i = \mu,\ p_i = k\}| \\
   &\quad = |\{i \in \{1, \dots, R'\} : \\
   &\qquad \lambda'_i = \mu,\ p'_i = k\}|,
   \end{aligned}
   $$
   then $R = R'$ and there is a bijection $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$ with $\lambda'_{\sigma(i)} = \lambda_i$ and $p'_{\sigma(i)} = p_i$ for all $i$.
5. (Uniqueness) Let $(\lambda, p, b)$ and $(\lambda', p', b')$ be Jordan bases of $T$ with $R$ and $R'$ chains, and let $P'_{\mu,=k}$ be the sets defined in the same way for $(\lambda', p', b')$. Then $|P_{\mu,=k}| = |P'_{\mu,=k}|$ for every real number $\mu$ and natural number $k$; hence, by (4), $R = R'$ and there is a bijection $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$ with $\lambda'_{\sigma(i)} = \lambda_i$ and $p'_{\sigma(i)} = p_i$ for all $i$.
6. (Similarity criterion) Let $n$ be a natural number and $A$, $B$ be $n \times n$ matrices such that $p_A$ and $p_B$ split. $T_A$, $T_B$ are as in (2) of the entry on matrix–vector products. The following three conditions are equivalent.
   - (i) $A$ and $B$ are similar.
   - (ii) $\operatorname{rank}(A - \lambda I_n)^k = \operatorname{rank}(B - \lambda I_n)^k$ for every real number $\lambda$ and every integer $k$ with $1 \le k \le n$.
   - (iii) There are a Jordan basis $(\lambda, p, b)$ of $T_A$ ($R$ chains) and a Jordan basis $(\lambda', p', b')$ of $T_B$ ($R'$ chains) such that $R = R'$ and there is a bijection $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$ with $\lambda'_{\sigma(i)} = \lambda_i$ and $p'_{\sigma(i)} = p_i$ for all $i$.

   Moreover, if (i) holds, then for every Jordan basis of $T_A$ and every Jordan basis of $T_B$ we have $R = R'$ and a bijection $\sigma$ as in (iii). The implication from (i) to (ii) holds without the assumption on $p_A$, $p_B$, and for every integer $k \ge 0$.
7. (Jordan matrices) Let $n$ be a natural number and $M$, $M'$ the $n \times n$ Jordan matrices with blocks $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$ and $J_{p'_1}(\lambda'_1), \dots, J_{p'_{R'}}(\lambda'_{R'})$ in this order. $M$ and $M'$ are similar exactly when $R = R'$ and there is a bijection $\sigma : \{1, \dots, R\} \to \{1, \dots, R\}$ with $\lambda'_{\sigma(i)} = \lambda_i$ and $p'_{\sigma(i)} = p_i$ for all $i$. In particular, if an $n \times n$ matrix $A$ satisfies $A = QMQ^{-1} = Q'M'Q'^{-1}$ for invertible matrices $Q$, $Q'$, such a bijection exists. That is, the Jordan matrix similar to $A$ is unique up to the order of the blocks.
:::

## 직관

조르당 기저에서 $T - \mu\, i_V$를 거듭 적용하면, $\mu$에 속하는 사슬은 [[chain-counts-and-kernel-dimensions|조르당 사슬의 길이별 개수]]에서처럼 끝에서 하나씩 깎여 나가고, 다른 고윳값에 속하는 사슬은 하나도 깎이지 않습니다. 다른 고윳값의 사슬이 생성하는 부분공간 위에서는 $T - \mu\, i_V$가 거꾸로 되돌릴 수 있는 사상이기 때문입니다. 그래서 계수를 세면 $\mu$에 속하는 사슬만 길이의 정보를 남기고, 멱영사상의 경우와 같은 셈으로 $\mu$에 속하고 길이가 $k$인 사슬의 개수를 핵의 차원으로 읽을 수 있습니다((3)).

핵의 차원은 $T$만으로 정해지므로, 조르당 기저를 어떻게 잡든 고윳값별·길이별 개수는 같습니다. 두 기저의 사슬을 "고윳값과 길이가 같은 것끼리" 짝지으면 전단사가 생기고((4), (5)), 이 전단사를 따라 사슬의 벡터를 하나씩 옮기는 동형사상이 두 사상을 맞바꿉니다. 행렬로 말하면, 특성다항식이 완전히 인수분해되는 두 행렬이 닮았는지는 모든 $\lambda$와 $k$에서 $(A - \lambda I_n)^k$의 계수만 비교하면 압니다((6)). 비유하면, 같은 종류의 블록을 같은 개수만큼 가진 두 장난감 성은 블록을 놓는 순서만 다를 뿐 같은 재료로 지은 것과 같습니다. 블록의 종류가 고윳값과 길이의 쌍이고, "같은 개수"가 (4)의 가정입니다.

## 증명

:::idea
(2)는 사슬마다 $(T - \mu\, i_V)^k$의 상을 계산하고 (1)로 차원을 더한다. (3)은 [[chain-counts-and-kernel-dimensions|조르당 사슬의 길이별 개수]]의 (3), (4)와 같은 셈이다. (4)는 고윳값과 길이가 같은 번호들의 집합마다 전단사를 잡아 붙인다. (6)은 계수가 같으면 (3)으로 개수가 같고, (4)의 전단사로 사슬끼리 옮기는 동형사상을 만든다.
:::

:::hint
$\lambda_i \ne \mu$인 사슬의 생성 $E$는 일반화된 고유공간 $G_{\lambda_i}(T)$에 들어 있습니다. [[generalized-eigenspace|일반화된 고유공간]]의 (4)의 (ii)에 의해 $(T - \mu\, i_V)^k$는 $E$ 위에서 단사이고, $E$는 이 사상으로 자기 자신에 들어갑니다.
:::

:::hint
(4)의 전단사를 조각마다 따로 잡으면, 같은 조각에 든 두 번호에 서로 다른 전단사를 쓰게 될 수 있습니다. 조각의 가장 작은 번호로 "그 조각의 전단사"를 정하십시오.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 인용하고, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다. [[jordan-chain|조르당 사슬]]을 "사슬 항목", [[generalized-eigenspace|일반화된 고유공간]]을 "일반화 항목", [[chain-counts-and-kernel-dimensions|조르당 사슬의 길이별 개수]]를 "셈 항목"이라 부른다. 모임의 $i$번째 사슬 $b_{i,1}, \dots, b_{i,p_i}$는 사슬 항목의 정의에 의해 $\lambda_i$에 속하는 $T$의 조르당 사슬, 곧 $T - \lambda_i\, i_V$의 조르당 사슬이고, 이것을 $\mathcal{B}_i$로 쓴다.

**(1).** 모든 $i$에서 $u_i \in U_i$이고 $u_1 + \cdots + u_R = 0_V$라 하자. [[linear-combination-and-span|생성]]의 정의에 의해 $u_i = \alpha_{i,1} b_{i,1} + \cdots + \alpha_{i,t_i} b_{i,t_i}$인 길이 $t_i$인 실수의 열 $\alpha_{i,\cdot}$가 있다([[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)로 이 열들을 한꺼번에 잡는다). $\Lambda$ 위의 실수값 함수 $\gamma$를 $l \le t_i$이면 $\gamma_{i,l} = \alpha_{i,l}$, $t_i < l \le p_i$이면 $\gamma_{i,l} = 0$으로 두고([[real-function-space|(G)]]), [[concatenating-bases|이어 붙인 기저]]의 (2)의 (iii)을 벡터공간 $\mathbb{R}$에 써서 $\delta_{s_{i-1}+l} = \gamma_{i,l}$인 길이 $s_R$인 실수의 열 $\delta$를 잡자. $i$번째 항이 $\gamma_{i,l} b_{i,l}$인 길이 $p_i$인 열의 합을 $w_i$라 하면, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H2)와 (C3)에 의해(뒤의 $p_i - t_i$개의 항은 계수가 $0$이다) $w_i = u_i$이다. 사슬 항목의 (4)의 (ii)에 의해 이어 붙인 열 $c$에 대하여 $\delta_1 c_1 + \cdots + \delta_{s_R} c_{s_R} = w_1 + \cdots + w_R = 0_V$이고, $c$가 일차독립이므로 모든 $\delta_m = 0$이다. 이어 붙인 기저의 (2)의 (ii)에 의해 모든 $(i, l) \in \Lambda$는 어떤 자리 $s_{i-1} + l$에 놓이므로 모든 $\alpha_{i,l} = 0$이고, (C3)에 의해 모든 $u_i = 0_V$이다. 따라서 $U_1, \dots, U_R$은 일차독립이다.

$t_i \ge 1$이면 사슬 항목의 (2)의 (i)에 의해 $b_{i,1}, \dots, b_{i,t_i}$는 $T - \lambda_i\, i_V$의 조르당 사슬이고, 그 (3)의 (i)에 의해 일차독립이며 $U_i$를 생성하므로 [[basis-iff-independent-and-spanning|기저의 판정]]에 의해 $U_i$의 기저이다. $t_i = 0$이면 $U_i = \{0_V\}$이고 [[basis|기저]]의 (Q1)에 의해 빈 열이 그 기저이다. 이어 붙인 기저의 (3)을 $d_i = t_i$와 $(i, l)$($l \le t_i$)에서의 값이 $b_{i,l}$인 함수에 쓰면 $U_1 + \cdots + U_R$은 유한차원이고 그 차원은 $t_1 + \cdots + t_R$이다.

**(2).** $t_i = t^{(\mu,k)}_i$, $U_i = \operatorname{span}(b_{i,1}, \dots, b_{i,t_i})$, $E_i = \operatorname{span}(\mathcal{B}_i)$, $F = (T - \mu\, i_V)^k$라 하자. 먼저 모든 $i$에서
$$
U_i = \{Fx : x \in E_i\}
$$
임을 보인다. 이것을 (가)라 하자.

- $\lambda_i = \mu$이면 $\mathcal{B}_i$는 $T - \mu\, i_V$의 조르당 사슬이므로, 사슬 항목의 (3)의 (ii)에 의해 $\{Fx : x \in E_i\}$는 $k < p_i$이면 $\operatorname{span}(b_{i,1}, \dots, b_{i,p_i-k})$, $k \ge p_i$이면 $\{0_V\}$이다. 둘 다 $U_i$이다(빈 열의 생성은 $\{0_V\}$).
- $\lambda_i \ne \mu$이면 $t_i = p_i$이고 $U_i = E_i$이다. 사슬 항목의 (1)의 (ii)에 의해 $(T - \lambda_i\, i_V)^{p_i} b_{i,j} = 0_V$이므로 일반화 항목의 (1)에 의해 모든 $b_{i,j}$는 부분공간 $G_{\lambda_i}(T)$에 들고, 생성의 (N3)에 의해 $E_i \subseteq G_{\lambda_i}(T)$이다. 사슬 항목의 (3)의 (ii)에 의해 $E_i$는 $(T - \lambda_i\, i_V)$-불변이므로, [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (iii)에 의해 $(T - \mu\, i_V)$-불변이고, 그 (3)의 (i)에 의해 $F$-불변이다. 일반화 항목의 (4)의 (ii)에 의해 $F$를 $G_{\lambda_i}(T)$로 제한한 사상은 동형사상이므로 $F$는 $E_i$ 위에서 단사이다. $E_i$는 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 유한차원이고, $F$를 $E_i$로 제한한 사상 $E_i \to E_i$는 [[kernel-and-range|핵과 상]]의 (4)에 의해 선형사상이며 단사이므로 [[injective-iff-surjective-equal-dimension|단사·전사·동형의 동치]]에 의해 전사이다. 따라서 $\{Fx : x \in E_i\} = E_i = U_i$이다.

이제 $\operatorname{Ran} F = U_1 + \cdots + U_R$이다. $y \in \operatorname{Ran} F$이고 $y = Fv$이면 사슬 항목의 (4)의 (iii)에 의해 $V = \operatorname{span}(c) = E_1 + \cdots + E_R$이므로 $v = w_1 + \cdots + w_R$($w_i \in E_i$)이고, [[linear-map|선형사상]]의 (T4)와 (가)에 의해 $y = Fw_1 + \cdots + Fw_R \in U_1 + \cdots + U_R$이다. 거꾸로 (가)에 의해 각 $U_i \subseteq \operatorname{Ran} F$이고 $\operatorname{Ran} F$는 부분공간이므로(핵과 상의 (1)) [[independent-subspaces|일차독립인 부분공간들]]의 (1)에 의해 $U_1 + \cdots + U_R \subseteq \operatorname{Ran} F$이다. $c$는 기저이므로 일차독립이다. 또 $0 \le t_i \le p_i$이다. $\lambda_i \ne \mu$이거나 $p_i \le k$이면 $t_i$는 $p_i$이거나 $0$이고 $p_i \ge 1$이다((Z8), (Z1)). $\lambda_i = \mu$이고 $p_i > k$이면 (Z7)에 의해 $0 < p_i - k$이고, $k \ge 0$이므로 (Z7)에 의해 $p_i - k \le p_i$이다. (1)에 의해 $\operatorname{rank} F = \dim \operatorname{Ran} F = t_1 + \cdots + t_R$이다.

**(3).** [[rank-nullity-theorem|계수–퇴화차수 정리]]에 의해 $d_k = n - \operatorname{rank}(T - \mu\, i_V)^k$이다. 자연수 $k$와 $i$에 대하여 $\varepsilon_i = t^{(\mu,k-1)}_i - t^{(\mu,k)}_i$라 하자. $\lambda_i \ne \mu$이면 $\varepsilon_i = p_i - p_i = 0$이다. $\lambda_i = \mu$이면 (Z5)에 의해 세 경우로 나눈다. (Z1), (Z7)에 의해 $k - 1 \ge 0$이고 (L3)에 의해 $k - 1 < k$이다. $p_i > k$이면 (Z6)에 의해 $p_i > k - 1$이므로 $\varepsilon_i = (p_i - k + 1) - (p_i - k) = 1$이다. $p_i = k$이면 $p_i > k - 1$이고 $p_i \le k$이므로 $\varepsilon_i = 1 - 0 = 1$이다. $p_i < k$이면 (Z1), (Z7)에 의해 $p_i \le k - 1$이고 (Z6)에 의해 $p_i \le k$이므로 $\varepsilon_i = 0 - 0 = 0$이다. 그래서 $\varepsilon$은 모든 항이 $0$ 또는 $1$이고, $\varepsilon_i = 1$인 것은 정확히 $\lambda_i = \mu$이고 $p_i \ge k$일 때, 곧 $i \in P_{\mu,\ge k}$일 때이다(셋째 경우에는 (L1)에 의해 $p_i \ge k$가 아니고, (L3)에 의해 $0 \ne 1$). 셈 항목의 (1)에 의해 $\varepsilon_1 + \cdots + \varepsilon_R = |P_{\mu,\ge k}|$이고, 벡터의 유한 합의 (H3)과 (2)에 의해
$$
\begin{aligned}
|P_{\mu,\ge k}| &= \operatorname{rank}(T - \mu\, i_V)^{k-1} \\
&\quad - \operatorname{rank}(T - \mu\, i_V)^k \\
&= d_k - d_{k-1}
\end{aligned}
$$
이다. $p_i \ge k + 1$이면 (L3), (Z6)에 의해 $p_i \ge k$이므로 $P_{\mu,\ge k+1} \subseteq P_{\mu,\ge k}$이다. 또 $P_{\mu,\ge k} - P_{\mu,\ge k+1} = P_{\mu,=k}$이다. $p_i = k$이면 $p_i < k + 1$이므로 (L1)에 의해 $p_i \ge k + 1$이 아니고, 거꾸로 $p_i \ge k$이고 $p_i \ge k + 1$이 아니면 (Z5), (Z1), (Z7)에 의해 $p_i \le k$이므로 (L2)에 의해 $p_i = k$이다. $P_{\mu,\ge k}$는 $\{1, \dots, R\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|P_{\mu,=k}| = (d_k - d_{k-1}) - (d_{k+1} - d_k) = 2d_k - d_{k-1} - d_{k+1}$이다.

(i) [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (1)에 의해 $\operatorname{Ker}(T - \mu\, i_V)^0 = \{0_V\}$이므로 $d_0 = 0$이다. 사슬의 길이는 자연수이므로 (Z1)에 의해 $P_{\mu,\ge 1}$은 $\mu$에 속하는 사슬의 번호 전체이고, 그 개수는 $d_1 - 0 = \dim \operatorname{Ker}(T - \mu\, i_V)$, 곧 기하적 중복도이다([[algebraic-multiplicity|두 중복도]]의 정의, 거듭제곱의 (1)).

(ii) [[dimension|유한차원과 차원]]의 (2)에 의해 이어 붙인 열 $c$의 길이 $s_R = p_1 + \cdots + p_R$은 $n$이고, 이어 붙인 기저의 (2)의 (i)에 의해 모든 $i$에서 $p_i \le s_{i-1} + p_i = s_i \le s_R = n$이다. 따라서 $\lambda_i = \mu$이면 $t^{(\mu,n)}_i = 0$이다. $i$번째 항이 $\lambda_i = \mu$일 때 $p_i$, 그 밖에 $0$인 열을 $w$라 하면 모든 $i$에서 $w_i + t^{(\mu,n)}_i = p_i$이므로, (H3)과 (2)에 의해 $(w_1 + \cdots + w_R) + \operatorname{rank}(T - \mu\, i_V)^n = n$이다. 따라서 $\mu$에 속하는 사슬의 길이의 합은 $d_n = \dim \operatorname{Ker}(T - \mu\, i_V)^n = \dim G_\mu(T)$이다(일반화 항목의 정의). [[jordan-normal-form|조르당 표준형]]의 (3)에 의해 $p_T$는 완전히 인수분해되므로, [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (2)에 의해 이것은 $T$에서 $\mu$의 대수적 중복도이다.

(iii) 자연수 $k$에 대하여 $P_{\mu,\ge k} \ne \emptyset$인 것은 정확히 $k \le e$일 때임을 보인다. [[finite-set|유한집합]]의 (F2)에 의해 $P_{\mu,\ge k} \ne \emptyset$인 것은 정확히 $d_k - d_{k-1} \ne 0$일 때이다. 거듭제곱의 핵과 상의 사슬의 (1)에 의해 $\operatorname{Ker}(T - \mu\, i_V)^{k-1} \subseteq \operatorname{Ker}(T - \mu\, i_V)^k$이므로, 부분공간의 차원의 (5)에 의해 $d_k = d_{k-1}$인 것은 정확히 두 핵이 같을 때이다. 일반화 항목의 (6)의 (iii)에 의해 $k - 1 < e$이면 두 핵은 다르고, (6)의 (ii)에 의해 $k - 1 \ge e$이면 두 핵은 모두 $G_\mu(T)$와 같다. (Z1), (Z5), (Z7)에 의해 $k - 1 < e$인 것은 정확히 $k \le e$일 때이다. 일반화 항목의 (6)의 (i)에 의해 $e \ge 1$이므로 $P_{\mu,\ge e} \ne \emptyset$이고, $\lambda_i = \mu$, $p_i \ge e$인 $i$가 있다. $P_{\mu,\ge e+1} = \emptyset$이므로 $\lambda_i = \mu$인 모든 $i$에서 $p_i \ge e + 1$이 아니고, (Z5), (Z1), (Z7)에 의해 $p_i \le e$이다. 앞의 $i$에서는 (L2)에 의해 $p_i = e$이다. $p_T$가 완전히 인수분해되고 $\mu$는 고윳값이므로 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)(기저에 관한 행렬로 읽는다)에 의해 $\mu$는 완전 인수분해의 어떤 $\mu_j$이고, [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (1)에 의해 $m_T$에서 $X - \mu$의 지수는 $e$이다.

**(4).** $i \in \{1, \dots, R\}$에 대하여 $F_i = \{l \in \{1, \dots, R\} : \lambda_l = \lambda_i,\ p_l = p_i\}$, $F'_i = \{l \in \{1, \dots, R'\} : \lambda'_l = \lambda_i,\ p'_l = p_i\}$라 하자. 둘 다 유한집합의 부분집합의 (1)에 의해 유한집합이고, 가정을 $\mu = \lambda_i$, $k = p_i$에 쓰면 $|F_i| = |F'_i|$이므로 [[number-of-elements-is-unique|원소의 개수]]의 (2)에 의해 $F_i$에서 $F'_i$로의 전단사가 있다. 함수는 순서쌍의 집합이므로 $\mathscr{P}(\mathbb{Z} \times \mathbb{Z})$의 원소이고, 유한 개의 존재를 하나의 열로 모으기의 (1)에 의해 모든 $i$에서 $\xi_i : F_i \to F'_i$가 전단사인 열 $\xi_1, \dots, \xi_R$이 있다. $i \in F_i$이므로 $F_i$는 $\mathbb{N}$의 공집합이 아닌 부분집합이고, 정렬 원리의 (2)와 (1)에 의해 가장 작은 원소 $\rho(i)$가 하나로 정해진다. $\rho(i) \in F_i$이므로 $(\lambda_{\rho(i)}, p_{\rho(i)}) = (\lambda_i, p_i)$이고 $F_{\rho(i)} = F_i$이다. $\sigma(i) = \xi_{\rho(i)}(i)$로 두자($i \in F_i = F_{\rho(i)}$). 그러면 $\sigma(i) \in F'_{\rho(i)}$이므로 $\lambda'_{\sigma(i)} = \lambda_i$, $p'_{\sigma(i)} = p_i$이다.

단사: $\sigma(i) = \sigma(i')$이면 $(\lambda_i, p_i) = (\lambda'_{\sigma(i)}, p'_{\sigma(i)}) = (\lambda_{i'}, p_{i'})$이므로 $F_i = F_{i'}$이고 $\rho(i) = \rho(i')$이다. $\xi_{\rho(i)}$는 단사이므로 $i = i'$이다.

전사: $l' \in \{1, \dots, R'\}$이라 하자. 가정을 $\mu = \lambda'_{l'}$, $k = p'_{l'}$에 쓰면 오른쪽 집합은 $l'$을 가지므로 원소의 개수가 $1$ 이상이고, 왼쪽 집합도 그렇다((F2)). 그 원소 $i$를 하나 잡으면 $l' \in F'_i = F'_{\rho(i)}$이고, $\xi_{\rho(i)}$가 전사이므로 $\xi_{\rho(i)}(i_0) = l'$인 $i_0 \in F_{\rho(i)} = F_i$가 있다. $\rho(i_0) = \rho(i)$이므로 $\sigma(i_0) = l'$이다.

따라서 $\sigma : \{1, \dots, R\} \to \{1, \dots, R'\}$는 전단사이고, [[finite-set|유한집합]]의 (F2)와 원소의 개수의 (2)에 의해 $R = R'$이다.

**(5).** (3)에 의해 $|P_{\mu,=k}|$와 $|P'_{\mu,=k}|$는 모두 $2d_k - d_{k-1} - d_{k+1}$이고, $d_k$는 $T$와 $\mu$만으로 정해진다. 나머지는 (4)이다.

**(6).** (i)에서 (ii): $A = Q^{-1}BQ$인 가역 $Q$가 있다. [[matrix-product-properties|행렬 곱의 성질]]의 (2)–(4)와 $Q^{-1}Q = I_n$에 의해 $Q^{-1}(B - \lambda I_n)Q = Q^{-1}BQ - \lambda Q^{-1}Q = A - \lambda I_n$이고, 거듭제곱의 (7)에 의해 $(A - \lambda I_n)^k = Q^{-1}(B - \lambda I_n)^k Q$이다. $X = (B - \lambda I_n)^k$라 하면 [[rank-of-a-matrix|행렬의 계수]]의 (7)에 의해 $\operatorname{rank}(Q^{-1}XQ) \le \operatorname{rank}(Q^{-1}X) \le \operatorname{rank} X$이고, $X = Q(Q^{-1}XQ)Q^{-1}$이므로 같은 이유로 $\operatorname{rank} X \le \operatorname{rank}(Q^{-1}XQ)$이다. (L2)에 의해 두 계수는 같다. 이 논증은 $p_A$, $p_B$에 대한 가정 없이 $0$ 이상인 모든 $k$에서 성립한다.

(ii)에서 (iii), 그리고 둘째 문장: $(\lambda, p, b)$와 $(\lambda', p', b')$을 $T_A$와 $T_B$의 아무 조르당 기저라 하자([[jordan-normal-form|조르당 표준형]]의 (3), [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이므로 있다). [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)와 거듭제곱의 (5)의 (i)에 의해 $(T_A - \mu\, i)^k = T_{(A - \mu I_n)^k}$이므로, 행렬의 계수의 정의와 계수–퇴화차수 정리에 의해 $d^A_k = \dim \operatorname{Ker}(T_A - \mu\, i)^k = n - \operatorname{rank}(A - \mu I_n)^k$이고 $B$도 같다. (ii)에 의해 $1 \le k \le n$에서 $d^A_k = d^B_k$이다. $k = 0$이면 둘 다 $0$이고, $k > n$이면 거듭제곱의 핵과 상의 사슬의 (4)에 의해 $d^A_k = d^A_n = d^B_n = d^B_k$이다. 따라서 $0$ 이상인 모든 $k$에서 같고, (3)에 의해 모든 $\mu$와 자연수 $k$에서 고윳값별·길이별 개수가 같다. (4)에 의해 $R = R'$이고 전단사 $\sigma$가 있다. (i)이면 (i)에서 (ii)로 간 것에 의해 (ii)가 성립하므로, 둘째 문장도 이것으로 보였다.

(iii)에서 (i): 두 기저의 이어 붙인 열을 $c$, $c'$이라 하자. $(i, j) \in \Lambda$이면 $j \le p_i = p'_{\sigma(i)}$이므로 $(\sigma(i), j)$는 $(\lambda', p', b')$의 첨수의 집합 $\Lambda'$에 든다. 이어 붙인 기저의 (2)의 (iii)에 의해 모든 $(i, j) \in \Lambda$에서 $z_{s_{i-1}+j} = b'_{\sigma(i),j}$인 길이 $n$인 열 $z$가 있고, [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)에 의해 모든 $m$에서 $Sc_m = z_m$, 곧 모든 $(i, j) \in \Lambda$에서 $Sb_{i,j} = b'_{\sigma(i),j}$인 선형사상 $S : \mathbb{R}^n \to \mathbb{R}^n$이 있다(사슬 항목의 (4)의 (i)).

$S$는 동형사상이다. $c'$의 각 항은 사슬 항목의 (4)의 (i)에 의해 어떤 $(l, j) \in \Lambda'$의 $b'_{l,j}$이고, $\sigma$가 전사이므로 $l = \sigma(i)$인 $i$가 있으며 $j \le p'_l = p_i$이므로 $b'_{l,j} = Sb_{i,j} \in \operatorname{Ran} S$이다. $\operatorname{Ran} S$는 부분공간이므로 생성의 (N3)에 의해 $\mathbb{R}^n = \operatorname{span}(c') \subseteq \operatorname{Ran} S$이고, 핵과 상의 (3)에 의해 $S$는 전사이며, 단사·전사·동형의 동치에 의해 동형사상이다.

$S \circ T_A = T_B \circ S$이다. 사슬 항목의 (1)의 (iv)에 의해 $T_A b_{i,1} = \lambda_i b_{i,1}$이고 $2 \le j \le p_i$이면 $T_A b_{i,j} = b_{i,j-1} + \lambda_i b_{i,j}$이며, $T_B$와 $b'_{\sigma(i),\cdot}$에 대해서도 $\lambda'_{\sigma(i)} = \lambda_i$로 같은 식이 성립한다. $S$는 선형이므로 $S(T_A b_{i,1}) = \lambda_i b'_{\sigma(i),1} = T_B(Sb_{i,1})$이고 $S(T_A b_{i,j}) = b'_{\sigma(i),j-1} + \lambda_i b'_{\sigma(i),j} = T_B(Sb_{i,j})$이다. 두 합성은 선형사상이고 기저 $c$의 모든 항에서 값이 같으므로, 기저 위의 값으로 정해지는 선형사상의 (1)에 의해 같다.

$Q = [S]$([[matrix-of-a-linear-map|선형사상의 행렬]])라 하면 그 (1)에 의해 $S = T_Q$이고, [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $Q$는 가역이다. [[matrix-product|행렬의 곱]]의 (1)에 의해 $T_{QA} = T_Q \circ T_A = T_B \circ T_Q = T_{BQ}$이므로 [[matrix-vector-product|행렬과 벡터의 곱]]의 (5)에 의해 $QA = BQ$이다. 행렬 곱의 성질의 (1), (4)와 $Q^{-1}Q = I_n$에 의해 $A = Q^{-1}(QA) = Q^{-1}BQ$이므로 $A$와 $B$는 닮았다.

**(7).** [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (7)과 선형사상의 행렬의 (2)에 의해 표준기저 $\mathcal{E}$에서 $[T_M]_{\mathcal{E}} = M$이므로, 사슬 항목의 (6)의 (ii)에 의해 $(\lambda, p, b)$($b_{i,j} = e_{s_{i-1}+j}$)는 $T_M$의 조르당 기저이고, $M'$도 같다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (iii)에 의해 $p_M$, $p_{M'}$은 완전히 인수분해된다. $M$과 $M'$이 닮았으면 (6)의 둘째 문장을 이 두 조르당 기저에 쓰면 $R = R'$이고 전단사 $\sigma$가 있다. 거꾸로 그런 $\sigma$가 있으면 이 두 조르당 기저에 대하여 (6)의 (iii)이 성립하므로 $M$과 $M'$은 닮았다. $A = QMQ^{-1} = Q'M'Q'^{-1}$이면 [[inverse-matrix-properties|역행렬의 성질]]의 (2)에 의해 $A$는 $M$과도 $M'$과도 닮았고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (4)에 의해 닮음은 동치관계이므로 $M$과 $M'$은 닮았다. $\blacksquare$
:::

## 예시와 반례

:::example[고윳값과 사슬의 길이가 같은 두 조르당 기저]
$$
A = \begin{pmatrix} 5 & 1 & 0 \\ 0 & 5 & 0 \\ 0 & 0 & 5 \end{pmatrix}
$$
와
$$
B = \begin{pmatrix} 5 & 0 & 0 \\ 0 & 5 & 1 \\ 0 & 0 & 5 \end{pmatrix}
$$
는 각각 블록이 $J_2(5), J_1(5)$와 $J_1(5), J_2(5)$인 조르당 행렬입니다. 표준기저로 잡은 조르당 기저는 $A$에서 사슬 $e_1, e_2$와 $e_3$, $B$에서 사슬 $e_1$과 $e_2, e_3$이고, $\sigma(1) = 2$, $\sigma(2) = 1$이 고윳값과 길이를 지키는 전단사입니다. (6)의 증명의 동형사상 $S$는 $Sb_{i,j} = b'_{\sigma(i),j}$이므로 $Se_1 = e_2$, $Se_2 = e_3$, $Se_3 = e_1$이고, 그 행렬 $Q$는 열이 차례로 $e_2, e_3, e_1$인 행렬입니다. $QA$의 열은 $Q(Ae_1) = Q(5e_1) = 5e_2$, $Q(Ae_2) = Q(e_1 + 5e_2) = e_2 + 5e_3$, $Q(Ae_3) = Q(5e_3) = 5e_1$이고, $BQ$의 열은 $Be_2 = 5e_2$, $Be_3 = e_2 + 5e_3$, $Be_1 = 5e_1$이어서 $QA = BQ$입니다. 따라서 $A = Q^{-1}BQ$이고 두 행렬은 닮았습니다.
:::

:::counterexample[특성다항식과 고유공간의 차원이 같고 닮지 않은 두 행렬의 예]
$M$을 블록이 $J_2(1), J_2(1)$인 $4 \times 4$ 조르당 행렬, $M'$을 블록이 $J_3(1), J_1(1)$인 조르당 행렬이라 합시다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (iv)에 의해 둘 다 특성다항식이 $(t - 1)^4$이고, (3)의 (i)에 의해 $1$의 기하적 중복도는 둘 다 사슬의 개수 $2$입니다. 그러나 (2)로 $k = 2$의 계수를 세면 $M$에서는 $t^{(1,2)} = (0, 0)$이므로 $\operatorname{rank}(M - I_4)^2 = 0$이고, $M'$에서는 $t^{(1,2)} = (1, 0)$이므로 $\operatorname{rank}(M' - I_4)^2 = 1$입니다. (6)에 의해 두 행렬은 닮지 않았습니다. (7)로 보아도, 길이 $2$인 사슬이 $M$에는 둘, $M'$에는 없으므로 고윳값과 길이를 지키는 전단사가 없습니다.
:::

## 확인 질문

:::check[(6)의 (ii)에서 k = 1 만 비교하면 충분한가?]
충분하지 않을 수 있습니다. 반례 '특성다항식과 고유공간의 차원이 같고 닮지 않은 두 행렬의 예'의 $M$, $M'$은 모든 실수 $\lambda$에서 $\operatorname{rank}(M - \lambda I_4) = \operatorname{rank}(M' - \lambda I_4)$입니다($\lambda = 1$이면 둘 다 $4 - 2 = 2$이고, $\lambda \ne 1$이면 [[jordan-normal-form|조르당 표준형]]의 (3)에 의해 $\lambda$는 고윳값이 아니므로 [[algebraic-multiplicity|두 중복도]]의 (1), (4)에 의해 둘 다 $4$). 그러나 $k = 2$에서 계수가 달라 닮지 않았습니다.
:::

:::check[μ 가 T 의 고윳값이 아니면 μ 에 속하는 사슬은 몇 개인가?]
$0$개입니다. (3)의 (i)에 의해 그 개수는 $\mu$의 기하적 중복도이고, [[algebraic-multiplicity|두 중복도]]의 (1)에 의해 고윳값이 아닌 수의 기하적 중복도는 $0$입니다. 이것은 [[jordan-normal-form|조르당 표준형]]의 (3)의 고윳값에 관한 문장과도 맞습니다.
:::
