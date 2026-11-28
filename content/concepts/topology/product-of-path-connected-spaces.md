---
title: 두 경로연결 공간의 곱
title_en: Products of Two Path-Connected Spaces
aliases: [경로연결 공간의 곱, 곱공간의 경로연결, 한 점을 뺀 평면, product of path-connected spaces, punctured plane is path-connected]
kind: theorem
field: topology
msc: ["54D05", "54B10"]
level: undergrad
summary: 두 경로연결 공간의 곱은 곱위상에서 경로연결이고, 거꾸로 두 인자가 공집합이 아니면 곱이 경로연결일 때 두 인자도 경로연결이다. 경로연결 부분집합의 곱은 경로연결 부분집합이어서 ℝ × ℝ, 구간의 곱, 최대 거리의 공이 경로연결이고, ℝ × ℝ 에서 한 점을 뺀 집합도 경로연결이다.
requires: [set, subset, cartesian-product, set-operations, real-number-arithmetic, order-properties-of-reals, interval, topological-space, topology-examples, subspace-topology, product-topology, maps-into-a-product, metric-space-examples, open-ball, max-metric-and-product-topology, standard-topology-on-reals, continuous-path, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, union-of-path-connected-sets]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Theorem products-connected 와 증명 (content/connectedness.tex:101–115); Paths and path-connectedness 절의 두 예 (163–178); 연습문제 2.5 (content/exercises.tex:83)"
    checked: original
    note: "(1)과 (2)는 출처 Theorem products-connected(101–115: 곱이 연결인 것은 정확히 모든 인자가 연결일 때)의 경로연결판을 두 공간으로 좁힌 것이다. 출처의 경로 절(149–200)에서 product, × 로 찾았을 때 경로연결판은 명제로 적혀 있지 않았고, 연습문제 Set #2 와 Set #4(exercises.tex:73–94, 141–160)를 처음부터 읽은 범위에서도 같은 물음은 없었다. 증명은 이 사이트가 썼다. (3)의 'ℝ × ℝ 은 경로연결'은 출처의 예(163–169: ℝⁿ 의 두 점을 직선 경로 (1 − t)x + ty 로 이어 ℝⁿ 은 경로연결)의 n = 2 인 경우와 같은 결론이고, 이 항목은 성분마다 연속 경로를 잡아 짝짓는다. (4)의 최대 거리의 공은 출처가 볼록집합의 예(170–178)로 드는 ℝⁿ 의 공 B(x, r) 과 같은 꼴의 결론이지만, 출처의 공은 유클리드 거리의 것이다. (5)는 출처 연습문제 2.5(exercises.tex:83: n ≥ 2 이면 ℝⁿ ∖ {0} 은 연결임을 보이라)의 n = 2 경우보다 강한 결론(경로연결)이고, 한 점을 뺀 평면이 연결이라는 것은 (5)와 path-connected-space 의 (3)에서 나온다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4절 Convexity 의 첫 문단 (p.16)"
    checked: original
    note: "출처는 ℝ² ∖ {0} 이 연결이지만 볼록이 아니라고 적는다(x 와 −x 의 가운데가 0 이다). (5)는 이것의 경로연결판이고, 출처는 연결이라는 것의 증명을 적지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 곱위상 $\mathcal{T}_1 \otimes \mathcal{T}_2$와 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이다. $\mathbb{R} \times \mathbb{R}$ 위의 최대 거리 $d_{\max}$는 [[metric-space-examples]]의 (5)의 것이고, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이며, $\mathbb{R} \times \mathbb{R}$의 보통 위상은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)의 것이다. 구간과 구간의 기호는 [[interval]]의 것이다. 아래에서 $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$는 위상공간이고, 곱집합 $X_1 \times X_2$에는 곱위상을, 그 부분집합에는 곱위상의 부분공간 위상을 준다.

