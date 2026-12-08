---
title: 스미스 표준형의 예
title_en: Examples of Smith Normal Forms
aliases: [스미스 표준형의 계산, 기본 연산으로 스미스 표준형 구하기, computing a Smith normal form]
kind: proposition
field: linear-algebra
msc: ["15A21", "13F07"]
level: undergrad
summary: 정수 위의 2 × 2, 2 × 3 행렬 셋과 실계수 다항식환 위의 3 × 3 행렬 하나에서 기본 행·열 연산을 차례로 해 스미스 표준형에 이르고, 그 연산을 모은 기본행렬의 곱 P, Q 를 행렬로 적는다. 영이 아닌 대각성분이 둘인 경우, 둘이 같은 경우, 성분에 가역원이 없는데 첫 대각성분이 1 인 경우, 다항식환에서 대각성분이 모닉인 경우를 보인다.
requires: [function, ring, ring-examples, field, integral-domain, euclidean-domain, polynomial-ring, degree-of-a-polynomial, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, elementary-matrix-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices, smith-normal-form]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Smith Normal Form 절의 Stating and Finding the Smith Normal Form of a Matrix 소절, Special Case of SNF(ex-special-case-of-snf), source/main.ptx:17125–17133; Finding SNF(ex-finding-snf), source/main.ptx:17135–17145; Rational Canonical Form 절의 Rational Heads Prevail 소절, Once More to Back to Mat_{2×2}(Q)(ex-once-more-to-back-to-mat_2times-2q), source/main.ptx:18047–18093; Finding IFs and RCF(exe-finding-ifs-and-rcf), source/main.ptx:18095–18127; Qualifying Exams 부록의 January 2023 절, Section II: Rings, Modules, and Linear Algebra, Problem 6, source/main.ptx:23869–23904"
    checked: original
    note: "ex-finding-snf(17135–17145)는 정수 위의 3 × 4 행렬에 행·열 연산을 해 대각성분이 1, 1, 6 인 스미스 표준형을 얻었다고 결과만 적고 연산은 적지 않는다. 이 항목의 (1)–(3)은 정수 행렬에 연산을 차례로 해 스미스 표준형을 얻는다는 점에서 같은 발상이고, 연산마다 기본행렬을 적고 그 곱 P, Q 를 행렬로 계산한다. ex-special-case-of-snf(17125–17133)는 1 × n 행렬에 열 연산으로 유클리드 호제법을 해 (gcd, 0, …, 0) 을 얻는다. ex-once-more-to-back-to-mat_2times-2q(18047–18093)는 Q 위의 2 × 2 행렬 A 로 만든 xI_2 − A = [[x − 1, −1], [0, x − 1]] 에 행·열 연산을 해 대각성분이 1, (x − 1)² 인 행렬을 얻는다. 같은 예에서 'Method I' 과 'Method II' 라는 두 항목은 같은 행렬의 열을 적고, 그 뒤 문단이 d_1 은 성분의 최대공약원, d_1d_2 = det(xI_2 − A) 라는 것으로 다시 구한다. 이 항목의 (4)는 실계수 다항식환 위에서 대각선 바로 위에 −1 이 있는 3 × 3 행렬을 같은 방법으로 대각성분이 1, X − 2, (X − 2)² 인 행렬로 바꾸며, 같은 발상이다. exe-finding-ifs-and-rcf(18095–18127)는 xI_3 − A 꼴의 3 × 3 행렬의 스미스 표준형 diag(1, x − 1, x² − 1) 을 'A sequence of messy row and column operations' 라고만 적는다. 예시 '행렬식으로 대각성분의 곱 맞춰 보기' 는 같은 예 뒤 문단의 d_1d_2 = det(xI_2 − A) 와 같은 발상을 정수 행렬에서 equivalent-matrices 의 (6)으로 확인한다. Qualifying Exams 부록의 January 2023 절 Section II 의 Problem 6(23869–23904)은 대각성분이 모두 2 이고 대각선 바로 아래에 1 이 하나 있는 4 × 4 행렬 B = J_1(2) ⊕ J_1(2) ⊕ J_2(2) 의 불변 인자를 (x − 2), (x − 2), (x − 2)^2 로 적고, 이것과 (x − 2)^2, (x − 2)^2 를 비교해 두 행렬이 닮지 않았다고 결론짓는다(23899–23901). (4)의 행렬은 xI_3 − B′(B′ 은 고윳값 2 인 크기 1 과 2 의 조르당 블록 둘)과 같은 꼴이고, 얻는 대각성분 1, X − 2, (X − 2)^2 가 그 불변 인자의 꼴과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인(존재 증명 통독)"
