---
title: 부분다양체의 접속은 사영이다
title_en: "The Connection of a Submanifold"
aliases: ["부분다양체의 접속", "접속의 접성분", "유도 계량의 레비치비타 접속", "Levi-Civita connection of a submanifold", "tangential connection"]
kind: theorem
field: differential-geometry
msc: ["53B25", "53B20"]
level: undergrad
summary: "큰 리만 다양체에 든 작은 다양체에 계량을 제한하면, 작은 다양체의 레비치비타 접속은 큰 다양체에서 공변미분한 뒤 접공간으로 직교사영한 것이라는 사실을 증명한다. 유클리드 공간 안의 다양체에서는 보통의 미분을 사영하면 된다."
requires: [riemannian-metric, riemannian-metric-examples, connection-on-a-manifold, levi-civita-connection, covariant-derivative-along-a-map, smooth-manifold-in-rn, orthogonal-projection, derivative-of-a-map-between-manifolds, tangent-vector-field-on-a-manifold]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "6.11 The Christoffel Symbols, Theorem 6.14, p.42–43"
    checked: original
    note: "출처는 준리만 계량에서 제한한 계량이 퇴화하지 않는다고 가정하고, 접속의 공리와 두 성질을 확인하면 된다는 것과 맞춘 틀을 쓰는 계산을 적는다. (1)은 앞의 길을 따르고, 두 성질은 국소 매개화를 따른 공변미분으로 확인한다."
  - ref: chua-differential-geometry
    loc: "Riemannian connections 소절 (원고 3898–3915행)"
    checked: original
    note: "ℝⁿ에 든 다양체의 예로 사영한 접속을 정의하고, 비틀림이 없고 계량과 맞는다는 확인은 연습으로 남긴다. (3)이 이 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
리만 계량은 [[riemannian-metric|리만 계량]], 제한한 계량은 [[riemannian-metric-examples|리만 계량의 예]]의 (1)의 (ii), $\mathfrak{X}(W)$와 $\nabla_vY$는 [[connection-on-a-manifold|접속]], 레비치비타 접속은 [[levi-civita-connection|레비치비타 접속]], $\mathfrak{X}(f)$와 공변미분 $\nabla_iV$는 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 것이다. $N$, $m$, $n$은 자연수이고 $m$차원 [[smooth-manifold-in-rn|다양체]] $M$과 $n$차원 다양체 $\bar{M}$이 $M \subseteq \bar{M} \subseteq \mathbb{R}^N$을 만족한다. $\bar{g}$는 $\bar{M}$ 위의 리만 계량, $g = \bar{g}|_M$은 $M$으로 제한한 계량이고, $\bar{\nabla}$와 $\nabla$는 $\bar{g}$와 $g$의 레비치비타 접속이다.

**접성분.** $p \in M$이면 $T_pM \subseteq T_p\bar{M}$이다. $w \in T_p\bar{M}$의 내적 $\bar{g}_p$에 대한 $T_pM$으로의 [[orthogonal-projection|직교사영]]을 $w$의 **접성분**(tangential component)이라 하고 $w^\top$으로 쓴다. 곧 $w^\top \in T_pM$이고 모든 $z \in T_pM$에서 $\bar{g}_p(w - w^\top, z) = 0$이다.

$Q$가 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 것, 곧 어떤 자연수 $\ell$에 대한 $\mathbb{R}^\ell$의 열린집합이거나 점이 둘 이상인 구간이고 $f : Q \to M$이 매끄러우면, $f$는 $\bar{M}$으로 가는 매끄러운 사상이기도 하다. $f$를 따른 $M$의 벡터장은 $f$를 따른 $\bar{M}$의 벡터장이므로 $\nabla_iV$와 $\bar{\nabla}_iV$가 모두 정해진다.

다음이 성립한다.

1. (벡터장) $p \in M$이고 $W$가 $p$를 품는 $M$의 열린집합이며 $Y \in \mathfrak{X}(W)$라 하자.
   - (i) $p$를 품는 $\bar{M}$의 열린집합 $\bar{W}$와 $\bar{Y} \in \mathfrak{X}(\bar{W})$가 있어, $\bar{W} \cap M \subseteq W$이고 $\bar{W} \cap M$에서 $\bar{Y} = Y$이다.
   - (ii) (i)의 모든 $\bar{W}$, $\bar{Y}$와 모든 $v \in T_pM$에서
     $$
     \nabla_vY = \bigl(\bar{\nabla}_v\bar{Y}\bigr)^\top
     $$
     이다.
