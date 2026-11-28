---
title: 조르당 분해
title_en: Jordan–Chevalley Decomposition
aliases: [조르당–슈발레 분해, 대각화 가능 부분과 멱영 부분, 대각화 가능한 사상과 멱영사상의 합, Jordan decomposition, additive Jordan decomposition]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 벡터공간 위의 선형사상 T 의 조르당 기저가 있으면, 각 사슬의 벡터를 그 사슬의 고윳값배로 보내는 사상 D 와 N = T − D 에 대하여 T = D + N 이고 D 는 대각화 가능, N 은 멱영이며 D 와 N 은 교환한다. 따라서 특성다항식이 완전히 인수분해되는 사상과 행렬은 이런 분해를 갖는다. D 의 특성다항식은 T 와 같고, N = o 인 것은 정확히 T 가 대각화 가능일 때, D = o 인 것은 정확히 T 가 멱영일 때이다.
requires: [prime-number, real-number-arithmetic, vector-space, vector-space-basic-properties, linear-combination-and-span, basis, dimension, linear-map, linear-map-examples, linear-maps-form-a-vector-space, composition-of-linear-maps, linear-map-determined-by-basis, inverse-function, eigenvalue-and-eigenvector, matrix, determinant, matrix-product, matrix-product-properties, invertible-matrix, inverse-matrix-properties, standard-basis, matrix-in-bases, change-of-basis-and-similarity, diagonalizable, characteristic-polynomial-of-triangular, eigenvalue-iff-root, algebraic-multiplicity, split-characteristic-polynomial, power-of-linear-map, generalized-eigenspace, minimal-polynomial-and-depth, jordan-block, nilpotent-map, jordan-chain, jordan-basis-of-nilpotent-map, jordan-normal-form]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3절 Generalized eigenspaces 의 3.4 An important application, Corollary 3.9 와 그 증명, pp.264–265; 같은 절의 Remark 3.5, p.262; 같은 절 3.3 의 Proposition 3.8 의 증명, p.264; 9장 2절 2.2 Spectral Mapping Theorem 의 증명, p.258; 9장 5절 Jordan decomposition theorem 의 Theorem 5.1 의 증명, pp.272–273"
    checked: original
    note: "출처 Corollary 3.9(p.264)는 'Any operator A in V can be represented as A = D + N' 이고 D 는 대각화 가능, N 은 멱영이며 DN = ND 라고 진술한다. 출처의 증명(pp.264–265)은 Remark 3.5 에 따라 일반화된 고유공간 E_k 의 기저를 이어 붙인 기저에서 A 가 블록 대각 꼴 diag{A₁, …, A_r} 이 되고, D = diag{λ₁I_{E₁}, …, λ_rI_{E_r}}, N = diag{N₁, …, N_r}(N_k = A_k − λ_kI_{E_k})로 두면 블록마다 항등사상이 N_k 와 교환하므로 DN = ND 라고 적는다. 출처의 9장은 다항식을 일차식의 곱으로 나누고(Theorem 2.1 의 증명, p.258) 'an operator in a finite-dimensional space V has exactly dim V eigenvalues counting multiplicities' 라고 적는(Proposition 3.8 의 증명, p.264) 복소 스칼라의 논의이므로 Corollary 3.9 는 '모든 연산자'에 대한 진술이고, 이 항목은 실수에서 조르당 기저가 있는 사상, 곧 특성다항식이 완전히 인수분해되는 사상((2))으로 좁힌다. 이 항목은 블록 대각 행렬과 일반화된 고유공간 위의 사상을 거치지 않고, 조르당 기저의 벡터마다 D 의 값을 정하고(linear-map-determined-by-basis 의 (2)) 교환법칙을 기저 벡터에서 확인한다. 출처는 D 와 N 이 하나로 정해지는지 말하지 않고, 이 항목도 그것을 다루지 않는다. '조르당 분해'와 'Jordan–Chevalley decomposition' 이라는 이름은 출처에 나오지 않는다. 출처 9장 5절의 제목 'Jordan decomposition theorem'(p.272)은 이 사이트의 jordan-normal-form, 곧 조르당 표준형의 정리(Theorem 5.1)를 가리킨다. 그 증명(pp.272–273)은 N_k 의 조르당 표준형을 주는 기저에서 A_k 의 행렬을 얻으려면 대각선의 0 을 λ_k 로 바꾸면 된다고 적고, 이것은 (1)의 (iii)에서 [T]_c 가 대각부분 [D]_c 와 블록이 J_{p_k}(0) 인 [N]_c 의 합이라는 것과 같은 내용이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form 의 첫머리, src/jc/jc4.tex:38–43; 같은 절 Jordan Canonical Form 소절의 Corollary cor:tMinLambdaNilpotent, src/jc/jc4.tex:1818–1821, Lemma le:SimRespAddScalar 와 그 증명, src/jc/jc4.tex:1831–1845, 예 ex:SingJordBlock, src/jc/jc4.tex:1860–2005"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. IV 절 첫머리(jc4.tex:38–43)는 모든 선형변환에 행렬 Rep_{B,B}(t) 가 대각행렬과 멱영행렬의 합인 기저 B 가 있음을 보이겠다고 적고, 이것을 Jordan canonical form 이라 부른다. 이 항목의 (1)의 (iii)과 (4)는 조르당 기저에서의 행렬이 대각행렬 [D]_c 와 멱영행렬 [N]_c 의 합이라는 같은 내용이고, 두 행렬이 교환한다는 것을 더한다. 같은 절 Jordan Canonical Form 소절의 Corollary cor:tMinLambdaNilpotent(jc4.tex:1818)는 t − λ 가 멱영인 것은 정확히 t 의 고윳값이 λ 하나일 때라고 진술하고, Lemma le:SimRespAddScalar 의 증명(jc4.tex:1831–1845)은 'the diagonal matrix λI commutes with anything' 이라고 적는다. 예 ex:SingJordBlock(jc4.tex:1860–2005)은 고윳값이 3 하나인 2 × 2 행렬 T 에서 T − 3I 가 멱영임을 쓰고 T 를 N + 3I 꼴과 닮게 만든다. 예시 '고윳값이 1 뿐인 2 × 2 행렬의 조르당 분해'와 (3)의 (i)은 이 예와 같은 대상(고윳값이 하나뿐인 2 × 2 행렬)과 같은 발상(스칼라배 행렬과 멱영행렬의 합, 스칼라배 행렬은 모든 행렬과 교환한다)이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(응용 예의 조르당 꼴과 B³ = I 재계산, 경계 N = o·D = o, 정규직교 삼각화의 이름을 출처의 용어와 구별). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. $L(V, V)$의 덧셈, 스칼라배, 차와 [[linear-map-examples|영사상]] $o$는 선형사상의 공간의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]], $S \circ T$는 합성이다. 대각화 가능과 $\operatorname{diag}(\delta_1, \dots, \delta_n)$은 [[diagonalizable|대각화 가능]]의 것이고, 멱영, 멱영행렬, 멱영지수는 [[nilpotent-map|멱영사상]]의 것이고, 거듭제곱 $N^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 조르당 사슬, 사슬의 모임 $(\lambda, p, b)$와 그 첨수의 집합 $\Lambda$, 자리 $s_k$, 이어 붙인 열, $N$의 사슬의 모임, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 블록 $J_p(\lambda)$, 조르당 행렬, 그 정의의 열 $\delta$는 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다. $[S]_{\mathcal{C}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이고, 특성다항식 $p_T$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]], 대수적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]], 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다.

