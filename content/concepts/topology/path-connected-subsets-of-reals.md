---
title: 실수의 경로연결 부분집합
title_en: Path-Connected Subsets of the Real Line
aliases: [ℝ 의 경로연결 부분집합, 구간은 경로연결이다, path-connected subsets of the reals, intervals are path-connected]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 보통 위상의 ℝ 에서 부분집합이 경로연결인 것은 정확히 연결일 때이고, 또 정확히 사이의 점을 모두 가질 때이다. 그래서 경로연결 부분집합은 공집합, 한 점 집합, 구간뿐이다. 두 실수 사이를 일차식으로 걷는 연속 경로를 쓰고, ℝ 의 연속 경로가 시작점과 끝점 사이의 값을 모두 취한다는 것을 다시 얻는다.
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, order-properties-of-reals, interval, standard-topology-on-reals, metric-subspace-topology, subspace-and-continuity, continuous-map, homeomorphism-examples, open-and-closed-sets-of-reals, lower-limit-topology, connected-space, connected-subsets-of-reals, continuous-path, path-connected-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 예 intervals-are-connected (content/connectedness.tex:40–47)와 Corollary(Intermediate value theorem)와 증명 (92–97); Paths and path-connectedness 절의 두 예 (163–178); 연습문제 2.4 (content/exercises.tex:82)"
    checked: original
    note: "(3)의 연속 경로 x + t(y − x) 는 출처의 예(163–169)가 ℝⁿ 의 두 점 사이에 쓰는 직선 경로 γ(t) = (1 − t)x + ty 의 n = 1 인 경우와 같은 함수이고, (1)의 (c)에서 (a)로 가는 증명은 출처의 볼록집합의 예(170–178: 직선 경로의 상이 A 에 들면 A 는 경로연결이고 따라서 연결)와 같은 발상이다. 출처는 ℝ 의 부분집합에 대해 '볼록'과 '사이의 점'이 같다는 것을 적지 않으며, 이 항목은 '볼록'이라는 말을 쓰지 않는다. (2)의 '연결 부분집합은 구간'은 출처 연습문제 2.4(exercises.tex:82: ℝ 의 연결 부분집합은 정확히 구간임을 보이라)이고, 이 항목은 그것을 위상수학 입문의 connected-subsets-of-reals 로 인용한다. 그 거꾸로인 '구간은 연결'은 출처의 예 intervals-are-connected(40–47)이다. (4)는 출처 Corollary(Intermediate value theorem, 92–97: 연결공간 X 위의 연속함수 f : X → ℝ 와 f(x) < r < f(y) 인 r 에 대하여 f(z) = r 인 z 가 있다)를 X = [0, 1] 에 쓴 것과 같은 결론이다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4절 Convexity 의 첫 문단 (p.16)"
    checked: original
    note: "출처는 벡터공간의 부분집합이 볼록(convex)인 것을 두 점 사이의 선분 (1 − t)x + ty (t ∈ [0, 1])가 그 안에 드는 것으로 정하고, ℝ 에서 볼록집합은 정확히 구간이고 구간은 정확히 연결집합이라고 증명 없이 적는다. (3)의 마지막 문장이 ℝ 에서 이 선분이 집합 안에 든다는 것이다. 이 항목은 '볼록'이라는 말을 정의하지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을 주고, $\mathbb{R}$의 부분집합에는 그 부분공간 위상([[metric-subspace-topology]]의 (2))을 준다. 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]]의 것이고, "사이의 점을 모두 갖는다"는 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 것이며, 구간과 구간의 기호는 [[interval]]의 것이다. 아래에서 $S$는 $\mathbb{R}$의 부분집합이다.

1. (판정) 다음 셋은 서로 같은 말이다.
   - (a) $S$는 $\mathbb{R}$의 경로연결 부분집합이다.
   - (b) $S$는 $\mathbb{R}$의 연결 부분집합이다.
   - (c) $S$는 사이의 점을 모두 갖는다.
