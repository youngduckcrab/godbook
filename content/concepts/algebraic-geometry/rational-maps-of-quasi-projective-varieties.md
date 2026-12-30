---
title: 준사영 다양체의 유리함수체와 유리사상
title_en: Function Fields and Rational Maps of Quasi-Projective Varieties
aliases: [준사영 다양체의 유리함수체, 준사영 다양체의 유리사상, 쌍유리 사상, 유리사상의 정의역, function field of a quasi-projective variety, rational map of quasi-projective varieties, birational equivalence of quasi-projective varieties]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14E05"]
level: undergrad
summary: 기약인 준사영 다양체에서 공집합이 아닌 열린집합 위의 정칙함수를 겹치는 곳에서 같으면 같다고 보면 유리함수체가 된다. 유리함수는 차수가 같은 동차다항식의 비이고 가장 큰 정의역을 갖는다. 같은 방법으로 유리사상을 정하면, 상이 조밀한 유리사상은 유리함수체의 준동형과 짝지어지고, 쌍유리 동치인 것은 유리함수체가 동형인 것과도, 공집합이 아닌 열린집합끼리 동형인 것과도 같다.
requires: [function, equivalence-relation, field, field-of-fractions, ring-homomorphism, finitely-generated-algebra, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, continuous-map, dense-subset, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, function-field-of-an-affine-variety, regular-functions-on-open-subsets, rational-maps-of-affine-varieties, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, images-of-projective-varieties-are-closed]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Definition 1.13 – Remark 1.18 (p.5–6), Definition 1.23 – Theorem 1.25 (p.7), Example 1.31 (p.11)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Definition 1.13 은 유리사상을 더 큰 열린집합으로 넓힐 수 없는 morphism 과 그 열린집합의 쌍으로 정하고, Y = 𝔸¹ 인 경우를 유리함수라 한다. 이 항목은 모든 쌍의 동치류로 정하고 넓힐 수 없는 쌍이 하나 있음을 (2)와 (4)에서 보인다. Remark 1.14 는 상이 조밀할 때의 합성, Definition 1.15 는 역이 있는 유리사상을 birational 이라 하는 것((5)의 (a)), Remark 1.16 은 동차다항식의 열이 정하는 유리사상, Remark 1.17 은 유리함수 전체가 체라는 것, Remark 1.18 은 열린집합의 유리함수체가 같다는 것과 당김을 적는다. Theorem 1.25 는 유리함수체가 동형인 것과 쌍유리 동치인 것이 같다고 적고 증명은 다른 책을 인용한다. (5)의 (a)와 (b)의 동치이다. Example 1.31 은 ℙ² 과 ℙ¹ × ℙ¹ 사이의 쌍유리 사상과 그 역을 식으로 준다. (6)의 (ii)의 n = m = 1 인 경우이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, Remark 3.9 (p.11). 15절, Definition 15.3, Remark 15.4 (p.67)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Remark 3.9 는 다양체를 덮는 아핀 조각의 좌표환의 분수체가 모두 같다는 것을 증명 없이 적는다. Definition 15.3 은 유리함수체가 ℂ 의 확대로 동형인 것을 쌍유리 동치의 정의로 하고, Remark 15.4 는 동형인 열린집합이 있다는 조건과 같다고 증명 없이 적는다. (5)가 이것을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $X$, $Y$, $T$가 [[irreducible-topological-space|기약]]인 준사영 다양체라 하자. 준사영 다양체, $\mathcal{O}(X)$, $\mathcal{O}_{X,p}$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 동형과 아핀은 [[regular-map|정칙사상]]의 것이다. $\mathbb{P}^n(k)$는 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. "$k$ 위의 준동형"은 $1$을 $1$로 보내고 $k$의 원소를 움직이지 않는 [[ring-homomorphism|환 준동형]]을 뜻한다.

**유리함수체.** $X$의 공집합이 아닌 열린집합 $U$와 $\varphi \in \mathcal{O}(U)$의 순서쌍 $(U, \varphi)$ 전체에서, $\varphi$와 $\varphi'$이 $U \cap U'$에서 같을 때 $(U, \varphi) \sim (U', \varphi')$이라 하자. 이것은 [[equivalence-relation|동치관계]]이다. 동치류를 $X$ 위의 **유리함수**(rational function)라 하고, 유리함수 전체의 집합을 $k(X)$로 쓴다. $f \in k(X)$에 속하는 쌍 $(U, \varphi)$의 $U$ 전체의 합집합을 $f$의 **정의역** $\operatorname{Dom} f$라 하고, $p \in U$인 $(U, \varphi) \in f$에 대하여 $f(p) = \varphi(p)$로 쓴다.

**유리사상.** $X$의 공집합이 아닌 열린집합 $U$와 정칙사상 $\varphi : U \to Y$의 순서쌍 $(U, \varphi)$ 전체에서도 같은 방법으로 동치관계를 정한다. 동치류를 $X$에서 $Y$로의 **유리사상**(rational map)이라 하고 $\Phi : X \dashrightarrow Y$로 쓴다. 정의역 $\operatorname{Dom} \Phi$와 값 $\Phi(p)$도 같은 방법으로 정한다. $\{\Phi(p) : p \in \operatorname{Dom} \Phi\}$가 $Y$에서 [[dense-subset|조밀할]] 때 $\Phi$의 **상이 조밀하다**(dominant)고 한다.

다음이 성립한다.

