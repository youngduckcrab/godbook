---
title: 피복 공간 사이의 사상
title_en: Maps Between Covering Spaces
aliases: [X 위의 사상, X 위의 위상동형사상, X 위에서 위상동형, 피복 공간의 비교, 피복 공간과 켤레 부분군, map of covering spaces, isomorphism of covering spaces, equivalence of covering spaces]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 같은 공간 X 위의 두 피복 공간 사이에서 섬유를 지키는 연속함수를 X 위의 사상이라 한다. X 가 국소 경로연결이고 피복 공간이 경로연결이면, 그런 사상이 있는지는 기본군의 두 부분군의 포함으로 정해지고 그 사상도 피복 사상이다. 두 피복 공간이 X 위에서 위상동형인 것은 정확히 두 부분군이 켤레일 때이다.
requires: [inverse-function, function-composition, topological-space, neighborhood, topology-examples, product-topology, subspace-topology, composition-of-continuous-maps, homeomorphism, connected-space, continuous-image-of-connected, continuous-path, path-connected-space, continuous-image-of-path-connected, locally-path-connected-space, open-connected-sets-are-path-connected, divisibility, subgroup-examples, group-isomorphism, unit-circle-parametrization, circle-from-interval, fundamental-group, induced-homomorphism, covering-map, uniqueness-of-lifts, path-lifting, exponential-covering-of-circle, fundamental-group-of-circle, degree-of-circle-map, lifting-criterion, fundamental-group-acts-on-a-fiber, number-of-sheets]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Definition 7.1, p. 18; Theorem 7.8 과 Corollary 7.9 뒤의 문단, pp. 19–20; Covering spaces of the circle 문단, pp. 20–21"
    checked: original
    note: "출처 Definition 7.1 은 X 위의 피복 사상을 대상으로 하고 p₁ = p₂f 인 연속함수 f 를 사상으로 하는 범주를 둔다. 이 항목의 'X 위의 사상' 은 그 f 이고, 범주는 만들지 않는다. 출처는 Corollary 7.9 뒤에서 X 가 경로연결, 국소 경로연결, 반국소 단일연결일 때 연결인 두 피복 공간 사이의 사상 전체를 π₁(Y₂)\\N(π₁(Y₁), π₁(Y₂)) 로 적는다. (4)와 (7)은 그 집합이 비지 않을 조건과 위상동형사상이 있을 조건을 들어올림으로 직접 보인 것이고 반국소 단일연결을 가정하지 않는다. 원의 피복 공간을 다룬 문단은 nℤ\\ℝ → mℤ\\ℝ 가 있는 것이 m|n 과 같은 말이고 그때 사상이 m 개라고 적는다. 출처가 적는 사상의 식 ζz^(m/n) 은 q_n 에서 q_m 으로 가는 사상으로 옮기면 지수가 n/m 이어야 한다. 예시 '$q_n$에서 $q_m$으로 가는 사상' 이 앞의 반을 밑점을 정해 본 것이다. 예시 '실직선에서 $q_n$으로 가는 사상'은 그 문단의 목록에서 정의역이 n = 0 인 피복 공간일 때이고, 확인 질문 '$q_2$와 $q_3$ 사이에 $\\mathbb{T}$ 위의 사상이 있는가?'의 답은 m|n 이라는 조건의 한 경우이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 정의 map of covering projections 와 정리 Group theory via covering spaces, topology/cover-project.tex:622–686"
    checked: original
    note: "출처는 p₂ ∘ f = p₁ 인 연속함수 f 를 map of covering projections 라 하고, 서로 역인 두 사상이 있을 때 두 피복이 isomorphic 이라 한다. 이 항목의 'X 위의 사상' 과 'X 위에서 위상동형' 이다. 출처의 정의는 f ∘ g = id_{E₁}, g ∘ f = id_{E₂} 라고 적는데, f : E₁ → E₂ 이므로 두 항등함수의 자리가 바뀌어 있다. 분류 정리 뒤에서는 H₁ ⊆ H₂ 이면 H₂ 에 짝지어진 공간이 H₁ 에 짝지어진 공간으로 덮인다고 적는다. (4)와 (5)를 함께 쓴 것이다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 12, p. 9"
    checked: original
    note: "출처는 X 가 경로연결, 국소 경로연결, 반국소 단일연결일 때 경로연결인 피복 공간의 동형류가, 밑점을 지키는 동형으로는 π₁(X, x₀) 의 부분군과, 밑점을 무시하면 부분군의 켤레류와 짝지어진다고 증명 없이 적는다. (6)과 (7)은 그 가운데 부분군이 피복 공간을 하나로 정한다는 쪽이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상, 고르게 덮인 열린집합, 판의 족은 [[covering-map|피복 사상]]의 것이고, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]], 근방은 [[neighborhood]]의 것이다. 기본군은 [[fundamental-group]]의 것이고, 유도 준동형은 [[induced-homomorphism|연속사상이 유도하는 준동형]], 섬유의 점을 옮기는 $y \cdot a$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이다.

