---
title: 그라스만 다양체와 플뤼커 좌표
title_en: Grassmannians and Plücker Coordinates
aliases: [그라스만 다양체, 플뤼커 좌표, 플뤼커 매장, 플뤼커 사상, Grassmannian, Plücker coordinates, Plücker embedding]
kind: definition
field: algebraic-geometry
msc: ["14M15", "15A75", "05A30"]
level: undergrad
summary: 체 k 위의 n차원 공간에서 r차원 부분공간 전체의 집합이 그라스만 다양체이다. 부분공간의 기저를 행으로 하는 행렬의 r차 소행렬식을 모두 늘어놓으면 사영공간의 점 하나가 되고, 이 점으로 부분공간을 되찾을 수 있다. 어떤 벡터가 부분공간에 속하는지도 이 좌표의 일차식으로 판정한다. r = 1 이면 그라스만 다양체는 사영공간이다.
requires: [field, function, injective-surjective-bijective, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, invertible-matrix-over-a-domain, determinant-over-a-commutative-ring, determinant-over-a-field, determinant-product-and-transpose-over-a-commutative-ring, minors-of-a-matrix, cauchy-binet-over-a-commutative-ring, symmetric-group, sign-of-a-permutation, number-of-subsets-of-given-size, increasing-listing-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, exterior-powers-of-a-free-module, q-binomial-coefficient, number-of-subspaces-over-finite-field, projective-space-over-a-field]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "24절, Definition 24.1 (p.109), 행을 줄인 행렬과 좌표조각 (p.109–110), 플뤼커 사상과 Remark 24.3 (p.110), Remark 24.4 (p.110–111)"
    checked: original
    note: "출처는 ℂ 위에서 k차원 부분공간 전체를 Gr(k, V) 로 쓰고 k 가 0 이나 dim V 인 경우도 넣는다. 이 항목은 아무 체 위에서 차원을 r 로 쓰고 r ≥ 1 만 다룬다. 출처는 플뤼커 사상을 외거듭제곱으로 정하고 그 좌표가 소행렬식임을 덧붙이며, 이 항목은 소행렬식으로 정하고 외거듭제곱과의 관계를 (7)에 둔다. (4)의 증명은 줄인 행렬의 성분을 소행렬식으로 되찾는 출처의 방법이다. (5)는 v 와 부분공간의 외거듭제곱의 쐐기곱이 0 이라는 출처의 조건을 소행렬식으로 쓴 것이다."
  - ref: smirnov-grassmannians-flag-varieties
    loc: "2.1절, Definition 2.1, Example 2.2 (p.6), Exercise 2.4 (p.7), 2.2절의 플뤼커 사상과 Exercise 2.5 (p.7), Corollary 2.8 의 증명 (p.8)"
    checked: original
    note: "출처는 ℂ 위에서 정하고, 플뤼커 사상이 단사라는 것과 유한체 위의 부분공간의 개수를 연습문제로 둔다. (3)의 성분의 식은 Corollary 2.8 의 증명에 나온다. Example 2.2 는 (6)의 (i)이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $r$, $n$이 $1 \le r \le n$인 자연수라 하자. 부분공간과 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]], $\mathbb{P}^d(k)$와 $\mathbb{P}(W)$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. 원소가 $r$개인 부분집합 전체 $\mathscr{P}_r(\{1, \dots, n\})$을 $\mathscr{P}_r$로 줄여 쓰고, $I \in \mathscr{P}_r$의 [[increasing-listing-of-finite-set|크기순 나열]] $u_I$와 부분행렬 $A[I, J]$, $A[\sigma, \tau]$는 [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네 공식]]과 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이다. $R_0 = \{1, \dots, r\}$이라 하자. $S_r$은 $R_0$ 위의 [[symmetric-group|대칭군]]이고, [[sign-of-a-permutation|치환의 부호]] $\operatorname{sgn}$의 값 $1$, $-1$은 $k$의 원소로 읽는다.

**그라스만 다양체.** $k^n$의 $r$차원 부분공간 전체의 집합을 $\operatorname{Gr}(r, n)$으로 쓰고 **그라스만 다양체**(Grassmannian)라 한다. $L \in \operatorname{Gr}(r, n)$일 때, 행들이 $L$의 기저인 행렬 $M \in M_{r \times n}(k)$를 $L$의 **기저 행렬**이라 한다. 행들이 일차독립인 $M \in M_{r \times n}(k)$는 모두 행들이 생성하는 부분공간의 기저 행렬이다.

