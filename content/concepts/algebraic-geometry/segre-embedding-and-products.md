---
title: 세그레 매장과 곱
title_en: The Segre Embedding and Products
aliases: [세그레 매장, 세그레 다양체, 준사영 다양체의 곱, 쌍동차다항식, 정칙사상의 그래프, Segre embedding, Segre variety, product of quasi-projective varieties, bihomogeneous polynomial, graph of a regular map]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14N05"]
level: undergrad
summary: 두 사영공간의 점의 쌍을 좌표끼리 곱한 열로 보내면 두 사영공간의 곱이 더 큰 사영공간의 닫힌집합이 된다. 이 구조로 준사영 다양체의 곱을 정한다. 닫힌집합은 두 벌의 변수에 각각 동차인 다항식의 공통 영점이고, 곱으로 가는 정칙사상은 두 정칙사상의 짝이다. 아핀인 조각에서는 대수적 집합의 곱과 같다. 점의 집합은 보통의 곱집합이지만 위상은 대개 곱위상과 다르다. 대각선과 정칙사상의 그래프는 닫혀 있다.
requires: [function, cartesian-product, injective-surjective-bijective, finite-set, field, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, substitution-in-several-variables, algebraic-set, interior-and-closure, homeomorphism, subspace-topology, product-topology, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space, product-of-algebraic-sets, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Example 1.10, Remark 1.11 (p.4), Example 1.12 (p.5). 1.2절, Example 1.28 (p.9–10)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고 좌표의 번호는 0 부터이다. Example 1.10 은 ℙⁿ × ℙᵐ 이 랭크가 1 이하인 행렬의 집합과 동형이라는 것과, z_{ij} ≠ 0 인 곳에서 역을 행과 열로 적는 식을 증명 없이 적는다. (1)의 두 사실이 여기에 있다. Example 1.12 는 ℙ³ 의 이차곡면 z₀z₃ − z₁z₂ = 0 이 ℙ¹ × ℙ¹ 과 동형이라는 예이고 (7)의 첫 문장에 해당한다. 출처는 곱의 구조를 세그레 매장으로 준다고 Remark 1.11 에 적는다. Example 1.28 은 ℙ² × ℙ¹ 에서 x₀y₁ − x₁y₀ = 0 이 정하는 집합을 한 점의 부풀리기로 적고 (1.3), (1.4)에서 두 좌표조각의 식을 준다. '직선과 평면을 짝지은 닫힌집합'은 그 가운데 아핀평면 위의 부분이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절의 예의 목록 (p.13), 7절, (7.3)과 그 뒤 (p.28–29)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. p.13 은 x₀x₃ − x₁x₂ = 0 이 ℂℙ¹ × ℂℙ¹ 과 동형이라고 적고, (7.3)은 (1, 1)차 쌍동차다항식 넷으로 그 사상을 준다. p.29 는 이차곡면의 두 직선족을 말하고 일반적인 ℂℙᵐ × ℂℙⁿ 의 매장을 Segre embedding 이라 부른다. (7)이 이 이차곡면을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n, m \ge 0$이라 하자. $\mathbb{P}^n(k)$와 좌표조각 $u_i : k^n \to U_i$는 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. 준사영 다양체는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 동형과 아핀은 [[regular-map|정칙사상]]의 것이다.

**세그레 매장.** $N = (n+1)(m+1) - 1$이라 하고, $k^{N+1}$의 좌표를 $1 \le i \le n+1$, $1 \le j \le m+1$인 쌍 $(i, j)$로 번호를 붙여 $z_{ij}$로 쓴다. 쌍의 순서는 $z_{11}, z_{12}, \dots, z_{1,m+1}, z_{21}, \dots$로 정한다. $([x], [y])$를, $(i, j)$ 좌표가 $x_iy_j$인 점으로 보내는 함수
$$
\sigma : \mathbb{P}^n(k) \times \mathbb{P}^m(k) \to \mathbb{P}^N(k)
$$
를 **세그레 매장**(Segre embedding)이라 한다. 대표와 무관하다는 것은 (1)에서 보인다.

**곱.** $X \subseteq \mathbb{P}^n(k)$와 $Y \subseteq \mathbb{P}^m(k)$가 준사영 다양체일 때, 곱집합 $X \times Y$를 $\sigma(X \times Y) \subseteq \mathbb{P}^N(k)$와 같은 것으로 보아 준사영 다양체로 삼는다((1), (2)). 곧 $X \times Y$의 닫힌집합, 정칙함수, $X \times Y$에서 나가거나 그리로 들어오는 정칙사상은 모두 $\sigma$로 옮긴 것이다. $X$나 $Y$가 $k^n$이나 $k^m$의 준사영 다양체이면 $u_{n+1}(X)$나 $u_{m+1}(Y)$로 본다.

**쌍동차다항식.** $F \in k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_{m+1}]$의 단항식 가운데 계수가 $0$이 아닌 것이 모두 $X_1, \dots, X_{n+1}$에 대하여 $d$차, $Y_1, \dots, Y_{m+1}$에 대하여 $e$차일 때 $F$를 $(d, e)$차 **쌍동차다항식**(bihomogeneous polynomial)이라 한다. 이때 $F(cx, c'y) = c^d{c'}^eF(x, y)$이므로 $F(x, y) = 0$인지는 $([x], [y])$로 정해진다.

