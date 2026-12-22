---
title: 반국소 단일연결 공간
title_en: Semilocally Simply Connected Space
aliases: [반국소 단일연결, 반국소적 단일연결, semilocally simply connected, semi-locally simply connected space]
kind: definition
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 점마다, 그 안에서 도는 닫힌 연속 경로가 전체 공간에서는 모두 상수 연속 경로와 경로 호모토픽인 근방이 있는 위상공간을 반국소 단일연결 공간이라 한다. 줄이는 일은 근방 안이 아니라 전체 공간에서 하면 된다. 국소 경로연결 공간에서는 끝점이 같은 두 연속 경로가 전체 공간에서 늘 경로 호모토픽인 경로연결 열린집합이 점마다 얼마든지 작게 있다는 것과 같은 말이다. 피복 공간과 그 아래 공간은 이 성질을 함께 갖거나 함께 갖지 않는다.
requires: [set, subset, power-set, group, topological-space, neighborhood, subspace-topology, continuous-map, homeomorphism, unit-circle-parametrization, complex-field, complex-plane-as-metric-space, continuous-path, path-connected-space, locally-path-connected-space, path-connected-subsets-of-reals, path-homotopy, groupoid-laws-for-paths, fundamental-group, simply-connected-space, fundamental-group-of-circle, punctured-plane-not-simply-connected, covering-map, path-lifting, lifting-correspondence, exponential-covering-of-circle]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Definition 7.2 와 그 뒤 문장, p. 18; Lemma 7.3 의 증명, p. 19; Corollary 7.6 의 증명 둘째 문단, p. 19"
    checked: original
    note: "출처 Definition 7.2 는 x 의 모든 근방이, x 에서의 그 안의 닫힌 경로가 모두 X 에서 줄어드는 근방 U 를 품는다는 꼴이다. 이 항목은 그런 근방이 하나 있다는 꼴로 정의하고 (1)에서 두 꼴이 같음을 보인다. 정의 바로 뒤 문장은 'All locally simply connected spaces are semi-locally simply connected.' 이고, (4)의 (ii)는 점마다 단일연결인 근방이 하나만 있으면 된다는 꼴이다. Lemma 7.3 의 증명은 경로연결이고 조건을 만족하는 근방 U 에서 x 에서 z 로 가는 경로의 경로류가 하나뿐이라는 것과, 그런 U 전체가 X 의 기저를 이룬다는 것을 쓴다. (2)와 (3)이 그것이다. Corollary 7.6 의 증명 둘째 문단은 단일연결인 피복 공간이 있으면 고르게 덮인 U 의 포함사상이 Y 를 거치므로 π₁(U) → π₁(X) 가 자명하다고 적는다. (5)의 (ii)는 같은 논법을 Y 가 반국소 단일연결인 경우로 넓힌 것이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 정의 semi-locally simply connected 와 그 뒤 예, topology/cover-project.tex:650–661"
    checked: original
    note: "출처는 점마다 열린 근방 U 가 있어 U 안의 닫힌 경로가 모두 줄어드는 것으로 정의하고 '(But the contraction need not take place in $U$.)' 라고 덧붙인다. 이 항목의 정의와 같은 꼴이며, 출처의 정의에는 닫힌 경로의 밑점이 적혀 있지 않다. 밑점을 가리지 않는다는 것은 U 가 경로연결일 때의 (2)이다. 예시 '$\\mathbb{C}$ 안의 $\\mathbb{C} - \\{0\\}$' 은 괄호 안의 말을 보여 준다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
위상공간은 [[topological-space]]의 것이고, 근방은 [[neighborhood]]의 것으로 늘 열린집합이다. 연속 경로와 상수 연속 경로는 [[continuous-path]], 경로 호모토픽은 [[path-homotopy]], 닫힌 연속 경로는 [[fundamental-group]]의 것이다. 경로연결 부분집합은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 피복 사상은 [[covering-map|피복 사상]]의 것이다. 아래에서 $X$는 위상공간이다. $U \subseteq X$일 때 "$U$ 안의 연속 경로"는 상이 $U$의 부분집합인 $X$의 연속 경로이다. 이것은 부분공간 위상을 준 $U$의 연속 경로와 같은 것이다([[continuous-path]]의 (5)).

**반국소 단일연결.** $x \in X$라 하자. $X$가 **$x$에서 반국소 단일연결**(semilocally simply connected at $x$)인 것은 정확히 다음 조건을 만족하는 $x$의 근방 $U$가 있을 때이다.

