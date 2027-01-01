---
title: 평행 운반
title_en: "Parallel Transport"
aliases: ["곡선을 따른 평행이동", "평행한 벡터장", "평행한 정규직교 틀", "parallel transport", "parallel translation along a curve", "parallel vector field", "parallel orthonormal frame"]
kind: theorem
field: differential-geometry
msc: ["53B20", "53C05"]
level: undergrad
summary: "곡선을 따라 공변미분이 0인 벡터장을 평행하다고 한다. 처음 벡터를 정하면 평행한 벡터장이 곡선 전체에서 정확히 하나 있고, 이것으로 정한 접공간 사이의 사상이 선형이며 내적과 방향을 지킨다는 것을 증명한다. 평행한 정규직교 틀로 공변미분을 성분마다의 미분으로 바꾼다."
requires: [smooth-manifold-in-rn, riemannian-metric, levi-civita-connection, covariant-derivative-along-a-map, isomorphism, orthonormal-basis, isometry-of-riemannian-manifolds, oriented-manifold, derivative-and-monotonicity, linear-system-existence-and-uniqueness, connected-subsets-of-reals, gram-schmidt-process, orientation-of-a-vector-space]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Geodesics and parallel transport 소절 (원고 3729–3768행); Riemannian connections 소절 (원고 3807–3818행)"
    checked: original
    note: "출처는 접속이 있는 다양체에서 평행한 벡터장이 하나씩 있다는 것을 선형 미분방정식과 곡선의 상이 콤팩트라는 것으로 증명하고 평행 운반 사상을 P로 쓴다. 평행한 두 벡터장의 내적이 상수이고 평행 운반이 등거리라는 것은 계량과 맞는 접속의 따름정리로 적는다. 이 항목은 레비치비타 접속만 다루고, 구간 전체로 늘리는 것을 구간의 연결성으로 증명한다."
  - ref: bishop-riemannian-geometry
    loc: "3.5 Parallel Translation, Theorem 3.1, p.11; 3.8 The Induced Connection on a Curve, p.12; Remark 3.22, p.22; 4.1 Metric Connections, p.23"
    checked: original
    note: "정리 3.1이 닫힌구간의 곡선에서 존재, 유일성, 선형성을 준다. 평행한 기저의 성분을 미분해 공변미분을 얻는 (3)의 식은 출처에서 곡선을 따른 공변미분의 정의이다. 출처는 평행 운반이 내적을 지키는 것을 계량과 맞는 접속의 정의로 삼는다. Remark 3.22 는 평행 운반이 매개화에 무관하다고 적고, (4)의 (i)이 이에 해당한다."
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절 (원고 515–527행)"
    checked: original
    note: "벡터 다발의 접속에서 공변미분이 0 인 들어올림이 처음 값마다 하나뿐이라는 것을 선형인 일계 미분방정식이라는 것에서 얻고, 그것으로 평행 운반을 정의한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]], $\nabla$는 그 [[levi-civita-connection|레비치비타 접속]]이다. 곡선을 따른 벡터장의 집합 $\mathfrak{X}(\gamma)$, 공변미분 $\nabla_tV$, 조각마다 매끄러운 곡선과 그 곡선을 따른 조각마다 매끄러운 벡터장은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 것이다. $I$는 점이 둘 이상인 구간이고 $\gamma : I \to M$은 매끄럽다.

**평행한 벡터장.** $V \in \mathfrak{X}(\gamma)$가 모든 $t \in I$에서 $\nabla_tV(t) = 0$이면 $V$가 $\gamma$를 따라 **평행하다**(parallel)고 한다. $\gamma$가 조각마다 매끄러우면, 조각마다 매끄러운 벡터장 $V$가 $\gamma$와 $V$가 매끄러운 작은 구간마다 평행할 때 평행하다고 한다.

**평행 운반.** 아래 (1)에 의해 $t_0, t_1 \in I$와 $v \in T_{\gamma(t_0)}M$에 대하여 $V(t_0) = v$인 평행한 $V$가 정확히 하나 있다. $\Pi^\gamma_{t_0, t_1}(v) = V(t_1)$로 정한 함수
$$
\Pi^\gamma_{t_0, t_1} : T_{\gamma(t_0)}M \to T_{\gamma(t_1)}M
$$
을 $\gamma$를 따른 $t_0$에서 $t_1$까지의 **평행 운반**(parallel transport)이라 한다.

