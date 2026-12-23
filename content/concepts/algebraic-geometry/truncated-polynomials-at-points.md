---
title: 여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기
title_en: Prescribing Truncated Polynomials at Several Points
aliases: [잘라 낸 다항식환, 점에서 잘라 낸 다항식, 여러 점에서의 보간, truncated polynomial ring, interpolation at several points of the projective plane]
kind: lemma
field: algebraic-geometry
msc: ["14N05", "13F20"]
level: undergrad
summary: 두 변수의 다항식에서 차수가 N 이상인 항을 버린 환을 만들고, 사영평면의 한 점 가까이에서 본 동차다항식을 그 환의 원소로 옮긴다. 동차다항식의 차수가 Nr − 1 이상이면 서로 다른 r개의 점에서 이 원소들을 마음대로 정할 수 있음을 아무 체 위에서 증명한다.
requires: [field, finite-preimages-lemma, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, exponent-vectors, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, ring-homomorphism, quotient-ring, homomorphism-through-a-quotient-ring, number-of-multisets, binomial-coefficient, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, quotient-module, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization]
proof: full
sources:
  - ref: chen-napkin
    loc: "장 'Bonus: Bézout's theorem', 절 'Hilbert functions of finitely many points', tex/alg-geom/bezout.tex:202–249"
    checked: original
    note: "출처의 정리(:203–208)는 복소사영공간의 점 m 개로 이루어진 집합 V 에서 d 가 충분히 크면 h_V(d) = m 이라는 것이다. 평면에서 이것은 (4)를 N = 1 로 쓴 것, 곧 큰 차수의 동차다항식이 m 개의 점에서 값을 마음대로 가질 수 있다는 것에 해당한다. 증명(:209–236)은 점을 하나씩 더하는 귀납이고, 따름정리(:238–249)는 영점이 유한 개인 아이디얼에서 힐베르트 함수가 끝내 상수라는 것이다. 이 항목은 점마다 다른 점들을 지나는 직선의 식을 곱해서 증명하고 d 의 범위를 식으로 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.17, 식 (4.2); 5절 Proof of Bezout's Theorem on intersection of plane curves, p.21"
    checked: original
    note: "출처는 한 점에서 볼 때 그 점에서 값이 0 이 아닌 다항식을 분모로 허락한 환 R 을 쓴다(4.2). 이 항목은 분모를 들이지 않고 차수가 높은 항을 버린 환 𝖴_N 을 쓰며, 상수항이 0 이 아닌 원소가 가역이라는 (2)의 (iii)이 그 자리를 맡는다. p.21 은 다른 점의 몫이 사라지는 까닭으로 그 점에서는 0 이고 이 점에서는 0 이 아닌 동차다항식을 든다. (4)의 증명의 W_i 가 하는 일이 이것이다."
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, p.12, Theorem 8 앞의 문단; 5절 Further Reading and Exercises, Exercise 16의 4, p.23"
    checked: original
    note: "출처는 점들이 d차 동차다항식의 계수에 주는 일차 조건이 서로 독립이 아닐 수 있다고 적고, 한 직선 위의 k 개의 점은 d ≤ k − 1 일 때 k − (d + 1) 만큼 모자란다고 한다. 반례 '한 직선 위의 세 점에서는 $d = 1$로 모자란다'는 그 k = 3, d = 1 인 경우이다. Exercise 16의 4 는 이 주장을 증명하라는 문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $A = k[X, Y]$와 $S = k[X, Y, Z]$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고 $X = X_1$, $Y = X_2$, $Z = X_3$이다. 받침 $\operatorname{supp}$와 단항식은 그 항목의 것이고, 지수 벡터의 전체 차수 $|\alpha|$는 [[exponent-vectors|지수 벡터]]의 것이다. 대입한 값과 다항식에 다항식을 대입하는 것은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. $0$ 이상인 정수 $d$에 대하여 $S_d \subseteq S$는 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체의 집합이다. 영다항식도 $S_d$에 속한다. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 차원 $\dim_k$는 [[dimension-over-a-field|체 위의 차원]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 행렬과 그 곱은 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], $GL_3(k)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, 사영평면 $\mathbb{P}^2(k)$의 점 $MP$는 [[projective-transformation|사영변환]]의 것이다. $e_3 = (0, 0, 1) \in k^3$이다.

**잘라 낸 다항식환.** $0$ 이상인 정수 $N$에 대하여
$$
\begin{aligned}
\mathfrak{m}^N = \{a \in A :{}& \text{모든 } \alpha \in \operatorname{supp} a \\
& \text{에서 } |\alpha| \ge N\}
\end{aligned}
$$
이라 하고 $\mathsf{U}_N = A/\mathfrak{m}^N$이라 한다. $\mathfrak{m}^N$은 $A$의 [[ideal|아이디얼]]이므로((1)) $\mathsf{U}_N$은 [[quotient-ring|몫환]]이고, $c(a + \mathfrak{m}^N) = ca + \mathfrak{m}^N$으로 [[quotient-module|몫가군]], 곧 $k$ 위의 [[vector-space-over-a-field|벡터공간]]이기도 하다. $\mathfrak{m}^1$을 $\mathfrak{m}$으로도 쓴다.