아래에서 $X$는 위상공간이고 $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$는 피복 사상이다.

**$X$ 위의 사상.** 연속함수 $h : Y_1 \to Y_2$로서 $p_2 \circ h = p_1$인 것을 ($p_1$에서 $p_2$로 가는) **$X$ 위의 사상**(map over $X$)이라 한다. $h$가 위상동형사상이기도 하면 **$X$ 위의 위상동형사상**이라 한다. $p_1$에서 $p_2$로 가는 $X$ 위의 위상동형사상이 있을 때 두 피복 사상 $p_1$, $p_2$가 **$X$ 위에서 위상동형**이라 한다.

다음이 성립한다.

1. (항등함수, 합성, 역함수) 항등함수 $i_{Y_1}$은 $p_1$에서 $p_1$로 가는 $X$ 위의 위상동형사상이다. $X$ 위의 사상의 합성은 $X$ 위의 사상이고, $X$ 위의 위상동형사상의 역함수는 $X$ 위의 위상동형사상이다. $Y_1$이 연결이고 $h, h'$이 $p_1$에서 $p_2$로 가는 $X$ 위의 사상이며 $Y_1$의 한 점에서 $h$와 $h'$의 값이 같으면 $h = h'$이다.
2. (국소 경로연결) $p : Y \to X$가 피복 사상이면, $X$가 국소 경로연결인 것은 정확히 $Y$가 국소 경로연결일 때이다.
3. (함께 고르게 덮인 열린집합)
   - (i) $p : Y \to X$가 피복 사상이고, $\mathcal{V}$가 $U$ 위의 판의 족이며, $U' \subseteq U$가 $X$의 열린집합이면 $\{V \cap p^{-1}(U') : V \in \mathcal{V}\}$는 $U'$ 위의 판의 족이다.
   - (ii) $X$가 국소 경로연결이고 $N$이 $x \in X$의 근방이면, $U \subseteq N$이고 경로연결이며 $p_1$에 대해서도 $p_2$에 대해서도 고르게 덮인 $x$의 근방 $U$가 있다.

(4)부터는 $X$가 국소 경로연결이라 하고, $x_0 \in X$, $y_1 \in Y_1$, $y_2 \in Y_2$는 $p_1(y_1) = p_2(y_2) = x_0$인 점이며, $y_1$에서의 $(p_1)_*$의 상과 $y_2$에서의 $(p_2)_*$의 상을
$$
\begin{aligned}
P_1 &= (p_1)_*(\pi_1(Y_1, y_1)), \\
P_2 &= (p_2)_*(\pi_1(Y_2, y_2))
\end{aligned}
$$
로 쓴다. 둘은 $\pi_1(X, x_0)$의 부분군이다.

