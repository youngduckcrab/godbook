---
title: 조르당 사슬
title_en: Jordan Chains
aliases: [조르당 사슬, 조르당 기저, 사슬의 모임, 일반화된 고유벡터의 사슬, Jordan chain, Jordan basis, cycle of generalized eigenvectors]
kind: definition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 선형사상 N 에 대하여 첫 벡터가 영벡터가 아니고 N 이 첫 벡터를 영벡터로, 각 벡터를 바로 앞의 벡터로 보내는 유한 열을 N 의 조르당 사슬이라 하고, T − λ i 의 사슬을 λ 에 속하는 T 의 사슬이라 한다. 사슬 여럿의 모임과 그 이어 붙인 열, 이어 붙인 열이 기저인 조르당 기저를 정의하고, 사슬에 거듭제곱을 적용한 꼴, 한 사슬의 일차독립, 이어 붙인 열의 일차결합과 생성, 두 모임을 합치는 것, 조르당 기저에서의 행렬이 조르당 행렬이라는 것, 불변 부분공간으로 제한한 사상의 사슬을 정리한다.
requires: [function, real-function-space, real-number-arithmetic, prime-number, well-ordering-principle, mathematical-induction, vector-space, vector-space-basic-properties, subspace, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, sequences-in-a-subspace, dimension, dimension-of-subspace, independent-and-spanning-bounds, linear-map, linear-map-examples, linear-maps-form-a-vector-space, kernel-and-range, inverse-function, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, independent-subspaces, extension-to-a-basis, concatenating-bases, matrix, matrix-vector-product, matrix-in-bases, power-of-linear-map, jordan-block]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, (4.2)–(4.3), p.266–267; 4.1 Cycles of generalized eigenvectors 의 Definition 과 Remark, p.267; Theorem 4.1 의 증명, p.267; 4.2 의 Definition(Jordan canonical basis)과 Corollary 4.3 의 증명, p.269"
    checked: original
    note: "출처 4.1 의 Definition(p.267)은 멱영 연산자 A 에 대하여 (4.2) Av₁ = 0, (4.3) Av_{k+1} = v_k 를 만족하는 영이 아닌 벡터의 사슬 v₁, …, v_p 를 cycle of generalized eigenvectors 라 하고 v₁ 을 initial vector, v_p 를 end vector, p 를 length 라 한다. 이 항목은 이것을 '조르당 사슬'로 옮기고, N 이 멱영이라는 가정 없이 정의하며, 영이 아님을 첫 벡터에만 요구한다(나머지는 (1)의 (ii)에서 따라 나온다). 출처의 Remark(p.267)는 일반 연산자에 대해 (A − λI)v₁ = 0, (A − λI)v_{k+1} = v_k 인 사슬을 같은 이름으로 정의할 수 있다고 적는다. 이 항목의 'λ 에 속하는 T 의 조르당 사슬'이 그것이다. 출처는 사슬 여럿을 집합의 합집합('the union of all the vectors')으로 다루고 같은 벡터가 두 사슬에 드는지는 Theorem 4.1 의 진술('no vector belongs to two cycles')과 그 증명의 각주 2(p.267)에서 말한다. 이 항목은 사슬의 모임을 첨수 집합 Λ 위의 함수로 정의하고 이어 붙인 열을 쓴다. 출처 Theorem 4.1 의 증명(p.267)은 'A 가 길이 1 인 사슬을 없애고, p_k > 1 이면 처음 p_k − 1 개가 사슬'이라고 적는데, 이 항목의 (2)의 (i)과 (3)의 (ii)가 그 사실들이다. 출처 4.2 의 Definition(p.269)은 멱영 연산자의 사슬들의 합집합으로 된 기저를 Jordan canonical basis 라 한다. 이 항목의 조르당 기저는 이것을 일반 연산자의 사슬(사슬마다 λ 가 다를 수 있다)로 넓힌 것이다. 출처 Corollary 4.3 의 증명(p.269)은 길이 p 인 사슬이 (4.1) 꼴의 p × p 블록을 준다고 적는다. (6)의 (i)이 그 사실이고, 출처처럼 1 × 1 영 블록들을 하나로 합치지는 않는다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 t-string 의 정의, src/jc/jc3.tex:796–805; III.2 연습문제, src/jc/jc3.tex:1638–1659, 1891–1909; th:NilMapHasStrBas 의 증명, src/jc/jc3.tex:1035–1039; IV.2 Jordan Canonical Form 의 ex:SingJordBlock, src/jc/jc4.tex:1859–2005, 그리고 src/jc/jc4.tex:2131–2133"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 출처의 정의(jc3.tex:796–805)는 멱영인 t 와 v 에 대하여 t^k(v) = 0 인 열 ⟨v, t(v), …, t^{k−1}(v)⟩ 를 v 가 생성하는 t-string 이라 하고, t-string 들을 이어 붙인 기저를 t-string basis 라 한다. 이 열은 이 항목의 사슬을 거꾸로 늘어놓은 것이다(이 항목은 핵에 드는 벡터를 첫 벡터로 둔다). 출처의 정의는 t^{k−1}(v) ≠ 0 을 요구하지 않는다. jc4.tex:2131–2133 은 이런 열을 Jordan string 또는 Jordan chain 이라 부른다. 출처 III.2 연습문제(jc3.tex:1891–1909)는 t^k(v) = 0, t^{k−1}(v) ≠ 0 일 때 v 의 t-string 의 생성이 t-불변이고, 그 위로 제한한 사상이 멱영이며, t-string 이 일차독립이고, 그 기저에서 제한한 사상을 행렬로 나타내라고 한다. 이 항목의 (3)의 (i), (ii)와 (6)의 (i)은 그 연습문제와 같은 내용이다. 예시 'ℝ³ 의 한 사상에서 길이 2 인 사슬과 길이 1 인 사슬'은 III.2 연습문제(jc3.tex:1638–1659)의 (b)가 계수가 1 인 3 × 3 멱영행렬을 canonical form 으로 바꾸게 하는 것과 같은 발상이다(그 행렬도 길이 2 와 1 인 두 string 을 갖는다). 예시 '2 에 속하는 사슬에서 T 로 다시 쓴 식'은 IV.2 의 ex:SingJordBlock(jc4.tex:1859–2005)이 고윳값이 3 하나뿐인 2 × 2 행렬 T 에서 T − 3I 의 string basis 를 찾는 것과 같은 발상이다. 확인 질문 '영사상 o 의 조르당 사슬은 어떤 열인가?'의 마지막 두 문장은 th:NilMapHasStrBas 의 증명의 기초 단계(jc3.tex:1035–1039, 멱영지수가 1 이면 영사상이고 아무 기저나 string basis 이다)와 같은 내용이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사슬의 일차독립의 R(P) 귀납 통독, 멱영 판정의 두 방향과 V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이라 하자. $L(V, V)$와 [[linear-map-examples|영사상]] $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]], 거듭제곱 $N^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 벡터의 열, 처음 $q$개, 덧붙인 열, 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 것이고, 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]], 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 것이다. 이어 붙이는 자리 $s_k$, 첨수의 집합 $\Lambda$, 차례로 이어 붙인 열은 [[concatenating-bases|이어 붙인 기저]]의 (2)의 것이고, 두 열을 이어 붙인 열은 [[extension-to-a-basis|기저로 늘리기]]의 것이다. $T - \lambda i_V$와 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이고, $N$-불변 부분공간은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의, 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다.