**조르당 분해.** $D, N \in L(V, V)$의 순서쌍 $(D, N)$이 $T$의 **조르당 분해**(Jordan decomposition)인 것은 정확히 다음 넷이 모두 성립할 때이다.
- $T = D + N$이다.
- $D$는 대각화 가능이다.
- $N$은 멱영이다.
- $D \circ N = N \circ D$이다.

$m$이 자연수이고 $A$가 $m \times m$ [[matrix|행렬]]일 때, $m \times m$ 행렬의 순서쌍 $(D, N)$이 $A$의 조르당 분해인 것은 정확히 $A = D + N$이고 $D$는 대각화 가능, $N$은 멱영행렬이며 $DN = ND$([[matrix-product|행렬의 곱]])일 때이다.

1. (조르당 기저에서 만든 분해) $(\lambda, p, b)$가 사슬 $R$개로 된 $T$의 조르당 기저이고 $c$가 그 이어 붙인 열이라 하자. 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 조르당 행렬의 정의의 열을 $\delta$라 하자. 곧 모든 $(k, j) \in \Lambda$에서 $\delta_{s_{k-1}+j} = \lambda_k$이다.
   - (i) 모든 $(k, j) \in \Lambda$에서 $Db_{k,j} = \lambda_k b_{k,j}$인 $D \in L(V, V)$가 정확히 하나 있다. 이 $D$에 대하여 $N = T - D$라 하자.
   - (ii) $1 \le k \le R$인 모든 $k$에서 $Nb_{k,1} = 0_V$이고, $2 \le j \le p_k$인 모든 $j$에서 $Nb_{k,j} = b_{k,j-1}$이다. 따라서 $(p, b)$는 $N$의 사슬의 모임으로서 $N$의 조르당 기저이고, 그 이어 붙인 열은 $c$이다.
   - (iii) $[D]_c = \operatorname{diag}(\delta_1, \dots, \delta_n)$이고, $[N]_c$는 블록이 차례로 $J_{p_1}(0), \dots, J_{p_R}(0)$인 조르당 행렬이다. 곧 $[D]_c$와 $[N]_c$는 $M = [T]_c$에 조르당 블록과 조르당 행렬의 (5)를 쓴 대각부분과 나머지이다.
   - (iv) $(D, N)$은 $T$의 조르당 분해이다. $N$의 멱영지수는 $p_1, \dots, p_R$ 가운데 가장 큰 것이고, $N^n = o$이다.
   - (v) $p_D = p_T$이다. 따라서 실수 $\mu$가 $D$의 고윳값인 것은 정확히 $\mu$가 $T$의 고윳값일 때이고, 모든 실수 $\mu$에서 $D$에서 $\mu$의 대수적 중복도는 $T$에서 $\mu$의 대수적 중복도와 같다.
