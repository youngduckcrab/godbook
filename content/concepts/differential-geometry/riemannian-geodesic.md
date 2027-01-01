---
title: 리만 측지선
title_en: Geodesics of a Riemannian Manifold
aliases: [측지선, 측지선 벡터장, 최대 측지선, 리만 다양체의 측지선, geodesic, geodesic vector field, maximal geodesic]
kind: theorem
field: differential-geometry
msc: ["53C22", "53B20"]
level: undergrad
summary: 속도 벡터의 공변미분이 0인 곡선을 측지선이라 한다. 측지선은 일정한 속력으로 움직이고, 한 점과 그 점에서의 속도를 정하면 가장 긴 측지선이 정확히 하나 정해진다. 접벡터의 집합 위의 벡터장 하나가 모든 측지선을 적분곡선으로 준다는 것과, 국소 등거리사상이 측지선을 측지선으로 옮긴다는 것을 증명한다.
requires: [riemannian-metric, levi-civita-connection, connection-on-a-manifold, covariant-derivative-along-a-map, length-in-a-riemannian-metric, tangent-bundle-of-a-manifold, flow-on-a-manifold, tangent-vector-field-on-a-manifold, interval, smooth-manifold-in-rn, isometry-of-riemannian-manifolds, riemannian-metric-examples, geodesic-on-a-parametrized-surface, derivative-and-monotonicity, local-parametrization-of-a-manifold, connection-of-a-submanifold, tangent-space-of-a-manifold, connection-examples]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절 (원고 529–559행, 577–592행, 613–628행)"
    checked: original
    note: "출처는 속도 벡터의 공변미분이 0인 곡선으로 측지선을 정의하고, 좌표의 방정식에서 초깃값으로 측지선이 정해진다는 것을 상미분방정식의 정리로 설명한다. 속력이 일정하다는 것의 증명에서는 속도를 곡선 근방의 벡터장으로 늘려 쓰고, 이 항목은 곡선을 따른 공변미분을 바로 쓴다. 시각을 상수배한 측지선의 공식은 연쇄법칙과 유일성으로 증명한다. 그 진술의 초기 속도 자리에는 a 대신 기준점과 같은 글자 p 가 적혀 있고(614행), 증명은 초기 속도를 a 로 쓴다."
  - ref: chua-differential-geometry
    loc: "Geodesics and parallel transport 소절 (원고 3695–3727행)"
    checked: original
    note: "출처는 일반적인 접속에 대해 측지선을 정의하고, 좌표의 방정식을 계산한 뒤 짧은 시각의 존재와 유일성을 적는다."
  - ref: martelli-geometric-topology
    loc: "Definition 1.2.5, p.16; Theorem 1.2.7, p.17"
    checked: original
    note: "출처는 속력이 일정하고 국소적으로 거리를 이루는 곡선을 측지선이라 정의하므로 이 항목의 정의와 출발점이 다르다. 한 점과 속도가 가장 긴 측지선을 하나 정한다는 것은 증명 없이 적는다."
  - ref: bishop-riemannian-geometry
    loc: "3.24 Geodesics, Theorem 3.8, p.18–19; Remark 3.23, p.22; 4.5 Isometries, p.25; Corollary 6.15, p.43"
    checked: original
    note: "Theorem 3.8 이 짧은 시각의 존재와 유일성, 열린구간에서 정의된 최대 측지선을 적고 벡터장에 대한 같은 정리에서 얻는다. 벡터장은 틀의 다발 위에 있고, 이 항목의 (3)은 접벡터의 집합 위의 벡터장을 쓴다. Remark 3.23 은 상수가 아닌 측지선을 다시 매겨 측지선이 되는 것은 일차 변환뿐이라고 적는다. (5)는 그 가운데 일차 변환이면 측지선이라는 쪽이다. 등거리사상이 측지선을 측지선으로 보낸다는 말은 p.25에, 부분다양체의 측지선을 가속도가 직교한다는 조건으로 적은 것은 Corollary 6.15에 있다. 뒤의 것에서 큰 다양체가 유클리드 공간인 경우가 (7)이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
