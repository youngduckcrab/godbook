---
title: 방데르몽드 행렬의 가역성
title_en: Invertibility of the Vandermonde Matrix
aliases: [방데르몽드 행렬, 체 위의 방데르몽드 행렬, Vandermonde matrix, invertibility of the Vandermonde matrix]
kind: theorem
field: linear-algebra
msc: ["15A09", "12E05"]
level: undergrad
summary: 체의 원소 몇 개의 거듭제곱을 늘어놓은 방데르몽드 행렬을 정의하고, 원소들이 서로 다르면 가역이라는 것을 행렬식 없이 다항식의 근의 개수로 증명한다. 같은 원소가 있으면 가역이 아니라는 것, 주어진 값을 갖는 차수가 작은 다항식이 하나뿐이라는 보간, 열마다 영이 아닌 수를 곱하거나 아래로 행을 더 늘인 행렬, 점을 더 많이 쓴 값의 행렬의 열이 일차독립이라는 것도 진술한다.
requires: [set, function, finite-set, injective-surjective-bijective, ring, field, finite-products-in-a-commutative-ring, integral-domain, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, integers-modulo-n, ring-examples, finite-integral-domain-is-a-field]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes, 방데르몽드 행렬의 정의 p.285, Lemma 22.20 과 그 증명 p.286, Theorem 22.21 과 그 증명 pp.286–287"
    checked: original
    note: "출처는 순환 부호의 오류 검출·정정 능력을 정하는 데 행렬식이 필요하다고 하며, 체 F 의 원소 α_1, …, α_n 에 대하여 j번째 행이 α_1^{j−1}, …, α_n^{j−1} 인 n × n 행렬을 방데르몽드 행렬이라 부른다(p.285, 첫째 행의 성분은 모두 1). Lemma 22.20(p.286)은 n ≥ 2 에서 그 행렬식이 ∏_{1≤j<i≤n}(α_i − α_j) 라는 것을, n 에 대한 귀납법과 마지막 열을 x 의 거듭제곱으로 바꾼 행렬식 p(x) 를 마지막 열에 대한 여인수 전개로 보는 방법으로 증명하고, α_i 가 서로 다르면 행렬식이 0 이 아니라고 적는다. 이 항목은 행렬식을 쓰지 않고 다항식의 근의 개수로 가역성을 보이며, 행렬의 배치(j번째 행이 (j−1)제곱)는 출처를 따랐다. Theorem 22.21 의 증명(pp.286–287)은 (j, k) 성분이 (ω^{i_k})^{r+j−1} 인 s × s 행렬의 행렬식이 0 이 아니라는 것을 'can be shown to be nonzero using Lemma 22.20 and the basic properties of determinants (Exercise)' 로 넘긴다. 이 항목의 (4)는 그 행렬이 가역이라는 것을 β_k = ω^{i_k}, γ_k = (ω^{i_k})^r 로 둔 꼴이고, (5)는 같은 꼴에서 행의 개수가 열의 개수 이상인 경우이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 Determinants, 3절 Constructing the determinant 의 연습문제 3.8, p.85; 3장 5절 Cofactor expansion 의 연습문제 5.6, p.95; 8장 Dual spaces and tensors, 1절 Dual spaces 의 1.4.2 Lagrange interpolation, pp.223–224, 연습문제 1.2, p.224"
    checked: original
    note: "출처는 방데르몽드 행렬식을 연습문제로 둔다. 3.8(p.85)은 행이 (1, x, x²), (1, y, y²), (1, z, z²) 인 행렬의 행렬식이 (z − x)(z − y)(y − x) 임을 보이게 하고, 5.6 'Vandermonde determinant revisited'(p.95)는 k번째 행이 (1, c_k, c_k², …, c_kⁿ) 인 (n + 1) × (n + 1) 행렬식의 공식을 귀납법으로 증명하게 한다. 두 행렬은 이 항목의 배치의 전치이다. 8장 1.4.2(pp.223–224)는 실수나 복소수의 서로 다른 점 a_1, …, a_{n+1} 에서 값을 대입하는 범함수와 쌍대인 다항식계를 만들어, p(a_k) = y_k 이고 차수가 n 이하인 다항식이 하나뿐이고(출처는 '(unique)' 라고 적는다) 라그랑주 보간 공식으로 주어진다는 것을 보인다. 이 항목의 (2)의 (ii)와 같은 내용이고, 증명의 길은 다르다. 같은 절의 연습문제 1.2(p.224)는 서로 다른 점과 값이 주어지면 그 값을 갖는 차수 n 이하의 다항식이 하나뿐이라는 것을 다항식에 관한 지식 대신 선형대수의 생각으로 증명하라고 하며, 이 항목의 (2)의 (ii)의 유일성과 같은 진술이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$E$가 [[field|체]]이고 $s$가 자연수라 하자. $E^s$, $M_{s \times s}(E)$, 성분, 열, $e_k$, 단위행렬 $I_s$, 대각행렬 $\operatorname{diag}(d_1, \dots, d_s)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 다항식환 $E[X]$와 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $f(r)$과 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 그 정의에 의해 $r = 0$일 때도 $r^0 = 1$이다.