2. (존재) $p_T$가 완전히 인수분해되면 $T$의 조르당 분해가 있다.
3. (경계의 경우) (1)의 $D$와 $N$에 대하여 다음이 성립한다.
   - (i) (고윳값이 하나뿐인 경우) 실수 $\mu$가 있어 $T$의 고윳값이 정확히 $\mu$ 하나이면 $D = \mu\, i_V$이고 $N = T - \mu\, i_V$이다.
   - (ii) (멱영인 경우) $D = o$인 것은 정확히 $T$가 멱영일 때이다.
   - (iii) (대각화 가능인 경우) 다음 셋은 서로 같다. $N = o$이다. $T$는 대각화 가능이다. 모든 $k$에서 $p_k = 1$이다.
4. (행렬) $m$이 자연수이고 $A$가 $m \times m$ 행렬이며 $Q$가 가역 $m \times m$ 행렬이고 $M$이 $m \times m$ 조르당 행렬이며 $A = QMQ^{-1}$이라 하자. 조르당 블록과 조르당 행렬의 (5)로 $M = D_M + N_M$이라 쓰면($D_M$은 대각부분, $N_M$은 블록이 $J_{p_k}(0)$들인 조르당 행렬)
   $$
   (QD_MQ^{-1},\ QN_MQ^{-1})
   $$
   은 $A$의 조르당 분해이다. 특히 $p_A$가 완전히 인수분해되는 $m \times m$ 행렬 $A$에는 조르당 분해가 있고, 조르당 행렬 $M$에서는 $(D_M, N_M)$이 조르당 분해이다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and $T \in L(V, V)$. Addition, scalar multiplication and differences in $L(V, V)$ and the zero map $o$ are as in the entry on spaces of linear maps, $i_V$ is the identity function on $V$, and $S \circ T$ is composition. Diagonalizability and $\operatorname{diag}(\delta_1, \dots, \delta_n)$ are as in the entry on diagonalizability, nilpotency, nilpotent matrices and the index of nilpotency as in the entry on nilpotent maps, and powers $N^k$ as in the entry on powers of linear maps and matrices. Jordan chains, collections $(\lambda, p, b)$ of chains with their index set $\Lambda$, positions $s_k$, concatenated sequences, collections of chains of $N$, and Jordan bases are as in the entry on Jordan chains; Jordan blocks $J_p(\lambda)$, Jordan matrices and the sequence $\delta$ in their definition are as in the entry on Jordan blocks and Jordan matrices. $[S]_{\mathcal{C}}$ is as in the entry on matrices of linear maps with respect to bases, the characteristic polynomial $p_T$ as in the entry on eigenvalues and roots of the characteristic polynomial, algebraic multiplicities as in their entry, and splitting as in the entry on split characteristic polynomials.

**Jordan decomposition.** An ordered pair $(D, N)$ of elements of $L(V, V)$ is a **Jordan decomposition** of $T$ exactly when all four of the following hold.
- $T = D + N$.
- $D$ is diagonalizable.
- $N$ is nilpotent.
- $D \circ N = N \circ D$.

For a natural number $m$ and an $m \times m$ matrix $A$, an ordered pair $(D, N)$ of $m \times m$ matrices is a Jordan decomposition of $A$ exactly when $A = D + N$, $D$ is diagonalizable, $N$ is a nilpotent matrix, and $DN = ND$.