다음이 성립한다. $X$, $Y$, $T$는 준사영 다양체이다.

1. (상) $\sigma$는 대표와 무관하게 정해지고 단사이다. 그 상은 모든 $i, i', j, j'$에서 $z_{ij}z_{i'j'} = z_{ij'}z_{i'j}$인 점 $[z]$ 전체의 집합이고, $\mathbb{P}^N(k)$의 닫힌집합이다. $[z] = \sigma([x], [y])$이고 $z_{ij} \ne 0$이면
   $$
   \begin{aligned}
   [x] &= [z_{1j} : \cdots : z_{n+1,j}], \\
   [y] &= [z_{i1} : \cdots : z_{i,m+1}]
   \end{aligned}
   $$
   이다.
2. (닫힌집합)
   - (i) $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$의 닫힌집합은 정확히 유한 개의 쌍동차다항식의 공통 영점이다.
   - (ii) $\mathbb{P}^n(k) \times k^m$의 닫힌집합은 정확히, $k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_m]$의 원소로서 $X_1, \dots, X_{n+1}$에 대하여 동차인(차수는 다항식마다 달라도 된다) 유한 개의 다항식의 공통 영점이다.
   - (iii) $\sigma(X \times Y)$는 준사영 다양체이다. $X$와 $Y$가 사영공간의 닫힌집합이면 $\sigma(X \times Y)$도 닫힌집합이다. $A$와 $B$가 $X$와 $Y$의 열린집합이면 $A \times B$는 $X \times Y$의 열린집합이고, 닫힌집합이면 $A \times B$도 닫힌집합이다.
3. (사영과 짝)
   - (i) 사영 $X \times Y \to X$와 $X \times Y \to Y$는 정칙사상이다. $\varphi : T \to X$와 $\psi : T \to Y$가 함수일 때, $t$를 $(\varphi(t), \psi(t))$로 보내는 함수 $T \to X \times Y$가 정칙사상인 것은 정확히 $\varphi$와 $\psi$가 모두 정칙사상일 때이다.
   - (ii) $\varphi : X \to X_1$과 $\psi : Y \to Y_1$이 준사영 다양체의 정칙사상이면 $(x, y)$를 $(\varphi(x), \psi(y))$로 보내는 $\varphi \times \psi : X \times Y \to X_1 \times Y_1$은 정칙사상이고, $\varphi$와 $\psi$가 동형사상이면 $\varphi \times \psi$도 동형사상이다. $(x, y)$를 $(y, x)$로 보내는 함수 $X \times Y \to Y \times X$와, $((x, y), t)$를 $(x, (y, t))$로 보내는 함수 $(X \times Y) \times T \to X \times (Y \times T)$는 동형사상이다.
   - (iii) $x \in X$이면 $y$를 $(x, y)$로 보내는 함수는 $Y$에서 $X \times Y$의 닫힌집합 $\{x\} \times Y$로의 동형사상이다. $y \in Y$이면 $X \cong X \times \{y\}$도 같다.
4. (아핀 조각) $1 \le i \le n+1$, $1 \le j \le m+1$이면 $(a, b)$를 $(u_i(a), u_j(b))$로 보내는 함수는 $k^{n+m}$에서 $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$의 열린집합 $U_i \times U_j$로의 동형사상이다. $A \subseteq k^n$과 $B \subseteq k^m$이 준사영 다양체이면, $A \times B$를 $k^{n+m}$의 부분집합으로 보아 얻는 준사영 다양체와 곱으로 얻는 준사영 다양체 사이의 항등함수는 동형사상이다. 특히 공집합이 아닌 두 대수적 집합의 곱은 [[product-of-algebraic-sets|대수적 집합의 곱]]의 것과 같고, $X$와 $Y$가 아핀이면 $X \times Y$도 아핀이다.
5. (기약) $X \times Y$가 [[irreducible-topological-space|기약]]인 것은 정확히 $X$와 $Y$가 모두 기약일 때이다.
6. (대각선과 그래프)
   - (i) $\Delta_X = \{(x, x) : x \in X\}$는 $X \times X$의 닫힌집합이다.
   - (ii) $\varphi : X \to T$와 $\psi : Y \to T$가 정칙사상이면 $\{(x, y) \in X \times Y : \varphi(x) = \psi(y)\}$는 $X \times Y$의 닫힌집합이다. 특히 그래프 $\Gamma_\varphi = \{(x, \varphi(x)) : x \in X\}$는 $X \times T$의 닫힌집합이고, $x$를 $(x, \varphi(x))$로 보내는 함수 $X \to \Gamma_\varphi$는 동형사상이다.
   - (iii) $U$와 $U'$이 $X$의 아핀 열린집합이면 $U \cap U'$도 아핀이다.