$\beta_1, \dots, \beta_s$가 $E$의 원소일 때, $j, k \in \{1, \dots, s\}$에서 $(j, k)$ 성분이 $\beta_k^{\,j-1}$인 $s \times s$ 행렬을 $\beta_1, \dots, \beta_s$의 **방데르몽드 행렬**(Vandermonde matrix)이라 하고 $\operatorname{Vand}(\beta_1, \dots, \beta_s)$로 쓴다. 곧 그 $k$번째 열은 $(1, \beta_k, \beta_k^{\,2}, \dots, \beta_k^{\,s-1})$이고 첫째 행의 성분은 모두 $1$이다. $x \in E^s$에 대하여
$$
p_x = \sum_{i=0}^{s-1} x_{i+1} X^{i} \in E[X]
$$
로 쓴다($p_x$는 이 항목에서 쓰는 이름이다). 아래에서 $V = \operatorname{Vand}(\beta_1, \dots, \beta_s)$이다.

1. (값을 계산하는 행렬) $x \in E^s$이면 $V^T x$의 $k$번째 성분은 $p_x(\beta_k)$이다. 또 $p_x = 0$인 것은 정확히 $x = 0$일 때이고, $p_x \ne 0$이면 $\deg p_x \le s - 1$이다. 거꾸로 $0$이거나 차수가 $s - 1$ 이하인 $p \in E[X]$마다 $p = p_x$인 $x \in E^s$가 정확히 하나 있다.
2. (서로 다르면 가역) $\beta_1, \dots, \beta_s$가 서로 다르다고(곧 $k \ne l$이면 $\beta_k \ne \beta_l$이라고) 하자.
   - (i) $V$와 $V^T$는 가역이다.
   - (ii) (보간) $y \in E^s$마다, $0$이거나 차수가 $s - 1$ 이하이고 모든 $k \in \{1, \dots, s\}$에서 $p(\beta_k) = y_k$인 $p \in E[X]$가 정확히 하나 있다. 그것은 $x = (V^T)^{-1} y$인 $p_x$이다.
