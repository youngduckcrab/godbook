---
title: 조르당 표준형
title_en: Jordan Normal Form
aliases: [조르당 정준형, 조르당 표준형의 존재, 조르당 기저의 존재, Jordan canonical form, Jordan normal form theorem]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 벡터공간 위의 선형사상 T 의 특성다항식이 완전히 인수분해되면, 고윳값마다 일반화된 고유공간 위의 멱영사상의 조르당 기저를 이어 붙여 T 의 조르당 기저를 얻고, 그 기저에서 T 의 행렬은 조르당 행렬이다. 거꾸로 조르당 기저가 있으면 특성다항식이 완전히 인수분해된다. 행렬로는, 정사각행렬이 조르당 행렬과 닮은 것은 정확히 특성다항식이 완전히 인수분해될 때이다. 고윳값마다의 멱영사상의 멱영지수는 그 고윳값의 깊이, 곧 최소다항식의 지수이다.
requires: [set, function, cartesian-product, power-set, diagonalizable, real-function-space, prime-number, well-ordering-principle, mathematical-induction, vector-space, subspace, finite-sum-of-vectors, basis, dimension, dimension-of-subspace, linear-map, linear-maps-form-a-vector-space, kernel-and-range, isomorphism, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, independent-subspaces, concatenating-bases, matrix, matrix-vector-product, matrix-product-properties, invertible-matrix, inverse-matrix-properties, matrix-in-bases, change-of-basis-and-similarity, characteristic-polynomial, eigenvalue-iff-root, algebraic-multiplicity, split-characteristic-polynomial, power-of-linear-map, minimal-polynomial-of-linear-map, generalized-eigenspace, generalized-eigenspace-decomposition, dimension-of-generalized-eigenspace, minimal-polynomial-and-depth, finite-preimages-lemma, jordan-block, nilpotent-map, jordan-chain, jordan-basis-of-nilpotent-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3절 Generalized eigenspaces 의 Theorem 3.4 와 Remark 3.5, p.262; 5절 Jordan decomposition theorem 의 Theorem 5.1 과 그 증명, pp.272–273"
    checked: original
    note: "출처 Theorem 5.1(p.272)은 연산자 A 에 대하여, 행렬이 대각성분이 고윳값 λ 이고 바로 위가 1 인 블록 (5.1)들의 블록 대각 꼴이 되는 기저(Jordan canonical basis)가 있다고 진술한다. 출처의 증명(pp.272–273)은 Theorem 3.4 와 Remark 3.5(p.262)에 따라 일반화된 고유공간 E_k 의 기저를 이어 붙이면 행렬이 diag{A₁, …, A_r} 꼴이 되고 N_k = A_k − λ_k I_{E_k} 가 멱영이므로 Theorem 4.2(Corollary 4.3)로 E_k 마다 조르당 기저를 찾아 대각에 λ_k 를 넣는다고 적는다. 출처의 Theorem 3.4 는 스펙트럼 σ(A) 의 점 λ₁, …, λ_r 와 특성다항식 Π(z − λ_k)^{m_k} 로 시작한다. 이 항목은 실수에서 특성다항식이 완전히 인수분해된다는 가정으로 (2)를 진술하고, 역방향 (3)을 더한다. (2)의 증명은 출처의 길을 따르되, 고윳값마다의 조르당 기저는 finite-preimages-lemma 의 (1)로 한꺼번에 얻고, 블록 대각 행렬을 거치지 않고 조르당 사슬의 모임을 jordan-chain 의 (5)로 합쳐 이어 붙인 기저(concatenating-bases 의 (3))로 만든다. 출처는 조르당 블록의 1 을 대각선 위에 둔다. 이 사이트의 조르당 블록도 같다. (1)의 멱영지수와 깊이의 관계는 출처 5.1절(p.273)이 Ker(A − λI)^k 가 멈추는 수 m_λ 로 일반화된 고유공간을 계산한다고 적는 것과 같은 수를 가리킨다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 def:JordanBlock, src/jc/jc4.tex:2121–2128; th:JordanForm 과 그 증명, src/jc/jc4.tex:2270–2459; IV.2 의 예 ex:FirstJordForm, SecJordanForm, src/jc/jc4.tex:3024–3256; IV.2 연습문제, src/jc/jc4.tex:4319–4330"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. th:JordanForm(jc4.tex:2270–2286)은 ℂⁿ 위의 모든 변환이 Jordan form 으로 나타난다고, 곧 모든 n × n 복소 행렬이 그 꼴과 닮았다고 진술한다. 이 항목의 (4)는 실수에서 특성다항식이 완전히 인수분해되는 행렬로 좁히고 그 역을 더한 것이다. 출처의 증명(jc4.tex:2295–2459)은 n 에 대한 귀납으로 고윳값 λ₁ 하나를 잡고 상 R(t − λ₁) 의 string basis 를 늘려 전체의 기저를 만든다. 이 항목은 일반화된 고유공간의 분해와 멱영사상의 조르당 기저로 증명한다. def:JordanBlock(jc4.tex:2121–2128)은 1 을 대각선 아래에 둔다. 이 사이트의 조르당 블록은 1 을 대각선 위에 둔다. 연습문제(jc4.tex:4319–4330)는 특성다항식이 x² + 1 인 2 × 2 실행렬의 Jordan form 을 묻고, 답은 복소수 고윳값으로 구한다. 이 항목의 (3)에 의해 실수에서 그 행렬에는 조르당 기저가 없다. 예시 '두 고윳값을 가진 3 × 3 행렬의 조르당 기저'는 IV.2 의 ex:FirstJordForm(jc4.tex:3024–3147)이 특성다항식이 (x − 2)²(x − 6) 인 3 × 3 위삼각행렬에서 한 고윳값에 길이 2 인 string 과 다른 고윳값의 고유벡터로 Jordan form 을 구하는 것과 같은 발상이다. 확인 질문 'T 가 대각화 가능이면 (1)의 N_j 는 무엇인가?'는 SecJordanForm(jc4.tex:3149–3256)이 대각화 가능한 행렬에서 t − 2 를 N_∞(t − 2) 로 제한한 것의 멱영지수가 1 이라고 적는 것과 같은 내용이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(p_A = (2 − t)³ 인 3 × 3 의 세 부류를 rank 로 대조, 판정의 두 방향, V = {0} 의 빈 모임). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 조르당 사슬, $\lambda$에 속하는 $T$의 조르당 사슬, $T$의 조르당 사슬의 모임 $(\lambda, p, b)$와 그 이어 붙인 열, $N$의 사슬의 모임, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다. 멱영과 멱영지수는 [[nilpotent-map|멱영사상]]의 것이다. 특성다항식 $p_T$, $p_A$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]과 [[characteristic-polynomial|특성다항식]]의 것이고, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]], 대수적 중복도와 기하적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]], 최소다항식 $m_T$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]], 일반화된 고유공간 $G_\lambda(T)$와 고윳값의 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이다. $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다.