**행렬을 대입한 다항식.** $H \in S$이고 $M$이 $k$ 위의 $3 \times 3$ 행렬일 때 $H \circ M \in S$는 [[homogenization|동차화]]의 것이다. 그 항목의 (7)의 (i)에 의해 모든 $v \in k^3$에서 $(H \circ M)(v) = H(Mv)$이다.

**점에서 잘라 내기.** $M \in GL_3(k)$이고 $N \ge 0$이 정수일 때, 함수 $\lambda_{M,N} : S \to \mathsf{U}_N$을
$$
\begin{aligned}
&\lambda_{M,N}(H) \\
&\quad = (H \circ M)(X, Y, 1) + \mathfrak{m}^N
\end{aligned}
$$
으로 정한다. $(H \circ M)(X, Y, 1) \in A$는 $H \circ M$의 $X$, $Y$, $Z$ 자리에 $X$, $Y$, $1$을 대입한 다항식이다.

다음이 성립한다.

1. (차수가 $N$ 이상인 다항식) $N, L \ge 0$이 정수라 하자.
   - (i) $\mathfrak{m}^N$은 $A$의 아이디얼이고 부분공간이다. $\mathfrak{m}^0 = A$이고, $N \le L$이면 $\mathfrak{m}^L \subseteq \mathfrak{m}^N$이다. $a \in \mathfrak{m}$인 것은 정확히 $a(0, 0) = 0$일 때이다.
   - (ii) $\mathfrak{m}^N\mathfrak{m}^L = \mathfrak{m}^{N+L}$이다. 왼쪽은 [[product-of-ideals|아이디얼의 곱]]이다. 특히 $a \in \mathfrak{m}^N$이고 $b \in \mathfrak{m}^L$이면 $ab \in \mathfrak{m}^{N+L}$이다.
   - (iii) $0 \le i \le N$인 $i$마다 $w_i = X^iY^{N-i}$라 하면 $\mathfrak{m}^N = w_0A + w_1A + \cdots + w_NA$이다.
2. (잘라 낸 다항식환)
   - (i) $\mathsf{U}_0$은 원소가 하나인 영환이다. $N \ge 1$이면 $\mathsf{U}_N$은 단위원 $1 + \mathfrak{m}^N$을 갖는 가환환이다.
   - (ii) $i, j \ge 0$이고 $i + j < N$인 쌍 $(i, j)$마다 $X^iY^j + \mathfrak{m}^N$을 한 번씩 늘어놓은 열은 $\mathsf{U}_N$의 기저이다. 따라서 $2\dim_k \mathsf{U}_N = N(N + 1)$이다.
   - (iii) $N \ge 1$이고 $a \in A$라 하자. $a + \mathfrak{m}^N$이 $\mathsf{U}_N$의 가역원인 것은 정확히 $a(0, 0) \ne 0$일 때이다. $a(0, 0) = 0$이면 $(a + \mathfrak{m}^N)^N = 0$이다.
   - (iv) $N \le L$이면 $a + \mathfrak{m}^L$을 $a + \mathfrak{m}^N$으로 보내는 함수 $\mathsf{U}_L \to \mathsf{U}_N$이 정해지고, 이것은 전사인 [[ring-homomorphism|환 준동형]]이고 선형사상이다.
3. (한 점) $M \in GL_3(k)$이고 $N \ge 0$이 정수라 하자.
   - (i) 모든 점 $P \in \mathbb{P}^2(k)$에 대하여 $M'[0 : 0 : 1] = P$인 $M' \in GL_3(k)$가 있다.
   - (ii) $H$에 $(H \circ M)(X, Y, 1)$을 대응시키는 함수 $S \to A$는 상수를 그대로 두는 전사인 환 준동형이다. $\lambda_{M,N}$은 전사인 환 준동형이고 선형사상이며, $N \ge 1$이면 $1$을 $1$로 보낸다. $N \le L$이면 $\lambda_{M,N}$은 $\lambda_{M,L}$과 (2)의 (iv)의 함수의 합성이다.
   - (iii) $N \ge 1$이고 $H \in S$라 하자. $\lambda_{M,N}(H)$가 가역원인 것은 정확히 $H(Me_3) \ne 0$일 때이다. $H(Me_3) = 0$이면 $\lambda_{M,N}(H)^N = 0$이다. $H$가 동차다항식이면 $H(Me_3) = 0$인 것은 정확히 점 $M[0 : 0 : 1]$의 모든 대표 $v$에서 $H(v) = 0$일 때이고, 정확히 어떤 대표 $v$에서 $H(v) = 0$일 때이다.
   - (iv) $F, G \in S$이고 $f = (F \circ M)(X, Y, 1)$, $g = (G \circ M)(X, Y, 1)$이라 하자. $FS + GS$의 원소를 $\lambda_{M,N}$으로 보낸 것 전체는 $\{u + \mathfrak{m}^N : u \in fA + gA\}$이다.
   - (v) $d \ge 0$이고 $d \ge N - 1$이면 모든 $u \in \mathsf{U}_N$에 대하여 $\lambda_{M,N}(H) = u$인 $H \in S_d$가 있다.
