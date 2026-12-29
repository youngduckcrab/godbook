---
title: 점의 좌표로 만든 벽지 무늬
title_en: Wallpaper Patterns from Points
aliases: [벽지 무늬의 예, 벽돌 쌓기 무늬, 청어뼈 무늬, 벌집 무늬, 바구니 무늬, 벽지군의 실현, examples of wallpaper patterns, herringbone, running bond, basket weave]
kind: proposition
field: geometry
msc: ["20H15", "51F15", "52C20"]
level: undergrad
summary: "유한 개의 점을 격자만큼 되풀이한 도형의 대칭변환군은 벽지군이고, 모든 벽지군은 그런 도형의 대칭변환군과 같다. 바둑판, 정삼각형, 벌집, 엇갈려 쌓은 벽돌, 청어뼈, 바구니 무늬를 점의 좌표로 적고 대칭변환군을 모두 구해 종류를 정한다."
requires: [plane-isometries-in-matrix-form, euclidean-group, lattice-in-rn, symmetry-group-of-a-figure, square-and-hexagonal-lattices, lattices-with-a-reflection, discrete-group-of-isometries-of-rn, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, invariants-of-wallpaper-groups, seventeen-wallpaper-groups, recognizing-wallpaper-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Figure 12.24, p.154; 12.4 Exercises, 16, 17, 19, p.156"
    checked: original
    note: "연습문제 16과 17은 그림으로 준 무늬의 벽지군을 찾으라고 하고, 연습문제 19는 17개의 벽지군마다 그것을 대칭의 군으로 갖는 무늬를 그리라고 한다. 여기서는 그림 대신 점의 좌표로 도형을 준다. (2)는 모든 벽지군에 대하여 그런 도형이 있다는 것을 보인다. (4)의 (i)은 Figure 12.24 에서 정사각형 모눈으로 그린 p4m 의 무늬와 같은 대상이다. 진술과 증명은 여기서 적은 것이다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "7 Wallpaper groups, p.22, Figure 7.1, p.23"
    checked: original
    note: "출처는 열일곱 종류마다 그것을 대칭의 군으로 갖는 다이머 모형이 있다고 적고 그림으로 하나씩 보인다. (2)의 끝 문장과 같은 발상이고, 여기서는 유한집합을 격자만큼 되풀이한 점으로 만든다."
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, p.3"
    checked: original
    note: "출처는 정사각형 넷이 꼭짓점마다 만나는 타일의 등거리변환의 군을 ∗244 (p4m)라고 적는다. (4)의 (i)이 그 꼭짓점의 무늬이다."
  - ref: martelli-geometric-topology
    loc: "3.3.3 Regular tessellations, p.87"
    checked: original
    note: "출처는 {3, 6}, {4, 4}, {6, 3}이 평면을 정삼각형, 정사각형, 정육각형으로 덮는 정칙 타일이라고 적는다. (4)의 (ii), (i), (iii)이 차례로 그 꼭짓점의 무늬이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6 Regular polyhedra and tessellations, p.30, Figure 16, p.31"
    checked: original
    note: "같은 세 정칙 타일 {3, 6}, {4, 4}, {6, 3}의 그림이 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $(A, b)$와 $\operatorname{E}(2)$는 [[euclidean-group|유클리드 군]], $L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 격자는 [[lattice-in-rn|ℝⁿ 의 격자]], 벽지군은 [[wallpaper-group|벽지군과 산술류]], $a_1$, $a_2$, $L_{\mathrm{hex}}$는 [[thirteen-arithmetic-classes|열세 산술류]], 벽지군의 종류는 [[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 것이다. $X$, $L \subseteq \mathbb{R}^2$, $v \in \mathbb{R}^2$이면 $X + L = \{x + l : x \in X,\ l \in L\}$, $v + L = \{v + l : l \in L\}$이다.

**토막.** $c \in \mathbb{R}^2$에 대하여 두 점 $c \pm \tfrac{1}{4}e_1$을 $c$에 놓인 **가로 토막**, 두 점 $c \pm \tfrac{1}{4}e_2$를 $c$에 놓인 **세로 토막**이라 하고 $c$를 그 토막의 중심이라 한다. $E$, $V \subseteq \mathbb{R}^2$에 대하여 $E$의 점마다 가로 토막, $V$의 점마다 세로 토막을 놓은 도형을
$$
\begin{aligned}
&\operatorname{Bars}(E, V) \\
&\ = \{c \pm \tfrac{1}{4}e_1 : c \in E\} \\
&\quad \cup \{c \pm \tfrac{1}{4}e_2 : c \in V\}
\end{aligned}
$$
로 쓴다.

다음이 성립한다.

1. (**되풀이한 점의 대칭**) $L$이 $\mathbb{R}^2$의 격자이고 $F \subseteq \mathbb{R}^2$이 공집합이 아닌 유한집합이면 $\operatorname{Fig}(F + L)$은 벽지군이고, 그 평행이동 벡터의 군은 $L$을 포함한다.
2. (**모든 벽지군은 도형의 대칭이다**) $G$가 벽지군이면 $G = \operatorname{Fig}(F + L_G)$인 공집합이 아닌 유한집합 $F \subseteq \mathbb{R}^2$이 있다. 특히 열일곱 종류는 모두 도형의 대칭변환군으로 나타난다.
3. (**토막 무늬의 대칭**) $E \ne \emptyset$이고 $E \cap V = \emptyset$이며, $\operatorname{Bars}(E, V)$에서 서로 다른 토막에 있는 두 점의 거리는 모두 $\tfrac{1}{2}$보다 크다고 하자. $f = (A, a) \in \operatorname{E}(2)$가 $\operatorname{Fig}(\operatorname{Bars}(E, V))$의 원소인 것은 정확히 다음 가운데 하나가 성립할 때이다.
   - (i) $Ae_1 \in \{e_1, -e_1\}$이고 $f(E) = E$, $f(V) = V$이다.
   - (ii) $Ae_1 \in \{e_2, -e_2\}$이고 $f(E) = V$, $f(V) = E$이다.
4. (**여섯 무늬**) $c = \tfrac{1}{3}(a_1 - a_2)$, $v = (\tfrac{3}{2}, -\tfrac{1}{2})$이라 하고
   $$
   \begin{aligned}
   L_2 &= \{(k, l) \in \mathbb{Z}^2 : k - l \in 2\mathbb{Z}\}, \\
   L_4 &= \{(k, l) \in \mathbb{Z}^2 : k - l \in 4\mathbb{Z}\}
   \end{aligned}
   $$
   라 하자. 다음 도형 $X$의 대칭변환군 $G = \operatorname{Fig}(X)$는 모두 벽지군이다.

   - (i) (**바둑판의 꼭짓점**) $X = \mathbb{Z}^2$이면 $L_G = \mathbb{Z}^2$이고 종류는 p4m이다.
   - (ii) (**정삼각형 타일의 꼭짓점**) $X = L_{\mathrm{hex}}$이면 $L_G = L_{\mathrm{hex}}$이고 종류는 p6m이다.
   - (iii) (**벌집의 꼭짓점**) $X = \{c, -c\} + L_{\mathrm{hex}}$이면 $L_G = L_{\mathrm{hex}}$이고 종류는 p6m이다.
   - (iv) (**엇갈려 쌓은 벽돌**) $X = \operatorname{Bars}(L_2, \emptyset)$이면 $L_G = L_2$이고 종류는 cmm이다.
   - (v) (**청어뼈**) $X = \operatorname{Bars}(L_4, v + L_4)$이면 $L_G = L_4$이고 종류는 pgg이다.
   - (vi) (**바구니**) $X = \operatorname{Bars}(L_2, e_1 + L_2)$이면 $L_G = L_2$이고 종류는 p4g이다.
:::

:::english
$\operatorname{Fig}$, $(A, b)$, $\operatorname{E}(2)$, $L_G$, $P_G$, lattices, wallpaper groups and their types, $a_1$, $a_2$ and $L_{\mathrm{hex}}$ are as in the earlier entries. For $X$, $L \subseteq \mathbb{R}^2$ and $v \in \mathbb{R}^2$ we write $X + L = \{x + l : x \in X,\ l \in L\}$ and $v + L = \{v + l : l \in L\}$.

**Bars.** For $c \in \mathbb{R}^2$ the two points $c \pm \tfrac{1}{4}e_1$ are called the **horizontal bar** at $c$, the two points $c \pm \tfrac{1}{4}e_2$ the **vertical bar** at $c$, and $c$ is the center of the bar. For $E$, $V \subseteq \mathbb{R}^2$ the figure with a horizontal bar at each point of $E$ and a vertical bar at each point of $V$ is
$$
\begin{aligned}
&\operatorname{Bars}(E, V) \\
&\ = \{c \pm \tfrac{1}{4}e_1 : c \in E\} \\
&\quad \cup \{c \pm \tfrac{1}{4}e_2 : c \in V\}.
\end{aligned}
$$

The following hold.

1. (**Symmetries of repeated points**) If $L$ is a lattice in $\mathbb{R}^2$ and $F \subseteq \mathbb{R}^2$ is a non-empty finite set, then $\operatorname{Fig}(F + L)$ is a wallpaper group, and its group of translation vectors contains $L$.
2. (**Every wallpaper group is the symmetry group of a figure**) If $G$ is a wallpaper group, there is a non-empty finite set $F \subseteq \mathbb{R}^2$ with $G = \operatorname{Fig}(F + L_G)$. In particular all seventeen types occur as symmetry groups of figures.
3. (**Symmetries of a pattern of bars**) Let $E \ne \emptyset$ and $E \cap V = \emptyset$, and suppose that any two points of $\operatorname{Bars}(E, V)$ lying in different bars are at distance greater than $\tfrac{1}{2}$. Then $f = (A, a) \in \operatorname{E}(2)$ belongs to $\operatorname{Fig}(\operatorname{Bars}(E, V))$ exactly when one of the following holds.
   - (i) $Ae_1 \in \{e_1, -e_1\}$ and $f(E) = E$, $f(V) = V$.
   - (ii) $Ae_1 \in \{e_2, -e_2\}$ and $f(E) = V$, $f(V) = E$.
4. (**Six patterns**) Let $c = \tfrac{1}{3}(a_1 - a_2)$, $v = (\tfrac{3}{2}, -\tfrac{1}{2})$ and
   $$
   \begin{aligned}
   L_2 &= \{(k, l) \in \mathbb{Z}^2 : k - l \in 2\mathbb{Z}\}, \\
   L_4 &= \{(k, l) \in \mathbb{Z}^2 : k - l \in 4\mathbb{Z}\}.
   \end{aligned}
   $$
   For each of the following figures $X$ the symmetry group $G = \operatorname{Fig}(X)$ is a wallpaper group.

   - (i) (**The vertices of a chessboard**) If $X = \mathbb{Z}^2$, then $L_G = \mathbb{Z}^2$ and the type is p4m.
   - (ii) (**The vertices of the triangular tiling**) If $X = L_{\mathrm{hex}}$, then $L_G = L_{\mathrm{hex}}$ and the type is p6m.
   - (iii) (**The vertices of a honeycomb**) If $X = \{c, -c\} + L_{\mathrm{hex}}$, then $L_G = L_{\mathrm{hex}}$ and the type is p6m.
   - (iv) (**Bricks in running bond**) If $X = \operatorname{Bars}(L_2, \emptyset)$, then $L_G = L_2$ and the type is cmm.
   - (v) (**Herringbone**) If $X = \operatorname{Bars}(L_4, v + L_4)$, then $L_G = L_4$ and the type is pgg.
   - (vi) (**Basket weave**) If $X = \operatorname{Bars}(L_2, e_1 + L_2)$, then $L_G = L_2$ and the type is p4g.
:::

## 직관

벽지 무늬를 그림으로 보여 주고 "보다시피 대칭은 이것뿐"이라고 하면 증명이 아닙니다. 눈에 띄지 않는 대칭을 빠뜨렸을 수도 있기 때문입니다. 그래서 무늬를 점의 좌표로 적습니다. 그러면 어떤 강체 운동이 무늬를 지키는지는 계산할 일이 됩니다.

벽돌 하나는 가로로 놓였는지 세로로 놓였는지만 알면 됩니다. 그래서 긴 쪽을 따라 가까이 찍은 두 점으로 나타냅니다. 두 점은 언제나 가장 가까운 짝이므로 대칭은 짝을 짝으로 옮길 수밖에 없고, 벽돌이 벽돌로 옮겨집니다.

같은 $2 \times 1$ 벽돌이라도 쌓는 방법에 따라 종류가 달라집니다. 한 줄씩 엇갈려 쌓으면 거울이 두 방향으로 있는 cmm입니다. 가로 벽돌과 세로 벽돌을 갈지자로 맞물린 청어뼈 무늬에는 거울이 하나도 없습니다. 거울에 비추고 반드시 밀어야 포개집니다. 가로와 세로를 번갈아 엮은 바구니 무늬에는 90도 회전이 생기는데, 그 중심은 거울 위에 있지 않습니다.

(2)는 거꾸로 된 물음에 답합니다. 군을 먼저 주면 그 군을 대칭으로 갖는 무늬를 만들 수 있습니다. 아무 대칭도 없는 작은 삼각형을 하나 찍고, 군의 원소로 옮긴 것을 모두 찍습니다. 삼각형이 충분히 작고 특별한 자리를 피하면, 찍은 무늬에는 군이 준 대칭 말고 다른 대칭이 없습니다.

## 증명

:::idea
되풀이한 점은 유계집합 안에 유한 개뿐이고, 강체 운동은 한 직선 위에 있지 않은 세 점의 상으로 정해진다. 이것이 (1)이다. (2)와 (3)에서는 아주 가까운 점끼리 묶어, 대칭이 묶음을 묶음으로 옮긴다는 것을 쓴다.
:::

:::hint[(2)]
변의 길이가 모두 다른 작은 삼각형의 꼭짓점 셋을 $G$의 원소로 옮겨라. 삼각형을 자기 자신으로 옮기는 강체 운동은 무엇인가?
:::

:::hint[(4)의 청어뼈]
(3)을 쓰면 $f$는 $L_4$를 $L_4$로 옮기거나 $v + L_4$로 옮긴다. 행렬 $A$가 $L_4$를 보존하는지부터 확인하여라.
:::

:::proof
**세 점.** $p_0$, $p_1$, $p_2$가 한 직선 위에 있지 않고 $f$, $g \in \operatorname{E}(2)$가 세 점에서 같은 값을 가지면 $f = g$이다. $g^{-1} \circ f$는 $\{p_0, p_1, p_2\}$의 대칭변환이고 세 점을 모두 고정하므로, [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (3)에 의해 항등함수이기 때문이다.

**1의 증명.** $X = F + L$, $G = \operatorname{Fig}(X)$라 하자. $l \in L$이면 $X + l = X$이므로 $L \subseteq L_G$이고, $L_G$에는 일차독립인 두 벡터가 있다. $D$가 유계집합이면 $X \cap D$는 유한집합이다. $x \in F$마다 $x + l \in D$인 $l \in L$은 유계집합과 $L$의 교집합의 원소이므로 유한 개이고([[lattice-in-rn|ℝⁿ 의 격자]]의 (3)) $F$가 유한집합이기 때문이다.

$b_1, b_2$를 $L$의 $\mathbb{Z}$-기저라 하고 $p_0 \in F$, $p_1 = p_0 + b_1$, $p_2 = p_0 + b_2$로 두자. 세 점은 $X$의 점이고 한 직선 위에 있지 않다. $D$가 유계집합이고 $g \in G$, $g(p_0) \in D$이면 $\lVert g(p_i) - g(p_0) \rVert = \lVert b_i \rVert$이므로, $g(p_0)$, $g(p_1)$, $g(p_2)$는 $D$와 $b_1$, $b_2$로 정해지는 한 유계집합과 $X$의 교집합에 든다. 이 교집합은 유한집합이므로 세 점의 상은 유한 가지이고, 세 점의 상이 $g$를 정하므로 이런 $g$는 유한 개이다. [[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (1)에 의해 $G$는 이산이고, 따라서 벽지군이다.

**2의 증명.** *(가) 자리 고르기.* $G$는 이산이므로 원점이 중심이고 반지름이 $1$인 닫힌 원판 $B$에 대하여 $g(B) \cap B \ne \emptyset$인 $g \in G$는 유한 개이다([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (1)). $B$의 점을 고정하는 $g$는 이 가운데 있다. 항등함수가 아닌 강체 운동의 고정점 전체는 공집합이거나 한 점이거나 직선이고([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)), 한 점이나 직선은 원점이 중심이고 반지름이 $\tfrac{1}{2}$인 원과 많아야 두 점에서 만난다. 원에는 점이 무한히 많으므로, 항등함수가 아닌 $G$의 어떤 원소도 고정하지 않는 점 $q$가 이 원 위에 있다. $\lVert g(q) - q \rVert \le 1$인 $g \in G$는 유한 개이고, 그 가운데 항등함수가 아닌 것에서 $\lVert g(q) - q \rVert > 0$이다. 그러므로 항등함수가 아닌 모든 $g \in G$에서 $\lVert g(q) - q \rVert \ge d$인 실수 $d > 0$이 있다. $g$, $h \in G$이고 $g \ne h$이면
$$
\begin{aligned}
&\lVert g(q) - h(q) \rVert \\
&\quad = \lVert h^{-1}(g(q)) - q \rVert \ge d
\end{aligned}
$$
이다.

*(나) 작은 삼각형.* $\varepsilon = \tfrac{d}{10}$으로 두고 $F_0 = \{q,\ q + \varepsilon e_1,\ q + 2\varepsilon e_2\}$, $X = \{g(x) : g \in G,\ x \in F_0\}$이라 하자. $F_0$의 세 점 사이의 거리는 $\varepsilon$, $2\varepsilon$, $\sqrt{5}\,\varepsilon$이고, 세 점은 $q$에서 $2\varepsilon$ 안에 있다. $g \ne h$이면 $g(F_0)$의 점과 $h(F_0)$의 점의 거리는 $d - 4\varepsilon = 6\varepsilon$ 이상이다. 따라서 $X$의 두 점의 거리가 $\sqrt{5}\,\varepsilon$ 이하인 것은 정확히 두 점이 같은 $g(F_0)$에 들 때이다.

*(다) 대칭은 $G$뿐이다.* $g \in G$이면 $g(X) = X$이므로 $G \subseteq \operatorname{Fig}(X)$이다. $f \in \operatorname{Fig}(X)$라 하자. $f$는 거리를 지키므로 $f(F_0)$의 세 점은 서로 거리가 $\sqrt{5}\,\varepsilon$ 이하이고, (나)에 의해 $f(F_0) \subseteq g(F_0)$인 $g \in G$가 있다. $f(F_0)$과 $g(F_0)$의 점은 모두 세 개이므로 $h = g^{-1} \circ f$는 $h(F_0) = F_0$을 만족한다. $F_0$의 세 점 사이의 거리는 서로 다르다. $q$는 거리가 $\varepsilon$인 쌍과 $2\varepsilon$인 쌍에 함께 드는 하나뿐인 점이고, 다른 두 점도 같은 방법으로 두 쌍에 함께 드는 점으로 정해지므로, $h$는 세 점을 모두 고정한다. 세 점은 한 직선 위에 있지 않으므로 $h$는 항등함수이고 $f = g \in G$이다.

*(라) 되풀이한 꼴.* $L = L_G$라 하자. $[G : T_G]$는 유한하므로([[wallpaper-group|벽지군과 산술류]]의 (1)) 유한 개의 $g_1, \dots, g_k \in G$가 있어 $G$의 모든 원소는 $l \in L$과 $j$에 대한 $(I, l)g_j$의 꼴이다. $F$를 $g_1(F_0), \dots, g_k(F_0)$의 합집합이라 하면 $F$는 유한집합이고 $X = F + L$이다. 끝으로 [[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 표의 열일곱 군은 모두 벽지군이므로 열일곱 종류가 모두 나타난다.

**3의 증명.** $X = \operatorname{Bars}(E, V)$라 하자. $E \cap V = \emptyset$이므로 점마다 놓인 토막은 하나뿐이다. 한 토막의 두 점의 거리는 $\tfrac{1}{2}$이고 다른 토막의 점과의 거리는 $\tfrac{1}{2}$보다 크므로, $X$의 두 점이 한 토막을 이루는 것은 정확히 거리가 $\tfrac{1}{2}$일 때이다.

$f = (A, a) \in \operatorname{Fig}(X)$라 하자. $f$와 $f^{-1}$은 거리를 지키므로 $f$는 토막을 토막으로 옮기고, $f(c \pm \tfrac{1}{4}u) = f(c) \pm \tfrac{1}{4}Au$이므로 중심이 $c$이고 방향이 $u$인 토막은 중심이 $f(c)$이고 방향이 $Au$인 토막으로 간다. $E$의 점에 놓인 가로 토막의 상을 보면 $Ae_1$은 $\pm e_1$이거나 $\pm e_2$이다. $Ae_1 = \pm e_1$이면 $A$가 직교행렬이므로 $Ae_2 = \pm e_2$이고, 가로 토막은 가로 토막으로, 세로 토막은 세로 토막으로 간다. $f^{-1}$도 그러하므로 $f(E) = E$, $f(V) = V$이다. $Ae_1 = \pm e_2$이면 $Ae_2 = \pm e_1$이고, 같은 방법으로 $f(E) = V$, $f(V) = E$이다.

거꾸로 (i)이나 (ii)가 성립하면 $f$는 토막들을 토막들로 빠짐없이 옮기므로 $f(X) = X$이다.

**4의 증명.** 여섯 도형은 모두 유한집합을 격자만큼 되풀이한 것이므로 (1)에 의해 대칭변환군은 벽지군이다. $L_2$는 $(1, 1)$, $(1, -1)$이, $L_4$는 $(1, 1)$, $(2, -2)$가 정하는 격자이다. $k - l = 2j$이면 $(k, l) = (l + j)(1, 1) + j(1, -1)$이고, $k - l = 4j$이면 $(k, l) = (l + 2j)(1, 1) + j(2, -2)$이기 때문이다. $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 하자. $Ae_1$이 $\pm e_1$인 직교행렬은 $\pm I$, $\pm K$이고, $\pm e_2$인 직교행렬은 $\pm W$, $\pm\operatorname{Rt}(\pi/2)$이다.

*바둑판과 정삼각형.* $L$이 격자이면 $\operatorname{Fig}(L) = \{(A, b) : A \in \operatorname{O}_L,\ b \in L\}$이고 평행이동 벡터의 군은 $L$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)). $\operatorname{O}_{\mathbb{Z}^2}$의 원소는 $8$개이고 $\operatorname{O}_{L_{\mathrm{hex}}}$의 원소는 $12$개이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (3), (4)). 모형 p4m과 p6m은 각각 $\operatorname{Fig}(\mathbb{Z}^2)$과 $\operatorname{Fig}(L_{\mathrm{hex}})$에 포함되고, 점군의 원소가 $8$개와 $12$개이며 평행이동 성분이 모두 격자 자신이므로([[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)) 두 군과 같다. 특히 $\operatorname{O}_{L_{\mathrm{hex}}} = \mathrm{Cp}_6 \cup \mathrm{Cp}_6J$이다.

*벌집.* $L = L_{\mathrm{hex}}$, $X = \{c, -c\} + L$, $G = \operatorname{Fig}(X)$라 하자. $R = \operatorname{Rt}(\pi/3)$이면 $Ra_1 = a_1 + a_2$, $Ra_2 = -a_1$이므로([[thirteen-arithmetic-classes|열세 산술류]]의 (1))
$$
Rc = \tfrac{1}{3}(2a_1 + a_2) = a_1 - c
$$
이고, $J$는 $a_1$과 $a_2$를 맞바꾸므로 $Jc = -c$이다. $R$과 $J$는 $L$을 보존하므로 $X$도 보존한다. 따라서 모든 $A \in \mathrm{Cp}_6 \cup \mathrm{Cp}_6J$와 $l \in L$에서 $(A, l) \in G$이고, $G$는 p6m을 포함한다. $L_G = L$임을 보이자. $b \in L_G$이면 $c + b \in X$이므로 $b \in L$이거나 $b \in -2c + L$이다. $3c = a_1 - a_2 \in L$이므로 $-2c + L = c + L$이다. $b \in c + L$이면 $L \subseteq L_G$이므로 $c \in L_G$이고, $-c \in X$를 $c$만큼 민 $0$이 $X$에 들어야 한다. 그런데 $c \notin L$이므로 $0 \notin X$이다. 따라서 $b \in L$이다. $P_G \subseteq \operatorname{O}_{L}$이고([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)) $\operatorname{O}_L$은 p6m의 점군이므로, $g \in G$마다 직교행렬 부분이 같은 p6m의 원소 $h$가 있다. $gh^{-1}$은 $L_G = L$의 벡터만큼의 평행이동이므로 p6m에 들고 $g$도 그렇다. 곧 $G$는 p6m이다.

*엇갈려 쌓은 벽돌.* $L_2$의 서로 다른 두 점의 거리는 $\sqrt{2}$ 이상이므로, 다른 토막의 두 점의 거리는 $\sqrt{2} - \tfrac{1}{2} > \tfrac{1}{2}$ 이상이다. $V = \emptyset$이고 $E \ne \emptyset$이므로 (3)의 (ii)는 성립하지 않는다. $\pm I$, $\pm K$는 $L_2$를 보존하므로 $(A, a)$가 (i)을 만족하는 것은 정확히 $A \in \{\pm I, \pm K\}$이고 $a \in L_2$일 때이다. 따라서 $L_G = L_2$, $m = 2$이고 $K \in P_G$이다. $K$가 고정하는 $L_2$의 벡터는 $(2, 0)$의 정수배, 부호를 바꾸는 벡터는 $(0, 2)$의 정수배이고, 이 두 벡터는 $L_2$의 $\mathbb{Z}$-기저가 아니다. $(1, 1)$이 두 벡터의 정수배의 합이 아니기 때문이다. 곧 $L_2$는 $K$에 대하여 마름모 꼴이고([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (2)), $m = 2$이므로 종류는 cmm이다([[recognizing-wallpaper-groups|벽지군을 알아보는 법]]의 (3)).

*청어뼈.* $E = L_4$, $V = v + L_4$이다. $L_4$의 $0$이 아닌 벡터의 길이는 $\sqrt{2}$ 이상이다. $v + L_4$의 벡터 $(x, y)$는 $x - y \in 2 + 4\mathbb{Z}$이므로 $|x - y| \ge 2$이고 $x^2 + y^2 \ge \tfrac{1}{2}(x - y)^2 \ge 2$이다. 따라서 서로 다른 두 중심의 거리는 $\sqrt{2}$ 이상이고, 다른 토막의 두 점의 거리는 $\tfrac{1}{2}$보다 크다.

$f = (A, a) \in G$라 하자. $f(E)$는 $a + AL_4$이고 이것은 $E$이거나 $V$, 곧 $L_4$이거나 $v + L_4$이다. 한 집합에 든 두 원소의 차를 모으면 $AL_4 = L_4$를 얻는다. $\pm K$와 $\pm\operatorname{Rt}(\pi/2)$는 $(1, 1) \in L_4$를 $\pm(1, -1)$로 보내고 $1 - (-1) = 2 \notin 4\mathbb{Z}$이므로 $A$는 이 넷이 아니다. $\pm I$와 $\pm W$는 $L_4$를 보존한다. $A = \pm I$이면 (i)이어야 하므로 $a \in L_4$이다. $2v = (3, -1) \in L_4$이므로 $-v + L_4 = v + L_4$이고, 거꾸로 $a \in L_4$이면 $(\pm I, a)$는 (i)을 만족한다. $A = \pm W$이면 (ii)이어야 하므로 $a \in v + L_4$이다. $Wv + v = (1, 1) \in L_4$이고 $-Wv + v = (2, -2) \in L_4$이므로, 거꾸로 $a \in v + L_4$이면 $f(V) = \pm Wv + a + L_4 = L_4$이고 (ii)가 성립한다. 따라서
$$
\begin{aligned}
G = \{&(\pm I, l) : l \in L_4\} \\
\cup\ \{&(\pm W, v + l) : l \in L_4\}
\end{aligned}
$$
이고 $L_G = L_4$, $m = 2$이다. $\det A = -1$일 때 직교행렬 부분이 $A$이고 위수가 $2$인 원소가 있는 것은 정확히 $Aa = -a$인 벡터 $a$가 딸려 있을 때이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (6)). $v + L_4$의 벡터 $(x, y)$를 보자. $W(x, y) = -(x, y)$이면 $x + y = 0$인데, $(x, y) = v + (k, l)$이고 $k - l \in 4\mathbb{Z}$이면 $x + y = 1 + k + l$은 홀수이므로 그럴 수 없다. $-W(x, y) = -(x, y)$이면 $x - y = 0$인데 $x - y \in 2 + 4\mathbb{Z}$이므로 그럴 수 없다. 따라서 [[invariants-of-wallpaper-groups|반사 방향의 수]]는 $0$이고 종류는 pgg이다([[recognizing-wallpaper-groups|벽지군을 알아보는 법]]의 (1)).

*바구니.* $E = L_2$, $V = e_1 + L_2$이고 두 집합의 합집합은 $\mathbb{Z}^2$이다. 같은 방향의 서로 다른 두 토막의 중심의 거리는 $\sqrt{2}$ 이상이므로 점 사이의 거리는 $\tfrac{1}{2}$보다 크다. 방향이 다른 두 토막의 중심의 차는 $0$이 아닌 정수점이고, 두 토막의 점의 차는 거기에 $(\pm\tfrac{1}{4}, \pm\tfrac{1}{4})$의 꼴의 벡터를 더한 것이다. $0$이 아닌 정수 성분에 $\pm\tfrac{1}{4}$을 더하면 절댓값이 $\tfrac{3}{4}$ 이상이므로 거리는 $\tfrac{1}{2}$보다 크다.

$\pm I$, $\pm K$, $\pm W$, $\pm\operatorname{Rt}(\pi/2)$는 모두 $L_2$를 보존하고, $e_1$을 $\pm e_1$이나 $\pm e_2$로 보내므로 $e_1 + L_2$도 보존한다. 따라서 (i)을 만족하는 것은 정확히 $A \in \{\pm I, \pm K\}$이고 $a \in L_2$인 $(A, a)$이고, (ii)를 만족하는 것은 정확히 $A \in \{\pm W, \pm\operatorname{Rt}(\pi/2)\}$이고 $a \in e_1 + L_2$인 $(A, a)$이다. $2e_1 \in L_2$이기 때문이다. 그러므로 $L_G = L_2$이고 $m = 4$이다. $(K, 0)$과 $(-K, 0)$은 $G$에 들고 위수가 $2$이다. $e_1 + L_2$의 벡터는 두 성분의 합과 차가 모두 홀수이므로 $W(x, y) = -(x, y)$도 $-W(x, y) = -(x, y)$도 만족하지 않는다. 따라서 반사 방향의 수는 $2$이고 종류는 p4g이다([[recognizing-wallpaper-groups|벽지군을 알아보는 법]]의 (1)).
:::

## 예시와 반례

:::example[진짜 벽돌로 읽기]
(4)의 엇갈려 쌓은 벽돌과 청어뼈에서 가로 토막의 중심에는 가로 $2$, 세로 $1$인 직사각형을, 세로 토막의 중심에는 가로 $1$, 세로 $2$인 직사각형을 놓을 수 있습니다. 그러면 벽돌이 평면을 겹치지 않게 덮습니다. 벽돌의 긴 쪽과 중심은 토막으로 정해지고 토막은 벽돌로 정해지므로, 벽돌을 벽돌로 옮기는 강체 운동은 토막 무늬의 대칭변환과 같습니다. 청어뼈에서 원점의 가로 벽돌은 $-1 \le x_1 \le 1$, $-\tfrac{1}{2} \le x_2 \le \tfrac{1}{2}$이고, $v$의 세로 벽돌은 $1 \le x_1 \le 2$, $-\tfrac{3}{2} \le x_2 \le \tfrac{1}{2}$이어서 앞 벽돌의 오른쪽 변에 맞닿습니다.
:::

:::counterexample[벽돌의 중심만 찍으면 대칭이 늘어난다]
엇갈려 쌓은 벽돌에서 방향을 지우고 중심만 찍으면 도형은 $L_2$가 됩니다. $L_2$는 $(1, 1)$과 그것을 90도 돌린 $(-1, 1)$이 정하는 정사각 격자이므로, $\operatorname{Fig}(L_2)$에는 90도 회전이 있고 종류는 p4m입니다. 벽돌 무늬의 종류 cmm과 다릅니다. 무늬를 점으로 바꿀 때 무엇을 남기고 무엇을 버리는지에 따라 군이 달라집니다.
:::

:::counterexample[격자만큼 되풀이하지 않으면]
(1)에서 $F$가 유한집합이라는 조건을 빼면 거짓이 될 수 있습니다. $F$를 $0 \le x_1 < 1$, $x_2 = 0$인 점 전체라 하고 $L = \mathbb{Z}^2$이라 하면, $F + L$은 $x_2$가 정수인 가로 직선을 모두 모은 것입니다. 모든 실수 $t$에서 $te_1$만큼의 평행이동이 이 도형을 지키므로 대칭변환군은 이산이 아니고 벽지군도 아닙니다.
:::

## 확인 질문

:::check[청어뼈 무늬에서 가로 벽돌을 세로 벽돌로 옮기는 대칭은 어떤 운동인가?]
모두 미끄럼 반사입니다. (4)의 증명에서 가로와 세로를 맞바꾸는 원소는 $(\pm W, v + l)$이고 직교행렬 부분의 행렬식이 $-1$입니다. 거울이 없으므로 반사는 아닙니다. 예를 들어 $(W, v)$의 미끄럼 벡터는 $\tfrac{1}{2}(v + Wv) = (\tfrac{1}{2}, \tfrac{1}{2})$입니다. 90도 돌려서 옮기는 대칭은 없습니다.
:::

:::check[바구니 무늬에서 90도 회전의 중심을 하나 찾고 그 점을 지나는 거울이 있는지 확인하여라.]
$(\operatorname{Rt}(\pi/2), e_1)$은 $(x_1, x_2)$를 $(1 - x_2, x_1)$로 보내므로 $(\tfrac{1}{2}, \tfrac{1}{2})$을 고정합니다. 거울은 $(\pm K, a)$, $a \in L_2$에서만 나옵니다. $(K, (0, 2j))$의 거울은 $x_2 = j$이고 $(-K, (2j, 0))$의 거울은 $x_1 = j$입니다. 모두 토막의 중심을 지나는 직선이고 $(\tfrac{1}{2}, \tfrac{1}{2})$을 지나지 않습니다. p4g의 으뜸 중심이 거울 위에 있지 않다는 것과 맞습니다.
:::
