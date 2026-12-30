---
title: 유계 불변집합에서의 되돌아옴
title_en: Recurrence in Bounded Invariant Sets
aliases: [해밀턴계의 되돌아옴 정리, 유계 집합의 푸앵카레 재귀 정리, recurrence theorem for Hamiltonian systems, Poincaré recurrence for volume-preserving maps]
kind: theorem
field: mechanics
msc: ["37B20", "37A05", "70H05"]
level: undergrad
summary: 유계인 열린집합을 자기 자신으로 보내고 부피를 보존하는 사상에서는 영집합을 뺀 모든 점이 처음 자리에 얼마든지 가까이, 얼마든지 늦은 시각에도 되돌아온다. 에너지가 어떤 값 이하인 집합이 콤팩트인 해밀턴계의 해도 그렇다.
requires: [conservation-of-phase-volume, hamiltonian-system-in-phase-space, flow-of-an-autonomous-system, derivative-along-solutions, open-set-in-metric-space, open-ball, continuously-differentiable-map, chain-rule-for-total-derivative, jacobian-matrix, determinant, iterates-of-a-map, injective-surjective-bijective, compact-space, heine-borel-in-rn, closed-box-in-rn, partition-of-a-box, jordan-measurable-set, jordan-measurable-set-operations, change-of-variables-theorem, inner-and-outer-approximation-by-boxes, distance-to-a-set, continuous-on-compact-is-uniformly-continuous, set-of-content-zero, null-set-in-rn, null-sets-and-content-zero, pairing-of-natural-numbers, rationals-are-countable, rationals-are-dense, interior-and-closure, k-times-continuously-differentiable]
proof: full
sources:
  - ref: cannas-symplectic-geometry
    loc: "2.6절 Fixed Points, Theorem 2.15, p.25"
    checked: original
    note: "출처는 부피가 유한한 다양체의 부피를 보존하는 미분동형사상에서, 공집합이 아닌 열린집합마다 그 집합으로 다시 들어오는 점이 있다는 것을 서로소인 집합들의 부피를 더해 증명한다. (1)은 유클리드 공간의 열린집합에서 다시 만날 때까지의 횟수의 상계를 함께 적은 것이다. (2)는 되돌아오지 않는 점 전체의 집합이 영집합이라는 더 강한 진술이고, (3)과 (4)는 이것을 흐름과 해밀턴계에 옮긴 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절, Theorem 8.11, p.241; 연습문제 8.11, p.242"
    checked: original
    note: "Theorem 8.11은 유계인 영역에서 부피를 보존하는 전단사에 대한 것이고, 같은 방법으로 열린집합마다 그 집합으로 다시 들어오는 점이 있음을 증명한다. 연습문제 8.11은 부피를 보존하는 흐름에서 유계인 불변집합의 점이 모두 비방황점임을 보이라는 것이다. (3)은 흐름에서 거의 모든 점이 되돌아온다는 진술이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수이고 $D$는 $\mathbb{R}^N$의 유계인 [[open-set-in-metric-space|열린집합]]이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\mathbb{R}^N$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다.

(1)과 (2)에서 $\varphi : D \to D$는 [[continuously-differentiable-map|연속미분가능]]한 [[injective-surjective-bijective|전단사]]이고 모든 $x \in D$에서 $|\det\,[D\varphi(x)]| = 1$이다. $\varphi^m$은 $\varphi$를 $m$번 [[iterates-of-a-map|반복]]한 사상이다. $x \in D$에 대하여, 모든 양수 $\delta$와 자연수 $M$마다 $m \ge M$이고
$$
\lVert \varphi^m(x) - x \rVert < \delta
$$
인 자연수 $m$이 있으면 $x$를 $\varphi$의 **되돌아오는 점**(recurrent point)이라 한다. 다음이 성립한다.

1. (정해진 횟수 안에 만난다) $S \subseteq D$가 콤팩트이고 조르당 가측이며 $\operatorname{vol}(S) > 0$이라 하자. $Q$가 $D \subseteq Q$인 [[closed-box-in-rn|닫힌 상자]]이고 $M$, $J$가 자연수이며
   $$
   (J + 1)\operatorname{vol}(S) > \operatorname{vol}(Q)
   $$
   이면, $1 \le i \le J$이고 $\varphi^{iM}(S) \cap S \ne \emptyset$인 자연수 $i$가 있다.
