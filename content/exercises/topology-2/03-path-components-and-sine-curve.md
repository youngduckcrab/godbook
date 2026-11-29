---
written_by: Claude
status: reviewed
sources: []
added: 2026-11-28
---

:::exercise[쌍곡선의 두 가지와 세로축]
$\mathbb{R} \times \mathbb{R}$(보통 위상)의 부분집합
$$
\begin{aligned} Y = \{ & (x, y) \in \mathbb{R} \times \mathbb{R} : \\ & xy = 1 \text{이거나 } x = 0\} \end{aligned}
$$
에 부분공간 위상을 준다.
$$
\begin{aligned}
H_+ &= \{(x, y) \in Y : 0 < x\}, \\
H_- &= \{(x, y) \in Y : x < 0\}, \\
A &= \{0\} \times \mathbb{R}
\end{aligned}
$$
로 둘 때, $Y$의 연결 성분 전체의 집합과 경로 성분 전체의 집합이 둘 다 $\{H_+, H_-, A\}$임을 보여라.
:::

:::solution
연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이다.

*$Y$를 세 조각으로 나누기.* $(x, y) \in Y$이고 $x \ne 0$이면 $xy = 1$이고, $x = 0$이면 $(x, y) \in A$이다. $xy = 1$이면 $x \ne 0$이다($x = 0$이면 $xy = 0 \ne 1$). 그래서 [[real-order-axioms|실수의 순서 공리]]의 (W1)에 의해 $Y = H_+ \cup H_- \cup A$이고, 첫째 좌표로 보아 세 집합은 서로 만나지 않는다. 또 $H_+ = \{(x, x^{-1}) : 0 < x\}$이고 $H_- = \{(x, x^{-1}) : x < 0\}$이다. $(1, 1) \in H_+$, $(-1, -1) \in H_-$, $(0, 0) \in A$이므로 셋은 공집합이 아니다.