3. (같은 원소가 있으면 가역이 아니다) $k \ne l$이고 $\beta_k = \beta_l$이면 $V$의 열은 일차종속이고 $V$는 가역이 아니다. 따라서 $V$가 가역인 것은 정확히 $\beta_1, \dots, \beta_s$가 서로 다를 때이다.
4. (열마다 곱한 행렬) $\beta_1, \dots, \beta_s$가 서로 다르고 $\gamma_1, \dots, \gamma_s$가 모두 $0$이 아닌 $E$의 원소라 하자. $(j, k)$ 성분이 $\gamma_k \beta_k^{\,j-1}$인 $s \times s$ 행렬은 $V \operatorname{diag}(\gamma_1, \dots, \gamma_s)$와 같고 가역이다.
5. (행을 늘인 행렬) $\beta_1, \dots, \beta_s$가 서로 다르고 $\gamma_1, \dots, \gamma_s$가 모두 $0$이 아닌 $E$의 원소이며 $t \ge s$인 자연수 $t$가 있다고 하자. $j \in \{1, \dots, t\}$, $k \in \{1, \dots, s\}$에서 $(j, k)$ 성분이 $\gamma_k \beta_k^{\,j-1}$인 $t \times s$ 행렬 $N$에 대하여, $Nx = 0$인 $x \in E^s$는 $x = 0$뿐이고, $N$의 열 $s$개는 $E^t$에서 일차독립이다.
6. (점이 많은 값의 행렬) $t \ge s$인 자연수 $t$와 서로 다른 $\beta_1, \dots, \beta_t \in E$에 대하여, $j \in \{1, \dots, t\}$, $k \in \{1, \dots, s\}$에서 $(j, k)$ 성분이 $\beta_j^{\,k-1}$인 $t \times s$ 행렬을 $U$이라 하자. $x \in E^s$이면 $Ux$의 $j$번째 성분은 $p_x(\beta_j)$이고, $Ux = 0$인 $x$는 $x = 0$뿐이며, $U$의 열 $s$개는 $E^t$에서 일차독립이다. 곧 $0$이거나 차수가 $s - 1$ 이하인 다항식이 서로 다른 $t$개의 점에서 모두 $0$이면 영다항식이다.
:::

:::english
Let $E$ be a field and $s$ a natural number. $E^s$, $M_{s \times s}(E)$, entries, columns, $e_k$, the identity matrix $I_s$ and diagonal matrices $\operatorname{diag}(d_1, \dots, d_s)$ are those of the entry on matrices over a ring; products and transposes are those of the entry on products and transposes over a ring; invertibility and inverses are those of the entry on invertible matrices over a field; linear independence is that of the entry on span and independence over a field. $E[X]$, $X$, $\deg$, values $f(r)$ and roots are those of the entries on polynomial rings, degree and evaluation homomorphisms. Powers are those of the entry on finite products in a commutative ring; by its definition $r^0 = 1$ also for $r = 0$.

For $\beta_1, \dots, \beta_s \in E$, the $s \times s$ matrix whose $(j, k)$ entry is $\beta_k^{\,j-1}$ ($j, k \in \{1, \dots, s\}$) is called the **Vandermonde matrix** of $\beta_1, \dots, \beta_s$ and written $\operatorname{Vand}(\beta_1, \dots, \beta_s)$; its $k$-th column is $(1, \beta_k, \dots, \beta_k^{\,s-1})$ and its first row consists of $1$'s. For $x \in E^s$ write $p_x = \sum_{i=0}^{s-1} x_{i+1} X^i \in E[X]$ (a name used in this entry). Below $V = \operatorname{Vand}(\beta_1, \dots, \beta_s)$.

1. (The matrix computes values) For $x \in E^s$, the $k$-th entry of $V^T x$ is $p_x(\beta_k)$. Moreover $p_x = 0$ exactly when $x = 0$, and if $p_x \ne 0$ then $\deg p_x \le s - 1$. Conversely, every $p \in E[X]$ that is $0$ or of degree at most $s - 1$ equals $p_x$ for exactly one $x \in E^s$.
2. (Distinct entries give invertibility) Suppose $\beta_1, \dots, \beta_s$ are distinct.
   - (i) $V$ and $V^T$ are invertible.
   - (ii) (Interpolation) For every $y \in E^s$ there is exactly one $p \in E[X]$ that is $0$ or of degree at most $s - 1$ with $p(\beta_k) = y_k$ for all $k$; it is $p_x$ with $x = (V^T)^{-1} y$.
