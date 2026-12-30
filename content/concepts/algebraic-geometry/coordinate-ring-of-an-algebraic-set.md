---
title: 좌표환
title_en: The Coordinate Ring of an Algebraic Set
aliases: [좌표환, 대수적 집합의 좌표환, 좌표함수, 다항함수의 환, coordinate ring, affine coordinate ring, coordinate function, ring of polynomial functions]
kind: definition
field: algebraic-geometry
msc: ["14A10", "13A15"]
level: undergrad
summary: 공집합이 아닌 대수적 집합 V 에서 다항식의 값으로 나타나는 함수 전체의 환이다. 다항식환을 V 의 소멸 아이디얼로 나눈 몫환과 동형이고, V 의 닫힌집합, 기약인 닫힌집합, 점이 각각 이 환의 근기 아이디얼, 소 아이디얼, 극대 아이디얼에 대응한다.
requires: [function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, field, integral-domain, ring-homomorphism, ideal, quotient-ring, first-isomorphism-theorem-for-rings, correspondence-theorem-for-rings, maximal-and-prime-ideals, ideals-of-a-quotient-ring, algebraically-closed-field, dimension-over-a-field, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraic-set, vanishing-ideal, number-of-zeros-bound, radical-of-an-ideal, minimal-prime-ideals, maximal-condition-on-submodules, finitely-generated-algebra, weak-nullstellensatz-over-an-arbitrary-field, strong-nullstellensatz-over-an-arbitrary-field, interior-and-closure, subspace-topology, continuous-map, subspace-and-continuity, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets]
sources:
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장: Coordinate rings 절의 정의, 좌표함수에 대한 주의, 포물선의 예, 정리와 증명 (tex/alg-geom/zariski.tex:257–305), The Zariski topology on affine varieties 절의 D(f) 의 정의 (199–205), 정칙함수의 정리 뒤의 문장 (431–434)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 정의와 (1)은 출처의 정의와 정리이고, 증명도 제한하는 사상의 핵을 구하는 출처의 것이다. 출처는 V = V(I), I 는 근기 아이디얼로 두고 ℂ[V] ≅ ℂ[x₁, …, x_n]/I 라고 적는다. 이 항목은 I 대신 Van(V) 로 써서 아무 체에서 말한다. '포물선의 좌표환'은 출처가 드는 예와 같은 포물선이다. 431–434줄은 ℂ 를 ℝ 로 바꾸면 분모가 0 이 되지 않는 1/(x²+1) 이 있다고 적는다. 반례 '실수 위에서 가역원이 아닌 함수'와 같은 생각이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "2절, Corollary 2.6 뒤의 문단 (p.6), Exercise 1 앞의 문단 (p.7); 3절 Definition 3.4 (p.9)"
    checked: original
    note: "출처는 복소수체 위에서 몫환 ℂ[x₁, …, x_n]/I 를 쓴다. Definition 3.4 는 Z(I) 가 기약일 때 이 몫환의 분수체를 쓴다. p.6 의 문단은 Z(I) 의 점이 그 몫환의 극대 아이디얼과 하나씩 짝지어진다고 적는다. 이 항목의 (5)의 (iii)에 해당한다. p.7 의 문단은 ℂⁿ 의 닫힌집합과 근기 아이디얼이 하나씩 짝지어진다고 적는다. V = ℂⁿ 일 때의 (5)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 대입한 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]], $\mathbf{Z}(S)$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}(W)$는 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다. 가환 $k$-대수와 $k$-대수 준동형, 생성은 [[finitely-generated-algebra|가환환 위의 유한생성 대수]], 근기는 [[radical-of-an-ideal|아이디얼의 근기]], 주열린집합 $D(f)$는 [[zariski-topology|자리스키 위상]]의 것이다. $V \subseteq k^n$은 **공집합이 아닌** 대수적 집합이고, 그 부분집합의 닫힌집합과 열린집합은 자리스키 위상의 부분공간 위상에서 말한다.