added: 2026-12-08
---

:::statement
환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이고 [[euclidean-domain|유클리드 정역]]의 (2)에 의해 유클리드 정역이다. $\mathbb{R}$는 [[field|가역원과 체]]의 (4)에 의해 체이고, 다항식환 $\mathbb{R}[X]$, 부정원 $X$, 상수 다항식을 읽는 약속은 [[polynomial-ring|다항식환]]의 것이며, $\mathbb{R}[X]$는 유클리드 정역의 (3)에 의해 유클리드 정역이다. 행렬과 그 곱은 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이고, $P_{j,k}$, $U_k(u)$, $R_{k,j}(c)$와 기본행렬의 곱은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 것, 스미스 표준형과 그 영이 아닌 대각성분, "$A$의 스미스 표준형"은 [[smith-normal-form|스미스 표준형의 존재]]의 것이다. 대각행렬 $\operatorname{diag}(d_1, \dots, d_n)$는 환 위의 행렬의 것이다.

다음이 성립한다. 각 경우에 $P$와 $Q$는 적힌 차례의 기본행렬의 곱이고, $PAQ$는 스미스 표준형이며, 따라서 $PAQ$는 $A$의 스미스 표준형이다.

1. (영이 아닌 대각성분이 둘) $A = \begin{pmatrix} 6 & 4 \\ 4 & 6 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$, $P = R_{2,1}(-2)P_{1,2}R_{2,1}(-1)$, $Q = P_{1,2}R_{1,2}(1)$이면
   $$
   \begin{aligned} &P = \begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}, \\ &Q = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \\ &PAQ = \operatorname{diag}(2, 10) \end{aligned}
   $$
   이다. 영이 아닌 대각성분은 $2$, $10$이다.
2. (영이 아닌 대각성분이 같다) $A = \begin{pmatrix} 2 & 4 & 6 \\ 4 & 6 & 8 \end{pmatrix} \in M_{2 \times 3}(\mathbb{Z})$, $P = U_2(-1)R_{2,1}(-2)$, $Q = R_{1,2}(-2)R_{1,3}(-3)R_{2,3}(-2)$이면
   $$
   \begin{aligned}
   &P = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}, \\ &Q = \begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}, \\
   &PAQ = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \end{pmatrix}
   \end{aligned}
   $$
   이다. 영이 아닌 대각성분은 $2$, $2$이다.
3. (가역원인 성분이 없는데 첫 대각성분이 $1$) $A = \begin{pmatrix} 2 & 4 \\ 3 & 6 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$, $P = R_{2,1}(-2)P_{1,2}R_{2,1}(-1)$, $Q = R_{1,2}(-2)$이면
   $$
   \begin{aligned} &P = \begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}, \\ &Q = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}, \\ &PAQ = \operatorname{diag}(1, 0) \end{aligned}
   $$
   이다. 영이 아닌 대각성분은 $1$ 하나이다. $A$의 성분 $2$, $4$, $3$, $6$은 어느 것도 $\mathbb{Z}$의 가역원이 아니다.
4. (다항식환) $h = X - 2 \in \mathbb{R}[X]$로 두자. $\mathbb{R}[X]$ 위의 행렬
   $$
   A = \begin{pmatrix} h & -1 & 0 \\ 0 & h & 0 \\ 0 & 0 & h \end{pmatrix}
   $$
   과 $P = P_{2,3}R_{2,1}(-h)U_1(-1)$, $Q = P_{1,2}R_{1,2}(h)P_{2,3}$에 대하여
   $$
   \begin{aligned}
   &P = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & 1 \\ h & 1 & 0 \end{pmatrix}, \\ &Q = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & h \\ 0 & 1 & 0 \end{pmatrix}, \\
   &PAQ = \operatorname{diag}(1, h, h^2)
   \end{aligned}
   $$
   이다. 영이 아닌 대각성분 $1$, $h = X - 2$, $h^2 = X^2 - 4X + 4$는 모두 모닉 다항식이다.
