---
title: 강체 운동의 이산군
title_en: Discrete Groups of Rigid Motions
aliases: [이산인 강체 운동의 군, 유클리드 이산군, 궤도가 국소 유한한 군, discrete group of isometries of Euclidean space, discrete subgroup of E(n)]
kind: definition
field: geometry
msc: ["20H15", "51N20"]
level: undergrad
summary: "ℝⁿ 의 강체 운동의 군이 이산이라는 것은, 유계인 집합마다 원점을 그 안으로 보내는 원소가 유한 개뿐이라는 뜻이다. 원점 대신 다른 점을 써도 같고, 모든 궤도가 유계집합과 유한 번만 만난다는 것과도 같다. 이산군에서 한 점을 고정하는 원소는 유한 개이고, 평행이동만으로 된 군에서는 덧셈군의 이산 부분군과 같은 말이다."
requires: [finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, counting-by-fibres, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, compact-metric-closed-and-bounded, archimedean-property, floor-function, invertible-matrix, operator-norm, subgroup, group-action, orbit-of-an-action, stabilizer-and-fixed-points, sqrt2-is-irrational, rigid-motion-of-rn, discrete-subgroup-has-basis, euclidean-group, isometries-as-products-of-reflections, plane-isometries-in-matrix-form, finite-isometry-group-fixes-a-point]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "1.5.1 Definitions, Exercise 1.5.3, p.33; 1.5.3 Discrete groups, Proposition 1.5.8, p.34; 3.1.3 Discrete groups, Proposition 3.1.8, p.75; 3.4.8 Flat tori, p.95; 4.4.3 Discrete groups, p.130"
    checked: original
    note: "출처는 등거리변환 전체의 리 군에서 이산인 부분군을 이산군이라 하고, Proposition 1.5.8 에서 이것이 'properly discontinuous' 한 작용과 같다고 적는다. Exercise 1.5.3 은 그것을 콤팩트 집합 K 와 g(K)가 만나는 g 가 유한 개라는 조건과 잇는다. 여기서는 위상을 쓰지 않고 점 하나의 상을 세는 조건으로 정의한다. (1)의 (iv)가 출처의 조건에서 콤팩트 집합을 유계집합으로 바꾼 것이다. Proposition 3.1.8 은 쌍곡공간의 이산군에서 안정자가 유한하고 궤도가 이산이라는 명제이다. 유클리드 공간에서 안정자에 대한 것이 (2)이고 궤도에 대한 것이 (1)의 (v)이다. p.95 는 정수 벡터만큼의 평행이동 전체가 이산 부분군이라고 적는데, 이것은 (5)에서 벡터의 군이 ℤⁿ 인 경우이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152"
    checked: original
    note: "출처는 이산이라는 조건을 따로 두지 않고, 평행이동 부분이 격자인 군을 공간군이라 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$과 평행이동은 [[euclidean-group|유클리드 군]]의 것이다. 유계는 $\mathbb{R}^n$의 [[euclidean-metric-on-rn|유클리드 거리]]로 말한 [[compact-metric-closed-and-bounded|거리공간의 유계]]이다. $\operatorname{E}(n)$의 부분군 $G$는 $g \cdot x = g(x)$로 $\mathbb{R}^n$에 [[group-action|작용]]하고, 점 $x$의 [[orbit-of-an-action|궤도]]는 $\{g(x) : g \in G\}$, [[stabilizer-and-fixed-points|안정자]]는 $G_x = \{g \in G : g(x) = x\}$이다.

**이산군.** $G$가 $\operatorname{E}(n)$의 [[subgroup|부분군]]이라 하자. $G$가 **이산**(discrete)인 것은 정확히 $\mathbb{R}^n$의 모든 유계집합 $D$에 대하여
$$
\{g \in G : g(0) \in D\}
$$
가 유한집합일 때이다. 이산인 $G$를 **강체 운동의 이산군**이라 한다.

다음이 성립한다. $G$는 $\operatorname{E}(n)$의 부분군이다.