2. (경로연결 부분집합 전체) $S$가 $\mathbb{R}$의 경로연결 부분집합인 것은 정확히 $S = \emptyset$이거나, 어떤 실수 $p$에 대하여 $S = \{p\}$이거나, $S$가 구간일 때이다. 특히 $a < b$일 때의 $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$와, 실수 $a$에 대한 $\{x \in \mathbb{R} : a \le x\}$, $\{x \in \mathbb{R} : a < x\}$, $\{x \in \mathbb{R} : x \le a\}$, $\{x \in \mathbb{R} : x < a\}$는 경로연결 부분집합이고, $\mathbb{R}$은 경로연결 공간이다.
3. (일차식의 연속 경로) 실수 $x$, $y$에 대하여 $\lambda(t) = x + t(y - x)$로 정한 함수 $\lambda : [0, 1] \to \mathbb{R}$는 $x$에서 $y$로 가는 연속 경로이다. $x \le y$이면 모든 $t \in [0, 1]$에서 $x \le \lambda(t) \le y$이고, $y \le x$이면 모든 $t \in [0, 1]$에서 $y \le \lambda(t) \le x$이다. 따라서 $S$가 사이의 점을 모두 갖고 $x$, $y \in S$이면 $\lambda$의 상은 $S$의 부분집합이다.
4. (사잇값) $\gamma$가 $\mathbb{R}$의 연속 경로이고 $c$가 $\gamma(0) < c < \gamma(1)$ 또는 $\gamma(1) < c < \gamma(0)$을 만족하는 실수이면, $\gamma(t) = c$인 $t \in [0, 1]$이 있다.
:::

:::english
$\mathbb{R}$ carries the standard topology and subsets of $\mathbb{R}$ carry its subspace topology. Paths are as in the entry on paths, and path-connected spaces and path-connected subsets as in the entry on path-connected spaces. Connected subsets are as in the entry on connected spaces, "contains all points in between" is as in the entry on connected subsets of the reals, and intervals and their notation are as in the entry on intervals. Below, $S$ is a subset of $\mathbb{R}$.

1. (Criterion) The following three statements are equivalent.
   - (a) $S$ is a path-connected subset of $\mathbb{R}$.
   - (b) $S$ is a connected subset of $\mathbb{R}$.
   - (c) $S$ contains all points in between.
2. (All path-connected subsets) $S$ is a path-connected subset of $\mathbb{R}$ exactly when $S = \emptyset$, or $S = \{p\}$ for some real number $p$, or $S$ is an interval. In particular, $[a, b]$, $(a, b)$, $(a, b]$, $[a, b)$ for $a < b$, and $\{x \in \mathbb{R} : a \le x\}$, $\{x \in \mathbb{R} : a < x\}$, $\{x \in \mathbb{R} : x \le a\}$, $\{x \in \mathbb{R} : x < a\}$ for a real number $a$, are path-connected subsets, and $\mathbb{R}$ is a path-connected space.
3. (Linear paths) For real numbers $x$, $y$, the function $\lambda : [0, 1] \to \mathbb{R}$ defined by $\lambda(t) = x + t(y - x)$ is a path from $x$ to $y$. If $x \le y$, then $x \le \lambda(t) \le y$ for all $t \in [0, 1]$, and if $y \le x$, then $y \le \lambda(t) \le x$ for all $t \in [0, 1]$. Hence if $S$ contains all points in between and $x$, $y \in S$, then the image of $\lambda$ is a subset of $S$.
4. (Intermediate values) If $\gamma$ is a path in $\mathbb{R}$ and $c$ is a real number with $\gamma(0) < c < \gamma(1)$ or $\gamma(1) < c < \gamma(0)$, then there is $t \in [0, 1]$ with $\gamma(t) = c$.
:::

## 직관

실수의 부분집합 안에서 두 점 $x$, $y$를 잇는 가장 쉬운 길은 $x$에서 $y$까지 한 방향으로 곧게 걷는 것입니다. 그 길이 지나는 점은 $x$와 $y$ 사이의 실수 전부이므로, 집합이 사이의 점을 모두 가지면 그 길은 집합을 벗어나지 않습니다. 비유하자면 수직선 위의 징검다리가 빈틈없이 놓여 있으면 어느 두 돌 사이도 걸어서 건널 수 있습니다. "빈틈없이"가 사이의 점을 모두 갖는다는 조건에 맞습니다.

