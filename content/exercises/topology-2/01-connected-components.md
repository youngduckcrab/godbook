---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis
    loc: "7.2.4절 연습문제 7.2.5 (p.272) — 문제 '열려 있고 닫혀 있는 집합으로 두 점을 가르는 공간'과 같은 발상(출처는 ℚ 의 서로 다른 두 점이 서로소이고 합집합이 ℚ 인 두 열린집합으로 갈린다는 것을 보이게 하고, 그런 공간을 totally separated 라 부른다. 이 문제의 2는 같은 방법으로 무리수 하나로 가른다)"
  - ref: lebl-basic-analysis
    loc: "7.4.3절 연습문제 7.4.2 b) (p.285) — 문제 '자연수의 역수와 0으로 된 집합의 성분'과 같은 대상(출처는 A ∪ {0}, A = {1/n : n ∈ ℕ} 이 콤팩트임을 정의로 직접 보이게 한다. 이 문제의 1은 콤팩트임을 하이네–보렐 정리 항목으로 인용한다)"
  - ref: fuglede-basic-topology
    loc: "Compactness and sequential compactness 절의 Compactness 소절, {1/n} ∪ {0} 이 콤팩트라는 예 (content/compactness.tex:26–28) — 문제 '자연수의 역수와 0으로 된 집합의 성분'과 같은 대상(출처는 콤팩트임을 덮개로 직접 보인다)"
added: 2026-11-28
---

:::exercise[다섯 점 위의 위상의 성분과 국소 연결]
$X = \{1, 2, 3, 4, 5\}$의 부분집합 $U$ 가운데 다음 두 조건을 모두 만족하는 것 전체의 집합족을 $\mathcal{T}$라 한다.

- $3 \in U$이면 $1 \in U$이고 $2 \in U$이다.
- $5 \in U$이면 $4 \in U$이다.

1. $\mathcal{T}$가 $X$ 위의 위상임을 보여라.
2. $(X, \mathcal{T})$의 연결 성분 전체의 집합을 구하라.
3. $1$과 $2$는 같은 연결 성분에 들지만 $\{1, 2\}$는 $X$의 연결 부분집합이 아님을 보여라.
4. $(X, \mathcal{T})$가 국소 연결 공간임을 보여라.
:::

:::solution
위상은 [[topological-space|위상공간]]의 것이고, 연결공간, 연결 부분집합, 분리는 [[connected-space|연결공간]]의 것이며, 부분공간 위상 $\mathcal{T}|_Y$는 [[subspace-topology|부분공간 위상]]의 것이다. 연결 성분은 [[connected-component|연결 성분]]의 것이고, 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이다. 아래에서 두 조건을 차례로 조건 (ㄱ), (ㄴ)이라 부른다.

**1.** $\emptyset$은 $3$도 $5$도 갖지 않으므로 두 조건을 만족하고, $X$는 $1, 2, 4$를 모두 가지므로 두 조건을 만족한다. 따라서 $\emptyset, X \in \mathcal{T}$이다.

$\mathcal{U} \subseteq \mathcal{T}$라 하자. $3 \in \bigcup \mathcal{U}$이면 $3 \in U$인 $U \in \mathcal{U}$가 있고, $U$가 (ㄱ)을 만족하므로 $1, 2 \in U \subseteq \bigcup \mathcal{U}$이다. $5 \in \bigcup \mathcal{U}$이면 같은 까닭으로 $4 \in \bigcup \mathcal{U}$이다. 따라서 $\bigcup \mathcal{U} \in \mathcal{T}$이다($\mathcal{U} = \emptyset$이면 $\bigcup \mathcal{U} = \emptyset \in \mathcal{T}$이다).