**좌표환.** $f \in P$에 대하여 $a \in V$에서의 값이 $f(a)$인 함수 $V \to k$를 $f|_V$로 쓰고
$$
k[V] = \{f|_V : f \in P\}
$$
로 정한다. 값끼리 더하고 곱하는 연산을 준 $k[V]$를 $V$의 **좌표환**(coordinate ring)이라 한다. $x_i = X_i|_V$를 $V$의 $i$번째 **좌표함수**(coordinate function)라 한다. $c \in k$는 값이 늘 $c$인 함수로 읽는다. $k[V]$의 원소는 함수이므로, $V$의 모든 점에서 값이 같은 두 원소는 같다. 공집합에는 좌표환을 정하지 않는다.

**$V$ 안의 영점과 소멸 아이디얼.** $S \subseteq k[V]$, $W \subseteq V$, $h \in k[V]$에 대하여
$$
\begin{aligned}
&\mathbf{Z}_V(S) = \{p \in V : \\
&\quad \text{모든 } g \in S \text{에서 } g(p) = 0\}, \\
&\operatorname{Van}_V(W) = \{g \in k[V] : \\
&\quad \text{모든 } p \in W \text{에서 } g(p) = 0\}, \\
&D_V(h) = \{p \in V : h(p) \ne 0\}
\end{aligned}
$$
으로 쓴다. $p \in V$에 대하여 $\mathfrak{m}_p = \operatorname{Van}_V(\{p\})$로 쓴다.

다음이 성립한다. (1)–(4)에서 $k$는 아무 체이고, (5)–(7)에서 $k$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이다.

1. (몫환) $k[V]$는 가환 $k$-대수이고, $f$에 $f|_V$를 대응시키는 함수 $P \to k[V]$는 핵이 $\operatorname{Van}(V)$인 전사 $k$-대수 준동형이다. 따라서 $k$-대수로 $P/\operatorname{Van}(V) \cong k[V]$이다. 모든 $f \in P$에서 $f|_V = f(x_1, \dots, x_n)$이고 $k[V] = k[x_1, \dots, x_n]$이다.
2. (환의 성질)
   - (i) $k[V]$는 [[maximal-condition-on-submodules|극대 조건]]을 갖고, $h^m = 0$인 정수 $m \ge 1$이 있는 $h \in k[V]$는 $0$뿐이다.
   - (ii) $k[V]$가 정역인 것은 정확히 $V$가 [[irreducible-topological-space|기약]]일 때이다.
   - (iii) $k[V]$가 $k$ 위에서 유한차원인 것은 정확히 $V$가 유한집합일 때이다. 이때 $\dim_k k[V] = |V|$이고, $V$에서 $k$로의 모든 함수가 $k[V]$의 원소이다. 특히 $V$가 한 점 집합이면 $k[V] = k$이다.
   - (iv) $k$가 무한집합이면 $f$에 $f|_{k^n}$을 대응시키는 함수 $P \to k[k^n]$은 $k$-대수 동형사상이다. 이때 $k[k^n]$을 $P$로 본다.
3. (닫힌집합과 열린집합)
   - (i) $V$에서 닫힌집합은 정확히 $\mathbf{Z}_V(J)$($J$는 $k[V]$의 아이디얼) 꼴인 집합이다. $W \subseteq V$이면 $\operatorname{Van}_V(W)$는 $k[V]$의 근기 아이디얼이고 $\overline{W} = \mathbf{Z}_V(\operatorname{Van}_V(W))$이다.
   - (ii) $h \in k[V]$는 자리스키 위상에 관하여 연속인 함수 $V \to k^1$이다. $D_V(h)$는 $V$의 열린집합이고, $f \in P$이면 $D_V(f|_V) = D(f) \cap V$이다. $g, h \in k[V]$이면 $D_V(gh) = D_V(g) \cap D_V(h)$이다. $D_V(h) = \emptyset$인 것은 정확히 $h = 0$일 때이다.
   - (iii) $V$의 열린집합은 모두 유한 개의 $D_V(h)$의 합집합이고, $D_V(h)$ 전체는 $V$의 위상의 기저이다.
