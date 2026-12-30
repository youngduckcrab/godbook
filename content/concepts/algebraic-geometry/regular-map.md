---
title: 정칙사상
title_en: Regular Maps
aliases: [준사영 다양체의 사상, 다양체의 동형, 아핀 다양체, regular map, morphism of varieties, isomorphism of varieties, affine variety]
kind: definition
field: algebraic-geometry
msc: ["14A10"]
level: undergrad
summary: 연속이고 정칙함수를 정칙함수로 당기는 함수를 준사영 다양체 사이의 정칙사상이라 한다. 아핀공간으로 가는 정칙사상은 좌표마다 정칙함수인 것이고, 사영공간으로 가는 정칙사상은 점마다 그 둘레에서 차수가 같은 동차다항식의 열로 적히는 것이다. 대수적 집합 사이에서는 다항사상과 같다. 대수적 집합과 동형인 준사영 다양체를 아핀이라 하고, 아핀 다양체로 가는 정칙사상은 정칙함수의 환 사이의 준동형과 하나씩 짝지어진다.
requires: [function, injective-surjective-bijective, field, invertible-matrix-over-a-field, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, basis-over-a-field, basis-extension-over-a-field, algebraic-set, vanishing-ideal, finitely-generated-algebra, closed-set, subspace-topology, continuous-map, continuity-criteria, homeomorphism, subspace-and-continuity, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, principal-open-sets-and-reduced-algebras, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties]
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Notation 1.5, Definition 1.7 (p.3), Remark 1.8, Remark 1.9 (p.4)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Definition 1.7 은 연속이고 열린집합 위의 정칙함수를 정칙함수로 당기는 함수를 morphism 이라 하고, 이 항목의 정의는 이것이다. Remark 1.8 은 isomorphism 을 서로 역인 두 morphism 으로 정한다. Remark 1.9 는 X 에 공통 영점이 없는 같은 차수의 동차다항식 m + 1 개가 morphism 을 정한다고 증명 없이 적는다. 이것은 (3)의 (다)에서 (가)로 가는 방향의 한 경우이다. Notation 1.5 는 표준 좌표조각을 아핀공간과 같은 것으로 보는 식을 적는다. (4)의 (i)이 이것을 동형사상으로 적는다."
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: morphism 의 정의 (tex/alg-geom/quasi-proj.tex:65–70), 아핀 다양체 사이의 사상 (161–171), 원뿔곡선에서 사영직선으로 가는 사상 (203–220, 234–240), 사영 다양체 사이의 사상 (222–233), 포물선의 예 (279–292), 원점을 뺀 직선의 예 (357–369), D(f) 가 아핀이라는 정리 (404–415)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 161–171 은 아핀 다양체 사이의 사상이 다항식으로 적힌다는 정리이고 (2)의 뒷부분에 해당한다. 222–233 은 사영 다양체 사이의 사상이 점마다 그 둘레에서 같은 차수의 동차다항식으로 적힌다는 정리이고 (3)에 해당한다. 203–220 의 예는 𝐕(xy − z²) 에서 ℂℙ¹ 으로 가는 사상이며 식 하나로 적히지 않는 보기로 나온다. (6)은 좌표의 순서만 다른 같은 곡선에서 같은 식을 쓴다. 404–415 는 D(f) 가 한 차원 높은 아핀공간의 대수적 집합과 동형이라는 정리이고 (5)의 (i)에 해당한다. '식 하나로는 모자란 사상'은 203–220 의 예와 같은 현상을, '포물선과 원뿔곡선'은 279–292 의 예와 같은 두 곡선을, '원점을 뺀 직선과 쌍곡선'은 357–369 의 예를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체, 정칙함수, $\mathcal{O}(X)$, $\mathcal{O}_{X,p}$와, $k^n$의 부분집합을 준사영 다양체로 보는 약속은 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 것이다. $\mathbb{P}^n(k)$, $u_i : k^n \to U_i$, $\mathbb{P}(W)$, 사영변환은 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. $X$, $Y$, $T$는 준사영 다양체이다.

**정칙사상.** 함수 $\varphi : X \to Y$가 **정칙사상**(regular map)인 것은 정확히 $\varphi$가 [[continuous-map|연속]]이고, $Y$의 모든 열린집합 $V$와 모든 정칙함수 $g : V \to k$에서 $g \circ \varphi : \varphi^{-1}(V) \to k$가 정칙함수일 때이다. $X \ne \emptyset$이고 $g \in \mathcal{O}(Y)$이면 $\varphi^*(g) = g \circ \varphi$로 쓰고 $\varphi$에 의한 $g$의 **당김**(pullback)이라 한다.

