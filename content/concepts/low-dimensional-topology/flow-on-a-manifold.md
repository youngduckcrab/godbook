---
title: 접벡터장의 적분곡선과 흐름
title_en: Integral Curves and Flows on a Manifold
aliases: [적분곡선, 최대 적분곡선, 다양체 위의 흐름, integral curve, maximal integral curve, flow on a manifold]
kind: theorem
field: low-dimensional-topology
msc: ["58A05", "37C10"]
level: undergrad
summary: 다양체의 매끄러운 접벡터장에는 점마다 그 점에서 출발하는 가장 긴 적분곡선이 하나씩 있다. 시각과 출발점을 함께 움직인 흐름은 열린집합에서 정의되고 매끄럽다. 유한한 시각에 끝나는 적분곡선은 콤팩트 집합을 벗어나 돌아오지 않으며, 콤팩트인 다양체에서는 모든 적분곡선이 모든 시각까지 이어진다.
requires: [smooth-manifold-in-rn, smooth-map-on-a-subset, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, tangent-vector-field-on-a-manifold, curves-and-mean-value-inequality, chain-rule-along-a-curve, interval, flow-of-an-autonomous-system, equilibrium-and-stability, differentiable-dependence-on-initial-values, continuously-differentiable-maps-are-locally-lipschitz, rn-identifications-and-concatenation, connected-space, connected-subsets-of-reals, upper-bound-and-supremum, least-upper-bound-property, compact-space, open-ball, subspace-topology, unit-sphere-in-rn, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, natural-logarithm, exponential-function]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Flows 소절 (원고 1025–1030행, 1091–1237행)"
    checked: original
    note: "출처는 상미분방정식의 정리를 인용해 적분곡선의 존재와 유일성을 증명한다. 유일성의 증명에서 두 곡선이 같은 시각의 집합이 열려 있고 닫혀 있다는 것을 쓰며, (2)의 증명이 이것을 따른다. 출처는 모든 적분곡선이 모든 시각까지 이어질 때의 흐름이 매끄럽다는 것을 유일성과 초깃값에 대한 매끄러운 의존에서 한 줄로 얻고, 일반적인 흐름의 정의역이 열려 있고 흐름이 매끄럽다는 것과 고정한 시각의 사상이 미분동형이라는 것은 증명 없이 적는다. 여기서는 (5)와 (6)으로 증명한다. 콤팩트인 다양체에서 적분곡선이 모든 시각까지 이어진다는 것을 출처는 짧은 시각의 사상을 거듭 합성해 보이고, 이 항목은 (7)에서 얻는다."
  - ref: martelli-geometric-topology
    loc: "1.1.7 Vector fields, p.11"
    checked: original
    note: "출처는 구간이 가장 클 때 적분곡선이 하나뿐이고 출발점에 따라 매끄럽게 변한다는 것을 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 직관의 지나친 일반 문장 셋과 출처 메모의 증명 유무를 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 것이고, 매끄러운 접벡터장 $X$와 국소 매개화 $\psi$로 옮긴 벡터장 $X_\psi$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이다. 곡선의 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 구간은 [[interval|구간]]의 것이다. 이어 붙인 벡터와 $te_1 \in \mathbb{R}^1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $L$은 자연수, $n$은 $n \ge 1$인 정수, $Q \subseteq \mathbb{R}^L$은 $n$차원 다양체이고, $X$는 $Q$ 위의 매끄러운 접벡터장이다.

**적분곡선.** $I$가 구간이고 $c : I \to \mathbb{R}^L$이 $I$에서 미분가능하며 모든 $t \in I$에서
$$
c(t) \in Q, \qquad c'(t) = X(c(t))
$$
이면 $c$를 $X$의 **적분곡선**(integral curve)이라 한다.

다음이 성립한다. 아래에서 $q \in Q$이다.

1. (매개화로 옮기기) $\psi : U \to \mathbb{R}^L$이 $Q$의 $n$차원 국소 매개화이고 $I$가 구간이라 하자. $a : I \to U$가 $u' = X_\psi(u)$의 해이면 $\psi \circ a$는 $X$의 적분곡선이다. 거꾸로 $c : I \to Q$가 $X$의 적분곡선이고 $c(I) \subseteq \psi(U)$이면 $\psi^{-1} \circ c$는 $u' = X_\psi(u)$의 해이다.
2. (유일) $c_1 : I_1 \to Q$와 $c_2 : I_2 \to Q$가 $X$의 적분곡선이고 $t_1 \in I_1 \cap I_2$에서 $c_1(t_1) = c_2(t_1)$이면 $I_1 \cap I_2$의 모든 점에서 $c_1 = c_2$이다.
3. (최대 적분곡선) 다음을 만족하는 구간 $J_q$와 $X$의 적분곡선 $\theta_q : J_q \to Q$가 정확히 하나 있다.
   - (i) $0 \in J_q$이고 $\theta_q(0) = q$이다.
   - (ii) $c : I \to Q$가 $X$의 적분곡선이고 $t_1 \in I$에서 $c(t_1) = q$이면, 모든 $t \in I$에서 $t - t_1 \in J_q$이고 $c(t) = \theta_q(t - t_1)$이다.

   $\theta_q$를 $q$에서 출발한 **최대 적분곡선**(maximal integral curve)이라 한다. $J_q$는 $\mathbb{R}$의 열린집합이고, $X$의 모든 적분곡선은 매끄럽다. $X(q) = 0$이면 $J_q = \mathbb{R}$이고 $\theta_q$의 값은 모두 $q$이다.