리만 계량 $g$와 노름 $|v|_g$는 [[riemannian-metric|리만 계량]], 레비치비타 접속은 [[levi-civita-connection|레비치비타 접속]], 크리스토펠 기호 $\Gamma^{\psi,k}_{ij}$는 [[connection-on-a-manifold|접속]], 곡선을 따른 공변미분 $\nabla_t$는 [[covariant-derivative-along-a-map|사상을 따른 공변미분]], 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 것이다. 접벡터의 집합 $TM$, 사영 $\pi$, 국소 매개화 $\psi$가 주는 $TM$의 국소 매개화 $\Psi$는 [[tangent-bundle-of-a-manifold|접벡터의 집합은 다양체이다]]의 것이고, 적분곡선과 최대 적분곡선은 [[flow-on-a-manifold|접벡터장의 적분곡선과 흐름]]의 것이다. 매끄러운 접벡터장 $X$를 매개화로 옮긴 벡터장은 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]], [[interval|구간]]은 점을 둘 이상 갖는 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 리만 계량, $\nabla$는 그 레비치비타 접속이다.

**측지선.** $I$가 구간이고 $\gamma : I \to M$이 매끄러우며 모든 $t \in I$에서
$$
\nabla_t\gamma'(t) = 0
$$
이면 $\gamma$를 $g$의 **리만 측지선**(geodesic), 줄여서 측지선이라 한다. 수 $|\gamma'(t)|_g$를 $t$에서의 **속력**이라 한다.

다음이 성립한다. 아래에서 $I$는 구간이고 $\gamma : I \to M$은 매끄럽다.

1. (좌표의 방정식) $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $\gamma(I) \subseteq \psi(U)$이며 $c = \psi^{-1} \circ \gamma : I \to U$의 성분이 $c_1, \dots, c_m$이라 하자. $\gamma$가 측지선인 것은 정확히 모든 $k \in \{1, \dots, m\}$과 모든 $t \in I$에서
   $$
   c_k'' + \sum_{i=1}^{m}\sum_{j=1}^{m} \Gamma^{\psi,k}_{ij}(c)\,c_i'c_j' = 0
   $$
   일 때이다. 여기서 모든 함수의 값은 $t$에서의 것이고 $\Gamma^{\psi,k}_{ij}(c)$는 $\Gamma^{\psi,k}_{ij}(c(t))$이다.
2. (속력과 제한)
   - (i) $\gamma$가 측지선이면 속력은 상수 $\sigma$이고, $a < b$인 $a, b \in I$에서 $\ell_g(\gamma|_{[a, b]}) = \sigma(b - a)$이다. 측지선의 속도가 한 시각에 $0$이면 그 측지선은 상수 곡선이다.
   - (ii) 상수 곡선은 측지선이고, 측지선을 $I$에 포함되는 구간으로 제한한 것은 측지선이다. 모든 $t \in I$에 대하여 $t$를 품고 $I$에서 열린 구간 $I' \subseteq I$가 있어 $\gamma|_{I'}$이 측지선이면 $\gamma$는 측지선이다.
3. (측지선 벡터장) $TM$ 위의 매끄러운 접벡터장 $\mathscr{S}$ 가운데 다음을 만족하는 것이 정확히 하나 있다. 모든 구간 $I$와 모든 매끄러운 $\gamma : I \to M$에 대하여, $\gamma$가 측지선인 것은 정확히 $t$에서의 값이 $\gamma(t) \frown \gamma'(t)$인 곡선 $I \to TM$이 $\mathscr{S}$의 적분곡선일 때이다. 또 $\mathscr{S}$의 모든 적분곡선은 측지선 $\gamma$에서 이렇게 얻은 것이다. $\mathscr{S}$를 $g$의 **측지선 벡터장**(geodesic vector field)이라 한다. $\psi$가 $M$의 국소 매개화이면 $\mathscr{S}$를 $\Psi$로 옮긴 벡터장의 $u \frown h$에서의 값은 $h \frown z(u, h)$이고, $z(u, h) \in \mathbb{R}^m$의 $k$번째 성분은 다음과 같다.
   $$
   -\sum_{i=1}^{m}\sum_{j=1}^{m} \Gamma^{\psi,k}_{ij}(u)h_ih_j
   $$
