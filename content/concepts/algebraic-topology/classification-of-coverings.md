---
title: 피복의 분류
title_en: Classification of Coverings
aliases: [피복 공간의 분류, 피복 공간의 분류 정리, classification of covering spaces, classification of covering maps]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 경로연결이고 국소 경로연결이며 반국소 단일연결인 공간에서는 기본군의 부분군마다 밑점을 정한 경로연결 피복이 정확히 하나씩 있다. 밑점을 정하지 않으면 켤레인 부분군들이 같은 피복을 준다. 부분군의 포함은 피복 공간 사이의 사상으로, 부분군의 지표는 피복의 장수로 나타난다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, group, subgroup, power-in-a-group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, left-coset, lagrange-theorem, group-action-examples, orbit-of-an-action, image-of-finite-set, finite-preimages-lemma, topological-space, homeomorphism, path-connected-space, locally-path-connected-space, open-connected-sets-are-path-connected, continuous-path, fundamental-group, induced-homomorphism, simply-connected-space, fundamental-group-of-circle, covering-map, path-lifting, lifting-correspondence, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, orbit-space-examples, semilocally-simply-connected-space, covering-with-given-subgroup, universal-covering, hawaiian-earring]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "6절 Definition 6.7, p. 17; Proposition 6.8 과 Remark 6.10, p. 18; 7절 Theorem 7.8, p. 19; Corollary 7.9 와 그 뒤 문단, Corollary 7.10 과 그 뒤 문단, p. 20; Covering spaces of the circle 문단, pp. 20–21; Example 7.7, p. 19"
    checked: original
    note: "출처는 분류를 범주의 말로 진술한다. Theorem 7.8 은 피복 공간의 범주와 기본 준군에서 집합의 범주로 가는 함자의 범주 사이의 두 함자가 'category isomorphisms' 라는 것이고, Corollary 7.9 는 오른쪽 π₁(X, x₀)-집합의 범주와의 동치이며, 경로연결인 피복만 모으면 부분군 H 의 잉여류 H\\G 를 대상으로 하는 orbit category 와의 동치(Corollary 7.10)가 된다. 이 항목은 범주의 말을 쓰지 않고 그 내용을 부분군과 피복 사상의 말로 나누어 적었고, 증명은 앞 항목들의 들어올림 판정으로 했다. 7절은 X 가 경로연결이고 국소 경로연결이라고 두고 시작하며 Theorem 7.8 은 반국소 단일연결을 더 가정한다. (2)의 켤레류는 Remark 6.10 의 'The set of isomorphism classes of objects of OG corresponds to the set of conjugacy classes of subgroups of G' 를 피복으로 옮긴 것이다. (3)은 Corollary 7.9 뒤의 문단이 적는 두 연결 피복 사이의 사상 전체의 집합이 공집합이 아닐 조건이다. 그 집합은 Definition 6.7 의 transporter 를 π₁(Y₂) 의 작용으로 나눈 것이다. Corollary 7.10 뒤의 그림은 기본군이 Σ₃ 인 공간의 경로연결 피복을 Σ₃ 의 부분군으로 그린 것으로, 켤레인 지표 3 의 부분군 셋이 한 점으로 나온다. '켤레인 부분군이 끝없이 많은 피복' 예와 같은 현상이다. 예시 '원의 두 피복 사이의 사상'은 원을 다룬 문단의 n = 6, m = 2 인 경우이고, 반례 '하와이 귀걸이에서 (1)의 (i)'의 공간은 Example 7.7 의 것이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 정의 map of covering projections, topology/cover-project.tex:622–636; 정리 Group theory via covering spaces 와 그 뒤 문단들, topology/cover-project.tex:663–686; Even coverings and covering projections 절의 예 Tautological covering projection, topology/cover-project.tex:65–75"
    checked: original
    note: "정리의 첫 항목은 부분군마다 경로연결인 피복이 'exactly one covering projection' (up to isomorphism) 있다고 적는다. 출처가 동형을 정한 정의는 점을 지키라고 요구하지 않으므로, 그 뜻으로는 켤레인 두 부분군이 같은 피복을 준다. 이 항목은 (1)과 (2)로 두 경우를 나눈다. 출처의 가정은 locally connected 와 semi-locally simply connected 이고 증명은 없다. 이 항목은 경로연결과 국소 경로연결을 가정한다. (3)의 (i)은 뒤 문단의 'if H₁ ⊆ H₂ ⊆ G are subgroups' 로 시작하는 문장과 같은 내용이다. 반례 '경로연결이 아닌 피복 공간에서 (5)의 (i)'의 피복은 예 Tautological covering projection 에서 n = 2 인 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 섬유는 [[covering-map|피복 사상]]의 것이고, $X$ 위의 사상, $X$ 위의 위상동형사상, "$X$ 위에서 위상동형"은 [[maps-of-coverings|피복 공간 사이의 사상]]의 것이다. 섬유의 점을 옮기는 $y \cdot a$와 부분군 $P_y = p_*(\pi_1(Y, y))$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이고, 장수는 [[number-of-sheets|피복 사상의 장수]]의 것이다. 부분군 $H$가 정하는 피복 사상 $p_H : Y_H \to X$와 점 $y_H$, 동치류 $[\gamma]_H$는 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 것이고, 보편 피복은 [[universal-covering|보편 피복]]의 것이다. 경로연결, 국소 경로연결, 반국소 단일연결 공간은 [[path-connected-space|경로연결 공간]], [[locally-path-connected-space|국소 경로연결 공간]], [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 것이고, 기본군은 [[fundamental-group|기본군]]의 것이다. 부분군은 [[subgroup|부분군]], 지표와 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

