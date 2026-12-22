---
title: 레프셰츠 고정점 정리
title_en: The Lefschetz Fixed Point Theorem
aliases: [레프셰츠 정리, Lefschetz fixed point theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M20", "54H25"]
level: undergrad
summary: 단체 복합체의 실현에서 자신으로 가는 연속함수의 레프셰츠 수가 어떤 체에서 0이 아니면, 그 함수와 그 함수에 호모토픽한 연속함수는 모두 고정점을 갖는다. 고정점이 없으면 충분히 세분한 복합체에서 단체 근사의 대각성분이 모두 0이 된다는 것으로 증명한다. 실현과 위상동형인 공간과 실현의 수축에서도 같은 꼴을 얻는다.
requires: [abstract-simplicial-complex, chain-group, module, field, chain-map-of-a-simplicial-map, geometric-realization, iterated-barycentric-subdivision, subdivision-preserves-homology, simplicial-approximation, lefschetz-number, homotopy-of-maps, homeomorphism, retraction, continuous-map, euclidean-metric-on-rn, continuity-in-metric-spaces, realization-is-compact-hausdorff, heine-borel-in-rn, mesh-of-iterated-subdivision, cone-carrier-lemma, open-star-of-a-vertex, simplicial-approximation-theorem, composition-of-continuous-maps, simplicial-complex-examples, simplicial-approximation-examples, last-vertex-map, contractible-space, compact-space]
sources:
  - ref: bjorner-brouwer
    loc: "4.1 Lefschetz' theorem, Theorem 4.2, p.40"
    checked: original
    note: "(2)의 진술의 근거이다. 출처의 증명은 'Proof (Sketch)' 이다. 고정점이 없으면 콤팩트성에 의해 |f(x) − x| > ε 인 ε > 0 이 있고, 지름이 ε 보다 작은 세분 ∆′ 과 오차가 ε/2 보다 작은 단체 근사 f′ : ∆′ → ∆′ 를 잡은 뒤 대각합 공식을 쓴다고 적는다. 이 항목의 증명은 콤팩트성, 메시가 작은 세분, 단체 근사, 대각합 공식을 이 차례로 쓴다는 점에서 같다. 이 항목은 메시를 줄이는 세분(M번)과 단체 근사를 얻으려고 정의역을 다시 나누는 세분(N번)을 나누고, 대각성분이 0 이라는 것을 (1)로 따로 증명한다. 출처는 역에 관하여, 꽤 넓은 공간들에서 L(f) = 0 이면 f 가 고정점이 없는 함수와 호모토픽하다는 것이 참이라고 증명 없이 적고 다른 책을 가리킨다. 이 항목은 그것을 다루지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $e_s$는 [[chain-group|사슬군]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $F$는 [[field|체]]이다. 단체 사상 $g$의 $g_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, 세분 사슬 사상 $\lambda^{K,N}$은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이고, 레프셰츠 수는 [[lefschetz-number|레프셰츠 수]]의 것이다. 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이고, 수축사상과 수축은 [[retraction|수축사상]]의 것이다. $K$는 단체 복합체이고 $\varphi : X_K \to X_K$는 [[continuous-map|연속함수]]이다.

**고정점.** 집합 $Y$와 함수 $h : Y \to Y$에 대하여 $h(y) = y$인 $y \in Y$를 $h$의 **고정점**(fixed point)이라 한다.

다음이 성립한다.

1. (고정점이 없으면 대각성분이 $0$이다) $K \ne \emptyset$이고 $\varphi$에 고정점이 없다고 하자. 그러면 정수 $M \ge 0$이 있어, $K' = \operatorname{Sd}^M K$와 연속함수
   $$
   \begin{aligned}
   \varphi' &= (\beta_K^M)^{-1} \circ \varphi \circ \beta_K^M : \\
   &\qquad X_{K'} \to X_{K'}
   \end{aligned}
   $$
   에 대하여 다음이 성립한다. $N \ge 0$이고 $g$가 $\varphi'$의 $N$번 세분한 단체 근사이면, 모든 $R$와 $0$ 이상인 모든 정수 $p$와 모든 $s \in K'^{(p)}$에서
   $$
   (g_\# \circ \lambda^{K',N})_p(e_s)(s) = 0
   $$
   이다.
2. (**레프셰츠 고정점 정리**) 어떤 체 $F$에서 $\varphi$의 $F$ 계수 레프셰츠 수가 $0$이 아니면, $\varphi$는 고정점을 갖고, $\varphi$와 호모토픽한 연속함수 $X_K \to X_K$도 모두 고정점을 갖는다.
3. (실현과 위상동형인 공간) $Y$가 위상공간이고 $\theta : Y \to X_K$가 위상동형사상이며 $h : Y \to Y$가 연속이라 하자. 어떤 체 $F$에서 $\theta \circ h \circ \theta^{-1} : X_K \to X_K$의 레프셰츠 수가 $0$이 아니면, $h$는 고정점을 갖고, $h$와 호모토픽한 연속함수 $Y \to Y$도 모두 고정점을 갖는다.
4. (실현의 수축) $A \subseteq X_K$에 부분공간 위상을 주고, $j : A \to X_K$가 포함함수, $r : X_K \to A$가 수축사상, $h : A \to A$가 연속이라 하자. $h$의 고정점은 정확히 $j \circ h \circ r : X_K \to X_K$의 고정점이다. 따라서 어떤 체 $F$에서 $j \circ h \circ r$의 레프셰츠 수가 $0$이 아니면 $h$는 고정점을 갖는다.

(2)는 한 방향의 정리이다. 레프셰츠 수가 $0$일 때 고정점이 있는지에 대해서는 아무것도 말하지 않는다.
:::

:::english
Let $K$ be a (finite) simplicial complex and $\varphi : X_K \to X_K$ a continuous map. For a set $Y$ and a function $h : Y \to Y$, a point $y \in Y$ with $h(y) = y$ is called a **fixed point** of $h$.

1. Suppose $K \ne \emptyset$ and $\varphi$ has no fixed point. Then there is an integer $M \ge 0$ such that, for $K' = \operatorname{Sd}^M K$ and $\varphi' = (\beta_K^M)^{-1} \circ \varphi \circ \beta_K^M : X_{K'} \to X_{K'}$, the following holds: if $N \ge 0$ and $g$ is a simplicial approximation of $\varphi'$ after $N$ subdivisions, then $(g_\# \circ \lambda^{K',N})_p(e_s)(s) = 0$ for every commutative ring $R$ with identity, every integer $p \ge 0$ and every $s \in K'^{(p)}$.
2. (**Lefschetz fixed point theorem**) If for some field $F$ the Lefschetz number of $\varphi$ with coefficients in $F$ is not $0$, then $\varphi$ and every continuous map $X_K \to X_K$ homotopic to $\varphi$ have a fixed point.
3. Let $Y$ be a topological space, $\theta : Y \to X_K$ a homeomorphism and $h : Y \to Y$ continuous. If for some field $F$ the Lefschetz number of $\theta \circ h \circ \theta^{-1}$ is not $0$, then $h$ and every continuous map $Y \to Y$ homotopic to $h$ have a fixed point.
4. Let $A \subseteq X_K$ have the subspace topology, let $j : A \to X_K$ be the inclusion, $r : X_K \to A$ a retraction, and $h : A \to A$ continuous. The fixed points of $h$ are exactly the fixed points of $j \circ h \circ r : X_K \to X_K$. Hence if for some field $F$ the Lefschetz number of $j \circ h \circ r$ is not $0$, then $h$ has a fixed point.

