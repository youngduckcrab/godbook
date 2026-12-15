---
title: 아벨군 값의 유한집합 위의 합
title_en: Sum over a Finite Set with Values in an Abelian Group
aliases: [유한집합 위의 합 (아벨군), 군 위의 합, 첨자 집합 위의 합 (아벨군), sum over a finite set in an abelian group, sum indexed by a finite set]
kind: definition
field: group-theory
msc: ["20K99", "05A99"]
level: undergrad
summary: 덧셈으로 쓰는 아벨군 A 와 유한집합 X 에 대하여 X 에서 A 로의 함수 f 의 합 Σ_{x∈X} f(x) 를 {1, …, n} 에서 X 로의 전단사로 늘어놓은 유한 합으로 정의하고, 그 값이 늘어놓는 차례에 무관하다는 것, 정수 구간 위의 합·실수의 합·복소수의 합과 같다는 것, 전단사로 옮기기, 항별 계산과 준동형, 환과 벡터공간과 선형사상의 공간에서의 계산 규칙, 서로소인 조각으로 나누어 더하기, 곱집합 위의 반복 합과 두 합의 곱을 증명한다.
requires: [set, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, finite-set, mathematical-induction, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, recursion-theorem, group, group-homomorphism, subgroup, power-in-a-group, number-groups, integers-modulo-n, ring, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, sum-over-a-finite-set, finite-sum-of-reals, finite-sum-of-vectors, complex-finite-sum, polynomials-and-polynomial-functions, field, vector-space-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-over-a-ring]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, 'Proof of the Maschke's Theorem', p.19; 8장 Matrix Elements 첫 문단, p.41, Theorem 8.1 의 증명, p.42; 9장 Character Theory 첫 문단, p.43; 12장 Examples, Proposition 12.1 의 (5), p.55"
    checked: original
    note: "출처는 유한군 G 위의 합 Σ_{t∈G} 를 정의 없이 쓴다. Maschke 정리의 증명(p.19)은 π′ = (1/|G|) Σ_{t∈G} ρ(t)⁻¹πρ(t) 처럼 선형사상의 합을, 8장 첫 문단(p.41)은 C[G] 위의 (f₁, f₂) = (1/|G|) Σ_{t∈G} f₁(t)f₂(t⁻¹) 처럼 복소수의 합을, 9장 첫 문단(p.43)은 내적 ⟨f₁, f₂⟩ 를 같은 꼴의 합으로 쓴다. Theorem 8.1 의 증명(p.42)은 T⁰ = (1/|G|) Σ_{t∈G} ρ(t)T(ρ′(t))⁻¹ 의 (i, j) 성분을 Σ_{t∈G} Σ_{l,m} 의 이중 합으로 적는다. Proposition 12.1 의 (5)(p.55)는 Σ_{t∈G} 를 켤레류의 대표 g_l 과 류의 원소 수 r_l 로 Σ_{g_l} r_l(⋯) 로 고쳐 쓴다. 이 항목은 그런 합의 뜻을 아벨군의 유한 합으로 정하고, 출처가 근거를 적지 않고 쓰는 계산(선형사상 합의 합성, 성분, 이중 합, 조각으로 나누기)을 (5), (6), (8), (9)로 증명한다. 켤레류로 나누는 꼴은 유한군 위의 합의 바꿔 쓰기 항목이 이 항목의 (8)로 진술한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters 첫 문단, p.37"
    checked: original
    note: "출처 3.5절 첫 문단(p.37)은 류함수 위의 내적을 (f₁, f₂) = (1/|G|) Σ_{g∈G} f₁(g) conj f₂(g) 로 정의하며 Σ_{g∈G} 를 정의 없이 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 순열 사상 L_σ 를 (7)로 진술에 올렸다"
added: 2026-12-15
---

:::statement
$A$는 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고, 정수배 $q \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다. 열의 합, 합의 기호 $\sum_{k=m}^{n}$, 빈 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|X|$는 [[number-of-elements-is-unique]]의 것이다. 함수와 전단사, 역함수, 합성은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이고, 값으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다.

**아벨군 값의 유한집합 위의 합.** $X$를 유한집합, $n = |X|$, $f : X \to A$를 함수라 하자. 전단사 $h : \{1, \dots, n\} \to X$를 $X$의 **나열**이라 한다. 나열 $h$가 있으면 합성 $f \circ h$는 $k$번째 항이 $f(h(k))$인 $A$의 원소의 길이 $n$인 열이므로 그 합 $\sum_{k=1}^{n} f(h(k))$가 정해진다($n = 0$이면 빈 합 $0$이다). 이것을 $f$의 **나열 $h$에 대한 합**이라 한다. 아래 (1)에 의해 이 원소는 $h$에 따라 달라지지 않는다. 이 원소를 $f$의 $X$ **위의 합**(sum over $X$)이라 하고
$$
\sum_{x \in X} f(x)
$$
로 쓴다. 합의 첨자 $x$는 기호 안에서만 쓰는 이름이다. 함수 $f$가 $X$를 포함하는 집합 위에서 정의되어 있으면 $\sum_{x \in X} f(x)$는 $f$의 $X$로의 [[adding-or-removing-an-element|제한]]의 합이다. "$\sum_{x \in X}(x\text{에 대한 식})$"은 $x \in X$마다 그 식의 값을 대응시키는 함수 $X \to A$(재귀 정리의 (1))의 합이다. $A$가 [[ring|환]]의 덧셈군이나 [[vector-space-over-a-field|체 위의 벡터공간]]의 덧셈군이면 그 덧셈군에서 이 합을 쓴다.