아래에서 $X$는 경로연결이고 국소 경로연결이며 반국소 단일연결인 위상공간이고, $x_0 \in X$이며, $G = \pi_1(X, x_0)$이고 $e$는 $G$의 항등원이다.

**부분군의 켤레류.** $G$의 부분군 $H$와 $a \in G$에 대하여 $a^{-1}Ha = \{a^{-1}ha : h \in H\}$로 쓰고
$$
\mathcal{C}(H) = \{a^{-1}Ha : a \in G\}
$$
를 $H$의 **켤레류**(conjugacy class)라 한다. 그 원소는 $G$의 부분군이고 $H \in \mathcal{C}(H)$이다. 이것은 [[group-action-examples|군의 작용의 예]]의 (6)의 부분군 위의 켤레 작용에서 $H$의 궤도이다. 피복 사상 $p : Y \to X$에 대하여
$$
\mathcal{C}_p = \{P_y : y \in Y,\ p(y) = x_0\}
$$
로 둔다. 기호 $\mathcal{C}(H)$와 $\mathcal{C}_p$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다.

1. (밑점을 정한 분류)
   - (i) $G$의 모든 부분군 $H$에 대하여, $Y$가 경로연결이고 $p(y) = x_0$이며 $P_y = H$인 피복 사상 $p : Y \to X$와 점 $y \in Y$가 있다. $p_H$와 $y_H$가 그렇다.
   - (ii) $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$가 피복 사상이고 $Y_1$, $Y_2$가 경로연결이며 $p_1(y_1) = p_2(y_2) = x_0$이라 하자. $h(y_1) = y_2$인 $X$ 위의 위상동형사상 $h : Y_1 \to Y_2$가 있는 것은 정확히 $P_{y_1} = P_{y_2}$일 때이고, 있으면 하나뿐이다.
2. (밑점을 정하지 않은 분류)
   - (i) $p : Y \to X$가 피복 사상이고 $Y$가 경로연결이며 $p(y) = x_0$이면 $\mathcal{C}_p = \mathcal{C}(P_y)$이다.
   - (ii) $p_1$, $p_2$가 경로연결 공간에서 $X$로 가는 피복 사상이면, 둘이 $X$ 위에서 위상동형인 것은 정확히 $\mathcal{C}_{p_1} = \mathcal{C}_{p_2}$일 때이다.
   - (iii) $G$의 모든 부분군 $H$에서 $\mathcal{C}_{p_H} = \mathcal{C}(H)$이다. 따라서 $G$의 부분군 $H$, $K$에 대하여 $p_H$와 $p_K$가 $X$ 위에서 위상동형인 것은 정확히 $K = a^{-1}Ha$인 $a \in G$가 있을 때이다. $G$가 아벨군이면 그것은 정확히 $H = K$일 때이다.