:::

:::english
The ring $\mathbb{Z}$ is that of (1) of the entry on examples of rings, and it is a Euclidean domain by (2) of the entry on Euclidean domains. $\mathbb{R}$ is a field by (4) of the entry on units and fields; the polynomial ring $\mathbb{R}[X]$, the indeterminate $X$, and the convention for reading constant polynomials are as in the entry on polynomial rings, and $\mathbb{R}[X]$ is a Euclidean domain by (3) of the entry on Euclidean domains. Matrices and their products are as in the entries on matrices over a ring and on products and transposes of matrices over a ring; $P_{j,k}$, $U_k(u)$, $R_{k,j}(c)$, and products of elementary matrices are as in the entry on elementary matrices over a ring; and Smith normal forms, their nonzero diagonal entries, and "a Smith normal form of $A$" are as in the entry on the existence of the Smith normal form. The diagonal matrix $\operatorname{diag}(d_1, \dots, d_n)$ is as in the entry on matrices over a ring.

The following hold. In each case $P$ and $Q$ are products of elementary matrices in the order written, $PAQ$ is in Smith normal form, and hence $PAQ$ is a Smith normal form of $A$.

1. (Two nonzero diagonal entries) If $A = \begin{pmatrix} 6 & 4 \\ 4 & 6 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$, $P = R_{2,1}(-2)P_{1,2}R_{2,1}(-1)$, and $Q = P_{1,2}R_{1,2}(1)$, then
   $$
   \begin{aligned} &P = \begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}, \\ &Q = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \\ &PAQ = \operatorname{diag}(2, 10). \end{aligned}
   $$
   The nonzero diagonal entries are $2$ and $10$.
2. (Equal nonzero diagonal entries) If $A = \begin{pmatrix} 2 & 4 & 6 \\ 4 & 6 & 8 \end{pmatrix} \in M_{2 \times 3}(\mathbb{Z})$, $P = U_2(-1)R_{2,1}(-2)$, and $Q = R_{1,2}(-2)R_{1,3}(-3)R_{2,3}(-2)$, then
   $$
   \begin{aligned}
   &P = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}, \\ &Q = \begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}, \\
   &PAQ = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \end{pmatrix}.
   \end{aligned}
   $$
   The nonzero diagonal entries are $2$ and $2$.
3. (No entry is a unit, yet the first diagonal entry is $1$) If $A = \begin{pmatrix} 2 & 4 \\ 3 & 6 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$, $P = R_{2,1}(-2)P_{1,2}R_{2,1}(-1)$, and $Q = R_{1,2}(-2)$, then
   $$
   \begin{aligned} &P = \begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}, \\ &Q = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}, \\ &PAQ = \operatorname{diag}(1, 0). \end{aligned}
   $$
   The only nonzero diagonal entry is $1$. None of the entries $2$, $4$, $3$, $6$ of $A$ is a unit of $\mathbb{Z}$.
4. (A polynomial ring) Let $h = X - 2 \in \mathbb{R}[X]$. For the matrix over $\mathbb{R}[X]$
   $$
   A = \begin{pmatrix} h & -1 & 0 \\ 0 & h & 0 \\ 0 & 0 & h \end{pmatrix}
   $$
   and $P = P_{2,3}R_{2,1}(-h)U_1(-1)$, $Q = P_{1,2}R_{1,2}(h)P_{2,3}$, we have
   $$
   \begin{aligned}
   &P = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & 1 \\ h & 1 & 0 \end{pmatrix}, \\ &Q = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & h \\ 0 & 1 & 0 \end{pmatrix}, \\
   &PAQ = \operatorname{diag}(1, h, h^2).
   \end{aligned}
   $$
   The nonzero diagonal entries $1$, $h = X - 2$, $h^2 = X^2 - 4X + 4$ are all monic polynomials.
