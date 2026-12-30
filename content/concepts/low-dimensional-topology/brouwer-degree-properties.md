---
title: 브라우어 차수의 성질과 연속함수
title_en: "Properties of the Brouwer Degree and Continuous Maps"
aliases: ["연속함수의 브라우어 차수", "차수의 곱셈성", "degree is multiplicative", "Brouwer degree of a continuous map"]
kind: theorem
field: low-dimensional-topology
msc: ["55M25", "57R35"]
level: undergrad
summary: "브라우어 차수는 합성에서 곱해지고, 미분동형에서는 방향을 지키면 1, 뒤집으면 −1 이며, 전사가 아니면 0 이다. 구면으로 가는 연속함수에는 가까운 매끄러운 사상의 차수를 주어 호모토피로 바뀌지 않는 정수를 얻는다. 모든 정수가 구면에서 자기 자신으로 가는 사상의 차수가 된다는 것을 식으로 보인다."
requires: [oriented-manifold, brouwer-degree, smooth-map-on-a-subset, compact-space, connected-space, continuous-map, homotopy-of-maps, unit-sphere-in-rn, boundary-orientation, smooth-homotopy, sard-theorem-for-manifolds, preimage-of-a-regular-value, injective-iff-surjective-equal-dimension, orientation-of-a-vector-space, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, continuous-image-of-compact, smooth-manifold-examples, sphere-is-simply-connected, homotopy-is-an-equivalence-relation, smooth-approximation-on-compact-sets, power-of-a-complex-number, roots-of-unity, sum-over-a-finite-set]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.5, p. 218–219"
    checked: original
    note: "출처는 전사가 아니면 0, 미분동형이면 1 이나 −1, 합성에서 곱해진다는 것, 호모토픽이면 같다는 것, 연결이 아니면 성분의 차수를 더한다는 것을 차례로 적는다. 연속함수의 차수는 처음부터 호모토피로 매끄럽게 만들어 정한다. 모든 정수가 차수라는 것은 원에서 거듭제곱과 켤레를 쓰고, 차원을 하나씩 올리며 사상을 늘려 증명한다. (7)은 차원을 올리는 귀납 대신 앞의 두 좌표에서만 거듭제곱을 하는 식을 모든 차원에서 한 번에 쓴다. 출처는 과녁이 구면이고 정의역이 다른 다양체인 경우도 다룬다. 예시 '켤레와 거듭제곱'은 출처가 원에서 쓰는 두 사상과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