7. (두 사영직선의 곱) $n = m = 1$이라 하고 $\mathbb{P}^3(k)$의 좌표를 $x_1 = z_{11}$, $x_2 = z_{12}$, $x_3 = z_{21}$, $x_4 = z_{22}$로 쓰자. $\sigma$는 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$에서 $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3)$으로의 동형사상이다. $p, q \in \mathbb{P}^1(k)$이면 $L_p = \sigma(\{p\} \times \mathbb{P}^1(k))$와 $M_q = \sigma(\mathbb{P}^1(k) \times \{q\})$는 $\mathbb{P}^3(k)$의 직선이다. $p \ne p'$이면 $L_p \cap L_{p'} = \emptyset$, $q \ne q'$이면 $M_q \cap M_{q'} = \emptyset$이고, $L_p \cap M_q$는 언제나 한 점 $\sigma(p, q)$이다.
8. (곱위상과의 비교) $X \times Y$의 [[product-topology|곱위상]]에서 열린집합은 준사영 다양체 $X \times Y$에서도 열린집합이다. 사영 $X \times Y \to X$와 $X \times Y \to Y$는 [[homeomorphism|열린 사상]]이다. $X$가 무한집합이면 준사영 다양체 $X \times X$의 위상은 곱위상과 다르다.
:::

:::english
Let $k$ be an algebraically closed field and $n, m \ge 0$. $\mathbb{P}^n(k)$ and the charts $u_i : k^n \to U_i$ are those of projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ is that of projective algebraic sets. Quasi-projective varieties are those of regular functions on quasi-projective varieties; regular maps, isomorphisms and affine varieties are those of regular maps.

**The Segre embedding.** Let $N = (n+1)(m+1) - 1$, and index the coordinates of $k^{N+1}$ by pairs $(i, j)$ with $1 \le i \le n+1$, $1 \le j \le m+1$, writing them $z_{ij}$. The order of the pairs is $z_{11}, z_{12}, \dots, z_{1,m+1}, z_{21}, \dots$. The function
$$
\sigma : \mathbb{P}^n(k) \times \mathbb{P}^m(k) \to \mathbb{P}^N(k)
$$
sending $([x], [y])$ to the point whose $(i, j)$ coordinate is $x_iy_j$ is called the **Segre embedding**. That it does not depend on representatives is shown in (1).

**Products.** If $X \subseteq \mathbb{P}^n(k)$ and $Y \subseteq \mathbb{P}^m(k)$ are quasi-projective varieties, we identify the product set $X \times Y$ with $\sigma(X \times Y) \subseteq \mathbb{P}^N(k)$ and so make it a quasi-projective variety (by (1) and (2)). That is, closed subsets of $X \times Y$, regular functions on it, and regular maps from or to $X \times Y$ are all those transported by $\sigma$. If $X$ or $Y$ is a quasi-projective variety in $k^n$ or $k^m$, it is viewed as $u_{n+1}(X)$ or $u_{m+1}(Y)$.

**Bihomogeneous polynomials.** If all monomials with nonzero coefficient in $F \in k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_{m+1}]$ have degree $d$ in $X_1, \dots, X_{n+1}$ and degree $e$ in $Y_1, \dots, Y_{m+1}$, then $F$ is called a **bihomogeneous polynomial** of degree $(d, e)$. Then $F(cx, c'y) = c^d{c'}^eF(x, y)$, so whether $F(x, y) = 0$ is determined by $([x], [y])$.

The following hold. $X$, $Y$ and $T$ are quasi-projective varieties.

1. (The image) $\sigma$ is well defined and injective. Its image is the set of all points $[z]$ with $z_{ij}z_{i'j'} = z_{ij'}z_{i'j}$ for all $i, i', j, j'$, and it is a closed subset of $\mathbb{P}^N(k)$. If $[z] = \sigma([x], [y])$ and $z_{ij} \ne 0$, then
   $$
   \begin{aligned}
   [x] &= [z_{1j} : \cdots : z_{n+1,j}], \\
   [y] &= [z_{i1} : \cdots : z_{i,m+1}].
   \end{aligned}
   $$
2. (Closed subsets)
   - (i) The closed subsets of $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$ are exactly the sets of common zeros of finitely many bihomogeneous polynomials.
   - (ii) The closed subsets of $\mathbb{P}^n(k) \times k^m$ are exactly the sets of common zeros of finitely many elements of $k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_m]$ that are homogeneous in $X_1, \dots, X_{n+1}$ (the degree may vary with the polynomial).
   - (iii) $\sigma(X \times Y)$ is a quasi-projective variety. If $X$ and $Y$ are closed subsets of projective space, then so is $\sigma(X \times Y)$. If $A$ and $B$ are open subsets of $X$ and $Y$, then $A \times B$ is an open subset of $X \times Y$; if they are closed subsets, then $A \times B$ is closed too.