4. (사상이 있을 조건) $Y_1$이 경로연결이라 하자. $h(y_1) = y_2$인 $X$ 위의 사상 $h : Y_1 \to Y_2$가 있는 것은 정확히 $P_1 \subseteq P_2$일 때이고, 있으면 하나뿐이다.
5. ($X$ 위의 사상은 피복 사상이다) $Y_1 \ne \emptyset$이고 $Y_2$가 경로연결이면, $p_1$에서 $p_2$로 가는 $X$ 위의 사상 $h : Y_1 \to Y_2$는 피복 사상이다.
6. (밑점을 지키는 위상동형) $Y_1$과 $Y_2$가 경로연결이라 하자. $h(y_1) = y_2$인 $X$ 위의 위상동형사상 $h : Y_1 \to Y_2$가 있는 것은 정확히 $P_1 = P_2$일 때이다.
7. (밑점을 정하지 않은 위상동형) $Y_1$과 $Y_2$가 경로연결이라 하자.
   - (i) $a \in \pi_1(X, x_0)$이면, $h(y_1) = y_2 \cdot a$인 $X$ 위의 위상동형사상 $h : Y_1 \to Y_2$가 있는 것은 정확히 $P_1 = a^{-1} P_2\, a$일 때이다. 여기서 $y_2 \cdot a$의 $\cdot$은 $p_2$에 대한 것이다.
   - (ii) $p_1$과 $p_2$가 $X$ 위에서 위상동형인 것은 정확히 $P_1 = a^{-1} P_2\, a$인 $a \in \pi_1(X, x_0)$이 있을 때이다.
:::

:::english
Covering maps, evenly covered open sets, families of sheets, homeomorphisms, path-connected and locally path-connected spaces, neighbourhoods, fundamental groups and induced homomorphisms are as in the corresponding entries, and $y \cdot a$ is as in the entry on how the fundamental group moves the points of a fibre.

Below, $X$ is a topological space and $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$ are covering maps.

**Maps over $X$.** A continuous map $h : Y_1 \to Y_2$ with $p_2 \circ h = p_1$ is called a **map over $X$** (from $p_1$ to $p_2$). If $h$ is also a homeomorphism it is called a homeomorphism over $X$. If there is a homeomorphism over $X$ from $p_1$ to $p_2$, the covering maps $p_1$, $p_2$ are said to be homeomorphic over $X$.

The following hold.

1. (Identity, composition, inverse) The identity map $i_{Y_1}$ is a homeomorphism over $X$ from $p_1$ to $p_1$. Compositions of maps over $X$ are maps over $X$, and the inverse of a homeomorphism over $X$ is a homeomorphism over $X$. If $Y_1$ is connected, $h$, $h'$ are maps over $X$ from $p_1$ to $p_2$, and $h$ and $h'$ agree at one point of $Y_1$, then $h = h'$.
2. (Local path-connectedness) If $p : Y \to X$ is a covering map, then $X$ is locally path-connected exactly when $Y$ is.
3. (Open sets evenly covered by both) (i) If $p : Y \to X$ is a covering map, $\mathcal{V}$ is a family of sheets over $U$ and $U' \subseteq U$ is an open set of $X$, then $\{V \cap p^{-1}(U') : V \in \mathcal{V}\}$ is a family of sheets over $U'$. (ii) If $X$ is locally path-connected and $N$ is a neighbourhood of $x \in X$, there is a path-connected neighbourhood $U \subseteq N$ of $x$ that is evenly covered both with respect to $p_1$ and with respect to $p_2$.

From (4) on, $X$ is locally path-connected, $x_0 \in X$, $y_1 \in Y_1$ and $y_2 \in Y_2$ satisfy $p_1(y_1) = p_2(y_2) = x_0$, and $P_1 = (p_1)_*(\pi_1(Y_1, y_1))$, $P_2 = (p_2)_*(\pi_1(Y_2, y_2))$. Both are subgroups of $\pi_1(X, x_0)$.

