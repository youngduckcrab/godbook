---
title: 사상을 따른 공변미분
title_en: "Covariant Derivative along a Map"
aliases: ["곡선을 따른 공변미분", "곡선을 따른 벡터장", "사상을 따른 벡터장", "covariant derivative along a curve", "vector field along a curve", "vector field along a map", "pullback connection"]
kind: theorem
field: differential-geometry
msc: ["53B05", "53B20"]
level: undergrad
summary: "곡선이나 사상의 각 점에 접벡터를 하나씩 붙인 것을 그 사상을 따른 벡터장이라 하고, 이것을 미분하는 규칙이 접속에서 정확히 하나 나온다는 것을 증명한다. 좌표의 식, 내적의 미분법, 두 변수의 미분 순서를 바꾸는 식, 변수를 바꾸는 식을 함께 보인다."
requires: [connection-on-a-manifold, levi-civita-connection, riemannian-metric, lie-bracket-on-a-manifold, smooth-map-on-a-subset, smooth-manifold-in-rn, length-in-a-riemannian-metric, isometry-of-riemannian-manifolds, chain-rule-for-total-derivative, chain-rule-along-a-curve, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, riemannian-metric-examples, symmetry-of-mixed-partial-derivatives, derivative-of-a-map-between-manifolds, cross-product]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Basic properties of connections 소절 (원고 3503–3525행, 3543–3558행); Riemannian connections 소절 (원고 3784–3805행)"
    checked: original
    note: "출처는 곡선을 따른 벡터장만 다루고, 곱의 규칙(이 항목의 (가)에 있다)과 벡터장으로 연장될 때의 조건((다)에 해당한다)으로 공변미분이 정확히 하나 있다는 것을 국소 좌표의 식으로 증명한다. 유일성에서 범프 함수를 쓴다. (3)은 곡선의 경우에 계량과 맞는다는 것과 동치인 조건으로 적고 국소 좌표로 확인하라고 한다. 이 항목은 여러 변수의 사상까지 넓히고, 작은 조각들에 대한 규칙으로 진술해 범프 함수를 쓰지 않는다. 출처의 둘째 조건의 오른쪽에서는 곡선의 속도의 시각이 t 가 아니라 0 으로 적혀 있다(3521행)."
  - ref: bishop-riemannian-geometry
    loc: "3.8 The Induced Connection on a Curve, p.12; 5.3 Length and Energy, Remark 5.3, p.32"
    checked: original
    note: "출처는 곡선을 따라 평행한 기저로 성분을 적고 성분을 미분한 것으로 곡선을 따른 공변미분을 정의한다. 상수 곡선에서도 공변미분이 0이 아닐 수 있다는 것을 적는다. 비틀림이 없을 때 두 변수의 미분 순서를 바꾸는 식은 p.32에서 접속 형식의 말로 설명한다. 이 항목의 (4)는 좌표의 식으로 증명한다."
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절 (원고 484–513행)"
    checked: original
    note: "벡터 다발 안으로 들어올린 곡선을 미분하는 연산이 선형성, 곱의 규칙, 단면으로 연장될 때의 조건으로 정확히 하나 정해진다는 명제와 그 국소 좌표의 식이다. 증명은 국소 식이 조건을 만족하고 조건에서 그 식이 나온다는 말로 줄인다. 곡선의 경우의 (1), (2)에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
접속 $\nabla$, $\mathfrak{X}(W)$, $\nabla_vY$, 크리스토펠 기호 $\Gamma^{\psi,k}_{ij}$는 [[connection-on-a-manifold|접속]], 비틀림이 없다는 것과 $g$와 맞는다는 것, 레비치비타 접속은 [[levi-civita-connection|레비치비타 접속]], 리만 계량 $g$는 [[riemannian-metric|리만 계량]], 좌표 벡터장 $\partial_k^\psi$는 [[lie-bracket-on-a-manifold|다양체 위의 벡터장의 리 괄호]]의 것이다. 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 뜻이다. $N$, $m$, $\ell$은 자연수이고 $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $\nabla$는 $M$ 위의 접속이다.

