---
title: 지표의 합은 벡터장에 따르지 않는다
title_en: "The Poincaré–Hopf Theorem"
aliases: ["푸앵카레–호프 정리", "푸앵카레-호프 정리", "다양체의 지표합", "I(M)", "Poincaré–Hopf theorem", "Poincare-Hopf theorem", "index sum"]
kind: theorem
field: low-dimensional-topology
msc: ["57R25", "55M25"]
level: undergrad
summary: "콤팩트 다양체 위의 매끄러운 접벡터장이 영점을 유한 개만 가지면 영점의 지표의 합은 어느 접벡터장이든 같은 정수이다. 이 정수를 다양체의 관 근방에서 가장 가까운 점을 뺀 사상의 차수로 정하고, 접벡터장을 관 근방으로 늘려 증명한다. 영점이 없는 연속 접벡터장이 있으면 이 정수는 0 이다."
requires: [tangent-vector-field-on-a-manifold, degree-over-a-point-of-a-compact-set, tubular-neighbourhood-theorem, smooth-map-on-a-subset, manifold-with-boundary, sum-over-a-finite-set, compact-space, index-of-an-isolated-zero, distance-to-a-set, derivative-of-a-map-between-manifolds, orthogonal-complement, block-triangular-determinant, determinant-and-trace-of-linear-map, tangent-fields-with-nondegenerate-zeros, heine-borel-in-rn, smooth-approximation-on-compact-sets]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Theorem 14.4 와 그 증명, p. 239–240; §14.4, p. 240–241; §14.6, p. 242–243; Proposition 14.8 과 그 증명, Corollary 14.9, p. 244"
    checked: original
    note: "출처는 접다발의 자기 교차수로 특성수 χ(X) 를 정하고, 고립된 영점만 갖는 접벡터장의 지표의 합이 χ(X) 임을 비퇴화 영점만 갖는 가까운 단면으로 바꾸어 증명한다. Proposition 14.8 의 증명은 관 근방 위의 벡터장 w(z) = (z − p(z)) + v(p(z)) 를 두고 그 영점이 v 의 영점과 같으며 비퇴화이고 부호를 지킨다고 적는다. Corollary 14.9 는 χ(X) 가 관 근방의 경계의 가우스 사상의 차수라는 것이다. 이 항목은 자기 교차수를 쓰지 않고 관 근방 위의 차수를 정의로 삼아, 같은 벡터장 w 로 바로 지표의 합과 잇는다. 방향을 줄 수 없는 다양체에서는 출처가 두 겹 덮개의 특성수의 반으로 정하고(§14.4), 이 항목은 처음부터 방향을 쓰지 않는다. §14.6 은 경계에서 바깥쪽을 향하는 벡터장의 지표의 합이 벡터장에 따르지 않는다고 적는다. (6)은 유클리드 공간과 차원이 같은 다양체에서 이것을 말한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.8.2, p. 38; 그 증명과 뒤 문단, p. 39"
    checked: original
    note: "출처의 정리는 콤팩트이고 방향을 줄 수 있는 다양체에 대한 것이고, 접벡터장의 흐름과 레프셰츠 수로 증명한다. 대각선의 관 근방을 쓰는 다른 관점도 적는다. 이 항목은 방향을 가정하지 않고 흐름을 쓰지 않는다."
  - ref: martelli-geometric-topology
    loc: "1.7.2 Euler characteristic, Theorem 1.7.4, p.38"
    checked: original
    note: "닫힌 다양체에 영점이 없는 벡터장이 있는 것은 정확히 오일러 지표가 0 일 때라고 증명 없이 적는다. 출처의 오일러 지표는 세포의 개수의 교대합이다. (4)는 이 가운데 영점이 없는 벡터장이 있으면 지표합이 0 이라는 쪽을, 오일러 지표 대신 I(M) 으로 말한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 접벡터장과 연속 접벡터장, 영점, 고립 영점, 지표 $\operatorname{ind}_p$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이고, 차수 $\deg(f, D, y)$는 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 것이다. 관 반지름 $\delta$, 가장 가까운 점을 주는 사상 $r : U_\delta(M) \to M$, $N_\varepsilon(M) = \{x \in \mathbb{R}^N : \operatorname{dist}(x, M) \le \varepsilon\}$은 [[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]], 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 경계가 있는 다양체와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, [[sum-over-a-finite-set|유한집합 위의 합]]에서처럼 공집합 위의 합은 $0$이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 [[compact-space|콤팩트]] $m$차원 다양체이다. $M$에 방향을 줄 수 있거나 $M$이 연결일 필요는 없다.