1. (체)
   - (i) $U \cap U'$에서 더하고 곱하는 연산으로 $k(X)$는 상수함수의 류를 $k$의 원소로 보아 $k$를 품는 [[field|체]]이다. 이 체를 $X$의 **유리함수체**(function field)라 한다.
   - (ii) $U$가 $X$의 공집합이 아닌 열린집합이면 $(U', \varphi)$의 류를 $(U', \varphi)$의 류로 보내는 함수 $k(U) \to k(X)$는 $k$ 위의 체의 동형사상이다.
   - (iii) $V$가 기약인 대수적 집합이면, [[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 원소를 그 정의역과 값이 정하는 류로 보내는 함수는 그 항목의 $k(V)$에서 이 항목의 $k(V)$로의 $k$ 위의 체의 동형사상이고, 정의역과 값을 보존한다.
2. (가장 큰 정의역) $f \in k(X)$라 하자.
   - (i) $\operatorname{Dom} f$는 $X$의 공집합이 아닌 열린집합이고 $f(p)$는 쌍과 무관하게 정해진다. $p$를 $f(p)$로 보내는 함수는 $\operatorname{Dom} f$ 위의 정칙함수이고, $\operatorname{Dom} f$와 이 함수의 쌍은 $f$에 속한다.
   - (ii) $U$가 $X$의 공집합이 아닌 열린집합이면, $\varphi$를 $(U, \varphi)$의 류로 보내는 함수 $\mathcal{O}(U) \to k(X)$는 단사인 $k$-대수 준동형이고 상은 $\{f \in k(X) : U \subseteq \operatorname{Dom} f\}$이다.
   - (iii) $p \in X$이면, 싹을 그 쌍의 류로 보내는 함수 $\mathcal{O}_{X,p} \to k(X)$는 단사인 $k$-대수 준동형이고 상은 $\{f \in k(X) : p \in \operatorname{Dom} f\}$이다.
3. (동차다항식의 비) $X \subseteq \mathbb{P}^n(k)$이고, $F, G \in k[X_1, \dots, X_{n+1}]$이 차수가 같은 동차다항식이며 $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(G)$라 하자. $X - \mathbf{Z}_{\mathbb{P}}(G)$와, $[v]$를 $F(v)G(v)^{-1}$로 보내는 함수의 쌍의 류를 $F/G \in k(X)$로 쓴다. $k(X)$의 원소는 모두 이 꼴이고, $p \in \operatorname{Dom} f$인 것은 정확히 $f = F/G$이고 $p \notin \mathbf{Z}_{\mathbb{P}}(G)$인 $F, G$가 있을 때이다. $F/G = F'/G'$인 것은 정확히 $FG' - F'G$가 $X$의 모든 점에서 $0$일 때이다.
4. (유리사상) $\Phi : X \dashrightarrow Y$가 유리사상이라 하자.
   - (i) (정의역) $\operatorname{Dom} \Phi$는 $X$의 공집합이 아닌 열린집합이고, $p$를 $\Phi(p)$로 보내는 함수 $\operatorname{Dom} \Phi \to Y$는 정칙사상이며 $\Phi$에 속한다. $Y$가 준사영 다양체 $Y'$의 닫힌집합이고 $\Psi : X \dashrightarrow Y'$이 유리사상이며 $\operatorname{Dom} \Psi$에 들어 있는 공집합이 아닌 열린집합의 모든 점에서 값이 $Y$에 속하면, $\operatorname{Dom} \Psi$의 모든 점에서 값이 $Y$에 속한다. 이때 $\Psi$는 정의역이 같은 유리사상 $X \dashrightarrow Y$로 볼 수 있다.
   - (ii) (아핀공간으로) $Y$가 $k^m$의 대수적 집합이면, $\Phi$는 $k(X)$의 원소의 열 $(f_1, \dots, f_m)$으로 정해진다. 곧 $\operatorname{Dom} \Phi = \operatorname{Dom} f_1 \cap \cdots \cap \operatorname{Dom} f_m$($m = 0$이면 $X$)이고 $\Phi(p) = (f_1(p), \dots, f_m(p))$이다. 거꾸로 $k(X)$의 원소의 열은 유리사상 $X \dashrightarrow k^m$을 정한다. $X$도 대수적 집합이면 유리사상 $X \dashrightarrow Y$와 그 정의역, 값, 상이 조밀하다는 것은 [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 것과 같다.
   - (iii) (사영공간으로) $f_1, \dots, f_{m+1} \in k(X)$가 모두 $0$은 아니면, 모든 $f_j$가 값을 갖고 그 값이 모두 $0$은 아닌 점 $p$를 $[f_1(p) : \cdots : f_{m+1}(p)]$로 보내는 정칙사상은 유리사상 $[f_1 : \cdots : f_{m+1}] : X \dashrightarrow \mathbb{P}^m(k)$를 정한다. 유리사상 $X \dashrightarrow \mathbb{P}^m(k)$는 모두 이 꼴이다. $[f_1 : \cdots : f_{m+1}] = [f_1' : \cdots : f_{m+1}']$인 것은 정확히 모든 $j$에서 $f_j' = gf_j$인 $g \in k(X)$, $g \ne 0$이 있을 때이다. $p$가 $[f_1 : \cdots : f_{m+1}]$의 정의역에 속하는 것은 정확히, 모든 $gf_j$가 $p$에서 값을 갖고 그 값이 모두 $0$은 아닌 $g \in k(X)$, $g \ne 0$이 있을 때이다. $X \subseteq \mathbb{P}^n(k)$이고 $F_1, \dots, F_{m+1}$이 차수가 같은 동차다항식이며 $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_{m+1})$이면, $[v]$를 $[F_1(v) : \cdots : F_{m+1}(v)]$로 보내는 정칙사상도 유리사상 $X \dashrightarrow \mathbb{P}^m(k)$를 정하고, 이것을 $[F_1 : \cdots : F_{m+1}]$로 쓴다.
   - (iv) (합성과 준동형) $\Phi$의 상이 조밀하다고 하자. $\Psi : Y \dashrightarrow T$가 유리사상이면 $\Phi(p) \in \operatorname{Dom} \Psi$인 $p \in \operatorname{Dom} \Phi$ 전체는 $X$의 공집합이 아닌 열린집합이고, 그 위에서 $p$를 $\Psi(\Phi(p))$로 보내는 정칙사상이 유리사상 $\Psi \circ \Phi : X \dashrightarrow T$를 정한다. $\Psi$의 상도 조밀하면 $\Psi \circ \Phi$의 상도 조밀하다. $f \in k(Y)$에 $f \circ \Phi$를 대응시키는 $\Phi^* : k(Y) \to k(X)$는 $k$ 위의 준동형이고 $(\Psi \circ \Phi)^* = \Phi^* \circ \Psi^*$이다. $\Phi$에 $\Phi^*$를 대응시키는 함수는 상이 조밀한 유리사상 $X \dashrightarrow Y$ 전체에서 $k$ 위의 준동형 $k(Y) \to k(X)$ 전체로 가는 전단사이다.
5. (쌍유리 동치) 다음은 서로 같다. 이것이 성립할 때 $X$와 $Y$가 **쌍유리 동치**(birationally equivalent)라 하고, (a)의 $\Phi$를 **쌍유리 사상**(birational map)이라 한다.
   - (a) 상이 조밀한 유리사상 $\Phi : X \dashrightarrow Y$와 $\Psi : Y \dashrightarrow X$가 있어 $\Psi \circ \Phi$와 $\Phi \circ \Psi$가 항등함수의 류이다.
   - (b) $k$ 위의 체의 동형사상 $k(Y) \to k(X)$가 있다.
   - (c) $X$의 공집합이 아닌 열린집합 $U$와 $Y$의 공집합이 아닌 열린집합 $U'$이 있어 $U \cong U'$이다.

   (c)의 $U$와 $U'$은 아핀으로 잡을 수 있다. 상이 조밀한 유리사상 $\Phi : X \dashrightarrow Y$가 쌍유리 사상인 것은 정확히 $\Phi^*$가 전사일 때이고, 이때 $\Phi$가 $U$에서 $U'$으로의 동형사상이 되는 공집합이 아닌 아핀 열린집합 $U \subseteq \operatorname{Dom} \Phi$와 $U' \subseteq Y$가 있다. $X$가 어떤 $d \ge 0$에서 $k^d$와 쌍유리 동치일 때 $X$를 **유리 다양체**(rational variety)라 한다. $X$와 $Y$가 대수적 집합이면 이 말들의 뜻은 유리사상과 쌍유리 동치의 것과 같다.
6. (예)
   - (i) $X$는 $X$의 공집합이 아닌 열린집합과 쌍유리 동치이다. $X \subseteq \mathbb{P}^n(k)$이면 $X$는 그 폐포 $\overline{X}$와 쌍유리 동치이다. $\mathbb{P}^n(k)$는 $k^n$과 쌍유리 동치이고 $k(\mathbb{P}^n(k))$는 $k(X_1, \dots, X_n)$과 $k$ 위에서 동형이다.
   - (ii) $X$와 $X'$, $Y$와 $Y'$이 쌍유리 동치이면 $X \times Y$와 $X' \times Y'$도 쌍유리 동치이다. 특히 $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$는 $\mathbb{P}^{n+m}(k)$와 쌍유리 동치이다. 곱은 [[segre-embedding-and-products|세그레 매장과 곱]]의 것이다.
:::

:::english
Let $k$ be an algebraically closed field and $X$, $Y$, $T$ irreducible quasi-projective varieties. Quasi-projective varieties, $\mathcal{O}(X)$ and $\mathcal{O}_{X,p}$ are those of regular functions on quasi-projective varieties; regular maps, isomorphisms and affine varieties are those of regular maps. $\mathbb{P}^n(k)$ is that of projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ that of projective algebraic sets. A "homomorphism over $k$" is a ring homomorphism sending $1$ to $1$ and fixing the elements of $k$.

**The function field.** On the pairs $(U, \varphi)$ of a nonempty open subset $U$ of $X$ and $\varphi \in \mathcal{O}(U)$, let $(U, \varphi) \sim (U', \varphi')$ when $\varphi$ and $\varphi'$ agree on $U \cap U'$. This is an equivalence relation. A class is called a **rational function** on $X$, and the set of all rational functions is written $k(X)$. The union of all $U$ of the pairs $(U, \varphi)$ in $f \in k(X)$ is the **domain** $\operatorname{Dom} f$ of $f$, and we write $f(p) = \varphi(p)$ for $(U, \varphi) \in f$ with $p \in U$.

**Rational maps.** An equivalence relation is defined in the same way on the pairs $(U, \varphi)$ of a nonempty open subset $U$ of $X$ and a regular map $\varphi : U \to Y$. A class is called a **rational map** from $X$ to $Y$ and written $\Phi : X \dashrightarrow Y$. The domain $\operatorname{Dom} \Phi$ and the value $\Phi(p)$ are defined in the same way. $\Phi$ is **dominant** if $\{\Phi(p) : p \in \operatorname{Dom} \Phi\}$ is dense in $Y$.

The following hold.

1. (A field)
   - (i) With addition and multiplication on $U \cap U'$, $k(X)$ is a field containing $k$, where classes of constant functions are regarded as elements of $k$. This field is called the **function field** of $X$.
   - (ii) If $U$ is a nonempty open subset of $X$, the function $k(U) \to k(X)$ sending the class of $(U', \varphi)$ to the class of $(U', \varphi)$ is an isomorphism of fields over $k$.
   - (iii) If $V$ is an irreducible algebraic set, the function sending an element of the function field of an irreducible algebraic set to the class determined by its domain and values is an isomorphism of fields over $k$ from the $k(V)$ of that item to the $k(V)$ of this one, and it preserves domains and values.
2. (The largest domain) Let $f \in k(X)$.
   - (i) $\operatorname{Dom} f$ is a nonempty open subset of $X$, and $f(p)$ does not depend on the pair. The function sending $p$ to $f(p)$ is a regular function on $\operatorname{Dom} f$, and the pair of $\operatorname{Dom} f$ and this function belongs to $f$.
   - (ii) If $U$ is a nonempty open subset of $X$, the function $\mathcal{O}(U) \to k(X)$ sending $\varphi$ to the class of $(U, \varphi)$ is an injective $k$-algebra homomorphism with image $\{f \in k(X) : U \subseteq \operatorname{Dom} f\}$.
   - (iii) If $p \in X$, the function $\mathcal{O}_{X,p} \to k(X)$ sending a germ to the class of its pair is an injective $k$-algebra homomorphism with image $\{f \in k(X) : p \in \operatorname{Dom} f\}$.
3. (Quotients of homogeneous polynomials) Let $X \subseteq \mathbb{P}^n(k)$ and let $F, G \in k[X_1, \dots, X_{n+1}]$ be homogeneous polynomials of the same degree with $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(G)$. We write $F/G \in k(X)$ for the class of the pair of $X - \mathbf{Z}_{\mathbb{P}}(G)$ and the function sending $[v]$ to $F(v)G(v)^{-1}$. Every element of $k(X)$ has this form, and $p \in \operatorname{Dom} f$ if and only if there are $F, G$ with $f = F/G$ and $p \notin \mathbf{Z}_{\mathbb{P}}(G)$. $F/G = F'/G'$ if and only if $FG' - F'G$ is $0$ at every point of $X$.
4. (Rational maps) Let $\Phi : X \dashrightarrow Y$ be a rational map.
   - (i) (The domain) $\operatorname{Dom} \Phi$ is a nonempty open subset of $X$, and the function $\operatorname{Dom} \Phi \to Y$ sending $p$ to $\Phi(p)$ is a regular map and belongs to $\Phi$. If $Y$ is a closed subset of a quasi-projective variety $Y'$ and $\Psi : X \dashrightarrow Y'$ is a rational map whose values lie in $Y$ at every point of some nonempty open set contained in $\operatorname{Dom} \Psi$, then its values lie in $Y$ at every point of $\operatorname{Dom} \Psi$. In this case $\Psi$ can be regarded as a rational map $X \dashrightarrow Y$ with the same domain.
   - (ii) (Into affine space) If $Y$ is an algebraic set in $k^m$, then $\Phi$ is determined by a sequence $(f_1, \dots, f_m)$ of elements of $k(X)$: $\operatorname{Dom} \Phi = \operatorname{Dom} f_1 \cap \cdots \cap \operatorname{Dom} f_m$ ($X$ if $m = 0$) and $\Phi(p) = (f_1(p), \dots, f_m(p))$. Conversely, a sequence of elements of $k(X)$ defines a rational map $X \dashrightarrow k^m$. If $X$ is also an algebraic set, then rational maps $X \dashrightarrow Y$, their domains and values, and dominance are the same as those of rational maps and birational equivalence.
   - (iii) (Into projective space) If $f_1, \dots, f_{m+1} \in k(X)$ are not all $0$, the regular map sending a point $p$ at which all $f_j$ have values, not all $0$, to $[f_1(p) : \cdots : f_{m+1}(p)]$ defines a rational map $[f_1 : \cdots : f_{m+1}] : X \dashrightarrow \mathbb{P}^m(k)$. Every rational map $X \dashrightarrow \mathbb{P}^m(k)$ has this form. $[f_1 : \cdots : f_{m+1}] = [f_1' : \cdots : f_{m+1}']$ if and only if there is $g \in k(X)$, $g \ne 0$, with $f_j' = gf_j$ for all $j$. A point $p$ belongs to the domain of $[f_1 : \cdots : f_{m+1}]$ if and only if there is $g \in k(X)$, $g \ne 0$, such that all $gf_j$ have values at $p$ and these are not all $0$. If $X \subseteq \mathbb{P}^n(k)$ and $F_1, \dots, F_{m+1}$ are homogeneous polynomials of the same degree with $X \not\subseteq \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_{m+1})$, then the regular map sending $[v]$ to $[F_1(v) : \cdots : F_{m+1}(v)]$ also defines a rational map $X \dashrightarrow \mathbb{P}^m(k)$, written $[F_1 : \cdots : F_{m+1}]$.
   - (iv) (Composition and homomorphisms) Let $\Phi$ be dominant. If $\Psi : Y \dashrightarrow T$ is a rational map, the set of all $p \in \operatorname{Dom} \Phi$ with $\Phi(p) \in \operatorname{Dom} \Psi$ is a nonempty open subset of $X$, and the regular map on it sending $p$ to $\Psi(\Phi(p))$ defines a rational map $\Psi \circ \Phi : X \dashrightarrow T$. If $\Psi$ is also dominant, so is $\Psi \circ \Phi$. The function $\Phi^* : k(Y) \to k(X)$ assigning $f \circ \Phi$ to $f \in k(Y)$ is a homomorphism over $k$, and $(\Psi \circ \Phi)^* = \Phi^* \circ \Psi^*$. Assigning $\Phi^*$ to $\Phi$ is a bijection from the set of dominant rational maps $X \dashrightarrow Y$ to the set of homomorphisms $k(Y) \to k(X)$ over $k$.
5. (Birational equivalence) The following are equivalent. When they hold, $X$ and $Y$ are **birationally equivalent**, and $\Phi$ of (a) is a **birational map**.
   - (a) There are dominant rational maps $\Phi : X \dashrightarrow Y$ and $\Psi : Y \dashrightarrow X$ such that $\Psi \circ \Phi$ and $\Phi \circ \Psi$ are the classes of the identity functions.
   - (b) There is an isomorphism of fields $k(Y) \to k(X)$ over $k$.
   - (c) There are a nonempty open subset $U$ of $X$ and a nonempty open subset $U'$ of $Y$ with $U \cong U'$.

   $U$ and $U'$ in (c) can be taken affine. A dominant rational map $\Phi : X \dashrightarrow Y$ is a birational map if and only if $\Phi^*$ is surjective, and in this case there are nonempty affine open sets $U \subseteq \operatorname{Dom} \Phi$ and $U' \subseteq Y$ such that $\Phi$ is an isomorphism from $U$ to $U'$. $X$ is a **rational variety** if it is birationally equivalent to $k^d$ for some $d \ge 0$. If $X$ and $Y$ are algebraic sets, these terms have the same meaning as in rational maps and birational equivalence.
6. (Examples)
   - (i) $X$ is birationally equivalent to each of its nonempty open subsets. If $X \subseteq \mathbb{P}^n(k)$, then $X$ is birationally equivalent to its closure $\overline{X}$. $\mathbb{P}^n(k)$ is birationally equivalent to $k^n$, and $k(\mathbb{P}^n(k))$ is isomorphic to $k(X_1, \dots, X_n)$ over $k$.
   - (ii) If $X$ and $X'$, and $Y$ and $Y'$, are birationally equivalent, then so are $X \times Y$ and $X' \times Y'$. In particular $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$ is birationally equivalent to $\mathbb{P}^{n+m}(k)$. Products are those of the Segre embedding and products.
:::

## 직관

아핀에서는 좌표환의 분수체를 유리함수체로 삼았습니다. 사영 다양체에서는 이 방법을 쓸 수 없습니다. 기약인 사영 다양체 전체에서 정의된 정칙함수는 상수뿐이어서 분수를 만들 재료가 없기 때문입니다. 그래서 순서를 뒤집습니다. 처음부터 "어떤 열린집합에서만 정의된 정칙함수"를 재료로 삼고, 두 함수가 겹치는 곳에서 같으면 같은 것으로 봅니다. 기약인 공간에서는 공집합이 아닌 열린집합 둘이 언제나 만나고 어느 것이나 조밀하므로, 작은 열린집합에서의 값이 함수를 끝까지 정합니다.

이렇게 정하면 $X$의 어느 조각에서 계산하든 결과가 같습니다. $X$를 공집합이 아닌 아핀 열린집합 하나로 바꾸면 이미 아는 분수체로 돌아가고, 사영공간 안에서 보면 차수가 같은 동차다항식의 비가 됩니다.

유리사상도 같은 생각입니다. 사영공간으로 가는 유리사상을 적을 때에는 새로운 자유가 하나 있습니다. $[f_1 : \cdots : f_{m+1}]$에 $0$이 아닌 유리함수를 한꺼번에 곱해도 같은 사상입니다. 그래서 처음의 식으로는 뜻이 없던 점에서도, 알맞은 $g$를 곱하면 값이 생기는 일이 있습니다.

## 증명

:::idea
기약이라는 가정은 "공집합이 아닌 열린집합 $W$에서 정의된 두 정칙사상이 $W$의 공집합이 아닌 열린 부분집합에서 같으면 $W$에서 같다"는 꼴로만 쓰인다. (4)의 (iv)에서 준동형으로부터 유리사상을 만들 때는 $Y$를 아핀 열린집합으로 바꾸고, 좌표함수의 상을 좌표로 삼는다.
:::

:::hint
동치관계의 추이성: $\varphi$와 $\varphi''$이 $U \cap U' \cap U''$에서 같다는 것까지는 바로 나옵니다. $U \cap U''$의 나머지 점에서는 왜 같을까요?
:::

:::hint
(4)의 (iv) 준동형 $\theta : k(Y) \to k(X)$가 주어지면 $Y$의 아핀 열린집합의 좌표함수 $y_j$에 대하여 $g_j = \theta(y_j)$를 좌표로 하는 사상을 생각하세요. 상이 조밀하다는 것은 $\theta$가 단사라는 데서 나옵니다.
:::

:::hint
(5) (a)에서 (c)로 갈 때, $U = \{p \in \operatorname{Dom} \Phi : \Phi(p) \in \operatorname{Dom} \Psi\}$로 두고 $\Phi(U)$가 무엇에 들어가는지 보세요.
:::

:::proof
**(가)** $W$가 $X$의 공집합이 아닌 열린집합이고 $\varphi, \psi : W \to Y$가 정칙사상이며 $W$의 공집합이 아닌 열린 부분집합 $W_0$에서 같으면 $\varphi = \psi$이다. $W$는 기약이고 $W_0$은 $W$에서 조밀하므로([[irreducible-topological-space|기약인 위상공간]]의 (4)) [[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (1)에서 나온다. 정칙함수는 $k^1$로의 정칙사상이므로(정칙사상의 (2)) 정칙함수에도 쓸 수 있다. 또 $X$의 공집합이 아닌 유한 개의 열린집합의 교집합은 공집합이 아니다(기약인 위상공간의 (2)).

**동치관계.** 반사와 대칭은 분명하다. $(U, \varphi) \sim (U', \varphi')$이고 $(U', \varphi') \sim (U'', \varphi'')$이면 $\varphi$와 $\varphi''$은 $U \cap U' \cap U''$에서 같고, (가)에 의해 $U \cap U''$에서 같다. 유리사상에서도 같다.

**2의 (i)과 4의 (i)의 앞부분의 증명.** 한 동치류에 속하는 두 쌍은 겹치는 곳에서 같으므로 값은 쌍과 무관하고, 정의역 위의 함수 하나가 정해진다. 이 함수는 정의역을 덮는 열린집합마다 정칙이므로 정칙함수, 정칙사상이다(준사영 다양체의 정칙함수의 (3), 정칙사상의 (1)의 (iii)). 그 쌍은 류의 모든 쌍과 겹치는 곳에서 같으므로 그 류에 속한다.

**1의 증명.** (i) $f$와 $g$를 $(U, \varphi)$와 $(U', \psi)$의 류라 하면 $U \cap U'$에서의 $\varphi + \psi$와 $\varphi\psi$는 정칙함수이고, 쌍을 바꾸면 더 작은 공집합이 아닌 열린집합에서 같으므로 그 류는 같다. 환의 공리는 공통의 열린집합에서의 값으로 확인된다. 상수함수의 류를 대응시키는 $k \to k(X)$는 $1$을 $1$로 보내고, $X \ne \emptyset$이므로 $k(X)$에서 $1 \ne 0$이고 이 함수는 단사이다. $f \ne 0$이면 $\varphi$는 $0$인 함수가 아니므로 $U_0 = \{p \in U : \varphi(p) \ne 0\}$은 공집합이 아닌 열린집합이고, $\varphi^{-1}$은 $U_0$에서 정칙이다(준사영 다양체의 정칙함수의 (4)). $(U_0, \varphi^{-1})$의 류가 $f$의 역원이다.

(ii) $U$의 공집합이 아닌 열린집합은 $X$에서도 열려 있고, $U$에서의 동치와 $X$에서의 동치는 같은 조건이다. 따라서 이 함수는 잘 정해지고 단사이며 연산을 보존한다. $(U', \varphi)$의 류는 $(U' \cap U, \varphi|_{U' \cap U})$의 류와 같으므로 전사이다.

(iii) 그 항목의 $\Phi_0 \in k(V)$에 대하여 $p$를 $\Phi_0(p)$로 보내는 함수는 $\operatorname{Dom} \Phi_0$에서 정칙함수이다(준사영 다양체의 정칙함수의 (6)). 값은 연산을 보존하므로(기약인 대수적 집합의 유리함수체의 (4)) 이 대응은 $1$을 $1$로 보내는 $k$ 위의 준동형이고, 체 사이의 준동형이므로 단사이다. $(U, \varphi)$가 이 항목의 쌍이면 $\varphi$는 $U$에서 정칙인 $\Phi_0$의 값이므로(준사영 다양체의 정칙함수의 (6)) 전사이고 $U \subseteq \operatorname{Dom} \Phi_0$이다. 따라서 정의역과 값도 보존된다.

**2의 나머지의 증명.** (ii) $(U, \varphi) \sim (U, \varphi')$이면 $\varphi = \varphi'$이므로 단사이다. $U \subseteq \operatorname{Dom} f$이면 $f$는 (i)의 함수를 $U$로 제한한 것의 류이다. 거꾸로 $(U, \varphi) \in f$이면 $U \subseteq \operatorname{Dom} f$이다. (iii) $p \in U \cap U'$일 때, $\varphi$와 $\varphi'$이 $p$를 원소로 갖는 어떤 열린집합에서 같은 것과 $U \cap U'$에서 같은 것은 (가)에 의해 같은 조건이다. 따라서 이 함수는 잘 정해지고 단사이다. 상은 $p \in U$인 쌍 $(U, \varphi)$를 갖는 류 전체이다.

**3의 증명.** $X - \mathbf{Z}_{\mathbb{P}}(G)$는 공집합이 아닌 열린집합이고 그 위의 $F/G$의 값은 정칙함수이다. $f \in k(X)$이고 $p \in \operatorname{Dom} f$이면 정칙함수의 정의에 의해 $p$를 원소로 갖는 열린집합 $U$와 차수가 같은 동차다항식 $F$, $G$가 있어 $U$에서 $G$는 $0$이 되지 않고 $f$의 값은 $F(v)G(v)^{-1}$이다. 따라서 $f = F/G$이고 $p \notin \mathbf{Z}_{\mathbb{P}}(G)$이다. $\operatorname{Dom} f$는 공집합이 아니므로 모든 $f$가 이 꼴이다. $G(p) \ne 0$이면 $p \in \operatorname{Dom}(F/G)$인 것은 정의이다. $F/G = F'/G'$인 것은 정확히 $FG' - F'G$가 공집합이 아닌 열린집합 $X - \mathbf{Z}_{\mathbb{P}}(GG')$에서 $0$일 때이다. 이 열린집합은 $X$에서 조밀하고 동차다항식 $FG' - F'G$의 영점은 닫혀 있으므로, 이것은 $X$ 전체에서 $0$이라는 것과 같다.

**4의 증명.** (i)의 뒷부분: $\{p \in \operatorname{Dom} \Psi : \Psi(p) \in Y\}$는 연속함수에 의한 닫힌집합의 역상이므로 $\operatorname{Dom} \Psi$에서 닫혀 있고, 공집합이 아닌 열린집합을 품으므로 조밀하다. 따라서 $\operatorname{Dom} \Psi$ 전체이다. $\operatorname{Dom} \Psi$에서 $Y$로의 함수로 보아도 정칙사상이고(정칙사상의 (1)의 (ii)), $Y$로의 정칙사상은 $Y'$으로의 정칙사상이기도 하므로 정의역은 같다.

(ii) $(U, \varphi) \in \Phi$이면 $\varphi$의 좌표 $\varphi_1, \dots, \varphi_m$은 $U$에서 정칙함수이다(정칙사상의 (2)). 그 류를 $f_1, \dots, f_m$이라 하면 쌍과 무관하고 $\operatorname{Dom} \Phi \subseteq \bigcap_j \operatorname{Dom} f_j$이다. 거꾸로 $f_1, \dots, f_m \in k(X)$이면 $W = \bigcap_j \operatorname{Dom} f_j$는 공집합이 아닌 열린집합이고 $p$를 $(f_1(p), \dots, f_m(p))$로 보내는 함수 $W \to k^m$은 정칙사상이다. 이 열이 $\Phi$에서 온 것이면 $\operatorname{Dom} \Phi$에서 값이 $Y$에 속하므로 (i)에 의해 $W$에서도 그렇다. 따라서 $W \subseteq \operatorname{Dom} \Phi$이다. $X$가 대수적 집합이면 (1)의 (iii)에 의해 $k(X)$, 정의역, 값이 그 항목의 것과 같고, 그 항목의 유리사상은 정의역의 모든 점에서 값이 $Y$에 속하는 열이므로 두 뜻이 같다.

(iii) $f_j \ne 0$인 $j$에서 $f_j$의 값이 $0$이 아닌 점은 공집합이 아닌 열린집합을 이루므로, 진술의 점 $p$ 전체는 공집합이 아닌 열린집합이다. 그 위의 함수는 정칙사상이다(정칙사상의 (3)). 거꾸로 $(U, \varphi) \in \Phi$이고 $p \in U$이면 정칙사상의 (3)의 (나)에 의해 $p$를 원소로 갖는 열린집합에서 $\varphi = [g_1 : \cdots : g_{m+1}]$이고 $g_j$는 정칙함수이다. $g_j$의 류를 $f_j$라 하면 모두 $0$은 아니고 $\Phi = [f_1 : \cdots : f_{m+1}]$이다.

$f_j' = gf_j$이고 $g \ne 0$이면 공집합이 아닌 열린집합에서 두 점이 같으므로 두 유리사상은 같다. 거꾸로 두 유리사상이 같다고 하자. $f_j \ne 0$인 $j$를 잡으면 공집합이 아닌 열린집합 $W$의 모든 점에서 두 열은 값을 갖고 비례하며 $f_j$의 값은 $0$이 아니다. 따라서 $f_j'$의 값도 $0$이 아니고, 모든 $i$에서 $f_i'f_j = f_if_j'$이 $W$에서, 따라서 $k(X)$에서 성립한다. $g = f_j'/f_j$로 두면 $f_i' = gf_i$이다.

$g \ne 0$이고 모든 $gf_j$가 $p$에서 값을 가지며 그 값이 모두 $0$은 아니면 $p$는 $[gf_1 : \cdots : gf_{m+1}] = [f_1 : \cdots : f_{m+1}]$의 정의역에 속한다. 거꾸로 $p$가 정의역에 속하면 위에서처럼 $p$의 근방에서 정칙인 $g_1, \dots, g_{m+1}$로 적을 수 있고, 방금 보인 것에 의해 $g_j$의 류는 어떤 $g \ne 0$에 대한 $gf_j$이다. 마지막 문장의 함수는 공집합이 아닌 열린집합 $X - \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_{m+1})$에서 정칙사상이다(정칙사상의 (3)).

(iv) *합성.* 상이 조밀하므로 $\Phi(\operatorname{Dom} \Phi)$는 공집합이 아닌 열린집합 $\operatorname{Dom} \Psi$와 만난다. 따라서 $U = \{p \in \operatorname{Dom} \Phi : \Phi(p) \in \operatorname{Dom} \Psi\}$는 공집합이 아닌 열린집합이고, 그 위의 합성은 정칙사상이다. $U$는 $\operatorname{Dom} \Phi$에서 조밀하고 $\Phi$는 $\operatorname{Dom} \Phi$에서 연속이므로 $\Phi(\operatorname{Dom} \Phi) \subseteq \overline{\Phi(U)}$이고, 따라서 $\Phi(U)$는 $Y$에서 조밀하다. (이 논의는 $\operatorname{Dom} \Phi$의 공집합이 아닌 열린집합이면 무엇에나 쓸 수 있다.) $\Phi(U)$는 $\operatorname{Dom} \Psi$에서도 조밀하므로 같은 까닭으로 $\Psi(\Phi(U))$의 폐포는 $\Psi(\operatorname{Dom} \Psi)$를 품고, $\Psi$의 상이 조밀하면 $T$이다.

*준동형.* $f \in k(Y)$는 $Y$에서 $k^1$로의 유리사상이므로 $\Phi^*(f) = f \circ \Phi \in k(X)$가 정해진다. 공통의 공집합이 아닌 열린집합에서 값을 보면 $\Phi^*$는 합과 곱과 $k$의 원소를 보존하고, $(\Psi \circ \Phi)^* = \Phi^* \circ \Psi^*$이다.

*전단사.* $Y$의 공집합이 아닌 아핀 열린집합 $Y_0$과(조밀한 집합에서 같은 정칙사상과 아핀 열린집합의 (2)의 (i)) 대수적 집합 $W \subseteq k^m$으로의 동형사상 $\alpha : Y_0 \to W$를 잡는다. $Y_0$은 기약이므로 $W$도 기약이다. $\alpha$의 좌표를 $y_1, \dots, y_m \in \mathcal{O}(Y_0) \subseteq k(Y)$라 하자. (1)에 의해 $k(Y)$는 $k(Y_0)$이고, 동형사상 $\alpha$에 의해 $k(W)$와 같으므로, $k(Y)$의 원소는 모두 $m$변수 다항식 $a$, $b$에 대한 $a(y_1, \dots, y_m)/b(y_1, \dots, y_m)$의 꼴이다.

$\Phi_1$, $\Phi_2$의 상이 조밀하고 $\Phi_1^* = \Phi_2^*$라 하자. $U$를 $\operatorname{Dom} \Phi_1 \cap \operatorname{Dom} \Phi_2$의 점 가운데 두 값이 모두 $Y_0$에 속하는 것 전체라 하면 $U$는 공집합이 아닌 열린집합이고, $U$에서 $y_j \circ \Phi_1 = y_j \circ \Phi_2$이다. 따라서 $\alpha \circ \Phi_1 = \alpha \circ \Phi_2$이고 $\Phi_1 = \Phi_2$이다.

$\theta : k(Y) \to k(X)$가 $k$ 위의 준동형이라 하자. $\theta$는 체 사이의 준동형이므로 단사이다. $g_j = \theta(y_j)$라 하고 $U = \bigcap_j \operatorname{Dom} g_j$($m = 0$이면 $X$)에서 $p$를 $(g_1(p), \dots, g_m(p))$로 보내는 정칙사상을 $\gamma : U \to k^m$이라 하자. $h$가 $W$에서 $0$인 다항식이면 $h(y_1, \dots, y_m) = 0$이므로 $h(g_1, \dots, g_m) = 0$이고, $h(\gamma(p)) = 0$이 모든 $p \in U$에서 성립한다. $W$는 대수적 집합이므로 $\gamma(U) \subseteq W$이다. $\gamma(U)$가 $W$에서 조밀하지 않으면, $\gamma(U)$를 품고 $W$는 아닌 닫힌집합이 있으므로 $W$에서는 $0$인 함수가 아니고 $\gamma(U)$에서 $0$인 다항식 $a$가 있다. 그러면 $\theta(a(y_1, \dots, y_m)) = a(g_1, \dots, g_m) = 0$이지만 $a(y_1, \dots, y_m) \ne 0$이므로 $\theta$가 단사라는 것에 어긋난다. 따라서 $\alpha^{-1} \circ \gamma : U \to Y_0$의 상은 $Y_0$에서 조밀하고, $Y_0$은 $Y$에서 조밀하므로 $Y$에서도 조밀하다. 이것이 정하는 유리사상 $\Phi$에서 $\Phi^*(y_j) = g_j = \theta(y_j)$이고, $k(Y)$의 원소는 $y_j$들의 분수이므로 $\Phi^* = \theta$이다.

**5의 증명.** *(a)이면 (c).* $U = \{p \in \operatorname{Dom} \Phi : \Phi(p) \in \operatorname{Dom} \Psi\}$, $U' = \{q \in \operatorname{Dom} \Psi : \Psi(q) \in \operatorname{Dom} \Phi\}$이라 하자. 공집합이 아닌 열린집합이다. $\Psi \circ \Phi$는 $U$에서 정칙사상이고 항등함수의 류이므로 (가)에 의해 모든 $p \in U$에서 $\Psi(\Phi(p)) = p$이다. $p \in U$이면 $\Phi(p) \in \operatorname{Dom} \Psi$이고 $\Psi(\Phi(p)) = p \in \operatorname{Dom} \Phi$이므로 $\Phi(p) \in U'$이다. 같은 까닭으로 $\Psi(U') \subseteq U$이고 $U'$에서 $\Phi \circ \Psi$는 항등함수이다. 따라서 $\Phi : U \to U'$은 동형사상이다. $U$의 공집합이 아닌 아핀 열린집합 $U_0$을 잡으면 $\Phi(U_0)$은 $Y$의 열린집합이고 $U_0 \cong \Phi(U_0)$이므로 아핀이다.

*(c)이면 (b).* 동형사상 $U \to U'$은 쌍을 쌍으로 옮기므로 $k(U') \cong k(U)$이고, (1)의 (ii)에 의해 $k(Y) \cong k(X)$이다.

*(b)이면 (a).* 동형사상 $\theta$와 $\theta^{-1}$에 대응하는 유리사상을 $\Phi$, $\Psi$라 하면 $(\Psi \circ \Phi)^* = \theta \circ \theta^{-1}$과 $(\Phi \circ \Psi)^*$는 항등함수이고, (4)의 (iv)의 전단사에 의해 두 합성은 항등함수의 류이다.

$\Phi^*$가 전사이면 단사이기도 하므로 동형사상이고, (b)에서 (a)를 보인 논의에 의해 $\Phi$는 쌍유리 사상이다. $\Phi$가 쌍유리 사상이면 $\Phi^* \circ \Psi^*$가 항등함수이므로 $\Phi^*$는 전사이고, 아핀 열린집합은 위에서 얻었다. 대수적 집합에서 뜻이 같다는 것은 (4)의 (ii)와, 두 항목의 합성이 모두 공집합이 아닌 열린집합에서 값의 합성이라는 데서 나온다(유리사상과 쌍유리 동치의 (3)).

**6의 증명.** (i) 첫 문장은 (5)의 (c)이다. $\overline{X}$는 기약이고(기약인 위상공간의 (3)) $X$는 닫힌집합 $A$와 열린집합 $G$의 교집합이므로 $\overline{X} \subseteq A$이고 $X = \overline{X} \cap G$는 $\overline{X}$에서 열려 있다. $\mathbb{P}^n(k)$의 열린집합 $U_{n+1}$은 $k^n$과 동형이고(정칙사상의 (4)), $k(k^n) = k(X_1, \dots, X_n)$이다(기약인 대수적 집합의 유리함수체의 (6)).

(ii) $U \cong U_1$, $W \cong W_1$이고 $U$, $U_1$, $W$, $W_1$이 차례로 $X$, $X'$, $Y$, $Y'$의 공집합이 아닌 열린집합이라 하자. $X \times Y$와 $X' \times Y'$은 기약이고(세그레 매장과 곱의 (5)), $U \times W$와 $U_1 \times W_1$은 그 열린집합이며(세그레 매장과 곱의 (2)의 (iii)) 서로 동형이다(세그레 매장과 곱의 (3)의 (ii)). $\mathbb{P}^n(k) \times \mathbb{P}^m(k)$는 $k^n \times k^m = k^{n+m}$과 쌍유리 동치이고(세그레 매장과 곱의 (4)), 이것은 $\mathbb{P}^{n+m}(k)$와 쌍유리 동치이다.
:::

## 예시와 반례

:::example[원뿔곡선 위의 유리함수]
$E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$에서 $f = X/Y$라 합시다. $E$에서 $XZ = Y^2$이므로 $f = Y/Z$이기도 합니다. 둘째 식을 쓰면 $z \ne 0$인 모든 점에서 값을 갖습니다. 남은 점은 $z = 0$, 곧 $y = 0$인 $P = [1 : 0 : 0]$ 하나입니다. $1/f = Y/X$는 $P$에서 값이 $0$입니다. $P \in \operatorname{Dom} f$라면 $f \cdot (1/f) = 1$의 $P$에서의 값이 $0$이 되어야 하므로 모순입니다. 그러므로 $\operatorname{Dom} f = E - \{P\}$입니다.
:::

:::example[같은 식을 사영직선으로 보내면]
앞의 $f$로 만든 유리사상 $[f : 1] : E \dashrightarrow \mathbb{P}^1(k)$의 정의역은 $E$ 전체입니다. $P$에서는 $g = 1/f$를 곱한 $[1 : 1/f]$을 쓰면 값이 $[1 : 0]$입니다. 유리함수로서는 값이 없던 점에서 사영직선으로 가는 사상으로서는 값이 생깁니다.
:::

:::counterexample[상이 조밀하지 않은 유리사상의 합성]
$\Phi : k^1 \to k^2$가 $t$를 $(t, 0)$으로 보내고 $\Psi : k^2 \dashrightarrow k^1$이 $1/Y$라 합시다. $\Phi$의 상 전체가 $\Psi$의 정의역 밖에 있으므로 합성할 수 없습니다. (4)의 (iv)에서 $\Phi$의 상이 조밀하다는 가정이 필요한 까닭입니다.
:::

:::counterexample[기약이 아니면 동치관계가 아니다]
$X = \mathbf{Z}(XY) \subseteq k^2$에서 $x \ne 0$인 점의 집합 $U$와 $y \ne 0$인 점의 집합 $U'$은 만나지 않는 열린집합입니다. 그래서 $U$에서 $0$인 함수는, $U'$에서 $0$인 함수와도 $1$인 함수와도 겹치는 곳에서 같습니다. 그런데 뒤의 두 함수는 $U'$에서 서로 다릅니다. 추이성이 깨집니다.
:::

## 확인 질문

:::check[X 가 한 점이면 k(X) 는 무엇인가?]
$X$의 공집합이 아닌 열린집합은 $X$뿐이고 그 위의 함수는 상수이므로 $k(X) = k$입니다. 한 점은 $k^0$과 동형이므로 $d = 0$인 유리 다양체입니다.
:::

:::check[X 가 기약인 사영 다양체이고 f 의 정의역이 X 전체이면 f 는 무엇인가?]
(2)의 (ii)에 의해 $f$는 $\mathcal{O}(X)$의 원소이고, [[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (3)에 의해 상수입니다. 그러므로 상수가 아닌 유리함수는 어느 점에선가 값을 갖지 않습니다.
:::