2. (거의 모든 점이 되돌아온다) $D$의 점 가운데 되돌아오는 점이 아닌 것 전체의 집합은 $\mathbb{R}^N$의 영집합이다. 특히 $D$에 포함되는 공집합이 아닌 열린집합은 모두 되돌아오는 점을 원소로 갖는다.
3. (흐름) $U$가 $\mathbb{R}^N$의 열린집합이고 $f : U \to \mathbb{R}^N$이 연속미분가능하며, $x \in U$에서 출발한 $x' = f(x)$의 최대 해를 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]에서와 같이 $\varphi_x : I_x \to \mathbb{R}^N$이라 하자. $D \subseteq U$이고 $D$의 모든 점에서 $\operatorname{div} f = 0$이며, 모든 $x \in D$에서 $I_x = \mathbb{R}$이고 모든 실수 $t$에서 $\varphi_x(t) \in D$라 하자.
   - (i) $\mathbb{R}^N$의 어떤 영집합에 들지 않는 $D$의 모든 점 $x$에서 다음이 성립한다. 모든 양수 $\delta$와 실수 $T$마다 $t \ge T$이고 $\lVert \varphi_x(t) - x \rVert < \delta$인 실수 $t$가 있다.
   - (ii) $\overline{D} \subseteq U$이고 모든 $x \in D$와 $t \in I_x$에서 $\varphi_x(t) \in D$이면, 모든 $x \in D$에서 $I_x = \mathbb{R}$이다.
4. (해밀턴 방정식) $H$가 $\mathbb{R}^{2n}$의 열린집합 $\mathcal{D}$에서 두 번 연속미분가능하고 $c$가 실수이며 집합 $\{x \in \mathcal{D} : H(x) \le c\}$가 콤팩트라 하자. $D = \{x \in \mathcal{D} : H(x) < c\}$는 유계인 열린집합이고, $U = \mathcal{D}$와 [[hamiltonian-system-in-phase-space|해밀턴 벡터장]] $f = X_H$에 대하여 (3)의 가정을 만족한다. 따라서 (3)의 (i)이 성립한다.
:::

:::english
Let $D \subseteq \mathbb{R}^N$ be a bounded open set. In (1) and (2), $\varphi : D \to D$ is a continuously differentiable bijection with $|\det[D\varphi(x)]| = 1$ for all $x \in D$. A point $x \in D$ is a **recurrent point** of $\varphi$ if for all $\delta > 0$ and $M \in \mathbb{N}$ there is $m \ge M$ with $\lVert\varphi^m(x) - x\rVert < \delta$. (1) Let $S \subseteq D$ be compact and Jordan measurable with $\operatorname{vol}(S) > 0$, let $Q \supseteq D$ be a closed box, and let $M, J \in \mathbb{N}$ satisfy $(J + 1)\operatorname{vol}(S) > \operatorname{vol}(Q)$. Then $\varphi^{iM}(S) \cap S \ne \emptyset$ for some $i$ with $1 \le i \le J$. (2) The set of points of $D$ that are not recurrent is a null set in $\mathbb{R}^N$. In particular every nonempty open subset of $D$ contains a recurrent point. (3) Let $f : U \to \mathbb{R}^N$ be continuously differentiable on an open set $U \supseteq D$, with $\operatorname{div} f = 0$ on $D$, and suppose that for every $x \in D$ the maximal solution $\varphi_x$ is defined on $\mathbb{R}$ and stays in $D$. (i) For all $x \in D$ outside some null set in $\mathbb{R}^N$: for every $\delta > 0$ and real $T$ there is $t \ge T$ with $\lVert\varphi_x(t) - x\rVert < \delta$. (ii) If $\overline{D} \subseteq U$ and $\varphi_x(t) \in D$ for all $x \in D$ and $t \in I_x$, then $I_x = \mathbb{R}$ for every $x \in D$. (4) Let $H$ be twice continuously differentiable on an open $\mathcal{D} \subseteq \mathbb{R}^{2n}$ and suppose $\{x \in \mathcal{D} : H(x) \le c\}$ is compact. Then $D = \{x \in \mathcal{D} : H(x) < c\}$ is a bounded open set satisfying the assumptions of (3) with $f = X_H$, so the conclusion of (3)(i) holds.
:::