1. (곱은 경로연결이다) $X_1$과 $X_2$가 경로연결 공간이면 $X_1 \times X_2$는 경로연결 공간이다. 자세히는, $\gamma_1$이 $x_1$에서 $y_1$로 가는 $X_1$의 연속 경로이고 $\gamma_2$가 $x_2$에서 $y_2$로 가는 $X_2$의 연속 경로이면, $t \in [0, 1]$에서의 값이 $(\gamma_1(t), \gamma_2(t))$인 함수는 $(x_1, x_2)$에서 $(y_1, y_2)$로 가는 $X_1 \times X_2$의 연속 경로이다.
2. (거꾸로) $X_1 \ne \emptyset$, $X_2 \ne \emptyset$이고 $X_1 \times X_2$가 경로연결 공간이면 $X_1$과 $X_2$는 경로연결 공간이다.
3. (경로연결 부분집합의 곱) $A$가 $X_1$의 경로연결 부분집합이고 $B$가 $X_2$의 경로연결 부분집합이면 $A \times B$는 $X_1 \times X_2$의 경로연결 부분집합이다. 특히 보통 위상의 $\mathbb{R} \times \mathbb{R}$은 경로연결 공간이고, $I$, $J$가 구간이면 $I \times J$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다.
4. (최대 거리의 공) $\mathbb{R} \times \mathbb{R}$에 최대 거리 $d_{\max}$를 주고 $p \in \mathbb{R} \times \mathbb{R}$, $0 < r$이라 하자. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 보통 위상의 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다.
5. (한 점을 뺀 평면) $p \in \mathbb{R} \times \mathbb{R}$이면 $(\mathbb{R} \times \mathbb{R}) - \{p\}$는 보통 위상의 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. $p = (p_1, p_2)$로 쓸 때, 이 집합은 네 집합
   $$
   \begin{aligned}
   H_1 &= \{x \in \mathbb{R} : p_1 < x\} \times \mathbb{R}, \\
   H_2 &= \mathbb{R} \times \{y \in \mathbb{R} : p_2 < y\}, \\
   H_3 &= \{x \in \mathbb{R} : x < p_1\} \times \mathbb{R}, \\
   H_4 &= \mathbb{R} \times \{y \in \mathbb{R} : y < p_2\}
   \end{aligned}
   $$
   의 합집합이고, 네 집합은 모두 경로연결 부분집합이다.
:::

:::english
Path-connected spaces and path-connected subsets are as in the entry on path-connected spaces, and the product topology $\mathcal{T}_1 \otimes \mathcal{T}_2$ and the projections $\pi_1$, $\pi_2$ are as in the entry on the product topology of two spaces. The max metric $d_{\max}$ on $\mathbb{R} \times \mathbb{R}$ is as in item (5) of the entry on examples of metric spaces, the open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in the entry on open balls, and the standard topology of $\mathbb{R} \times \mathbb{R}$ is as in item (2) of the entry on the max metric and the product topology. Intervals and their notation are as in the entry on intervals. Below, $(X_1, \mathcal{T}_1)$ and $(X_2, \mathcal{T}_2)$ are topological spaces, the Cartesian product $X_1 \times X_2$ carries the product topology, and its subsets carry the subspace topology of the product topology.

1. (The product is path-connected) If $X_1$ and $X_2$ are path-connected spaces, then $X_1 \times X_2$ is a path-connected space. More precisely, if $\gamma_1$ is a path in $X_1$ from $x_1$ to $y_1$ and $\gamma_2$ is a path in $X_2$ from $x_2$ to $y_2$, then the function whose value at $t \in [0, 1]$ is $(\gamma_1(t), \gamma_2(t))$ is a path in $X_1 \times X_2$ from $(x_1, x_2)$ to $(y_1, y_2)$.
2. (Conversely) If $X_1 \ne \emptyset$, $X_2 \ne \emptyset$ and $X_1 \times X_2$ is a path-connected space, then $X_1$ and $X_2$ are path-connected spaces.
3. (Products of path-connected subsets) If $A$ is a path-connected subset of $X_1$ and $B$ is a path-connected subset of $X_2$, then $A \times B$ is a path-connected subset of $X_1 \times X_2$. In particular, $\mathbb{R} \times \mathbb{R}$ with the standard topology is a path-connected space, and if $I$, $J$ are intervals, then $I \times J$ is a path-connected subset of $\mathbb{R} \times \mathbb{R}$.
4. (Balls of the max metric) Give $\mathbb{R} \times \mathbb{R}$ the max metric $d_{\max}$ and let $p \in \mathbb{R} \times \mathbb{R}$, $0 < r$. The open ball $B(p, r)$ and the closed ball $C(p, r)$ are path-connected subsets of $\mathbb{R} \times \mathbb{R}$ with the standard topology.
5. (The plane minus a point) If $p \in \mathbb{R} \times \mathbb{R}$, then $(\mathbb{R} \times \mathbb{R}) - \{p\}$ is a path-connected subset of $\mathbb{R} \times \mathbb{R}$ with the standard topology. Writing $p = (p_1, p_2)$, this set is the union of the four sets
   $$
   \begin{aligned}
   H_1 &= \{x \in \mathbb{R} : p_1 < x\} \times \mathbb{R}, \\
   H_2 &= \mathbb{R} \times \{y \in \mathbb{R} : p_2 < y\}, \\
   H_3 &= \{x \in \mathbb{R} : x < p_1\} \times \mathbb{R}, \\
   H_4 &= \mathbb{R} \times \{y \in \mathbb{R} : y < p_2\},
   \end{aligned}
   $$
   and all four sets are path-connected subsets.