4. (Existence of maps) Let $Y_1$ be path-connected. There is a map $h : Y_1 \to Y_2$ over $X$ with $h(y_1) = y_2$ exactly when $P_1 \subseteq P_2$; if there is one, it is unique.
5. (Maps over $X$ are covering maps) If $Y_1 \ne \emptyset$ and $Y_2$ is path-connected, every map $h : Y_1 \to Y_2$ over $X$ from $p_1$ to $p_2$ is a covering map.
6. (Homeomorphisms preserving base points) Let $Y_1$ and $Y_2$ be path-connected. There is a homeomorphism $h : Y_1 \to Y_2$ over $X$ with $h(y_1) = y_2$ exactly when $P_1 = P_2$.
7. (Homeomorphisms without base points) Let $Y_1$ and $Y_2$ be path-connected. (i) If $a \in \pi_1(X, x_0)$, there is a homeomorphism $h : Y_1 \to Y_2$ over $X$ with $h(y_1) = y_2 \cdot a$ exactly when $P_1 = a^{-1} P_2\, a$. Here the dot in $y_2 \cdot a$ refers to $p_2$. (ii) $p_1$ and $p_2$ are homeomorphic over $X$ exactly when there is $a \in \pi_1(X, x_0)$ with $P_1 = a^{-1} P_2\, a$.
:::

## 직관

같은 아래층 $X$ 위에 놓인 두 건물을 견줍니다. $X$ 위의 사상은 한 건물의 점을 다른 건물의 점으로 옮기되 늘 바로 위아래의 같은 자리로만 옮기는 연속함수입니다. 이 조건은 매우 강해서, 연결된 건물에서는 한 점을 어디로 보낼지만 정하면 나머지가 모두 정해집니다. $h$가 $p_1$을 $p_2$를 통해 들어올린 것이기 때문입니다.

그래서 (4)는 들어올림 판정법을 $f = p_1$에 쓴 것입니다. $Y_1$에서 닫히는 닫힌 연속 경로가 $Y_2$에서도 닫혀야 $Y_1$에서 $Y_2$로 옮겨 갈 수 있습니다. 부분군이 작은 쪽이 위에 놓인 더 큰 공간이고, 사상은 작은 부분군 쪽에서 큰 부분군 쪽으로 갑니다. 두 부분군이 같으면 양쪽으로 갈 수 있고, 두 사상은 서로 역이 됩니다.

(7)에 켤레가 나오는 것은 밑점 때문입니다. $Y_2$의 부분군은 섬유의 어느 점에서 보느냐에 따라 켤레로 바뀝니다. 밑점을 어디로 보낼지 정하지 않으면 그 켤레들을 구별할 수 없습니다.

(5)에서 국소 경로연결은 $x$의 둘레에서 두 피복의 판을 함께 견줄 수 있게 합니다. 경로연결인 $U$ 위의 $Y_1$의 판은 연결이므로 $h$가 그것을 $Y_2$의 판 하나 안으로 통째로 옮깁니다.

## 증명

:::idea
$X$ 위의 사상 $h : Y_1 \to Y_2$는 $p_2$를 통한 $p_1$의 들어올림이다. 그래서 (1)의 마지막 문장은 들어올림의 유일성이고 (4)는 들어올림 판정법이다. (5)는 두 피복에 함께 고르게 덮인 경로연결 열린집합 위에서 판을 견준다. (6)은 (4)를 양쪽으로 써서 얻은 두 사상이 서로 역이라는 것이고, (7)은 $Y_2$의 밑점을 $y_2 \cdot a$로 바꾼 (6)이다.
:::

:::hint
(4)에서 $h$를 $p_2$를 통한 어떤 연속함수의 들어올림으로 볼 수 있는가? 그 함수의 정의역은 국소 경로연결인가?
:::

:::hint
(5)의 전사는 연속 경로로 보입니다. $Y_2$의 점 $y$까지 $Y_2$ 안에서 가는 연속 경로를 $X$로 내렸다가 $Y_1$로 들어올리십시오.
:::

:::hint
(6)에서 $h : Y_1 \to Y_2$와 $k : Y_2 \to Y_1$을 얻었으면 $k \circ h$와 항등함수를 (1)로 견주십시오.
:::