1. (관 근방에서 정한 수) $M \ne \emptyset$이고 $\delta$가 $M$의 관 반지름이며 $0 < \varepsilon < \delta$라 하자. $N_\varepsilon(M)$에서 $x$를 $x - r(x)$로 보내는 매끄러운 사상은 $\partial N_\varepsilon(M)$에서 영벡터가 아니고, 정수
   $$
   \deg(x - r(x),\ N_\varepsilon(M),\ 0_{\mathbb{R}^N})
   $$
   은 $\delta$와 $\varepsilon$을 고르는 데 따르지 않는다.

**지표합.** (1)의 정수를 $I(M)$으로 쓰고 $M$의 **지표합**이라 한다. $I(\emptyset) = 0$으로 정한다. 유한 아벨군의 지표(character)의 값을 더한 합도 지표합이라 부르지만 다른 말이고, 환이나 대수다양체에서 $I$로 쓰는 아이디얼과도 다른 기호이다.

2. (푸앵카레–호프 정리) $v$가 $M$ 위의 매끄러운 접벡터장이고 영점이 유한 개이면
   $$
   \sum_{v(p) = 0} \operatorname{ind}_p(v) = I(M)
   $$
   이다. 왼쪽은 $v$의 영점 전체의 집합 위의 합이다. 따라서 왼쪽의 합은 $v$를 고르는 데 따르지 않는다. 영점이 유한 개인 매끄러운 접벡터장은 늘 있다.