1. (**동치 조건**) 다음은 서로 동치이다.
   - (i) $G$는 이산이다.
   - (ii) 모든 $x \in \mathbb{R}^n$과 모든 유계집합 $D$에 대하여 $\{g \in G : g(x) \in D\}$는 유한집합이다.
   - (iii) 점 $x \in \mathbb{R}^n$이 있어, 모든 유계집합 $D$에 대하여 $\{g \in G : g(x) \in D\}$는 유한집합이다.
   - (iv) 모든 유계집합 $D$에 대하여 $\{g \in G : g(D) \cap D \ne \emptyset\}$은 유한집합이다.
   - (v) 모든 $x \in \mathbb{R}^n$의 궤도는 모든 유계집합과 유한 개의 점에서만 만난다.
   - (vi) 실수 $\varepsilon > 0$이 있어 $\{g \in G : \lVert g(0) \rVert < \varepsilon\}$은 유한집합이다.
2. (**안정자**) $G$가 이산이면 모든 $x \in \mathbb{R}^n$에서 $G_x$는 유한군이다. 따라서 이산군 $G$가 유한군인 것은 정확히 $G$의 모든 원소가 고정하는 점이 있을 때이다.
3. (**부분군**) $G$가 이산이면 $G$의 모든 부분군은 이산이다.
4. (**좌표 바꾸기**) $S$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이고 $s \in \mathbb{R}^n$이며 $\psi(x) = Sx + s$라 하자. $\psi G \psi^{-1} = \{\psi \circ g \circ \psi^{-1} : g \in G\}$가 $\operatorname{E}(n)$에 포함되면, $\psi G \psi^{-1}$은 $\operatorname{E}(n)$의 부분군이고, $G$가 이산인 것은 정확히 $\psi G \psi^{-1}$이 이산일 때이다. 특히 다음 두 경우에 쓸 수 있다.
   - (i) $\psi \in \operatorname{E}(n)$이면 $\psi G \psi^{-1}$은 $G$의 켤레이다.
   - (ii) $r > 0$이 실수이고 $\psi(x) = rx$이면 $\psi G \psi^{-1} = \{(A, rb) : (A, b) \in G\}$이다.
5. (**평행이동만의 군**) $\Lambda$가 덧셈군 $\mathbb{R}^n$의 부분군이면 $\{(I, b) : b \in \Lambda\}$는 $\operatorname{E}(n)$의 부분군이고, 이것이 이산인 것은 정확히 $\Lambda$가 $\mathbb{R}^n$의 [[discrete-subgroup-has-basis|이산 부분군]]일 때이다.
6. (**유한군**) $\operatorname{E}(n)$의 유한한 부분군은 모두 이산이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^n$ the standard inner product and its norm. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$ and translations are as in "Euclidean Group". Bounded means bounded in the Euclidean metric of $\mathbb{R}^n$. A subgroup $G$ of $\operatorname{E}(n)$ acts on $\mathbb{R}^n$ by $g \cdot x = g(x)$; the orbit of a point $x$ is $\{g(x) : g \in G\}$ and its stabilizer is $G_x = \{g \in G : g(x) = x\}$.

**Discrete groups.** Let $G$ be a subgroup of $\operatorname{E}(n)$. $G$ is **discrete** exactly when for every bounded set $D$ in $\mathbb{R}^n$ the set
$$
\{g \in G : g(0) \in D\}
$$
is finite. A discrete $G$ is called a **discrete group of rigid motions**.

The following hold. Let $G$ be a subgroup of $\operatorname{E}(n)$.

1. (**Equivalent conditions**) The following are equivalent.
   - (i) $G$ is discrete.
   - (ii) For every $x \in \mathbb{R}^n$ and every bounded set $D$, the set $\{g \in G : g(x) \in D\}$ is finite.
   - (iii) There is a point $x \in \mathbb{R}^n$ such that for every bounded set $D$ the set $\{g \in G : g(x) \in D\}$ is finite.
   - (iv) For every bounded set $D$, the set $\{g \in G : g(D) \cap D \ne \emptyset\}$ is finite.
   - (v) The orbit of every $x \in \mathbb{R}^n$ meets every bounded set in only finitely many points.
   - (vi) There is a real number $\varepsilon > 0$ such that $\{g \in G : \lVert g(0) \rVert < \varepsilon\}$ is finite.