1. (고윳값마다의 멱영사상) $\dim V = n \ge 1$이고 $p_T$가 완전히 인수분해되며 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. $j \in \{1, \dots, r\}$에 대하여 $G_j = G_{\mu_j}(T)$, $T_j = T|_{G_j}$, $i_{G_j}$를 $G_j$ 위의 항등함수, $N_j = T_j - \mu_j\, i_{G_j} \in L(G_j, G_j)$라 하고, $e_j$를 $T$에서 고윳값 $\mu_j$의 깊이라 하자.
   - (i) $G_j$는 차원이 $m_j \ge 1$인 $T$-불변 부분공간이다. $N_j$는 멱영이고 그 멱영지수는 $e_j$이며, $1 \le e_j \le m_j$이고
     $$
     \begin{aligned}
     m_T &= (X - \mu_1)^{e_1} \\
     &\qquad \cdots (X - \mu_r)^{e_r}
     \end{aligned}
     $$
     이다. 곧 $N_j$의 멱영지수는 $m_T$에서 $X - \mu_j$의 지수이다.
   - (ii) $\operatorname{Ker} N_j = \operatorname{Ker}(T - \mu_j\, i_V)$이고, $\dim \operatorname{Ker} N_j$는 $T$에서 $\mu_j$의 기하적 중복도이다.
   - (iii) 모든 항이 $G_j$에 드는 $V$의 열이 $N_j$의 조르당 사슬인 것은 정확히 그 열이 $\mu_j$에 속하는 $T$의 조르당 사슬일 때이다. 따라서 $N_j$의 사슬 $R$개의 모임 $(p, b)$($R \ge 1$)에 대하여, 모든 항이 $\mu_j$인 길이 $R$인 실수의 열을 $\lambda$라 하면 $(\lambda, p, b)$는 $T$의 조르당 사슬의 모임이고, 이어 붙인 열과 첫 벡터의 열은 어느 쪽으로 보아도 같다.