**동형사상.** 정칙사상 $\varphi : X \to Y$가 전단사이고 그 역함수도 정칙사상일 때 $\varphi$를 **동형사상**(isomorphism)이라 한다. 동형사상 $X \to Y$가 있으면 $X$와 $Y$가 **동형**이라 하고 $X \cong Y$로 쓴다.

**아핀.** $X$가 어떤 $m \ge 0$에 대한 $k^m$의 [[algebraic-set|대수적 집합]]과 동형일 때 $X$를 **아핀**(affine) 다양체라 한다.

다음이 성립한다.

1. (기본 성질)
   - (i) 항등함수 $X \to X$와 상수함수 $X \to Y$는 정칙사상이고, 정칙사상의 합성은 정칙사상이다. 동형사상은 [[homeomorphism|위상동형사상]]이다.
   - (ii) (제한) $X' \subseteq X$와 $Y' \subseteq Y$가 준사영 다양체이고 $\varphi : X \to Y$가 $\varphi(X') \subseteq Y'$인 정칙사상이면, $\varphi$를 $X'$에서 $Y'$으로의 함수로 본 것도 정칙사상이다. 거꾸로 $\varphi : X \to Y'$이 정칙사상이면 $\varphi$를 $X$에서 $Y$로의 함수로 본 것도 정칙사상이다. $\varphi$가 동형사상이고 $\varphi(X') = Y'$이면 $X' \to Y'$도 동형사상이다.
   - (iii) (국소성) $\mathcal{U}$가 $X$의 열린집합의 집합족이고 $\bigcup \mathcal{U} = X$이면, $\varphi : X \to Y$가 정칙사상인 것은 정확히 모든 $U \in \mathcal{U}$에서 $\varphi|_U : U \to Y$가 정칙사상일 때이다.
   - (iv) (당김) $X \ne \emptyset$이고 $\varphi : X \to Y$가 정칙사상이면 $\varphi^* : \mathcal{O}(Y) \to \mathcal{O}(X)$는 $k$-대수 준동형이다. $p \in X$이면 $(V, g)$의 싹을 $(\varphi^{-1}(V), g \circ \varphi)$의 싹으로 보내는 함수 $\mathcal{O}_{Y,\varphi(p)} \to \mathcal{O}_{X,p}$도 $k$-대수 준동형이다. $\varphi$가 동형사상이면 둘 다 동형사상이다. $\psi : Y \to T$가 정칙사상이면 $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$이다.
2. (아핀공간으로) $Y \subseteq k^m$이고 $\varphi : X \to Y$가 함수이며 $\varphi_j : X \to k$가 $\varphi$의 $j$번째 좌표라 하자. $\varphi$가 정칙사상인 것은 정확히 $\varphi_1, \dots, \varphi_m$이 모두 정칙함수일 때이다. 특히 정칙사상 $X \to k^1$은 정칙함수와 같다. $X$와 $Y$가 공집합이 아닌 대수적 집합이면, 정칙사상 $X \to Y$는 [[polynomial-map-between-algebraic-sets|다항사상]]과 같고 두 뜻의 동형사상도 같다.
3. (사영공간으로) $X \subseteq \mathbb{P}^n(k)$, $Y \subseteq \mathbb{P}^m(k)$이고 $\varphi : X \to Y$가 함수이면 다음은 서로 같다.
   - (가) $\varphi$는 정칙사상이다.
   - (나) $X$의 점 $p$마다 $p \in U$인 $X$의 열린집합 $U$와 정칙함수 $g_1, \dots, g_{m+1} : U \to k$가 있어, 모든 $q \in U$에서 $g_1(q), \dots, g_{m+1}(q)$가 모두 $0$은 아니고 $\varphi(q) = [g_1(q) : \cdots : g_{m+1}(q)]$이다.
   - (다) $X$의 점 $p$마다 $p \in U$인 $X$의 열린집합 $U$와 차수가 모두 같은 [[total-degree-and-homogeneous-polynomials|동차다항식]] $F_1, \dots, F_{m+1} \in k[X_1, \dots, X_{n+1}]$이 있어, 모든 $[v] \in U$에서 $F_1(v), \dots, F_{m+1}(v)$가 모두 $0$은 아니고 $\varphi([v]) = [F_1(v) : \cdots : F_{m+1}(v)]$이다.

   특히 $F_1, \dots, F_{m+1}$이 차수가 같은 동차다항식이고 $X$에 공통 영점이 없으면, $[v]$를 $[F_1(v) : \cdots : F_{m+1}(v)]$로 보내는 함수 $X \to \mathbb{P}^m(k)$는 정칙사상이다.