:::

## 직관

곱 $X_1 \times X_2$의 두 점 사이를 걸을 때는 두 성분을 따로 움직이면 됩니다. 첫째 성분은 $X_1$ 안에서 $x_1$에서 $y_1$로, 둘째 성분은 $X_2$ 안에서 $x_2$에서 $y_2$로, 같은 시각 $t$에 함께 걷습니다. 비유하자면 지도 위의 점을 가로 좌표와 세로 좌표를 동시에 조금씩 바꾸어 옮기는 것입니다. "동시에"가 두 연속 경로를 같은 $t$로 짝짓는 것에 맞고, 곱위상에서 이 짝이 연속이라는 것은 [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)입니다.

[[product-of-connected-spaces|두 연결공간의 곱]]은 "가로줄 하나와 세로줄들"의 합집합으로 증명했지만, 경로연결은 연속 경로를 직접 만들 수 있어 증명이 짧습니다. 평면에서 한 점 $p$를 빼면 $p$를 지나는 곧은 길은 막히지만, $p$의 오른쪽, 위쪽, 왼쪽, 아래쪽의 네 반평면을 차례로 거쳐 돌아갈 수 있습니다. 이웃한 두 반평면은 대각선 방향의 점에서 겹치므로 [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)를 세 번 씁니다. 복소수는 실수의 순서쌍이므로 이것은 복소평면에서 한 점을 뺀 집합에 대한 말이기도 합니다.

## 증명

:::idea
두 성분의 연속 경로를 같은 시각에 짝지으면 곱의 연속 경로가 된다. 거꾸로는 사영의 연속 상으로 본다. 한 점을 뺀 평면은 차례로 만나는 네 반평면의 합집합이다.
:::

:::hint
(3)은 [[product-topology]]의 (7)로 $A \times B$의 부분공간 위상이 $A$와 $B$의 부분공간 위상의 곱위상임을 보고 (1)을 씁니다.
:::

:::hint
(5)에서 $q \ne p$이면 순서쌍이 같다는 것의 뜻에 의해 $q_1 \ne p_1$이거나 $q_2 \ne p_2$입니다. 각 경우에 $q$가 든 반평면을 찾으세요.
:::

:::proof
아래에서 "경로연결 (1)"처럼 쓴 것은 [[path-connected-space]]의 번호이고, "곱위상 (7)"처럼 쓴 것은 [[product-topology]]의 번호이다.

**(1).** 둘째 문장부터 보인다. [[maps-into-a-product]]의 (4)의 (i)를 $Z = [0, 1]$, $g_1 = \gamma_1$, $g_2 = \gamma_2$에 쓰면 $h(t) = (\gamma_1(t), \gamma_2(t))$로 정한 $h : [0, 1] \to X_1 \times X_2$는 연속이다. $h(0) = (x_1, x_2)$, $h(1) = (y_1, y_2)$이므로 $h$는 $(x_1, x_2)$에서 $(y_1, y_2)$로 가는 연속 경로이다. 첫 문장: $X_1 \times X_2$의 두 점은 순서쌍 $(x_1, x_2)$, $(y_1, y_2)$이고 $x_1, y_1 \in X_1$, $x_2, y_2 \in X_2$이다. $X_1$, $X_2$가 경로연결이므로 $\gamma_1$, $\gamma_2$가 있고, 둘째 문장에 의해 두 점을 잇는 연속 경로가 있다.