다음이 성립한다. 아래에서 $X$, $Y$, $E$는 유한집합이고 $f$, $g$는 $X$에서 $A$로의 함수이며 $c \in A$이다.

1. (나열에 무관함, 빈 집합, 원소 하나)
   - (i) $h, h' : \{1, \dots, n\} \to X$가 둘 다 전단사이면 $\sum_{k=1}^{n} f(h(k)) = \sum_{k=1}^{n} f(h'(k))$이다.
   - (ii) $\sum_{x \in \emptyset} f(x) = 0$이다.
   - (iii) $a$가 대상이고 $f$가 $\{a\}$에서 $A$로의 함수이면 $\sum_{x \in \{a\}} f(x) = f(a)$이다.
2. (다른 합과의 일치)
   - (i) (정수 구간) $m$, $n$이 $m - 1 \le n$인 정수이고 $I = \{k \in \mathbb{Z} : m \le k \le n\}$이면, $I$는 원소를 $n - m + 1$개 갖는 유한집합이고 $I$에서 $A$로의 모든 함수 $s$에 대하여 $\sum_{x \in I} s(x) = \sum_{k=m}^{n} s(k)$이다. 오른쪽은 $m \le k \le n$에서 정해진 항 $s(k)$의 합이다.
   - (ii) (실수) $A$가 덧셈군 $(\mathbb{R}, +)$이면, 실숫값 함수 $f : X \to \mathbb{R}$에 대하여 이 항목의 $\sum_{x \in X} f(x)$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 $\sum_{x \in X} f(x)$와 같다.
   - (iii) (복소수) $A$가 체 $\mathbb{C}$의 덧셈군이고 $h$가 $X$의 나열이면, $\sum_{x \in X} f(x)$는 [[complex-finite-sum|복소수의 유한 합]]의 $\sum_{k=1}^{n} f(h(k))$와 같다.
3. (전단사로 옮기기) $\varphi : Y \to X$가 전단사이면 $|Y| = |X|$이고 $\sum_{y \in Y} f(\varphi(y)) = \sum_{x \in X} f(x)$이다.
4. (항별 계산)
   - (i) $\sum_{x \in X} \bigl(f(x) + g(x)\bigr) = \sum_{x \in X} f(x) + \sum_{x \in X} g(x)$이고, $\sum_{x \in X} \bigl(-f(x)\bigr) = -\sum_{x \in X} f(x)$, $\sum_{x \in X} \bigl(f(x) - g(x)\bigr) = \sum_{x \in X} f(x) - \sum_{x \in X} g(x)$이다.
   - (ii) 정수 $q$에 대하여 $\sum_{x \in X} q \cdot f(x) = q \cdot \sum_{x \in X} f(x)$이다.
   - (iii) 모든 $x \in X$에서 $f(x) = c$이면 $\sum_{x \in X} f(x) = |X| \cdot c$이다. 특히 모든 값이 $0$이면 합은 $0$이다.
   - (iv) (한 항만 남는 합) $a \in X$이고 $a$와 다른 모든 $x \in X$에서 $f(x) = 0$이면 $\sum_{x \in X} f(x) = f(a)$이다.
5. (준동형과 부분군)
   - (i) $B$가 덧셈 표기로 쓰는 아벨군이고 $\psi : A \to B$가 [[group-homomorphism|군 준동형]]이면 $\psi\bigl(\sum_{x \in X} f(x)\bigr) = \sum_{x \in X} \psi(f(x))$이다.
   - (ii) $H$가 $A$의 [[subgroup|부분군]]이고 모든 $x \in X$에서 $f(x) \in H$이면 $\sum_{x \in X} f(x) \in H$이고, 이 합은 군 $H$에서 같은 함수로 만든 합과 같다.
6. (환, 벡터공간, 선형사상의 공간)
   - (i) $R$가 환이고 $u : X \to R$, $r \in R$이면 $r \sum_{x \in X} u(x) = \sum_{x \in X} r\,u(x)$이고 $\bigl(\sum_{x \in X} u(x)\bigr) r = \sum_{x \in X} u(x)\,r$이다.
   - (ii) $F$가 [[field|체]]이고 $V$가 $F$ 위의 벡터공간이라 하자. $v : X \to V$, $\gamma \in F$이면 $\gamma \sum_{x \in X} v(x) = \sum_{x \in X} \gamma\,v(x)$이다. $\alpha : X \to F$, $w \in V$이면 $\bigl(\sum_{x \in X} \alpha(x)\bigr) w = \sum_{x \in X} \alpha(x)\,w$이다. 왼쪽의 합은 $F$에서의 합이다.
   - (iii) $U$, $V$, $W$가 $F$ 위의 벡터공간이고 $L(V, W)$가 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 벡터공간이라 하자. $T : X \to L(V, W)$가 함수이고 $T$의 $x$에서의 값을 $T_x$로 쓰면, 모든 $v \in V$에서 $\bigl(\sum_{x \in X} T_x\bigr) v = \sum_{x \in X} T_x v$이다. $S \in L(W, U)$이면 $S \circ \sum_{x \in X} T_x = \sum_{x \in X} S \circ T_x$이고, $P \in L(U, V)$이면 $\bigl(\sum_{x \in X} T_x\bigr) \circ P = \sum_{x \in X} T_x \circ P$이다.