4. (닫힌 부분집합으로의 제한) $W \subseteq V$가 공집합이 아닌 닫힌집합이면 $W$도 $k^n$의 대수적 집합이고, $h$에 제한 $h|_W$를 대응시키는 함수 $k[V] \to k[W]$는 핵이 $\operatorname{Van}_V(W)$인 전사 $k$-대수 준동형이다. 따라서 $k[V]/\operatorname{Van}_V(W) \cong k[W]$이다. $W$가 기약인 것은 정확히 $\operatorname{Van}_V(W)$가 $k[V]$의 소 아이디얼일 때이다.
5. (아이디얼과 닫힌집합의 대응) $J$에 $\mathbf{Z}_V(J)$를, $W$에 $\operatorname{Van}_V(W)$를 대응시키는 함수는 $k[V]$의 근기 아이디얼 전체와 $V$의 닫힌집합 전체 사이의 서로 역인 전단사이고 포함을 뒤집는다.
   - (i) $k[V]$ 자신은 $\emptyset$에 대응한다.
   - (ii) 소 아이디얼은 정확히 기약인 닫힌집합에 대응한다.
   - (iii) 극대 아이디얼은 정확히 한 점 집합에 대응한다. 곧 $k[V]$의 극대 아이디얼은 정확히 $p \in V$에 대한 $\mathfrak{m}_p$이고, $p$는 $\mathfrak{m}_p$로 정해진다.
6. (영점정리) $J$가 $k[V]$의 아이디얼이면 $\operatorname{Van}_V(\mathbf{Z}_V(J)) = \operatorname{rad} J$이다. $J$가 진아이디얼이면 $\mathbf{Z}_V(J) \ne \emptyset$이고, $\mathbf{Z}_V(J)$의 [[irreducible-components-of-a-space|기약 성분]]은 정확히 $J$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]] $Q$에 대한 $\mathbf{Z}_V(Q)$이며 서로 다른 $Q$는 서로 다른 성분을 준다.
7. (가역원) $h \in k[V]$가 $k[V]$의 가역원인 것은 정확히 $V$의 모든 점 $p$에서 $h(p) \ne 0$일 때이다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. The value $f(a)$, the set $\mathbf{Z}(S)$ and the vanishing ideal $\operatorname{Van}(W)$ are those of the respective items. Commutative $k$-algebras, $k$-algebra homomorphisms and generation are those of the item on finitely generated algebras, the radical is that of the item on the radical of an ideal, and the principal open set $D(f)$ is that of the item on the Zariski topology. Let $V \subseteq k^n$ be a **nonempty** algebraic set; closed and open subsets of $V$ are taken in the subspace topology of the Zariski topology.

**The coordinate ring.** For $f \in P$ we write $f|_V$ for the function $V \to k$ whose value at $a \in V$ is $f(a)$, and we set
$$
k[V] = \{f|_V : f \in P\}.
$$
With the operations of adding and multiplying values, $k[V]$ is called the **coordinate ring** of $V$. The function $x_i = X_i|_V$ is called the $i$th **coordinate function** of $V$. An element $c \in k$ is read as the function whose value is always $c$. The elements of $k[V]$ are functions, so two elements having the same value at every point of $V$ are equal. We do not define a coordinate ring for the empty set.

**Zeros and vanishing ideals inside $V$.** For $S \subseteq k[V]$, $W \subseteq V$ and $h \in k[V]$ we write
$$
\begin{aligned}
&\mathbf{Z}_V(S) = \{p \in V : \\
&\quad g(p) = 0 \text{ for all } g \in S\}, \\
&\operatorname{Van}_V(W) = \{g \in k[V] : \\
&\quad g(p) = 0 \text{ for all } p \in W\}, \\
&D_V(h) = \{p \in V : h(p) \ne 0\}.
\end{aligned}
$$
For $p \in V$ we write $\mathfrak{m}_p = \operatorname{Van}_V(\{p\})$.