:::

## 직관

[[smith-normal-form|스미스 표준형의 존재]]의 증명은 영이 아닌 성분 가운데 유클리드 함수의 값이 가장 작은 것을 왼쪽 위로 옮기고, 나머지가 있는 나눗셈으로 같은 행과 같은 열을 지운 뒤, 남은 작은 행렬에서 같은 일을 되풀이합니다. 이 항목은 그 순서를 작은 행렬에서 실제로 해 봅니다.

(1)에서 성분은 $6$과 $4$뿐이고 $\nu(4) = 16$이 가장 작습니다. $4$를 왼쪽 위로 옮겨 나누면 나머지 $2$가 생기고, $2$가 새로 가장 작은 성분이 됩니다. 그래서 첫 대각성분은 처음 행렬에 없던 $2$가 됩니다. (3)은 같은 일이 더 극단적으로 일어나는 경우입니다. 성분 $2$, $4$, $3$, $6$은 모두 $\mathbb{Z}$의 가역원이 아니지만, $3 - 2 = 1$이므로 행 연산 한 번으로 $1$이 생깁니다. 첫 대각성분이 처음 행렬의 성분 가운데 있는 수일 필요는 없습니다.

(2)는 나누어떨어짐 $d_1 \mid d_2$가 $d_1 = d_2$를 막지 않는다는 것을 보여 줍니다. (4)는 정수 대신 다항식에서 같은 일을 합니다. $-1$은 $\mathbb{R}[X]$의 가역원이므로, 대각선 바로 위의 $-1$이 그대로 첫 대각성분 $1$이 되고, 그 대가로 $X - 2$ 둘이 곱해진 $(X - 2)^2$가 생깁니다.

## 증명

:::idea
각 경우에 기본 연산을 하나씩 하며 행렬이 어떻게 바뀌는지 적고, 행렬의 곱의 결합법칙으로 그것이 $PAQ$와 같음을 봅니다. $P$, $Q$를 행렬로 적는 것은 단위행렬에 같은 연산을 하는 것입니다. 끝으로 결과가 스미스 표준형의 세 조건을 만족하는지 봅니다.
:::

:::proof
아래에서 "왼쪽에 $G$"는 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 (1)에 의해 $G$에 해당하는 기본 행 연산이고, "오른쪽에 $G$"는 그 항목의 (3)에 의해 해당하는 기본 열 연산이다. 곧 $P_{j,k}$는 왼쪽에서 $j$번째 행과 $k$번째 행을, 오른쪽에서 $j$번째 열과 $k$번째 열을 맞바꾸고, $U_k(u)$는 왼쪽에서 $k$번째 행에, 오른쪽에서 $k$번째 열에 $u$를 곱하며, $R_{k,j}(c)$는 왼쪽에서 $k$번째 행에 $j$번째 행의 $c$배를 더하고, 오른쪽에서 $j$번째 열에 $k$번째 열의 $c$배를 더한다. 각 경우에 적힌 $P$와 $Q$는 같은 항목의 (9)에 의해 기본행렬의 곱이다. $P = G_1 \cdots G_s$, $Q = H_1 \cdots H_t$일 때 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)(결합법칙)에 의해 $PAQ$는 $A$에 오른쪽 끝의 $G_s$부터 왼쪽으로 $G_1$까지를 차례로 왼쪽에 곱하고 $H_1$부터 $H_t$까지를 차례로 오른쪽에 곱한 것이며, 행 연산과 열 연산은 어느 쪽을 먼저 해도 결과가 같다($(GA)H = G(AH)$). 또 $P = PI_m$, $Q = I_nQ$이므로 $P$는 $I_m$에 같은 행 연산을, $Q$는 $I_n$에 같은 열 연산을 한 행렬이다.

