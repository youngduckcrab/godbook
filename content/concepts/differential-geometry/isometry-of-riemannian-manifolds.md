---
title: 리만 등거리사상과 끌어온 계량
title_en: "Riemannian Isometries and Pullback Metrics"
aliases: ["리만 등거리사상", "국소 등거리사상", "끌어온 계량", "계량을 보존하는 사상", "Riemannian isometry", "local isometry", "pullback metric"]
kind: definition
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "미분이 접벡터의 내적을 그대로 두는 매끄러운 사상을 계량을 보존한다고 하고, 차원이 같으면 국소 등거리사상, 미분동형이면 리만 등거리사상이라 한다. 사상으로 계량을 끌어올 수 있는 것은 정확히 잠김일 때이고, 국소 등거리사상은 열린 사상이며 전단사이면 리만 등거리사상이라는 것을 증명한다."
requires: [riemannian-metric, smooth-map-on-a-subset, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, immersions-and-embeddings, local-parametrization-of-a-manifold, riemannian-metric-examples, norm-in-inner-product-space]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Basics of Riemannian manifolds 절 (원고 91–102행)"
    checked: original
    note: "91–94행이 잠김으로 계량을 끌어올 수 있고 잠김이라는 조건이 퇴화를 막는다고 적고, 97–102행이 계량을 보존하는 미분동형을 isometry 라 한다. 증명은 적지 않는다. 이 사이트는 거리를 보존하는 사상과 구별하려고 리만 등거리사상이라 부른다."
  - ref: martelli-geometric-topology
    loc: "1.2.11 Isometries, Definition 1.2.17, p.22; 1.2.12 Local isometries, p.22"
    checked: original
    note: "출처의 국소 등거리사상은 점마다 열린 근방이 있어 그 위에서 상으로 가는 등거리사상이 되는 사상이다. 이 항목은 차원이 같고 계량을 보존하는 사상으로 정의하고, 두 정의가 같다는 것을 (1)의 (ii)로 증명한다."
  - ref: bishop-riemannian-geometry
    loc: "4.5 Isometries, p.25; 4.6 Induced semi-Riemannian metrics, p.26"
    checked: original
    note: "출처는 준리만 다양체에서 계량을 보존하는 미분동형을 isometry 라 하고, 단사를 요구하지 않는 것을 isometric immersion 이라 하며 그 조건을 끌어온 계량이 처음 계량과 같다는 식으로 적는다. 잠김으로 끌어온 것이 리만 계량이라는 것은 p.26에 있다. (2)의 첫 문장의 한쪽과 (i)에 해당한다."
  - ref: chua-differential-geometry
    loc: "Curvature 소절 (원고 4054–4066행)"
    checked: original
    note: "계량을 보존하는 미분동형을 isometry 라 하고, 점마다 근방과 그 근방에서 열린집합으로 가는 isometry 가 있을 때 국소적으로 등거리라고 한다. 뒤의 것은 두 다양체의 관계로 정의되어 있고, 이 항목은 사상의 성질로 정의한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $N'$, $N''$, $m$, $m'$, $m''$은 자연수이다. 리만 다양체 $(M, g)$, 성분 $g^\psi_{ij}$, 행렬 $G_\psi$, 노름 $|v|_g$는 [[riemannian-metric|리만 계량]]의 것이고, 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 접공간은 [[tangent-space-of-a-manifold|다양체의 접공간]], 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]], 잠김은 [[immersions-and-embeddings|잠김과 매장]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 것이다. $M \subseteq \mathbb{R}^N$은 $m$차원, $M' \subseteq \mathbb{R}^{N'}$은 $m'$차원, $M'' \subseteq \mathbb{R}^{N''}$은 $m''$차원 다양체이고, $g$, $g'$, $g''$은 차례로 그 위의 리만 계량이며, $F : M \to M'$은 매끄럽다.

**계량을 보존하는 사상.** 모든 $p \in M$과 $v, w \in T_pM$에서
$$
g'_{F(p)}(d_pF(v), d_pF(w)) = g_p(v, w)
$$
이면 $F$가 **계량을 보존한다**고 한다. $F$가 계량을 보존하고 $m = m'$이면 $F$를 **국소 등거리사상**(local isometry)이라 하고, $F$가 계량을 보존하는 매끄러운 미분동형이면 $F$를 **리만 등거리사상**(Riemannian isometry)이라 한다. 리만 등거리사상 $M \to M'$이 있으면 $(M, g)$와 $(M', g')$이 **등거리**라 한다.

