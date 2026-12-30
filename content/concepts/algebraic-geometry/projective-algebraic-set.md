---
title: 사영 대수적 집합과 자리스키 위상
title_en: Projective Algebraic Sets and the Zariski Topology
aliases: [사영 대수적 집합, 사영공간의 자리스키 위상, 사영 소멸 아이디얼, projective algebraic set, projective variety, Zariski topology on projective space]
kind: definition
field: algebraic-geometry
msc: ["14A10", "14N05"]
level: undergrad
summary: 동차다항식의 공통 영점으로 나타나는 집합을 닫힌집합으로 하는 사영공간의 위상을 정한다. 폐포와 기약을 동차 아이디얼로 읽고, 좌표조각이 kⁿ 과 위상동형임을 보인다. 닫힌집합의 기약 성분은 유한 개이고, 무한체 위의 사영공간은 기약이며, 사영변환은 위상동형사상이다.
requires: [family-of-sets, de-morgan-laws-sets, finite-set, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, maximal-and-prime-ideals, radical-of-an-ideal, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, total-degree-and-homogeneous-polynomials, maximal-condition-on-submodules, hilbert-basis-theorem-for-the-maximal-condition, algebraic-set, vanishing-ideal, basis-over-a-field, basis-extension-over-a-field, matrices-and-linear-maps-over-a-field, plane-algebraic-curve, topological-space, closed-set, interior-and-closure, dense-subset, subspace-topology, compact-space, continuous-map, continuity-criteria, homeomorphism, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space, projective-space-over-a-field, homogeneous-ideal]
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장: 영점의 정의와 projective variety 의 정의 (tex/alg-geom/proj-var.tex:134–160), 원뿔곡선을 세 좌표조각에서 보는 예 (162–182), Homogeneous ideals 절의 정의와 연습문제 (195–202), 교집합과 합집합에 관한 문장 (253–255), As ringed spaces 절의 위상의 정의 (265–273)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고 좌표의 번호는 0 부터이다. 출처는 동차 아이디얼 I 에서 모든 f ∈ I 가 0 이라는 조건이 점마다 잘 정해진다는 것을 연습문제로 두고, 교집합과 합집합의 성질은 아핀일 때와 글자 그대로 같다고 적는다. (1)과 (2)가 그것을 아무 체 위에서 적고 증명한 것이다. 예 '쌍곡선과 포물선이 한 도형이 되는 곳'은 좌표조각마다 다른 곡선이 보인다는 점에서 출처의 원뿔곡선의 예와 같은 생각이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, 동차 아이디얼의 정의 뒤의 문장 (p.12)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 V 위에서 0 인 다항식의 동차 아이디얼 I(V) 와 Z(J) 를 정하고, Z(J) 를 닫힌집합으로 하여 자리스키 위상을 정한다. 이 항목의 소멸 아이디얼은 동차 부분이 모두 0 이 되는 다항식의 집합으로 정하고, 무한체에서는 출처의 뜻과 같다는 것을 (3)의 (ii)에 적는다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Definition 1.1 (p.2), 그 뒤의 위상의 정의와 Remark 1.4, Notation 1.5 (p.3)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 소멸 아이디얼의 공통 영점과 같은 집합을 projective variety 라 하고, 이 말에 기약을 넣지 않는다고 적는다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "§4.2, projective algebraic set 의 정의 (p.28)"
    checked: original
    note: "출처는 아무 체 K 위에서 동차 아이디얼의 동차 원소가 모두 0 이 되는 점의 집합을 projective algebraic set 이라 하고, 유한 개의 동차다항식으로 적는다. 이 항목의 정의와 (1)의 (ii)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $S = k[X_1, \dots, X_{n+1}]$, $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 사영공간 $\mathbb{P}^n(k)$, 대표, 좌표조각 $U_i$와 $u_i : k^n \to U_i$, 사영 부분공간 $\mathbb{P}(W)$, 사영변환은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. 동차 부분 $f_{(d)}$와 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], 동차 아이디얼과 $S_d$, $S_+$는 [[homogeneous-ideal|동차 아이디얼]], 공통 영점 $\mathbf{Z}(T) \subseteq k^n$은 [[algebraic-set|대수적 집합]]의 것이다. $k^n$에는 [[zariski-topology|자리스키 위상]]을 준다. 기약은 [[irreducible-topological-space|기약인 위상공간]]의 것이다.

**점에서 $0$인지.** $F \in S$가 $d$차 동차다항식이고 $v \in k^{n+1} - \{0\}$, $c \in k^{\times}$이면 $F(cv) = c^dF(v)$이다. 따라서 $F(v) = 0$인지는 점 $p = [v]$의 대표와 무관하다. $F(v) = 0$일 때 $F(p) = 0$이라 쓰고, 그렇지 않을 때 $F(p) \ne 0$이라 쓴다.

**사영 대수적 집합.** $T$가 $S$의 동차다항식으로 이루어진 집합일 때(차수는 서로 달라도 된다)
$$
\begin{aligned}
&\mathbf{Z}_{\mathbb{P}}(T) = \{p \in \mathbb{P}^n(k) : \\
&\quad \text{모든 } F \in T \text{에서 } F(p) = 0\}
\end{aligned}
$$
으로 쓴다. $T = \{F_1, \dots, F_s\}$이면 $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$로도 쓴다. $n = 2$이면 [[plane-algebraic-curve|사영평면의 대수곡선]]의 $\mathbf{Z}_{\mathbb{P}}(F)$와 같다. $I$가 $S$의 동차 아이디얼이면, $I$에 속하는 동차다항식 전체의 집합 $T$에 대하여 $\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(T)$로 정한다. $X \subseteq \mathbb{P}^n(k)$가 **사영 대수적 집합**(projective algebraic set)인 것은 정확히 $X = \mathbf{Z}_{\mathbb{P}}(T)$인 $T$가 있을 때이다. 기약이라고 가정하지 않는다.

**소멸 아이디얼.** $X \subseteq \mathbb{P}^n(k)$일 때
$$
\begin{aligned}
&\operatorname{Van}_{\mathbb{P}}(X) = \{f \in S : \\
&\quad \text{모든 } d \ge 0 \text{과 } p \in X \text{에서} \\
&\quad f_{(d)}(p) = 0\}
\end{aligned}
$$
으로 쓴다.

