---
title: 조르당 블록의 거듭제곱
title_en: Powers of Jordan Blocks
aliases: [조르당 행렬의 거듭제곱, 조르당 블록의 k제곱, powers of a Jordan block, powers of a Jordan matrix]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 실수 λ 와 선형사상 T 에 대하여 λ의 스칼라배 사상에 T 를 더한 사상의 k제곱을 이항계수로 펼친 식을 다항식환의 이항정리와 대입으로 얻고, 이것으로 조르당 블록 J_p(λ) 의 k제곱에서 대각선보다 j 칸 위의 성분이 모두 C(k, j) 와 λ 의 (k − j)제곱의 곱이라는 것, J_p(0) 의 멱영지수가 p 라는 것, 조르당 행렬의 거듭제곱은 블록마다 계산된다는 것을 증명한다.
requires: [function, inverse-function, function-composition, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, power-of-a-real-number, vector-space, vector-space-basic-properties, finite-sum-of-vectors, linear-map, linear-map-examples, linear-maps-form-a-vector-space, basis, dimension, matrix, matrix-vector-product, matrix-product, standard-basis, invertible-matrix, matrix-in-bases, eigenvalues-of-triangular-matrix, ring, ring-basic-properties, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, binomial-coefficient, binomial-theorem, polynomial-ring, polynomials-and-polynomial-functions, power-of-linear-map, polynomial-of-linear-map, polynomial-of-map-and-matrices, block-triangular-determinant, concatenating-bases, jordan-block, nilpotent-map, jordan-chain]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.4절 An important application, Corollary 3.9 (p.264) 뒤의 테일러 공식 문단 (p.265); 9장 4절 Structure of nilpotent operators, (4.1) (p.266); 4장 2.2절 Some motivations: functions of operators (p.107); 4장 연습문제 1.6 (p.104), 2.3 (p.114); 9장 2.1절 Polynomials of operators (p.257); 9장 연습문제 2.1 (p.258)"
    checked: original
    note: "출처 p.265 는 차수가 d 인 다항식 p 의 테일러 공식 p(a + x) = Σ_{k=0}^{d} p^{(k)}(a)/k! · x^k 을 형식적인 계산으로 확인할 수 있는 'algebraic identity' 라고 적고, DN = ND 이므로 a 에 D 를, x 에 N 을 넣어 p(D + N) = Σ_{k=0}^{d} p^{(k)}(D)/k! · N^k 을 쓰며, N^m = 0 이면 처음 m 개의 항만 0 이 아닐 수 있다고 적는다. 이 항목의 (2)는 그 식을 p(x) = x^k 이고 D 가 스칼라배 사상 λ i_V 인 경우에 쓴 것과 같은 식이고(이때 p^{(j)}(λ)/j! 은 C(k, j)λ^{k−j} 이다), (2)의 둘째 식은 '처음 m 개의 항'과 같은 내용이다. 이 항목은 도함수와 교환하는 두 사상의 형식적 계산 대신, 다항식환 ℝ[X] 에서 이항정리로 (X + λ)^k 를 펼친 뒤 대입이 곱과 거듭제곱을 지킨다는 것으로 증명하므로, 한쪽이 스칼라배 사상인 경우만 진술한다. 출처 9장 2.1절(p.257)은 p(A)q(A) = q(A)p(A) = R(A)(R(z) = p(z)q(z))이므로 한 연산자 A 의 다항식만 다룰 때는 A 를 독립변수처럼 다루어도 된다고 적고, 이것은 (2)의 증명이 ℝ[X] 에서 펼친 식에 대입하는 것과 같은 발상이다. 출처 p.266 은 대각선 바로 위가 1 이고 나머지가 0 인 행렬 (4.1) 에 대하여 'It is easy to see that the matrix (4.1) is nilpotent' 라고 적는다. (3)의 (iii)은 그 행렬 J_p(0) 의 멱영지수가 p 라는 것까지 증명한 것이다. 출처 4장 2.2절(p.107)은 기저 B 에서의 행렬이 대각행렬 diag{λ₁, …, λ_n} 인 사상의 N제곱의 행렬이 diag{λ₁^N, …, λ_n^N} 이라고 적는다. (5)에서 모든 p_k 가 1 인 경우가 그 식과 같은 꼴이다. 반례 '교환하지 않는 대각행렬과 멱영행렬의 합의 제곱의 예'는 출처 p.266 첫 줄의 'Note, that the fact that N D = DN is essential here!' 를 2 × 2 행렬로 보인 것과 같은 발상이다. 예시 'J₂(3) 과 닮은 2 × 2 행렬의 거듭제곱'은 출처 4장 연습문제 2.3(p.114, 대각화로 A^{2004} 를 구하라는 문제)과 닮음으로 거듭제곱을 옮긴다는 발상이 같고, 대각행렬 대신 J₂(3) 을 쓴다. 확인 질문 'λ 가 0 이 아닌 실수이면 Jₚ(λ) 의 거듭제곱이 영행렬일 수 있는가?'는 멱영인 사상의 고윳값은 0 뿐임을 보이라는 출처 4장 연습문제 1.6(p.104), 그리고 같은 것을 보이게 하고 스펙트럼 사상 정리 없이 할 수 있는지 묻는 9장 연습문제 2.1(p.258)과 닿아 있다(J_p(λ) 의 고윳값은 λ 이다)."
  - ref: hefferon-linear-algebra
    loc: "Nilpotence 절 Strings 소절, 예 NilIndexFourOnCFour, src/jc/jc3.tex:634–667; 같은 소절의 연습문제 exer:IndNilLftShift, src/jc/jc3.tex:1329–1334, src/jc/jc3.tex:1855, src/jc/jc3.tex:2089–2091, 그 해답 src/jc/jc3.tex:2105; Polynomials of Maps and Matrices 소절의 연습문제, src/jc/jc4.tex:1103–1131, src/jc/jc4.tex:1133–1145; Similarity 절 Definition and Examples 소절의 연습문제, src/jc/jc2.tex:1061–1073"
    checked: original
    note: "Hefferon 5장은 스칼라를 복소수로 둔다. 예 NilIndexFourOnCFour(jc3.tex:634)는 ℂ⁴ 의 표준기저를 e₁ → e₂ → e₃ → e₄ → 0 으로 보내는 사상을 들고, 그 행렬이 대각선 바로 아래의 1 말고는 모두 0 이며 사상의 세제곱까지는 영사상이 아니고 네제곱은 영사상이라고 적는다. 그 행렬은 J₄(0) 의 전치행렬이고, 이것은 (3)의 (iii)을 p = 4 에 쓴 것과 같은 발상이다. 연습문제 exer:IndNilLftShift(jc3.tex:1329)는 실수의 세 쌍 위의 오른쪽 옮기기 (x, y, z) → (0, x, y) 의 멱영지수를 묻고, 그 사상의 표준행렬은 J₃(0) 의 전치행렬이다. jc3.tex:2089 의 연습문제는 교환하는 두 멱영행렬의 합과 곱이 멱영임을 보이라고 하고, 그 해답(jc3.tex:2105)은 합에 대해 'use the Binomial Theorem' 이라고 적는다. jc4.tex:1133 의 연습문제는 대각성분이 λ 이고 대각선 바로 아래가 1 인 행렬의 최소다항식을 묻고, 그 해답은 그 행렬에서 λI 를 뺀 행렬의 거듭제곱이 처음 0 이 되는 지수가 행렬의 크기라고 적는다. jc4.tex:1103 의 연습문제(𝒫_n 위의 미분 d/dx 의 최소다항식)의 해답도 대각선 바로 아래가 1 인 (n + 1) × (n + 1) 행렬의 거듭제곱이 처음 영행렬이 되는 지수가 n + 1 이라고 적는다. 이 항목은 1 을 대각선 위에 두는 J_p(λ)(실수)로 진술하고 성분의 식까지 증명한다. jc2.tex:1061 의 연습문제는 닮은 두 행렬의 k 제곱이 닮았음을 보이라고 하고, 그 해답은 T = PSP⁻¹ 이면 T² = PS²P⁻¹ 이고 귀납으로 모든 거듭제곱에 넓힌다고 적는다. 이것은 (6)의 (iii)과 같은 내용이고, 예시 'J₂(3) 과 닮은 2 × 2 행렬의 거듭제곱'이 쓰는 발상이다. 확인 질문 'λ 가 0 이 아닌 실수이면 Jₚ(λ) 의 거듭제곱이 영행렬일 수 있는가?'는 jc3.tex:1855 의 연습문제(멱영행렬의 고윳값은 0 뿐임을 보여라)와도 닿아 있다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(J₂(λ)² 로 성분식 대입, p = 1·λ = 0·k ≥ p 의 경계, ℝ[X] 의 이항정리를 대입하는 길). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이라 하자. $L(V, V)$와 그 덧셈과 스칼라배, [[linear-map-examples|영사상]] $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]]이다. 거듭제곱 $T^k$, $A^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 다항식환 $\mathbb{R}[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, $\mathbb{R}[X]$에서의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 합의 기호 $\sum_{j=m}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것으로, 그 항목의 (10)에 의해 벡터공간 $V$, $L(V, V)$와 $n \times n$ 행렬 전체의 덧셈군에서 쓴다. 이항계수 $C(k, j)$는 [[binomial-coefficient|이항계수]]의 정수이고, 실수로 보아 실수와 곱한다. 실수 $\lambda$의 거듭제곱 $\lambda^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다($\lambda^0 = 1$). 행렬, 성분, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix|행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 위삼각행렬은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]], 멱영행렬과 멱영지수는 [[nilpotent-map|멱영사상]]의 것이다. 조르당 블록 $J_p(\lambda)$, 조르당 행렬과 그 자리 $s_k$, 첨수의 집합 $\Lambda$는 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이고, 블록으로 쓴 꼴은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 것이다. 조르당 사슬, 사슬의 모임, 이어 붙인 열과 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, $[T]_{\mathcal{C}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다.

