---
title: 접벡터의 집합은 다양체이다
title_en: The Tangent Bundle of a Manifold
aliases: [접벡터의 집합, 접다발, 사상의 미분을 모은 사상, tangent bundle, TM]
kind: theorem
field: low-dimensional-topology
msc: ["58A05", "57R22"]
level: undergrad
summary: 다양체의 점과 그 점에서의 접벡터를 이어 붙인 것을 모두 모으면 차원이 두 배인 매끄러운 다양체가 된다. 접벡터장, 곡선의 속도, 매끄러운 사상의 미분이 모두 이 다양체로 가는 매끄러운 사상이 되고, 다양체가 연결이면 접벡터의 집합도 연결이다.
requires: [smooth-manifold-in-rn, smooth-map-on-a-subset, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, tangent-vector-field-on-a-manifold, rn-identifications-and-concatenation, curves-and-mean-value-inequality, chain-rule-along-a-curve, interval, jacobian-matrix, transpose, positive-definite-matrix, rules-for-k-times-continuously-differentiable-maps, open-set-in-metric-space, subspace-topology, components-of-a-manifold, connected-space, path-connected-space, continuous-path, continuous-image-of-connected, compact-space, heine-borel-in-rn, unit-sphere-in-rn]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "The tangent bundle 소절 (원고 877–928행), Tangent bundle 의 정의와 그 아래의 보조정리, 설명 1–3"
    checked: original
    note: "출처는 접공간들의 합집합에 좌표 조각을 주어 추상적인 다양체로 만들고, 좌표를 바꾸는 사상이 매끄럽다는 것을 증명한다. 이 항목은 점과 접벡터를 이어 붙인 벡터로 적어 ℝ²ᴺ 의 부분집합으로 두고, 국소 매개화의 역이 매끄럽다는 것을 직접 보인다. 사영과 (4)의 사상이 매끄럽다는 것은 출처에 증명 없이 적혀 있다."
  - ref: martelli-geometric-topology
    loc: "1.1.6 Tangent and normal bundle, p.11"
    checked: original
    note: "출처는 접공간들의 합집합이 차원이 두 배인 다양체라는 것을 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 직관의 지나친 일반 문장 셋과 출처 메모의 증명 유무를 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이고, 집합 $A$, $B$에 대하여 $A \frown B = \{x \frown y : x \in A,\ y \in B\}$이다. $N$은 자연수, $m$은 $m \ge 1$인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이다.

**접벡터의 집합.**
$$
\begin{aligned}
&TM = \{p \frown v : \\
&\quad p \in M,\ v \in T_pM\} \subseteq \mathbb{R}^{2N}
\end{aligned}
$$
을 $M$의 **접벡터의 집합**이라 한다. 많은 책이 이것을 접다발(tangent bundle)이라 부른다. $p \frown v$는 $p$와 $v$를 정하므로, $TM$의 원소는 접벡터 $v$에 그것이 붙어 있는 점 $p$를 함께 적은 것이다.

**사영과 영벡터.** $p \frown v$를 $p$로 보내는 사상을 $\pi : TM \to M$, $p$를 $p \frown 0_{\mathbb{R}^N}$으로 보내는 사상을 $\zeta : M \to TM$으로 쓴다.

**사상의 미분을 모은 사상.** $P \subseteq \mathbb{R}^{N'}$이 차원이 $1$ 이상인 다양체이고 $F : M \to P$가 매끄러우면
$$
TF(p \frown v) = F(p) \frown d_pF(v)
$$
로 $TF : TM \to TP$를 정한다.

다음이 성립한다.

1. (다양체) $TM$은 $\mathbb{R}^{2N}$ 안의 $2m$차원 다양체이다. $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이면, $u \in U$, $h \in \mathbb{R}^m$에서
   $$
   \Psi(u \frown h) = \psi(u) \frown D\psi(u)h
   $$
   로 정한 $\Psi : U \frown \mathbb{R}^m \to \mathbb{R}^{2N}$은 $TM$의 $2m$차원 국소 매개화이고, 그 상은 $\{p \frown v \in TM : p \in \psi(U)\}$이다.
2. (사영) $\pi$와 $\zeta$는 매끄럽고 $\pi \circ \zeta$는 $M$의 항등사상이다. $W$가 $M$에서 열린집합이면 $TW = \pi^{-1}(W)$이고 이것은 $TM$에서 열린집합이다. $M$이 $\mathbb{R}^N$의 열린집합이면 $TM = M \frown \mathbb{R}^N$이다.
3. (접벡터장과 곡선의 속도)
   - (i) 모든 $p \in M$에서 $X(p) \in T_pM$인 사상 $X : M \to \mathbb{R}^N$이 [[tangent-vector-field-on-a-manifold|매끄러운 접벡터장]]인 것은 정확히 $p$를 $p \frown X(p)$로 보내는 사상 $M \to TM$이 매끄러울 때이다.
   - (ii) $I$가 [[interval|구간]]이고 $\gamma : I \to M$이 매끄러우면, 모든 $t \in I$에서 [[curves-and-mean-value-inequality|미분계수]] $\gamma'(t)$는 $T_{\gamma(t)}M$에 들고 $t$를 $\gamma(t) \frown \gamma'(t)$로 보내는 사상 $I \to TM$은 매끄럽다. $\psi$가 (1)의 것이고 $c : I \to U$가 매끄러우며 $\gamma = \psi \circ c$이면 $\gamma(t) \frown \gamma'(t) = \Psi(c(t) \frown c'(t))$이다.