**(2).** [[maps-into-a-product]]의 (1)의 (i)에 의해 $\pi_1$과 $\pi_2$는 연속이고, 곱위상 (6)의 (c)에 의해 $X_2 \ne \emptyset$이므로 $\pi_1$은 전사이고 $X_1 \ne \emptyset$이므로 $\pi_2$는 전사이다. [[continuous-image-of-path-connected]]의 (1)의 마지막 문장에 의해 $X_1$과 $X_2$는 경로연결 공간이다.

**(3).** 곱위상 (7)에 의해 $(\mathcal{T}_1 \otimes \mathcal{T}_2)|_{A \times B} = (\mathcal{T}_1|_A) \otimes (\mathcal{T}_2|_B)$이다. 가정에 의해 $(A, \mathcal{T}_1|_A)$와 $(B, \mathcal{T}_2|_B)$는 경로연결 공간이므로, (1)에 의해 곱위상을 준 $A \times B$, 곧 부분공간 위상을 준 $A \times B$는 경로연결 공간이다. 따라서 $A \times B$는 $X_1 \times X_2$의 경로연결 부분집합이다.

특히: [[path-connected-subsets-of-reals]]의 (2)에 의해 $\mathbb{R}$은 경로연결 공간이고 구간 $I$, $J$는 $\mathbb{R}$의 경로연결 부분집합이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $\mathbb{R} \times \mathbb{R}$의 보통 위상은 보통 위상 둘의 곱위상 $\mathcal{T}_d \otimes \mathcal{T}_d$이므로, (1)에 의해 $\mathbb{R} \times \mathbb{R}$은 경로연결이고, 이 문단의 앞에서 본 것에 의해 $I \times J$는 경로연결 부분집합이다.

**(4).** $p = (p_1, p_2)$라 하자. $0 < r$이므로 [[order-properties-of-reals]]의 (2)와 (3)에 의해 $p_1 - r < p_1 < p_1 + r$이고 $p_2 - r < p_2 + r$이다. [[open-ball]]의 (8)에 의해 열린구간 $I = (p_1 - r, p_1 + r)$, $J = (p_2 - r, p_2 + r)$과 닫힌구간 $I' = [p_1 - r, p_1 + r]$, $J' = [p_2 - r, p_2 + r]$에 대하여 $B(p, r) = I \times J$이고 $C(p, r) = I' \times J'$이다. 네 집합은 [[interval]]의 (1)에 의해 구간이므로 (3)에 의해 두 공은 보통 위상의 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $d_{\max}$의 거리위상은 보통 위상과 같으므로 두 공에 주는 부분공간 위상도 같다.

**(5).** 네 집합. [[interval]]의 (2)에 의해 $\{x : p_1 < x\}$, $\{x : x < p_1\}$, $\{y : p_2 < y\}$, $\{y : y < p_2\}$와 $\mathbb{R}$은 구간이므로 (3)에 의해 $H_1$, $H_2$, $H_3$, $H_4$는 경로연결 부분집합이다.

합집합. $D = (\mathbb{R} \times \mathbb{R}) - \{p\}$라 하자. $q = (q_1, q_2) \in D$이면 $q \ne p$이므로 [[cartesian-product]]의 순서쌍의 같음에 의해 $q_1 \ne p_1$이거나 $q_2 \ne p_2$이다. $q_1 \ne p_1$이면 [[order-properties-of-reals]]의 (1)의 (iii)과 (ii)에 의해 $p_1 < q_1$이거나 $q_1 < p_1$이므로 $q \in H_1$이거나 $q \in H_3$이다. $q_2 \ne p_2$이면 같은 방식으로 $q \in H_2$이거나 $q \in H_4$이다. 거꾸로 네 집합은 $\mathbb{R} \times \mathbb{R}$의 부분집합이고, $p_1 < p_1$과 $p_2 < p_2$는 [[order-properties-of-reals]]의 (1)의 (i)에 의해 성립하지 않으므로 $p$는 어느 $H_k$에도 속하지 않는다. 따라서 $D = H_1 \cup H_2 \cup H_3 \cup H_4$이다.