3. (포함과 사상) $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$가 피복 사상이고 $Y_1$, $Y_2$가 경로연결이며 $p_1(y_1) = p_2(y_2) = x_0$이라 하자.
   - (i) $h(y_1) = y_2$인 $X$ 위의 사상 $h : Y_1 \to Y_2$가 있는 것은 정확히 $P_{y_1} \subseteq P_{y_2}$일 때이고, 있으면 하나뿐이며 피복 사상이다. 이때 $h$의 장수가 유한한 것은 정확히 군 $P_{y_2}$에서 부분군 $P_{y_1}$의 지표가 유한할 때이고, 그때 $h$의 장수는 $[P_{y_2} : P_{y_1}]$이다.
   - (ii) $G$의 부분군 $H$, $K$가 $H \subseteq K$이면, (i)이 $p_H$, $y_H$와 $p_K$, $y_K$에 대하여 주는 사상 $Y_H \to Y_K$는 $[\gamma]_H$를 $[\gamma]_K$로 보낸다.
   - (iii) $p_1$에서 $p_2$로 가는 $X$ 위의 사상이 있는 것은 정확히 $a^{-1}P_{y_1}a \subseteq P_{y_2}$인 $a \in G$가 있을 때이다.
4. (장수와 지표) $n$이 자연수라 하자.
   - (i) $p : Y \to X$가 피복 사상이고 $Y$가 경로연결이면, $p$의 장수가 $n$인 것은 정확히 $\mathcal{C}_p$의 모든 원소의 지표가 $n$일 때이고, 또 정확히 $\mathcal{C}_p$의 어떤 원소의 지표가 $n$일 때이다.
   - (ii) 장수가 $n$인 경로연결 피복, 곧 $Y$가 경로연결이고 장수가 $n$인 피복 사상 $p : Y \to X$가 있는 것은 정확히 $G$에 지표가 $n$인 부분군이 있을 때이다.
   - (iii) $k$가 $0$ 이상인 정수이고, 지표가 $n$인 $G$의 부분군 $H$에 대한 $\mathcal{C}(H)$ 전체의 집합이 원소를 $k$개 갖는 유한집합이라 하자. 그러면 지표가 $n$인 $G$의 부분군의 열 $H_1, \dots, H_k$가 있어, 경로연결 공간에서 $X$로 가는 장수가 $n$인 모든 피복 사상은 $p_{H_1}, \dots, p_{H_k}$ 가운데 정확히 하나와 $X$ 위에서 위상동형이다.
5. (두 극단) $p : Y \to X$가 피복 사상이고 $Y$가 경로연결이며 $p(y) = x_0$이라 하자.
   - (i) $p$가 위상동형사상인 것은 정확히 $P_y = G$일 때이다.
   - (ii) $p$가 보편 피복인 것은 정확히 $P_y = \{e\}$일 때이다.
:::

:::english
Covering maps, fibres, maps and homeomorphisms over $X$, the points $y \cdot a$, the subgroups $P_y = p_*(\pi_1(Y, y))$, the number of sheets, the covering map $p_H : Y_H \to X$ with its point $y_H$ and the classes $[\gamma]_H$, universal coverings, and the index are as in the corresponding entries. Below, $X$ is a path-connected, locally path-connected and semilocally simply connected space, $x_0 \in X$, $G = \pi_1(X, x_0)$, and $e$ is the identity of $G$.

**Conjugacy class of a subgroup.** For a subgroup $H$ of $G$ and $a \in G$ write $a^{-1}Ha = \{a^{-1}ha : h \in H\}$, and call $\mathcal{C}(H) = \{a^{-1}Ha : a \in G\}$ the **conjugacy class** of $H$. Its elements are subgroups of $G$, and $H \in \mathcal{C}(H)$. It is the orbit of $H$ under the action of $G$ on its subgroups by conjugation. For a covering map $p : Y \to X$ put $\mathcal{C}_p = \{P_y : y \in Y,\ p(y) = x_0\}$.