3. (Projections and pairs)
   - (i) The projections $X \times Y \to X$ and $X \times Y \to Y$ are regular maps. If $\varphi : T \to X$ and $\psi : T \to Y$ are functions, then the function $T \to X \times Y$ sending $t$ to $(\varphi(t), \psi(t))$ is a regular map if and only if $\varphi$ and $\psi$ are both regular maps.
   - (ii) If $\varphi : X \to X_1$ and $\psi : Y \to Y_1$ are regular maps of quasi-projective varieties, then $\varphi \times \psi : X \times Y \to X_1 \times Y_1$, sending $(x, y)$ to $(\varphi(x), \psi(y))$, is a regular map; if $\varphi$ and $\psi$ are isomorphisms, so is $\varphi \times \psi$. The function $X \times Y \to Y \times X$ sending $(x, y)$ to $(y, x)$ and the function $(X \times Y) \times T \to X \times (Y \times T)$ sending $((x, y), t)$ to $(x, (y, t))$ are isomorphisms.
   - (iii) If $x \in X$, then the function sending $y$ to $(x, y)$ is an isomorphism from $Y$ to the closed subset $\{x\} \times Y$ of $X \times Y$. If $y \in Y$, then likewise $X \cong X \times \{y\}$.
4. (Affine pieces) If $1 \le i \le n+1$ and $1 \le j \le m+1$, then the function sending $(a, b)$ to $(u_i(a), u_j(b))$ is an isomorphism from $k^{n+m}$ to the open subset $U_i \times U_j$ of $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$. If $A \subseteq k^n$ and $B \subseteq k^m$ are quasi-projective varieties, then the identity function between the quasi-projective variety obtained by viewing $A \times B$ as a subset of $k^{n+m}$ and the one obtained as a product is an isomorphism. In particular the product of two nonempty algebraic sets is that of products of algebraic sets, and if $X$ and $Y$ are affine, then so is $X \times Y$.
5. (Irreducibility) $X \times Y$ is irreducible if and only if $X$ and $Y$ are both irreducible.
6. (Diagonals and graphs)
   - (i) $\Delta_X = \{(x, x) : x \in X\}$ is a closed subset of $X \times X$.
   - (ii) If $\varphi : X \to T$ and $\psi : Y \to T$ are regular maps, then $\{(x, y) \in X \times Y : \varphi(x) = \psi(y)\}$ is a closed subset of $X \times Y$. In particular the graph $\Gamma_\varphi = \{(x, \varphi(x)) : x \in X\}$ is a closed subset of $X \times T$, and the function $X \to \Gamma_\varphi$ sending $x$ to $(x, \varphi(x))$ is an isomorphism.
   - (iii) If $U$ and $U'$ are affine open subsets of $X$, then $U \cap U'$ is affine too.
7. (The product of two projective lines) Let $n = m = 1$ and write the coordinates of $\mathbb{P}^3(k)$ as $x_1 = z_{11}$, $x_2 = z_{12}$, $x_3 = z_{21}$, $x_4 = z_{22}$. Then $\sigma$ is an isomorphism from $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$ to $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3)$. If $p, q \in \mathbb{P}^1(k)$, then $L_p = \sigma(\{p\} \times \mathbb{P}^1(k))$ and $M_q = \sigma(\mathbb{P}^1(k) \times \{q\})$ are lines in $\mathbb{P}^3(k)$. If $p \ne p'$ then $L_p \cap L_{p'} = \emptyset$, if $q \ne q'$ then $M_q \cap M_{q'} = \emptyset$, and $L_p \cap M_q$ is always the single point $\sigma(p, q)$.
8. (Comparison with the product topology) A subset of $X \times Y$ open in the product topology is also open in the quasi-projective variety $X \times Y$. The projections $X \times Y \to X$ and $X \times Y \to Y$ are open maps. If $X$ is an infinite set, then the topology of the quasi-projective variety $X \times X$ differs from the product topology.
:::

## 직관

두 사영공간의 점을 하나씩 골라 나란히 적으면 좌표가 두 벌입니다. 두 벌을 이어 적은 것은 사영공간의 점이 되지 못합니다. 앞의 벌과 뒤의 벌에 서로 다른 수를 곱해도 같은 쌍이기 때문입니다. 대신 좌표를 하나씩 뽑아 곱한 것을 모두 적으면, 앞의 벌에 $c$, 뒤의 벌에 $c'$을 곱할 때 전체에 $cc'$이 곱해집니다. 이제 하나의 사영점입니다.

곱한 것을 $x_iy_j$의 표로 적으면 열끼리도 행끼리도 비례합니다. 랭크가 $1$인 행렬입니다. 거꾸로 이런 표에서 $0$이 아닌 칸을 하나 찾으면 그 열이 $[x]$이고 그 행이 $[y]$입니다. 그래서 쌍을 표에서 되찾을 수 있습니다.