$Q$는 $\mathbb{R}^\ell$의 열린집합이거나, $\ell = 1$이고 점이 둘 이상인 구간이다. $Q$의 **조각**은, $Q$가 열린집합이면 $Q$에 포함되는 열린집합, $Q$가 열린집합이 아닌 구간이면 $Q$에서 열려 있고 점이 둘 이상인 구간을 뜻한다. $i \in \{1, \dots, \ell\}$이고 $V : Q \to \mathbb{R}^N$이 매끄러우면 $\partial_iV$는 $i$번째 편도함수이다. $Q$가 구간이면 $\partial_1V$는 도함수 $V'$이고, 끝점에서는 한쪽 미분계수이다.

**사상을 따른 벡터장.** $f : Q \to M$이 매끄럽다고 하자. 매끄러운 $V : Q \to \mathbb{R}^N$이 모든 $q \in Q$에서 $V(q) \in T_{f(q)}M$이면 $V$를 **$f$를 따른 벡터장**이라 하고, 그 전체의 집합을 $\mathfrak{X}(f)$로 쓴다. $Q$가 구간이면 $f$는 곡선이고, 곡선을 따른 벡터장이라 한다. 아래 (2)에 의해 $\partial_if \in \mathfrak{X}(f)$이다.

**조각마다 매끄러운 경우.** $a < b$가 실수이고 $\gamma : [a, b] \to M$이라 하자. $a = t_0 < t_1 < \cdots < t_r = b$인 점들이 있어 모든 $\gamma|_{[t_{j-1}, t_j]}$가 매끄러우면 $\gamma$를 **조각마다 매끄러운 곡선**이라 한다. 이때 $V : [a, b] \to \mathbb{R}^N$이 모든 $t$에서 $V(t) \in T_{\gamma(t)}M$이고, 이런 점들을 잘 잡아 모든 $V|_{[t_{j-1}, t_j]}$도 매끄러우면 $V$를 $\gamma$를 따른 **조각마다 매끄러운 벡터장**이라 한다. 이들은 연속이고, 조각마다 매끄러운 곡선은 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 조각마다 연속미분가능한 곡선이다. 공변미분은 $[t_{j-1}, t_j]$마다 따로 하고, 점 $t_j$에서는 왼쪽 값과 오른쪽 값이 다를 수 있다.

다음이 성립한다. $f : Q \to M$은 매끄럽다.