다음이 성립한다. 아래에서 $\lambda$는 실수이고 $k$는 $0$ 이상인 정수이다.

1. (다항식환에서) $\mathbb{R}[X]$에서
   $$
   (X + \lambda)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} X^j
   $$
   이다. 여기서 $X + \lambda$는 $X + \kappa(\lambda)$이고, $C(k, j)\lambda^{k-j}$는 정수 $C(k, j)$와 실수 $\lambda^{k-j}$의 곱인 실수이며 읽는 약속에 의해 $C(k, j)\lambda^{k-j} X^j$는 $\kappa\bigl(C(k, j)\lambda^{k-j}\bigr) X^j$이다. 따라서 $0 \le j \le k$이면 $\operatorname{coef}_j\bigl((X + \lambda)^k\bigr) = C(k, j)\lambda^{k-j}$이고, $j > k$이면 $\operatorname{coef}_j\bigl((X + \lambda)^k\bigr) = 0$이다.
2. (스칼라배 사상을 더한 사상) $T \in L(V, V)$이면
   $$
   (\lambda\, i_V + T)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j}\, T^j
   $$
   이다. 자연수 $m$에서 $T^m = o$이고 $k \ge m - 1$이면, $m \le j \le k$인 모든 $j$에서 $T^j = o$이고
   $$
   (\lambda\, i_V + T)^k = \sum_{j=0}^{m-1} C(k, j)\lambda^{k-j}\, T^j
   $$
   이다. $n$이 자연수이고 $A$가 $n \times n$ 행렬이면 $(\lambda I_n + A)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} A^j$이고, 자연수 $m$에서 $A^m = O$이고 $k \ge m - 1$이면 $m \le j \le k$인 모든 $j$에서 $A^j = O$이며 $(\lambda I_n + A)^k = \sum_{j=0}^{m-1} C(k, j)\lambda^{k-j} A^j$이다.
3. ($J_p(0)$의 거듭제곱) $p$가 자연수라 하자.
   - (i) ($k$칸 옮기기) $x = (x_1, \dots, x_p) \in \mathbb{R}^p$이면 $J_p(0)^k x$의 $i$번째 값은 $i + k \le p$이면 $x_{i+k}$이고, $i + k > p$이면 $0$이다.
   - (ii) (성분) $i, l \in \{1, \dots, p\}$이면 $J_p(0)^k$의 $(i, l)$ 성분은 $l = i + k$이면 $1$이고, 그 밖에는 $0$이다.
   - (iii) (멱영지수) $k \le p - 1$이면 $J_p(0)^k \ne O$이고, $k \ge p$이면 $J_p(0)^k = O$이다. 따라서 $J_p(0)$은 멱영행렬이고 그 멱영지수는 $p$이다.
