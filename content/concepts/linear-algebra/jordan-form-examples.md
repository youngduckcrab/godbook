---
title: 조르당 표준형의 예
title_en: Examples of Jordan Normal Forms
aliases: [조르당 기저의 계산, 3 × 3 행렬의 닮음 부류, computing a Jordan basis]
kind: proposition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 특성다항식이 (2 − t)³ 인 3 × 3 행렬은 A − 2I 의 계수가 0, 1, 2 인지에 따라 세 조르당 행렬 가운데 하나와 닮는다는 것을 보이고, 고윳값이 1 과 −1 인 4 × 4 위삼각행렬에서 거듭제곱의 핵의 차원으로 사슬의 길이를 정한 뒤 실제로 조르당 기저와 닮음을 주는 행렬을 구한다.
requires: [function, prime-number, well-ordering-principle, real-number-arithmetic, vector-space, subspace, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, standard-basis, dimension, linear-map, linear-maps-form-a-vector-space, kernel-and-range, rank-and-nullity, rank-nullity-theorem, eigenvalue-and-eigenvector, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, change-of-basis-and-similarity, rank-of-a-matrix, characteristic-polynomial, characteristic-polynomial-of-triangular, eigenvalue-iff-root, split-characteristic-polynomial, algebraic-multiplicity, power-of-linear-map, minimal-polynomial-of-linear-map, matrix-in-bases, jordan-block, jordan-chain, jordan-normal-form, jordan-form-uniqueness-and-similarity]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4.4 Computing a Jordan canonical basis, pp.271–272; 5.1 Remarks about computing Jordan canonical basis, p.273"
    checked: original
    note: "출처 4.4절(pp.271–272)은 멱영 연산자의 거듭제곱의 핵의 차원으로 점 그림을 만든 뒤 가장 긴 사슬부터 끝 벡터를 풀어 조르당 기저를 찾는 절차를 적고, 5.1절(p.273)은 고윳값마다 Ker(A − λI)^k 를 계산해 일반화된 고유공간 위에서 같은 절차를 쓴다고 적는다. 출처는 이 절차를 'Let us say few words about computing a Jordan canonical basis' 로 소개한다. 이 항목의 (2)와 예시 '4 × 4 위삼각행렬의 조르당 기저를 찾는 순서'는 이 절차를 한 행렬에서 따라 한 것이고, 결과가 조르당 기저라는 것은 이어 붙인 열의 일차독립을 직접 계산해 확인한다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 def:JordanBlock 뒤의 예, src/jc/jc4.tex:2143–2176; 예 ex:FirstJordForm, src/jc/jc4.tex:3024–3147; IV.2 연습문제, src/jc/jc4.tex:3493–3506, 4380–4428; III.2 연습문제, src/jc/jc3.tex:2019–2037"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. ex:FirstJordForm(jc4.tex:3024–3147)은 특성다항식이 (x − 2)²(x − 6) 인 3 × 3 위삼각행렬에서 (T − 2I)^p 의 핵과 nullity 를 표로 계산해 string basis 와 Jordan form 을 구한다. (2)와 예시 '4 × 4 위삼각행렬의 조르당 기저를 찾는 순서'는 같은 발상이다. 연습문제(jc4.tex:4380–4428)는 고윳값이 −3 과 4 뿐인 3 × 3 행렬의 닮음 부류를 Jordan form 의 개수로 센다. (1)은 고윳값이 하나뿐인 3 × 3 행렬의 부류를 같은 방법으로 가르는 것이고, def:JordanBlock 뒤의 예(jc4.tex:2143–2176)는 고윳값이 1/2 뿐인 3 × 3 행렬이 세 닮음 부류로 나뉜다고 적고 그 대표로 블록 크기가 1, 1, 1 과 2, 1 과 3 인 Jordan form 을 든다. (1)과 같은 내용이다. 반례 '고윳값이 하나뿐인데 스칼라 행렬과 닮지 않은 3 × 3 행렬의 예'는 III.2 연습문제(jc3.tex:2019–2037, 고윳값이 0 뿐인 2 × 2 영행렬과 영이 아닌 멱영행렬이 닮지 않았다)와 같은 발상이다. 연습문제(jc4.tex:3493–3506)는 거듭제곱의 nullity 로 Jordan form 을 정하게 한다. 확인 질문 'A − 2I 의 계수가 1 인 (1)의 A 의 최소다항식은 무엇인가?'는 같은 발상의 물음이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(p_A = (2 − t)³ 인 3 × 3 의 세 부류를 rank 로 대조, 판정의 두 방향, V = {0} 의 빈 모임). 독립 검토 없음."