**플뤼커 좌표.** $M \in M_{r \times n}(k)$와 $I \in \mathscr{P}_r$에 대하여
$$
p_I(M) = \det M[R_0, I]
$$
라 하자. $N = |\mathscr{P}_r|$이라 하고 전단사 $\{1, \dots, N\} \to \mathscr{P}_r$을 하나 정해, $k^N$의 원소와 $\mathbb{P}^{N-1}(k)$의 점의 좌표를 $\mathscr{P}_r$의 원소로 번호 매긴다. $N$은 [[number-of-subsets-of-given-size|이항계수]] $C(n, r)$이다. $r = 1$일 때는 $i$번째 번호가 $\{i\}$가 되게 한다. $L \in \operatorname{Gr}(r, n)$과 그 기저 행렬 $M$에 대하여, 좌표가 $p_I(M)$인 점
$$
\mathbf{p}(L) = [p_I(M)]_{I \in \mathscr{P}_r} \in \mathbb{P}^{N-1}(k)
$$
을 $L$의 **플뤼커 좌표**(Plücker coordinates)라 한다. (1)에 의해 이것은 $M$과 무관하다. 함수 $\mathbf{p} : \operatorname{Gr}(r, n) \to \mathbb{P}^{N-1}(k)$를 **플뤼커 매장**(Plücker embedding)이라 한다.

**차례가 있는 첨자.** $z \in k^N$이고 $\sigma : R_0 \to \{1, \dots, n\}$이 함수라 하자. $\sigma$가 단사이고 치역이 $I$이면 $\sigma = u_I \circ \sigma'$인 $\sigma' \in S_r$이 하나 있고, 이때 $z_\sigma = \operatorname{sgn} \sigma' \cdot z_I$로 쓴다. $\sigma$가 단사가 아니면 $z_\sigma = 0$으로 쓴다. $I \in \mathscr{P}_r$, $a \in R_0$, $j \in \{1, \dots, n\}$에 대하여, $u_I$의 $a$에서의 값만 $j$로 바꾼 함수를 $I[a \to j] : R_0 \to \{1, \dots, n\}$로 쓴다.

다음이 성립한다. $L \in \operatorname{Gr}(r, n)$이고 $M$은 $L$의 기저 행렬이며, $p = (p_I(M))_{I \in \mathscr{P}_r} \in k^N$이다.