**조르당 사슬.** $N \in L(V, V)$이고 $p$가 자연수라 하자. 길이 $p$인 $V$의 열 $b_1, \dots, b_p$가 $N$의 **조르당 사슬**(Jordan chain)인 것은 정확히 다음 셋이 모두 성립할 때이다.
- $b_1 \ne 0_V$이다.
- $Nb_1 = 0_V$이다.
- $1 \le j \le p - 1$인 모든 정수 $j$에서 $Nb_{j+1} = b_j$이다.

이때 $b_1$을 이 사슬의 **첫 벡터**(initial vector), $b_p$를 **끝 벡터**(end vector), $p$를 **길이**(length)라 한다. 줄여서 "$N$의 사슬"이라고도 한다. $T \in L(V, V)$이고 $\lambda$가 실수일 때, $T - \lambda i_V$의 조르당 사슬을 **$\lambda$에 속하는 $T$의 조르당 사슬**이라 한다.

**사슬의 모임.** $T \in L(V, V)$이고 $r \ge 0$이 정수라 하자.
- $r \ge 1$이라 하자. $T$의 조르당 사슬 $r$개의 **모임**(collection)이란 실수의 열 $\lambda_1, \dots, \lambda_r$(같은 수가 여러 번 나와도 된다), 자연수의 열 $p_1, \dots, p_r$, 그리고 이어 붙인 기저의 (2)를 $d_k = p_k$로 써서 정한 $s_0, \dots, s_r$과 $\Lambda = \{(k, j) : 1 \le k \le r,\ 1 \le j \le p_k\}$에 대한 함수 $b : \Lambda \to V$의 세 쌍 $(\lambda, p, b)$로서, 모든 $k \in \{1, \dots, r\}$에서 $j \in \{1, \dots, p_k\}$를 $b_{k,j}$로 보내는 길이 $p_k$인 열 $\mathcal{B}_k$가 $\lambda_k$에 속하는 $T$의 조르당 사슬인 것이다. $\mathcal{B}_k$를 모임의 **$k$번째 사슬**이라 한다. 이어 붙인 기저의 (2)의 (iii)에 의해 정해지는, $\mathcal{B}_1, \dots, \mathcal{B}_r$을 차례로 이어 붙인 길이 $s_r = p_1 + \cdots + p_r$인 열 $c$를 모임의 **이어 붙인 열**이라 하고, $k$번째 항이 $b_{k,1}$인 길이 $r$인 열을 모임의 **첫 벡터의 열**이라 한다.
- $r = 0$이면 사슬이 없는 **빈 모임**(empty collection) 하나만 생각하고, 그 이어 붙인 열과 첫 벡터의 열은 모두 빈 열로, $s_0 = 0$으로 둔다.
- $N \in L(V, V)$일 때, $r \ge 1$이고 $p$와 $b$가 위와 같으며 모든 $k$에서 $\mathcal{B}_k$가 $N$의 조르당 사슬인 쌍 $(p, b)$와 빈 모임을 **$N$의 사슬의 모임**이라 한다. 아래 (1)의 (iv)에 의해 이것은 모든 $\lambda_k$가 $0$인 $N$의 조르당 사슬의 모임과 같은 것이므로, 이어 붙인 열과 첫 벡터의 열도 같게 정한다.

**조르당 기저.** $V$가 [[dimension|유한차원]]이고 $T \in L(V, V)$라 하자. $T$의 조르당 사슬의 모임(빈 모임을 포함한다)이 $T$의 **조르당 기저**(Jordan basis)인 것은 정확히 그 이어 붙인 열이 $V$의 [[basis|기저]]일 때이다. $N$의 사슬의 모임이 $N$의 조르당 기저인 것도 같게 정한다.

다음이 성립한다.

1. (사슬의 계산) $N \in L(V, V)$이고 $b_1, \dots, b_p$가 $N$의 조르당 사슬이라 하자.
   - (i) $0$ 이상인 정수 $i$와 $j \in \{1, \dots, p\}$에 대하여, $i < j$이면 $N^i b_j = b_{j-i}$이고 $i \ge j$이면 $N^i b_j = 0_V$이다.
   - (ii) 모든 $j$에서 $N^{j-1} b_j = b_1$, $N^j b_j = 0_V$, $N^p b_j = 0_V$이고 $b_j \ne 0_V$이다.
   - (iii) 첫 벡터 $b_1$은 $\operatorname{Ker} N$([[kernel-and-range|핵과 상]])에 든다.
   - (iv) ($\lambda$에 속하는 사슬) $T \in L(V, V)$이고 $\lambda$가 실수이며 $p$가 자연수라 하자. 길이 $p$인 열 $b_1, \dots, b_p$가 $\lambda$에 속하는 $T$의 조르당 사슬인 것은 정확히 $b_1 \ne 0_V$, $Tb_1 = \lambda b_1$이고 $1 \le j \le p - 1$에서 $Tb_{j+1} = b_j + \lambda b_{j+1}$일 때이다. 이때 $b_1$은 $\lambda$에 속하는 $T$의 고유벡터이다. 또 $T - 0\, i_V = T$이므로, $0$에 속하는 $T$의 조르당 사슬은 $T$의 조르당 사슬과 같다.
2. (자르기와 늘리기) $b_1, \dots, b_p$가 $N$의 조르당 사슬이라 하자.
   - (i) $1 \le q \le p$인 정수 $q$에 대하여 처음 $q$개 $b_1, \dots, b_q$는 첫 벡터가 같은 길이 $q$인 $N$의 조르당 사슬이다.
   - (ii) $x \in V$이고 $Nx = b_p$이면 덧붙인 열 $b_1, \dots, b_p, x$는 첫 벡터가 $b_1$이고 끝 벡터가 $x$인 길이 $p + 1$인 $N$의 조르당 사슬이다.
   - (iii) 길이 $1$인 열 $v$가 $N$의 조르당 사슬인 것은 정확히 $v \ne 0_V$이고 $Nv = 0_V$일 때이다.
3. (한 사슬) $b_1, \dots, b_p$가 $N$의 조르당 사슬이라 하자.
   - (i) $b_1, \dots, b_p$는 [[linear-independence|일차독립]]이다. 따라서 서로 다른 두 자리의 항은 서로 다르고, $b_1, \dots, b_p$는 부분공간 $\operatorname{span}(b_1, \dots, b_p)$의 기저이며 $\dim \operatorname{span}(b_1, \dots, b_p) = p$이다.
   - (ii) $0$ 이상인 정수 $i$에 대하여 $S_i = \{N^i x : x \in \operatorname{span}(b_1, \dots, b_p)\}$라 하자. $i < p$이면 $S_i = \operatorname{span}(b_1, \dots, b_{p-i})$이고, $i \ge p$이면 $S_i = \{0_V\}$이다. 특히 $\operatorname{span}(b_1, \dots, b_p)$는 $N$-불변이다.