added: 2026-11-28
---

:::statement
조르당 블록과 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이고, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이며, 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것, 계수는 [[rank-of-a-matrix|행렬의 계수]]의 것이다. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이고, $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다.

1. (고윳값이 하나인 $3 \times 3$ 행렬) $A$가 $3 \times 3$ 행렬이고 $p_A = (2 - t)^3$이라 하자. 그러면 $\operatorname{rank}(A - 2I_3)$은 $0$, $1$, $2$ 가운데 하나이다.
   - (i) $\operatorname{rank}(A - 2I_3) = 0$인 것은 정확히 $A = 2I_3$일 때이다. 이때 $A$는 블록이 $J_1(2), J_1(2), J_1(2)$인 조르당 행렬이다.
   - (ii) $\operatorname{rank}(A - 2I_3) = 1$이면 $(A - 2I_3)^2 = O$이고, $A$는 블록이 $J_2(2), J_1(2)$인 조르당 행렬과 닮았다.
   - (iii) $\operatorname{rank}(A - 2I_3) = 2$이면 $\operatorname{rank}(A - 2I_3)^2 = 1$이고, $A$는 $J_3(2)$와 닮았다.
   
   (i)–(iii)의 세 조르당 행렬은 서로 닮지 않았다. 예를 들어 $A = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$이면 $p_A = (2 - t)^3$이고 $\operatorname{rank}(A - 2I_3) = 2$이므로 $A$는 $J_3(2)$와 닮았다.
2. (조르당 기저의 계산) 
   $$
   A = \begin{pmatrix} 1 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}
   $$
   이라 하자. $p_A = (t - 1)^3(t + 1)$이고, $k = 0, 1, 2, 3$에서 $\{x : (A - I_4)^k x = 0\}$의 차원은 차례로 $0, 2, 3, 3$이다. 사슬 $e_1, e_2$와 $e_2 - e_3$(둘 다 $1$에 속한다)과 $e_4$($-1$에 속한다)의 모임은 $T_A$의 조르당 기저이다. 따라서 열이 차례로 $e_1, e_2, e_2 - e_3, e_4$인 행렬을 $Q$, 블록이 $J_2(1), J_1(1), J_1(-1)$인 조르당 행렬을 $M$이라 하면 $Q$는 가역이고 $A = QMQ^{-1}$이다.
:::

:::english
Jordan blocks and Jordan matrices are as in their entry, Jordan bases as in the entry on Jordan chains, similarity as in the entry on change of basis and similar matrices, and rank as in the entry on the rank of a matrix. $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$, and $T_A$ is as in (2) of the entry on matrix–vector products.

1. (A $3 \times 3$ matrix with a single eigenvalue) Let $A$ be a $3 \times 3$ matrix with $p_A = (2 - t)^3$. Then $\operatorname{rank}(A - 2I_3)$ is one of $0$, $1$, $2$.
   - (i) $\operatorname{rank}(A - 2I_3) = 0$ exactly when $A = 2I_3$. In that case $A$ is the Jordan matrix with blocks $J_1(2), J_1(2), J_1(2)$.
   - (ii) If $\operatorname{rank}(A - 2I_3) = 1$, then $(A - 2I_3)^2 = O$ and $A$ is similar to the Jordan matrix with blocks $J_2(2), J_1(2)$.
   - (iii) If $\operatorname{rank}(A - 2I_3) = 2$, then $\operatorname{rank}(A - 2I_3)^2 = 1$ and $A$ is similar to $J_3(2)$.

   The three Jordan matrices in (i)–(iii) are pairwise not similar. For example, if $A = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$, then $p_A = (2 - t)^3$ and $\operatorname{rank}(A - 2I_3) = 2$, so $A$ is similar to $J_3(2)$.
2. (Computing a Jordan basis) Let
   $$
   A = \begin{pmatrix} 1 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}.
   $$
   Then $p_A = (t - 1)^3(t + 1)$, and the dimensions of $\{x : (A - I_4)^k x = 0\}$ for $k = 0, 1, 2, 3$ are $0, 2, 3, 3$. The collection of the chains $e_1, e_2$ and $e_2 - e_3$ (both belonging to $1$) and $e_4$ (belonging to $-1$) is a Jordan basis of $T_A$. Hence, if $Q$ is the matrix with columns $e_1, e_2, e_2 - e_3, e_4$ in this order and $M$ is the Jordan matrix with blocks $J_2(1), J_1(1), J_1(-1)$, then $Q$ is invertible and $A = QMQ^{-1}$.