3. (Equal entries give non-invertibility) If $k \ne l$ and $\beta_k = \beta_l$, the columns of $V$ are linearly dependent and $V$ is not invertible. Hence $V$ is invertible exactly when $\beta_1, \dots, \beta_s$ are distinct.
4. (Scaling columns) If $\beta_1, \dots, \beta_s$ are distinct and $\gamma_1, \dots, \gamma_s$ are nonzero, the $s \times s$ matrix with $(j, k)$ entry $\gamma_k \beta_k^{\,j-1}$ equals $V \operatorname{diag}(\gamma_1, \dots, \gamma_s)$ and is invertible.
5. (Adding rows) If $\beta_1, \dots, \beta_s$ are distinct, $\gamma_1, \dots, \gamma_s$ are nonzero and $t \ge s$ is a natural number, then for the $t \times s$ matrix $N$ with $(j, k)$ entry $\gamma_k \beta_k^{\,j-1}$ ($j \in \{1, \dots, t\}$, $k \in \{1, \dots, s\}$), $Nx = 0$ only for $x = 0$, and the $s$ columns of $N$ are linearly independent in $E^t$.
6. (Value matrix with many points) For a natural number $t \ge s$ and distinct $\beta_1, \dots, \beta_t \in E$, let $U$ be the $t \times s$ matrix with $(j, k)$ entry $\beta_j^{\,k-1}$ ($j \in \{1, \dots, t\}$, $k \in \{1, \dots, s\}$). For $x \in E^s$ the $j$-th entry of $Ux$ is $p_x(\beta_j)$, $Ux = 0$ only for $x = 0$, and the $s$ columns of $U$ are linearly independent in $E^t$. That is, a polynomial that is $0$ or of degree at most $s - 1$ and vanishes at $t$ distinct points is the zero polynomial.
:::

## 직관

$V^T$에 벡터 $x$를 곱하는 것은 계수가 $x$인 다항식 $p_x$의 값을 $\beta_1, \dots, \beta_s$에서 한꺼번에 계산하는 것입니다((1)). 그러면 "$V^T x = 0$이면 $x = 0$"은 "차수가 $s - 1$ 이하인 다항식이 서로 다른 $s$개의 점에서 $0$이면 영다항식이다"와 같은 말이 되고, 이것은 정역 위의 다항식의 근의 개수에 관한 사실입니다. 그래서 행렬식을 전혀 계산하지 않고도 가역성이 나옵니다.

같은 사실을 거꾸로 읽은 것이 보간 (2)의 (ii)입니다. $s$개의 점에서 값을 정해 주면, 그 값을 갖는 차수 $s - 1$ 이하의 다항식이 하나 있고 하나뿐입니다.

(5)는 행을 아래로 더 붙여도 열의 일차독립이 깨지지 않는다는 것입니다. 위의 $s$개 행만으로 이미 $Nx = 0$이 $x = 0$을 강제하기 때문입니다. 부호 이론에서 오류를 고칠 수 있는 정도를 셀 때 이런 꼴의 행렬이 나옵니다.

점이 둘 겹치면 같은 열이 둘 생기므로 가역일 수 없습니다((3)). 그래서 원소가 $q$개인 체 위에서는 $s > q$인 $s \times s$ 방데르몽드 행렬이 하나도 가역이 아닙니다.

## 증명

:::idea
$V^T x$의 성분은 $p_x$의 값이다. 서로 다른 $s$개의 점에서 $0$인, 차수가 $s - 1$ 이하인 다항식은 영다항식이므로 $V^T x = 0$이면 $x = 0$이고, 정사각행렬의 판정에서 가역이다.
:::

:::hint
$p_x$가 $s$개의 서로 다른 점에서 영다항식과 값이 같다고 보고 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)를 $g = 0$에 쓴다.
:::