1. (기저를 바꾸기) $p_I(M) \ne 0$인 $I$가 있다. $M' \in M_{r \times n}(k)$가 $L$의 기저 행렬인 것은 정확히 $M' = CM$인 $C \in GL_r(k)$가 있을 때이다. 이때 모든 $I$에서 $p_I(M') = \det C \cdot p_I(M)$이다.
2. (첨자의 부호) 모든 함수 $\sigma : R_0 \to \{1, \dots, n\}$에서 $p_\sigma = \det M[i_r, \sigma]$이다. 여기서 $i_r$은 $R_0$의 항등함수이다. $z \in k^N$이고 $\pi \in S_r$이면 $z_{\sigma \circ \pi} = \operatorname{sgn} \pi \cdot z_\sigma$이다.
3. ($p_I \ne 0$인 조각) $I \in \mathscr{P}_r$이라 하자. $p_I(M) \ne 0$인지는 $M$과 무관하다. $\operatorname{Gr}_I = \{L \in \operatorname{Gr}(r, n) : p_I(M) \ne 0\}$이라 하면 $\operatorname{Gr}(r, n)$은 $\operatorname{Gr}_I$들의 합집합이다.
   - (i) $L \in \operatorname{Gr}_I$이면, $L$의 기저 행렬 가운데 $M_I[R_0, I] = I_r$인 것이 정확히 하나 있다. $M_I = M[R_0, I]^{-1}M$이다.
   - (ii) 모든 $a \in R_0$, $j \in \{1, \dots, n\}$에서 $M_I$의 $(a, j)$ 성분은
     $$
     p_{I[a \to j]}\,/\,p_I
     $$
     이다. $j \in I$이면 이 값은 $j = u_I(a)$일 때 $1$, 아니면 $0$이다. $j \notin I$이면, $u_I(a)$와 $j$ 사이에 있는 $I$의 원소의 개수를 $c$, $J = (I - \{u_I(a)\}) \cup \{j\}$라 할 때 $(-1)^c\,p_J / p_I$이다.
   - (iii) $L$을 $M_I$로 보내는 함수는 $\operatorname{Gr}_I$에서 $\{A \in M_{r \times n}(k) : A[R_0, I] = I_r\}$로 가는 전단사이다. 번호가 $I$에 속하지 않는 $n - r$개의 열의 성분은 마음대로 정할 수 있으므로, $\operatorname{Gr}_I$의 원소는 $k$의 원소 $r(n - r)$개로 정해진다.
4. (단사) $\mathbf{p} : \operatorname{Gr}(r, n) \to \mathbb{P}^{N-1}(k)$는 단사이다.
5. (부분공간에 속할 조건) $v \in k^n$이라 하자. $v \in L$인 것은 정확히, $k_1 < \cdots < k_{r+1}$인 모든 $K = \{k_1, \dots, k_{r+1}\} \in \mathscr{P}_{r+1}(\{1, \dots, n\})$에서
   $$
   \sum_{a=1}^{r+1} (-1)^a\,v_{k_a}\,p_{K - \{k_a\}} = 0
   $$
   일 때이다. $r = n$이면 이런 $K$가 없고 $L = k^n$이다.
6. (사영공간과의 비교)
   - (i) $r = 1$이면 $N = n$이고, $v \in k^n - \{0\}$에서 $\mathbf{p}(\operatorname{span}_k(v)) = [v]$이다. 곧 $\mathbf{p} : \operatorname{Gr}(1, n) \to \mathbb{P}^{n-1}(k)$는 전단사이고, 그 역함수는 [[projective-space-over-a-field|체 위의 사영공간]]의 (2)의 전단사이다.
   - (ii) $L$을 $\mathbb{P}(L)$로 보내는 함수는 $\operatorname{Gr}(r, n)$에서 $\mathbb{P}^{n-1}(k)$의 $r - 1$차원 사영 부분공간 전체의 집합으로 가는 전단사이다.
7. (외거듭제곱) $x_1, \dots, x_r$이 $M$의 행이고 $e_1, \dots, e_n$이 $k^n$의 표준기저이면, [[exterior-powers-of-a-free-module|외거듭제곱]] $\bigwedge^r k^n$에서
   $$
   x_1 \wedge \cdots \wedge x_r = \sum_{I \in \mathscr{P}_r} p_I(M)\,e_I
   $$
   이다.
8. (선형사상으로 옮기기) $g \in GL_n(k)$이면 $g(L) = \{gv : v \in L\} \in \operatorname{Gr}(r, n)$이고 $Mg^T$는 $g(L)$의 기저 행렬이다. 모든 $J \in \mathscr{P}_r$에서
   $$
   \begin{aligned}
   &p_J(Mg^T) \\
   &\ = \sum_{I \in \mathscr{P}_r} \det g[J, I]\; p_I(M)
   \end{aligned}
   $$
   이다.
9. (소멸공간과 개수) 모든 $v \in L$에서 $u_1v_1 + \cdots + u_nv_n = 0$인 $u \in k^n$ 전체의 집합을 $L^\circ$라 하자.
   - (i) $r < n$이면 $L$을 $L^\circ$로 보내는 함수는 $\operatorname{Gr}(r, n)$에서 $\operatorname{Gr}(n - r, n)$으로 가는 전단사이고, $(L^\circ)^\circ = L$이다.
   - (ii) $k$의 원소가 $q$개이면 $\operatorname{Gr}(r, n)$의 원소의 개수는 [[q-binomial-coefficient|q-이항계수]] $\genfrac{[}{]}{0pt}{}{n}{r}$의 $q$에서의 값이다.
:::

:::english
Let $k$ be a field and let $r$, $n$ be natural numbers with $1 \le r \le n$. Subspaces and linear independence are as in span and independence over a field, dimension is as in dimension over a field, and $\mathbb{P}^d(k)$ and $\mathbb{P}(W)$ are as in projective space over a field. The set $\mathscr{P}_r(\{1, \dots, n\})$ of all subsets with $r$ elements is abbreviated $\mathscr{P}_r$, and the increasing listing $u_I$ of $I \in \mathscr{P}_r$ and the submatrices $A[I, J]$, $A[\sigma, \tau]$ are as in the Cauchy–Binet formula over a commutative ring and minors and ideals of minors. Let $R_0 = \{1, \dots, r\}$. $S_r$ is the symmetric group on $R_0$, and the values $1$, $-1$ of the sign $\operatorname{sgn}$ of a permutation are read as elements of $k$.

**Grassmannians.** The set of all $r$-dimensional subspaces of $k^n$ is written $\operatorname{Gr}(r, n)$ and is called a **Grassmannian**. For $L \in \operatorname{Gr}(r, n)$, a matrix $M \in M_{r \times n}(k)$ whose rows form a basis of $L$ is called a **basis matrix** of $L$. Every $M \in M_{r \times n}(k)$ with linearly independent rows is a basis matrix of the subspace spanned by its rows.

**Plücker coordinates.** For $M \in M_{r \times n}(k)$ and $I \in \mathscr{P}_r$ let
$$
p_I(M) = \det M[R_0, I].
$$
Let $N = |\mathscr{P}_r|$, fix a bijection $\{1, \dots, N\} \to \mathscr{P}_r$, and index the coordinates of elements of $k^N$ and of points of $\mathbb{P}^{N-1}(k)$ by the elements of $\mathscr{P}_r$. The number $N$ is the binomial coefficient $C(n, r)$. For $r = 1$ the $i$-th index is taken to be $\{i\}$. For $L \in \operatorname{Gr}(r, n)$ and a basis matrix $M$ of it, the point with coordinates $p_I(M)$,
$$
\mathbf{p}(L) = [p_I(M)]_{I \in \mathscr{P}_r} \in \mathbb{P}^{N-1}(k),
$$
is called the **Plücker coordinates** of $L$. By (1) it does not depend on $M$. The map $\mathbf{p} : \operatorname{Gr}(r, n) \to \mathbb{P}^{N-1}(k)$ is called the **Plücker embedding**.

**Ordered indices.** Let $z \in k^N$ and let $\sigma : R_0 \to \{1, \dots, n\}$ be a function. If $\sigma$ is injective with range $I$, there is exactly one $\sigma' \in S_r$ with $\sigma = u_I \circ \sigma'$, and we write $z_\sigma = \operatorname{sgn} \sigma' \cdot z_I$. If $\sigma$ is not injective, we write $z_\sigma = 0$. For $I \in \mathscr{P}_r$, $a \in R_0$ and $j \in \{1, \dots, n\}$, the function obtained from $u_I$ by changing only its value at $a$ to $j$ is written $I[a \to j] : R_0 \to \{1, \dots, n\}$.

The following hold. Here $L \in \operatorname{Gr}(r, n)$, $M$ is a basis matrix of $L$, and $p = (p_I(M))_{I \in \mathscr{P}_r} \in k^N$.

1. (Change of basis) There is $I$ with $p_I(M) \ne 0$. A matrix $M' \in M_{r \times n}(k)$ is a basis matrix of $L$ exactly when $M' = CM$ for some $C \in GL_r(k)$. In that case $p_I(M') = \det C \cdot p_I(M)$ for all $I$.
2. (Signs of indices) For every function $\sigma : R_0 \to \{1, \dots, n\}$ we have $p_\sigma = \det M[i_r, \sigma]$. Here $i_r$ is the identity function of $R_0$. If $z \in k^N$ and $\pi \in S_r$, then $z_{\sigma \circ \pi} = \operatorname{sgn} \pi \cdot z_\sigma$.
3. (The part where $p_I \ne 0$) Let $I \in \mathscr{P}_r$. Whether $p_I(M) \ne 0$ does not depend on $M$. If $\operatorname{Gr}_I = \{L \in \operatorname{Gr}(r, n) : p_I(M) \ne 0\}$, then $\operatorname{Gr}(r, n)$ is the union of the $\operatorname{Gr}_I$.
   - (i) If $L \in \operatorname{Gr}_I$, there is exactly one basis matrix $M_I$ of $L$ with $M_I[R_0, I] = I_r$. It is $M_I = M[R_0, I]^{-1}M$.
   - (ii) For all $a \in R_0$ and $j \in \{1, \dots, n\}$ the $(a, j)$ entry of $M_I$ is
     $$
     p_{I[a \to j]}\,/\,p_I.
     $$
     If $j \in I$, this value is $1$ when $j = u_I(a)$ and $0$ otherwise. If $j \notin I$, let $c$ be the number of elements of $I$ lying between $u_I(a)$ and $j$ and let $J = (I - \{u_I(a)\}) \cup \{j\}$; then it is $(-1)^c\,p_J / p_I$.
   - (iii) The map sending $L$ to $M_I$ is a bijection from $\operatorname{Gr}_I$ to $\{A \in M_{r \times n}(k) : A[R_0, I] = I_r\}$. The entries of the $n - r$ columns whose indices are not in $I$ can be chosen freely, so an element of $\operatorname{Gr}_I$ is determined by $r(n - r)$ elements of $k$.
4. (Injectivity) $\mathbf{p} : \operatorname{Gr}(r, n) \to \mathbb{P}^{N-1}(k)$ is injective.
5. (Membership in the subspace) Let $v \in k^n$. Then $v \in L$ exactly when, for all $K = \{k_1, \dots, k_{r+1}\} \in \mathscr{P}_{r+1}(\{1, \dots, n\})$ with $k_1 < \cdots < k_{r+1}$,
   $$
   \sum_{a=1}^{r+1} (-1)^a\,v_{k_a}\,p_{K - \{k_a\}} = 0.
   $$
   If $r = n$, there is no such $K$ and $L = k^n$.
6. (Comparison with projective space)
   - (i) If $r = 1$, then $N = n$ and $\mathbf{p}(\operatorname{span}_k(v)) = [v]$ for $v \in k^n - \{0\}$. That is, $\mathbf{p} : \operatorname{Gr}(1, n) \to \mathbb{P}^{n-1}(k)$ is a bijection, and its inverse is the bijection of (2) of projective space over a field.
   - (ii) The map sending $L$ to $\mathbb{P}(L)$ is a bijection from $\operatorname{Gr}(r, n)$ to the set of all $(r - 1)$-dimensional projective linear subspaces of $\mathbb{P}^{n-1}(k)$.
7. (Exterior powers) If $x_1, \dots, x_r$ are the rows of $M$ and $e_1, \dots, e_n$ is the standard basis of $k^n$, then in the exterior power $\bigwedge^r k^n$
   $$
   x_1 \wedge \cdots \wedge x_r = \sum_{I \in \mathscr{P}_r} p_I(M)\,e_I.
   $$
8. (Moving by a linear map) If $g \in GL_n(k)$, then $g(L) = \{gv : v \in L\} \in \operatorname{Gr}(r, n)$ and $Mg^T$ is a basis matrix of $g(L)$. For all $J \in \mathscr{P}_r$
   $$
   \begin{aligned}
   &p_J(Mg^T) \\
   &\ = \sum_{I \in \mathscr{P}_r} \det g[J, I]\; p_I(M).
   \end{aligned}
   $$
9. (Annihilators and counting) Let $L^\circ$ be the set of all $u \in k^n$ with $u_1v_1 + \cdots + u_nv_n = 0$ for all $v \in L$.
   - (i) If $r < n$, the map sending $L$ to $L^\circ$ is a bijection from $\operatorname{Gr}(r, n)$ to $\operatorname{Gr}(n - r, n)$, and $(L^\circ)^\circ = L$.
   - (ii) If $k$ has $q$ elements, the number of elements of $\operatorname{Gr}(r, n)$ is the value at $q$ of the $q$-binomial coefficient $\genfrac{[}{]}{0pt}{}{n}{r}$.
:::

## 직관

원점을 지나는 직선은 그 위의 벡터 하나로 나타냅니다. 벡터를 상수배로 바꾸어도 직선은 같으므로, 직선 전체는 사영공간의 점 전체입니다. 그러면 원점을 지나는 평면은 무엇으로 나타낼까요? 벡터 두 개를 고르면 되지만, 같은 평면을 만드는 두 벡터의 쌍은 아주 많습니다. 기저를 바꾸어도 상수배만 달라지는 양이 있으면 좋겠습니다.

소행렬식이 그런 양입니다. 두 벡터를 행으로 하는 행렬에서 열 두 개를 골라 행렬식을 구하면, 기저를 바꿀 때 모든 값이 똑같이 $\det C$배가 됩니다. 그래서 이 값들의 비는 평면만으로 정해집니다. 실수 위에서 기하로 말하면, 두 벡터가 만드는 평행사변형을 여러 좌표평면에 비춘 그림자의 부호 있는 넓이를 모두 적은 것입니다.

이 비를 알면 평면을 되찾을 수 있습니다. $0$이 아닌 소행렬식 하나를 골라 그 자리의 열들이 단위행렬이 되도록 기저를 바꿉니다. 그러면 나머지 칸의 값은 소행렬식 두 개의 비입니다. 이때 열을 바꿔 끼우면서 생기는 부호를 다루기 쉽도록 차례가 있는 첨자를 씁니다. 첨자의 자리를 맞바꾸면 부호가 바뀐다고 약속하면, 부호를 따로 적지 않아도 됩니다.

## 증명

아래에서 [[rank-of-transpose-over-a-field|체 위의 전치행렬의 계수]]를 "계수 항목", [[cauchy-binet-over-a-commutative-ring|가환환 위의 코시–비네 공식]]을 "코시–비네 항목"이라 부릅니다.

:::proof
**(1)** $M$의 행들은 일차독립이므로 계수 항목의 (4)의 (가), (마)에 의해 어떤 $I$에서 $M[R_0, I]$가 가역이고, [[determinant-over-a-field|체 위의 행렬식]]의 (4)에 의해 $p_I(M) \ne 0$이다.

$C \in GL_r(k)$이면 계수 항목의 (5)의 (ii)에 의해 $CM$의 행들이 생성하는 부분공간은 $L$이다. 길이 $r$인 이 열은 $r$차원 공간 $L$을 생성하므로 [[basis-extension-over-a-field|체 위의 기저의 확장]]의 (3)에 의해 $L$의 기저이다. 거꾸로 $M'$이 $L$의 기저 행렬이라 하자. $M'$의 행은 $M$의 행의 일차결합이고, 그 계수를 행으로 모은 $C \in M_{r \times r}(k)$에서 $M' = CM$이다. 같은 까닭으로 $M = C'M'$인 $C' \in M_{r \times r}(k)$가 있다. $M = C'CM$이고 $M$의 행들이 일차독립이므로 $C'C = I_r$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $C$는 가역이다.

$(CM)[R_0, I] = C\,M[R_0, I]$이므로 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)에 의해 $p_I(CM) = \det C \cdot p_I(M)$이다. $\det C \ne 0$이므로 $\mathbf{p}(L)$은 $M$과 무관하다.

**(2)** 첫 등식은 코시–비네 항목의 (1)에서 $A = M$으로 두고 행을 고르는 함수를 $i_r$로 둔 것이다. $\sigma$가 단사이고 $\sigma = u_I \circ \sigma'$이면 $\sigma \circ \pi = u_I \circ (\sigma' \circ \pi)$이고 $\operatorname{sgn}(\sigma' \circ \pi) = \operatorname{sgn} \sigma' \cdot \operatorname{sgn} \pi$이므로 둘째 등식이 성립한다. $\sigma$가 단사가 아니면 $\sigma \circ \pi$도 단사가 아니므로 양변이 $0$이다.

**(3)** $p_I(M) \ne 0$인지가 $M$과 무관하다는 것과 합집합에 관한 말은 (1)에서 나온다.

(i) $B = M[R_0, I]$라 하자. $L \in \operatorname{Gr}_I$이면 $B$는 가역이고, (1)에 의해 $B^{-1}M$은 $L$의 기저 행렬이며 $(B^{-1}M)[R_0, I] = B^{-1}B = I_r$이다. $CM$도 이 조건을 만족하는 기저 행렬이면 $CB = I_r$이므로 $C = B^{-1}$이다.

(ii) $M_I$의 $(a, j)$ 성분을 $m_{a,j}$라 하고 $\sigma = I[a \to j]$라 하자. $M_I[R_0, I] = I_r$이므로, $M_I[i_r, \sigma]$는 $I_r$의 $a$번째 열을 $M_I$의 $j$번째 열로 바꾼 행렬이다. 그 $a$번째 행은 $a$번째 성분이 $m_{a,j}$이고 나머지가 $0$이다. $r \ge 2$이면 이 행에 관하여 전개하자(가환환 위의 행렬식의 곱과 전치의 (7)). $a$번째 행과 열을 지운 소행렬은 $I_{r-1}$이므로
$$
\det M_I[i_r, \sigma] = m_{a,j}
$$
이다. $r = 1$이면 바로 성립한다. $M_I = B^{-1}M$이므로 왼쪽은 $(\det B)^{-1}\det M[i_r, \sigma]$이고, $\det B = p_I$와 (2)에 의해 $p_{I[a \to j]}/p_I$이다.

$j \in I$이면 $m_{a,j}$는 $I_r$의 성분이므로 적은 값과 같다. $j \notin I$라 하자. $\sigma$는 단사이고 치역이 $J$이다. $u_I(a)$와 $j$ 사이에 있는 $I$의 원소 $c$개의 자리로 $j$를 하나씩 옮기면 $\sigma$의 값이 크기순이 된다. 이웃한 두 자리를 맞바꾸는 일을 $c$번 하므로 (2)에 의해 $p_\sigma = (-1)^c\,p_J$이다.

(iii) (i)에 의해 함수가 정해진다. $M_I$의 행들이 $L$을 생성하므로 단사이다. $A[R_0, I] = I_r$인 $A$는 $p_I(A) = 1$이므로 계수 항목의 (4)에 의해 행들이 일차독립이고, 행들이 생성하는 부분공간 $L$에 대하여 $L \in \operatorname{Gr}_I$이고 $M_I = A$이다. 따라서 전사이다.

**(4)** $\mathbf{p}(L) = \mathbf{p}(L')$이고 $M'$이 $L'$의 기저 행렬이라 하자. [[projective-space-over-a-field|체 위의 사영공간]]의 (1)의 (i)에 의해 모든 $I$에서 $p_I(M') = c\,p_I(M)$인 $c \ne 0$이 있다. $p_I(M) \ne 0$인 $I$를 잡으면 $L$과 $L'$은 모두 $\operatorname{Gr}_I$에 속한다. 모든 $\sigma$에서 $p_\sigma(M') = c\,p_\sigma(M)$이므로 (3)의 (ii)에 의해 $L$과 $L'$의 $M_I$는 성분이 모두 같다. (3)의 (iii)에 의해 $L = L'$이다.