:::

## 직관

조르당 기저를 구하는 일은 "몇 개의 사슬이 어떤 길이로 필요한가"를 먼저 세고, 그다음에 사슬을 채우는 두 단계입니다. 개수는 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (3)에 의해 $(A - \mu I)^k$의 핵의 차원만으로 정해지므로 벡터를 하나도 고르지 않고 알 수 있습니다. 비유하면, 책장을 짜기 전에 칸의 높이별 개수를 설계도에서 먼저 읽고, 그 뒤에 책을 꽂는 것과 같습니다. 설계도가 핵의 차원의 표이고, 책을 꽂는 일이 사슬의 끝 벡터를 고르는 일입니다.

크기가 $3$이고 고윳값이 하나뿐이면 사슬의 길이의 합이 $3$이므로 길이의 모양은 $1 + 1 + 1$, $2 + 1$, $3$의 셋뿐이고, 사슬의 개수 $3 - \operatorname{rank}(A - 2I_3)$이 그 가운데 하나를 고릅니다((1)).

## 증명

:::idea
(1)은 조르당 기저의 사슬의 개수가 $3 - \operatorname{rank}(A - 2I_3)$이고 길이의 합이 $3$이라는 것에서 길이를 정한다. (2)는 핵의 차원을 계산하고, 고른 사슬이 조르당 사슬이며 이어 붙인 열이 일차독립이라는 것을 직접 확인한다.
:::

:::proof
[[jordan-normal-form|조르당 표준형]]을 "표준형 항목", [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]을 "유일성 항목"이라 부른다. 정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L1)–(L3)으로 인용한다.

**(1).** $p_A = (2 - t)^3 = (-1)^3 (t - 2)^3$이므로 길이 $1$인 열 $\mu_1 = 2$, $m_1 = 3$이 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 완전 인수분해이고, 그 (2)의 (ii)에 의해 $A$의 고윳값은 $2$ 하나이다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이므로 표준형 항목의 (3)에 의해 $T_A$의 조르당 기저 $(\lambda, p, b)$(사슬 $R$개)가 있고, 같은 (3)에 의해 모든 $\lambda_i$는 고윳값 $2$이다. 유일성 항목의 (3)의 (i)에 의해 $R$은 $2$의 기하적 중복도이고, [[algebraic-multiplicity|두 중복도]]의 (4)에 의해 $R = 3 - \operatorname{rank}(A - 2I_3)$이다. $2$는 고윳값이므로 두 중복도의 (1)에 의해 $R \ge 1$이고, 사슬의 길이의 합은 이어 붙인 열의 길이 $3$이므로([[dimension|유한차원과 차원]]의 (2)) 길이가 $1$ 이상인 $R$개의 정수의 합이 $3$이어서 $R \le 3$이다. 따라서 $\operatorname{rank}(A - 2I_3) \in \{0, 1, 2\}$이다.

(i) $\operatorname{rank}(A - 2I_3) = 0$인 것은 [[rank-of-a-matrix|행렬의 계수]]의 (6)에 의해 정확히 $A - 2I_3 = O$, 곧 $A = 2I_3$일 때이다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (3)의 (ii)에 의해 대각행렬 $2I_3$은 블록이 $J_1(2)$ 셋인 조르당 행렬이다.

