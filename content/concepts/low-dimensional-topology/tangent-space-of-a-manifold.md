---
title: 다양체의 접공간
title_en: "The Tangent Space of a Manifold"
aliases: ["접공간", "접벡터", "다양체의 차원", "tangent space", "tangent vector"]
kind: definition
field: low-dimensional-topology
msc: ["57R40", "58A05"]
level: undergrad
summary: "점 p 를 지나 다양체 M 안에 머무는 매끄러운 곡선의 속도 전체를 M 의 p 에서의 접공간이라 한다. m차원 부분공간이라는 것, 매개화의 전미분의 상이자 방정식의 전미분의 핵이라는 것, 차원이 하나뿐이라는 것, 곱과 열린 부분집합의 접공간을 진술한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, curves-and-mean-value-inequality, kernel-and-range, subspace, basis, regular-parametrized-surface, tangent-plane-of-parametrized-surface, chain-rule-along-a-curve, diffeomorphism-of-open-sets, isomorphism-and-bases, dimension-of-subspace, rank-nullity-theorem, dimension]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 2.10, p. 46"
    checked: original
    note: "출처는 국소 매개화 ψ 의 전미분의 상으로 접공간을 정하고 매개화에 무관함을 보인다. 이 항목은 M 안의 곡선의 속도 전체로 정하고 매개화의 상이라는 것은 (2)로 증명한다. (3)의 핵으로 쓰는 식은 출처의 같은 보조정리에 있다. (4)의 차원의 유일성은 접공간의 차원으로 증명한다. 출처는 p. 42 에서 열린집합의 차원 불변성으로 말한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Tangent Spaces, p. 7; Tangent Vectors, Redux 와 Definition 1.4.2, p. 9"
    checked: original
    note: "출처는 접공간을 차트로 정한 뒤(p. 7), 점을 지나는 매끄러운 곡선들의 동치류로 다시 정한다(p. 9). 곡선의 속도로 정하는 이 항목의 길과 같은 발상이다. 출처의 다양체는 추상 다양체이므로 두 곡선이 같은 접벡터를 준다는 것을 매끄러운 함수와의 합성의 미분계수로 말하고, 이 항목은 ℝᴺ 안의 속도 벡터를 그대로 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, $m$차원 다양체, 펴는 미분동형, 부분공간 $E_m^N$, 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이며, 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 것이다. 곡선의 미분계수 $\gamma'(t)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 핵 $\operatorname{Ker}$와 상 $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이며 $p \in M$이다.

**다양체 안의 곡선.** $\varepsilon$이 양수이고 $\gamma : (-\varepsilon, \varepsilon) \to \mathbb{R}^N$이 매끄러우며 모든 $t$에서 $\gamma(t) \in M$이고 $\gamma(0) = p$이면, $\gamma$를 $p$를 지나는 $M$ 안의 매끄러운 곡선이라 한다.

**접공간.** $p$를 지나는 $M$ 안의 매끄러운 곡선 $\gamma$의 속도 $\gamma'(0)$ 전체의 집합
$$
\begin{aligned}
&T_pM = \{\gamma'(0) : \\
&\quad \gamma \text{는 } p \text{를 지나는 } \\
&\quad M \text{ 안의 매끄러운 곡선}\}
\end{aligned}
$$
을 $M$의 $p$에서의 **접공간**(tangent space)이라 하고, 그 원소를 $p$에서의 **접벡터**(tangent vector)라 한다. $T_pM$은 $\mathbb{R}^N$의 부분집합이고, 점 $p$를 지나도록 옮긴 집합이 아니다.

다음이 성립한다.

1. (부분공간) $\Phi : W \to W'$이 $p$에서 $M$을 $m$차원으로 펴는 미분동형이면
   $$
   \begin{aligned}
   &T_pM = \{v \in \mathbb{R}^N : \\
   &\quad D\Phi(p)v \in E_m^N\}
   \end{aligned}
   $$
   이다. 따라서 $T_pM$은 $\mathbb{R}^N$의 [[subspace|부분공간]]이고 $\dim T_pM = m$이다.
