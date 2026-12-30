---
title: 국소 매개화, 그래프, 방정식
title_en: "Local Parametrizations, Graphs and Equations"
aliases: ["국소 매개화", "좌표 바꾸기", "local parametrization", "transition map"]
kind: theorem
field: low-dimensional-topology
msc: ["57R40", "58A05", "26B10"]
level: undergrad
summary: "다양체라는 것은 점마다 매개화로 그릴 수 있다는 것, 전미분이 전사인 방정식으로 잘라 낼 수 있다는 것, 몇 좌표를 나머지 좌표의 매끄러운 함수로 쓸 수 있다는 것과 각각 같다. 국소 매개화의 역은 매끄럽고 두 매개화 사이의 좌표 바꾸기는 매끄러운 미분동형이다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, total-derivative, rn-identifications-and-concatenation, subspace-topology, homeomorphism, open-ball, chain-rule-for-total-derivative, isomorphism-and-bases, extension-to-a-basis, rank-nullity-theorem, invertible-linear-maps, rank-of-a-matrix, row-rank-equals-column-rank, spanning-list-contains-basis]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "2장 첫머리의 국소 매개화의 정의, p. 41; 2.1, p. 42–43 (Lemma 2.3, Lemma 2.4); Corollary 1.3, Corollary 1.4, p. 24–25; Example 2.9, p. 44–45; Proposition 2.13, p. 49–50"
    checked: original
    note: "출처는 Lemma 2.4 에서 전미분이 단사이고 상 위로의 위상동형사상인 사상의 상이 다양체라는 것을, Corollary 1.3 과 1.4 에서 전미분이 단사이거나 전사인 사상의 국소 꼴을 준다. 이 항목은 이것들을 펴는 미분동형과 같다는 한 정리로 묶고, m = 0 과 m = N 의 경우를 따로 적으며, 역함수 정리를 한 번만 써서 모든 k 에 통하는 열린집합을 잡는다. 다양체가 점마다 좌표 몇 개를 변수로 하는 그래프라는 것((1)의 (iii))은 출처의 Proposition 2.13 (Monge charts) 이고, 출처는 접공간의 사영이 동형인 좌표를 골라 증명한다. (4)의 좌표 바꾸기는 p. 42 에 있다. 예시 '원을 보는 세 가지 길'은 Example 2.9 가 구면을 극사영, 그래프, 방정식으로 보는 것과 같은 발상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, E Implicitly defined curves, p.14, curves.tex:225–240, Exercise 1.8, curves.tex:267–272"
    checked: original
    note: "출처는 0 이 f 의 정칙값이라는 조건이 충분조건일 뿐이라며 f(x, y) = y² 의 영점 집합이 x축이라는 예를 든다. 반례 '방정식의 전미분이 전사가 아니어도 다양체일 수 있다'와 두 좌표를 바꾸면 같은 예이다. Exercise 1.8 은 y² = x³ 이 매끄러운 곡선인지 묻고, 반례 '전미분이 0 이 되는 매개화'가 같은 집합을 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, $m$차원 다양체와 펴는 미분동형은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. 전미분 $D\psi(u)$는 [[total-derivative|전미분]]의 것이고, $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $N$, $P$는 자연수, $m$은 $0 \le m \le N$인 정수이고 $M \subseteq \mathbb{R}^N$이며, $M$에는 [[subspace-topology|부분공간위상]]을 준다.

**국소 매개화.** $m \ge 1$이라 하자. $U$가 $\mathbb{R}^m$의 열린집합이고 $\psi : U \to \mathbb{R}^N$이 다음을 만족하면 $\psi$를 $M$의 **$m$차원 국소 매개화**(local parametrization)라 한다.

- (가) $\psi$는 매끄럽고, 모든 $u \in U$에서 $D\psi(u) : \mathbb{R}^m \to \mathbb{R}^N$은 단사이다.
- (나) $\psi(U)$는 $M$에 포함되고 $M$에서 열린집합이며, $u$에서의 값이 $\psi(u)$인 함수 $U \to \psi(U)$는 [[homeomorphism|위상동형사상]]이다.

$p \in \psi(U)$이면 $\psi$를 $p$ 근방의 국소 매개화라 한다. $m = 0$일 때는 국소 매개화를 말하지 않는다.

다음이 성립한다.

