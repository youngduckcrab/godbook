---
title: 경계가 없는 콤팩트 연결 1차원 다양체
title_en: "Compact Connected One-Dimensional Manifolds without Boundary"
aliases: ["원의 분류", "닫힌 1차원 다양체는 원이다", "closed 1-manifold is a circle"]
kind: theorem
field: low-dimensional-topology
msc: ["57R50", "57N65"]
level: undergrad
summary: "공집합이 아닌 콤팩트 연결 1차원 다양체는 원과 매끄럽게 미분동형이다. 단위 속력으로 계속 걸으면 어떤 시간 뒤에 처음으로 출발점에 돌아오고, 그 한 바퀴가 다양체 전체를 한 번씩 지난다."
requires: [unit-speed-curves-in-a-one-manifold, manifold-with-boundary, smooth-map-on-a-subset, periodic-curve, circle-curve, smooth-manifold-examples, heine-borel-in-rn, infimum-exists, homeomorphism, continuous-image-of-connected, continuous-image-of-compact, connected-subsets-of-reals, connected-component]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "9.4절 Compact 1-manifolds, Proposition 9.14 (1) (p.188)"
    checked: original
    note: "출처는 콤팩트 연결이고 경계가 없는 1차원 다양체가 S¹ 과 미분동형이라고 진술하고 핸들 분해로 증명한다. 이 항목은 (2), (3)에서 같은 결론을 얻으며, 증명은 단위 속력 최대 곡선의 주기를 쓰는 것으로 바꾸었다. (1)의 진술은 그 증명에서 나온 것이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.3.6, p. 23"
    checked: original
    note: "출처는 경계가 있을 수도 있는 콤팩트 연결 매끄러운 다양체가 S¹ 이나 [0, 1] 과 미분동형이라고 적는다. 진술은 차원을 밝히지 않지만 모스 함수로 하는 증명의 줄거리는 1차원인 경우의 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, B Simple curves, Definition 1.1 과 그 뒤 문단, p.11, curves.tex:49–62"
    checked: original
    note: "거리공간의 연결 부분집합으로서 점마다 구간과 위상동형인 근방을 갖는 것은 구간이나 원과 위상동형이라고 진술하고, 증명은 Gale 의 글을 가리킨다. (3)은 콤팩트이고 경계가 없을 때 위상동형 대신 매끄러운 미분동형으로 말한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체와 접공간은 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, $M$ 안의 단위 속력 곡선은 [[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 것이며, 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다. 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고 $\mathbb{S}^1 = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$이다. $N$은 자연수이고 $M \subseteq \mathbb{R}^N$은 공집합이 아닌 콤팩트 연결 $1$차원 다양체이다. 곧 $\operatorname{bdry} M = \emptyset$이다. 다음이 성립한다.

1. (한 바퀴) 양수 $L$이 정확히 하나 있어 다음이 성립한다. 모든 $p \in M$과 모든 단위벡터 $v \in T_pM$에 대하여, $\gamma(0) = p$이고 $\gamma'(0) = v$인 $M$ 안의 단위 속력 곡선 $\gamma : \mathbb{R} \to M$이 정확히 하나 있고, $\gamma$는 단순 $L$-주기 곡선이며 $\gamma(\mathbb{R}) = M$이다.
2. (원과의 미분동형) $\gamma$와 $L$이 (1)의 것이면, 모든 실수 $t$에서
   $$
   h\Bigl(\cos\frac{2\pi t}{L},\ \sin\frac{2\pi t}{L}\Bigr) = \gamma(t)
   $$
   인 함수 $h : \mathbb{S}^1 \to M$이 정확히 하나 있고, $h$는 매끄러운 미분동형이다.
3. (분류) $N'$이 자연수이고 $X \subseteq \mathbb{R}^{N'}$이라 하자. $X$가 공집합이 아닌 콤팩트 연결 $1$차원 다양체인 것은 정확히 매끄러운 미분동형 $\mathbb{S}^1 \to X$가 있을 때이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a nonempty compact connected $1$-dimensional manifold, so that $\operatorname{bdry} M = \emptyset$.