:::hint
(5)에서는 $N$의 처음 $s$개 행이 (4)의 행렬이라는 것만 쓴다.
:::

:::proof
**쓰는 사실.** [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[invertible-matrix-over-a-field|체 위의 가역행렬]]을 "가역 항목", [[polynomial-ring|다항식환]]을 "다항식환 항목", [[degree-of-a-polynomial|다항식의 차수]]를 "차수 항목", [[evaluation-homomorphism|대입 준동형]]을 "대입 항목", [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]를 "인수 정리 항목"으로 줄여 부르고 그 번호로 인용한다. 체는 [[integral-domain|정역]]이다([[field|체]]의 (3)). 행렬은 성분으로 정한다(행렬 항목의 (3)).

**1의 증명.** 전치의 정의에서 $V^T$의 $(k, j)$ 성분은 $V$의 $(j, k)$ 성분 $\beta_k^{\,j-1}$이다. 곱 항목의 (1)에 의해 $V^T x$는 $V^T$의 $j$번째 열의 $x_j$배를 $j = 1, \dots, s$에 걸쳐 더한 것이고, $E^s$의 덧셈과 스칼라배는 성분마다이므로 그 $k$번째 성분은
$$
\sum_{j=1}^{s} \beta_k^{\,j-1} x_j = \sum_{i=0}^{s-1} x_{i+1} \beta_k^{\,i}
$$
이다($i = j - 1$로 첨자를 옮겼다). 대입 항목의 (1)에 의해 이것은 $p_x(\beta_k)$이다.

다항식환 항목의 (5)의 (i)에 의해 $0 \le i \le s - 1$이면 $\operatorname{coef}_i(p_x) = x_{i+1}$이고 $i \ge s$이면 $\operatorname{coef}_i(p_x) = 0$이다. 따라서 $p_x = 0$인 것은 정확히 모든 $x_{i+1}$이 $0$일 때, 곧 $x = 0$일 때이고, $p_x \ne 0$이면 차수 항목의 (1)에 의해 $\deg p_x \le s - 1$이다. 거꾸로 $p$가 $0$이거나 차수가 $s - 1$ 이하이면 차수 항목의 (1)에 의해 $i \ge s$에서 $\operatorname{coef}_i(p) = 0$이고, 다항식환 항목의 (5)의 (ii)에 의해 $x_{i+1} = \operatorname{coef}_i(p)$인 $x$에서 $p = p_x$이다. 그런 $x$가 하나뿐인 것은 다항식환 항목의 (5)의 (iii)이다.

**2의 증명.** (i) $V^T x = 0$이라 하자. (1)에 의해 모든 $k$에서 $p_x(\beta_k) = 0$이다. $A = \{\beta_1, \dots, \beta_s\}$라 하면 $\beta$가 서로 다르므로 $k$에 $\beta_k$를 대응시키는 함수 $\{1, \dots, s\} \to A$는 전단사이고, $A$는 원소가 $s$개인 유한집합이다. 영다항식 $0$은 대입 항목의 (1)에 의해 모든 점에서 값이 $0$이므로, 인수 정리 항목의 (5)를 $n = s - 1$, $f = p_x$, $g = 0$에 쓰면 $p_x = 0$이다. (1)에 의해 $x = 0$이다. 가역 항목의 (4)의 (아)에서 (가)로 가는 방향에 의해 $V^T$는 가역이고, 가역 항목의 (5)의 (iv)와 곱 항목의 (5)의 (i)에 의해 $V = (V^T)^T$도 가역이다.

(ii) $p$가 $0$이거나 차수가 $s - 1$ 이하라 하자. (1)에 의해 $p = p_x$인 $x$가 하나뿐이고, 다시 (1)에 의해 모든 $k$에서 $p(\beta_k) = y_k$인 것은 정확히 $V^T x = y$일 때이다. (i)에 의해 $V^T$가 가역이므로 곱 항목의 (3), (4)에 의해 $V^T x = y$인 것은 정확히 $x = (V^T)^{-1} y$일 때이다. 따라서 조건을 만족하는 $p$는 $p_{(V^T)^{-1}y}$ 하나뿐이다.