4. (최대 측지선) $p \in M$, $v \in T_pM$이라 하자. 다음을 만족하는 구간 $I_{p,v}$와 측지선 $\gamma_{p,v} : I_{p,v} \to M$이 정확히 하나 있다.
   - (i) $0 \in I_{p,v}$이고 $\gamma_{p,v}(0) = p$, $\gamma_{p,v}'(0) = v$이다.
   - (ii) $\gamma : I \to M$이 측지선이고 $t_1 \in I$에서 $\gamma(t_1) = p$, $\gamma'(t_1) = v$이면, 모든 $t \in I$에서 $t - t_1 \in I_{p,v}$이고 $\gamma(t) = \gamma_{p,v}(t - t_1)$이다.

   $\gamma_{p,v}$를 $p$에서 속도 $v$로 출발한 **최대 측지선**(maximal geodesic)이라 한다. $I_{p,v}$는 $\mathbb{R}$의 열린집합이다. $p \frown v$에서 출발한 $\mathscr{S}$의 최대 적분곡선은 $I_{p,v}$에서 정의되고 $t$에서의 값이 $\gamma_{p,v}(t) \frown \gamma_{p,v}'(t)$이다. $p$가 분명하면 $I_v$, $\gamma_v$로 쓴다.
5. (시각의 일차 변환) $\gamma$가 측지선이고 $\alpha \ne 0$, $\beta$가 실수이면 $\{t \in \mathbb{R} : \alpha t + \beta \in I\}$ 위에서 $t$에서의 값이 $\gamma(\alpha t + \beta)$인 곡선은 측지선이고 그 속도는 $\alpha\gamma'(\alpha t + \beta)$이다. $p \in M$, $v \in T_pM$이면 다음이 성립한다.
   - (i) 모든 실수 $\alpha$에서 $I_{\alpha v} = \{t \in \mathbb{R} : \alpha t \in I_v\}$이고, 모든 $t \in I_{\alpha v}$에서 $\gamma_{\alpha v}(t) = \gamma_v(\alpha t)$이다.
   - (ii) $s \in I_v$이고 $q = \gamma_v(s)$, $w = \gamma_v'(s)$이면 $I_{q,w} = \{t \in \mathbb{R} : s + t \in I_v\}$이고, 모든 $t \in I_{q,w}$에서 $\gamma_{q,w}(t) = \gamma_v(s + t)$이다.
6. (계량을 바꿀 때) $(M', g')$도 차원이 $m$인 리만 다양체이고 $F : M \to M'$이 [[isometry-of-riemannian-manifolds|국소 등거리사상]]이면, $\gamma$가 $g$의 측지선인 것은 정확히 $F \circ \gamma$가 $g'$의 측지선일 때이다. $c > 0$이 실수이면 $cg$의 측지선은 $g$의 측지선과 같다.
7. (유도 계량) $g$가 [[riemannian-metric-examples|유도 계량]]이면, $\gamma$가 측지선인 것은 정확히 모든 $t \in I$와 모든 $w \in T_{\gamma(t)}M$에서 $\langle \gamma''(t), w \rangle = 0$일 때이다. 여기에 더해 $N = 3$, $m = 2$이고 (1)의 $\psi$와 $c$가 있으면, $\gamma$가 측지선인 것은 정확히 $c$가 정칙 매개 곡면 $\psi$의 [[geodesic-on-a-parametrized-surface|매개 곡면의 측지선]]일 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$ and Levi-Civita connection $\nabla$. Intervals have at least two points.

A smooth curve $\gamma : I \to M$ on an interval $I$ is a **geodesic** of $g$ if $\nabla_t\gamma'(t) = 0$ for all $t \in I$. The number $|\gamma'(t)|_g$ is its speed at $t$.

Below $I$ is an interval and $\gamma : I \to M$ is smooth.