4. (시각 옮기기와 뒤집기) $s \in J_q$이고 $y = \theta_q(s)$이면
   $$
   J_y = \{t \in \mathbb{R} : s + t \in J_q\}
   $$
   이고 모든 $t \in J_y$에서 $\theta_y(t) = \theta_q(s + t)$이다. 또 $\alpha \ne 0$인 실수 $\alpha$에 대하여, $q$에서 출발한 $\alpha X$의 최대 적분곡선은 구간 $\{t \in \mathbb{R} : \alpha t \in J_q\}$에서 정의되고 $t$에서의 값이 $\theta_q(\alpha t)$이다.
5. (흐름은 매끄럽다)
   $$
   \begin{aligned}
   &\mathscr{D}_X = \{te_1 \frown x : \\
   &\quad x \in Q,\ t \in J_x\} \subseteq \mathbb{R}^{1+L}
   \end{aligned}
   $$
   은 $n + 1$차원 다양체 $\mathbb{R}^1 \frown Q$에서 열린집합이고, $te_1 \frown x$를 $\theta_x(t)$로 보내는 사상 $\mathscr{D}_X \to Q$는 매끄럽다. 이 사상을 $X$의 **흐름**(flow)이라 한다.
6. (고정한 시각) $t$가 실수이면 $Q_t = \{x \in Q : t \in J_x\}$는 $Q$에서 열린집합이고, $x$를 $\theta_x(t)$로 보내는 사상은 $Q_t$에서 $Q_{-t}$로 가는 매끄러운 미분동형이며, 그 역은 $y$를 $\theta_y(-t)$로 보낸다.
7. (유한한 시각에 끝나면 콤팩트 집합을 벗어난다) $C \subseteq Q$가 [[compact-space|콤팩트 집합]]이라 하자.
   - (i) $J_q$가 위로 유계이면 $t_1 \in J_q$가 있어, $t_1 < t$인 모든 $t \in J_q$에서 $\theta_q(t) \notin C$이다.
   - (ii) $J_q$가 아래로 유계이면 $t_1 \in J_q$가 있어, $t < t_1$인 모든 $t \in J_q$에서 $\theta_q(t) \notin C$이다.
8. (콤팩트 집합에 머물면 끝나지 않는다) $C \subseteq Q$가 콤팩트 집합이고 $t_1 \in J_q$라 하자. $t_1 \le t$인 모든 $t \in J_q$에서 $\theta_q(t) \in C$이면 $J_q$는 위로 유계가 아니고, $t \le t_1$인 모든 $t \in J_q$에서 $\theta_q(t) \in C$이면 $J_q$는 아래로 유계가 아니다. 따라서 모든 $t \in J_q$에서 $\theta_q(t) \in C$이면 $J_q = \mathbb{R}$이다. 특히 $Q$가 콤팩트이면 모든 $q \in Q$에서 $J_q = \mathbb{R}$이다.
9. (유클리드 공간의 열린집합) $n = L$이면 $Q$는 $\mathbb{R}^L$의 열린집합이고, $J_q$와 $\theta_q$는 각각 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]에서 $x' = X(x)$의 $I_q$와 $\varphi_q$이다.
:::

:::english
Let $Q \subseteq \mathbb{R}^L$ be a manifold of dimension $n \ge 1$ and $X$ a smooth tangent vector field on $Q$. An **integral curve** of $X$ is a differentiable $c : I \to \mathbb{R}^L$ on an interval $I$ with $c(t) \in Q$ and $c'(t) = X(c(t))$ for all $t \in I$. Let $q \in Q$.