**(5)** $r = n$이면 [[basis-extension-over-a-field|체 위의 기저의 확장]]의 (5)에 의해 $L = k^n$이다. $r < n$이라 하자. 첫 행이 $v$이고 그 아래가 $M$인 행렬을 $M^+ \in M_{(r+1) \times n}(k)$라 하자. $M$의 행들은 일차독립이므로, $v \in L$인 것은 정확히 $M^+$의 행들이 일차종속일 때이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i). 일차독립인지는 열의 차례와 무관하다). 계수 항목의 (4)와 체 위의 행렬식의 (4)에 의해 이것은 $M^+$의 $r + 1$차 소행렬식이 모두 $0$이라는 것과 같다. $K = \{k_1, \dots, k_{r+1}\}$로 열을 고른 소행렬식을 첫 행에 관하여 전개하면, 첫 행과 $a$번째 열을 지운 소행렬이 $M[R_0, K - \{k_a\}]$이므로
$$
\sum_{a=1}^{r+1} (-1)^{1+a}\,v_{k_a}\,p_{K - \{k_a\}}
$$
이다. 이것은 진술의 식의 $-1$배이다.

**(6)** (i) $r = 1$이면 $v$를 행으로 하는 행렬이 $\operatorname{span}_k(v)$의 기저 행렬이고 $p_{\{i\}} = v_i$이다. 체 위의 사영공간의 (2)는 $[v]$를 $\operatorname{span}_k(v)$로 보내는 전단사이다. (ii) 사영 부분공간의 정의와 체 위의 사영공간의 (4)의 (i)에서 나온다.