Statement (2) goes in one direction only. It says nothing about fixed points when the Lefschetz number is $0$.
:::

## 직관

고정점이 없는 함수는 모든 점을 조금이라도 옮깁니다. 실현은 콤팩트하므로 옮기는 거리에는 $0$보다 큰 최솟값이 있습니다. 복합체를 그 거리보다 잘게 나누면, 어떤 점도 자신과 같은 조각 안에 머물 수 없습니다. 이 사정이 사슬로 옮겨 가면 "단체 $s$를 나눈 조각 가운데 $s$ 위로 돌아오는 것이 없다"가 되고, 대각성분은 모두 $0$입니다. 대각합이 모두 $0$이므로 레프셰츠 수도 $0$입니다. 정리는 이것을 뒤집어 말한 것입니다.

세분은 두 번 나오고 하는 일이 다릅니다. $M$번의 세분은 조각의 크기를 옮기는 거리보다 작게 만듭니다. $N$번의 세분은 이미 잘게 나눈 $K'$에서 단체 근사를 얻으려고 정의역만 다시 나누는 것입니다. 대각성분은 $K'$의 단체에서 잽니다. $K$의 단체에서 재면 고정점이 없어도 대각성분이 $0$이 아닐 수 있습니다(아래 반례).

레프셰츠 수는 호몰로지에서 셈한 것이라 함수를 호모토피로 바꾸어도 그대로입니다. 그래서 고정점이 있다는 결론이 $\varphi$ 하나가 아니라 $\varphi$와 호모토픽한 함수 전체에 대하여 나옵니다.