1. Let $\psi : U \to \mathbb{R}^L$ be a local parametrization of $Q$ and $I$ an interval. If $a : I \to U$ solves $u' = X_\psi(u)$, then $\psi \circ a$ is an integral curve of $X$. Conversely, if $c : I \to Q$ is an integral curve with $c(I) \subseteq \psi(U)$, then $\psi^{-1} \circ c$ solves $u' = X_\psi(u)$.
2. If integral curves $c_1 : I_1 \to Q$ and $c_2 : I_2 \to Q$ agree at one point of $I_1 \cap I_2$, they agree on $I_1 \cap I_2$.
3. There are exactly one interval $J_q$ and one integral curve $\theta_q : J_q \to Q$ such that
   - (i) $0 \in J_q$ and $\theta_q(0) = q$;
   - (ii) if $c : I \to Q$ is an integral curve with $c(t_1) = q$ for some $t_1 \in I$, then $t - t_1 \in J_q$ and $c(t) = \theta_q(t - t_1)$ for all $t \in I$.

   $\theta_q$ is the **maximal integral curve** starting at $q$. $J_q$ is open in $\mathbb{R}$, and all integral curves of $X$ are smooth. If $X(q) = 0$, then $J_q = \mathbb{R}$ and $\theta_q$ is constant with value $q$.
4. If $s \in J_q$ and $y = \theta_q(s)$, then $J_y = \{t \in \mathbb{R} : s + t \in J_q\}$ and $\theta_y(t) = \theta_q(s + t)$ for all $t \in J_y$. For real $\alpha \ne 0$, the maximal integral curve of $\alpha X$ starting at $q$ is defined on $\{t \in \mathbb{R} : \alpha t \in J_q\}$ and has the value $\theta_q(\alpha t)$ at $t$.
5. $\mathscr{D}_X = \{te_1 \frown x : x \in Q,\ t \in J_x\}$ is open in the $(n + 1)$-dimensional manifold $\mathbb{R}^1 \frown Q$, and the map $\mathscr{D}_X \to Q$ sending $te_1 \frown x$ to $\theta_x(t)$, called the **flow** of $X$, is smooth.
6. For real $t$ the set $Q_t = \{x \in Q : t \in J_x\}$ is open in $Q$, and the map sending $x$ to $\theta_x(t)$ is a smooth diffeomorphism from $Q_t$ onto $Q_{-t}$, whose inverse sends $y$ to $\theta_y(-t)$.
7. Let $C \subseteq Q$ be compact.
   - (i) If $J_q$ is bounded above, there is $t_1 \in J_q$ with $\theta_q(t) \notin C$ for all $t \in J_q$ with $t_1 < t$.
   - (ii) If $J_q$ is bounded below, there is $t_1 \in J_q$ with $\theta_q(t) \notin C$ for all $t \in J_q$ with $t < t_1$.
8. Let $C \subseteq Q$ be compact and $t_1 \in J_q$. If $\theta_q(t) \in C$ for all $t \in J_q$ with $t_1 \le t$, then $J_q$ is not bounded above; if $\theta_q(t) \in C$ for all $t \in J_q$ with $t \le t_1$, then $J_q$ is not bounded below. Hence if $\theta_q(t) \in C$ for all $t \in J_q$, then $J_q = \mathbb{R}$. In particular, if $Q$ is compact, then $J_q = \mathbb{R}$ for all $q \in Q$.
9. If $n = L$, then $Q$ is open in $\mathbb{R}^L$, and $J_q$ and $\theta_q$ are the maximal interval $I_q$ and the maximal solution $\varphi_q$ of the autonomous system $x' = X(x)$.
:::

## 직관

접벡터장은 땅 위의 점마다 붙어 있는 화살표입니다. 나뭇잎을 한 점에 놓고 화살표가 시키는 방향과 빠르기로 흘러가게 하면 적분곡선이 그려집니다. 화살표가 늘 땅에 붙어 있으므로 나뭇잎은 땅을 떠나지 않습니다.

매개화는 땅의 지도입니다. 지도 한 장 안에서는 나뭇잎의 움직임이 $\mathbb{R}^n$의 자율 연립 방정식의 해이고, 그 방정식에 관한 정리를 그대로 쓸 수 있습니다((1)). 나뭇잎이 지도 밖으로 나가면 다음 지도로 옮겨 계속 따라갑니다. 이때 두 지도의 이야기가 어긋나지 않는 것은 적분곡선이 한 점에서 같으면 끝까지 같기 때문입니다((2)).

가까운 점에 놓은 나뭇잎은 가까이 흘러가는데, 지도 한 장 안의 짧은 시간에서만 아는 이 사실을 긴 시간으로 늘려야 합니다. (5)의 증명은 "여기까지는 된다"는 시각의 상한을 보고, 거기서도 짧은 시간만큼 더 갈 수 있으니 상한이 중간에 걸릴 수 없다고 말합니다.

적분곡선이 유한한 시각에 끝난다면 나뭇잎은 그 전에 콤팩트 집합을 모두 빠져나갑니다. 땅의 가장자리 밖으로 빠지거나 유한한 시각에 끝없이 멀어지는 것이 그런 경우입니다. 콤팩트 집합의 점에서는 어디에서 출발해도 공통된 시간 $\varepsilon$만큼은 더 흐를 수 있습니다. 끝나기 직전에 콤팩트 집합 안에 있었다면 거기서 $\varepsilon$만큼 더 갔을 것이므로 앞뒤가 맞지 않습니다((7)).

