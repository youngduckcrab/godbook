---
title: 동차 좌표환과 원뿔
title_en: Homogeneous Coordinate Rings and Cones
aliases: [동차 좌표환, 사영 대수적 집합의 원뿔, homogeneous coordinate ring, affine cone]
kind: definition
field: algebraic-geometry
msc: ["14A10", "13A02"]
level: undergrad
summary: 사영공간의 점집합에 그 점들의 직선을 모두 모은 원뿔을, 사영 대수적 집합에 다항식환을 소멸 아이디얼로 나눈 동차 좌표환을 붙인다. 무한체 위에서 동차 좌표환은 원뿔의 좌표환이고, 기약성과 기약 성분은 원뿔에서 읽을 수 있다. 좌표조각의 좌표환은 동차 좌표환의 분수로 나타난다. 동차 좌표환은 점집합의 모양만으로는 정해지지 않는다.
requires: [finite-set, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, maximal-and-prime-ideals, quotient-ring, first-isomorphism-theorem-for-rings, finitely-generated-algebra, ring-of-fractions, polynomial-ring-in-several-variables, substitution-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, vanishing-ideal, dimension-over-a-field, span-and-independence-over-a-field, homeomorphism, continuity-criteria, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, parametrization-of-a-conic, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set]
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장: 원뿔곡선과 원뿔의 예 (tex/alg-geom/proj-var.tex:162–187), As ringed spaces 절의 homogeneous coordinate ring 의 정의와 그 뒤의 주의 (282–293), D(g) 위의 정칙함수의 정리와 ℙ¹, ℙ² 의 예 (338–350, 383–411); Morphisms of varieties 장, 원뿔곡선과 ℂP¹ 의 동형 (tex/alg-geom/quasi-proj.tex:234–240)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고, 동차 좌표환은 ℂ[V] 로 적는다. 여기서는 아핀 좌표환 k[V] 와 구별하려고 S(X) 로 적는다. 출처의 주의는 동차 좌표환의 원소가 V 위의 함수가 아니라 원뿔 위의 함수라는 것이고, (2)의 (ii)가 그 말을 증명한 것이다. 정칙함수의 정리는 D(g) 위의 정칙함수를 차수가 같은 동차식의 몫 f/gʳ 으로 적는다. (4)의 부분환이 g = x_i 일 때의 이 꼴이다. (5)의 사상은 출처가 xy = z² 으로 적은 원뿔곡선과 ℂP¹ 의 동형과 좌표의 차례만 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $S = k[X_1, \dots, X_{n+1}]$, $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $\mathbb{P}^n(k)$와 좌표조각 $u_i : k^n \to U_i$, $\mathbb{P}(W)$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이고, $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$와 $\mathbb{P}^n(k)$의 위상은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. $\mathbf{Z}$와 $\operatorname{Van}$은 $k^{n+1}$이나 $k^n$ 안의 [[algebraic-set|대수적 집합]]과 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이고, $k[V]$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이다. $S_d$는 [[homogeneous-ideal|동차 아이디얼]]의 것이다.

**원뿔.** $X \subseteq \mathbb{P}^n(k)$일 때
$$
\begin{aligned}
&\operatorname{Cone}(X) = \{0\} \\
&\quad \cup \{v \in k^{n+1} - \{0\} : [v] \in X\}
\end{aligned}
$$
을 $X$의 **원뿔**(affine cone)이라 한다. $\operatorname{Cone}(\emptyset) = \{0\}$이다.

**동차 좌표환.** $X$가 $\mathbb{P}^n(k)$의 **공집합이 아닌** 닫힌집합이면 $\operatorname{Van}_{\mathbb{P}}(X)$는 $S$의 동차인 진아이디얼이다. 이때 [[quotient-ring|몫환]]
$$
S(X) = S/\operatorname{Van}_{\mathbb{P}}(X)
$$
를 $X$의 **동차 좌표환**(homogeneous coordinate ring)이라 한다. $x_i = X_i + \operatorname{Van}_{\mathbb{P}}(X)$, $S(X)_d = \{F + \operatorname{Van}_{\mathbb{P}}(X) : F \in S_d\}$로 쓴다. $S(X)$는 $k$ 위의 [[finitely-generated-algebra|가환 대수]]이다. $S(X)$의 원소는 $X$에서 $k$로의 함수가 아니다.