The following hold.

1. (Classification with base points) (i) For every subgroup $H$ of $G$ there are a covering map $p : Y \to X$ with $Y$ path-connected and a point $y \in Y$ with $p(y) = x_0$ and $P_y = H$; $p_H$ and $y_H$ are such. (ii) Let $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$ be covering maps with $Y_1$, $Y_2$ path-connected and $p_1(y_1) = p_2(y_2) = x_0$. There is a homeomorphism $h : Y_1 \to Y_2$ over $X$ with $h(y_1) = y_2$ exactly when $P_{y_1} = P_{y_2}$, and it is then unique.
2. (Classification without base points) (i) If $p : Y \to X$ is a covering map, $Y$ is path-connected and $p(y) = x_0$, then $\mathcal{C}_p = \mathcal{C}(P_y)$. (ii) Two covering maps $p_1$, $p_2$ from path-connected spaces to $X$ are homeomorphic over $X$ exactly when $\mathcal{C}_{p_1} = \mathcal{C}_{p_2}$. (iii) $\mathcal{C}_{p_H} = \mathcal{C}(H)$ for every subgroup $H$ of $G$. Hence $p_H$ and $p_K$ are homeomorphic over $X$ exactly when $K = a^{-1}Ha$ for some $a \in G$. If $G$ is abelian, this happens exactly when $H = K$.
3. (Inclusion and maps) Let $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$ be covering maps with $Y_1$, $Y_2$ path-connected and $p_1(y_1) = p_2(y_2) = x_0$. (i) There is a map $h : Y_1 \to Y_2$ over $X$ with $h(y_1) = y_2$ exactly when $P_{y_1} \subseteq P_{y_2}$; it is then unique, and it is a covering map. Its number of sheets is finite exactly when the index of $P_{y_1}$ in the group $P_{y_2}$ is finite, and then it equals $[P_{y_2} : P_{y_1}]$. (ii) If $H \subseteq K$ are subgroups of $G$, the map $Y_H \to Y_K$ given by (i) for $p_H$, $y_H$ and $p_K$, $y_K$ sends $[\gamma]_H$ to $[\gamma]_K$. (iii) There is a map over $X$ from $p_1$ to $p_2$ exactly when $a^{-1}P_{y_1}a \subseteq P_{y_2}$ for some $a \in G$.
4. (Sheets and index) Let $n$ be a positive integer. (i) If $p : Y \to X$ is a covering map with $Y$ path-connected, then $p$ has $n$ sheets exactly when every element of $\mathcal{C}_p$ has index $n$, and also exactly when some element of $\mathcal{C}_p$ has index $n$. (ii) There is a covering map $p : Y \to X$ with $Y$ path-connected and with $n$ sheets exactly when $G$ has a subgroup of index $n$. (iii) Let $k \ge 0$ be an integer and suppose that the set of all $\mathcal{C}(H)$, for subgroups $H$ of $G$ of index $n$, is a finite set with $k$ elements. Then there is a list $H_1, \dots, H_k$ of subgroups of $G$ of index $n$ such that every covering map with $n$ sheets from a path-connected space to $X$ is homeomorphic over $X$ to exactly one of $p_{H_1}, \dots, p_{H_k}$.
5. (The two extremes) Let $p : Y \to X$ be a covering map with $Y$ path-connected and $p(y) = x_0$. (i) $p$ is a homeomorphism exactly when $P_y = G$. (ii) $p$ is a universal covering exactly when $P_y = \{e\}$.
:::

## 직관

피복 공간을 하나 그리는 일은 공간과 함수를 정하는 일이라 끝이 없어 보입니다. 이 정리는 그 일이 군의 부분군을 하나 고르는 일과 같다고 말합니다. 아래에서 도는 닫힌 연속 경로 가운데 어느 것이 위에서도 닫히는지만 정하면 피복 공간이 정해집니다. 닫히는 것을 덜 남길수록 위층이 더 풀립니다. 전부 닫히게 하면 $X$ 자신이고, 줄어드는 것만 닫히게 하면 보편 피복입니다.