4. (동형사상의 예)
   - (i) $1 \le i \le n + 1$이면 $u_i : k^n \to U_i$는 동형사상이다.
   - (ii) $\mathbb{P}^n(k)$의 사영변환은 동형사상 $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$이다.
   - (iii) $r \ge 0$이고 $b_1, \dots, b_{r+1}$이 $k^{n+1}$의 부분공간 $W$의 [[basis-over-a-field|기저]]이면, $[c]$를 $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$로 보내는 함수 $\mathbb{P}^r(k) \to \mathbb{P}(W)$는 동형사상이다.
5. (아핀 다양체)
   - (i) $V \subseteq k^n$이 공집합이 아닌 대수적 집합이고 $f \in k[V]$, $f \ne 0$이면, [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 $\pi : V_f \to D_V(f)$는 동형사상이다. 따라서 $D_V(f)$는 아핀이다.
   - (ii) $X$가 아핀이면 $X$의 닫힌집합은 모두 아핀이다. $h \in \mathcal{O}(X)$이면 $\{p \in X : h(p) \ne 0\}$도 아핀이다.
   - (iii) $X$가 공집합이 아닌 아핀 다양체이고 $T \ne \emptyset$이면, $\varphi$에 $\varphi^*$를 대응시키는 함수는 정칙사상 $T \to X$ 전체에서 $k$-대수 준동형 $\mathcal{O}(X) \to \mathcal{O}(T)$ 전체로 가는 전단사이다. $T$도 아핀이면, $\varphi : T \to X$가 동형사상인 것은 정확히 $\varphi^*$가 전단사일 때이다.
6. (원뿔곡선) 부정원이 $X, Y, Z$인 $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2) \subseteq \mathbb{P}^2(k)$에 대하여, $[s : t]$를 $[s^2 : st : t^2]$으로 보내는 함수 $\mathbb{P}^1(k) \to E$는 동형사상이다. 그 역함수는 $x \ne 0$이면 $[x : y : z]$를 $[x : y]$로, $z \ne 0$이면 $[y : z]$로 보낸다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties, regular functions, $\mathcal{O}(X)$, $\mathcal{O}_{X,p}$, and the convention of viewing subsets of $k^n$ as quasi-projective varieties are those of regular functions on quasi-projective varieties. $\mathbb{P}^n(k)$, $u_i : k^n \to U_i$, $\mathbb{P}(W)$ and projective transformations are those of projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ is that of projective algebraic sets. $X$, $Y$ and $T$ are quasi-projective varieties.

**Regular map.** A function $\varphi : X \to Y$ is a **regular map** if and only if $\varphi$ is continuous and, for every open subset $V$ of $Y$ and every regular function $g : V \to k$, the function $g \circ \varphi : \varphi^{-1}(V) \to k$ is regular. If $X \ne \emptyset$ and $g \in \mathcal{O}(Y)$, we write $\varphi^*(g) = g \circ \varphi$ and call it the **pullback** of $g$ by $\varphi$.

**Isomorphism.** A regular map $\varphi : X \to Y$ is an **isomorphism** if it is bijective and its inverse is also a regular map. If there is an isomorphism $X \to Y$, we say that $X$ and $Y$ are **isomorphic** and write $X \cong Y$.

**Affine.** $X$ is an **affine** variety if it is isomorphic to an algebraic set in $k^m$ for some $m \ge 0$.

The following hold.

1. (Basic properties)
   - (i) The identity function $X \to X$ and constant functions $X \to Y$ are regular maps, and compositions of regular maps are regular maps. An isomorphism is a homeomorphism.
   - (ii) (Restriction) If $X' \subseteq X$ and $Y' \subseteq Y$ are quasi-projective varieties and $\varphi : X \to Y$ is a regular map with $\varphi(X') \subseteq Y'$, then $\varphi$ viewed as a function from $X'$ to $Y'$ is a regular map. Conversely, if $\varphi : X \to Y'$ is a regular map, then $\varphi$ viewed as a function from $X$ to $Y$ is a regular map. If $\varphi$ is an isomorphism and $\varphi(X') = Y'$, then $X' \to Y'$ is an isomorphism.
   - (iii) (Locality) If $\mathcal{U}$ is a family of open subsets of $X$ with $\bigcup \mathcal{U} = X$, then $\varphi : X \to Y$ is a regular map if and only if $\varphi|_U : U \to Y$ is a regular map for every $U \in \mathcal{U}$.
   - (iv) (Pullback) If $X \ne \emptyset$ and $\varphi : X \to Y$ is a regular map, then $\varphi^* : \mathcal{O}(Y) \to \mathcal{O}(X)$ is a homomorphism of $k$-algebras. If $p \in X$, then the map $\mathcal{O}_{Y,\varphi(p)} \to \mathcal{O}_{X,p}$ sending the germ of $(V, g)$ to the germ of $(\varphi^{-1}(V), g \circ \varphi)$ is also a homomorphism of $k$-algebras. If $\varphi$ is an isomorphism, both are isomorphisms. If $\psi : Y \to T$ is a regular map, then $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$.