**자리스키 위상.** $\mathbb{P}^n(k) - X$($X$는 사영 대수적 집합) 꼴인 집합 전체의 집합족을 $\mathbb{P}^n(k)$ 위의 **자리스키 위상**(Zariski topology)이라 한다. 아래 (2)에 의해 이것은 위상이다. 이후 $\mathbb{P}^n(k)$에는 이 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다.

다음이 성립한다. $I$와 $J$는 $S$의 동차 아이디얼이고 $X, Y \subseteq \mathbb{P}^n(k)$이다.

1. (공통 영점)
   - (i) $v \ne 0$이면, $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$인 것은 정확히 모든 $f \in I$에서 $f(v) = 0$일 때이다. $I = F_1S + \cdots + F_sS$이고 $F_1, \dots, F_s$가 동차다항식이면 $\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$이다.
   - (ii) (유한 개로 충분하다) 사영 대수적 집합은 모두 $s \ge 0$인 유한 개의 동차다항식으로 $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$ 꼴로 쓸 수 있고, 따라서 동차 아이디얼 $I$로 $\mathbf{Z}_{\mathbb{P}}(I)$ 꼴로 쓸 수 있다.
   - (iii) $I \subseteq J$이면 $\mathbf{Z}_{\mathbb{P}}(J) \subseteq \mathbf{Z}_{\mathbb{P}}(I)$이다. $\mathbf{Z}_{\mathbb{P}}(\{0\}) = \mathbb{P}^n(k)$이고 $\mathbf{Z}_{\mathbb{P}}(S) = \mathbf{Z}_{\mathbb{P}}(S_+) = \emptyset$이다. $\mathbf{Z}_{\mathbb{P}}(\operatorname{rad} I) = \mathbf{Z}_{\mathbb{P}}(I)$이다. 또
     $$
     \begin{aligned}
     &\mathbf{Z}_{\mathbb{P}}(I) \cup \mathbf{Z}_{\mathbb{P}}(J) \\
     &\quad = \mathbf{Z}_{\mathbb{P}}(I \cap J) = \mathbf{Z}_{\mathbb{P}}(IJ), \\
     &\mathbf{Z}_{\mathbb{P}}(I) \cap \mathbf{Z}_{\mathbb{P}}(J) \\
     &\quad = \mathbf{Z}_{\mathbb{P}}(I + J)
     \end{aligned}
     $$
     이다.
2. (위상) 자리스키 위상은 $\mathbb{P}^n(k)$ 위의 위상이고, 닫힌집합은 정확히 사영 대수적 집합이다. $\mathbb{P}^n(k)$의 유한 부분집합은 닫힌집합이다. 열린집합은 모두, 차수가 $1$ 이상이고 $0$이 아닌 유한 개의 동차다항식 $F$에 대한 $\mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(F)$의 합집합이다.
3. (소멸 아이디얼)
   - (i) $\operatorname{Van}_{\mathbb{P}}(X)$는 동차 아이디얼이고 근기 아이디얼이다. $\operatorname{Van}_{\mathbb{P}}(\emptyset) = S$이고, $X \ne \emptyset$이면 $\operatorname{Van}_{\mathbb{P}}(X) \subseteq S_+$이다. $X \subseteq Y$이면 $\operatorname{Van}_{\mathbb{P}}(Y) \subseteq \operatorname{Van}_{\mathbb{P}}(X)$이고, $\operatorname{Van}_{\mathbb{P}}(X \cup Y) = \operatorname{Van}_{\mathbb{P}}(X) \cap \operatorname{Van}_{\mathbb{P}}(Y)$이다.
   - (ii) $k$가 [[finite-set|무한집합]]이면 $f \in \operatorname{Van}_{\mathbb{P}}(X)$인 것은 정확히, $[v] \in X$인 모든 $v \in k^{n+1} - \{0\}$에서 $f(v) = 0$일 때이다.
   - (iii) (폐포) $\overline{X} = \mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X))$이고 $\operatorname{Van}_{\mathbb{P}}(\overline{X}) = \operatorname{Van}_{\mathbb{P}}(X)$이다. 따라서 $X$와 $Y$가 닫혀 있고 $\operatorname{Van}_{\mathbb{P}}(X) = \operatorname{Van}_{\mathbb{P}}(Y)$이면 $X = Y$이다.
   - (iv) (기약) $X$가 기약인 것은 정확히 $\operatorname{Van}_{\mathbb{P}}(X)$가 [[maximal-and-prime-ideals|소 아이디얼]]일 때이다.
4. (좌표조각) $1 \le i \le n + 1$이라 하자. $U_i = \mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(X_i)$는 열린집합이고, $u_i : k^n \to U_i$는 [[homeomorphism|위상동형사상]]이다. 따라서 $V \subseteq k^n$이 대수적 집합인 것은 정확히 $u_i(V)$가 $U_i$에서 닫혀 있을 때이다. 더 자세히, $F \in S$가 동차다항식이고 $F$의 $X_i$ 자리에 $1$을, 나머지 자리에 차례로 $X_1, \dots, X_n$을 대입한 다항식을 $F_i^{\flat} \in P$라 하면
   $$
   u_i^{-1}(\mathbf{Z}_{\mathbb{P}}(F) \cap U_i) = \mathbf{Z}(F_i^{\flat})
   $$
   이다.