## 증명

:::idea
고정점이 없다고 하고 $\lVert \varphi(x) - x \rVert$의 최솟값 $\delta > 0$을 잡아, 메시가 $\delta$보다 작아지도록 $M$번 세분한다. 대각성분 하나가 $0$이 아니면 $s$ 안의 작은 단체 $t$가 $g$에 의해 $s$로 가고, $t$의 무게중심에서 $x$와 $\varphi(x)$가 세분한 단체 하나에 함께 든다. 이것은 메시가 $\delta$보다 작다는 것과 어긋난다.
:::

:::hint
$x \in X_K$에서의 값이 $\lVert \varphi(x) - x \rVert$인 함수는 콤팩트 집합 위의 연속함수입니다. 고정점이 없으면 최솟값은 어떤 수입니까?
:::

:::hint
$(g_\# \circ \lambda^{K',N})_p(e_s)(s) \ne 0$이면 $\lambda^{K',N}_p(e_s)$에 나오는 단체 $t$ 가운데 $g(t) = s$인 것이 있습니다. $\lambda^{K',N}_p(e_s)$는 어느 부분 복합체 안에 있습니까?
:::

:::hint
운반 단체가 $t$인 점 $y$를 잡고 단체 근사의 판정 $g(\operatorname{car}(y)) \subseteq \operatorname{car}(\varphi'(\beta_{K'}^N(y)))$를 써 보십시오.
:::

:::proof
**(1)의 증명.** $K \ne \emptyset$이고 $\varphi$에 고정점이 없다고 하자. $\mathbb{R}^{n_K}$의 거리는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $\lVert x - y \rVert$이다.

*첫째, 옮기는 거리의 최솟값.* $X_K$에 부분공간 거리를 주면 그 거리위상은 실현의 위상이다(기하적 실현의 정의). $x \in X_K$에서의 값이 $u(x) = \lVert \varphi(x) - x \rVert$인 함수 $u : X_K \to \mathbb{R}$는 연속이다. 실제로 $x, y \in X_K$이면 삼각부등식에 의해
$$
\begin{aligned}
u(x) \le {}&\lVert \varphi(x) - \varphi(y) \rVert \\
&+ u(y) + \lVert y - x \rVert
\end{aligned}
$$
이고 $x$와 $y$를 바꾸어도 그러므로
$$
\begin{aligned}
&|u(x) - u(y)| \\
&\quad \le \lVert \varphi(x) - \varphi(y) \rVert + \lVert x - y \rVert
\end{aligned}
$$
이다. $x \in X_K$와 실수 $\varepsilon > 0$이 주어지면, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 실수 $\eta > 0$이 있어 $\lVert x - y \rVert < \eta$인 모든 $y \in X_K$에서 $\lVert \varphi(x) - \varphi(y) \rVert < \varepsilon/2$이다. $\eta$와 $\varepsilon/2$ 가운데 크지 않은 쪽을 $\eta'$이라 하면 $\lVert x - y \rVert < \eta'$인 $y$에서 $|u(x) - u(y)| < \varepsilon$이다. 같은 항목의 (2)에 의해 $u$는 연속이다.