2. (To affine space) Let $Y \subseteq k^m$, let $\varphi : X \to Y$ be a function and $\varphi_j : X \to k$ its $j$th coordinate. Then $\varphi$ is a regular map if and only if $\varphi_1, \dots, \varphi_m$ are all regular functions. In particular regular maps $X \to k^1$ are the same as regular functions. If $X$ and $Y$ are nonempty algebraic sets, then regular maps $X \to Y$ are the same as polynomial maps, and the two notions of isomorphism agree.
3. (To projective space) If $X \subseteq \mathbb{P}^n(k)$, $Y \subseteq \mathbb{P}^m(k)$ and $\varphi : X \to Y$ is a function, the following are equivalent.
   - (a) $\varphi$ is a regular map.
   - (b) For each point $p$ of $X$ there are an open subset $U$ of $X$ with $p \in U$ and regular functions $g_1, \dots, g_{m+1} : U \to k$ such that, for all $q \in U$, $g_1(q), \dots, g_{m+1}(q)$ are not all $0$ and $\varphi(q) = [g_1(q) : \cdots : g_{m+1}(q)]$.
   - (c) For each point $p$ of $X$ there are an open subset $U$ of $X$ with $p \in U$ and homogeneous polynomials $F_1, \dots, F_{m+1} \in k[X_1, \dots, X_{n+1}]$, all of the same degree, such that, for all $[v] \in U$, $F_1(v), \dots, F_{m+1}(v)$ are not all $0$ and $\varphi([v]) = [F_1(v) : \cdots : F_{m+1}(v)]$.

   In particular, if $F_1, \dots, F_{m+1}$ are homogeneous polynomials of the same degree with no common zero on $X$, then the function $X \to \mathbb{P}^m(k)$ sending $[v]$ to $[F_1(v) : \cdots : F_{m+1}(v)]$ is a regular map.
4. (Examples of isomorphisms)
   - (i) If $1 \le i \le n + 1$, then $u_i : k^n \to U_i$ is an isomorphism.
   - (ii) A projective transformation of $\mathbb{P}^n(k)$ is an isomorphism $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$.
   - (iii) If $r \ge 0$ and $b_1, \dots, b_{r+1}$ is a basis of a subspace $W$ of $k^{n+1}$, then the function $\mathbb{P}^r(k) \to \mathbb{P}(W)$ sending $[c]$ to $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$ is an isomorphism.
5. (Affine varieties)
   - (i) If $V \subseteq k^n$ is a nonempty algebraic set and $f \in k[V]$, $f \ne 0$, then the map $\pi : V_f \to D_V(f)$ of principal open sets and algebras that are coordinate rings is an isomorphism. Hence $D_V(f)$ is affine.
   - (ii) If $X$ is affine, then every closed subset of $X$ is affine. If $h \in \mathcal{O}(X)$, then $\{p \in X : h(p) \ne 0\}$ is also affine.
   - (iii) If $X$ is a nonempty affine variety and $T \ne \emptyset$, then sending $\varphi$ to $\varphi^*$ is a bijection from the set of regular maps $T \to X$ to the set of homomorphisms of $k$-algebras $\mathcal{O}(X) \to \mathcal{O}(T)$. If $T$ is also affine, then $\varphi : T \to X$ is an isomorphism if and only if $\varphi^*$ is bijective.
6. (The conic) For $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2) \subseteq \mathbb{P}^2(k)$ with indeterminates $X, Y, Z$, the function $\mathbb{P}^1(k) \to E$ sending $[s : t]$ to $[s^2 : st : t^2]$ is an isomorphism. Its inverse sends $[x : y : z]$ to $[x : y]$ if $x \ne 0$ and to $[y : z]$ if $z \ne 0$.
:::

## 직관

도형 위의 함수를 정했으니 도형 사이의 좋은 함수는 저절로 정해집니다. 도착하는 도형의 정칙함수를 끌어왔을 때 언제나 정칙함수가 되는 것입니다. 점을 점으로 보내는 규칙을 식으로 적어 놓고 시작하지 않아도 되고, 어느 공간에 놓인 도형인지를 묻지 않아도 됩니다.

실제로 확인할 때는 식을 씁니다. 도착하는 곳이 아핀공간이면 좌표를 하나씩 보면 되고((2)), 사영공간이면 동차다항식의 열을 찾으면 됩니다((3)). 이때 식 한 벌로 전체를 덮지 않아도 됩니다. (6)의 원뿔곡선에서 $[x : y]$라는 식은 점 $[0 : 0 : 1]$에서 $[0 : 0]$이 되어 버립니다. 그 점에서는 $[y : z]$를 쓰면 됩니다. 두 식이 모두 뜻을 갖는 곳에서는 $xz = y^2$ 덕분에 같은 점을 가리킵니다.