The following hold. In (1)–(4), $k$ is any field; in (5)–(7), $k$ is an algebraically closed field.

1. (A quotient ring) $k[V]$ is a commutative $k$-algebra, and the function $P \to k[V]$ sending $f$ to $f|_V$ is a surjective $k$-algebra homomorphism with kernel $\operatorname{Van}(V)$. Hence $P/\operatorname{Van}(V) \cong k[V]$ as $k$-algebras. For all $f \in P$ we have $f|_V = f(x_1, \dots, x_n)$, and $k[V] = k[x_1, \dots, x_n]$.
2. (Properties of the ring)
   - (i) $k[V]$ satisfies the maximal condition, and the only $h \in k[V]$ for which there is an integer $m \ge 1$ with $h^m = 0$ is $0$.
   - (ii) $k[V]$ is an integral domain if and only if $V$ is irreducible.
   - (iii) $k[V]$ is finite-dimensional over $k$ if and only if $V$ is a finite set. In that case $\dim_k k[V] = |V|$, and every function from $V$ to $k$ is an element of $k[V]$. In particular, if $V$ is a one-point set, then $k[V] = k$.
   - (iv) If $k$ is infinite, the function $P \to k[k^n]$ sending $f$ to $f|_{k^n}$ is an isomorphism of $k$-algebras. In this case we regard $k[k^n]$ as $P$.
3. (Closed and open sets)
   - (i) The closed subsets of $V$ are exactly the sets of the form $\mathbf{Z}_V(J)$ with $J$ an ideal of $k[V]$. If $W \subseteq V$, then $\operatorname{Van}_V(W)$ is a radical ideal of $k[V]$ and $\overline{W} = \mathbf{Z}_V(\operatorname{Van}_V(W))$.
   - (ii) Each $h \in k[V]$ is a function $V \to k^1$ continuous for the Zariski topologies. The set $D_V(h)$ is open in $V$, and $D_V(f|_V) = D(f) \cap V$ for $f \in P$. If $g, h \in k[V]$, then $D_V(gh) = D_V(g) \cap D_V(h)$. We have $D_V(h) = \emptyset$ if and only if $h = 0$.
   - (iii) Every open subset of $V$ is a union of finitely many sets $D_V(h)$, and the sets $D_V(h)$ form a basis for the topology of $V$.
4. (Restriction to a closed subset) If $W \subseteq V$ is a nonempty closed subset, then $W$ is also an algebraic set in $k^n$, and the function $k[V] \to k[W]$ sending $h$ to its restriction $h|_W$ is a surjective $k$-algebra homomorphism with kernel $\operatorname{Van}_V(W)$. Hence $k[V]/\operatorname{Van}_V(W) \cong k[W]$. The set $W$ is irreducible if and only if $\operatorname{Van}_V(W)$ is a prime ideal of $k[V]$.
5. (Ideals and closed sets) The functions sending $J$ to $\mathbf{Z}_V(J)$ and $W$ to $\operatorname{Van}_V(W)$ are mutually inverse bijections between the set of radical ideals of $k[V]$ and the set of closed subsets of $V$, and they reverse inclusions.
   - (i) $k[V]$ itself corresponds to $\emptyset$.
   - (ii) Prime ideals correspond exactly to irreducible closed subsets.
   - (iii) Maximal ideals correspond exactly to one-point sets. That is, the maximal ideals of $k[V]$ are exactly the ideals $\mathfrak{m}_p$ with $p \in V$, and $p$ is determined by $\mathfrak{m}_p$.