:::proof
아래에서 "피복 (1)"은 [[covering-map|피복 사상]]의 번호, "섬유 (4)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호이다.

**(1)의 증명.** $p_1 \circ i_{Y_1} = p_1$이다. $p_2 \circ h = p_1$이고 $p_3 \circ k = p_2$이면 $p_3 \circ (k \circ h) = p_1$이고 연속함수의 합성은 연속이다. $h$가 위상동형사상이고 $p_2 \circ h = p_1$이면 $h^{-1}$은 위상동형사상이고 $p_1 \circ h^{-1} = p_2 \circ h \circ h^{-1} = p_2$이다. 마지막으로 $h$, $h'$은 $p_2$를 통한 $p_1 : Y_1 \to X$의 들어올림이므로, $Y_1$이 연결이고 한 점에서 값이 같으면 [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 $h = h'$이다.

**(2)의 증명.** $X$가 국소 경로연결이라 하고, $y \in Y$와 $y$의 근방 $N$을 잡는다. $p(y)$를 원소로 갖는 고르게 덮인 열린집합 $U$와 $U$ 위의 판의 족이 있고, 그 가운데 $y \in V$인 판 $V$가 있다. $p|_V : V \to U$가 위상동형사상이고 $U$가 $X$의 열린집합이므로 $p(N \cap V)$는 $p(y)$의 근방이다. 따라서 $W \subseteq p(N \cap V)$이고 경로연결 부분집합인 $p(y)$의 근방 $W$가 있다. $(p|_V)^{-1}(W)$는 $V$의 열린집합이고 따라서 $Y$의 열린집합이며, $y$를 원소로 갖고 $N$에 포함된다. [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (3)을 위상동형사상 $(p|_V)^{-1} : U \to V$에 쓰면 이 집합은 경로연결이다. 곧 $Y$는 $y$에서 국소 경로연결이다.

거꾸로 $Y$가 국소 경로연결이라 하고, $x \in X$와 $x$의 근방 $N$을 잡는다. $x$를 원소로 갖는 고르게 덮인 열린집합 $U$와 $U$ 위의 판의 족이 있다. $p$는 전사이므로 $p(y) = x$인 $y$가 있고, $y \in V$인 판 $V$가 있다. $V \cap p^{-1}(N)$은 $y$의 근방이므로 그 안에 경로연결 부분집합인 $y$의 근방 $W$가 있다. $W \subseteq V$이고 $p|_V : V \to U$가 위상동형사상이므로 $p(W)$는 $U$의 열린집합이고 따라서 $X$의 열린집합이며, $x$를 원소로 갖고 $N$에 포함되며 경로연결이다. 곧 $X$는 $x$에서 국소 경로연결이다.

**(3)의 증명.** (i) $V \in \mathcal{V}$에 대하여 $V' = V \cap p^{-1}(U')$로 둔다. $p$가 연속이므로 $V'$은 $Y$의 열린집합이다. $V_1, V_2 \in \mathcal{V}$이고 $V_1' \ne V_2'$이면 $V_1 \ne V_2$이므로 $V_1 \cap V_2 = \emptyset$이고 $V_1' \cap V_2' = \emptyset$이다. $V'$ 전체의 합집합은 $p^{-1}(U) \cap p^{-1}(U') = p^{-1}(U')$이다. 위상동형사상 $p|_V : V \to U$는 $V'$을 $U'$으로 옮기므로, 이것을 $V'$으로 제한하고 공역을 $U'$으로 둔 함수도 위상동형사상이다.

(ii) $x$를 원소로 갖고 $p_1$에 대하여 고르게 덮인 열린집합 $U_1$과, $p_2$에 대하여 고르게 덮인 열린집합 $U_2$가 있다. $N \cap U_1 \cap U_2$는 $x$의 근방이므로, $X$가 국소 경로연결이라는 것에서 그 안에 경로연결인 $x$의 근방 $U$가 있다. $U \subseteq U_1$이고 $U \subseteq U_2$이므로 (i)에 의해 $U$는 $p_1$에 대해서도 $p_2$에 대해서도 고르게 덮여 있다.