1. (같은 조건) $p \in M$이라 하자. $p$에서 $M$을 $m$차원으로 펴는 미분동형이 있다는 것은, $m \ge 1$이면 (i)과, $m < N$이면 (ii)와, $1 \le m < N$이면 (iii)과 각각 같다. 따라서 $M$이 $m$차원 다양체인 것은 정확히 모든 $p \in M$에서 이 조건이 성립할 때이다.
   - (i) (매개화) $p$ 근방에서 $M$의 $m$차원 국소 매개화가 있다.
   - (ii) (방정식) $p$를 품는 열린집합 $W \subseteq \mathbb{R}^N$과 매끄러운 사상 $g : W \to \mathbb{R}^{N-m}$이 있어, $W \cap M = \{x \in W : g(x) = 0_{\mathbb{R}^{N-m}}\}$이고 $Dg(p)$는 전사이다.
   - (iii) (그래프) $p$를 품는 열린집합 $W \subseteq \mathbb{R}^N$과 전단사 $\rho : \{1, \dots, N\} \to \{1, \dots, N\}$과 열린집합 $U \subseteq \mathbb{R}^m$과 매끄러운 사상 $h : U \to \mathbb{R}^{N-m}$이 있어
     $$
     \begin{aligned}
     &W \cap M \\
     &= \{x \in \mathbb{R}^N : \\
     &\quad R_\rho x = u \frown h(u) \\
     &\quad \text{인 } u \in U \text{가 있다}\}
     \end{aligned}
     $$
     이다. 여기서 $R_\rho x = (x_{\rho(1)}, \dots, x_{\rho(N)})$이다.
2. (방정식의 근방) (1)의 (ii)의 $W$와 $g$는 모든 $x \in W$에서 $Dg(x)$가 전사이도록 잡을 수 있다.
3. (역도 매끄럽다) $m \ge 1$이고 $U \subseteq \mathbb{R}^m$이 열린집합이며 $V \subseteq M$이 $M$에서 열린집합이고 $\psi : U \to V$가 함수라 하자. $\psi$를 $\mathbb{R}^N$으로의 사상으로 본 것이 $V$를 상으로 갖는 $M$의 국소 매개화인 것은 정확히 $\psi : U \to V$가 매끄러운 미분동형일 때이다.
4. (좌표 바꾸기) $m \ge 1$이고 $\psi_1 : U_1 \to \mathbb{R}^N$, $\psi_2 : U_2 \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이며 $V = \psi_1(U_1) \cap \psi_2(U_2)$라 하자. 그러면 $\psi_1^{-1}(V)$와 $\psi_2^{-1}(V)$는 $\mathbb{R}^m$의 열린집합이고, $u$에서의 값이 $\psi_2^{-1}(\psi_1(u))$인 함수 $\psi_1^{-1}(V) \to \psi_2^{-1}(V)$는 매끄러운 미분동형이다.
5. (매끄러움의 판정) $m \ge 1$이고 $M$이 $m$차원 다양체이며 $f : M \to \mathbb{R}^P$가 사상이라 하자. $f$가 매끄러우면 $M$의 모든 $m$차원 국소 매개화 $\psi$에서 $f \circ \psi$는 매끄럽다. 거꾸로 모든 $p \in M$에 대하여 $f \circ \psi$가 매끄러운 $p$ 근방의 $m$차원 국소 매개화 $\psi$가 있으면 $f$는 매끄럽다.
6. (공을 정의역으로) $m \ge 1$이고 $M$이 $m$차원 다양체이며 $p \in M$이고 $O \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이라 하자. 그러면 $\psi(0_{\mathbb{R}^m}) = p$이고 $\psi(B(0_{\mathbb{R}^m}, 1)) \subseteq O$인 $M$의 $m$차원 국소 매개화 $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$이 있다. $B(0_{\mathbb{R}^m}, 1)$은 [[open-ball|열린 공]]이다.
:::

:::english
Let $0 \le m \le N$ and $M \subseteq \mathbb{R}^N$. For $m \ge 1$, a **local parametrization** of $M$ of dimension $m$ is a map $\psi : U \to \mathbb{R}^N$ on an open $U \subseteq \mathbb{R}^m$ such that (a) $\psi$ is smooth and every $D\psi(u)$ is injective, and (b) $\psi(U)$ is a relatively open subset of $M$ and $\psi : U \to \psi(U)$ is a homeomorphism. It is a local parametrization near each $p \in \psi(U)$. None is defined for $m = 0$.