**3의 증명.** $k \ne l$이고 $\beta_k = \beta_l$이면 $V$의 $k$번째 열과 $l$번째 열은 성분마다 같으므로 같은 원소이다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (ii)에 의해 열은 일차종속이고, 가역 항목의 (4)의 (가)와 (바)가 서로 같으므로 $V$는 가역이 아니다. 앞 문장과 (2)의 (i)을 합치면 마지막 문장이다.

**4의 증명.** $D = \operatorname{diag}(\gamma_1, \dots, \gamma_s)$라 하자. 행렬 항목의 (4)에 의해 $D$의 $k$번째 열은 $\gamma_k e_k$이고, 곱 항목의 (1), (2)에 의해 $VD$의 $k$번째 열은 $V(\gamma_k e_k) = \gamma_k (V e_k) = \gamma_k \mathbf{v}_k$이다. 여기서 $\mathbf{v}_k$는 $V$의 $k$번째 열이다. 그 $j$번째 성분은 $\gamma_k \beta_k^{\,j-1}$이므로 행렬 항목의 (2)의 (ii)에 의해 주어진 행렬은 $VD$와 같다. $\gamma_k \ne 0$이므로 $D' = \operatorname{diag}(\gamma_1^{-1}, \dots, \gamma_s^{-1})$을 잡으면 같은 계산으로 $DD'$의 $k$번째 열은 $\gamma_k^{-1}(\gamma_k e_k) = e_k$이고, $DD' = I_s$이다. 가역 항목의 (4)의 마지막 문장에 의해 $D$는 가역이다. (2)의 (i)과 가역 항목의 (5)의 (iii)에 의해 $VD$는 가역이다.

**5의 증명.** $W$를 (4)의 행렬이라 하자. $j \le s$이면 $N$의 $(j, k)$ 성분은 $W$의 $(j, k)$ 성분과 같으므로, (1)의 증명과 같은 성분 계산에 의해 $x \in E^s$에 대하여 $Nx$의 $j$번째 성분은 $Wx$의 $j$번째 성분과 같다($j \le s$). $Nx = 0$이면 $Wx = 0$이고, (4)에 의해 $W$가 가역이므로 곱 항목의 (3), (4)에 의해 $x = W^{-1}(Wx) = 0$이다.

곱 항목의 (1)에 의해 $Nx = \sum_{k=1}^{s} x_k \mathbf{n}_k$이다($\mathbf{n}_k$는 $N$의 $k$번째 열). 따라서 열의 일차결합이 $0$이 되는 계수의 열은 $Nx = 0$인 $x$이고, 앞 문단에 의해 그것은 $0$뿐이므로 열 $\mathbf{n}_1, \dots, \mathbf{n}_s$는 일차독립이다.

**6의 증명.** $U$의 $(j, k)$ 성분이 $\beta_j^{\,k-1}$이므로 (1)의 증명과 같은 성분 계산(곱 항목의 (1))에 의해 $Ux$의 $j$번째 성분은 $\sum_{k=1}^{s} \beta_j^{\,k-1} x_k = p_x(\beta_j)$이다. $Ux = 0$이면 $p_x$는 서로 다른 $t$개의 점 $\beta_1, \dots, \beta_t$에서 $0$이다. $\{\beta_1, \dots, \beta_t\}$는 원소가 $t \ge s$개인 유한집합이므로 인수 정리 항목의 (5)를 $n = s - 1$, $f = p_x$, $g = 0$에 쓰면 $p_x = 0$이고, (1)에 의해 $x = 0$이다. 열의 일차독립은 (5)의 증명의 마지막 문단과 같다. 마지막 문장은 (1)의 "거꾸로" 부분으로 그런 다항식을 $p_x$로 쓰면 앞의 것과 같은 말이다.
:::