1. (The decomposition built from a Jordan basis) Let $(\lambda, p, b)$ be a Jordan basis of $T$ with $R$ chains and $c$ its concatenated sequence. Let $\delta$ be the sequence in the definition of the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$ in this order; that is, $\delta_{s_{k-1}+j} = \lambda_k$ for all $(k, j) \in \Lambda$.
   - (i) There is exactly one $D \in L(V, V)$ with $Db_{k,j} = \lambda_k b_{k,j}$ for all $(k, j) \in \Lambda$. For this $D$ let $N = T - D$.
   - (ii) For every $k$ with $1 \le k \le R$, $Nb_{k,1} = 0_V$, and $Nb_{k,j} = b_{k,j-1}$ for every $j$ with $2 \le j \le p_k$. Hence $(p, b)$ is a collection of chains of $N$ that is a Jordan basis of $N$, and its concatenated sequence is $c$.
   - (iii) $[D]_c = \operatorname{diag}(\delta_1, \dots, \delta_n)$, and $[N]_c$ is the Jordan matrix with blocks $J_{p_1}(0), \dots, J_{p_R}(0)$ in this order. That is, $[D]_c$ and $[N]_c$ are the diagonal part and the rest obtained by applying (5) of the entry on Jordan blocks and Jordan matrices to $M = [T]_c$.
   - (iv) $(D, N)$ is a Jordan decomposition of $T$. The index of nilpotency of $N$ is the largest of $p_1, \dots, p_R$, and $N^n = o$.
   - (v) $p_D = p_T$. Hence a real number $\mu$ is an eigenvalue of $D$ exactly when $\mu$ is an eigenvalue of $T$, and for every real number $\mu$ the algebraic multiplicity of $\mu$ in $D$ equals that in $T$.
2. (Existence) If $p_T$ splits, then $T$ has a Jordan decomposition.
3. (Boundary cases) For $D$ and $N$ of (1) the following hold.
   - (i) (Only one eigenvalue) If there is a real number $\mu$ such that the eigenvalues of $T$ are exactly $\mu$, then $D = \mu\, i_V$ and $N = T - \mu\, i_V$.
   - (ii) (The nilpotent case) $D = o$ exactly when $T$ is nilpotent.
   - (iii) (The diagonalizable case) The following three are equivalent: $N = o$; $T$ is diagonalizable; $p_k = 1$ for every $k$.
4. (Matrices) Let $m$ be a natural number, $A$ an $m \times m$ matrix, $Q$ an invertible $m \times m$ matrix and $M$ an $m \times m$ Jordan matrix with $A = QMQ^{-1}$. Writing $M = D_M + N_M$ by (5) of the entry on Jordan blocks and Jordan matrices ($D_M$ the diagonal part and $N_M$ the Jordan matrix with blocks $J_{p_k}(0)$),
   $$
   (QD_MQ^{-1},\ QN_MQ^{-1})
   $$
   is a Jordan decomposition of $A$. In particular every $m \times m$ matrix $A$ whose $p_A$ splits has a Jordan decomposition, and for a Jordan matrix $M$ the pair $(D_M, N_M)$ is a Jordan decomposition.
:::

## 직관

조르당 행렬을 보면 대각선의 고윳값들과 대각선 바로 위의 $1$들로 나뉩니다. 앞부분은 대각행렬이고 뒷부분은 블록마다 $J_p(0)$이어서 거듭하면 영행렬이 됩니다. 조르당 분해는 이 나눔을 사상의 말로 옮긴 것입니다. 조르당 기저의 사슬마다, $D$는 사슬의 모든 벡터에 그 사슬의 고윳값 $\lambda_k$를 곱하기만 하고, $N = T - D$는 사슬을 한 칸씩 끝에서 첫 벡터 쪽으로 밀어 첫 벡터를 $0$으로 보냅니다((1)의 (ii)).

비유하면, 컨베이어 벨트 여러 개가 나란히 돌아가는 공장에서 벨트마다 물건의 크기를 정해진 배율로 바꾸는 기계 $D$와 물건을 한 칸씩 앞으로 옮기는 벨트 $N$이 함께 있는 것과 같습니다. 벨트 하나가 사슬 하나이고, 배율이 그 사슬의 고윳값입니다. 한 벨트 위에서는 배율이 같으므로, 크기를 바꾸고 옮기든 옮기고 크기를 바꾸든 결과가 같습니다. 이것이 $D \circ N = N \circ D$입니다. 서로 다른 벨트는 서로 섞이지 않습니다.

나눔의 방법이 중요합니다. 행렬을 대각성분과 나머지로 아무렇게나 나누면 나머지가 멱영이어도 두 부분이 교환하지 않을 수 있습니다(아래 반례). 조르당 분해는 사슬마다 $D$가 스칼라배가 되도록 나누고 $N$은 어느 사슬의 벡터도 그 사슬의 생성 밖으로 보내지 않기 때문에 교환합니다. 이 항목은 조르당 기저 하나에서 $D$와 $N$을 만들며, 조르당 분해가 하나뿐인지는 다루지 않습니다.