좌표를 고른 방식에 기댄 정의처럼 보이지만 그렇지 않습니다. (3)은 곱으로 가는 정칙사상이 두 정칙사상의 짝과 같다고 말하고, 이 성질을 갖는 구조는 하나뿐입니다. 같은 집합에 그런 구조가 둘 있으면 항등함수가 양쪽으로 정칙사상이 되기 때문입니다. (4)는 어느 좌표조각 둘을 골라도 거기서는 $k^{n+m}$으로 보인다는 것입니다.

점의 집합은 보통의 곱집합입니다. 그러나 위상은 두 위상으로 만든 곱위상보다 촘촘할 수 있습니다. 두 벌의 변수를 섞은 다항식 $x_1y_2 - x_2y_1$의 영점은 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$의 대각선인데, 열린집합의 직사각형으로는 대각선 밖의 점을 대각선에서 떼어 놓을 수 없습니다.

## 증명

:::idea
(1)은 랭크가 $1$인 행렬에서 열과 행을 되찾는 계산이다. (2)는 두 차수가 다른 쌍동차다항식의 차수를, 모두 $0$은 아닌 좌표의 거듭제곱을 곱해 맞춘다. 나머지는 이 둘과 정칙사상을 동차다항식의 열로 적는 방법에서 나온다. (5)는 한 점을 고정한 줄이 기약이라는 것을 쓴다.
:::

:::hint
(1) $z_{ij}z_{i'j'} = z_{ij'}z_{i'j}$가 모두 성립하고 $z_{11} \ne 0$이라 합시다. $x$를 첫째 열, $y$를 첫째 행으로 놓으면 $x_iy_j$는 $z_{ij}$의 몇 배인가요?
:::

:::hint
(2) $F$가 $(2, 1)$차 쌍동차다항식이면 $F$의 영점은 $Y_1F, \dots, Y_{m+1}F$의 공통 영점과 같습니다. 왜 그런가요? $(2, 2)$차 쌍동차다항식은 $X_iY_j$들의 다항식으로 어떻게 적을 수 있나요?
:::

:::hint
(5) $X \times Y$가 두 닫힌집합 $Z_1$, $Z_2$의 합집합이고 $Y$가 기약이라 합시다. $\{x\} \times Y$는 어느 쪽에 들어가나요? $\{x\} \times Y \subseteq Z_1$인 $x$ 전체의 집합은 왜 닫혀 있나요?
:::

:::proof
**1의 증명.** $x \ne 0$, $y \ne 0$이면 $x_iy_j \ne 0$인 $i, j$가 있고, $x$를 $cx$, $y$를 $c'y$로 바꾸면 모든 $x_iy_j$에 $cc'$이 곱해진다. 따라서 $\sigma$는 대표와 무관하게 정해진다. $z_{ij} = cx_iy_j$($c \ne 0$)이면 $z_{ij}z_{i'j'} = z_{ij'}z_{i'j}$이다. 이때 $z_{ij} \ne 0$이면 $z$의 $j$열은 $cy_jx$이고 $i$행은 $cx_iy$이며 $cy_j$와 $cx_i$는 $0$이 아니므로, 진술의 두 식이 성립한다. 따라서 $\sigma$는 단사이다.

거꾸로 $z \ne 0$이 관계식을 모두 만족하고 $z_{i'j'} \ne 0$이라 하자. $x_i = z_{ij'}$, $y_j = z_{i'j}$로 두면 $x_{i'} = y_{j'} = z_{i'j'} \ne 0$이고
$$
x_iy_j = z_{ij'}z_{i'j} = z_{i'j'}z_{ij}
$$
이므로 $\sigma([x], [y]) = [z]$이다. 관계식은 동차다항식의 방정식이므로 상은 닫혀 있다.

**2의 증명.** (i) $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$의 닫힌집합은 $\mathbb{P}^N(k)$의 닫힌집합의 $\sigma$에 의한 역상이고, $\mathbb{P}^N(k)$의 닫힌집합은 유한 개의 동차다항식의 공통 영점이다(사영 대수적 집합과 자리스키 위상의 (1)의 (ii), (2)). $d$차 동차다항식 $H$의 $z_{ij}$에 $X_iY_j$를 대입하면 $(d, d)$차 쌍동차다항식 $F$가 되고, $H(\sigma([x], [y])) = 0$인 것은 정확히 $F(x, y) = 0$일 때이다. 따라서 닫힌집합은 유한 개의 쌍동차다항식의 공통 영점이다.

거꾸로 $F$가 $(d, e)$차 쌍동차다항식이라 하자. $d > e$이면, $y$의 좌표가 모두 $0$은 아니므로 $F(x, y) = 0$인 것은 정확히 모든 $j$에서 $y_j^{d-e}F(x, y) = 0$일 때이다. $d < e$이면 $x_i^{e-d}$을 곱한다. 이렇게 하여 $F$의 영점은 두 차수가 같은 유한 개의 쌍동차다항식의 공통 영점이다. $(d, d)$차 쌍동차다항식의 단항식은 $X_{i_1} \cdots X_{i_d}Y_{j_1} \cdots Y_{j_d}$ 꼴이고 이것은 $X_{i_1}Y_{j_1}, \dots, X_{i_d}Y_{j_d}$의 곱이다. 따라서 $(d, d)$차 쌍동차다항식은 어떤 $d$차 동차다항식의 $z_{ij}$에 $X_iY_j$를 대입한 것이고, 그 영점은 닫힌집합이다. 유한 개의 닫힌집합의 교집합은 닫혀 있다.