7. (서로소인 합집합)
   - (i) $X \cap Y = \emptyset$이면 $X \cup Y$는 유한집합이고 $|X \cup Y| = |X| + |Y|$이며, $X \cup Y$에서 $A$로의 모든 함수 $u$에 대하여 $\sum_{x \in X \cup Y} u(x) = \sum_{x \in X} u(x) + \sum_{x \in Y} u(x)$이다.
   - (ii) $E \subseteq X$이면 $\sum_{x \in X} f(x) = \sum_{x \in E} f(x) + \sum_{x \in X - E} f(x)$이다.
   - (iii) $E \subseteq X$이고 모든 $x \in X - E$에서 $f(x) = 0$이면 $\sum_{x \in X} f(x) = \sum_{x \in E} f(x)$이다.
8. (서로소인 조각으로 나누어 더하기) $J$가 유한집합이고 $p : X \to J$가 함수라 하자. $j \in J$마다 $X_j = \{x \in X : p(x) = j\}$로 두면($X_j$는 공집합일 수 있다)
   $$
   \sum_{x \in X} f(x) = \sum_{j \in J} \sum_{x \in X_j} f(x)
   $$
   이다. 오른쪽은 $j$에서의 값이 $\sum_{x \in X_j} f(x)$인 함수 $J \to A$의 합이다.
9. (곱집합 위의 합과 반복 합) $X \times Y$는 유한집합이고 $|X \times Y| = |X|\,|Y|$이다. $t : X \times Y \to A$가 함수이면
   $$
   \begin{aligned}
   &\sum_{(x, y) \in X \times Y} t(x, y) \\
   &\quad = \sum_{x \in X} \sum_{y \in Y} t(x, y) \\
   &\quad = \sum_{y \in Y} \sum_{x \in X} t(x, y)
   \end{aligned}
   $$
   이다. 가운데는 $x$에서의 값이 $\sum_{y \in Y} t(x, y)$인 함수 $X \to A$의 합이고, 오른쪽은 $y$에서의 값이 $\sum_{x \in X} t(x, y)$인 함수 $Y \to A$의 합이다.
10. (두 합의 곱) $R$가 환이고 $u : X \to R$, $w : Y \to R$이면
    $$
    \begin{aligned}
    &\Bigl( \sum_{x \in X} u(x) \Bigr) \Bigl( \sum_{y \in Y} w(y) \Bigr) \\
    &\quad = \sum_{(x, y) \in X \times Y} u(x)\,w(y)
    \end{aligned}
    $$
    이다.
:::

:::english
$A$ is an abelian group written additively as in the entry on number groups, and the integer multiple $q \cdot a$ is that of item (4) of the entry on powers in a group. Sums of sequences, the symbol $\sum_{k=m}^{n}$, and the empty sum are those of the entry on finite sums in a ring. Finite sets, "has $n$ elements", and $\{1, \dots, n\}$ are as in the entry on finite sets, and $|X|$ is the number of elements. Functions, bijections, inverse functions, and composition are as in their entries, and functions given by values are those of item (1) of the recursion theorem.

**Sum over a finite set with values in an abelian group.** Let $X$ be a finite set, $n = |X|$, and $f : X \to A$ a function. A bijection $h : \{1, \dots, n\} \to X$ is called a **listing** of $X$. Given a listing $h$, the composite $f \circ h$ is a sequence of length $n$ in $A$ whose $k$-th term is $f(h(k))$, so its sum $\sum_{k=1}^{n} f(h(k))$ is defined (the empty sum $0$ if $n = 0$); it is called the **sum of $f$ for the listing $h$**. By (1) below this element does not depend on $h$. It is called the **sum of $f$ over $X$** and is written
$$
\sum_{x \in X} f(x).
$$
The summation index $x$ is a name used only inside the symbol. If $f$ is defined on a set containing $X$, then $\sum_{x \in X} f(x)$ is the sum of the restriction of $f$ to $X$. "$\sum_{x \in X}(\text{an expression in } x)$" is the sum of the function $X \to A$ that assigns to each $x \in X$ the value of that expression (item (1) of the recursion theorem). If $A$ is the additive group of a ring or of a vector space over a field, this sum is taken in that additive group.

The following hold. Below, $X$, $Y$, $E$ are finite sets, $f$, $g$ are functions from $X$ to $A$, and $c \in A$.

1. (Independence of the listing; empty set; one element)
   - (i) If $h, h' : \{1, \dots, n\} \to X$ are both bijections, then $\sum_{k=1}^{n} f(h(k)) = \sum_{k=1}^{n} f(h'(k))$.
   - (ii) $\sum_{x \in \emptyset} f(x) = 0$.
   - (iii) If $a$ is an object and $f$ is a function from $\{a\}$ to $A$, then $\sum_{x \in \{a\}} f(x) = f(a)$.
