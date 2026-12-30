---
title: 그라스만 다양체는 사영 다양체이다
title_en: The Grassmannian Is a Projective Variety
aliases: [그라스만 다양체의 차원, 그라스만 다양체의 좌표조각, 그라스만 다양체의 기약성, 그라스만 다양체의 군 작용, dimension of the Grassmannian, affine charts of the Grassmannian]
kind: theorem
field: algebraic-geometry
msc: ["14M15"]
level: undergrad
summary: 대수적으로 닫힌 체 위에서 그라스만 다양체는 플뤼커 매장으로 사영공간의 닫힌집합이 되고, 그 방정식을 플뤼커 좌표의 동차다항식으로 적을 수 있다. 소행렬식 하나가 0 이 아닌 조각은 r(n − r)차원 아핀공간과 동형이다. 이 조각들을 이어 붙이면 그라스만 다양체는 기약이고 매끄러우며 차원이 r(n − r)이다.
requires: [algebraically-closed-field, grassmannian-and-pluecker-embedding, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map, segre-embedding-and-products, images-of-projective-varieties-are-closed, total-degree-and-homogeneous-polynomials, field, irreducible-topological-space, dimension-of-a-variety, smooth-point-of-a-variety, rank-of-transpose-over-a-field, irreducible-algebraic-sets, invertible-matrix-over-a-domain, matrix-product-over-a-ring, basis-over-a-field, finite-set, homeomorphism, zariski-topology, determinant-over-a-commutative-ring]
proof: full
sources:
  - ref: smirnov-grassmannians-flag-varieties
    loc: "2.1절 (p.6, 군의 작용과 차원), 2.2절 Proposition 2.6 (진술 p.7, 증명 p.8), Corollary 2.8 (p.8), Example 2.11 (p.9)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 상이 닫혀 있다는 것을, 외거듭제곱의 원소 ω 와의 쐐기곱이 정하는 선형사상의 계수에 관한 조건으로 증명하고 한 단계를 독자에게 맡긴다. 이 항목의 (1)은 좌표로 적은 방정식을 쓴다. Corollary 2.8 의 증명은 줄인 행렬의 성분을 플뤼커 좌표로 적으므로 (2)와 같은 생각이고, 기약이라는 것은 일반선형군의 상이라는 데서 얻는다. 이 항목은 조각을 이어 붙인다. (5)의 마지막 문장은 일반선형군의 작용이 추이적이라는 p.6 의 문장이다. Example 2.11 은 'Gr(2, 4)의 방정식 하나'에서 얻는 식을 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "24절, 좌표조각 (p.109–110)"
    checked: original
    note: "출처는 ℂ 위에서 줄인 행렬의 성분으로 좌표조각을 정한다. (2)의 조각이 이것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $r$, $n$이 $1 \le r \le n$인 자연수라 하자. $\operatorname{Gr}(r, n)$, 기저 행렬, $R_0 = \{1, \dots, r\}$, $\mathscr{P}_r$, $N$, $p_I(M)$, 플뤼커 매장 $\mathbf{p}$, $\operatorname{Gr}_I$와 $M_I$, 차례가 있는 첨자의 $z_\sigma$와 $I[a \to j]$는 [[grassmannian-and-pluecker-embedding|그라스만 다양체와 플뤼커 좌표]]의 것이다. $\mathbb{P}^d(k)$와 $\mathbb{P}(W)$는 [[projective-space-over-a-field|체 위의 사영공간]], 닫힌집합은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. 준사영 다양체와 정칙함수는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 동형과 아핀은 [[regular-map|정칙사상]], 곱은 [[segre-embedding-and-products|세그레 매장과 곱]], 사영 다양체는 [[images-of-projective-varieties-are-closed|사영 다양체의 상]]의 것이다.

$\mathbf{p}$는 단사이므로 $L \in \operatorname{Gr}(r, n)$을 점 $\mathbf{p}(L)$과 같은 것으로 보아 $\operatorname{Gr}(r, n) \subseteq \mathbb{P}^{N-1}(k)$로 여긴다.