**(1)의 증명.** 오른쪽에 $P_{1,2}$를 곱하면 $\begin{pmatrix} 4 & 6 \\ 6 & 4 \end{pmatrix}$, 왼쪽에 $R_{2,1}(-1)$을 곱하면 $\begin{pmatrix} 4 & 6 \\ 2 & -2 \end{pmatrix}$, 왼쪽에 $P_{1,2}$를 곱하면 $\begin{pmatrix} 2 & -2 \\ 4 & 6 \end{pmatrix}$, 왼쪽에 $R_{2,1}(-2)$를 곱하면 $\begin{pmatrix} 2 & -2 \\ 0 & 10 \end{pmatrix}$, 오른쪽에 $R_{1,2}(1)$을 곱하면 둘째 열에 첫째 열을 더해 $\begin{pmatrix} 2 & 0 \\ 0 & 10 \end{pmatrix}$이 된다. 행 연산은 $R_{2,1}(-1)$, $P_{1,2}$, $R_{2,1}(-2)$의 차례이므로 그 곱은 $P = R_{2,1}(-2)P_{1,2}R_{2,1}(-1)$이고, 열 연산은 $P_{1,2}$, $R_{1,2}(1)$의 차례이므로 $Q = P_{1,2}R_{1,2}(1)$이다. $I_2$에 같은 행 연산을 하면 $\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$, $\begin{pmatrix} -1 & 1 \\ 1 & 0 \end{pmatrix}$, $\begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}$이고, 같은 열 연산을 하면 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$이다. $r = 2$, $d_1 = 2$, $d_2 = 10$으로 두면 둘 다 $0$이 아니고 $10 = 2 \cdot 5$이므로 $d_1 \mid d_2$이며, 다른 성분은 $0$이다. 따라서 $PAQ$는 스미스 표준형이다.

**(2)의 증명.** 왼쪽에 $R_{2,1}(-2)$를 곱하면 $\begin{pmatrix} 2 & 4 & 6 \\ 0 & -2 & -4 \end{pmatrix}$이다. 오른쪽에 $R_{1,2}(-2)$를 곱하면 둘째 열에서 첫째 열의 $2$배를 빼어 $\begin{pmatrix} 2 & 0 & 6 \\ 0 & -2 & -4 \end{pmatrix}$, 오른쪽에 $R_{1,3}(-3)$을 곱하면 셋째 열에서 첫째 열의 $3$배를 빼어 $\begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & -4 \end{pmatrix}$, 오른쪽에 $R_{2,3}(-2)$를 곱하면 셋째 열에서 둘째 열의 $2$배를 빼어 $\begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & 0 \end{pmatrix}$이다. [[field|가역원과 체]]의 (2)의 (i)에 의해 $-1 \in \mathbb{Z}^{\times}$이므로 $U_2(-1)$이 정의되고, 왼쪽에 곱하면 둘째 행에 $-1$을 곱해 $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \end{pmatrix}$이 된다. 행 연산은 $R_{2,1}(-2)$, $U_2(-1)$의 차례이므로 $P = U_2(-1)R_{2,1}(-2)$이고, $I_2$에 하면 $\begin{pmatrix} 1 & 0 \\ -2 & 1 \end{pmatrix}$, $\begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$이다. 열 연산은 $R_{1,2}(-2)$, $R_{1,3}(-3)$, $R_{2,3}(-2)$의 차례이므로 $Q = R_{1,2}(-2)R_{1,3}(-3)R_{2,3}(-2)$이고, $I_3$에 하면
$$
\begin{aligned}
&\begin{pmatrix} 1 & -2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \quad \begin{pmatrix} 1 & -2 & -3 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \\
&\begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다. 마지막 단계의 $(1, 3)$ 성분은 $-3 - 2 \cdot (-2) = 1$이다. $r = 2$, $d_1 = d_2 = 2$로 두면 $r \le 2$, $r \le 3$이고 $2 \mid 2$이며 다른 성분은 $0$이므로 $PAQ$는 스미스 표준형이다.