## 예시와 반례

:::example[법 5의 정수 위의 세 점 1, 2, 3]
$\mathbb{Z}_5$는 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]], [[integers-modulo-n|법 n의 정수]]). 원소 $[k]$를 대괄호 없이 $k$로 적으면
$$
\operatorname{Vand}(1, 2, 3) = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 4 & 4 \end{pmatrix}
$$
이다(셋째 행은 $1^2, 2^2, 3^2 = 1, 4, 9$이고 $9 = 4$이다). 세 점이 서로 다르므로 (2)에 의해 가역이고, 실제로
$$
\begin{pmatrix} 3 & 0 & 3 \\ 2 & 4 & 4 \\ 1 & 1 & 3 \end{pmatrix}
$$
을 곱하면 양쪽에서 $I_3$이 된다. 예를 들어 첫째 행 $(1, 1, 1)$과 이 행렬의 열을 곱한 것은 $(3 + 2 + 1,\ 0 + 4 + 1,\ 3 + 4 + 3) = (6, 5, 10) = (1, 0, 0)$이다.

보간: $1, 2, 3$에서의 값이 $2, 0, 0$인 차수 $2$ 이하의 다항식은 $X^2 + 1$ 하나뿐이다. 실제로 $X^2 + 1$의 값은 $2$, $5 = 0$, $10 = 0$이고, $\mathbb{Z}_5[X]$에서 $X^2 + 1 = (X - 2)(X - 3)$이다($X^2 - 5X + 6 = X^2 + 1$). 계수의 열 $x = (1, 0, 1)$은 위 역행렬의 전치와 $y = (2, 0, 0)$의 곱 $(6, 0, 6) = (1, 0, 1)$과 같다.
:::

:::counterexample[원소가 둘인 체 위의 3 × 3 방데르몽드 행렬]
$\mathbb{Z}_2$에는 원소가 둘뿐이므로 $\beta_1, \beta_2, \beta_3 \in \mathbb{Z}_2$ 가운데 둘은 같다. (3)에 의해 $\mathbb{Z}_2$ 위의 $3 \times 3$ 방데르몽드 행렬은 어느 것도 가역이 아니다. 예를 들어
$$
\operatorname{Vand}(0, 1, 1) = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}
$$
은 둘째 열과 셋째 열이 같다. "방데르몽드 행렬은 가역이다"는 점들이 서로 다르다는 가정 없이는 거짓이고, 원소가 $q$개인 체에서는 크기 $s > q$이면 그 가정을 만족할 수 없다.
:::

## 확인 질문

:::check[$s = 1$이면 $\operatorname{Vand}(\beta_1)$은 무엇이고, $\beta_1 = 0$일 때도 가역인가?]
$1 \times 1$ 행렬 $(1)$이다. 성분은 $\beta_1^{\,0} = 1$이고 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 정의에서 $0^0 = 1$이므로 $\beta_1 = 0$이어도 같다. 따라서 늘 가역이다. 원소가 하나인 열은 늘 서로 다르므로 (2)와도 맞는다.
:::

:::check[$\beta_1, \dots, \beta_s$에 $0$이 들어 있어도 서로 다르면 $V$는 가역인가?]
그렇다. (2)는 서로 다르다는 것만 요구한다. 예를 들어 $\operatorname{Vand}(0, 1)$은 첫째 행이 $(1, 1)$, 둘째 행이 $(0, 1)$인 행렬이고 열이 일차독립이다. 반면 (4)와 (5)의 $\gamma_k$는 $0$이 아니어야 한다.
:::

:::check[(4)에서 어떤 $\gamma_k$가 $0$이면 행렬은 가역인가?]
아니다. 그 $k$번째 열의 성분이 모두 $0$이므로 열이 일차종속이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)), [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 가역이 아니다.
:::