2. (매개화로) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이며 $\psi(u) = p$이면 $T_pM = \operatorname{Ran} D\psi(u)$이다. 따라서 $D\psi(u)e_1, \dots, D\psi(u)e_m$은 $T_pM$의 [[basis|기저]]이다.
3. (방정식으로) $m < N$이고 $W \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이며 $g : W \to \mathbb{R}^{N-m}$이 매끄럽고, 모든 $x \in W \cap M$에서 $g(x) = 0_{\mathbb{R}^{N-m}}$이며 $Dg(p)$가 전사이면 $T_pM = \operatorname{Ker} Dg(p)$이다.
4. (차원은 하나뿐이다) $M$이 $\ell$차원 다양체이기도 하면 $\ell = m$이다. 그래서 공집합이 아닌 다양체 $M$의 **차원**(dimension) $\dim M$을 $m$으로 정한다.
5. (특별한 경우) $m = 0$이면 $T_pM = \{0_{\mathbb{R}^N}\}$이고, $m = N$이면 $T_pM = \mathbb{R}^N$이다. $L \subseteq \mathbb{R}^N$이 다양체이고 $p \in M \subseteq L$이면 $T_pM \subseteq T_pL$이며, 여기에 더해 $M$이 $L$에서 열린집합이면 $T_pM = T_pL$이다.
6. (곱) $L \subseteq \mathbb{R}^{N'}$이 다양체이고 $q \in L$이면 $T_{p \frown q}(M \frown L) = \{v \frown w : v \in T_pM,\ w \in T_qL\}$이다.
7. (곡면론의 접평면과 같다) $N = 3$, $m = 2$이고 $\psi : U \to \mathbb{R}^3$이 $M$의 $2$차원 국소 매개화이며 $\psi(u) = p$라 하자. 그러면 $\psi$는 [[regular-parametrized-surface|정칙 매개 곡면]]이고, [[tangent-plane-of-parametrized-surface|접평면]]의 뜻으로 $\psi$의 $u$에서의 접평면 $T_u\psi$는 $T_pM$과 같다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold and $p \in M$. A smooth curve in $M$ through $p$ is a smooth $\gamma : (-\varepsilon, \varepsilon) \to \mathbb{R}^N$ with values in $M$ and $\gamma(0) = p$. The **tangent space** $T_pM$ is the set of all velocities $\gamma'(0)$ of such curves; its elements are the **tangent vectors** at $p$. It is a subset of $\mathbb{R}^N$ and is not translated to pass through $p$.

1. (Subspace) If $\Phi$ flattens $M$ to dimension $m$ at $p$, then $T_pM = \{v : D\Phi(p)v \in E_m^N\}$. So $T_pM$ is a linear subspace of $\mathbb{R}^N$ of dimension $m$.
2. (By a parametrization) If $m \ge 1$ and $\psi$ is a local parametrization with $\psi(u) = p$, then $T_pM = \operatorname{Ran} D\psi(u)$, and $D\psi(u)e_1, \dots, D\psi(u)e_m$ is a basis of it.
3. (By equations) If $m < N$, $W$ is an open set containing $p$, and $g : W \to \mathbb{R}^{N-m}$ is smooth, vanishes on $W \cap M$ and has $Dg(p)$ surjective, then $T_pM = \operatorname{Ker} Dg(p)$.
4. (Uniqueness of the dimension) If $M$ is also an $\ell$-dimensional manifold, then $\ell = m$. The **dimension** $\dim M$ of a nonempty manifold is defined to be $m$.
5. (Special cases) $T_pM = \{0\}$ if $m = 0$ and $T_pM = \mathbb{R}^N$ if $m = N$. If $L \subseteq \mathbb{R}^N$ is a manifold with $p \in M \subseteq L$, then $T_pM \subseteq T_pL$, with equality if $M$ is open in $L$.
6. (Products) $T_{p \frown q}(M \frown L) = \{v \frown w : v \in T_pM, w \in T_qL\}$.
7. (Agreement with surface theory) For $N = 3$, $m = 2$, a local parametrization $\psi$ with $\psi(u) = p$ is a regular parametrized surface, and its tangent plane $T_u\psi$ equals $T_pM$.
:::

## 직관

점 $p$에 선 사람이 $M$을 벗어나지 않고 떠날 수 있는 속도를 모두 모은 것이 접공간입니다. 둘레의 공간에서는 어느 방향으로나 떠날 수 있지만, $M$ 위에 머물려면 속도가 제한됩니다. 그 속도들이 벡터공간을 이룬다는 것은 정의에서 바로 보이지 않습니다. 두 곡선의 속도를 더한 것이 다시 $M$ 안의 곡선의 속도가 되는지 알 수 없기 때문입니다. 펴는 미분동형으로 옮기면 $M$이 좌표 부분공간이 되고, 거기서는 분명합니다.

속도만 쓴 정의이므로 $T_pM$은 매개화나 방정식을 어떻게 골랐는지와 상관이 없습니다. (2)와 (3)은 계산하는 두 길입니다. 매개변수가 있으면 편도함수들이 기저가 되고, 방정식이 있으면 그 전미분의 핵을 풉니다.

## 증명

:::idea
펴는 미분동형 $\Phi$는 $M$ 안의 곡선을 $E_m^N$ 안의 곡선으로 옮기고, 연쇄법칙이 속도를 $D\Phi(p)$로 옮긴다. $E_m^N$ 안에서는 어떤 벡터든 직선의 속도이다. (2)와 (3)은 한쪽 포함만 보이고 차원을 견준다. (4)는 $T_pM$의 정의에 $m$이 들어 있지 않다는 것에서 나온다.
:::

:::hint
$v \in \mathbb{R}^N$이 $D\Phi(p)v \in E_m^N$을 만족할 때, 속도가 $v$인 $M$ 안의 곡선을 직선 $\Phi(p) + tD\Phi(p)v$에서 만들어 보라.
:::

:::proof
$p$를 지나는 $M$ 안의 매끄러운 곡선의 성분은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (8)의 (i)에 의해 무한 번 미분가능하므로 $\gamma'(0)$이 있고 $\gamma$는 연속이다. $p$를 품는 열린집합 $W$가 주어지면 $\varepsilon$을 줄여 모든 $\gamma(t) \in W$이게 할 수 있고, 이렇게 줄여도 $\gamma'(0)$은 그대로이다.

**(1).** $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이고 값이 모두 $W$에 든다고 하자. $\delta = \Phi \circ \gamma$의 값은 $\Phi(W \cap M) \subseteq E_m^N$에 들므로 $m < j \le N$이면 $\delta_j = 0$이고 $\delta_j'(0) = 0$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $\delta'(0) = D\Phi(p)\gamma'(0)$이므로 $D\Phi(p)\gamma'(0) \in E_m^N$이다.

거꾸로 $w = D\Phi(p)v \in E_m^N$이라 하자. $y = \Phi(p) \in W' \cap E_m^N$이고 $W'$은 열린집합이므로, $r > 0$이 있어 $|t| < r$이면 $y + tw \in W'$이다. $y + tw \in E_m^N$이므로 $\gamma(t) = \Phi^{-1}(y + tw)$는 $W \cap M$의 점이다. $\gamma : (-r, r) \to \mathbb{R}^N$은 매끄럽고 $\gamma(0) = p$이다. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (1)에 의해 $D\Phi^{-1}(y) = D\Phi(p)^{-1}$이므로 $\gamma'(0) = D\Phi(p)^{-1}w = v$이다.

따라서 등식이 성립한다. $T_pM$은 가역 선형사상 $D\Phi(p)^{-1}$에 의한 $E_m^N$의 상이므로 $\mathbb{R}^N$의 부분공간이고, $E_m^N$의 기저 $e_1, \dots, e_m$의 상이 기저이므로([[isomorphism-and-bases|동형사상과 기저]]의 (1)과 [[kernel-and-range|핵과 상]]의 (2)) 차원은 $m$이다.

**(2).** $h \in \mathbb{R}^m$이면 어떤 $r > 0$에 대하여 $|t| < r$에서 $u + th \in U$이고, $\gamma(t) = \psi(u + th)$는 $p$를 지나는 $M$ 안의 매끄러운 곡선이며 $\gamma'(0) = D\psi(u)h$이다. 따라서 $\operatorname{Ran} D\psi(u) \subseteq T_pM$이다. $D\psi(u)$는 단사이므로 $D\psi(u)e_1, \dots, D\psi(u)e_m$은 일차독립이고 $\operatorname{Ran} D\psi(u)$를 생성한다. 곧 $\operatorname{Ran} D\psi(u)$의 차원은 $m$이고, [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 $\operatorname{Ran} D\psi(u) = T_pM$이다.

**(3).** $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이고 값이 $W$에 들면 $g(\gamma(t)) = 0_{\mathbb{R}^{N-m}}$이므로 미분하여 $Dg(p)\gamma'(0) = 0_{\mathbb{R}^{N-m}}$을 얻는다. 따라서 $T_pM \subseteq \operatorname{Ker} Dg(p)$이다. $Dg(p)$가 전사이므로 [[rank-nullity-theorem|차원 정리]]에 의해 핵의 차원은 $N - (N - m) = m$이고, 부분공간의 차원의 (5)에 의해 둘은 같다.

**(4).** $M$이 $\ell$차원 다양체이면 (1)에 의해 $\dim T_pM = \ell$이다. $T_pM$의 정의는 집합 $M$과 점 $p$만 쓰므로 같은 부분공간이고, 차원은 하나이므로 $\ell = m$이다.

**(5).** 처음 둘은 (1)의 차원과 [[dimension|차원]]의 (3), 부분공간의 차원의 (3)에서 나온다. $M \subseteq L$이면 $M$ 안의 곡선은 $L$ 안의 곡선이므로 $T_pM \subseteq T_pL$이다. $M = O \cap L$인 열린집합 $O$가 있으면, $p$를 지나는 $L$ 안의 매끄러운 곡선은 $\varepsilon$을 줄여 값이 $O$에 들게 할 수 있고 이것은 $M$ 안의 곡선이다.

**(6).** $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 다양체이다. $\mathbb{R}^{N+N'}$의 값을 갖는 곡선은 $\gamma(t) = \alpha(t) \frown \beta(t)$로 하나로 쓰이고, 부분집합 위의 매끄러운 사상의 (3)에 의해 $\gamma$가 매끄러운 것은 $\alpha$와 $\beta$가 매끄러운 것과 같으며 $\gamma'(0) = \alpha'(0) \frown \beta'(0)$이다. $\gamma$가 $p \frown q$를 지나는 $M \frown L$ 안의 곡선이면 $\alpha$, $\beta$는 각각 $p$를 지나는 $M$ 안의, $q$를 지나는 $L$ 안의 곡선이다. 거꾸로 두 곡선 $\alpha$, $\beta$가 있으면 $\varepsilon$을 둘 가운데 작은 쪽으로 줄여 이어 붙인다.

**(7).** $\psi$는 연속미분가능하고 모든 $D\psi(u)$가 단사이므로 [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 정칙 매개 곡면이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $T_u\psi = \operatorname{Ran} D\psi(u)$이고, (2)에 의해 이것은 $T_pM$이다.
:::

## 예시와 반례

:::example[포물선의 접공간]
$M = \{x \in \mathbb{R}^2 : x_2 = x_1^2\}$에서 $g(x) = (x_2 - x_1^2)e_1$은 $\mathbb{R}^2$ 위에서 매끄럽고 $Dg(p)v = (v_2 - 2p_1v_1)e_1$이므로 모든 $p$에서 전사입니다. (3)에 의해 $p = (a, a^2)$에서
$$
\begin{aligned}
T_pM &= \{v \in \mathbb{R}^2 : v_2 = 2av_1\} \\
&= \{t(1, 2a) : t \in \mathbb{R}\}
\end{aligned}
$$
입니다. $u$에서의 값이 $(u_1, u_1^2)$인 매개화로 계산해도 편도함수가 $(1, 2a)$이므로 같은 직선이 나옵니다. 이 직선은 원점을 지나고, $p$를 지나는 접선은 이것을 $p$만큼 옮긴 것입니다.
:::

:::counterexample[다양체가 아니면 속도들이 부분공간을 이루지 않을 수 있다]
$X = \{x \in \mathbb{R}^2 : x_1x_2 = 0\}$에서 원점을 지나고 $X$ 안에 머무는 매끄러운 곡선의 속도에는 $e_1$과 $e_2$가 있지만 $e_1 + e_2$는 없습니다. $\gamma_1(t)\gamma_2(t) = 0$이고 $\gamma_1(0) = \gamma_2(0) = 0$이면, $t \ne 0$에서 $t^{-1}\gamma_1(t) \cdot t^{-1}\gamma_2(t) = 0$이므로 $t$를 $0$으로 보내 $\gamma_1'(0)\gamma_2'(0) = 0$을 얻기 때문입니다. 속도 전체의 집합은 $X$ 자신이고 덧셈에 닫혀 있지 않습니다. (1)은 다양체라는 가정에 기댑니다.
:::

:::counterexample[방정식의 전미분이 전사가 아니면 핵은 접공간보다 클 수 있다]
$M = \{x \in \mathbb{R}^2 : x_1 = 0\}$은 $1$차원 다양체이고 모든 점에서 접공간이 $M$ 자신입니다. $g(x) = x_1^2e_1$도 $M$ 위에서 $0$이지만 $M$의 점에서 $Dg(p)$는 영사상이어서 핵이 $\mathbb{R}^2$입니다. (3)에서 $Dg(p)$가 전사라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$v \in T_pM$이면 $p + v \in M$인가?]
그렇지 않을 수 있습니다. 포물선 $M = \{x \in \mathbb{R}^2 : x_2 = x_1^2\}$의 점 $p = (0, 0)$에서 $v = (1, 0)$은 접벡터이지만 $p + v = (1, 0)$은 $M$의 점이 아닙니다. 접벡터는 출발하는 속도이고, 그 속도로 곧장 가면 $M$을 벗어날 수 있습니다.
:::

:::check[곡선 $\gamma$의 속도가 $\gamma'(0) = 0_{\mathbb{R}^N}$이어도 되는가?]
됩니다. 정의는 $\gamma'(0)$이 영벡터가 아닐 것을 요구하지 않습니다. 상수 곡선 $\gamma(t) = p$가 있으므로 영벡터는 언제나 접벡터입니다. $m = 0$이면 $p$의 근방에서 $M$의 점이 $p$뿐이므로 $M$ 안의 곡선은 $0$의 근방에서 상수이고, 접벡터는 영벡터뿐입니다.
:::