그래서 실수에서는 경로연결, 연결, 사이의 점을 모두 갖는다는 세 성질이 같습니다. 일반의 공간에서는 경로연결이 연결보다 강하므로, 실수에서 두 성질이 같다는 것은 실수의 성질입니다. (4)는 [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]를 연속 경로에 쓴 것과 같은 내용입니다. 증명은 연속 경로의 상이 경로연결이라는 것과 (1)을 쓰는데, 그 바탕에는 연속 경로의 상이 연결이라는 것, 곧 $[0, 1]$이 연결이라는 것이 있습니다. 위상수학 입문은 그것을 "사이의 점을 모두 가지면 연결"이라는 방향으로 최소상계 성질에서 증명했으므로, (4)는 해석학 입문의 사잇값 정리를 최소상계 성질 없이 다시 증명하는 것은 아닙니다.

## 증명

:::idea
사이의 점을 모두 가지면 일차식의 연속 경로가 집합 안에 머무르므로 경로연결이다. 경로연결이면 연결이고, 실수에서 연결은 사이의 점을 모두 갖는 것과 같다.
:::

:::hint
(3)의 $\lambda$의 연속은 $x = y$인 경우와 $x \ne y$인 경우로 나눕니다. $x \ne y$이면 $\lambda$는 일차함수를 $[0, 1]$로 제한한 것입니다.
:::

:::hint
(4)는 $\gamma$의 상에 [[path-connected-space]]의 (5)와 (1)을 쓰세요.
:::

:::proof
아래에서 "순서 (2)의 (ii)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다.

**(3).** 먼저 값의 범위를 본다. $x \le y$이면 순서 (3)의 (i)에 의해 $0 \le y - x$이고, $0 \le t \le 1$이면 순서 (4)의 (iii)에 의해 $0 \le t(y - x) \le y - x$이므로 순서 (2)의 (ii)로 $x$를 더해 $x \le \lambda(t) \le y$이다. $y \le x$이면 [[real-number-arithmetic]]의 법칙으로 $\lambda(t) = x - t(x - y)$이고, 같은 방식으로 $0 \le t(x - y) \le x - y$이므로 순서 (3)의 (iii)과 (2)의 (ii)에 의해 $y \le \lambda(t) \le x$이다.

연속. $x = y$이면 모든 $t$에서 $\lambda(t) = x$이므로 [[continuous-map]]의 (2)에 의해 연속이다. $x \ne y$이면 [[real-number-arithmetic]]의 (K12)의 (v)에 의해 $y - x \ne 0$이므로 [[homeomorphism-examples]]의 (1)에 의해 $s$를 $(y - x)s + x$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 연속이고, [[subspace-and-continuity]]의 (2)에 의해 그것을 $[0, 1]$로 제한한 $\lambda$도 연속이다. $\lambda(0) = x$이고 $\lambda(1) = x + (y - x) = y$이다.

마지막 문장. $S$가 사이의 점을 모두 갖고 $x$, $y \in S$이며 $t \in [0, 1]$이라 하자. $z = \lambda(t)$가 $S$에 드는 것을 보인다. $z = x$이거나 $z = y$이면 $z \in S$이다. 그렇지 않으면, $x \le y$인 경우 위의 범위와 순서 (1)의 (i), (iii)에 의해 $x < z < y$이고, $y \le x$인 경우 $y < z < x$이다. 어느 경우든 사이의 점을 모두 갖는다는 조건(두 원소의 이름을 작은 쪽부터 붙여 쓴다)에 의해 $z \in S$이다.

**(1).** (a)에서 (b): [[path-connected-space]]의 (3)이다. (b)와 (c)가 같다는 것은 [[connected-subsets-of-reals]]의 (1)이다. (c)에서 (a): $x$, $y \in S$이면 (3)의 $\lambda$는 $x$에서 $y$로 가는 $\mathbb{R}$의 연속 경로이고 상이 $S$의 부분집합이므로, [[path-connected-space]]의 (1)의 첫 문장에 의해 $S$는 경로연결 부분집합이다.