**좌표로 만든 행렬.** $z \in k^N$과 $I \in \mathscr{P}_r$에 대하여, $(a, j)$ 성분이 $z_{I[a \to j]}$인 $r \times n$ 행렬을 $A_I(z)$로 쓴다. 성분은 모두 $0$이거나 $z$의 좌표의 $\pm 1$배이다. $x \in k^{r(n-r)}$의 좌표를 $a \in R_0$과 $j \in \{1, \dots, n\} - I$의 쌍으로 번호 매겨 $x_{a,j}$로 쓰고, $B_I(x)[R_0, I] = I_r$이고 $j \notin I$일 때 $(a, j)$ 성분이 $x_{a,j}$인 $r \times n$ 행렬을 $B_I(x)$로 쓴다.

다음이 성립한다.

1. (방정식) $z \in k^N - \{0\}$에 대하여 $[z] \in \operatorname{Gr}(r, n)$인 것은 정확히, 모든 $I, J \in \mathscr{P}_r$에서
   $$
   z_I\bigl(p_J(A_I(z)) - z_I^{r-1}z_J\bigr) = 0
   $$
   일 때이다. 왼쪽은 $z$의 좌표의 $r + 1$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이다. 따라서 $\operatorname{Gr}(r, n)$은 $\mathbb{P}^{N-1}(k)$의 닫힌집합이고 사영 다양체이다. 이 판정은 $k$가 아무 [[field|체]]일 때에도 성립한다.
2. (좌표조각) $I \in \mathscr{P}_r$이라 하자. $\operatorname{Gr}_I$는 $\operatorname{Gr}(r, n)$의 공집합이 아닌 열린집합이다. $x$를 $B_I(x)$의 행들이 생성하는 부분공간으로 보내는 함수
   $$
   \lambda_I : k^{r(n-r)} \to \operatorname{Gr}_I
   $$
   는 동형사상이다. 그 역함수의 $(a, j)$ 좌표는 $L = [z]$에서 $z_{I[a \to j]}/z_I$이다. 특히 $\operatorname{Gr}_I$는 아핀이다.
3. (행렬로 주는 정칙사상) $T$가 준사영 다양체라 하자.
   - (i) $m_{a,j} : T \to k$($a \in R_0$, $1 \le j \le n$)가 정칙함수이고, 모든 $t \in T$에서 $(a, j)$ 성분이 $m_{a,j}(t)$인 행렬 $m(t)$의 행들이 일차독립이라 하자. 그러면 $t$를 $m(t)$의 행들이 생성하는 부분공간으로 보내는 함수 $T \to \operatorname{Gr}(r, n)$은 정칙사상이다.
   - (ii) $\varphi : T \to \operatorname{Gr}(r, n)$이 정칙사상이면, $T$의 점마다 그 점을 품는 열린집합 $U$가 있어 $\varphi|_U$는 $U$ 위의 정칙함수들로 (i)과 같이 주어진다.
4. (기약, 차원, 매끄러움) 모든 $I, J \in \mathscr{P}_r$에서 $\operatorname{Gr}_I \cap \operatorname{Gr}_J \ne \emptyset$이다. $\operatorname{Gr}(r, n)$은 [[irreducible-topological-space|기약]]이고 그 [[dimension-of-a-variety|차원]]은 $r(n - r)$이다. 또 $\operatorname{Gr}(r, n)$은 [[smooth-point-of-a-variety|매끄럽다]].
5. ($GL_n(k)$의 작용) $GL_n(k)$를 $k^{n^2}$에서 행렬식이 $0$이 아닌 점으로 이루어진 열린집합으로 보자. $(g, L)$을 $g(L)$로 보내는 함수
   $$
   GL_n(k) \times \operatorname{Gr}(r, n) \to \operatorname{Gr}(r, n)
   $$
   은 정칙사상이다. $g \in GL_n(k)$마다, $L$을 $g(L)$로 보내는 함수는 동형사상 $\operatorname{Gr}(r, n) \to \operatorname{Gr}(r, n)$이다. $L, L' \in \operatorname{Gr}(r, n)$이면 $g(L) = L'$인 $g \in GL_n(k)$가 있다.
6. (점과 부분공간의 짝) $\{(P, L) : P \in \mathbb{P}(L)\}$은 $\mathbb{P}^{n-1}(k) \times \operatorname{Gr}(r, n)$의 닫힌집합이다.
:::