다음이 성립한다. $X, Y \subseteq \mathbb{P}^n(k)$이다.

1. (원뿔)
   - (i) $X$를 $\operatorname{Cone}(X)$로 보내는 함수는 $\mathbb{P}^n(k)$의 부분집합 전체와, $0$을 원소로 갖고 모든 $c \in k$, $v \in K$에서 $cv \in K$인 $K \subseteq k^{n+1}$ 전체 사이의 전단사이다. $X \subseteq Y$인 것은 정확히 $\operatorname{Cone}(X) \subseteq \operatorname{Cone}(Y)$일 때이고, $\operatorname{Cone}(X \cup Y) = \operatorname{Cone}(X) \cup \operatorname{Cone}(Y)$, $\operatorname{Cone}(X \cap Y) = \operatorname{Cone}(X) \cap \operatorname{Cone}(Y)$이다. 특히 $X \cap Y = \emptyset$인 것은 정확히 $\operatorname{Cone}(X) \cap \operatorname{Cone}(Y) = \{0\}$일 때이다.
   - (ii) $X$가 $\mathbb{P}^n(k)$에서 닫혀 있는 것은 정확히 $\operatorname{Cone}(X)$가 $k^{n+1}$의 대수적 집합일 때이다. $I$가 $S$의 동차인 진아이디얼이면 $\operatorname{Cone}(\mathbf{Z}_{\mathbb{P}}(I)) = \mathbf{Z}(I)$이다.
   - (iii) $k$가 [[finite-set|무한집합]]이고 $X \ne \emptyset$이면 $\operatorname{Van}(\operatorname{Cone}(X)) = \operatorname{Van}_{\mathbb{P}}(X)$이다.
   - (iv) $W$가 $k^{n+1}$의 부분공간이면 $\operatorname{Cone}(\mathbb{P}(W)) = W$이다.
2. (동차 좌표환의 조각) $X$가 공집합이 아닌 닫힌집합이라 하자.
   - (i) $S(X)_d$는 $\dim_k S(X)_d = \dim_k S_d - \dim_k(\operatorname{Van}_{\mathbb{P}}(X) \cap S_d)$인 유한차원 부분공간이다. $S(X)_0 = k$이고, $a \in S(X)_d$, $b \in S(X)_e$이면 $ab \in S(X)_{d+e}$이다. 모든 $a \in S(X)$는 $a_d \in S(X)_d$로 $a = a_0 + a_1 + \cdots + a_N$으로 쓸 수 있고, 이런 합이 $0$이면 모든 $a_d = 0$이다.
   - (ii) $k$가 무한집합이면, $f + \operatorname{Van}_{\mathbb{P}}(X)$를 $f|_{\operatorname{Cone}(X)}$로 보내는 함수 $S(X) \to k[\operatorname{Cone}(X)]$는 $k$-대수 동형사상이다. $S(X)_d$는 모든 $c \in k$와 $v \in \operatorname{Cone}(X)$에서 $h(cv) = c^dh(v)$인 $h \in k[\operatorname{Cone}(X)]$ 전체로 옮겨진다.
3. (기약) $X$가 공집합이 아닌 닫힌집합이라 하자. $X$가 [[irreducible-topological-space|기약]]인 것은 정확히 $S(X)$가 [[integral-domain|정역]]일 때이다. $k$가 무한집합이면 이것은 $\operatorname{Cone}(X)$가 기약인 것과도 같고, $X_1, \dots, X_r$이 $X$의 [[irreducible-components-of-a-space|기약 성분]]을 한 번씩 늘어놓은 것일 때 $\operatorname{Cone}(X_1), \dots, \operatorname{Cone}(X_r)$은 $\operatorname{Cone}(X)$의 기약 성분을 한 번씩 늘어놓은 것이다.
4. (좌표조각의 좌표환) $X$가 닫힌집합이고 $X \cap U_i \ne \emptyset$이며 $V = u_i^{-1}(X \cap U_i) \subseteq k^n$이라 하자. $V$는 공집합이 아닌 대수적 집합이고, 모든 $m \ge 0$에서 $x_i^m \ne 0$이다. [[ring-of-fractions|분수환]] $S(X)_{x_i}$의 부분집합
   $$
   \Bigl\{\frac{a}{x_i^m} : m \ge 0,\ a \in S(X)_m\Bigr\}
   $$
   은 $S(X)_{x_i}$의 부분환이고 $k[V]$와 $k$-대수로 동형이다. $X_i$를 뺀 부정원 $X_1, \dots, X_{i-1}, X_{i+1}, \dots, X_{n+1}$의 $j$번째 것이 $X_l$이면, 이 동형사상은 $V$의 $j$번째 좌표함수를 $\frac{x_l}{x_i}$로 보낸다.