**(2).** (1)에 의해 "경로연결 부분집합"은 "연결 부분집합"과 같은 말이므로 첫 문장과 둘째 문장의 부분집합들은 [[connected-subsets-of-reals]]의 (2)이다. 그 항목의 (2)에 의해 $\mathbb{R}$은 $\mathbb{R}$의 연결 부분집합이고, (1)에 의해 경로연결 부분집합이며, [[path-connected-space]]의 (1)의 셋째 문장에 의해 경로연결 공간이다.

**(4).** [[path-connected-space]]의 (5)에 의해 $C = \gamma([0, 1])$은 $\mathbb{R}$의 경로연결 부분집합이고, (1)에 의해 사이의 점을 모두 갖는다. $\gamma(0)$과 $\gamma(1)$은 $C$의 원소이므로, $\gamma(0) < c < \gamma(1)$이면 그 조건을 $\gamma(0)$, $c$, $\gamma(1)$에, $\gamma(1) < c < \gamma(0)$이면 $\gamma(1)$, $c$, $\gamma(0)$에 써서 $c \in C$이다. 상의 정의에 의해 $\gamma(t) = c$인 $t \in [0, 1]$이 있다.
:::

## 예시와 반례

:::example[유리수 안의 경로연결 부분집합]
보통 위상의 $\mathbb{R}$의 부분집합 $\mathbb{Q}$에 부분공간 위상을 줍시다. $A \subseteq \mathbb{Q}$가 $\mathbb{Q}$의 경로연결 부분집합이면 [[path-connected-space]]의 (1)의 둘째 문장에 의해 $\mathbb{R}$의 경로연결 부분집합이고, (1)에 의해 사이의 점을 모두 갖습니다. $A$에 $x < y$인 두 원소가 있다면 [[open-and-closed-sets-of-reals]]의 (6)의 (i)에 의해 $x < z < y$인 무리수 $z$가 있고, $z \in A \subseteq \mathbb{Q}$가 되어 모순입니다. 따라서 $\mathbb{Q}$의 경로연결 부분집합은 공집합과 한 점 집합뿐입니다. 연결 부분집합도 같은 이유로 이것들뿐입니다.
:::

:::counterexample[아래끝 위상의 실수 전체]
같은 집합 $\mathbb{R}$에 아래끝 위상을 준 $\mathbb{R}_l$([[lower-limit-topology]])은 [[connected-space]]의 (5)의 (iv)에 의해 연결공간이 아니므로, [[path-connected-space]]의 (3)의 대우에 의해 경로연결 공간이 아닙니다. 곧 (2)의 "$\mathbb{R}$은 경로연결 공간이다"는 보통 위상에 대한 진술이고, (3)의 $\lambda$가 연속이라는 것도 공역 $\mathbb{R}$에 보통 위상을 줄 때의 말입니다.
:::

## 확인 질문

:::check[$S = \{x \in \mathbb{R} : 0 < x \le 1\} \cup \{x \in \mathbb{R} : 1 < x < 2\}$는 경로연결인가? $T = [0, 1] \cup [2, 3]$은 어떤가?]
$S$는 구간 $(0, 2)$와 같은 집합입니다. 실수 $x$는 [[order-properties-of-reals]]의 (1)의 (iii)에 의해 $x \le 1$과 $1 < x$ 가운데 하나를 만족하므로 $0 < x < 2$인 $x$는 두 집합 가운데 하나에 들고, 거꾸로 두 집합의 원소는 $0 < x < 2$를 만족합니다. 그래서 (2)에 의해 $S$는 경로연결입니다. $T$는 $1$과 $2$를 가지면서 그 사이의 $\tfrac{3}{2}$을 갖지 않으므로 사이의 점을 모두 갖지 않고, (1)에 의해 경로연결이 아닙니다.
:::

:::check[$x = 3$, $y = -1$일 때 (3)의 $\lambda$에서 $\lambda(\tfrac{1}{4})$는 무엇이고, 그 값은 $-1$과 $3$ 사이에 있는가?]
$\lambda(t) = 3 + t(-1 - 3) = 3 - 4t$이므로 $\lambda(\tfrac{1}{4}) = 3 - 1 = 2$입니다. $y = -1 \le 3 = x$이므로 (3)에 의해 값은 $-1$ 이상 $3$ 이하여야 하고, 실제로 $-1 \le 2 \le 3$입니다.
:::