:::english
Let $k$ be an algebraically closed field and let $r$, $n$ be natural numbers with $1 \le r \le n$. The set $\operatorname{Gr}(r, n)$, basis matrices, $R_0 = \{1, \dots, r\}$, $\mathscr{P}_r$, $N$, $p_I(M)$, the Plücker embedding $\mathbf{p}$, $\operatorname{Gr}_I$ and $M_I$, and the ordered indices $z_\sigma$ and $I[a \to j]$ are as in Grassmannians and Plücker coordinates. $\mathbb{P}^d(k)$ and $\mathbb{P}(W)$ are as in projective space over a field, and closed sets are as in projective algebraic sets and the Zariski topology. Quasi-projective varieties and regular functions are as in regular functions on quasi-projective varieties, regular maps, isomorphisms and affine varieties as in regular maps, products as in the Segre embedding and products, and projective varieties as in images of projective varieties.

Since $\mathbf{p}$ is injective, we identify $L \in \operatorname{Gr}(r, n)$ with the point $\mathbf{p}(L)$ and regard $\operatorname{Gr}(r, n) \subseteq \mathbb{P}^{N-1}(k)$.

**Matrices built from coordinates.** For $z \in k^N$ and $I \in \mathscr{P}_r$, write $A_I(z)$ for the $r \times n$ matrix whose $(a, j)$ entry is $z_{I[a \to j]}$. Every entry is $0$ or $\pm 1$ times a coordinate of $z$. Index the coordinates of $x \in k^{r(n-r)}$ by pairs of $a \in R_0$ and $j \in \{1, \dots, n\} - I$, writing $x_{a,j}$, and let $B_I(x)$ be the $r \times n$ matrix with $B_I(x)[R_0, I] = I_r$ whose $(a, j)$ entry is $x_{a,j}$ for $j \notin I$.

The following hold.

1. (Equations) For $z \in k^N - \{0\}$, we have $[z] \in \operatorname{Gr}(r, n)$ exactly when, for all $I, J \in \mathscr{P}_r$,
   $$
   z_I\bigl(p_J(A_I(z)) - z_I^{r-1}z_J\bigr) = 0.
   $$
   The left side is a homogeneous polynomial of degree $r + 1$ in the coordinates of $z$. Hence $\operatorname{Gr}(r, n)$ is a closed subset of $\mathbb{P}^{N-1}(k)$ and is a projective variety. This criterion also holds when $k$ is an arbitrary field.
2. (Charts) Let $I \in \mathscr{P}_r$. $\operatorname{Gr}_I$ is a nonempty open subset of $\operatorname{Gr}(r, n)$. The map
   $$
   \lambda_I : k^{r(n-r)} \to \operatorname{Gr}_I
   $$
   sending $x$ to the subspace spanned by the rows of $B_I(x)$ is an isomorphism. The $(a, j)$ coordinate of its inverse at $L = [z]$ is $z_{I[a \to j]}/z_I$. In particular, $\operatorname{Gr}_I$ is affine.
3. (Regular maps given by matrices) Let $T$ be a quasi-projective variety.
   - (i) Let $m_{a,j} : T \to k$ ($a \in R_0$, $1 \le j \le n$) be regular functions such that for every $t \in T$ the rows of the matrix $m(t)$ with $(a, j)$ entry $m_{a,j}(t)$ are linearly independent. Then the map $T \to \operatorname{Gr}(r, n)$ sending $t$ to the subspace spanned by the rows of $m(t)$ is a regular map.
   - (ii) If $\varphi : T \to \operatorname{Gr}(r, n)$ is a regular map, then every point of $T$ has an open set $U$ containing it such that $\varphi|_U$ is given as in (i) by regular functions on $U$.