- $x$에서의 $U$ 안의 닫힌 연속 경로는 모두 $x$의 상수 연속 경로와 $X$에서 경로 호모토픽이다.

$X$가 **반국소 단일연결**(semilocally simply connected)인 것은 정확히 $X$의 모든 점에서 반국소 단일연결일 때이고, 이때 $X$를 **반국소 단일연결 공간**이라 한다. 경로 호모토피의 값은 $U$에 들지 않아도 된다. $X = \emptyset$이면 따질 점이 없으므로 $X$는 반국소 단일연결 공간이다.

다음이 성립한다.

1. (더 작은 근방) $x$의 근방 $U$가 정의의 조건을 만족하고 $U'$이 $U' \subseteq U$인 $x$의 근방이면 $U'$도 그 조건을 만족한다. 따라서 $X$가 $x$에서 반국소 단일연결인 것은 정확히 $x$의 모든 근방 $N$에 대하여, $U \subseteq N$이고 정의의 조건을 만족하는 $x$의 근방 $U$가 있을 때이다.
2. (경로연결 열린집합) $U$가 $X$의 공집합이 아닌 열린집합이고 경로연결 부분집합이라 하자. 다음 셋은 서로 같은 말이다.
   - (a) 시작점이 같고 끝점이 같은 $U$ 안의 두 연속 경로는 늘 $X$에서 경로 호모토픽이다.
   - (b) $U$의 모든 점 $x$에서, $x$에서의 $U$ 안의 닫힌 연속 경로는 모두 $x$의 상수 연속 경로와 $X$에서 경로 호모토픽이다.
   - (c) $U$의 어떤 점 $x$에서, $x$에서의 $U$ 안의 닫힌 연속 경로는 모두 $x$의 상수 연속 경로와 $X$에서 경로 호모토픽이다.

**집합족 $\mathcal{G}_X$.** $X$의 열린집합이고 경로연결 부분집합이며 (2)의 (a)를 만족하는 $U$ 전체의 집합족을 $\mathcal{G}_X$로 쓴다. 조건으로 정한 $\mathscr{P}(X)$의 부분집합이다. $\emptyset \in \mathcal{G}_X$이다.

3. (국소 경로연결 공간) $X$가 국소 경로연결이라 하자. $X$가 반국소 단일연결인 것은 정확히, $X$의 모든 점 $x$와 $x$의 모든 근방 $N$에 대하여 $x \in U$이고 $U \subseteq N$인 $U \in \mathcal{G}_X$가 있을 때이다.
4. (예)
   - (i) 단일연결 공간은 반국소 단일연결이다.
   - (ii) $x \in X$이고, 부분공간 위상을 주면 단일연결 공간인 $x$의 근방 $U$가 있으면 $X$는 $x$에서 반국소 단일연결이다.
5. (피복 공간) $p : Y \to X$가 피복 사상이라 하자.
   - (i) $X$가 반국소 단일연결이면 $Y$도 반국소 단일연결이다.
   - (ii) $Y$가 반국소 단일연결이면 $X$도 반국소 단일연결이다. 특히 $Y$가 단일연결이면 $X$는 반국소 단일연결이다.
:::

:::english
Topological spaces, neighbourhoods (always open), paths, constant paths, path homotopies, loops, path-connected subsets, locally path-connected spaces, simply connected spaces and covering maps are as in the corresponding entries. Below, $X$ is a topological space. For $U \subseteq X$, a path in $U$ is a path of $X$ whose image is a subset of $U$; this is the same thing as a path of $U$ with the subspace topology.

**Semilocally simply connected.** Let $x \in X$. The space $X$ is **semilocally simply connected at $x$** exactly when there is a neighbourhood $U$ of $x$ such that every loop at $x$ in $U$ is path homotopic in $X$ to the constant path at $x$. $X$ is **semilocally simply connected** exactly when it is so at all of its points. The path homotopy need not stay in $U$. The empty space is semilocally simply connected.

The following hold.

1. (Smaller neighbourhoods) If a neighbourhood $U$ of $x$ satisfies the condition and $U' \subseteq U$ is a neighbourhood of $x$, then $U'$ satisfies it too. Hence $X$ is semilocally simply connected at $x$ exactly when every neighbourhood $N$ of $x$ contains a neighbourhood $U$ of $x$ satisfying the condition.
2. (Path-connected open sets) Let $U$ be a non-empty open subset of $X$ that is path-connected. The following are equivalent. (a) Any two paths in $U$ with the same initial point and the same end point are path homotopic in $X$. (b) For every point $x$ of $U$, all loops at $x$ in $U$ are path homotopic in $X$ to the constant path at $x$. (c) For some point $x$ of $U$, all loops at $x$ in $U$ are path homotopic in $X$ to the constant path at $x$.