2. (사상을 따른 벡터장) $f : Q \to M$이 매끄럽고 $V$가 $f$를 따른 $M$의 벡터장이면, 모든 $q \in Q$에서 $(\nabla_iV)(q) = \bigl((\bar{\nabla}_iV)(q)\bigr)^\top$이다.
3. (유클리드 공간 안에서) $g$가 $\mathbb{R}^N$에서 온 유도 계량이라 하자. $p \in M$, $v \in T_pM$이고 $Y$가 (1)의 것이며 $f$와 $V$가 (2)의 것이면
   $$
   \begin{aligned}
   \nabla_vY &= \operatorname{proj}_{T_pM} d_pY(v), \\
   (\nabla_iV)(q) &= \operatorname{proj}_{T_{f(q)}M} \partial_iV(q)
   \end{aligned}
   $$
   이다. 여기서 $d_pY : T_pM \to \mathbb{R}^N$은 $Y : W \to \mathbb{R}^N$의 [[derivative-of-a-map-between-manifolds|미분]]이고 $\operatorname{proj}$는 표준내적에 대한 직교사영이다. 특히 $I$가 점이 둘 이상인 구간이고 $\gamma : I \to M$이 매끄러우면 $\nabla_t\gamma' = \operatorname{proj}_{T_{\gamma(t)}M}\gamma''(t)$이다.
:::

:::english
Let $M \subseteq \bar{M} \subseteq \mathbb{R}^N$ be manifolds of positive dimensions $m$ and $n$, $\bar{g}$ a Riemannian metric on $\bar{M}$ and $g = \bar{g}|_M$ its restriction to $M$, with Levi-Civita connections $\bar{\nabla}$ and $\nabla$.

**Tangential component.** For $p \in M$ we have $T_pM \subseteq T_p\bar{M}$. The **tangential component** $w^\top$ of $w \in T_p\bar{M}$ is its orthogonal projection to $T_pM$ for the inner product $\bar{g}_p$: $w^\top \in T_pM$ and $\bar{g}_p(w - w^\top, z) = 0$ for all $z \in T_pM$.

Let $Q$ be an open set of $\mathbb{R}^\ell$ for a positive integer $\ell$ or an interval with at least two points and $f : Q \to M$ smooth. Then $f$ is also a smooth map to $\bar{M}$, and a vector field of $M$ along $f$ is a vector field of $\bar{M}$ along $f$, so $\nabla_iV$ and $\bar{\nabla}_iV$ are both defined.

1. (Vector fields) Let $p \in M$, let $W$ be an open set of $M$ containing $p$, and $Y \in \mathfrak{X}(W)$.
   - (i) There are an open set $\bar{W}$ of $\bar{M}$ containing $p$ and $\bar{Y} \in \mathfrak{X}(\bar{W})$ with $\bar{W} \cap M \subseteq W$ and $\bar{Y} = Y$ on $\bar{W} \cap M$.
   - (ii) For all $\bar{W}$, $\bar{Y}$ as in (i) and all $v \in T_pM$, $\nabla_vY = (\bar{\nabla}_v\bar{Y})^\top$.
2. (Vector fields along a map) If $f : Q \to M$ is smooth and $V$ is a vector field of $M$ along $f$, then $(\nabla_iV)(q) = ((\bar{\nabla}_iV)(q))^\top$ for all $q \in Q$.
3. (Inside Euclidean space) Let $g$ be the metric induced from $\mathbb{R}^N$. For $p \in M$, $v \in T_pM$, $Y$ as in (1), and $f$, $V$ as in (2), $\nabla_vY = \operatorname{proj}_{T_pM} d_pY(v)$ and $(\nabla_iV)(q) = \operatorname{proj}_{T_{f(q)}M} \partial_iV(q)$. Here $d_pY : T_pM \to \mathbb{R}^N$ is the derivative of $Y : W \to \mathbb{R}^N$ and $\operatorname{proj}$ is the orthogonal projection for the standard inner product. In particular $\nabla_t\gamma' = \operatorname{proj}_{T_{\gamma(t)}M}\gamma''(t)$ for an interval $I$ with at least two points and smooth $\gamma : I \to M$.
:::

## 직관

