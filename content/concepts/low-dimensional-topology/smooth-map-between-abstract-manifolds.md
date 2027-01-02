---
title: 다양체 사이의 매끄러운 사상
title_en: "Smooth Maps Between Manifolds"
aliases: ["다양체의 미분동형", "국소 미분동형", "함수의 받침", "다양체 위의 범프 함수", "smooth map between manifolds", "diffeomorphism of manifolds", "local diffeomorphism", "support of a function"]
kind: definition
field: low-dimensional-topology
msc: ["58C25", "57R50"]
level: grad
summary: "차트로 읽은 사상이 매끄러우면 다양체 사이의 사상을 매끄럽다고 한다. 차트를 바꾸어도 뜻이 같다는 것, 합성과 붙이기, 곱, 미분동형, 매끄러운 함수의 대수를 다루고, 한 점의 둘레에서 1이고 콤팩트한 받침을 갖는 범프 함수를 만든다."
requires: [abstract-smooth-manifold, smooth-map-on-a-subset, smooth-bump-functions, homeomorphism, continuous-map, product-topology, rn-identifications-and-concatenation, compact-space, closed-subset-of-compact, interior-and-closure, unit-sphere-in-rn]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Smooth maps and differentiability, 1-manifolds.tex:595–780; Partitions of unity, 1-manifolds.tex:822–892"
    checked: original
    note: "출처는 사상이 연속이라고 먼저 가정하고 모든 차트의 쌍에서 매끄럽다는 것을 정의로 삼는다(631–647행). 이 항목의 정의는 694–701행의 연습문제가 같은 말이라고 한 첫째 조건이다. 합성과 국소성, 붙이기는 673–691행의 연습문제와 705–710행의 명제이고, 차트가 미분동형이라는 것은 736–738행의 연습문제, 국소 미분동형은 750–752행에 있다. 예시의 x³ 으로 만든 구조가 표준 구조와 미분동형이라는 것은 778–780행의 연습문제이다. (6)은 콤팩트 집합에 대한 증명 가운데 한 점에 관한 셋째 부분과 같은 구성이다."
  - ref: chua-differential-geometry
    loc: "Smooth functions and derivatives, dg.tex:294–340; Bump functions and partitions of unity, dg.tex:553–628"
    checked: original
    note: "점마다의 매끄러움으로 정의하며 차트의 선택과 무관하다는 것을 증명 없이 적는다. 좌표 근방 안에서 한 점의 둘레에서 1 이고 밖에서 0 인 함수를 만드는 보조정리는 569–628행이고 (6)과 같은 구성이다."
  - ref: benedetti-differential-topology
    loc: "Definition 6.3, Lemma 6.4, p. 126"
    checked: original
    note: "출처는 점마다 매끄러운 좌표 표현이 하나 있다는 것으로 정의하고, 그러면 모든 좌표 표현이 매끄럽다는 것을 보조정리로 적고 자세한 것은 연습문제로 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
다양체와 차트는 [[abstract-smooth-manifold|매끄러운 다양체]]의 것이고, 유클리드 공간의 부분집합 사이의 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $M$, $N$, $L$은 차원이 각각 $m$, $n$, $\ell$인 다양체이다. 유클리드 공간의 열린집합, $\mathbb{R}$, 곱에는 그 항목에서 정한 구조를 준다.

**매끄러운 사상.** 함수 $F : M \to N$이 **매끄럽다**(smooth)는 것은 정확히, 모든 $p \in M$에 대하여 $p \in U$인 $M$의 차트 $(U, x)$와 $F(U) \subseteq V$인 $N$의 차트 $(V, y)$가 있어
$$
y \circ F \circ x^{-1} : x(U) \to y(V)
$$
가 매끄러울 때이다. $P$가 자연수일 때 $M$에서 $\mathbb{R}^P$나 $\mathbb{R}$로 가는 사상에도 이 정의를 쓴다.