5. (닫힘은 국소적이다) $E$가 위상공간이고 $Z \subseteq E$이며, $\mathcal{U}$가 $E$의 열린집합으로 이루어지고 $\bigcup \mathcal{U} = E$인 집합족이라 하자. $Z$가 $E$에서 닫혀 있는 것은 정확히 모든 $U \in \mathcal{U}$에서 $Z \cap U$가 $U$에서 닫혀 있을 때이다. 특히 $X \subseteq \mathbb{P}^n(k)$가 닫혀 있는 것은 정확히 $1 \le i \le n + 1$인 모든 $i$에서 $u_i^{-1}(X \cap U_i)$가 $k^n$의 대수적 집합일 때이다.
6. (기약 성분) $\mathbb{P}^n(k)$와 그 모든 부분집합은 [[irreducible-components-of-a-space|닫힌집합의 극소 조건]]을 갖는다. 따라서 $\mathbb{P}^n(k)$의 부분집합은 모두 콤팩트 부분집합이고 기약 성분이 유한 개이다. 사영 대수적 집합의 기약 성분은 사영 대수적 집합이고, 그 합집합은 처음의 집합이다.
7. (사영공간의 기약) $k$가 무한집합이거나 $n = 0$이면 $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^n(k)) = \{0\}$이고 $\mathbb{P}^n(k)$는 기약이다. 따라서 이때 $\mathbb{P}^n(k)$의 공집합이 아닌 열린집합은 모두 기약이고 [[dense-subset|조밀]]하다. $k$가 유한집합이고 $n \ge 1$이면 $\mathbb{P}^n(k)$는 기약이 아니다.
8. (사영 부분공간과 사영변환) $r \ge 0$이고 $W$가 $k^{n+1}$의 $r + 1$차원 부분공간이며 $b_1, \dots, b_{r+1}$이 그 [[basis-over-a-field|기저]]라 하자. $\mathbb{P}(W)$는 닫힌집합이고, $[c]$를 $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$로 보내는 전단사 $\mathbb{P}^r(k) \to \mathbb{P}(W)$는 위상동형사상이다. 특히 $k$가 무한집합이면 $\mathbb{P}(W)$는 기약이다. $\mathbb{P}^n(k)$의 사영변환은 모두 위상동형사상 $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$이다.
9. (사영직선) $\mathbb{P}^1(k)$의 닫힌집합은 정확히 유한집합과 $\mathbb{P}^1(k)$이다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $S = k[X_1, \dots, X_{n+1}]$ and $P = k[X_1, \dots, X_n]$ be polynomial rings in several variables. The projective space $\mathbb{P}^n(k)$, representatives, the charts $U_i$ with $u_i : k^n \to U_i$, the projective linear subspaces $\mathbb{P}(W)$ and projective transformations are those of the item on projective space over a field. Homogeneous components $f_{(d)}$ and homogeneous polynomials, homogeneous ideals with $S_d$ and $S_+$, and the set of common zeros $\mathbf{Z}(T) \subseteq k^n$ are those of the respective items. We give $k^n$ the Zariski topology. Irreducibility is that of the item on irreducible topological spaces.

**Vanishing at a point.** If $F \in S$ is homogeneous of degree $d$, $v \in k^{n+1} - \{0\}$ and $c \in k^{\times}$, then $F(cv) = c^dF(v)$. Hence whether $F(v) = 0$ does not depend on the representative of the point $p = [v]$. We write $F(p) = 0$ when $F(v) = 0$, and $F(p) \ne 0$ otherwise.

**Projective algebraic sets.** For a set $T$ of homogeneous polynomials of $S$ (possibly of different degrees) we write
$$
\begin{aligned}
&\mathbf{Z}_{\mathbb{P}}(T) = \{p \in \mathbb{P}^n(k) : \\
&\quad F(p) = 0 \text{ for all } F \in T\}.
\end{aligned}
$$
If $T = \{F_1, \dots, F_s\}$ we also write $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$. For $n = 2$ this agrees with the $\mathbf{Z}_{\mathbb{P}}(F)$ of the item on plane algebraic curves. If $I$ is a homogeneous ideal of $S$, we set $\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(T)$ where $T$ is the set of all homogeneous polynomials belonging to $I$. A subset $X \subseteq \mathbb{P}^n(k)$ is a **projective algebraic set** if and only if $X = \mathbf{Z}_{\mathbb{P}}(T)$ for some $T$. It is not assumed to be irreducible.

**The vanishing ideal.** For $X \subseteq \mathbb{P}^n(k)$ we write
$$
\begin{aligned}
&\operatorname{Van}_{\mathbb{P}}(X) = \{f \in S : \\
&\quad f_{(d)}(p) = 0 \\
&\quad \text{for all } d \ge 0 \text{ and } p \in X\}.
\end{aligned}
$$

**The Zariski topology.** The family of all sets of the form $\mathbb{P}^n(k) - X$ with $X$ a projective algebraic set is called the **Zariski topology** on $\mathbb{P}^n(k)$. By (2) below it is a topology. From now on $\mathbb{P}^n(k)$ carries this topology and its subsets carry the subspace topology.

The following hold, where $I$ and $J$ are homogeneous ideals of $S$ and $X, Y \subseteq \mathbb{P}^n(k)$.

1. (Common zeros)
   - (i) If $v \ne 0$, then $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$ if and only if $f(v) = 0$ for all $f \in I$. If $I = F_1S + \cdots + F_sS$ with $F_1, \dots, F_s$ homogeneous, then $\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$.
   - (ii) (Finitely many suffice) Every projective algebraic set can be written as $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$ with finitely many homogeneous polynomials, $s \ge 0$, and hence as $\mathbf{Z}_{\mathbb{P}}(I)$ with a homogeneous ideal $I$.
   - (iii) If $I \subseteq J$, then $\mathbf{Z}_{\mathbb{P}}(J) \subseteq \mathbf{Z}_{\mathbb{P}}(I)$. We have $\mathbf{Z}_{\mathbb{P}}(\{0\}) = \mathbb{P}^n(k)$, $\mathbf{Z}_{\mathbb{P}}(S) = \mathbf{Z}_{\mathbb{P}}(S_+) = \emptyset$ and $\mathbf{Z}_{\mathbb{P}}(\operatorname{rad} I) = \mathbf{Z}_{\mathbb{P}}(I)$. Moreover
     $$
     \begin{aligned}
     &\mathbf{Z}_{\mathbb{P}}(I) \cup \mathbf{Z}_{\mathbb{P}}(J) \\
     &\quad = \mathbf{Z}_{\mathbb{P}}(I \cap J) = \mathbf{Z}_{\mathbb{P}}(IJ), \\
     &\mathbf{Z}_{\mathbb{P}}(I) \cap \mathbf{Z}_{\mathbb{P}}(J) \\
     &\quad = \mathbf{Z}_{\mathbb{P}}(I + J).
     \end{aligned}
     $$