$U, V \in \mathcal{T}$이고 $3 \in U \cap V$이면 $U$와 $V$가 각각 (ㄱ)을 만족하므로 $1, 2$는 $U$와 $V$에 함께 속하고, $1, 2 \in U \cap V$이다. $5 \in U \cap V$이면 같은 까닭으로 $4 \in U \cap V$이다. 따라서 $U \cap V \in \mathcal{T}$이다. 위상공간 항목의 세 조건 (i)–(iii)이 모두 성립하므로 $\mathcal{T}$는 위상이다.

**2.** 답은 $\{A, B\}$이다. 여기서 $A = \{1, 2, 3\}$, $B = \{4, 5\}$이다.

*$A$와 $B$는 열린집합이다.* $A$는 $1, 2$를 가지므로 (ㄱ)을 만족하고 $5 \notin A$이므로 (ㄴ)을 만족한다. $B$는 $3 \notin B$이고 $4 \in B$이므로 두 조건을 만족한다.

*$A$는 연결이다.* $\{1\}$, $\{2\}$, $\{1, 2\}$는 $3$과 $5$를 갖지 않으므로 $\mathcal{T}$의 원소이다. $U \in \mathcal{T}$라 하자. $3 \in U$이면 (ㄱ)에 의해 $U \cap A = A$이고, $3 \notin U$이면 $U \cap A$는 $\{1, 2\}$의 부분집합이므로 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$ 가운데 하나이다. 이 다섯 집합은 모두 $\mathcal{T}$의 원소이면서 $A$의 부분집합이므로 자기 자신과 $A$의 교집합으로 나타난다. 따라서
$$
\mathcal{T}|_A = \{\emptyset, \{1\}, \{2\}, \{1, 2\}, A\}
$$
이다. $A$의 공집합이 아니고 $A$와 다른 부분집합 $W$ 가운데 $W$와 $A - W$가 모두 $\mathcal{T}|_A$에 드는 것이 있는지 보자. $\mathcal{T}|_A$의 원소 가운데 그런 $W$의 후보는 $\{1\}$, $\{2\}$, $\{1, 2\}$이고, 그 여집합 $\{2, 3\}$, $\{1, 3\}$, $\{3\}$은 $\mathcal{T}|_A$의 원소가 아니다. 그래서 $(A, \mathcal{T}|_A)$에서 열린집합이면서 닫힌집합인 것은 $\emptyset$과 $A$뿐이고, 연결공간 항목의 (1)에 의해 $A$는 연결이다.

*$B$는 연결이다.* $U \in \mathcal{T}$이면, $5 \in U$일 때 (ㄴ)에 의해 $U \cap B = B$이고, $5 \notin U$일 때 $U \cap B$는 $\emptyset$이거나 $\{4\}$이다. $\{4\} \in \mathcal{T}$이므로 $\mathcal{T}|_B = \{\emptyset, \{4\}, B\}$이다. 공집합이 아니고 $B$와 다른 원소는 $\{4\}$뿐이고, 그 여집합 $\{5\}$는 $\mathcal{T}|_B$의 원소가 아니다. 연결공간 항목의 (1)에 의해 $B$는 연결이다.

