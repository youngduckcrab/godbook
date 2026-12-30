---
title: 다양체 사이의 사상의 미분
title_en: "The Derivative of a Map between Manifolds"
aliases: ["다양체 사이의 사상의 미분", "다양체의 역함수 정리", "derivative of a smooth map", "differential"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "58C25"]
level: undergrad
summary: "다양체 사이의 매끄러운 사상 f 는 곡선의 속도를 옮겨 접공간 사이의 선형사상 d_pf 를 정한다. 연쇄법칙, 미분동형이면 동형사상이라는 것, 다양체의 역함수 정리, 연결인 다양체에서 미분이 모두 0 이면 상수라는 것, 극값에서 미분이 0 이라는 것을 증명한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, linear-map, isomorphism, locally-constant-function, connected-space, rank-and-nullity, chain-rule-along-a-curve, isomorphism-and-bases, chain-rule-for-total-derivative, zero-derivative-on-connected-open-set, interior-extremum]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 2.10, p. 46; Theorem 1.2, p. 24; Proposition 2.12 (4), p. 49"
    checked: original
    note: "출처는 국소 매개화와 국소 연장으로 미분을 정하고 연쇄법칙을 적는다. 이 항목은 곡선의 속도를 옮기는 식으로 정하고 연장에 무관함을 거기서 얻는다. (5)의 다양체의 역함수 정리, (6), (8)의 증명은 매개화로 ℝᵐ 의 열린집합의 정리로 옮겨 쓴 것이다. 유클리드 공간에서의 역함수 정리는 Theorem 1.2 이고, 잠김이면서 미분이 점마다 전사인 사상이 국소 미분동형이라는 Proposition 2.12 (4)가 (5)에 해당한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 1.4.4, p. 10"
    checked: original
    note: "출처는 실숫값 함수 f 의 미분을 점을 지나는 곡선 γ 에 f ∘ γ 의 미분계수를 주는 선형함수로 정한다. 이 항목의 (8)의 미분과 같은 꼴이고, (1)은 다양체로 가는 사상에 같은 식을 쓴 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상, 매끄러운 연장, 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 접공간 $T_pM$과 $M$ 안의 매끄러운 곡선, 차원은 [[tangent-space-of-a-manifold|다양체의 접공간]]의 것이다. $N$, $N'$은 자연수이고 $m$, $n$은 $0$ 이상인 정수이다. $M \subseteq \mathbb{R}^N$은 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이고, $f : M \to P$는 매끄러우며 $p \in M$이다.

다음이 성립한다.