2. (Topology) The Zariski topology is a topology on $\mathbb{P}^n(k)$, and its closed sets are exactly the projective algebraic sets. Finite subsets of $\mathbb{P}^n(k)$ are closed. Every open set is a union of the sets $\mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(F)$ for finitely many nonzero homogeneous polynomials $F$ of degree at least $1$.
3. (The vanishing ideal)
   - (i) $\operatorname{Van}_{\mathbb{P}}(X)$ is a homogeneous ideal and a radical ideal. We have $\operatorname{Van}_{\mathbb{P}}(\emptyset) = S$, and $\operatorname{Van}_{\mathbb{P}}(X) \subseteq S_+$ if $X \ne \emptyset$. If $X \subseteq Y$, then $\operatorname{Van}_{\mathbb{P}}(Y) \subseteq \operatorname{Van}_{\mathbb{P}}(X)$, and $\operatorname{Van}_{\mathbb{P}}(X \cup Y) = \operatorname{Van}_{\mathbb{P}}(X) \cap \operatorname{Van}_{\mathbb{P}}(Y)$.
   - (ii) If $k$ is infinite, then $f \in \operatorname{Van}_{\mathbb{P}}(X)$ if and only if $f(v) = 0$ for all $v \in k^{n+1} - \{0\}$ with $[v] \in X$.
   - (iii) (Closure) $\overline{X} = \mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X))$ and $\operatorname{Van}_{\mathbb{P}}(\overline{X}) = \operatorname{Van}_{\mathbb{P}}(X)$. Hence if $X$ and $Y$ are closed and $\operatorname{Van}_{\mathbb{P}}(X) = \operatorname{Van}_{\mathbb{P}}(Y)$, then $X = Y$.
   - (iv) (Irreducibility) $X$ is irreducible if and only if $\operatorname{Van}_{\mathbb{P}}(X)$ is a prime ideal.
4. (Charts) Let $1 \le i \le n + 1$. The set $U_i = \mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(X_i)$ is open, and $u_i : k^n \to U_i$ is a homeomorphism. Hence $V \subseteq k^n$ is an algebraic set if and only if $u_i(V)$ is closed in $U_i$. More precisely, if $F \in S$ is homogeneous and $F_i^{\flat} \in P$ is the polynomial obtained from $F$ by substituting $1$ for $X_i$ and $X_1, \dots, X_n$, in this order, for the remaining indeterminates, then
   $$
   u_i^{-1}(\mathbf{Z}_{\mathbb{P}}(F) \cap U_i) = \mathbf{Z}(F_i^{\flat}).
   $$
5. (Closedness is local) Let $E$ be a topological space, let $Z \subseteq E$, and let $\mathcal{U}$ be a family of open sets of $E$ with $\bigcup \mathcal{U} = E$. Then $Z$ is closed in $E$ if and only if $Z \cap U$ is closed in $U$ for all $U \in \mathcal{U}$. In particular, $X \subseteq \mathbb{P}^n(k)$ is closed if and only if $u_i^{-1}(X \cap U_i)$ is an algebraic set in $k^n$ for every $i$ with $1 \le i \le n + 1$.
6. (Irreducible components) $\mathbb{P}^n(k)$ and all of its subsets satisfy the minimal condition on closed subsets. Hence every subset of $\mathbb{P}^n(k)$ is a compact subset and has finitely many irreducible components. The irreducible components of a projective algebraic set are projective algebraic sets, and their union is the given set.
7. (Irreducibility of projective space) If $k$ is infinite or $n = 0$, then $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^n(k)) = \{0\}$ and $\mathbb{P}^n(k)$ is irreducible. Hence in this case every nonempty open subset of $\mathbb{P}^n(k)$ is irreducible and dense. If $k$ is finite and $n \ge 1$, then $\mathbb{P}^n(k)$ is not irreducible.
8. (Projective linear subspaces and projective transformations) Let $r \ge 0$, let $W$ be a subspace of $k^{n+1}$ of dimension $r + 1$, and let $b_1, \dots, b_{r+1}$ be a basis of $W$. Then $\mathbb{P}(W)$ is closed, and the bijection $\mathbb{P}^r(k) \to \mathbb{P}(W)$ sending $[c]$ to $[c_1b_1 + \cdots + c_{r+1}b_{r+1}]$ is a homeomorphism. In particular, $\mathbb{P}(W)$ is irreducible if $k$ is infinite. Every projective transformation of $\mathbb{P}^n(k)$ is a homeomorphism $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$.
9. (The projective line) The closed subsets of $\mathbb{P}^1(k)$ are exactly the finite sets and $\mathbb{P}^1(k)$.
:::

## 직관

$k^n$에서는 다항식의 등식으로 적을 수 있는 집합을 닫힌집합이라 불렀습니다. 사영공간에서도 같은 일을 하되, 점에서 $0$인지를 물을 수 있는 동차다항식만 씁니다. $X_1 - 1 = 0$ 같은 식은 대표를 바꾸면 참과 거짓이 달라지므로 사영공간의 점에 대한 말이 되지 못합니다.

지구본과 지도책에 빗대면, 사영공간이 지구본이고 좌표조각 $U_i$가 지도 한 장입니다. (4)는 어느 지도에서 보아도 닫힌집합이 무엇인지에 대한 말이 지구본에서와 같다는 뜻이고, (5)는 모든 지도에서 닫혀 보이는 집합은 지구본에서도 닫혀 있다는 뜻입니다. 그래서 사영공간의 닫힌집합에 대한 물음은 좌표조각마다 보통의 다항식으로 풀 수 있습니다.

소멸 아이디얼을 정할 때 동차 부분마다 $0$이 되기를 요구했습니다. 무한체에서는 모든 대표에서 값이 $0$이라는 말과 같습니다. 대표를 $c$배 하면서 값을 보면 $c$의 다항식 $\sum c^df_{(d)}(v)$가 나오고, 이것이 $0$이 아닌 모든 $c$에서 $0$이면 계수가 모두 $0$이기 때문입니다. 유한체에서는 $c$가 모자라 두 말이 다를 수 있습니다.

## 성질의 증명