**(7)** [[exterior-powers-of-a-free-module|자유 가군의 외거듭제곱]]의 (2)를 표준기저에 쓴 것이다.

**(8)** $M$의 행이 $x_1, \dots, x_r$이면 $Mg^T$의 행은 $gx_1, \dots, gx_r$이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)의 (iv)). $v$를 $gv$로 보내는 함수는 $k^n$의 동형사상이므로 이 행들은 일차독립이고 $g(L)$을 생성한다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2), (3)). 코시–비네 항목의 (3)에 의해
$$
\begin{aligned}
&p_J(Mg^T) \\
&\ = \sum_{I \in \mathscr{P}_r} \det M[R_0, I]\, \det g^T[I, J]
\end{aligned}
$$
이고, $g^T[I, J]$는 $g[J, I]$의 전치이므로 행렬식이 같다.

**(9)** (i) $u \in L^\circ$인 것은 정확히 $u$가 $M$의 모든 행 $x$에서 $u_1x_1 + \cdots + u_nx_n = 0$을 만족할 때, 곧 $Mu = 0$일 때이다. 계수 항목의 (4)에 의해 $\operatorname{rank} M = r$이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $\dim_k L^\circ = n - r$이다. $1 \le n - r \le n - 1$이므로 $L^\circ \in \operatorname{Gr}(n - r, n)$이고, $(L^\circ)^\circ$의 차원은 $r$이다. 정의에서 $L \subseteq (L^\circ)^\circ$이므로 체 위의 기저의 확장의 (5)에 의해 둘은 같다. 그러므로 $\operatorname{Gr}(n - r, n)$에서 같은 방법으로 정한 함수가 역함수이다.