1. (One lap) There is exactly one $L > 0$ with the following property. For every $p \in M$ and every unit vector $v \in T_pM$ there is exactly one unit-speed curve $\gamma : \mathbb{R} \to M$ in $M$ with $\gamma(0) = p$ and $\gamma'(0) = v$, and $\gamma$ is a simple $L$-periodic curve with $\gamma(\mathbb{R}) = M$.
2. (Diffeomorphism with the circle) With $\gamma$ and $L$ as in (1), there is exactly one function $h : \mathbb{S}^1 \to M$ with $h(\cos(2\pi t/L), \sin(2\pi t/L)) = \gamma(t)$ for all real $t$, and $h$ is a smooth diffeomorphism.
3. (Classification) Let $X \subseteq \mathbb{R}^{N'}$. Then $X$ is a nonempty compact connected $1$-dimensional manifold exactly when there is a smooth diffeomorphism $\mathbb{S}^1 \to X$.
:::

## 직관

경계가 없는 콤팩트한 길을 일정한 빠르기로 걸으면 끝에 닿는 일이 없으므로 영원히 걸을 수 있습니다. 그런데 길이 콤팩트이므로 끝없이 새로운 곳만 지날 수는 없습니다. 같은 곳을 두 번 지나는 순간이 있고, 앞 항목에서 본 대로 그때는 같은 쪽을 보고 지나므로 그 뒤로는 같은 걸음이 되풀이됩니다. 처음으로 돌아오는 데 걸리는 시간이 $L$이고, 빠르기가 $1$이므로 $L$은 길의 길이이기도 합니다.

$\mathbb{R}^3$ 안의 매듭도 이 정리의 $M$이 될 수 있습니다. 정리는 매듭이 다양체로서 원과 구별되지 않는다고 말할 뿐, $\mathbb{R}^3$ 안에서 놓인 모양이 원과 같다고 말하지는 않습니다.

## 증명

:::idea
단위 속력 최대 곡선은 경계점에서만 멈추므로 $\mathbb{R}$ 전체에서 정의된다. 단사라면 $\mathbb{R}$과 콤팩트 집합 $M$이 위상동형이 되므로 단사가 아니고, 되돌아오는 시간 가운데 가장 작은 것이 $L$이다. 같은 결과를 원 $\mathbb{S}^1$ 자신에도 쓰면 두 곡선을 맞추어 미분동형을 얻는다.
:::

:::hint
$\gamma(T) = \gamma(0)$인 양수 $T$ 전체의 집합의 하한이 $0$이 될 수 없는 까닭은 무엇인가?
:::

:::proof
[[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 (1)–(7)을 "곡선의 (1)"처럼 쓴다.

**(1).** $p \in M$, $v \in T_pM$, $\lVert v \rVert = 1$이라 하고 $\gamma : J \to M$을 $(p, v)$의 단위 속력 최대 곡선이라 하자. $M$은 콤팩트이고 $\operatorname{bdry} M = \emptyset$이므로 곡선의 (7)의 (iii)에 의해 $J$는 위로도 아래로도 유계가 아니다. 곧 $J = \mathbb{R}$이다. $M$이 연결이므로 $M$ 자신이 유일한 연결 성분이고([[connected-component|연결 성분]]의 (7)), 곡선의 (7)의 (ii)에 의해 $\gamma(\mathbb{R}) = M$이다. 조건을 만족하는 $\gamma$가 하나뿐인 것은 곡선의 (4)의 (i)이다.

$\gamma$가 단사라면 곡선의 (7)의 (ii)에 의해 $\gamma : \mathbb{R} \to M$은 위상동형사상이고 $\mathbb{R}$이 콤팩트가 되는데, 이것은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 어긋난다. 따라서 $\gamma(s) = \gamma(t)$, $s < t$인 실수 $s$, $t$가 있고, 곡선의 (6)의 (i)에 의해 모든 실수 $x$에서 $\gamma(x + (t - s)) = \gamma(x)$이다. 특히 집합 $E = \{T \in \mathbb{R} : 0 < T,\ \gamma(T) = \gamma(0)\}$은 공집합이 아니다. $E$는 $0$을 하계로 가지므로 $L = \inf E$가 있다([[infimum-exists|하한의 존재]]의 (4)).

곡선의 (7)의 (ii)에 의해 $0$을 원소로 갖는 어떤 열린구간에서 $\gamma$는 단사이므로, $\eta > 0$이 있어 $0 < T < \eta$인 $T$는 $E$의 원소가 아니다. 따라서 $L \ge \eta > 0$이다. $\gamma(L) \ne \gamma(0)$이라면 $\gamma$가 연속이므로 $\delta > 0$이 있어 $|x - L| < \delta$인 모든 $x$에서 $\gamma(x) \ne \gamma(0)$이고, $E$의 원소는 모두 $L + \delta$ 이상이 되어 $L$이 하한이라는 데 어긋난다. 따라서 $\gamma(L) = \gamma(0)$이고, 곡선의 (6)의 (i)에 의해 $\gamma$는 $L$-주기 곡선이다. $0 \le s < t < L$이고 $\gamma(s) = \gamma(t)$라면 다시 곡선의 (6)의 (i)에 의해 $\gamma(t - s) = \gamma(0)$이므로 $t - s \in E$인데 $t - s < L$이 되어 모순이다. 따라서 $\gamma$는 단순 $L$-주기 곡선이다.

$L$이 $p$와 $v$에 따르지 않음을 보인다. $q \in M$이고 $w \in T_qM$이 단위벡터라 하자. $\gamma(t_0) = q$인 $t_0$이 있고, 곡선의 (1)에 의해 $w = \varepsilon\gamma'(t_0)$인 $\varepsilon \in \{1, -1\}$이 있다. $t$에서의 값이 $\delta(t) = \gamma(\varepsilon t + t_0)$인 곡선은 $M$ 안의 단위 속력 곡선이고 $\delta(0) = q$, $\delta'(0) = w$이다. 주기 곡선의 (6)의 (i)에 의해 $\delta(s) = \delta(t)$인 것은 정확히 $\varepsilon(s - t) \in L\mathbb{Z}$, 곧 $s - t \in L\mathbb{Z}$일 때이므로 $\delta$도 단순 $L$-주기 곡선이다. 끝으로 $\gamma$가 단순 $L$-주기이면서 단순 $L'$-주기 곡선이면 $L\mathbb{Z} = \{t : \gamma(t) = \gamma(0)\} = L'\mathbb{Z}$이고, 두 집합의 가장 작은 양수를 견주면 $L = L'$이다.

**(2).** $\beta(\theta) = (\cos\theta, \sin\theta)$로 정한 곡선 $\beta : \mathbb{R} \to \mathbb{S}^1$은 매끄럽고 $\beta'(\theta) = (-\sin\theta, \cos\theta)$이므로 $\mathbb{S}^1$ 안의 단위 속력 곡선이다. 그 상은 $\mathbb{S}^1$이고([[circle-curve|원 곡선]]의 (1)의 (iii)) $\beta$는 단순 $2\pi$-주기 곡선이다(주기 곡선의 (7)). $b(t) = \beta(2\pi t/L)$로 두자. $b(s) = b(t)$인 것과 $\gamma(s) = \gamma(t)$인 것은 모두 정확히 $s - t \in L\mathbb{Z}$일 때이므로, 모든 $t$에서 $h(b(t)) = \gamma(t)$인 함수 $h : \mathbb{S}^1 \to M$이 정확히 하나 있고 $h$는 단사이다. $\gamma(\mathbb{R}) = M$이므로 $h$는 전사이다.

$\mathbb{S}^1$은 $1$차원 다양체이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) $\beta$는 정의역을 더 늘릴 수 없으므로 단위 속력 최대 곡선이다. $t_0 \in \mathbb{R}$라 하자. 곡선의 (7)의 (ii)를 $\beta$와 $2\pi t_0/L$에 쓰면, $t_0$을 원소로 갖는 열린구간 $K$가 있어 $b(K)$는 $\mathbb{S}^1$에서 열린집합이고 $b|_K : K \to b(K)$는 매끄러운 미분동형이다. $b(K)$에서 $h = \gamma \circ (b|_K)^{-1}$이므로 $h$는 $b(K)$에서 매끄럽다. 이런 $b(K)$들이 $\mathbb{S}^1$을 덮으므로 $h$는 매끄럽다(부분집합 위의 매끄러운 사상의 (7)). 같은 식으로, 곡선의 (7)의 (ii)를 $\gamma$에 쓰면 $\gamma|_{K'} : K' \to \gamma(K')$이 매끄러운 미분동형이고 $\gamma(K')$이 $M$에서 열린집합인 열린구간 $K' \ni t_0$이 있고, $\gamma(K')$에서 $h^{-1} = b \circ (\gamma|_{K'})^{-1}$이다. 따라서 $h^{-1}$도 매끄럽다.

**(3).** $X$가 공집합이 아닌 콤팩트 연결 $1$차원 다양체이면 (2)가 미분동형을 준다. 거꾸로 매끄러운 미분동형 $g : \mathbb{S}^1 \to X$가 있다고 하자. $\mathbb{S}^1$은 공집합이 아닌 콤팩트 $1$차원 다양체이고, 구간 $\mathbb{R}$의 연속 상 $\beta(\mathbb{R})$이므로 연결이다([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2), [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)). $g$는 연속인 전사이므로 $X$는 공집합이 아니고 연결이며 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). 경계가 있는 다양체의 (7)에 의해 $X$는 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} X = g(\emptyset) = \emptyset$이므로 $1$차원 다양체이다.
:::

## 예시와 반례

:::example[반지름이 r 인 원]
$r > 0$이고 $M = \{x \in \mathbb{R}^2 : \lVert x \rVert = r\}$이면, $t$에서의 값이 $(r\cos\frac{t}{r},\ r\sin\frac{t}{r})$인 곡선은 $M$ 안의 단위 속력 곡선이고 단순 $2\pi r$-주기 곡선입니다. 따라서 (1)의 $L$은 $2\pi r$이고, (2)의 $h$는 $x$에서의 값이 $rx$인 함수입니다.
:::

:::example[꼬인 원]
$\theta$에서의 값이 $(\cos\theta, \sin\theta, \sin 2\theta)$인 곡선 $\mathbb{R} \to \mathbb{R}^3$의 상을 $M$이라 합시다. $\sin 2\theta = 2\cos\theta\sin\theta$이므로 $M = \{(a_1, a_2, 2a_1a_2) : a \in \mathbb{S}^1\}$입니다. $a$에서의 값이 $(a_1, a_2, 2a_1a_2)$인 함수는 매끄럽고, 앞의 두 좌표를 읽는 함수가 역함수이므로 $\mathbb{S}^1$에서 $M$으로의 매끄러운 미분동형입니다. (3)에 의해 $M$은 콤팩트 연결 $1$차원 다양체입니다.
:::

:::counterexample[콤팩트가 아니면 원이 아니다]
$\{te_1 : t \in \mathbb{R}\} = \mathbb{R}^1$은 공집합이 아닌 연결 $1$차원 다양체이지만 콤팩트가 아니므로 원과 미분동형이 아닙니다. 이때 $t$에서의 값이 $te_1$인 단위 속력 곡선은 $\mathbb{R}$ 전체에서 정의되지만 단사이고, 같은 곳으로 돌아오지 않습니다.
:::

:::counterexample[연결이 아니면 한 바퀴로 다 돌지 못한다]
중심이 같고 반지름이 $1$과 $2$인 두 원의 합집합은 콤팩트 $1$차원 다양체이지만 연결이 아닙니다. 단위 속력 최대 곡선의 상은 두 원 가운데 하나이고, 한 바퀴의 길이도 어느 원에서 출발하는지에 따라 $2\pi$이거나 $4\pi$입니다.
:::

## 확인 질문

:::check[(1)의 $\gamma$에서 $\gamma(\frac{L}{2}) = \gamma(0)$일 수 있는가?]
없습니다. $0 < \frac{L}{2} < L$이고 $\gamma$는 단순 $L$-주기 곡선이므로 두 값은 다릅니다.
:::

:::check[출발하는 방향을 $v$에서 $-v$로 바꾸면 (2)의 $h$는 어떻게 바뀌는가?]
새 곡선은 $t$에서의 값이 $\gamma(-t)$인 곡선이고 $L$은 그대로입니다. $(\cos(-\theta), \sin(-\theta)) = (\cos\theta, -\sin\theta)$이므로 새 미분동형은 $x$에서의 값이 $h(x_1, -x_2)$인 함수입니다.
:::