4. (이어 붙인 열) $T \in L(V, V)$이고 $r \ge 1$이며 $(\lambda, p, b)$가 $T$의 조르당 사슬 $r$개의 모임, $c$가 그 이어 붙인 열이고 $n = s_r$이라 하자.
   - (i) $\{1, \dots, n\}$의 모든 $i$에 대하여 $i = s_{k-1} + j$인 $(k, j) \in \Lambda$가 정확히 하나 있고, 그때 $c_i = b_{k,j}$이다.
   - (ii) (일차결합) 길이 $n$인 실수의 열 $\alpha_1, \dots, \alpha_n$에 대하여, $k \in \{1, \dots, r\}$마다 $j$번째 항이 $\alpha_{s_{k-1}+j}\, b_{k,j}$인 길이 $p_k$인 열의 합을 $w_k$라 하면 $\alpha_1 c_1 + \cdots + \alpha_n c_n = w_1 + \cdots + w_r$이다. 오른쪽은 $k$번째 항이 $w_k$인 $V$의 열의 합이고, $w_k \in \operatorname{span}(\mathcal{B}_k)$이다.
   - (iii) (생성) $\operatorname{span}(c) = \operatorname{span}(\mathcal{B}_1) + \cdots + \operatorname{span}(\mathcal{B}_r)$이다. 오른쪽은 $k$번째 값이 $\operatorname{span}(\mathcal{B}_k)$인 부분공간의 열의 합이다.