1. (다양체 사이의 사상의 미분) 다음을 만족하는 함수 $d_pf : T_pM \to T_{f(p)}P$가 정확히 하나 있다. $p$를 지나는 $M$ 안의 모든 매끄러운 곡선 $\gamma$에서
   $$
   d_pf(\gamma'(0)) = (f \circ \gamma)'(0)
   $$
   이다. $d_pf$를 $f$의 $p$에서의 **미분**(derivative)이라 한다. $d_pf$는 [[linear-map|선형사상]]이고, $F : W \to \mathbb{R}^{N'}$이 $f$의 $p$ 근방에서의 매끄러운 연장이면 모든 $v \in T_pM$에서 $d_pf(v) = DF(p)v$이다.
2. (열린집합과 제한) $M$이 $\mathbb{R}^N$의 열린집합이면 $d_pf$는 전미분 $Df(p)$와 값이 같다. $M' \subseteq M$이 다양체이고 $p \in M'$이면 $d_p(f|_{M'})$은 $d_pf$를 $T_pM'$으로 제한한 것이다.
3. (연쇄법칙) $Q$가 다양체이고 $g : P \to Q$가 매끄러우면 $d_p(g \circ f) = d_{f(p)}g \circ d_pf$이다. 항등사상 $i_M$의 $p$에서의 미분은 $T_pM$의 항등사상이다.
4. (미분동형) $f$가 매끄러운 미분동형이면 $d_pf$는 [[isomorphism|동형사상]]이고 $(d_pf)^{-1} = d_{f(p)}(f^{-1})$이며 $m = n$이다.
5. (역함수 정리) $d_pf : T_pM \to T_{f(p)}P$가 동형사상이면, $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 $f(M_0)$는 $P$에서 열린집합이고 $x$에서의 값이 $f(x)$인 함수 $M_0 \to f(M_0)$는 매끄러운 미분동형이다. $p$를 품고 $M$에서 열린집합인 $M_1$이 주어지면 $M_0 \subseteq M_1$로 잡을 수 있다.
6. (미분이 모두 $0$이면) 모든 $x \in M$과 $v \in T_xM$에서 $d_xf(v) = 0_{\mathbb{R}^{N'}}$이면 $f$는 [[locally-constant-function|국소 상수 함수]]이다. 여기에 더해 $M$이 [[connected-space|연결공간]]이면 $f$는 상수 사상이다.
7. (매개화로 계산하기) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이며 $\psi(u) = p$이면, 모든 $h \in \mathbb{R}^m$에서 $d_pf(D\psi(u)h) = D(f \circ \psi)(u)h$이다. 여기에 더해 $n \ge 1$이고 $\varphi : V \to \mathbb{R}^{N'}$이 $P$의 $n$차원 국소 매개화이며 $f(\psi(U)) \subseteq \varphi(V)$이면, $\hat{f} = \varphi^{-1} \circ f \circ \psi : U \to V$는 매끄럽고 $d_pf \circ D\psi(u) = D\varphi(\hat{f}(u)) \circ D\hat{f}(u)$이다. 따라서 $d_pf$와 $D\hat{f}(u)$의 [[rank-and-nullity|계수]]는 같다.
8. (실숫값 함수와 극값) $g : M \to \mathbb{R}$가 매끄러우면, $p$를 지나는 $M$ 안의 모든 매끄러운 곡선 $\gamma$에서 $d_pg(\gamma'(0)) = (g \circ \gamma)'(0)$을 만족하는 선형사상 $d_pg : T_pM \to \mathbb{R}$가 정확히 하나 있다. 이것도 $g$의 $p$에서의 미분이라 한다. $p$를 품고 $M$에서 열린집합인 $M_0$가 있어 모든 $x \in M_0$에서 $g(x) \le g(p)$이거나, 모든 $x \in M_0$에서 $g(p) \le g(x)$이면 $d_pg = 0$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ and $P \subseteq \mathbb{R}^{N'}$ be manifolds of dimensions $m$ and $n$, let $f : M \to P$ be smooth and let $p \in M$.

1. (The derivative) There is exactly one function $d_pf : T_pM \to T_{f(p)}P$ with $d_pf(\gamma'(0)) = (f \circ \gamma)'(0)$ for every smooth curve $\gamma$ in $M$ through $p$. It is called the **derivative** of $f$ at $p$. It is linear, and $d_pf(v) = DF(p)v$ for every smooth extension $F$ of $f$ near $p$.
2. (Open sets and restriction) If $M$ is open in $\mathbb{R}^N$, then $d_pf$ has the same values as $Df(p)$. If $M' \subseteq M$ is a manifold containing $p$, then $d_p(f|_{M'})$ is the restriction of $d_pf$ to $T_pM'$.
3. (Chain rule) $d_p(g \circ f) = d_{f(p)}g \circ d_pf$ for a smooth $g : P \to Q$, and the derivative of $i_M$ at $p$ is the identity of $T_pM$.
4. (Diffeomorphisms) If $f$ is a smooth diffeomorphism, $d_pf$ is an isomorphism with inverse $d_{f(p)}(f^{-1})$, and $m = n$.
5. (Inverse function theorem) If $d_pf$ is an isomorphism, some relatively open $M_0 \subseteq M$ containing $p$ is mapped by $f$ diffeomorphically onto a relatively open subset of $P$. One may take $M_0$ inside a given relatively open $M_1$ containing $p$.
6. (Vanishing derivative) If $d_xf = 0$ for all $x \in M$, then $f$ is locally constant; if moreover $M$ is connected, $f$ is constant.
7. (Computation in parametrizations) For $m \ge 1$ and a local parametrization $\psi$ of $M$ with $\psi(u) = p$, $d_pf(D\psi(u)h) = D(f \circ \psi)(u)h$ for all $h \in \mathbb{R}^m$. If moreover $n \ge 1$ and $\varphi$ is a local parametrization of $P$ whose image contains $f(\psi(U))$, then $\hat{f} = \varphi^{-1} \circ f \circ \psi$ is smooth and $d_pf \circ D\psi(u) = D\varphi(\hat{f}(u)) \circ D\hat{f}(u)$, so $d_pf$ and $D\hat{f}(u)$ have the same rank.
8. (Real-valued functions and extrema) For a smooth $g : M \to \mathbb{R}$ there is exactly one linear map $d_pg : T_pM \to \mathbb{R}$ with $d_pg(\gamma'(0)) = (g \circ \gamma)'(0)$ for every smooth curve in $M$ through $p$; it too is called the derivative. If $g$ has a maximum or a minimum at $p$ on some relatively open subset of $M$ containing $p$, then $d_pg = 0$.
:::

## 직관

$f$는 $M$ 안의 곡선을 $P$ 안의 곡선으로 옮깁니다. 그러면 출발 속도도 옮겨집니다. 이 속도의 대응이 $d_pf$입니다. 속도가 같은 두 곡선이 옮겨진 뒤에도 속도가 같다는 것은 $f$를 둘레의 공간으로 늘린 사상의 전미분이 보장합니다. 연장은 여럿이고 전미분도 서로 다를 수 있지만, $M$에 접하는 방향에서는 모두 같은 값을 줍니다.

이렇게 정하고 나면 열린집합에서 쓰던 연쇄법칙과 역함수 정리가 그대로 넘어옵니다. 계산은 매개화로 옮겨서 하고, 결론은 매개화와 상관없이 $d_pf$로 말합니다. (8)은 한 변수 함수의 극값에서 미분계수가 $0$이라는 사실의 다양체판입니다. 둘레의 공간의 모든 방향이 아니라 접하는 방향에서만 $0$이면 됩니다.

## 증명

:::idea
(1)은 $f \circ \gamma = F \circ \gamma$에 곡선을 따른 연쇄법칙을 쓴 것이다. (3), (4)는 곡선을 두 번 옮긴 것이고, (5)는 두 매개화로 $\mathbb{R}^m$의 열린집합 사이의 사상으로 바꾸어 역함수 정리를 쓴다. (6)은 매개화의 정의역인 공 위에서 전미분이 $0$이라는 것을, (8)은 곡선 위의 극값을 쓴다.
:::

:::hint
$f$의 두 연장 $F$, $\tilde{F}$가 있을 때, 왜 $T_pM$의 벡터 $v$에서는 $DF(p)v = D\tilde{F}(p)v$인가? $v$를 속도로 갖는 $M$ 안의 곡선을 두 연장에 넣어 보라.
:::

:::proof
**(1).** $F : W \to \mathbb{R}^{N'}$을 $f$의 $p$ 근방에서의 매끄러운 연장이라 하자. $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이면 $f \circ \gamma$는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (5)에 의해 매끄럽고 $f(p)$를 지나는 $P$ 안의 곡선이다. $0$의 근방에서 $\gamma(t) \in W$이고 $f(\gamma(t)) = F(\gamma(t))$이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해
$$
(f \circ \gamma)'(0) = DF(p)\gamma'(0)
$$
이고, 이것은 $T_{f(p)}P$의 원소이다. $T_pM$의 모든 원소는 어떤 $\gamma$의 $\gamma'(0)$이므로 $v$에서의 값이 $DF(p)v$인 함수 $T_pM \to T_{f(p)}P$가 조건을 만족하고, 조건을 만족하는 함수는 하나뿐이다. 이것은 선형사상 $DF(p)$를 부분공간 $T_pM$으로 제한한 것이므로 선형사상이다. 연장 $F$는 임의였으므로 마지막 문장도 성립한다.

**(2).** $M$이 열린집합이면 $F = f$로 둘 수 있고 $T_pM = \mathbb{R}^N$이다. $M' \subseteq M$이면 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)에 의해 $T_pM' \subseteq T_pM$이고, $f$의 연장은 $f|_{M'}$의 연장이기도 하므로 (1)의 식이 같다.

**(3).** $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이면 $f \circ \gamma$는 $f(p)$를 지나는 $P$ 안의 매끄러운 곡선이다. 따라서
$$
\begin{aligned}
&d_{f(p)}g\bigl(d_pf(\gamma'(0))\bigr) \\
&= d_{f(p)}g\bigl((f \circ \gamma)'(0)\bigr) \\
&= (g \circ f \circ \gamma)'(0)
\end{aligned}
$$
이고, (1)의 유일성에 의해 이것이 $d_p(g \circ f)(\gamma'(0))$이다. 항등사상에 대해서는 $(i_M \circ \gamma)'(0) = \gamma'(0)$이다.

**(4).** $f^{-1} \circ f = i_M$과 $f \circ f^{-1} = i_P$에 (3)을 쓰면 $d_{f(p)}(f^{-1}) \circ d_pf$와 $d_pf \circ d_{f(p)}(f^{-1})$이 항등사상이다. [[isomorphism|동형사상]]의 (3)에 의해 $d_pf$는 동형사상이고, [[isomorphism-and-bases|동형사상과 기저]]의 (3)에 의해 $m = \dim T_pM = \dim T_{f(p)}P = n$이다.

**(7).** $f \circ \psi : U \to \mathbb{R}^{N'}$은 열린집합 위의 매끄러운 사상이다. $h \in \mathbb{R}^m$이면 $0$의 근방에서 정해지는 곡선 $\gamma(t) = \psi(u + th)$는 $\gamma'(0) = D\psi(u)h$이고 $(f \circ \gamma)'(0) = D(f \circ \psi)(u)h$이므로 첫 등식이 나온다. 둘째 부분에서 $\varphi^{-1} : \varphi(V) \to V$는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)에 의해 매끄러우므로 $\hat{f}$는 매끄럽다. $f \circ \psi = \varphi \circ \hat{f}$에 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)을 쓰면 $D(f \circ \psi)(u) = D\varphi(\hat{f}(u)) \circ D\hat{f}(u)$이다. $\operatorname{Ran} D\psi(u) = T_pM$이므로 $d_pf$의 상은 $D\hat{f}(u)$의 상을 단사인 선형사상 $D\varphi(\hat{f}(u))$로 옮긴 것이다. 단사인 선형사상은 기저를 그 상의 기저로 옮기므로 두 계수는 같다.

**(5).** $d_pf$가 동형사상이면 $m = n$이다. $M_1$이 주어지지 않았으면 $M_1 = M$으로 둔다. $m = 0$이면 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)에 의해 $\{p\}$는 $M$에서, $\{f(p)\}$는 $P$에서 열려 있고, 한 점 집합 사이의 사상은 매끄러우므로 $M_0 = \{p\}$로 둔다. $m \ge 1$이라 하자. $p$ 근방의 국소 매개화 $\psi : U \to \mathbb{R}^N$과 $f(p)$ 근방의 국소 매개화 $\varphi : V \to \mathbb{R}^{N'}$을 잡고 $\psi(u) = p$라 하자. $\psi$와 $f$가 연속이고 $M_1$은 $M$에서, $\varphi(V)$는 $P$에서 열려 있으므로 $\{w \in U : \psi(w) \in M_1,\ f(\psi(w)) \in \varphi(V)\}$는 $u$를 품는 열린집합이다. $U$를 이 집합으로 줄여 $\psi(U) \subseteq M_1$이고 $f(\psi(U)) \subseteq \varphi(V)$라 해도 된다. (7)에 의해 $D\varphi(\hat{f}(u)) \circ D\hat{f}(u) = d_pf \circ D\psi(u)$는 단사이므로 $D\hat{f}(u) : \mathbb{R}^m \to \mathbb{R}^m$은 단사이고, 따라서 가역이다. 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 $u$를 품는 열린집합 $U_0 \subseteq U$가 있어 $\hat{f}(U_0)$은 열린집합이고 $\hat{f} : U_0 \to \hat{f}(U_0)$은 매끄러운 미분동형이다. $M_0 = \psi(U_0)$으로 둔다. $\psi$와 $\varphi$는 상 위로의 위상동형사상이고 상이 각각 $M$, $P$에서 열려 있으므로, $M_0$는 $M$에서, $f(M_0) = \varphi(\hat{f}(U_0))$은 $P$에서 열려 있다. $M_0$ 위에서 $f = \varphi \circ \hat{f} \circ \psi^{-1}$은 매끄러운 미분동형 셋의 합성이다.

**(6).** $m = 0$이면 모든 $\{x\}$가 $M$에서 열려 있으므로 $f$는 국소 상수이다. $m \ge 1$이고 $x \in M$이면 국소 매개화, 그래프, 방정식의 (6)에 의해 $\psi(0_{\mathbb{R}^m}) = x$인 국소 매개화 $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$이 있다. (7)에 의해 $B(0_{\mathbb{R}^m}, 1)$의 모든 점에서 $D(f \circ \psi)$는 영사상이고, [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (1)에 의해 $f \circ \psi$는 상수이다. 따라서 $f$는 $M$에서 열린집합 $\psi(B(0_{\mathbb{R}^m}, 1))$ 위에서 상수이다. $M$이 연결이면 [[locally-constant-function|국소 상수 함수]]의 (3)을 쓴다.

**(8).** $x$에서의 값이 $g(x)e_1$인 사상 $M \to \mathbb{R}^1$에 (1)을 쓰고 $\mathbb{R}^1$의 원소를 그 첫째 성분으로 읽으면 앞의 문장이 나온다. 뒤의 문장에서 $v \in T_pM$이고 $v = \gamma'(0)$이라 하자. $\gamma$는 연속이고 $M_0$는 $M$에서 열려 있으므로 $0$의 근방에서 $\gamma(t) \in M_0$이고, 실함수 $g \circ \gamma$는 $0$에서 극대이거나 극소이다. [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $d_pg(v) = (g \circ \gamma)'(0) = 0$이다.
:::

## 예시와 반례

:::example[포물선 위의 두 좌표 함수]
$M = \{x \in \mathbb{R}^2 : x_2 = x_1^2\}$의 점 $p = (a, a^2)$에서 $T_pM = \{t(1, 2a) : t \in \mathbb{R}\}$입니다. $f(x) = x_1e_1$로 정한 $f : M \to \mathbb{R}^1$은 $d_pf(t(1, 2a)) = te_1$이므로 모든 점에서 미분이 동형사상입니다. $g(x) = x_2$로 정한 $g : M \to \mathbb{R}$는 $d_pg(t(1, 2a)) = 2at$이므로 $a = 0$일 때만 $d_pg = 0$입니다. 실제로 $g$는 그 점에서 최솟값을 갖고, 이것이 (8)입니다.
:::

:::counterexample[연장의 전미분은 접하지 않는 방향에서 다를 수 있다]
$M = \{x \in \mathbb{R}^2 : x_2 = 0\}$ 위의 $f(x) = x_1e_1$에는 $F(x) = x_1e_1$과 $\tilde{F}(x) = (x_1 + x_2)e_1$이 모두 연장입니다. $v = (0, 1)$에서 $DF(p)v = 0_{\mathbb{R}^1}$이고 $D\tilde{F}(p)v = e_1$이어서 두 전미분은 다르지만, $T_pM = \{(t, 0) : t \in \mathbb{R}\}$ 위에서는 같습니다. $(0, 1)$은 $p$에서의 접벡터가 아니므로 거기서는 $d_pf$의 값을 말할 수 없습니다.
:::

:::counterexample[미분이 모두 동형사상이어도 단사가 아닐 수 있다]
$P = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$은 $x$에서의 값이 $(x_1^2 + x_2^2 - 1)e_1$인 사상으로 잘라 낸 $1$차원 다양체입니다. $f(te_1) = (\cos t, \sin t)$로 정한 $f : \mathbb{R}^1 \to P$는 매끄럽고, $p = te_1$에서 $d_pf(e_1) = (-\sin t, \cos t)$는 영벡터가 아니므로 모든 $d_pf$는 $1$차원 공간 사이의 동형사상입니다. 그러나 $f(2\pi e_1) = f(0_{\mathbb{R}^1})$이므로 $f$는 단사가 아닙니다. (5)의 결론은 점의 근방에서만 성립합니다.
:::

## 확인 질문

:::check[(6)에서 $M$이 연결이라는 가정을 빼면 $f$는 상수인가?]
그렇지 않을 수 있습니다. $M = \{x \in \mathbb{R}^2 : x_2 = 0\} \cup \{x \in \mathbb{R}^2 : x_2 = 1\}$에서 $f(x) = x_2e_1$은 $M$ 안의 매끄러운 곡선을 따라 늘 상수이므로 모든 미분이 $0$이지만, 두 직선에서의 값이 $0_{\mathbb{R}^1}$과 $e_1$로 다릅니다. 국소 상수라는 결론은 그대로 성립합니다.
:::

:::check[$m > n$이면 $f : M \to P$가 매끄러운 미분동형일 수 있는가?]
$M$이 공집합이 아니면 그럴 수 없습니다. (4)에 의해 점 하나에서만 보아도 $m = n$이어야 합니다. 공집합에서 공집합으로 가는 사상은 매끄러운 미분동형이고, 공집합은 모든 차원의 다양체이므로 이 경우는 빼야 합니다.
:::