1. (Equivalent conditions) Let $p \in M$. The existence of a diffeomorphism flattening $M$ to dimension $m$ at $p$ is equivalent to (i) if $m \ge 1$, to (ii) if $m < N$, and to (iii) if $1 \le m < N$. Hence $M$ is an $m$-dimensional manifold exactly when the condition holds at every $p \in M$.
   - (i) $M$ has a local parametrization of dimension $m$ near $p$.
   - (ii) There are an open $W$ containing $p$ and a smooth $g : W \to \mathbb{R}^{N-m}$ with $W \cap M = \{x \in W : g(x) = 0\}$ and $Dg(p)$ surjective.
   - (iii) There are an open $W$ containing $p$, a permutation $\rho$ of $\{1, \dots, N\}$, an open $U \subseteq \mathbb{R}^m$ and a smooth $h : U \to \mathbb{R}^{N-m}$ such that $W \cap M$ consists of the $x$ whose rearrangement $R_\rho x = (x_{\rho(1)}, \dots, x_{\rho(N)})$ equals $u \frown h(u)$ for some $u \in U$.
2. In (ii), $W$ and $g$ can be chosen with $Dg(x)$ surjective for every $x \in W$.
3. (Smooth inverse) Let $m \ge 1$, $U \subseteq \mathbb{R}^m$ open, $V$ relatively open in $M$ and $\psi : U \to V$ a function. Then $\psi$, viewed as a map into $\mathbb{R}^N$, is a local parametrization with image $V$ exactly when $\psi : U \to V$ is a smooth diffeomorphism.
4. (Change of coordinates) For two local parametrizations $\psi_1$, $\psi_2$ of dimension $m$ with $V = \psi_1(U_1) \cap \psi_2(U_2)$, the sets $\psi_1^{-1}(V)$ and $\psi_2^{-1}(V)$ are open and $\psi_2^{-1} \circ \psi_1$ is a smooth diffeomorphism between them.
5. (Testing smoothness) Let $M$ be an $m$-dimensional manifold with $m \ge 1$ and $f : M \to \mathbb{R}^P$. If $f$ is smooth, $f \circ \psi$ is smooth for every local parametrization $\psi$. Conversely, $f$ is smooth if near every point there is a $\psi$ with $f \circ \psi$ smooth.
6. (Balls as domains) For $m \ge 1$, $p \in M$ and an open $O$ containing $p$, there is a local parametrization $\psi$ on the unit ball $B(0, 1) \subseteq \mathbb{R}^m$ with $\psi(0) = p$ and image in $O$.
:::

## 직관

다양체를 알아보는 길은 세 가지입니다. $m$개의 매개변수로 그려 내거나, $N - m$개의 방정식으로 잘라 내거나, 몇 좌표를 나머지 좌표의 함수로 써서 그래프로 봅니다. 원이라면 각도로 그리거나, $x_1^2 + x_2^2 = 1$로 잘라 내거나, 위쪽 반을 $x_2 = \sqrt{1 - x_1^2}$로 봅니다. 이 정리는 세 길이 모두 "펼 수 있다"는 정의와 같다고 말합니다.

어느 길에나 미분에 대한 조건이 붙습니다. 매개화에서는 $D\psi(u)$가 단사, 방정식에서는 $Dg(p)$가 전사입니다. 이 조건이 있으면 역함수 정리가 둘레의 공간까지 펴 줍니다. 매개화에는 조건이 하나 더 있습니다. 상이 $M$에서 열려 있고 위상동형이어야 한다는 것인데, 멀리 있던 매개변수의 점이 $M$ 안에서 다시 가까이 돌아오는 일을 막습니다.

## 증명

:::idea
매개화에서 펴는 미분동형으로 갈 때는, $D\psi$의 상에 없는 방향들을 새 좌표로 더해 $\mathbb{R}^N$에서 $\mathbb{R}^N$으로 가는 사상을 만들고 역함수 정리를 쓴다. 방정식에서 갈 때는 $Dg(p)$의 핵 위에서 단사인 선형사상을 $g$ 앞에 이어 붙이고 역함수 정리를 쓴다. 그래프는 매개화의 좌표 가운데 $m$개를 골라 그것을 새 매개변수로 삼은 것이다.
:::