2. (존재) $\dim V = n \ge 1$이고 $p_T$가 완전히 인수분해되며 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. 그러면 $T$의 조르당 사슬의 모임 $(\lambda, p, b)$로서 $T$의 조르당 기저이고 모든 $\lambda_i$가 $\mu_1, \dots, \mu_r$ 가운데 하나인 것이 있다. 그 사슬의 개수를 $R$, 이어 붙인 열을 $c$라 하면 $R \ge 1$이고, $[T]_c$([[matrix-in-bases|기저에 관한 선형사상의 행렬]])는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 조르당 행렬이다. $V = \{0_V\}$이면 빈 모임이 $T$의 조르당 기저이다.
3. (판정) $\dim V = n \ge 1$이라 하자. $T$의 조르당 기저가 있는 것은 정확히 $p_T$가 완전히 인수분해될 때이다. 또 $(\lambda, p, b)$가 사슬 $R$개로 된 $T$의 조르당 기저이면
   $$
   \begin{aligned}
   p_T &= (-1)^n (t - \lambda_1)^{p_1} \\
   &\qquad \cdots (t - \lambda_R)^{p_R}
   \end{aligned}
   $$
   이고, 실수 $\nu$가 $T$의 고윳값인 것은 정확히 $\nu = \lambda_i$인 $i \in \{1, \dots, R\}$가 있을 때이다.
4. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. $p_A$가 완전히 인수분해되는 것은 정확히 가역 $n \times n$ 행렬 $Q$와 $n \times n$ 조르당 행렬 $M$이 있어
   $$
   A = QMQ^{-1}
   $$
   일 때이다. 이때 $Q$의 열을 차례로 늘어놓은 열은 $T_A$([[matrix-vector-product|행렬과 벡터의 곱]]의 (2))의 어떤 조르당 기저의 이어 붙인 열로 잡을 수 있다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $T \in L(V, V)$. Jordan chains, Jordan chains of $T$ belonging to $\lambda$, collections $(\lambda, p, b)$ of Jordan chains of $T$ and their concatenated sequences, collections of chains of $N$, and Jordan bases are as in the entry on Jordan chains; Jordan blocks $J_p(\lambda)$ and Jordan matrices are as in their entry. Nilpotency and the index of nilpotency are as in the entry on nilpotent maps. The characteristic polynomials $p_T$, $p_A$ are as in the entries on eigenvalues and roots of the characteristic polynomial and on characteristic polynomials; splitting and complete factorizations are as in the entry on split characteristic polynomials, algebraic and geometric multiplicities as in their entry, the minimal polynomial $m_T$ as in the entry on minimal polynomials of linear maps, and generalized eigenspaces $G_\lambda(T)$ and depths of eigenvalues as in the entry on generalized eigenspaces. $T$-invariant subspaces and restrictions $T|_E$ are as in the definition in the entry on invariant subspaces of self-adjoint maps.

