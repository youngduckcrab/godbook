---
title: 경계가 있는 콤팩트 연결 1차원 다양체
title_en: "Compact Connected One-Dimensional Manifolds with Nonempty Boundary"
aliases: ["닫힌구간의 분류", "compact 1-manifold with boundary is an interval"]
kind: theorem
field: low-dimensional-topology
msc: ["57R50", "57N65"]
level: undergrad
summary: "경계가 공집합이 아닌 콤팩트 연결 1차원 다양체는 닫힌구간과 매끄럽게 미분동형이고 경계점은 정확히 둘이다. 한 경계점에서 안쪽으로 단위 속력으로 걸으면 모든 점을 한 번씩 지나 다른 경계점에 닿는다."
requires: [unit-speed-curves-in-a-one-manifold, manifold-with-boundary, heine-borel-in-rn, connected-component, connected-subsets-of-reals, continuous-image-of-connected, continuous-image-of-compact, homeomorphism, closed-interval-is-compact]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "9.4절 Compact 1-manifolds, Proposition 9.14 (2) (p.188)"
    checked: original
    note: "출처는 경계가 공집합이 아닌 콤팩트 연결 1차원 다양체가 구간 D¹ 과 미분동형이라고 진술하고 핸들 분해로 증명한다. 이 항목은 (2), (3)에서 같은 결론을 얻으며, 증명은 경계점에서 출발하는 단위 속력 최대 곡선으로 바꾸었다. (1)은 그 증명에서 나온 것이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.3.6, p. 23"
    checked: original
    note: "출처는 경계가 있을 수도 있는 콤팩트 연결 매끄러운 다양체가 S¹ 이나 [0, 1] 과 미분동형이라고 적는다. 진술은 차원을 밝히지 않지만 모스 함수로 하는 증명의 줄거리는 1차원인 경우의 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, B Simple curves, Definition 1.1 과 그 뒤 문단, p.11, curves.tex:49–62; D Smooth curves, Exercise 1.5, p.13, curves.tex:177–194"
    checked: original
    note: "거리공간의 연결 부분집합으로서 점마다 구간과 위상동형인 근방을 갖는 것은 구간이나 원과 위상동형이라고 진술하고, 증명은 Gale 의 글을 가리킨다. Exercise 1.5 는 두 반직선이 직각으로 만나는 곡선이 매끄러운 매개화를 갖지만 정칙인 것은 갖지 않음을 보이라는 문제이고, 반례 '꺾인 길은 다양체가 아니다'와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 안쪽 벡터와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, $M$ 안의 단위 속력 곡선과 $\mathbb{R}$의 부분집합에서 정의된 매끄러운 미분동형은 [[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 것이다. $N$은 자연수이고, $M \subseteq \mathbb{R}^N$은 경계가 있는 $1$차원 다양체이며 콤팩트이고 연결이고 $\operatorname{bdry} M \ne \emptyset$이다. 다음이 성립한다.

1. (끝에서 끝까지) $p \in \operatorname{bdry} M$이면 다음을 만족하는 양수 $\ell$과 $M$ 안의 단위 속력 곡선 $\gamma : [0, \ell] \to M$이 있고, 그런 $\ell$과 $\gamma$는 각각 하나뿐이다. $\gamma(0) = p$이고 $\gamma : [0, \ell] \to M$은 매끄러운 미분동형이다. 이때
   $$
   \begin{aligned}
   &\operatorname{bdry} M = \{p, \gamma(\ell)\}, \\
   &\gamma(\ell) \ne p
   \end{aligned}
   $$
   이고, $\gamma'(0)$은 $p$에서 안쪽 벡터, $\gamma'(\ell)$은 $\gamma(\ell)$에서 바깥쪽 벡터이다. 특히 $\operatorname{bdry} M$의 원소는 정확히 두 개이다.
2. (단위 구간과의 미분동형) $p \in \operatorname{bdry} M$이면 $h(0) = p$인 매끄러운 미분동형 $h : [0, 1] \to M$이 있다. $h : [0, 1] \to M$이 매끄러운 미분동형이면 $\operatorname{bdry} M = \{h(0), h(1)\}$이고, $h'(0)$은 안쪽 벡터, $h'(1)$은 바깥쪽 벡터이다.
3. (분류) $N'$이 자연수이고 $X \subseteq \mathbb{R}^{N'}$이라 하자. $X$가 콤팩트이고 연결이며 경계가 공집합이 아닌 경계가 있는 $1$차원 다양체인 것은 정확히 매끄러운 미분동형 $[0, 1] \to X$가 있을 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a compact connected $1$-dimensional manifold with boundary such that $\operatorname{bdry} M \ne \emptyset$.