**(4)의 증명.** (2)에 의해 $Y_1$은 국소 경로연결이고, 가정에 의해 경로연결이다. $h(y_1) = y_2$인 $X$ 위의 사상 $h$는 $h(y_1) = y_2$인, $p_2$를 통한 $p_1$의 들어올림과 같은 것이다. [[lifting-criterion|들어올림 판정법]]의 (1)을 피복 사상 $p_2 : Y_2 \to X$와 연속함수 $p_1 : Y_1 \to X$, 점 $y_1$, $y_2$에 쓰면, 그런 $h$가 있는 것은 정확히 $(p_1)_*(\pi_1(Y_1, y_1)) \subseteq (p_2)_*(\pi_1(Y_2, y_2))$일 때이고 있으면 하나뿐이다.

**(5)의 증명.** $h$는 연속이다.

*전사.* $Y_1$의 점 $v$를 하나 잡는다. $y \in Y_2$라 하자. $Y_2$가 경로연결이므로 $h(v)$에서 $y$로 가는 $Y_2$의 연속 경로 $\sigma$가 있다. $\alpha = p_2 \circ \sigma$는 $p_2(h(v)) = p_1(v)$에서 시작하는 $X$의 연속 경로이므로, $v$에서 시작하는 $p_1$을 통한 $\alpha$의 들어올림 $\tilde\alpha$가 있다. $h \circ \tilde\alpha$는 $h(v)$에서 시작하고 $p_2 \circ (h \circ \tilde\alpha) = p_1 \circ \tilde\alpha = \alpha$이므로 $p_2$를 통한 $\alpha$의 들어올림이다. $\sigma$도 $h(v)$에서 시작하는 $p_2$를 통한 $\alpha$의 들어올림이므로 [[path-lifting|경로 들어올림]]의 (1)에 의해 $h \circ \tilde\alpha = \sigma$이고, $h(\tilde\alpha(1)) = \sigma(1) = y$이다.

*고르게 덮인 열린집합.* $y \in Y_2$라 하고 $x = p_2(y)$라 하자. (3)의 (ii)에 의해 $x$의 근방 $U$로서 경로연결이고 $p_1$에 대한 판의 족 $\mathcal{V}_1$과 $p_2$에 대한 판의 족 $\mathcal{V}_2$를 갖는 것이 있다. 피복 (1)의 (i)에 의해 $y \in W$인 $W \in \mathcal{V}_2$가 정확히 하나 있다. $W$는 $Y_2$의 열린집합이다.
$$
\mathcal{W} = \{V \in \mathcal{V}_1 : h(V) \subseteq W\}
$$
가 $h$에 대한 $W$ 위의 판의 족임을 보인다. (a)와 (b)는 $\mathcal{W} \subseteq \mathcal{V}_1$이므로 성립한다.