(iii) $\mathbb{P}^n(k)$의 닫힌집합 $C$를 정하는 동차다항식은 $(d, 0)$차 쌍동차다항식이므로 $C \times \mathbb{P}^m(k)$는 닫혀 있다. 여집합을 보면 $G$가 $\mathbb{P}^n(k)$의 열린집합일 때 $G \times \mathbb{P}^m(k)$는 열려 있다. 둘째 인자에서도 같다. $X = C \cap G$, $Y = C' \cap G'$이고 $C$, $C'$이 닫힌집합, $G$, $G'$이 열린집합이면
$$
\begin{aligned}
X \times Y = {}&(C \times C') \cap (G \times \mathbb{P}^m(k)) \\
&\cap (\mathbb{P}^n(k) \times G')
\end{aligned}
$$
이고 $C \times C' = (C \times \mathbb{P}^m(k)) \cap (\mathbb{P}^n(k) \times C')$은 닫혀 있다. $\sigma$의 상이 닫혀 있으므로 $\sigma(C \times C')$은 $\mathbb{P}^N(k)$에서 닫혀 있고, $\sigma(X \times Y)$는 그 열린 부분집합이므로 준사영 다양체이다(준사영 다양체의 정칙함수의 (1)의 (i)). $A = X \cap G_1$, $B = Y \cap G_1'$이면 $A \times B$는 $X \times Y$와 열린집합 $G_1 \times \mathbb{P}^m(k)$, $\mathbb{P}^n(k) \times G_1'$의 교집합이고, 닫힌집합일 때도 같다.

(ii) $k^m$은 $U_{m+1} \subseteq \mathbb{P}^m(k)$로 본다. $\mathbb{P}^n(k) \times U_{m+1}$의 닫힌집합은 쌍동차다항식 $F_1, \dots, F_s$의 공통 영점과의 교집합이고, $Y_{m+1}$에 $1$을 대입하면 $X_1, \dots, X_{n+1}$에 대하여 동차인 다항식이 된다. 거꾸로 $f \in k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_m]$이 $X_1, \dots, X_{n+1}$에 대하여 $d$차 동차라 하자. $f$의 단항식의 $Y_1, \dots, Y_m$에 대한 차수가 모두 $e$ 이하이면, 그 차수가 $l$인 단항식마다 $Y_{m+1}^{e-l}$을 곱해 $(d, e)$차 쌍동차다항식 $F$를 얻고 $F(x, (b, 1)) = f(x, b)$이다. 따라서 $f$의 영점은 닫혀 있다.

**3의 증명.** (i) $X = \mathbb{P}^n(k)$, $Y = \mathbb{P}^m(k)$이면, $z_{ij} \ne 0$인 열린집합에서 첫째 사영은 (1)에 의해 $[z]$를 $[z_{1j} : \cdots : z_{n+1,j}]$로 보내므로 정칙사상의 (3)에 의해 정칙사상이다. 둘째 사영도 같다. 일반의 경우는 이것을 제한한 것이다(정칙사상의 (1)의 (ii)). 따라서 $T \to X \times Y$가 정칙사상이면 사영과의 합성 $\varphi$, $\psi$도 정칙사상이다. 거꾸로 $\varphi$와 $\psi$가 정칙사상이고 $t \in T$이면, $t$를 품는 열린집합 $W$와 차수가 $d$로 같은 동차다항식 $F_1, \dots, F_{n+1}$, 차수가 $e$로 같은 동차다항식 $G_1, \dots, G_{m+1}$이 있어 $W$에서 $\varphi = [F_1 : \cdots : F_{n+1}]$, $\psi = [G_1 : \cdots : G_{m+1}]$이다. $W$에서 $t$를 $\sigma(\varphi(t), \psi(t))$로 보내는 함수는 $F_iG_j$를 좌표로 갖고, 이들은 $d + e$차 동차다항식이며 $W$에 공통 영점이 없다. 따라서 정칙사상의 (3)에 의해 정칙사상이다.

(ii) $\varphi \times \psi$를 두 사영과 합성한 것은 사영과 $\varphi$, $\psi$의 합성이므로 (i)에 의해 $\varphi \times \psi$는 정칙사상이다. $\varphi$와 $\psi$가 동형사상이면 $\varphi^{-1} \times \psi^{-1}$이 역이다. 나머지 두 함수와 그 역함수도 사영들의 합성과 짝이므로 정칙사상이다.

(iii) $\{x\}$는 $X$에서 닫혀 있으므로 $\{x\} \times Y$는 (2)의 (iii)에 의해 닫혀 있다. 주어진 함수는 상수함수와 항등함수의 짝이므로 정칙사상이고, 역함수는 둘째 사영의 제한이다. $X \times \{y\}$도 같다.

**4의 증명.** $a$, $b$의 $i$째, $j$째 자리에 $1$을 끼운 열을 $\hat{a}$, $\hat{b}$라 하자. $k^{n+m}$에서 $(a, b)$를 $\sigma([\hat{a}], [\hat{b}])$로 보내는 함수의 좌표는 다항식 $\hat{a}_l\hat{b}_{l'}$이고 $(i, j)$ 좌표가 $1$이므로, 정칙사상의 (3)에 의해 정칙사상이다. $U_i \times U_j$에서는 $z_{ij} \ne 0$이고, 역함수는 $l \ne i$인 $\frac{z_{lj}}{z_{ij}}$과 $l' \ne j$인 $\frac{z_{il'}}{z_{ij}}$을 차례로 늘어놓은 것이다. 이들은 정칙함수이므로 역함수는 정칙사상의 (2)에 의해 정칙사상이다. $i = n + 1$, $j = m + 1$로 두고 $A \times B$로 제한하면 둘째 문장이 나온다. $A$와 $B$가 대수적 집합이면 $A \times B$는 $k^{n+m}$의 대수적 집합이다(대수적 집합의 곱의 (1), 공집합이면 분명하다). $X$와 $Y$가 아핀이면 대수적 집합 $V$, $W$와 동형이고, (3)의 (ii)에 의해 $X \times Y \cong V \times W$이다.

**5의 증명.** $X \times Y$가 기약이면 공집합이 아니므로 $X$와 $Y$는 사영의 상이고, 따라서 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5)). 거꾸로 $X$와 $Y$가 기약이고 $X \times Y = Z_1 \cup Z_2$, $Z_1$과 $Z_2$가 닫힌집합이라 하자. $l = 1, 2$에 대하여 $X_l = \{x \in X : \{x\} \times Y \subseteq Z_l\}$이라 하자. $y \in Y$이면 $\{x \in X : (x, y) \in Z_l\}$은 $x$를 $(x, y)$로 보내는 정칙사상에 의한 $Z_l$의 역상이므로 닫혀 있고, $X_l$은 모든 $y \in Y$에 대한 이런 집합의 교집합이므로 닫혀 있다. $x \in X$이면 $\{x\} \times Y$는 (3)의 (iii)에 의해 $Y$와 동형이므로 기약이고 $Z_1$이나 $Z_2$에 포함된다(기약인 위상공간의 (2)). 따라서 $X = X_1 \cup X_2$이고, $X$가 기약이므로 $X = X_1$이거나 $X = X_2$이다. 그러면 $X \times Y = Z_1$이거나 $X \times Y = Z_2$이다. $X \times Y \ne \emptyset$이므로 $X \times Y$는 기약이다.

**6의 증명.** (i) $X \subseteq \mathbb{P}^n(k)$라 하자. $[x] = [y]$인 것은 정확히 모든 $i, j$에서 $x_iy_j - x_jy_i = 0$일 때이다(체 위의 사영공간의 (1)의 (ii)). 이것은 $(1, 1)$차 쌍동차다항식의 방정식이므로 $\Delta_{\mathbb{P}^n(k)}$는 (2)의 (i)에 의해 닫혀 있고, $\Delta_X$는 그것과 $X \times X$의 교집합이다.

(ii) 주어진 집합은 정칙사상 $\varphi \times \psi : X \times Y \to T \times T$에 의한 $\Delta_T$의 역상이다. $Y = T$이고 $\psi$가 항등함수이면 $\Gamma_\varphi$이다. $x$를 $(x, \varphi(x))$로 보내는 함수는 (3)의 (i)에 의해 정칙사상이고 역함수는 첫째 사영의 제한이다.

(iii) $U \times U'$은 (4)에 의해 아핀이고, $(U \times U') \cap \Delta_X$는 그 닫힌집합이므로 아핀이다(정칙사상의 (5)의 (ii)). $x$를 $(x, x)$로 보내는 함수는 $U \cap U'$에서 이 집합으로의 동형사상이다. 역함수가 사영의 제한이기 때문이다.

**7의 증명.** $n = m = 1$이면 (1)의 관계식 가운데 뻔하지 않은 것은 $z_{11}z_{22} = z_{12}z_{21}$ 하나이므로 상은 $Q$이다. $p = [p_1 : p_2]$이면
$$
\begin{aligned}
L_p = \{&[p_1y_1 : p_1y_2 : p_2y_1 : p_2y_2] : \\
&(y_1, y_2) \in k^2 - \{0\}\}
\end{aligned}
$$
이고, 이것은 일차독립인 두 벡터 $(p_1, 0, p_2, 0)$, $(0, p_1, 0, p_2)$가 생성하는 부분공간 $W$의 $\mathbb{P}(W)$이다. $q = [q_1 : q_2]$이면 $M_q$는 $(q_1, q_2, 0, 0)$과 $(0, 0, q_1, q_2)$가 생성하는 부분공간의 것이다. $\sigma$는 단사이므로 나머지는 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$에서 $\{p\} \times \mathbb{P}^1(k)$와 $\mathbb{P}^1(k) \times \{q\}$의 교집합을 구한 것이다.

**8의 증명.** 곱위상의 열린집합은 $A \times B$($A$, $B$는 열린집합)의 합집합이므로([[product-topology|곱위상]]의 (3)) (2)의 (iii)에 의해 열려 있다. $G$가 $X \times Y$의 열린집합이면 둘째 사영에 의한 상은 모든 $x \in X$에 대한 $\{y \in Y : (x, y) \in G\}$의 합집합이고, 이 집합은 (3)의 (iii)의 정칙사상에 의한 $G$의 역상이므로 열려 있다. 첫째 사영도 같다.

$X$가 무한집합이라 하자. $X$의 기약 성분은 유한 개이고 그 합집합이 $X$이므로(준사영 다양체의 정칙함수의 (1)의 (iii)) 무한집합인 기약 성분 $C$가 있다. 서로 다른 $p, q \in C$를 잡자. $(X \times X) - \Delta_X$는 (6)의 (i)에 의해 열려 있고 $(p, q)$를 원소로 갖는다. 이것이 곱위상에서도 열려 있다면 $p \in A$, $q \in B$이고 $(A \times B) \cap \Delta_X = \emptyset$인 열린집합 $A$, $B$가 있고(곱위상의 (3)), $A \cap B = \emptyset$이다. $A$와 $B$는 기약인 $C$와 만나므로 $A \cap B \cap C \ne \emptyset$이다(기약인 위상공간의 (2)). 모순이다.
:::

## 예시와 반례

:::example[점과 직선의 곱]
$n = 0$이면 $\mathbb{P}^0(k) = \{[1]\}$이고 $N = m$이며 $\sigma([1], [y]) = [y]$입니다. 한 점과의 곱은 (3)의 (iii)에 따라 본래의 다양체와 동형입니다. 한 점과의 곱에서는 준사영 다양체의 위상과 곱위상도 같습니다.
:::

:::example[직선과 평면을 짝지은 닫힌집합]
$\mathbb{P}^1(k) \times k^2$에서 방정식 $x_1b_2 - x_2b_1 = 0$은 (2)의 (ii)에 따라 닫힌집합 $B$를 정합니다. $b \ne 0$이면 $([x], b) \in B$인 $[x]$는 $[b_1 : b_2]$ 하나이고, $b = 0$이면 모든 $[x]$가 됩니다. 원점을 지나는 직선과 그 위의 점을 짝지은 집합입니다. 둘째 사영 $B \to k^2$은 원점 밖에서는 일대일이고, 원점 위에서는 사영직선 전체가 놓입니다.
:::

:::counterexample[대각선은 곱위상에서 닫혀 있지 않다]
$X = \mathbb{P}^1(k)$라 합시다. 공집합이 아닌 두 열린집합 $A$, $B$는 유한 개의 점만 빠진 집합이므로 만나고, $A \times B$는 대각선과 만납니다. 따라서 곱위상에서는 대각선의 폐포가 $X \times X$ 전체입니다. 준사영 다양체 $X \times X$에서 대각선은 $x_1y_2 - x_2y_1$의 영점으로 닫혀 있습니다.
:::

:::counterexample[두 차수를 한 번에 센 동차다항식]
$X_1^2 + X_1Y_1$은 네 부정원 $X_1, X_2, Y_1, Y_2$의 $2$차 동차다항식이지만 쌍동차다항식이 아닙니다. $([1 : 0], [1 : 0])$의 대표로 $x = (1, 0)$, $y = (-1, 0)$을 쓰면 값이 $0$이고, 표수가 $2$가 아닐 때 $y = (1, 0)$을 쓰면 $2 \ne 0$입니다. 이런 다항식의 영점은 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$의 부분집합을 정하지 못합니다.
:::

## 확인 질문

:::check[두 사영직선의 곱에서 (1, 1)차 쌍동차다항식의 영점은 이차곡면 Q 에서 무엇인가?]
$Q$를 평면으로 자른 것입니다. $(1, 1)$차 쌍동차다항식 $\sum c_{ij}X_iY_j$는 $z_{ij}$의 일차식 $\sum c_{ij}z_{ij}$에 $X_iY_j$를 대입한 것이기 때문입니다($0$이 아닌 경우). 대각선은 $z_{12} = z_{21}$, 곧 $x_2 = x_3$인 평면으로 자른 것이고 원뿔곡선 $x_1x_4 = x_2^2$입니다.
:::

:::check[X × Y 가 공집합이면 (5)는 무엇을 말하는가?]
$X$나 $Y$가 공집합이고, 공집합은 기약이 아닙니다. 따라서 (5)의 양쪽이 모두 거짓이고 문장은 참입니다.
:::