3. (미분동형 불변) $X \subseteq \mathbb{R}^{N'}$이 다양체이고 매끄러운 미분동형 $M \to X$가 있으면 $X$는 콤팩트이고 $I(X) = I(M)$이다.
4. (영점이 없는 접벡터장) $M$ 위에 영점이 없는 연속 접벡터장이 있으면 $I(M) = 0$이다. 곧 $I(M) \ne 0$이면 $M$ 위의 모든 연속 접벡터장에 영점이 있다.
5. (나누어 더하기) $k$가 자연수이고 $M_1, \dots, M_k$가 서로 만나지 않고 $M$에서 열린집합이며 $M = M_1 \cup \cdots \cup M_k$이면 $M_i$는 모두 콤팩트 $m$차원 다양체이고 $I(M) = I(M_1) + \cdots + I(M_k)$이다. $m = 0$이면 $I(M)$은 $M$의 원소의 개수이다.
6. (경계에서 바깥쪽을 향하는 벡터장) $n$이 자연수이고 $D \subseteq \mathbb{R}^n$이 경계가 있는 콤팩트 $n$차원 다양체라 하자. $f : D \to \mathbb{R}^n$이 매끄럽고 모든 $x \in \operatorname{bdry} D$에서 $f(x)$가 바깥쪽 벡터이면 $\deg(f, D, 0_{\mathbb{R}^n})$이 정해지고, 이 정수는 그런 $f$를 고르는 데 따르지 않는다. $D = N_\varepsilon(M)$이고 $M$, $\varepsilon$이 (1)의 것이면 이 정수는 $I(M)$이다. $f$의 영점이 유한 개이면 이 정수는 $\operatorname{Int} D$ 위의 벡터장 $f|_{\operatorname{Int} D}$의 영점에서의 [[index-of-an-isolated-zero|지표]]의 합이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a compact $m$-manifold, not necessarily orientable or connected.

1. If $\delta$ is a tube radius of $M \ne \emptyset$ and $0 < \varepsilon < \delta$, the integer $\deg(x - r(x), N_\varepsilon(M), 0)$, where $r$ is the nearest-point map, does not depend on $\delta$ and $\varepsilon$. It is denoted $I(M)$; put $I(\emptyset) = 0$.
2. (Poincaré–Hopf) If a smooth tangent field on $M$ has finitely many zeros, the sum of their indices is $I(M)$. Such fields exist.
3. $I$ is invariant under smooth diffeomorphisms.
4. If $M$ carries a continuous tangent field without zeros, then $I(M) = 0$.
5. $I$ is additive over finite decompositions into disjoint open pieces, and for $m = 0$ it is the number of points.
6. If $D \subseteq \mathbb{R}^n$ is a compact $n$-manifold with boundary and $f : D \to \mathbb{R}^n$ is smooth and points outward along $\operatorname{bdry} D$, then $\deg(f, D, 0)$ does not depend on $f$. For $D = N_\varepsilon(M)$ it equals $I(M)$. If $f$ has finitely many zeros it is the sum of their indices.
:::

## 직관

지구 위의 바람을 다시 봅시다. 앞에서 본 두 바람은 전혀 달랐습니다. 하나는 지축 둘레로 돌고 하나는 북극으로 몰려갑니다. 그런데 바람이 멎은 곳의 지표를 더하면 둘 다 $2$였습니다. 우연이 아니라는 것이 이 정리입니다. 바람이 어떻게 불든, 멎은 곳이 유한 개이기만 하면 지표의 합은 땅의 모양만으로 정해집니다.

증명의 생각은 땅 위의 바람을 땅 둘레의 두꺼운 공기층 전체의 바람으로 늘리는 것입니다. 공기층의 점 $x$에서는, 바로 아래(또는 위) 땅의 점 $r(x)$에서 부는 바람 $v(r(x))$에 땅에서 멀어지는 바람 $x - r(x)$를 더합니다. 두 성분은 직각이므로 합이 멎으려면 둘 다 멎어야 하고, 그런 곳은 땅 위의 원래 멎은 곳뿐입니다. 멀어지는 바람은 그 자리에서 밖으로 퍼지는 것뿐이라 지표의 부호를 바꾸지 않습니다.

이제 공기층의 겉면을 봅니다. 겉면에서는 멀어지는 바람이 늘 있으므로, 땅의 바람 $v$를 서서히 줄여 없애도 멎는 곳이 생기지 않습니다. 따라서 공기층 안의 지표의 합은 $v$가 없을 때, 곧 $x - r(x)$만 있을 때와 같습니다. 이 수에는 $v$가 들어 있지 않습니다.

## 증명

:::idea
$w(x) = x - r(x) + v(r(x))$를 $N_\varepsilon(M)$ 위의 벡터장으로 본다. $v$의 영점이 모두 비퇴화이면 $w$의 영점은 $v$의 영점과 같고 $\det Dw(p) = \det d_pv$이다. $v$를 $tv$로 줄이면 $w$는 경계에서 영벡터가 되지 않고 $x - r(x)$로 변한다. 영점이 비퇴화가 아닌 경우는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (5)로 돌린다.
:::

:::hint
$x - r(x)$는 $T_{r(x)}M$과 직교한다. $\lVert x - r(x) + tv(r(x)) \rVert$를 아래에서 어림하라.
:::

:::hint
$Dr(p)$는 $T_pM$으로의 직교사영이다. $h \in T_pM$일 때와 $h \in (T_pM)^\perp$일 때 $Dw(p)h$는 각각 무엇인가?
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻하고, 차수의 (1)–(8)은 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 것이다.

**(1).** $\varepsilon < \delta$이므로 $N_\varepsilon(M) \subseteq U_\delta(M)$이고 $r$은 그 위에서 매끄럽다. $N_\varepsilon(M)$은 콤팩트이다([[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 (6)). $\operatorname{dist}(x, M)$은 $x$의 연속함수이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)) $\operatorname{dist}(x, M) < \varepsilon$인 $x$는 모두 $\operatorname{Int} N_\varepsilon(M)$에 든다. 따라서 $x \in \partial N_\varepsilon(M)$이면 $\operatorname{dist}(x, M) = \varepsilon$이고, 콤팩트 다양체의 관 근방의 (5)의 (ii)에 의해 $\lVert x - r(x) \rVert = \varepsilon > 0$이다.

$(\delta, \varepsilon)$과 $(\delta', \varepsilon')$이 두 쌍이고 $\varepsilon \le \varepsilon'$이라 하자. 같은 항목의 (5)의 (ii)에 의해 $r(x)$는 $x$에 가장 가까운 $M$의 하나뿐인 점이므로, $N_\varepsilon(M)$에서 $\delta$로 정한 $r$과 $\delta'$으로 정한 $r$은 같다. $N_{\varepsilon'}(M)$에서 $x - r(x) = 0$인 점은 $M$의 점이고 $\operatorname{Int} N_\varepsilon(M)$에 든다. 차수의 (5)를 $D = N_{\varepsilon'}(M)$과 조각 하나 $N_\varepsilon(M)$에 쓰면 두 차수가 같다.

**(2).** $M = \emptyset$이면 양쪽이 $0$이다. $M \ne \emptyset$이라 하고 (1)의 $\delta$, $\varepsilon$을 고정한다. $v$의 영점이 유한 개이면, 다양체 위의 매끄러운 접벡터장의 (5)를 $O = M$으로 써서 지표의 합이 같고 영점이 유한 개이며 모두 비퇴화인 접벡터장으로 바꿀 수 있다. 그러므로 $v$의 영점이 모두 비퇴화라고 해도 된다.

*늘린 벡터장.* $x \in U_\delta(M)$에서
$$
w(x) = x - r(x) + v(r(x))
$$
로 정한다. $w$는 매끄럽다. $x - r(x) \in (T_{r(x)}M)^\perp$이고 $v(r(x)) \in T_{r(x)}M$이므로 $0 \le t \le 1$일 때
$$
\begin{aligned}
&\lVert x - r(x) + tv(r(x)) \rVert^2 \\
&\quad = \lVert x - r(x) \rVert^2 + t^2\lVert v(r(x)) \rVert^2
\end{aligned}
$$
이다. $x \in \partial N_\varepsilon(M)$이면 이 수는 $\varepsilon^2$ 이상이다. 차수의 (3)을 $F(te_1 \frown x) = x - r(x) + tv(r(x))$에 쓰면
$$
\deg(w, N_\varepsilon(M), 0) = I(M)
$$
이다.

*영점.* $t = 1$로 둔 위 등식에 의해 $w(x) = 0$인 것은 정확히 $x = r(x)$이고 $v(r(x)) = 0$일 때, 곧 $x$가 $M$의 점이고 $v$의 영점일 때이다. 이 점은 모두 $\operatorname{Int} N_\varepsilon(M)$에 든다.

*미분.* $p$를 $v$의 영점이라 하자. $Dr(p) = \operatorname{proj}_{T_pM}$이고(콤팩트 다양체의 관 근방의 (5)의 (iii)), 연쇄법칙([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (3))에 의해 $h \in \mathbb{R}^N$에서
$$
\begin{aligned}
&Dw(p)h = h - \operatorname{proj}_{T_pM}h \\
&\qquad\quad + d_pv(\operatorname{proj}_{T_pM}h)
\end{aligned}
$$
이다. $h \in T_pM$이면 $Dw(p)h = d_pv(h) \in T_pM$이고, $h \in (T_pM)^\perp$이면 $Dw(p)h = h$이다. $m < N$이므로 $(T_pM)^\perp$의 차원 $N - m$은 $1$ 이상이다. $m \ge 1$이면 $T_pM$의 기저와 $(T_pM)^\perp$의 기저를 이어 붙인 것은 $\mathbb{R}^N$의 기저이고([[orthogonal-complement|직교 여공간]]의 (3)과 (4)), 이 기저에 관한 $Dw(p)$의 행렬은 왼쪽 위 블록이 $d_pv$의 행렬, 오른쪽 아래 블록이 단위행렬인 블록 대각행렬이다. 따라서 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)에 의해
$$
\det Dw(p) = \det d_pv
$$
이다. $m = 0$이면 $Dw(p)$는 항등사상이고 행렬식은 $1$이다. 어느 경우에나 $\det Dw(p) \ne 0$이고 그 부호는 $\operatorname{ind}_p(v)$이다(다양체 위의 매끄러운 접벡터장의 (3)의 (iii), (iv)). $\det d_pv$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 것이다.

*합.* 그러므로 $0$은 $w|_{\operatorname{Int} N_\varepsilon(M)}$의 정칙값이고, 차수의 (2)의 (i)에 의해
$$
\begin{aligned}
&\deg(w, N_\varepsilon(M), 0) \\
&\quad = \sum_{v(p) = 0} \operatorname{ind}_p(v)
\end{aligned}
$$
이다. 왼쪽이 $I(M)$이다. 영점이 유한 개인 접벡터장이 있다는 것은 [[tangent-fields-with-nondegenerate-zeros|영점이 모두 비퇴화인 접벡터장]]의 (5)이다.

**(3).** $h : M \to X$가 매끄러운 미분동형이면 $X = h(M)$은 콤팩트이고 $m$차원이다. $M$ 위의 영점이 유한 개인 매끄러운 접벡터장 $v$를 잡으면 $h_*v$의 영점은 $v$의 영점의 상이고 지표가 같다(다양체 위의 매끄러운 접벡터장의 (6)). (2)를 $v$와 $h_*v$에 쓰면 $I(M) = I(X)$이다.

**(4).** $M \ne \emptyset$이라 하고 $V$를 영점이 없는 연속 접벡터장이라 하자. $\lVert V \rVert$는 $M$에서 양수인 최솟값 $\mu$를 갖는다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)). [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해 모든 $p \in M$에서 $\lVert F(p) - V(p) \rVert < \mu$인 매끄러운 $F : M \to \mathbb{R}^N$이 있다. $v(p) = \operatorname{proj}_{T_pM}F(p)$는 매끄러운 접벡터장이고(다양체 위의 매끄러운 접벡터장의 (7)), $V(p) \in T_pM$이므로 $v(p) - V(p) = \operatorname{proj}_{T_pM}(F(p) - V(p))$이다. 벡터의 노름의 제곱은 직교사영과 그 나머지의 노름의 제곱의 합이므로 직교사영은 노름을 늘리지 않고, $\lVert v(p) - V(p) \rVert < \mu \le \lVert V(p) \rVert$이고 $v(p) \ne 0$이다. $v$에는 영점이 없으므로 (2)에 의해 $I(M) = 0$이다.

**(5).** $M_i$의 여집합은 나머지 $M_j$들의 합집합이므로 $M_i$는 $M$에서 닫혀 있고 콤팩트이다. $M_i$는 $m$차원 다양체이고 $p \in M_i$에서 $T_pM_i = T_pM$이다. $M$ 위의 영점이 유한 개인 매끄러운 접벡터장 $v$를 $M_i$로 제한하면 $M_i$ 위의 매끄러운 접벡터장이고 영점의 지표는 $v$의 것과 같다(다양체 위의 매끄러운 접벡터장의 (2)와 같은 까닭으로, $M_i$의 국소 매개화는 $M$의 국소 매개화이다). (2)를 $M$과 모든 $M_i$에 쓰고 합을 나누면 된다. $m = 0$이면 접벡터장은 값이 모두 $0$이고 $M$의 모든 점이 지표 $1$인 영점이다. $M$은 유한집합이므로 (2)의 합은 원소의 개수이다.

**(6).** [[manifold-with-boundary|경계가 있는 다양체]]의 (10)에 의해 $\partial D = \operatorname{bdry} D$이다. 바깥쪽 벡터는 영벡터가 아니므로 차수가 정해진다. $f$와 $g$가 조건을 만족하는 두 사상이고 $0 \le t \le 1$이며 $x \in \operatorname{bdry} D$이면, 바깥쪽 벡터의 양수배와 두 바깥쪽 벡터의 합은 바깥쪽 벡터이므로(경계가 있는 다양체의 (6)을 부호를 바꾼 안쪽 벡터에 쓴다) $(1 - t)f(x) + tg(x)$는 바깥쪽 벡터이고 영벡터가 아니다. 차수의 (3)에 의해 두 차수는 같다. $D = N_\varepsilon(M)$이면 콤팩트 다양체의 관 근방의 (6)에 의해 $x - r(x)$가 조건을 만족하므로 이 정수는 $I(M)$이다. 끝의 주장은 [[index-of-an-isolated-zero|고립 영점의 지표]]의 (1)의 (iii)이다.
:::

## 예시와 반례

:::example[구면의 두 바람]
$\mathbb{S}^2$에서 지축 둘레로 도는 $(-x_2, x_1, 0)$은 두 극에서 지표가 $1$씩이고, 북극으로 몰려가는 $e_3 - x_3x$도 두 극에서 지표가 $1$씩입니다. 어느 쪽으로 세어도 $I(\mathbb{S}^2) = 2$입니다. $2 \ne 0$이므로 (4)에 의해 $\mathbb{S}^2$ 위의 모든 연속 접벡터장에 영점이 있습니다.
:::

:::example[동심 구면 두 개]
$M = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\text{이거나 } \lVert x \rVert = 2\}$이면 (3)과 (5)에 의해 $I(M) = 2 + 2 = 4$입니다. $\varepsilon$이 작을 때 $N_\varepsilon(M)$은 두꺼운 껍질 두 개입니다.
:::