5. (두 모임 합치기) $T \in L(V, V)$이고 $r, r' \ge 1$이며 $(\lambda, p, b)$가 $T$의 조르당 사슬 $r$개의 모임, $(\lambda', p', b')$가 $T$의 조르당 사슬 $r'$개의 모임이고, 이어 붙인 열이 각각 $c$, $c'$이라 하자. $\lambda''$와 $p''$를 각각 $\lambda$와 $\lambda'$, $p$와 $p'$을 이어 붙인 길이 $r + r'$인 열이라 하고, 그 $p''$로 정한 첨수의 집합을 $\Lambda''$라 하자. 그러면 $k \le r$이면 $b''_{k,j} = b_{k,j}$이고 $1 \le k \le r'$이면 $b''_{r+k,j} = b'_{k,j}$인 함수 $b'' : \Lambda'' \to V$가 정확히 하나 있다. $(\lambda'', p'', b'')$는 $T$의 조르당 사슬 $r + r'$개의 모임이고, 그 $k$번째 사슬은 $k \le r$이면 $(\lambda, p, b)$의 $k$번째 사슬, $k = r + k'$이면 $(\lambda', p', b')$의 $k'$번째 사슬이며, 그 이어 붙인 열은 $c$와 $c'$을 이어 붙인 열이다.
6. (조르당 기저에서의 행렬) $V$가 유한차원이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$라 하자. $[T]_{\mathcal{C}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다.
   - (i) $r \ge 1$이고 $T$의 조르당 사슬 $r$개의 모임 $(\lambda, p, b)$의 이어 붙인 열 $c$가 $V$의 기저이면, $s_r = n$이고 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이다. 특히 $N$의 사슬의 모임이 $N$의 조르당 기저이면 $[N]_c$는 블록이 차례로 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬이다.
   - (ii) 거꾸로, $r$이 자연수이고 $\lambda_1, \dots, \lambda_r$이 실수의 열, $p_1, \dots, p_r$이 $p_1 + \cdots + p_r = n$인 자연수의 열이며, $\mathcal{C} = C_1, \dots, C_n$이 $V$의 기저이고 $[T]_{\mathcal{C}}$가 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이라 하자. 그러면 $(k, j) \in \Lambda$에서 $b_{k,j} = C_{s_{k-1}+j}$인 함수 $b$에 대하여 $(\lambda, p, b)$는 이어 붙인 열이 $\mathcal{C}$인 $T$의 조르당 사슬의 모임이고, 따라서 $T$의 조르당 기저이다.
   - (iii) $T$의 조르당 기저는 빈 모임이 아니다. 곧 그 사슬의 개수 $r$은 $1$ 이상이다.
7. (불변 부분공간 위의 사슬) $T \in L(V, V)$이고 $E$가 $T$-불변 부분공간이며 $\lambda$가 실수라 하자. 모든 항이 $E$에 드는 $V$의 열이 $\lambda$에 속하는 $T|_E$의 조르당 사슬인 것은 정확히 그 열이 $\lambda$에 속하는 $T$의 조르당 사슬일 때이다. 따라서 $T|_E$의 조르당 사슬의 모임은 $T$의 조르당 사슬의 모임이기도 하고, 이어 붙인 열과 첫 벡터의 열은 어느 쪽으로 보아도 같다.
:::

:::english
Let $V$ be a vector space. $L(V, V)$ and the zero map $o$ are those of the entry on spaces of linear maps, $i_V$ is the identity function on $V$, and powers $N^k$ are those of the entry on powers of linear maps and matrices. Sequences of vectors, the first $q$ terms, appended sequences and sums are those of the entry on finite sums of vectors; the span is that of the entry on linear combinations and spans, and sums and independence of sequences of subspaces are those of the entry on independent subspaces. The positions $s_k$, the index set $\Lambda$ and concatenation in order are those of item (2) of the entry on concatenating bases, and the concatenation of two sequences is that of the entry on extension to a basis. $T - \lambda i_V$ and eigenvectors are those of the entry on eigenvalues and eigenvectors, $N$-invariant subspaces are those defined in the entry on eigenvectors and invariant subspaces of self-adjoint maps, and Jordan blocks $J_p(\lambda)$ and Jordan matrices are those of their entry.

**Jordan chains.** Let $N \in L(V, V)$ and let $p$ be a natural number. A sequence $b_1, \dots, b_p$ of length $p$ in $V$ is a **Jordan chain** of $N$ exactly when all three of the following hold.
- $b_1 \ne 0_V$.
- $Nb_1 = 0_V$.
- $Nb_{j+1} = b_j$ for every integer $j$ with $1 \le j \le p - 1$.

Then $b_1$ is called the **initial vector** of the chain, $b_p$ its **end vector**, and $p$ its **length**. We also say "chain of $N$" for short. For $T \in L(V, V)$ and a real number $\lambda$, a Jordan chain of $T - \lambda i_V$ is called a **Jordan chain of $T$ belonging to $\lambda$**.

**Collections of chains.** Let $T \in L(V, V)$ and let $r \ge 0$ be an integer.
- Let $r \ge 1$. A **collection** of $r$ Jordan chains of $T$ is a triple $(\lambda, p, b)$ of a sequence of real numbers $\lambda_1, \dots, \lambda_r$ (repetitions allowed), a sequence of natural numbers $p_1, \dots, p_r$, and a function $b : \Lambda \to V$, where $s_0, \dots, s_r$ and $\Lambda = \{(k, j) : 1 \le k \le r,\ 1 \le j \le p_k\}$ are defined by item (2) of the entry on concatenating bases with $d_k = p_k$, such that for every $k \in \{1, \dots, r\}$ the sequence $\mathcal{B}_k$ of length $p_k$ sending $j \in \{1, \dots, p_k\}$ to $b_{k,j}$ is a Jordan chain of $T$ belonging to $\lambda_k$. $\mathcal{B}_k$ is called the **$k$th chain** of the collection. The sequence $c$ of length $s_r = p_1 + \cdots + p_r$ obtained, by item (2)(iii) of the entry on concatenating bases, by concatenating $\mathcal{B}_1, \dots, \mathcal{B}_r$ in order is called the **concatenated sequence** of the collection, and the sequence of length $r$ whose $k$th term is $b_{k,1}$ is called its **sequence of initial vectors**.
- If $r = 0$, we consider only the **empty collection**, with no chains; its concatenated sequence and its sequence of initial vectors are both the empty sequence, and we put $s_0 = 0$.
- For $N \in L(V, V)$, a pair $(p, b)$ with $r \ge 1$ and $p$, $b$ as above such that every $\mathcal{B}_k$ is a Jordan chain of $N$, together with the empty collection, is called a **collection of chains of $N$**. By (1)(iv) below this is the same as a collection of Jordan chains of $N$ with all $\lambda_k = 0$, and its concatenated sequence and sequence of initial vectors are defined in the same way.

**Jordan bases.** Let $V$ be finite-dimensional and $T \in L(V, V)$. A collection of Jordan chains of $T$ (the empty collection included) is a **Jordan basis** of $T$ exactly when its concatenated sequence is a basis of $V$. Jordan bases of $N$ consisting of collections of chains of $N$ are defined in the same way.

The following hold.

1. (Computing with a chain) Let $N \in L(V, V)$ and let $b_1, \dots, b_p$ be a Jordan chain of $N$.
   - (i) For an integer $i \ge 0$ and $j \in \{1, \dots, p\}$: if $i < j$ then $N^i b_j = b_{j-i}$, and if $i \ge j$ then $N^i b_j = 0_V$.
   - (ii) For every $j$: $N^{j-1} b_j = b_1$, $N^j b_j = 0_V$, $N^p b_j = 0_V$, and $b_j \ne 0_V$.
   - (iii) The initial vector $b_1$ lies in $\operatorname{Ker} N$.
   - (iv) (Chains belonging to $\lambda$) Let $T \in L(V, V)$, let $\lambda$ be a real number and $p$ a natural number. A sequence $b_1, \dots, b_p$ of length $p$ is a Jordan chain of $T$ belonging to $\lambda$ exactly when $b_1 \ne 0_V$, $Tb_1 = \lambda b_1$, and $Tb_{j+1} = b_j + \lambda b_{j+1}$ for $1 \le j \le p - 1$. Then $b_1$ is an eigenvector of $T$ belonging to $\lambda$. Moreover $T - 0\, i_V = T$, so the Jordan chains of $T$ belonging to $0$ are the same as the Jordan chains of $T$.
2. (Truncating and extending) Let $b_1, \dots, b_p$ be a Jordan chain of $N$.
   - (i) For an integer $q$ with $1 \le q \le p$, the first $q$ terms $b_1, \dots, b_q$ form a Jordan chain of $N$ of length $q$ with the same initial vector.
   - (ii) If $x \in V$ and $Nx = b_p$, then the appended sequence $b_1, \dots, b_p, x$ is a Jordan chain of $N$ of length $p + 1$ with initial vector $b_1$ and end vector $x$.
   - (iii) A sequence $v$ of length $1$ is a Jordan chain of $N$ exactly when $v \ne 0_V$ and $Nv = 0_V$.
3. (A single chain) Let $b_1, \dots, b_p$ be a Jordan chain of $N$.
   - (i) $b_1, \dots, b_p$ is linearly independent. Hence terms at two different positions are different, $b_1, \dots, b_p$ is a basis of the subspace $\operatorname{span}(b_1, \dots, b_p)$, and $\dim \operatorname{span}(b_1, \dots, b_p) = p$.
   - (ii) For an integer $i \ge 0$ let $S_i = \{N^i x : x \in \operatorname{span}(b_1, \dots, b_p)\}$. If $i < p$ then $S_i = \operatorname{span}(b_1, \dots, b_{p-i})$, and if $i \ge p$ then $S_i = \{0_V\}$. In particular $\operatorname{span}(b_1, \dots, b_p)$ is $N$-invariant.
4. (The concatenated sequence) Let $T \in L(V, V)$, $r \ge 1$, let $(\lambda, p, b)$ be a collection of $r$ Jordan chains of $T$ with concatenated sequence $c$, and let $n = s_r$.
   - (i) For every $i$ in $\{1, \dots, n\}$ there is exactly one $(k, j) \in \Lambda$ with $i = s_{k-1} + j$, and then $c_i = b_{k,j}$.
   - (ii) (Linear combinations) For a sequence of real numbers $\alpha_1, \dots, \alpha_n$ of length $n$, let $w_k$, for each $k \in \{1, \dots, r\}$, be the sum of the sequence of length $p_k$ whose $j$th term is $\alpha_{s_{k-1}+j}\, b_{k,j}$. Then $\alpha_1 c_1 + \cdots + \alpha_n c_n = w_1 + \cdots + w_r$, where the right side is the sum of the sequence in $V$ whose $k$th term is $w_k$, and $w_k \in \operatorname{span}(\mathcal{B}_k)$.
   - (iii) (Span) $\operatorname{span}(c) = \operatorname{span}(\mathcal{B}_1) + \cdots + \operatorname{span}(\mathcal{B}_r)$, the right side being the sum of the sequence of subspaces whose $k$th value is $\operatorname{span}(\mathcal{B}_k)$.
5. (Merging two collections) Let $T \in L(V, V)$, $r, r' \ge 1$, let $(\lambda, p, b)$ be a collection of $r$ Jordan chains of $T$ and $(\lambda', p', b')$ a collection of $r'$ Jordan chains of $T$, with concatenated sequences $c$ and $c'$. Let $\lambda''$ and $p''$ be the concatenations of $\lambda$ with $\lambda'$ and of $p$ with $p'$, sequences of length $r + r'$, and let $\Lambda''$ be the index set defined by $p''$. Then there is exactly one function $b'' : \Lambda'' \to V$ with $b''_{k,j} = b_{k,j}$ for $k \le r$ and $b''_{r+k,j} = b'_{k,j}$ for $1 \le k \le r'$. $(\lambda'', p'', b'')$ is a collection of $r + r'$ Jordan chains of $T$ whose $k$th chain is the $k$th chain of $(\lambda, p, b)$ if $k \le r$ and the $k'$th chain of $(\lambda', p', b')$ if $k = r + k'$, and its concatenated sequence is the concatenation of $c$ with $c'$.
6. (The matrix in a Jordan basis) Let $V$ be finite-dimensional with $\dim V = n \ge 1$ and $T \in L(V, V)$. $[T]_{\mathcal{C}}$ is that of the entry on matrices of linear maps with respect to bases.
   - (i) If $r \ge 1$ and the concatenated sequence $c$ of a collection $(\lambda, p, b)$ of $r$ Jordan chains of $T$ is a basis of $V$, then $s_r = n$ and $[T]_c$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order. In particular, if a collection of chains of $N$ is a Jordan basis of $N$, then $[N]_c$ is the Jordan matrix with blocks $J_{p_1}(0), \dots, J_{p_r}(0)$ in this order.
   - (ii) Conversely, let $r$ be a natural number, $\lambda_1, \dots, \lambda_r$ a sequence of real numbers, $p_1, \dots, p_r$ a sequence of natural numbers with $p_1 + \cdots + p_r = n$, and $\mathcal{C} = C_1, \dots, C_n$ a basis of $V$ such that $[T]_{\mathcal{C}}$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order. Then for the function $b$ with $b_{k,j} = C_{s_{k-1}+j}$ for $(k, j) \in \Lambda$, $(\lambda, p, b)$ is a collection of Jordan chains of $T$ whose concatenated sequence is $\mathcal{C}$, and hence a Jordan basis of $T$.
   - (iii) A Jordan basis of $T$ is not the empty collection; that is, its number of chains $r$ is at least $1$.