$A$와 $B$는 공집합이 아니고 서로소이며 $A \cup B = X$이다. [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (3)을 집합족 $\{A, B\}$에 쓰면 $X$의 연결 성분 전체의 집합은 $\{A, B\}$이다.

**3.** 2에 의해 $1$과 $2$는 둘 다 연결 성분 $A$에 든다. 한편 $\{1\}$, $\{2\} \in \mathcal{T}$이므로 $\mathcal{T}|_{\{1, 2\}}$는 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$를 모두 원소로 갖고, 이것은 $\{1, 2\}$ 위의 이산위상이다. 서로 다른 두 점을 가진 집합에 이산위상을 주면 연결공간이 아니므로(연결공간 항목의 (5)의 (iii)) $\{1, 2\}$는 $X$의 연결 부분집합이 아니다. 성분 $A$ 안에서 $1$과 $2$를 함께 품는 연결 부분집합은 $3$까지 품는 $A$이다.

**4.** 점마다 다음 집합을 둔다.
$$
\begin{gathered}
V_1 = \{1\}, \quad V_2 = \{2\}, \quad V_3 = A, \\
V_4 = \{4\}, \quad V_5 = B.
\end{gathered}
$$
다섯 집합은 모두 $\mathcal{T}$의 원소이고 $x \in V_x$이다. $V_1$, $V_2$, $V_4$는 한 점 집합이므로 연결공간 항목의 (5)의 (i)에 의해, $V_3$과 $V_5$는 2에 의해 $X$의 연결 부분집합이다.

$x \in X$이고 $U$가 $x$의 근방이라 하자. $V_x \subseteq U$임을 보인다. $x$가 $1$, $2$, $4$ 가운데 하나이면 $V_x = \{x\} \subseteq U$이다. $x = 3$이면 $U$가 (ㄱ)을 만족하므로 $A \subseteq U$이고, $x = 5$이면 (ㄴ)에 의해 $B \subseteq U$이다. 따라서 $V_x$는 $V_x \subseteq U$인 $x$의 근방이면서 연결 부분집합이고, $X$는 모든 점에서 국소 연결이다.
:::

:::exercise[부분집합에 통째로 든 성분]
$(X, \mathcal{T})$가 위상공간이고 $Y \subseteq X$에 부분공간 위상을 준다.

1. $C$가 $X$의 연결 성분이고 $C \subseteq Y$이면 $C$는 $Y$의 연결 성분임을 보여라.
2. $Y$의 연결 성분이 $X$의 연결 성분이 아닐 수 있음을 $X = \mathbb{R}$(보통 위상)과 $Y = \mathbb{R} - \{0\}$으로 보여라.
3. $Y$가 $X$의 열린집합이면서 닫힌집합이면, $Y$의 연결 성분 전체의 집합은 $X$의 연결 성분 가운데 $Y$에 포함되는 것 전체의 집합과 같음을 보여라.
:::

:::solution
연결 성분은 [[connected-component|연결 성분]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이다.

**1.** 연결 성분 항목의 (4)에 의해 $C \ne \emptyset$이므로 $y \in C$인 점 $y$가 있다. $C \subseteq Y$이므로 $y \in Y$이다. $D$를 $Y$에서 $y$를 포함하는 연결 성분이라 하자.

연결 성분 항목의 (8)에 의해 $D$는 $X$에서 $y$를 포함하는 연결 성분에 포함된다. 같은 항목의 (4)에 의해 $y$를 원소로 갖는 $X$의 연결 성분은 $y$를 포함하는 연결 성분 하나뿐이고 $C$가 $y$를 가지므로, 그것은 $C$이다. 따라서 $D \subseteq C$이다.

거꾸로 $C$는 연결 성분 항목의 (1)에 의해 $X$의 연결 부분집합이고 $C \subseteq Y$이므로, 연결공간 항목의 (3)에 의해 위상공간 $Y$의 연결 부분집합이다. $y \in C$이므로 연결 성분 항목의 (1)을 공간 $Y$에 쓰면 $C \subseteq D$이다. 따라서 $C = D$이고, $C$는 $Y$의 연결 성분이다.

**2.** [[connected-components-examples|연결 성분의 예]]의 (3)의 (iii)에 의해 $Y = \mathbb{R} - \{0\}$의 연결 성분은 $\{x \in \mathbb{R} : x < 0\}$과 $\{x \in \mathbb{R} : 0 < x\}$이다. 한편 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 $\mathbb{R}$은 연결공간이고 공집합이 아니므로, 연결 성분 항목의 (7)에 의해 $\mathbb{R}$의 연결 성분은 $\mathbb{R}$ 하나뿐이다. $0 \notin \{x : x < 0\}$이므로 $\{x : x < 0\} \ne \mathbb{R}$이고, 이 집합은 $Y$의 연결 성분이지만 $X$의 연결 성분이 아니다.

**3.** $\mathcal{C}_Y$를 $Y$의 연결 성분 전체의 집합, $\mathcal{D}$를 $X$의 연결 성분 가운데 $Y$에 포함되는 것 전체의 집합이라 하자. 1에 의해 $\mathcal{D} \subseteq \mathcal{C}_Y$이다.

$E \in \mathcal{C}_Y$라 하자. 연결 성분 항목의 (4)를 공간 $Y$에 쓰면 $E \ne \emptyset$이므로 $y \in E$인 점 $y$가 있고, 같은 (4)에 의해 $E$는 $Y$에서 $y$를 포함하는 연결 성분이다. $C$를 $X$에서 $y$를 포함하는 연결 성분이라 하면, $Y$는 열린집합이면서 닫힌집합이고 $y \in Y$이므로 [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (1)에 의해 $C \subseteq Y$이고, $C \in \mathcal{D}$이다. 1에 의해 $C$는 $Y$의 연결 성분이고 $y$를 가지므로, 연결 성분 항목의 (4)를 공간 $Y$에 쓰면 $C = E$이다. 따라서 $E \in \mathcal{D}$이고 $\mathcal{C}_Y \subseteq \mathcal{D}$이다.
:::

:::exercise[두 국소 연결 공간의 곱]
$(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이고 $X_1 \times X_2$에 곱위상을 준다.

1. $X_1$과 $X_2$가 국소 연결이면 $X_1 \times X_2$도 국소 연결임을 보여라.
2. $X_1 \ne \emptyset$, $X_2 \ne \emptyset$이고 $X_1 \times X_2$가 국소 연결이면 $X_1$과 $X_2$도 국소 연결임을 보여라.
:::

:::solution
국소 연결과 근방은 [[locally-connected-space|국소 연결 공간]]과 [[neighborhood|근방]]의 것이고, 곱위상과 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이며, 연결 부분집합은 [[connected-space|연결공간]]의 것이다.

**1.** $(x_1, x_2) \in X_1 \times X_2$이고 $W$가 $(x_1, x_2)$의 근방이라 하자. 곱위상 항목의 (3)의 (b)에 의해 $x_1 \in U_1$, $x_2 \in U_2$, $U_1 \times U_2 \subseteq W$인 $U_1 \in \mathcal{T}_1$, $U_2 \in \mathcal{T}_2$가 있다. $U_1$은 $x_1$의 근방이고 $X_1$은 $x_1$에서 국소 연결이므로, $V_1 \subseteq U_1$이고 $X_1$의 연결 부분집합인 $x_1$의 근방 $V_1$이 있다. 같은 까닭으로 $V_2 \subseteq U_2$이고 $X_2$의 연결 부분집합인 $x_2$의 근방 $V_2$가 있다.

곱위상 항목의 (4)에 의해 $V_1 \times V_2$는 열린집합이고 $(x_1, x_2)$를 가지므로 $(x_1, x_2)$의 근방이다. 곱위상 항목의 (1)의 (c)에 의해 $V_1 \times V_2 \subseteq U_1 \times U_2 \subseteq W$이다. [[product-of-connected-spaces|두 연결공간의 곱]]의 (3)에 의해 $V_1 \times V_2$는 $X_1 \times X_2$의 연결 부분집합이다. 따라서 $X_1 \times X_2$는 $(x_1, x_2)$에서 국소 연결이다.

**2.** $X_1$에 대해 보인다. $x_1 \in X_1$이고 $U_1$이 $x_1$의 근방이라 하자. $X_2 \ne \emptyset$이므로 점 $x_2 \in X_2$가 있다. 곱위상 항목의 (4)에 의해 $U_1 \times X_2$는 $(x_1, x_2)$의 근방이고, $X_1 \times X_2$가 $(x_1, x_2)$에서 국소 연결이므로 $V \subseteq U_1 \times X_2$이고 연결 부분집합인 $(x_1, x_2)$의 근방 $V$가 있다.

[[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 $\pi_1$은 연속이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $\pi_1(V)$는 $X_1$의 연결 부분집합이다. 곱으로 가는 함수 항목의 (1)의 (ii)에 의해 $\pi_1$은 열린 사상이므로 $\pi_1(V)$는 열린집합이다. $(x_1, x_2) \in V$이므로 $x_1 \in \pi_1(V)$이고, $V \subseteq U_1 \times X_2$이므로 $V$의 점의 첫째 성분은 $U_1$에 들어 $\pi_1(V) \subseteq U_1$이다. 따라서 $\pi_1(V)$는 $U_1$에 포함되는 연결인 $x_1$의 근방이고, $X_1$은 $x_1$에서 국소 연결이다. $X_2$는 $X_1 \ne \emptyset$을 써서 같은 방법으로 보인다($\pi_2$와 $X_1 \times U_2$를 쓴다).
:::

:::exercise[열려 있고 닫혀 있는 집합으로 두 점을 가르는 공간]
위상공간 $(X, \mathcal{T})$가 다음 조건을 만족한다고 하자.

- $x$, $y$가 $X$의 서로 다른 점이면 $x \in U$이고 $y \notin U$인 $X$의 부분집합 $U$로서 열린집합이면서 닫힌집합인 것이 있다.

1. $X$가 완전 비연결임을 보여라.
2. $\mathbb{R} \times \mathbb{R}$(보통 위상)의 부분집합 $D = \{(q, q^2) : q \in \mathbb{Q}\}$가 위 조건을 만족함을 보이고, $D$가 완전 비연결임을 보여라.
:::

:::solution
연결 성분은 [[connected-component|연결 성분]]의 것이고, 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이다.

**1.** $x \in X$이고 $C$가 $x$를 포함하는 연결 성분이라 하자. $C$의 점 $y$가 $x$와 다르다고 해 보자. 가정에 의해 $x \in U$, $y \notin U$이고 열린집합이면서 닫힌집합인 $U$가 있다. [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (1)에 의해 $C \subseteq U$이므로 $y \in U$가 되어 어긋난다. 따라서 $C$의 점은 모두 $x$이고, 연결 성분 항목의 (1)에 의해 $x \in C$이므로 $C = \{x\}$이다. 모든 점에서 그러므로 $X$는 완전 비연결이다.

**2.** $D$에는 부분공간 위상을 준다. $D$의 서로 다른 두 점을 $(a, a^2)$, $(b, b^2)$($a$, $b \in \mathbb{Q}$)라 하면 $a = b$일 때 두 점이 같으므로 $a \ne b$이다. [[real-order-axioms|실수의 순서 공리]]의 (W1)에 의해 $a < b$이거나 $b < a$이다. 작은 쪽을 $c$, 큰 쪽을 $e$라 하면 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (6)의 (i)에 의해 $c < z < e$인 무리수 $z$가 있다.

$L = \{t \in \mathbb{R} : t < z\}$, $R = \{t \in \mathbb{R} : z < t\}$로 두면 같은 항목의 (1)에 의해 둘 다 $\mathbb{R}$의 열린집합이다. [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 사영 $\pi_1 : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$는 연속이므로 $\pi_1^{-1}(L)$과 $\pi_1^{-1}(R)$은 $\mathbb{R} \times \mathbb{R}$의 열린집합이고, $U_L = D \cap \pi_1^{-1}(L)$과 $U_R = D \cap \pi_1^{-1}(R)$는 $D$에서 열려 있다. $D$의 점 $(q, q^2)$에서 $q$는 유리수이고 $z$는 무리수이므로 $q \ne z$이고, (W1)에 의해 $q < z$와 $z < q$ 가운데 정확히 하나가 성립한다. 따라서 $U_L \cap U_R = \emptyset$, $U_L \cup U_R = D$이고 $D - U_L = U_R$는 $D$에서 열려 있으므로 $U_L$은 $D$에서 열린집합이면서 닫힌집합이다. $U_R$도 같다.

$a < b$이면 $(a, a^2) \in U_L$이고 $(b, b^2) \notin U_L$이며, $b < a$이면 $(a, a^2) \in U_R$이고 $(b, b^2) \notin U_R$이다. 어느 쪽이든 조건이 요구하는 집합이 있다. 1에 의해 $D$는 완전 비연결이다.
:::

:::exercise[콤팩트이고 국소 연결인 공간의 성분의 개수]
$(X, \mathcal{T})$가 콤팩트 공간이고 국소 연결이면 $X$의 연결 성분 전체의 집합이 유한집합임을 보여라.
:::

:::solution
콤팩트, 열린 덮개, 유한 부분덮개는 [[compact-space|콤팩트 공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이며, 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이다.

$\mathcal{C}$를 $X$의 연결 성분 전체의 집합이라 하자. 국소 연결 공간 항목의 (1)에 의해 $\mathcal{C}$의 원소는 모두 열린집합이고, 연결 성분 항목의 (4)에 의해 $X$의 모든 점은 어떤 연결 성분에 속하므로 $\bigcup \mathcal{C} = X$이다. 곧 $\mathcal{C}$는 $X$의 열린 덮개이다. $X$가 콤팩트이므로 유한 부분덮개 $\mathcal{V} \subseteq \mathcal{C}$가 있다.

$\mathcal{C} \subseteq \mathcal{V}$임을 보인다. $C \in \mathcal{C}$이면 연결 성분 항목의 (4)에 의해 $C \ne \emptyset$이므로 $x \in C$인 점 $x$가 있다. $\bigcup \mathcal{V} = X$이므로 $x \in D$인 $D \in \mathcal{V}$가 있다. $C$와 $D$는 둘 다 연결 성분이고 $x$를 함께 가지므로, (4)의 "서로 다른 두 연결 성분은 만나지 않는다"에 의해 $C = D \in \mathcal{V}$이다.

따라서 $\mathcal{C} = \mathcal{V}$이고 $\mathcal{V}$는 유한집합이다. ($X = \emptyset$이면 $\mathcal{C} = \emptyset$이고, 이것은 [[finite-set|유한집합]]의 (F2)에 의해 원소를 $0$개 갖는 유한집합이다. 위의 논법도 이 경우를 포함한다.)
:::

:::exercise[연결공간의 열린 덮개를 따라 잇는 사슬]
$(X, \mathcal{T})$가 위상공간이고 $\mathcal{U}$가 $X$의 열린 덮개라 하자. 이 문제에서 $X$의 점 $x$, $y$에 대하여 **$x$에서 $y$로 가는 $\mathcal{U}$의 사슬**이란 자연수 $m$과 함수 $u : \{1, \dots, m\} \to \mathcal{U}$의 짝으로서 다음을 만족하는 것이다. $x \in u(1)$, $y \in u(m)$이고, $1 \le k < m$인 정수 $k$마다 $u(k) \cap u(k + 1) \ne \emptyset$이다.

1. $X$가 연결공간이면 $X$의 모든 점 $x$, $y$에 대하여 $x$에서 $y$로 가는 $\mathcal{U}$의 사슬이 있음을 보여라.
2. $X = \mathbb{R} - \{0\}$이고 $\mathcal{U} = \{N, P\}$($N = \{x \in \mathbb{R} : x < 0\}$, $P = \{x \in \mathbb{R} : 0 < x\}$)이면 $-1$에서 $1$로 가는 $\mathcal{U}$의 사슬이 없음을 보여라.
:::

:::solution
연결공간은 [[connected-space|연결공간]]의 것이고, 열린 덮개는 [[compact-space|콤팩트 공간]]의 것이며, 열린집합의 국소 판정은 [[topological-space|위상공간]]의 (3)이다. $\{1, \dots, m\}$은 [[finite-set|유한집합]]의 것이다.

**1.** $x \in X$를 고정하고
$$
\begin{aligned} & W = \{y \in X : x \text{에서 } y \text{로 가는} \\ & \quad \mathcal{U} \text{의 사슬이 있다}\} \end{aligned}
$$
로 둔다. 조건으로 정한 $X$의 부분집합이다.

*$x \in W$이다.* $\bigcup \mathcal{U} = X$이므로 $x \in U_0$인 $U_0 \in \mathcal{U}$가 있다. $m = 1$이고 $u(1) = U_0$인 함수 $u$는 $x \in u(1)$, $x \in u(m)$을 만족하고, $1 \le k < 1$인 정수 $k$가 없으므로 셋째 조건은 따질 것이 없다. 그래서 $x \in W$이다.

*$W$는 열린집합이다.* $y \in W$이고 $(m, u)$가 $x$에서 $y$로 가는 사슬이라 하자. $z \in u(m)$이면 같은 $(m, u)$가 $x$에서 $z$로 가는 사슬이므로 $z \in W$이다. 곧 $u(m)$은 $y$를 갖고 $W$에 포함되는 열린집합이다. 위상공간 항목의 (3)의 (b)에 의해 $W$는 열린집합이다.

*$X - W$는 열린집합이다.* $y \in X - W$라 하자. $y \in U$인 $U \in \mathcal{U}$가 있다. $U \cap W$에 점 $z$가 있다고 해 보자. $x$에서 $z$로 가는 사슬 $(m, u)$가 있다. $\{1, \dots, m + 1\}$ 위의 함수 $v$를, $k \le m$이면 $v(k) = u(k)$, $v(m + 1) = U$로 정한다([[finite-set|유한집합]]의 (F1)에 의해 $\{1, \dots, m + 1\} = \{1, \dots, m\} \cup \{m + 1\}$이고 $m + 1 \notin \{1, \dots, m\}$이므로 두 식이 겹치지 않는다). $m \ge 1$이므로 $v(1) = u(1) \ni x$이고, $v(m + 1) = U \ni y$이다. $1 \le k < m$이면 $v(k) \cap v(k + 1) = u(k) \cap u(k + 1) \ne \emptyset$이고, $k = m$이면 $v(m) \cap v(m + 1) = u(m) \cap U$가 $z$를 갖는다. 그래서 $(m + 1, v)$는 $x$에서 $y$로 가는 사슬이고 $y \in W$가 되어 어긋난다. 따라서 $U \subseteq X - W$이고, 위상공간 항목의 (3)의 (b)에 의해 $X - W$는 열린집합이다.

[[closed-set|닫힌집합]]의 정의에 의해 $W$는 열린집합이면서 닫힌집합이고 $W \ne \emptyset$이다. $X$가 연결공간이므로 연결공간 항목의 (1)에 의해 $W = X$이다. 곧 모든 $y \in X$에 대하여 $x$에서 $y$로 가는 사슬이 있다.

**2.** $N$과 $P$는 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)에 의해 $\mathbb{R}$의 열린집합이고 $X$에 포함되므로 $X$에서 열려 있으며, $x \in X$이면 $x \ne 0$이므로 [[real-order-axioms|실수의 순서 공리]]의 (W1)에 의해 $x < 0$이거나 $0 < x$이고, 따라서 $N \cup P = X$이다. 곧 $\mathcal{U}$는 $X$의 열린 덮개이다. (W1)에 의해 $x < 0$과 $0 < x$는 함께 성립하지 않으므로 $N \cap P = \emptyset$이다.

$-1$에서 $1$로 가는 사슬 $(m, u)$가 있다고 해 보자. $1 \le k \le m$인 정수 $k$에 대한 명제 "$u(k) = N$"을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $-1 \in u(1)$이고 $-1 \notin P$이므로 $u(1) = N$이다. $1 \le k < m$이고 $u(k) = N$이면 $u(k) \cap u(k + 1) = N \cap u(k + 1) \ne \emptyset$인데 $N \cap P = \emptyset$이므로 $u(k + 1) = N$이다. 따라서 $u(m) = N$이고, $1 \in u(m)$이어야 하므로 $1 \in N$, 곧 $1 < 0$이 되어 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii)의 $0 < 1$과 (W1)에 어긋난다. 그래서 사슬이 없다. 1에 의해 이것은 $\mathbb{R} - \{0\}$이 연결공간이 아니라는 것을 다시 보여 준다.
:::

:::exercise[자연수의 역수와 0으로 된 집합의 성분]
$K = \{0\} \cup \{n^{-1} : n \in \mathbb{N}\}$에 $\mathbb{R}$(보통 위상)의 부분공간 위상을 준다.

1. $K$가 콤팩트 공간이고 완전 비연결임을 보여라.
2. $\{0\}$은 $K$의 열린집합이 아님을 보여라.
3. $K$의 연결 성분 전체의 집합은 유한집합이 아니고, $K$는 점 $0$에서 국소 연결이 아님을 보여라. 따라서 문제 5에서 국소 연결이라는 가정을 뺄 수 없다.
:::

:::solution
완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이며, 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이다.

**1.** [[heine-borel-on-reals|실수에서의 하이네–보렐 정리]]의 (3)의 (i)에 의해 $K$는 $\mathbb{R}$의 콤팩트 부분집합, 곧 부분공간 위상을 준 $K$는 콤팩트 공간이다. $0 = 0/1$이고 자연수 $n$에 대하여 $n^{-1} = 1/n$이며 $n \ne 0$이므로 [[rational-and-irrational-numbers|유리수와 무리수]]의 정의에 의해 $K \subseteq \mathbb{Q}$이다. 완전 비연결 공간 항목의 (5)에 의해 $\mathbb{Q}$는 완전 비연결이고, 같은 항목의 (4)에 의해 그 부분집합 $K$도 완전 비연결이다($\mathbb{Q}$의 부분공간 위상을 $K$에 준 것은 [[subspace-topology|부분공간 위상]]의 (4)에 의해 $\mathbb{R}$의 부분공간 위상을 준 것과 같다).

**2.** $0 \in W$이고 $W$가 $K$에서 열려 있다고 하자. $W = O \cap K$인 $\mathbb{R}$의 열린집합 $O$가 있고, $0 \in O$이므로 [[neighborhood|근방]]의 (4)의 (b)와 [[open-ball|열린 공]]의 (5)에 의해 $(-r, r) \subseteq O$인 실수 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $n^{-1} < r$인 자연수 $n$이 있다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 자연수 $n$은 양수이고, 같은 항목의 (6)의 (i)에 의해 $0 < n^{-1}$이며, (3)의 (ii)에 의해 $-r < 0$이다. 따라서 $-r < n^{-1} < r$이므로 $n^{-1} \in O \cap K = W$이고 $n^{-1} \ne 0$이므로 $W \ne \{0\}$이다. 따라서 $\{0\}$은 $K$에서 열려 있지 않다.

**3.** $K$의 연결 성분 전체의 집합이 유한집합이라면 [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (4)에 의해 연결 성분은 모두 $K$의 열린집합이다. 1에 의해 $0$을 포함하는 연결 성분은 $\{0\}$이므로 $\{0\}$이 열린집합이 되어 2에 어긋난다. 따라서 연결 성분 전체의 집합은 유한집합이 아니다.

$K$는 완전 비연결이고 2에 의해 $\{0\}$은 $K$의 열린집합이 아니므로, 국소 연결 공간 항목의 (5)에 의해 $K$는 점 $0$에서 국소 연결이 아니다. 1에 의해 $K$는 콤팩트이므로, 콤팩트 공간의 성분이 유한 개라는 결론에는 국소 연결이라는 가정이 필요하다.
:::