1. (A nilpotent map for each eigenvalue) Let $\dim V = n \ge 1$, let $p_T$ split, and let $r$, $\mu$, $m$ be its complete factorization. For $j \in \{1, \dots, r\}$ let $G_j = G_{\mu_j}(T)$, $T_j = T|_{G_j}$, $i_{G_j}$ the identity function on $G_j$, $N_j = T_j - \mu_j\, i_{G_j} \in L(G_j, G_j)$, and let $e_j$ be the depth of the eigenvalue $\mu_j$ of $T$.
   - (i) $G_j$ is a $T$-invariant subspace of dimension $m_j \ge 1$. $N_j$ is nilpotent with index of nilpotency $e_j$, $1 \le e_j \le m_j$, and
     $$
     \begin{aligned}
     m_T &= (X - \mu_1)^{e_1} \\
     &\qquad \cdots (X - \mu_r)^{e_r}.
     \end{aligned}
     $$
     That is, the index of nilpotency of $N_j$ is the exponent of $X - \mu_j$ in $m_T$.
   - (ii) $\operatorname{Ker} N_j = \operatorname{Ker}(T - \mu_j\, i_V)$, and $\dim \operatorname{Ker} N_j$ is the geometric multiplicity of $\mu_j$ in $T$.
   - (iii) A sequence in $V$ all of whose terms lie in $G_j$ is a Jordan chain of $N_j$ exactly when it is a Jordan chain of $T$ belonging to $\mu_j$. Hence, for a collection $(p, b)$ of $R$ chains of $N_j$ ($R \ge 1$), if $\lambda$ is the sequence of real numbers of length $R$ all of whose terms are $\mu_j$, then $(\lambda, p, b)$ is a collection of Jordan chains of $T$, and its concatenated sequence and sequence of initial vectors are the same from either point of view.
2. (Existence) Let $\dim V = n \ge 1$, let $p_T$ split, and let $r$, $\mu$, $m$ be its complete factorization. Then there is a collection $(\lambda, p, b)$ of Jordan chains of $T$ that is a Jordan basis of $T$ and each $\lambda_i$ of which is one of $\mu_1, \dots, \mu_r$. If $R$ is its number of chains and $c$ its concatenated sequence, then $R \ge 1$ and $[T]_c$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$ in this order. If $V = \{0_V\}$, the empty collection is a Jordan basis of $T$.
3. (Criterion) Let $\dim V = n \ge 1$. $T$ has a Jordan basis exactly when $p_T$ splits. Moreover, if $(\lambda, p, b)$ is a Jordan basis of $T$ with $R$ chains, then
   $$
   \begin{aligned}
   p_T &= (-1)^n (t - \lambda_1)^{p_1} \\
   &\qquad \cdots (t - \lambda_R)^{p_R},
   \end{aligned}
   $$
   and a real number $\nu$ is an eigenvalue of $T$ exactly when $\nu = \lambda_i$ for some $i \in \{1, \dots, R\}$.
4. (Matrices) Let $n$ be a natural number and $A$ an $n \times n$ matrix. $p_A$ splits exactly when there are an invertible $n \times n$ matrix $Q$ and an $n \times n$ Jordan matrix $M$ with
   $$
   A = QMQ^{-1}.
   $$
   In that case the sequence of columns of $Q$ can be taken to be the concatenated sequence of some Jordan basis of $T_A$.
:::

## 직관

대각화할 수 없는 사상도 고윳값마다 따로 보면 단순해집니다. 특성다항식이 완전히 인수분해되면 5단원의 [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]에 의해 공간은 일반화된 고유공간들의 직합이고, 각 조각 $G_j$ 위에서 $T$는 "$\mu_j$배 + 멱영사상"입니다. 멱영사상에는 6단원의 [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]가 있으므로, 조각마다 그 기저를 잡아 이어 붙이면 전체의 조르당 기저가 됩니다. 비유하면, 여러 층의 건물에서 층마다 따로 짠 배치도를 층 순서대로 묶어 건물 전체의 도면을 만드는 것과 같습니다. 층이 일반화된 고유공간이고, 층마다의 배치도가 멱영사상의 조르당 기저입니다.

거꾸로 조르당 기저가 있으면 그 기저에서의 행렬이 조르당 행렬, 곧 위삼각행렬이므로 특성다항식은 대각성분으로 읽혀 완전히 인수분해됩니다. 그래서 실수에서는 "조르당 기저가 있다"와 "특성다항식이 완전히 인수분해된다"가 같은 조건입니다. 예를 들어 아래 반례의 행렬처럼 특성다항식에 실근이 하나도 없는 행렬은 고윳값이 없어 실수의 조르당 기저를 갖지 않습니다.