7. (Chains on an invariant subspace) Let $T \in L(V, V)$, let $E$ be a $T$-invariant subspace and $\lambda$ a real number. A sequence in $V$ all of whose terms lie in $E$ is a Jordan chain of $T|_E$ belonging to $\lambda$ exactly when it is a Jordan chain of $T$ belonging to $\lambda$. Hence a collection of Jordan chains of $T|_E$ is also a collection of Jordan chains of $T$, and its concatenated sequence and sequence of initial vectors are the same either way.
:::

## 직관

조르당 사슬은 $N$을 한 번 적용할 때마다 한 칸씩 앞으로 내려가다가 첫 벡터에서 $0_V$로 떨어지는 벡터의 줄입니다.
$$
b_p \to b_{p-1} \to \cdots \to b_2 \to b_1 \to 0_V
$$
가장 앞의 $b_1$은 $N$이 $0_V$로 보내는 벡터, 곧 핵의 원소이고, $b_j$는 $j$번 적용해야 처음으로 $0_V$가 됩니다((1)의 (i), (ii)). 한 줄로 선 사람들이 신호마다 모두 한 칸씩 앞으로 가고 맨 앞 사람은 줄 밖으로 나간다고 생각해 보십시오. $N$을 한 번 적용하는 것이 신호 한 번이고, $j$번째 자리가 $b_j$, 줄 밖이 $0_V$입니다. "$b_1 \ne 0_V$"는 맨 앞 자리에 실제로 사람이 서 있다는 조건이고, 이 조건 하나만 있으면 뒤의 자리들도 $0_V$가 아닙니다((1)의 (ii)).

$\lambda$에 속하는 $T$의 사슬은 $T - \lambda i_V$의 사슬입니다. 이것을 $T$로 다시 쓰면 $Tb_1 = \lambda b_1$, $Tb_{j+1} = b_j + \lambda b_{j+1}$이고((1)의 (iv)), 이 식이 조르당 블록 $J_p(\lambda)$의 열이 $\lambda e_1$, $e_{j} + \lambda e_{j+1}$이라는 것과 정확히 맞습니다. 그래서 $V$가 영벡터만으로 된 공간이 아닐 때, 사슬들을 이어 붙인 열이 기저이면 그 기저에서의 행렬이 조르당 행렬이 됩니다((6)).

사슬 여럿을 다룰 때는 사슬마다 길이가 다르므로 첨수를 $(k, j)$ 두 개로 붙이고, [[concatenating-bases|이어 붙인 기저]]의 자리 $s_k$로 한 줄로 늘어놓습니다. 같은 벡터가 두 사슬에 나와도 정의는 막지 않습니다. 이어 붙인 열의 일차결합은 사슬마다 묶어 더한 것과 같습니다((4)의 (ii)).

## 성질의 증명

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L1)로 인용하고, 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 인용한다. [[finite-sum-of-vectors|벡터의 유한 합]]의 합의 정의에 의해 길이 $m + 1$인 열의 합은 처음 $m$개의 합에 $(m+1)$번째 항을 더한 것이다. 이것을 아래에서 (합의 정의)라 부른다.

**(1).** (i) $0$ 이상인 정수 $i$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 "모든 $j \in \{1, \dots, p\}$에서, $i < j$이면 $N^i b_j = b_{j-i}$이고 $i \ge j$이면 $N^i b_j = 0_V$"를 보인다. $i = 0$이면 $j \ge 1 > 0$이고 $N^0 b_j = i_V(b_j) = b_j = b_{j-0}$이다([[power-of-linear-map|거듭제곱]]의 정의). $i$에서 성립한다고 하자. 거듭제곱의 (2)의 (i)에 의해 $N^{i+1} = N \circ N^i$이므로 $N^{i+1} b_j = N(N^i b_j)$이다. $i + 1 < j$이면 $i < j$이므로 $N^i b_j = b_{j-i}$이고, $j - i \ge 2$이므로 $l = j - i - 1$은 $1 \le l \le p - 1$이며 사슬의 셋째 조건에 의해 $N b_{l+1} = b_l$, 곧 $N^{i+1} b_j = b_{j-(i+1)}$이다. $i + 1 = j$이면 $N^i b_j = b_1$이고 둘째 조건에 의해 $N^{i+1} b_j = Nb_1 = 0_V$이다. $i + 1 > j$이면 (Z1)에 의해 $i \ge j$이므로 $N^i b_j = 0_V$이고 [[linear-map|선형사상]]의 (T1)에 의해 $N^{i+1} b_j = N 0_V = 0_V$이다. (Z5)에 의해 세 경우가 전부이다.

(ii) $j - 1 < j$이므로 (i)에 의해 $N^{j-1} b_j = b_1$이고, $j \ge j$, $p \ge j$이므로 $N^j b_j = 0_V$, $N^p b_j = 0_V$이다. $b_j = 0_V$이면 (T1)에 의해 $N^{j-1} b_j = 0_V$이므로 $b_1 = 0_V$가 되어 첫째 조건에 어긋난다. 따라서 $b_j \ne 0_V$이다.

(iii) 둘째 조건 $Nb_1 = 0_V$이 [[kernel-and-range|핵]]의 정의이다.

(iv) [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)에 의해 모든 $v$에서 $(T - \lambda i_V)v = Tv - \lambda v$이다. [[vector-space-basic-properties|(B12)]]에 의해 $Tb_1 - \lambda b_1 = 0_V$인 것은 정확히 $Tb_1 = \lambda b_1$일 때이다. $Tb_{j+1} - \lambda b_{j+1} = b_j$이면 양변에 $\lambda b_{j+1}$을 더해 $Tb_{j+1} = b_j + \lambda b_{j+1}$이고([[vector-space|벡터공간]]의 덧셈의 결합법칙과 역원), 거꾸로 $Tb_{j+1} = b_j + \lambda b_{j+1}$이면 양변에서 $\lambda b_{j+1}$을 빼 $Tb_{j+1} - \lambda b_{j+1} = b_j$이다. 따라서 사슬의 세 조건은 진술의 세 조건과 같다. $b_1 \ne 0_V$이고 $Tb_1 = \lambda b_1$이므로 $b_1$은 $\lambda$에 속하는 고유벡터이다. 끝으로 (B3)에 의해 $0 v = 0_V$이고, (B2)에 의해 $-0_V = 0_V$이므로($0_V + 0_V = 0_V$) $(T - 0\, i_V)v = Tv + 0_V = Tv$이다. 두 함수의 값이 모두 같으므로 $T - 0\, i_V = T$이다([[function|함수]]의 같음).

**(2).** (i) 처음 $q$개([[finite-sum-of-vectors|벡터의 유한 합]])의 항은 $b_1, \dots, b_q$이다. 첫째·둘째 조건은 $b_1$에 관한 것이므로 그대로이고, $1 \le j \le q - 1$이면 $j \le p - 1$이므로 셋째 조건이 성립한다.