## 직관

넓이가 한정된 방에 크기가 줄지 않는 양탄자를 계속 겹치지 않게 깔 수는 없습니다. 언젠가는 앞에 깐 것과 겹칩니다. $S$를 $\varphi$로 거듭 옮긴 집합들이 바로 그런 양탄자입니다. 부피가 모두 같고 모두 $D$ 안에 있으므로, 어느 둘은 만나야 합니다. $\varphi$가 일대일이므로 만난 둘을 같은 횟수만큼 되돌리면 $S$ 자신과 만나는 것을 얻습니다. (1)은 몇 번 안에 그런 일이 생기는지도 알려 줍니다.

(2)는 점 하나하나에 대한 말입니다. 되돌아오지 않는 점들을 가까이 모아 놓은 집합은 거듭 옮겨도 서로 겹치지 않습니다. 그런 집합은 부피가 $0$이어야 합니다. 되돌아오지 않는 점 전체는 이런 집합들을 번호를 붙여 모은 것이므로 영집합입니다.

되돌아오지 않는 점이 하나도 없다는 말은 아닙니다. 아래 예시에는 평형점으로 끝없이 다가가기만 하는 해가 있습니다. 또 언제 되돌아오는지는 점마다 다르고, 자유도가 크면 (1)이 주는 횟수는 매우 큽니다.

## 증명

:::idea
(1)은 서로소인 집합의 부피를 더한 것이다. (2)는 되돌아오지 않는 점의 집합을 콤팩트 집합 $F$의 열로 덮고, 각 $F$를 조금 부풀린 상자들의 합집합 $P$에 (1)과 같은 셈을 해서 $F$의 부피가 $0$임을 보인다. 흐름에서는 시각 $1$의 사상에 (2)를 쓴다.
:::

:::hint
유리수 $r$과 유리수 좌표의 점 $c$를 잡아, 중심이 $c$이고 반지름이 $r$인 공 안에 있으면서 $M$번째부터는 $c$에서 $2r$ 이상 떨어져 있는 점을 모아 본다.
:::

:::hint
$F$, $\varphi^M(F)$, $\varphi^{2M}(F)$, …가 서로소이면 콤팩트이므로 사이에 양의 거리가 있다. $F$를 조금 부풀려도 유한 개는 여전히 서로소이다.
:::

:::proof
**준비.** $i$가 $0$ 이상인 정수이면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 $\varphi^i : D \to D$는 연속미분가능한 전단사이고 야코비 행렬식의 절댓값은 $1$이다. $P \subseteq D$가 콤팩트이고 조르당 가측이면 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 $\varphi^i(P)$는 조르당 가측이고 $\operatorname{vol}(\varphi^i(P)) = \operatorname{vol}(P)$이다. $Q$는 $D \subseteq Q$인 닫힌 상자이다. $J$가 $0$ 이상인 정수, $M$이 자연수이고 $J + 1$개의 집합 $\varphi^{iM}(P)$($0 \le i \le J$)가 둘씩 서로소이면, 그 합집합은 $Q$에 포함되므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)와 부피의 단조성에 의해
$$
(J + 1)\operatorname{vol}(P) \le \operatorname{vol}(Q) \qquad (\ast)
$$
이다.