**The family $\mathcal{G}_X$.** We write $\mathcal{G}_X$ for the family of all open, path-connected subsets $U$ of $X$ satisfying (a) of (2). We have $\emptyset \in \mathcal{G}_X$.

3. (Locally path-connected spaces) Let $X$ be locally path-connected. Then $X$ is semilocally simply connected exactly when, for every point $x$ of $X$ and every neighbourhood $N$ of $x$, there is $U \in \mathcal{G}_X$ with $x \in U$ and $U \subseteq N$.
4. (Examples) (i) Simply connected spaces are semilocally simply connected. (ii) If $x \in X$ has a neighbourhood $U$ that is simply connected in the subspace topology, then $X$ is semilocally simply connected at $x$.
5. (Covering spaces) Let $p : Y \to X$ be a covering map. (i) If $X$ is semilocally simply connected, so is $Y$. (ii) If $Y$ is semilocally simply connected, so is $X$. In particular, if $Y$ is simply connected then $X$ is semilocally simply connected.
:::

## 직관

단일연결 공간에서는 닫힌 연속 경로가 모두 한 점으로 줄어듭니다. 반국소 단일연결은 이 요구를 두 번 느슨하게 합니다. 첫째로 작은 닫힌 연속 경로, 곧 정해진 근방 $U$ 안에서 도는 것만 봅니다. 둘째로 줄이는 동안에는 $U$ 밖으로 나가도 됩니다. 이름의 "반"은 이 둘째 뜻입니다. 경로는 국소적으로 보지만 줄이는 일은 공간 전체에서 합니다.

이 조건이 나오는 까닭은 피복 공간에 있습니다. 고르게 덮인 열린집합 위에는 판이 있고, 판은 아래의 열린집합과 똑같이 생겼습니다. 그래서 고르게 덮인 열린집합 안에서 도는 닫힌 연속 경로는 위층으로 그대로 옮겨져 다시 닫힌 연속 경로가 됩니다. 위층이 단일연결이면 그것은 위층에서 줄어들고, 줄어드는 모습을 아래로 내리면 아래층에서도 줄어듭니다. 위층에서 줄일 때 판을 벗어날 수 있으므로 아래층에서도 처음의 열린집합을 벗어날 수 있습니다.

(2)의 (a)는 이 조건을 쓰기 좋게 바꾼 것입니다. 경로연결 열린집합 $U$가 $\mathcal{G}_X$에 들면, $U$의 한 점에서 다른 점으로 $U$ 안에서 가는 길은 $X$에서의 경로류로는 하나뿐입니다. 그래서 어떤 연속 경로의 끝을 $U$ 안에서 조금 옮길 때, 옮겨 간 곳만 알면 경로류가 정해집니다.

## 성질의 증명

:::proof
아래에서 "군양 (3)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 번호이다. 경로류 $[\gamma]$는 모두 $X$에서의 것이다.

**(1)의 증명.** $x$에서의 $U'$ 안의 닫힌 연속 경로는 $x$에서의 $U$ 안의 닫힌 연속 경로이므로 첫 문장이 성립한다. $X$가 $x$에서 반국소 단일연결이고 $U_0$이 정의의 조건을 만족하는 $x$의 근방이면, $x$의 근방 $N$에 대하여 $U = U_0 \cap N$은 $x$의 근방이고 $U \subseteq N$이며 첫 문장에 의해 조건을 만족한다. 거꾸로는 $N = X$로 두면 된다.

**(2)의 증명.** (a)가 성립하고 $x \in U$라 하자. $x$의 상수 연속 경로도 $U$ 안의 연속 경로이고 시작점과 끝점이 $x$이므로 (b)가 성립한다. $U \ne \emptyset$이므로 (b)에서 (c)가 나온다.