2. (Agreement with other sums)
   - (i) (Integer intervals) If $m$, $n$ are integers with $m - 1 \le n$ and $I = \{k \in \mathbb{Z} : m \le k \le n\}$, then $I$ is a finite set with $n - m + 1$ elements, and for every function $s$ from $I$ to $A$ we have $\sum_{x \in I} s(x) = \sum_{k=m}^{n} s(k)$, the right side being the sum of the terms $s(k)$ defined for $m \le k \le n$.
   - (ii) (Reals) If $A$ is the additive group $(\mathbb{R}, +)$, then for a real-valued function $f : X \to \mathbb{R}$ the sum $\sum_{x \in X} f(x)$ of this entry equals the sum $\sum_{x \in X} f(x)$ of the entry on sums over a finite set.
   - (iii) (Complex numbers) If $A$ is the additive group of the field $\mathbb{C}$ and $h$ is a listing of $X$, then $\sum_{x \in X} f(x)$ equals the sum $\sum_{k=1}^{n} f(h(k))$ of the entry on finite sums of complex numbers.
3. (Transport by a bijection) If $\varphi : Y \to X$ is a bijection, then $|Y| = |X|$ and $\sum_{y \in Y} f(\varphi(y)) = \sum_{x \in X} f(x)$.
4. (Termwise computation)
   - (i) $\sum_{x \in X} \bigl(f(x) + g(x)\bigr) = \sum_{x \in X} f(x) + \sum_{x \in X} g(x)$, and $\sum_{x \in X} \bigl(-f(x)\bigr) = -\sum_{x \in X} f(x)$, $\sum_{x \in X} \bigl(f(x) - g(x)\bigr) = \sum_{x \in X} f(x) - \sum_{x \in X} g(x)$.
   - (ii) For an integer $q$, $\sum_{x \in X} q \cdot f(x) = q \cdot \sum_{x \in X} f(x)$.
   - (iii) If $f(x) = c$ for all $x \in X$, then $\sum_{x \in X} f(x) = |X| \cdot c$. In particular, if all values are $0$, the sum is $0$.
   - (iv) (Sum with a single surviving term) If $a \in X$ and $f(x) = 0$ for every $x \in X$ other than $a$, then $\sum_{x \in X} f(x) = f(a)$.
5. (Homomorphisms and subgroups)
   - (i) If $B$ is an abelian group written additively and $\psi : A \to B$ is a group homomorphism, then $\psi\bigl(\sum_{x \in X} f(x)\bigr) = \sum_{x \in X} \psi(f(x))$.
   - (ii) If $H$ is a subgroup of $A$ and $f(x) \in H$ for all $x \in X$, then $\sum_{x \in X} f(x) \in H$, and this sum equals the sum of the same function computed in the group $H$.
6. (Rings, vector spaces, spaces of linear maps)
   - (i) If $R$ is a ring, $u : X \to R$, and $r \in R$, then $r \sum_{x \in X} u(x) = \sum_{x \in X} r\,u(x)$ and $\bigl(\sum_{x \in X} u(x)\bigr) r = \sum_{x \in X} u(x)\,r$.
   - (ii) Let $F$ be a field and $V$ a vector space over $F$. If $v : X \to V$ and $\gamma \in F$, then $\gamma \sum_{x \in X} v(x) = \sum_{x \in X} \gamma\,v(x)$. If $\alpha : X \to F$ and $w \in V$, then $\bigl(\sum_{x \in X} \alpha(x)\bigr) w = \sum_{x \in X} \alpha(x)\,w$, the sum on the left being taken in $F$.
   - (iii) Let $U$, $V$, $W$ be vector spaces over $F$ and let $L(V, W)$ be the vector space of the entry on matrices and linear maps over a field. If $T : X \to L(V, W)$ is a function and its value at $x$ is written $T_x$, then $\bigl(\sum_{x \in X} T_x\bigr) v = \sum_{x \in X} T_x v$ for all $v \in V$. If $S \in L(W, U)$, then $S \circ \sum_{x \in X} T_x = \sum_{x \in X} S \circ T_x$, and if $P \in L(U, V)$, then $\bigl(\sum_{x \in X} T_x\bigr) \circ P = \sum_{x \in X} T_x \circ P$.
7. (Disjoint unions)
   - (i) If $X \cap Y = \emptyset$, then $X \cup Y$ is finite, $|X \cup Y| = |X| + |Y|$, and for every function $u$ from $X \cup Y$ to $A$ we have $\sum_{x \in X \cup Y} u(x) = \sum_{x \in X} u(x) + \sum_{x \in Y} u(x)$.
   - (ii) If $E \subseteq X$, then $\sum_{x \in X} f(x) = \sum_{x \in E} f(x) + \sum_{x \in X - E} f(x)$.
   - (iii) If $E \subseteq X$ and $f(x) = 0$ for all $x \in X - E$, then $\sum_{x \in X} f(x) = \sum_{x \in E} f(x)$.
8. (Summing over disjoint pieces) Let $J$ be a finite set and $p : X \to J$ a function. For $j \in J$ put $X_j = \{x \in X : p(x) = j\}$ ($X_j$ may be empty). Then
   $$
   \sum_{x \in X} f(x) = \sum_{j \in J} \sum_{x \in X_j} f(x),
   $$
   where the right side is the sum of the function $J \to A$ whose value at $j$ is $\sum_{x \in X_j} f(x)$.