1. (From end to end) If $p \in \operatorname{bdry} M$, there are $\ell > 0$ and a unit-speed curve $\gamma : [0, \ell] \to M$ in $M$ such that $\gamma(0) = p$ and $\gamma : [0, \ell] \to M$ is a smooth diffeomorphism, and $\ell$ and $\gamma$ are unique. Moreover $\operatorname{bdry} M = \{p, \gamma(\ell)\}$ and $\gamma(\ell) \ne p$, the vector $\gamma'(0)$ is inward at $p$, and $\gamma'(\ell)$ is outward at $\gamma(\ell)$. In particular $\operatorname{bdry} M$ has exactly two elements.
2. (Diffeomorphism with the unit interval) If $p \in \operatorname{bdry} M$, there is a smooth diffeomorphism $h : [0, 1] \to M$ with $h(0) = p$. If $h : [0, 1] \to M$ is a smooth diffeomorphism, then $\operatorname{bdry} M = \{h(0), h(1)\}$, $h'(0)$ is inward and $h'(1)$ is outward.
3. (Classification) Let $X \subseteq \mathbb{R}^{N'}$. Then $X$ is a compact connected $1$-dimensional manifold with nonempty boundary exactly when there is a smooth diffeomorphism $[0, 1] \to X$.
:::

## 직관

길의 한쪽 끝에서 안쪽을 보고 출발해 일정한 빠르기로 걷습니다. 왔던 곳으로 되돌아가는 일은 없습니다. 출발점은 길의 끝이라 지나쳐 갈 수 없는 곳이므로, 한 바퀴를 돌아 그곳을 다시 지나는 일도 없기 때문입니다. 길이 콤팩트이므로 새로운 곳만 끝없이 걸을 수는 없고, 멈추는 곳은 다른 경계점입니다. 그때까지 지난 곳이 길의 전부입니다.

이 정리에서 이어서 쓰이는 것은 경계점이 두 개라는 것과, 한 끝에서 들어온 곡선이 다른 끝에서는 나간다는 것입니다.

## 증명

:::idea
경계점 $p$에서 안쪽으로 출발하는 단위 속력 최대 곡선은 단사이다. 따라서 $M$ 전체와 미분동형이고, 정의역은 콤팩트인 구간 $[0, \ell]$이다. 단위 속력 곡선은 정의역의 끝에서만 경계점을 만나므로 경계점은 두 끝의 값뿐이다.
:::

:::hint
최대 곡선의 정의역이 콤팩트임을 $M$이 콤팩트라는 것에서 끌어내려면, 최대 곡선이 $M$과의 위상동형을 준다는 것을 먼저 알아야 한다. 왜 단사인가?
:::

:::proof
[[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 (1)–(7)을 "곡선의 (1)"처럼 쓴다.

**(1).** 곡선의 (2)에 의해 $\psi(0) = p$인 $M$의 단위 속력 국소 매개화 $\psi : [0, r) \to M$이 있다. $v = \psi'(0)$으로 두면 곡선의 (5)에 의해 $v$는 안쪽 벡터이고 $\lVert v \rVert = 1$이다. $\gamma : J \to M$을 $(p, v)$의 단위 속력 최대 곡선이라 하자. $\gamma(0) = p \in \operatorname{bdry} M$이므로 $0$은 $J$의 가장 작은 원소이거나 가장 큰 원소인데, 가장 큰 원소라면 $\gamma'(0) = v$가 바깥쪽 벡터가 되어([[manifold-with-boundary|경계가 있는 다양체]]의 (6)) 모순이다. 따라서 $0$은 $J$의 가장 작은 원소이다.

곡선의 (6)의 (ii)에 의해 $\gamma$는 단사이다. $M$은 연결이므로 $M$ 자신이 유일한 연결 성분이고([[connected-component|연결 성분]]의 (7)), 곡선의 (7)의 (ii)에 의해 $\gamma(J) = M$이고 $\gamma : J \to M$은 매끄러운 미분동형이다. 특히 $J$는 콤팩트 집합 $M$과 위상동형이므로 콤팩트이고 유계이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). 곡선의 (7)의 (iii)에 의해 $J$에 가장 큰 원소 $\ell$이 있고 $\gamma(\ell) \in \operatorname{bdry} M$이다. $J$는 두 점 이상을 갖는 구간이므로 $\ell > 0$이고 $J = [0, \ell]$이다. $\gamma$가 단사이므로 $\gamma(\ell) \ne p$이다. $\operatorname{bdry} M$의 점은 모두 $\gamma(t)$ 꼴이고, 곡선의 (5)에 의해 그때 $t$는 $0$이거나 $\ell$이다. 따라서 $\operatorname{bdry} M = \{p, \gamma(\ell)\}$이고, 같은 (5)에 의해 $\gamma'(0)$은 안쪽 벡터, $\gamma'(\ell)$은 바깥쪽 벡터이다.

하나뿐임을 보인다. $\ell_1 > 0$과 $\gamma_1 : [0, \ell_1] \to M$도 조건을 만족한다고 하자. 곡선의 (5)에 의해 $\gamma_1'(0)$은 안쪽 벡터이고, 곡선의 (1)에 의해 $\gamma_1'(0)$은 $v$이거나 $-v$이다. $v$가 안쪽 벡터이면 $-v$는 바깥쪽 벡터이므로 $\gamma_1'(0) = v$이다. 따라서 $\gamma_1$은 $(p, v)$에서 출발하는 단위 속력 곡선이고, 최대 곡선의 정의에 의해 $[0, \ell_1] \subseteq [0, \ell]$이고 $\gamma_1 = \gamma|_{[0, \ell_1]}$이다. $\gamma_1$은 전사이고 $\gamma$는 단사이므로 $\ell_1 = \ell$이다.

**(2).** (1)의 $\gamma$와 $\ell$로 $h(t) = \gamma(\ell t)$라 하면 $h : [0, 1] \to M$은 매끄러운 미분동형이고 $h(0) = p$이다.

이제 $h : [0, 1] \to M$이 매끄러운 미분동형이라 하자. $I = \{te_1 : 0 \le t \le 1\}$은 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} I = \{0_{\mathbb{R}^1}, e_1\}$이다(경계가 있는 다양체의 (9)의 (i)). 같은 항목의 (7)에 의해 $\operatorname{bdry} M = \{h(0), h(1)\}$이고 미분은 안쪽 벡터를 안쪽 벡터로, 바깥쪽 벡터를 바깥쪽 벡터로 옮긴다. $e_1$은 $0_{\mathbb{R}^1}$에서 안쪽 벡터이고 $e_1$에서 바깥쪽 벡터이며, 그 상은 각각 $h'(0)$과 $h'(1)$이다.

**(3).** $X$가 그런 다양체이면 (2)의 첫 문장이 미분동형을 준다. 거꾸로 매끄러운 미분동형 $h : [0, 1] \to X$가 있다고 하자. $[0, 1]$은 콤팩트이고 연결이므로([[closed-interval-is-compact|닫힌구간은 콤팩트하다]], [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)) 그 연속 상 $X$도 콤팩트이고 연결이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). 경계가 있는 다양체의 (7)에 의해 $X$는 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} X = \{h(0), h(1)\} \ne \emptyset$이다.
:::

