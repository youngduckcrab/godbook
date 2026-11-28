---
title: 국소 상수 함수
title_en: Locally Constant Functions
aliases: [국소 상수, 국소적으로 상수, locally constant function, locally constant map, locally constant]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 위상공간의 모든 점이 함수가 상수인 근방을 가질 때 그 함수를 국소 상수라 한다. 공역에 이산위상을 주면 국소 상수인 것은 연속인 것과 같고, 국소 상수 함수는 각 연결 성분 위에서 상수이며, 연결공간 위의 국소 상수 함수는 상수이다. 연결 성분이 모두 열려 있으면 각 성분 위에서 상수인 함수는 국소 상수이지만, 유리수에서는 그렇지 않다.
requires: [set, subset, function, adding-or-removing-an-element, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, topological-space, topology-examples, neighborhood, continuous-map, subspace-topology, subspace-and-continuity, open-and-closed-sets-of-reals, metric-subspace-topology, connected-space, continuous-image-of-connected, connected-component, connected-components-examples]
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절: Corollary 와 증명 (content/connectedness.tex:86–91); Definitions and first examples 절의 예 two-point-topologies (content/topological-spaces.tex:18–28)"
    checked: original
    note: "국소 상수의 정의(모든 점 x 가 f|_U 가 상수인 근방 U 를 갖는다)는 출처 Corollary 의 문장(87)과 같다. 출처의 근방은 x 를 포함하는 열린집합이다(topological-spaces.tex:575). (3)은 그 Corollary 이고, 출처의 증명(Y 에 이산위상을 주면 f 는 연속이고, 연속상이 연결인 이산공간이라 한 점이다)은 이 항목의 (1)과 위상수학 입문의 continuous-image-of-connected (3)의 (i)로 하는 증명과 같은 길이다. 출처는 '국소 상수이면 각 점에서 연속'이라는 방향만 쓰고, (1)의 거꾸로, (2), (4), (5), (6)은 출처에 명제로 없다(검색어 'locally constant', 'constant', 'component' 로 connectedness.tex 와 exercises.tex 전체를 찾았다). 반례 '근방이 하나뿐인 점'의 위상 {∅, {a}, X} 는 출처의 예 two-point-topologies(topological-spaces.tex:18–28)의 𝒯₂ 이다."
  - ref: lebl-basic-analysis
    loc: "7.5.6절 연습문제 7.5.1 (p.293)"
    checked: original
    note: "출처 연습문제 7.5.1 은 보통 거리의 ℕ ⊂ ℝ 으로 가는 연속함수 f 가 연결인 거리공간 X 에서 상수임을 보이고, 연결이 아닌 X 에서 상수가 아닌 예를 찾게 한다. ℕ 의 위상은 이산위상이므로 앞 물음은 (1)과 (3)이 함께 주는 결론의 한 경우이고, 뒤 물음은 예시 '실수에서 0 을 뺀 집합 위의 함수'와 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 근방은 [[neighborhood]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 이산위상은 [[topology-examples]]의 것이며, 함수의 제한 $f|_U$는 [[adding-or-removing-an-element]]의 것이다. 함수가 상수라는 것은 [[continuous-image-of-connected|연결공간의 연속 상]]의 뜻, 곧 정의역의 모든 점에서 값이 같다는 뜻이다. 연결공간은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간, $Y$는 집합, $f : X \to Y$는 함수이다.

**국소 상수.** $f$가 **국소 상수**(locally constant)인 것은 정확히 $X$의 모든 점 $x$에 대하여 $f|_U$가 상수인 $x$의 근방 $U$가 있을 때이다. 곧 모든 $x \in X$에 대하여, $x \in U$인 열린집합 $U$로서 $U$의 모든 점 $u$, $u'$에서 $f(u) = f(u')$인 것이 있을 때이다.

다음이 성립한다.