:::proof
$F(cv) = c^dF(v)$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (5)의 (i)이다. $k$는 체이므로 $c \ne 0$이면 $c^d \ne 0$이다. $f \ne 0$이면 $f$는 $f_{(0)}, \dots, f_{(\operatorname{tdeg} f)}$의 합이고(같은 항목의 (1)), $F$가 $d$차 동차다항식이면 $F_{(d)} = F$이고 다른 동차 부분은 $0$이다. 따라서 동차다항식 $F$가 $\operatorname{Van}_{\mathbb{P}}(X)$에 속하는 것은 정확히 모든 $p \in X$에서 $F(p) = 0$일 때이다. $(\ast)$

**1의 증명.** (i) $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$이고 $f \in I$이면, $f$는 $I$에 속하는 동차 부분의 합이고 그 값이 모두 $0$이므로 $f(v) = 0$이다. 거꾸로는 $I$의 동차다항식에만 쓰면 된다. $I = F_1S + \cdots + F_sS$이면 $F_j \in I$이므로 $\mathbf{Z}_{\mathbb{P}}(I) \subseteq \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$이다. $F_1(v) = \cdots = F_s(v) = 0$이면 $I$의 원소 $F_1a_1 + \cdots + F_sa_s$의 $v$에서의 값도 $0$이므로 반대쪽 포함도 성립한다. $F_1S + \cdots + F_sS$가 동차 아이디얼이라는 것은 [[homogeneous-ideal|동차 아이디얼]]의 (2)이다.

(ii) $T$가 동차다항식의 집합이라 하고, $s \ge 0$, $a_j \in S$, $h_j \in T$로 $a_1h_1 + \cdots + a_sh_s$ 꼴인 원소 전체의 집합을 $I$라 하자. $I$는 $T$를 포함하는 아이디얼이고, 동차 아이디얼의 (2)의 (나)에 의해 동차이다. 그 (다)에 의해 $I = F_1S + \cdots + F_sS$인 동차다항식 $F_1, \dots, F_s$가 있다. $p = [v] \in \mathbf{Z}_{\mathbb{P}}(T)$이면 $I$의 모든 원소의 $v$에서의 값이 $0$이므로 (i)에 의해 $p \in \mathbf{Z}_{\mathbb{P}}(I)$이다. 거꾸로 $T \subseteq I$이므로 $\mathbf{Z}_{\mathbb{P}}(I) \subseteq \mathbf{Z}_{\mathbb{P}}(T)$이다. 따라서 $\mathbf{Z}_{\mathbb{P}}(T) = \mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$이다.

(iii) 첫 문장은 (i)에서 나온다. $0(v) = 0$이고 $1(v) = 1$이므로 $\mathbf{Z}_{\mathbb{P}}(\{0\}) = \mathbb{P}^n(k)$, $\mathbf{Z}_{\mathbb{P}}(S) = \emptyset$이다. $v \ne 0$이면 $X_i(v) = v_i \ne 0$인 $i$가 있으므로 $\mathbf{Z}_{\mathbb{P}}(S_+) = \emptyset$이다. $I \cap J$, $IJ$, $I + J$, $\operatorname{rad} I$는 동차 아이디얼이다(동차 아이디얼의 (3)). $f \in \operatorname{rad} I$이고 $f^m \in I$이면, $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$에서 $f(v)^m = 0$이므로 $f(v) = 0$이다. 이것과 $I \subseteq \operatorname{rad} I$에서 $\mathbf{Z}_{\mathbb{P}}(\operatorname{rad} I) = \mathbf{Z}_{\mathbb{P}}(I)$를 얻는다. $IJ \subseteq I \cap J$이고 $I \cap J$는 $I$와 $J$에 포함되므로
$$
\begin{aligned}
\mathbf{Z}_{\mathbb{P}}(I) \cup \mathbf{Z}_{\mathbb{P}}(J) &\subseteq \mathbf{Z}_{\mathbb{P}}(I \cap J) \\
&\subseteq \mathbf{Z}_{\mathbb{P}}(IJ)
\end{aligned}
$$
이다. $[v]$가 왼쪽에 속하지 않으면 $f(v) \ne 0$인 $f \in I$와 $g(v) \ne 0$인 $g \in J$가 있고 $(fg)(v) \ne 0$이므로 $[v] \notin \mathbf{Z}_{\mathbb{P}}(IJ)$이다. $I + J$의 원소는 $f + g$($f \in I$, $g \in J$)이므로 마지막 등식도 (i)에서 나온다.

**2의 증명.** 열린집합의 여집합이 사영 대수적 집합이라는 것은 정의이고, [[topological-space]]의 세 조건을 확인하면 된다. $\emptyset$과 $\mathbb{P}^n(k)$는 (1)의 (iii)에 의해 사영 대수적 집합이다. $\mathcal{A}$가 사영 대수적 집합의 집합족이라 하자. $A \in \mathcal{A}$이면 $A = \mathbf{Z}_{\mathbb{P}}(T)$인 $T$가 있고, $A$의 모든 점에서 $0$인 동차다항식 전체의 집합 $T_A$는 $T$를 포함하므로 $A = \mathbf{Z}_{\mathbb{P}}(T_A)$이다. $T_A$($A \in \mathcal{A}$)들의 합집합을 $T'$이라 하면 $\bigcap \mathcal{A} = \mathbf{Z}_{\mathbb{P}}(T')$이다($\mathcal{A} = \emptyset$이면 양쪽이 $\mathbb{P}^n(k)$이다). 따라서 [[family-of-sets]]의 (5)에 의해 열린집합들의 합집합은 열린집합이다. 두 사영 대수적 집합의 합집합은 (1)의 (ii)와 (iii)에 의해 사영 대수적 집합이므로, [[de-morgan-laws-sets|드 모르간 법칙]]에 의해 두 열린집합의 교집합은 열린집합이다.