**끌어온 계량.** $p \in M$과 $v, w \in T_pM$에 대하여
$$
\begin{aligned}
&(F^*g')_p(v, w) \\
&\quad = g'_{F(p)}(d_pF(v), d_pF(w))
\end{aligned}
$$
로 쓴다. 아래 (2)에 의해 $F$가 잠김이면 $F^*g'$은 $M$ 위의 리만 계량이고, 이것을 $F$로 **끌어온 계량**(pullback metric)이라 한다.

다음이 성립한다.

1. (계량을 보존하면 잠김이다)
   - (i) $F$가 계량을 보존하는 것은 정확히 모든 $p \in M$과 $v \in T_pM$에서 $|d_pF(v)|_{g'} = |v|_g$일 때이다. 이때 $F$는 잠김이다. $M \ne \emptyset$이면 $m \le m'$이다.
   - (ii) $m = m'$이라 하자. $F$가 국소 등거리사상인 것은 정확히, 모든 $p \in M$에 대하여 $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 $F(M_0)$가 $M'$에서 열린집합이고 $x$에서의 값이 $F(x)$인 함수 $M_0 \to F(M_0)$가 리만 등거리사상일 때이다. 여기서 $M_0$와 $F(M_0)$에는 제한한 계량([[riemannian-metric-examples|리만 계량의 예]]의 (1)의 (ii))을 준다.
   - (iii) $M \ne \emptyset$이고 $F$가 리만 등거리사상이면 $F$는 국소 등거리사상이다.
2. (끌어온 계량) $F^*g'$이 $M$ 위의 리만 계량인 것은 정확히 $F$가 잠김일 때이다. $F$가 잠김이면 다음이 성립한다.
   - (i) $M$ 위의 리만 계량 $g$에 대하여 $F : (M, g) \to (M', g')$이 계량을 보존하는 것은 정확히 $g = F^*g'$일 때이다.
   - (ii) $\psi$가 $M$의 국소 매개화이면 $u$에서 $\psi$에 대한 $F^*g'$의 $(i, j)$ 성분은 $g'_{F(\psi(u))}\bigl(\partial_i(F \circ \psi)(u), \partial_j(F \circ \psi)(u)\bigr)$이다.
   - (iii) $F$가 매끄러운 미분동형이면 $F : (M, F^*g') \to (M', g')$은 리만 등거리사상이다.
3. (합성, 역, 제한)
   - (i) $F : M \to M'$과 $F' : M' \to M''$이 계량을 보존하면 $F' \circ F$도 그렇다. 둘이 국소 등거리사상이면 $F' \circ F$도, 둘이 리만 등거리사상이면 $F' \circ F$도 그렇다. 항등사상은 리만 등거리사상이고, 리만 등거리사상의 역함수는 리만 등거리사상이다.
   - (ii) $L \subseteq M$이 차원이 자연수인 다양체이고 $F$가 계량을 보존하면, $F|_L : (L, g|_L) \to (M', g')$은 계량을 보존한다. 특히 포함사상 $(L, g|_L) \to (M, g)$는 계량을 보존한다. $L$이 $M$에서 열린집합이고 $F$가 국소 등거리사상이면 $F|_L$도 국소 등거리사상이다. $L' \subseteq M'$이 차원이 자연수인 다양체이고 $F(M) \subseteq L'$이며 $F$가 계량을 보존하면 $F : (M, g) \to (L', g'|_{L'})$도 계량을 보존한다.
   - (iii) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $U$에 $u$에서의 행렬이 $G_\psi(u)$인 계량(리만 계량의 예의 (3)의 (i))을 주면, $\psi : U \to \psi(U)$는 리만 등거리사상이다. $\psi(U)$에는 $g$를 제한한 계량을 준다.
4. (열린 사상) $F$가 국소 등거리사상이면 $M$에서 열린 모든 $W$에 대하여 $F(W)$는 $M'$에서 열린집합이다. 국소 등거리사상이 전단사이면 리만 등거리사상이다.
:::

:::english
Let $(M, g)$, $(M', g')$, $(M'', g'')$ be Riemannian manifolds of positive dimensions $m$, $m'$, $m''$ and let $F : M \to M'$ be smooth.

**Metric-preserving maps.** $F$ **preserves the metric** if $g'_{F(p)}(d_pF(v), d_pF(w)) = g_p(v, w)$ for all $p \in M$ and $v, w \in T_pM$. If $F$ preserves the metric and $m = m'$, $F$ is a **local isometry**; if $F$ is a smooth diffeomorphism preserving the metric, $F$ is a **Riemannian isometry**. If there is a Riemannian isometry $M \to M'$, $(M, g)$ and $(M', g')$ are **isometric**.

**Pullback metric.** For $p \in M$ and $v, w \in T_pM$ write $(F^*g')_p(v, w) = g'_{F(p)}(d_pF(v), d_pF(w))$. By (2), if $F$ is an immersion then $F^*g'$ is a Riemannian metric on $M$, called the **pullback metric** under $F$.

1. (Metric-preserving maps are immersions)
   - (i) $F$ preserves the metric if and only if $|d_pF(v)|_{g'} = |v|_g$ for all $p \in M$ and $v \in T_pM$. In that case $F$ is an immersion, and $m \le m'$ if $M \ne \emptyset$.
   - (ii) Let $m = m'$. Then $F$ is a local isometry if and only if every $p \in M$ lies in a relatively open $M_0 \subseteq M$ such that $F(M_0)$ is open in $M'$ and $F : M_0 \to F(M_0)$ is a Riemannian isometry, where $M_0$ and $F(M_0)$ carry the restricted metrics.
   - (iii) If $M \ne \emptyset$, a Riemannian isometry $F$ is a local isometry.
2. (Pullback) $F^*g'$ is a Riemannian metric on $M$ if and only if $F$ is an immersion. Let $F$ be an immersion.
   - (i) For a Riemannian metric $g$ on $M$, $F : (M, g) \to (M', g')$ preserves the metric if and only if $g = F^*g'$.
   - (ii) For a local parametrization $\psi$ of $M$, the $(i, j)$ component of $F^*g'$ with respect to $\psi$ at $u$ is $g'_{F(\psi(u))}(\partial_i(F \circ \psi)(u), \partial_j(F \circ \psi)(u))$.
   - (iii) If $F$ is a smooth diffeomorphism, $F : (M, F^*g') \to (M', g')$ is a Riemannian isometry.
3. (Composition, inverse, restriction)
   - (i) If $F : M \to M'$ and $F' : M' \to M''$ preserve the metric, so does $F' \circ F$; if both are local isometries, or both are Riemannian isometries, so is $F' \circ F$. The identity is a Riemannian isometry, and the inverse of a Riemannian isometry is a Riemannian isometry.
   - (ii) If $L \subseteq M$ is a manifold of positive dimension and $F$ preserves the metric, so does $F|_L : (L, g|_L) \to (M', g')$. In particular the inclusion $(L, g|_L) \to (M, g)$ preserves the metric. If $L$ is open in $M$ and $F$ is a local isometry, so is $F|_L$. If $L' \subseteq M'$ is a manifold of positive dimension with $F(M) \subseteq L'$ and $F$ preserves the metric, then $F : (M, g) \to (L', g'|_{L'})$ preserves the metric too.
   - (iii) If $\psi : U \to \mathbb{R}^N$ is a local parametrization of $M$ and $U$ carries the metric with matrix $G_\psi(u)$ at $u$, then $\psi : U \to \psi(U)$ is a Riemannian isometry, where $\psi(U)$ carries the restriction of $g$.
4. (Open maps) If $F$ is a local isometry, $F(W)$ is open in $M'$ for every $W$ open in $M$. A bijective local isometry is a Riemannian isometry.
:::

## 직관

종이에 그린 그림을 구기거나 늘이지 않고 말아서 원기둥에 붙이면, 그림 위의 짧은 화살표의 길이와 두 화살표 사이의 각은 그대로입니다. 이런 사상이 계량을 보존하는 사상입니다. 종이를 여러 번 감으면 원기둥의 한 점에 종이의 여러 점이 겹치지만, 작은 조각마다 보면 여전히 한 겹이고 길이가 그대로입니다. 이것이 국소 등거리사상입니다. 겹치지도 빠지지도 않으면 리만 등거리사상이고, 이때 두 다양체는 계량에 관한 한 같은 것입니다.

끌어온 계량은 거꾸로 생각한 것입니다. 사상이 먼저 있고 도착한 쪽에만 자가 있을 때, 화살표를 옮겨 놓고 그곳의 자로 재기로 합니다. 이 방법이 계량을 주지 못하는 것은 어떤 화살표가 $0$으로 눌리는 때뿐이므로, 필요한 조건은 잠김입니다.

여기서 보존하는 것은 접벡터의 길이입니다. 두 점 사이의 거리를 보존하는지는 다른 물음입니다.

## 증명

:::idea
길이를 보존하면 극화 항등식으로 내적을 보존한다. $0$이 아닌 벡터의 길이는 양수이므로 미분은 단사이고, 차원이 같으면 역함수 정리를 쓸 수 있다. 끌어온 것의 매끄러움은 $F \circ \psi$를 따른 접벡터의 내적으로 본다.
:::

:::hint
$F^*g'$의 조건 가운데 $F$가 잠김이 아니면 깨지는 것은 무엇인가?
:::

:::proof
아래에서 "계량 (n)"은 [[riemannian-metric|리만 계량]], "미분 (n)"은 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 번호이다.

**(1).** (i) 계량을 보존하면 $v = w$로 두어 노름의 등식을 얻는다. 거꾸로 노름의 등식이 성립하면 $d_pF$가 선형이므로 [[norm-in-inner-product-space|내적공간의 노름]]의 (6)의 극화 항등식에 의해 내적의 등식이 성립한다. 이때 $v \ne 0$이면 $|d_pF(v)|_{g'} = |v|_g > 0$이므로 $d_pF(v) \ne 0$이고 $d_pF$는 단사이다. $p \in M$이 있으면 $m = \dim T_pM \le \dim T_{F(p)}M' = m'$이다.

(iii) $M \ne \emptyset$이므로 미분 (4)에 의해 $m = m'$이다.

(ii) $F$가 국소 등거리사상이고 $p \in M$이라 하자. $d_pF$는 단사이고 두 접공간의 차원이 같으므로 동형사상이다. 미분 (5)에 의해 $p$를 품고 $M$에서 열린 $M_0$가 있어 $F(M_0)$는 $M'$에서 열린집합이고 $F : M_0 \to F(M_0)$는 매끄러운 미분동형이다. $x \in M_0$에서 $T_xM_0 = T_xM$이고 미분의 값도 같으므로([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5), 미분 (2)) 이 사상은 계량을 보존한다. 거꾸로 점마다 그런 $M_0$가 있으면 $d_pF$는 $M_0$에서 계산해도 같으므로 모든 점에서 등식이 성립한다.

**(2).** $(F^*g')_p$는 선형사상 $d_pF$와 내적 $g'_{F(p)}$로 만든 것이므로 쌍선형이고 대칭이며 $(F^*g')_p(v, v) = |d_pF(v)|_{g'}^2 \ge 0$이다. 이것이 모든 $v \ne 0$에서 양수인 것은 정확히 $d_pF$가 단사일 때이다. 따라서 모든 $p$에서 내적인 것은 정확히 $F$가 잠김일 때이고, $F$가 잠김이 아니면 $F^*g'$은 리만 계량이 아니다.

$\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이면 미분 (7)에 의해 $d_{\psi(u)}F(\partial_i\psi(u)) = \partial_i(F \circ \psi)(u)$이므로 (ii)의 식이 성립한다. $F \circ \psi : U \to M'$과 $\partial_i(F \circ \psi) : U \to \mathbb{R}^{N'}$은 매끄럽고 $\partial_i(F \circ \psi)(u) \in T_{F(\psi(u))}M'$이므로, 계량 (3)의 (iii)에 의해 이 성분은 매끄럽다. 따라서 $F$가 잠김이면 $F^*g'$은 리만 계량이다.

(i)은 두 정의를 견준 것이고, (iii)은 미분동형이 잠김이라는 것(미분 (4))과 (i)에서 나온다.

**(3).** (i) 연쇄법칙(미분 (3))에 의해 $d_p(F' \circ F) = d_{F(p)}F' \circ d_pF$이므로 노름을 두 번 보존한다. 차원의 조건과 미분동형이라는 조건도 합성에서 지켜진다. $F$가 리만 등거리사상이면 미분 (4)에 의해 $d_{F(p)}(F^{-1}) = (d_pF)^{-1}$이므로, $w \in T_{F(p)}M'$에서 $|(d_pF)^{-1}(w)|_g = |w|_{g'}$이다. 항등사상의 미분은 항등사상이다.

(ii) $p \in L$이면 $T_pL \subseteq T_pM$이고 $d_p(F|_L)$은 $d_pF$의 제한이다(미분 (2)). 따라서 $v \in T_pL$의 노름은 그대로 보존된다. 포함사상은 항등사상의 제한이다. $L$이 $M$에서 열린집합이면 $L$의 차원은 $m$이다. 마지막 문장에서 $F$를 $L'$으로의 사상으로 보아도 미분의 값은 같고, $T_{F(p)}L'$의 벡터의 노름을 $g'|_{L'}$으로 재어도 $g'$으로 잰 것과 같다.

(iii) $\psi : U \to \psi(U)$는 국소 매개화, 그래프, 방정식의 (3)에 의해 매끄러운 미분동형이다. $u \in U$, $h \in \mathbb{R}^m$이면 계량 (2)의 (i)에 의해 $|D\psi(u)h|_g^2 = \langle G_\psi(u)h, h \rangle$이고, 오른쪽은 $U$의 계량으로 잰 $h$의 노름의 제곱이다.

**(4).** $W$가 $M$에서 열려 있고 $p \in W$라 하자. $F|_W$는 (3)의 (ii)에 의해 국소 등거리사상이므로 (1)의 (ii)에 의해 $p$를 품는 $M_0 \subseteq W$가 있어 $F(M_0)$는 $M'$에서 열린집합이고 $F(M_0) \subseteq F(W)$이다. 따라서 $F(W)$의 모든 점이 $F(W)$에 포함되는 열린집합에 든다.

$F$가 전단사인 국소 등거리사상이라 하자. $p \in M$마다 (1)의 (ii)의 $M_0$에 대하여 $F(M_0)$는 $F(p)$를 품고 $M'$에서 열려 있으며, 그 위에서 $F^{-1}$은 미분동형 $M_0 \to F(M_0)$의 역이므로 매끄럽다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)에 의해 $F^{-1}$은 매끄럽고, $F$는 계량을 보존하는 미분동형이다.
:::

## 예시와 반례

:::example[직선을 원에 감기]
$\mathbb{R}^1$과 $\mathbb{S}^1$에 유도 계량을 주고 $F(te_1) = (\cos t, \sin t)$라 합시다. $d_{te_1}F(e_1) = (-\sin t, \cos t)$의 노름은 $1$이고 두 다양체의 차원은 $1$이므로 $F$는 국소 등거리사상입니다. 그러나 $F(0) = F(2\pi e_1)$이므로 단사가 아니고, 따라서 리만 등거리사상이 아닙니다.
:::

:::example[상반공간의 확대]
$a > 0$이고 $F : \mathsf{U}^n \to \mathsf{U}^n$, $F(x) = ax$라 합시다. $\mathsf{U}^n$의 계량 $p_n^{-2}\langle v, w \rangle$으로 재면 $F(p)$에서 $|d_pF(v)|_g = \lVert av \rVert / (ap_n) = \lVert v \rVert / p_n = |v|_g$입니다. $F$의 역은 $a^{-1}$배이므로 $F$는 리만 등거리사상입니다. 유도 계량으로 재면 $F$는 길이를 $a$배로 바꾸므로, $a \ne 1$이면 리만 등거리사상이 아닙니다.
:::

:::counterexample[계량을 보존하지만 국소 등거리사상은 아닌 것]
$F : \mathbb{R}^1 \to \mathbb{R}^2$, $F(te_1) = (t, 0)$은 유도 계량을 보존합니다. 차원이 다르므로 국소 등거리사상이 아니고, 상은 $\mathbb{R}^2$에서 열린집합이 아닙니다.
:::

:::counterexample[미분동형이지만 계량을 보존하지 않는 것]
유도 계량을 준 $\mathbb{R}^1$에서 $F(te_1) = (t + t^3)e_1$은 매끄러운 미분동형이지만 $|d_{te_1}F(e_1)| = 1 + 3t^2$이므로 $t \ne 0$에서 길이를 늘입니다. 끌어온 계량은 $(F^*g)_{te_1}(v, w) = (1 + 3t^2)^2v_1w_1$이고, 이 계량을 정의역에 주면 $F$는 리만 등거리사상이 됩니다.
:::

## 확인 질문

:::check[국소 등거리사상은 전사인가?]
아닐 수 있습니다. 유도 계량을 주면 $\{te_1 : 0 < t < 1\}$에서 $\mathbb{R}^1$로 가는 포함사상은 국소 등거리사상이지만 전사가 아닙니다. (4)가 말하는 것은 상이 열린집합이라는 것까지입니다.
:::

:::check[콤팩트이고 공집합이 아닌 $M$에서 연결인 $M'$으로 가는 국소 등거리사상은 전사인가?]
전사입니다. 상 $F(M)$은 (4)에 의해 $M'$에서 열려 있고, 콤팩트 집합의 연속 상이므로 콤팩트이고 따라서 $M'$에서 닫혀 있습니다. $F(M) \ne \emptyset$이고 $M'$이 연결이므로 $F(M) = M'$입니다.
:::
