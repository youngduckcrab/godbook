---
title: 성분이 일차 이하의 다항식인 행렬의 행렬식
title_en: Determinant of a Matrix with Entries of Degree at Most One
aliases: [B + XC 의 행렬식, 다항식 행렬의 행렬식, 행렬 연필의 행렬식 (다항식), polynomial matrix of degree one]
kind: lemma
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 m × m 행렬 B, C 로 만든, 성분이 일차 이하의 다항식인 행렬 B + XC 의 행렬식은 영다항식이거나 차수가 m 이하인 다항식이고, 그 m 차 계수는 det C, 상수항은 det B 이며, r 을 대입한 값은 det(B + rC) 이다.
requires: [function, finite-set, mathematical-induction, prime-number, well-ordering-principle, ring, ring-basic-properties, ring-examples, ring-homomorphism, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomials-and-polynomial-functions, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, matrix, polynomial-function, determinant-of-matrix-pencil, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 Main definitions, 1.2 Finding eigenvalues: characteristic polynomials, p.100; 3장 5.2절 Some applications of the cofactor formula for the inverse 의 Example (Inverse of a polynomial matrix), p.94; 3장 5절 연습문제 5.6 b), p.95; 3장 6절 Minors and rank 의 Corollary 6.2 와 증명, p.96"
    checked: original
    note: "출처는 n × n 행렬 A 에 대하여 det(A − λI) 가 변수 λ 의 n 차 다항식이라고 증명 없이 적는다(4장 1.2, p.100). 출처는 성분이 다항식인 행렬을 '다항식 행렬'이라 부르며, 3장 5.2절의 예(p.94)는 그 행렬식 p(x) 가 여인수 전개에서 다항식이라는 것이 나온다고 적고, Corollary 6.2 의 증명(p.96)은 k × k 다항식 행렬의 행렬식인 소행렬식 M(x) 가 다항식이라고 적는다. 출처 3장 연습문제 5.6 b)(p.95)는 방데르몽드 행렬의 마지막 행의 변수를 x 로 두고 행렬식이 x 의 n 차 다항식임을 보이게 하는데, 성분이 x 의 거듭제곱인 행렬이라 이 항목의 일차 이하의 성분과는 다르다. 이 항목은 성분을 일반 가환환 R 위의 다항식으로 두고 차수의 상한과 두 계수(det C, det B)를 첫째 열 전개와 크기에 대한 귀납으로 증명한다. 이 진술과 증명의 길은 선형대수 2 determinant-of-matrix-pencil 의 (3)(4)(다항함수 x ↦ det(B + xC))를 다항식환 R[X] 로 옮긴 것이고, (7)이 둘을 잇는다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(행 소거 없는 유일성·가역성 증명을 지휘자가 통독). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$R$가 단위원을 갖는 가환환이고 $m$이 자연수라 하자. 다항식환 $R[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 최고차계수, 상수항은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $f(r)$은 [[evaluation-homomorphism|대입 준동형]]의 것이다. [[polynomial-ring|다항식환]]의 (1)에 의해 $R[X]$는 단위원을 갖는 가환환이므로 $M_{m \times m}(R[X])$와 그 원소의 행렬식이 정의된다. 행렬, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 소행렬과 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

**$B + XC$.** $B, C \in M_{m \times m}(R)$에 대하여, 성분마다 $\kappa$로 옮긴 행렬 $\kappa(B)$, $\kappa(C) \in M_{m \times m}(R[X])$로 만든 $\kappa(B) + X\kappa(C)$를 $B + XC$로 쓴다. 그 $(j, k)$ 성분은 $\kappa(b_{j,k}) + X\kappa(c_{j,k})$이고, 읽는 약속에 따라 이것을 $b_{j,k} + c_{j,k}X$로 쓴다. $r \in R$이면 $B + rC$는 $M_{m \times m}(R)$의 합과 스칼라배이다.

다음이 성립한다. 아래에서 $B, C \in M_{m \times m}(R)$이다.