4. (Irreducibility, dimension and smoothness) $\operatorname{Gr}_I \cap \operatorname{Gr}_J \ne \emptyset$ for all $I, J \in \mathscr{P}_r$. $\operatorname{Gr}(r, n)$ is irreducible and its dimension is $r(n - r)$. Moreover, $\operatorname{Gr}(r, n)$ is smooth.
5. (Action of $GL_n(k)$) Regard $GL_n(k)$ as the open subset of $k^{n^2}$ consisting of the points with nonzero determinant. The map
   $$
   GL_n(k) \times \operatorname{Gr}(r, n) \to \operatorname{Gr}(r, n)
   $$
   sending $(g, L)$ to $g(L)$ is a regular map. For each $g \in GL_n(k)$, the map sending $L$ to $g(L)$ is an isomorphism $\operatorname{Gr}(r, n) \to \operatorname{Gr}(r, n)$. If $L, L' \in \operatorname{Gr}(r, n)$, there is $g \in GL_n(k)$ with $g(L) = L'$.
6. (Incident pairs) $\{(P, L) : P \in \mathbb{P}(L)\}$ is a closed subset of $\mathbb{P}^{n-1}(k) \times \operatorname{Gr}(r, n)$.
:::

## 직관

$4$차원 공간의 $2$차원 부분공간을 하나 고르고 조금 움직여 봅시다. 기저를 $(1, 0, a, b)$와 $(0, 1, c, d)$ 꼴로 정리해 두면, 부분공간을 움직이는 일은 네 수 $a, b, c, d$를 움직이는 일입니다. 그래서 이 근처에서 $\operatorname{Gr}(2, 4)$는 $4$차원 공간처럼 보입니다. 앞의 두 열이 일차종속인 부분공간은 이 꼴로 쓸 수 없지만, 다른 두 열을 골라 단위행렬로 만들면 됩니다. 두 열을 고르는 방법은 여섯 가지이고, 조각 여섯 개가 전체를 덮습니다.

조각마다 좌표가 있다는 것만으로는 전체가 사영공간의 닫힌집합인지 알 수 없습니다. 이것은 "어떤 점이 플뤼커 좌표인가"라는 물음입니다. 플뤼커 좌표를 알면 정리된 기저 행렬의 성분을 좌표의 비로 되찾을 수 있습니다. 그러니 아무 점 $z$가 주어져도 같은 식으로 행렬을 만들어 보고, 그 행렬의 소행렬식이 다시 $z$가 되는지 검산하면 됩니다. (1)의 식은 이 검산에서 분모를 없앤 것입니다.

차원 $r(n - r)$은 정리된 기저 행렬에서 마음대로 정할 수 있는 칸의 수입니다. $r$개의 행마다 단위행렬이 차지하지 않는 칸이 $n - r$개씩 있습니다.

## 증명

아래에서 [[grassmannian-and-pluecker-embedding|그라스만 다양체와 플뤼커 좌표]]를 "플뤼커 항목"이라 부릅니다.

:::idea
(1)은 플뤼커 좌표로 정리된 기저 행렬을 되찾는 식을 거꾸로 써서, 주어진 점에서 행렬을 만들고 그 소행렬식을 처음의 점과 비교하는 것이다. (2)와 (3)에서는 소행렬식이 성분의 다항식이고 성분이 플뤼커 좌표의 비라는 두 사실을 쓴다. 나머지는 조각에서 확인하고 이어 붙인다.
:::

:::hint
$z_I \ne 0$일 때 $A_I(z)$를 $z_I$로 나눈 행렬의 $I$열을 구해 보세요. $I[a \to j]$에서 $j \in I$이면 어떤 첨자가 되나요?
:::

:::hint
기약임을 보이려면 두 조각에 모두 드는 부분공간이 하나씩 있으면 됩니다. $I$에만 있는 번호와 $J$에만 있는 번호를 하나씩 짝지어 보세요.
:::

:::proof
**(1)** $k$가 아무 체라 하자. $z$의 좌표를 부정원으로 바꾸어도 $A_I(z)$의 성분은 $0$이거나 $1$차 동차다항식이고, 행렬식은 성분 $r$개의 곱의 합과 차이므로 $p_J(A_I(z))$는 $r$차 동차다항식이다. 따라서 왼쪽은 $r + 1$차 동차다항식이고, 그 값이 $0$인지는 $[z]$의 대표와 무관하다.