다음이 성립한다.

1. (있고 하나뿐이다) $t_0 \in I$이고 $v \in T_{\gamma(t_0)}M$이면, $V(t_0) = v$이고 $\gamma$를 따라 평행한 $V \in \mathfrak{X}(\gamma)$가 정확히 하나 있다.
2. (내적을 지키는 동형사상) $V, W \in \mathfrak{X}(\gamma)$가 평행하면 $g(V, W)$는 상수함수이다. $t_0, t_1, t_2 \in I$에 대하여 $\Pi^\gamma_{t_0, t_1}$은 [[isomorphism|동형사상]]이고, $v, w \in T_{\gamma(t_0)}M$에서
   $$
   \begin{aligned}
   &g_{\gamma(t_1)}\bigl(\Pi^\gamma_{t_0, t_1}v, \Pi^\gamma_{t_0, t_1}w\bigr) \\
   &\quad = g_{\gamma(t_0)}(v, w)
   \end{aligned}
   $$
   이다. $\Pi^\gamma_{t_0, t_0}$은 항등사상, $\Pi^\gamma_{t_1, t_2} \circ \Pi^\gamma_{t_0, t_1} = \Pi^\gamma_{t_0, t_2}$이고, 따라서 $\Pi^\gamma_{t_1, t_0}$은 $\Pi^\gamma_{t_0, t_1}$의 역함수이다.
3. (평행한 정규직교 틀) $t_0 \in I$이고 $b_1, \dots, b_m$이 내적 $g_{\gamma(t_0)}$에 대한 $T_{\gamma(t_0)}M$의 [[orthonormal-basis|정규직교 기저]]라 하자. $E_i(t_0) = b_i$인 평행한 $E_1, \dots, E_m \in \mathfrak{X}(\gamma)$에 대하여 다음이 성립한다.
   - (i) 모든 $t \in I$에서 $E_1(t), \dots, E_m(t)$는 $T_{\gamma(t)}M$의 정규직교 기저이다. 이것을 $\gamma$를 따른 **평행한 정규직교 틀**이라 한다.
   - (ii) $V \in \mathfrak{X}(\gamma)$이고 $v_i = g(V, E_i)$이면 $v_i$는 매끄럽고
     $$
     \begin{aligned}
     V &= \sum_{i=1}^{m} v_iE_i, \\
     \nabla_tV &= \sum_{i=1}^{m} v_i'E_i
     \end{aligned}
     $$
     이다. $V$가 평행한 것은 정확히 모든 $v_i$가 상수함수일 때이다. 거꾸로 매끄러운 $v_1, \dots, v_m : I \to \mathbb{R}$는 $\sum_iv_iE_i \in \mathfrak{X}(\gamma)$를 정한다.
4. (변수 바꾸기와 꺾인 곡선)
   - (i) $J$가 점이 둘 이상인 구간이고 $h : J \to I$가 매끄러우면, $s_0, s_1 \in J$에서 $\Pi^{\gamma \circ h}_{s_0, s_1} = \Pi^\gamma_{h(s_0), h(s_1)}$이다. $V$가 $\gamma$를 따라 평행하면 $V \circ h$는 $\gamma \circ h$를 따라 평행하다.
   - (ii) $\gamma : [a, b] \to M$이 조각마다 매끄러운 곡선이고 $t_0 \in [a, b]$이며 $v \in T_{\gamma(t_0)}M$이면, $V(t_0) = v$이고 $\gamma$를 따라 평행한 조각마다 매끄러운 벡터장 $V$가 정확히 하나 있다. 따라서 $\Pi^\gamma_{t_0, t_1}$을 같은 식으로 정할 수 있고, (2)가 이 경우에도 성립한다. 공변미분을 작은 구간마다 생각하고 (3)의 (ii)에서 매끄럽다는 말을 조각마다 매끄럽다는 말로 바꾸면 (3)도 성립한다.
5. (국소 등거리사상) $(M', g')$도 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이면 $t_0, t_1 \in I$에서
   $$
   d_{\gamma(t_1)}F \circ \Pi^\gamma_{t_0, t_1} = \Pi^{F \circ \gamma}_{t_0, t_1} \circ d_{\gamma(t_0)}F
   $$
   이다.