9. (Sums over a product and iterated sums) $X \times Y$ is finite and $|X \times Y| = |X|\,|Y|$. If $t : X \times Y \to A$ is a function, then
   $$
   \begin{aligned}
   &\sum_{(x, y) \in X \times Y} t(x, y) \\
   &\quad = \sum_{x \in X} \sum_{y \in Y} t(x, y) \\
   &\quad = \sum_{y \in Y} \sum_{x \in X} t(x, y),
   \end{aligned}
   $$
   where the middle term is the sum of the function $X \to A$ with value $\sum_{y \in Y} t(x, y)$ at $x$, and the right side is the sum of the function $Y \to A$ with value $\sum_{x \in X} t(x, y)$ at $y$.
10. (Product of two sums) If $R$ is a ring, $u : X \to R$, and $w : Y \to R$, then
    $$
    \begin{aligned}
    &\Bigl( \sum_{x \in X} u(x) \Bigr) \Bigl( \sum_{y \in Y} w(y) \Bigr) \\
    &\quad = \sum_{(x, y) \in X \times Y} u(x)\,w(y).
    \end{aligned}
    $$
:::

## 직관

번호 $1, 2, \dots, n$이 붙은 원소를 더하는 기호 $\sum_{k=1}^{n}$은 이미 있습니다. 유한군 위의 합 $\sum_{g \in G}$처럼 번호가 없는 집합의 원소마다 값이 붙어 있을 때는, 먼저 원소에 번호를 붙여 늘어놓고 그 차례로 더합니다. 아벨군에서는 더하는 차례를 바꾸어도 합이 같으므로(유한 합의 재배열), 어떤 차례로 늘어놓든 같은 원소가 나옵니다. 그것이 (1)이고, 이 항목의 정의는 그 원소에 이름을 붙인 것입니다.

장부 정리에 견줄 수 있습니다. 가게마다 그날의 입출금 $f(x)$가 적혀 있고, 본사는 모든 가게의 금액을 더합니다. 장부를 넘기는 차례가 나열 $h$이고, 차례가 달라도 총액이 같다는 것이 (1)입니다. 가게를 지역별로 나누어 지역마다 소계를 낸 뒤 소계를 더해도 총액이 같다는 것이 (8)이고, 함수 $p$는 가게마다 지역을 하나씩 정해 줍니다. 가게가 하나도 없는 지역의 소계는 빈 합 $0$입니다. 금액이 실수일 필요는 없고 덧셈이 교환법칙을 만족하기만 하면 되므로, 값은 벡터일 수도, 선형사상일 수도 있습니다.

조합론과 그래프 이론의 [[sum-over-a-finite-set|유한집합 위의 합]]은 값이 실수인 경우이고, 이 항목은 값을 아무 아벨군으로 넓힌 것입니다. 실수에서는 두 합이 같은 수이고((2)의 (ii)), 복소수에서는 복소수의 유한 합과 같습니다((2)의 (iii)). 그래서 기호가 겹치는 곳에서 정의가 둘로 갈리지 않습니다.

## 성질의 증명

:::proof
**정의가 쓰는 사실.** $X$가 유한집합이면 $n = |X|$가 하나로 정해지고([[number-of-elements-is-unique]]), [[finite-set]]의 정의에 의해 전단사 $h : \{1, \dots, n\} \to X$가 적어도 하나 있다. 나열을 하나 쓰는 것은 이 존재 명제에서 하나에 이름을 붙이는 것이다. 아래에서 $\{1, \dots, n\}$ 위의 함수 $s$로 주어진 열의 합 $\sum_{k=1}^{n} s(k)$에는 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)–(9)를 쓴다.

**1의 증명.** (i) $h$의 역함수는 [[finite-set]]의 (F3)에 의해 전단사이므로, [[composition-preserves-injectivity-and-surjectivity|합성의 단사·전사]]의 3에 의해 $\sigma = h^{-1} \circ h' : \{1, \dots, n\} \to \{1, \dots, n\}$은 전단사이다. $a = f \circ h$는 $k$번째 항이 $a_k = f(h(k))$인 열이다. [[rearranging-finite-sums-in-a-ring|유한 합의 재배열]]의 (2)에 의해 $\sum_{k=1}^{n} a_{\sigma(k)} = \sum_{k=1}^{n} a_k$이다. 모든 $1 \le k \le n$에서 $a_{\sigma(k)} = f(h(h^{-1}(h'(k)))) = f(h'(k))$이므로, 환의 유한 합의 (3)에 의해 왼쪽은 $\sum_{k=1}^{n} f(h'(k))$이고 오른쪽은 $\sum_{k=1}^{n} f(h(k))$이다.

(ii) (F2)에 의해 $\emptyset$은 원소를 $0$개 가지므로 합은 길이 $0$인 열의 합, 곧 빈 합 $0$이다.

(iii) $1$에서의 값이 $a$인 함수 $\{1\} \to \{a\}$는 전단사이므로 $\{a\}$는 원소를 $1$개 갖고, 이 나열에 대한 합은 환의 유한 합의 (1)에 의해 $\sum_{k=1}^{1} f(a) = f(a)$이다.