층 $G_j$ 위의 멱영사상 $N_j$를 몇 번 거듭하면 영사상이 되는지, 곧 멱영지수는 $G_j$를 채우는 데 걸리는 핵의 사슬의 길이, 5단원의 깊이 $e_j$이고, 그것이 최소다항식에서 $X - \mu_j$의 지수입니다((1)).

## 증명

:::idea
분해 $V = G_1 + \cdots + G_r$의 조각마다 멱영사상 $N_j$의 조르당 기저를 잡고, 그 사슬들을 $\mu_j$에 속하는 $T$의 사슬로 읽어 하나의 모임으로 합친다. 이어 붙인 열은 조각들의 기저를 이어 붙인 것이므로 $V$의 기저이다. 역방향은 조르당 행렬이 위삼각행렬이라는 것에서 나온다.
:::

:::hint
$N_j$가 멱영이라는 것은 [[generalized-eigenspace|일반화된 고유공간]]의 (6)의 (ii)에서 바로 나옵니다. 그 진술은 $(T_j - \mu_j\, i_{G_j})^k$가 영사상인 $k$를 정확히 알려 줍니다.
:::

:::hint
조각이 $r$개이므로 조르당 기저를 $r$번 "잡아야" 합니다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]로 한꺼번에 얻고, 모임은 [[jordan-chain|조르당 사슬]]의 (5)로 하나씩 합치십시오.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 인용한다. [[jordan-chain|조르당 사슬]]을 "사슬 항목", [[generalized-eigenspace|일반화된 고유공간]]을 "일반화 항목", [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]를 "분해 항목"이라 부른다.