2. (**Stabilizers**) If $G$ is discrete, $G_x$ is a finite group for every $x \in \mathbb{R}^n$. Hence a discrete group $G$ is finite exactly when there is a point fixed by all elements of $G$.
3. (**Subgroups**) If $G$ is discrete, every subgroup of $G$ is discrete.
4. (**Change of coordinates**) Let $S$ be an invertible $n \times n$ matrix, $s \in \mathbb{R}^n$ and $\psi(x) = Sx + s$. If $\psi G \psi^{-1} = \{\psi \circ g \circ \psi^{-1} : g \in G\}$ is contained in $\operatorname{E}(n)$, then $\psi G \psi^{-1}$ is a subgroup of $\operatorname{E}(n)$, and $G$ is discrete exactly when $\psi G \psi^{-1}$ is discrete. In particular this applies in the following two cases.
   - (i) If $\psi \in \operatorname{E}(n)$, then $\psi G \psi^{-1}$ is a conjugate of $G$.
   - (ii) If $r > 0$ is a real number and $\psi(x) = rx$, then $\psi G \psi^{-1} = \{(A, rb) : (A, b) \in G\}$.
5. (**Groups of translations**) If $\Lambda$ is a subgroup of the additive group $\mathbb{R}^n$, then $\{(I, b) : b \in \Lambda\}$ is a subgroup of $\operatorname{E}(n)$, and it is discrete exactly when $\Lambda$ is a discrete subgroup of $\mathbb{R}^n$.
6. (**Finite groups**) Every finite subgroup of $\operatorname{E}(n)$ is discrete.
:::

## 직관

벽지 무늬에서 꽃 한 송이를 골라 봅시다. 무늬를 자기 자신에 포개는 운동마다 그 꽃은 어떤 꽃 위로 갑니다. 눈에 보이는 범위 안에 꽃은 유한 송이뿐이고, 꽃 한 송이를 제자리에 두는 운동도 몇 개뿐입니다. 그래서 고른 꽃을 눈에 보이는 범위 안에 떨어뜨리는 운동은 유한 개입니다. 이산이라는 말은 이것을 옮겨 적은 것입니다. "눈에 보이는 범위"가 유계집합 $D$이고, 고른 꽃이 원점입니다.

어느 꽃을 골라도 결론이 같다는 것이 (1)의 (ii)와 (iii)입니다. 강체 운동은 거리를 바꾸지 않으므로, 두 점은 어디로 옮겨져도 처음의 거리만큼만 떨어져 있습니다. 한 점이 멀리 가지 않으면 다른 점도 멀리 가지 못합니다.

(vi)은 원점을 원점 바로 곁으로 옮기는 원소만 세어도 된다고 말합니다. 먼 곳에 원소가 빽빽하게 몰려 있으면, 그 가운데 하나를 되돌리는 운동을 이어서 모두 원점 곁으로 가져올 수 있기 때문입니다.

조건은 두 가지를 한꺼번에 막습니다. 점들이 빽빽하게 쌓이는 것과, 한 점을 고정한 채 무한히 많은 방법으로 도는 것입니다. (1)의 (v)는 궤도만 보는 조건이어서 뒤의 것을 놓칠 것처럼 보이지만, 모든 점의 궤도를 보므로 놓치지 않습니다. 한 점의 궤도만 보면 정말로 놓칩니다. 아래 반례가 그 경우입니다.

## 증명

:::idea
모든 조건을 "$\lVert g(0) \rVert \le R$인 $g$가 유한 개"로 옮긴다. 두 점의 상 사이의 거리가 그대로라는 것이 점을 바꾸는 단계를, 강체 운동이 $n + 1$개의 점의 상으로 정해진다는 것이 궤도에서 원소로 가는 단계를 맡는다.
:::