(ii) [[number-of-subspaces-over-finite-field|유한체 위의 부분공간의 개수]]의 (2)이다.
:::

## 예시와 반례

:::example[4차원 공간의 평면 하나]
$r = 2$, $n = 4$이고 $L$이 $(1, 0, 2, 3)$과 $(0, 1, 4, 5)$로 생성된다고 합시다. $\{i, j\}$ 대신 $ij$로 쓰면
$$
\begin{aligned}
&p_{12} = 1,\quad p_{13} = 4,\quad p_{14} = 5, \\
&p_{23} = -2,\quad p_{24} = -3, \\
&p_{34} = 2 \cdot 5 - 3 \cdot 4 = -2
\end{aligned}
$$
입니다. $I = \{1, 2\}$로 성분을 되찾아 봅시다. $(1, 3)$ 성분은 $1$을 $3$으로 바꾼 첨자의 값 $p_{32} = -p_{23} = 2$이고, $(2, 3)$ 성분은 $p_{13} = 4$입니다. 처음의 행렬과 맞습니다.
:::

:::example[두 원소로 된 체 위의 4차원 공간]
$k$의 원소가 $2$개이면 $\operatorname{Gr}(2, 4)$의 원소는 $1 + 2 + 2 \cdot 4 + 8 + 16 = 35$개입니다. 한편 $\mathbb{P}^5(k)$의 점은 $63$개입니다. 따라서 $\mathbf{p}$는 단사이지만 전사가 아닙니다.
:::