**2의 증명.** (i) $N = n - m + 1$은 $0$ 이상인 정수이다. $N = 0$이면 $n = m - 1$이므로 $m \le k \le n$인 정수 $k$가 없어 $I = \emptyset$이고, 양쪽은 (1)의 (ii)와 환의 유한 합의 (1)에 의해 $0$이다. $N \ge 1$이라 하자. $1 \le j \le N$인 정수 $j$에서 $m \le j + m - 1 \le n$이므로, $j$에서의 값이 $j + m - 1$인 함수 $h : \{1, \dots, N\} \to I$가 정해진다(재귀 정리의 (1)). $h(j) = h(j')$이면 $j = j'$이고, $k \in I$이면 $j = k - m + 1$이 $1 \le j \le N$이고 $h(j) = k$이므로 $h$는 전단사이다. 그래서 $I$는 원소를 $N$개 갖고, 정의에 의해 $\sum_{x \in I} s(x) = \sum_{j=1}^{N} s(j + m - 1)$이다. 환의 유한 합의 (5)를 그 항목의 정수 $t$를 $1 - m$으로 두어 $\sum_{k=m}^{n} s(k)$에 쓰면 이것은 $\sum_{k=1}^{N} s(k + m - 1)$과 같고, 합의 첨자의 이름만 다르므로 앞의 합과 같다.

(ii) $h$가 $X$의 나열이고 $n = |X|$라 하자. 이 항목의 합은 덧셈군 $(\mathbb{R}, +)$에서의 $\sum_{k=1}^{n} f(h(k))$이고, 환의 유한 합의 (1)에 의해 열 $f(h(1)), \dots, f(h(n))$의 합 $f(h(1)) + \cdots + f(h(n))$이다. 환의 유한 합의 (10)에 의해 이것은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 실수의 열의 합과 같고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 그것은 [[finite-sum-of-reals]]의 $\sum_{i=1}^{n} f(h(i))$이다. 이 수는 그 항목에서 $f$의 나열 $h$에 대한 합이고, 그 항목의 정의에 의해 그 항목의 $\sum_{x \in X} f(x)$이다.

(iii) 이 항목의 합은 체 $\mathbb{C}$에서의 $\sum_{k=1}^{n} f(h(k))$이다. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (iii)을 $m = 1$로 쓰면 이것은 복소수의 유한 합의 $\sum_{k=1}^{n} f(h(k))$와 같다.

**3의 증명.** $h$가 $X$의 나열이고 $n = |X|$라 하자. (F3)에 의해 $\varphi^{-1} : X \to Y$는 전단사이고, 합성의 단사·전사의 3에 의해 $g = \varphi^{-1} \circ h : \{1, \dots, n\} \to Y$는 전단사이다. 그래서 $Y$는 원소를 $n$개 갖고 $g$는 $Y$의 나열이다. 정의에 의해 $\sum_{y \in Y} f(\varphi(y)) = \sum_{k=1}^{n} f(\varphi(g(k)))$이고 $\varphi(g(k)) = \varphi(\varphi^{-1}(h(k))) = h(k)$이므로, 환의 유한 합의 (3)에 의해 이것은 $\sum_{k=1}^{n} f(h(k)) = \sum_{x \in X} f(x)$이다.

**4의 증명.** $X$의 나열 $h$를 하나 쓰면 각 문장의 모든 합은 같은 $h$에 대한 합이다. (i)은 환의 유한 합의 (6)의 (i), (ii)를 항 $f(h(k))$, $g(h(k))$에 쓴 것이고, (ii)는 그 (6)의 (iii), (iii)은 그 (6)의 (iv)($(n - 1 + 1) \cdot c = n \cdot c$)이다. (iv) $h$는 전사이므로 $h(l) = a$인 $l \in \{1, \dots, n\}$이 있다. $k \ne l$이면 $h$가 단사이므로 $h(k) \ne a$이고 $f(h(k)) = 0$이다. 환의 유한 합의 (6)의 (v)에 의해 합은 $f(h(l)) = f(a)$이다.

**5의 증명.** 나열 $h$를 하나 쓰면 (i)은 환의 유한 합의 (7)을, (ii)는 그 (8)을 항 $f(h(k))$에 쓴 것이다.

**6의 증명.** (i) 나열 $h$에 대한 합에 환의 유한 합의 (9)를 쓴다. (ii) 나열 $h$에 대한 합에 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (i)과 (ii)를 쓴다. (ii)의 둘째 등식의 왼쪽은 체 $F$의 덧셈군에서의 나열 $h$에 대한 합이다. (iii) $v \in V$에서의 값을 주는 함수 $L(V, W) \to W$, 곧 $R$에서의 값이 $Rv$인 함수는 체 위의 행렬과 선형사상의 정의에 의해 $(R + R')v = Rv + R'v$를 만족하므로 군 준동형이다. 그 항목의 (2)의 (i)에 의해 $R$에서의 값이 $S \circ R$인 함수 $L(V, W) \to L(V, U)$와 $R$에서의 값이 $R \circ P$인 함수 $L(V, W) \to L(U, W)$도 군 준동형이다. 세 등식은 이 세 준동형에 (5)의 (i)을 쓴 것이다.

**7의 증명.** (i) $|X| = k$, $|Y| = l$이고 $h : \{1, \dots, k\} \to X$, $g : \{1, \dots, l\} \to Y$가 전단사라 하자. $1 \le i \le k + l$인 정수 $i$는 [[well-ordering-principle]]의 (Z5)에 의해 $i \le k$와 $k < i$ 가운데 정확히 하나에 들고, 뒤의 경우 $1 \le i - k \le l$이다. 그래서 "$i \le k$이면 $h(i)$, $k < i$이면 $g(i - k)$"로 함수 $H : \{1, \dots, k + l\} \to X \cup Y$가 정해진다(재귀 정리의 (1)). $H$는 전사이다: $x \in X$이면 $x = h(i)$인 $i$가 있고 $H(i) = x$이며, $y \in Y$이면 $y = g(j)$인 $j$가 있고 $H(k + j) = y$이다. $H$는 단사이다: $H(i) = H(i')$이라 하자. 둘 다 $k$ 이하이면 $h$가 단사이므로 $i = i'$이고, 둘 다 $k$보다 크면 $g$가 단사이므로 $i - k = i' - k$이다. 하나가 $k$ 이하이고 다른 하나가 $k$보다 크면 한 값은 $X$에, 다른 값은 $Y$에 속하므로 $X \cap Y = \emptyset$에 의해 같을 수 없다. 따라서 $H$는 전단사이고 $X \cup Y$는 원소를 $k + l$개 갖는다. 정의와 환의 유한 합의 (4)에 의해
$$
\begin{aligned}
&\sum_{x \in X \cup Y} u(x) \\
&\quad = \sum_{i=1}^{k} u(H(i)) + \sum_{i=k+1}^{k+l} u(H(i))
\end{aligned}
$$
이다. $1 \le i \le k$에서 $u(H(i)) = u(h(i))$이므로 첫째 합은 $\sum_{x \in X} u(x)$이다. 환의 유한 합의 (5)에 의해 둘째 합은 $\sum_{j=1}^{l} u(H(j + k))$이고 $u(H(j + k)) = u(g(j))$이므로 이것은 $\sum_{x \in Y} u(x)$이다(환의 유한 합의 (3)).

(ii) [[subset-of-finite-set]]의 1에 의해 $E$와 $X - E$는 유한집합이다($X - E \subseteq X$). [[set-operations|집합 연산]]의 정의에 의해 $E \cap (X - E) = \emptyset$이고 $E \cup (X - E) = X$이므로 (i)이다.

(iii) (ii)와 (4)의 (iii)에 의해 $\sum_{x \in X - E} f(x) = 0$이다.

**8의 증명.** $N \ge 0$인 정수에 대한 [[mathematical-induction|수학적 귀납법]]으로 "원소를 $N$개 갖는 모든 집합 $J$와 모든 유한집합 $X$, 모든 함수 $p : X \to J$와 $f : X \to A$에 대하여 등식이 성립한다"를 보인다. 각 $X_j$는 $X$의 부분집합이므로 subset-of-finite-set 의 1에 의해 유한집합이고, 오른쪽의 안쪽 합이 정해진다.

$N = 0$이면 (F2)에 의해 $J = \emptyset$이고, 함수 $p : X \to \emptyset$가 있으려면 $X$의 원소마다 $\emptyset$의 원소가 있어야 하므로 $X = \emptyset$이다. 양쪽은 (1)의 (ii)에 의해 $0$이다.

$N$에서 성립한다고 하고 $J$가 원소를 $N + 1$개 갖는다고 하자. $J = \emptyset$이면 (F2)에 의해 $J$가 원소를 $0$개 갖게 되어 [[number-of-elements-is-unique]]에 의해 $N + 1 = 0$이 되므로 $J \ne \emptyset$이다. $j_0 \in J$를 하나 쓰면 [[adding-or-removing-an-element]]의 (b)에 의해 $J' = J - \{j_0\}$는 원소를 $N$개 갖는다. $X' = \{x \in X : p(x) \ne j_0\}$로 두면 $X'$은 $X$의 부분집합이므로 유한집합이고, $X' \cap X_{j_0} = \emptyset$이고 $X' \cup X_{j_0} = X$이며, $x \in X'$이면 $p(x) \in J'$이다. 그래서 $x$에서의 값이 $p(x)$인 함수 $p' : X' \to J'$가 정해지고, $j \in J'$에서 $\{x \in X' : p'(x) = j\} = X_j$이다($p(x) = j \ne j_0$이면 $x \in X'$이다). (7)의 (i)과 귀납 가정에 의해
$$
\begin{aligned}
&\sum_{x \in X} f(x) \\
&\quad = \sum_{x \in X'} f(x) + \sum_{x \in X_{j_0}} f(x) \\
&\quad = \sum_{j \in J'} \sum_{x \in X_j} f(x) + \sum_{x \in X_{j_0}} f(x)
\end{aligned}
$$
이다. $J' \cap \{j_0\} = \emptyset$이고 $J' \cup \{j_0\} = J$이므로 (7)의 (i)과 (1)의 (iii)에 의해 마지막 식은 $\sum_{j \in J} \sum_{x \in X_j} f(x)$이다.

**9의 증명.** $X \times Y$가 유한집합이고 $|X \times Y| = |X|\,|Y|$라는 것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)의 첫 문장이다. (8)을 $X \times Y$, $J = X$, 첫째 성분 $p(x, y) = x$에 쓴다. $x \in X$에서 조각은 $\{(x', y) \in X \times Y : x' = x\} = \{x\} \times Y$이다. $y$에서의 값이 $(x, y)$인 함수 $\varphi_x : Y \to \{x\} \times Y$는 전단사이고(순서쌍의 같음, [[cartesian-product|곱집합]]), (3)에 의해 $\sum_{(x', y) \in \{x\} \times Y} t(x', y) = \sum_{y \in Y} t(x, y)$이다. 그래서 첫 등식이 나온다. 둘째 등식: $(x, y)$에서의 값이 $(y, x)$인 함수 $\psi : X \times Y \to Y \times X$는 전단사이고(역은 $(y, x)$에서 $(x, y)$), $(y, x)$에서의 값이 $t(x, y)$인 함수 $t' : Y \times X \to A$에 대해 $t' \circ \psi = t$이다. (3)에 의해 $\sum_{(x, y) \in X \times Y} t(x, y) = \sum_{(y, x) \in Y \times X} t'(y, x)$이고, 첫 등식을 $Y \times X$와 $t'$에 쓰면 이것은 $\sum_{y \in Y} \sum_{x \in X} t(x, y)$이다.

**10의 증명.** (9)의 첫 등식, $x$마다 $r = u(x)$로 쓴 (6)의 (i)의 첫 등식, $r = \sum_{y \in Y} w(y)$로 쓴 (6)의 (i)의 둘째 등식에 의해
$$
\begin{aligned}
&\sum_{(x, y) \in X \times Y} u(x)\,w(y) \\
&\quad = \sum_{x \in X} \Bigl( u(x) \sum_{y \in Y} w(y) \Bigr) \\
&\quad = \Bigl( \sum_{x \in X} u(x) \Bigr) \Bigl( \sum_{y \in Y} w(y) \Bigr)
\end{aligned}
$$
이다. 환의 곱이 가환이 아니어도 된다. $\blacksquare$
:::

## 예시와 반례

:::example[차례를 바꾸어 더한 행렬의 합]
$X = \{p, q, r\}$가 서로 다른 세 원소의 집합이고 $A$가 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 덧셈군 $M_{2 \times 2}(\mathbb{R})$이라 합시다. $f(p)$는 첫째 행이 $(1, 2)$이고 둘째 행이 $(0, 1)$인 행렬, $f(q)$는 첫째 행이 $(0, 1)$이고 둘째 행이 $(1, 0)$인 행렬, $f(r)$는 첫째 행이 $(-1, 0)$이고 둘째 행이 $(2, 3)$인 행렬입니다. $1, 2, 3$에서 각각 $p, q, r$인 나열에 대한 합은 $(f(p) + f(q)) + f(r)$이고, 첫째 행이 $(0, 3)$, 둘째 행이 $(3, 4)$인 행렬입니다. $1, 2, 3$에서 각각 $r, p, q$인 나열에 대한 합 $(f(r) + f(p)) + f(q)$도 같은 행렬입니다. 행렬의 곱은 교환법칙을 만족하지 않지만, 여기서 쓰는 연산은 행렬의 덧셈이고 덧셈군은 아벨군이므로 (1)이 성립합니다.
:::

:::example[짝수와 홀수로 나누어 더하기]
$X = \{1, 2, 3, 4, 5\}$, $A = \mathbb{Z}$, $f(x) = x^2$이라 합시다. (2)의 (i)에 의해 $\sum_{x \in X} f(x) = 1 + 4 + 9 + 16 + 25 = 55$입니다. $J = \{0, 1\}$이고 $p(x)$가 $x$를 $2$로 나눈 나머지이면 $X_0 = \{2, 4\}$, $X_1 = \{1, 3, 5\}$이고, (8)에 의해 $55 = (4 + 16) + (1 + 9 + 25) = 20 + 35$입니다. $J = \{0, 1, 2\}$로 공역을 넓히면 $X_2 = \emptyset$이고 그 조각의 합은 빈 합 $0$이므로 결과는 같습니다.
:::

:::counterexample[값이 같아도 집합이 아니라 열로 세어야 하는 곳]
집합 위의 합은 원소마다 한 번씩 더합니다. 함수 $f : \{1, 2, 3\} \to \mathbb{Z}$가 $f(1) = 5$, $f(2) = 5$, $f(3) = 7$이면 $\sum_{x \in \{1, 2, 3\}} f(x) = 17$입니다. 그런데 값의 집합 $f(\{1, 2, 3\}) = \{5, 7\}$ 위에서 항등함수를 더하면 $5 + 7 = 12$입니다. 같은 값을 갖는 두 원소를 값의 집합으로 옮기면 하나로 합쳐지기 때문입니다. (3)이 전단사 $\varphi$를 요구하는 까닭이 이것입니다. 단사가 아닌 함수로 옮기면 합이 달라질 수 있습니다.
:::

## 확인 질문

:::check[$X$가 원소를 $6$개 갖는 집합이고 $A$가 [[number-groups|수로 이루어진 군]]의 덧셈군 $(\mathbb{Z}_4, +)$이며 모든 $x \in X$에서 $f(x) = [3]$이면 $\sum_{x \in X} f(x)$는 무엇인가?]
(4)의 (iii)에 의해 합은 $6 \cdot [3]$이고, [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $6 \cdot [3] = [18] = [2]$입니다. 정수배 $6 \cdot [3]$은 $[3]$을 여섯 번 더한 것이고, 정수 $6$을 먼저 $\mathbb{Z}_4$의 원소로 바꾼 것이 아닙니다.
:::

:::check[$X$가 공집합이 아니고 $f : X \to \mathbb{Z}$의 합이 $0$이면 $f$의 값이 모두 $0$이어야 하는가?]
아닙니다. $X = \{1, 2\}$, $f(1) = 1$, $f(2) = -1$이면 합은 $0$이지만 값은 $0$이 아닙니다. 값이 모두 $0$이면 합이 $0$이라는 것((4)의 (iii))의 역은 성립하지 않습니다.
:::