1. (Equation in coordinates) Let $\psi : U \to \mathbb{R}^N$ be a local parametrization with $\gamma(I) \subseteq \psi(U)$ and $c = \psi^{-1} \circ \gamma$. Then $\gamma$ is a geodesic if and only if $c_k'' + \sum_{i,j} \Gamma^{\psi,k}_{ij}(c)c_i'c_j' = 0$ on $I$ for all $k$.
2. (Speed and restriction)
   - (i) A geodesic has constant speed $\sigma$, and $\ell_g(\gamma|_{[a, b]}) = \sigma(b - a)$ for $a < b$ in $I$. A geodesic whose velocity vanishes at one time is constant.
   - (ii) Constant curves are geodesics, and so are restrictions of geodesics to intervals in $I$. If every $t \in I$ lies in an interval $I' \subseteq I$, open in $I$, such that $\gamma|_{I'}$ is a geodesic, then $\gamma$ is a geodesic.
3. (Geodesic vector field) There is exactly one smooth tangent vector field $\mathscr{S}$ on $TM$ such that, for every interval $I$ and smooth $\gamma : I \to M$, $\gamma$ is a geodesic if and only if the curve $t \to \gamma(t) \frown \gamma'(t)$ is an integral curve of $\mathscr{S}$. Every integral curve of $\mathscr{S}$ arises in this way. $\mathscr{S}$ is called the **geodesic vector field** of $g$. For a local parametrization $\psi$, the field $\mathscr{S}$ carried over by $\Psi$ has at $u \frown h$ the value $h \frown z(u, h)$, where the $k$th component of $z(u, h)$ is $-\sum_{i,j}\Gamma^{\psi,k}_{ij}(u)h_ih_j$.
4. (Maximal geodesics) For $p \in M$ and $v \in T_pM$ there are exactly one interval $I_{p,v}$ and one geodesic $\gamma_{p,v} : I_{p,v} \to M$ such that
   - (i) $0 \in I_{p,v}$, $\gamma_{p,v}(0) = p$ and $\gamma_{p,v}'(0) = v$;
   - (ii) if $\gamma : I \to M$ is a geodesic with $\gamma(t_1) = p$ and $\gamma'(t_1) = v$ for some $t_1 \in I$, then $t - t_1 \in I_{p,v}$ and $\gamma(t) = \gamma_{p,v}(t - t_1)$ for all $t \in I$.

   $\gamma_{p,v}$ is the **maximal geodesic** starting at $p$ with velocity $v$. $I_{p,v}$ is open in $\mathbb{R}$. The maximal integral curve of $\mathscr{S}$ starting at $p \frown v$ is defined on $I_{p,v}$ and has the value $\gamma_{p,v}(t) \frown \gamma_{p,v}'(t)$ at $t$. If $p$ is clear we write $I_v$ and $\gamma_v$.
5. (Affine changes of time) If $\gamma$ is a geodesic and $\alpha \ne 0$, $\beta$ are real, then the curve with value $\gamma(\alpha t + \beta)$ on $\{t \in \mathbb{R} : \alpha t + \beta \in I\}$ is a geodesic with velocity $\alpha\gamma'(\alpha t + \beta)$. Let $p \in M$ and $v \in T_pM$.
   - (i) For every real $\alpha$, $I_{\alpha v} = \{t \in \mathbb{R} : \alpha t \in I_v\}$ and $\gamma_{\alpha v}(t) = \gamma_v(\alpha t)$ for $t \in I_{\alpha v}$.
   - (ii) If $s \in I_v$, $q = \gamma_v(s)$ and $w = \gamma_v'(s)$, then $I_{q,w} = \{t \in \mathbb{R} : s + t \in I_v\}$ and $\gamma_{q,w}(t) = \gamma_v(s + t)$ for $t \in I_{q,w}$.
6. (Changing the metric) If $(M', g')$ also has dimension $m$ and $F : M \to M'$ is a local isometry, then $\gamma$ is a geodesic of $g$ if and only if $F \circ \gamma$ is a geodesic of $g'$. For real $c > 0$ the metrics $cg$ and $g$ have the same geodesics.
7. (Induced metric) If $g$ is the induced metric, then $\gamma$ is a geodesic if and only if $\langle \gamma''(t), w \rangle = 0$ for all $t \in I$ and $w \in T_{\gamma(t)}M$. If moreover $N = 3$, $m = 2$ and $\psi$, $c$ are as in (1), then $\gamma$ is a geodesic if and only if $c$ is a geodesic of the regular parametrized surface $\psi$.
:::