**(1).** (i) 분해 항목의 (1)에 의해 $G_j \ne \{0_V\}$이고 $T$-불변이며, [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (2)에 의해 $\dim G_j = m_j$이다. $m_j$는 자연수이므로 (Z1)에 의해 $m_j \ge 1$이다. $V$의 기저 $\mathcal{B}$를 하나 잡으면([[dimension|유한차원과 차원]]의 (1)) [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)의 정의에 의해 $p_T = p_{[T]_{\mathcal{B}}}$이므로 $r$, $\mu$, $m$은 $p_{[T]_{\mathcal{B}}}$의 완전 인수분해이고, [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 $\mu_j$는 $[T]_{\mathcal{B}}$의 고윳값이며, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (6)에 의해 $T$의 고윳값이다. 따라서 깊이 $e_j$가 정해진다. 일반화 항목의 (6)의 (ii)를 $\lambda = \mu_j$에 쓰면, $0$ 이상인 정수 $k$에서 $N_j^k = (T_j - \mu_j\, i_{G_j})^k$가 $G_j$ 위의 영사상인 것은 정확히 $k \ge e_j$일 때이다. 일반화 항목의 (6)의 (i)에 의해 $e_j \ge 1$이므로 $e_j$는 자연수이고 $N_j^{e_j} = o$이다. 따라서 [[nilpotent-map|멱영사상]]의 정의에 의해 $N_j$는 멱영이고, $N_j^k = o$인 자연수 $k$는 정확히 $k \ge e_j$인 것들이므로 그 가운데 가장 작은 것, 곧 멱영지수는 $e_j$이다. $1 \le e_j \le m_j$와 $m_T$의 꼴은 [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (2)와 (1)이다.

(ii) 일반화 항목의 (5)의 (i)을 $\lambda = \mu_j$, $k = 1$에 쓰면 $\operatorname{Ker}(T_j - \mu_j\, i_{G_j})^1 = \operatorname{Ker}(T - \mu_j\, i_V)^1$이고, [[power-of-linear-map|거듭제곱]]의 (1)에 의해 $S^1 = S$이므로 $\operatorname{Ker} N_j = \operatorname{Ker}(T - \mu_j\, i_V)$이다. 오른쪽의 차원이 기하적 중복도이다([[algebraic-multiplicity|두 중복도]]의 정의).

(iii) 사슬 항목의 정의에 의해 $N_j = T_j - \mu_j\, i_{G_j}$의 조르당 사슬은 $\mu_j$에 속하는 $T_j$의 조르당 사슬이다. $G_j$는 $T$-불변이므로 사슬 항목의 (7)을 $E = G_j$, $\lambda = \mu_j$에 쓰면, 모든 항이 $G_j$에 드는 열이 $\mu_j$에 속하는 $T_j$의 조르당 사슬인 것은 정확히 $\mu_j$에 속하는 $T$의 조르당 사슬일 때이다. $N_j$의 사슬의 모임 $(p, b)$의 각 사슬은 $\mu_j$에 속하는 $T_j$의 사슬이므로 $(\lambda, p, b)$는 $T_j$의 조르당 사슬의 모임이고, 같은 (7)의 둘째 문장에 의해 $T$의 조르당 사슬의 모임이며 이어 붙인 열과 첫 벡터의 열은 같다. $N_j$의 사슬의 모임으로 본 이어 붙인 열과 첫 벡터의 열은 사슬 항목의 정의에 의해 이것과 같게 정한 것이다.

**(2).** $V = \{0_V\}$이면 빈 모임의 이어 붙인 열은 빈 열이고, [[basis|기저]]의 (Q1)에 의해 $V$의 기저이다. 이제 $\dim V = n \ge 1$이고 $p_T$가 완전히 인수분해된다고 하자.

(가) 조각마다의 조르당 기저. $G_j$는 [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 유한차원이고 (1)에 의해 $N_j$는 $G_j$ 위의 멱영사상이다. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (1)에 의해 $N_j$의 조르당 기저인 $N_j$의 사슬의 모임이 있고, $\dim G_j = m_j \ge 1$이므로 사슬 항목의 (6)의 (iii)에 의해 그 사슬의 개수는 $1$ 이상이다. 사슬의 개수 $R'$과 길이의 열과 함수의 세 쌍 전체의 집합(정수와, $\mathbb{N}$의 원소의 유한 열과, $\mathbb{Z} \times \mathbb{Z}$의 부분집합에서 $V$로의 함수의 순서쌍 전체)을 $\mathcal{A}$라 하고, 정수 $j \in \{1, \dots, r\}$와 $x \in \mathcal{A}$에 대하여 $P(j, x)$를 "$x$는 사슬이 $1$개 이상인 $N_j$의 사슬의 모임으로서 $N_j$의 조르당 기저이다"로 두자. 방금 본 것에 의해 모든 $j$에서 $P(j, x)$인 $x$가 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $j$에서 $P(j, x_j)$인 $\mathcal{A}$의 원소의 열 $x_1, \dots, x_r$이 있다. $x_j = (R_j, p^{(j)}, b^{(j)})$로 쓰고, 그 이어 붙인 열을 $c^{(j)}$라 하자. $c^{(j)}$는 $G_j$의 기저이고, [[dimension|유한차원과 차원]]의 (2)에 의해 그 길이는 $m_j$이다. 모든 항이 $\mu_j$인 길이 $R_j$인 실수의 열을 $\lambda^{(j)}$라 하면 (1)의 (iii)에 의해 $(\lambda^{(j)}, p^{(j)}, b^{(j)})$는 이어 붙인 열이 $c^{(j)}$인 $T$의 조르당 사슬의 모임이다.

(나) 기저들을 이어 붙인 열. [[concatenating-bases|이어 붙인 기저]]의 (2)를 $d_j = m_j$로 쓰고 $\Lambda_m = \{(j, l) : 1 \le j \le r,\ 1 \le l \le m_j\}$ 위의 함수 $\beta$를 $\beta_{j,l} = c^{(j)}_l$로 두자([[real-function-space|(G)]]). $\beta$의 $j$번째 열은 $c^{(j)}$이고 이것은 $G_j$의 기저이다. 분해 항목의 (2)에 의해 $G_1, \dots, G_r$은 일차독립이고 그 합은 $V$이므로, 이어 붙인 기저의 (3)에 의해 $c^{(1)}, \dots, c^{(r)}$을 차례로 이어 붙인 열 $c$는 $V$의 기저이다.

(다) 모임을 합친다. $1 \le J \le r$인 정수 $J$에 대하여 다음 명제를 $S(J)$라 하자.

> $S(J)$: $T$의 조르당 사슬의 모임으로서, 모든 고윳값 자리의 항이 $\mu_1, \dots, \mu_J$ 가운데 하나이고, 이어 붙인 열이 $\beta$를 $j \le J$로 제한한 것의 차례로 이어 붙인 열(곧 $c^{(1)}, \dots, c^{(J)}$를 차례로 이어 붙인 열)인 것이 있다.

$S(1)$은 $(\lambda^{(1)}, p^{(1)}, b^{(1)})$이 보여 준다(이어 붙인 기저의 (2)의 (iii)에 의해 길이가 $1$인 열의 차례로 이어 붙인 열은 그 열 자신이다). $1 \le J < r$이고 $S(J)$의 모임을 $\mathcal{C}$라 하자. 사슬 항목의 (5)를 $\mathcal{C}$와 $(\lambda^{(J+1)}, p^{(J+1)}, b^{(J+1)})$에 쓰면 두 모임을 합친 $T$의 조르당 사슬의 모임이 있고, 그 고윳값 자리의 항은 $\mu_1, \dots, \mu_{J+1}$ 가운데 하나이며, 그 이어 붙인 열은 $\mathcal{C}$의 이어 붙인 열과 $c^{(J+1)}$을 이어 붙인 열이다. 이어 붙인 기저의 (2)의 (iii)의 마지막 문장에 의해 이것은 $\beta$를 $j \le J + 1$로 제한한 것의 차례로 이어 붙인 열이다. 따라서 $S(J + 1)$이 참이다. [[mathematical-induction|수학적 귀납법]]에 의해 $S(r)$이 참이다.

$S(r)$의 모임 $(\lambda, p, b)$의 이어 붙인 열은 (나)의 $c$이므로 $V$의 기저이다. 곧 $(\lambda, p, b)$는 $T$의 조르당 기저이고 모든 $\lambda_i$는 $\mu_1, \dots, \mu_r$ 가운데 하나이다. 사슬 항목의 (6)의 (iii)에 의해 $R \ge 1$이고, (6)의 (i)에 의해 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 조르당 행렬이다.

**(3).** $p_T$가 완전히 인수분해되면 (2)에 의해 조르당 기저가 있다. 거꾸로 $(\lambda, p, b)$가 사슬 $R$개로 된 $T$의 조르당 기저이고 $c$가 그 이어 붙인 열이라 하자. 사슬 항목의 (6)의 (iii)과 (i)에 의해 $R \ge 1$이고 $M = [T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 $n \times n$ 조르당 행렬이다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)의 정의에 의해 $p_T = p_M$이고, [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (iii)에 의해 $p_M = (-1)^n (t - \lambda_1)^{p_1} \cdots (t - \lambda_R)^{p_R}$이며 $M$은 완전히 인수분해된다. 완전히 인수분해되는 특성다항식의 (5)의 둘째 문장에 의해 $T$도 완전히 인수분해된다. 또 같은 (2)의 (iii)에 의해 실수 $\nu$가 $M$의 고윳값인 것은 정확히 $\nu = \lambda_i$인 $i$가 있을 때이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (6)에 의해 $\nu$가 $T$의 고윳값인 것은 정확히 $\nu$가 $M = [T]_c$의 고윳값일 때이다.

**(4).** [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_A \in L(\mathbb{R}^n, \mathbb{R}^n)$이고, 유한차원과 차원의 (4)에 의해 $\dim \mathbb{R}^n = n \ge 1$이며, 고윳값과 특성다항식의 근의 (7)에 의해 $p_{T_A} = p_A$이다.

$p_A$가 완전히 인수분해된다고 하자. (2)에 의해 이어 붙인 열 $c$가 $\mathbb{R}^n$의 기저이고 $M = [T_A]_c$가 조르당 행렬인 $T_A$의 조르당 기저가 있다. $k$번째 열이 $c_k$인 $n \times n$ 행렬을 $Q$라 하면([[matrix|행렬]]의 (4)) 기저 변환과 닮은 행렬의 (7)을 $B = Q$, $M = A$로 쓴 것에 의해 $Q$는 [[invertible-matrix|가역]]이고 $M = Q^{-1}AQ$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1), (4)와 가역의 정의($QQ^{-1} = I_n$)에 의해 $QMQ^{-1} = (QQ^{-1})A(QQ^{-1}) = A$이다. $Q$의 열을 차례로 늘어놓은 열은 $c$이다.

거꾸로 $A = QMQ^{-1}$이고 $Q$가 가역, $M$이 조르당 행렬이라 하자. [[inverse-matrix-properties|역행렬의 성질]]의 (2)에 의해 $Q^{-1}$은 가역이고 그 역행렬은 $Q$이므로 $A = (Q^{-1})^{-1} M Q^{-1}$이고, 닮음의 정의에 의해 $A$와 $M$은 닮았다. 조르당 블록과 조르당 행렬의 (2)의 (iii)에 의해 $M$은 완전히 인수분해되므로, 완전히 인수분해되는 특성다항식의 (5)의 첫 문장에 의해 $A$도 완전히 인수분해된다. $\blacksquare$
:::

## 예시와 반례

:::example[두 고윳값을 가진 3 × 3 행렬의 조르당 기저]
블록이 차례로 $J_2(3)$, $J_1(-2)$인 조르당 행렬
$$
M = \begin{pmatrix} 3 & 1 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{pmatrix}
$$
과 $Q = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$로 만든 $B = QMQ^{-1}$을 봅시다. $Q^{-1} = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$이고
$$
B = \begin{pmatrix} 3 & 1 & -5 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{pmatrix}
$$
입니다. $B$는 위삼각행렬이므로 $p_B = -(t - 3)^2(t + 2)$이고 완전히 인수분해됩니다. $G_3(B) = \operatorname{span}(e_1, e_2)$ 위에서 $N_1 = T_B - 3i$는 $e_2$를 $e_1$로, $e_1$을 $0$으로 보내므로 사슬 $e_1, e_2$가 그 조르당 기저이고, $G_{-2}(B) = \operatorname{span}((1, 0, 1))$ 위에서는 길이 $1$인 사슬 $(1, 0, 1)$이 조르당 기저입니다. 두 모임을 합친 $e_1, e_2, (1, 0, 1)$이 $T_B$의 조르당 기저이고, 이것을 열로 하는 행렬이 바로 $Q$입니다. 실제로 $B(1, 0, 1) = (3 - 5, 0, -2) = -2(1, 0, 1)$입니다. 고윳값 $3$에서 $N_1$의 멱영지수 $2$는 가장 긴 사슬의 길이이고, (1)에 의해 $m_B = (X - 3)^2(X + 2)$입니다.
:::

:::counterexample[조르당 기저가 없는 2 × 2 행렬의 예]
$$
C = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}
$$
이면 $p_C(x) = (1 - x)^2 + 1$이고, 모든 실수 $x$에서 $(1 - x)^2 + 1 \ge 1 > 0$이므로 $p_C$에는 실근이 없습니다. 근이 없으므로 $C$에는 고윳값이 없고, $p_C$는 완전히 인수분해되지 않습니다(완전히 인수분해되면 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 고윳값이 있어야 합니다). (4)에 의해 $C$는 어떤 실수 조르당 행렬과도 닮지 않고, (3)에 의해 $T_C$에는 조르당 기저가 없습니다.
:::

## 확인 질문

:::check[T 가 대각화 가능이면 (1)의 N_j 는 무엇인가?]
영사상입니다. $\dim V = n \ge 1$이고 $T$가 대각화 가능이면 [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (5)에 의해 $p_T$가 완전히 인수분해되고 모든 고윳값의 깊이가 $1$입니다. (1)의 (i)에 의해 모든 $N_j$의 멱영지수가 $1$이므로 [[nilpotent-map|멱영사상]]의 (1)에 의해 $N_j = o$입니다. 곧 $G_j$ 위에서 $T$는 $\mu_j$배 사상입니다.
:::

:::check[1 × 1 행렬 (a) 는 어떤 조르당 행렬과 닮는가?]
$(a)$ 자신입니다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (3)의 (ii)에 의해 모든 $1 \times 1$ 행렬은 조르당 행렬이고, $Q = I_1$로 (4)의 등식이 성립합니다.
:::