(1)과 (2)의 차이는 위층에 점 하나를 찍어 두었는지입니다. 부분군 $P_y$는 섬유의 점 $y$에서 보았을 때 닫히는 경로를 모은 것이므로 $y$를 바꾸면 달라질 수 있습니다. 달라지는 방식이 켤레입니다. 점을 찍어 두면 부분군이 하나로 정해지고, 점을 지우면 켤레류만 남습니다. $G$가 아벨군이면 켤레인 두 부분군이 늘 같으므로 이 차이는 드러나지 않습니다.

세 가정은 하는 일이 다릅니다. 부분군이 같으면 피복이 같다는 쪽은 들어올림을 만드는 데 국소 경로연결을 씁니다. 부분군마다 피복이 있다는 쪽은 반국소 단일연결까지 씁니다. 그래서 반국소 단일연결이 아닌 공간에서도 "있으면 하나"는 그대로이고, 없는 부분군이 생길 뿐입니다.

## 증명

:::idea
있다는 것은 부분군이 정하는 피복이 주고, 하나뿐이라는 것과 사상이 있을 조건은 피복 공간 사이의 사상 항목이 준다. 밑점을 옮기면 $P_y$가 켤레로 바뀐다는 것이 둘을 잇는다. (3)의 장수는 $h$ 자신이 피복 사상이라는 것에서 나온다. $h$의 장수는 $\pi_1(Y_2, y_2)$ 안의 지표인데, 단사인 $(p_2)_*$로 $G$ 안으로 옮겨 센다.
:::

:::hint
(2)의 (i)에서 섬유의 점은 모두 $y \cdot a$의 꼴이고 $P_{y \cdot a} = a^{-1}P_y a$이다.
:::

:::hint
(3)의 (i)에서 $p_2 \circ h = p_1$이므로 $(p_2)_*$는 $h_*(\pi_1(Y_1, y_1))$을 $P_{y_1}$로 옮긴다.
:::

:::hint
(4)의 (iii)에서는 피복을 고르지 말고 부분군을 고른다. 켤레류가 유한 개이므로 하나씩 고르는 데 선택 공리가 필요 없다.
:::

:::proof
아래에서 "사상 (4)"는 [[maps-of-coverings|피복 공간 사이의 사상]]의 번호, "섬유 (4)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "장수 (2)"는 [[number-of-sheets|피복 사상의 장수]]의 번호이다. 부분군 위의 켤레 작용에서 $a^{-1}$로 옮긴 것이 $a^{-1}Ha$이므로 $\mathcal{C}(H)$는 $H$의 궤도이고, 그 원소는 부분군이다. [[orbit-of-an-action|궤도]]의 (1)에 의해 $H \in \mathcal{C}(H)$이고, 같은 항목의 (2)에 의해 $K \in \mathcal{C}(H)$인 것은 정확히 $\mathcal{C}(K) = \mathcal{C}(H)$일 때이다. 피복 사상은 전사이므로 $x_0$ 위의 섬유는 늘 공집합이 아니다.

**(1)의 증명.** (i)은 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 (1), (3), (5)이다. (ii)에서 있을 조건은 사상 (6)이고, 하나뿐이라는 것은 사상 (4)이다.

**(2)의 증명.** (i) $Y$가 경로연결이므로 섬유 (3)의 (ii)에 의해 $x_0$ 위의 섬유의 점은 $a \in G$에 대한 $y \cdot a$ 전체이다. 섬유 (4)에 의해 $P_{y \cdot a} = a^{-1}P_y a$이므로 $\mathcal{C}_p = \mathcal{C}(P_y)$이다.

(ii) $p_1(y_1) = p_2(y_2) = x_0$인 점 $y_1$, $y_2$를 잡는다. 사상 (7)의 (ii)에 의해 $p_1$과 $p_2$가 $X$ 위에서 위상동형인 것은 정확히 $P_{y_1} \in \mathcal{C}(P_{y_2})$일 때, 곧 $\mathcal{C}(P_{y_1}) = \mathcal{C}(P_{y_2})$일 때이다. (i)에 의해 이것은 $\mathcal{C}_{p_1} = \mathcal{C}_{p_2}$와 같다.