6. (방향) $M$에 [[oriented-manifold|방향]]이 있으면, $\gamma$가 매끄럽거나 조각마다 매끄러울 때 $\Pi^\gamma_{t_0, t_1}$은 접공간의 방향을 지킨다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$ with a Riemannian metric $g$ and its Levi-Civita connection $\nabla$. Let $I$ be an interval with at least two points and $\gamma : I \to M$ smooth.

**Parallel vector field.** $V \in \mathfrak{X}(\gamma)$ is **parallel** along $\gamma$ if $\nabla_tV(t) = 0$ for all $t \in I$. If $\gamma$ is piecewise smooth, a piecewise smooth vector field $V$ along $\gamma$ is parallel if it is parallel on each of the subintervals on which $\gamma$ and $V$ are smooth.

**Parallel transport.** By (1), for $t_0, t_1 \in I$ and $v \in T_{\gamma(t_0)}M$ there is exactly one parallel $V$ with $V(t_0) = v$. The map $\Pi^\gamma_{t_0, t_1} : T_{\gamma(t_0)}M \to T_{\gamma(t_1)}M$ with $\Pi^\gamma_{t_0, t_1}(v) = V(t_1)$ is **parallel transport** along $\gamma$ from $t_0$ to $t_1$.

1. (Existence and uniqueness) For $t_0 \in I$ and $v \in T_{\gamma(t_0)}M$ there is exactly one $V \in \mathfrak{X}(\gamma)$ that is parallel along $\gamma$ with $V(t_0) = v$.
2. (An isomorphism preserving the inner product) If $V, W \in \mathfrak{X}(\gamma)$ are parallel, $g(V, W)$ is constant. For $t_0, t_1, t_2 \in I$, $\Pi^\gamma_{t_0, t_1}$ is an isomorphism and $g_{\gamma(t_1)}(\Pi^\gamma_{t_0, t_1}v, \Pi^\gamma_{t_0, t_1}w) = g_{\gamma(t_0)}(v, w)$ for $v, w \in T_{\gamma(t_0)}M$. $\Pi^\gamma_{t_0, t_0}$ is the identity, $\Pi^\gamma_{t_1, t_2} \circ \Pi^\gamma_{t_0, t_1} = \Pi^\gamma_{t_0, t_2}$, and hence $\Pi^\gamma_{t_1, t_0}$ is the inverse of $\Pi^\gamma_{t_0, t_1}$.
3. (Parallel orthonormal frame) Let $t_0 \in I$ and let $b_1, \dots, b_m$ be an orthonormal basis of $T_{\gamma(t_0)}M$ for the inner product $g_{\gamma(t_0)}$. Let $E_1, \dots, E_m \in \mathfrak{X}(\gamma)$ be parallel with $E_i(t_0) = b_i$.
   - (i) $E_1(t), \dots, E_m(t)$ is an orthonormal basis of $T_{\gamma(t)}M$ for all $t \in I$, called a **parallel orthonormal frame** along $\gamma$.
   - (ii) If $V \in \mathfrak{X}(\gamma)$ and $v_i = g(V, E_i)$, then $v_i$ is smooth, $V = \sum_i v_iE_i$ and $\nabla_tV = \sum_i v_i'E_i$. $V$ is parallel if and only if every $v_i$ is constant. Conversely smooth $v_1, \dots, v_m : I \to \mathbb{R}$ give $\sum_i v_iE_i \in \mathfrak{X}(\gamma)$.
4. (Change of variable and broken curves)
   - (i) If $J$ is an interval with at least two points and $h : J \to I$ is smooth, then $\Pi^{\gamma \circ h}_{s_0, s_1} = \Pi^\gamma_{h(s_0), h(s_1)}$ for $s_0, s_1 \in J$. If $V$ is parallel along $\gamma$, $V \circ h$ is parallel along $\gamma \circ h$.
   - (ii) If $\gamma : [a, b] \to M$ is piecewise smooth, $t_0 \in [a, b]$ and $v \in T_{\gamma(t_0)}M$, there is exactly one piecewise smooth $V$ that is parallel along $\gamma$ with $V(t_0) = v$. So $\Pi^\gamma_{t_0, t_1}$ is defined in the same way, and (2) holds in this case too. So does (3), with covariant derivatives taken on each subinterval and "smooth" in (3)(ii) replaced by "piecewise smooth".
