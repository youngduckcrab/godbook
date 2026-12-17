---
title: 실현은 콤팩트 하우스도르프 공간이다
title_en: The Realization Is a Compact Hausdorff Space
aliases: [실현의 콤팩트성, 실현의 하우스도르프 성질, 부분 복합체의 실현은 닫혀 있다, 무게중심 좌표 함수의 연속, realization is compact, realization is Hausdorff, polytope is compact]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체의 기하적 실현은 콤팩트 하우스도르프 공간이다. 단체마다의 기하적 단체와 부분 복합체의 실현은 실현의 닫힌 콤팩트 부분집합이고, 꼭짓점마다 무게중심 좌표를 주는 함수는 실현 위에서 연속이어서 그 좌표가 어떤 수보다 작거나 큰 점 전체는 실현의 열린집합이다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, image-of-finite-set, family-of-sets, real-number-arithmetic, order-properties-of-reals, abstract-simplicial-complex, subcomplex-and-skeleton, geometric-simplex, geometric-realization, euclidean-metric-on-rn, open-set-in-metric-space, topology-examples, open-ball, open-and-closed-sets-of-reals, closed-set, subspace-topology, continuous-map, subspace-and-continuity, continuity-of-maps-into-rn, compact-space, metric-space-is-hausdorff, hausdorff-space, hausdorff-subspace-and-product]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.6 뒤 문단, p.54; Definition 4.1.7, Theorem 4.1.1, p.54"
    checked: original
    note: "출처는 Definition 4.1.6 뒤 문단에서 단체가 ℝⁿ 의 닫힌 유계 집합이므로 하이네–보렐 정리로 콤팩트이고 유한 복합체의 polytope |K| 는 콤팩트 집합의 유한 합집합이므로 콤팩트라고 적는다. (1)은 이 길을 따른다. 출처의 Theorem 4.1.1 은 |K| 가 하우스도르프라는 것을, 서로 다른 두 점에서 무게중심 좌표 t_v 가 다른 꼭짓점 v 를 잡고 t_v(x) < r < t_v(y) 인 r 로 두 집합 {z ∈ K | t_v(z) < r}, {z ∈ K | t_v(z) > r} 를 잡아 증명한다. 출처는 이 두 집합이 열린집합이라는 것을 증명하지 않고, 집합을 적을 때 |K| 대신 K 라고 쓴다. 이 항목의 (2)는 실현이 거리공간 ℝ^{n_K} 의 부분공간이라는 것으로 증명하고, 출처의 길에 필요한 '무게중심 좌표 함수가 연속이고 두 집합이 열려 있다'는 것은 (3)에서 따로 증명한다. 같은 문단은 f : |K| → X 가 연속인 것이 모든 단체로의 제한이 연속인 것과 같다는 것을 쉽게 증명된다고 적는데, 이 항목은 그것을 진술하지 않는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.1 의 증명 문단과 표준기저 실현 문단을 원문으로, 빈 복합체 경우를 확인"
updated: 2026-12-17
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $m_K$, $n_K$, $e_{K,v}$, 단체의 기하적 단체 $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 콤팩트 공간과 콤팩트 부분집합은 [[compact-space]]의 것이고, 하우스도르프 공간은 [[hausdorff-space]]의 것이다. $\mathbb{R}$에는 보통 거리의 거리위상을 준다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이다.

1. (콤팩트) $K \ne \emptyset$이고 $L$이 $K$의 부분 복합체라 하자.
   - (i) $\sigma \in K$이면 $\operatorname{conv}_K \sigma$는 $\mathbb{R}^{n_K}$의 닫힌 콤팩트 부분집합이다.
   - (ii) $X_K(L)$은 $\mathbb{R}^{n_K}$의 닫힌 콤팩트 부분집합이고, $X_K$에서 닫혀 있으며 $X_K$의 콤팩트 부분집합이다.
   - (iii) $X_K$는 콤팩트 공간이고 $\mathbb{R}^{n_K}$에서 닫혀 있다.
   - (iv) 빈 복합체의 실현 $X_\emptyset$도 콤팩트 공간이다. 따라서 모든 단체 복합체의 실현은 콤팩트 공간이다.