4. (사상) $TF$는 매끄럽다. $G$가 $P$에서 차원이 $1$ 이상인 다양체로 가는 매끄러운 사상이면 $T(G \circ F) = TG \circ TF$이고, $T(i_M)$은 $TM$의 항등사상이다. $F$가 매끄러운 미분동형이면 $TF$도 매끄러운 미분동형이고 그 역은 $T(F^{-1})$이다.
5. (연결) $M$이 [[connected-space|연결공간]]인 것은 정확히 $TM$이 연결공간일 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of dimension $m \ge 1$. Its **tangent bundle** is
$$
\begin{aligned}
&TM = \{p \frown v : \\
&\quad p \in M,\ v \in T_pM\} \subseteq \mathbb{R}^{2N},
\end{aligned}
$$
where $p \frown v$ denotes concatenation. Let $\pi : TM \to M$ send $p \frown v$ to $p$ and $\zeta : M \to TM$ send $p$ to $p \frown 0$. For a smooth map $F : M \to P$ into a manifold of dimension at least $1$, define $TF : TM \to TP$ by $TF(p \frown v) = F(p) \frown d_pF(v)$.

1. $TM$ is a $2m$-dimensional manifold in $\mathbb{R}^{2N}$. If $\psi : U \to \mathbb{R}^N$ is a local parametrization of $M$, then $\Psi(u \frown h) = \psi(u) \frown D\psi(u)h$ defines a local parametrization $\Psi : U \frown \mathbb{R}^m \to \mathbb{R}^{2N}$ of $TM$ with image $\{p \frown v \in TM : p \in \psi(U)\}$.
2. $\pi$ and $\zeta$ are smooth and $\pi \circ \zeta$ is the identity of $M$. If $W$ is open in $M$, then $TW = \pi^{-1}(W)$, which is open in $TM$. If $M$ is open in $\mathbb{R}^N$, then $TM = M \frown \mathbb{R}^N$.
3. (Vector fields and velocities)
   - (i) A map $X : M \to \mathbb{R}^N$ with $X(p) \in T_pM$ for all $p \in M$ is a smooth tangent vector field if and only if the map $M \to TM$ sending $p$ to $p \frown X(p)$ is smooth.
   - (ii) If $I$ is an interval and $\gamma : I \to M$ is smooth, then $\gamma'(t) \in T_{\gamma(t)}M$ for all $t \in I$, and the map $I \to TM$ sending $t$ to $\gamma(t) \frown \gamma'(t)$ is smooth. If $\psi$ is as in (1), $c : I \to U$ is smooth and $\gamma = \psi \circ c$, then $\gamma(t) \frown \gamma'(t) = \Psi(c(t) \frown c'(t))$.
4. $TF$ is smooth. If $G$ is a smooth map from $P$ to a manifold of dimension at least $1$, then $T(G \circ F) = TG \circ TF$, and $T(i_M)$ is the identity of $TM$. If $F$ is a smooth diffeomorphism, so is $TF$, with inverse $T(F^{-1})$.
5. $M$ is connected if and only if $TM$ is connected.
:::

## 직관

움직이는 물체의 지금 상태를 적으려면 위치만으로는 부족하고 속도도 적어야 합니다. 구면 위를 미끄러지는 물체라면 위치는 구면의 점이고 속도는 그 점에서의 접벡터입니다. 이런 (위치, 속도)의 짝을 모두 모은 것이 $TM$입니다. 위치를 정하는 데 수 $m$개, 속도를 정하는 데 수 $m$개가 들므로 $TM$의 차원은 $2m$입니다.