4. (여러 점) $r \ge 1$이 정수이고 $P_1, \dots, P_r$이 $\mathbb{P}^2(k)$의 서로 다른 점이며, $1 \le i \le r$인 모든 $i$에서 $M_i \in GL_3(k)$이고 $M_i[0 : 0 : 1] = P_i$라 하자. $N \ge 0$이고 $d \ge 0$이며 $d \ge Nr - 1$이면, 모든 $u_1, \dots, u_r \in \mathsf{U}_N$에 대하여
   $$
   \begin{aligned}
   &\lambda_{M_i,N}(H) = u_i \\
   &\quad (1 \le i \le r)
   \end{aligned}
   $$
   인 $H \in S_d$가 있다.
:::

:::english
Let $k$ be a field. Let $A = k[X, Y]$ and $S = k[X, Y, Z]$ be the polynomial rings in several variables, where $X = X_1$, $Y = X_2$, $Z = X_3$. The support $\operatorname{supp}$ and monomials are those of that entry, and the total degree $|\alpha|$ of an exponent vector is that of the entry on exponent vectors. Values of substitution and the substitution of polynomials into a polynomial are those of the entry on substitution homomorphisms in several variables. For an integer $d \ge 0$, $S_d \subseteq S$ is the set of all homogeneous polynomials of degree $d$. The zero polynomial also belongs to $S_d$. Subspaces, bases, the dimension $\dim_k$ and linear maps are those of the entries on span and independence, bases, dimension and linear maps over a field. Matrices and their products are those of the entries on matrices over a ring and on the product and transpose of matrices over a ring, $GL_3(k)$ is that of the entry on invertible matrices over a domain, and the point $MP$ of the projective plane $\mathbb{P}^2(k)$ is that of the entry on projective transformations. Put $e_3 = (0, 0, 1) \in k^3$.

**Truncated polynomial rings.** For an integer $N \ge 0$ let
$$
\begin{aligned}
\mathfrak{m}^N = \{a \in A :{}& |\alpha| \ge N \text{ for all} \\
& \alpha \in \operatorname{supp} a\}
\end{aligned}
$$
and $\mathsf{U}_N = A/\mathfrak{m}^N$. Since $\mathfrak{m}^N$ is an ideal of $A$ (see (1)), $\mathsf{U}_N$ is a quotient ring, and with $c(a + \mathfrak{m}^N) = ca + \mathfrak{m}^N$ it is also a quotient module, that is, a vector space over $k$. We also write $\mathfrak{m}$ for $\mathfrak{m}^1$.

**Substituting a matrix.** For $H \in S$ and a $3 \times 3$ matrix $M$ over $k$, the polynomial $H \circ M \in S$ is that of the entry on homogenization. By (i) of (7) of that entry, $(H \circ M)(v) = H(Mv)$ for all $v \in k^3$.

**Truncation at a point.** For $M \in GL_3(k)$ and an integer $N \ge 0$ define the function $\lambda_{M,N} : S \to \mathsf{U}_N$ by
$$
\begin{aligned}
&\lambda_{M,N}(H) \\
&\quad = (H \circ M)(X, Y, 1) + \mathfrak{m}^N.
\end{aligned}
$$
Here $(H \circ M)(X, Y, 1) \in A$ is the polynomial obtained from $H \circ M$ by substituting $X$, $Y$, $1$ for $X$, $Y$, $Z$.

The following hold.

1. (Polynomials of order at least $N$) Let $N, L \ge 0$ be integers.
   - (i) $\mathfrak{m}^N$ is an ideal and a subspace of $A$. We have $\mathfrak{m}^0 = A$, and $\mathfrak{m}^L \subseteq \mathfrak{m}^N$ if $N \le L$. We have $a \in \mathfrak{m}$ exactly when $a(0, 0) = 0$.
   - (ii) $\mathfrak{m}^N\mathfrak{m}^L = \mathfrak{m}^{N+L}$. The left side is a product of ideals. In particular, if $a \in \mathfrak{m}^N$ and $b \in \mathfrak{m}^L$, then $ab \in \mathfrak{m}^{N+L}$.
   - (iii) If $w_i = X^iY^{N-i}$ for each $i$ with $0 \le i \le N$, then $\mathfrak{m}^N = w_0A + w_1A + \cdots + w_NA$.