경로연결. [[order-properties-of-reals]]의 (5)의 (ii)와 (2)의 (ii)에 의해 $p_1 - 1 < p_1 < p_1 + 1$이고 $p_2 - 1 < p_2 < p_2 + 1$이다. 그래서 $(p_1 + 1, p_2 + 1) \in H_1 \cap H_2$, $(p_1 - 1, p_2 + 1) \in H_2 \cap H_3$, $(p_1 - 1, p_2 - 1) \in H_3 \cap H_4$이다. [[union-of-path-connected-sets]]의 (2)에 의해 $H_1 \cup H_2$는 경로연결이다. $H_2 \cap H_3 \ne \emptyset$이므로 $(H_1 \cup H_2) \cap H_3 \ne \emptyset$이고, 다시 그 (2)에 의해 $H_1 \cup H_2 \cup H_3$은 경로연결이다. 같은 방식으로 $H_3 \cap H_4 \ne \emptyset$에서 $D = H_1 \cup H_2 \cup H_3 \cup H_4$는 경로연결이다.
:::

## 예시와 반례

:::example[구간의 곱으로 된 띠]
$S = [0, 1] \times \mathbb{R} \subseteq \mathbb{R} \times \mathbb{R}$는 구간의 곱이므로 (3)에 의해 경로연결입니다. 두 점 $(0, 5)$와 $(1, -3)$은 (1)의 짝지은 연속 경로로 이어집니다. 첫째 성분에 $t$를, 둘째 성분에 [[path-connected-subsets-of-reals]]의 (3)의 일차식 $5 + t(-3 - 5) = 5 - 8t$를 쓰면 $t$에서의 값이 $(t, 5 - 8t)$인 연속 경로가 두 점을 잇고, 그 상은 $S$에 듭니다.
:::

:::counterexample[인자가 공집합이면 거꾸로가 깨지는 예]
(2)의 공집합이 아니라는 가정은 뺄 수 없습니다. $a \ne b$인 $X_1 = \{a, b\}$에 이산위상을 주고 $X_2 = \emptyset$이라 하면 [[product-topology]]의 (1)의 (b)에 의해 $X_1 \times X_2 = \emptyset$이고, 이것은 [[path-connected-space]]의 (4)의 (i)에 의해 경로연결입니다. 그러나 $X_1$은 [[path-connected-space]]의 (4)의 (iii)에 의해 경로연결이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R} \times \mathbb{R}$의 부분집합 $E = \{(x, y) \in \mathbb{R} \times \mathbb{R} : y \ne 0\}$은 경로연결인가?]
경로연결이 아닙니다. 경로연결이라면 [[maps-into-a-product]]의 (1)의 (i)에 의해 연속인 $\pi_2$의 상 $\pi_2(E)$가 [[continuous-image-of-path-connected]]의 (2)에 의해 경로연결이어야 합니다. 그런데 $(0, 1)$과 $(0, -1)$이 $E$에 들므로 $\pi_2(E)$는 $1$과 $-1$을 갖고, $\pi_2(E)$의 원소는 모두 $0$이 아니므로 $-1 < 0 < 1$인 $0$을 갖지 않습니다. [[path-connected-subsets-of-reals]]의 (1)에 의해 $\pi_2(E)$는 경로연결이 아니어서 모순입니다.
:::

:::check[$L = ([0, 1] \times \{0\}) \cup (\{0\} \times [0, 1])$은 경로연결인가?]
경로연결입니다. $\{0\}$은 [[path-connected-space]]의 (4)의 (i)에 의해, $[0, 1]$은 [[path-connected-subsets-of-reals]]의 (2)에 의해 경로연결이므로 (3)에 의해 $[0, 1] \times \{0\}$과 $\{0\} \times [0, 1]$은 경로연결입니다. 두 집합은 $(0, 0)$을 함께 가지므로 [[union-of-path-connected-sets]]의 (2)에 의해 $L$은 경로연결입니다.
:::