2. (하우스도르프) $X_K$는 하우스도르프 공간이다($K = \emptyset$이어도 된다).
3. (무게중심 좌표 함수) $K \ne \emptyset$이고 $v \in V(K)$라 하자. $x \in X_K$에서의 값이 $x_{v - m_K + 1}$인 함수를 $X_K \to \mathbb{R}$로 본 것을 $v$의 **무게중심 좌표 함수**라 한다. [[geometric-realization|기하적 실현]]의 (1)의 (iii)에 의해 $x \in \operatorname{conv}_K \sigma$이고 $v \in \sigma$이면 이 값은 $x$의 $\operatorname{conv}_K \sigma$에서의 $e_{K,v}$의 무게중심 좌표이다.
   - (i) $v$의 무게중심 좌표 함수는 연속이다.
   - (ii) $r$이 실수이면 $x_{v - m_K + 1} < r$인 $x \in X_K$ 전체와 $x_{v - m_K + 1} > r$인 $x \in X_K$ 전체는 $X_K$의 열린집합이다.
   - (iii) $\sigma \in K$이면 $\sigma \subseteq \operatorname{car}_K(x)$인 $x \in X_K$ 전체는 $X_K$의 열린집합이고 $\operatorname{conv}_K \sigma$와 만난다.
:::

:::english
Simplicial complexes and vertex sets $V(K)$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. $m_K$, $n_K$, $e_{K,v}$, the geometric simplex $\operatorname{conv}_K \sigma$ of a simplex, the realization $X_K$, the carrier $\operatorname{car}_K$ and the realization $X_K(L)$ of a subcomplex are as in the entry on geometric realizations, and the realization carries the topology of that entry. Compact spaces and compact subsets are as in the entry on compact spaces, and Hausdorff spaces as in the entry on Hausdorff spaces. $\mathbb{R}$ carries the metric topology of the usual metric.

The following hold, where $K$ is a simplicial complex.

1. (Compactness) Let $K \ne \emptyset$ and let $L$ be a subcomplex of $K$.
   - (i) If $\sigma \in K$, then $\operatorname{conv}_K \sigma$ is a closed compact subset of $\mathbb{R}^{n_K}$.
   - (ii) $X_K(L)$ is a closed compact subset of $\mathbb{R}^{n_K}$; it is closed in $X_K$ and is a compact subset of $X_K$.
   - (iii) $X_K$ is a compact space and is closed in $\mathbb{R}^{n_K}$.
   - (iv) The realization $X_\emptyset$ of the empty complex is also a compact space. Hence the realization of every simplicial complex is a compact space.
2. (Hausdorff) $X_K$ is a Hausdorff space (also when $K = \emptyset$).
3. (Barycentric coordinate functions) Let $K \ne \emptyset$ and $v \in V(K)$. The function $X_K \to \mathbb{R}$ whose value at $x \in X_K$ is $x_{v - m_K + 1}$ is called the **barycentric coordinate function** of $v$. By (1)(iii) of the entry on geometric realizations, if $x \in \operatorname{conv}_K \sigma$ and $v \in \sigma$, this value is the barycentric coordinate of $x$ at $e_{K,v}$ in $\operatorname{conv}_K \sigma$.
   - (i) The barycentric coordinate function of $v$ is continuous.
   - (ii) If $r$ is a real number, the set of all $x \in X_K$ with $x_{v - m_K + 1} < r$ and the set of all $x \in X_K$ with $x_{v - m_K + 1} > r$ are open sets of $X_K$.
   - (iii) If $\sigma \in K$, the set of all $x \in X_K$ with $\sigma \subseteq \operatorname{car}_K(x)$ is an open set of $X_K$ that meets $\operatorname{conv}_K \sigma$.
:::

## 직관