1. (이산위상과 연속) $Y$에 이산위상 $\mathscr{P}(Y)$를 주면, $f$가 국소 상수인 것은 정확히 $f : (X, \mathcal{T}) \to (Y, \mathscr{P}(Y))$가 연속일 때이다.
2. (성분 위에서 상수) $f$가 국소 상수이고 $C$가 $X$의 연결 성분이면 $f|_C$는 상수이다. 따라서 $f$가 국소 상수이고 $x$, $x'$이 같은 연결 성분에 들면 $f(x) = f(x')$이다.
3. (연결공간 위에서) $X$가 연결공간이면 국소 상수인 함수 $f : X \to Y$는 상수이다.
4. (연결의 판정) $D = \{0, 1\}$이라 하자. $X$가 연결공간인 것은 정확히 국소 상수인 함수 $X \to D$가 모두 상수일 때이다.
5. (성분이 열려 있을 때) $X$의 연결 성분이 모두 $X$의 열린집합이면, $f$가 국소 상수인 것은 정확히 $X$의 모든 연결 성분 $C$에서 $f|_C$가 상수일 때이다.
6. ((2)의 거꾸로가 성립하지 않는 예) $\mathbb{Q}$에 $\mathbb{R}$의 보통 위상의 부분공간 위상을 주고, $g(0) = 1$이며 $0$이 아닌 유리수 $x$에서 $g(x) = 0$인 함수 $g : \mathbb{Q} \to \{0, 1\}$을 생각한다. $\mathbb{Q}$의 모든 연결 성분 $C$에서 $g|_C$는 상수이지만, $g$는 국소 상수가 아니다.
:::

:::english
Topological spaces, open sets and the local criterion for open sets are as in the entry on topological spaces, and neighborhoods are as in the entry on neighborhoods. Continuity is as in the entry on continuous maps between topological spaces, the discrete topology is as in the entry on examples of topologies, and the restriction $f|_U$ is as in the entry on adding or removing an element. A function is constant in the sense of the entry on continuous images of connected spaces, that is, it takes the same value at all points of its domain. Connected spaces are as in the entry on connected spaces, and connected components are as in the entry on connected components. Below, $(X, \mathcal{T})$ is a topological space, $Y$ is a set and $f : X \to Y$ is a function.

**Locally constant.** $f$ is **locally constant** exactly when for every point $x$ of $X$ there is a neighborhood $U$ of $x$ such that $f|_U$ is constant. That is, for every $x \in X$ there is an open set $U$ with $x \in U$ such that $f(u) = f(u')$ for all points $u$, $u'$ of $U$.

The following hold.

1. (Discrete topology and continuity) If $Y$ is given the discrete topology $\mathscr{P}(Y)$, then $f$ is locally constant exactly when $f : (X, \mathcal{T}) \to (Y, \mathscr{P}(Y))$ is continuous.
2. (Constant on components) If $f$ is locally constant and $C$ is a connected component of $X$, then $f|_C$ is constant. Hence if $f$ is locally constant and $x$, $x'$ lie in the same connected component, then $f(x) = f(x')$.
3. (On connected spaces) If $X$ is a connected space, then every locally constant function $f : X \to Y$ is constant.
4. (A criterion for connectedness) Let $D = \{0, 1\}$. $X$ is a connected space exactly when every locally constant function $X \to D$ is constant.
5. (When components are open) If all connected components of $X$ are open subsets of $X$, then $f$ is locally constant exactly when $f|_C$ is constant for every connected component $C$ of $X$.
6. (An example where the converse of (2) fails) Give $\mathbb{Q}$ the subspace topology of the standard topology of $\mathbb{R}$, and consider the function $g : \mathbb{Q} \to \{0, 1\}$ with $g(0) = 1$ and $g(x) = 0$ for every nonzero rational number $x$. Then $g|_C$ is constant for every connected component $C$ of $\mathbb{Q}$, but $g$ is not locally constant.
:::

## 직관

국소 상수 함수는 "가까이에서 보면 늘 상수"인 함수입니다. 점마다 그 점을 품는 열린집합이 있어 그 안에서는 값이 바뀌지 않습니다. 그래도 멀리 떨어진 곳끼리는 값이 다를 수 있습니다. 실수에서 $0$을 뺀 집합 위에서 음수에는 $0$, 양수에는 $1$을 주는 함수가 그렇습니다.

비유하자면 나라마다 쓰는 말이 다른 지도입니다. 어느 지점에 서 있어도 그 둘레의 작은 지역에서는 모두 같은 말을 쓰지만, 국경을 넘으면 말이 바뀔 수 있습니다. "어느 지점에 서 있어도 둘레에서는 같은 말"이 정의의 "모든 점 $x$에 근방 $U$가 있다"에 맞습니다. 땅이 한 덩어리로 이어져 있으면 국경을 그을 곳이 없어 온 땅이 같은 말을 씁니다. 이것이 (3)입니다.