4. ($J_p(\lambda)$의 거듭제곱) $p$가 자연수라 하자.
   - (i) $J_p(\lambda)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} J_p(0)^j$이다. $k \ge p - 1$이면 $J_p(\lambda)^k = \sum_{j=0}^{p-1} C(k, j)\lambda^{k-j} J_p(0)^j$이다.
   - (ii) (성분) $i, l \in \{1, \dots, p\}$라 하자. $0 \le l - i \le k$이면 $J_p(\lambda)^k$의 $(i, l)$ 성분은 $C(k, l - i)\lambda^{k-(l-i)}$이고, $l < i$이거나 $l - i > k$이면 $0$이다.
   - (iii) (대각선과 그 위의 줄) $J_p(\lambda)^k$는 위삼각행렬이고 대각성분은 모두 $\lambda^k$이다. $1 \le j \le p - 1$이고 $1 \le i \le p - j$이면, $(i, i + j)$ 성분은 $j \le k$일 때 $C(k, j)\lambda^{k-j}$이고 $j > k$일 때 $0$이다. 곧 대각선보다 $j$칸 위의 성분은 모두 같다.
5. (조르당 행렬의 거듭제곱) $r$이 자연수이고 $M$이 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이라 하자.
   - (i) (블록마다) $(a, j), (b, j') \in \Lambda$이면 $M^k$의 $(s_{a-1} + j,\ s_{b-1} + j')$ 성분은 $a = b$일 때 $J_{p_a}(\lambda_a)^k$의 $(j, j')$ 성분이고, $a \ne b$일 때 $0$이다. [[concatenating-bases|이어 붙인 기저]]의 (2)의 (ii)에 의해 $M^k$의 모든 성분은 이렇게 정해진다.
   - (ii) (블록으로 쓴 꼴) $r \ge 2$이고 $M'$이 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_{r-1}}(\lambda_{r-1})$인 조르당 행렬이면, $g = s_{r-1}$, $h = p_r$에 대하여
     $$
     M^k = \begin{pmatrix} M'^k & O \\ O & J_{p_r}(\lambda_r)^k \end{pmatrix}
     $$
     이다.
6. (사슬, 조르당 기저, 닮음)
   - (i) (사슬 위에서) $T \in L(V, V)$이고 $b_1, \dots, b_p$가 $\lambda$에 속하는 $T$의 조르당 사슬이며 $j \in \{1, \dots, p\}$라 하자. $k < j$이면 $q = k$, $k \ge j$이면 $q = j - 1$로 두면
     $$
     T^k b_j = \sum_{d=0}^{q} C(k, d)\lambda^{k-d}\, b_{j-d}
     $$
     이다.
   - (ii) (조르당 기저) $V$가 [[dimension|유한차원]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$라 하자. $r \ge 1$이고 실수의 열 $\mu_1, \dots, \mu_r$, 자연수의 열 $p_1, \dots, p_r$과 $b$로 된 $T$의 조르당 사슬 $r$개의 모임 $(\mu, p, b)$가 $T$의 조르당 기저이고 그 이어 붙인 열이 $c$이면, $[T^k]_c = M^k$이다. 여기서 $M$은 블록이 차례로 $J_{p_1}(\mu_1), \dots, J_{p_r}(\mu_r)$인 조르당 행렬이고, $M^k$의 성분은 (5)와 (4)로 주어진다.
   - (iii) (닮음) $n$이 자연수이고 $Q$가 [[invertible-matrix|가역]] $n \times n$ 행렬이며 $M$이 $n \times n$ 조르당 행렬이고 $A = QMQ^{-1}$이면 $A^k = QM^kQ^{-1}$이다.
:::

:::english
Let $V$ be a vector space. $L(V, V)$ with its addition and scalar multiplication and the zero map $o$ are those of the entry on spaces of linear maps, and $i_V$ is the identity function on $V$. Powers $T^k$, $A^k$ are those of the entry on powers of linear maps and matrices, and $f(T)$, $f(A)$ for $f \in \mathbb{R}[X]$ are those of the entry on evaluating polynomials at linear maps and matrices. The polynomial ring $\mathbb{R}[X]$, the coefficients $\operatorname{coef}_n$, the constant polynomials $\kappa(c)$ with the reading convention, and the indeterminate $X$ are those of the entry on polynomial rings, and powers in $\mathbb{R}[X]$ are those of the entry on finite products in a commutative ring. The summation symbol $\sum_{j=m}^{n}$ is that of the entry on finite sums in a ring; by (10) of that entry it is used in the additive groups of the vector spaces $V$, $L(V, V)$ and of all $n \times n$ matrices. The binomial coefficient $C(k, j)$ is the integer of the entry on binomial coefficients, regarded as a real number when multiplied by real numbers. The power $\lambda^k$ of a real number $\lambda$ is that of the entry on powers of real numbers ($\lambda^0 = 1$). Matrices, entries, the zero matrix $O$ and the identity matrix $I_n$ are those of the entry on matrices, the matrix product is that of the entry on matrix products, upper triangular matrices are those of the entry on eigenvalues of triangular matrices, and nilpotent matrices and the index of nilpotency are those of the entry on nilpotent maps. The Jordan block $J_p(\lambda)$, Jordan matrices with their positions $s_k$ and index set $\Lambda$ are those of the entry on Jordan blocks and Jordan matrices, and the block form is that of the entry on determinants of block triangular matrices. Jordan chains, collections of chains, the concatenated sequence and Jordan bases are those of the entry on Jordan chains, and $[T]_{\mathcal{C}}$ is that of the entry on matrices of linear maps with respect to bases.

The following hold. Below, $\lambda$ is a real number and $k$ is a nonnegative integer.

1. (In the polynomial ring) In $\mathbb{R}[X]$,
   $$
   (X + \lambda)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} X^j.
   $$
   Here $X + \lambda$ is $X + \kappa(\lambda)$, and $C(k, j)\lambda^{k-j}$ is the real number obtained by multiplying the integer $C(k, j)$ by the real number $\lambda^{k-j}$; by the reading convention $C(k, j)\lambda^{k-j} X^j$ is $\kappa\bigl(C(k, j)\lambda^{k-j}\bigr) X^j$. Hence $\operatorname{coef}_j\bigl((X + \lambda)^k\bigr) = C(k, j)\lambda^{k-j}$ if $0 \le j \le k$, and $\operatorname{coef}_j\bigl((X + \lambda)^k\bigr) = 0$ if $j > k$.
2. (A map plus a scalar multiple of the identity) If $T \in L(V, V)$, then
   $$
   (\lambda\, i_V + T)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j}\, T^j.
   $$
   If $T^m = o$ for a natural number $m$ and $k \ge m - 1$, then $T^j = o$ for every $j$ with $m \le j \le k$, and
   $$
   (\lambda\, i_V + T)^k = \sum_{j=0}^{m-1} C(k, j)\lambda^{k-j}\, T^j.
   $$
   If $n$ is a natural number and $A$ is an $n \times n$ matrix, then $(\lambda I_n + A)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} A^j$, and if $A^m = O$ for a natural number $m$ and $k \ge m - 1$, then $A^j = O$ for every $j$ with $m \le j \le k$ and $(\lambda I_n + A)^k = \sum_{j=0}^{m-1} C(k, j)\lambda^{k-j} A^j$.