2. (Truncated polynomial rings)
   - (i) $\mathsf{U}_0$ is the zero ring, with one element. If $N \ge 1$, then $\mathsf{U}_N$ is a commutative ring with unity $1 + \mathfrak{m}^N$.
   - (ii) A sequence listing $X^iY^j + \mathfrak{m}^N$ exactly once for each pair $(i, j)$ with $i, j \ge 0$ and $i + j < N$ is a basis of $\mathsf{U}_N$. Hence $2\dim_k \mathsf{U}_N = N(N + 1)$.
   - (iii) Let $N \ge 1$ and $a \in A$. Then $a + \mathfrak{m}^N$ is a unit of $\mathsf{U}_N$ exactly when $a(0, 0) \ne 0$. If $a(0, 0) = 0$, then $(a + \mathfrak{m}^N)^N = 0$.
   - (iv) If $N \le L$, then the function $\mathsf{U}_L \to \mathsf{U}_N$ sending $a + \mathfrak{m}^L$ to $a + \mathfrak{m}^N$ is well defined, and it is a surjective ring homomorphism and a linear map.
3. (One point) Let $M \in GL_3(k)$ and let $N \ge 0$ be an integer.
   - (i) For every point $P \in \mathbb{P}^2(k)$ there is $M' \in GL_3(k)$ with $M'[0 : 0 : 1] = P$.
   - (ii) The function $S \to A$ sending $H$ to $(H \circ M)(X, Y, 1)$ is a surjective ring homomorphism that fixes constants. $\lambda_{M,N}$ is a surjective ring homomorphism and a linear map, and it sends $1$ to $1$ if $N \ge 1$. If $N \le L$, then $\lambda_{M,N}$ is the composition of $\lambda_{M,L}$ and the function in (iv) of (2).
   - (iii) Let $N \ge 1$ and $H \in S$. Then $\lambda_{M,N}(H)$ is a unit exactly when $H(Me_3) \ne 0$. If $H(Me_3) = 0$, then $\lambda_{M,N}(H)^N = 0$. If $H$ is homogeneous, then $H(Me_3) = 0$ exactly when $H(v) = 0$ for every representative $v$ of the point $M[0 : 0 : 1]$, and exactly when $H(v) = 0$ for some representative $v$.
   - (iv) Let $F, G \in S$, $f = (F \circ M)(X, Y, 1)$ and $g = (G \circ M)(X, Y, 1)$. The set of all images under $\lambda_{M,N}$ of elements of $FS + GS$ is $\{u + \mathfrak{m}^N : u \in fA + gA\}$.
   - (v) If $d \ge 0$ and $d \ge N - 1$, then for every $u \in \mathsf{U}_N$ there is $H \in S_d$ with $\lambda_{M,N}(H) = u$.
4. (Several points) Let $r \ge 1$ be an integer, let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$, and for each $i$ with $1 \le i \le r$ let $M_i \in GL_3(k)$ with $M_i[0 : 0 : 1] = P_i$. If $N \ge 0$, $d \ge 0$ and $d \ge Nr - 1$, then for all $u_1, \dots, u_r \in \mathsf{U}_N$ there is $H \in S_d$ with
   $$
   \begin{aligned}
   &\lambda_{M_i,N}(H) = u_i \\
   &\quad (1 \le i \le r).
   \end{aligned}
   $$
:::

## 직관

한 점 가까이에서 곡선의 모양을 볼 때는 낮은 차수의 항이 먼저 눈에 들어옵니다. $\mathsf{U}_N$은 차수가 $N$ 이상인 항을 모두 버리고 남은 것만으로 셈하는 환입니다. $\mathsf{U}_1$에는 상수항만 남고, $\mathsf{U}_2$에는 상수항과 일차항이 남습니다.

사영평면의 점 $P$에서 동차다항식 $H$를 보려면 먼저 좌표를 바꿉니다. $M$이 $[0 : 0 : 1]$을 $P$로 옮기면 $H \circ M$을 $[0 : 0 : 1]$에서 보는 것이 $H$를 $P$에서 보는 것입니다. $Z = 1$을 대입하면 점 $P$는 원점 $(0, 0)$이 되고, 거기서 높은 차수의 항을 버린 것이 $\lambda_{M,N}(H)$입니다. $P$가 무한원점이어도 똑같이 할 수 있습니다.

$\mathsf{U}_N$에서는 나눗셈이 쉽습니다. 상수항이 $0$이 아니면 등비급수 $1 + w + w^2 + \cdots$로 역원을 만드는데, $w$의 상수항이 $0$이면 $w^N$부터는 버려지므로 급수가 유한 번에 끝납니다.