$[z] = \mathbf{p}(L)$이라 하자. $L$의 기저 행렬 $M$에서 $z_I = p_I(M)$이라 해도 된다. $z_I = 0$이면 식은 성립한다. $z_I \ne 0$이면 플뤼커 항목의 (3)의 (ii)에 의해 $A_I(z) = z_IM_I$이고, $M_I = M[R_0, I]^{-1}M$과 같은 항목의 (1)에 의해 $p_J(M_I) = z_J/z_I$이다. 그러므로
$$
p_J(A_I(z)) = z_I^{r}\,p_J(M_I) = z_I^{r-1}z_J
$$
이다.

거꾸로 모든 $I$, $J$에서 식이 성립한다고 하자. $z_I \ne 0$인 $I$를 하나 잡고 $A = z_I^{-1}A_I(z)$라 하자. $b \in R_0$이면 $A$의 $(a, u_I(b))$ 성분은, $b = a$이면 $I[a \to u_I(a)] = u_I$이므로 $z_I/z_I = 1$이고, $b \ne a$이면 $I[a \to u_I(b)]$가 단사가 아니므로 $0$이다. 곧 $A[R_0, I] = I_r$이다. $p_I(A) = 1$이므로 $A$의 행들은 일차독립이고([[rank-of-transpose-over-a-field|체 위의 전치행렬의 계수]]의 (4)), $A$는 행들이 생성하는 부분공간 $L$의 기저 행렬이다. 가정한 식에서 모든 $J$에 대하여
$$
p_J(A) = z_I^{-r}\,p_J(A_I(z)) = z_J/z_I
$$
이므로 $\mathbf{p}(L) = [z]$이다.

$\operatorname{Gr}(r, n)$은 유한 개의 동차다항식의 공통 영점이므로 닫힌집합이고, 정의에 의해 사영 다양체이다.

**(2)** $\operatorname{Gr}_I$는 $\operatorname{Gr}(r, n)$에서 $z_I \ne 0$인 점 전체이므로 열린집합이다. $B_I(0)$의 행들이 생성하는 부분공간이 $\operatorname{Gr}_I$에 속하므로 공집합이 아니다. 플뤼커 항목의 (3)의 (iii)에 의해 $\lambda_I$는 전단사이고, (ii)에 의해 역함수의 좌표는 적은 것과 같다.

$p_J(B_I(x))$는 $x$의 좌표의 다항식이고 $p_I(B_I(x)) = 1$이다. $\lambda_I(x) = [p_J(B_I(x))]_{J}$이므로 정칙사상의 (3)의 (나)와 (1)의 (ii)에 의해 $\lambda_I$는 정칙사상이다. 역함수의 좌표 $z_{I[a \to j]}/z_I$는 차수가 같은 두 동차다항식의 비이고 분모는 $\operatorname{Gr}_I$에서 $0$이 아니므로 정칙함수이다. 정칙사상의 (2)에 의해 역함수도 정칙사상이다. $r = n$이면 $k^0$과 $\operatorname{Gr}_I$는 모두 한 점이다.

**(3)** (i) $J \in \mathscr{P}_r$에서 $t$를 $p_J(m(t))$로 보내는 함수는 정칙함수의 곱의 합과 차이므로 정칙함수이다(준사영 다양체의 정칙함수의 (4)의 (i)). $m(t)$는 자기 행들이 생성하는 부분공간의 기저 행렬이므로, 플뤼커 항목의 (1)에 의해 이 함수들은 공통 영점이 없고 $t$는 $[p_J(m(t))]_J$로 옮겨진다. 정칙사상의 (3)의 (나)를 쓴다.

(ii) $t_0 \in T$라 하자. $\varphi(t_0) \in \operatorname{Gr}_I$인 $I$를 잡고 $U = \varphi^{-1}(\operatorname{Gr}_I)$라 하자. $U$는 열린집합이고, $t \in U$에서 $m(t) = B_I(\lambda_I^{-1}(\varphi(t)))$라 하면 (2)에 의해 성분은 $U$ 위의 정칙함수이다. $m(t)$의 행들은 $\varphi(t)$를 생성한다.