(ii) 덧붙인 열의 처음 $p$개는 $b_1, \dots, b_p$이고 $(p+1)$번째 항은 $x$이다. $p \ge 1$이므로 첫 항은 $b_1$이고 첫째·둘째 조건이 성립한다. $1 \le j \le p - 1$이면 셋째 조건은 원래 사슬의 것이고, $j = p$이면 $N x = b_p$가 그 조건이다.

(iii) $p = 1$이면 셋째 조건의 $j$가 없으므로 조건은 $v \ne 0_V$와 $Nv = 0_V$뿐이다.

**(3).** (i) 자연수 $p$에 대한 수학적 귀납법으로 "길이 $p$인 $N$의 모든 조르당 사슬은 일차독립"을 보인다. $p = 1$이면 $b_1 \ne 0_V$이므로 [[linear-independence|일차독립]]의 (I4)에 의해 일차독립이다. 길이 $p$에서 성립한다고 하고 $b_1, \dots, b_{p+1}$이 길이 $p + 1$인 사슬이며 $\alpha_1 b_1 + \cdots + \alpha_{p+1} b_{p+1} = 0_V$라 하자. 양변에 $N^p$을 적용하면 (T1)과 (T5)에 의해 $j$번째 항이 $\alpha_j N^p b_j$인 열의 합이 $0_V$이다. (1)의 (i)에 의해 $j \le p$이면 $N^p b_j = 0_V$이므로 그 항은 $\alpha_j 0_V = 0_V$((B4))이고, $j = p + 1$이면 $N^p b_{p+1} = b_1$이다. 벡터의 유한 합의 (H7)에 의해 합은 $\alpha_{p+1} b_1$이므로 $\alpha_{p+1} b_1 = 0_V$이고, $b_1 \ne 0_V$이므로 (B6)에 의해 $\alpha_{p+1} = 0$이다. (합의 정의)와 (B3)에 의해
$$
\begin{aligned}
0_V &= (\alpha_1 b_1 + \cdots + \alpha_p b_p) + 0\, b_{p+1} \\
&= \alpha_1 b_1 + \cdots + \alpha_p b_p
\end{aligned}
$$
이다. (2)의 (i)에 의해 $b_1, \dots, b_p$는 길이 $p$인 사슬이므로 귀납 가정에 의해 $\alpha_1 = \cdots = \alpha_p = 0$이다. 따라서 길이 $p + 1$인 사슬도 일차독립이다.

일차독립이므로 (I2)에 의해 서로 다른 두 자리의 항은 서로 다르다. 각 $b_j$는 $\operatorname{span}(b_1, \dots, b_p)$에 들고([[linear-combination-and-span|일차결합과 생성]]의 (N2)) 그 생성은 부분공간이므로((N1)), [[sequences-in-a-subspace|부분공간 안의 열]]의 (J4)에 의해 $b_1, \dots, b_p$는 그 부분공간의 기저이다. [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 그 차원은 $p$이다.

(ii) [[power-of-linear-map|거듭제곱]]의 정의에 의해 $N^i \in L(V, V)$이므로 [[kernel-and-range|핵과 상]]의 (2)에 의해 $S_i$는 $j$번째 항이 $N^i b_j$인 열 $u$의 생성 $\operatorname{span}(u)$이다. (1)의 (i)에 의해 $j \le i$이면 $u_j = 0_V$이고 $j > i$이면 $u_j = b_{j-i}$이다.

$i \ge p$이면 모든 $j \le p \le i$에서 $u_j = 0_V$이다. [[subspace|부분공간]]의 (P4)에 의해 $\{0_V\}$는 부분공간이므로 (N3)에 의해 $\operatorname{span}(u) \subseteq \{0_V\}$이고, (N1)에 의해 $0_V \in \operatorname{span}(u)$이므로 $\operatorname{span}(u) = \{0_V\}$이다.

$i < p$이면 $U = \operatorname{span}(b_1, \dots, b_{p-i})$라 하자. $u$의 각 항은 $0_V$이거나, $1 \le j - i \le p - i$인 $b_{j-i}$이므로 $U$에 든다((N1), (N2)). 따라서 (N3)에 의해 $\operatorname{span}(u) \subseteq U$이다. 거꾸로 $1 \le l \le p - i$이면 $l + i \le p$이고 $b_l = u_{l+i} \in \operatorname{span}(u)$이므로 (N3)에 의해 $U \subseteq \operatorname{span}(u)$이다.

불변성: $i = 1$에 쓰면 거듭제곱의 (1)에 의해 $N^1 = N$이다. $p \ge 2$이면 $\{Nx\}$는 $\operatorname{span}(b_1, \dots, b_{p-1})$이고, 그 각 항은 $\operatorname{span}(b_1, \dots, b_p)$에 들므로 (N3)에 의해 그 안에 포함된다. $p = 1$이면 $\{Nx\} = \{0_V\}$이고 $0_V$는 그 생성에 든다. 따라서 $x \in \operatorname{span}(b_1, \dots, b_p)$이면 $Nx$도 그 안에 있다.

**(4).** (i) 있다는 것은 [[concatenating-bases|이어 붙인 기저]]의 (2)의 (ii)이다. $(k, j), (k', j') \in \Lambda$이고 $s_{k-1} + j = s_{k'-1} + j'$이라 하자. $k < k'$이면 (2)의 (ii)와 (i)에 의해 $s_{k-1} + j \le s_k \le s_{k'-1}$이고 $j' \ge 1$이므로 (Z7)에 의해 $s_{k'-1} < s_{k'-1} + j'$이며, (Z6)에 의해 $s_{k-1} + j < s_{k'-1} + j'$이 되어 (L1)에 어긋난다. $k > k'$이어도 같다. (Z5)에 의해 $k = k'$이고, (Z7)에 의해 $j = j'$이다. $c_i = b_{k,j}$는 차례로 이어 붙인 열의 정의이다.

(ii) 먼저 다음 (가)를 보인다.

> (가) 자연수 $r$, 자연수의 열 $p_1, \dots, p_r$과 그 $\Lambda$, 함수 $e : \Lambda \to V$에 대하여, $e$로 정한 열 $\mathcal{E}_1, \dots, \mathcal{E}_r$($\mathcal{E}_k$의 $j$번째 항은 $e_{k,j}$)을 차례로 이어 붙인 열을 $d$라 하고, $\mathcal{E}_k$의 합을 $w_k$라 하면 $d_1 + \cdots + d_{s_r} = w_1 + \cdots + w_r$이다.

$r$에 대한 수학적 귀납법으로, 길이 $r$인 모든 열 $p$와 모든 $e$에 대하여 보인다. $r = 1$이면 이어 붙인 기저의 (2)의 (iii)에 의해 $d = \mathcal{E}_1$이므로 왼쪽은 $w_1$이고, (H0)에 의해 길이 $1$인 열 $w_1$의 합도 $w_1$이다. $r \ge 2$이면 같은 (iii)에 의해 $d$는 처음 $r - 1$개 $\mathcal{E}_1, \dots, \mathcal{E}_{r-1}$을 차례로 이어 붙인 길이 $s_{r-1}$인 열 $d'$과 $\mathcal{E}_r$을 이어 붙인 열이다. (H2)에 의해 $d$의 합은 $d'$의 합과 $w_r$의 합이고, 귀납 가정(처음 $r - 1$개의 $p$와 $e$의 제한에 대한 것. 그 $s_k$, $w_k$는 $k \le r - 1$에서 같다)에 의해 $d'$의 합은 $w_1 + \cdots + w_{r-1}$이다. (합의 정의)에 의해 $(w_1 + \cdots + w_{r-1}) + w_r = w_1 + \cdots + w_r$이다.

이제 $(k, j) \in \Lambda$에서 $e_{k,j} = \alpha_{s_{k-1}+j}\, b_{k,j}$로 두면 이어 붙인 기저의 (2)의 (ii)에 의해 $s_{k-1} + j \in \{1, \dots, n\}$이므로 [[real-function-space|(G)]]에 의해 함수 $e : \Lambda \to V$가 있다. $i$번째 항이 $\alpha_i c_i$인 열을 $d$라 하면 모든 $(k, j) \in \Lambda$에서 $d_{s_{k-1}+j} = \alpha_{s_{k-1}+j}\, b_{k,j} = e_{k,j}$이므로, (2)의 (iii)의 유일성에 의해 $d$는 $\mathcal{E}_1, \dots, \mathcal{E}_r$을 차례로 이어 붙인 열이다. (가)에서 결론이 나온다. $w_k$는 $j$번째 항이 $\alpha_{s_{k-1}+j}$인 계수의 열에 대한 $\mathcal{B}_k$의 일차결합이므로 $\operatorname{span}(\mathcal{B}_k)$에 든다.

(iii) [[independent-subspaces|일차독립인 부분공간들]]의 정의에서처럼 (G)에 의해 $k$번째 값이 $\operatorname{span}(\mathcal{B}_k)$인 부분공간의 열이 있다((N1)). $x \in \operatorname{span}(c)$이면 $x = \alpha_1 c_1 + \cdots + \alpha_n c_n$인 실수의 열이 있고, (ii)에 의해 $x = w_1 + \cdots + w_r$이며 $w_k \in \operatorname{span}(\mathcal{B}_k)$이므로 $x$는 합의 원소이다. 거꾸로 $\operatorname{span}(c)$는 부분공간이고((N1)), (i)에 의해 $b_{k,j} = c_{s_{k-1}+j}$이므로 (N2)에 의해 각 $b_{k,j}$가 $\operatorname{span}(c)$에 들며, (N3)에 의해 $\operatorname{span}(\mathcal{B}_k) \subseteq \operatorname{span}(c)$이다. 일차독립인 부분공간들의 (1)에 의해 합은 $\operatorname{span}(c)$에 포함된다.

**(5).** $p''$로 정한 자리를 $s''_k$로 쓴다. 먼저 (나) $0 \le k \le r$이면 $s''_k = s_k$이고, $0 \le k \le r'$이면 $s''_{r+k} = s_r + s'_k$임을 보인다. $k \le r$이면 $p''$의 처음 $k$개는 $p$의 처음 $k$개이므로 두 합이 같다. 둘째 식은 $k$에 대한 귀납으로, $k = 0$이면 $s''_r = s_r = s_r + 0$이고, $k + 1 \le r'$이면 이어 붙인 기저의 (2)의 (i)에 의해 $s''_{r+k+1} = s''_{r+k} + p''_{r+k+1} = (s_r + s'_k) + p'_{k+1} = s_r + s'_{k+1}$이다([[real-number-arithmetic|(K2)]]).

$(k, j) \in \Lambda''$이면 $k \le r$일 때 $j \le p''_k = p_k$이므로 $(k, j) \in \Lambda$이고, $k = r + k'$일 때 $j \le p'_{k'}$이므로 $(k', j) \in \Lambda'$이다. (Z5)에 의해 두 경우 가운데 정확히 하나이므로 (G)에 의해 진술의 값을 갖는 $b''$가 있고, 함수의 같음에 의해 하나뿐이다. $k \le r$이면 $b''$의 $k$번째 사슬은 $j$번째 항이 $b_{k,j}$인 열이고 $\lambda''_k = \lambda_k$이므로 $\lambda''_k$에 속하는 $T$의 사슬이다. $k = r + k'$이면 $j$번째 항이 $b'_{k',j}$인 열이고 $\lambda''_k = \lambda'_{k'}$이므로 같다.