실현은 유한 개의 기하적 단체를 모은 것입니다. 기하적 단체 하나는 좌표가 $0$ 이상이고 합이 $1$이라는 닫힌 조건들로 정해지는 유계 집합이어서 콤팩트이고, 콤팩트 집합 유한 개의 합집합도 콤팩트입니다. 그래서 단체 복합체가 유한하다는 것이 곧 실현이 콤팩트라는 것이 됩니다. 하우스도르프 성질은 더 쉽습니다. 실현은 거리공간 $\mathbb{R}^{n_K}$의 부분집합이므로 두 점을 반지름이 거리의 절반인 공으로 떼어 놓을 수 있습니다.

같은 일을 좌표로도 할 수 있습니다. 서로 다른 두 점은 어떤 꼭짓점 $v$에서 무게중심 좌표가 다르고, 좌표는 연속함수이므로 그 사이의 수 $r$로 "좌표가 $r$보다 작은 점"과 "$r$보다 큰 점"을 나누면 서로 만나지 않는 두 열린집합이 됩니다((3)의 (ii)). 이 열린집합은 실현 안에서 열린 것이지 $\mathbb{R}^{n_K}$에서 열린 것은 아닙니다. 실현의 점들은 모두 좌표의 합이 $1$인 얇은 곳에 있기 때문입니다(반례 참고).

(3)의 (iii)의 집합은 운반 단체가 $\sigma$를 품는 점 전체, 그림으로는 $\sigma$의 기하적 단체를 둘러싼 조각들의 속을 모은 것입니다. $\sigma$가 꼭짓점 하나 $\{v\}$이면 $v$의 좌표가 양수인 점 전체이고, 꼭짓점 $e_{K,v}$의 열린 근방이 됩니다.

## 증명

:::idea
(1)은 [[geometric-simplex|기하적 단체]]의 (4)의 (iii)(표준기저의 점이 펼치는 단체는 닫힌 콤팩트 집합)과 유한 합집합이다. (2)는 거리공간의 부분공간이다. (3)은 좌표 함수의 연속과 열린 반직선의 역상이고, (iii)은 닫힌 부분 복합체의 실현의 여집합이다.
:::

:::hint
(3)의 (iii)에서 $\sigma$를 품지 않는 단체 전체 $L'$은 부분 복합체입니다($\sigma \not\subseteq \tau$이고 $\rho \subseteq \tau$이면 $\sigma \not\subseteq \rho$). 그러면 이 집합은 닫힌집합 $X_K(L')$의 $X_K$에서의 여집합입니다.
:::

:::proof
**(1)의 증명.** $K \ne \emptyset$이라 하고 $n = n_K$로 쓴다.

(i) $S = \{v - m_K + 1 : v \in \sigma\}$로 두면 $S$는 $\{1, \dots, n\}$의 공집합이 아닌 부분집합이고, 정의에 의해 $\operatorname{conv}_K \sigma = \operatorname{conv}\{e_k : k \in S\} = \operatorname{conv} E_S$이다. [[geometric-simplex|기하적 단체]]의 (4)의 (iii)에 의해 이것은 $\mathbb{R}^n$에서 닫혀 있고 콤팩트 부분집합이다. 여기서 $\mathbb{R}^n$의 닫힌집합은 [[closed-set]]의 (6)에 의해 거리의 뜻과 위상의 뜻이 같다.