5. (동차 좌표환은 점집합의 모양으로 정해지지 않는다) $k$가 무한집합이라 하고 $\mathbb{P}^2(k)$의 좌표를 $X, Y, Z$로 쓰자. $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$이라 하면 $[s : t]$를 $[s^2 : st : t^2]$으로 보내는 함수 $\mathbb{P}^1(k) \to E$는 [[homeomorphism|위상동형사상]]이다. $\operatorname{Van}_{\mathbb{P}}(E)$는 $XZ - Y^2$으로 생성되고, 모든 $d \ge 0$에서 $\dim_k S(E)_d = 2d + 1$이다. $S(\mathbb{P}^1(k)) = k[X_1, X_2]$이고 $\dim_k S(\mathbb{P}^1(k))_d = d + 1$이다. 두 환 $S(\mathbb{P}^1(k))$와 $S(E)$는 $k$-대수로 동형이 아니다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $S = k[X_1, \dots, X_{n+1}]$ and $P = k[X_1, \dots, X_n]$ be polynomial rings in several variables. The space $\mathbb{P}^n(k)$, the charts $u_i : k^n \to U_i$ and the sets $\mathbb{P}(W)$ are those of the item on projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$ and the topology of $\mathbb{P}^n(k)$ are those of the item on projective algebraic sets. The notations $\mathbf{Z}$ and $\operatorname{Van}$ are those for algebraic sets and vanishing ideals in $k^{n+1}$ or $k^n$, and $k[V]$ is the coordinate ring. The notation $S_d$ is that of the item on homogeneous ideals.

**The cone.** For $X \subseteq \mathbb{P}^n(k)$ the set
$$
\begin{aligned}
&\operatorname{Cone}(X) = \{0\} \\
&\quad \cup \{v \in k^{n+1} - \{0\} : [v] \in X\}
\end{aligned}
$$
is called the **affine cone** of $X$. We have $\operatorname{Cone}(\emptyset) = \{0\}$.

**The homogeneous coordinate ring.** If $X$ is a **nonempty** closed subset of $\mathbb{P}^n(k)$, then $\operatorname{Van}_{\mathbb{P}}(X)$ is a proper homogeneous ideal of $S$. The quotient ring
$$
S(X) = S/\operatorname{Van}_{\mathbb{P}}(X)
$$
is then called the **homogeneous coordinate ring** of $X$. We write $x_i = X_i + \operatorname{Van}_{\mathbb{P}}(X)$ and $S(X)_d = \{F + \operatorname{Van}_{\mathbb{P}}(X) : F \in S_d\}$. The ring $S(X)$ is a commutative $k$-algebra. The elements of $S(X)$ are not functions from $X$ to $k$.

The following hold, where $X, Y \subseteq \mathbb{P}^n(k)$.

1. (Cones)
   - (i) The map sending $X$ to $\operatorname{Cone}(X)$ is a bijection between the subsets of $\mathbb{P}^n(k)$ and the sets $K \subseteq k^{n+1}$ that contain $0$ and satisfy $cv \in K$ for all $c \in k$ and $v \in K$. We have $X \subseteq Y$ if and only if $\operatorname{Cone}(X) \subseteq \operatorname{Cone}(Y)$, and $\operatorname{Cone}(X \cup Y) = \operatorname{Cone}(X) \cup \operatorname{Cone}(Y)$, $\operatorname{Cone}(X \cap Y) = \operatorname{Cone}(X) \cap \operatorname{Cone}(Y)$. In particular, $X \cap Y = \emptyset$ if and only if $\operatorname{Cone}(X) \cap \operatorname{Cone}(Y) = \{0\}$.
   - (ii) $X$ is closed in $\mathbb{P}^n(k)$ if and only if $\operatorname{Cone}(X)$ is an algebraic set in $k^{n+1}$. If $I$ is a proper homogeneous ideal of $S$, then $\operatorname{Cone}(\mathbf{Z}_{\mathbb{P}}(I)) = \mathbf{Z}(I)$.
   - (iii) If $k$ is infinite and $X \ne \emptyset$, then $\operatorname{Van}(\operatorname{Cone}(X)) = \operatorname{Van}_{\mathbb{P}}(X)$.
   - (iv) If $W$ is a subspace of $k^{n+1}$, then $\operatorname{Cone}(\mathbb{P}(W)) = W$.