(iii) $P_{y_H} = H$이므로 첫 문장은 (i)이다. 둘째 문장은 (ii)이다. $G$가 아벨군이면 $a^{-1}ha = h$이므로 $\mathcal{C}(H) = \{H\}$이다.

**(3)의 증명.** (i) 있을 조건과 하나뿐이라는 것은 사상 (4)이다. $h$가 있다고 하자. $Y_1 \ne \emptyset$이고 $Y_2$가 경로연결이므로 사상 (5)에 의해 $h$는 피복 사상이다. $L = h_*(\pi_1(Y_1, y_1))$이라 하면 장수 (2)의 (i)을 $h$에 써서, $h$의 장수가 유한한 것은 정확히 $\pi_1(Y_2, y_2)$에서 $L$의 지표가 유한할 때이고 그때 장수는 그 지표이다.

$y_2$에서의 $(p_2)_*$는 단사이므로([[lifting-correspondence|들어올림 대응]]의 (5)) [[group-isomorphism|군의 동형]]의 (4)에 의해 $\pi_1(Y_2, y_2)$에서 군 $P_{y_2}$로의 동형사상 $\varphi$로 볼 수 있다. $(p_2)_* \circ h_* = (p_2 \circ h)_* = (p_1)_*$이므로([[induced-homomorphism|연속사상이 유도하는 준동형]]의 (3)) $\varphi(L) = P_{y_1}$이다. $\varphi$는 왼쪽 잉여류 $bL$을 $\varphi(b)P_{y_1}$로 옮기고, $b^{-1}b' \in L$인 것은 정확히 $\varphi(b)^{-1}\varphi(b') \in P_{y_1}$일 때이므로, 이것은 $L$의 왼쪽 잉여류 전체와 $P_{y_1}$의 $P_{y_2}$에서의 왼쪽 잉여류 전체 사이의 전단사를 준다. 따라서 두 지표는 한쪽이 유한하면 다른 쪽도 유한하고 서로 같다.

(ii) $h$를 그 사상이라 하자. $\gamma$를 $x_0$에서 시작하는 $X$의 연속 경로, $\hat\gamma$를 $y_H$에서 시작하는 $\gamma$의 $p_H$를 통한 들어올림이라 하자. $h \circ \hat\gamma$는 연속이고 $p_K \circ h \circ \hat\gamma = p_H \circ \hat\gamma = \gamma$이므로 $y_K$에서 시작하는 $\gamma$의 $p_K$를 통한 들어올림이다. 부분군이 정하는 피복의 (4)에 의해 $\hat\gamma$의 끝점은 $[\gamma]_H$이고 $h \circ \hat\gamma$의 끝점은 $[\gamma]_K$이다. 따라서 $h([\gamma]_H) = [\gamma]_K$이다.

(iii) $h$가 $p_1$에서 $p_2$로 가는 $X$ 위의 사상이면 $h(y_1)$은 $p_2$의 $x_0$ 위의 섬유의 점이므로 $h(y_1) = y_2 \cdot b$인 $b \in G$가 있다. 거꾸로 $b \in G$가 주어지면, (i)을 점 $y_1$과 $y_2 \cdot b$에 써서 $h(y_1) = y_2 \cdot b$인 $h$가 있는 것은 정확히 $P_{y_1} \subseteq P_{y_2 \cdot b} = b^{-1}P_{y_2}b$일 때이다. 이 조건은 $bP_{y_1}b^{-1} \subseteq P_{y_2}$와 같고, $a = b^{-1}$로 두면 $a^{-1}P_{y_1}a \subseteq P_{y_2}$이다.

**(4)의 증명.** (i) 장수 (2)의 (i)에 의해 $p(y) = x_0$인 모든 $y$에서, $p$의 장수가 $n$인 것은 정확히 $P_y$의 지표가 $n$일 때이다. $\mathcal{C}_p$는 이런 $P_y$를 모은 것이고 공집합이 아니므로 세 조건은 같다.