$c$와 $c'$을 이어 붙인 열을 $d$라 하자. 길이는 $s_r + s'_{r'} = s''_{r+r'}$이다((나)). $(k, j) \in \Lambda''$이고 $k \le r$이면 (나)와 이어 붙인 기저의 (2)의 (ii), (i)에 의해 $s''_{k-1} + j = s_{k-1} + j \le s_k \le s_r$이므로 $d_{s''_{k-1}+j} = c_{s_{k-1}+j} = b_{k,j} = b''_{k,j}$이다. $k = r + k'$($k' \ge 1$)이면 $s''_{k-1} + j = s_r + (s'_{k'-1} + j)$이고 $1 \le s'_{k'-1} + j \le s'_{r'}$이므로 $d_{s''_{k-1}+j} = c'_{s'_{k'-1}+j} = b'_{k',j} = b''_{k,j}$이다. 이어 붙인 기저의 (2)의 (iii)의 유일성에 의해 $d$가 $(\lambda'', p'', b'')$의 이어 붙인 열이다.

**(6).** (i) $c$는 길이 $s_r$인 기저이므로 [[dimension|유한차원과 차원]]의 (2)에 의해 $s_r = n$이다. 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬을 $M$이라 하고, $l \in \{1, \dots, n\}$을 (4)의 (i)로 $l = s_{k-1} + j$라 쓰자. [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해 $[T]_c$의 $l$번째 열은 $[Tc_l]_c = [Tb_{k,j}]_c$이다. (1)의 (iv)에 의해 $j = 1$이면 $Tb_{k,1} = \lambda_k c_l$이므로 같은 항목의 (1)에 의해 $[Tc_l]_c = \lambda_k [c_l]_c = \lambda_k e_l$이다. $j \ge 2$이면 $(k, j - 1) \in \Lambda$이고 $s_{k-1} + (j - 1) = l - 1$이므로 $b_{k,j-1} = c_{l-1}$이고, $Tb_{k,j} = c_{l-1} + \lambda_k c_l$에서 $[Tc_l]_c = e_{l-1} + \lambda_k e_l$이다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (ii)에 의해 이것은 $M$의 $l$번째 열이다. [[matrix|행렬]]의 (3)에 의해 $[T]_c = M$이다. $N$의 사슬의 모임은 모든 $\lambda_k = 0$인 모임이므로((1)의 (iv)) 둘째 문장이 나온다.

(ii) $p_1 + \cdots + p_r = n$은 $s_r = n$이다. $(k, j) \in \Lambda$이면 이어 붙인 기저의 (2)의 (ii)에 의해 $l = s_{k-1} + j \in \{1, \dots, n\}$이므로 (G)에 의해 $b$가 있다. 기저에 관한 행렬의 (2)와 조르당 블록과 조르당 행렬의 (2)의 (ii)에 의해 $[TC_l]_{\mathcal{C}}$는 $j = 1$이면 $\lambda_k e_l$이고 $j \ge 2$이면 $e_{l-1} + \lambda_k e_l$이다. 한편 기저에 관한 행렬의 (1)에 의해 $[\lambda_k C_l]_{\mathcal{C}} = \lambda_k e_l$이고 $[C_{l-1} + \lambda_k C_l]_{\mathcal{C}} = e_{l-1} + \lambda_k e_l$이다. 같은 (1)에 의해 좌표벡터가 같은 두 벡터는 둘 다 같은 계수의 일차결합이므로 같다. 따라서 $j = 1$이면 $TC_l = \lambda_k C_l$이고 $j \ge 2$이면 $TC_l = C_{l-1} + \lambda_k C_l$이다. $\mathcal{C}$는 기저이므로 [[basis-iff-independent-and-spanning|기저와 일차독립·생성]]과 (I1)에 의해 $C_{s_{k-1}+1} \ne 0_V$이다. $j \ge 2$이면 $C_{l-1} = b_{k,j-1}$이므로, (1)의 (iv)에 의해 각 $\mathcal{B}_k$는 $\lambda_k$에 속하는 $T$의 사슬이다. 모든 $(k, j)$에서 $C_{s_{k-1}+j} = b_{k,j}$이므로 이어 붙인 기저의 (2)의 (iii)의 유일성에 의해 $\mathcal{C}$가 이어 붙인 열이다.

(iii) 빈 모임의 이어 붙인 열은 빈 열이고, [[basis|기저]]의 (Q1)에 의해 빈 열이 $V$의 기저인 것은 정확히 $V = \{0_V\}$일 때이다. 유한차원과 차원의 (3)에 의해 $\dim V \ge 1$이면 $V \ne \{0_V\}$이다.

**(7).** [[subspace|부분공간]]의 (P1)에 의해 $E$의 연산은 $V$의 연산을 제한한 것이고 $E$의 영벡터는 $0_V$이다. [[invariant-subspaces-of-self-adjoint-map|불변 부분공간]]의 정의에 의해 $v \in E$에서 $T|_E v = Tv$이므로, 고윳값과 고유벡터의 (1)을 $E$와 $V$에서 쓰면 $v \in E$에서 $(T|_E - \lambda i_E)v = Tv - \lambda v = (T - \lambda i_V)v$이다. 따라서 모든 항이 $E$에 드는 열에 대하여 두 사슬의 세 조건은 글자 그대로 같다. 모임의 각 사슬에 이것을 쓰면 둘째 문장이 나오고, 이어 붙인 열과 첫 벡터의 열은 같은 함수 $b$로 정해지므로 같다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 의 한 사상에서 길이 2 인 사슬과 길이 1 인 사슬]
$N(x_1, x_2, x_3) = (x_2 + x_3, 0, 0)$이라 합시다. $b_1 = e_1$, $b_2 = e_2$에서 $b_1 \ne 0$, $Nb_1 = (0, 0, 0)$, $Nb_2 = (1, 0, 0) = b_1$이므로 $e_1, e_2$는 길이 $2$인 $N$의 사슬입니다. $v = (0, 1, -1)$은 $v \ne 0$이고 $Nv = (1 - 1, 0, 0) = 0$이므로 길이 $1$인 사슬입니다((2)의 (iii)). 두 사슬의 모임($r = 2$, $p_1 = 2$, $p_2 = 1$)의 이어 붙인 열은 $e_1, e_2, v$이고, 이 열은 $\mathbb{R}^3$의 기저입니다. $a e_1 + b e_2 + c v = (a, b + c, -c) = 0$이면 $c = 0$, $b = 0$, $a = 0$이므로 일차독립이고, $\dim \mathbb{R}^3 = 3$이므로 [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (3)을 씁니다. 따라서 이 모임은 $N$의 조르당 기저이고, (6)의 (i)에 의해 그 기저에서의 행렬은
$$
\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
입니다(블록 $J_2(0)$, $J_1(0)$). 실제로 이어 붙인 열을 $c$라 하면 둘째 열은 $[Nc_2]_c = [c_1]_c = e_1$이고, $Nc_1 = Nc_3 = 0$이므로 나머지 열은 $0$입니다.
:::

:::example[2 에 속하는 사슬에서 T 로 다시 쓴 식]
$A = \begin{pmatrix} 2 & 5 \\ 0 & 2 \end{pmatrix}$이고 $T = T_A$([[matrix-vector-product|행렬과 벡터의 곱]]의 (2))라 합시다. $b_1 = (5, 0)$, $b_2 = (0, 1)$이면 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $T - 2\, i_{\mathbb{R}^2} = T_{A - 2I_2}$이고, $(A - 2I_2)b_1 = (0, 0)$, $(A - 2I_2)b_2 = (5, 0) = b_1$이므로 $b_1, b_2$는 $2$에 속하는 $T$의 사슬입니다. (1)의 (iv)의 식으로 확인하면 $Ab_1 = (10, 0) = 2b_1$이고 $Ab_2 = (5, 2) = b_1 + 2b_2$입니다. 이 사슬 하나로 된 모임의 이어 붙인 열 $b_1, b_2$는 (3)의 (i)에 의해 일차독립이고 $\dim \mathbb{R}^2 = 2$이므로 [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (3)에 의해 $\mathbb{R}^2$의 기저이며, 그 기저에서 $T$의 행렬은 $J_2(2)$입니다((6)의 (i)).
:::

:::counterexample[첫 벡터가 영벡터인 열의 예]
같은 $N$에서 길이 $2$인 열 $0, e_1$을 생각합시다. $N0 = 0$이고 $Ne_1 = (0, 0, 0)$이 첫째 항 $0$과 같으므로 둘째·셋째 조건은 성립하지만, 첫 벡터가 $0$이므로 사슬이 아닙니다. 이 열은 $0$을 항으로 가지므로 일차종속이고([[linear-independence|일차독립]]의 (I1)), (3)의 (i)의 결론이 성립하지 않습니다. 첫째 조건 $b_1 \ne 0_V$는 (3)의 (i)의 증명에서 기초 단계, $\alpha_{p+1} = 0$을 얻는 곳, 처음 $p$개가 사슬이라는 것((2)의 (i))을 쓰는 곳에서 쓰입니다.
:::

## 확인 질문

:::check[N 의 사슬 b₁, b₂, b₃ 에서 N² 을 적용하면 각 항은 무엇이 되는가?]
(1)의 (i)에 의해 $N^2 b_1 = 0_V$, $N^2 b_2 = 0_V$($2 \ge 1$, $2 \ge 2$), $N^2 b_3 = b_1$($2 < 3$)입니다. (3)의 (ii)와 맞게, $\operatorname{span}(b_1, b_2, b_3)$의 원소에 $N^2$을 적용한 것 전체는 $\operatorname{span}(b_1)$입니다.
:::

:::check[영사상 o 의 조르당 사슬은 어떤 열인가?]
$o b_1 = 0_V$는 늘 성립하고, $p \ge 2$이면 $ob_2 = 0_V$가 $b_1$이어야 하는데 $b_1 \ne 0_V$이므로 길이가 $2$ 이상인 사슬은 없습니다. 따라서 $o$의 사슬은 정확히 $0_V$가 아닌 벡터 하나로 된 길이 $1$인 열입니다((2)의 (iii)). $\dim V = n \ge 1$이면 $V$의 기저 $v_1, \dots, v_n$의 각 항을 길이 $1$인 사슬로 둔 모임이 $o$의 조르당 기저이고, 그 행렬은 블록이 $J_1(0)$ $n$개인 조르당 행렬, 곧 영행렬입니다.
:::