2. (The pieces of the homogeneous coordinate ring) Let $X$ be a nonempty closed set.
   - (i) $S(X)_d$ is a finite-dimensional subspace with $\dim_k S(X)_d = \dim_k S_d - \dim_k(\operatorname{Van}_{\mathbb{P}}(X) \cap S_d)$. We have $S(X)_0 = k$, and $ab \in S(X)_{d+e}$ if $a \in S(X)_d$ and $b \in S(X)_e$. Every $a \in S(X)$ can be written as $a = a_0 + a_1 + \cdots + a_N$ with $a_d \in S(X)_d$, and if such a sum is $0$, then all $a_d = 0$.
   - (ii) If $k$ is infinite, then the map $S(X) \to k[\operatorname{Cone}(X)]$ sending $f + \operatorname{Van}_{\mathbb{P}}(X)$ to $f|_{\operatorname{Cone}(X)}$ is an isomorphism of $k$-algebras. It carries $S(X)_d$ onto the set of all $h \in k[\operatorname{Cone}(X)]$ with $h(cv) = c^dh(v)$ for all $c \in k$ and $v \in \operatorname{Cone}(X)$.
3. (Irreducibility) Let $X$ be a nonempty closed set. Then $X$ is irreducible if and only if $S(X)$ is an integral domain. If $k$ is infinite, this is also equivalent to $\operatorname{Cone}(X)$ being irreducible, and if $X_1, \dots, X_r$ lists the irreducible components of $X$ once each, then $\operatorname{Cone}(X_1), \dots, \operatorname{Cone}(X_r)$ lists the irreducible components of $\operatorname{Cone}(X)$ once each.
4. (Coordinate rings of the charts) Let $X$ be a closed set with $X \cap U_i \ne \emptyset$ and let $V = u_i^{-1}(X \cap U_i) \subseteq k^n$. Then $V$ is a nonempty algebraic set, and $x_i^m \ne 0$ for all $m \ge 0$. The subset
   $$
   \Bigl\{\frac{a}{x_i^m} : m \ge 0,\ a \in S(X)_m\Bigr\}
   $$
   of the ring of fractions $S(X)_{x_i}$ is a subring of $S(X)_{x_i}$ and is isomorphic to $k[V]$ as a $k$-algebra. If the $j$th of the indeterminates $X_1, \dots, X_{i-1}, X_{i+1}, \dots, X_{n+1}$ other than $X_i$ is $X_l$, then this isomorphism sends the $j$th coordinate function of $V$ to $\frac{x_l}{x_i}$.
5. (The homogeneous coordinate ring is not determined by the shape of the point set) Let $k$ be infinite and write $X, Y, Z$ for the coordinates of $\mathbb{P}^2(k)$. Put $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$. The map $\mathbb{P}^1(k) \to E$ sending $[s : t]$ to $[s^2 : st : t^2]$ is a homeomorphism. The ideal $\operatorname{Van}_{\mathbb{P}}(E)$ is generated by $XZ - Y^2$, and $\dim_k S(E)_d = 2d + 1$ for all $d \ge 0$. We have $S(\mathbb{P}^1(k)) = k[X_1, X_2]$ and $\dim_k S(\mathbb{P}^1(k))_d = d + 1$. The rings $S(\mathbb{P}^1(k))$ and $S(E)$ are not isomorphic as $k$-algebras.
:::

## 직관

사영공간의 점은 $k^{n+1}$에서 원점을 지나는 직선입니다. 점을 모으면 직선이 모이고, 그 직선들을 모두 칠한 것이 원뿔입니다. 사영평면의 원뿔곡선 $x^2 + y^2 = z^2$을 $k^3$에서 보면 정말로 원뿔 모양이 됩니다. 사영공간의 도형을 다루기 어려울 때 원뿔로 옮기면 $k^{n+1}$의 대수적 집합에 대해 아는 것을 쓸 수 있습니다.