## 예시와 반례

:::example[반원]
$M = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1,\ x_2 \ge 0\}$은 콤팩트이고 연결이며 경계는 $\{(1, 0), (-1, 0)\}$입니다. $p = (1, 0)$이면 (1)의 $\gamma$는 $[0, \pi]$에서 정의되고 $t$에서의 값이 $(\cos t, \sin t)$입니다. $\gamma'(0) = (0, 1)$은 안쪽 벡터이고, $\gamma'(\pi) = (0, -1)$은 $(-1, 0)$에서 바깥쪽 벡터입니다. $p = (-1, 0)$에서 출발하면 같은 길을 거꾸로 걷고 $\ell = \pi$는 그대로입니다.
:::

:::counterexample[콤팩트가 아니면 경계점이 하나일 수 있다]
$M = \{te_1 : 0 \le t < 1\}$은 연결이고 경계가 있는 $1$차원 다양체이며 $\operatorname{bdry} M = \{0_{\mathbb{R}^1}\}$입니다. $M$은 $\mathbb{R}^1$에서 닫혀 있지 않으므로 콤팩트가 아니고, 닫힌구간과 미분동형이 아닙니다.
:::

:::counterexample[꺾인 길은 다양체가 아니다]
$X = \{(t, |t|) : -1 \le t \le 1\}$은 $[0, 1]$과 위상동형이지만 경계가 있는 $1$차원 다양체가 아닙니다. 다양체라면 $q = (0, 0)$에서 출발하는 두 곡선, $t$에서의 값이 $(t, t)$인 것과 $(-t, t)$인 것($0 \le t < 1$)의 출발 속도 $(1, 1)$과 $(-1, 1)$이 모두 $1$차원인 $T_qX$에 들어야 하는데 두 벡터는 일차독립입니다. (3)의 판정은 위상동형이 아니라 매끄러운 미분동형에 대한 것입니다.
:::

## 확인 질문

:::check[(1)에서 $p$ 대신 다른 경계점 $\gamma(\ell)$에서 출발하면 $\ell$과 $\gamma$는 어떻게 바뀌는가?]
$\ell$은 같고, 새 곡선은 $t$에서의 값이 $\gamma(\ell - t)$인 $[0, \ell]$ 위의 곡선입니다. 이것은 $\gamma(\ell)$에서 출발하는 단위 속력 곡선이고 $M$과의 미분동형이므로, 하나뿐이라는 (1)의 결론에 의해 바로 그 곡선입니다.
:::

:::check[경계가 공집합이 아닌 콤팩트 연결 1차원 다양체에서, 두 끝의 속도 $\gamma'(0)$과 $\gamma'(\ell)$이 둘 다 안쪽 벡터일 수 있는가?]
없습니다. (1)에 의해 $\gamma'(\ell)$은 바깥쪽 벡터이고, 한 벡터가 안쪽이면서 바깥쪽일 수는 없습니다.
:::
