---
title: 준사영 다양체의 정칙함수
title_en: Regular Functions on Quasi-Projective Varieties
aliases: [준사영 다양체, 정칙함수의 싹, 점에서의 국소환, quasi-projective variety, regular function on a variety, germ of a regular function, local ring at a point]
kind: definition
field: algebraic-geometry
msc: ["14A10"]
level: undergrad
summary: 사영공간의 닫힌집합과 열린집합의 교집합을 준사영 다양체라 하고, 점마다 그 둘레에서 차수가 같은 두 동차다항식의 비로 적히는 함수를 정칙함수라 한다. 아핀공간의 대수적 집합에서 정칙함수는 좌표환의 원소이고, 주열린집합에서는 분모가 거듭제곱인 분수이다. 기약인 대수적 집합의 열린집합에서는 앞에서 정한 정칙과 같다. 점의 둘레에서만 보는 정칙함수는 국소환을 이룬다.
requires: [function, finite-set, equivalence-relation, field, maximal-condition-on-submodules, radical-of-an-ideal, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, finitely-generated-algebra, ring-of-fractions, universal-property-of-the-ring-of-fractions, ideals-of-a-ring-of-fractions, local-ring, topological-space, closed-set, subspace-topology, continuity-criteria, homeomorphism, compact-space, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space, coordinate-ring-of-an-algebraic-set, principal-open-sets-and-reduced-algebras, function-field-of-an-affine-variety, regular-functions-on-open-subsets, projective-space-over-a-field, projective-algebraic-set]
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Definition 1.3, Remark 1.4, Definition 1.6 (p.3)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Definition 1.3 은 사영 다양체와 열린집합의 교집합을 quasi-projective variety 라 하고, 기약을 요구하지 않는다는 것은 Remark 1.4 에 적는다. Definition 1.6 은 점마다 열린 근방에서 차수가 같은 두 동차다항식의 비인 함수를 regular function 이라 한다. 이 항목의 두 정의는 이것을 대수적으로 닫힌 체로 옮긴 것이다. 출처는 정칙함수 전체를 ℂ[X] 로 적고, 여기서는 𝒪(X) 로 적는다."
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장: 정칙함수의 예 (tex/alg-geom/zariski.tex:372–405), D(g) 위의 정칙함수의 정리 (tex/alg-geom/zariski.tex:413–434). Projective varieties 장: As ringed spaces 절의 정칙함수의 정의 (tex/alg-geom/proj-var.tex:320–328), 두 점의 예와 사영직선의 예 (tex/alg-geom/proj-var.tex:365–370, 383–398). Morphisms of varieties 장: quasi-projective variety 의 정의 (tex/alg-geom/quasi-proj.tex:269–275)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 정칙함수는 사영 다양체의 열린집합에서 점마다 분수로 적히는 함수로 정하고, quasi-projective variety 는 사영 다양체의 열린집합으로 정한다. (1)의 (i)에서 보듯 이것은 닫힌집합과 열린집합의 교집합이라는 말과 같다. zariski.tex 의 아핀 다양체의 정리는 (5)에 해당하고, 바로 뒤에서 ℝ 위의 1/(x² + 1) 을 반례로 든다. 확인 질문 '분모가 T² + 1 인 분수 1/(T² + 1) 은 직선 전체에서 정칙함수를 정하는가?'가 같은 함수를 다룬다. 같은 장의 𝕍(ab − cd) 에서 a/d 와 c/b 로 적는 함수는 예시 '두 분수로 적는 정칙함수'와 좌표의 이름만 다르고, 원점을 뺀 직선의 1/x 은 확인 질문 '원점을 뺀 직선 위의 정칙함수는 어떤 꼴인가?'에 나온다. proj-var.tex 의 두 예는 '상수가 아닌 정칙함수가 있는 두 점'과 '사영직선에서 한 점을 뺀 곳'에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$, $S = k[X_1, \dots, X_{n+1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 여기서 정하는 **정칙함수**는 다항식의 비로 적히는 함수이고, 복소해석학에서 복소미분할 수 있는 함수를 부르는 정칙함수와는 정의가 다르다. $\mathbb{P}^n(k)$와 좌표조각 $u_i : k^n \to U_i$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것, $\mathbf{Z}_{\mathbb{P}}$와 $\mathbb{P}^n(k)$의 위상은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. $k^n$에는 [[zariski-topology|자리스키 위상]]을, 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 좌표환 $k[V]$와 $D_V(f)$, $\mathfrak{m}_p$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이다.

**준사영 다양체.** $X \subseteq \mathbb{P}^n(k)$가 $\mathbb{P}^n(k)$의 닫힌집합과 열린집합의 교집합일 때 $X$를 **준사영 다양체**(quasi-projective variety)라 한다. 기약이라고 가정하지 않고, 공집합도 준사영 다양체이다.

**정칙함수.** $X \subseteq \mathbb{P}^n(k)$가 준사영 다양체이고 $\varphi : X \to k$가 함수라 하자. $\varphi$가 **정칙함수**(regular function)인 것은 정확히, $X$의 점 $p$마다 $p \in U$인 $X$의 열린집합 $U$와 차수가 같은 두 [[total-degree-and-homogeneous-polynomials|동차다항식]] $F, G \in S$가 있어, 모든 $[v] \in U$에서
$$
G(v) \ne 0, \qquad \varphi([v]) = F(v)\,G(v)^{-1}
$$
일 때이다. $F$와 $G$의 차수가 같으므로 오른쪽은 대표 $v$와 무관하다. $X \ne \emptyset$일 때 $X$ 위의 정칙함수 전체를 $\mathcal{O}(X)$로 쓴다.

**아핀공간의 부분집합.** $A \subseteq k^n$이 [[algebraic-set|대수적 집합]]과 열린집합의 교집합이면 $u_{n+1}(A)$는 준사영 다양체이다((1)의 (ii)). 이때 $A$를 $u_{n+1}(A)$와 같은 것으로 보아 $A$도 준사영 다양체라 하고, $\varphi \circ u_{n+1}^{-1}$이 정칙함수일 때 $\varphi : A \to k$를 정칙함수라 한다. $\mathcal{O}(A)$도 같은 뜻으로 쓴다.

**싹.** $X$가 준사영 다양체이고 $p \in X$라 하자. $p \in U$인 $X$의 열린집합 $U$와 $\varphi \in \mathcal{O}(U)$의 순서쌍 $(U, \varphi)$ 전체에서, $p \in W \subseteq U \cap U'$이고 모든 $q \in W$에서 $\varphi(q) = \varphi'(q)$인 열린집합 $W$가 있을 때 $(U, \varphi) \sim (U', \varphi')$이라 하자. 이것은 [[equivalence-relation|동치관계]]이다. 동치류를 $p$에서의 정칙함수의 **싹**(germ)이라 하고, 싹 전체의 집합을 $\mathcal{O}_{X,p}$로 쓴다. 싹의 $p$에서의 값 $\varphi(p)$는 대표와 무관하다.

다음이 성립한다. $X \subseteq \mathbb{P}^n(k)$는 준사영 다양체이다.

1. (준사영 다양체)
   - (i) $X$에서 열린 부분집합과 $X$에서 닫힌 부분집합은 준사영 다양체이다. $\mathbb{P}^n(k)$의 두 준사영 다양체의 교집합은 준사영 다양체이다.
   - (ii) $A \subseteq k^n$이고 $1 \le i \le n + 1$이라 하자. $A$가 대수적 집합과 $k^n$의 열린집합의 교집합인 것은 정확히 $u_i(A)$가 준사영 다양체일 때이다. 따라서 $X$는 $k^n$의 준사영 다양체 $u_i^{-1}(X \cap U_i)$와 위상동형인 열린집합 $X \cap U_i$($1 \le i \le n + 1$)의 합집합이다.
   - (iii) $X$는 [[irreducible-components-of-a-space|닫힌집합의 극소 조건]]을 갖는다. 따라서 $X$는 [[compact-space|콤팩트]]이고 기약 성분이 유한 개이다.
2. (아핀 좌표로 보기) $A \subseteq k^n$이 준사영 다양체이고 $\varphi : A \to k$가 함수이며 $1 \le i \le n + 1$이라 하자. $\varphi \circ u_i^{-1} : u_i(A) \to k$가 정칙함수인 것은 정확히, $A$의 점 $p$마다 $p \in U$인 $A$의 열린집합 $U$와 $a, b \in P$가 있어 모든 $q \in U$에서 $b(q) \ne 0$이고 $\varphi(q) = a(q)\,b(q)^{-1}$일 때이다. 이 조건은 $i$와 무관하다.
3. (국소성과 제한) $Y \subseteq X$가 준사영 다양체이고 $\varphi : X \to k$가 정칙함수이면 제한 $\varphi|_Y$도 정칙함수이다. $\mathcal{U}$가 $X$의 열린집합의 집합족이고 $\bigcup \mathcal{U} = X$이면, 함수 $\varphi : X \to k$가 정칙함수인 것은 정확히 모든 $U \in \mathcal{U}$에서 $\varphi|_U$가 정칙함수일 때이다.
4. (연산과 연속) $X \ne \emptyset$이라 하자.
   - (i) $\mathcal{O}(X)$는 값끼리 더하고 곱하는 연산으로 가환 $k$-[[finitely-generated-algebra|대수]]이다. $\varphi \in \mathcal{O}(X)$가 $X$의 어느 점에서도 $0$이 아니면 $p$를 $\varphi(p)^{-1}$로 보내는 함수도 정칙함수이다.
   - (ii) $\varphi \in \mathcal{O}(X)$이면 $\{p \in X : \varphi(p) = 0\}$은 $X$의 닫힌집합이고, $\varphi$는 $X$에서 $k^1$로의 연속함수이다.
5. (대수적 집합과 주열린집합) $V \subseteq k^n$이 공집합이 아닌 대수적 집합이고 $f \in k[V]$, $f \ne 0$이라 하자. $a/f^m$($a \in k[V]$, $m \ge 0$)을, $p$에서의 값이 $a(p)f(p)^{-m}$인 함수로 보내는 함수 $k[V]_f \to \mathcal{O}(D_V(f))$는 $k$-대수 동형사상이다. 여기서 $k[V]_f$는 [[ring-of-fractions|분수환]]이다. 특히 $\mathcal{O}(V) = k[V]$이다.
6. (기약인 대수적 집합의 열린집합) $V \subseteq k^n$이 [[irreducible-topological-space|기약]]인 대수적 집합이고 $U$가 $V$의 공집합이 아닌 열린집합이라 하자. [[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 $\mathcal{O}_V(U)$의 원소를 그 값이 정하는 $U$ 위의 함수로 보내면 $k$-대수 동형사상 $\mathcal{O}_V(U) \to \mathcal{O}(U)$를 얻는다.
7. (점에서의 국소환) $p \in X$라 하자.
   - (i) $U \cap U'$에서 더하고 곱하는 연산으로 $\mathcal{O}_{X,p}$는 [[local-ring|국소환]]이고 가환 $k$-대수이다. 그 극대 아이디얼은 $p$에서의 값이 $0$인 싹 전체이고, 이것을 $\mathfrak{m}_{X,p}$로 쓴다. 싹에 $p$에서의 값을 대응시키는 함수 $\mathcal{O}_{X,p} \to k$는 $\mathfrak{m}_{X,p}$를 핵으로 갖는 전사 $k$-대수 준동형이다.
   - (ii) $Y$가 $p \in Y$인 $X$의 열린집합이면 $(U, \varphi)$의 싹을 $(U \cap Y, \varphi|_{U \cap Y})$의 싹으로 보내는 함수 $\mathcal{O}_{X,p} \to \mathcal{O}_{Y,p}$는 $k$-대수 동형사상이다.
   - (iii) $V \subseteq k^n$이 대수적 집합이고 $p \in V$이면, $a/b$($a, b \in k[V]$, $b(p) \ne 0$)를, $q \in D_V(b)$에서의 값이 $a(q)b(q)^{-1}$인 함수의 싹으로 보내는 함수 $k[V]_{\mathfrak{m}_p} \to \mathcal{O}_{V,p}$는 $k$-대수 동형사상이다. $V$가 기약이면, 열린집합에서 정칙인 유리함수의 $\mathcal{O}_{V,p} \subseteq k(V)$의 원소를 그 싹으로 보내는 함수도 $k$-대수 동형사상이다.
   - (iv) $\mathcal{O}_{X,p}$는 [[maximal-condition-on-submodules|극대 조건]]을 갖는다.
:::

:::english
Let $k$ be an algebraically closed field, $n$ a non-negative integer, and $P = k[X_1, \dots, X_n]$, $S = k[X_1, \dots, X_{n+1}]$ polynomial rings in several variables. The **regular functions** defined here are functions written as ratios of polynomials; the definition differs from that of the complex differentiable (holomorphic) functions of complex analysis. $\mathbb{P}^n(k)$ and the charts $u_i : k^n \to U_i$ are those of projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ and the topology of $\mathbb{P}^n(k)$ are those of projective algebraic sets. We give $k^n$ the Zariski topology and subsets the subspace topology. The coordinate ring $k[V]$, $D_V(f)$ and $\mathfrak{m}_p$ are those of the coordinate ring.

**Quasi-projective variety.** A subset $X \subseteq \mathbb{P}^n(k)$ is a **quasi-projective variety** if it is the intersection of a closed subset and an open subset of $\mathbb{P}^n(k)$. It is not assumed irreducible, and the empty set is a quasi-projective variety.

**Regular function.** Let $X \subseteq \mathbb{P}^n(k)$ be a quasi-projective variety and $\varphi : X \to k$ a function. Then $\varphi$ is a **regular function** if and only if for each point $p$ of $X$ there are an open subset $U$ of $X$ with $p \in U$ and two homogeneous polynomials $F, G \in S$ of the same degree such that
$$
G(v) \ne 0, \qquad \varphi([v]) = F(v)\,G(v)^{-1}
$$
for all $[v] \in U$. Since $F$ and $G$ have the same degree, the right side does not depend on the representative $v$. For $X \ne \emptyset$ we write $\mathcal{O}(X)$ for the set of all regular functions on $X$.

**Subsets of affine space.** If $A \subseteq k^n$ is the intersection of an algebraic set and an open set, then $u_{n+1}(A)$ is a quasi-projective variety (by (1)(ii)). We then identify $A$ with $u_{n+1}(A)$, call $A$ a quasi-projective variety too, and call $\varphi : A \to k$ a regular function when $\varphi \circ u_{n+1}^{-1}$ is one. We use $\mathcal{O}(A)$ in the same sense.

**Germs.** Let $X$ be a quasi-projective variety and $p \in X$. Among all pairs $(U, \varphi)$ of an open subset $U$ of $X$ with $p \in U$ and $\varphi \in \mathcal{O}(U)$, put $(U, \varphi) \sim (U', \varphi')$ if there is an open set $W$ with $p \in W \subseteq U \cap U'$ and $\varphi(q) = \varphi'(q)$ for all $q \in W$. This is an equivalence relation. Its classes are called **germs** of regular functions at $p$, and the set of germs is written $\mathcal{O}_{X,p}$. The value $\varphi(p)$ of a germ at $p$ does not depend on the representative.

The following hold. $X \subseteq \mathbb{P}^n(k)$ is a quasi-projective variety.

1. (Quasi-projective varieties)
   - (i) Subsets open in $X$ and subsets closed in $X$ are quasi-projective varieties. The intersection of two quasi-projective varieties in $\mathbb{P}^n(k)$ is a quasi-projective variety.
   - (ii) Let $A \subseteq k^n$ and $1 \le i \le n + 1$. Then $A$ is the intersection of an algebraic set and an open subset of $k^n$ if and only if $u_i(A)$ is a quasi-projective variety. Hence $X$ is the union of the open sets $X \cap U_i$ ($1 \le i \le n + 1$), each homeomorphic to the quasi-projective variety $u_i^{-1}(X \cap U_i)$ in $k^n$.
   - (iii) $X$ satisfies the minimal condition on closed subsets. Hence $X$ is compact and has finitely many irreducible components.
2. (In affine coordinates) Let $A \subseteq k^n$ be a quasi-projective variety, $\varphi : A \to k$ a function and $1 \le i \le n + 1$. Then $\varphi \circ u_i^{-1} : u_i(A) \to k$ is a regular function if and only if for each point $p$ of $A$ there are an open subset $U$ of $A$ with $p \in U$ and $a, b \in P$ such that $b(q) \ne 0$ and $\varphi(q) = a(q)\,b(q)^{-1}$ for all $q \in U$. This condition does not depend on $i$.
3. (Locality and restriction) If $Y \subseteq X$ is a quasi-projective variety and $\varphi : X \to k$ is a regular function, then the restriction $\varphi|_Y$ is a regular function. If $\mathcal{U}$ is a family of open subsets of $X$ with $\bigcup \mathcal{U} = X$, then a function $\varphi : X \to k$ is regular if and only if $\varphi|_U$ is regular for every $U \in \mathcal{U}$.
4. (Operations and continuity) Let $X \ne \emptyset$.
   - (i) $\mathcal{O}(X)$ is a commutative $k$-algebra under addition and multiplication of values. If $\varphi \in \mathcal{O}(X)$ is nonzero at every point of $X$, then the function sending $p$ to $\varphi(p)^{-1}$ is regular.
   - (ii) If $\varphi \in \mathcal{O}(X)$, then $\{p \in X : \varphi(p) = 0\}$ is closed in $X$, and $\varphi$ is a continuous function from $X$ to $k^1$.
5. (Algebraic sets and principal open sets) Let $V \subseteq k^n$ be a nonempty algebraic set and $f \in k[V]$, $f \ne 0$. The map $k[V]_f \to \mathcal{O}(D_V(f))$ sending $a/f^m$ ($a \in k[V]$, $m \ge 0$) to the function with value $a(p)f(p)^{-m}$ at $p$ is an isomorphism of $k$-algebras. Here $k[V]_f$ is the ring of fractions. In particular $\mathcal{O}(V) = k[V]$.
6. (Open subsets of irreducible algebraic sets) Let $V \subseteq k^n$ be an irreducible algebraic set and $U$ a nonempty open subset of $V$. Sending an element of $\mathcal{O}_V(U)$, in the sense of rational functions regular on an open set, to the function on $U$ given by its values yields an isomorphism of $k$-algebras $\mathcal{O}_V(U) \to \mathcal{O}(U)$.
7. (The local ring at a point) Let $p \in X$.
   - (i) With addition and multiplication on $U \cap U'$, $\mathcal{O}_{X,p}$ is a local ring and a commutative $k$-algebra. Its maximal ideal is the set of germs with value $0$ at $p$, written $\mathfrak{m}_{X,p}$. The function $\mathcal{O}_{X,p} \to k$ sending a germ to its value at $p$ is a surjective homomorphism of $k$-algebras with kernel $\mathfrak{m}_{X,p}$.
   - (ii) If $Y$ is an open subset of $X$ with $p \in Y$, then the map $\mathcal{O}_{X,p} \to \mathcal{O}_{Y,p}$ sending the germ of $(U, \varphi)$ to the germ of $(U \cap Y, \varphi|_{U \cap Y})$ is an isomorphism of $k$-algebras.
   - (iii) If $V \subseteq k^n$ is an algebraic set and $p \in V$, then the map $k[V]_{\mathfrak{m}_p} \to \mathcal{O}_{V,p}$ sending $a/b$ ($a, b \in k[V]$, $b(p) \ne 0$) to the germ of the function with value $a(q)b(q)^{-1}$ at $q \in D_V(b)$ is an isomorphism of $k$-algebras. If $V$ is irreducible, then the map sending an element of the $\mathcal{O}_{V,p} \subseteq k(V)$ of rational functions regular on an open set to its germ is also an isomorphism of $k$-algebras.
   - (iv) $\mathcal{O}_{X,p}$ satisfies the maximal condition.
:::

## 직관

사영공간의 점은 비로만 정해지므로 다항식의 값을 물을 수 없습니다. 그러나 차수가 같은 두 동차다항식의 비는 대표를 바꾸어도 그대로입니다. 분자와 분모가 같은 배수만큼 커지기 때문입니다. 그래서 사영공간의 도형 위에서 함수라 부를 만한 것은 이런 비입니다.

식 하나로 도형 전체를 덮으라고 요구하지는 않습니다. 한 점의 둘레에서는 이 분수로, 다른 점의 둘레에서는 저 분수로 적어도 됩니다. 지도책처럼 장마다 축척이 다르더라도 겹치는 곳에서 같은 값을 말하면 하나의 함수입니다. 분모는 그 둘레에서 $0$이 되지 않는 것을 고르면 됩니다.

이렇게 느슨하게 정하면 아핀공간에서 새 함수가 생기지 않을까 걱정할 만합니다. (5)는 생기지 않는다고 말합니다. 여러 분수로 나누어 적은 함수라도 대수적 집합 전체에서 정해져 있으면 다항식 하나로 적힙니다. 분모로 쓸 수 있는 다항식을 모두 모으면 공통 영점이 없고, 영점정리에 따라 그 가운데 $1$이 들어 있기 때문입니다.

싹은 한 점에 바짝 다가가서 본 함수입니다. 두 함수가 그 점의 아주 작은 둘레에서만 같아도 같은 싹입니다. 점 $p$에서 값이 $0$이 아니면 그 둘레에서도 $0$이 아니므로 역수를 취할 수 있고, 그래서 국소환이 됩니다.

## 성질의 증명

:::proof
$p = [v]$일 때 $F(v)G(v)^{-1}$을 $\frac{F}{G}(p)$로 쓴다.

**1의 증명.** (i) $X = Z \cap G$($Z$는 닫힌집합, $G$는 열린집합)라 하자. $X$의 열린집합은 $X \cap G'$($G'$은 $\mathbb{P}^n(k)$의 열린집합) 꼴이므로 $Z \cap (G \cap G')$이고, $X$의 닫힌집합은 $X \cap Z'$($Z'$은 닫힌집합) 꼴이므로([[subspace-topology|부분공간 위상]]의 (2)) $(Z \cap Z') \cap G$이다. 두 준사영 다양체의 교집합도 $(Z_1 \cap Z_2) \cap (G_1 \cap G_2)$ 꼴이다.

(ii) $u_i$는 $k^n$에서 $\mathbb{P}^n(k)$의 열린집합 $U_i$로의 위상동형사상이다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4)). $A = V \cap G$($V$는 대수적 집합, $G$는 열린집합)이면 $u_i(V)$는 준사영 다양체 $U_i$에서 닫혀 있고 $u_i(G)$는 $U_i$에서 열려 있으므로, (i)에 의해 $u_i(A) = u_i(V) \cap u_i(G)$는 준사영 다양체이다. 거꾸로 $u_i(A) = Z \cap G$이면 $A = u_i^{-1}(Z \cap U_i) \cap u_i^{-1}(G \cap U_i)$이고, 앞의 것은 대수적 집합, 뒤의 것은 열린집합이다. $U_1, \dots, U_{n+1}$의 합집합은 $\mathbb{P}^n(k)$이므로([[projective-space-over-a-field|체 위의 사영공간]]의 (3)의 (ii)) 마지막 문장이 나온다.

(iii) 사영 대수적 집합과 자리스키 위상의 (6)이다.

**2의 증명.** $a \in k^n$에 대하여 $i$째 자리에 $1$을 끼운 열을 $\hat{a}$로 쓰면 $u_i(a) = [\hat{a}]$이다. $F \in S$가 동차다항식이면, $F$의 $X_i$ 자리에 $1$을, 나머지 자리에 차례로 $X_1, \dots, X_n$을 대입한 $F_i^{\flat} \in P$에 대하여 $F(\hat{a}) = F_i^{\flat}(a)$이다. 거꾸로 $f \in P$이고 $d$가 $f$의 받침의 모든 지수 벡터의 전체 차수 이상이면, 동차 부분 $f_{(j)}$의 $X_1, \dots, X_n$ 자리에 $X_i$를 뺀 $S$의 부정원을 차례로 대입하고 $X_i^{d-j}$을 곱해 $0 \le j \le d$에서 더한 $F \in S$는 $d$차 동차다항식이고 $F(\hat{a}) = f(a)$이다.

$\varphi \circ u_i^{-1}$이 정칙이면 점마다 그 둘레에서 $\frac{F}{G}$와 같고, 그 둘레를 $u_i^{-1}$로 옮긴 열린집합에서 $\varphi$는 $F_i^{\flat}$과 $G_i^{\flat}$의 비이다. 거꾸로 $\varphi$가 $p$의 둘레 $U$에서 $a$와 $b$의 비이면, $a$와 $b$에 모두 쓸 수 있는 $d$ 하나로 $F$와 $G$를 만들어 $u_i(U)$에서 $\varphi \circ u_i^{-1} = \frac{F}{G}$를 얻는다. 둘째 조건에는 $i$가 나오지 않는다.

**3의 증명.** $p \in Y$이고 $p$의 둘레인 $X$의 열린집합 $U$에서 $\varphi = \frac{F}{G}$이면, $Y$의 열린집합 $U \cap Y$에서도 그렇다. 둘째 문장에서 한쪽은 방금 보인 것이다. 거꾸로 모든 $\varphi|_U$가 정칙이고 $p \in U \in \mathcal{U}$이면, $p$를 품는 $U$의 열린집합에서 $\varphi$가 동차다항식의 비이고, $U$가 $X$에서 열려 있으므로 그 집합은 $X$에서도 열려 있다(부분공간 위상의 (3)의 (ii)).

**4의 증명.** (i) 상수 $c$는 $\frac{c}{1}$이다. $p$의 둘레 $U$에서 $\varphi = \frac{F}{G}$, $U'$에서 $\varphi' = \frac{F'}{G'}$이면 $U \cap U'$에서
$$
\varphi + \varphi' = \frac{FG' + F'G}{GG'}, \quad \varphi\varphi' = \frac{FF'}{GG'}
$$
이고, 분자와 분모의 차수는 같다. $\varphi$가 $0$이 되지 않으면 $U$에서 $F$도 $0$이 되지 않고 역수는 $\frac{G}{F}$이다.

(ii) $p$의 둘레 $U$에서 $\varphi = \frac{F}{G}$이면 $\{q \in U : \varphi(q) = 0\} = \mathbf{Z}_{\mathbb{P}}(F) \cap U$는 $U$에서 닫혀 있다. 이런 $U$ 전체의 합집합은 $X$이므로 첫 문장이 나온다(사영 대수적 집합과 자리스키 위상의 (5)). $k^1$의 닫힌집합은 유한집합이거나 $k^1$이고(자리스키 위상의 (5)), $c \in k$의 역상은 정칙함수 $\varphi - c$의 영점이다. 따라서 $k^1$의 닫힌집합의 역상은 모두 닫혀 있고 $\varphi$는 연속이다([[continuity-criteria|연속의 판정]]의 (1)).

**5의 증명.** $k[V]$에서 $f^m \ne 0$이므로([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (i)) $k[V]_f$가 정해진다. $D_V(f)$는 $V$의 열린집합이므로 준사영 다양체이고 $f \ne 0$이므로 공집합이 아니다. $k[V]$의 원소는 다항식의 제한이므로 $D_V(f)$로 제한하면 (2)에 의해 정칙함수이다. 이 제한 $\theta : k[V] \to \mathcal{O}(D_V(f))$는 $k$-대수 준동형이고, $\theta(f)$는 $D_V(f)$에서 $0$이 되지 않으므로 (4)의 (i)에 의해 가역원이다. [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)에 따라 두 가지를 보이면 된다.

첫째, $\theta(a) = 0$이면 $fa$는 $V$의 모든 점에서 $0$이므로 $fa = 0$이다.

둘째, $\varphi \in \mathcal{O}(D_V(f))$라 하자. $f(p) = 0$인 모든 $p \in V$에서 $h(p) = 0$이고, 모든 $p \in D_V(f)$에서 $h(p)\varphi(p) = g(p)$이며 $f(p) = 0$인 모든 $p$에서 $g(p) = 0$인 $g \in k[V]$가 있는 $h \in k[V]$ 전체를 $J$라 하자. $J$는 $k[V]$의 아이디얼이다. $\mathbf{Z}_V(J) \subseteq \mathbf{Z}_V(\{f\})$임을 보이자. $p \in D_V(f)$라 하자. (2)에 의해 $p$를 품는 $D_V(f)$의 열린집합 $U$와 $a, b \in k[V]$가 있어 $U$에서 $b$는 $0$이 아니고 $\varphi = ab^{-1}$이다. $U$는 $V$에서도 열려 있으므로 $p \in D_V(c) \subseteq U$인 $c \in k[V]$가 있다(좌표환의 (3)의 (iii)). $h = cb$, $g = ca$로 두자. $D_V(c)$에서 $h\varphi = ca = g$이다. $D_V(c)$ 밖에서는 $c$가 $0$이므로 $h$와 $g$가 모두 $0$이다. 따라서 $h \in J$이고 $h(p) \ne 0$이므로 $p \notin \mathbf{Z}_V(J)$이다.

그러므로 $f$는 $\mathbf{Z}_V(J)$의 모든 점에서 $0$이고, 좌표환의 (6)에 의해 $f \in \operatorname{rad} J$이다. $f^m \in J$인 $m \ge 1$을 잡으면 $D_V(f)$에서 $f^m\varphi = g$인 $g \in k[V]$가 있고 $\varphi = \theta(g)\,\theta(f^m)^{-1}$이다. 따라서 주어진 함수는 동형사상이다. $f = 1$이면 $D_V(f) = V$이고 $k[V]_1 \cong k[V]$이므로([[ring-of-fractions|분수환]]의 (5)) $\mathcal{O}(V) = k[V]$이다.

**6의 증명.** $\psi \in \mathcal{O}_V(U)$의 값이 정하는 함수를 $F_\psi : U \to k$라 하자. [[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 (6)은 함수 $F : U \to k$가 $F_\psi$ 꼴인 것이 정확히 $F$가 점마다 그 둘레에서 $k[V]$의 두 원소의 비일 때이고 그런 $\psi$는 하나뿐이라고 말한다. $k[V]$의 원소는 다항식의 제한이므로 뒤의 조건은 (2)의 조건이다. 따라서 $\psi$에 $F_\psi$를 대응시키는 함수는 $\mathcal{O}_V(U)$에서 $\mathcal{O}(U)$로의 전단사이고, 합과 곱을 지킨다([[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (4)).

**7의 증명.** 반사성과 대칭성은 분명하다. $W$에서 $\varphi = \varphi'$이고 $W'$에서 $\varphi' = \varphi''$이면 $W \cap W'$에서 $\varphi = \varphi''$이므로 $\sim$는 동치관계이다. 같은 까닭으로 싹의 합과 곱은 대표와 무관하고, 값 $\varphi(p)$도 그렇다.

(i) $\mathcal{O}_{X,p}$는 상수의 싹을 품는 가환 $k$-대수이고, 값을 보내는 함수는 전사 $k$-대수 준동형이다. 그 핵 $\mathfrak{m}_{X,p}$는 $1$의 싹을 원소로 갖지 않는 아이디얼이다. $(U, \varphi)$의 싹이 $\mathfrak{m}_{X,p}$에 속하지 않으면 $\varphi(p) \ne 0$이고, $U' = \{q \in U : \varphi(q) \ne 0\}$은 (4)의 (ii)에 의해 $p$를 품는 열린집합이며, (4)의 (i)에 의해 $\varphi|_{U'}$의 역수의 싹이 역원이다. 따라서 $\mathcal{O}_{X,p}$는 국소환이고 $\mathfrak{m}_{X,p}$는 가역원이 아닌 원소 전체이다([[local-ring|국소환]]의 (1)의 (라)).

(ii) $(U, \varphi) \sim (U \cap Y, \varphi|_{U \cap Y})$이고, $Y$의 열린집합은 $X$의 열린집합이므로 $Y$의 쌍은 모두 $X$의 쌍이다. 따라서 두 집합의 동치류는 하나씩 짝지어지고 연산이 같다.

(iii) $\theta : k[V] \to \mathcal{O}_{V,p}$가 $a$를 $(V, a)$의 싹으로 보낸다고 하자. $b(p) \ne 0$이면 $\theta(b)$는 (i)에 의해 가역원이다. (2)와 좌표환의 (3)의 (iii)에 의해, $p$에서의 싹은 모두 어떤 $D_V(c)$ 위에서 $ab^{-1}$과 같은 함수의 싹이므로 $\theta(a)\,\theta(b)^{-1}$이다. $\theta(a) = 0$이면 $p \in D_V(c)$이고 $D_V(c)$에서 $a$가 $0$인 $c \in k[V]$가 있으므로 $ca = 0$이고 $c(p) \ne 0$이다. 따라서 분수환의 보편 성질의 (2)의 (i)에 의해 주어진 함수는 동형사상이다. $V$가 기약이면 $\mathcal{O}_{V,p} \subseteq k(V)$는 $k[V]_{\mathfrak{m}_p}$를 $k(V)$의 부분환으로 본 것이므로(열린집합에서 정칙인 유리함수의 (3)) 마지막 문장이 나온다.

(iv) $p \in U_i$인 $i$를 잡고 $A = u_i^{-1}(X \cap U_i)$, $a = u_i^{-1}(p)$라 하자. (ii)와 (2)에 의해 $\varphi$에 $\varphi \circ u_i$를 대응시키면 $\mathcal{O}_{X,p} \cong \mathcal{O}_{A,a}$이다. $A$는 어떤 대수적 집합 $V$의 열린집합이므로 (ii)와 (iii)에 의해 $\mathcal{O}_{A,a} \cong \mathcal{O}_{V,a} \cong k[V]_{\mathfrak{m}_a}$이다. $k[V]$가 극대 조건을 가지므로(좌표환의 (2)의 (i)) 이 분수환도 그렇다([[ideals-of-a-ring-of-fractions|분수환의 아이디얼]]의 (7)의 (i)).
:::

## 예시와 반례

:::example[두 분수로 적는 정칙함수]
$Q = \mathbf{Z}_{\mathbb{P}}(X_1X_2 - X_3X_4) \subseteq \mathbb{P}^3(k)$이고 $X$를 $Q$의 점 가운데 $x_2$와 $x_4$가 모두 $0$은 아닌 점의 집합이라 합시다. $X$는 준사영 다양체입니다. $x_4 \ne 0$인 점에서는 $\frac{x_1}{x_4}$, $x_2 \ne 0$인 점에서는 $\frac{x_3}{x_2}$을 값으로 하는 함수 $\varphi$는 정칙함수입니다. $x_1x_2 = x_3x_4$이므로 둘 다 쓸 수 있는 점에서 두 값이 같습니다.
:::

:::example[사영직선에서 한 점을 뺀 곳]
$X = \mathbb{P}^1(k) - \{[1 : 0]\}$은 표준 좌표조각 $U_2$이고, $[x : y]$를 $\frac{x}{y}$로 보내는 함수는 정칙함수입니다. $u_2$로 옮기면 $k^1$의 좌표함수 $T$입니다. (5)에 따라 $\mathcal{O}(X)$는 $\frac{x}{y}$의 다항식 전체입니다. 예를 들어 $\frac{x^2 + 9y^2}{y^2}$은 $T^2 + 9$입니다.
:::

:::counterexample[복소켤레는 정칙함수가 아니다]
$k = \mathbb{C}$이고 $\varphi : \mathbb{C}^1 \to \mathbb{C}$가 $\varphi(z) = \overline{z}$라 합시다. $\varphi$가 정칙함수라면 $\varphi(z) - z$도 정칙함수이고, 그 영점의 집합은 (4)의 (ii)에 의해 닫혀 있어야 합니다. 그런데 영점은 실수 전체이고, 이것은 유한집합도 $\mathbb{C}$도 아닙니다.
:::

:::counterexample[준사영 다양체가 아닌 부분집합]
$A = \{(a, b) \in k^2 : a \ne 0\} \cup \{(0, 0)\}$이라 합시다. $A$가 대수적 집합 $V$와 열린집합 $G$의 교집합이라면, $k^2$에서 조밀한 $D(X_1)$이 $V$에 포함되므로 $V = k^2$이고 $A = G$는 열린집합입니다. 그러면 여집합 $\{(0, b) : b \ne 0\}$이 닫혀 있어야 하고, 직선 $\{0\} \times k$로 제한하면 $k - \{0\}$이 $k^1$에서 닫혀 있어야 합니다. $k$는 무한집합이므로 그렇지 않습니다.
:::

:::counterexample[상수가 아닌 정칙함수가 있는 두 점]
$X = \{[1 : 0], [0 : 1]\} \subseteq \mathbb{P}^1(k)$는 닫힌집합입니다. $[x : y]$를 $\frac{y}{x + y}$로 보내는 함수는 $X$의 두 점에서 분모가 $0$이 아니므로 정칙함수이고, 값은 $0$과 $1$입니다. 사영공간의 닫힌집합 위의 정칙함수라도 상수가 아닐 수 있습니다.
:::

## 확인 질문

:::check[원점을 뺀 직선 위의 정칙함수는 어떤 꼴인가?]
$k^1 - \{0\} = D(T)$이므로 (5)에 따라 $\frac{a}{T^m}$($a \in k[T]$, $m \ge 0$) 꼴입니다. 곧 $T$와 $T^{-1}$의 다항식입니다.
:::

:::check[분모가 T² + 1 인 분수 1/(T² + 1) 은 직선 전체에서 정칙함수를 정하는가?]
정하지 않습니다. $k$는 대수적으로 닫혀 있으므로 $c^2 + 1 = 0$인 $c \in k$가 있고, 그 점에서 분모가 $0$입니다. $k = \mathbb{R}$이라면 분모가 $0$이 되는 점이 없습니다. (5)의 $\mathcal{O}(V) = k[V]$에서 $k$가 대수적으로 닫혀 있다는 가정이 필요한 까닭입니다.
:::