아핀 대수적 집합의 좌표환은 그 위의 함수로 이루어진 환이었습니다. 사영공간에서는 $x_1$이라는 말이 점의 함수가 되지 못합니다. 대표를 바꾸면 값이 바뀔 수 있기 때문입니다. 그래도 $x_1$은 원뿔 위에서는 함수입니다. 또 차수가 같은 둘의 비 $x_1/x_2$는 대표와 무관하므로, $x_2$가 $0$이 아닌 점에서는 진짜 함수가 됩니다. (4)는 좌표조각 위의 다항함수가 모두 이런 비라는 말입니다.

(5)는 주의할 점입니다. 동차 좌표환은 도형이 사영공간에 어떻게 놓였는지를 함께 기억합니다. 직선과 원뿔곡선은 $[s : t]$로 똑같이 매개되지만, 차수 $1$의 조각이 하나는 $2$차원, 다른 하나는 $3$차원입니다.

## 성질의 증명

:::proof
$X$가 공집합이 아닌 닫힌집합이면 $\operatorname{Van}_{\mathbb{P}}(X)$는 $S_+$에 포함되는 동차 아이디얼이므로([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (3)의 (i)) 정의가 뜻을 갖는다. 아래에서 $J = \operatorname{Van}_{\mathbb{P}}(X)$로 쓴다.

**1의 증명.** (i) $v \ne 0$이면 $v \in \operatorname{Cone}(X)$인 것은 정확히 $[v] \in X$일 때이다. $c \ne 0$이면 $[cv] = [v]$이므로 $\operatorname{Cone}(X)$는 상수배에 닫혀 있다. $K$가 진술의 조건을 만족하면 $\{[v] : v \in K,\ v \ne 0\}$의 원뿔은 $K$이고, $\operatorname{Cone}(X)$에서 이렇게 얻는 집합은 $X$이다. 나머지는 첫 문장에서 나온다.

(ii) $I$가 동차인 진아이디얼이면 $I \subseteq S_+$이므로([[homogeneous-ideal|동차 아이디얼]]의 (5)의 (i)) $0 \in \mathbf{Z}(I)$이다. $v \ne 0$이면 $v \in \mathbf{Z}(I)$인 것은 정확히 $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$일 때이다(사영 대수적 집합과 자리스키 위상의 (1)의 (i)). 따라서 $\operatorname{Cone}(\mathbf{Z}_{\mathbb{P}}(I)) = \mathbf{Z}(I)$이다. $X$가 닫혀 있고 공집합이 아니면 $X = \mathbf{Z}_{\mathbb{P}}(J)$이므로(같은 항목의 (3)의 (iii)) $\operatorname{Cone}(X) = \mathbf{Z}(J)$이고, $\operatorname{Cone}(\emptyset) = \{0\} = \mathbf{Z}(S_+)$이다.

거꾸로 $\operatorname{Cone}(X) = \mathbf{Z}(T)$, $T \subseteq S$라 하자. $k$가 유한집합이면 $X$는 유한집합이므로 닫혀 있다(같은 항목의 (2)). $k$가 무한집합이라 하자. $f \in T$, $f \ne 0$, $N = \operatorname{tdeg} f$이고 $v \in \operatorname{Cone}(X)$이면, 모든 $c \in k$에서 $cv \in \operatorname{Cone}(X)$이므로 $\sum_{d=0}^{N} c^df_{(d)}(v) = f(cv) = 0$이다. $k$가 무한집합이므로 모든 $f_{(d)}(v) = 0$이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)). $T'$이 $T$의 원소의 동차 부분 전체의 집합이면, $v \ne 0$에서 $[v] \in X$이면 $[v] \in \mathbf{Z}_{\mathbb{P}}(T')$이고, $[v] \in \mathbf{Z}_{\mathbb{P}}(T')$이면 모든 $f \in T$에서 $f(v) = 0$이므로 $v \in \operatorname{Cone}(X)$이다. 따라서 $X = \mathbf{Z}_{\mathbb{P}}(T')$이다.