## 증명

:::idea
매개화로 옮겨 $\mathbb{R}^n$의 열린집합의 자율 연립 방정식으로 만들면 짧은 시각의 존재, 유일성, 매끄러움이 나온다. 유일성은 두 적분곡선이 같은 시각의 집합이 열려 있고 닫혀 있다는 것으로, 흐름의 매끄러움은 상한을 쓰는 논법으로 긴 시각까지 늘린다. (7)은 콤팩트 집합의 모든 점에서 공통된 짧은 시각 동안 적분곡선이 있다는 것을 쓴다.
:::

:::hint
두 적분곡선이 $s$에서 같으면, 그 점 근방의 매개화 하나로 둘을 함께 옮길 수 있다.
:::

:::hint
시각 $\tau$까지 잘 된다는 것을 알 때, $\theta_x(t) = \theta_{\theta_x(\tau)}(t - \tau)$로 $\tau$보다 뒤의 시각을 적는다.
:::

:::hint
(7)에서 점마다 $\varepsilon$을 고르지 말고, 공통된 $\varepsilon$이 있는 열린집합 전체로 $C$를 덮는다.
:::

:::proof
"매끄 (n)"은 부분집합 위의 매끄러운 사상, "매개 (n)"은 국소 매개화, 그래프, 방정식, "자율 (n)"은 자율 연립 방정식의 흐름, "의존 (n)"은 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 번호이다. $\psi : U \to \mathbb{R}^L$이 $Q$의 국소 매개화이면 $X_\psi$는 매끄러우므로(다양체 위의 매끄러운 접벡터장의 (1)) [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $u' = X_\psi(u)$에 자율의 번호들을 쓸 수 있다. 미분가능한 곡선은 연속이다.

**(1).** $a$가 해이면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해
$$
\begin{aligned}
(\psi \circ a)'(t) &= D\psi(a(t))\,X_\psi(a(t)) \\
&= X(\psi(a(t)))
\end{aligned}
$$
이다. 거꾸로 $c$가 적분곡선이고 $c(I) \subseteq \psi(U)$라 하고 $a = \psi^{-1} \circ c$라 하자. $t \in I$이면 $\psi^{-1}$은 $c(t)$ 근방에서 매끄러운 연장을 가지므로(매개 (3)) 같은 연쇄법칙에 의해 $a$는 $t$에서 미분가능하다. $c = \psi \circ a$를 미분하면 $D\psi(a(t))a'(t) = X(c(t)) = D\psi(a(t))X_\psi(a(t))$이고, $D\psi(a(t))$가 단사이므로 $a'(t) = X_\psi(a(t))$이다.

**(2).** $I = I_1 \cap I_2$라 하고 $S = \{t \in I : c_1(t) = c_2(t)\}$라 하자. $t_1 \in S$이고, $c_1 - c_2$가 연속이므로 $S$는 $I$에서 닫힌집합이다. $S$가 $I$에서 열린집합임을 보이자. $s \in S$이고 $\psi$가 $c_1(s)$ 근방의 국소 매개화라 하자. $\psi(U)$는 $Q$에서 열린집합이므로 양수 $\delta$가 있어, $I' = \{t \in I : |t - s| < \delta\}$에서 $c_1$과 $c_2$의 값이 모두 $\psi(U)$에 든다. $I' = \{s\}$이면 $I' \subseteq S$이다. 그렇지 않으면 $I'$은 구간이고, (1)에 의해 $\psi^{-1} \circ c_1$과 $\psi^{-1} \circ c_2$는 $I'$ 위에서 $u' = X_\psi(u)$의 해이며 $s$에서 값이 같다. 자율 (8)의 (i)에 의해 둘은 $I'$에서 같으므로 $I' \subseteq S$이다. $I$는 두 구간의 교집합이어서 사이의 점을 모두 가지므로 연결이고([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)), 따라서 $S = I$이다([[connected-space|연결공간]]의 (1)).

**짧은 시각.** 다음을 보이고 **짧은 시각의 사실**이라 부른다. 점 $y \in Q$마다 양수 $\varepsilon$과, $y$를 품고 $Q$에서 열린집합인 $V$가 있다. 점 $x \in V$마다 $\chi_x(0) = x$인 $X$의 적분곡선 $\chi_x : (-\varepsilon, \varepsilon) \to Q$가 있고, $te_1 \frown x$를 $\chi_x(t)$로 보내는 사상은 $|t| < \varepsilon$, $x \in V$인 점 전체에서 매끄럽다.

$\psi$를 $y$ 근방의 국소 매개화라 하고 $\psi(u_0) = y$라 하자. $u' = X_\psi(u)$의 $u$에서 출발한 최대 해를 $\varphi_u$, 그 최대 구간을 $I_u$라 하자. 의존의 $D$, $F$, $t_0$에 $\mathbb{R} \times U$, $F(t, u) = X_\psi(u)$, $0$을 넣는다. $F$는 모든 자연수 $k$에서 $k$번 연속미분가능하다. 따라서 의존 (2)와 (5)에 의해 $t \in I_u$인 $(t, u)$ 전체는 열린집합이고, $\varphi_u(t)$는 거기서 $(t, u)$의 매끄러운 함수이다. $(0, u_0)$이 이 집합에 들므로 양수 $\varepsilon$, $\rho$가 있어, $|t| < \varepsilon$이고 $u$가 [[open-ball|열린 공]] $B(u_0, \rho)$에 들면 $u \in U$이고 $t \in I_u$이다. $V = \psi(B(u_0, \rho))$는 $Q$에서 열린집합이다. $x \in V$이면
$$
\chi_x(t) = \psi\bigl(\varphi_{\psi^{-1}(x)}(t)\bigr)
$$
로 둔다. (1)에 의해 이것은 적분곡선이고 $\chi_x(0) = x$이다. $\psi$, $\psi^{-1}$과 $\varphi$가 매끄러우므로 $te_1 \frown x$의 사상으로 매끄럽다.

**(3).** $q$에 짧은 시각의 사실을 쓰면 $0$을 품는 구간에서 정의되고 $0$에서의 값이 $q$인 적분곡선이 있다. 그런 적분곡선의 정의역 전체의 합집합을 $J_q$라 하자. $0$을 품는 구간들의 합집합이므로 $J_q$는 구간이다. $t \in J_q$이면 $t$를 품는 정의역을 갖는 그런 적분곡선 $c$를 아무것이나 잡아 $\theta_q(t) = c(t)$로 둔다. (2)에 의해 이 값은 $c$를 고르는 데 따르지 않는다.

$t \in J_q$이고 $c : I \to Q$가 $0, t \in I$, $c(0) = q$인 적분곡선이라 하자. $c(t)$에 짧은 시각의 사실을 써서 얻은 $\varepsilon$과 $\chi_{c(t)}$로 $b(s) = \chi_{c(t)}(s - t)$라 하면 $b$는 $(t - \varepsilon, t + \varepsilon)$ 위의 적분곡선이고 $b(t) = c(t)$이다. (2)에 의해 $b$와 $c$는 공통된 정의역에서 같으므로 둘을 합쳐 구간 $I \cup (t - \varepsilon, t + \varepsilon)$ 위의 곡선을 얻는다. 이 구간의 점 $s$가 $|s - t| < \varepsilon$이면 $s$ 근방에서 이 곡선은 $b$이다. $|s - t| \ge \varepsilon$이면 $s \in I$이고, $t$도 $I$의 점이므로 $s$ 근방에서 이 구간의 점은 모두 $I$의 점이어서 이 곡선은 $c$이다. 따라서 이것은 적분곡선이고 $0$을 품는 구간에서 정의되며 $0$에서의 값이 $q$이다. 그러므로 $(t - \varepsilon, t + \varepsilon) \subseteq J_q$이고 그 위에서 $\theta_q = b$이다. 이로써 $J_q$는 열린집합이고, $\theta_q$는 $t$ 근방에서 매끄러운 적분곡선 $b$와 같으므로 매끄러운 적분곡선이다.

(i)은 정의이다. (ii)의 $c$에 대하여 $s$를 $c(s + t_1)$로 보내는 곡선은 $0$을 품는 구간 $\{t - t_1 : t \in I\}$ 위의 적분곡선이고 $0$에서의 값이 $q$이다. 따라서 이 구간은 $J_q$에 포함되고 값은 $\theta_q$와 같다. (i), (ii)를 만족하는 다른 $J'$, $\theta'$이 있으면 서로의 (ii)에 $t_1 = 0$으로 넣어 $J' \subseteq J_q$, $J_q \subseteq J'$이고 $\theta' = \theta_q$이다. 모든 적분곡선은 (ii)에 의해 어떤 $\theta_q$의 시각을 옮겨 제한한 것이므로 매끄럽다. $X(q) = 0$이면 값이 $q$인 상수 곡선 $\mathbb{R} \to Q$가 적분곡선이므로 (ii)에서 마지막 주장이 나온다.

**(4).** $\theta_q$는 $s$에서의 값이 $y$인 적분곡선이므로, $y$에 (3)의 (ii)를 쓰면 모든 $r \in J_q$에서 $r - s \in J_y$이고 $\theta_q(r) = \theta_y(r - s)$이다. $r = 0$을 넣으면 $-s \in J_y$이고 $\theta_y(-s) = q$이다. 이번에는 $\theta_y$가 $-s$에서의 값이 $q$인 적분곡선이므로, $q$에 (3)의 (ii)를 쓰면 모든 $t \in J_y$에서 $t + s \in J_q$이다. 두 포함을 합치면 $J_y$의 식이고, $r = s + t$로 두면 값의 식이다.

구간 $I$ 위의 곡선 $c$가 $X$의 적분곡선이면 $\{t : \alpha t \in I\}$ 위에서 $t$에서의 값이 $c(\alpha t)$인 곡선의 미분계수는 $\alpha c'(\alpha t) = (\alpha X)(c(\alpha t))$이므로 이것은 $\alpha X$의 적분곡선이다. $\alpha^{-1}$로 되돌리면 거꾸로도 성립한다. 그러므로 $\theta_q$에서 이렇게 얻은 곡선은 $\alpha X$에 대하여 (3)의 (i)과 (ii)를 만족한다.

**(5).** $\mathbb{R}^1 \frown Q$는 ℝᴺ 안의 매끄러운 다양체의 (3)에 의해 $n + 1$차원 다양체이다. $x$가 짧은 시각의 사실의 $V$에 들면 (3)의 (ii)에 의해 $(-\varepsilon, \varepsilon) \subseteq J_x$이고 그 위에서 $\theta_x = \chi_x$이다.

$q \in Q$이고 $T \in J_q$라 하자. 양수 $\delta$와, $q$를 품고 $Q$에서 열린집합인 $O$가 있어, $|t - T| < \delta$이고 $x \in O$이면 $t \in J_x$이고 $te_1 \frown x$를 $\theta_x(t)$로 보내는 사상이 그런 점 전체에서 매끄럽다는 것을 보이면 된다. 그러면 $\mathscr{D}_X$는 열려 있고, 매끄 (7)에 의해 흐름은 매끄럽다.

먼저 $T \ge 0$이라 하자. $\tau \in [0, T]$가($T = 0$이면 $\tau = 0$만 생각한다) **좋다**는 것을, 양수 $\delta$와 $q$를 품고 $Q$에서 열린집합인 $O$가 있어 모든 $x \in O$에서 $(-\delta, \tau + \delta) \subseteq J_x$이고 $te_1 \frown x$를 $\theta_x(t)$로 보내는 사상이 $-\delta < t < \tau + \delta$, $x \in O$인 점 전체에서 매끄럽다는 뜻으로 쓴다. 짧은 시각의 사실을 $q$에 쓰면 $0$은 좋다. 좋은 $\tau$ 전체의 집합은 공집합이 아니고 $T$ 이하이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 [[upper-bound-and-supremum|상한]] $\tau^*$를 갖는다. $0 \le \tau^* \le T$이므로 $\tau^* \in J_q$이다.

$y = \theta_q(\tau^*)$에 짧은 시각의 사실을 써서 $\varepsilon$과 $V$를 얻는다. $\theta_q$는 연속이므로 $\tau^*$에 충분히 가까운 $\tau \in J_q$에서는 $\theta_q(\tau) \in V$이다. $\tau^*$가 상한이므로 좋은 $\tau$ 가운데 $\tau > \tau^* - \varepsilon/2$이고 $\theta_q(\tau) \in V$인 것이 있다. 이 $\tau$의 $\delta$와 $O$를 잡고
$$
O' = \{x \in O : \theta_x(\tau) \in V\}
$$
라 하자. $x$를 $\theta_x(\tau)$로 보내는 사상은 $O$에서 매끄러우므로 연속이고, $O'$은 $q$를 품고 $Q$에서 열린집합이다. $x \in O'$이면 $z = \theta_x(\tau) \in V$에서 $(-\varepsilon, \varepsilon) \subseteq J_z$이므로 (4)에 의해 $|t - \tau| < \varepsilon$인 모든 $t$가 $J_x$에 들고
$$
\theta_x(t) = \theta_{\theta_x(\tau)}(t - \tau)
$$
이다. 오른쪽은 $|t - \tau| < \varepsilon$, $x \in O'$에서 $te_1 \frown x$의 매끄러운 사상이다. 곧 $x \in O'$일 때 $(-\delta, \tau + \delta)$와 $(\tau - \varepsilon, \tau + \varepsilon)$은 모두 $J_x$에 포함되고, 흐름은 이 시각들에서 매끄럽다(매끄 (7)). 두 구간의 합집합은 $(-\delta, \tau + \varepsilon)$을 포함하고 $\tau + \varepsilon > \tau^* + \varepsilon/2$이다.

따라서 $0 \le \sigma \le T$이고 $\sigma < \tau^* + \varepsilon/2$인 모든 $\sigma$는 좋다. $\delta$와 $\tau^* + \varepsilon/2 - \sigma$ 가운데 크지 않은 것과 $O'$을 쓰면 된다. 특히 $\tau^*$는 좋다. $\tau^* < T$이면 $\tau^*$보다 큰 좋은 수가 있어 $\tau^*$가 상한이라는 것과 어긋난다. 그러므로 $\tau^* = T$이고 $T$는 좋다. 이때의 $\delta$와 $O$가 구하는 것이다. $|t - T| < \delta$이면 $-\delta < t < T + \delta$이기 때문이다.

$T < 0$이면 $-X$를 생각한다. (4)에 의해 $-X$의 최대 적분곡선은 $-J_x = \{t : -t \in J_x\}$에서 정의되고 $t$에서의 값이 $\theta_x(-t)$이다. $-T > 0$이 $-J_q$에 들므로 위에서 보인 것을 $-X$와 $-T$에 쓰고, $te_1 \frown x$를 $-te_1 \frown x$로 보내는 선형사상을 합성하면 된다.

**(6).** $x$를 $te_1 \frown x$로 보내는 사상 $Q \to \mathbb{R}^1 \frown Q$는 매끄러우므로 연속이고, $Q_t$는 $\mathscr{D}_X$의 역상이므로 $Q$에서 열린집합이다. $x$를 $\theta_x(t)$로 보내는 사상은 이것과 흐름의 합성이므로 $Q_t$에서 매끄럽다. $x \in Q_t$이고 $y = \theta_x(t)$이면 (4)에 의해 $-t \in J_y$이고 $\theta_y(-t) = \theta_x(0) = x$이다. 곧 $y \in Q_{-t}$이고 $-t$의 사상이 $y$를 $x$로 되돌린다. $t$와 $-t$를 바꾸어도 같으므로 두 사상은 서로 역이다.

**(7).** $Q$에서 열린집합 $O$ 가운데, 모든 $x \in O$에서 $(-\varepsilon, \varepsilon) \subseteq J_x$인 양수 $\varepsilon$이 있는 것 전체의 집합족을 $\mathcal{O}$라 하자. 짧은 시각의 사실에 의해 $Q$의 모든 점은 $\mathcal{O}$의 어떤 원소에 든다. $C$는 콤팩트이므로 [[compact-space|콤팩트 공간]]의 (3)과 (4)에 의해 $\mathcal{O}$의 유한 개의 원소 $O_1, \dots, O_k$가 $C$를 덮는다. 이 유한 개의 집합마다 그런 양수를 하나씩 잡아 가장 작은 것을 $\varepsilon$이라 하면($C = \emptyset$이면 $\varepsilon = 1$) 모든 $x \in C$에서 $(-\varepsilon, \varepsilon) \subseteq J_x$이다.

(i) $\beta = \sup J_q$라 하고 $t_1 > \beta - \varepsilon/2$인 $t_1 \in J_q$를 잡는다. $t_1 < t$인 $t \in J_q$에서 $\theta_q(t) \in C$라고 하자. $\varepsilon/2 \in J_{\theta_q(t)}$이므로 (4)에 의해 $t + \varepsilon/2 \in J_q$이다. 그런데 $t + \varepsilon/2 > t_1 + \varepsilon/2 > \beta$이므로 $\beta$가 상계라는 것과 어긋난다.

(ii) (4)에 의해 $-X$의 최대 적분곡선의 정의역은 $-J_q$이고 이것은 위로 유계이다. (i)을 $-X$에 쓰면 된다.

**(8).** $J_q$가 위로 유계이면 (7)의 (i)의 $t_1$을 $t_2$로 쓸 때 $t_2 < t$인 모든 $t \in J_q$에서 $\theta_q(t) \notin C$이다. $J_q$는 열린집합인 구간이어서 최댓값이 없으므로 $t_1$과 $t_2$보다 큰 $t \in J_q$가 있고, 여기서 $\theta_q(t) \in C$라는 가정과 어긋난다. 아래쪽은 (7)의 (ii)로 같다. 구간 $J_q$가 위로도 아래로도 유계가 아니면 $J_q = \mathbb{R}$이다. $Q$가 콤팩트이면 $C = Q$로 둔다.

**(9).** $n = L$이면 ℝᴺ 안의 매끄러운 다양체의 (1)의 (i)에 의해 $Q$는 $\mathbb{R}^L$의 열린집합이고, $X$의 적분곡선은 $x' = X(x)$의 해이다. 자율 (1)과 (8)의 (i)에 의해 $I_q$와 $\varphi_q$는 (3)의 (i)과 (ii)를 만족하므로 $J_q$와 $\theta_q$이다. 여기서 $I_q$와 $\varphi_q$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 기호이다.
:::

## 예시와 반례

:::example[원 위에서 꼭대기로 다가가는 흐름]
[[unit-sphere-in-rn|단위원]] $\mathbb{S}^1 \subseteq \mathbb{R}^2$에서 $X(x) = (-x_1x_2,\ 1 - x_2^2)$이라 합시다. $x_1^2 + x_2^2 = 1$이면 $x$와 $X(x)$의 내적은 $x_2(1 - x_1^2 - x_2^2) = 0$이므로 접벡터장입니다. $q = (1, 0)$에서 출발한 최대 적분곡선은 [[hyperbolic-cosine-and-sine|쌍곡코사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]로
$$
\theta_q(t) = \Bigl(\frac{1}{\cosh t},\ \tanh t\Bigr)
$$
입니다. 첫째 성분의 미분계수는 $-\sinh t/(\cosh t)^2$, 둘째 성분의 미분계수는 $1 - (\tanh t)^2$이므로 식이 맞습니다. $\mathbb{S}^1$은 콤팩트이므로 (8)이 말하는 대로 $J_q = \mathbb{R}$입니다. $t$가 커지면 $\theta_q(t)$는 $(0, 1)$에 한없이 가까워지지만 거기에 닿지는 않습니다. $(0, 1)$에서는 $X$가 $0$이어서 상수 곡선이 최대 적분곡선이고, 닿았다면 (2)에 의해 둘이 같아야 하기 때문입니다.
:::

:::example[원판에서 오른쪽으로 흐르기]
$Q = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 < 1\}$이고 모든 점에서 $X(x) = (1, 0)$이면 $\theta_q(t) = (q_1 + t, q_2)$이고, $r = \sqrt{1 - q_2^2}$으로 쓰면 $J_q = (-r - q_1,\ r - q_1)$입니다. 끝나는 시각은 출발점마다 다릅니다. $C$가 $Q$의 콤팩트 집합이면 $C$는 반지름이 $1$보다 작은 어떤 닫힌 원판에 들어 있고, 나뭇잎은 $Q$의 가장자리에 가까워지면서 그 원판을 벗어납니다. (7)이 말하는 모습입니다.
:::

:::counterexample[벡터장이 접하지 않으면 적분곡선이 없을 수 있다]
$\mathbb{S}^1$의 점마다 $(1, 0)$을 주는 사상은 매끄럽지만 접벡터장이 아닙니다. $c : I \to \mathbb{S}^1$이 미분가능하고 $c'(t) = (1, 0)$이라 해 봅시다. $c_1(t)^2 + c_2(t)^2 = 1$을 미분하면 $c_1(t) = 0$이 모든 $t \in I$에서 성립하는데, 그러면 $c_1'(t) = 0$이어서 $c_1'(t) = 1$과 어긋납니다. 그러므로 어느 점에서도 이런 곡선이 출발하지 않습니다.
:::

:::counterexample[닫힌집합이지만 콤팩트가 아닌 다양체]
$Q = \mathbb{R}^1$에서 $X(x) = \exp(x_1)e_1$이라 합시다. $0$에서 출발한 최대 적분곡선은 $\{t \in \mathbb{R} : t < 1\}$에서 정의되고 [[natural-logarithm|자연로그]]로 $\theta_0(t) = -\ln(1 - t)\,e_1$입니다. $-\ln(1 - t)$의 미분계수 $1/(1 - t)$가 $\exp(-\ln(1 - t))$와 같기 때문입니다([[exponential-function|지수함수]]). $t$가 $1$에 가까워지면 이 값이 한없이 커지므로 더 늘릴 수 없습니다. $Q$에는 가장자리가 없지만 나뭇잎이 유한한 시각에 끝없이 멀어집니다. (8)에서 $Q$가 콤팩트라는 가정을 $\mathbb{R}^L$의 닫힌집합이라는 것으로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[$T > 0$이 $J_q$에 들고 $\theta_q(T) = q$이면 $J_q$는 무엇인가?]
$J_q = \mathbb{R}$이다. (4)에서 $s = T$로 두면 $y = q$이므로 $J_q = \{t : T + t \in J_q\}$이다. $0 \in J_q$에서 시작해 이 식을 되풀이하면 모든 정수 $k$에서 $kT \in J_q$이므로 구간 $J_q$는 위로도 아래로도 유계가 아니다. 또 모든 $t$에서 $\theta_q(t + T) = \theta_q(t)$이다.
:::

:::check[연결이 아닌 다양체에서 적분곡선이 한 연결 성분에서 다른 연결 성분으로 갈 수 있는가?]
갈 수 없다. 적분곡선 $c : I \to Q$는 연속이고 구간 $I$는 연결이므로 그 상은 $Q$의 연결 부분집합이다. 따라서 상은 한 연결 성분에 들어 있다.
:::