위치를 빼고 속도만 모으면 안 됩니다. $T_pM$은 모두 $\mathbb{R}^N$의 원점을 지나는 부분공간이라서 서로 겹칩니다. 같은 화살표라도 어느 점에 붙어 있는지가 다르면 다른 상태이므로, 점 $p$를 앞에 붙여 구별합니다.

이렇게 모아 두면 점마다 따로 말하던 것을 사상 하나로 말할 수 있습니다. 접벡터장은 점 $p$에서 $TM$의 점 $p \frown X(p)$를 고르는 사상이고, 곡선은 속도와 함께 적어 $TM$ 안의 곡선이 됩니다. 미분 $d_pF$들도 사상 $TF$ 하나가 됩니다. $TM$이 다시 다양체이므로 그 위에서 미분하고 벡터장을 생각할 수 있다는 것이 (1)의 쓸모입니다.

## 증명

:::idea
$\Psi$의 역을 식으로 적는다. $p = \psi(u)$이고 $v = D\psi(u)h$이면 $h$는 행렬 $D\psi(u)$의 왼쪽 역을 $v$에 곱한 것이고, 그 왼쪽 역은 $u$에 따라 매끄럽게 변한다. 연결은 접벡터를 $0$까지 줄인 다음 $M$ 안에서 움직이면 된다.
:::

:::hint
$B$가 $D\psi(u)$의 행렬이면 $B^TB$는 가역이다. $v = Bh$에서 $h$를 구한다.
:::

:::hint
(4)에서 $F$의 매끄러운 연장 $\tilde{F}$의 전미분으로 $TF$의 매끄러운 연장을 적는다.
:::

:::proof
"매끄 (n)"은 부분집합 위의 매끄러운 사상, "매개 (n)"은 국소 매개화, 그래프, 방정식, "접공간 (n)"은 다양체의 접공간, "미분 (n)"은 다양체 사이의 사상의 미분의 번호이다. $O \subseteq \mathbb{R}^N$이 열린집합이면 $O \frown \mathbb{R}^N$은 $\mathbb{R}^{2N}$의 [[open-set-in-metric-space|열린집합]]이다(ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (v)). $x \frown y$를 $x$나 $y$로 보내는 사상은 선형이므로 매끄럽다(매끄 (4)).

**(1).** $U \frown \mathbb{R}^m$은 $\mathbb{R}^{2m}$의 열린집합이다. $V = \{p \frown v \in TM : p \in \psi(U)\}$라 하자. $\psi(U)$는 $M$에서 [[subspace-topology|열린집합]]이므로 $\psi(U) = O \cap M$인 열린집합 $O \subseteq \mathbb{R}^N$이 있고, $V = TM \cap (O \frown \mathbb{R}^N)$은 $TM$에서 열린집합이다.

$T_{\psi(u)}M = \operatorname{Ran} D\psi(u)$이고(접공간 (2)) $\psi$와 $D\psi(u)$는 단사이므로 $\Psi$는 $U \frown \mathbb{R}^m$에서 $V$로 가는 전단사이다. $D\psi(u)h$의 성분은 $\partial_j\psi$의 성분과 $h_j$의 곱의 합이므로 $\Psi$는 매끄럽다.

$D\psi(u)$의 [[jacobian-matrix|야코비 행렬]]을 $B(u)$라 하자. $B(u)$의 열은 일차독립이므로 [[transpose|전치행렬]] $B(u)^T$와의 곱 $B(u)^TB(u)$는 가역이다([[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (6)의 (i)). $C(u) = (B(u)^TB(u))^{-1}B(u)^T$라 하면 $C(u)B(u)h = h$이고, $C(u)$의 성분은 $u$의 매끄러운 함수이다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)). $p \frown v \in V$이면
$$
\begin{aligned}
&\Psi^{-1}(p \frown v) \\
&\quad = \psi^{-1}(p) \frown C(\psi^{-1}(p))v
\end{aligned}
$$
이다. $\psi^{-1} : \psi(U) \to U$는 매끄러우므로(매개 (3)) 매끄러운 사상의 합성과 연산에 의해 $\Psi^{-1}$은 매끄럽다. 따라서 $\Psi : U \frown \mathbb{R}^m \to V$는 매끄러운 미분동형이고, 매개 (3)에 의해 $\Psi$는 $TM$의 $2m$차원 국소 매개화이다. $M$의 모든 점은 이런 $\psi$의 상에 들므로(매개 (1)) $TM$의 모든 점은 이런 $\Psi$의 상에 든다. 다시 매개 (1)에 의해 $TM$은 $2m$차원 다양체이다.