3. (Powers of $J_p(0)$) Let $p$ be a natural number.
   - (i) (Shifting by $k$ places) If $x = (x_1, \dots, x_p) \in \mathbb{R}^p$, then the $i$th value of $J_p(0)^k x$ is $x_{i+k}$ if $i + k \le p$, and $0$ if $i + k > p$.
   - (ii) (Entries) If $i, l \in \{1, \dots, p\}$, then the $(i, l)$ entry of $J_p(0)^k$ is $1$ if $l = i + k$, and $0$ otherwise.
   - (iii) (Index of nilpotency) If $k \le p - 1$, then $J_p(0)^k \ne O$, and if $k \ge p$, then $J_p(0)^k = O$. Hence $J_p(0)$ is a nilpotent matrix whose index of nilpotency is $p$.
4. (Powers of $J_p(\lambda)$) Let $p$ be a natural number.
   - (i) $J_p(\lambda)^k = \sum_{j=0}^{k} C(k, j)\lambda^{k-j} J_p(0)^j$. If $k \ge p - 1$, then $J_p(\lambda)^k = \sum_{j=0}^{p-1} C(k, j)\lambda^{k-j} J_p(0)^j$.
   - (ii) (Entries) Let $i, l \in \{1, \dots, p\}$. If $0 \le l - i \le k$, then the $(i, l)$ entry of $J_p(\lambda)^k$ is $C(k, l - i)\lambda^{k-(l-i)}$; if $l < i$ or $l - i > k$, it is $0$.
   - (iii) (The diagonal and the lines above it) $J_p(\lambda)^k$ is upper triangular and all of its diagonal entries are $\lambda^k$. If $1 \le j \le p - 1$ and $1 \le i \le p - j$, then the $(i, i + j)$ entry is $C(k, j)\lambda^{k-j}$ when $j \le k$ and $0$ when $j > k$. That is, the entries $j$ places above the diagonal are all equal.