**미분동형.** 전단사 $F : M \to N$이 **미분동형**(diffeomorphism)이라는 것은 $F$와 $F^{-1}$이 모두 매끄럽다는 뜻이다. $F : M \to N$이 **국소 미분동형**(local diffeomorphism)이라는 것은, 모든 $p \in M$에 대하여 $p$를 품는 열린집합 $O$가 있어 $F(O)$가 $N$의 열린집합이고 $F$를 줄인 $O \to F(O)$가 미분동형이라는 뜻이다.

**매끄러운 함수와 받침.** 매끄러운 함수 $M \to \mathbb{R}$ 전체의 집합을 $C^\infty(M)$으로 쓴다. 함수 $f : M \to \mathbb{R}^P$의 **받침**(support)은 $\{q \in M : f(q) \ne 0\}$의 [[interior-and-closure|폐포]]이고 $\operatorname{supp} f$로 쓴다.

다음이 성립한다.

1. (차트에 따르지 않음)
   - (i) 매끄러운 사상은 연속이다.
   - (ii) $F : M \to N$이 매끄러우면 $M$의 모든 차트 $(U, x)$와 $N$의 모든 차트 $(V, y)$에서 $x(U \cap F^{-1}(V))$는 열린집합이고 그 위에서 $y \circ F \circ x^{-1}$은 매끄럽다.
   - (iii) 거꾸로 $F : M \to N$이 연속이고, $M$의 어떤 아틀라스의 모든 $(U, x)$와 $N$의 어떤 아틀라스의 모든 $(V, y)$에서 $x(U \cap F^{-1}(V))$ 위의 $y \circ F \circ x^{-1}$이 매끄러우면 $F$는 매끄럽다.
   - (iv) $f : M \to \mathbb{R}^P$가 매끄러운 것은 정확히 $M$의 어떤 아틀라스의 모든 $(U, x)$에서 $f \circ x^{-1} : x(U) \to \mathbb{R}^P$가 매끄러울 때이다. 따라서 $M \subseteq \mathbb{R}^m$이 열린집합이면 부분집합 위의 매끄러운 사상과 같은 말이다. $f$가 매끄러운 것은 정확히 그 성분 함수가 모두 매끄러울 때이다.
2. (합성, 제한, 붙이기)
   - (i) 항등사상과 상수 사상은 매끄럽고, $F : M \to N$과 $G : N \to L$이 매끄러우면 $G \circ F$는 매끄럽다.
   - (ii) $O \subseteq M$이 열린집합이고 $F : M \to N$이 매끄러우면 $F|_O : O \to N$은 매끄럽다. $O' \subseteq N$이 열린집합이고 $F(M) \subseteq O'$이면, $F : M \to N$이 매끄러운 것은 정확히 $F : M \to O'$이 매끄러울 때이다.
   - (iii) $\mathcal{U}$가 $M$의 열린 덮개이고 $O \in \mathcal{U}$마다 매끄러운 $F_O : O \to N$이 있어 모든 $O, O' \in \mathcal{U}$에서 $F_O$와 $F_{O'}$이 $O \cap O'$에서 같으면, 모든 $O \in \mathcal{U}$에서 $F|_O = F_O$인 함수 $F : M \to N$이 하나 있고 $F$는 매끄럽다.
3. (곱) 두 사영 $M \times N \to M$, $M \times N \to N$은 매끄럽다. $F : L \to M$, $G : L \to N$에 대하여 $r$에서의 값이 $(F(r), G(r))$인 $L \to M \times N$이 매끄러운 것은 정확히 $F$와 $G$가 매끄러울 때이다. $q \in N$을 정하면 $p$를 $(p, q)$로 보내는 $M \to M \times N$은 매끄럽다.
4. (미분동형과 차트)
   - (i) 미분동형의 역함수와 합성은 미분동형이고, 미분동형은 [[homeomorphism|위상동형사상]]이다. 국소 미분동형은 매끄러운 열린 사상이고, 전단사인 국소 미분동형은 미분동형이다.
   - (ii) $U \subseteq M$과 $W \subseteq \mathbb{R}^m$이 열린집합이고 $x : U \to W$가 전단사라 하자. $(U, x)$가 $M$의 차트인 것은 정확히 $x : U \to W$가 미분동형일 때이다.
   - (iii) $M$이 공집합이 아니고 $M$과 $N$ 사이에 미분동형이 있으면 $m = n$이다.
   - (iv) 한 위상공간 위의 두 매끄러운 구조 $\mathcal{S}$, $\mathcal{S}'$에 대하여, 항등사상 $(M, \mathcal{S}) \to (M, \mathcal{S}')$이 미분동형인 것은 정확히 $\mathcal{S} = \mathcal{S}'$일 때이다.