(3)의 까닭은 (1)에 있습니다. 공역에 이산위상을 주면 "점마다 값이 같은 근방이 있다"는 "한 값의 역상이 열려 있다"와 같아서 국소 상수는 곧 연속입니다. 연결공간에서 이산공간으로 가는 연속함수는 상수이므로 (3)이 나옵니다. 거꾸로 각 성분 위에서 상수라고 국소 상수가 되지는 않습니다. (6)의 $\mathbb{Q}$에서는 성분 $\{0\}$이 열려 있지 않아서 $0$의 어떤 근방에도 다른 성분의 점이 들어오고, 그 점들에서 값을 바꾸면 국소 상수가 깨집니다.

## 성질의 증명

:::proof
**(1).** $f$가 국소 상수라 하자. $V \subseteq Y$이고 $x \in f^{-1}(V)$라 하자. 국소 상수의 정의에 의해 $x$의 근방 $U$로서 $f|_U$가 상수인 것이 있다. $u \in U$이면 $f(u) = f(x) \in V$이므로 $u \in f^{-1}(V)$이고, $U \subseteq f^{-1}(V)$이다. $U$는 열린집합이고 $x \in U$이므로, [[topological-space]]의 (3)에 의해 $f^{-1}(V)$는 열린집합이다. $\mathscr{P}(Y)$의 모든 원소 $V$에서 그러므로 $f$는 연속이다.

거꾸로 $f$가 연속이라 하자. $x \in X$이면 $\{f(x)\} \in \mathscr{P}(Y)$이므로 $U = f^{-1}(\{f(x)\})$는 열린집합이고 $x \in U$이다. [[neighborhood]]의 정의에 의해 $U$는 $x$의 근방이다. $u$, $u' \in U$이면 $f(u) = f(x) = f(u')$이므로 $f|_U$는 상수이다.