(c)가 $U$의 점 $x$에서 성립한다고 하고, $\gamma$, $\delta$가 $y$에서 $z$로 가는 $U$ 안의 연속 경로라 하자. $U$가 경로연결 부분집합이므로 $x$에서 $y$로 가는 $U$ 안의 연속 경로 $\alpha$가 있다([[path-connected-space|경로연결 공간]]의 (1)). $\alpha \ast \gamma$와 $\alpha \ast \delta$는 $x$에서 $z$로 가는 $U$ 안의 연속 경로이고, $(\alpha \ast \gamma) \ast (\alpha \ast \delta)^-$는 $x$에서의 $U$ 안의 닫힌 연속 경로이다. $c$를 $x$의 상수 연속 경로라 하면 (c)에 의해
$$
[\alpha \ast \gamma]\,[(\alpha \ast \delta)^-] = [c]
$$
이다. 양변의 오른쪽에 $[\alpha \ast \delta]$를 곱하고 군양 (3), (4), (5)의 (ii)를 쓰면 $[\alpha \ast \gamma] = [\alpha \ast \delta]$, 곧 $[\alpha][\gamma] = [\alpha][\delta]$이다. 왼쪽에 $[\alpha^-]$를 곱하고 다시 (3), (4), (5)의 (ii)를 쓰면 $[\gamma] = [\delta]$이다. 따라서 $\gamma$는 $X$에서 $\delta$와 경로 호모토픽이고 (a)가 성립한다.

**(3)의 증명.** $X$가 반국소 단일연결이라 하고 $x \in X$와 $x$의 근방 $N$을 잡는다. (1)에 의해 $U_0 \subseteq N$이고 정의의 조건을 만족하는 $x$의 근방 $U_0$이 있고, $X$가 국소 경로연결이므로 $U \subseteq U_0$이고 경로연결 부분집합인 $x$의 근방 $U$가 있다. (1)에 의해 $U$는 점 $x$에서 (2)의 (c)를 만족하고, (2)에 의해 $U \in \mathcal{G}_X$이다.

거꾸로 뒤의 조건이 성립하면 $x \in X$에 대하여 $N = X$로 두어 $x \in U$인 $U \in \mathcal{G}_X$를 얻는다. $U$는 $x$의 근방이고 (2)의 (b)에 의해 정의의 조건을 만족한다.

**(4)의 증명.** (i) $U = X$로 두면 [[fundamental-group]]의 (4)에 의해 정의의 조건이 성립한다. (ii) $x$에서의 $U$ 안의 닫힌 연속 경로는 $U$의 닫힌 연속 경로이고, $U$가 단일연결이므로 $U$에서 $x$의 상수 연속 경로와 경로 호모토픽이다. [[path-homotopy]]의 (4)에 의해 $X$에서도 그렇다.

**(5)의 증명.** (i) $y \in Y$라 하고 $x = p(y)$로 둔다. $x$의 근방 $U$로서 정의의 조건을 만족하는 것이 있다. $p$가 연속이므로 $p^{-1}(U)$는 $y$의 근방이다. $\sigma$가 $y$에서의 $p^{-1}(U)$ 안의 닫힌 연속 경로이면 $p \circ \sigma$는 $x$에서의 $U$ 안의 닫힌 연속 경로이므로 $x$의 상수 연속 경로와 $X$에서 경로 호모토픽이다. $x$의 상수 연속 경로는 $y$의 상수 연속 경로와 $p$의 합성이므로, [[lifting-correspondence|들어올림 대응]]의 (5)에 의해 $\sigma$는 $Y$에서 $y$의 상수 연속 경로와 경로 호모토픽이다.

(ii) $x \in X$라 하자. $x$를 원소로 갖는 고르게 덮인 열린집합 $U$와 $U$ 위의 판의 족 $\mathcal{V}$가 있다. $p$가 전사이므로 $p(y) = x$인 $y \in Y$가 있고, $y \in V$인 판 $V \in \mathcal{V}$가 있다. $Y$가 반국소 단일연결이므로 정의의 조건을 만족하는 $y$의 근방이 있고, (1)에 의해 그것과 $V$의 교집합 $W$도 조건을 만족하는 $y$의 근방이다. $p|_V : V \to U$가 위상동형사상이고 $U$가 $X$의 열린집합이므로 $p(W)$는 $x$의 근방이다.