**(2).** $\pi$는 선형사상을 제한한 것이고, $\zeta$도 선형사상 $x \frown 0_{\mathbb{R}^N}$을 제한한 것이므로 매끄럽다. $\pi(\zeta(p)) = p$이다. $W$가 $M$에서 열린집합이면 $p \in W$에서 $T_pW = T_pM$이므로(접공간 (5)) $TW = \pi^{-1}(W)$이고, $\pi$가 연속이므로 이것은 $TM$에서 열린집합이다. $M$이 $\mathbb{R}^N$의 열린집합이면 모든 $p \in M$에서 $T_pM = \mathbb{R}^N$이다(접공간 (5)).

**(3).** (i) 이어 붙인 사상이 매끄러운 것은 정확히 두 사상이 모두 매끄러울 때이고(매끄 (3)), $M$의 포함사상은 매끄럽다.

(ii) $t_0 \in I$라 하고 $\psi : U \to \mathbb{R}^N$을 $\gamma(t_0)$ 근방의 국소 매개화라 하자. $\gamma$는 연속이므로 $t_0$을 품는 열린구간 $J$가 있어 $\gamma(I \cap J) \subseteq \psi(U)$이다. $\psi^{-1} \circ \gamma$는 $I \cap J$ 위에서 매끄러우므로, $J$를 줄여 $J$ 위의 매끄러운 사상 $c : J \to U$로서 $I \cap J$에서 $\psi \circ c = \gamma$인 것을 잡을 수 있다. $t \in I \cap J$이면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해
$$
\gamma'(t) = D\psi(c(t))c'(t)
$$
이다. $I \cap J$는 구간이고 그 끝점에서의 미분계수도 이 식으로 정해진다. 오른쪽은 $T_{\gamma(t)}M$에 들고, $\gamma(t) \frown \gamma'(t) = \Psi(c(t) \frown c'(t))$의 오른쪽은 $J$ 위의 매끄러운 사상이다. $t_0$은 아무것이나 되므로 $I$ 위의 사상으로 매끄럽다. 마지막 주장은 같은 식이다.

**(4).** $p_0 \in M$이라 하고 $\tilde{F} : O \to \mathbb{R}^{N'}$을 $F$의 $p_0$ 근방에서의 매끄러운 연장이라 하자. $p \in O \cap M$이면 $\tilde{F}$는 $p$ 근방에서의 매끄러운 연장이기도 하므로 미분 (1)에 의해 $v \in T_pM$에서 $d_pF(v) = D\tilde{F}(p)v$이다. 따라서 $x \frown y$를 $\tilde{F}(x) \frown D\tilde{F}(x)y$로 보내는 $O \frown \mathbb{R}^N$ 위의 매끄러운 사상이 $TF$의 연장이다. $p_0$은 아무것이나 되므로 $TF$는 매끄럽다.

연쇄법칙(미분 (3))에 의해
$$
\begin{aligned}
&TG(TF(p \frown v)) \\
&\quad = G(F(p)) \frown d_{F(p)}G(d_pF(v)) \\
&\quad = T(G \circ F)(p \frown v)
\end{aligned}
$$
이고, 항등사상의 미분은 항등사상이므로 $T(i_M)$은 항등사상이다. $F$가 매끄러운 미분동형이면 $TF$와 $T(F^{-1})$의 두 합성이 모두 항등사상이고 둘 다 매끄럽다.

**(5).** $TM$이 연결공간이면 $M = \pi(TM)$도 연결공간이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). 거꾸로 $M$이 연결공간이라 하자. $M = \emptyset$이면 $TM = \emptyset$은 연결공간이다. $M \ne \emptyset$이면 $q \in M$을 하나 잡는다. $p \frown v \in TM$이라 하자. $T_pM$은 부분공간이므로 $s \in [0, 1]$을 $p \frown (1 - s)v$로 보내는 사상은 $p \frown v$에서 $\zeta(p)$로 가는 $TM$의 [[continuous-path|연속 경로]]이다. $M$의 두 점은 $M$ 안의 연속 경로로 이을 수 있으므로([[components-of-a-manifold|다양체의 연결 성분]]의 (1)) $p$에서 $q$로 가는 연속 경로에 $\zeta$를 합성하면 $\zeta(p)$에서 $\zeta(q)$로 가는 연속 경로이다. 둘을 이으면 $TM$의 모든 점이 $\zeta(q)$와 이어진다. 그러므로 [[path-connected-space|경로연결 공간]]의 (2)와 (3)에 의해 $TM$은 연결공간이다.
:::