(iii) $f \in \operatorname{Van}(\operatorname{Cone}(X))$이면 $X$의 점의 모든 대표에서 $f$가 $0$이므로 $f \in \operatorname{Van}_{\mathbb{P}}(X)$이다(같은 항목의 (3)의 (ii)). 거꾸로 $f \in \operatorname{Van}_{\mathbb{P}}(X)$이면 $f$는 $X$의 점의 모든 대표에서 $0$이고, $X \ne \emptyset$이므로 $f \in S_+$이고 $f(0) = 0$이다.

(iv) $v \ne 0$이면 $[v] \in \mathbb{P}(W)$인 것은 정확히 $v \in W$일 때이다([[projective-space-over-a-field|체 위의 사영공간]]의 (4)의 (i)).

**2의 증명.** (i) $S(X)_0 = k$는 상수의 잉여류 전체를 $k$로 본 것이고, 나머지와 함께 동차 아이디얼의 (6)이다.

(ii) (1)의 (ii)와 (iii)에 의해 $\operatorname{Cone}(X)$는 공집합이 아닌 대수적 집합이고 그 소멸 아이디얼은 $J$이다. 따라서 첫 문장은 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1)이다. $h$가 $F \in S_d$의 제한이면 $h(cv) = c^dh(v)$이다. 거꾸로 $h$가 이 조건을 만족하고 $h$가 $f$의 제한이며 $f = \sum_{e=0}^{N} f_{(e)}$, $N \ge d$라 하자. $v \in \operatorname{Cone}(X)$이면 모든 $c \in k$에서 $\sum_{e=0}^{N} c^ef_{(e)}(v) = c^dh(v)$이고 $k$가 무한집합이므로 $h(v) = f_{(d)}(v)$이다. 곧 $h$는 $f_{(d)} \in S_d$의 제한이다.

**3의 증명.** $X$가 기약인 것은 $J$가 [[maximal-and-prime-ideals|소 아이디얼]]인 것과 같고(사영 대수적 집합과 자리스키 위상의 (3)의 (iv)), 이는 $S/J$가 정역인 것과 같다. $k$가 무한집합이면 $J = \operatorname{Van}(\operatorname{Cone}(X))$이므로 이는 $\operatorname{Cone}(X)$가 기약인 것과 같다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (3)). $X_1, \dots, X_r$이 $X$의 기약 성분이면 $X_i$는 닫혀 있고 기약이므로 $\operatorname{Cone}(X_i)$는 기약인 대수적 집합이다. $r \ge 1$이고 $X = X_1 \cup \cdots \cup X_r$이므로 (1)의 (i)에 의해 $\operatorname{Cone}(X)$는 $\operatorname{Cone}(X_1), \dots, \operatorname{Cone}(X_r)$의 합집합이고, 서로 다른 둘은 포함관계가 없다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 이들은 $\operatorname{Cone}(X)$의 기약 성분이다.

**4의 증명.** $V$가 대수적 집합인 것은 사영 대수적 집합과 자리스키 위상의 (4)이다. $p \in X \cap U_i$에서 $X_i^m$이 $0$이 아니므로 $x_i^m \ne 0$이고, 분수환 $S(X)_{x_i}$가 정해진다. 진술의 부분집합을 $R_0$이라 하자. $X_i$를 뺀 부정원의 $j$번째 것이 $X_l$일 때 $X_j \in P$를 $\frac{x_l}{x_i}$로 보내는 $k$-대수 준동형 $\theta : P \to S(X)_{x_i}$를 생각하자([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (1)). $f \in P$, $f \ne 0$이고 $m = \operatorname{tdeg} f$라 하자. $0 \le j \le m$마다 $f_{(j)}$의 $X_1, \dots, X_n$ 자리에 $X_i$를 뺀 $S$의 부정원을 차례로 대입하고 $X_i^{m-j}$을 곱해, 모두 더한 것을 $F$라 하자. $F$는 $m$차 동차다항식이고 $X_i$ 자리에 $1$을, 나머지 자리에 차례로 $X_1, \dots, X_n$을 대입하면 $f$이다. $F$의 단항식마다 $m$개의 부정원을 하나씩 $x_i$로 나누면
$$
\theta(f) = \frac{F + J}{x_i^m} \in R_0
$$
이다. $f = 0$이면 $\theta(f) = 0 \in R_0$이다. 거꾸로 $F \in S_m$이면 $F$에 같은 대입을 한 $f \in P$에서 같은 계산으로 $\theta(f) = \frac{F + J}{x_i^m}$이다. 따라서 $\theta(P) = R_0$이고, $R_0$은 준동형의 상이므로 부분환이다.

$F$와 $f$가 위와 같으면, $\theta(f) = 0$인 것은 정확히 $X_i^NF \in J$인 $N \ge 0$이 있을 때이다([[ring-of-fractions|분수환]]의 (3)의 (ii)). $X_i^NF$가 $X$의 모든 점에서 $0$이면 $F$는 $X \cap U_i$의 모든 점에서 $0$이고, 거꾸로 $F$가 $X \cap U_i$의 모든 점에서 $0$이면 $X_iF$는 $X$의 모든 점에서 $0$이다. $a \in V$에서 $F(u_i(a)) = 0$은 $f(a) = 0$과 같은 말이므로 $\operatorname{Ker} \theta = \operatorname{Van}(V)$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1)과 좌표환의 (1)에 의해 $k[V] \cong P/\operatorname{Van}(V) \cong R_0$이고, 이 동형사상은 $j$번째 좌표함수를 $\theta(X_j)$로 보낸다.