## 직관

평지에서 눈을 감고 똑바로 걷는 사람을 생각해 봅시다. 이 사람은 속도를 왼쪽으로도 오른쪽으로도 바꾸지 않고, 빠르게도 느리게도 하지 않습니다. 굽은 땅 위에서도 같은 일을 할 수 있습니다. 땅이 굽어서 생기는 변화는 어쩔 수 없지만, 땅 안에서 느끼기에 속도가 변하지 않게 걸을 수는 있습니다. 공변미분은 땅 안에서 느끼는 변화를 재는 것이므로, 속도의 공변미분이 $0$인 곡선이 바로 이런 걸음입니다.

곡면이 공간 안에 있고 계량이 유도 계량이면 (7)이 이 그림을 확인해 줍니다. 가속도가 있더라도 모두 곡면에 수직이어서, 곡면 안의 방향으로는 조금도 꺾이지 않습니다.

좌표로 쓰면 측지선의 조건은 위치의 이계 미분방정식입니다. 이계 방정식은 위치와 속도를 함께 미지수로 삼으면 일계 방정식이 됩니다. 위치와 속도를 함께 적은 것이 $TM$의 점이므로, 측지선을 찾는 일은 $TM$ 위에서 벡터장 하나를 따라 흐르는 일로 바뀝니다((3)). 그러면 흐름에 관한 정리를 모두 쓸 수 있습니다. 출발점과 처음 속도만 정하면 그다음 길이 모두 정해진다는 (4)도 여기서 나옵니다.

두 배로 빠르게 출발하면 같은 길을 두 배 빠르게 갑니다. 그래서 시각 $t$에 닿는 점은 절반의 속도로 출발해 시각 $2t$에 닿는 점과 같습니다. (5)의 (i)이 이것을 말합니다.

## 증명

:::idea
좌표의 방정식을 위치와 속도에 대한 일계 방정식으로 고치면 $TM$의 매개화마다 벡터장이 생긴다. 그 값은 그 점을 지나는 측지선의 위치와 속도를 미분한 것이므로 매개화에 따르지 않는다. 나머지는 적분곡선의 존재와 유일성을 측지선의 말로 옮기면 된다. 속력이 일정하다는 것은 내적을 공변미분으로 미분하는 공식에서 나온다.
:::

:::hint
$|\gamma'|_g^2 = g(\gamma', \gamma')$을 미분해 보라.
:::

:::hint
$TM$의 두 매개화가 준 벡터장이 같은지 보려면, 한쪽 방정식의 해가 다른 쪽 방정식의 해이기도 하다는 것을 쓴다.
:::

:::proof
"공변미분 (n)"은 사상을 따른 공변미분, "접벡터 (n)"은 접벡터의 집합은 다양체이다, "흐름 (n)"은 접벡터장의 적분곡선과 흐름의 번호이다.

**(1).** 공변미분 (2)에서 $f = \gamma$, $V = \gamma'$으로 둔다. $\gamma' = \sum_k c_k'(\partial_k\psi \circ c)$이므로 $\nu_k = c_k'$이고, $\nabla_t\gamma'$의 $\partial_k\psi \circ c$의 계수는 진술의 식의 왼쪽이다. $\partial_1\psi(c(t)), \dots, \partial_m\psi(c(t))$는 일차독립이므로 $\nabla_t\gamma' = 0$인 것은 정확히 이 계수가 모두 $0$일 때이다.

**(2).** (i) $\nabla$는 $g$와 맞으므로 공변미분 (3)에 의해
$$
\bigl(g(\gamma', \gamma')\bigr)' = 2g(\nabla_t\gamma', \gamma') = 0
$$
이다. 구간에서 도함수가 $0$인 함수는 상수이므로([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)) $|\gamma'|_g$는 상수 $\sigma$이다. 길이의 식은 상수 $\sigma$를 적분한 것이다. 한 시각에 속도가 $0$이면 $\sigma = 0$이고, $\gamma' = 0$이므로 $\gamma$는 상수이다.