(ii) [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $K$는 유한집합이므로 $L \subseteq K$도 유한집합이고, 집합족 $\mathcal{A} = \{\operatorname{conv}_K \sigma : \sigma \in L\}$은 $\sigma$에 $\operatorname{conv}_K \sigma$를 대응시키는 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다($L = \emptyset$이면 $\mathcal{A} = \emptyset$). $X_K(L) = \bigcup \mathcal{A}$이고 $\mathcal{A}$의 원소는 (i)에 의해 닫힌 콤팩트 부분집합이므로, [[closed-set]]의 (4)에 의해 $X_K(L)$은 $\mathbb{R}^n$에서 닫혀 있고 [[compact-space]]의 (6)에 의해 $\mathbb{R}^n$의 콤팩트 부분집합이다. $X_K(L) \subseteq X_K \subseteq \mathbb{R}^n$이므로 [[compact-space]]의 (4)에 의해 $X_K(L)$은 $X_K$의 콤팩트 부분집합이고, [[subspace-topology|부분공간 위상]]의 (3)의 (i)에 의해 $X_K$에서 닫혀 있다.

(iii) [[geometric-realization|기하적 실현]]의 (4)의 (i)에 의해 $X_K = X_K(K)$이므로 (ii)를 $L = K$에 쓰면 $X_K$는 $\mathbb{R}^n$에서 닫혀 있고 $X_K$ 자신의 콤팩트 부분집합이다. [[compact-space]]의 콤팩트 부분집합의 정의와 [[subspace-topology|부분공간 위상]]의 (7)의 (i)에 의해 $X_K$ 자신의 콤팩트 부분집합 $X_K$는 실현의 위상을 준 $X_K$가 콤팩트 공간이라는 것과 같다.

(iv) $X_\emptyset = (\emptyset, \{\emptyset\})$은 [[compact-space]]의 (8)의 (i)에 의해 콤팩트 공간이다.

**(2)의 증명.** $K \ne \emptyset$이면 [[metric-space-is-hausdorff|거리공간은 하우스도르프]]의 (1)에 의해 $\mathbb{R}^{n_K}$는 하우스도르프 공간이고, [[hausdorff-subspace-and-product|하우스도르프 성질과 부분공간·곱]]의 (1)에 의해 그 부분공간 $X_K$도 하우스도르프 공간이다. $K = \emptyset$이면 $X_\emptyset$에 서로 다른 두 점이 없으므로 [[hausdorff-space]]의 (3)에 의해 하우스도르프 공간이다.

**(3)의 증명.** $k = v - m_K + 1$로 둔다. (i) $\mathbb{R}^{n_K}$에서 $x$에서의 값이 $x_k$인 좌표 함수는 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (i)에 의해 연속이고, $v$의 무게중심 좌표 함수는 그 함수를 $X_K$로 제한한 것이므로 [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 연속이다.

(ii) [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)에 의해 $\{y \in \mathbb{R} : y < r\}$과 $\{y \in \mathbb{R} : r < y\}$는 $\mathbb{R}$의 열린집합이고, 두 집합은 그 역상이므로 (i)과 [[continuous-map|연속]]의 정의에 의해 $X_K$의 열린집합이다.

(iii) $L' = \{\tau \in K : \sigma \not\subseteq \tau\}$로 두자. $\tau \in L'$이고 $\rho$가 $\tau$의 공집합이 아닌 부분집합이면, $\sigma \subseteq \rho$였다면 $\sigma \subseteq \tau$가 되므로 $\rho \in L'$이다. 따라서 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)에 의해 $L'$은 $K$의 부분 복합체이다. [[geometric-realization|기하적 실현]]의 (2)의 (i)과 (4)의 (i)에 의해 $x \in X_K$가 $X_K(L')$에 드는 것은 정확히 $\operatorname{car}_K(x) \in L'$, 곧 $\sigma \not\subseteq \operatorname{car}_K(x)$일 때이다. 그러므로 $\sigma \subseteq \operatorname{car}_K(x)$인 $x \in X_K$ 전체는 $X_K - X_K(L')$이고, (1)의 (ii)에 의해 $X_K(L')$은 $X_K$에서 닫혀 있으므로 [[closed-set]]의 (5)에 의해 이 집합은 $X_K$의 열린집합이다. 또 $w \in \sigma$의 자리에서 $1/|\sigma|$이고 나머지 자리에서 $0$인 점 $b$를 잡으면 좌표의 합은 $|\sigma| \cdot (1/|\sigma|) = 1$이므로, [[geometric-realization|기하적 실현]]의 (1)의 (iii)에 의해 $b \in \operatorname{conv}_K \sigma$이고 $\operatorname{car}_K(b) = \sigma$이다. 따라서 이 집합은 $\operatorname{conv}_K \sigma$와 만난다.
:::

## 예시와 반례

:::example[선분의 실현과 좌표 함수]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이면 $X_K = \operatorname{conv}\{e_1, e_2\}$는 $0 \le \tau \le 1$인 $\tau$로 $(1 - \tau, \tau)$의 꼴인 $\mathbb{R}^2$의 점 전체이고, (1)에 의해 콤팩트입니다. 꼭짓점 $1$의 무게중심 좌표 함수는 $(1 - \tau, \tau)$에서 $\tau$를 값으로 갖는 함수이고, (3)의 (ii)에 의해 $\tau < 1/2$인 점 전체와 $\tau > 1/2$인 점 전체는 $X_K$의 서로 만나지 않는 열린집합입니다. 두 점 $(1, 0)$과 $(0, 1)$은 이 두 열린집합으로 떼어 놓을 수 있습니다.
:::

:::example[꼭짓점의 점 전체는 닫혀 있다]
$K \ne \emptyset$이면 $0$-뼈대 $K^{\le 0}$은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (i), (ii)와 [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 부분 복합체이고 그 원소는 $\{v\}$($v \in V(K)$)이므로, $\operatorname{conv}_K\{v\} = \{e_{K,v}\}$에서 $X_K(K^{\le 0}) = \{e_{K,v} : v \in V(K)\}$입니다. (1)의 (ii)에 의해 꼭짓점의 점 전체는 $X_K$의 닫힌집합입니다. 마찬가지로 $1$-뼈대의 실현 $X_K(K^{\le 1})$, 곧 꼭짓점과 변의 기하적 단체 전체의 합집합도 $X_K$에서 닫혀 있습니다.
:::

:::counterexample[실현에서 열려 있지만 평면에서 열려 있지 않은 집합]
첫 예시의 $X_K \subseteq \mathbb{R}^2$에서 $U = \{x \in X_K : x_2 < 1/2\}$는 (3)의 (ii)에 의해 $X_K$의 열린집합입니다. 그러나 $U$는 $\mathbb{R}^2$의 열린집합이 아닙니다. $e_1 = (1, 0) \in U$이지만 반지름 $\varepsilon > 0$인 열린 공 $B(e_1, \varepsilon)$는 점 $(1, \varepsilon/2)$를 품고, 이 점은 좌표의 합이 $1 + \varepsilon/2 \ne 1$이어서 $X_K$에 들지 않으므로 $U$에도 들지 않습니다. 따라서 $U$는 [[open-set-in-metric-space|거리공간의 열린집합]]의 뜻으로 $\mathbb{R}^2$에서 열려 있지 않습니다. 실현의 열린집합은 [[subspace-topology|부분공간 위상]]의 뜻으로 열린 것입니다.
:::

## 확인 질문

:::check[두 꼭짓점 사이의 거리]
$K$가 공집합이 아니고 $v \ne w$인 $v, w \in V(K)$이면 $X_K$의 거리로 $e_{K,v}$와 $e_{K,w}$ 사이의 거리는 얼마입니까?

---

실현의 위상은 부분공간 거리, 곧 $\mathbb{R}^{n_K}$의 유클리드 거리를 $X_K$에 제한한 것이 정합니다. $e_{K,v} - e_{K,w}$는 두 자리에서 $1$과 $-1$, 나머지 자리에서 $0$이므로 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 식에서 거리는 $\sqrt{1 + 1} = \sqrt{2}$입니다. 꼭짓점이 몇 개든, 꼭짓점 사이에 빈 정수가 있든 두 꼭짓점 사이의 거리는 늘 $\sqrt{2}$입니다.
:::

:::check[운반 단체가 꼭짓점 하나를 품는 점]
$K$가 [[geometric-realization|기하적 실현]]의 첫 예시인 삼각형의 테두리이고 $\sigma = \{0\}$이면, (3)의 (iii)의 열린집합은 어떤 점들로 이루어집니까?

---

첫째 좌표가 양수인 $X_K$의 점 전체입니다. 운반 단체가 $\{0\}$, $\{0, 1\}$, $\{0, 2\}$인 점들, 곧 꼭짓점 $e_1$과 그 꼭짓점에서 나가는 두 변에서 다른 끝점을 뺀 부분입니다. 꼭짓점 $e_2$와 $e_3$, 변 $\operatorname{conv}_K\{1, 2\}$는 들지 않습니다.
:::