$\gamma$가 $x$에서의 $p(W)$ 안의 닫힌 연속 경로라 하자. $\sigma = (p|_V)^{-1} \circ \gamma$는 $y$에서의 $W$ 안의 닫힌 연속 경로이고 $p \circ \sigma = \gamma$이다. $W$가 정의의 조건을 만족하므로 $\sigma$는 $Y$에서 $y$의 상수 연속 경로와 경로 호모토픽이고, [[path-homotopy]]의 (3)에 의해 $\gamma = p \circ \sigma$는 $X$에서 $x$의 상수 연속 경로와 경로 호모토픽이다. 곧 $p(W)$는 $x$에서 정의의 조건을 만족한다. 마지막 문장은 (4)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[$\mathbb{C}$ 안의 $\mathbb{C} - \{0\}$]
$\mathbb{C}$에 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을 주고 $U = \mathbb{C} - \{0\}$, $x = 1$이라 합시다. [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로 $\eta_1(s) = \exp(2\pi i s)$는 $1$에서의 $U$ 안의 닫힌 연속 경로입니다. $\mathbb{C}$는 단일연결이므로 $\eta_1$은 $\mathbb{C}$에서 상수 연속 경로와 경로 호모토픽입니다. 한 점으로 줄이는 직선 호모토피는 원판을 훑으므로 $0$을 지나갑니다. 정의가 묻는 것은 $\mathbb{C}$에서 줄어드는지이므로 $U$는 $x = 1$에서 정의의 조건을 만족합니다. [[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (2)에 의해 $U$는 경로연결이므로, (2)에 의해 $U \in \mathcal{G}_{\mathbb{C}}$입니다.
:::

:::example[원 $\mathbb{T}$]
$e : \mathbb{R} \to \mathbb{T}$는 [[exponential-covering-of-circle|피복 사상]]이고 $\mathbb{R}$은 단일연결이므로, (5)의 (ii)에 의해 원 $\mathbb{T}$는 반국소 단일연결입니다. $\mathbb{T}$는 단일연결이 아닙니다. 한 점 $-z$를 뺀 $\mathbb{T} - \{-z\}$는 같은 항목의 (1)의 (ii)에 의해 열린구간과 위상동형이어서, 그 안에서 도는 닫힌 연속 경로는 모두 줄어듭니다. 원을 한 바퀴 도는 $\eta_1$은 어느 한 점을 뺀 호에도 들어가지 않습니다.
:::

:::counterexample[조건을 만족하지 않는 근방]
정의는 조건을 만족하는 근방이 있기를 요구할 뿐, 근방마다 조건이 성립하기를 요구하지 않습니다. 원 $\mathbb{T}$에서 $x = 1$의 근방 $U = \mathbb{T}$를 보면 $\eta_1$은 $U$ 안의 닫힌 연속 경로이지만 [[fundamental-group-of-circle|원의 기본군]]의 (1)과 (2)에 의해 상수 연속 경로와 경로 호모토픽이 아닙니다. 그러므로 이 $U$는 조건을 만족하지 않습니다. $\mathbb{T}$ 자신은 경로연결 열린집합이지만 $\mathcal{G}_{\mathbb{T}}$에 들지 않습니다.
:::

## 확인 질문

:::check[$\mathcal{G}_{\mathbb{R}}$의 원소는 어떤 집합인가?]
$\mathbb{R}$의 경로연결 열린집합 전체입니다. $\mathbb{R}$이 단일연결이므로 [[simply-connected-space|단일연결 공간]]의 (2)에 의해 끝점이 같은 두 연속 경로는 늘 $\mathbb{R}$에서 경로 호모토픽이고, (2)의 (a)는 저절로 성립합니다. 일반적으로 $X$가 단일연결이면 $\mathcal{G}_X$는 $X$의 경로연결 열린집합 전체의 집합족입니다. 예컨대 $(0, 1)$과 $\emptyset$은 $\mathcal{G}_{\mathbb{R}}$에 들고, 경로연결이 아닌 $\mathbb{R} - \{0\}$은 들지 않습니다.
:::

:::check[(2)에서 $U$가 경로연결이라는 가정을 빼면 (c)에서 (b)가 나오는가?]
나오지 않을 수 있습니다. $X$를 $\mathbb{C}$의 부분집합 $\mathbb{T} \cup \{3\}$에 부분공간 위상을 준 것으로 하고 $U = X$로 둡시다. $3$에서의 닫힌 연속 경로의 상은 연결이고 $\{3\}$은 $X$의 열린집합이면서 닫힌집합이므로, 그 경로는 $3$의 상수 연속 경로뿐입니다. 그래서 (c)는 $x = 3$에서 성립합니다. 그러나 $1$에서 $\eta_1$은 상수 연속 경로와 경로 호모토픽이 아닙니다. $\eta_1$과 상수 연속 경로 사이의 $X$에서의 경로 호모토피가 있다면 그 상은 $1$을 원소로 갖는 연결 부분집합이어서 $\mathbb{T}$에 포함되고, 그러면 $\mathbb{T}$에서의 경로 호모토피가 되기 때문입니다. 경로연결이라는 가정은 밑점을 $x$에서 다른 점으로 옮기는 $\alpha$를 얻는 데 쓰였습니다.
:::