곡면 위를 걷는 사람은 가속도 가운데 곡면을 따라가는 몫만 느끼고, 곡면을 벗어나는 쪽의 몫은 알지 못합니다. 그래서 곡면 안의 미분은 공간에서 그대로 미분한 뒤 접평면 밖의 성분을 버린 것이라고 생각할 수 있습니다. 이 정리는 그렇게 정한 미분이 계량만으로 정한 레비치비타 접속과 같다고 말합니다.

두 정의는 출발점이 다릅니다. 레비치비타 접속은 바깥 공간을 쓰지 않고 길이와 각만으로 정했습니다. 사영한 미분은 바깥 공간을 씁니다. 둘이 같다는 것은 유일성에서 나옵니다. 사영한 미분도 비틀림이 없고 계량과 맞기 때문입니다.

버린 성분도 쓸모가 있습니다. 그것은 작은 다양체가 큰 다양체 안에서 얼마나 휘어 있는지를 나타냅니다.

## 증명

:::idea
오른쪽 식으로 접속을 정하고 비틀림이 없고 $g$와 맞는다는 것을 확인한다. 확인은 $M$의 국소 매개화를 $\bar{M}$으로 가는 사상으로 보고 사상을 따른 공변미분의 성질을 쓰면 된다.
:::

:::hint
$\psi$가 $M$의 국소 매개화이면 $\bar{\nabla}_v\bar{Y}$는 $\psi$를 따른 벡터장 $Y \circ \psi$의 공변미분으로 나타난다. 그러면 $\bar{Y}$를 고르는 데 따르지 않는다.
:::

:::proof
"공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], "레비치비타 (n)"은 [[levi-civita-connection|레비치비타 접속]]의 번호이다.

**접성분은 매끄럽다.** $\psi : U \to \mathbb{R}^N$을 $M$의 국소 매개화, $c : Q \to U$를 매끄러운 사상이라 하고 $Z$를 $\psi \circ c$를 따른 $\bar{M}$의 벡터장이라 하자. $q$에서의 값이 $Z(q)^\top$인 사상을 $Z^\top$이라 하면
$$
\begin{aligned}
Z^\top &= \sum_{k=1}^{m}\sum_{l=1}^{m} (g^{kl} \circ c) \\
&\qquad \cdot \bar{g}(Z, \partial_l\psi \circ c)\,(\partial_k\psi \circ c)
\end{aligned}
$$
이다. 오른쪽은 $T_{\psi(c(q))}M$의 원소이고 $\partial_j\psi \circ c$와의 내적이 $\bar{g}(Z, \partial_j\psi \circ c)$이기 때문이다. $\bar{g}(Z, \partial_l\psi \circ c)$와 $g^{kl}$은 매끄러우므로(리만 계량의 (3)의 (iii), (2)의 (i)) $Z^\top$은 매끄럽고, $\psi \circ c$를 따른 $M$의 벡터장이다.