(ii) $R = 2$이다. 길이는 자연수이고 합이 $3$이므로, 두 길이 가운데 하나는 $2$이고 다른 하나는 $1$이다(둘 다 $1$이면 합이 $2$, 하나가 $3$ 이상이면 합이 $4$ 이상). 유일성 항목의 (2)를 $\mu = 2$, $k = 2$에 쓰면 $t^{(2,2)} = (0, 0)$이므로 $\operatorname{rank}(T_A - 2i)^2 = 0$이고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)와 [[power-of-linear-map|거듭제곱]]의 (5)의 (i), 행렬의 계수의 (6)에 의해 $(A - 2I_3)^2 = O$이다. $c$를 $(\lambda, p, b)$의 이어 붙인 열, $Q_0$를 $c$를 열로 하는 행렬이라 하면 [[jordan-chain|조르당 사슬]]의 (6)의 (i)에 의해 $[T_A]_c$는 블록이 차례로 $J_{p_1}(2), J_{p_2}(2)$인 조르당 행렬 $M_0$이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $Q_0$은 가역이며 $M_0 = Q_0^{-1}AQ_0$이므로 $A$와 $M_0$은 닮았다. $M_0$의 블록이 $J_1(2), J_2(2)$이면 유일성 항목의 (7)에 의해 $M_0$은 블록이 $J_2(2), J_1(2)$인 조르당 행렬과 닮았다(두 번호를 맞바꾸는 전단사). 닮음은 동치관계이므로([[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (4)) $A$는 블록이 $J_2(2), J_1(2)$인 조르당 행렬과 닮았다.

(iii) $R = 1$이고 그 길이는 $3$이다. 유일성 항목의 (2)를 $\mu = 2$, $k = 2$에 쓰면 $t^{(2,2)} = (1)$이므로 $\operatorname{rank}(T_A - 2i)^2 = 1$이고, (ii)에서처럼 고윳값과 고유벡터의 (4)와 거듭제곱의 (5)의 (i), 행렬의 계수의 정의에 의해 $\operatorname{rank}(A - 2I_3)^2 = 1$이다. (ii)와 같이 조르당 사슬의 (6)의 (i)과 기저 변환과 닮은 행렬의 (7)에 의해 $A$는 블록이 $J_3(2)$ 하나인 조르당 행렬, 곧 $J_3(2)$와 닮았다(조르당 블록과 조르당 행렬의 (3)의 (i)).

세 조르당 행렬은 블록의 길이가 각각 $(1, 1, 1)$, $(2, 1)$, $(3)$이어서 블록의 개수가 $3, 2, 1$로 다르므로, 유일성 항목의 (7)에 의해 서로 닮지 않았다.

예의 $A$는 위삼각행렬이고 대각성분이 모두 $2$이므로 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (1)에 의해 $p_A = (2 - t)^3$이다. $A - 2I_3$의 열은 $0$, $e_1$, $e_1 + e_2$이고, $e_1$과 $e_1 + e_2$는 일차독립이며 셋째 열은 앞의 두 열의 생성에 드므로, 열공간은 $\operatorname{span}(e_1, e_1 + e_2)$이고 그 차원은 $2$이다. 따라서 (iii)에 의해 $A$는 $J_3(2)$와 닮았다.

**(2).** $A$는 위삼각행렬이고 대각성분이 $1, 1, 1, -1$이므로 삼각행렬의 특성다항식의 (2)에 의해 $p_A = (t - 1)^3(t + 1)$이다. $N = A - I_4$의 열은 $0$, $e_1$, $e_1$, $-2e_4$이므로 [[matrix-vector-product|행렬과 벡터의 곱]]에 의해 $Nx = (x_2 + x_3)e_1 - 2x_4 e_4$이고, $N^2 x = N\bigl((x_2 + x_3)e_1 - 2x_4 e_4\bigr) = 4x_4 e_4$, $N^3 x = -8x_4 e_4$이다(거듭제곱의 (5)의 (ii)에 의해 $N^{k+1}x = N(N^k x)$). 핵은 $k = 0$에서 $\{0\}$, $k = 1$에서 $x_2 + x_3 = 0$이고 $x_4 = 0$인 벡터 전체 $\operatorname{span}(e_1, e_2 - e_3)$, $k = 2, 3$에서 $x_4 = 0$인 벡터 전체 $\operatorname{span}(e_1, e_2, e_3)$이므로, 차원은 $0, 2, 3, 3$이다.

$Ne_1 = 0$, $Ne_2 = e_1$이고 $e_1 \ne 0$이므로 $e_1, e_2$는 $N = A - I_4$의 조르당 사슬, 곧 $1$에 속하는 $T_A$의 조르당 사슬이다(사슬 항목, 곧 [[jordan-chain|조르당 사슬]]의 정의와 고윳값과 고유벡터의 (4)). $N(e_2 - e_3) = e_1 - e_1 = 0$이고 $e_2 - e_3 \ne 0$이므로 길이 $1$인 사슬이다(조르당 사슬의 (2)의 (iii)). $(A + I_4)e_4 = -e_4 + e_4 = 0$이고 $e_4 \ne 0$이므로 $e_4$는 $-1$에 속하는 길이 $1$인 사슬이다. 이 세 사슬의 모임의 이어 붙인 열은 $e_1, e_2, e_2 - e_3, e_4$이다. 이 열은 일차독립이다. $\alpha e_1 + \beta e_2 + \gamma(e_2 - e_3) + \delta e_4 = (\alpha, \beta + \gamma, -\gamma, \delta) = 0$이면 $\alpha = \gamma = \delta = 0$이고 $\beta = 0$이다. $\dim \mathbb{R}^4 = 4$이므로([[dimension|유한차원과 차원]]의 (4)) 일차독립인 길이 $4$인 이 열은 $\mathbb{R}^4$의 기저이다. 곧 이 모임은 $T_A$의 조르당 기저이다(조르당 사슬의 정의).

조르당 사슬의 (6)의 (i)에 의해 이 기저 $c$에서 $[T_A]_c = M$이고, 기저 변환과 닮은 행렬의 (7)을 $B = Q$, $M = A$로 쓰면 $Q$는 가역이며 $[T_A]_c = Q^{-1}AQ$이므로 $M = Q^{-1}AQ$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1), (4)와 $QQ^{-1} = I_4$에 의해 $A = QMQ^{-1}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[4 × 4 위삼각행렬의 조르당 기저를 찾는 순서]
(2)의 $A$에서 실제로 기저를 찾는 순서는 이렇습니다. 고윳값 $1$에 대하여 핵의 차원 $0, 2, 3, 3$에서 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (3)으로 길이 $1$인 사슬 $2 \cdot 2 - 0 - 3 = 1$개, 길이 $2$인 사슬 $2 \cdot 3 - 2 - 3 = 1$개, 길이 $3$인 사슬 $2 \cdot 3 - 3 - 3 = 0$개를 먼저 셉니다. 길이 $2$인 사슬의 끝 벡터는 $(A - I_4)^2$이 $0$으로 보내지만 $A - I_4$는 $0$으로 보내지 않는 벡터로 고르므로 $e_2$를 잡고, 첫 벡터는 $(A - I_4)e_2 = e_1$입니다. 길이 $1$인 사슬은 고유공간 $\operatorname{span}(e_1, e_2 - e_3)$에서 $e_1$과 일차독립인 벡터로 $e_2 - e_3$을 잡습니다. 고윳값 $-1$은 대수적 중복도가 $1$이므로 고유벡터 $e_4$ 하나입니다. 끝 벡터로 $e_2$ 대신 $e_2 + 7e_1$을 잡아도 첫 벡터는 $e_1$이고, 또 다른 조르당 기저가 됩니다.
:::

:::counterexample[고윳값이 하나뿐인데 스칼라 행렬과 닮지 않은 3 × 3 행렬의 예]
(1)의 예의 $A$는 고윳값이 $2$ 하나뿐이지만 $2I_3$과 닮지 않았습니다. 가역 $Q$에 대하여 $Q^{-1}(2I_3)Q = 2Q^{-1}Q = 2I_3$이므로 $2I_3$과 닮은 행렬은 $2I_3$ 자신뿐이고([[matrix-product-properties|행렬 곱의 성질]]의 (3), (4)), $A \ne 2I_3$이기 때문입니다. 고윳값이 하나뿐이라는 것만으로는 대각화할 수 있다는 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[A − 2I 의 계수가 1 인 (1)의 A 의 최소다항식은 무엇인가?]
$(X - 2)^2$입니다. $T_A$의 조르당 기저에서 사슬은 모두 $2$에 속하고, 그 개수는 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (3)의 (i)과 [[algebraic-multiplicity|두 중복도]]의 (4)에 의해 $3 - 1 = 2$이며 길이의 합은 $3$이므로, 길이는 $2$와 $1$입니다. 같은 항목의 (3)의 (iii)에 의해 고윳값 $2$에 속하는 가장 긴 사슬의 길이 $2$가 $m_A$에서 $X - 2$의 지수입니다. $A$의 고윳값은 $2$ 하나뿐이므로 $m_A = (X - 2)^2$입니다.
:::

:::check[(2)의 A 에서 고윳값 −1 에 대한 일반화된 고유공간의 차원은 무엇인가?]
$1$입니다. [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (3)의 (ii)에 의해 그 차원은 $-1$에 속하는 사슬의 길이의 합이고, (2)의 조르당 기저에서 $-1$에 속하는 사슬은 길이 $1$인 $e_4$ 하나입니다.
:::