## 증명

:::idea
$D$는 조르당 기저의 벡터마다 값을 정하면 하나로 정해진다. $b_{k,j}$에서 $N = T - D$는 $T - \lambda_k i_V$와 같은 값을 가지므로 각 사슬은 그대로 $N$의 사슬이다. 교환법칙은 기저 벡터에서 확인하면 충분하다.
:::

:::hint
$Nb_{k,j}$를 계산할 때 $Db_{k,j} = \lambda_k b_{k,j}$를 넣으면 $Nb_{k,j} = (T - \lambda_k i_V)b_{k,j}$가 됩니다. $k$번째 사슬이 $\lambda_k$에 속하는 $T$의 사슬이라는 것은 정의로 $T - \lambda_k i_V$의 사슬이라는 것입니다.
:::

:::hint
$T$가 대각화 가능일 때 길이가 $2$ 이상인 사슬이 없다는 것은, 사슬의 둘째 벡터가 일반화된 고유공간에 들지만 고유공간에는 들지 않는다는 데서 나옵니다. [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (5)가 두 공간이 같다고 말해 줍니다.
:::

:::proof
[[jordan-chain|조르당 사슬]]을 "사슬 항목", [[jordan-block|조르당 블록과 조르당 행렬]]을 "블록 항목"이라 부른다. 사슬 항목의 (6)의 (iii)에 의해 $R \ge 1$이고, (6)의 (i)에 의해 $s_R = n$이며 $M = [T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 조르당 행렬이다.

**(1).** (i) 사슬 항목의 (4)의 (i)에 의해 $\{1, \dots, n\}$의 모든 $l$에 대하여 $l = s_{k-1} + j$인 $(k, j) \in \Lambda$가 정확히 하나 있고 $c_l = b_{k,j}$이며, 그때 $\delta_l = \lambda_k$이다. 따라서 $D \in L(V, V)$에 대하여 "모든 $(k, j) \in \Lambda$에서 $Db_{k,j} = \lambda_k b_{k,j}$"는 "모든 $l \in \{1, \dots, n\}$에서 $Dc_l = \delta_l c_l$"과 같다. $c$는 $V$의 기저이므로 [[linear-map-determined-by-basis|기저에서 정해지는 선형사상]]의 (2)를 $w_l = \delta_l c_l$로 쓰면 뒤의 조건을 만족하는 선형사상 $D : V \to V$가 정확히 하나 있다.

(ii) $(k, j) \in \Lambda$이면 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 정의와 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)에 의해
$$
\begin{aligned}
Nb_{k,j} &= Tb_{k,j} - Db_{k,j} \\
&= Tb_{k,j} - \lambda_k b_{k,j} \\
&= (T - \lambda_k i_V)b_{k,j}
\end{aligned}
$$
이다. $k$번째 사슬 $b_{k,1}, \dots, b_{k,p_k}$는 $\lambda_k$에 속하는 $T$의 조르당 사슬, 곧 $T - \lambda_k i_V$의 조르당 사슬이므로 $b_{k,1} \ne 0_V$, $(T - \lambda_k i_V)b_{k,1} = 0_V$이고 $1 \le j \le p_k - 1$에서 $(T - \lambda_k i_V)b_{k,j+1} = b_{k,j}$이다. 따라서 $Nb_{k,1} = 0_V$이고 $2 \le j \le p_k$에서 $Nb_{k,j} = b_{k,j-1}$이며, 사슬 항목의 정의에 의해 $k$번째 사슬은 $N$의 조르당 사슬이다. 그러므로 $(p, b)$는 $N$의 사슬의 모임이고, 사슬 항목의 정의에 의해 그 이어 붙인 열은 $(\lambda, p, b)$의 이어 붙인 열 $c$와 같으며, $c$는 기저이므로 $(p, b)$는 $N$의 조르당 기저이다.

(iii) [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해 $[D]_c$의 $l$번째 열은 $[Dc_l]_c = [\delta_l c_l]_c$이고, 그 (1)에 의해 이것은 $\delta_l [c_l]_c = \delta_l e_l$이다($e_l$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]). [[diagonalizable|대각화 가능]]의 (2)에 의해 $\operatorname{diag}(\delta_1, \dots, \delta_n)$의 $l$번째 열도 $\delta_l e_l$이다. 두 행렬은 모든 열이 같으므로 [[matrix|행렬]]의 (3)에 의해 같다. $(p, b)$가 $N$의 조르당 기저이므로 사슬 항목의 (6)의 (i)의 마지막 문장에 의해 $[N]_c$는 블록이 차례로 $J_{p_1}(0), \dots, J_{p_R}(0)$인 조르당 행렬이다. 블록 항목의 (5)는 $M$을 바로 이 두 행렬 $\operatorname{diag}(\delta_1, \dots, \delta_n)$과 블록이 $J_{p_k}(0)$들인 조르당 행렬의 합으로 쓴다.

(iv) $L(V, V)$는 벡터공간이므로 $D + N = D + (T - D) = T$이다([[vector-space|벡터공간]]의 덧셈의 결합법칙, 역원, 영벡터). (iii)에 의해 $[D]_c$는 대각행렬이므로([[diagonalizable|대각화 가능]]의 (1)) 대각화 가능의 정의에 의해 $D$는 대각화 가능이다. 블록 항목의 (2)의 (iv)에 의해 $p_{[N]_c} = (-1)^n t^n$이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)의 정의에 의해 $p_N = p_{[N]_c}$이다. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (4)에 의해 $N^n = o$이고 $N$은 멱영이다. $V \ne \{0_V\}$이고 $(p, b)$가 $N$의 조르당 기저이므로 같은 항목의 (3)에 의해 $N$의 멱영지수는 $p_1, \dots, p_R$ 가운데 가장 큰 것이다.