**(1)** ($\ast$)에 의해 $\varphi^{iM}(S)$($0 \le i \le J$)는 둘씩 서로소일 수 없다. $0 \le i < i' \le J$이고 $\varphi^{iM}(x) = \varphi^{i'M}(y)$인 $x, y \in S$가 있다. $\varphi^{iM}$은 단사이므로 $x = \varphi^{(i' - i)M}(y)$이고, $i' - i$가 구하는 수이다.

**(2)** 되돌아오는 점이 아닌 $D$의 점 전체의 집합을 $Z$라 하자. $c \in \mathbb{R}^N$과 양수 $r$에 대하여 $B_{c,r} = \{x \in \mathbb{R}^N : \lVert x - c \rVert \le r\}$로 쓴다. $B_{c,r} \subseteq D$인 $c$, $r$과 자연수 $M$에 대하여
$$
\begin{aligned}
&F(c, r, M) = \{x \in B_{c,r} : \\
&\quad m \ge M\text{인 모든 자연수 } m\text{에서} \\
&\quad \lVert \varphi^m(x) - c \rVert \ge 2r\}
\end{aligned}
$$
라 하자.

*$F = F(c, r, M)$은 콤팩트이다.* $B_{c,r}$는 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이고 $\varphi^m$은 연속이므로, $m$마다 부등식 하나를 만족하는 점의 집합은 닫힌집합이고 $F$는 이 닫힌집합들과 $B_{c,r}$의 교집합이다. $F$는 닫힌집합이고 유계이다.

*$\varphi^{iM}(F)$($i = 0, 1, 2, \dots$)는 둘씩 서로소이다.* $0 \le i < i'$이고 두 집합이 만나면 (1)에서처럼 $\varphi^{(i' - i)M}(y) \in F$인 $y \in F$가 있다. $F \subseteq B_{c,r}$이므로 $\lVert \varphi^{(i' - i)M}(y) - c \rVert \le r$인데, $(i' - i)M \ge M$이고 $y \in F$이므로 이 값은 $2r$ 이상이다. 모순이다.

*$F$는 부피가 $0$이다.* $F \ne \emptyset$이라 하고 $\varepsilon$을 양수라 하자. $\operatorname{vol}(Q) < (J + 1)\varepsilon$인 자연수 $J$를 잡고 $K_i = \varphi^{iM}(F)$($0 \le i \le J$)라 하자. 이들은 콤팩트이고 둘씩 서로소이다. $i \ne i'$이면 $K_i$에서 정의된 연속함수 $\operatorname{dist}(y, K_{i'})$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 (5)에 의해 양수이고, 하이네–보렐 정리의 (4)에 의해 최솟값을 갖는다. 이 유한 개의 최솟값 가운데 가장 작은 것을 $\mu$라 하면 $\mu > 0$이고, $i \ne i'$이면 $K_i$의 점과 $K_{i'}$의 점의 거리는 $\mu$ 이상이다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 근처의 고른 연속]]의 (2)를 거리공간 $D$와 그 콤팩트 부분집합 $F$, 연속 사상 $\varphi^{iM}$($0 \le i \le J$)에 쓰면, 양수 $\rho'$이 있어
$$
\begin{gathered}
x \in F, \quad y \in D, \quad \lVert x - y \rVert < \rho'
\end{gathered}
$$
이면 모든 $i$에서 $\lVert \varphi^{iM}(x) - \varphi^{iM}(y) \rVert < \mu/2$이다. [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 (4)의 (i)에 의해, 양수 $\rho < \rho'$을 $F_\rho = \{y : \operatorname{dist}(y, F) \le \rho\} \subseteq D$이도록 잡을 수 있다. $y \in F_\rho$이면 점과 집합 사이의 거리의 (2)에 의해 $\lVert x - y \rVert < \rho'$인 $x \in F$가 있다. 이제 $i \ne i'$이고 $y, y' \in F_\rho$이며 $\varphi^{iM}(y) = \varphi^{i'M}(y')$이라 하자. $y$, $y'$에 이렇게 잡은 $F$의 점을 $x$, $x'$이라 하면
$$
\begin{aligned}
&\lVert \varphi^{iM}(x) - \varphi^{i'M}(x') \rVert \\
&\quad < \frac{\mu}{2} + \frac{\mu}{2} = \mu
\end{aligned}
$$
가 되어 $\mu$의 뜻에 어긋난다. 따라서 $\varphi^{iM}(F_\rho)$($0 \le i \le J$)는 둘씩 서로소이다.

$F$를 포함하는 비퇴화 닫힌 상자의 충분히 촘촘한 균등 분할을 잡고, $F$와 만나는 작은 상자들의 합집합을 $P$라 하자. 상자들로 안팎에서 어림하기의 (4)의 (ii), (iii)에 의해 $F \subseteq P \subseteq F_\rho$이고, 같은 항목의 (1)에 의해 $P$는 조르당 가측이고 그 부피는 이 상자들의 부피의 합이다. $P$는 콤팩트이고 $\varphi^{iM}(P)$($0 \le i \le J$)는 둘씩 서로소이므로 ($\ast$)에 의해 $\operatorname{vol}(P) \le \operatorname{vol}(Q)/(J + 1) < \varepsilon$이다. 곧 $F$는 부피의 합이 $\varepsilon$보다 작은 유한 상자 덮개를 갖는다. $\varepsilon$은 임의이므로 $F$는 [[set-of-content-zero|부피가 0 인 집합]]이다.

*이런 $F$의 열이 $Z$를 덮는다.* $x \in Z$이면 양수 $\delta$와 자연수 $M$이 있어 $m \ge M$인 모든 $m$에서 $\lVert \varphi^m(x) - x \rVert \ge \delta$이다. 양의 유리수 $r$을 $3r \le \delta$이고 중심이 $x$이고 반지름이 $3r$인 열린 공이 $D$에 포함되도록 잡고, [[rationals-are-dense|유리수의 조밀성]]으로 모든 좌표가 유리수이고 $\lVert x - c \rVert \le r$인 점 $c$를 잡는다. 그러면 $B_{c,r} \subseteq D$이고, $m \ge M$이면
$$
\begin{aligned}
&\lVert \varphi^m(x) - c \rVert \\
&\quad \ge \lVert \varphi^m(x) - x \rVert - \lVert x - c \rVert \\
&\quad \ge 3r - r = 2r
\end{aligned}
$$
이므로 $x \in F(c, r, M)$이다.

[[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\kappa_1$, $\kappa_2$로 $\sigma_1(l) = l$, $\sigma_{k+1}(l) = (\sigma_k(\kappa_1(l)), \kappa_2(l))$이라 정하면 귀납법에 의해 $\sigma_k$는 자연수에서 자연수의 $k$짝 전체로 가는 전사이다. $k = N + 2$로 두고 앞의 $N + 1$개의 자리에 [[rationals-are-countable|유리수의 열거]]의 (5)를 쓰면, 자연수에서 $c \in \mathbb{Q}^N$, $r \in \mathbb{Q}$, $M \in \mathbb{N}$인 $(c, r, M)$ 전체로 가는 전사가 정해진다. $l$이 $(c, r, M)$으로 갈 때, $r > 0$이고 $B_{c,r} \subseteq D$이면 $E_l = F(c, r, M)$으로, 아니면 $E_l = \emptyset$으로 둔다. $Z \subseteq \bigcup_{l=1}^{\infty} E_l$이고 모든 $E_l$은 부피가 $0$이다. [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)은 부피가 $0$인 집합마다 그 집합만으로 정해지는 상자 덮개열을 주므로, $E_l$의 상자 덮개열을 모든 $l$에서 한꺼번에 정할 수 있다. ℝⁿ 의 영집합의 (4)에 의해 합집합은 영집합이고, 그 부분집합 $Z$도 영집합이다.

$V \subseteq D$가 공집합이 아닌 열린집합이면 $\operatorname{Int} V = V \ne \emptyset$이므로 영집합과 부피가 0 인 집합의 (3)의 (ii)에 의해 $V$는 영집합이 아니고, $V \not\subseteq Z$이다.

**(3)** (i) $x \in D$이면 $1$, $-1 \in I_x$이므로 $\varphi_1(x) = \varphi_x(1)$, $\varphi_{-1}(x) = \varphi_x(-1)$로 $D$에서 $D$로 가는 사상 둘을 얻고, 흐름의 (2)에 의해 이 둘은 서로 역이다. [[conservation-of-phase-volume|자리–운동량 부피의 보존]]의 (1)에 의해 $\varphi_1$은 연속미분가능하고, 해가 $D$에 머물며 $D$에서 $\operatorname{div} f = 0$이므로 야코비 행렬식은 $1$이다. 따라서 $\varphi_1$은 (2)의 가정을 만족하고, 흐름의 (2)를 되풀이해 쓰면 $\varphi_1^m(x) = \varphi_x(m)$이다. $x$가 $\varphi_1$의 되돌아오는 점이면, $\delta$와 $T$에 대하여 $M \ge T$인 자연수 $M$을 잡아 $m \ge M$이고 $\lVert \varphi_x(m) - x \rVert < \delta$인 $m$을 얻는다. 되돌아오는 점이 아닌 점의 집합은 (2)에 의해 영집합이다.

(ii) $\overline{D}$는 유계인 닫힌집합이므로 콤팩트이고 $U$에 포함된다. 흐름의 (7)의 (iii)을 $K = \overline{D}$에 쓴다.

**(4)** $K = \{x \in \mathcal{D} : H(x) \le c\}$라 하자. $H$는 연속이므로 $D$는 열린집합이고, $D \subseteq K$이므로 유계이다. $K$는 닫힌집합이므로 $\overline{D} \subseteq K \subseteq \mathcal{D}$이다. $H$는 제일적분이므로 $x \in D$이면 모든 $t \in I_x$에서 $H(\varphi_x(t)) = H(x) < c$, 곧 $\varphi_x(t) \in D$이다. (3)의 (ii)에 의해 $I_x = \mathbb{R}$이고, $\operatorname{div} X_H = 0$이다(자리–운동량 공간의 해밀턴계의 (1), (3)). $\square$
:::

## 예시와 반례

:::example[원판의 회전]
$D$가 $\mathbb{R}^2$의 원점을 중심으로 하는 반지름 $1$인 열린 원판이고 $\varphi$가 어떤 각만큼의 회전이라 합시다. $Q = [-1, 1] \times [-1, 1]$의 넓이는 $4$입니다. $S$가 $D$에 포함된 반지름 $\tfrac{1}{10}$인 닫힌 원판이면 넓이가 $\pi/100$이고 $128\pi/100 > 4$이므로, (1)에서 $J = 127$, $M = 1$로 둘 수 있습니다. 회전각이 무엇이든, $S$가 어디에 있든 $127$번 안에 $S$는 자기 자신과 다시 만납니다.
:::

:::example[되돌아오지 않는 해]
$n = 1$이고 $H(q, p) = \tfrac{1}{2}p^2 + \tfrac{1}{4}q^4 - \tfrac{1}{2}q^2$이라 합시다. $\{H \le 1\}$은 콤팩트이므로 (4)를 $c = 1$에 쓸 수 있습니다. 방정식은 $q' = p$, $p' = q - q^3$이고
$$
q(t) = \frac{2\sqrt{2}}{\exp(t) + \exp(-t)}, \quad p = q'
$$
은 $H = 0$인 해입니다. $t$가 커지면 $(q, p)$는 $(0, 0)$으로 수렴하므로 $(\sqrt{2}, 0)$에서 출발한 이 해는 처음 자리로 되돌아오지 않습니다. $D$ 안의 되돌아오지 않는 점은 모두 $H = 0$인 곡선 위에 있고, 이 곡선은 넓이가 $0$입니다.
:::

:::counterexample[부피를 보존하지 않는 사상]
$N = 1$이고 $D = (0, 1)$에서 $\varphi(x) = x^2$이라 합시다. $\varphi$는 $D$에서 $D$로 가는 연속미분가능한 전단사이지만, 모든 $x$에서 $\varphi^m(x)$는 $0$으로 수렴하므로 되돌아오는 점이 하나도 없습니다. $\varphi'(x) = 2x$의 절댓값은 $x = \tfrac{1}{2}$에서만 $1$입니다.
:::

:::counterexample[유계가 아닌 집합]
$H = \tfrac{1}{2}p^2$이면 흐름은 $(q + tp, p)$이고 넓이를 보존합니다. 그러나 $p \ne 0$인 점은 되돌아오지 않습니다. $\{H \le c\}$는 $c \ge 0$이면 $q$ 방향으로 끝없이 뻗어 있어 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[(4)에서 H = c 인 점들에 대해서는 무엇을 말하는가?]
아무것도 말하지 않습니다. 다루는 집합은 $H < c$입니다. $\{H \le c'\}$이 콤팩트인 더 큰 $c'$이 있으면 $H = c$인 점들도 $c'$에 대한 집합 $D$에 들지만, 그 가운데 평형점이 아닌 점이 모두 예외의 영집합에 들 수도 있습니다. 위의 되돌아오지 않는 해가 있는 $H = 0$이 그런 예입니다. 거기에서는 평형점 $(0, 0)$만 되돌아오는 점입니다.
:::

:::check[평형점과 주기해의 점은 되돌아오는 점인가?]
그렇습니다. 평형점에서는 모든 $t$에서 $\varphi_x(t) = x$이고, 주기가 $\tau$인 해에서는 $\tau$의 배수인 시각마다 정확히 처음 자리에 있습니다. (3)의 (i)의 조건은 이런 점에서 늘 성립합니다.
:::