**(3)의 증명.** 왼쪽에 $R_{2,1}(-1)$을 곱하면 둘째 행에서 첫째 행을 빼어 $\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$, 왼쪽에 $P_{1,2}$를 곱하면 $\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, 왼쪽에 $R_{2,1}(-2)$를 곱하면 $\begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$, 오른쪽에 $R_{1,2}(-2)$를 곱하면 둘째 열에서 첫째 열의 $2$배를 빼어 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이 된다. 행 연산의 차례는 (1)과 같으므로 $P$도 (1)의 $P$와 같은 $\begin{pmatrix} -1 & 1 \\ 3 & -2 \end{pmatrix}$이고, $Q = R_{1,2}(-2)$는 $I_2$의 둘째 열에서 첫째 열의 $2$배를 뺀 $\begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}$이다. $r = 1$, $d_1 = 1$로 두면 나누어떨어짐 조건은 $1 \le i < 1$인 $i$가 없어 따질 것이 없고, 다른 성분은 $0$이므로 $PAQ$는 스미스 표준형이다. [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이고 $2$, $4$, $3$, $6$은 그 원소가 아니다.

**(4)의 증명.** 상수 다항식을 읽는 약속(다항식환의 (3)의 (iv))에 따라 $-1$, $1$, $0$은 $\kappa(-1)$, $\kappa(1)$, $\kappa(0)$이고, $\kappa(-1)\kappa(-1) = \kappa(1)$이므로 $-1 \in \mathbb{R}[X]^{\times}$이고 $U_1(-1)$이 정의된다. 오른쪽에 $P_{1,2}$를 곱하면
$$
\begin{pmatrix} -1 & h & 0 \\ h & 0 & 0 \\ 0 & 0 & h \end{pmatrix}
$$
이고, 왼쪽에 $U_1(-1)$을 곱하면 첫째 행이 $\begin{pmatrix} 1 & -h & 0 \end{pmatrix}$가 된다. 왼쪽에 $R_{2,1}(-h)$를 곱하면 둘째 행에 첫째 행의 $-h$배를 더하므로 둘째 행은
성분마다 $h + (-h) \cdot 1 = 0$, $0 + (-h)(-h) = h^2$, $0 + (-h) \cdot 0 = 0$이므로 $\begin{pmatrix} 0 & h^2 & 0 \end{pmatrix}$이다. 오른쪽에 $R_{1,2}(h)$를 곱하면 둘째 열에 첫째 열의 $h$배를 더하므로 첫째 행의 둘째 성분은 $-h + h \cdot 1 = 0$이 되고, 둘째·셋째 행의 첫째 성분은 $0$이므로 그 행의 둘째 성분은 그대로이다. 그 결과는 $\operatorname{diag}(1, h^2, h)$이다. 끝으로 왼쪽과 오른쪽에 $P_{2,3}$을 곱하면 둘째와 셋째 행을 맞바꾸고 둘째와 셋째 열을 맞바꾸어 $\operatorname{diag}(1, h, h^2)$이 된다.

행 연산은 $U_1(-1)$, $R_{2,1}(-h)$, $P_{2,3}$의 차례이므로 $P = P_{2,3}R_{2,1}(-h)U_1(-1)$이고, $I_3$에 하면 첫째 행이 $\begin{pmatrix} -1 & 0 & 0 \end{pmatrix}$, 그다음 둘째 행이 $\begin{pmatrix} h & 1 & 0 \end{pmatrix}$이 되며, 둘째와 셋째 행을 맞바꾸어 진술의 $P$가 된다. 열 연산은 $P_{1,2}$, $R_{1,2}(h)$, $P_{2,3}$의 차례이므로 $Q = P_{1,2}R_{1,2}(h)P_{2,3}$이고, $I_3$에 하면 $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, 그다음 둘째 열에 첫째 열의 $h$배를 더한 $\begin{pmatrix} 0 & 1 & 0 \\ 1 & h & 0 \\ 0 & 0 & 1 \end{pmatrix}$, 그다음 둘째와 셋째 열을 맞바꾼 진술의 $Q$가 된다.

다항식환의 (4)와 (5)에 의해 $h = X - 2 = -2 + 1 \cdot X$의 $1$차 계수는 $1$이고, 분배법칙으로 $h^2 = X^2 - 4X + 4$이며 그 $2$차 계수는 $1$이다. 따라서 둘 다 $0$이 아니고, [[degree-of-a-polynomial|다항식의 차수]]의 뜻에서 차수가 각각 $1$, $2$인 모닉 다항식이며, $1 = \kappa(1)$도 모닉이다. $r = 3$, $d_1 = 1$, $d_2 = h$, $d_3 = h^2$으로 두면 다항식환의 (6)의 (i)에 의해 $1 \mid h$이고, $h^2 = hh$이므로 $h \mid h^2$이다. 다른 성분은 $0$이므로 $PAQ$는 스미스 표준형이다.

네 경우 모두 $P$, $Q$가 기본행렬의 곱이므로 [[equivalent-matrices|동치인 행렬]]의 (3)에 의해 $PAQ$는 $A$와 동치이고, 따라서 $A$의 스미스 표준형이다.
:::

## 예시와 반례

:::example[행렬식으로 대각성분의 곱 맞춰 보기]
(1)에서 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det A = 6 \cdot 6 - 4 \cdot 4 = 20$이고 $\det \operatorname{diag}(2, 10) = 2 \cdot 10 - 0 \cdot 0 = 20$입니다. [[equivalent-matrices|동치인 행렬]]의 (6)은 $\mathbb{Z}$ 위에서 동치인 정사각행렬의 행렬식이 같거나 부호만 다르다고 말하는데, 여기서는 같습니다. 실제로 $\det P = (-1)(-2) - 3 \cdot 1 = -1$, $\det Q = 0 \cdot 1 - 1 \cdot 1 = -1$이고 그 곱이 $1$입니다. (3)에서는 $\det A = 2 \cdot 6 - 3 \cdot 4 = 0$이고 $\det \operatorname{diag}(1, 0) = 0$입니다.
:::

:::counterexample[성분이 모두 짝수인 정수 행렬의 스미스 표준형에는 1 이 없다]
(3)의 $A$처럼 성분에 가역원이 없어도 첫 대각성분이 $1$이 될 수 있지만, (2)의 $A$처럼 성분이 모두 짝수이면 그럴 수 없습니다. $S$가 성분이 모두 짝수인 $A \in M_{m \times n}(\mathbb{Z})$의 스미스 표준형이면 [[equivalent-matrices|동치인 행렬]]의 정의에 의해 $S = PAQ$인 가역행렬 $P$, $Q$가 있고, [[smith-normal-form|스미스 표준형의 존재]]의 (3)을 $d = 2$로 쓰면 $2$가 $S$의 모든 성분을 나눕니다. $2 \nmid 1$이므로 $S$의 어느 성분도 $1$이 아닙니다. $A = O$이면 동치인 행렬의 (2)에 의해 $S = O$이고, $1$인 성분은 처음부터 없습니다.
:::

## 확인 질문

:::check[(3)의 행렬에서 영이 아닌 대각성분이 둘인 스미스 표준형이 있을 수 있는가?]
없습니다. 그런 $S$가 있으면 $\det S = d_1 d_2$이고 $\mathbb{Z}$는 정역이므로 $\det S \ne 0$입니다. 그런데 [[equivalent-matrices|동치인 행렬]]의 (6)에 의해 $\det S$는 $\det A = 0$의 가역원 배이므로 $0$입니다. 따라서 (3)의 $A$의 스미스 표준형은 모두 $r = 1$이거나 $r = 0$이고, $A \ne O$이므로 스미스 표준형의 존재의 (6)에 의해 $r = 1$입니다.
:::

:::check[(4)에서 첫 대각성분이 1 이 될 수 있었던 것은 어느 성분 덕분인가?]
대각선 바로 위의 $-1$입니다. $\mathbb{R}[X]$에서 $-1$은 가역원이므로, 그 성분을 왼쪽 위로 옮기고 $U_1(-1)$을 곱하면 $1$이 되고, $1$은 모든 원소를 나누므로 같은 행과 같은 열을 한 번에 지울 수 있습니다. 그 자리가 $0$이었다면 $A$는 대각성분이 모두 $X - 2$인 대각행렬이고, 이미 스미스 표준형입니다.
:::