6. (Nullstellensatz) If $J$ is an ideal of $k[V]$, then $\operatorname{Van}_V(\mathbf{Z}_V(J)) = \operatorname{rad} J$. If $J$ is a proper ideal, then $\mathbf{Z}_V(J) \ne \emptyset$, the irreducible components of $\mathbf{Z}_V(J)$ are exactly the sets $\mathbf{Z}_V(Q)$ for $Q$ a minimal prime ideal over $J$, and distinct $Q$ give distinct components.
7. (Units) $h \in k[V]$ is a unit of $k[V]$ if and only if $h(p) \ne 0$ for every point $p$ of $V$.
:::

## 직관

도형을 아는 한 가지 방법은 그 위에서 잴 수 있는 양을 모두 모으는 것입니다. 산의 모양을 몰라도 자리마다의 높이, 기온, 기압을 적은 표가 있으면 산에 대해 많은 것을 말할 수 있습니다. 대수적 집합에서는 다항식으로 적히는 양만 잽니다. 그 양을 모두 모은 것이 좌표환입니다.

다항식이 달라도 $V$ 위에서 값이 같으면 $V$에서는 같은 양입니다. 포물선 $Y = X^2$ 위에서는 $Y$와 $X^2$을 구별할 수 없습니다. 이렇게 구별되지 않는 다항식을 하나로 보면 몫환 $P/\operatorname{Van}(V)$가 되고, 이것이 (1)입니다. 몫환의 원소는 잉여류이고 좌표환의 원소는 함수이지만, 계산하는 규칙은 같습니다.

(5)는 표만 보고 점을 되찾는 방법입니다. 점 $p$를 알면 $p$에서 $0$이 되는 양들을 알고, 그것이 극대 아이디얼 $\mathfrak{m}_p$입니다. 거꾸로 극대 아이디얼마다 점이 하나 있습니다. 그래서 $V$의 닫힌집합에 관한 물음은 모두 $k[V]$의 아이디얼에 관한 물음으로 바꿀 수 있습니다.

## 성질의 증명

:::proof
$f$에 $f|_V$를 대응시키는 함수를 $\rho : P \to k[V]$로 쓴다. $W \subseteq V$이고 $S \subseteq k[V]$이면 정의에서 바로 다음이 나온다.
$$
\begin{aligned}
\rho^{-1}(\operatorname{Van}_V(W)) &= \operatorname{Van}(W), \\
\mathbf{Z}_V(S) &= V \cap \mathbf{Z}(\rho^{-1}(S))
\end{aligned}
$$
둘째 줄에서는 $\rho$가 전사라는 것을 쓴다. $S = J$가 아이디얼이면 $\operatorname{Van}(V) = \rho^{-1}(\{0\}) \subseteq \rho^{-1}(J)$이고 $\mathbf{Z}(\operatorname{Van}(V)) = V$이므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3))
$$
\mathbf{Z}_V(J) = \mathbf{Z}(\rho^{-1}(J))
$$
이다.