## 예시와 반례

:::example[원의 접벡터의 집합은 원기둥과 같다]
[[unit-sphere-in-rn|단위원]] $\mathbb{S}^1 \subseteq \mathbb{R}^2$에서 $T_x\mathbb{S}^1$은 $x$와 수직인 벡터 전체이므로
$$
\begin{aligned}
&T\mathbb{S}^1 = \{x \frown v \in \mathbb{R}^4 : \\
&\quad x_1^2 + x_2^2 = 1, \\
&\quad x_1v_1 + x_2v_2 = 0\}
\end{aligned}
$$
입니다. $x$에서의 단위 접벡터를 $\tau(x) = (-x_2, x_1)$이라 하면 $v = s\,\tau(x)$인 실수 $s$가 하나씩 있습니다. $x \frown v$를 $x \frown se_1$로, 곧 $x \frown \langle v, \tau(x) \rangle e_1$로 보내는 사상은 $T\mathbb{S}^1$에서 원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1 \subseteq \mathbb{R}^3$으로 가는 매끄러운 미분동형이고, 그 역은 $x \frown se_1$을 $x \frown s\,\tau(x)$로 보냅니다.
:::

:::example[포물선의 접벡터의 집합]
$M = \{(a, a^2) : a \in \mathbb{R}\} \subseteq \mathbb{R}^2$의 국소 매개화 $\psi(ae_1) = (a, a^2)$ 하나로 $M$ 전체가 덮입니다. (1)의 식은
$$
\Psi(a, h) = (a,\ a^2,\ h,\ 2ah)
$$
이고, $TM$은 이 식의 값 전체인 $\mathbb{R}^4$ 안의 $2$차원 다양체입니다. $a$를 고정하고 $h$만 움직이면 직선이지만, $h$를 고정하고 $a$를 움직이면 포물선입니다.
:::

:::counterexample[콤팩트인 다양체라도 접벡터의 집합은 콤팩트가 아니다]
$\mathbb{S}^1$은 [[compact-space|콤팩트]]이지만 $T\mathbb{S}^1$은 콤팩트가 아닙니다. 점 $(1, 0)$에서의 접벡터 $(0, s)$는 $s$를 얼마든지 크게 할 수 있으므로 $T\mathbb{S}^1$은 유계가 아닙니다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). 공집합이 아닌 모든 $M$에서 같습니다. $m \ge 1$이므로 $T_pM$에는 $0$이 아닌 벡터가 있고 그 상수배가 모두 들어 있기 때문입니다.
:::

:::counterexample[점을 적지 않고 접벡터만 모으면]
$\mathbb{S}^1$의 접공간 $T_x\mathbb{S}^1$을 점 $x$를 적지 않고 합집합으로 모으면 $\mathbb{R}^2$ 전체가 됩니다. $0$이 아닌 벡터 $v$는 그것과 수직인 두 점 $x$, $-x$의 접공간에 모두 들고, 영벡터는 모든 접공간에 듭니다. 그래서 벡터만 보고는 어느 점에 붙은 것인지 알 수 없고, 사영 $\pi$를 정할 수 없습니다.
:::

:::counterexample[단사인 사상의 $TF$가 단사가 아닌 예]
$F : \mathbb{R}^1 \to \mathbb{R}^1$이 $F(te_1) = t^3e_1$이면 $F$는 전단사이고 매끄럽습니다. 그러나 $0$에서의 미분이 $0$이므로 모든 실수 $s$에서 $TF(0 \frown se_1) = 0 \frown 0$입니다. $F$의 역이 매끄럽지 않아서 (4)의 마지막 문장을 쓸 수 없는 경우입니다.
:::

## 확인 질문

:::check[$TM$에 이 구성을 한 번 더 한 $T(TM)$은 몇 차원 다양체인가?]
$4m$차원이다. (1)에 의해 $TM$은 $\mathbb{R}^{2N}$ 안의 $2m$차원 다양체이고 $2m \ge 1$이므로, (1)을 $TM$에 다시 쓰면 $T(TM) \subseteq \mathbb{R}^{4N}$은 $2 \cdot 2m$차원 다양체이다.
:::

:::check[$F : M \to P$가 상수 사상이면 $TF$는 상수 사상인가?]
그렇다. $F$의 값이 $q$이면 모든 $p \in M$에서 $d_pF = 0$이므로 $TF(p \frown v) = q \frown 0$이다.
:::