(ii) 상수 곡선은 $\gamma' = 0$이고 $\nabla_t0 = 0$이다. 공변미분은 $I$에서 열린 구간으로 제한해도 같고(공변미분 (1)의 (나)), 일반적인 부분구간으로 제한해도 같다(공변미분 (5)에서 $h$를 포함사상으로 둔다). 둘째와 셋째 주장은 여기서 나온다.

**(3).** $\psi : U \to \mathbb{R}^N$이 국소 매개화라 하자. 열린집합 $U \frown \mathbb{R}^m \subseteq \mathbb{R}^{2m}$에서 $Z_\psi(u \frown h) = h \frown z(u, h)$로 둔다. $\Gamma^{\psi,k}_{ij}$가 매끄러우므로 $Z_\psi$는 매끄럽다. 다음을 먼저 보인다. $I$는 구간이다.

(가) $c : I \to U$와 $h : I \to \mathbb{R}^m$에 대하여 $a = c \frown h$가 $Z_\psi$의 적분곡선이면, $\gamma = \psi \circ c$는 측지선이고 모든 $t \in I$에서 $\Psi(a(t)) = \gamma(t) \frown \gamma'(t)$이다. 거꾸로 $\gamma : I \to M$이 측지선이고 $\gamma(I) \subseteq \psi(U)$이며 $c = \psi^{-1} \circ \gamma$이면 $c \frown c'$은 $Z_\psi$의 적분곡선이다.