$[w] \in \mathbb{P}^n(k)$이면 $w_iX_j - w_jX_i$($1 \le i, j \le n + 1$)들의 공통 영점은 $\{[w]\}$이다([[projective-space-over-a-field|체 위의 사영공간]]의 (1)의 (ii)). 따라서 한 점 집합은 닫힌집합이고, 유한집합도 그렇다([[closed-set]]의 (4)). 열린집합 $U$의 여집합을 $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s)$로 쓰자. $p \in U$인 것은 $F_j(p) \ne 0$인 $j$가 있다는 말이고, $p = [v]$에서 $v_i \ne 0$인 $i$가 있으므로 $(X_iF_j)(p) \ne 0$인 $i$, $j$가 있다는 말과 같다. 그러므로 $U$는 $F_j \ne 0$인 $j$와 모든 $i$에 대한 $\mathbb{P}^n(k) - \mathbf{Z}_{\mathbb{P}}(X_iF_j)$의 합집합이고, $X_iF_j$는 $0$이 아니며 차수가 $1$ 이상이다.

**3의 증명.** (i) $I = \operatorname{Van}_{\mathbb{P}}(X)$라 하자. $f, g \in I$, $a \in S$이면 $(f - g)_{(d)} = f_{(d)} - g_{(d)}$이고 $(af)_{(d)} = \sum_{i=0}^{d} a_{(i)}f_{(d-i)}$이므로(전체 차수와 동차다항식의 (2)) $f - g, af \in I$이다. $0 \in I$이므로 $I$는 아이디얼이다. $f \in I$이면 $(\ast)$에 의해 $f_{(d)} \in I$이므로 $I$는 동차이다. $\operatorname{rad} I$도 동차이므로(동차 아이디얼의 (3)) $f \in \operatorname{rad} I$이면 $g = f_{(d)} \in \operatorname{rad} I$이다. $g^m \in I$인 $m \ge 1$에서 $g^m$은 동차다항식이므로 $(\ast)$에 의해 모든 $[v] \in X$에서 $g(v)^m = 0$, 곧 $g(v) = 0$이다. 따라서 $g \in I$이고, $f$는 이런 $g$의 합이므로 $f \in I$이다. $X = \emptyset$이면 조건이 없으므로 $I = S$이다. $X \ne \emptyset$이면 $1 \notin I$이므로 $I$는 동차인 진아이디얼이고 $I \subseteq S_+$이다(동차 아이디얼의 (5)의 (i)). 나머지 두 문장은 정의에서 나온다.

(ii) $f \in \operatorname{Van}_{\mathbb{P}}(X)$이면 $f$는 $[v]$에서 $0$인 동차 부분의 합이므로 $f(v) = 0$이다. 거꾸로 $X$의 점의 모든 대표에서 $f$가 $0$이라 하고 $[v] \in X$, $f \ne 0$, $N = \operatorname{tdeg} f$라 하자. $c \in k^{\times}$이면 $cv$도 대표이므로
$$
0 = f(cv) = \sum_{d=0}^{N} c^df_{(d)}(v)
$$
이다. 부정원이 하나인 다항식 $\sum_{d=0}^{N} f_{(d)}(v)X_1^d$은 무한집합 $k^{\times}$의 모든 원소에서 $0$이므로 영다항식이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)). 따라서 모든 $f_{(d)}(v) = 0$이다.

(iii) $\mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X))$는 닫힌집합이고 $(\ast)$에 의해 $X$를 포함한다. $Y = \mathbf{Z}_{\mathbb{P}}(T)$가 $X$를 포함하는 닫힌집합이면 $T \subseteq \operatorname{Van}_{\mathbb{P}}(X)$이므로 $\mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X)) \subseteq Y$이다. 따라서 이것이 $\overline{X}$이다([[interior-and-closure]]의 (1), (2)). $X \subseteq \overline{X}$이므로 $\operatorname{Van}_{\mathbb{P}}(\overline{X}) \subseteq \operatorname{Van}_{\mathbb{P}}(X)$이고, $\operatorname{Van}_{\mathbb{P}}(X)$의 동차다항식은 $\overline{X} = \mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X))$의 모든 점에서 $0$이므로 반대쪽 포함도 성립한다. 닫힌집합은 자신의 폐포이므로 마지막 문장이 나온다.

(iv) $X$가 기약이라 하자. $X \ne \emptyset$이므로 $\operatorname{Van}_{\mathbb{P}}(X)$는 진아이디얼이다. $F$, $G$가 동차다항식이고 $FG \in \operatorname{Van}_{\mathbb{P}}(X)$이면 $X \subseteq \mathbf{Z}_{\mathbb{P}}(F) \cup \mathbf{Z}_{\mathbb{P}}(G)$이므로 $X$는 둘 가운데 하나에 포함되고([[irreducible-topological-space|기약인 위상공간]]의 (2)), $F$나 $G$가 $\operatorname{Van}_{\mathbb{P}}(X)$에 속한다. 동차 아이디얼의 (4)의 (i)에 의해 $\operatorname{Van}_{\mathbb{P}}(X)$는 소 아이디얼이다. 거꾸로 $\operatorname{Van}_{\mathbb{P}}(X)$가 소 아이디얼이라 하자. $S$가 아니므로 $X \ne \emptyset$이다. $Z_1$과 $Z_2$가 닫힌집합이고 $X$가 어느 쪽에도 포함되지 않는다고 하자. $Z_1 = \mathbf{Z}_{\mathbb{P}}(T_1)$로 쓰면 $X$의 어떤 점에서 $0$이 아닌 $F \in T_1$이 있고, 같은 방법으로 $Z_2$의 모든 점에서 $0$이고 $X$의 어떤 점에서는 $0$이 아닌 동차다항식 $G$가 있다. $F, G \notin \operatorname{Van}_{\mathbb{P}}(X)$이므로 $FG \notin \operatorname{Van}_{\mathbb{P}}(X)$이고, $(FG)(p) \ne 0$인 $p \in X$가 있다. $FG$는 $Z_1 \cup Z_2$의 모든 점에서 $0$이므로 $X \not\subseteq Z_1 \cup Z_2$이다. 기약인 위상공간의 (2)에 의해 $X$는 기약이다.