**(4)** $I, J \in \mathscr{P}_r$이라 하자. $I - J$와 $J - I$는 원소의 개수가 같으므로 $I \cap J$의 원소를 움직이지 않는 전단사 $\tau : I \to J$가 있고 $\tau(I - J) = J - I$이다. $k^n$의 표준기저를 $e_1, \dots, e_n$이라 하고, $i \in I - J$이면 $x_i = e_i + e_{\tau(i)}$, $i \in I \cap J$이면 $x_i = e_i$라 하자. $x_i$를 $i$의 크기순으로 행에 놓은 행렬을 $M$이라 하자. $M[R_0, I] = I_r$이므로 $p_I(M) = 1$이다. $i \in I$, $j \in J$에서 $x_i$의 $j$번째 좌표는 $j = \tau(i)$이면 $1$, 아니면 $0$이다. 그러므로 $M[R_0, J]$는 단위행렬의 행을 재배열한 것이고 $p_J(M) = \pm 1$이다. $M$의 행들이 생성하는 부분공간은 $\operatorname{Gr}_I \cap \operatorname{Gr}_J$에 속한다.

$k$는 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) $k^{r(n-r)}$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)), (2)에 의해 $\operatorname{Gr}_I$도 기약이다. $\operatorname{Gr}_I$들은 $\operatorname{Gr}(r, n)$을 덮는 열린집합이고 둘씩 만나므로 [[irreducible-topological-space|기약인 위상공간]]의 (6)에 의해 $\operatorname{Gr}(r, n)$은 기약이다. [[dimension-of-a-variety|다양체의 차원]]의 (2)와 (1)에 의해
$$
\begin{aligned}
&\dim \operatorname{Gr}(r, n) = \dim \operatorname{Gr}_I \\
&\quad = \dim k^{r(n-r)} = r(n - r)
\end{aligned}
$$
이다. $\operatorname{Gr}(r, n)$은 $k^{r(n-r)}$과 동형인 열린집합 $\operatorname{Gr}_I$들의 합집합이므로 [[smooth-point-of-a-variety|매끄러운 점]]의 (3)의 (iii)에 의해 매끄럽다.

**(5)** $T = GL_n(k) \times \operatorname{Gr}(r, n)$이라 하자. $I \in \mathscr{P}_r$마다 $T_I = GL_n(k) \times \operatorname{Gr}_I$는 $T$의 열린집합이고 $T$는 $T_I$들의 합집합이다(세그레 매장과 곱의 (2)의 (iii)). $(g, L) \in T_I$에 행렬 $M_Ig^T$를 대응시키자. 여기서 $M_I = B_I(\lambda_I^{-1}(L))$이다. 두 사영은 정칙사상이므로(세그레 매장과 곱의 (3)의 (i)) $g$의 성분과 $M_I$의 성분은 $T_I$ 위의 정칙함수이고, $M_Ig^T$의 성분도 그렇다. 플뤼커 항목의 (8)에 의해 $M_Ig^T$는 $g(L)$의 기저 행렬이다. (3)의 (i)에 의해 $T_I$에서 정칙사상이고, 정칙사상의 (1)의 (iii)에 의해 $T$에서 정칙사상이다.

$g$를 고정하자. $L$을 $(g, L)$로 보내는 함수는 정칙사상이므로(세그레 매장과 곱의 (3)의 (iii)) $L$을 $g(L)$로 보내는 함수도 정칙사상이다. $g^{-1}$이 정하는 함수가 그 역함수이므로 동형사상이다. 마지막 문장은 체 위의 사영공간의 (5)의 (iii)을 $k^n$에 쓴 것이다.

**(6)** 플뤼커 항목의 (5)에 의해 $[v] \in \mathbb{P}(L)$인 것은 정확히, $\mathscr{P}_{r+1}(\{1, \dots, n\})$의 원소 $K = \{k_1, \dots, k_{r+1}\}$($k_1 < \cdots < k_{r+1}$)마다
$$
\sum_{a=1}^{r+1} (-1)^a\,v_{k_a}\,z_{K - \{k_a\}} = 0
$$
일 때이다. 여기서 $L = [z]$이다. 왼쪽은 $v$와 $z$의 $(1, 1)$차 쌍동차다항식이므로, 세그레 매장과 곱의 (2)의 (i)에 의해 이 집합은 $\mathbb{P}^{n-1}(k) \times \mathbb{P}^{N-1}(k)$의 닫힌집합과 $\mathbb{P}^{n-1}(k) \times \operatorname{Gr}(r, n)$의 교집합이다. $r = n$이면 식이 없고 집합은 전체이다.
:::