:::hint
$b_{m+1}, \dots, b_N$이 $D\psi(u_0)$의 상의 기저를 $\mathbb{R}^N$의 기저로 늘리는 벡터들일 때, $\psi(y_1, \dots, y_m) + y_{m+1}b_{m+1} + \cdots + y_Nb_N$의 전미분을 생각해 보라.
:::

:::hint
매개화에서 펼 때, $\psi$가 상 위로의 위상동형사상이라는 조건은 어디에 쓰일까? $\psi(U)$의 점이 아닌 $M$의 점이 $p$ 가까이 있거나, $\psi(U)$의 점이라도 매개변수가 $u_0$에서 먼 점이 $p$ 가까이 있으면 무엇이 잘못되는지 보라.
:::

:::proof
$m \ge 1$일 때 $\iota(u) = (u_1, \dots, u_m, 0, \dots, 0)$인 선형사상을 $\iota : \mathbb{R}^m \to \mathbb{R}^N$, 앞의 $m$개 좌표를 취하는 선형사상을 $\pi : \mathbb{R}^N \to \mathbb{R}^m$이라 하고, $m < N$일 때 뒤의 $N - m$개 좌표를 취하는 선형사상을 $\pi' : \mathbb{R}^N \to \mathbb{R}^{N-m}$이라 하자. $\pi \circ \iota$는 항등사상이고, $\iota(\mathbb{R}^m) = E_m^N$이며, $y \in E_m^N$이면 $\iota(\pi(y)) = y$이다. 선형사상은 매끄럽고 전미분이 자기 자신이다.