**4의 증명.** $a \in k^n$이고 $u_i(a) = [v]$, $v$는 $a$의 $i$째 자리에 $1$을 끼운 것이라 하자. $F(v) = F_i^{\flat}(a)$이므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)) 줄 수식이 성립한다. $U_i$에서 닫힌집합은 $\mathbf{Z}_{\mathbb{P}}(F_1, \dots, F_s) \cap U_i$ 꼴이고 그 역상은 각 $F_j$에 대한 $\mathbf{Z}((F_j)_i^{\flat})$의 교집합이므로 대수적 집합이다. 따라서 $u_i$는 연속이다([[continuity-criteria]]의 (1)). $u_i$는 전단사이므로([[projective-space-over-a-field|체 위의 사영공간]]의 (3)의 (i)) 대수적 집합의 상이 $U_i$에서 닫혀 있음을 보이면 된다([[homeomorphism]]의 (1)). $f \in P$, $f \ne 0$이고 $d = \operatorname{tdeg} f$라 하자. $f_{(j)}$의 $X_1, \dots, X_n$ 자리에 $X_i$를 뺀 $S$의 부정원을 차례로 대입한 것을 $g_j$라 하면, $g_j$는 $j$차 동차다항식이고
$$
F = \sum_{j=0}^{d} g_jX_i^{d-j}
$$
은 $d$차 동차다항식이며 $F_i^{\flat} = f$이다. 따라서 $u_i(\mathbf{Z}(f)) = \mathbf{Z}_{\mathbb{P}}(F) \cap U_i$이다. $f = 0$이면 $F = 0$으로 같은 등식이 성립한다. $k^n$의 대수적 집합은 유한 개의 $\mathbf{Z}(f)$의 교집합이고($\mathbf{Z}(\emptyset) = k^n$은 $\mathbf{Z}(0)$이다. [[algebraic-set|대수적 집합]]의 (3), (4)) $u_i$는 단사이므로, 그 상은 유한 개의 $\mathbf{Z}_{\mathbb{P}}(F) \cap U_i$의 교집합이고 $U_i$에서 닫혀 있다.

**5의 증명.** $Z$가 닫혀 있으면 $Z \cap U$는 $U$에서 닫혀 있다([[subspace-topology|부분공간 위상]]의 (2)). 거꾸로 모든 $U \in \mathcal{U}$에서 $Z \cap U$가 $U$에서 닫혀 있으면 $U - Z$는 $U$에서 열려 있고, $U$가 열린집합이므로 $E$에서 열려 있다(부분공간 위상의 (3)의 (ii)). $E - Z$는 $U - Z$($U \in \mathcal{U}$)들의 합집합이므로 열린집합이다. 뒤 문장은 $E = \mathbb{P}^n(k)$와 $\mathcal{U} = \{U_1, \dots, U_{n+1}\}$에 (4)를 쓴 것이다.

**6의 증명.** $\mathcal{A}$가 닫힌집합으로 이루어진 공집합이 아닌 집합족이라 하자. $S$는 극대 조건을 가지므로([[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)) $\{\operatorname{Van}_{\mathbb{P}}(A) : A \in \mathcal{A}\}$에 극대 원소 $\operatorname{Van}_{\mathbb{P}}(A)$가 있다. $A' \in \mathcal{A}$이고 $A' \subseteq A$이면 $\operatorname{Van}_{\mathbb{P}}(A) \subseteq \operatorname{Van}_{\mathbb{P}}(A')$이므로 둘은 같고, (3)의 (iii)에 의해 $A' = A$이다. 곧 $A$는 $\mathcal{A}$의 극소 원소이다. 부분집합에 대해서는 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (1)이고, 나머지는 그 항목의 (2), (3), (6)이다. 닫힌집합의 기약 성분은 그 집합에서 닫혀 있으므로 $\mathbb{P}^n(k)$에서도 닫혀 있다(부분공간 위상의 (3)의 (iii)).

**7의 증명.** $n = 0$이면 $\mathbb{P}^0(k)$는 한 점 $[1]$이다. $S_d$의 원소는 $cX_1^d$이고 $[1]$에서의 값이 $c$이므로 $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^0(k)) = \{0\}$이다. $k$가 무한집합이라 하고 $f \in \operatorname{Van}_{\mathbb{P}}(\mathbb{P}^n(k))$라 하자. 모든 $v \ne 0$에서 $f(v) = 0$이므로 $X_1f$는 $k^{n+1}$의 모든 점에서 $0$이고, $X_1f = 0$이다(모든 점에서 0 인 여러 변수 다항식의 (3)). $S$는 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) $f = 0$이다. $S$가 정역이므로 $\{0\}$은 소 아이디얼이고, 두 경우 모두 (3)의 (iv)에 의해 $\mathbb{P}^n(k)$는 기약이다. 열린집합에 대한 문장은 기약인 위상공간의 (4)이다. $k$가 유한집합이고 $n \ge 1$이면 $\mathbb{P}^n(k)$는 점이 둘 이상인 유한집합이고, 한 점 집합 $\{p\}$와 $\mathbb{P}^n(k) - \{p\}$는 (2)에 의해 모두 닫힌 진부분집합이다. 따라서 기약이 아니다.

**8의 증명.** 이 전단사를 $\beta$라 하자(체 위의 사영공간의 (4)의 (ii)). $F \in S$가 $d$차 동차다항식이면, $X_i$ 자리에 $c_1b_1 + \cdots + c_{r+1}b_{r+1}$의 $i$째 좌표를 $c$의 $1$차 동차다항식으로 적어 대입한 $G \in k[X_1, \dots, X_{r+1}]$은 $d$차 동차다항식이다. 단항식마다 $1$차 동차다항식 $d$개의 곱이 되기 때문이다(전체 차수와 동차다항식의 (2)). $G(c) = F(c_1b_1 + \cdots + c_{r+1}b_{r+1})$이므로 $\beta^{-1}(\mathbf{Z}_{\mathbb{P}}(F) \cap \mathbb{P}(W)) = \mathbf{Z}_{\mathbb{P}}(G)$이다. 닫힌집합은 이런 집합의 유한 개의 교집합이므로 $\beta$는 연속이다.