$X_K$는 [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (ii)에 의해($L = K$로 둔다) $\mathbb{R}^{n_K}$의 콤팩트 부분집합이고, $K \ne \emptyset$이므로 공집합이 아니다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $u$가 최솟값을 갖는 점 $x_1 \in X_K$이 있다. $\delta = u(x_1)$이라 하자. $\varphi(x_1) \ne x_1$이므로 $\delta > 0$이고, 모든 $x \in X_K$에서 $\lVert \varphi(x) - x \rVert \ge \delta$이다.

*둘째, 잘게 나누기.* [[mesh-of-iterated-subdivision|거듭한 세분의 메시]]의 (6)에 의해 $K$의 $M$번 세분의 메시가 $\delta$보다 작은 정수 $M \ge 0$이 있다. $K' = \operatorname{Sd}^M K$, $\beta = \beta_K^M$이라 하자. 거듭한 무게중심 세분의 (1)의 (ii)와 (2)의 (iii)에 의해 $K' \ne \emptyset$이고 $\beta : X_{K'} \to X_K$는 위상동형사상이다. 따라서 $\varphi' = \beta^{-1} \circ \varphi \circ \beta$는 연속이고 $\beta \circ \varphi' = \varphi \circ \beta$이다. 다음을 (가)라 하자.

(가) $x' \in X_{K'}$이고 $\tau \in K'$이면, $x'$과 $\varphi'(x')$이 둘 다 $\operatorname{conv}_{K'} \tau$에 들지는 않는다.

둘 다 든다고 하고 $x = \beta(x')$이라 하자. $\beta(\varphi'(x')) = \varphi(x)$이므로 $x$와 $\varphi(x)$는 둘 다 $\beta(\operatorname{conv}_{K'} \tau)$의 원소이다. 거듭한 세분의 메시의 (2)에 의해 $\lVert \varphi(x) - x \rVert$는 $K$의 $M$번 세분의 메시 이하이고, 따라서 $\delta$보다 작다. 이것은 첫째 단계와 어긋난다.

*셋째, 대각성분.* $N \ge 0$이고 $g$가 $\varphi' : X_{K'} \to X_{K'}$의 $N$번 세분한 단체 근사라 하자. $J = \operatorname{Sd}^N K'$이라 하면 $g$는 $J$에서 $K'$으로의 단체 사상이다. $p \ge 0$이고 $s \in K'^{(p)}$이며 $c = \lambda^{K',N}_p(e_s) \in C_p(J; R)$라 하자. $c = \sum_{t \in J^{(p)}} c(t)\,e_t$이므로([[chain-group|사슬군]]의 (2))
$$
\begin{aligned}
&(g_\# \circ \lambda^{K',N})_p(e_s)(s) \\
&\quad = \sum_{t \in J^{(p)}} c(t)\,(g_\#)_p(e_t)(s)
\end{aligned}
$$
이다. 이 값이 $0$이 아니라고 하자. 그러면 $c(t) \ne 0$이고 $(g_\#)_p(e_t)(s) \ne 0$인 $t \in J^{(p)}$가 있다.

무게중심 세분은 호몰로지를 바꾸지 않는다는 정리의 (4)의 (ii)에 의해 $c$는 $J$의 부분 복합체 $\operatorname{Sd}^N \Delta_s$ 안에 있다. 여기서 $\Delta_s$는 $s$ 위의 꽉 찬 단체이고, "안에 있다"는 이 부분 복합체에 들지 않는 $p$-단체에서 $c$의 값이 $0$이라는 뜻이다([[cone-carrier-lemma|뿔 운반 보조정리]]). $c(t) \ne 0$이므로 $t \in \operatorname{Sd}^N \Delta_s$이다. 또 단체 사상이 유도하는 사슬 사상의 (3)에 의해 $(g_\#)_p(e_t)$는 $0$이거나 $e_{g(t)}$이거나 $-e_{g(t)}$이고 $s$에서의 값이 $0$이 아니므로 $g(t) = s$이다.

$\operatorname{car}_J(y) = t$인 $y \in X_J$를 하나 잡는다. [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (iii)에 의해 그런 점이 있다. $x' = \beta_{K'}^N(y)$라 하자. $t \in \operatorname{Sd}^N \Delta_s$이고 $\operatorname{car}_J(y) \subseteq t$이므로, 거듭한 무게중심 세분의 (3)의 (iii)을 복합체 $K'$과 단체 $s$에 쓰면
$$
x' \in \operatorname{conv}_{K'} s
$$
이다. $\tau = \operatorname{car}_{K'}(\varphi'(x'))$이라 하면 $\tau \in K'$이고, 단체 근사의 (2)의 (나)에 의해
$$
s = g(t) = g(\operatorname{car}_J(y)) \subseteq \tau
$$
이다. 기하적 실현의 (3)에 의해 $\operatorname{conv}_{K'} s \subseteq \operatorname{conv}_{K'} \tau$이므로 $x' \in \operatorname{conv}_{K'} \tau$이다. 같은 항목의 (2)의 (ii)에 의해 $\varphi'(x') \in \operatorname{conv}_{K'} \tau$이다. 이것은 (가)와 어긋난다. 따라서 대각성분은 $0$이다.

**(2)의 증명.** *첫째, $\varphi$.* $\varphi$에 고정점이 없으면 모든 체 $F$에서 $\varphi$의 레프셰츠 수가 $0$임을 보인다. $K = \emptyset$이면 레프셰츠 수는 빈 합 $0$이다. $K \ne \emptyset$이라 하고 (1)의 $M$, $K'$, $\varphi'$을 잡는다. 레프셰츠 수의 (4)의 (ii)를 $\theta = (\beta_K^M)^{-1} : X_K \to X_{K'}$에 쓰면 $\varphi$와 $\varphi'$의 레프셰츠 수는 같다. [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $\varphi'$의 단체 근사가 있다. 그 하나를 $(N, g)$라 하면, 레프셰츠 수의 (5)의 (i)에 의해 $\varphi'$의 레프셰츠 수는
$$
\sum_{p} (-1)^p \sum_{s \in K'^{(p)}} (g_\# \circ \lambda^{K',N})_p(e_s)(s)
$$
이고($p$는 $0$부터 $K'$의 차원까지 움직인다), (1)을 $R = F$에 쓰면 모든 항이 $0$이다.

*둘째, 호모토픽한 함수.* $\psi : X_K \to X_K$가 $\varphi$와 호모토픽하면 레프셰츠 수의 (2)에 의해 $\psi$의 레프셰츠 수도 $0$이 아니다. 첫째 단계를 $\psi$에 쓴다.

**(3)의 증명.** $h$와 호모토픽한 연속함수 $h_1 : Y \to Y$를 잡는다($h_1 = h$이어도 된다). 연속사상의 호모토피의 (3)과 (4)에 의해 $\theta \circ h \circ \theta^{-1}$과 $\theta \circ h_1 \circ \theta^{-1}$은 호모토픽하다. (2)에 의해 $\theta(h_1(\theta^{-1}(x))) = x$인 $x \in X_K$가 있다. $y = \theta^{-1}(x)$로 두면 $\theta(h_1(y)) = \theta(y)$이고 $\theta$가 단사이므로 $h_1(y) = y$이다.

**(4)의 증명.** $a \in A$이고 $h(a) = a$이면 $r(a) = a$이므로 $j(h(r(a))) = h(a) = a$이다. 거꾸로 $x \in X_K$이고 $j(h(r(x))) = x$이면 $x = h(r(x)) \in A$이다. 그러면 $r(x) = x$이고 $h(x) = x$이다. $j \circ h \circ r$은 연속함수의 합성이므로 연속이고([[composition-of-continuous-maps|연속함수의 합성]]), 나머지는 (2)이다.
:::

## 예시와 반례

:::example[둘레를 두 바퀴 도는 함수의 고정점]
$P$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]], $\varphi = X_g \circ \beta_P^{-1} : X_P \to X_P$를 [[simplicial-approximation-examples|단체 근사의 예]]의 (2)의 두 바퀴 도는 함수라 합시다. $g$는 $\varphi$의 $1$번 세분한 단체 근사이고, 꼭짓점 가운데 $\{0\}$ 하나만 $(g_\# \circ \lambda^P)_0$으로 자신에게 갑니다. 변에서는 $\{0, 1\}$과 $\{0, 2\}$의 대각성분이 $1$이고 $\{1, 2\}$의 대각성분이 $0$입니다. 그래서 레프셰츠 수의 (5)의 (i)에 의해 $\mathbb{R}$ 계수 레프셰츠 수는 $1 - 2 = -1$입니다. 그러므로 $\varphi$는 고정점을 갖습니다. 실제로 $e_{P,0}$이 고정점입니다. $\operatorname{Sd} P$의 꼭짓점 $1$은 $\{0\}$의 번호이므로 $\beta_P$는 $1$의 점을 $e_{P,0}$으로 보내고, $g(1) = 0$이므로 $X_g$는 $1$의 점을 다시 $e_{P,0}$으로 보냅니다.

$\varphi$만 본다면 정리가 필요 없습니다. 정리가 더 말해 주는 것은 $\varphi$와 호모토픽한 연속함수가 모두 고정점을 갖는다는 것입니다. $\varphi$를 호모토피로 어떻게 바꾸더라도 고정점을 모두 없앨 수는 없습니다.
:::

:::counterexample[세분하지 않은 복합체에서 잰 대각성분]
$P$를 위의 예와 같게 합시다. $\operatorname{Sd} P$의 꼭짓점 $1, 5, 4, 20, 16, 17$을 이 차례로 한 칸씩 옮기는 함수 $\rho$($1$을 $5$로, $5$를 $4$로, …, $17$을 $1$로 보냅니다)는 $\operatorname{Sd} P$에서 $\operatorname{Sd} P$로의 단체 사상이고, $\varphi = \beta_P \circ X_\rho \circ \beta_P^{-1} : X_P \to X_P$는 둘레를 조금 돌립니다. $X_\rho(y) = y$이면 $\rho(\operatorname{car}(y)) = \operatorname{car}(y)$인데, 공집합이 아니면서 $\rho$로 자신에게 가는 꼭짓점의 집합은 여섯 개 전체뿐이고 그것은 $\operatorname{Sd} P$의 단체가 아닙니다. 그래서 $\varphi$에는 고정점이 없습니다.

$\ell_P$를 [[last-vertex-map|마지막 꼭짓점 사상]]이라 하면 $g = \ell_P \circ \rho$는 $\varphi$의 $1$번 세분한 단체 근사입니다. 모든 $y \in X_{\operatorname{Sd} P}$에서 $\operatorname{car}(X_\rho(y)) = \rho(\operatorname{car}(y))$이고 마지막 꼭짓점 사상의 (4)의 (iii)을 점 $X_\rho(y)$에 쓸 수 있으므로 $g(\operatorname{car}(y)) \subseteq \operatorname{car}_P(\varphi(\beta_P(y)))$이기 때문입니다. $g$는 $1, 5, 4, 20, 16, 17$을 차례로 $1, 1, 2, 2, 2, 0$으로 보냅니다. $f = g_\# \circ \lambda^P$를 셈하면
$$
\begin{aligned}
f_0(e_{\{2\}}) &= e_{\{2\}}, \\
f_1(e_{\{0,2\}}) &= -e_{\{0,1\}} + e_{\{0,2\}}
\end{aligned}
$$
이므로 $\{2\}$와 $\{0, 2\}$에서 대각성분이 $1$입니다. 고정점이 없는데도 $K = P$에서 바로 잰 대각성분은 $0$이 아닙니다. 나머지 대각성분은 $0$이어서 레프셰츠 수는 $1 - 1 = 0$이고 정리와 어긋나지 않습니다. (1)에서 $M$번 세분한 $K'$으로 옮기는 단계를 뺄 수 없다는 것을 보여 줍니다.
:::

:::counterexample[콤팩트하지 않은 축약가능한 공간]
$h(x) = x + 1$로 정한 $h : \mathbb{R} \to \mathbb{R}$는 연속이고 고정점이 없습니다. 한편 $\mathbb{R}$는 [[contractible-space|축약가능한 공간]]의 (6)의 (ii)에 의해 축약가능합니다. 축약가능한 실현 $X_K$에서는 레프셰츠 수의 (7)에 의해 모든 연속함수 $X_K \to X_K$의 레프셰츠 수가 $1$이고 고정점이 있으므로, $\mathbb{R}$는 그런 공간과 다릅니다. 실현은 모두 콤팩트하지만 $\mathbb{R}$는 콤팩트가 아니어서([[compact-space]]의 (8)의 (vi)) 어떤 단체 복합체의 실현과도 위상동형이 아니고, (3)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[레프셰츠 수는 고정점의 개수인가?]
$\varphi$의 $\mathbb{R}$ 계수 레프셰츠 수가 $1$이면 고정점은 하나입니까?

---

그렇지 않을 수 있습니다. 정리는 고정점이 적어도 하나 있다는 것만 말합니다. $\{0, 1\}$ 위의 꽉 찬 단체의 실현에서 항등함수의 레프셰츠 수는 $1$이지만([[lefschetz-number|레프셰츠 수]]의 (7)) 모든 점이 고정점입니다. 위의 예에서 보았듯이 음수일 수도 있습니다.
:::

:::check[한 체에서 레프셰츠 수가 0일 때]
$\mathbb{Z}_2$ 계수 레프셰츠 수가 $0$인 $\varphi$에는 고정점이 없다고 말할 수 있습니까?

---

말할 수 없습니다. 정리는 $0$이 아닐 때만 결론을 줍니다. 또 다른 체에서 $0$이 아니면 고정점이 있습니다. 레프셰츠 수의 (6)에 의해 $\mathbb{R}$ 계수에서 셈해 보면 충분합니다. $\mathbb{R}$ 계수에서도 $0$이면 이 정리로는 알 수 없습니다.
:::

:::check[증명에서 p = 0 인 단체]
(1)의 증명의 셋째 단계는 $s$가 꼭짓점 하나일 때도 성립합니까?

---

성립합니다. $s = \{v\}$이면 $\operatorname{Sd}^N \Delta_s$도 꼭짓점 하나뿐인 복합체이고, $t$는 그 꼭짓점입니다. 이때 $x' = e_{K',v}$이고, $g(t) = s$이면 $v$는 $\varphi'(e_{K',v})$의 운반 단체 $\tau$의 원소입니다. 그래서 $e_{K',v}$와 $\varphi'(e_{K',v})$가 함께 $\operatorname{conv}_{K'} \tau$에 듭니다.
:::