아핀이라는 말은 놓인 자리가 아니라 모양에 붙습니다. 원점을 뺀 직선은 $k^1$ 안에서 닫혀 있지 않지만 쌍곡선과 동형이므로 아핀입니다. 아핀 다양체에서는 정칙함수의 환이 도형을 모두 기억합니다. 그래서 (5)의 (iii)처럼 도형 사이의 사상을 환 사이의 준동형으로 바꾸어 셀 수 있습니다.

## 성질의 증명

:::proof
아래에서 "정칙함수 항목"은 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]를 가리킨다.

**1의 증명.** (i) 항등함수는 정의대로이다. 상수함수에서 열린집합의 역상은 $\emptyset$이거나 $X$이고 $g \circ \varphi$는 상수이다. 합성 $\psi \circ \varphi$에서 $(\psi \circ \varphi)^{-1}(V) = \varphi^{-1}(\psi^{-1}(V))$이고 $g \circ \psi$가 $\psi^{-1}(V)$에서 정칙이므로 $(g \circ \psi) \circ \varphi$도 정칙이다. 동형사상과 그 역함수는 연속이다.

(iii) 정칙사상을 열린집합 $U$로 제한하면 $\varphi^{-1}(V) \cap U$에서 $g \circ \varphi$는 정칙이다(정칙함수 항목의 (3)). 거꾸로 모든 $\varphi|_U$가 정칙사상이면, $V$가 열려 있을 때 $\varphi^{-1}(V)$는 $U$에서 열린 $\varphi^{-1}(V) \cap U$들의 합집합이므로 열려 있고, $g \circ \varphi$는 이 집합들에서 정칙이므로 $\varphi^{-1}(V)$에서 정칙이다(정칙함수 항목의 (3)).

(ii) 먼저 $\varphi : X \to Y'$이 정칙사상이라 하자. $V$가 $Y$의 열린집합이고 $g : V \to k$가 정칙함수이면, $V \cap Y'$은 $Y'$에서 열려 있고 $g|_{V \cap Y'}$은 정칙함수이므로(정칙함수 항목의 (3)) $g \circ \varphi$는 $\varphi^{-1}(V)$에서 정칙이다. 특히 포함함수 $X' \to X$는 정칙사상이고, $\varphi : X \to Y$를 $X'$으로 제한한 것은 (i)에 의해 정칙사상이다.