**1의 증명.** 대입은 합과 곱을 지키고 $1$과 상수를 보존하므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (1), (2)) $f|_V + g|_V = (f + g)|_V$, $f|_V\, g|_V = (fg)|_V$이다. 따라서 $k[V]$는 두 연산에 닫혀 있고, $V \ne \emptyset$이므로 값이 늘 $1$인 함수는 값이 늘 $0$인 함수와 다르다. 환의 조건은 점마다 $k$에서 성립하므로 $k[V]$는 가환 $k$-대수이고 $\rho$는 전사 $k$-대수 준동형이다. $f|_V = 0$인 것은 정확히 $f \in \operatorname{Van}(V)$일 때이므로 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $P/\operatorname{Van}(V) \cong k[V]$이고, 이 동형은 상수를 보존한다. $f$를 $f(x_1, \dots, x_n)$으로 보내는 함수도 $X_i$를 $x_i$로 보내는 $k$-대수 준동형 $P \to k[V]$이므로 $\rho$와 같다([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (1)). $\rho$가 전사이므로 $k[V] = k[x_1, \dots, x_n]$이다.

**2의 증명.** (i) 극대 조건은 가환환 위의 유한생성 대수의 (4)이다. $h^m = 0$이면 모든 $p \in V$에서 $h(p)^m = 0$이고 $k$는 체이므로 $h(p) = 0$이다.

(ii) $k[V] \cong P/\operatorname{Van}(V)$이므로 $k[V]$가 정역인 것은 정확히 $\operatorname{Van}(V)$가 소 아이디얼일 때이고([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (3)), 정확히 $V$가 기약일 때이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (3)).

(iii) $V$가 유한집합이면 [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (4)에 의해 $\dim_k P/\operatorname{Van}(V) = |V|$이고, 그 항목의 (2)에 의해 $V$에서 $k$로의 함수는 모두 어떤 $f \in P$의 $f|_V$이다. 거꾸로 $P/\operatorname{Van}(V)$가 유한차원이면 그 항목의 (5)에 의해 $V = \mathbf{Z}(\operatorname{Van}(V))$는 유한집합이다. $V$가 한 점 집합이면 $k[V]$는 상수 함수 전체이다.

(iv) $\operatorname{Van}(k^n) = \{0\}$이므로(점집합의 소멸 아이디얼의 (5)) $\rho$는 단사이다.

**3의 증명.** (i) $V$에서 닫힌집합은 $P$의 어떤 아이디얼 $I$에 대한 $V \cap \mathbf{Z}(I)$이다([[zariski-topology|자리스키 위상]]의 (1)). $J = \rho(I)$는 $k[V]$의 아이디얼이고([[correspondence-theorem-for-rings|환의 대응 정리]]의 (1)의 (iii)), 점 $p \in V$에서 $I$의 모든 원소가 $0$인 것과 $J$의 모든 원소가 $0$인 것은 같은 말이므로 $V \cap \mathbf{Z}(I) = \mathbf{Z}_V(J)$이다. 거꾸로 $\mathbf{Z}_V(J) = \mathbf{Z}(\rho^{-1}(J))$는 $V$에 포함되는 대수적 집합이므로 $V$에서 닫힌집합이다. $g, h \in \operatorname{Van}_V(W)$, $q \in k[V]$이면 $g - h$와 $qg$도 $W$에서 $0$이고, $g^m$이 $W$에서 $0$이면 $g$도 $W$에서 $0$이므로 $\operatorname{Van}_V(W)$는 근기 아이디얼이다. $\overline{W} = \mathbf{Z}(\operatorname{Van}(W))$이고(자리스키 위상의 (2)) $\operatorname{Van}(W) = \rho^{-1}(\operatorname{Van}_V(W))$이므로 $\overline{W} = \mathbf{Z}_V(\operatorname{Van}_V(W))$이다.

(ii) $h = f|_V$인 $f \in P$가 있고, $h$는 연속함수 $k^n \to k^1$(자리스키 위상의 (7))의 $V$로의 제한이므로 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (2)). 나머지는 $h(p) = f(p)$와 $k$가 체라는 것에서 나온다. $D_V(h) = \emptyset$은 모든 점에서 $h(p) = 0$이라는 말이고, $k[V]$의 원소는 함수이므로 $h = 0$이라는 말이다.

(iii) $V$의 열린집합은 $k^n$의 열린집합과 $V$의 교집합이므로 자리스키 위상의 (3)에서 나온다.

**4의 증명.** $W$는 자리스키 위상의 (1)에 의해 $k^n$의 대수적 집합이다. $h = f|_V$이면 $h|_W = f|_W$이므로 제한은 $k[V]$에서 $k[W]$로의 전사이고, 값마다 정한 연산과 상수를 보존한다. 핵은 정의에 의해 $\operatorname{Van}_V(W)$이다. $k[W]$가 정역인 것은 정확히 $W$가 기약일 때이므로((2)의 (ii)) 마지막 문장은 극대 아이디얼과 소 아이디얼의 (3)이다.

**5의 증명.** $J$가 $k[V]$의 아이디얼이라 하자. $f \in \rho^{-1}(\operatorname{rad} J)$인 것은 정확히 $\rho(f)^m = \rho(f^m) \in J$인 $m \ge 1$이 있을 때이므로
$$
\rho^{-1}(\operatorname{rad} J) = \operatorname{rad} \rho^{-1}(J)
$$
이다. 먼저 $\operatorname{Van}_V(\mathbf{Z}_V(J)) = \operatorname{rad} J$임을 보이자. 앞의 식들과 [[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]의 (4)에 의해
$$
\begin{aligned}
&\rho^{-1}(\operatorname{Van}_V(\mathbf{Z}_V(J))) \\
&\quad = \operatorname{Van}(\mathbf{Z}(\rho^{-1}(J))) \\
&\quad = \operatorname{rad} \rho^{-1}(J) \\
&\quad = \rho^{-1}(\operatorname{rad} J)
\end{aligned}
$$
이고, $\rho$가 전사이므로 $\operatorname{Van}_V(\mathbf{Z}_V(J)) = \operatorname{rad} J$이다. $J$가 근기 아이디얼이면 오른쪽은 $J$이고, $W$가 $V$에서 닫혀 있으면 (3)의 (i)에 의해 $\mathbf{Z}_V(\operatorname{Van}_V(W)) = \overline{W} = W$이다. 따라서 두 함수는 서로 역이다. 포함을 뒤집는 것은 정의에서 나온다.

(i) $1 \in k[V]$이므로 $\mathbf{Z}_V(k[V]) = \emptyset$이다.

(ii) 소 아이디얼은 근기 아이디얼이다([[radical-of-an-ideal|아이디얼의 근기]]의 (4)). 공집합이 아닌 닫힌집합 $W$가 기약인 것은 정확히 $\operatorname{Van}_V(W)$가 소 아이디얼일 때이고((4)), $\emptyset$은 기약이 아니며 $k[V]$는 소 아이디얼이 아니다.

(iii) $p \in V$이면 $k[V]/\mathfrak{m}_p \cong k[\{p\}] = k$는 체이므로((4)와 (2)의 (iii)) $\mathfrak{m}_p$는 극대 아이디얼이다(극대 아이디얼과 소 아이디얼의 (2)). 거꾸로 $M$이 극대 아이디얼이라 하자. $M$은 소 아이디얼이므로 근기 아이디얼이고 $k[V]$가 아니므로, 전단사에 의해 $\mathbf{Z}_V(M) \ne \emptyset$이다. $p \in \mathbf{Z}_V(M)$을 잡으면 $M \subseteq \mathfrak{m}_p$이고 $M$이 극대이므로 $M = \mathfrak{m}_p$이다. $\{p\}$는 닫힌집합이므로 $\mathbf{Z}_V(\mathfrak{m}_p) = \{p\}$이고, $p$는 $\mathfrak{m}_p$로 정해진다.

**6의 증명.** 첫 문장은 (5)의 증명에서 보였다. $J$가 진아이디얼이면 $\operatorname{rad} J \ne k[V]$이므로(아이디얼의 근기의 (2)) $\mathbf{Z}_V(J) \ne \emptyset$이다. $Q$가 소 아이디얼이면 $\rho^{-1}(Q)$는 $\rho^{-1}(J)$를 포함하는 $P$의 소 아이디얼이고, $\rho^{-1}(J)$를 포함하는 $P$의 소 아이디얼은 모두 $\operatorname{Van}(V)$를 포함하므로 이런 꼴로 정확히 한 번 나온다([[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3), (4)를 동형 $P/\operatorname{Van}(V) \cong k[V]$로 옮긴 것). 이 짝짓기는 포함을 지키므로 $J$ 위의 극소 소 아이디얼 $Q$와 $\rho^{-1}(J)$ 위의 극소 소 아이디얼 $\rho^{-1}(Q)$가 하나씩 짝지어진다. $\mathbf{Z}_V(J) = \mathbf{Z}(\rho^{-1}(J))$이고 $\mathbf{Z}_V(Q) = \mathbf{Z}(\rho^{-1}(Q))$이므로 기약인 대수적 집합과 소 아이디얼의 (5)에서 결론이 나온다.

**7의 증명.** $hh' = 1$이면 모든 $p$에서 $h(p)h'(p) = 1$이므로 $h(p) \ne 0$이다. 거꾸로 모든 점에서 $h(p) \ne 0$이면 $\mathbf{Z}_V(hk[V]) = \emptyset$이고, (6)에 의해 $hk[V]$는 진아이디얼이 아니므로 $1 = hh'$인 $h' \in k[V]$가 있다.
:::

## 예시와 반례

:::example[포물선의 좌표환]
$k$가 무한집합이고 $V = \mathbf{Z}(Y - X^2) \subseteq k^2$이면 $V = \{(t, t^2) : t \in k\}$입니다. 좌표함수를 $x$, $y$로 쓰면 $y = x^2$이므로 $k[V] = k[x]$이고, $V$의 한 점 $(t, t^2)$에서 $x$의 값은 $t$입니다. $x$의 다항식 $q(x)$가 $V$에서 $0$이면 모든 $t \in k$에서 $q(t) = 0$이므로 $q = 0$입니다. 그러므로 $k[V]$는 한 변수의 다항식환과 동형입니다.
:::

:::example[두 점의 좌표환]
$V = \{0, 1\} \subseteq k^1$이면 $\operatorname{Van}(V) = X_1(X_1 - 1)P$이고 $k[V]$의 원소는 값의 쌍 $(h(0), h(1))$로 정해집니다. 모든 쌍이 나오므로 $\dim_k k[V] = 2$입니다. $x_1$과 $1 - x_1$은 $0$이 아니지만 곱이 $0$이고, $V$는 두 점으로 나뉘므로 기약이 아닙니다.
:::

:::counterexample[실수 위에서 가역원이 아닌 함수]
$k = \mathbb{R}$이고 $V = \mathbb{R}^1$이면 $h = x_1^2 + 1$은 $V$의 어느 점에서도 $0$이 아닙니다. 그러나 $k[V]$는 다항식환과 동형이므로 $h$는 가역원이 아닙니다. (7)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다. $h$가 생성하는 아이디얼은 진아이디얼이지만 $V$ 안에 영점이 없으므로 (6)도 성립하지 않습니다.
:::

:::counterexample[유한체에서 다항식과 함수]
$k = \mathbb{Z}_2$이고 $V = k^1$이면 $X_1^2 + X_1$은 $0$이 아닌 다항식이지만 $V$ 위의 함수로는 $0$입니다. $V$는 점이 둘이므로 $k[V]$는 $2$차원이고 다항식환과 동형이 아닙니다. (2)의 (iv)에는 $k$가 무한집합이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[k 가 대수적으로 닫힌 체일 때 k[V] 가 체이면 V 는 어떤 집합인가?]
한 점 집합입니다. $\{0\}$이 $k[V]$의 극대 아이디얼이므로 (5)의 (iii)에 의해 $\{0\} = \mathfrak{m}_p$이고, 대응하는 닫힌집합은 $V = \{p\}$입니다.
:::

:::check[V 가 기약이고 g 와 h 가 k[V] 의 0 이 아닌 원소이면 g 와 h 가 모두 0 이 아닌 점이 있는가?]
있습니다. (2)의 (ii)에 의해 $gh \ne 0$이고, (3)의 (ii)에 의해 $D_V(g) \cap D_V(h) = D_V(gh)$는 공집합이 아닙니다.
:::