1. (성분) $B + XC$의 $(j, k)$ 성분 $f$는 $\operatorname{coef}_0(f) = b_{j,k}$, $\operatorname{coef}_1(f) = c_{j,k}$이고 $n \ge 2$이면 $\operatorname{coef}_n(f) = 0$이다. 거꾸로 $M \in M_{m \times m}(R[X])$의 모든 성분이 영다항식이거나 차수가 $1$ 이하이면, $b_{j,k} = \operatorname{coef}_0(m_{j,k})$, $c_{j,k} = \operatorname{coef}_1(m_{j,k})$로 정한 $B$, $C$에 대하여 $M = B + XC$이고, $M = B + XC$인 $B$, $C$는 이것뿐이다.
2. (소행렬) $m \ge 2$이고 $j, k \in \{1, \dots, m\}$이면 $(B + XC)^{(j,k)} = B^{(j,k)} + XC^{(j,k)}$이다.
3. (차수의 상한과 두 계수) $n > m$인 모든 정수 $n$에서 $\operatorname{coef}_n(\det(B + XC)) = 0$이다. 따라서 $\det(B + XC)$는 영다항식이거나 차수가 $m$ 이하이다. 또
   $$
   \begin{aligned}
   \operatorname{coef}_m(\det(B + XC)) &= \det C, \\
   \operatorname{coef}_0(\det(B + XC)) &= \det B
   \end{aligned}
   $$
   이다.
4. (차수) $\det C \ne 0$이면 $\det(B + XC)$는 영다항식이 아니고, 그 차수는 $m$, 최고차계수는 $\det C$이다.
5. (대입) $r \in R$이면 $\det(B + XC)$에 $r$을 대입한 값은 $\det(B + rC)$이다.
6. (작은 경우) $m = 1$이면 $\det(B + XC) = b_{1,1} + c_{1,1}X$이다. $C = O$이면 $\det(B + XC)$는 상수 다항식 $\det B$이다.
7. (실수의 경우) $R = \mathbb{R}$이면, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 함수 $\operatorname{ev}_{\mathbb{R}}(\det(B + XC))$는 [[determinant-of-matrix-pencil|성분이 일차식인 행렬의 행렬식]]의 함수 $\varphi$, 곧 실수 $x$에서의 값이 $\det(B + xC)$인 함수와 같다.
:::