**5의 증명.** 이 함수를 $\beta$라 하자. $\beta$는 전단사이다([[parametrization-of-a-conic|원뿔곡선의 매개화]]의 (1)). $F \in k[X, Y, Z]$가 동차다항식이면 $\beta^{-1}(\mathbf{Z}_{\mathbb{P}}(F) \cap E)$는 동차다항식 $F(X_1^2, X_1X_2, X_2^2)$의 영점이므로 $\beta$는 연속이다. $\mathbb{P}^1(k)$의 닫힌집합은 유한집합과 전체이고(사영 대수적 집합과 자리스키 위상의 (9)) 그 상은 유한집합과 $E$이므로 $E$에서 닫혀 있다. 따라서 $\beta$는 위상동형사상이다.

$q = XZ - Y^2$이라 하자. $F \in k[X, Y, Z]$가 $d$차 동차다항식이면, 단항식의 $Y^2$을 $XZ$로 거듭 바꾸어 $F - A - YB \in qS$인 $d$차 동차다항식 $A \in k[X, Z]$와 $d - 1$차 동차다항식 $B \in k[X, Z]$를 얻는다($d = 0$이면 $B = 0$). $F \in \operatorname{Van}_{\mathbb{P}}(E)$이면 모든 $s, t \in k$에서
$$
A(s^2, t^2) + stB(s^2, t^2) = 0
$$
이다($(s, t) = (0, 0)$에서는 $d \ge 1$이면 양쪽이 $0$이고, $d = 0$이면 $F$는 상수라 $F = 0$이다). $k$가 무한집합이므로 $A(X_1^2, X_2^2) + X_1X_2B(X_1^2, X_2^2) = 0$이다. 앞의 항에는 $X_1$의 지수가 짝수인 단항식만, 뒤의 항에는 홀수인 단항식만 있으므로 $A = B = 0$이고 $F \in qS$이다. $q \in \operatorname{Van}_{\mathbb{P}}(E)$이므로 $\operatorname{Van}_{\mathbb{P}}(E) = qS$이다. 같은 계산에서, $X^aZ^b$($a + b = d$) $d + 1$개와 $X^aYZ^b$($a + b = d - 1$) $d$개의 잉여류는 $S(E)_d$를 생성하고 일차독립이다. 따라서 $\dim_k S(E)_d = 2d + 1$이다. $k$가 무한집합이므로 $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^1(k)) = \{0\}$이고(사영 대수적 집합과 자리스키 위상의 (7)) $S(\mathbb{P}^1(k)) = k[X_1, X_2]$이며, 그 $d$차 조각은 $d + 1$차원이다(동차 아이디얼의 (1)).