(ii) 장수가 $n$인 그런 $p$가 있으면 (i)에 의해 $\mathcal{C}_p$의 원소가 지표 $n$인 부분군이다. 거꾸로 $H$의 지표가 $n$이면 $P_{y_H} = H$이므로 (i)에 의해 $p_H$의 장수가 $n$이고 $Y_H$는 경로연결이다.

(iii) 그 집합을 $\mathcal{K}$라 하자. $\mathcal{K}$의 원소를 겹치지 않게 늘어놓은 것을 $C_1, \dots, C_k$라 하자. 각 $C_i$에 대하여 지표가 $n$이고 $\mathcal{C}(H) = C_i$인 부분군 $H$가 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $i$에서 $\mathcal{C}(H_i) = C_i$인 지표 $n$의 부분군의 열 $H_1, \dots, H_k$가 있다. $p : Y \to X$가 장수가 $n$인 피복 사상이고 $Y$가 경로연결이라 하자. $p(y) = x_0$인 $y$를 잡으면 (i)에 의해 $P_y$의 지표가 $n$이므로 $\mathcal{C}_p = \mathcal{C}(P_y)$는 $\mathcal{K}$의 원소이고, $\mathcal{C}_p = C_i$인 $i$가 정확히 하나 있다. $C_i = \mathcal{C}_{p_{H_i}}$이므로 (2)의 (ii)에 의해 $p$는 $p_{H_i}$와, 그리고 그것하고만 $X$ 위에서 위상동형이다. $k = 0$이면 지표가 $n$인 부분군이 없고, (ii)에 의해 그런 $p$도 없다.

**(5)의 증명.** (i) $X$가 공집합이 아닌 경로연결 공간이므로 장수 (3)의 (ii)에 의해 $p$가 위상동형사상인 것은 정확히 장수가 $1$일 때이고, 장수 (2)의 (i)에 의해 정확히 $P_y$의 지표가 $1$일 때이다. 왼쪽 잉여류가 하나뿐인 것은 정확히 $P_y = eP_y = G$일 때이다.

(ii) $p_*$는 단사이므로 $P_y = \{e\}$인 것은 정확히 $\pi_1(Y, y)$의 원소가 하나뿐일 때이다. $Y$가 경로연결이므로 [[simply-connected-space|단일연결 공간]]의 (1)과 그 정의에 의해 이것은 $Y$가 단일연결인 것, 곧 $p$가 보편 피복인 것과 같다.
:::

## 예시와 반례