교환법칙. [[composition-of-linear-maps|선형사상의 합성]]의 (1)에 의해 $D \circ N$과 $N \circ D$는 선형사상이다. $(k, j) \in \Lambda$라 하자. $j = 1$이면 (ii)와 [[linear-map|선형사상]]의 (T1)에 의해 $D(Nb_{k,1}) = D0_V = 0_V$이고, $N$이 선형이므로 $N(Db_{k,1}) = N(\lambda_k b_{k,1}) = \lambda_k Nb_{k,1} = \lambda_k 0_V = 0_V$이다([[vector-space-basic-properties|벡터공간의 기본 성질]]). $j \ge 2$이면 $(k, j - 1) \in \Lambda$이므로 $D(Nb_{k,j}) = Db_{k,j-1} = \lambda_k b_{k,j-1}$이고 $N(Db_{k,j}) = \lambda_k Nb_{k,j} = \lambda_k b_{k,j-1}$이다. 따라서 두 사상은 기저 $c$의 모든 항에서 같은 값을 갖고, $c$는 [[basis|기저]]이므로 $V$를 [[linear-combination-and-span|생성하고]] 기저에서 정해지는 선형사상의 (1)에 의해 $D \circ N = N \circ D$이다.

(v) 블록 항목의 (2)의 (i)에 의해 $M$은 위삼각행렬이고 모든 $(k, j) \in \Lambda$에서 $(s_{k-1}+j, s_{k-1}+j)$ 성분이 $\lambda_k = \delta_{s_{k-1}+j}$이므로, 사슬 항목의 (4)의 (i)과 함께 $M$의 $(l, l)$ 성분은 $\delta_l$이다. [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_M = (-1)^n (t - \delta_1) \cdots (t - \delta_n)$이고, 그 (4)에 의해 $p_{\operatorname{diag}(\delta_1, \dots, \delta_n)}$도 같은 함수이다. 고윳값과 특성다항식의 근의 (5)의 정의에 의해 $p_T = p_M$이고 $p_D = p_{[D]_c}$이므로 $p_D = p_T$이다. 같은 항목의 (6)에 의해 실수 $\mu$가 $T$의 고윳값인 것은 정확히 $p_T(\mu) = 0$일 때이고 $D$에 대해서도 같으므로 두 사상의 고윳값은 같다. 대수적 중복도는 [[algebraic-multiplicity|두 중복도]]의 정의에 의해 특성다항식에서 $\mu$의 중복도이므로 같다.

**(2).** [[jordan-normal-form|조르당 표준형]]의 (2)에 의해 $T$의 조르당 기저가 있고, (1)의 (iv)에 의해 그 기저에서 만든 $(D, N)$이 $T$의 조르당 분해이다.

**(3).** (i) 모든 $k$에서 사슬 항목의 (1)의 (iv)에 의해 $b_{k,1}$은 $\lambda_k$에 속하는 $T$의 고유벡터이므로 $\lambda_k$는 $T$의 고윳값이고, 가정에 의해 $\lambda_k = \mu$이다. 따라서 모든 $(k, j)$에서 $Db_{k,j} = \mu b_{k,j} = (\mu\, i_V)b_{k,j}$이고, $\mu\, i_V$는 선형사상이므로 기저에서 정해지는 선형사상의 (1)에 의해 $D = \mu\, i_V$이다. 그러면 $N = T - \mu\, i_V$이다.

(ii) $D = o$이면 (iv)의 $T = D + N$에서 $T = o + N = N$이고 $N$은 멱영이다. 거꾸로 $T$가 멱영이라 하자. $\dim V = n \ge 1$이므로 [[dimension|유한차원과 차원]]의 (3)에 의해 $V \ne \{0_V\}$이고, [[nilpotent-map|멱영사상]]의 (3)의 (ii)에 의해 $T$의 고윳값은 정확히 $0$ 하나이다. (i)을 $\mu = 0$에 쓰면 $D = 0\, i_V$이고, 모든 $v \in V$에서 $(0\, i_V)v = 0v = 0_V$이므로(벡터공간의 기본 성질) $D = o$이다.

(iii) 모든 $k$에서 $p_k = 1$이면 $\Lambda$의 원소는 $(k, 1)$꼴뿐이고 (ii)에 의해 $Nb_{k,1} = 0_V = ob_{k,1}$이므로, 기저에서 정해지는 선형사상의 (1)에 의해 $N = o$이다. $N = o$이면 $T = D + o = D$는 (iv)에 의해 대각화 가능이다. 마지막으로 $T$가 대각화 가능이고 어떤 $k$에서 $p_k \ne 1$이라 하자. $p_k$는 자연수이므로 [[prime-number|소수]] 항목의 (Z1)에 의해 $p_k \ge 1$이고, $p_k \ne 1$이므로 $p_k > 1$이며, 다시 (Z1)에 의해 $p_k \ge 2$이다. [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (5)의 (i)에서 (iii)으로 가면 모든 실수 $\nu$에서 $G_\nu(T) = \operatorname{Ker}(T - \nu\, i_V)$이다. $S = T - \lambda_k i_V$라 하면 $b_{k,1}, \dots, b_{k,p_k}$는 $S$의 조르당 사슬이므로 사슬 항목의 (1)의 (ii)에 의해 $S^2 b_{k,2} = 0_V$이고([[power-of-linear-map|거듭제곱]]), [[generalized-eigenspace|일반화된 고유공간]]의 (1)에 의해 $b_{k,2} \in G_{\lambda_k}(T) = \operatorname{Ker} S$이다. 곧 $Sb_{k,2} = 0_V$이다. 그런데 사슬의 정의에 의해 $Sb_{k,2} = b_{k,1} \ne 0_V$이므로 모순이다. 따라서 모든 $k$에서 $p_k = 1$이다.

**(4).** 블록 항목의 (5)에 의해 $M = D_M + N_M$이고 $D_MN_M = N_MD_M$이다. $D_A = QD_MQ^{-1}$, $N_A = QN_MQ^{-1}$로 두자. [[matrix-product-properties|행렬 곱의 성질]]의 (2)에 의해 $D_A + N_A = Q(D_M + N_M)Q^{-1} = QMQ^{-1} = A$이다. 같은 항목의 (1)과 (4), $Q^{-1}Q = I_m$에 의해 $D_AN_A = QD_M(Q^{-1}Q)N_MQ^{-1} = Q(D_MN_M)Q^{-1}$이고, 같은 방법으로 $N_AD_A = Q(N_MD_M)Q^{-1}$이므로 $D_AN_A = N_AD_A$이다. $D_M$은 대각행렬이므로 대각화 가능의 (5)에 의해 $D_A$는 대각화 가능이다. 블록 항목의 (2)의 (iv)에 의해 $p_{N_M} = (-1)^m t^m$이므로 멱영사상의 조르당 기저의 (4)의 마지막 문장에 의해 $N_M$은 멱영행렬이다. [[inverse-matrix-properties|역행렬의 성질]]의 (2)에 의해 $Q^{-1}$은 가역이고 그 역행렬은 $Q$이므로 $N_A = (Q^{-1})^{-1}N_MQ^{-1}$이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 닮음의 정의에 의해 $N_A$와 $N_M$은 닮았다. 멱영사상의 (5)의 (iii)에 의해 $N_A$는 멱영행렬이다. 따라서 $(D_A, N_A)$는 $A$의 조르당 분해이다.

$p_A$가 완전히 인수분해되면 조르당 표준형의 (4)에 의해 이런 $Q$와 $M$이 있다. $A = M$이 조르당 행렬이면 $Q = I_m$으로 쓸 수 있다([[invertible-matrix|가역행렬]]의 정의와 행렬 곱의 성질의 (4)에 의해 $I_m$은 가역이고 $I_m^{-1} = I_m$이다). 이때 $(QD_MQ^{-1}, QN_MQ^{-1}) = (D_M, N_M)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[고윳값이 1 뿐인 2 × 2 행렬의 조르당 분해]
$$
A = \begin{pmatrix} 3 & 4 \\ -1 & -1 \end{pmatrix}
$$
이면 [[determinant|행렬식]]의 (4)로 $p_A(x) = (3 - x)(-1 - x) - (-1) \cdot 4 = x^2 - 2x + 1 = (x - 1)^2$이므로, [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $A$의 고윳값, 곧 $T_A$의 고윳값은 $1$뿐입니다. $A - I_2 = \begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$에 대하여 $(A - I_2)(1, 0) = (2, -1)$이고 $(A - I_2)(2, -1) = (4 - 4, -2 + 2) = (0, 0)$이므로, $b_1 = (2, -1)$, $b_2 = (1, 0)$은 $1$에 속하는 $T_A$의 조르당 사슬입니다. 열이 $b_1, b_2$인 행렬 $\begin{pmatrix} 2 & 1 \\ -1 & 0 \end{pmatrix}$은 $\begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix}$를 역행렬로 가지므로 [[invertible-matrix|가역행렬]]의 (3)에 의해 $b_1, b_2$는 $\mathbb{R}^2$의 기저이고, 사슬 하나로 된 조르당 기저입니다. (3)의 (i)에 의해 이 기저에서 만든 분해는 $D = i_{\mathbb{R}^2}$, $N = T_A - i_{\mathbb{R}^2}$이고, 행렬로는
$$
A = I_2 + \begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}
$$
입니다. $(A - I_2)^2 = \begin{pmatrix} 4 - 4 & 8 - 8 \\ -2 + 2 & -4 + 4 \end{pmatrix} = O$이고, [[matrix-product-properties|행렬 곱의 성질]]의 (4)에 의해 $I_2$는 모든 $2 \times 2$ 행렬과 교환합니다. $A - I_2 \ne O$이므로 $N \ne o$이고, (3)의 (iii)과 [[diagonalizable|대각화 가능]]의 (7)에 의해 $A$는 대각화 가능이 아닙니다.
:::

:::counterexample[대각부분과 나머지로 나눈 것이 조르당 분해가 아닌 2 × 2 행렬의 예]
$$
\begin{aligned}
A &= \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}, \\
D' &= \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}, \quad N' = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이면 $A = D' + N'$이고 $D'$은 대각행렬, $N'N' = O$이어서 $N'$은 멱영행렬입니다. 그러나 $D'N' = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$, $N'D' = \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$이어서 $D'N' \ne N'D'$이므로 $(D', N')$은 $A$의 조르당 분해가 아닙니다. $Ae_1 = 2e_1$, $A(1, 1) = (3, 3)$이므로 $e_1$과 $(1, 1)$은 각각 $2$와 $3$에 속하는 길이 $1$인 사슬이고, 열이 이 두 벡터인 행렬 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 $\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$을 역행렬로 가지므로 둘을 합친 모임은 $T_A$의 조르당 기저입니다. 모든 사슬의 길이가 $1$이므로 (3)의 (iii)에 의해 이 기저에서 만든 분해는 $N = o$, $D = T_A$이고, 행렬로는 $(A, O)$입니다.
:::