(4)는 여러 점에서 이 짧은 식들을 따로따로 정해 주어도 그것을 한꺼번에 만족하는 동차다항식이 있다는 말입니다. 점 $P_i$ 하나만 담당하는 스위치를 만들면 됩니다. 다른 점들을 지나고 $P_i$는 지나지 않는 직선의 식을 $N$제곱해 모두 곱하면, 다른 점에서는 $0$이고 $P_i$에서는 가역인 식이 됩니다. 이 스위치에 알맞은 식을 곱해 더합니다.

## 증명

:::idea
단항식 하나하나의 전체 차수로 (1), (2)를 얻는다. (3)의 (v)는 $\mathsf{U}_N$의 원소에 $Z$의 거듭제곱을 채워 $d$차로 만들고 $M^{-1}$을 대입한다. (4)는 다른 점들에서 $0$이고 $P_i$에서 가역인 동차다항식 $W_i$를 직선의 식의 곱으로 만들어 (3)의 (v)와 합친다.
:::

:::hint
$\mathsf{U}_N$에서 $w$의 상수항이 $0$이면 $(1 - w)(1 + w + \cdots + w^{N-1})$은 무엇입니까?
:::

:::hint
(4)에서 $j \ne i$마다 $P_j$를 지나고 $P_i$를 지나지 않는 직선을 하나씩 잡으십시오. 그 식의 $N$제곱을 $P_j$에서 잘라 내면 무엇이 됩니까?
:::

:::hint
그런 식을 모두 곱한 $W_i$의 차수는 $N(r - 1)$입니다. $d$차가 되려면 몇 차의 식을 곱해야 하고, 그 차수는 (3)의 (v)의 조건을 만족합니까?
:::