:::counterexample[콤팩트가 아니면 합이 벡터장에 따라 달라진다]
$\mathbb{R}^2$에서 상수 벡터장 $(1, 0)$은 영점이 없어 지표의 합이 $0$이고, $v(x) = x$는 원점에서 지표가 $1$입니다. 영점이 유한 개라는 조건은 같은데 합이 다릅니다. 영점이 무한히 먼 곳으로 빠져나갈 수 있기 때문입니다.
:::

:::counterexample[경계에서 바깥쪽을 향하지 않으면 (6)은 성립하지 않는다]
닫힌 단위원판 $D$에서 $f(x) = x$는 경계에서 바깥쪽을 향하고 $\deg(f, D, 0) = 1$입니다. 상수 사상 $g(x) = e_1$은 원판의 왼쪽 가장자리에서 안쪽을 향합니다. $g$에는 영점이 없고 $\deg(g, D, 0) = 0$입니다.
:::

## 확인 질문

:::check[증명에서 $x - r(x)$를 더하지 않고 $v(r(x))$만 썼다면 어디가 막히는가?]
$v(r(x))$는 $v$의 영점 $p$ 위의 법벡터 방향 전체에서 영벡터입니다. 영점이 $N_\varepsilon(M)$의 경계까지 이어지므로 차수를 정할 수 없습니다. $x - r(x)$를 더하면 영점이 $M$ 위의 점으로 줄어듭니다.
:::

:::check[$M$에 방향을 줄 수 없어도 증명이 그대로 되는 까닭은 무엇인가?]
차수를 센 곳은 $M$이 아니라 $\mathbb{R}^N$의 부분집합 $N_\varepsilon(M)$입니다. 여기에는 늘 표준 방향이 있습니다. $M$에서 쓴 것은 $\det d_pv$뿐이고, 이것은 $T_pM$에서 자기 자신으로 가는 선형사상의 행렬식이라 방향이 필요 없습니다.
:::