5. (Local isometries) If $(M', g')$ is also a Riemannian manifold of dimension $m$ and $F : M \to M'$ is a local isometry, then $d_{\gamma(t_1)}F \circ \Pi^\gamma_{t_0, t_1} = \Pi^{F \circ \gamma}_{t_0, t_1} \circ d_{\gamma(t_0)}F$ for $t_0, t_1 \in I$.
6. (Orientation) If $M$ is oriented, $\Pi^\gamma_{t_0, t_1}$ preserves the orientations of the tangent spaces, for $\gamma$ smooth or piecewise smooth.
:::

## 직관

평면에서는 화살표를 방향과 길이를 그대로 둔 채 어디로든 옮길 수 있습니다. 굽은 곡면에서는 옮긴 화살표가 그 점의 접평면에 있어야 하므로 조금씩 고쳐 가며 옮겨야 합니다. 매 순간 접공간 안에서 보면 변하지 않도록 옮기는 것이 평행 운반입니다. 접속이라는 이름은 이렇게 서로 다른 점의 접공간을 이어 준다는 데서 온 것입니다.

길을 따라 옮기므로 결과는 길에 달려 있습니다. 같은 두 점을 잇는 다른 길로 가면 다른 화살표가 될 수 있습니다. 그러나 어느 길로 가든 길이와 각은 변하지 않습니다.

정규직교 기저를 통째로 평행하게 옮겨 두면 곡선 위의 계산이 아주 쉬워집니다. 이 틀로 성분을 적으면 공변미분은 성분을 하나씩 미분하는 것입니다. 곡선을 따라가는 관찰자가 들고 다니는 좌표축이라고 생각하면 됩니다.

## 증명

:::idea
좌표로 쓰면 평행하다는 조건은 동차 선형 미분방정식이다. 좌표 한 장 안에서는 해가 구간 전체에 있고, 여러 장을 지날 때는 유일성으로 붙인다.
:::

:::hint
유일성은 좌표 없이 나온다. 평행한 두 벡터장의 차의 길이를 미분해 보라.
:::

:::hint
평행한 벡터장을 늘릴 수 있는 시각 전체의 집합이 $I$에서 열려 있고 닫혀 있음을 보여라.
:::

:::proof
"공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 번호이다. $\nabla$는 $g$와 맞고 비틀림이 없다.

**(2)의 첫 문장과 유일성.** $V$, $W$가 평행하면 공변미분 (3)에 의해 $g(V, W)$의 도함수는 $0$이므로 $g(V, W)$는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). 평행한 $V$, $W$가 한 시각 $t_0$에서 같으면 $V - W$도 평행하고 $g(V - W, V - W)$는 상수 $0$이므로 $V = W$이다. 이것은 $I$에 포함되는 점이 둘 이상인 구간마다 성립한다.