:::proof
**(1)** (i) $a, b \in \mathfrak{m}^N$이고 $h \in A$라 하자. [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (i)에 의해 $\operatorname{supp}(a - b)$의 원소의 전체 차수는 $N$ 이상이고, (6)의 (v)에 의해 $\operatorname{supp}(ha)$의 원소는 $\beta + \alpha$($\beta \in \operatorname{supp} h$, $\alpha \in \operatorname{supp} a$) 꼴이므로 [[exponent-vectors|지수 벡터]]의 (4)의 (ii)에 의해 전체 차수가 $N$ 이상이다. $0 \in \mathfrak{m}^N$이므로 [[ideal|아이디얼]]의 (1)에 의해 $\mathfrak{m}^N$은 아이디얼이다. $h$를 상수로 두면 상수배에도 닫혀 있으므로 부분공간이다. $\mathfrak{m}^0 = A$와 포함 관계는 정의에서 나온다. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (1)에 의해 $a(0, 0)$은 $a$의 $\mathbf{0}$에서의 계수이다. 이것이 $0$인 것은 정확히 $\mathbf{0} \notin \operatorname{supp} a$일 때, 곧 지수 벡터의 (4)의 (i)에 의해 $a \in \mathfrak{m}$일 때이다.

(iii) $w_i \in \mathfrak{m}^N$이므로 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 오른쪽은 왼쪽에 포함된다. 거꾸로 $\alpha = (\alpha_1, \alpha_2)$이고 $|\alpha| \ge N$이라 하자. $\alpha_1$과 $N$ 가운데 크지 않은 쪽을 $i$라 하면 $0 \le i \le \alpha_1$이고 $0 \le N - i \le \alpha_2$이므로 $w_i \mid X^{\alpha_1}Y^{\alpha_2}$이다. $\mathfrak{m}^N$의 원소는 이런 단항식의 일차결합이므로 오른쪽에 속한다.

(ii) $a \in \mathfrak{m}^N$, $b \in \mathfrak{m}^L$이면 (i)에서처럼 $\operatorname{supp}(ab)$의 원소의 전체 차수는 $N + L$ 이상이다. 따라서 [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $\mathfrak{m}^N\mathfrak{m}^L \subseteq \mathfrak{m}^{N+L}$이다. 거꾸로 $|\alpha| \ge N + L$이면 (iii)의 증명에서처럼 $w_i = X^iY^{N-i}$가 $X^{\alpha_1}Y^{\alpha_2}$를 나누는 $i$가 있고, 몫은 전체 차수가 $|\alpha| - N \ge L$인 단항식이다. 그러므로 $X^{\alpha_1}Y^{\alpha_2} \in \mathfrak{m}^N\mathfrak{m}^L$이고, $\mathfrak{m}^{N+L}$의 원소는 이런 단항식의 일차결합이다.

**(2)** (i) $\mathfrak{m}^0 = A$이므로 몫환의 (4)의 (iii)에 의해 $\mathsf{U}_0$은 영환이다. $N \ge 1$이면 $1 \notin \mathfrak{m}^N$이므로 $\mathfrak{m}^N$은 진아이디얼이고, 몫환의 (4)의 (i), (ii)에 의해 $\mathsf{U}_N$은 단위원 $1 + \mathfrak{m}^N$을 갖는 가환환이다.

(ii) $a \in A$를 $|\alpha| < N$인 항의 합과 $|\alpha| \ge N$인 항의 합으로 나누면 뒤의 것은 $\mathfrak{m}^N$에 속하므로, 이 열은 $\mathsf{U}_N$을 생성한다. $i + j < N$인 단항식의 일차결합 $a$가 $\mathfrak{m}^N$에 속하면 $\operatorname{supp} a = \emptyset$이므로 여러 변수의 다항식환의 (5)의 (i)에 의해 계수가 모두 $0$이다. 따라서 일차독립이고, 이 열은 기저이다. $N = 0$이면 빈 열이고 차원은 $0$이다. $N \ge 1$이면 $(i, j)$에 $(i, j, N - 1 - i - j)$를 대응시키는 함수는 이런 쌍 전체에서 합이 $N - 1$인 $0$ 이상의 정수의 길이 $3$인 열 전체로의 전단사이므로, [[number-of-multisets|중복집합의 개수]]의 (1)에 의해 개수는 $C(N + 1, 2)$이다. [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 $2\,C(N + 1, 2) = (N + 1)\,C(N, 1) = (N + 1)N$이다.

(iii) $a(0, 0) = 0$이면 $a \in \mathfrak{m}$이고, (1)의 (ii)를 되풀이해 쓰면 $a^N \in \mathfrak{m}^N$이므로 $(a + \mathfrak{m}^N)^N = 0$이다. $N \ge 1$이면 $\mathsf{U}_N$에서 $1 \ne 0$이고 가역원의 거듭제곱은 가역원이므로 $a + \mathfrak{m}^N$은 가역원이 아니다. $c = a(0, 0) \ne 0$이라 하고 $w = 1 - c^{-1}a$라 하자. $w(0, 0) = 0$이므로 $w \in \mathfrak{m}$이고 $w^N \in \mathfrak{m}^N$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (11)의 (i)에 의해
$$
\begin{aligned}
&(1 - w)\sum_{q=0}^{N-1} w^q \\
&\quad = 1 - w^N
\end{aligned}
$$
이므로 $1 - w + \mathfrak{m}^N$은 가역원이다. $a = c(1 - w)$이고 상수 $c$는 가역원이므로 $a + \mathfrak{m}^N$도 가역원이다.

(iv) $\mathfrak{m}^L \subseteq \mathfrak{m}^N$이므로 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)이다. $c(a + \mathfrak{m}^L)$은 $ca + \mathfrak{m}^N$으로 가므로 선형사상이다.

**행렬을 대입하는 셈.** 아래에서 [[homogenization|동차화]]의 (7)을 쓴다. $H \in S$이고 $M$, $K$가 $k$ 위의 $3 \times 3$ 행렬이면 (7)의 (i)에 의해 $(H \circ M) \circ K = H \circ (MK)$이고 $H \circ I_3 = H$이며, (7)의 (iii)에 의해 $H \in S_d$이면 $H \circ M \in S_d$이다.

**(3)** (i) $P$는 어떤 직선 위에 있으므로([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (ii)) 사영변환의 (4)의 (ii)에서 나온다.

(ii) $\theta(H) = (H \circ M)(X, Y, 1)$로 쓰자. $\theta$는 동차화의 (7)의 (ii)의 환 준동형과 대입 준동형의 (8)의 (i)의 환 준동형의 합성이므로 상수를 그대로 두는 환 준동형이다. $a \in A$이면 $a$에 $X, Y \in S$를 대입한 다항식 $a(X, Y) \in S$에 대하여 $H = a(X, Y) \circ M^{-1}$이라 하자. $H \circ M = a(X, Y) \circ (M^{-1}M) = a(X, Y)$이고 여기에 $X$, $Y$, $1$을 대입하면 $a$이므로 $\theta(H) = a$이다. 그래서 $\theta$는 전사이다. $\lambda_{M,N}$은 $\theta$와 몫환의 (5)의 표준 준동형 $A \to \mathsf{U}_N$의 합성이므로 전사인 환 준동형이고, $\lambda_{M,N}(cH) = c\lambda_{M,N}(H)$($c \in k$)이므로 선형사상이다. $\theta(1) = 1$이므로 $N \ge 1$이면 $1$을 $1$로 보낸다. 마지막 문장은 $\theta(H) + \mathfrak{m}^L$이 $\theta(H) + \mathfrak{m}^N$으로 간다는 것이다.

(iii) 대입 준동형의 (8)의 (ii)에 의해 $\theta(H)$에 $(0, 0)$을 대입한 값은 $(H \circ M)(0, 0, 1) = H(Me_3)$이다. 그러므로 앞의 두 문장은 (2)의 (iii)이다. $H$가 $d$차 동차다항식이면, 점 $M[0 : 0 : 1] = [Me_3]$의 대표는 $c \ne 0$인 $c \in k$를 곱한 $cMe_3$ 전체이고([[projective-plane-over-a-field|체 위의 사영평면]]의 (1)의 (i)) 전체 차수의 (5)의 (i)에 의해 $H(cMe_3) = c^dH(Me_3)$이므로 셋째 문장이 성립한다.

(iv) $\theta : S \to A$가 전사인 환 준동형이므로 유한 개의 원소로 생성한 아이디얼의 (6)의 (ii)에 의해 $\theta(FS + GS) = fA + gA$이다. 여기에 표준 준동형 $A \to \mathsf{U}_N$을 쓰면 된다.

(v) (2)의 (ii)에 의해 $u = a + \mathfrak{m}^N$이고 $\operatorname{supp} a$의 모든 원소의 전체 차수가 $N - 1$ 이하인 $a \in A$가 있다($N = 0$이면 $a = 0$). $N - 1 \le d$이므로
$$
\begin{aligned}
h = \sum_{\alpha \in \operatorname{supp} a} &\operatorname{coef}_\alpha(a) \\
&\cdot X^{\alpha_1}Y^{\alpha_2}Z^{d-|\alpha|}
\end{aligned}
$$
는 $S_d$의 원소이고 $h(X, Y, 1) = a$이다. $H = h \circ M^{-1} \in S_d$라 하면 $H \circ M = h$이므로 $\lambda_{M,N}(H) = a + \mathfrak{m}^N = u$이다.

**(4)** $N = 0$이면 $\mathsf{U}_0$의 원소는 하나뿐이므로 $H = 0$이면 된다. $N \ge 1$이라 하고 $\lambda_i = \lambda_{M_i,N}$으로 쓰자.

$i \ne j$이면 $P_i \ne P_j$이므로 사영평면의 직선의 (7)의 (iii)에 의해 $P_j$를 지나고 $P_i$를 지나지 않는 직선 $\ell_w$($w \in k^3$, $w \ne 0$)가 있다. $L = w_1X + w_2Y + w_3Z$는 $1$차 동차다항식이고, $P_j$의 대표에서 값이 $0$이며 $P_i$의 대표에서 값이 $0$이 아니다. $i \ne j$인 쌍 $(i, j)$ 전체는 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, 이런 $L$을 쌍마다 하나씩 정한 $L_{i,j} \in S_1$이 있다. $1 \le i \le r$인 $i$마다 $W_i$를, $j$번째 항이 $j \ne i$이면 $L_{i,j}^N$이고 $j = i$이면 $1$인 길이 $r$인 열의 곱이라 하자. 전체 차수의 (2)에 의해 $W_i \in S_{N(r-1)}$이다.

(3)의 (iii)에 의해 다음이 성립한다. $j \ne i$이면 $\lambda_j(L_{i,j}^N) = \lambda_j(L_{i,j})^N = 0$이므로 $\lambda_j(W_i) = 0$이다. 또 $j \ne i$인 모든 $j$에서 $\lambda_i(L_{i,j})$가 가역원이므로 $\lambda_i(W_i)$는 가역원이다.

$d' = d - N(r - 1)$이라 하면 $d' \ge N - 1 \ge 0$이다. (3)의 (v)에 의해 $i$마다 $\lambda_i(U) = \lambda_i(W_i)^{-1}u_i$인 $U \in S_{d'}$이 있고, 유한 개의 존재를 하나의 열로 모으기의 (1)에 의해 모든 $i$에서 $\lambda_i(U_i) = \lambda_i(W_i)^{-1}u_i$인 $S_{d'}$의 원소의 열 $U_1, \dots, U_r$이 있다. $H = \sum_{i=1}^{r} U_iW_i$라 하자. $U_iW_i \in S_d$이므로 $H \in S_d$이고, $1 \le j \le r$이면
$$
\begin{aligned}
\lambda_j(H) &= \sum_{i=1}^{r} \lambda_j(U_i)\lambda_j(W_i) \\
&= \lambda_j(U_j)\lambda_j(W_j) \\
&= u_j
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$Y^2Z = X^3 + X^2Z$를 두 점에서 잘라 내기]
$H = Y^2Z - X^3 - X^2Z \in S_3$이라 합시다. 점 $[0 : 0 : 1]$에서는 $M$을 단위행렬로 잡아 $(H \circ M)(X, Y, 1) = Y^2 - X^2 - X^3$을 얻습니다. 차수가 가장 낮은 항이 이차이므로 $\mathsf{U}_1$과 $\mathsf{U}_2$에서는 $0$이고, $\mathsf{U}_3$에서는 $Y^2 - X^2 + \mathfrak{m}^3$입니다.

무한원점 $[0 : 1 : 0]$에서는 $M$을 둘째 좌표와 셋째 좌표를 맞바꾸는 행렬로 잡습니다. $H \circ M = H(X, Z, Y) = Z^2Y - X^3 - X^2Y$이므로 $Z = 1$을 대입하면 $Y - X^2Y - X^3$입니다. $\mathsf{U}_3$에서는 $Y + \mathfrak{m}^3$입니다.
:::

:::example[원소가 둘인 체에서]
$k$의 원소가 $0$과 $1$뿐이면 $\mathbb{P}^2(k)$의 점은 일곱 개입니다. $N = 1$, $r = 7$로 두면 (4)는 $d \ge 6$일 때 일곱 점에서의 값을 마음대로 정한 $d$차 동차다항식이 있다고 말합니다. 이 체에서는 점마다 대표가 하나뿐이라 값도 하나로 정해집니다. 원소가 적은 체에서도 (4)는 그대로 성립합니다. 필요한 것은 한 점을 지나고 다른 한 점을 지나지 않는 직선뿐이기 때문입니다.

$d \ge Nr - 1$은 충분한 조건이고, 점의 자리에 따라서는 더 작은 $d$로도 됩니다. 지금의 일곱 점에서는 $d = 3$이면 됩니다. $x \in k$이면 $x^2 = x$이므로 일곱 단항식 $X^3$, $Y^3$, $Z^3$, $X^2Y$, $Y^2Z$, $Z^2X$, $XYZ$의 점 $[x : y : z]$에서의 값은 차례로 $x$, $y$, $z$, $xy$, $yz$, $zx$, $xyz$입니다. $xyz$는 $[1 : 1 : 1]$에서만 $1$이고, $xy - xyz$는 $[1 : 1 : 0]$에서만 $1$이고, $x - xy - zx + xyz$는 $[1 : 0 : 0]$에서만 $1$입니다. 나머지 네 점도 문자를 바꾸면 되므로, 이들을 더해 일곱 점에서의 값을 마음대로 정할 수 있습니다. $d = 2$이면 $S_2$는 $6$차원이라 일곱 점의 값을 모두 마음대로 정할 수는 없습니다.
:::

:::counterexample[한 직선 위의 세 점에서는 $d = 1$로 모자란다]
$N = 1$이고 서로 다른 세 점 $P_1$, $P_2$, $P_3$이 한 직선 위에 있다고 합시다. $Nr - 1 = 2$입니다. $P_1$, $P_2$의 대표를 $p$, $q$라 하면 [[lines-in-the-projective-plane|사영평면의 직선]]의 (4)의 (i)에 의해 $sp + tq$ 꼴의 $P_3$의 대표가 있습니다. $H \in S_1$이면 $H(sp + tq) = sH(p) + tH(q)$이므로, $P_1$과 $P_2$에서 값이 $0$인 $H$는 $P_3$에서도 값이 $0$입니다. 따라서 $u_1 = u_2 = 0$, $u_3 = 1 + \mathfrak{m}$에 맞는 $H \in S_1$은 없습니다. $d = 2$이면 (4)에 의해 그런 $H$가 있습니다. $P_1$을 지나고 $P_3$을 지나지 않는 직선의 식과 $P_2$를 지나고 $P_3$을 지나지 않는 직선의 식을 곱하고 알맞은 상수를 곱하면 됩니다.
:::

## 확인 질문

:::check[$N = 1$일 때 (4)는 무엇을 말합니까?]
$\mathsf{U}_1$에는 상수항만 남으므로 $\lambda_{M_i,1}(H)$는 상수 $H(M_ie_3)$이 정하는 원소입니다. $M_ie_3$은 $P_i$의 대표입니다. 그래서 (4)는 $d \ge r - 1$이면 서로 다른 점 $r$개의 정해 둔 대표에서 $d$차 동차다항식의 값을 마음대로 정할 수 있다는 말입니다. 특히 $r - 1$개의 점에서 $0$이고 나머지 한 점에서 $0$이 아닌 $(r - 1)$차 동차다항식이 있습니다.
:::

:::check[$k = \mathbb{Q}$일 때 $\mathsf{U}_2$에서 $2 + 3X - Y$의 역원은 무엇입니까?]
$2 + 3X - Y = 2(1 - w)$이고 $w = -\frac{3}{2}X + \frac{1}{2}Y$입니다. $\mathsf{U}_2$에서 $w^2 = 0$이므로 $1 - w$의 역원은 $1 + w$입니다. 따라서 구하는 역원은
$$
\frac{1}{2} - \frac{3}{4}X + \frac{1}{4}Y
$$
가 정하는 원소입니다. 곱하면 상수항은 $1$이고, $X$의 계수는 $-\frac{3}{2} + \frac{3}{2} = 0$, $Y$의 계수는 $\frac{1}{2} - \frac{1}{2} = 0$입니다.
:::