:::counterexample[플뤼커 좌표가 될 수 없는 점]
$r = 2$, $n = 4$이고 $z_{12} = z_{34} = 1$이며 나머지 좌표가 $0$인 $[z] \in \mathbb{P}^5(k)$를 봅시다. $[z] = \mathbf{p}(L)$이라면 $p_{12} \ne 0$이므로 (3)의 (ii)로 $M_I$($I = \{1, 2\}$)의 셋째 열과 넷째 열을 구할 수 있습니다. 이 성분은 $z_{13}, z_{14}, z_{23}, z_{24}$의 $\pm 1$배이므로 모두 $0$입니다. 그러면 $p_{34} = 0$이어야 하므로 모순입니다. 어느 체에서나 이 점은 $\mathbf{p}$의 상에 없습니다.
:::

:::counterexample[플뤼커 좌표를 k^N 의 원소로 보면 정해지지 않는다]
$L = k^2$, $r = n = 2$라 합시다. $C \in GL_2(k)$는 모두 $L$의 기저 행렬이고 $p_{12}(C) = \det C$는 $0$이 아닌 모든 값을 가집니다. $L$로 정해지는 것은 소행렬식의 값이 아니라 그 비입니다. $N = 1$이므로 $\operatorname{Gr}(2, 2)$와 $\mathbb{P}^0(k)$는 모두 한 점입니다.
:::

## 확인 질문

:::check[r = n − 1 이면 (5)의 조건은 몇 개의 식인가?]
$K = \{1, \dots, n\}$ 하나뿐이므로 식은 하나입니다. $v$에 관한 일차식 하나가 $0$이라는 조건이고, 이것은 초평면 $L$의 방정식입니다. 그 계수는 부호를 붙인 플뤼커 좌표입니다. (9)의 (i)의 $L^\circ$는 이 계수로 된 벡터가 생성하는 $1$차원 부분공간입니다.
:::

:::check[기저의 두 벡터를 맞바꾸면 플뤼커 좌표는 달라지나?]
소행렬식은 모두 $-1$배가 됩니다. (1)에서 $C$가 두 행을 맞바꾸는 행렬이고 $\det C = -1$이기 때문입니다. 모든 좌표가 똑같이 $-1$배가 되므로 사영공간의 점 $\mathbf{p}(L)$은 같습니다.
:::