5. (Powers of Jordan matrices) Let $r$ be a natural number and let $M$ be the Jordan matrix whose blocks are, in order, $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$.
   - (i) (Block by block) If $(a, j), (b, j') \in \Lambda$, then the $(s_{a-1} + j,\ s_{b-1} + j')$ entry of $M^k$ is the $(j, j')$ entry of $J_{p_a}(\lambda_a)^k$ when $a = b$, and $0$ when $a \ne b$. By (2)(ii) of the entry on concatenating bases, every entry of $M^k$ is determined in this way.
   - (ii) (Block form) If $r \ge 2$ and $M'$ is the Jordan matrix whose blocks are, in order, $J_{p_1}(\lambda_1), \dots, J_{p_{r-1}}(\lambda_{r-1})$, then for $g = s_{r-1}$ and $h = p_r$,
     $$
     M^k = \begin{pmatrix} M'^k & O \\ O & J_{p_r}(\lambda_r)^k \end{pmatrix}.
     $$
6. (Chains, Jordan bases, similarity)
   - (i) (On a chain) Let $T \in L(V, V)$, let $b_1, \dots, b_p$ be a Jordan chain of $T$ belonging to $\lambda$, and let $j \in \{1, \dots, p\}$. Put $q = k$ if $k < j$ and $q = j - 1$ if $k \ge j$. Then
     $$
     T^k b_j = \sum_{d=0}^{q} C(k, d)\lambda^{k-d}\, b_{j-d}.
     $$
   - (ii) (Jordan bases) Let $V$ be finite-dimensional with $\dim V = n \ge 1$ and let $T \in L(V, V)$. If $r \ge 1$ and a collection $(\mu, p, b)$ of $r$ Jordan chains of $T$, made of a sequence of real numbers $\mu_1, \dots, \mu_r$, a sequence of natural numbers $p_1, \dots, p_r$ and $b$, is a Jordan basis of $T$ with concatenated sequence $c$, then $[T^k]_c = M^k$. Here $M$ is the Jordan matrix whose blocks are, in order, $J_{p_1}(\mu_1), \dots, J_{p_r}(\mu_r)$, and the entries of $M^k$ are given by (5) and (4).
   - (iii) (Similarity) If $n$ is a natural number, $Q$ is an invertible $n \times n$ matrix, $M$ is an $n \times n$ Jordan matrix and $A = QMQ^{-1}$, then $A^k = QM^kQ^{-1}$.
:::

## 직관

조르당 블록은 $J_p(\lambda) = \lambda I_p + J_p(0)$으로 나뉩니다([[jordan-block|조르당 블록과 조르당 행렬]]의 (1)의 (ii)). $J_p(0)$은 벡터의 성분을 한 칸씩 위로 올리고 마지막 자리를 $0$으로 채우므로, $k$번 곱하면 성분이 $k$칸 올라가고 $p$번 곱하면 남는 것이 없습니다((3)). 번호가 $1$부터 $p$까지인 계단마다 공을 하나씩 놓고 모든 공을 한 번에 한 계단씩 낮은 번호 쪽으로 옮기면, $1$번 계단을 넘은 공은 사라지고 $p$번 뒤에는 어느 계단에도 공이 없는 것과 같습니다. 계단의 번호가 성분의 번호 $i$이고, $k$번 옮긴 뒤 $i$번 계단의 공은 처음에 $i + k$번 계단에 있던 공이며, $i + k > p$이면 그런 계단이 없어 비어 있습니다. 이것이 (3)의 (i)입니다.

$\lambda I_p$는 어떤 $p \times p$ 행렬과도 곱하는 순서를 바꿀 수 있으므로, 실수 $(\lambda + x)^k$를 펼칠 때와 같은 이항 전개가 $(\lambda I_p + J_p(0))^k$에서도 성립합니다. 다만 행렬끼리의 이항 전개를 따로 증명하는 대신, 다항식 $(X + \lambda)^k$를 다항식환에서 펼친 뒤 $X$ 자리에 행렬을 대입합니다. 대입이 곱과 거듭제곱을 지키므로([[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (4)) 펼친 식이 그대로 옮겨 갑니다. 그 결과 $J_p(\lambda)^k$의 대각선보다 $j$칸 위의 줄에는 모두 같은 수 $C(k, j)\lambda^{k-j}$가 놓이고, $j \ge p$인 줄은 행렬 안에 없으므로 펼친 식의 항은 많아야 $p$개만 남습니다.

예를 들어
$$
J_3(\lambda)^k = \begin{pmatrix} \lambda^k & k\lambda^{k-1} & C(k, 2)\lambda^{k-2} \\ 0 & \lambda^k & k\lambda^{k-1} \\ 0 & 0 & \lambda^k \end{pmatrix}
$$
입니다($k \ge 2$일 때. $k = 1$이면 $(1, 3)$ 성분은 $0$이고, $k = 0$이면 $I_3$입니다). 조르당 행렬은 블록이 대각선을 따라 놓이고 나머지가 $0$이므로, 거듭제곱해도 블록끼리 섞이지 않고 블록마다 거듭제곱됩니다((5)).

## 증명

:::idea
$\mathbb{R}[X]$에서 이항정리로 $(X + \lambda)^k$를 펼치고, 그 다항식에 $T$나 행렬을 대입한다. $J_p(0)^k$는 "$k$칸 옮기기"를 $k$에 대한 귀납으로 보여 성분을 얻고, 조르당 행렬은 블록 대각행렬의 곱이 블록마다의 곱이라는 것으로 블록의 개수에 대한 귀납을 한다.
:::

:::hint
$(X + \lambda)(T)$는 무엇인가? [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)와 (3)을 보라. 그러면 그 항목의 (4)의 (i)이 $(\lambda\, i_V + T)^k$를 $\bigl((X + \lambda)^k\bigr)(T)$로 바꾸어 준다.
:::

:::hint
$J_p(0)^{k+1}x = J_p(0)^k\bigl(J_p(0)x\bigr)$이고, $J_p(0)x$는 $x$의 성분을 한 칸 올린 것이다. $J_p(0)^k$의 $l$번째 열은 $J_p(0)^k e_l$이다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 번호로, 정수의 순서는 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)와 [[prime-number|소수]] 항목의 (Z1)로 인용한다. 벡터공간의 기본 성질은 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B1)–(B12)로, 선형사상의 성질은 [[linear-map|선형사상]]의 (T1)–(T5)로 인용한다. 같은 크기의 두 행렬은 모든 성분이 같으면 같다([[matrix|행렬]]의 (2)). 아래에서 $\alpha_j = C(k, j)\lambda^{k-j}$ ($0 \le j \le k$)로 쓰고 $f = (X + \lambda)^k \in \mathbb{R}[X]$로 둔다.

**(1).** [[polynomial-ring|다항식환]]의 (1)에 의해 $\mathbb{R}[X]$는 단위원 $\kappa(1)$을 갖는 가환환이므로, [[binomial-theorem|이항정리]]의 (1)을 그 항목의 $a$, $b$가 $X$, $\kappa(\lambda)$이고 지수가 $k$인 경우에 쓰면
$$
f = \sum_{j=0}^{k} C(k, j) \cdot \bigl(X^j \kappa(\lambda)^{k-j}\bigr)
$$
이다. $0 \le j \le k$인 $j$를 하나 잡고 오른쪽의 $j$번째 항을 계산한다. 다항식환의 (3)의 (i)에 의해 $\kappa$는 $\kappa(1)$을 단위원으로 보내는 환 준동형이므로, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)에 의해 $\kappa(\lambda)^{k-j} = \kappa(\lambda^{k-j})$이다. 여기서 $\lambda^{k-j}$는 환 $\mathbb{R}$에서의 거듭제곱이고 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (ii)에 의해 실수의 거듭제곱과 같다. $\mathbb{R}[X]$가 가환이므로 $X^j \kappa(\lambda^{k-j}) = \kappa(\lambda^{k-j}) X^j$이고, [[ring-basic-properties|환의 기본 성질]]의 (5)에 의해
$$
\begin{aligned}
&C(k, j) \cdot \bigl(\kappa(\lambda^{k-j}) X^j\bigr) \\
&\quad = \bigl(C(k, j) \cdot \kappa(\lambda^{k-j})\bigr) X^j
\end{aligned}
$$
이다. [[ring-homomorphism|환 준동형]]의 (1)에 의해 $C(k, j) \cdot \kappa(\lambda^{k-j}) = \kappa\bigl(C(k, j) \cdot \lambda^{k-j}\bigr)$이고, 다항식과 다항함수의 (5)의 (ii)에 의해 환 $\mathbb{R}$의 정수배 $C(k, j) \cdot \lambda^{k-j}$는 실수의 곱 $C(k, j)\lambda^{k-j} = \alpha_j$이다. 따라서 $j$번째 항은 $\kappa(\alpha_j) X^j$이고, 읽는 약속(다항식환의 (3)의 (iv))으로 쓰면 첫 등식이 나온다. 계수는 다항식환의 (5)의 (i)을 $N = k$에 써서 얻는다.