:::hint[(1)의 (iv)]
$y$와 $g(y)$가 모두 원점에서 거리 $R$ 안에 있으면 $g(0)$은 원점에서 얼마나 멀 수 있는가?
:::

:::hint[(1)의 (vi)]
$D$를 지름이 $\varepsilon$보다 작은 칸 유한 개로 나누어라. $g_0(0)$과 $g(0)$이 같은 칸에 있으면 $g_0^{-1}g$는 원점을 어디로 보내는가?
:::

:::proof
실수 $R > 0$에 대하여 $C(R) = \{x \in \mathbb{R}^n : \lVert x \rVert \le R\}$로 둔다. $C(R)$는 유계이고, 유계집합은 모두 어떤 $C(R)$에 포함된다([[compact-metric-closed-and-bounded|거리공간의 유계]]의 (1)의 (ii), (iv)). 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1)), (i), (ii), (iii)의 조건은 모든 $R > 0$에서 $D = C(R)$에 대해 확인하면 충분하다. $g \in \operatorname{E}(n)$이고 $x$, $y \in \mathbb{R}^n$이면 $\lVert g(x) - g(y) \rVert = \lVert x - y \rVert$이다([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)).

**1의 증명.** (i)이면 (ii)임을 보인다. $g(x) \in C(R)$이면
$$
\begin{aligned}
\lVert g(0) \rVert &\le \lVert g(0) - g(x) \rVert + \lVert g(x) \rVert \\
&\le \lVert x \rVert + R
\end{aligned}
$$
이다. 따라서 $\{g \in G : g(x) \in C(R)\}$는 유한집합 $\{g \in G : g(0) \in C(\lVert x \rVert + R)\}$의 부분집합이다.

(ii)이면 $x = 0$으로 (iii)이다. (iii)의 $x$가 있다고 하자. $g(0) \in C(R)$이면 같은 계산으로 $\lVert g(x) \rVert \le \lVert x \rVert + R$이므로, $\{g \in G : g(0) \in C(R)\}$는 유한집합의 부분집합이다. 곧 (i)이다.

(i)이면 (iv)임을 보인다. $D \subseteq C(R)$이고 $y \in D$, $g(y) \in D$이면 $\lVert g(0) \rVert \le \lVert g(0) - g(y) \rVert + \lVert g(y) \rVert \le 2R$이다. 따라서 (iv)의 집합은 유한집합 $\{g \in G : g(0) \in C(2R)\}$의 부분집합이다. 거꾸로 (iv)라 하고 $D$가 유계라 하자. $D' = D \cup \{0\}$은 유계이고, $g(0) \in D$이면 $g(0) \in g(D') \cap D'$이다. 따라서 $\{g \in G : g(0) \in D\}$는 유한집합의 부분집합이다.

(ii)이면 (v)이다. $x$의 궤도와 $D$의 교집합은 유한집합 $\{g \in G : g(x) \in D\}$에서 $g$를 $g(x)$로 보내는 함수의 상이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1)).