## 확인 질문

:::check[T = λ i_V 이면 (1)의 D 와 N 은 무엇인가?]
$D = \lambda\, i_V$, $N = o$입니다. [[dimension|유한차원과 차원]]의 (3)에 의해 $V \ne \{0_V\}$이므로 영벡터가 아닌 $v$가 있고 $Tv = \lambda v$이므로 $\lambda$는 $T$의 고윳값입니다. 실수 $\mu$가 고윳값이고 $w$가 $\mu$에 속하는 고유벡터이면 $Tw = \lambda w$이기도 하므로 $w$는 $\lambda$에도 속하는 고유벡터이고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (5)에 의해 $\mu = \lambda$입니다. 곧 고윳값은 $\lambda$ 하나이고, (3)의 (i)에 의해 $D = \lambda\, i_V$, $N = T - \lambda\, i_V = o$입니다. 어떤 조르당 기저에서 시작해도 같습니다.
:::

:::check[블록이 J₂(1), J₁(4) 인 조르당 행렬 M 의 (4)의 D_M 과 N_M 은 무엇인가?]
$$
\begin{aligned}
D_M &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}, \\
N_M &= \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. [[jordan-block|조르당 블록과 조르당 행렬]]의 정의에서 $\delta = (1, 1, 4)$, $\varepsilon = (1, 0, 0)$이므로 $M$의 대각성분은 $1, 1, 4$이고 $(1, 2)$ 성분만 $1$입니다. $D_MN_M$과 $N_MD_M$은 둘 다 $(1, 2)$ 성분이 $1 \cdot 1 = 1$이고 나머지가 $0$이어서 같습니다.
:::