**(2).** $Y$에 이산위상을 주면 (1)에 의해 $f$는 연속이고, [[subspace-and-continuity]]의 (2)에 의해 부분공간 위상을 준 $C$에서의 제한 $f|_C : C \to Y$도 연속이다. [[connected-component]]의 (1)에 의해 $C$는 $X$의 연결 부분집합이므로, [[connected-space]]의 연결 부분집합의 정의에 의해 $C$는 연결공간이다. [[continuous-image-of-connected]]의 (3)의 (i)에 의해 $f|_C$는 상수이다. 둘째 문장. $x$, $x'$이 연결 성분 $C$에 들면 $f(x) = f|_C(x) = f|_C(x') = f(x')$이다.

**(3).** $Y$에 이산위상을 주면 (1)에 의해 $f$는 연속이고, [[continuous-image-of-connected]]의 (3)의 (i)에 의해 $f$는 상수이다.

**(4).** $X$가 연결공간이면 (3)에 의해 국소 상수인 함수 $X \to D$는 모두 상수이다. 거꾸로 국소 상수인 함수 $X \to D$가 모두 상수라 하자. $D$에 이산위상을 줄 때 연속함수 $X \to D$는 (1)에 의해 국소 상수이므로 상수이다. [[continuous-image-of-connected]]의 (3)의 (ii)에 의해 $X$는 연결공간이다.

**(5).** $f$가 국소 상수이면 (2)에 의해 모든 연결 성분 $C$에서 $f|_C$는 상수이다. 거꾸로 모든 연결 성분 $C$에서 $f|_C$가 상수라 하자. $x \in X$이고 $C$가 $x$를 포함하는 성분이면 [[connected-component]]의 (1)에 의해 $x \in C$이고, 가정에 의해 $C$는 열린집합이므로 $C$는 $x$의 근방이다. $f|_C$가 상수이므로 $f$는 국소 상수이다.

**(6).** [[connected-components-examples]]의 (5)에 의해 $\mathbb{Q}$의 모든 점 $x$에서 $x$를 포함하는 성분은 $\{x\}$이다. 한 점 집합 위의 함수는 따질 서로 다른 두 점이 없으므로 상수이고, $\mathbb{Q}$의 모든 성분 $C$에서 $g|_C$는 상수이다.

$g$가 국소 상수라 하자. $0$의 근방 $U$로서 $g|_U$가 상수인 것이 있다. [[connected-components-examples]]의 (5)에 의해 $\{0\}$은 $\mathbb{Q}$에서 열린집합이 아니므로 $U \ne \{0\}$이다. $0 \in U$이므로 $U$에는 $0$과 다른 유리수 $q$가 있고, $g(q) = 0$, $g(0) = 1$이다. [[real-number-arithmetic]]의 (K4)에 의해 $0 \ne 1$이므로 $g|_U$는 상수가 아니어서 모순이다. 따라서 $g$는 국소 상수가 아니다.
:::

## 예시와 반례

:::example[실수에서 0을 뺀 집합 위의 함수]
$X = \mathbb{R} - \{0\}$에서 $x < 0$이면 $h(x) = 0$, $0 < x$이면 $h(x) = 1$인 함수 $h : X \to \{0, 1\}$을 봅니다. [[connected-components-examples]]의 (3)의 (iii)에 의해 $X$의 성분은 $\{x : x < 0\}$과 $\{x : 0 < x\}$이고, (3)의 본문에 의해 둘 다 $X$에서 열린집합입니다. $h$는 각 성분 위에서 상수이므로 (5)에 의해 국소 상수입니다. 그러나 $h(-1) = 0 \ne 1 = h(1)$이므로 상수가 아닙니다. (3)과 맞추어 보면, 이것은 $X$가 연결공간이 아니라는 것을 다시 보여 줍니다.
:::

:::example[유리수 위의 국소 상수 함수]
$1 < z < 2$인 무리수 $z$를 하나 잡습니다([[open-and-closed-sets-of-reals]]의 (6)의 (i)). 유리수 $x$에서 $x < z$이면 $k(x) = 0$, $z < x$이면 $k(x) = 1$로 둡니다. $z$는 무리수이므로 유리수 $x$는 $z$와 다르고, [[real-order-axioms]]의 (W1)에 의해 $x < z$이거나 $z < x$입니다. [[open-and-closed-sets-of-reals]]의 (1)과 부분공간 위상의 정의에 의해 $\mathbb{Q} \cap \{t : t < z\}$는 $\mathbb{Q}$의 열린집합이고, $x < z$인 유리수 $x$는 이 집합에 들며 그 위에서 $k = 0$이며, $z < x$인 쪽도 같습니다. 그래서 $k$는 국소 상수이고 $k(1) = 0$, $k(2) = 1$이어서 상수가 아닙니다. (4)에 의해 $\mathbb{Q}$는 연결공간이 아닙니다.
:::

:::counterexample[근방이 하나뿐인 점]
서로 다른 두 점 $a$, $b$와 $X = \{a, b\}$ 위의 위상 $\{\emptyset, \{a\}, X\}$에서 $f(a) = 0$, $f(b) = 1$인 함수 $f : X \to \{0, 1\}$은 국소 상수가 아닙니다. 점 $a$에는 $f$가 상수인 근방 $\{a\}$가 있지만, $b$를 품는 열린집합은 $X$뿐이고 $f|_X = f$는 상수가 아닙니다. 국소 상수는 모든 점에서 근방을 요구합니다.
:::

## 확인 질문

:::check[국소 상수인 함수 $f : X \to Y$가 서로 다른 두 값을 가지면 $X$에 대하여 무엇을 알 수 있는가?]
$X$는 연결공간이 아닙니다. $X$가 연결공간이라면 (3)에 의해 $f$는 상수여서 서로 다른 두 값을 가질 수 없습니다. 더 나아가 (2)에 의해 값이 다른 두 점은 서로 다른 연결 성분에 듭니다.
:::

:::check[이산위상을 준 $X$에서 모든 함수 $f : X \to Y$는 국소 상수인가?]
그렇습니다. $x \in X$이면 이산위상에서 $\{x\}$는 열린집합이므로 $x$의 근방이고, 한 점 집합 위의 $f|_{\{x\}}$는 상수입니다. (5)로 보아도 됩니다. [[connected-components-examples]]의 (1)에 의해 성분은 한 점 집합이고 열린집합이며, 각 성분 위에서 $f$는 상수입니다.
:::