(c) $V \in \mathcal{W}$이면 $V \subseteq h^{-1}(W)$이다. 거꾸로 $v \in h^{-1}(W)$라 하자. $p_1(v) = p_2(h(v)) \in U$이므로 $v \in V$인 $V \in \mathcal{V}_1$이 있다. $V$는 $U$와 위상동형이고 $U$는 경로연결이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (3)과 [[path-connected-space|경로연결 공간]]의 (3)에 의해 $V$는 $Y_1$의 연결 부분집합이다. [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $h(V)$는 $Y_2$의 연결 부분집합이고, $h(v) \in h(V)$이므로 공집합이 아니며, $p_2(h(V)) = p_1(V) \subseteq U$이므로 $h(V) \subseteq p_2^{-1}(U)$이다. 피복 (1)의 (iii)에 의해 $h(V) \subseteq W'$인 $W' \in \mathcal{V}_2$가 있다. $h(v) \in W \cap W'$이므로 $W' = W$이고, $V \in \mathcal{W}$이다. 따라서 $\bigcup \mathcal{W} = h^{-1}(W)$이다.

(d) $V \in \mathcal{W}$이고 $v \in V$이면 $h(v) \in W$이고 $p_2(h(v)) = p_1(v)$이므로 $h(v) = (p_2|_W)^{-1}(p_1(v))$이다. 곧 공역을 $W$로 둔 $h|_V$는 두 위상동형사상 $p_1|_V : V \to U$와 $(p_2|_W)^{-1} : U \to W$의 합성이고, 위상동형사상이다.

$y$는 $h$에 대하여 고르게 덮인 열린집합 $W$의 원소이고 $y$는 $Y_2$의 아무 점이었으므로 $h$는 피복 사상이다.

**(6)의 증명.** $h$가 $h(y_1) = y_2$인 $X$ 위의 위상동형사상이면 (1)에 의해 $h^{-1}$은 $h^{-1}(y_2) = y_1$인 $X$ 위의 사상이다. (4)를 $h$와 $h^{-1}$에 쓰면 $P_1 \subseteq P_2$이고 $P_2 \subseteq P_1$이다.

거꾸로 $P_1 = P_2$라 하자. (4)에 의해 $h(y_1) = y_2$인 $X$ 위의 사상 $h : Y_1 \to Y_2$와 $k(y_2) = y_1$인 $X$ 위의 사상 $k : Y_2 \to Y_1$이 있다. (1)에 의해 $k \circ h$와 $i_{Y_1}$은 $p_1$에서 $p_1$로 가는 $X$ 위의 사상이고 $y_1$에서의 값이 모두 $y_1$이다. $Y_1$은 경로연결이므로 연결이고, (1)에 의해 $k \circ h = i_{Y_1}$이다. 같은 까닭으로 $h \circ k = i_{Y_2}$이다. 위상동형사상의 (5)에 의해 $h$는 위상동형사상이다.

**(7)의 증명.** (i) $y_2' = y_2 \cdot a$는 $p_2$의 $x_0$ 위의 섬유의 점이다. 섬유 (4)에 의해 $y_2'$에서의 $(p_2)_*$의 상은 $a^{-1}P_2\,a$이다. $y_2$ 자리에 $y_2'$을 넣은 (6)이 (i)이다.

(ii) $P_1 = a^{-1}P_2\,a$인 $a$가 있으면 (i)에 의해 $X$ 위의 위상동형사상이 있다. 거꾸로 $h : Y_1 \to Y_2$가 $X$ 위의 위상동형사상이라 하자. $p_2(h(y_1)) = p_1(y_1) = x_0$이므로 $h(y_1)$은 $p_2$의 섬유의 점이다. $Y_2$가 경로연결이므로 섬유 (3)의 (ii)에 의해 $h(y_1) = y_2 \cdot a$인 $a \in \pi_1(X, x_0)$이 있고, (i)에 의해 $P_1 = a^{-1}P_2\,a$이다.
:::

## 예시와 반례

:::example[$q_n$에서 $q_m$으로 가는 사상]
$m$, $n$이 자연수라 하고 [[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)의 피복 사상 $q_n, q_m : \mathbb{T} \to \mathbb{T}$를 견줍니다. $\mathbb{T}$는 경로연결입니다. 또 [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)에 의해 $\mathbb{R}$이 국소 경로연결이므로, (2)를 $e : \mathbb{R} \to \mathbb{T}$에 쓰면 $\mathbb{T}$는 국소 경로연결입니다.

밑점을 모두 $1$로 두면 $P_1 = \{[\eta_{nk}] : k \in \mathbb{Z}\}$, $P_2 = \{[\eta_{mk}] : k \in \mathbb{Z}\}$입니다. $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$로 옮기면 $P_1 \subseteq P_2$는 $n\mathbb{Z} \subseteq m\mathbb{Z}$, 곧 $m$이 $n$을 나눈다는 것입니다. 그러므로 (4)에 의해 $1$을 $1$로 보내는, $q_n$에서 $q_m$으로 가는 $\mathbb{T}$ 위의 사상이 있는 것은 정확히 $m \mid n$일 때입니다. $n = mk$이면 $q_m \circ q_k = q_n$이므로 그 사상은 $q_k$입니다. (5)가 말하는 대로 $q_k$도 피복 사상입니다.
:::

:::example[실직선에서 $q_n$으로 가는 사상]
$n$이 자연수일 때 $t$에서의 값이 $e(t/n)$인 함수 $h : \mathbb{R} \to \mathbb{T}$를 봅시다. $h$는 연속이고 $q_n(h(t)) = e(t)$이므로 $e$에서 $q_n$으로 가는 $\mathbb{T}$ 위의 사상입니다. $0$에서의 $e_*$의 상은 항등원 하나로 이루어져 어느 $P_2$에나 포함되므로 (4)의 조건은 늘 성립합니다. 거꾸로 $q_n$에서 $e$로 가는 $\mathbb{T}$ 위의 사상은 없습니다. $n \ne 0$이면 [[lifting-criterion|들어올림 판정법]]의 (5)에 의해 $q_n$은 $e$를 통해 들어올려지지 않기 때문입니다.
:::

:::counterexample[한 조각만 덮는 $X$ 위의 사상]
$X = \{x\}$를 한 점 공간, $Y_1 = X$, $p_1 = i_X$라 하고, $D = \{1, 2\}$에 이산위상을 주어 $Y_2 = X \times D$에서 $X$로 가는 사영을 $p_2$라 합시다. $h(x) = (x, 1)$은 $X$ 위의 사상이지만 $(x, 2)$는 $h$의 값이 아니므로 $h$는 전사가 아니고 피복 사상이 아닙니다. (5)에서 $Y_2$가 경로연결이라는 가정을 뺄 수 없습니다. 이 예에서 $P_1$과 $P_2$는 모두 원소가 하나인 군 $\pi_1(X, x)$ 전체이므로 $P_1 = P_2$이지만 $Y_1$과 $Y_2$는 위상동형이 아닙니다. (6)에서도 이 가정이 필요합니다.
:::

## 확인 질문

:::check[$q_2$와 $q_3$ 사이에 $\mathbb{T}$ 위의 사상이 있는가?]
어느 쪽으로도 없습니다. $h$가 $q_2$에서 $q_3$으로 가는 $\mathbb{T}$ 위의 사상이라 하고 $y_2 = h(1)$로 둡시다. $q_3(y_2) = q_2(1) = 1$이므로 $y_2$는 $1$ 위의 섬유의 점입니다. $\pi_1(\mathbb{T}, 1)$은 아벨군이므로 $q_3$의 섬유의 어느 점에서 보아도 부분군은 $\{[\eta_{3k}] : k \in \mathbb{Z}\}$입니다. (4)에 의해 $2\mathbb{Z} \subseteq 3\mathbb{Z}$여야 하지만 $2 \notin 3\mathbb{Z}$입니다. 반대 방향은 $3 \notin 2\mathbb{Z}$이므로 없습니다.
:::

:::check[$P_1 \subseteq P_2$이고 두 피복의 장수가 같은 자연수 $n$이면 (4)의 $h$는 위상동형사상인가? $X$는 국소 경로연결이고 $X$, $Y_1$, $Y_2$는 경로연결이라 한다.]
그렇습니다. (5)에 의해 $h$는 피복 사상이고 특히 전사이므로, $h$를 $x_0$ 위의 섬유로 제한한 것은 $p_1$의 섬유에서 $p_2$의 섬유로 가는 전사입니다. $p_2$의 섬유의 점 $y = h(v)$이면 $p_1(v) = p_2(y) = x_0$이기 때문입니다. 원소의 개수가 같은 유한집합 사이의 전사이므로 단사이고, $y_2$ 위의 $h$의 섬유는 원소가 하나입니다. $Y_2$가 경로연결이므로 $h$의 장수는 $1$이고, [[number-of-sheets|피복 사상의 장수]]의 (3)의 (ii)에 의해 $h$는 위상동형사상입니다.
:::