**편 것에서 매개화로.** $m \ge 1$이고 $\Phi : W \to W'$이 $p$에서 $M$을 $m$차원으로 편다고 하자. $U = \{u \in \mathbb{R}^m : \iota(u) \in W'\}$은 열린집합이고, $\psi(u) = \Phi^{-1}(\iota(u))$로 정한 $\psi : U \to \mathbb{R}^N$은 매끄럽다. $\psi(U) = \Phi^{-1}(W' \cap E_m^N) = W \cap M$은 $M$에서 열려 있고 $p$를 품는다. $x \in W \cap M$이면 $\pi(\Phi(x)) \in U$이고 $\psi(\pi(\Phi(x))) = x$이며, $u \in U$이면 $\pi(\Phi(\psi(u))) = u$이다. 따라서 $\psi : U \to W \cap M$은 전단사이고 역함수가 연속이므로 위상동형사상이다. $\pi \circ \Phi \circ \psi$가 $U$의 항등사상이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $D(\pi \circ \Phi)(\psi(u)) \circ D\psi(u)$는 항등사상이고, $D\psi(u)$는 단사이다. (i)이 성립한다.

**매개화에서 편 것으로.** $\psi : U \to \mathbb{R}^N$이 국소 매개화이고 $\psi(u_0) = p$라 하자. $D\psi(u_0)$가 단사이므로 $D\psi(u_0)e_1, \dots, D\psi(u_0)e_m$은 일차독립이고([[isomorphism-and-bases|동형사상과 기저]]의 (1)), [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 여기에 $b_{m+1}, \dots, b_N$을 이어 붙여 $\mathbb{R}^N$의 기저를 얻는다($m = N$이면 붙이는 것이 없다). $\tilde{U} = \{y \in \mathbb{R}^N : \pi(y) \in U\}$는 열린집합이고
$$
\begin{aligned}
G(y) &= \psi(\pi(y)) \\
&\quad + y_{m+1}b_{m+1} + \cdots + y_Nb_N
\end{aligned}
$$
으로 정한 $G : \tilde{U} \to \mathbb{R}^N$은 매끄럽다. $DG(\iota(u_0))$은 $j \le m$이면 $e_j$를 $D\psi(u_0)e_j$로, $j > m$이면 $b_j$로 보내므로 기저를 기저로 보내고, 가역이다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $\iota(u_0)$을 품는 열린집합 $V_0 \subseteq \tilde{U}$가 있어 $G(V_0)$은 열린집합이고 $G : V_0 \to G(V_0)$은 매끄러운 미분동형이다.

$U_1 = \{u \in U : \iota(u) \in V_0\}$은 $u_0$을 품는 열린집합이다. $\psi : U \to \psi(U)$는 위상동형사상이고 $\psi(U)$는 $M$에서 열려 있으므로 $\psi(U_1)$은 $M$에서 열려 있다. 곧 $\psi(U_1) = O \cap M$인 열린집합 $O \subseteq \mathbb{R}^N$이 있다. $W = G(V_0) \cap O$, $W' = \{y \in V_0 : G(y) \in O\}$로 두고 $\Phi : W \to W'$을 $G$의 역함수를 줄인 것이라 하자. $p = G(\iota(u_0)) \in W$이다. $x \in W \cap M$이면 $x \in \psi(U_1)$이므로 $x = \psi(u) = G(\iota(u))$인 $u \in U_1$이 있고 $\Phi(x) = \iota(u) \in E_m^N$이다. 거꾸로 $y \in W' \cap E_m^N$이면 $y = \iota(u)$, $u = \pi(y) \in U$이고 $G(y) = \psi(u) \in M$이며 $G(y) \in W$이므로 $y = \Phi(G(y)) \in \Phi(W \cap M)$이다. 따라서 $\Phi(W \cap M) = W' \cap E_m^N$이다.

**(3)의 앞 절반.** 위의 $\Phi$에 대하여 $W \cap M$의 점 $x = \psi(u)$ ($u \in U_1$)에서 $\pi(\Phi(x)) = u$이므로, $\pi \circ \Phi : W \to \mathbb{R}^m$은 $\psi^{-1} : \psi(U) \to U$의 $p$ 근방에서의 매끄러운 연장이다. $p$는 $\psi(U)$의 임의의 점이므로 $\psi^{-1}$은 매끄럽고, $\psi : U \to \psi(U)$는 매끄러운 미분동형이다.

**편 것에서 방정식으로, 그리고 (2).** $m < N$이고 $\Phi : W \to W'$이 $p$에서 $M$을 편다고 하자. $g = \pi' \circ \Phi$는 매끄럽고, $x \in W$에서 $g(x) = 0_{\mathbb{R}^{N-m}}$인 것은 정확히 $\Phi(x) \in E_m^N$, 곧 $x \in M$일 때이다. 모든 $x \in W$에서 $Dg(x) = \pi' \circ D\Phi(x)$는 가역인 사상과 전사인 사상의 합성이므로 전사이다. (ii)와 (2)가 나온다.

**방정식에서 편 것으로.** $m < N$이고 $W$, $g$가 (ii)와 같다고 하자. [[rank-nullity-theorem|차원 정리]]에 의해 $K = \operatorname{Ker} Dg(p)$의 차원은 $N - (N - m) = m$이다. $m \ge 1$이면 $K$의 기저 $v_1, \dots, v_m$을 $\mathbb{R}^N$의 기저 $v_1, \dots, v_N$으로 늘리고, $y$를 $y_1v_1 + \cdots + y_Nv_N$으로 보내는 동형사상 $C : \mathbb{R}^N \to \mathbb{R}^N$에 대하여 $L = \pi \circ C^{-1}$로 둔다. $K$의 원소 $h = t_1v_1 + \cdots + t_mv_m$에서 $Lh = (t_1, \dots, t_m)$이므로 $L$은 $K$에서 단사이다. $G(x) = Lx \frown g(x)$로 정하고, $m = 0$이면 $G = g$로 둔다. $G : W \to \mathbb{R}^N$은 매끄럽다. $DG(p)h = Lh \frown Dg(p)h$가 영벡터이면 $h \in K$이고 $Lh = 0_{\mathbb{R}^m}$이므로 $h = 0_{\mathbb{R}^N}$이다($m = 0$이면 $K = \{0_{\mathbb{R}^N}\}$이다). 따라서 $DG(p)$는 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역이고, $p$를 품는 열린집합 $V \subseteq W$가 있어 $G : V \to G(V)$는 열린집합 사이의 매끄러운 미분동형이다. $x \in V$가 $M$의 원소인 것은 정확히 $g(x) = 0_{\mathbb{R}^{N-m}}$, 곧 $G(x) \in E_m^N$일 때이므로 $G(V \cap M) = G(V) \cap E_m^N$이다.

**매개화에서 그래프로.** $1 \le m < N$이고 $\psi : U \to \mathbb{R}^N$이 국소 매개화이며 $\psi(u_0) = p$라 하자. $N \times m$ 행렬 $A = [D\psi(u_0)]$은 $T_A = D\psi(u_0)$이 단사이므로 [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 계수가 $m$이고, [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 $\operatorname{rank} A^T = m$이다. 행렬의 계수의 (3)에 의해 $A^T$의 열, 곧 $A$의 행들은 $\mathbb{R}^m$을 생성한다. [[spanning-list-contains-basis|생성하는 열은 기저를 품는다]]에 의해 번호 $i_1 < \cdots < i_m$이 있어 $A$의 $i_1, \dots, i_m$번째 행이 $\mathbb{R}^m$의 기저를 이룬다. $\rho(k) = i_k$ ($k \le m$)이고 $m < k$에서는 나머지 번호를 커지는 순서로 늘어놓은 전단사를 $\rho$라 하자. $\theta = \pi \circ R_\rho \circ \psi : U \to \mathbb{R}^m$은 매끄럽고 $[D\theta(u_0)]$의 행은 $A$의 $i_1, \dots, i_m$번째 행이므로 $D\theta(u_0)$은 가역이다(행렬의 계수의 (5)와 행 계수와 열 계수의 (2)). 따라서 $u_0$을 품는 열린집합 $U_1 \subseteq U$가 있어 $U_2 = \theta(U_1)$은 열린집합이고 $\theta : U_1 \to U_2$는 매끄러운 미분동형이다. 그 역함수를 $\eta : U_2 \to U_1$이라 하고
$$
h = \pi' \circ R_\rho \circ \psi \circ \eta : U_2 \to \mathbb{R}^{N-m}
$$
으로 정한다. $v \in U_2$이면 $R_\rho(\psi(\eta(v))) = v \frown h(v)$이다. $R_\rho$는 단사이므로, $x \in \psi(U_1)$인 것은 정확히 $R_\rho x = v \frown h(v)$인 $v \in U_2$가 있을 때이다. 앞에서와 같이 $\psi(U_1) = W \cap M$인 열린집합 $W$가 있고 $p \in W$이므로, $W$, $\rho$, $U_2$, $h$가 (iii)을 만족한다.

**그래프에서 매개화로.** (iii)이 성립하면 $\psi(u) = R_\rho^{-1}(u \frown h(u))$로 정한 $\psi : U \to \mathbb{R}^N$은 매끄럽고 $\psi(U) = W \cap M$은 $M$에서 열려 있으며 $p$를 품는다. $\pi \circ R_\rho \circ \psi$가 $U$의 항등사상이므로 $\psi$는 상 위로의 전단사이고 역함수가 연속이며, 연쇄법칙에 의해 $D\psi(u)$는 단사이다. 이로써 (1)과 (2)가 증명되었다.

**(3)의 뒤 절반.** $\psi : U \to V$가 매끄러운 미분동형이면 위상동형사상이고 $V$는 $M$에서 열려 있다. $u \in U$라 하고 $H : W \to \mathbb{R}^m$을 $\psi^{-1}$의 $\psi(u)$ 근방에서의 매끄러운 연장이라 하자. $u$의 근방에서 $H \circ \psi$는 항등사상이므로 $DH(\psi(u)) \circ D\psi(u)$는 항등사상이고 $D\psi(u)$는 단사이다.

**(4).** $V$는 $M$에서 열려 있으므로 $\psi_1(U_1)$과 $\psi_2(U_2)$에서도 열려 있고, $\psi_1$, $\psi_2$가 연속이므로 $\psi_1^{-1}(V)$와 $\psi_2^{-1}(V)$는 열린집합이다. (3)과 앞 항목의 (5), (6)에 의해 $\psi_1$을 줄인 $\psi_1^{-1}(V) \to V$와 $\psi_2^{-1}$을 줄인 $V \to \psi_2^{-1}(V)$는 매끄러운 미분동형이고, 그 합성도 그렇다.

**(5).** 앞 문장은 합성이다. 뒤 문장의 가정이 성립하면 $\psi(U)$ 위에서 $f = (f \circ \psi) \circ \psi^{-1}$은 (3)에 의해 매끄러운 사상의 합성이다. $\psi(U)$는 $M$에서 열려 있으므로 부분집합 위의 매끄러운 사상의 (7)에 의해 $f$는 매끄럽다.

**(6).** (1)의 (i)에 의해 $p$ 근방의 국소 매개화 $\psi_0 : U \to \mathbb{R}^N$과 $\psi_0(u_0) = p$인 $u_0$이 있다. $\{u \in U : \psi_0(u) \in O\}$는 $u_0$을 품는 열린집합이므로 $B(u_0, r)$를 품는 $r > 0$이 있다. $\psi(v) = \psi_0(u_0 + rv)$로 정한 $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$은 매끄럽고 $D\psi(v) = rD\psi_0(u_0 + rv)$는 단사이며, $\psi_0$이 위상동형사상이므로 $\psi$는 $M$에서 열린집합 $\psi_0(B(u_0, r))$ 위로의 위상동형사상이다.
:::

## 예시와 반례

:::example[원을 보는 세 가지 길]
$M = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$이라 합시다. $g(x) = (x_1^2 + x_2^2 - 1)e_1$은 $\mathbb{R}^2$ 위에서 매끄럽고 $Dg(p)v = 2(p_1v_1 + p_2v_2)e_1$입니다. $p \in M$이면 $Dg(p)p = 2e_1$이므로 $Dg(p)$는 전사이고, (1)의 (ii)에 의해 $M$은 $1$차원 다양체입니다. 점 $(0, 1)$의 근방에서는 $x_2 = \sqrt{1 - x_1^2}$ ($-1 < x_1 < 1$)의 그래프이고, $u$에서의 값이 $(\cos u_1, \sin u_1)$인 사상을 길이가 $2\pi$보다 짧은 열린구간으로 제한하면 국소 매개화입니다. 점 $(1, 0)$의 근방에서는 $x_2$를 $x_1$의 함수로 쓸 수 없으므로 (iii)에서 좌표의 순서를 바꾸어 $x_1$을 $x_2$의 함수로 씁니다.
:::

:::counterexample[전미분이 0 이 되는 매개화]
$\psi(te_1) = (t^2, t^3)$으로 정한 $\psi : \mathbb{R}^1 \to \mathbb{R}^2$는 매끄럽고 단사이지만 $D\psi(0_{\mathbb{R}^1})$이 영사상이므로 상 $\{x \in \mathbb{R}^2 : x_1^3 = x_2^2\}$의 국소 매개화가 아닙니다. 원점에서 상은 뾰족합니다. 매개화가 매끄럽다는 것과 상이 매끄럽다는 것은 다른 말입니다.
:::

:::counterexample[방정식의 전미분이 전사가 아니어도 다양체일 수 있다]
$g(x) = x_1^2e_1$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}^1$은 $\{x \in \mathbb{R}^2 : x_1 = 0\}$의 모든 점에서 전미분이 영사상이지만, 이 집합은 직선이고 $1$차원 다양체입니다. (1)의 (ii)는 알맞은 $g$가 있다고 말할 뿐, 주어진 $g$가 전사 조건을 만족하지 않으면 다양체가 아니라고 말하지 않습니다. 이 집합에는 $x$에서의 값이 $x_1e_1$인 사상을 쓰면 됩니다.
:::

## 확인 질문

:::check[$m = N$이면 국소 매개화는 어떤 사상인가?]
$M$은 $\mathbb{R}^N$의 열린집합이고, (3)에 의해 국소 매개화는 $\mathbb{R}^N$의 열린집합 $U$에서 $M$에 포함된 열린집합으로 가는 매끄러운 미분동형입니다. $M$의 항등사상도 그 하나입니다.
:::

:::check[(1)의 (iii)의 $W$, $\rho$, $U$, $h$가 주어지면 (ii)의 $g$를 바로 적을 수 있는가?]
적을 수 있습니다. $R_\rho x$의 앞의 $m$개 좌표로 이루어진 벡터를 $a(x)$, 뒤의 $N - m$개 좌표로 이루어진 벡터를 $b(x)$라 하고, $a(x) \in U$인 $x \in W$ 전체의 열린집합에서 $g(x) = b(x) - h(a(x))$로 둡니다. $g(x) = 0_{\mathbb{R}^{N-m}}$인 것은 정확히 $R_\rho x = a(x) \frown h(a(x))$, 곧 $x \in M$일 때입니다. $a(v) = 0_{\mathbb{R}^m}$인 $v$에서 $Dg(p)v = b(v)$이고 $b(v)$는 $\mathbb{R}^{N-m}$의 모든 벡터가 될 수 있으므로 $Dg(p)$는 전사입니다.
:::