앞의 것을 보자. 적분곡선은 매끄럽고(흐름 (3)) $c' = h$, $h' = z(c, h)$이다. 따라서 $c$는 (1)의 방정식을 만족하고 $\gamma$는 측지선이다. $\Psi(c \frown c') = \gamma \frown \gamma'$은 접벡터 (3)의 (ii)이다. 거꾸로는 (1)의 방정식을 $(c')' = z(c, c')$으로 읽은 것이다.

이제 $p \frown v \in TM$이라 하고 $\psi(u) = p$인 국소 매개화 $\psi$를 잡아 $v = D\psi(u)h$라 하자. $u \frown h$에서 출발한 $Z_\psi$의 최대 적분곡선을 $a$라 하고(흐름 (3)), (가)가 주는 측지선을 $\gamma$라 하면 $\gamma(0) = p$, $\gamma'(0) = v$이다. $\gamma \frown \gamma' = \Psi \circ a$를 $0$에서 미분하면
$$
\begin{aligned}
&(\gamma \frown \gamma')'(0) \\
&\quad = D\Psi(u \frown h)Z_\psi(u \frown h)
\end{aligned}
$$
이다. 오른쪽을 $\mathscr{S}(p \frown v)$로 정하자. 이것이 $\psi$를 고르는 데 따르지 않는다는 것을 보인다. $\psi_2$가 $\psi_2(u_2) = p$인 다른 국소 매개화이고 $v = D\psi_2(u_2)h_2$라 하자. $\gamma$는 연속이므로 $0$을 품는 어떤 열린구간에서 $\gamma$의 값은 $\psi_2$의 상에 든다. 거기서 (가)의 뒷부분을 $\psi_2$에 쓰면 $\Psi_2^{-1} \circ (\gamma \frown \gamma')$은 $Z_{\psi_2}$의 적분곡선이고 $0$에서의 값이 $u_2 \frown h_2$이다. 따라서 $(\gamma \frown \gamma')'(0)$은 $\psi_2$로 정한 값과도 같다.

$\mathscr{S}(\Psi(u \frown h)) = D\Psi(u \frown h)Z_\psi(u \frown h)$는 $T(TM)$의 점이고, $u \frown h$에 대하여 매끄럽다. $TM$의 모든 점은 이런 $\Psi$의 상에 드므로 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (5)에 의해 $\mathscr{S}$는 매끄러운 접벡터장이고, $\mathscr{S}$를 $\Psi$로 옮긴 벡터장은 $Z_\psi$이다.

$\gamma : I \to M$이 매끄럽고 $t_0 \in I$라 하자. $t_0$을 품고 $I$에서 열린 구간 $I'$을 $\gamma(I')$이 한 국소 매개화 $\psi$의 상에 포함되도록 잡는다. 흐름 (1)에 의해 $I'$에서 $\gamma \frown \gamma'$이 $\mathscr{S}$의 적분곡선인 것은 정확히 $\Psi^{-1} \circ (\gamma \frown \gamma') = c \frown c'$이 $Z_\psi$의 적분곡선일 때이고, (가)에 의해 이것은 정확히 $\gamma|_{I'}$이 측지선일 때이다. 적분곡선이라는 것도 측지선이라는 것도 이런 $I'$마다 확인하면 되므로((2)의 (ii)) 필요충분조건을 얻는다. $w : I \to TM$이 $\mathscr{S}$의 아무 적분곡선이면 $\gamma = \pi \circ w$라 하자. 위와 같은 $I'$에서 $\Psi^{-1} \circ w = c \frown h$는 $Z_\psi$의 적분곡선이고, (가)에 의해 $w = \gamma \frown \gamma'$이고 $\gamma$는 측지선이다.

마지막으로 $\mathscr{S}'$도 같은 성질을 갖는다고 하자. 위에서 본 대로 $p \frown v$마다 $\gamma(0) = p$, $\gamma'(0) = v$인 측지선 $\gamma$가 있으므로 $\mathscr{S}'(p \frown v) = (\gamma \frown \gamma')'(0) = \mathscr{S}(p \frown v)$이다.

**(4).** $p \frown v$에서 출발한 $\mathscr{S}$의 최대 적분곡선을 $\theta : J \to TM$이라 하고 $I_{p,v} = J$, $\gamma_{p,v} = \pi \circ \theta$로 둔다. (3)에 의해 $\gamma_{p,v}$는 측지선이고 $\theta = \gamma_{p,v} \frown \gamma_{p,v}'$이므로 (i)이 성립한다. (ii)의 $\gamma$에 대하여 $\gamma \frown \gamma'$은 $t_1$에서의 값이 $p \frown v$인 적분곡선이므로 흐름 (3)의 (ii)에서 결론이 나온다. 두 구간과 측지선이 모두 (i)과 (ii)를 만족하면 서로의 (ii)에 $t_1 = 0$으로 넣어 둘이 같다. $J$가 열린집합이라는 것도 흐름 (3)이다.

**(5).** $h(t) = \alpha t + \beta$라 하고 $\delta = \gamma \circ h$라 하자. 연쇄법칙에 의해 $\delta' = \alpha(\gamma' \circ h)$이고, 공변미분 (5)에 의해 $\nabla_t\delta' = \alpha^2(\nabla_s\gamma') \circ h = 0$이다.

(i) $\alpha = 0$이면 $\gamma_0$은 값이 $p$인 상수 곡선이고 $I_0 = \mathbb{R}$이다. $0 \in I_v$이므로 오른쪽 집합도 $\mathbb{R}$이고 $\gamma_v(0) = p$이다. $\alpha \ne 0$이라 하자. 앞부분에 의해 $L = \{t : \alpha t \in I_v\}$ 위에서 $t$에서의 값이 $\gamma_v(\alpha t)$인 곡선은 $0$에서의 값이 $p$, 속도가 $\alpha v$인 측지선이다. (4)의 (ii)에 의해 $L \subseteq I_{\alpha v}$이고 $L$에서 $\gamma_{\alpha v}(t) = \gamma_v(\alpha t)$이다. 같은 것을 $\alpha v$와 $\alpha^{-1}$에 쓰면 $\alpha^{-1}s \in I_{\alpha v}$인 모든 $s$가 $I_v$에 든다. 곧 $I_{\alpha v} \subseteq L$이다.

(ii) $p \frown v$에서 출발한 $\mathscr{S}$의 최대 적분곡선의 $s$에서의 값이 $q \frown w$이므로 흐름 (4)이다.

**(6).** $(F \circ \gamma)' = dF(\gamma')$이므로 공변미분 (6)에 의해 $\nabla'_t(F \circ \gamma)' = dF(\nabla_t\gamma')$이다. $d_{\gamma(t)}F$는 단사이므로 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이다. $cg$의 레비치비타 접속은 $\nabla$이므로(레비치비타 접속의 (5)의 (ii)) 측지선의 조건도 같다.

**(7).** [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 $\nabla_t\gamma'(t)$는 $\gamma''(t)$를 $T_{\gamma(t)}M$으로 직교사영한 것이다. 이것이 $0$인 것은 정확히 $\gamma''(t)$가 $T_{\gamma(t)}M$과 직교할 때이다. $N = 3$, $m = 2$이면 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (7)에 의해 $\psi$는 정칙 매개 곡면이고 $\psi$의 $c(t)$에서의 접평면은 $T_{\gamma(t)}M$이므로, 앞의 조건은 매개 곡면의 측지선의 정의와 같다.
:::

## 예시와 반례

:::example[평면의 직선]
$\mathbb{R}^2$에 유도 계량을 주면 접공간이 $\mathbb{R}^2$ 전체이므로 (7)의 조건은 $\gamma'' = 0$입니다. 측지선은 $\gamma(t) = p + tv$ 꼴의 곡선이고, $v = 0$이면 한 점에 머뭅니다. $I_{p,v} = \mathbb{R}$입니다.
:::

:::example[극좌표로 본 직선]
같은 직선을 극좌표로 적어 봅시다. [[connection-examples|접속과 평행 운반의 예]]의 (2)에서 $f(r) = r$이면 (1)의 방정식은
$$
\begin{aligned}
&r'' - r(\theta')^2 = 0, \\
&\theta'' + \frac{2}{r}r'\theta' = 0
\end{aligned}
$$
입니다. 둘째 식에 $r^2$을 곱하면 $(r^2\theta')' = 0$입니다. 직선 $\gamma(t) = (1, t)$에서는 $r = \sqrt{1 + t^2}$이고 $\theta' = 1/(1 + t^2)$이어서 $r^2\theta' = 1$입니다. $r'' = (1 + t^2)^{-3/2}$이므로 첫째 식도 맞습니다. 직선인데도 $r''$은 $0$이 아닙니다.
:::

:::counterexample[길은 같아도 속력이 변하면 측지선이 아니다]
$\gamma(t) = (t^3, 0)$은 평면의 직선 위를 움직이지만 $\gamma''(t) = (6t, 0)$이므로 측지선이 아닙니다. 속력 $3t^2$이 일정하지 않습니다. 측지선은 점의 집합이 아니라 시각까지 정해진 곡선입니다.
:::

:::counterexample[일정한 속력만으로는 부족하다]
평면에서 단위원을 도는 $\gamma(t) = (\cos t, \sin t)$의 속력은 늘 $1$입니다. 그러나 $\gamma''(t) = -\gamma(t)$가 $0$이 아니므로 평면의 측지선이 아닙니다. (2)의 (i)의 거꾸로는 성립하지 않습니다. 한편 $M$을 단위원 자신으로 두면 $\gamma''(t)$가 원의 접선과 직교하므로 같은 곡선이 측지선입니다. 어느 다양체 안에서 보는지에 따라 답이 달라집니다.
:::

## 확인 질문

:::check[측지선이 같은 점을 다른 속도로 두 번 지나는 것은 (4)와 어긋나는가?]
어긋나지 않습니다. (4)는 점과 속도가 모두 같을 때 두 측지선이 시각만 옮긴 것이라고 말합니다. 점만 같고 속도가 다르면 $TM$에서는 서로 다른 점입니다.
:::

:::check[닫힌구간 $[a, b]$에서 정의된 측지선은 언제나 더 긴 구간으로 늘릴 수 있는가?]
예. (4)의 (ii)에서 $t_1 = a$로 두면 이 측지선은 $I_{p,v}$에서 정의된 측지선의 시각을 옮겨 제한한 것입니다. $I_{p,v}$는 열린집합이고 $0$과 $b - a$를 원소로 가지므로, 양쪽으로 조금씩 더 늘릴 수 있습니다.
:::