1. (있고 하나뿐이다) $Q$의 조각 $Q'$과 $V \in \mathfrak{X}(f|_{Q'})$과 $i \in \{1, \dots, \ell\}$마다 $\nabla_iV \in \mathfrak{X}(f|_{Q'})$을 주는 규칙 가운데 다음을 만족하는 것이 정확히 하나 있다. $V, Z \in \mathfrak{X}(f|_{Q'})$이고 $\varphi : Q' \to \mathbb{R}$는 매끄럽다.
   - (가) $\nabla_i(V + Z) = \nabla_iV + \nabla_iZ$이고 $\nabla_i(\varphi V) = (\partial_i\varphi)V + \varphi\,\nabla_iV$이다.
   - (나) $Q'' \subseteq Q'$이 $Q$의 조각이면 $\nabla_i(V|_{Q''}) = (\nabla_iV)|_{Q''}$이다.
   - (다) $W$가 $M$의 열린집합이고 $f(Q') \subseteq W$이며 $Y \in \mathfrak{X}(W)$이면, 모든 $q \in Q'$에서 $\nabla_i(Y \circ f)(q) = \nabla_{\partial_if(q)}Y$이다.

   $\nabla_iV$를 $f$를 따른 $V$의 **$i$번째 공변미분**이라 한다. 변수를 $t$, $s$로 쓰면 $\nabla_t$, $\nabla_s$로 쓴다.
2. (좌표의 식) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $Q'$이 $f(Q') \subseteq \psi(U)$인 조각이며 $V \in \mathfrak{X}(f|_{Q'})$이라 하자. $c = \psi^{-1} \circ f|_{Q'}$의 성분을 $c_1, \dots, c_m$이라 하면 이들은 매끄럽고 $\partial_if = \sum_a (\partial_ic_a)(\partial_a\psi \circ c)$이다. 또 $V = \sum_k \nu_k(\partial_k\psi \circ c)$인 함수 $\nu_1, \dots, \nu_m$이 정확히 하나씩 있고 이들은 매끄러우며, $\nabla_iV = \sum_k \mu_k(\partial_k\psi \circ c)$라 하면
   $$
   \begin{aligned}
   &\mu_k = \partial_i\nu_k \\
   &\quad + \sum_{a=1}^{m}\sum_{b=1}^{m} (\Gamma^{\psi,k}_{ab} \circ c)(\partial_ic_a)\,\nu_b
   \end{aligned}
   $$
   이다. 여기서 $k$, $a$, $b$는 $1$부터 $m$까지 움직인다.
3. (내적의 미분) $\nabla$가 $g$와 맞으면 $V, Z \in \mathfrak{X}(f)$에 대하여
   $$
   \begin{aligned}
   &\partial_i\bigl(g(V, Z)\bigr) \\
   &\quad = g(\nabla_iV, Z) + g(V, \nabla_iZ)
   \end{aligned}
   $$
   이다. $g(V, Z)$은 $q$에서의 값이 $g_{f(q)}(V(q), Z(q))$인 매끄러운 함수이다.
4. (미분 순서 바꾸기) $\nabla$의 비틀림이 없으면 모든 $i, j \in \{1, \dots, \ell\}$에서 $\nabla_i\partial_jf = \nabla_j\partial_if$이다.
5. (변수 바꾸기) $P$도 $\mathbb{R}^{\ell'}$의 열린집합($\ell'$은 자연수)이거나 점이 둘 이상인 구간이고 $h : P \to Q$가 매끄러우며 그 성분이 $h_1, \dots, h_\ell$라 하자. $V \in \mathfrak{X}(f)$이면 $V \circ h \in \mathfrak{X}(f \circ h)$이고
   $$
   \begin{aligned}
   &\nabla_j(V \circ h) \\
   &\quad = \sum_{i=1}^{\ell} (\partial_jh_i)\,(\nabla_iV) \circ h
   \end{aligned}
   $$
   이다. 특히 $P$와 $Q$가 구간이면 $\nabla_t(V \circ h) = h'\,(\nabla_sV) \circ h$이다.
6. (국소 등거리사상) $(M', g')$이 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이며 $\nabla$와 $\nabla'$이 $g$와 $g'$의 레비치비타 접속이라 하자. $V \in \mathfrak{X}(f)$이면 $q$에서의 값이 $d_{f(q)}F(V(q))$인 $dF\,V$는 $F \circ f$를 따른 벡터장이고 $\nabla'_i(dF\,V) = dF(\nabla_iV)$이다.
7. (닫힌구간 밖으로 늘리기) $a < b$가 실수이고 $\gamma : [a, b] \to M$이 매끄러우며 $V \in \mathfrak{X}(\gamma)$이면, 양수 $\varepsilon$과 매끄러운 $\hat{\gamma} : (a - \varepsilon, b + \varepsilon) \to M$과 $\hat{V} \in \mathfrak{X}(\hat{\gamma})$가 있어 $\hat{\gamma}|_{[a, b]} = \gamma$이고 $\hat{V}|_{[a, b]} = V$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$ with a connection $\nabla$, and let $\ell$ be a positive integer. Let $Q$ be an open set of $\mathbb{R}^\ell$, or, with $\ell = 1$, an interval with at least two points. A **piece** of $Q$ is an open subset of $Q$ if $Q$ is open, and an interval open in $Q$ with at least two points if $Q$ is an interval that is not open. For smooth $V : Q \to \mathbb{R}^N$, $\partial_iV$ is the $i$-th partial derivative; for an interval, $\partial_1V = V'$, one-sided at end points.

**Vector field along a map.** Let $f : Q \to M$ be smooth. A smooth $V : Q \to \mathbb{R}^N$ with $V(q) \in T_{f(q)}M$ for all $q \in Q$ is a **vector field along $f$**; $\mathfrak{X}(f)$ is the set of these. By (2), $\partial_if \in \mathfrak{X}(f)$.

**Piecewise smooth case.** $\gamma : [a, b] \to M$ is **piecewise smooth** if there are $a = t_0 < t_1 < \cdots < t_r = b$ with every $\gamma|_{[t_{j-1}, t_j]}$ smooth. Then $V : [a, b] \to \mathbb{R}^N$ with $V(t) \in T_{\gamma(t)}M$ for all $t$ is a **piecewise smooth vector field** along $\gamma$ if such points can be chosen so that every $V|_{[t_{j-1}, t_j]}$ is smooth too. These are continuous, and a piecewise smooth curve is piecewise continuously differentiable. The covariant derivative is taken on each $[t_{j-1}, t_j]$ separately; at $t_j$ its left and right values may differ.

Let $f : Q \to M$ be smooth.

1. (Existence and uniqueness) There is exactly one rule giving, for every piece $Q'$ of $Q$, every $V \in \mathfrak{X}(f|_{Q'})$ and every $i \in \{1, \dots, \ell\}$, an element $\nabla_iV \in \mathfrak{X}(f|_{Q'})$ such that, for $V, Z \in \mathfrak{X}(f|_{Q'})$ and smooth $\varphi : Q' \to \mathbb{R}$:
   - (a) $\nabla_i(V + Z) = \nabla_iV + \nabla_iZ$ and $\nabla_i(\varphi V) = (\partial_i\varphi)V + \varphi\,\nabla_iV$;
   - (b) $\nabla_i(V|_{Q''}) = (\nabla_iV)|_{Q''}$ for every piece $Q'' \subseteq Q'$ of $Q$;
   - (c) if $W$ is open in $M$, $f(Q') \subseteq W$ and $Y \in \mathfrak{X}(W)$, then $\nabla_i(Y \circ f)(q) = \nabla_{\partial_if(q)}Y$ for all $q \in Q'$.

   $\nabla_iV$ is the **$i$-th covariant derivative** of $V$ along $f$; with variables $t$, $s$ we write $\nabla_t$, $\nabla_s$.
2. (Formula in coordinates) Let $\psi : U \to \mathbb{R}^N$ be a local parametrization of $M$, $Q'$ a piece with $f(Q') \subseteq \psi(U)$, and $V \in \mathfrak{X}(f|_{Q'})$. The components $c_1, \dots, c_m$ of $c = \psi^{-1} \circ f|_{Q'}$ are smooth and $\partial_if = \sum_a (\partial_ic_a)(\partial_a\psi \circ c)$. There are unique functions $\nu_1, \dots, \nu_m$ with $V = \sum_k \nu_k(\partial_k\psi \circ c)$, and they are smooth. If $\nabla_iV = \sum_k \mu_k(\partial_k\psi \circ c)$, then $\mu_k = \partial_i\nu_k + \sum_{a}\sum_{b} (\Gamma^{\psi,k}_{ab} \circ c)(\partial_ic_a)\,\nu_b$, where $k$, $a$, $b$ run from $1$ to $m$.
3. (Derivative of the inner product) If $\nabla$ is compatible with $g$, then $\partial_i(g(V, Z)) = g(\nabla_iV, Z) + g(V, \nabla_iZ)$ for $V, Z \in \mathfrak{X}(f)$. Here $g(V, Z)$ is the smooth function with value $g_{f(q)}(V(q), Z(q))$ at $q$.
4. (Exchanging derivatives) If $\nabla$ is torsion-free, $\nabla_i\partial_jf = \nabla_j\partial_if$ for all $i, j \in \{1, \dots, \ell\}$.
5. (Change of variables) Let $P$ also be an open set of $\mathbb{R}^{\ell'}$ for a positive integer $\ell'$, or an interval with at least two points, and let $h : P \to Q$ be smooth with components $h_1, \dots, h_\ell$. If $V \in \mathfrak{X}(f)$, then $V \circ h \in \mathfrak{X}(f \circ h)$ and $\nabla_j(V \circ h) = \sum_i (\partial_jh_i)\,(\nabla_iV) \circ h$. In particular $\nabla_t(V \circ h) = h'\,(\nabla_sV) \circ h$ if $P$ and $Q$ are intervals.
6. (Local isometries) Let $(M', g')$ be a Riemannian manifold of dimension $m$, $F : M \to M'$ a local isometry, and $\nabla$, $\nabla'$ the Levi-Civita connections of $g$, $g'$. If $V \in \mathfrak{X}(f)$, then $dF\,V$, with value $d_{f(q)}F(V(q))$ at $q$, is a vector field along $F \circ f$, and $\nabla'_i(dF\,V) = dF(\nabla_iV)$.
7. (Extending beyond a closed interval) If $\gamma : [a, b] \to M$ is smooth, $a < b$, and $V \in \mathfrak{X}(\gamma)$, there are $\varepsilon > 0$, a smooth $\hat{\gamma} : (a - \varepsilon, b + \varepsilon) \to M$ and $\hat{V} \in \mathfrak{X}(\hat{\gamma})$ with $\hat{\gamma}|_{[a, b]} = \gamma$ and $\hat{V}|_{[a, b]} = V$.
:::

## 직관

접속은 다양체의 열린집합에서 정해진 벡터장을 미분합니다. 그런데 실제로 미분하고 싶은 것은 곡선을 따라가며 붙인 화살표일 때가 많습니다. 움직이는 점의 속도가 그렇습니다. 곡선이 자기 자신과 만나면 같은 점에 다른 속도가 둘 붙을 수 있고, 한곳에 머무는 동안 화살표만 바뀔 수도 있습니다. 이런 화살표는 다양체 위의 벡터장을 곡선으로 제한한 것이 아닙니다.

그래도 미분할 수 있습니다. 좌표 벡터장들은 다양체 위의 벡터장이므로 접속으로 미분할 수 있고, 화살표는 좌표 벡터장들에 시간의 함수를 곱해 더한 것입니다. 곱의 미분법을 따르기로 하면 답이 하나로 정해집니다. (2)의 식에서 첫째 항은 성분이 변하는 몫이고 둘째 항은 좌표 벡터장 자체가 변하는 몫입니다.

변수가 둘인 사상은 곡선을 조금씩 움직인 모임으로 볼 수 있습니다. 한 변수로 미분해 얻은 속도를 다른 변수로 다시 미분할 때 순서를 바꾸어도 같다는 (4)는 비틀림이 없다는 조건을 가장 쓰기 좋은 꼴로 적은 것입니다.

## 증명

:::idea
세 조건으로 좌표의 식을 끌어낸다. 그러면 유일성이 나오고, 거꾸로 그 식으로 정한 규칙이 세 조건을 만족하므로 국소 매개화마다 존재한다. 겹친 곳에서는 유일성 때문에 서로 맞는다.
:::

:::hint
$V = \sum_k\nu_k(\partial_k^\psi \circ f)$로 쓰고 (가)와 (다)를 차례로 써 보라.
:::

:::proof
"접속 (n)"은 [[connection-on-a-manifold|접속]], "매끄러운 사상 (n)"은 부분집합 위의 매끄러운 사상의 번호이다. 첨자 $a$, $b$, $d$, $k$는 $1$부터 $m$까지 움직인다. $Q$의 점 $q$와 $f(q)$를 품는 $M$의 열린집합 $W$에 대하여, $f$가 연속이므로 $q$를 품고 $f(Q') \subseteq W$인 조각 $Q'$이 있다.

편도함수에는 연쇄법칙을 쓴다. $Q$가 열린집합이면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]이다. $Q$가 구간이면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)이고 끝점에서도 성립한다. 바깥 함수의 정의역이 구간이면 그것을 열린집합으로 매끄럽게 연장해 쓴다. 끝점에서도 연장의 미분계수는 한쪽 미분계수와 같다.

**(2)의 앞부분.** $\psi^{-1} : \psi(U) \to \mathbb{R}^m$은 매끄러우므로([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)) $c$는 매끄럽다. $f = \psi \circ c$에 연쇄법칙을 쓰면 $\partial_if$의 식이 나온다. 따라서 $\partial_if(q) \in T_{f(q)}M$이다([[tangent-space-of-a-manifold|다양체의 접공간]]의 (2)). $\partial_k\psi(u)$들은 $T_{\psi(u)}M$의 기저이므로 $\nu_k$는 정확히 하나씩 있다. [[riemannian-metric-examples|리만 계량의 예]]의 유도 계량의 $\psi$에 대한 행렬을 $G$, 그 역행렬의 성분을 $G^{kl}$이라 하면
$$
\nu_k = \sum_{l=1}^{m} (G^{kl} \circ c)\,\langle \partial_l\psi \circ c, V \rangle
$$
이다. $G^{kl}$은 매끄러우므로([[riemannian-metric|리만 계량]]의 (2)의 (i)) $\nu_k$도 매끄럽다.

**유일성과 (2)의 식.** 규칙이 세 조건을 만족한다고 하자. $\partial_k^\psi \in \mathfrak{X}(\psi(U))$이고 $\partial_k\psi \circ c = \partial_k^\psi \circ f$이다. $\nabla_vY$는 $v$에 대하여 선형이므로(접속 (1)) (다)와 접속 (2)에 의해
$$
\begin{aligned}
\nabla_i(\partial_b^\psi \circ f) &= \sum_{a} (\partial_ic_a)\bigl(\nabla_{\partial_a^\psi}\partial_b^\psi\bigr) \circ f \\
&= \sum_{a,k} (\partial_ic_a)(\Gamma^{\psi,k}_{ab} \circ c) \\
&\qquad \cdot (\partial_k\psi \circ c)
\end{aligned}
$$
이다. $V = \sum_b\nu_b(\partial_b^\psi \circ f)$에 (가)를 쓰면 (2)의 식이 나온다. (나)에 의해 어떤 조각 위의 $\nabla_iV$의 $q$에서의 값은 $q$를 품는 작은 조각에서 계산해도 되므로 규칙은 많아야 하나이다.

**존재.** 국소 매개화 $\psi$를 하나 잡고, $f(Q') \subseteq \psi(U)$인 조각 $Q'$에서만 (2)의 식으로 $\nabla_i^\psi V$를 정한다. 성분이 매끄러우므로 $\nabla_i^\psi V \in \mathfrak{X}(f|_{Q'})$이다. $\varphi V$의 성분은 $\varphi\nu_k$이므로 (가)가 성립하고 (나)는 분명하다. (다)의 $Y$에 대하여 $Y_\psi$의 성분을 $\eta_k$라 하면($\psi(U) \cap W$에서) $Y \circ f$의 성분은 $\nu_k = \eta_k \circ c$이고 $\partial_i\nu_k = \sum_a(\partial_ic_a)(\partial_a\eta_k \circ c)$이다. 따라서 $q$에서 (2)의 식은 $\xi_a = \partial_ic_a(q)$와 점 $c(q)$에서 쓴 접속 (2)의 식이고, $\nabla_{\partial_if(q)}Y$의 성분이다.

$\psi'$도 국소 매개화이면, $f(Q') \subseteq \psi(U) \cap \psi'(U')$인 조각들에서 $\nabla^\psi_i$와 $\nabla^{\psi'}_i$은 모두 세 조건을 만족한다. 위의 유일성 논법은 이런 조각들에서 그대로 통하므로 둘은 같다. 이제 아무 조각 $Q'$과 $V \in \mathfrak{X}(f|_{Q'})$에 대하여 $q \in Q'$에서의 값을, $q$를 품고 상이 어떤 $\psi(U)$에 들어가는 조각 $Q'' \subseteq Q'$에서 $\nabla^\psi_i(V|_{Q''})(q)$로 정한다. 이 값은 고르는 데 따르지 않고, $q$ 가까이에서 $\nabla^\psi_iV$와 같으므로 매끄러우며(매끄러운 사상 (7)) 세 조건을 만족한다. 이로써 (1)과 (2)가 증명되었다.

**(3).** $g(V, Z)$이 매끄러운 것은 리만 계량의 (3)의 (iii)이다. $q$를 품는 조각에서 (2)처럼 $V = \sum_b\nu_bE_b$, $Z = \sum_d\zeta_dE_d$라 하자. $E_b = \partial_b^\psi \circ f$이다. (가)와 곱의 미분법에 의해 양쪽의 차는
$$
\begin{aligned}
&\sum_{b,d} \nu_b\zeta_d\bigl(\partial_i(g(E_b, E_d)) \\
&\quad - g(\nabla_iE_b, E_d) - g(E_b, \nabla_iE_d)\bigr)
\end{aligned}
$$
이다. $g(E_b, E_d) = g(\partial_b^\psi, \partial_d^\psi) \circ f$이므로 그 $i$번째 편도함수의 $q$에서의 값은 $v = \partial_if(q)$에 대한 $d_{f(q)}\bigl(g(\partial_b^\psi, \partial_d^\psi)\bigr)(v)$이고, $\nabla$가 $g$와 맞으므로 $g(\nabla_v\partial_b^\psi, \partial_d^\psi) + g(\partial_b^\psi, \nabla_v\partial_d^\psi)$의 $f(q)$에서의 값과 같다. (다)에 의해 괄호 안은 $0$이다.

**(4).** $\partial_jf$의 성분은 $\partial_jc_k$이므로 (2)에 의해 $\nabla_i\partial_jf$의 $k$번째 성분은
$$
\partial_i\partial_jc_k + \sum_{a,b} (\Gamma^{\psi,k}_{ab} \circ c)(\partial_ic_a)(\partial_jc_b)
$$
이다. 레비치비타 접속의 (1)의 (i)에 의해 $\Gamma^{\psi,k}_{ab} = \Gamma^{\psi,k}_{ba}$이고 $\partial_i\partial_jc_k = \partial_j\partial_ic_k$이므로([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)) $i$와 $j$를 바꾸어도 같다. $Q$가 구간이면 $i = j = 1$이다.

**(5).** $V \circ h$는 매끄럽고 $T_{f(h(p))}M$의 값을 갖는다. $h(p)$ 둘레에서 (2)의 $c$, $\nu$를 잡으면 $f \circ h$와 $V \circ h$의 것은 $c \circ h$, $\nu \circ h$이다. 연쇄법칙에 의해 $\partial_j(\nu_k \circ h) = \sum_i(\partial_jh_i)(\partial_i\nu_k \circ h)$이고 $c_a$도 그렇다. (2)의 식에 넣고 $\partial_jh_i$로 묶으면 된다.

**(6).** $q \in Q$라 하자. 레비치비타 접속의 (5)의 (iii)에 의해 $f(q)$를 상에 품는 $M$의 국소 매개화 $\psi$로서 $\psi' = F \circ \psi$가 $M'$의 국소 매개화이고 크리스토펠 기호가 같은 것이 있다. $F \circ f = \psi' \circ c$이고 $d_{f(q)}F(\partial_k\psi(c(q))) = \partial_k\psi'(c(q))$이므로([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (7)) $dF\,V = \sum_k\nu_k(\partial_k\psi' \circ c)$이다. 따라서 $dF\,V$는 매끄럽고, (2)의 식이 두 쪽에서 같다.

**(7).** $b$ 쪽을 보인다. $\psi(u) = \gamma(b)$인 국소 매개화 $\psi : U \to \mathbb{R}^N$과 $\gamma([b - \delta, b]) \subseteq \psi(U)$이고 $a \le b - \delta$인 양수 $\delta$를 잡고, $[b - \delta, b]$에서 (2)의 $c$, $\nu$를 생각한다. 매끄럽다는 것의 정의에 의해 $c$와 $\nu$는 $b$를 품는 열린구간 $J$ 위의 매끄러운 $\hat{c}$, $\hat{\nu} : J \to \mathbb{R}^m$으로 연장된다. $J$를 줄여 $J \subseteq (b - \delta, \infty)$이고 $\hat{c}(J) \subseteq U$이게 한다. $J$의 $b$보다 큰 점에서 $\hat{\gamma} = \psi \circ \hat{c}$, $\hat{V} = \sum_k\hat{\nu}_k(\partial_k\psi \circ \hat{c})$로 정하면, $J$의 $b$ 이하인 점에서도 이 식은 $\gamma$, $V$와 같다. 그러므로 늘린 것은 매끄럽다(매끄러운 사상 (7)). $a$ 쪽도 같다.
:::

## 예시와 반례

:::example[움직이지 않는 점에 붙인 화살표]
$f$의 값이 모두 한 점 $p$이면 $f$를 따른 벡터장은 매끄러운 $V : Q \to T_pM$입니다. $c$가 상수이므로 (2)에서 둘째 항이 사라지고 $\nabla_iV = \partial_iV$입니다. 접속이 무엇이든 보통의 편미분입니다. $V$가 상수가 아니면 $V$는 $M$ 위의 벡터장 $Y$로 $Y \circ f$처럼 쓸 수 없습니다.
:::

:::example[유클리드 공간의 곡선]
$M = \mathbb{R}^N$에 표준 접속을 주면 크리스토펠 기호가 모두 $0$이므로 $\nabla_tV = V'$입니다. 곡선 $\gamma$의 속도를 미분한 $\nabla_t\gamma'$은 가속도 $\gamma''$입니다. (5)에서 $h(t) = 2t$로 두면 $\gamma \circ h$의 속도 $2\gamma' \circ h$의 공변미분은 $2 \cdot 2\gamma'' \circ h$이고, 두 배 빠르게 움직이면 가속도가 네 배가 된다는 것입니다.
:::

:::counterexample[비틀림이 있으면 미분 순서를 바꿀 수 없다]
$\mathbb{R}^3$에서 $\nabla'_XY = D_XY + X \times Y$로 정한 접속을 생각합시다. $D$는 표준 접속이고 $\times$는 [[cross-product|외적]]입니다. 레비치비타 접속의 반례에서 본 것처럼 이 접속은 유도 계량과 맞지만 비틀림이 있습니다. $f(s, t) = (s, t, 0)$이면 $\partial_sf = e_1$, $\partial_tf = e_2$는 상수이므로 $\nabla'_s\partial_tf = e_1 \times e_2 = e_3$이고 $\nabla'_t\partial_sf = e_2 \times e_1 = -e_3$입니다.
:::

:::counterexample[꺾인 점에서는 공변미분이 하나로 정해지지 않는다]
$\mathbb{R}^1$에서 $\gamma(t) = te_1$이고 $[-1, 1]$에서 $V(t) = |t|e_1$이면 $V$는 $\gamma$를 따른 조각마다 매끄러운 벡터장입니다. $[-1, 0]$에서는 $\nabla_tV = -e_1$이고 $[0, 1]$에서는 $\nabla_tV = e_1$이므로 $t = 0$에서 두 값이 다릅니다.
:::

## 확인 질문

:::check[구면 $\mathbb{S}^2$ 위의 곡선 $\gamma$에서 $\gamma''(t)$를 $\nabla_t\gamma'(t)$로 쓸 수 있는가?]
그대로 쓸 수는 없습니다. $\nabla_t\gamma'(t)$는 $T_{\gamma(t)}\mathbb{S}^2$의 원소인데 $\gamma''(t)$는 그렇지 않을 수 있습니다. 적도를 단위 속력으로 도는 $\gamma(t) = (\cos t, \sin t, 0)$에서는 $\gamma''(t) = -\gamma(t)$이고 이것은 접벡터가 아닙니다.
:::

:::check[$\nabla$가 $g$와 맞고 $\nabla_tV = 0$이면 $|V(t)|_g$는 어떻게 변하는가?]
변하지 않습니다. (3)에서 $Z = V$로 두면 $g(V, V)$의 도함수가 $2g(\nabla_tV, V) = 0$입니다. 구간에서 도함수가 $0$인 함수는 상수입니다.
:::