*세 조각은 경로연결이다.* $P = \{x \in \mathbb{R} : 0 < x\}$ 위에서 항등함수는 [[continuous-function|연속함수]]의 (4)에 의해 연속이고 $0$이 아닌 값만 가지므로, [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 $x$를 $x^{-1}$로 보내는 $P$ 위의 함수는 연속함수이다. [[continuity-agrees-with-analysis|해석학 입문의 연속과의 일치]]의 (3)과 [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)에 의해 $h(x) = (x, x^{-1})$로 정한 $h : P \to \mathbb{R} \times \mathbb{R}$는 연속이고 $h(P) = H_+$이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $P$는 경로연결이므로, [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $H_+$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. $\{x : x < 0\}$로 같은 일을 하면 $H_-$도 경로연결이다. $\{0\}$과 $\mathbb{R}$은 경로연결이므로 [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (3)에 의해 $A$도 경로연결이다. 경로연결 공간 항목의 (1)의 둘째 문장에 의해 셋은 $Y$의 경로연결 부분집합이고, 같은 항목의 (3)에 의해 $Y$의 연결 부분집합이다.

*세 조각은 $Y$에서 열려 있다.* [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $\{x : 0 < x\} \times \mathbb{R}$과 $\{x : x < 0\} \times \mathbb{R}$은 열린집합이고, 이것들과 $Y$의 교집합이 $H_+$, $H_-$이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 $m(x, y) = xy$로 정한 $m : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$는 연속이므로 $m^{-1}(\{t : t < \tfrac{1}{2}\})$는 열린집합이다. $A$의 점에서 $m$의 값은 $0 < \tfrac{1}{2}$이고 $H_\pm$의 점에서는 $1$이며 $\tfrac{1}{2} < 1$이므로, 이 열린집합과 $Y$의 교집합은 $A$이다.

*연결 성분.* 세 조각은 공집합이 아니고 $Y$에서 열려 있으며 연결이고 서로 만나지 않으며 합집합이 $Y$이므로, [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (3)에 의해 $Y$의 연결 성분 전체의 집합은 $\{H_+, H_-, A\}$이다.

*경로 성분.* $E$가 $H_+$, $H_-$, $A$ 가운데 하나이고 $e \in E$이며 $Q$가 $e$를 포함하는 경로 성분이라 하자. $E$는 $e$를 갖는 경로연결 부분집합이므로 경로 성분 항목의 (5)에 의해 $E \subseteq Q$이다. 같은 항목의 (9)에 의해 $Q$는 $e$를 포함하는 연결 성분에 포함되고, 그 연결 성분은 앞 문단에 의해 $E$이다. 따라서 $Q = E$이다. 경로 성분 항목의 (3)에 의해 $Y$의 모든 점은 어떤 경로 성분에 들고 그 점의 경로 성분은 그 점이 속한 조각이므로, 경로 성분 전체의 집합은 $\{H_+, H_-, A\}$이다.
:::

:::exercise[곱공간의 경로 성분]
$(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이고 $X_1 \times X_2$에 곱위상을 준다.

1. $x_1 \in X_1$, $x_2 \in X_2$이고 $P_1$, $P_2$가 각각 $x_1$, $x_2$를 포함하는 $X_1$, $X_2$의 경로 성분이면, $(x_1, x_2)$를 포함하는 $X_1 \times X_2$의 경로 성분은 $P_1 \times P_2$임을 보여라.
2. $\mathbb{Q}$에 보통 위상의 부분공간 위상을 주고 $\mathbb{Q} \times \mathbb{R}$에 곱위상을 줄 때, $(q, y)$를 포함하는 경로 성분을 구하라.
:::

:::solution
연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이며, 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이다.

**1.** $Q$를 $(x_1, x_2)$를 포함하는 $X_1 \times X_2$의 경로 성분이라 하자.

*$P_1 \times P_2 \subseteq Q$.* 경로 성분 항목의 (4)에 의해 $P_1$, $P_2$는 경로연결 부분집합이고 $x_1 \in P_1$, $x_2 \in P_2$이다. [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (3)에 의해 $P_1 \times P_2$는 $(x_1, x_2)$를 갖는 경로연결 부분집합이고, 경로 성분 항목의 (5)에 의해 $P_1 \times P_2 \subseteq Q$이다.

*$Q \subseteq P_1 \times P_2$.* $(y_1, y_2) \in Q$이면 경로 성분의 정의에 의해 $(x_1, x_2)$에서 $(y_1, y_2)$로 가는 연속 경로 $\gamma$가 있다. [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 $\pi_1$은 연속이므로 연속 경로 항목의 (4)에 의해 $\pi_1 \circ \gamma$는 $x_1$에서 $y_1$로 가는 $X_1$의 연속 경로이고, 경로 성분의 정의에 의해 $y_1 \in P_1$이다. 같은 방법으로 $y_2 \in P_2$이다. 따라서 $(y_1, y_2) \in P_1 \times P_2$이다.

**2.** 경로 성분 항목의 (11)의 (ii)에 의해 $\mathbb{Q}$에서 $q$를 포함하는 경로 성분은 $\{q\}$이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$은 경로연결 공간이고 공집합이 아니므로, 경로 성분 항목의 (7)에 의해 $\mathbb{R}$은 $\mathbb{R}$의 경로 성분이고, 같은 항목의 (3)에 의해 $y$를 포함하는 경로 성분은 $\mathbb{R}$이다. 1에 의해 $(q, y)$를 포함하는 경로 성분은 $\{q\} \times \mathbb{R}$이다.
:::

:::exercise[위상이 유한집합인 공간의 국소 경로연결]
$(X, \mathcal{T})$가 위상공간이고 $\mathcal{T}$가 유한집합이라 하자. $x \in X$마다 $\mathcal{N}_x = \{V \in \mathcal{T} : x \in V\}$로 두고, $U_x$를 $\mathcal{N}_x$를 $X$의 집합족으로 본 교집합 $\bigcap \mathcal{N}_x$라 한다.

1. $U_x$는 $x$의 근방이고, $x$의 모든 근방 $V$에서 $U_x \subseteq V$임을 보여라.
2. $y \in U_x$이면, $\gamma(0) = x$이고 $0 < t \le 1$에서 $\gamma(t) = y$인 함수 $\gamma : [0, 1] \to X$는 연속 경로임을 보여라. 이것으로 $U_x$가 $X$의 경로연결 부분집합임을 보여라.
3. $X$가 국소 경로연결 공간임을 보이고, $X$가 연결공간이면 경로연결 공간임을 보여라.
4. $X = \{a, b, c\}$(세 점은 서로 다르다)에 위상 $\mathcal{T} = \{\emptyset, \{a\}, \{a, b\}, \{a, c\}, X\}$를 준다. 2의 연속 경로를 써서 $b$에서 $c$로 가는 연속 경로를 하나 만들고, 그 값을 모두 적어라.
:::

:::solution
위상, 열린집합, 유한 집합족의 교집합은 [[topological-space|위상공간]]의 것이고, 근방은 [[neighborhood|근방]]의 것이며, 집합족의 교집합은 [[family-of-sets|집합족]]의 것이다. 연속 경로, 거꾸로 가는 연속 경로, 이은 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결은 [[path-connected-space|경로연결 공간]]의 것이며, 국소 경로연결은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이다.

**1.** $\mathcal{N}_x \subseteq \mathcal{T}$이고 $\mathcal{T}$가 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathcal{N}_x$는 유한집합이다. 위상공간 항목의 (2)에 의해 $U_x = \bigcap \mathcal{N}_x$는 열린집합이다. $\mathcal{N}_x$의 모든 원소가 $x$를 가지므로 집합족 항목의 교집합의 정의에 의해 $x \in U_x$이고, $U_x$는 $x$의 근방이다. $V$가 $x$의 근방이면 $V \in \mathcal{N}_x$이므로 집합족 항목의 (1)에 의해 $U_x \subseteq V$이다.

**2.** $V \in \mathcal{T}$이면 $\gamma^{-1}(V)$가 $[0, 1]$에서 열려 있음을 보인다. $J = [0, 1] \cap \{t \in \mathbb{R} : 0 < t\}$로 두면 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 부분공간 위상의 정의에 의해 $J$는 $[0, 1]$에서 열려 있고, $J$는 $0 < t \le 1$인 $t$ 전체이다.

- $y \in V$이고 $x \in V$이면 $\gamma$의 모든 값이 $V$에 들므로 $\gamma^{-1}(V) = [0, 1]$이다.
- $y \in V$이고 $x \notin V$이면 $\gamma^{-1}(V) = J$이다.
- $y \notin V$이면 $x \notin V$이다. $x \in V$라면 $V$는 $x$의 근방이어서 1에 의해 $y \in U_x \subseteq V$가 되기 때문이다. 그래서 $\gamma^{-1}(V) = \emptyset$이다.

어느 경우든 $\gamma^{-1}(V)$는 $[0, 1]$에서 열려 있으므로 $\gamma$는 연속이고, $x$에서 $y$로 가는 연속 경로이다. 그 상은 $\{x, y\}$이고 $x$, $y \in U_x$이다.

$U_x$는 $x$를 가지므로 공집합이 아니다. 앞 문단에 의해 $U_x$의 모든 점 $y$에 대하여 $x$에서 $y$로 가는 연속 경로로서 상이 $U_x$에 포함되는 것이 있고, 연속 경로 항목의 (5)에 의해 그것은 $U_x$의 연속 경로이다. 경로연결 공간 항목의 (2)를 위상공간 $U_x$에 쓰면 $U_x$는 경로연결 공간이고, 곧 $X$의 경로연결 부분집합이다.

**3.** $x \in X$이고 $V$가 $x$의 근방이면, 1과 2에 의해 $U_x$는 $U_x \subseteq V$이고 경로연결 부분집합인 $x$의 근방이다. 따라서 $X$는 모든 점에서 국소 경로연결이다. $X$가 연결공간이면 [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]의 (2)에 의해 $X$는 경로연결 공간이다.

**4.** $\mathcal{T}$는 $\emptyset$, $X$를 갖고, 원소끼리의 합집합과 교집합이 다시 $\mathcal{T}$에 든다($\{a, b\} \cup \{a, c\} = X$, $\{a, b\} \cap \{a, c\} = \{a\}$이고, 나머지는 한쪽이 다른 쪽에 포함된다). 위상의 조건 (ii)는 임의 개수의 합집합을 요구하지만, $\mathcal{T}$의 부분족의 합집합은 그 원소 가운데 $X$가 있거나 $\{a, b\}$와 $\{a, c\}$가 함께 있으면 $X$이고, 빈 부분족이면 $\emptyset$이며, 그 밖에는 부분족의 원소가 $\emptyset \subseteq \{a\} \subseteq \{a, b\}$나 $\emptyset \subseteq \{a\} \subseteq \{a, c\}$의 한 줄에 놓이므로 그 가운데 가장 큰 원소이다. 그래서 $\mathcal{T}$는 위상이다. $\mathcal{T}$는 원소를 $5$개 갖는 유한집합이다.

$\mathcal{T}$의 원소 가운데 $b$를 갖는 것은 $\{a, b\}$와 $X$이므로 $U_b = \{a, b\}$이고, 같은 방법으로 $U_c = \{a, c\}$이다. 2에 의해 $\gamma(0) = b$이고 $0 < t \le 1$에서 $\gamma(t) = a$인 $\gamma$는 $b$에서 $a$로 가는 연속 경로이고, $\delta(0) = c$이고 $0 < t \le 1$에서 $\delta(t) = a$인 $\delta$는 $c$에서 $a$로 가는 연속 경로이다. 연속 경로 항목의 (2)에 의해 $\delta^-$는 $a$에서 $c$로 가는 연속 경로이고, $0 \le t < 1$에서 $\delta^-(t) = \delta(1 - t) = a$, $\delta^-(1) = \delta(0) = c$이다. $\gamma(1) = a = \delta^-(0)$이므로 같은 항목의 (3)에 의해 $\gamma \ast \delta^-$는 $b$에서 $c$로 가는 연속 경로이고, 그 값은
$$
\begin{aligned}
(\gamma \ast \delta^-)(0) &= \gamma(0) = b, \\
(\gamma \ast \delta^-)(t) &= a \quad (0 < t < 1), \\
(\gamma \ast \delta^-)(1) &= \delta^-(1) = c
\end{aligned}
$$
이다. 가운데 줄은 $0 < t \le \tfrac{1}{2}$이면 $\gamma(2t)$이고 $0 < 2t \le 1$이기 때문이고, $\tfrac{1}{2} \le t < 1$이면 $\delta^-(2t - 1)$이고 $0 \le 2t - 1 < 1$이기 때문이다.
:::

:::exercise[사인곡선과 실수의 곱]
$S$를 위상수학자의 사인곡선, $G$와 $J$를 그 곡선 부분과 선분 부분이라 하고, $S$에 $\mathbb{R} \times \mathbb{R}$의 부분공간 위상을, $S \times \mathbb{R}$에 곱위상을 준다.

1. $S \times \mathbb{R}$이 연결공간임을 보여라.
2. $S \times \mathbb{R}$의 경로 성분 전체의 집합이 $\{G \times \mathbb{R}, J \times \mathbb{R}\}$임을 보여라.
:::

:::solution
$S$, $G$, $J$는 [[topologists-sine-curve|위상수학자의 사인곡선]]의 것이고, 연속 경로는 [[continuous-path|연속 경로]]의 것이며, 경로 성분은 [[path-component|경로 성분]]의 것이다. 사영 $\pi_1 : S \times \mathbb{R} \to S$는 [[product-topology|두 공간의 곱위상]]의 것이다.

**1.** 위상수학자의 사인곡선 항목의 (5)에 의해 $S$는 연결공간이고, [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 $\mathbb{R}$은 연결공간이다. [[product-of-connected-spaces|두 연결공간의 곱]]의 (1)에 의해 $S \times \mathbb{R}$은 연결공간이다.

**2.** 위상수학자의 사인곡선 항목의 (1)에 의해 $S = G \cup J$이고 $G \cap J = \emptyset$이므로, 곱위상 항목의 (1)의 (e), (a), (b)에 의해 $S \times \mathbb{R} = (G \times \mathbb{R}) \cup (J \times \mathbb{R})$이고 두 집합은 서로 만나지 않는다.

*두 집합은 경로연결이다.* 위상수학자의 사인곡선 항목의 (2), (3)에 의해 $G$와 $J$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이고, [[path-connected-space|경로연결 공간]]의 (1)의 둘째 문장에 의해 $S$의 경로연결 부분집합이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$은 경로연결이므로, [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (3)에 의해 $G \times \mathbb{R}$과 $J \times \mathbb{R}$은 $S \times \mathbb{R}$의 경로연결 부분집합이다.

*두 집합 사이에는 연속 경로가 없다.* $(p, s) \in J \times \mathbb{R}$에서 $(q, s') \in G \times \mathbb{R}$로 가는 연속 경로 $\gamma$가 있다고 해 보자. [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 $\pi_1$은 연속이므로 연속 경로 항목의 (4)에 의해 $\pi_1 \circ \gamma$는 $p \in J$에서 $q \in G$로 가는 $S$의 연속 경로이다. 이것은 [[sine-curve-is-not-path-connected|사인곡선은 경로연결이 아니다]]의 (1)에 어긋난다.

*경로 성분.* $E$가 $G \times \mathbb{R}$이나 $J \times \mathbb{R}$이고 $e \in E$이며 $Q$가 $e$를 포함하는 경로 성분이라 하자. $E$는 $e$를 갖는 경로연결 부분집합이므로 경로 성분 항목의 (5)에 의해 $E \subseteq Q$이다. $Q$의 점 $w$에는 $e$에서 $w$로 가는 연속 경로가 있고(경로 성분의 정의), 연속 경로 항목의 (2)에 의해 $w$에서 $e$로 가는 연속 경로도 있다. 그래서 앞 문단에 의해 $w$는 다른 쪽 집합에 들지 않고, $w \in E$이다. 따라서 $Q = E$이다. 두 집합은 공집합이 아니고($G$, $J$가 공집합이 아니다) 서로 다르며 $S \times \mathbb{R}$의 모든 점이 둘 가운데 하나에 드므로, 경로 성분 항목의 (3)에 의해 경로 성분 전체의 집합은 $\{G \times \mathbb{R}, J \times \mathbb{R}\}$이다.

1과 함께 보면, 연결 성분 전체의 집합은 $\{S \times \mathbb{R}\}$([[connected-component|연결 성분]]의 (7))이고 경로 성분은 둘이다.
:::

:::exercise[평면의 열린 연결집합에서 한 점 빼기]
$\mathbb{R} \times \mathbb{R}$에 보통 위상을 준다.

1. $U$가 $\mathbb{R} \times \mathbb{R}$의 열린 연결 부분집합이고 $p \in U$이면 $U - \{p\}$는 경로연결 부분집합임을 보여라.
2. $\mathbb{R}$에서는 1과 같은 것이 성립하지 않을 수 있음을 $U = \mathbb{R}$, $p = 0$으로 보여라.
:::

:::solution
연결 부분집합과 분리는 [[connected-space|연결공간]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 열린 공 $B(p, r)$는 최대 거리 $d_{\max}$([[metric-space-examples]]의 (5))의 것이고, 이 거리의 거리위상은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 보통 위상이다.

**1.** $p = (p_1, p_2)$라 하자.

*$U - \{p\}$는 열린집합이다.* [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (5)에 의해 $(\mathbb{R} \times \mathbb{R}) - \{p\}$는 그 항목의 네 집합 $H_1, \dots, H_4$의 합집합이다. [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 네 집합은 열린집합이므로 그 합집합도 열린집합이고, $U - \{p\} = U \cap ((\mathbb{R} \times \mathbb{R}) - \{p\})$는 두 열린집합의 교집합으로 열린집합이다.

*$p$ 둘레의 구멍 난 공은 경로연결이다.* $U$는 $p$의 근방이므로 [[neighborhood|근방]]의 (4)의 (b)에 의해 $B(p, r) \subseteq U$인 실수 $r > 0$이 있다. [[open-ball|열린 공]]의 (8)에 의해 $B(p, r) = I \times I'$이다. 여기서 $I = (p_1 - r, p_1 + r)$, $I' = (p_2 - r, p_2 + r)$이다. $D = B(p, r) - \{p\}$로 두면 $D = \bigcup \{B(p, r) \cap H_k : k = 1, 2, 3, 4\}$이고, 곱위상 항목의 (1)의 (a)에 의해
$$
\begin{aligned}
B(p, r) \cap H_1 &= (p_1, p_1 + r) \times I', \\
B(p, r) \cap H_2 &= I \times (p_2, p_2 + r), \\
B(p, r) \cap H_3 &= (p_1 - r, p_1) \times I', \\
B(p, r) \cap H_4 &= I \times (p_2 - r, p_2)
\end{aligned}
$$
이다. 네 집합은 열린구간의 곱이므로 두 경로연결 공간의 곱 항목의 (3)과 [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 경로연결이다. $s = \tfrac{r}{2}$로 두면 $0 < s < r$이고, 점 $(p_1 + s, p_2 + s)$는 첫째와 둘째 집합에, $(p_1 - s, p_2 + s)$는 둘째와 셋째 집합에, $(p_1 - s, p_2 - s)$는 셋째와 넷째 집합에 함께 든다. [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)를 세 번 쓰면 $D$는 경로연결이고, 경로연결 공간 항목의 (3)에 의해 연결 부분집합이다.

*$U - \{p\}$는 연결이다.* $U - \{p\}$가 연결 부분집합이 아니라고 해 보자. $(V, W)$를 부분공간 위상을 준 $U - \{p\}$의 분리라 하면, $V$와 $W$는 $U - \{p\}$에서 열려 있고 $U - \{p\}$는 $\mathbb{R} \times \mathbb{R}$의 열린집합이므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $V$와 $W$는 $\mathbb{R} \times \mathbb{R}$의 열린집합이다. $D \subseteq U - \{p\}$이고 $D$는 연결이므로, 연결공간 항목의 (3)과 (4)의 (ii)를 공간 $U - \{p\}$에 쓰면 $D \subseteq V$이거나 $D \subseteq W$이다. 이름을 바꾸어 $D \subseteq V$라 하자.

그러면 $V \cup \{p\} = V \cup B(p, r)$이다($B(p, r) = D \cup \{p\}$). [[topology-examples|위상의 예]]의 (4)에 의해 $B(p, r)$는 $d_{\max}$의 거리위상, 곧 보통 위상의 열린집합이므로 $V \cup \{p\}$는 열린집합이다. $p \notin W$이고 $V \cap W = \emptyset$이므로 $V \cup \{p\}$와 $W$는 서로 만나지 않고, 합집합은 $U$이며, 둘 다 공집합이 아니고 $U$에 포함되는 열린집합이므로 $U$에서 열려 있다. 그래서 $(V \cup \{p\}, W)$는 $U$의 분리가 되어 $U$가 연결이라는 데 어긋난다. 따라서 $U - \{p\}$는 연결 부분집합이다.

*경로연결.* $U - \{p\}$는 $\mathbb{R} \times \mathbb{R}$의 열린집합이면서 연결 부분집합이므로 [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (3)에 의해 경로연결 부분집합이다.

**2.** $\mathbb{R}$은 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 연결이고 열린집합이다. 그러나 [[connected-components-examples|연결 성분의 예]]의 (3)의 (iii)에 의해 $\mathbb{R} - \{0\}$의 연결 성분은 $\{x : x < 0\}$과 $\{x : 0 < x\}$ 둘이므로, [[connected-component|연결 성분]]의 (7)에 의해 $\mathbb{R} - \{0\}$은 연결이 아니고, 경로연결 공간 항목의 (3)의 대우에 의해 경로연결도 아니다. 1의 증명에서는 평면의 구멍 난 공 $D$가 연결이라는 것이 쓰였다. $\mathbb{R}$에서 같은 자리에 오는 집합 $(-r, 0) \cup (0, r)$은 $-\tfrac{r}{2}$와 $\tfrac{r}{2}$를 갖고 그 사이의 $0$을 갖지 않으므로 실수의 연결 부분집합 항목의 (1)에 의해 연결이 아니다.
:::

:::exercise[유리수 빗의 국소 연결]
$\mathbb{R} \times \mathbb{R}$(보통 위상)의 부분집합
$$
C = (\mathbb{R} \times \{1\}) \cup (\mathbb{Q} \times [0, 1])
$$
에 부분공간 위상을 준다.

1. $C$가 경로연결 공간임을 보여라.
2. $C$가 점 $(0, 0)$에서 국소 연결이 아님을 보이고, 따라서 국소 경로연결 공간이 아님을 보여라.
:::

:::solution
연결 부분집합은 [[connected-space|연결공간]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이며, 국소 연결과 국소 경로연결은 [[locally-connected-space|국소 연결 공간]]과 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이다.

**1.** [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$과 $[0, 1]$은 경로연결이고, 한 점 집합은 경로연결 공간 항목의 (4)의 (i)에 의해 경로연결이다. [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (3)에 의해 $L = \mathbb{R} \times \{1\}$과, 유리수 $q$마다 $\{q\} \times [0, 1]$은 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. 유리수 $q$마다 $C_q = L \cup (\{q\} \times [0, 1])$로 두면, $(q, 1)$이 두 집합에 함께 들므로 [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)에 의해 $C_q$는 경로연결이다. 식으로 정한 집합족 $\{C_q : q \in \mathbb{Q}\}$의 모든 원소는 점 $(0, 1)$을 가지므로, 같은 항목의 (1)에 의해 그 합집합은 경로연결이다. 그 합집합은 $L \cup (\mathbb{Q} \times [0, 1]) = C$이다($\mathbb{Q} \ne \emptyset$이므로 $L$이 빠지지 않는다). 경로연결 공간 항목의 (1)의 셋째 문장과 둘째 문장에 의해 $C$는 경로연결 공간이다.

**2.** $O = \mathbb{R} \times \{y \in \mathbb{R} : y < \tfrac{1}{2}\}$로 두면 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 곱위상 항목의 (4)에 의해 열린집합이고, $U = C \cap O$는 $(0, 0)$의 $C$에서의 근방이다. $U$의 점은 둘째 좌표가 $\tfrac{1}{2}$보다 작아 $L$에 들지 않으므로 $U \subseteq \mathbb{Q} \times [0, 1]$이다.

$V \subseteq U$이고 $C$의 연결 부분집합인 $(0, 0)$의 근방 $V$가 있다고 해 보자. [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)와 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 $\pi_1$을 $C$로 제한한 함수는 연속이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $\pi_1(V)$는 $\mathbb{R}$의 연결 부분집합이다. $V \subseteq \mathbb{Q} \times [0, 1]$이므로 $\pi_1(V) \subseteq \mathbb{Q}$이고, 연결공간 항목의 (3)에 의해 $\pi_1(V)$는 $\mathbb{Q}$의 연결 부분집합이다. [[totally-disconnected-space|완전 비연결 공간]]의 (5)와 (1)에 의해 $\pi_1(V)$는 많아야 한 점을 갖고, $0 \in \pi_1(V)$이므로 $\pi_1(V) = \{0\}$이다.

한편 $V$는 $C$에서 열려 있으므로 $V = O' \cap C$인 $\mathbb{R} \times \mathbb{R}$의 열린집합 $O'$이 있고, $(0, 0) \in O'$이므로 [[neighborhood|근방]]의 (4)의 (b)와 [[open-ball|열린 공]]의 (8)에 의해 최대 거리의 공 $B((0, 0), r) = (-r, r) \times (-r, r) \subseteq O'$인 실수 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $n^{-1} < r$인 자연수 $n$이 있고, [[order-properties-of-reals|실수의 순서의 성질]]의 (10)과 (6)의 (i)에 의해 $0 < n^{-1}$이다. [[rational-and-irrational-numbers|유리수와 무리수]]의 정의에 의해 $n^{-1} = 1/n$은 유리수이므로 $(n^{-1}, 0) \in \mathbb{Q} \times [0, 1] \subseteq C$이고, $(n^{-1}, 0) \in B((0, 0), r) \subseteq O'$이다. 그래서 $(n^{-1}, 0) \in V$이고 $n^{-1} \in \pi_1(V) = \{0\}$이 되어 $0 < n^{-1}$에 어긋난다. 따라서 그런 $V$는 없고, $C$는 $(0, 0)$에서 국소 연결이 아니다.

국소 경로연결 공간 항목의 (4)에 의해 $C$가 $(0, 0)$에서 국소 경로연결이라면 국소 연결이어야 하므로, $C$는 $(0, 0)$에서 국소 경로연결이 아니고 국소 경로연결 공간이 아니다. 1과 함께 보면 경로연결 공간이 국소 경로연결이 아닐 수 있다.
:::