이제 $X' = X$이고 $\varphi(X) \subseteq Y'$이라 하자. $\varphi : X \to Y'$은 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)). $V'$이 $Y'$의 열린집합이고 $g : V' \to k$가 정칙함수이며 $\varphi(p) \in V'$이라 하자. $Y \subseteq \mathbb{P}^m(k)$라 하면, $\varphi(p)$를 품는 $V'$의 열린집합 $V''$과 차수가 같은 동차다항식 $F$, $G$가 있어 $V''$에서 $G$는 $0$이 아니고 $g = \frac{F}{G}$이다. $V_0 = Y - \mathbf{Z}_{\mathbb{P}}(G)$는 $Y$의 열린집합이고 $\frac{F}{G} : V_0 \to k$는 정칙함수이므로 $\frac{F}{G} \circ \varphi$는 $\varphi^{-1}(V_0)$에서 정칙이다. $\varphi^{-1}(V'')$은 $p$를 품고 $X$에서 열려 있으며 $\varphi^{-1}(V_0)$에 포함되고, 그 위에서 $g \circ \varphi = \frac{F}{G} \circ \varphi$이다. 따라서 $g \circ \varphi$는 $\varphi^{-1}(V')$의 점마다 그 둘레에서 정칙이고, 정칙함수 항목의 (3)에 의해 정칙함수이다. $Y \subseteq k^m$이면 $Y$를 $u_{m+1}(Y)$로 보는 것이 약속이다. 마지막 문장은 역함수에도 같은 것을 쓰면 된다.

(iv) 합과 곱과 상수는 값끼리 셈하므로 $\varphi^*$는 $k$-대수 준동형이고, 싹에서도 같다. 싹의 상은 대표와 무관하다. $W$에서 $g = g'$이면 $\varphi^{-1}(W)$에서 $g \circ \varphi = g' \circ \varphi$이기 때문이다. $g \circ (\psi \circ \varphi) = (g \circ \psi) \circ \varphi$이므로 합성의 식이 성립하고, $\varphi$가 동형사상이면 역함수의 당김이 역이다.

**2의 증명.** $k^m$의 $j$번째 좌표함수는 $Y$에서 정칙함수이므로(정칙함수 항목의 (2)) $\varphi$가 정칙사상이면 $\varphi_j$는 정칙함수이다. 거꾸로 모든 $\varphi_j$가 정칙함수라 하자. $X = \emptyset$이면 분명하므로 $X \ne \emptyset$이라 하자. $h$가 $k$ 위의 $m$변수 다항식이면 $h \circ \varphi = h(\varphi_1, \dots, \varphi_m) \in \mathcal{O}(X)$이다(정칙함수 항목의 (4)의 (i)). $Y$의 닫힌집합은 다항식들의 공통 영점과 $Y$의 교집합이므로 그 역상은 $X$의 정칙함수들의 공통 영점이고 닫혀 있다(정칙함수 항목의 (4)의 (ii)). 따라서 $\varphi$는 연속이다([[continuity-criteria|연속의 판정]]의 (1)). $V$가 $Y$의 열린집합이고 $g : V \to k$가 정칙함수이며 $\varphi(p) \in V$이면, $\varphi(p)$를 품는 $V$의 열린집합 $V''$과 다항식 $a, b$가 있어 $V''$에서 $b$는 $0$이 아니고 $g = ab^{-1}$이다(정칙함수 항목의 (2)). 열린집합 $\varphi^{-1}(V'')$에서 $g \circ \varphi$는 정칙함수 $a \circ \varphi$를 $0$이 되지 않는 정칙함수 $b \circ \varphi$로 나눈 것이므로 정칙이다. 따라서 $g \circ \varphi$는 정칙함수이다. $X$와 $Y$가 공집합이 아닌 대수적 집합이면 $\mathcal{O}(X) = k[X]$이므로(정칙함수 항목의 (5)) 좌표가 모두 $\mathcal{O}(X)$에 속하는 것이 다항사상의 정의이다.

**4의 (i)의 증명.** $u_i$는 위상동형사상이다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4)). $V$가 $U_i$의 열린집합이고 $A = u_i^{-1}(V)$이면, 정칙함수 항목의 (2)에 의해 $g : V \to k$가 정칙함수인 것은 정확히 $g \circ u_i : A \to k$가 정칙함수일 때이다. 따라서 $u_i$와 그 역함수는 정칙사상이다.

**3의 증명.** (가)에서 (다)로. $p \in X$이고 $\varphi(p) \in U_j$라 하자. $U_j \cap Y$에서 $l \ne j$인 좌표의 비 $\frac{X_l}{X_j}$은 정칙함수이므로, $p$를 품는 $X$의 열린집합 $\varphi^{-1}(U_j)$에서 $\varphi$로 당긴 $g_l$은 정칙함수이다. $l \ne j$는 유한 개이므로 $p$를 품는 열린집합 $U \subseteq \varphi^{-1}(U_j)$ 하나와 동차다항식 $A_l$, $B_l$($l \ne j$)이 있어, $A_l$과 $B_l$의 차수가 같고 $U$에서 $B_l$은 $0$이 아니며 $g_l = \frac{A_l}{B_l}$이다. $F_j$를 모든 $B_l$의 곱, $l \ne j$일 때 $F_l$을 $A_l$과 $l' \ne j, l$인 모든 $B_{l'}$의 곱이라 하자. 이들의 차수는 모두 같고, $[v] \in U$이면 $F_j(v) \ne 0$이며 $F_l(v)F_j(v)^{-1} = g_l([v])$이다. 따라서 $\varphi([v]) = [F_1(v) : \cdots : F_{m+1}(v)]$이다. $m = 0$이면 $F_1 = 1$이다.

(다)에서 (나)로. $p \in U$이고 $F_j$가 $p$에서 $0$이 아니면, $U - \mathbf{Z}_{\mathbb{P}}(F_j)$에서 $g_l = \frac{F_l}{F_j}$로 둔다.

(나)에서 (가)로. $p \in X$이고 $U$와 $g_1, \dots, g_{m+1}$이 (나)의 것이며 $g_j(p) \ne 0$이라 하자. $U' = \{q \in U : g_j(q) \ne 0\}$은 $p$를 품는 열린집합이고 $\varphi(U') \subseteq U_j$이다. $u_j^{-1} \circ \varphi : U' \to k^m$의 좌표는 $l \ne j$인 $g_l$과 $g_j^{-1}$의 곱이므로 (2)에 의해 정칙사상이고, $\varphi|_{U'} = u_j \circ (u_j^{-1} \circ \varphi)$는 (4)의 (i)과 (1)에 의해 정칙사상 $U' \to \mathbb{P}^m(k)$이다. 이런 $U'$들이 $X$를 덮으므로 $\varphi : X \to \mathbb{P}^m(k)$는 정칙사상이고((1)의 (iii)), 상이 $Y$에 들어가므로 $\varphi : X \to Y$도 정칙사상이다((1)의 (ii)).