:::example[원의 두 피복 사이의 사상]
$X = \mathbb{T}$, $x_0 = 1$이라 합시다. $\mathbb{T}$에는 보편 피복 $e$가 있으므로 [[universal-covering|보편 피복]]의 (2)에 의해 반국소 단일연결입니다. $\mathbb{R}$이 국소 경로연결이므로([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)) [[maps-of-coverings|피복 공간 사이의 사상]]의 (2)를 $e$에 써서 $\mathbb{T}$도 국소 경로연결입니다. $q_6(z) = z^6$과 $q_2(z) = z^2$의 $1$에서의 부분군은 [[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)에 의해 각각 $\{[\eta_{6k}] : k \in \mathbb{Z}\}$와 $\{[\eta_{2k}] : k \in \mathbb{Z}\}$이고, 앞의 것이 뒤의 것에 들어 있습니다. (3)의 (i)이 말하는 사상은 $h(z) = z^3$입니다. $h(1) = 1$이고 $q_2(z^3) = z^6$이기 때문입니다. 짝수 전체에서 $6$의 배수 전체의 지표는 $3$이고, $h = q_3$의 장수도 $3$입니다.
:::

:::example[켤레인 부분군이 끝없이 많은 피복]
[[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)의 군 $\Gamma$와 $X = \Gamma \backslash (\mathbb{R} \times \mathbb{R})$을 봅시다. $X$는 경로연결이고 국소 경로연결이며, $\mathbb{R} \times \mathbb{R}$이 $X$의 보편 피복 공간이므로 반국소 단일연결입니다. 그리고 $G$는 $\Gamma$와 동형입니다. $\Gamma$의 부분군 $H = \{\alpha^m : m \in \mathbb{Z}\}$에 대하여, 곱의 식으로 계산하면
$$
\begin{aligned}
\beta^{-n}\alpha\beta^n &= \alpha\beta^{2n}, \\
\beta^{-n}\alpha^2\beta^n &= \alpha^2
\end{aligned}
$$
입니다. $\beta^{-n}H\beta^n$의 원소 가운데 $m = 1$인 $\alpha^m\beta^l$의 꼴은 $\alpha\beta^{2n}$ 하나뿐이므로, 정수 $n$이 다르면 이 부분군들은 다릅니다. 켤레류 $\mathcal{C}(H)$는 무한집합입니다. 그런데도 (2)에 의해 이 부분군들이 주는 피복은 모두 $X$ 위에서 위상동형입니다. 한 피복 공간을 섬유의 다른 점에서 본 것입니다.
:::

:::counterexample[경로연결이 아닌 피복 공간에서 (5)의 (i)]
$X$가 이 항목의 가정을 만족한다고 하고, $\{1, 2\}$에 이산위상을 주어 $Y = X \times \{1, 2\}$에서 $X$로 가는 사영을 $p$라 합시다. [[covering-map|피복 사상]]의 (4)에 의해 $p$는 피복 사상입니다. $x_0$에서의 닫힌 연속 경로 $\gamma$는 $(\gamma(t), 1)$로도 $(\gamma(t), 2)$로도 닫힌 채 올라가므로 섬유의 두 점 모두에서 $P_y = G$입니다. 그러나 $p$는 단사가 아니므로 위상동형사상이 아닙니다. $\mathcal{C}_p = \{G\} = \mathcal{C}_{i_X}$인데 $p$와 $i_X$는 $X$ 위에서 위상동형이 아니므로 (2)의 (ii)도 깨집니다. 부분군은 섬유의 점이 놓인 조각 하나만 봅니다.
:::

:::counterexample[하와이 귀걸이에서 (1)의 (i)]
[[hawaiian-earring|하와이 귀걸이]] $X$는 경로연결이고 국소 경로연결이지만 반국소 단일연결이 아닙니다. [[covering-with-given-subgroup|부분군이 정하는 피복]]의 (6)의 (ii)에 의해, 항등원 하나로 이루어진 부분군을 주는 경로연결 피복은 없습니다. (1)의 (ii)는 이 공간에서도 그대로 성립합니다. 그 증명이 쓴 앞 항목은 국소 경로연결만 가정합니다.
:::

## 확인 질문

:::check[$H$와 $K$가 서로 다르지만 켤레인 부분군이다. $p_H$와 $p_K$는 같은 피복인가?]
점을 잊으면 같고 점을 기억하면 다릅니다. (2)의 (iii)에 의해 $X$ 위의 위상동형사상 $h : Y_H \to Y_K$가 있습니다. 그러나 $H \ne K$이므로 (1)의 (ii)에 의해 그 가운데 $y_H$를 $y_K$로 보내는 것은 없습니다. $h$는 $y_H$를 섬유의 다른 점으로 보냅니다.
:::

:::check[$p_1$, $p_2$가 경로연결 공간에서 $X$로 가는 피복 사상이고 장수가 같은 자연수 $n$이다. $p_1$에서 $p_2$로 가는 $X$ 위의 사상 $h$는 위상동형사상인가?]
그렇습니다. (3)의 (i)에 의해 $h$는 피복 사상이고 따라서 전사입니다. $x \in X$라 합시다. $h$는 $p_1$의 $x$ 위의 섬유를 $p_2$의 $x$ 위의 섬유로 보내고, $h(y) = y'$이면 $p_1(y) = p_2(y')$이므로 섬유끼리의 함수로 보아도 전사입니다. 두 섬유는 원소가 $n$개인 유한집합이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 이 함수는 단사이기도 합니다. 그러므로 $h$는 단사인 피복 사상이고, [[number-of-sheets|피복 사상의 장수]]의 (3)의 (ii)에 의해 위상동형사상입니다.
:::