(v)이면 (i)임을 보인다. $R > 0$이라 하고, $p_0 = 0$과 [[standard-basis|표준기저]] $p_1 = e_1, \dots, p_n = e_n$을 생각하자. $0 \le j \le n$인 $j$마다 $Y_j = \{g(p_j) : g \in G\} \cap C(R + 1)$은 (v)에 의해 유한집합이다. $g(0) \in C(R)$이면 $\lVert p_j \rVert \le 1$이므로 $\lVert g(p_j) \rVert \le \lVert g(p_j) - g(0) \rVert + R \le R + 1$이고 $g(p_j) \in Y_j$이다. $g$에 $\mathbb{R}^n$의 원소의 열 $g(p_0), \dots, g(p_n)$을 대응시키는 함수는 $\operatorname{E}(n)$에서 단사이다([[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (3)). $j$번째 항이 $Y_j$의 원소인 열은 유한 개이므로([[number-of-functions|함수의 개수]]의 (4)) $\{g \in G : g(0) \in C(R)\}$는 유한집합이다.

(i)이면 $\varepsilon = 1$로 (vi)이다. (vi)의 $\varepsilon$이 있다고 하고 $F = \{g \in G : \lVert g(0) \rVert < \varepsilon\}$이라 하자. $R > 0$이라 하고 $Z = \{g \in G : g(0) \in C(R)\}$이 유한집합임을 보인다. $K > n/\varepsilon$인 자연수 $K$를 잡고([[archimedean-property|아르키메데스 성질]]의 (1)), $g \in Z$에 $k$번째 값이 $\lfloor K g(0)_k \rfloor$인 함수 $\gamma(g) : \{1, \dots, n\} \to \mathbb{Z}$를 대응시키자. $|g(0)_k| \le R$이므로 $\gamma(g)$의 값은 정해진 유한 개의 정수 가운데 하나이고, 이런 함수는 유한 개이다([[number-of-functions|함수의 개수]]의 (3)). 그러므로 $\gamma$의 섬유가 모두 유한집합임을 보이면 $Z$는 유한집합이다([[counting-by-fibres|섬유로 나누어 세기]]의 (2)). 섬유가 공집합이면 유한집합이다. $g_0$이 섬유의 원소라 하자. $g$가 같은 섬유의 원소이면 [[floor-function|바닥 함수]]의 (1)에 의해 모든 $k$에서 $|g(0)_k - g_0(0)_k| < 1/K$이고, [[euclidean-metric-on-rn|유클리드 거리]]의 (3)에 의해 $\lVert g(0) - g_0(0) \rVert < n/K < \varepsilon$이다. $g_0^{-1}$은 거리를 보존하고 $g_0^{-1}(g_0(0)) = 0$이므로
$$
\begin{aligned}
\lVert (g_0^{-1}g)(0) \rVert &= \lVert g(0) - g_0(0) \rVert \\
&< \varepsilon
\end{aligned}
$$
이고 $g_0^{-1}g \in F$이다. 곧 섬유는 유한집합 $\{g_0 f : f \in F\}$의 부분집합이다.

**2의 증명.** $G_x = \{g \in G : g(x) \in \{x\}\}$이고 $\{x\}$는 유계이므로 (1)의 (ii)에 의해 유한집합이다. $G$의 모든 원소가 $x$를 고정하면 $G = G_x$는 유한군이다. 거꾸로 유한군에는 모든 원소가 고정하는 점이 있다([[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3)).

**3의 증명.** $H$가 $G$의 부분군이면 $\{g \in H : g(0) \in D\}$는 $\{g \in G : g(0) \in D\}$의 부분집합이다.

**4의 증명.** $g$를 $\psi g \psi^{-1}$로 보내는 함수를 $c$라 하자. $\psi$는 전단사이고 $\psi^{-1}(y) = S^{-1}y - S^{-1}s$이다. $c(g)c(h) = c(gh)$, $c(g)^{-1} = c(g^{-1})$이고 $c$는 단사이므로, 상 $G' = \psi G \psi^{-1}$은 $\operatorname{E}(n)$의 부분군이고 $c : G \to G'$은 전단사이다. $G$가 이산이라 하고 $D$가 유계라 하자. $c(g)(s) = \psi(g(\psi^{-1}(s))) = \psi(g(0))$이므로 $c(g)(s) \in D$인 것은 정확히 $g(0) \in \psi^{-1}(D)$일 때이다. $D \subseteq C(R)$이고 $q$가 $S^{-1}$이 정하는 선형사상의 [[operator-norm|연산자 노름]]이면, 그 항목의 (2)에 의해 $y \in D$에서 $\lVert \psi^{-1}(y) \rVert \le q(R + \lVert s \rVert)$이다. 따라서 $\psi^{-1}(D)$는 유계이고 $\{g' \in G' : g'(s) \in D\}$는 유한집합의 $c$에 의한 상이므로 유한집합이다. (1)의 (iii)에 의해 $G'$은 이산이다. $G = \psi^{-1}G'\psi$이고 $\psi^{-1}$도 같은 꼴의 함수이므로 거꾸로도 성립한다. (ii)의 식은 $\psi(A(r^{-1}x) + b) = Ax + rb$에서 나온다.

**5의 증명.** $b$를 $(I, b)$로 보내는 함수는 $\mathbb{R}^n$에서 평행이동 전체로의 동형사상이므로([[euclidean-group|유클리드 군]]의 (2)) $\{(I, b) : b \in \Lambda\}$는 부분군이다. $(I, b)(0) = b$이므로 $\{g : g(0) \in D\}$는 $\Lambda \cap D$와 이 함수로 일대일로 대응한다. 두 집합 가운데 하나가 유한집합이면 다른 것도 그러하고([[finite-set|유한집합]]의 (F4)), $\Lambda$가 이산 부분군이라는 정의가 모든 유계집합 $D$에서 $\Lambda \cap D$가 유한집합이라는 것이다.

**6의 증명.** 유한집합의 부분집합은 유한집합이다.
:::

## 예시와 반례

:::example[정수점으로 옮기는 운동]
$\operatorname{E}(1)$에서 $G = \{(\pm 1, k) : k \in \mathbb{Z}\}$라 합시다. $x + k$와 $-x + k$ 꼴의 운동 전체이고, 두 운동을 이은 것과 되돌린 것도 이 꼴이므로 부분군입니다. $(\pm 1, k)$는 $0$을 $k$로 보내므로 $|g(0)| \le R$인 원소는 $|k| \le R$인 정수 $k$마다 둘씩입니다. 그래서 $G$는 이산입니다. $0$의 안정자는 원소가 둘인 $\{x, -x\}$입니다.
:::

:::counterexample[궤도가 한 점인데 이산이 아닌 군]
$\operatorname{E}(2)$에서 $r = (\operatorname{Rt}(2\pi\sqrt{2}), 0)$이라 하고 $G = \{r^k : k \in \mathbb{Z}\}$라 합시다. $r^k = r^l$이면 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1)에 의해 $(k - l)\sqrt{2}$가 정수이고, [[sqrt2-is-irrational|√2 는 무리수]]이므로 $k = l$입니다. 따라서 $G$는 무한군인데 모든 원소가 $0$을 고정합니다. $\{g \in G : g(0) \in \{0\}\} = G$가 무한집합이므로 $G$는 이산이 아닙니다. 그런데 $0$의 궤도는 한 점뿐이어서 모든 유계집합과 유한 번만 만납니다. (1)의 (v)에서 "모든 $x$"를 "어떤 $x$"로 바꿀 수 없는 까닭입니다.
:::

:::counterexample[직선에 빽빽한 평행이동]
$\Lambda = \{k + l\sqrt{2} : k, l \in \mathbb{Z}\}$는 덧셈군 $\mathbb{R}^1$의 부분군입니다. $\delta = \sqrt{2} - 1$이라 하면 $0 < \delta < 1/2$이고, $\delta^2 = 1 - 2\delta$이므로 $\delta$의 거듭제곱은 모두 $\Lambda$에 듭니다. $\delta^j$는 $j$마다 서로 다르고 $0$과 $1$ 사이에 있으므로 $\Lambda$는 유계집합 안에 무한히 많은 점을 갖습니다. (5)에 의해 이 벡터만큼의 평행이동 전체의 군은 이산이 아닙니다. 여기서는 항등함수가 아닌 원소는 어떤 점도 고정하지 않습니다.
:::

## 확인 질문

:::check[$\operatorname{E}(n)$의 이산군에 드는 회전과 반사는 모두 위수가 유한한가?]
그렇습니다. 고정점이 있는 원소 $g$는 어떤 $x$의 안정자 $G_x$에 들고, (2)에 의해 $G_x$는 유한군입니다. 고정점이 없는 원소, 예를 들어 항등함수가 아닌 평행이동의 위수는 무한할 수 있습니다.
:::

:::check[$\operatorname{E}(n)$ 자신은 이산인가?]
아닙니다. $\lVert b \rVert \le 1$인 $b$마다 평행이동 $(I, b)$가 있고 이런 $b$는 무한히 많습니다. $n = 1$이어도 그렇습니다.
:::