**4의 (ii), (iii)의 증명.** (ii) $M$이 가역행렬이면 $Mv$의 성분은 $v$의 일차식이고 $v \ne 0$이면 모두 $0$은 아니다. (3)에 의해 $M$이 정하는 사영변환은 정칙사상이고, 역함수는 $M^{-1}$이 정하는 사영변환이다([[projective-space-over-a-field|체 위의 사영공간]]의 (5)의 (i)).

(iii) 이 함수는 전단사이고(체 위의 사영공간의 (4)의 (ii)), 좌표가 $c$의 일차식이며 $c \ne 0$이면 모두 $0$은 아니므로 정칙사상이다. $b_1, \dots, b_{r+1}$을 $k^{n+1}$의 기저로 늘려([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)) 그것을 열로 갖는 행렬을 $M$이라 하면 $M$은 가역이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)). $v = c_1b_1 + \cdots + c_{r+1}b_{r+1}$이면 $M^{-1}v$의 처음 $r + 1$개의 성분은 $c_1, \dots, c_{r+1}$이고 나머지는 $0$이다. 따라서 역함수는 $[v]$를 $M^{-1}v$의 처음 $r + 1$개의 성분의 비로 보낸다. 이 성분은 $v$의 일차식이고 $\mathbb{P}(W)$에 공통 영점이 없으므로 역함수도 정칙사상이다.

**5의 증명.** (i) $\pi$의 좌표는 $V_f$의 좌표함수이므로 $\pi : V_f \to D_V(f)$는 (2)에 의해 정칙사상이다. $\pi$는 전단사이고 역함수는 $v$를 $(v, f(v)^{-1})$로 보낸다([[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 (3)). 그 좌표는 $D_V(f)$의 정칙함수이므로(정칙함수 항목의 (4)의 (i)) 역함수도 (2)에 의해 정칙사상이다.

(ii) $\alpha : X \to V$가 대수적 집합 $V \subseteq k^m$으로의 동형사상이라 하자. $X$의 닫힌집합 $C$는 (1)의 (ii)에 의해 $V$의 닫힌집합 $\alpha(C)$와 동형이고, 이것은 대수적 집합이다. $h \in \mathcal{O}(X)$이면 $h \circ \alpha^{-1} \in \mathcal{O}(V) = k[V]$이다. 이것을 $f$라 하면 $\{p \in X : h(p) \ne 0\}$은 $D_V(f)$와 동형이다. $f \ne 0$이면 (i)에 의해 아핀이고, $f = 0$이면 공집합이며 공집합은 대수적 집합이다.

(iii) 동형사상으로 옮겨 $X$가 공집합이 아닌 대수적 집합 $V \subseteq k^m$이고 $\mathcal{O}(X) = k[V]$라 해도 된다. $y_1, \dots, y_m$을 $V$의 좌표함수라 하자. $\varphi : T \to V$의 $j$번째 좌표는 $\varphi^*(y_j)$이므로 $\varphi$는 $\varphi^*$로 정해진다. 거꾸로 $\theta : k[V] \to \mathcal{O}(T)$가 $k$-대수 준동형이고 $\varphi_j = \theta(y_j)$라 하자. $h \in \operatorname{Van}(V)$이면 $h(y_1, \dots, y_m) = 0$이므로 $h(\varphi_1, \dots, \varphi_m) = \theta(h(y_1, \dots, y_m)) = 0$이다. $V$는 $\operatorname{Van}(V)$의 공통 영점이므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3)) $t \in T$를 $(\varphi_1(t), \dots, \varphi_m(t))$로 보내는 함수의 값은 $V$에 속하고, 이것은 (2)에 의해 정칙사상 $\varphi : T \to V$이다. $\varphi^*$와 $\theta$는 $y_1, \dots, y_m$에서 같고 이들은 $k[V]$를 생성하므로([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1)) $\varphi^* = \theta$이다.

$T$도 아핀이고 $\varphi^*$가 전단사이면, $(\varphi^*)^{-1}$은 $k$-대수 준동형이므로 $\psi^* = (\varphi^*)^{-1}$인 정칙사상 $\psi : X \to T$가 있다. $(\varphi \circ \psi)^* = \psi^* \circ \varphi^*$와 $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$는 항등함수이고 항등사상의 당김과 같으므로, 앞의 전단사에 의해 $\varphi \circ \psi$와 $\psi \circ \varphi$는 항등사상이다. 역은 (1)의 (iv)이다.