## 예시와 반례

:::example[Gr(2, 4)의 방정식 하나]
$\{i, j\}$ 대신 $ij$로 쓰고 $I = \{1, 2\}$라 합시다. $A_I(z)$의 첫 행은 첨자 $(1, 2)$의 $1$을, 둘째 행은 $2$를 바꾼 것이므로
$$
A_I(z) = \begin{pmatrix} z_{12} & 0 & -z_{23} & -z_{24} \\ 0 & z_{12} & z_{13} & z_{14} \end{pmatrix}
$$
입니다. $J = \{3, 4\}$이면 (1)의 식은
$$
\begin{aligned}
&z_{12}\bigl(-z_{23}z_{14} + z_{24}z_{13} \\
&\qquad - z_{12}z_{34}\bigr) = 0
\end{aligned}
$$
입니다. 괄호 안은 $z_{12}z_{34} - z_{13}z_{24} + z_{14}z_{23}$의 $-1$배입니다. $J = \{1, 3\}$이면 $p_{13}(A_I(z)) = z_{12}z_{13}$이므로 식은 $0 = 0$입니다.
:::

:::example[r = 1 이면 사영공간 전체]
$r = 1$이고 $I = \{i\}$이면 $I[1 \to j]$는 값이 $j$인 첨자이므로 $A_I(z)$는 $z$를 행으로 놓은 행렬입니다. (1)의 식은 $z_i(z_j - z_j) = 0$이 되어 아무 조건도 아닙니다. (2)의 조각은 사영공간의 좌표조각이고, 차원은 $1 \cdot (n - 1) = n - 1$입니다.
:::

:::counterexample[행렬 하나로 전체에서 줄 수 없는 정칙사상]
(3)의 (ii)에서 "점마다"를 뺄 수 없습니다. $r = 1$, $n = 2$이고 $\varphi$가 $\mathbb{P}^1(k) = \operatorname{Gr}(1, 2)$의 항등함수라 합시다. $\mathbb{P}^1(k)$ 전체에서 정칙인 함수는 상수함수뿐입니다([[images-of-projective-varieties-are-closed|사영 다양체의 상]]의 (3)). 그러므로 $\mathbb{P}^1(k)$ 전체에서 정한 행렬 $m(t)$ 하나로 (i)과 같이 주는 정칙사상은 상수함수이고, $\varphi$는 이렇게 줄 수 없습니다.
:::

:::counterexample[아핀 조각으로 덮이지만 아핀이 아니다]
$1 \le r < n$이면 $\operatorname{Gr}(r, n)$은 아핀 다양체 $\operatorname{Gr}_I$들로 덮입니다. 하지만 $\operatorname{Gr}(r, n)$은 차원이 $1$ 이상이라 무한집합입니다. 사영 다양체이면서 아핀인 것은 유한집합뿐이므로([[images-of-projective-varieties-are-closed|사영 다양체의 상]]의 (4)) $\operatorname{Gr}(r, n)$은 아핀이 아닙니다.
:::

## 확인 질문

:::check[사영공간의 직선 전체는 몇 차원인가?]
$\mathbb{P}^{n-1}(k)$의 직선은 $k^n$의 $2$차원 부분공간에 대응하므로 $\operatorname{Gr}(2, n)$의 원소입니다. (4)에 의해 $2(n - 2)$차원입니다. $\mathbb{P}^2(k)$의 직선 전체는 $2$차원, $\mathbb{P}^3(k)$의 직선 전체는 $4$차원입니다.
:::

:::check[한 점을 지나는 직선 전체는 왜 닫힌집합인가?]
$P \in \mathbb{P}^{n-1}(k)$를 고정하고 $r = 2$라 합시다. (6)의 닫힌집합에서 첫째 성분이 $P$인 것만 모으면 $\{P\} \times \operatorname{Gr}(2, n)$의 닫힌집합이고, 이것을 $\operatorname{Gr}(2, n)$으로 옮기면 $P$를 지나는 직선 전체입니다. $P$의 좌표를 $v$라 하면 플뤼커 좌표의 일차식 $\sum_{a} (-1)^a v_{k_a}z_{K - \{k_a\}}$들이 그 방정식입니다.
:::