5. (매끄러운 함수의 대수) $f, g \in C^\infty(M)$이고 $\alpha \in \mathbb{R}$이면 $f + g$, $\alpha f$, $fg \in C^\infty(M)$이다. $g$의 값이 $0$이 되지 않으면 $1/g \in C^\infty(M)$이다. $f \in C^\infty(M)$의 값이 모두 $A \subseteq \mathbb{R}$에 들고 $\theta : A \to \mathbb{R}$가 매끄러우면 $\theta \circ f \in C^\infty(M)$이다.
6. (범프 함수) $O \subseteq M$이 열린집합이고 $p \in O$이면, 모든 점에서 $0 \le f \le 1$이고 $p$를 품는 어떤 열린집합 위에서 $f = 1$이며 $\operatorname{supp} f$가 $O$에 포함되는 콤팩트 집합인 $f \in C^\infty(M)$이 있다.
7. ($0$으로 늘리기) $O \subseteq M$이 열린집합이고 $g : O \to \mathbb{R}^P$가 매끄럽다고 하자.
   - (i) $f \in C^\infty(M)$이고 $\operatorname{supp} f \subseteq O$이면, $O$에서 $fg$이고 $M - O$에서 $0$인 함수 $M \to \mathbb{R}^P$는 매끄럽고 그 받침은 $\operatorname{supp} f$에 포함된다. 이 함수도 $fg$로 쓴다.
   - (ii) $p \in O$이면, $p$를 품는 어떤 열린집합 위에서 $g$와 같은 매끄러운 사상 $M \to \mathbb{R}^P$가 있다.
:::

:::english
Let $M, N, L$ be manifolds of dimensions $m, n, \ell$. A function $F : M \to N$ is **smooth** if every $p \in M$ has a chart $(U, x)$ with $p \in U$ and a chart $(V, y)$ of $N$ with $F(U) \subseteq V$ such that $y \circ F \circ x^{-1} : x(U) \to y(V)$ is smooth. A bijection $F$ is a **diffeomorphism** if $F$ and $F^{-1}$ are smooth. $F$ is a **local diffeomorphism** if every $p$ has an open neighbourhood $O$ with $F(O)$ open and $F : O \to F(O)$ a diffeomorphism. $C^\infty(M)$ is the set of smooth functions $M \to \mathbb{R}$, and the **support** $\operatorname{supp} f$ is the closure of $\{f \ne 0\}$.