:::english
Let $R$ be a commutative ring with unity and $m$ a natural number. The polynomial ring $R[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ with the reading convention, and the indeterminate $X$ are those of the polynomial-ring entry; degree $\deg$, leading coefficient and constant term are those of the degree entry; and the value $f(r)$ is that of the evaluation-homomorphism entry. By (1) of the polynomial-ring entry, $R[X]$ is a commutative ring with unity, so $M_{m \times m}(R[X])$ and determinants of its elements are defined. Matrices and entrywise images $\varphi(A)$ are those of the matrix-over-a-ring entry, and minors and the determinant $\det$ are those of the entry on the determinant over a commutative ring.

**$B + XC$.** For $B, C \in M_{m \times m}(R)$, write $B + XC$ for $\kappa(B) + X\kappa(C)$, built from the entrywise images $\kappa(B), \kappa(C) \in M_{m \times m}(R[X])$. Its $(j, k)$ entry is $\kappa(b_{j,k}) + X\kappa(c_{j,k})$, which by the reading convention is written $b_{j,k} + c_{j,k}X$. For $r \in R$, $B + rC$ is the sum and scalar multiple in $M_{m \times m}(R)$.

The following hold, where $B, C \in M_{m \times m}(R)$.

1. (Entries) The $(j, k)$ entry $f$ of $B + XC$ satisfies $\operatorname{coef}_0(f) = b_{j,k}$, $\operatorname{coef}_1(f) = c_{j,k}$ and $\operatorname{coef}_n(f) = 0$ for $n \ge 2$. Conversely, if every entry of $M \in M_{m \times m}(R[X])$ is the zero polynomial or has degree at most $1$, then $M = B + XC$ for the $B$, $C$ given by $b_{j,k} = \operatorname{coef}_0(m_{j,k})$ and $c_{j,k} = \operatorname{coef}_1(m_{j,k})$, and these are the only $B$, $C$ with $M = B + XC$.
2. (Minors) If $m \ge 2$ and $j, k \in \{1, \dots, m\}$, then $(B + XC)^{(j,k)} = B^{(j,k)} + XC^{(j,k)}$.
3. (Bound on the degree and two coefficients) For every integer $n > m$, $\operatorname{coef}_n(\det(B + XC)) = 0$. Hence $\det(B + XC)$ is the zero polynomial or has degree at most $m$. Moreover
   $$
   \begin{aligned}
   \operatorname{coef}_m(\det(B + XC)) &= \det C, \\
   \operatorname{coef}_0(\det(B + XC)) &= \det B.
   \end{aligned}
   $$
4. (Degree) If $\det C \ne 0$, then $\det(B + XC)$ is not the zero polynomial, its degree is $m$, and its leading coefficient is $\det C$.
5. (Evaluation) If $r \in R$, the value of $\det(B + XC)$ at $r$ is $\det(B + rC)$.
6. (Small cases) If $m = 1$, then $\det(B + XC) = b_{1,1} + c_{1,1}X$. If $C = O$, then $\det(B + XC)$ is the constant polynomial $\det B$.
7. (The real case) If $R = \mathbb{R}$, the function $\operatorname{ev}_{\mathbb{R}}(\det(B + XC))$ of (1) of the entry on polynomials and polynomial functions equals the function $\varphi$ of the entry on the determinant of a matrix with linear entries, that is, the function whose value at a real number $x$ is $\det(B + xC)$.
:::

## 직관

성분이 $b + cX$ 꼴인 행렬의 행렬식을 첫째 열 전개로 펼치면, 성분들의 곱이 더해진 식이 됩니다. $m \times m$ 행렬에서 한 곱에 들어가는 성분은 많아야 $m$개이고 각 성분의 차수는 $1$ 이하이므로, 차수는 $m$을 넘지 못합니다. $X^m$의 계수를 얻으려면 곱에 들어가는 모든 성분에서 $X$의 계수 $c$를 골라야 하므로 그 계수는 $C$의 행렬식이 되고, 상수항을 얻으려면 모든 성분에서 상수 $b$를 골라야 하므로 $B$의 행렬식이 됩니다.

비유하면 $m$층 탑을 쌓는데 층마다 높이 $0$인 판이나 높이 $1$인 블록을 하나씩 고르는 것과 같습니다. 층이 곱에 들어가는 성분에, 판과 블록이 $b$와 $cX$에, 탑의 높이가 $X$의 지수에 해당합니다. 탑의 높이는 $m$을 넘지 못하고, 높이가 꼭 $m$인 탑은 모든 층에서 블록을 고른 것뿐입니다. 실제 증명은 "곱으로 펼치기" 대신 첫째 열 전개와 크기에 대한 귀납으로 합니다.

$X^m$의 계수가 $\det C$이므로 $\det C$가 $0$이면 차수가 $m$보다 작아질 수 있습니다. 아래 예가 그런 경우입니다. 이 항목은 다음 항목에서 특성다항식 $\det(A - XI_n)$의 차수와 최고차계수를 구할 때 $B = A$, $C = -I_n$으로 쓰입니다.

## 증명

:::idea
첫째 열 전개의 각 항은 $(-1)^{j+1}(b_{j,1} + c_{j,1}X)$와 크기가 하나 작은 같은 꼴의 행렬식의 곱이다. 귀납 가정으로 뒤의 것의 차수와 최고차 계수를 알고, 일차식을 곱하면 계수가 한 칸씩 올라간다.
:::

:::hint
$g$가 다항식이고 $b, c \in R$이면 $(b + cX)g$의 $n$차 계수는 $b \operatorname{coef}_n(g) + c \operatorname{coef}_{n-1}(g)$이다($n \ge 1$).
:::

:::hint
상수항은 $0$을 대입한 값이다. (5)를 $r = 0$에 쓴다.
:::

:::proof
**쓰는 사실.** $R$와 $R[X]$의 계산은 [[ring|환]]의 정의, 가환성, [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. [[polynomial-ring|다항식환]]을 "다항식환 항목"으로 줄여 부른다. 그 (2)에 의해 $\operatorname{coef}_n$은 합을 항별 합으로 보내고, (3)의 (iii)에 의해 $\operatorname{coef}_n(\kappa(c) g) = c \operatorname{coef}_n(g)$이며, (4)의 (i)에 의해 $n \ge 1$이면 $\operatorname{coef}_n(Xg) = \operatorname{coef}_{n-1}(g)$이고 $\operatorname{coef}_0(Xg) = 0$이다. (3)의 (i)에 의해 $\kappa$는 $1$을 $1$로 보내는 환 준동형이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\kappa(-1) = -1$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)에 의해 $R[X]$의 $(-1)^{j+1}$은 $\kappa((-1)^{j+1})$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]을 "행렬식 항목", [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목"이라 부른다. 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로 인용한다.

**(1)의 증명.** 행렬 항목의 진술(합과 스칼라배는 성분마다)과 (6)에 의해 $(B + XC)_{j,k} = \kappa(b_{j,k}) + X\kappa(c_{j,k})$이다. 다항식환 항목의 (3)의 정의에 의해 $\operatorname{coef}_0(\kappa(b)) = b$이고 $n \ge 1$이면 $\operatorname{coef}_n(\kappa(b)) = 0$이다. 앞의 사실에 의해 $\operatorname{coef}_0(X\kappa(c)) = 0$, $\operatorname{coef}_1(X\kappa(c)) = \operatorname{coef}_0(\kappa(c)) = c$이고, $n \ge 2$이면 $\operatorname{coef}_n(X\kappa(c)) = \operatorname{coef}_{n-1}(\kappa(c)) = 0$이다. 두 계수를 더하면 첫 문장이다. 거꾸로 $m_{j,k}$가 영다항식이거나 차수가 $1$ 이하이면, [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $n \ge 2$에서 $\operatorname{coef}_n(m_{j,k}) = 0$이므로 첫 문장과 계수를 비교하면 $m_{j,k} = \kappa(b_{j,k}) + X\kappa(c_{j,k})$이고(다항식은 계수로 정해진다), 행렬 항목의 (2)의 (ii)에 의해 $M = B + XC$이다. $M = B' + XC'$이기도 하면 첫 문장에 의해 $b'_{j,k} = \operatorname{coef}_0(m_{j,k}) = b_{j,k}$이고 $c'_{j,k} = c_{j,k}$이다.

**(2)의 증명.** 행렬식 항목의 (1)의 (v)를 $\varphi = \kappa$와 합, 스칼라배에 쓰면 $(\kappa(B) + X\kappa(C))^{(j,k)} = \kappa(B)^{(j,k)} + X\kappa(C)^{(j,k)} = \kappa(B^{(j,k)}) + X\kappa(C^{(j,k)})$이다.

**(3)의 처음 두 등식의 증명.** 자연수 $m$마다 명제 $P_m$을 "모든 $B, C \in M_{m \times m}(R)$에서 $n > m$이면 $\operatorname{coef}_n(\det(B + XC)) = 0$이고 $\operatorname{coef}_m(\det(B + XC)) = \det C$"로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$P_1$: 행렬식 항목의 (2)에 의해 $\det(B + XC)$는 유일한 성분 $\kappa(b_{1,1}) + X\kappa(c_{1,1})$이고 $\det C = c_{1,1}$이므로 (1)에서 나온다.

$P_{m-1}$이 참이고 $m \ge 2$라 하자. $j \in \{1, \dots, m\}$마다 $g_j = \det((B + XC)^{(j,1)})$로 두면 (2)에 의해 $g_j = \det(B^{(j,1)} + XC^{(j,1)})$이고, $P_{m-1}$에 의해 $n > m - 1$이면 $\operatorname{coef}_n(g_j) = 0$이며 $\operatorname{coef}_{m-1}(g_j) = \det C^{(j,1)}$이다. $\varepsilon_j = (-1)^{j+1} \in R$로 두면 첫째 열 전개에 의해
$$
\det(B + XC) = \sum_{j=1}^{m} h_j
$$
이고, 여기서
$$
\begin{aligned}
h_j &= \kappa(\varepsilon_j) \\
&\quad \cdot \bigl(\kappa(b_{j,1}) + X\kappa(c_{j,1})\bigr) g_j
\end{aligned}
$$
이다. 분배법칙, 결합법칙, 가환성과 앞의 계수 사실에 의해 $n \ge 1$이면
$$
\begin{aligned}
\operatorname{coef}_n(h_j) &= \varepsilon_j \bigl(b_{j,1}\operatorname{coef}_n(g_j) \\
&\qquad + c_{j,1}\operatorname{coef}_{n-1}(g_j)\bigr)
\end{aligned}
$$
이다. $n > m$이면 $n > m - 1$이고 $n - 1 > m - 1$이므로((Z7)) 괄호 안의 두 계수가 $0$이고 $\operatorname{coef}_n(h_j) = 0$이다. $n = m$이면 $\operatorname{coef}_m(g_j) = 0$이고 $\operatorname{coef}_{m-1}(g_j) = \det C^{(j,1)}$이므로 $\operatorname{coef}_m(h_j) = \varepsilon_j c_{j,1} \det C^{(j,1)}$이다. 다항식환 항목의 (2)에 의해 $\operatorname{coef}_n(\det(B + XC)) = \sum_{j} \operatorname{coef}_n(h_j)$이다. $n > m$이면 모든 항이 $0$이므로 환의 유한 합의 (6)의 (iv)에 의해 $0$이고, $n = m$이면 $\sum_{j} (-1)^{j+1} c_{j,1} \det C^{(j,1)}$이며 이것은 행렬식 항목의 (2)에 의해 $\det C$이다. 따라서 $P_m$이 참이다.

**(5)의 증명.** [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $r$에서의 대입 준동형 $\operatorname{ev}_r : R[X] \to R$는 $1$을 $1$로 보내는 환 준동형이다. 행렬식 항목의 (4)에 의해 $\det(B + XC)$에 $r$을 대입한 값은 $\det \operatorname{ev}_r(B + XC)$이다. 대입 준동형의 (1)과 (2)에 의해 $\operatorname{ev}_r(B + XC)$의 $(j, k)$ 성분은 $\kappa(b_{j,k})(r) + X(r)\kappa(c_{j,k})(r) = b_{j,k} + r c_{j,k}$이고, 이것은 $B + rC$의 $(j, k)$ 성분이다.

**(3)의 상수항의 증명.** $f \in R[X]$이고 $n > N$에서 $\operatorname{coef}_n(f) = 0$이라 하자. 대입 준동형의 정의에 의해 $f(0) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, 0^k$이고, 거듭제곱의 (6)에 의해 $0^0 = 1$, $k \ge 1$이면 $0^k = 0$이므로 환의 유한 합의 (6)의 (v)에 의해 $f(0) = \operatorname{coef}_0(f)$이다. (5)를 $r = 0$에 쓰면 $\operatorname{coef}_0(\det(B + XC)) = \det(B + 0C) = \det B$이다(환의 기본 성질의 (1)).

**(4)의 증명.** (3)에 의해 $\operatorname{coef}_m(\det(B + XC)) = \det C \ne 0$이고 $n > m$이면 계수가 $0$이다. 영다항식은 모든 계수가 $0$이므로 $\det(B + XC)$는 영다항식이 아니고, [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 차수는 $m$이며 최고차계수는 $\det C$이다.

**(6)의 증명.** $m = 1$은 $P_1$의 증명에서 보았다. $C = O$이면 $\kappa(O) = O$이고 $X O = O$이므로 $B + XC = \kappa(B)$이고, 행렬식 항목의 (4)를 $\varphi = \kappa$에 쓰면 $\det \kappa(B) = \kappa(\det B)$이다.

**(7)의 증명.** [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)에 의해 $\operatorname{ev}_{\mathbb{R}}(f)$는 실수 $x$에서의 값이 $f(x)$인 함수이다. (5)에 의해 $\det(B + XC)$에 $x$를 대입한 값은 환 $\mathbb{R}$에서의 $\det(B + xC)$이고, 행렬 항목의 (7)에 의해 $B + xC$는 [[matrix|행렬]]의 연산으로 만든 같은 실행렬이며, 행렬식 항목의 (5)에 의해 그 행렬식은 선형대수 2 의 행렬식과 같다. 따라서 두 함수는 모든 실수에서 값이 같다. $\blacksquare$
:::

## 예시와 반례

:::example[차수가 m 보다 작아지는 경우]
$R = \mathbb{Z}$([[ring-examples|환의 예]]의 (1)), $B = I_2$, $C = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$이면
$$
B + XC = \begin{pmatrix} 1 + X & X \\ X & 1 + X \end{pmatrix}
$$
이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det(B + XC) = (1 + X)^2 - X \cdot X = 1 + 2X$이다. $X^2$의 계수 $0$은 $\det C = 1 - 1 = 0$과 같고, 상수항 $1$은 $\det B = 1$과 같다. $\det C = 0$이므로 (4)를 쓸 수 없고, 실제로 차수는 $1$이다. 성분 $1$, $0$을 $[1]$, $[0]$으로 바꾼 $\mathbb{Z}_2$ 위의 $B$, $C$로 같은 계산을 하면 $\det(B + XC) = [1] + [2]X = [1]$이 되어 차수가 $0$이다([[integers-modulo-n|법 n의 정수]]에서 $[2] = [0]$).
:::

:::example[복소 행렬로 만든 B + XC]
$$
B = \begin{pmatrix} 2 & i \\ 0 & 1 \end{pmatrix}, \qquad C = \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}
$$
이면 $B + XC = \begin{pmatrix} 2 + X & i \\ 0 & 1 + iX \end{pmatrix}$이고, 그 행렬식은 $(2 + X)(1 + iX) - 0 \cdot i = 2 + (1 + 2i)X + iX^2$이다. (4)의 대로 차수가 $2$이고 최고차계수 $i$는 $\det C = i$이며, 상수항 $2$는 $\det B$이다. $r = i$를 대입하면 $2 + (1 + 2i)i + i \cdot i^2 = 2 + i - 2 - i = 0$이고, (5)의 대로 $B + iC = \begin{pmatrix} 2 + i & i \\ 0 & 0 \end{pmatrix}$의 행렬식도 $0$이다([[complex-field]]의 (5)).
:::

:::counterexample[차수가 2 인 성분]
성분이 일차 이하라는 가정을 빼면 (3)의 차수의 상한이 깨질 수 있다. $R = \mathbb{Z}$이고 $M = \operatorname{diag}(X^2, X^2) \in M_{2 \times 2}(\mathbb{Z}[X])$이면 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det M = X^2 X^2 = X^4$이고, 차수 $4$는 $m = 2$보다 크다. 이 $M$은 (1)의 꼴 $B + XC$로 쓸 수 없다.
:::

## 확인 질문

:::check[$B$와 $C$가 $m \times m$ 위삼각행렬이면 $\det(B + XC)$는 무엇이고, 그 $X^m$의 계수가 (3)과 맞는가?]
$B + XC$의 $(j, k)$ 성분은 $j > k$에서 $0 + 0X = 0$이므로 $B + XC$는 $R[X]$ 위의 위삼각행렬이고, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det(B + XC) = (b_{1,1} + c_{1,1}X) \cdots (b_{m,m} + c_{m,m}X)$이다. 같은 곳에 의해 $\det C = c_{1,1} \cdots c_{m,m}$이고, (3)에 의해 이것이 $X^m$의 계수이다.
:::

:::check[$B = O$이고 $C = I_m$이면 $\det(B + XC)$는 무엇인가?]
$B + XC$는 대각성분이 모두 $X$인 대각행렬이므로 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $X^m$이다. (3)의 $X^m$의 계수 $\det I_m = 1$과 상수항 $\det O = 0$([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3))에 맞는다.
:::