**(2).** 다항식환의 (3)의 (iv)에 의해 $X + \lambda = X + \kappa(\lambda)$이므로, [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (3)의 (i)과 (2)에 의해
$$
\begin{aligned}
(X + \lambda)(T) &= X(T) + \kappa(\lambda)(T) \\
&= T + \lambda\, i_V
\end{aligned}
$$
이고, $L(V, V)$의 덧셈은 교환법칙을 만족하므로([[linear-maps-form-a-vector-space|선형사상의 공간]]의 (2)) 이것은 $\lambda\, i_V + T$이다. 같은 항목의 (4)의 (i)에 의해 $f(T) = \bigl((X + \lambda)(T)\bigr)^k = (\lambda\, i_V + T)^k$이다. 한편 (1)에 의해 $f = \sum_{j=0}^{k} \alpha_j X^j$이므로 같은 항목의 (1)에 의해 $f(T) = \sum_{j=0}^{k} \alpha_j T^j$이다. 두 식에서 첫 등식이 나온다.

$T^m = o$이고 $k \ge m - 1$이라 하자. $m \le j \le k$이면 $j - m \ge 0$이고 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (2)의 (i)에 의해 $T^j = T^{j-m} \circ T^m = T^{j-m} \circ o$이다. 모든 $v \in V$에서 $(T^{j-m} \circ o)(v) = T^{j-m}(0_V) = 0_V$이므로((T1)) $T^j = o$이다. 그러면 $\alpha_j T^j = \alpha_j o = o$이다((B4)). $m - 1 \ge 0$이고 $m - 1 \le k$이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 합을 $j = m - 1$에서 나누면
$$
\begin{aligned}
\sum_{j=0}^{k} \alpha_j T^j &= \sum_{j=0}^{m-1} \alpha_j T^j \\
&\quad + \sum_{j=m}^{k} \alpha_j T^j
\end{aligned}
$$
이다($k = m - 1$이면 둘째 합은 빈 합이다). 둘째 합은 모든 항이 $o$이므로 같은 항목의 (3)과 (6)의 (iv)에 의해 $o$이고, $L(V, V)$의 영벡터는 $o$이므로 둘째 식이 나온다.

행렬도 같다. 대입하기의 (6)의 (ii), (iii)에 의해 $(X + \lambda)(A) = A + \lambda I_n = \lambda I_n + A$([[matrix|행렬]]의 (1)의 덧셈의 교환법칙)이고, (6)의 (iv)에 의해 $f(A) = (\lambda I_n + A)^k$, (6)의 (i)에 의해 $f(A) = \sum_{j=0}^{k} \alpha_j A^j$이다. $A^m = O$이고 $m \le j \le k$이면 선형사상과 행렬의 거듭제곱의 (5)의 (ii)에 의해 $A^j = A^{j-m}A^m = A^{j-m}O$이고, [[matrix-product|행렬의 곱]]의 (2)에 의해 그 $(i, l)$ 성분은 $u$번째 항이 $(A^{j-m})_{i,u} \cdot 0 = 0$((K9))인 실수의 합이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 $0$이다. 따라서 $A^j = O$이고, 위와 같이 합을 나누면 마지막 식이 나온다.

**(3).** $J_p(0)$을 줄여 $U$로 쓴다.

(i) $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 거듭제곱의 정의(선형사상과 행렬의 거듭제곱)에 의해 $U^0 = I_p$이고 $U^{k+1} = U^k U$이다. $k = 0$이면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $I_p x = x$이며, 모든 $i \in \{1, \dots, p\}$에서 $i + 0 \le p$이므로 주장이 성립한다. $k$에서 성립한다고 하자. 행렬의 곱의 (1)에 의해 $U^{k+1}x = U^k(Ux)$이다. $y = Ux$라 하면 [[jordan-block|조르당 블록과 조르당 행렬]]의 (1)의 (iv)에 의해 $y$의 $u$번째 값은 $u < p$이면 $x_{u+1}$, $u = p$이면 $0$이다. 귀납 가정을 $y$에 쓰면 $U^{k+1}x$의 $i$번째 값은 $i + k \le p$이면 $y_{i+k}$, $i + k > p$이면 $0$이다. (Z5)에 의해 세 경우로 나눈다.
- $i + k + 1 \le p$: $i + k < p$이므로 $y_{i+k} = x_{i+k+1}$이다.
- $i + k = p$: 값은 $y_p = 0$이다.
- $i + k > p$: 값은 $0$이다.

뒤의 두 경우는 (Z5)와 (Z1)에 의해 정확히 $i + (k + 1) > p$인 경우이므로 $k + 1$에서 주장이 성립한다.

(ii) 행렬과 벡터의 곱의 (3)에 의해 $U^k$의 $l$번째 열은 $U^k e_l$이고([[standard-basis|표준기저]]), [[matrix|행렬]]의 정의에 의해 그 $i$번째 값이 $(i, l)$ 성분이다. (i)에 의해 그 값은 $i + k \le p$이면 $e_l$의 $(i + k)$번째 값, 곧 $l = i + k$이면 $1$이고 아니면 $0$이며, $i + k > p$이면 $0$이다. $l \le p$이므로 $i + k > p$이면 $l \ne i + k$이다. 따라서 성분은 $l = i + k$일 때 $1$, 그 밖에는 $0$이다.

(iii) $k \le p - 1$이면 $1 + k \le p$이므로 (ii)에 의해 $(1, 1 + k)$ 성분이 $1$이고 $U^k \ne O$이다. $k \ge p$이면 모든 $i \ge 1$에서 $i + k > p \ge l$이므로 $l = i + k$인 자리가 없고, (ii)에 의해 모든 성분이 $0$이므로 $U^k = O$이다. 따라서 $U^p = O$이고 $U$는 멱영행렬이며([[nilpotent-map|멱영사상]]의 멱영행렬의 정의), $1 \le k \le p - 1$인 자연수 $k$에서는 $U^k \ne O$이므로 $U^k = O$인 가장 작은 자연수는 $p$이다.

**(4).** (i) 조르당 블록과 조르당 행렬의 (1)의 (ii)에 의해 $J_p(\lambda) = \lambda I_p + U$이므로 (2)의 행렬판에서 첫 식이 나온다. (3)의 (iii)에 의해 $U^p = O$이므로, $k \ge p - 1$이면 (2)의 행렬판을 $m = p$에 써서 둘째 식이 나온다.

(ii) (2)의 증명에서 $f(U) = (\lambda I_p + U)^k = J_p(\lambda)^k$이다. [[polynomial-of-map-and-matrices|다항식 대입과 행렬]]의 (1)을 $N = k$에 쓰면($j > k$에서 $\operatorname{coef}_j(f) = 0$이다. (1))
$$
\begin{aligned}
&\bigl(J_p(\lambda)^k\bigr)_{i,l} \\
&\quad = \sum_{j=0}^{k} \operatorname{coef}_j(f)\, (U^j)_{i,l}
\end{aligned}
$$
이다. (3)의 (ii)에 의해 $(U^j)_{i,l}$은 $j = l - i$일 때 $1$, 그 밖에는 $0$이다. $0 \le l - i \le k$이면 $j = l - i$인 항은 (1)에 의해 $\operatorname{coef}_{l-i}(f) \cdot 1 = C(k, l - i)\lambda^{k-(l-i)}$이고 나머지 항은 $0$이므로, 환의 유한 합의 (6)의 (v)에 의해 합은 그 값이다. $l < i$이거나 $l - i > k$이면 $l - i$는 $0$ 이상 $k$ 이하가 아니므로 모든 항이 $0$이고, (6)의 (iv)에 의해 합은 $0$이다.

(iii) $l < i$이면 (ii)에 의해 $(i, l)$ 성분은 $0$이므로 위삼각행렬이다. $l = i$이면 $l - i = 0 \le k$이고 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(k, 0) = 1$이므로 대각성분은 $\lambda^k$이다. $1 \le j \le p - 1$, $1 \le i \le p - j$이면 $l = i + j \in \{1, \dots, p\}$이고 $l - i = j \ge 1 > 0$이므로, (ii)에 의해 $j \le k$이면 $C(k, j)\lambda^{k-j}$, $j > k$이면 $0$이다. 이 값은 $i$에 따르지 않는다.

**(5).** (ii) [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 블록으로 쓴 꼴을 $g$, $h$에 대하여 쓴다. 조르당 블록과 조르당 행렬의 (4)에 의해 $M = \begin{pmatrix} M' & O \\ O & J_{p_r}(\lambda_r) \end{pmatrix}$이다. $J_{p_r}(\lambda_r)$을 $J$로 줄여 쓰고, $k$에 대한 귀납으로 보인다. $k = 0$이면 $M^0 = I_n$이고 블록 삼각행렬의 행렬식의 (1)의 (i)에 의해 $I_n = \begin{pmatrix} I_g & O \\ O & I_h \end{pmatrix}$이며, $M'^0 = I_g$, $J^0 = I_h$이다. $k$에서 성립하면 $M^{k+1} = M^k M$이고, 같은 항목의 (1)의 (iii)에 의해 두 블록 대각행렬의 곱은
$$
\begin{pmatrix} M'^k M' & O \\ O & J^k J \end{pmatrix} = \begin{pmatrix} M'^{k+1} & O \\ O & J^{k+1} \end{pmatrix}
$$
이다.

(i) 블록의 개수 $r$에 대한 귀납으로, 모든 조르당 행렬에 대하여 보인다. $r = 1$이면 조르당 블록과 조르당 행렬의 (3)의 (i)에 의해 $M = J_{p_1}(\lambda_1)$이고, $\Lambda = \{(1, j) : 1 \le j \le p_1\}$, $s_0 = 0$이므로 $a = b = 1$이고 주장은 $M^k$의 $(j, j')$ 성분이 $J_{p_1}(\lambda_1)^k$의 $(j, j')$ 성분이라는 것이다.

$r \ge 2$이고 블록이 $r - 1$개인 모든 조르당 행렬에서 성립한다고 하자. $M'$을 (ii)의 것이라 하면, $M'$의 자리 $s'_a$는 [[concatenating-bases|이어 붙인 기저]]의 (2)의 정의에 의해 처음 $a$개의 길이의 합이므로 $a \le r - 1$에서 $s'_a = s_a$이고, $M'$의 첨수의 집합은 $\{(a, j) \in \Lambda : a \le r - 1\}$이다. $(a, j) \in \Lambda$라 하자. 이어 붙인 기저의 (2)의 (ii)에 의해 $1 \le s_{a-1} + j \le s_a$이고, $a \le r - 1$이면 같은 (2)의 (i)에 의해 $s_a \le s_{r-1} = g$이므로 $s_{a-1} + j \le g$이다. $a = r$이면 $s_{r-1} + j = g + j > g$이고 $j \le p_r = h$이다. (ii)의 블록으로 쓴 꼴의 정의에서 네 경우를 본다.
- $a, b \le r - 1$: 성분은 $M'^k$의 $(s_{a-1} + j, s_{b-1} + j')$ 성분이고, 귀납 가정에 의해 $a = b$이면 $J_{p_a}(\lambda_a)^k$의 $(j, j')$ 성분, $a \ne b$이면 $0$이다.
- $a \le r - 1$, $b = r$: 행 번호는 $g$ 이하, 열 번호는 $g$보다 크므로 오른쪽 위 블록 $O$의 성분 $0$이고, $a \ne b$이다.
- $a = r$, $b \le r - 1$: 같은 이유로 왼쪽 아래 블록 $O$의 성분 $0$이다.
- $a = b = r$: 성분은 $J^k$의 $(s_{r-1} + j - g,\ s_{r-1} + j' - g) = (j, j')$ 성분이다.

마지막으로 이어 붙인 기저의 (2)의 (ii)에 의해 $\{1, \dots, n\}$의 모든 원소는 어떤 $(a, j) \in \Lambda$로 $s_{a-1} + j$라 쓰이므로, $M^k$의 모든 성분이 이렇게 정해진다.

**(6).** (i) $N = T - \lambda\, i_V$라 하자. 정의에 의해 $b_1, \dots, b_p$는 $N$의 조르당 사슬이고([[jordan-chain|조르당 사슬]]), 벡터공간 $L(V, V)$의 덧셈의 교환법칙과 결합법칙, 덧셈 역원의 성질에 의해 $\lambda\, i_V + N = \lambda\, i_V + (T - \lambda\, i_V) = T$이다. (2)의 증명을 $N$에 쓰면 $f(N) = (\lambda\, i_V + N)^k = T^k$이고, 대입하기의 (1)에 의해
$$
T^k b_j = f(N) b_j = \sum_{d=0}^{k} \alpha_d\, N^d b_j
$$
이다. 조르당 사슬의 (1)의 (i)에 의해 $d < j$이면 $N^d b_j = b_{j-d}$이고 $d \ge j$이면 $N^d b_j = 0_V$이다. $k < j$이면 모든 $d \le k$에서 $d < j$이므로 합은 $\sum_{d=0}^{k} \alpha_d b_{j-d}$이다. $k \ge j$이면 $-1 \le j - 1 \le k$이므로 환의 유한 합의 (4)로 합을 $d = j - 1$에서 나누고, $j \le d \le k$인 항은 $\alpha_d 0_V = 0_V$이므로((B4)) 그 합은 (6)의 (iv)에 의해 $0_V$이다. 따라서 합은 $\sum_{d=0}^{j-1} \alpha_d b_{j-d}$이다.

(ii) 조르당 사슬의 (6)의 (i)에 의해 $[T]_c = M$이고, 선형사상과 행렬의 거듭제곱의 (6)에 의해 $[T^k]_c = ([T]_c)^k = M^k$이다.

(iii) 선형사상과 행렬의 거듭제곱의 (7)의 $(QAQ^{-1})^k = QA^kQ^{-1}$을 $M$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[J₃(−1) 의 다섯제곱]
(4)의 (iii)에서 $p = 3$, $\lambda = -1$, $k = 5$이면 대각성분은 $(-1)^5 = -1$, 대각선보다 한 칸 위는 $C(5, 1)(-1)^4 = 5$, 두 칸 위는 $C(5, 2)(-1)^3 = -10$입니다([[binomial-coefficient|이항계수]]의 (2)에 의해 $C(5, 1) = 5$이고, 그 (6)에 의해 $2! \cdot 3! \cdot C(5, 2) = 5! = 120$이므로 $C(5, 2) = 10$). 따라서
$$
J_3(-1)^5 = \begin{pmatrix} -1 & 5 & -10 \\ 0 & -1 & 5 \\ 0 & 0 & -1 \end{pmatrix}
$$
입니다. $5 \ge p - 1 = 2$이므로 (4)의 (i)의 합은 $j = 0, 1, 2$의 세 항 $-I_3 + 5J_3(0) - 10J_3(0)^2$뿐이고, $J_3(0)^2$은 $(1, 3)$ 성분만 $1$인 행렬입니다((3)의 (ii)).
:::

:::example[J₂(3) 과 닮은 2 × 2 행렬의 거듭제곱]
$$
Q = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}, \qquad Q' = \begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}
$$
이면 $QQ' = Q'Q = I_2$이므로 $Q$는 가역이고 $Q^{-1} = Q'$입니다. $A = QJ_2(3)Q^{-1}$을 계산하면 $QJ_2(3) = \begin{pmatrix} 3 & 1 \\ 6 & 5 \end{pmatrix}$이고
$$
A = \begin{pmatrix} 1 & 1 \\ -4 & 5 \end{pmatrix}
$$
입니다. $k \ge 1$이면 (4)의 (iii)과 [[binomial-coefficient|이항계수]]의 (2)의 $C(k, 1) = k$에 의해 $J_2(3)^k = \begin{pmatrix} 3^k & k3^{k-1} \\ 0 & 3^k \end{pmatrix}$이고, (6)의 (iii)에 의해
$$
\begin{aligned}
A^k &= QJ_2(3)^kQ^{-1} \\
&= 3^{k-1}\begin{pmatrix} 3 - 2k & k \\ -4k & 3 + 2k \end{pmatrix}
\end{aligned}
$$
입니다. $k = 1$이면 $A$이고, $k = 2$이면 $3\begin{pmatrix} -1 & 2 \\ -8 & 7 \end{pmatrix} = \begin{pmatrix} -3 & 6 \\ -24 & 21 \end{pmatrix}$이며, 이것은 $AA$를 직접 곱한 것과 같습니다.
:::

:::counterexample[교환하지 않는 대각행렬과 멱영행렬의 합의 제곱의 예]
(2)는 더하는 한쪽이 $\lambda I_n$일 때의 식입니다. $D = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$, $B = J_2(0) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $DB = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$, $BD = O$이므로 $DB \ne BD$입니다. 이때
$$
(D + B)^2 = \begin{pmatrix} 2 & 1 \\ 0 & 0 \end{pmatrix}^2 = \begin{pmatrix} 4 & 2 \\ 0 & 0 \end{pmatrix}
$$
이지만 $D^2 + 2DB + B^2 = \begin{pmatrix} 4 & 4 \\ 0 & 0 \end{pmatrix}$이므로, 실수에서와 같은 이항 전개는 이 두 행렬에서 성립하지 않습니다. $(D + B)^2 = D^2 + DB + BD + B^2$에서 $DB$와 $BD$를 합칠 수 없기 때문입니다.
:::

## 확인 질문

:::check[J₄(1) 의 10제곱의 (1, 4) 성분은?]
(4)의 (ii)에서 $l - i = 3 \le 10$이므로 성분은 $C(10, 3) \cdot 1^7 = C(10, 3)$입니다. [[binomial-coefficient|이항계수]]의 (6)에 의해 $3! \cdot 7! \cdot C(10, 3) = 10!$이고 $10!/(3! \cdot 7!) = 120$이므로 답은 $120$입니다.
:::

:::check[λ 가 0 이 아닌 실수이면 Jₚ(λ) 의 거듭제곱이 영행렬일 수 있는가?]
될 수 없습니다. (4)의 (iii)에 의해 $J_p(\lambda)^k$의 대각성분은 $\lambda^k$이고, $\lambda \ne 0$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $\lambda^k \ne 0$입니다. $\lambda = 0$이면 (3)의 (iii)에 의해 $k \ge p$에서 영행렬입니다.
:::

:::check[블록이 J₁(2), J₂(0) 인 조르당 행렬 M 의 세제곱은?]
$s_0 = 0$, $s_1 = 1$, $s_2 = 3$입니다. (5)의 (i)에 의해 $M^3$은 $(1, 1)$ 성분이 $J_1(2)^3$의 성분이고 이것은 (4)의 (iii)에 의해 $2^3 = 8$이며, $2 \le i, l \le 3$인 자리는 $J_2(0)^3$의 성분이며, 나머지는 $0$입니다. $3 \ge 2$이므로 (3)의 (iii)에 의해 $J_2(0)^3 = O$이고, 따라서 $M^3$은 $(1, 1)$ 성분이 $8$이고 나머지 성분이 모두 $0$인 $3 \times 3$ 행렬입니다.
:::