1. (Independence of charts) (i) Smooth maps are continuous. (ii) If $F$ is smooth, then $y \circ F \circ x^{-1}$ is smooth on the open set $x(U \cap F^{-1}(V))$ for all charts. (iii) Conversely, a continuous $F$ is smooth if this holds for all charts from some atlas of $M$ and some atlas of $N$. (iv) $f : M \to \mathbb{R}^P$ is smooth exactly when $f \circ x^{-1}$ is smooth for all charts of some atlas, and exactly when its components are smooth.
2. (Composition, restriction, gluing) (i) Identities, constant maps and composites of smooth maps are smooth. (ii) Restrictions to open sets are smooth, and smoothness does not change when the target is shrunk to an open set containing the image. (iii) Smooth maps on the members of an open cover that agree on intersections glue to a unique smooth map.
3. (Products) The projections of $M \times N$ are smooth, a map into $M \times N$ is smooth exactly when both components are, and $p \to (p, q)$ is smooth.
4. (Diffeomorphisms and charts) (i) Inverses and composites of diffeomorphisms are diffeomorphisms, and diffeomorphisms are homeomorphisms; local diffeomorphisms are smooth open maps, and bijective ones are diffeomorphisms. (ii) For open $U \subseteq M$ and $W \subseteq \mathbb{R}^m$, a bijection $x : U \to W$ is a chart exactly when it is a diffeomorphism. (iii) Diffeomorphic nonempty manifolds have equal dimension. (iv) The identity $(M, \mathcal{S}) \to (M, \mathcal{S}')$ is a diffeomorphism exactly when $\mathcal{S} = \mathcal{S}'$.
5. (Algebra) $C^\infty(M)$ is closed under sums, products, real multiples, reciprocals of nowhere zero functions, and composition with smooth functions of a real variable.
6. (Bump functions) For $p \in O$ with $O$ open there is $f \in C^\infty(M)$ with $0 \le f \le 1$, equal to $1$ on a neighbourhood of $p$, with compact support inside $O$.
7. (Extension by zero) Let $g : O \to \mathbb{R}^P$ be smooth on an open $O$. (i) If $f \in C^\infty(M)$ and $\operatorname{supp} f \subseteq O$, then $fg$ extended by $0$ is smooth on $M$ with support in $\operatorname{supp} f$. (ii) For $p \in O$ some smooth map $M \to \mathbb{R}^P$ agrees with $g$ near $p$.
:::

## 직관

다양체 위의 사상은 지도 두 장으로 읽습니다. 출발하는 쪽의 지도에서 점을 읽고, 사상을 적용한 뒤, 도착하는 쪽의 지도에서 결과를 읽습니다. 그러면 유클리드 공간 사이의 함수가 되고, 이 함수가 매끄러우면 사상이 매끄럽다고 합니다. 지도를 바꾸면 읽은 함수에 좌표 바꾸기가 앞뒤로 합성될 뿐이고 좌표 바꾸기는 매끄러우므로, 어느 지도로 확인해도 답이 같습니다. 정의에서 $F(U) \subseteq V$를 요구한 덕분에 연속이라는 조건을 따로 적지 않아도 됩니다.

범프 함수는 한 점의 둘레에서만 아는 것을 다양체 전체의 것으로 바꾸는 도구입니다. (7)의 (i)은 그렇게 할 수 있는 조건을 말합니다. 받침이 $O$ 안에 머물러야 합니다. $O$ 밖의 점은 모두 받침을 벗어난 열린집합에 들고, 거기서 함수는 $0$입니다. 콤팩트한 받침이 $M$에서 닫혀 있다는 데에 하우스도르프라는 조건이 쓰입니다.

## 증명

:::idea
매끄러움은 국소적인 성질이고 좌표 바꾸기는 매끄러운 미분동형이다. 모든 차트에서 확인할 것을 정의가 준 차트에서 확인한 뒤 좌표 바꾸기를 앞뒤로 합성한다. (6)은 $\mathbb{R}^m$의 범프 함수를 차트로 옮기고 나머지에서 $0$으로 둔다.
:::

:::hint
(7)의 (i)에서 $M$은 열린집합 $O$와 $M - \operatorname{supp} f$의 합집합이다. 두 열린집합에서 따로 확인하고 (2)의 (iii)을 써라.
:::

:::proof
**(1).** (i) $p \in M$이고 $(U, x)$, $(V, y)$가 정의의 차트라 하자. $U$ 위에서 $F = y^{-1} \circ (y \circ F \circ x^{-1}) \circ x$이고 가운데 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (2)에 의해 연속이므로 $F|_U$는 연속이다. 이런 $U$들이 $M$을 덮으므로 $F$는 연속이다.

(ii) $U \cap F^{-1}(V)$는 (i)에 의해 열린집합이므로 그 $x$에 의한 상도 열린집합이다. $p \in U \cap F^{-1}(V)$라 하고 $(U_0, x_0)$, $(V_0, y_0)$을 $p$에서 정의의 차트라 하자. $O = U \cap U_0 \cap F^{-1}(V)$는 $p$를 품는 열린집합이고 $F(O) \subseteq V \cap V_0$이며, $x(O)$에서
$$
\begin{aligned}
&y \circ F \circ x^{-1} \\
&\quad = (y \circ y_0^{-1}) \circ (y_0 \circ F \circ x_0^{-1}) \\
&\qquad \circ (x_0 \circ x^{-1})
\end{aligned}
$$
이다. 오른쪽은 매끄러운 사상들의 합성이므로 부분집합 위의 매끄러운 사상의 (5), (7)에 의해 $y \circ F \circ x^{-1}$은 매끄럽다.

(iii) $p \in M$이라 하고 두 아틀라스에서 $p \in U$, $F(p) \in V$인 $(U, x)$, $(V, y)$를 잡는다. $F$가 연속이므로 $O = U \cap F^{-1}(V)$는 열린집합이고, $(O, x|_O)$는 [[abstract-smooth-manifold|매끄러운 다양체]]의 (1)의 (i)에 의해 차트이며 $F(O) \subseteq V$이다.

(iv) $\mathbb{R}^P$의 아틀라스로 항등사상 하나를 잡는다($\mathbb{R}$에서는 $t$를 $te_1$로 보내는 차트). $f$가 매끄러우면 (ii)에 의해 $f \circ x^{-1}$은 매끄럽다. 거꾸로 이것이 매끄러우면 정의의 조건이 $V = \mathbb{R}^P$로 성립한다. $M \subseteq \mathbb{R}^m$이 열린집합이면 항등사상 하나가 $M$의 아틀라스이다. 성분에 관한 말은 부분집합 위의 매끄러운 사상의 (3)이다.

**(2).** (i) 상수 사상은 차트로 읽어도 상수 사상이다. $F$, $G$가 매끄럽고 $p \in M$이면 $F(p) \in V$, $G(V) \subseteq W$이고 $z \circ G \circ y^{-1}$이 매끄러운 차트 $(V, y)$, $(W, z)$가 있다. $F$가 연속이므로 $F(U) \subseteq V$인 $p$의 차트 $(U, x)$가 있고, (1)의 (ii)에 의해 $y \circ F \circ x^{-1}$은 매끄러우므로 합성 $z \circ G \circ F \circ x^{-1}$도 그렇다. (ii) $p \in O$에서 정의의 차트 $(U, x)$를 $U \cap O$로 줄이면 된다. 둘째 문장은 $F(U) \subseteq V$인 차트 $(V, y)$를 $V \cap O'$으로 줄여도 $F(U) \subseteq V \cap O'$인 데서 나온다. (iii) $F$가 하나로 정해지는 것은 분명하다. $p \in O \in \mathcal{U}$이면 $F_O$에 대한 $p$의 정의의 차트는 $M$의 차트이기도 하므로 $F$의 정의의 차트이다.

**(3).** 차트 $(U, x)$, $(V, y)$로 읽은 첫째 사영은 $a \frown b$를 $a$로 보내는 사상이고, 선형사상의 제한이므로 매끄럽다. 둘째 사영도 같다. 그래서 $(F, G)$가 매끄러우면 사영을 합성한 $F$, $G$도 매끄럽다. 거꾸로 $F$, $G$가 매끄러우면 둘은 연속이고, $(F, G)$는 [[product-topology|곱위상]]의 정의에 의해 연속이다. $x \times y$로 읽은 $(F, G)$의 값은 $F$, $G$를 읽은 값을 이어 붙인 것이므로 부분집합 위의 매끄러운 사상의 (3)과 위의 (1)의 (iii)에 의해 $(F, G)$는 매끄럽다. 마지막 문장은 항등사상과 상수 사상에 이것을 쓴 것이다.

**(4).** (i) 첫 문장은 (2)의 (i)과 (1)의 (i)에서 나온다. $F$가 국소 미분동형이면 정의의 $O$들 위에서 매끄러우므로 (2)의 (iii)에 의해 매끄럽다. $W \subseteq M$이 열린집합이고 $p \in W$이면 $F(W \cap O)$는 $F(O)$의 열린집합이고 $F(p)$를 품으므로, $F(W)$는 열린집합이다. $F$가 전단사이면 $F^{-1}$은 열린집합 $F(O)$들 위에서 매끄러우므로 매끄럽다. (ii) $(U, x)$가 차트이면 $x$를 $U$의 차트 $x$와 $W$의 항등사상으로 읽은 것은 항등사상이므로 $x$와 $x^{-1}$은 매끄럽다. 거꾸로 $x$가 미분동형이고 $(V, y)$가 $M$의 차트이면, (1)의 (ii)에 의해 $y \circ x^{-1}$과 $x \circ y^{-1}$은 $x(U \cap V)$와 $y(U \cap V)$에서 매끄럽다. 곧 위상동형사상 $x$는 $M$의 모든 차트와 맞으므로 극대성에 의해 $M$의 차트이다. (iii) 미분동형을 차트로 읽으면 $\mathbb{R}^m$과 $\mathbb{R}^n$의 공집합이 아닌 열린집합 사이의 매끄러운 미분동형이 되므로 매끄러운 다양체의 (5)에서 나온다. (iv) 항등사상이 미분동형이면 (ii)에 의해 $(U, x) \in \mathcal{S}$는 미분동형 $(U, \mathcal{S}') \to (U, \mathcal{S}) \to x(U)$이므로 $\mathcal{S}'$의 차트이다. 두 구조를 바꾸어도 같다. 거꾸로 $\mathcal{S} = \mathcal{S}'$이면 (2)의 (i)이다.

**(5).** 차트로 읽은 함수에 부분집합 위의 매끄러운 사상의 (4)와 (8)의 (ii)를 쓰고 (1)의 (iv)를 쓴다.

**(6).** $(U, x)$가 $p \in U \subseteq O$인 차트라 하고 $a = x(p)$라 하자. $C(a, 2r) \subseteq x(U)$인 $r > 0$이 있다. $m \ge 1$이면 $\beta$를 $C(a, r)$와 $B(a, 2r)$의 [[smooth-bump-functions|범프 함수]]라 하고, $m = 0$이면 $\beta = 1$로 둔다. $D = x^{-1}(C(a, 2r))$는 매끄러운 다양체의 (3)의 (ii)에 의해 콤팩트하고 $M$에서 닫혀 있다. $f$를 $U$에서 $\beta \circ x$, $M - D$에서 $0$으로 정하자. 열린집합 $U$와 $M - D$는 $M$을 덮고, 겹치는 곳 $U - D$에서는 $x(q) \notin C(a, 2r)$이므로 $\beta(x(q)) = 0$이다($m = 0$이면 $U = D$이다). (2)의 (iii)에 의해 $f$는 매끄럽다. $\{f \ne 0\} \subseteq D$이고 $D$가 닫혀 있으므로 $\operatorname{supp} f \subseteq D \subseteq O$이고, [[closed-subset-of-compact|콤팩트 집합의 닫힌 부분집합]]이므로 콤팩트하다. $x^{-1}(B(a, r))$에서 $f = 1$이다.

**(7).** (i) 열린집합 $O$에서 이 함수는 $fg$이므로 매끄럽고, 열린집합 $M - \operatorname{supp} f$에서는 $0$이다. 두 열린집합은 $M$을 덮으므로 (2)의 (iii)에 의해 매끄럽다. $0$이 아닌 값을 갖는 점은 $\operatorname{supp} f$에 들고 이것은 닫혀 있으므로 받침도 그렇다. (ii) (6)의 $f$로 $fg$를 만든다.
:::

## 예시와 반례

:::example[구면에서 유클리드 공간으로]
포함사상 $\mathbb{S}^n \to \mathbb{R}^{n+1}$은 매끄럽습니다. [[abstract-smooth-manifold|매끄러운 다양체]]의 (6)의 (iii)의 차트 $h_i^\varepsilon$으로 읽으면 $\lVert y \rVert < 1$인 $y$의 $i$번째 자리에 $\varepsilon\sqrt{1 - \lVert y \rVert^2}$을 끼우는 사상이기 때문입니다. 따라서 $\mathbb{S}^n$을 포함하는 $\mathbb{R}^{n+1}$의 열린집합 위의 매끄러운 함수를 $\mathbb{S}^n$으로 제한한 것은 $C^\infty(\mathbb{S}^n)$에 듭니다. 거꾸로 $\mathbb{R}^{n+1} - \{0\}$에서 $z$를 $\lVert z \rVert^{-1}z$로 보내는 사상은 $\mathbb{S}^n$으로 가는 매끄러운 사상입니다.
:::

:::example[서로 다른 구조, 미분동형인 다양체]
$\mathbb{R}$에 표준 구조를 준 것을 $M$, 차트 $x(t) = t^3e_1$이 정하는 구조를 준 것을 $M'$이라 합시다. 항등사상 $M' \to M$은 차트로 읽으면 세제곱근이므로 매끄럽지 않고, (4)의 (iv)에 맞게 두 구조는 다릅니다. 그러나 $t$를 $\sqrt[3]{t}$로 보내는 사상 $M \to M'$은 차트로 읽으면 $se_1$을 $se_1$로 보내므로 미분동형입니다. 구조가 다르다는 것과 다양체로서 미분동형이 아니라는 것은 다른 말입니다.
:::

:::counterexample[받침이 열린집합을 벗어나는 경우]
$M = \mathbb{R}$, $O = (0, \infty)$이고 $O$에서 $g(t) = 1/t$라 합시다. $f(t) = t$이면 $\operatorname{supp} f = \mathbb{R}$은 $O$에 포함되지 않습니다. $O$에서 $fg = 1$이고 밖에서 $0$인 함수는 $0$에서 연속도 아닙니다. (7)의 (i)에서 받침의 조건을 $\{f \ne 0\} \subseteq O$로 낮추어도 모자랍니다. $t > 0$에서 $f(t) = e^{-1/t}$, 그 밖에서 $0$인 매끄러운 $f$와 $g(t) = e^{1/t}$이면 $\{f \ne 0\} = O$이지만 $fg$는 앞의 함수와 같습니다.
:::

## 확인 질문

:::check[$M$이 이산위상을 준 가산집합, 곧 $0$차원 다양체이면 $C^\infty(M)$은 무엇인가?]
$M$에서 $\mathbb{R}$로 가는 함수 전체입니다. 차트로 읽은 함수가 $\mathbb{R}^0$의 부분집합에서 나가므로 모두 매끄럽습니다. $p$의 범프 함수로는 $p$에서 $1$이고 나머지에서 $0$인 함수를 쓸 수 있습니다.
:::

:::check[정의에서 $F(U) \subseteq V$를 빼고 $y \circ F \circ x^{-1}$이 $x(U \cap F^{-1}(V))$에서 매끄럽다고만 하면 무엇이 잘못되는가?]
연속이라는 것을 잃습니다. $F : \mathbb{R} \to \mathbb{R}$가 $t < 0$에서 $0$, $t \ge 0$에서 $1$이라 합시다. $p = 0$에서 $V$를 $1$ 둘레의 작은 구간으로 잡으면 $F^{-1}(V) = [0, \infty)$이고 그 위에서 $F$는 상수여서 부분집합 위의 사상으로는 매끄럽습니다. $F(U) \subseteq V$를 요구하면 $0$의 어떤 근방 $U$도 이 조건을 만족하지 못합니다.
:::