**(1)의 (i).** $Y : W \to \mathbb{R}^N$은 매끄러우므로 $p$를 품는 열린집합 $O \subseteq \mathbb{R}^N$과 $O \cap W$에서 $Y$와 같은 매끄러운 $H : O \to \mathbb{R}^N$이 있다. $O$를 줄여 $O \cap M \subseteq W$이게 하고 $\bar{W} = O \cap \bar{M}$이라 하자. $x \in \bar{W}$에서의 값이 $\operatorname{proj}_{T_x\bar{M}}H(x)$인 $\bar{Y}$는 $\bar{W}$ 위의 매끄러운 접벡터장이다([[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 (7)). $x \in \bar{W} \cap M$이면 $H(x) = Y(x) \in T_xM \subseteq T_x\bar{M}$이므로 $\bar{Y}(x) = Y(x)$이다.

**(1)의 (ii).** $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $\psi(U) \subseteq \bar{W} \cap M$이며 $\psi(u) = p$라 하자. $\psi$를 $\bar{M}$으로 가는 사상으로 보면 $\bar{Y} \circ \psi = Y \circ \psi$이므로, $v = \sum_i\xi_i\partial_i\psi(u)$일 때 공변미분 (1)의 (다)에 의해
$$
\bar{\nabla}_v\bar{Y} = \sum_{i=1}^{m} \xi_i\,\bar{\nabla}_i(Y \circ \psi)(u)
$$
이다. 따라서 $\bar{\nabla}_v\bar{Y}$는 (i)의 $\bar{W}$와 $\bar{Y}$를 고르는 데 따르지 않는다. $(\bar{\nabla}_v\bar{Y})^\top$을 $\nabla^*_vY$로 쓰고, $X, Y \in \mathfrak{X}(W)$에 대하여 $p \in W$에서의 값이 $\nabla^*_{X(p)}Y$인 사상을 $\nabla^*_XY$라 하자.

$\nabla^*$는 $M$ 위의 접속이다. $X_\psi$의 성분을 $\xi_i$라 하면 위의 식에 의해 $(\nabla^*_XY) \circ \psi = \sum_i\xi_i\bigl(\bar{\nabla}_i(Y \circ \psi)\bigr)^\top$이고, $c$를 $U$의 항등사상으로 둔 접성분의 식에 의해 이것은 매끄러우므로 $\nabla^*_XY \in \mathfrak{X}(W)$이다. 이 식은 $\xi$에 대하여 함수배까지 보존하고 $Y$에 대하여 더하기를 보존하며, 제한과 바꿀 수 있다. $h : W \to \mathbb{R}$가 매끄러우면 공변미분 (1)의 (가)에 의해
$$
\begin{aligned}
&\bigl(\bar{\nabla}_i((hY) \circ \psi)\bigr)^\top \\
&= \partial_i(h \circ \psi)\,(Y \circ \psi) \\
&\quad + (h \circ \psi)\bigl(\bar{\nabla}_i(Y \circ \psi)\bigr)^\top
\end{aligned}
$$
이다. $Y$의 값이 접벡터이므로 첫째 항의 접성분은 그 자신이다. $\sum_i\xi_i\partial_i(h \circ \psi) = (Xh) \circ \psi$이므로 접속의 (나)가 성립한다.

$\nabla^*$의 비틀림이 없다. $\bar{\nabla}$의 비틀림이 없으므로 공변미분 (4)에 의해
$$
\begin{aligned}
&(\nabla^*_{\partial_i^\psi}\partial_j^\psi) \circ \psi = (\bar{\nabla}_i\partial_j\psi)^\top \\
&\quad = (\bar{\nabla}_j\partial_i\psi)^\top = (\nabla^*_{\partial_j^\psi}\partial_i^\psi) \circ \psi
\end{aligned}
$$
이고, 크리스토펠 기호가 아래첨자에 대하여 대칭이므로 레비치비타 (1)의 (i)을 쓴다.

$\nabla^*$는 $g$와 맞는다. $Y, Z \in \mathfrak{X}(W)$이면 공변미분 (3)에 의해
$$
\begin{aligned}
&\partial_i\bigl(g(Y, Z) \circ \psi\bigr) \\
&= \bar{g}\bigl(\bar{\nabla}_i(Y \circ \psi), Z \circ \psi\bigr) \\
&\quad + \bar{g}\bigl(Y \circ \psi, \bar{\nabla}_i(Z \circ \psi)\bigr)
\end{aligned}
$$
이다. $Y$와 $Z$의 값이 접벡터이므로 공변미분을 그 접성분으로 바꾸어도 내적이 같다. $\xi_i$를 곱해 더하면 맞음 조건이다.

레비치비타 (2)의 유일성에 의해 $\nabla^* = \nabla$이다.

**(2).** $f : Q \to M$을 고정하고, $Q$의 조각 $Q'$과 $f|_{Q'}$을 따른 $M$의 벡터장 $V$에 $(\bar{\nabla}_iV)^\top$을 주는 규칙을 생각하자. $f$는 가까이에서 $\psi \circ c$ 꼴이므로 접성분의 식에 의해 이것은 $f|_{Q'}$을 따른 $M$의 벡터장이다. 공변미분 (1)의 (가)는 (1)의 증명에서와 같이 성립하고 (나)는 분명하다. $Y \in \mathfrak{X}(W)$이고 $f(Q') \subseteq W$이며 $q \in Q'$이면 $f(q)$에서 (1)의 (i)의 $\bar{W}$, $\bar{Y}$를 잡는다. $q$ 가까이에서 $Y \circ f = \bar{Y} \circ f$이므로
$$
\begin{aligned}
&\bigl(\bar{\nabla}_i(Y \circ f)(q)\bigr)^\top = \bigl(\bar{\nabla}_{\partial_if(q)}\bar{Y}\bigr)^\top \\
&\quad = \nabla_{\partial_if(q)}Y
\end{aligned}
$$
이고 (다)가 성립한다. 공변미분 (1)의 유일성에 의해 이 규칙은 $\nabla_i$이다.

**(3).** $\bar{M} = \mathbb{R}^N$에 유도 계량을 준다. 레비치비타 (6)의 (i)에 의해 $\bar{\nabla}$는 표준 접속이므로 $\bar{\nabla}_v\bar{Y} = D\bar{Y}(p)v$이고, 크리스토펠 기호가 모두 $0$이므로 공변미분 (2)에 의해 $\bar{\nabla}_iV = \partial_iV$이다. $\bar{Y}$는 $p$ 가까이에서 $Y$의 매끄러운 연장이므로 $D\bar{Y}(p)v = d_pY(v)$이다(다양체 사이의 사상의 미분의 (1)). (1)과 (2)에 넣는다.
:::

## 예시와 반례

:::example[구면 위의 접벡터장]
단위구면 $\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$에 유도 계량을 주고 $Y(x) = (-x_2, x_1, 0)$이라 합시다. $d_xY(v) = (-v_2, v_1, 0)$이므로 $d_xY(Y(x)) = (-x_1, -x_2, 0)$입니다. $T_x\mathbb{S}^2$은 $x$와 직교하는 벡터들이므로 (3)에 의해
$$
\begin{aligned}
&\nabla_{Y(x)}Y = (-x_1, -x_2, 0) \\
&\quad + (x_1^2 + x_2^2)x
\end{aligned}
$$
입니다. 적도에서는 $x_1^2 + x_2^2 = 1$이고 $x_3 = 0$이므로 $0$입니다. 적도를 일정한 속력으로 도는 사람은 곡면 안에서 가속도를 느끼지 않습니다. 적도도 극점도 아닌 곳에서는 $0$이 아닙니다.
:::

:::example[원기둥 위의 나선]
$M = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$에 유도 계량을 주고 $\gamma(t) = (\cos t, \sin t, ct)$라 합시다. $c$는 실수입니다. $\gamma''(t) = (-\cos t, -\sin t, 0)$은 $T_{\gamma(t)}M$의 모든 벡터와 직교하므로 $\nabla_t\gamma' = 0$입니다. 공간에서는 휘어 있지만 원기둥 안에서는 속도가 평행합니다.
:::

:::counterexample[사영하지 않으면 같지 않다]
위의 나선에서 $\bar{\nabla}_t\gamma' = \gamma'' \ne 0$입니다. 작은 다양체의 벡터장을 큰 다양체에서 공변미분한 것은 작은 다양체의 접벡터가 아닐 수 있습니다.
:::

:::counterexample[표준내적으로 사영하면 틀릴 수 있다]
$\bar{g}$가 유도 계량이 아니면 접성분은 $\bar{g}_p$에 대한 직교사영입니다. $\bar{M} = \mathbb{R}^2$에 $\bar{g}_p(v, w) = v_1w_1 + v_1w_2 + v_2w_1 + 2v_2w_2$를 주고 $M = \{te_1 : t \in \mathbb{R}\}$이라 합시다. $w = e_2$의 접성분은 $\bar{g}_p(e_2, e_1) = 1$이고 $\bar{g}_p(e_1, e_1) = 1$이므로 $e_1$입니다. 표준내적으로 사영한 것은 $0$입니다.
:::

## 확인 질문

:::check[$M$이 $\bar{M}$의 열린집합이면 이 정리는 무엇을 말하는가?]
$T_pM = T_p\bar{M}$이므로 접성분은 벡터 자신이고, $\nabla$는 $\bar{\nabla}$를 $M$으로 제한한 접속입니다. 레비치비타 접속의 (5)의 (i)과 같은 말입니다.
:::

:::check[$M \subseteq L \subseteq \mathbb{R}^N$이 다양체이고 모두 유도 계량을 가지면 $\mathbb{R}^N$에서 바로 사영한 것과 $L$을 거쳐 두 번 사영한 것이 같은가?]
같습니다. 둘 다 $M$의 레비치비타 접속을 주기 때문입니다. 직접 보아도, $T_pM \subseteq T_pL$이므로 $T_pL$로 사영한 다음 $T_pM$으로 사영한 것은 $T_pM$으로 바로 사영한 것과 같습니다.
:::