**6의 증명.** $s^2$, $st$, $t^2$은 차수가 같은 동차다항식이고 $(s, t) \ne (0, 0)$이면 모두 $0$은 아니며 $s^2t^2 = (st)^2$이므로, 주어진 함수 $\beta$는 (3)에 의해 정칙사상 $\mathbb{P}^1(k) \to E$이다. $E$의 점 $[x : y : z]$에서 $x = z = 0$이면 $y^2 = 0$이 되어 $(x, y, z) = 0$이므로 $x \ne 0$이거나 $z \ne 0$이다. 둘 다 $0$이 아니면 $xz = y \cdot y$이므로 $[x : y] = [y : z]$이다(체 위의 사영공간의 (1)의 (ii)). 따라서 진술의 식은 함수 $\gamma : E \to \mathbb{P}^1(k)$를 정하고, $\gamma$는 (3)에 의해 정칙사상이다. $s \ne 0$이면 $[s^2 : st] = [s : t]$, $t \ne 0$이면 $[st : t^2] = [s : t]$이므로 $\gamma \circ \beta$는 항등함수이다. $x \ne 0$이면 $\beta([x : y]) = [x^2 : xy : y^2] = [x^2 : xy : xz] = [x : y : z]$이고, $z \ne 0$이면 $\beta([y : z]) = [y^2 : yz : z^2] = [xz : yz : z^2] = [x : y : z]$이다. 따라서 $\beta \circ \gamma$도 항등함수이다.
:::

## 예시와 반례

:::example[원점을 뺀 직선과 쌍곡선]
$V = k^1$이고 $f = T$이면 $V_f = \{(a, t) \in k^2 : at = 1\}$입니다. (5)의 (i)에 따라 $k^1 - \{0\}$은 이 쌍곡선과 동형이고, 동형사상은 $a$를 $(a, a^{-1})$로 보냅니다. $k^1 - \{0\}$은 $k^1$에서 닫혀 있지 않지만 아핀 다양체입니다.
:::

:::example[포물선과 원뿔곡선]
$k^2$의 포물선 $\{(a, a^2) : a \in k\}$를 $u_3$으로 $\mathbb{P}^2(k)$에 옮기면 점 $[a : a^2 : 1]$의 집합입니다. 이것은 $\mathbf{Z}_{\mathbb{P}}(X^2 - YZ)$에서 $z \ne 0$인 점 전체입니다. $a$를 $(a, a^2)$으로 보내는 함수는 좌표가 다항식이고 역함수는 첫째 좌표이므로, 포물선은 $k^1$과 동형입니다.
:::

:::counterexample[전단사이고 위상동형이지만 정칙사상이 아닌 함수]
$k^1$의 닫힌집합은 유한집합과 $k^1$뿐이므로 전단사 $k \to k$는 모두 위상동형사상입니다. $k$에서 $0$과 $1$만 서로 바꾸고 나머지는 그대로 두는 함수 $\varphi$도 그렇습니다. $\varphi$가 정칙사상이라면 (2)에 의해 다항식 $g \in k[T]$가 정하는 함수입니다. $0$도 $1$도 아닌 무한히 많은 $c$에서 $g(c) = c$이므로 $g = T$이고, 이것은 $g(0) = 1$에 어긋납니다. 연속이라는 조건만으로는 정칙사상이 되지 않습니다.
:::

:::counterexample[식 하나로는 모자란 사상]
(6)의 역함수 $\gamma : E \to \mathbb{P}^1(k)$를 $[x : y]$라는 식 하나로 $E$ 전체에서 적을 수는 없습니다. $[0 : 0 : 1]$에서 두 좌표가 모두 $0$이 되기 때문입니다. $[y : z]$는 $[1 : 0 : 0]$에서 같은 일이 생깁니다. 점마다 그 둘레에서 쓸 식을 고르도록 (3)을 적은 까닭입니다.
:::

## 확인 질문

:::check[(a, b)를 (a, ab)로 보내는 다항사상은 k² 에서 k² 으로의 동형사상인가?]
정칙사상이지만 동형사상이 아닙니다. 모든 $(0, b)$가 $(0, 0)$으로 가므로 단사가 아닙니다.
:::

:::check[X 가 한 점이면 X 에서 준사영 다양체 Y 로 가는 정칙사상은 몇 개인가?]
$Y$의 점의 개수만큼 있습니다. 한 점에서 가는 함수는 모두 상수함수이고, (1)의 (i)에 의해 정칙사상입니다. $Y$가 공집합이 아닌 아핀 다양체이면 (5)의 (iii)에 따라 이것은 $k$-대수 준동형 $\mathcal{O}(Y) \to k$의 개수이기도 합니다.
:::