$\varphi : k[X_1, X_2] \to S(E)$가 $k$-대수 동형사상이라 하자. $f$를 상수항 $a_0$으로 보내는 함수 $\varepsilon : S(E) \to k$는 (2)의 (i)에 의해 $k$-대수 준동형이고, 그 핵 $\mathfrak{n}$은 상수항이 $0$인 원소 전체이다. $c_1 = \varepsilon(\varphi(X_1))$, $c_2 = \varepsilon(\varphi(X_2))$라 하면 $\varepsilon \circ \varphi$는 $(c_1, c_2)$에서의 대입이므로 그 핵은 $X_1 - c_1$과 $X_2 - c_2$로 생성된다(점집합의 소멸 아이디얼의 (4)). 따라서 $\mathfrak{n}$은 $g_1 = \varphi(X_1 - c_1)$과 $g_2 = \varphi(X_2 - c_2)$로 생성된다. $g_1$과 $g_2$의 상수항은 $0$이므로, $g_1a + g_2b$의 $S(E)_1$ 성분은 $g_1$과 $g_2$의 $S(E)_1$ 성분에 각각 $a$와 $b$의 상수항을 곱해 더한 것이다. $S(E)_1 \subseteq \mathfrak{n}$이므로 $S(E)_1$은 원소 둘로 생성되는 벡터공간이고 $\dim_k S(E)_1 \le 2$이다. 이것은 $\dim_k S(E)_1 = 3$에 어긋난다.
:::

## 예시와 반례

:::example[한 점의 원뿔과 동차 좌표환]
$k$가 무한집합이고 $X = \{[0 : 0 : 1]\} \subseteq \mathbb{P}^2(k)$라 합시다. $\operatorname{Cone}(X)$는 셋째 좌표축입니다. $\operatorname{Van}_{\mathbb{P}}(X) = X_1S + X_2S$이고 $S(X) \cong k[T]$이며, 모든 $d$에서 $S(X)_d$는 $1$차원입니다. 아핀공간의 한 점은 좌표환이 $k$였습니다. 사영공간의 한 점은 원뿔이 직선이므로 동차 좌표환이 직선의 좌표환입니다. $S(X)_{x_3}$에서 (4)의 부분환은 $k$이고, 이것이 $U_3$ 안의 점 $(0, 0)$의 좌표환입니다.
:::

:::example[원뿔곡선의 두 좌표조각]
$E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$에서 (4)를 써 봅시다. $S(E)$에서 $xz = y^2$입니다. $U_1$에서는 $z/x = (y/x)^2$이므로 부분환은 $k[y/x]$이고, 이것은 포물선의 좌표환입니다. $U_2$에서는 $(x/y)(z/y) = 1$이므로 부분환은 $k[x/y, z/y]$에서 두 생성원이 서로 역원인 환이고, 쌍곡선의 좌표환입니다.
:::

:::counterexample[원소가 둘인 체에서 원뿔의 소멸 아이디얼]
$k = \mathbb{Z}_2$, $n = 0$, $X = \mathbb{P}^0(k)$라 합시다. $\operatorname{Cone}(X) = k$이고 $\operatorname{Van}(\operatorname{Cone}(X))$에는 $X_1^2 + X_1$이 속합니다. 그런데 $\operatorname{Van}_{\mathbb{P}}(X) = \{0\}$입니다. (1)의 (iii)에서 $k$가 무한집합이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[원뿔의 기약성과 공집합]
$\operatorname{Cone}(\emptyset) = \{0\}$은 한 점이므로 기약이지만 $\emptyset$은 기약이 아닙니다. (3)에서 $X$가 공집합이 아니라고 한 까닭입니다.
:::

## 확인 질문

:::check[$k$가 무한집합일 때 $\mathbb{P}^1(k)$의 두 점 $X = \{[1 : 0], [0 : 1]\}$의 원뿔과 동차 좌표환은 무엇이고, $S(X)$는 정역입니까?]
원뿔은 $k^2$의 두 좌표축의 합집합입니다. $\operatorname{Van}_{\mathbb{P}}(X) = X_1X_2S$이므로 $S(X) = k[X_1, X_2]/(X_1X_2)$이고, $x_1x_2 = 0$인데 $x_1, x_2 \ne 0$이므로 정역이 아닙니다. 기약 성분은 두 점이고 그 원뿔은 두 축입니다.
:::

:::check[$x_1 \in S(X)$를 $X$ 위의 함수로 읽을 수 없는데, $U_2$ 위에서 $\frac{x_1}{x_2}$는 왜 함수로 읽을 수 있습니까?]
대표 $v$를 $cv$로 바꾸면 $v_1$은 $cv_1$이 되지만 $\frac{v_1}{v_2}$은 그대로입니다. $U_2$에서는 $v_2 \ne 0$이므로 나눌 수 있습니다. 차수가 같은 두 동차다항식의 비가 모두 그렇습니다.
:::