**(1)의 존재.** 먼저 좌표 한 장 안에서 본다. $t_* \in I$라 하자. $\gamma$가 연속이므로 $t_*$를 품고 $I$에서 열려 있는 점이 둘 이상인 구간 $J_*$와 국소 매개화 $\psi : U \to \mathbb{R}^N$이 있어 $\gamma(J_*) \subseteq \psi(U)$이다. $c = \psi^{-1} \circ \gamma|_{J_*}$라 하면 공변미분 (2)에 의해, $J_*$에서 $V = \sum_k\nu_k(\partial_k\psi \circ c)$가 평행한 것은 정확히 $\nu = (\nu_1, \dots, \nu_m)$이
$$
\nu_k' = -\sum_{b=1}^{m} \Bigl(\sum_{a=1}^{m} (\Gamma^{\psi,k}_{ab} \circ c)\,c_a'\Bigr)\nu_b
$$
를 만족할 때이다. 이것은 계수가 연속인 동차 선형 연립 방정식이므로, $s \in J_*$와 처음 값을 정하면 $J_*$ 위에 해가 있다([[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)의 (i)). 계수가 매끄럽고 $\nu$가 $r$번 연속미분가능하면 오른쪽이 그러하므로 $\nu$는 $r + 1$번 연속미분가능하다. 따라서 $\nu$는 매끄럽다. 곧 모든 $s \in J_*$와 $w \in T_{\gamma(s)}M$에 대하여 $J_*$ 위에 $s$에서의 값이 $w$인 평행한 벡터장이 있다.

이제 $t_0$와 $v$를 고정하자. $t_0$와 $t$를 품고 $I$에서 열려 있는 점이 둘 이상인 어떤 구간 $J \subseteq I$ 위에 $V(t_0) = v$인 평행한 벡터장이 있는 $t \in I$ 전체의 집합을 $A$라 하자. 위에서 $t_* = s = t_0$로 두면 $t_0 \in A$이다. $t \in A$이면 그 $J$의 점이 모두 $A$에 들므로 $A$는 $I$에서 열려 있다. $t_* \in I$이고 $J_* \cap A \ne \emptyset$이라 하자. $t \in J_* \cap A$를 잡고 $A$의 정의가 주는 $J$와 $V$를 잡는다. $J_*$ 위에 $W(t) = V(t)$인 평행한 $W$가 있고, $J \cap J_*$는 $I$에서 열려 있고 $t$를 품으므로 점이 둘 이상인 구간이며, 유일성에 의해 거기서 $V = W$이다. 둘을 붙이면 구간 $J \cup J_*$ 위의 평행한 벡터장이 되므로 $J_* \subseteq A$이다. 따라서 $A$의 점이 아닌 $t_*$의 $J_*$는 $A$와 만나지 않고, $I - A$도 $I$에서 열려 있다. $I$는 연결이므로([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)) $A = I$이다. $t \in I$에서의 값을 이런 $J$ 위의 벡터장의 $t$에서의 값으로 정하면, 두 구간의 교집합에서 유일성에 의해 값이 같으므로 $I$ 위의 평행한 벡터장이 된다.

**(2).** $V$와 $W$가 평행하고 $\alpha$, $\beta$가 실수이면 공변미분 (1)의 (가)에 의해 $\alpha V + \beta W$도 평행하므로 $\Pi^\gamma_{t_0, t_1}$은 선형이다. 내적의 식은 첫 문장에서 나온다. $\Pi^\gamma_{t_0, t_0}$이 항등사상인 것은 정의이고, $V$가 평행하면 $V$는 $t_1$에서의 값이 $V(t_1)$인 평행한 벡터장이므로 합성의 식이 성립한다. $t_2 = t_0$로 두면 역함수가 나온다.

**(3).** (i) (2)에 의해 $g(E_i, E_j)$는 상수이므로 $E_i(t)$들은 정규직교 열이고, $m$개이므로 $m$차원 공간 $T_{\gamma(t)}M$의 기저이다. (ii) $v_i$가 매끄러운 것은 공변미분 (3)에 있고, $V$의 식은 [[orthonormal-basis|정규직교 기저]]에 대한 성분의 식이다. 공변미분 (1)의 (가)에 의해 $\nabla_tV = \sum_i(v_i'E_i + v_i\nabla_tE_i) = \sum_iv_i'E_i$이다. $E_i(t)$가 기저이므로 $\nabla_tV = 0$인 것은 정확히 모든 $v_i' = 0$일 때이다. 마지막 문장은 매끄러운 것의 곱과 합이 매끄럽다는 것이다.

**(4).** (i) 공변미분 (5)에 의해 $\nabla_s(V \circ h) = h'\,(\nabla_tV) \circ h = 0$이다. $V \circ h$의 $s_0$에서의 값은 $V(h(s_0))$이므로 평행 운반의 식이 나온다.

(ii) $\gamma$가 $a = s_0 < s_1 < \cdots < s_r = b$인 작은 구간마다 매끄럽고 $t_0 \in [s_{j-1}, s_j]$라 하자. (1)로 이 구간의 평행한 벡터장을 정하고, 그 끝값을 처음 값으로 하여 이웃한 구간으로 차례로 늘린다. 각 구간의 벡터장은 하나뿐이므로 전체도 하나뿐이고, 점을 더 넣어 나누어도 (1)의 유일성에 의해 같은 벡터장이다. $g(V, W)$는 작은 구간마다 상수이고 이웃한 구간이 끝점을 함께 가지므로 전체에서 상수이다. (2), (3)의 나머지 논법은 그대로이다.

**(5).** $V$가 $\gamma$를 따라 평행하면 공변미분 (6)에 의해 $dF\,V$는 $F \circ \gamma$를 따라 평행하다. $t_0$와 $t_1$에서의 값을 비교하면 된다.

**(6).** $b_1, \dots, b_m$을 $T_{\gamma(t_0)}M$의 양의 기저인 정규직교 기저로 잡는다. $T_{\gamma(t_0)}M$의 정규직교 기저는 있고([[gram-schmidt-process|그람–슈미트 과정]]의 (2)), 음의 기저이면 한 벡터의 부호를 바꾼다([[orientation-of-a-vector-space|벡터공간의 방향]]의 (2)의 (ii)). (3)의 $E_1, \dots, E_m$은 $\gamma$를 따르는 연속 틀이고 $I$는 연결이므로, 방향이 있는 다양체의 (1)의 (ii)에 의해 모든 $t$에서 양의 기저이다. $\Pi^\gamma_{t_0, t_1}$은 양의 기저 $b_i$를 양의 기저 $E_i(t_1)$로 보내므로 방향을 지킨다. 조각마다 매끄러운 경우에도 $E_i$는 연속이므로 같다.
:::

## 예시와 반례

:::example[유클리드 공간]
$M = \mathbb{R}^N$에 유도 계량을 주면 $\nabla_tV = V'$이므로 평행한 벡터장은 상수입니다. $\Pi^\gamma_{t_0, t_1}$은 곡선이 무엇이든 $\mathbb{R}^N$의 항등사상이고, 평행 운반은 화살표를 그대로 옮기는 것입니다.
:::

:::example[멈춰 있는 곡선과 되돌아오는 곡선]
$\gamma$가 상수 곡선이면 $\nabla_tV = V'$이므로 $\Pi^\gamma_{t_0, t_1}$은 항등사상입니다. $h : [-1, 1] \to \mathbb{R}$가 $h(s) = s^2$이고 $\gamma$가 $[0, 1]$에서 정해진 매끄러운 곡선이면 $\gamma \circ h$는 $\gamma(1)$에서 $\gamma(0)$까지 갔다가 같은 길로 돌아옵니다. (4)의 (i)에 의해 $\Pi^{\gamma \circ h}_{-1, 1} = \Pi^\gamma_{1, 1}$이므로 갔던 길을 그대로 돌아오면 화살표는 제자리로 옵니다.
:::

:::counterexample[다른 길로 옮기면 결과가 다를 수 있다]
단위구면 $\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$에 유도 계량을 주고 $e_1$에서 $e_2$까지 $e_3 \in T_{e_1}\mathbb{S}^2$을 옮겨 봅시다.

먼저 적도 $\gamma(t) = (\cos t, \sin t, 0)$을 따라 옮깁니다. 셋째 좌표의 부호를 바꾸는 $A$는 $\mathbb{S}^2$의 리만 등거리사상이고 적도의 점을 움직이지 않습니다. $V$가 $V(0) = e_3$인 평행한 벡터장이면 (5)에 의해 $AV$는 $AV(0) = -e_3$인 평행한 벡터장이므로 $AV = -V$입니다. 따라서 $V(t)$는 $e_3$의 실수배이고, 길이가 $1$이며 연속이므로 $V(t) = e_3$입니다. $e_3$은 $e_3$으로 옮겨집니다.

이번에는 $e_1$에서 $e_3$까지 $(\cos t, 0, \sin t)$를 따라 간 다음 $e_3$에서 $e_2$까지 $(0, \sin t, \cos t)$를 따라 갑니다. 같은 논법으로 큰원을 따라갈 때 큰원의 평면에 수직인 벡터는 그대로 옮겨지고, 이와 직교하는 단위 접벡터인 속도는 속도로 옮겨집니다. 처음 길에서 $e_3$은 $0$에서의 속도이므로 $\pi/2$에서의 속도 $-e_1$이 됩니다. 다음 길에서 $-e_1$은 평면에 수직이므로 그대로입니다. 이 길로는 $e_3$이 $-e_1$로 옮겨집니다.
:::

## 확인 질문

:::check[평행한 벡터장이 어느 한 시각에 $0$이면 어떻게 되는가?]
(1)의 유일성에 의해 모든 시각에 $0$입니다. 값이 모두 $0$인 벡터장도 평행하고 그 시각의 값이 같기 때문입니다.
:::

:::check[$m = 1$이면 평행한 벡터장은 어떤 것인가?]
길이가 일정한 벡터장입니다. 평행하면 (2)에 의해 길이가 일정합니다. 거꾸로 $V \in \mathfrak{X}(\gamma)$의 길이가 일정하고 $E_1$이 (3)의 것이면 $V = v_1E_1$이고 $|v_1|$이 상수입니다. $v_1$은 구간에서 연속이므로 상수이고 $V$는 평행합니다. $m \ge 2$이면 길이가 일정하지만 평행하지 않은 벡터장이 있습니다.
:::