$b_1, \dots, b_{r+1}$을 $k^{n+1}$의 기저 $b_1, \dots, b_{n+1}$로 늘리고([[basis-extension-over-a-field|기저로 늘리기]]의 (2)), $b_j$를 $j$째 열로 하는 행렬을 $B$라 하자. $B$는 가역이고([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4), (5)), $v = \sum_{j=1}^{n+1} c_jb_j$이면 $c = B^{-1}v$이다. $B^{-1}$의 $j$째 행을 계수로 하는 $1$차 동차다항식을 $y_j \in S$라 하면 $y_j(v) = c_j$이다. 따라서 $\mathbb{P}(W) = \mathbf{Z}_{\mathbb{P}}(y_{r+2}, \dots, y_{n+1})$은 닫힌집합이다. $G \in k[X_1, \dots, X_{r+1}]$이 동차다항식이면 $G(y_1, \dots, y_{r+1}) \in S$도 같은 차수의 동차다항식이고 $\beta(\mathbf{Z}_{\mathbb{P}}(G)) = \mathbf{Z}_{\mathbb{P}}(G(y_1, \dots, y_{r+1})) \cap \mathbb{P}(W)$이다. 닫힌집합은 이런 집합의 유한 개의 교집합이고 $\beta$는 단사이므로 $\beta$는 닫힌 사상이고, 위상동형사상 항목의 (1)에 의해 위상동형사상이다. $k$가 무한집합이면 (7)과 기약인 위상공간의 (5)에 의해 $\mathbb{P}(W)$는 기약이다. $M \in GL_{n+1}(k)$가 정하는 사영변환은 $W = k^{n+1}$과 $M$의 열로 된 기저에 대한 $\beta$이다.

**9의 증명.** 유한집합과 $\mathbb{P}^1(k)$는 닫힌집합이다. $X \ne \mathbb{P}^1(k)$가 닫힌집합이면 $X \subseteq \mathbf{Z}_{\mathbb{P}}(F)$이고 $0$이 아닌 동차다항식 $F \in k[X_1, X_2]$가 있다. $F_2^{\flat} = F(X_1, 1) \ne 0$이므로(전체 차수와 동차다항식의 (5)의 (ii)) $\mathbf{Z}(F_2^{\flat}) \subseteq k^1$은 유한집합이다. $k$가 유한집합이면 분명하고, 무한집합이면 $k^1$ 전체가 아니므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (5)) 대수적 집합의 (6)의 (ii)에 의해 그렇다. (4)에 의해 $X \cap U_2$는 유한집합이고, $U_2$ 밖의 점은 $[1 : 0]$ 하나이므로 $X$는 유한집합이다.
:::

## 예시와 반례

:::example[쌍곡선과 포물선이 한 도형이 되는 곳]
$\mathbb{P}^2(k)$에서 $X = \mathbf{Z}_{\mathbb{P}}(X_1X_2 - X_3^2)$을 세 좌표조각에서 봅시다. $U_3$에서는 $X_1X_2 = 1$이고, $U_1$에서는 첫째 좌표를 $1$로 맞추어 남은 좌표를 $(a_1, a_2)$로 쓰면 $a_1 = a_2^2$입니다. $U_2$에서도 $a_1 = a_2^2$입니다. 한 도형이 어느 지도에서는 쌍곡선이고 어느 지도에서는 포물선입니다. $U_3$ 밖의 점은 $x_3 = 0$, $x_1x_2 = 0$에서 $[1 : 0 : 0]$과 $[0 : 1 : 0]$ 둘입니다.
:::

:::example[여러 차수가 섞인 다항식]
$k$가 무한집합이고 $X = \{[0 : 0 : 1]\} \subseteq \mathbb{P}^2(k)$라 합시다. $f = X_1 + X_2X_3$은 $f_{(1)} = X_1$, $f_{(2)} = X_2X_3$이 모두 이 점에서 $0$이므로 $\operatorname{Van}_{\mathbb{P}}(X)$에 속합니다. $g = X_1 + X_3 - 1$은 대표 $(0, 0, 1)$에서 $0$이지만 $g_{(1)} = X_1 + X_3$이 $0$이 아니므로 속하지 않습니다. 대표를 $c$배 하면 $g(0, 0, c) = c - 1$입니다.
:::

:::counterexample[원소가 둘인 체에서 값으로 정하기]
$k = \mathbb{Z}_2$, $n = 0$이라 합시다. $\mathbb{P}^0(k)$의 점 $[1]$의 대표는 $1$ 하나뿐이고 $f = X_1 + 1$은 거기서 $0$입니다. 그러나 동차 부분 $X_1$과 $1$은 $0$이 아니므로 $f \notin \operatorname{Van}_{\mathbb{P}}(\mathbb{P}^0(k))$입니다. (3)의 (ii)에서 $k$가 무한집합이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[한 좌표조각에서만 확인하기]
$k$가 무한집합일 때 $X = \mathbb{P}^1(k) - \{[1 : 0]\}$은 $U_2$ 전체이므로 $X \cap U_2$는 $U_2$에서 닫혀 있습니다. 그러나 $X$는 유한집합도 전체도 아니므로 (9)에 의해 닫힌집합이 아닙니다. $U_1$에서 보면 $k^1$에서 $0$을 뺀 집합입니다. (5)에서는 덮개의 모든 원소를 확인해야 합니다.
:::

## 확인 질문

:::check[$k$가 무한집합일 때 $\mathbb{P}^1(k)$의 두 점으로 된 집합 $X = \{[1 : 0], [0 : 1]\}$의 소멸 아이디얼은?]
$X_1X_2S$입니다. $d$차 동차다항식 $F$에서 $F(1, 0)$은 $X_1^d$의 계수이고 $F(0, 1)$은 $X_2^d$의 계수입니다. $d \ge 1$이면 둘 다 $0$인 것은 모든 항이 $X_1X_2$로 나누어떨어진다는 말입니다. $d = 0$이면 $F = 0$입니다.
:::

:::check[사영 대수적 집합 $\mathbf{Z}_{\mathbb{P}}(X_1^2, X_1X_2) \subseteq \mathbb{P}^2(k)$는 무엇이고 기약입니까? $k$는 무한집합입니다.]
$X_1^2 = 0$인 것은 $X_1 = 0$인 것과 같고 그때 $X_1X_2 = 0$이므로, 직선 $\mathbf{Z}_{\mathbb{P}}(X_1)$입니다. $\mathbb{P}(W)$ 꼴이므로 (8)에 의해 기약입니다. 식이 둘이고 겹쳐 있어도 점의 집합은 직선 하나입니다.
:::