방향이 있는 다양체, 방향을 지키거나 뒤집는 미분동형은 [[oriented-manifold|방향이 있는 다양체]], 브라우어 차수 $\deg$는 [[brouwer-degree|브라우어 차수]]의 것이고, 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. 콤팩트는 [[compact-space|콤팩트 공간]], 연결은 [[connected-space|연결공간]], 연속은 [[continuous-map|위상공간 사이의 연속함수]], 호모토픽과 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $m$은 $0$ 이상인 정수이고, $M$은 방향이 있는 콤팩트 $m$차원 다양체, $P$는 공집합이 아닌 방향이 있는 연결 $m$차원 다양체이며, $f : M \to P$는 매끄럽다. $M$은 연결이 아니어도 되고 공집합이어도 된다. [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^m$에는 [[boundary-orientation|경계의 방향]]의 (5)의 표준 방향을 준다. 다음이 성립한다.

1. (합성은 곱) $P$가 콤팩트이고 $Q$가 공집합이 아닌 방향이 있는 연결 $m$차원 다양체이며 $g : P \to Q$가 매끄러우면 $\deg(g \circ f) = \deg g \cdot \deg f$이다.
2. (미분동형)
   - (i) $f$가 매끄러운 미분동형이면 $f$는 방향을 지키거나 뒤집는다. 지키면 $\deg f = 1$이고 뒤집으면 $\deg f = -1$이다.
   - (ii) $M'$이 방향이 있는 다양체이고 $h : M' \to M$이 매끄러운 미분동형이라 하자. $h$가 방향을 지키면 $\deg(f \circ h) = \deg f$이고, 방향을 뒤집으면 $\deg(f \circ h) = -\deg f$이다.
3. (방향을 바꿀 때) $M$과 $P$ 가운데 하나의 방향만 반대 방향으로 바꾸면 $\deg f$의 부호가 바뀐다. 둘 다 바꾸면 $\deg f$는 그대로이다.
4. (차수가 $0$인 경우) $f$가 전사가 아니면 $\deg f = 0$이다. 특히 $P$가 콤팩트가 아니면 $\deg f = 0$이다. $m \ge 1$이고 $f$가 상수 사상이면 $\deg f = 0$이다.
5. (나누어 세기) $r$가 자연수이고 $M_1, \dots, M_r$가 서로 만나지 않고 $M$에서 열린집합이며 $M = M_1 \cup \cdots \cup M_r$라 하자. $M_i$에 $M$의 방향을 제한한 방향을 주면
   $$
   \begin{aligned}
   \deg f = {}&\deg(f|_{M_1}) + \cdots \\
   &+ \deg(f|_{M_r})
   \end{aligned}
   $$
   이다.

아래에서는 $m \ge 1$이다.

6. (구면으로 가는 연속함수) $f : M \to \mathbb{S}^m$이 연속이면 $f$와 호모토픽인 매끄러운 $g : M \to \mathbb{S}^m$이 있고, $\deg g$는 그런 $g$를 고르는 데 따르지 않는다. 이 정수를 연속함수 $f$의 **브라우어 차수** $\deg f$로 정한다. $f$가 매끄러우면 앞의 $\deg f$와 같다. $f, g : M \to \mathbb{S}^m$이 연속이라 하자.
   - (i) $f$가 $g$와 호모토픽이면 $\deg f = \deg g$이다.
   - (ii) 모든 $x \in M$에서 $g(x) \ne -f(x)$이면 $\deg f = \deg g$이다.
   - (iii) $k : \mathbb{S}^m \to \mathbb{S}^m$이 연속이면 $\deg(k \circ f) = \deg k \cdot \deg f$이다.
   - (iv) $f$가 영호모토픽이면 $\deg f = 0$이다. 특히 $f$가 전사가 아니면 $\deg f = 0$이다.
   - (v) $W$가 어떤 $\mathbb{R}^N$ 안의 경계가 있는 콤팩트 $m + 1$차원 다양체로 방향이 있고 $F : W \to \mathbb{S}^m$이 연속이면 $\deg(F|_{\operatorname{bdry} W}) = 0$이다.
7. (모든 정수가 차수이다) 정수 $k$마다 브라우어 차수가 $k$인 매끄러운 사상 $\mathbb{S}^m \to \mathbb{S}^m$이 있다. $k \ge 1$이면 다음 $f_k$가 그런 사상이다. $x \in \mathbb{S}^m$에 대하여 $z = x_1 + x_2i$로 쓰고
   $$
   \begin{aligned}
   &\varphi_k(x) = (\operatorname{Re} z^k,\ \operatorname{Im} z^k, \\
   &\qquad x_3, \dots, x_{m+1}), \\
   &f_k(x) = \lVert \varphi_k(x) \rVert^{-1}\varphi_k(x)
   \end{aligned}
   $$
   로 정한다. $m = 1$이면 $f_k$는 절댓값이 $1$인 복소수 $z$를 $z^k$로 보내는 사상이다. $r(x) = (x_1, -x_2, x_3, \dots, x_{m+1})$로 정한 $r : \mathbb{S}^m \to \mathbb{S}^m$의 차수는 $-1$이고, $r \circ f_k$의 차수는 $-k$이다.
:::

:::english
Let $m \ge 0$, let $M$ be a compact oriented $m$-manifold, $P$ a nonempty connected oriented $m$-manifold, and $f : M \to P$ smooth. Spheres carry the standard orientation.

1. If $P$ is compact, $Q$ is a nonempty connected oriented $m$-manifold and $g : P \to Q$ is smooth, then $\deg(g \circ f) = \deg g \cdot \deg f$.
2. (i) A diffeomorphism $f$ preserves or reverses orientation, and $\deg f$ is $1$ or $-1$ accordingly. (ii) If $h : M' \to M$ is a diffeomorphism of oriented manifolds, then $\deg(f \circ h)$ is $\deg f$ if $h$ preserves orientation and $-\deg f$ if $h$ reverses it.
3. Reversing the orientation of exactly one of $M$, $P$ changes the sign of $\deg f$. Reversing both leaves it unchanged.
4. If $f$ is not surjective, then $\deg f = 0$. This holds in particular if $P$ is not compact, and if $m \ge 1$ and $f$ is constant.
5. If $M$ is the union of pairwise disjoint open subsets $M_1, \dots, M_r$, then $\deg f$ is the sum of the $\deg(f|_{M_i})$.

Now let $m \ge 1$.

6. Every continuous $f : M \to \mathbb{S}^m$ is homotopic to a smooth $g$, and $\deg g$ does not depend on $g$. This defines $\deg f$. (i) Homotopic maps have equal degree. (ii) If $g(x) \ne -f(x)$ for all $x$, then $\deg f = \deg g$. (iii) $\deg(k \circ f) = \deg k \cdot \deg f$ for continuous $k : \mathbb{S}^m \to \mathbb{S}^m$. (iv) Null-homotopic maps, in particular maps that are not surjective, have degree $0$. (v) If $W$ is a compact oriented $(m+1)$-manifold with boundary and $F : W \to \mathbb{S}^m$ is continuous, then $\deg(F|_{\operatorname{bdry} W}) = 0$.
7. Every integer is the degree of some smooth map $\mathbb{S}^m \to \mathbb{S}^m$. For $k \ge 1$ the displayed map $f_k$ has degree $k$, the reflection $r$ has degree $-1$, and $r \circ f_k$ has degree $-k$.
:::

## 직관

차수는 정의역이 과녁을 몇 겹으로 덮는지를 방향까지 따져 센 수입니다. 이렇게 읽으면 앞의 성질들은 당연해 보입니다. $f$가 $P$를 세 겹 덮고 $g$가 $Q$를 두 겹 덮으면 $g \circ f$는 $Q$를 여섯 겹 덮습니다. 덮지 않은 점이 하나라도 있으면 그 점에서 센 수가 $0$이므로 차수도 $0$입니다. 거울에 비추면 앞으로 가던 겹이 모두 뒤로 가는 겹이 됩니다.

연속함수에서는 역상의 점을 셀 수 없습니다. 정칙값이라는 말이 없고 한 점의 역상이 무한집합일 수도 있습니다. 그래서 함수를 조금 고쳐 매끄럽게 만든 다음에 셉니다. 고치는 방법이 여러 가지여도 고친 것끼리는 서로 호모토픽이므로 같은 수가 나옵니다. 이 방법은 과녁이 구면일 때 특히 쉽습니다. 매끄러운 근사의 값을 노름으로 나누면 구면으로 돌아오기 때문입니다.

(7)의 사상은 지구를 지축 둘레로 감는 것과 비슷합니다. $m = 2$이면 $x_1$, $x_2$가 가로 방향이고 $x_3$이 높이입니다. 경도에 $k$를 곱하면 구면이 지축 둘레로 $k$겹 감깁니다. 북극과 남극은 제자리에 있습니다. 식을 $\operatorname{Re} z^k$, $\operatorname{Im} z^k$로 쓰는 것은 극에서도 매끄럽게 하기 위해서입니다.

차수가 같은 두 사상이 언제 호모토픽인지는 다른 문제이고, 여기서는 다루지 않습니다.

## 증명

:::idea
(1)–(5)는 알맞은 정칙값 하나를 잡아 역상의 점을 묶어 세면 된다. (6)은 [[smooth-homotopy|매끄러운 호모토피]]의 (4)와 (5)로 매끄러운 사상의 경우에 돌린다. (7)은 점 $e_1$의 역상이 $1$의 $k$제곱근 $k$개라는 것과 그 점마다 부호가 $1$이라는 것을 계산한다.
:::

:::hint
$z$가 $g$와 $g \circ f$ 모두의 정칙값이면, $g^{-1}(z)$의 점은 $f$의 정칙값인가?
:::

:::hint
(7)에서 $f_k(x) = e_1$이면 $\varphi_k(x)$는 $e_1$의 양수배이다. $x_3, \dots, x_{m+1}$과 $|z|$는 무엇이어야 하는가?
:::

:::proof
**(1).** [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (5)에 의해 $g$와 $g \circ f$ 모두의 정칙값 $z \in Q$가 있다. $P$가 콤팩트이므로 $g^{-1}(z)$는 유한집합이다([[preimage-of-a-regular-value|정칙값의 역상]]의 (2)). $y \in g^{-1}(z)$이고 $f(x) = y$이면 $d_x(g \circ f) = d_yg \circ d_xf$는 전사이고 $d_yg$는 차원이 같은 공간 사이의 전사, 곧 동형사상이므로([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]) $d_xf$도 전사이고 동형사상이다. 따라서 $g^{-1}(z)$의 모든 점은 $f$의 정칙값이고, [[orientation-of-a-vector-space|벡터공간의 방향]]의 (5)의 (ii)에 의해 $\operatorname{sgn} d_x(g \circ f) = \operatorname{sgn} d_yg \cdot \operatorname{sgn} d_xf$이다. $(g \circ f)^{-1}(z)$는 서로 만나지 않는 $f^{-1}(y)$ ($y \in g^{-1}(z)$)들의 합집합이므로
$$
\begin{aligned}
&\deg(g \circ f) \\
&= \sum_{y \in g^{-1}(z)} \operatorname{sgn} d_yg \sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf \\
&= \sum_{y \in g^{-1}(z)} \operatorname{sgn} d_yg \cdot \deg f \\
&= \deg g \cdot \deg f
\end{aligned}
$$
이다.

**(2).** (i) $M$은 $P$와 위상동형이므로 연결이고, 방향이 있는 다양체의 (8)의 (ii)에 의해 $f$는 방향을 지키거나 뒤집는다. $P$의 모든 점은 정칙값이고 역상은 한 점이다. (ii) $M'$은 $M$과 위상동형이므로 콤팩트이고 $m$차원 다양체이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (4). $M' = \emptyset$이면 $M = \emptyset$이고 양쪽이 $0$이다). $f$의 정칙값 $y$는 $f \circ h$의 정칙값이고([[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (7)), $h$는 $(f \circ h)^{-1}(y)$에서 $f^{-1}(y)$로의 전단사를 주며, $\operatorname{sgn} d_x(f \circ h) = \operatorname{sgn} d_{h(x)}f \cdot \operatorname{sgn} d_xh$이다. 마지막 인수는 방향을 지키면 늘 $1$, 뒤집으면 늘 $-1$이다.

**(3).** 정칙값 $y$를 하나 잡으면, 방향 하나를 바꿀 때 모든 $\operatorname{sgn} d_xf$의 부호가 바뀐다(벡터공간의 방향의 (5)의 (iv)).

**(4).** $y \in P - f(M)$이면 $y$는 $f$의 정칙값이고 역상이 공집합이므로 합은 $0$이다. $f(M)$은 콤팩트이므로([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)) $P$가 콤팩트가 아니면 $f$는 전사가 아니다. $m \ge 1$이면 공집합이 아닌 $m$차원 다양체 $P$는 두 점 이상을 가지므로 상수 사상은 전사가 아니다.

**(5).** $M_i$의 여집합은 나머지 $M_j$들의 합집합이므로 $M_i$는 $M$에서 닫혀 있고 콤팩트이다. 정칙값은 조밀하다의 (5)에 의해 $f, f|_{M_1}, \dots, f|_{M_r}$ 모두의 정칙값 $y$가 있다. $f^{-1}(y)$는 서로 만나지 않는 $(f|_{M_i})^{-1}(y)$들의 합집합이고, $x \in M_i$에서 $d_x(f|_{M_i}) = d_xf$이므로 부호의 합을 나누어 더하면 된다.

**(6).** $\mathbb{S}^m$은 콤팩트 연결 $m$차원 다양체이므로([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1), [[sphere-is-simply-connected|구면의 단일연결]]의 (1)) 매끄러운 사상 $M \to \mathbb{S}^m$의 브라우어 차수가 정해진다. $M$이 콤팩트이므로 매끄러운 호모토피의 (4)의 (iii)에 의해 $f$와 호모토픽인 매끄러운 $g : M \to \mathbb{S}^m$이 있다. $g'$도 그런 사상이면 $g$는 $g'$과 호모토픽이고([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)), 브라우어 차수의 (5)에 의해 $\deg g = \deg g'$이다. $f$가 매끄러우면 $g = f$로 잡을 수 있다.

(i) $f$와 호모토픽인 매끄러운 사상은 $g$와도 호모토픽이다. (ii) 이때 $f$는 $g$와 호모토픽이다(단위구면의 (3)). (iii) $f$, $k$와 호모토픽인 매끄러운 $f'$, $k'$을 잡으면 $k \circ f$는 매끄러운 $k' \circ f'$과 호모토픽이므로(호모토피는 동치관계이다의 (6)) (1)을 쓰면 된다. (iv) 상수함수는 매끄러우므로 앞의 주장은 (i)과 (4)이고, 전사가 아닌 $f$는 영호모토픽이다(단위구면의 (4)).

(v) $B = \operatorname{bdry} W$라 하자. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해 모든 $x \in W$에서 $\lVert G(x) - F(x) \rVert < 1$인 매끄러운 $G : W \to \mathbb{R}^{m+1}$이 있다. $G$는 영벡터를 값으로 갖지 않는다. 노름으로 나누는 함수를 $\rho$라 하면 $\rho \circ G : W \to \mathbb{S}^m$은 매끄럽고, 브라우어 차수의 (6)에 의해 $\deg(\rho \circ G|_B) = 0$이다. 매끄러운 호모토피의 (4)의 (iii)에 의해 $\rho \circ G|_B$는 $F|_B$와 호모토픽이므로 $\deg(F|_B) = 0$이다.

**(7).** $k = 0$이면 상수 사상을 쓴다((4)). $k \ge 1$이라 하자. $\varphi_k(x) = 0$이면 $z^k = 0$이므로 $z = 0$이고 나머지 좌표도 $0$이어서 $\lVert x \rVert = 1$에 어긋난다. $\varphi_k$의 성분은 좌표의 다항식이므로 $\varphi_k$는 매끄럽고, $f_k = \rho \circ \varphi_k$도 매끄럽다. $m = 1$이면 $|z^k| = 1$이므로 $f_k = \varphi_k$이다.

*$e_1$의 역상.* $f_k(x) = e_1$이면 $\varphi_k(x) = ce_1$인 $c > 0$이 있다. 그러면 $x_3 = \cdots = x_{m+1} = 0$이고 $|z| = 1$이며 $z^k = c$이다. $|z^k| = 1$이므로([[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)) $c = 1$이고 $z^k = 1$이다. 거꾸로 $z^k = 1$이면 $x = (x_1, x_2, 0, \dots, 0)$은 $e_1$로 간다. 그런 $z$는 정확히 $k$개이다([[roots-of-unity|1 의 거듭제곱근]]의 (1)).

*부호.* 그런 $x$에서 $u = (-x_2, x_1, 0, \dots, 0)$으로 두면 $(u, e_3, \dots, e_{m+1})$은 $T_x\mathbb{S}^m$의 기저이고
$$
\begin{aligned}
&\det[x \; u \; e_3 \; \cdots \; e_{m+1}] \\
&\quad = x_1^2 + x_2^2 = 1
\end{aligned}
$$
이므로 양의 기저이다. $x = e_1$로 두면 $(e_2, \dots, e_{m+1})$이 $T_{e_1}\mathbb{S}^m$의 양의 기저이다. $z(\cos\theta + i\sin\theta)$를 앞의 두 좌표로 하고 나머지 좌표가 $0$인 곡선은 $\theta = 0$에서 $x$를 지나고 속도가 $u$이며, $f_k$에 의한 상은 $z^k = 1$이므로 $(\cos k\theta, \sin k\theta, 0, \dots, 0)$이다. 따라서 $d_xf_k(u) = ke_2$이다. $j \ge 3$이면 $D\varphi_k(x)e_j = e_j$이고, $\varphi_k(x) = e_1$에서 $\rho$의 전미분은 $e_1$과 직교하는 벡터를 그대로 두므로 $d_xf_k(e_j) = e_j$이다. 양의 기저가 $(ke_2, e_3, \dots, e_{m+1})$로 가고 $k > 0$이므로 이것은 양의 기저이다(벡터공간의 방향의 (2)의 (ii)). 따라서 $e_1$은 $f_k$의 정칙값이고 $k$개의 점의 부호는 모두 $1$이며 $\deg f_k = k$이다.

*음의 정수.* $r$는 $r \circ r$가 항등사상인 매끄러운 미분동형이고, $d_{e_1}r$는 $T_{e_1}\mathbb{S}^m$의 양의 기저 $(e_2, e_3, \dots, e_{m+1})$을 $(-e_2, e_3, \dots, e_{m+1})$로 보낸다. 따라서 $\operatorname{sgn} d_{e_1}r = -1$이고, (2)의 (i)에 의해 $\deg r = -1$이다. (1)에 의해 $\deg(r \circ f_k) = -k$이다.
:::

## 예시와 반례

:::example[켤레와 거듭제곱]
$m = 1$이면 $r$는 켤레 $\overline{z}$입니다. 원 위에서 $\overline{z} = z^{-1}$이므로 $r \circ f_k$는 $z$를 $z^{-k}$로 보내는 사상입니다. 그래서 $k$가 어떤 정수이든 $z$를 $z^k$로 보내는 사상 $\mathbb{S}^1 \to \mathbb{S}^1$의 브라우어 차수는 $k$입니다. $f_2$와 $r \circ f_2$는 법 2 차수가 모두 $0$이지만 브라우어 차수가 $2$와 $-2$이므로 호모토픽이 아닙니다.
:::

:::counterexample[전사이지만 차수가 $0$인 사상]
각이 $\theta$인 점을 각이 $\pi\sin\theta$인 점으로 보내는 $f : \mathbb{S}^1 \to \mathbb{S}^1$을 봅시다. $\pi\sin\theta$는 $-\pi$부터 $\pi$까지의 모든 값을 가지므로 $f$는 전사입니다. 각 $t\pi\sin\theta$ ($0 \le t \le 1$)를 쓰면 상수 사상에서 $f$로 가는 매끄러운 호모토피가 되므로 $\deg f = 0$입니다. (4)의 거꾸로는 성립하지 않습니다. 원 위를 앞으로 갔다가 같은 만큼 뒤로 돌아온 것입니다.
:::

:::counterexample[$m = 0$이면 상수 사상의 차수가 $0$이 아닐 수 있다]
$M$과 $P$가 한 점이고 두 방향이 모두 $1$이면, 하나뿐인 사상 $M \to P$는 상수 사상이지만 차수가 $1$입니다. (4)에서 상수 사상에 대한 주장에 $m \ge 1$이 붙은 까닭입니다.
:::

## 확인 질문

:::check[$f : M \to M$의 차수는 $M$의 방향을 어떻게 고르는지에 따라 달라지는가?]
$M$이 공집합이 아니고 연결이며 정의역과 과녁에 같은 방향을 준다면 달라지지 않습니다. 연결인 $M$의 방향은 둘뿐이고, 방향을 바꾸면 정의역과 과녁의 방향이 함께 바뀌므로 (3)에 의해 차수는 그대로입니다. 그래서 구면에서 자기 자신으로 가는 사상의 차수를 말할 때는 어느 방향을 골랐는지 밝히지 않아도 됩니다.
:::

:::check[차수가 $1$인 사상은 미분동형인가?]
아닙니다. 각이 $\theta$인 점을 각이 $\theta + 2\sin\theta$인 점으로 보내는 사상은 항등사상과 호모토픽이므로 차수가 $1$이지만, 각 $\pi$로 가는 점이 세 개라서 단사가 아닙니다. (2)의 (i)은 미분동형의 차수가 $1$이나 $-1$이라는 말이고 거꾸로는 성립하지 않습니다.
:::
