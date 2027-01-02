---
title: 특이 단체와 특이 사슬 복합체
title_en: Singular Simplices and the Singular Chain Complex
aliases: [특이 단체, 특이 사슬, 표준 단체, 면 사상, 아핀 단체, singular simplex, singular chain complex, standard simplex]
kind: definition
field: algebraic-topology
msc: ["55N10", "55U15"]
level: grad
summary: 표준 단체에서 위상공간으로 가는 모든 연속함수를 특이 단체라 하고, 그것들이 만드는 자유 가군에 면의 부호합으로 경계 사상을 두어 특이 사슬 복합체를 정의한다. 경계의 경계가 0이라는 것, 연속함수가 사슬 사상을 준다는 것, 아핀 단체의 경계와 경로에 대응하는 1-단체를 적는다.
requires: [module, euclidean-metric-on-rn, subspace-topology, product-topology, convex-set, free-module-on-a-set, chain-complex, chain-map-and-induced-map, sum-over-a-finite-set-in-an-abelian-group, continuous-map, continuous-path, flat-module, short-exact-sequence-of-chain-complexes, continuity-of-maps-into-rn, heine-borel-in-rn, maps-into-a-product, subspace-and-continuity, path-component]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "1 Introduction: singular simplices and chains, Definition 1.1–Theorem 1.5, pp. 4–5; 2 More about homology, Example 2.1, pp. 7–9"
    checked: original
    note: "출처는 계수를 정수로만 두고, 특이 n-단체의 집합을 Sin_n(X), 사슬군을 S_n(X), 면 사상을 d^i, 경계를 d 로 쓴다. 이 항목은 가환환 R 계수로 쓰고 Sing_p(X), C_p(X; R), δ^p_i, ∂_p 로 적는다. Theorem 1.5 의 증명은 숙제로 남긴다('We’ll leave the verification of this important result as a homework problem'). (1)과 (2)의 증명을 여기에 적었다. f∗ 가 면 사상과 맞바뀐다는 것은 8쪽의 네모꼴로 적고 9쪽 첫머리의 식으로 확인한다. 반례 '뒤집은 경로와 −1배한 경로'는 Example 2.1 의 앞부분과, 예시 '상수 단체도 단체이다'는 8쪽의 한 점의 계산과 같은 발상이다."
  - ref: chen-napkin
    loc: "Singular homology 장, Simplices and boundaries 절과 The singular homology groups 절, tex/homology/singular.tex:11–201; Geometry of chain complexes 소절, Lemma [Map of space ⟹ map of singular chain complexes], tex/homology/singular.tex:563–575"
    checked: original
    note: "출처도 단체를 연속함수로 정의하고 면을 [v_0, …, v̂_i, …, v_n] 으로 쓴다. (2)에 해당하는 정리(112–120 행)의 계산과, 연속함수가 사슬 사상을 준다는 보조정리에서 네모꼴이 맞바뀐다는 확인을 독자에게 맡긴다. 예시 '삼각형의 경계를 두 번'은 90–109 행의 예와 같은 계산이다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:14 (standard_simplex), 155 (singular_simplex), 178 (singular_face), 266 (chain_boundary), 589 (chain_boundary_boundary), 815 (chain_boundary_chain_map), 1024 (oriented_simplex), 1108 (singular_face_oriented_simplex)"
    checked: original
    note: "형식 증명은 정수 계수이다. 589 행이 (2), 815 행이 (3)의 사슬 사상이라는 부분, 1024 행의 oriented_simplex 가 아핀 단체이고 1108 행이 그 면이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. $p$는 정수이고 $N$은 자연수이다. $\mathbb{R}^N$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, $\mathbb{R}$에는 보통 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을, 두 공간의 곱집합에는 [[product-topology|곱위상]]을 준다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, $\mathbb{R}$의 볼록집합도 포함한다. $R^{(X)}$, 한 점의 함수 $e_x$, 함수 $h$가 주는 $h_\sharp$은 [[free-module-on-a-set|집합 위의 자유 가군]]의 것이다. 사슬 복합체는 [[chain-complex|R-가군의 사슬 복합체]]의 것, 사슬 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**표준 단체.** 정수 $p \ge 0$에 대하여
$$
\begin{aligned}
\Delta^p = \{&t \in \mathbb{R}^{p+1} : \text{모든 } i \text{에서} \\
&t_i \ge 0,\ \ t_0 + \cdots + t_p = 1\}
\end{aligned}
$$
을 **표준 $p$-단체**(standard simplex)라 한다. 이 강의에서 $\Delta^p$의 점의 좌표는 $0$부터 번호를 매겨 $t = (t_0, \dots, t_p)$로 쓴다. 곧 $t_i$는 $t$의 $i + 1$번째 성분이다. $0 \le i \le p$에서 $t_i = 1$인 점을 $v_i$로 쓰고 $\Delta^p$의 **$i$번째 꼭짓점**이라 한다. $\Delta^p$의 항등함수를 $\iota_p$로 쓴다.

**아핀 단체.** $W$가 $\mathbb{R}^N$이나 $\mathbb{R}$의 볼록집합이고 $w_0, \dots, w_p \in W$이면
$$
\begin{aligned}
&[w_0, \dots, w_p] : \Delta^p \to W, \\
&[w_0, \dots, w_p](t) = \sum_{i=0}^{p} t_i w_i
\end{aligned}
$$
를 꼭짓점이 $w_0, \dots, w_p$인 **아핀 단체**(affine simplex)라 한다. 점 $w_i$는 겹쳐도 된다. $W'$도 그런 볼록집합이면 $W \times W'$의 점의 열 $(w_0, w_0'), \dots, (w_p, w_p')$에 대하여, $t$를 $\bigl([w_0, \dots, w_p](t), [w_0', \dots, w_p'](t)\bigr)$로 보내는 함수를 $[(w_0, w_0'), \dots, (w_p, w_p')]$으로 쓰고 이것도 아핀 단체라 한다.

**면 사상.** $p \ge 1$이고 $0 \le i \le p$이면, $v_0, \dots, v_p$에서 $v_i$를 뺀 열의 아핀 단체
$$
\begin{aligned}
&\delta^p_i : \Delta^{p-1} \to \Delta^p, \\
&\delta^p_i(t) = (t_0, \dots, t_{i-1}, \\
&\qquad\qquad 0, t_i, \dots, t_{p-1})
\end{aligned}
$$
을 $i$번째 **면 사상**(face map)이라 한다.

**특이 단체와 특이 사슬.** $X$가 위상공간이고 $p \ge 0$일 때, [[continuous-map|연속함수]] $\sigma : \Delta^p \to X$를 $X$의 **특이 $p$-단체**(singular simplex)라 하고 그 전체의 집합을 $\operatorname{Sing}_p(X)$로 쓴다. $p \ge 0$이면 $C_p(X; R) = R^{(\operatorname{Sing}_p(X))}$, $p < 0$이면 $C_p(X; R)$는 영가군으로 두고, 그 원소를 $X$의 ($R$ 계수) **특이 $p$-사슬**(singular chain)이라 한다. $\sigma \in \operatorname{Sing}_p(X)$에 대한 $e_\sigma \in C_p(X; R)$를 줄여 $\sigma$로 쓴다. 특이 $0$-단체 $\sigma$는 점 $\sigma(v_0) \in X$와 같은 것으로 보고, $X$의 점 $x$를 $C_0(X; R)$의 원소로도 쓴다. $R = \mathbb{Z}$이면 $C_p(X)$로 줄여 쓴다.

**경계 사상.** $p \ge 1$이면 모든 $\sigma \in \operatorname{Sing}_p(X)$에서
$$
\partial_p \sigma = \sum_{i=0}^{p} (-1)^i\, (\sigma \circ \delta^p_i)
$$
인 $R$-준동형 $\partial_p : C_p(X; R) \to C_{p-1}(X; R)$를 두고, $p \le 0$이면 $\partial_p$는 영 준동형으로 둔다. 번호가 분명하면 $\partial$로 쓴다.

**연속함수와 경로.** $f : X \to Y$가 연속이면 $p \ge 0$에서 $\sigma$를 $f \circ \sigma$로 보내는 함수 $\operatorname{Sing}_p(X) \to \operatorname{Sing}_p(Y)$가 주는 준동형을 $f_\sharp : C_p(X; R) \to C_p(Y; R)$로 쓰고, $p < 0$이면 영 준동형으로 둔다. $X$의 [[continuous-path|연속 경로]] $\gamma$에 대하여 $\hat\gamma(t) = \gamma(t_1)$로 정한 $\hat\gamma : \Delta^1 \to X$를 $\gamma$가 주는 $1$-단체라 한다.

다음이 성립한다. $X$, $Y$, $Z$는 위상공간이다.

1. (면의 관계) $\Delta^p$는 볼록이고 콤팩트하며, 아핀 단체와 면 사상은 연속이다. $p \ge 2$이고 $0 \le i < j \le p$이면
   $$
   \delta^p_j \circ \delta^{p-1}_i = \delta^p_i \circ \delta^{p-1}_{j-1}
   $$
   이다.
2. (경계의 경계) 모든 정수 $p$에서 $\partial_{p-1} \circ \partial_p$는 영 준동형이다. 따라서 $C_p(X; R)$와 $\partial_p$는 사슬 복합체이다. 이것을 $X$의 ($R$ 계수) **특이 사슬 복합체**라 하고 $C(X; R)$로 쓴다.
3. (연속함수) $f : X \to Y$가 연속이면 $f_\sharp : C(X; R) \to C(Y; R)$는 사슬 사상이다. $(i_X)_\sharp$는 항등 사슬 사상이고, $g : Y \to Z$도 연속이면 $(g \circ f)_\sharp = g_\sharp \circ f_\sharp$이다.
4. (아핀 단체) $p \ge 1$이고 $w_0, \dots, w_p$가 위와 같은 $W$나 $W \times W'$의 점이면
   $$
   \begin{aligned}
   &\partial [w_0, \dots, w_p] \\
   &= \sum_{i=0}^{p} (-1)^i [w_0, \dots, \widehat{w_i}, \dots, w_p]
   \end{aligned}
   $$
   이다. $\widehat{w_i}$는 $w_i$를 뺀다는 뜻이다.
5. (평탄, 부분공간) $C_p(X; R)$는 [[flat-module|평탄 가군]]이다. $A \subseteq X$이고 $j : A \to X$가 포함함수이면 $j_\sharp : C_p(A; R) \to C_p(X; R)$는 단사이고, 그 상은 $\sigma(\Delta^p) \subseteq A$인 단체 $\sigma$들이 생성한 부분가군이다. 이 단사로 $C_p(A; R)$를 $C_p(X; R)$의 부분가군으로 본다. 그러면 $C(A; R)$는 [[short-exact-sequence-of-chain-complexes|부분 사슬 복합체]]이고, $A, B \subseteq X$이면 $C_p(A; R) \cap C_p(B; R) = C_p(A \cap B; R)$이다. $C_p(\emptyset; R)$는 영가군이다.
6. (경로) $\gamma$를 $\hat\gamma$로 보내는 함수는 $X$의 연속 경로 전체에서 $\operatorname{Sing}_1(X)$로의 전단사이고, $\partial_1 \hat\gamma = \gamma(1) - \gamma(0)$이다. $f : X \to Y$가 연속이면 $f_\sharp(\hat\gamma)$는 $f \circ \gamma$가 주는 $1$-단체이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $N$ a natural number. Subsets of $\mathbb{R}^N$ and $\mathbb{R}$ carry the subspace topology and products the product topology.

**Standard simplices.** For $p \ge 0$ the **standard $p$-simplex** is $\Delta^p = \{t \in \mathbb{R}^{p+1} : t_i \ge 0 \text{ for all } i,\ t_0 + \cdots + t_p = 1\}$. In this course the coordinates of a point of $\Delta^p$ are numbered from $0$, so $t_i$ is the $(i+1)$-st component. The point with $t_i = 1$ is the **$i$-th vertex** $v_i$. The identity map of $\Delta^p$ is denoted $\iota_p$.

**Affine simplices.** If $W$ is a convex subset of $\mathbb{R}^N$ or of $\mathbb{R}$ and $w_0, \dots, w_p \in W$, the map $[w_0, \dots, w_p] : \Delta^p \to W$, $t \mapsto \sum t_i w_i$, is the **affine simplex** with vertices $w_0, \dots, w_p$; the points may coincide. For a second such convex set $W'$ and points $(w_i, w_i')$ of $W \times W'$, the map sending $t$ to $([w_0, \dots, w_p](t), [w_0', \dots, w_p'](t))$ is written $[(w_0, w_0'), \dots, (w_p, w_p')]$ and is also called an affine simplex.

**Face maps.** For $p \ge 1$ and $0 \le i \le p$ the $i$-th **face map** $\delta^p_i : \Delta^{p-1} \to \Delta^p$ is the affine simplex on $v_0, \dots, v_p$ with $v_i$ omitted; it inserts a $0$ at position $i$.

**Singular simplices and chains.** For a topological space $X$ and $p \ge 0$, a continuous map $\sigma : \Delta^p \to X$ is a **singular $p$-simplex** of $X$, and $\operatorname{Sing}_p(X)$ is the set of all of them. Put $C_p(X; R) = R^{(\operatorname{Sing}_p(X))}$ for $p \ge 0$ and let $C_p(X; R)$ be the zero module for $p < 0$; its elements are the **singular $p$-chains** with coefficients in $R$. The basis element $e_\sigma$ is written $\sigma$. A singular $0$-simplex $\sigma$ is identified with the point $\sigma(v_0)$, and a point $x$ of $X$ is also written for the corresponding element of $C_0(X; R)$. For $R = \mathbb{Z}$ we write $C_p(X)$.

**Boundary.** For $p \ge 1$ let $\partial_p : C_p(X; R) \to C_{p-1}(X; R)$ be the $R$-homomorphism with $\partial_p \sigma = \sum_{i=0}^{p} (-1)^i (\sigma \circ \delta^p_i)$; for $p \le 0$ let $\partial_p$ be zero. We write $\partial$ when the index is clear.

**Continuous maps and paths.** A continuous $f : X \to Y$ gives $f_\sharp : C_p(X; R) \to C_p(Y; R)$, the homomorphism sending $\sigma$ to $f \circ \sigma$ (zero for $p < 0$). A continuous path $\gamma$ in $X$ gives the $1$-simplex $\hat\gamma(t) = \gamma(t_1)$.

The following hold, where $X$, $Y$, $Z$ are topological spaces.

1. (Relations between faces) $\Delta^p$ is convex and compact, and affine simplices and face maps are continuous. If $p \ge 2$ and $0 \le i < j \le p$, then $\delta^p_j \circ \delta^{p-1}_i = \delta^p_i \circ \delta^{p-1}_{j-1}$.
2. (Boundary of a boundary) $\partial_{p-1} \circ \partial_p = 0$ for every integer $p$. Hence $C_p(X; R)$ and $\partial_p$ form a chain complex, the **singular chain complex** $C(X; R)$ of $X$ with coefficients in $R$.
3. (Continuous maps) If $f : X \to Y$ is continuous, $f_\sharp : C(X; R) \to C(Y; R)$ is a chain map. $(i_X)_\sharp$ is the identity chain map, and $(g \circ f)_\sharp = g_\sharp \circ f_\sharp$ for continuous $g : Y \to Z$.
4. (Affine simplices) If $p \ge 1$ and $w_0, \dots, w_p$ are points of $W$ or $W \times W'$ as above, then $\partial [w_0, \dots, w_p] = \sum_{i=0}^{p} (-1)^i [w_0, \dots, \widehat{w_i}, \dots, w_p]$, where $\widehat{w_i}$ means that $w_i$ is omitted.
5. (Flatness, subspaces) $C_p(X; R)$ is a flat module. If $A \subseteq X$ and $j : A \to X$ is the inclusion, then $j_\sharp : C_p(A; R) \to C_p(X; R)$ is injective and its image is the submodule generated by the simplices $\sigma$ with $\sigma(\Delta^p) \subseteq A$. Through this injection we regard $C_p(A; R)$ as a submodule of $C_p(X; R)$. Then $C(A; R)$ is a subcomplex, and $C_p(A; R) \cap C_p(B; R) = C_p(A \cap B; R)$ for $A, B \subseteq X$. $C_p(\emptyset; R)$ is the zero module.
6. (Paths) Sending $\gamma$ to $\hat\gamma$ is a bijection from the continuous paths in $X$ to $\operatorname{Sing}_1(X)$, and $\partial_1 \hat\gamma = \gamma(1) - \gamma(0)$. For continuous $f : X \to Y$, $f_\sharp(\hat\gamma)$ is the $1$-simplex given by $f \circ \gamma$.
:::

## 직관

단체 호몰로지는 공간을 유한 개의 단체로 나누어 놓고 시작합니다. 나누는 방법을 정해야 하고, 나눌 수 없는 공간도 있습니다. 여기서는 방향을 바꿉니다. 공간을 나누는 대신, 표준 단체를 공간 안으로 보내는 연속함수를 **모두** 모읍니다. 접혀도 되고 한 점으로 찌그러져도 되기에 이름에 "특이"가 붙습니다. 사슬군은 어마어마하게 커지지만 고를 것이 하나도 없으므로, 공간만 주어지면 복합체가 바로 정해지고 연속함수는 합성만으로 사슬 사상이 됩니다. 앞 강의의 단체 호몰로지에서는 연속함수를 단체 사상으로 근사해야 했습니다.

경계는 꼭짓점을 하나씩 뺀 면들의 부호합입니다. 삼각형이면 $[v_1, v_2] - [v_0, v_2] + [v_0, v_1]$이고, 이것은 변을 한 방향으로 도는 것을 적은 것입니다. 면의 면을 두 번 세면 한 번은 $+$로, 한 번은 $-$로 나타나 지워집니다. (1)의 식이 그 두 번을 짝짓습니다.

사슬은 단체들의 형식적인 합입니다. 두 경로를 이은 것과 두 경로를 더한 것은 사슬로는 다르고, 뒤집은 경로는 $-1$배한 경로와 다릅니다. 이런 차이는 호몰로지로 넘어갈 때 없어집니다.

## 성질의 증명

:::proof
**(1).** $\Delta^p$는 $\mathbb{R}^{p+1}$의 부분집합이고, $t_i \ge 0$과 $\sum t_i = 1$은 볼록 결합으로 보존되므로 볼록이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 $t_i$와 $\sum t_i$는 연속이므로 $\Delta^p$는 닫힌집합이고, 모든 좌표가 $0$ 이상 $1$ 이하라 유계이므로 [[heine-borel-in-rn|ℝⁿ의 하이네–보렐 정리]]에 의해 콤팩트하다. $\sum t_i w_i$가 $W$에 든다는 것은 $p$에 대한 귀납으로 안다. $p = 0$이면 $w_0$이다. $p \ge 1$이고 $t_p = 1$이면 값은 $w_p$이고, $t_p < 1$이면 값은
$$
(1 - t_p) \sum_{i=0}^{p-1} \frac{t_i}{1 - t_p}\, w_i + t_p w_p
$$
로, 귀납 가정에 의해 $W$의 점인 합과 $w_p$의 볼록 결합이다. $[w_0, \dots, w_p]$의 성분은 좌표의 상수배의 합이므로 같은 항목의 (1), (2)에 의해 연속이다. $W \times W'$의 경우는 [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)이다. 면 사상은 아핀 단체이다.

$t \in \Delta^{p-2}$라 하자. $\delta^p_j(\delta^{p-1}_i(t))$의 좌표는 $u = \delta^{p-1}_i(t)$의 $j$번째 자리에 $0$을 끼운 것이다. $i < j$이므로 그 $k$번째 좌표는 $k < i$이면 $t_k$, $k = i$이면 $0$, $i < k < j$이면 $t_{k-1}$, $k = j$이면 $0$, $k > j$이면 $t_{k-2}$이다. $\delta^p_i(\delta^{p-1}_{j-1}(t))$는 $t$의 $j - 1$번째 자리에 $0$을 끼운 뒤 $i$번째 자리에 $0$을 끼운 것이다. $i \le j - 1$이므로 뒤에 끼운 $0$은 앞의 $0$을 $j$번째로 한 칸 밀고, 다섯 경우의 좌표가 위와 같다.

**(2).** $p \le 1$이면 $\partial_{p-1}$이 영 준동형이다. $p \ge 2$이면 $\sigma \in \operatorname{Sing}_p(X)$에서만 보면 된다. 짝 $(j, i)$, $0 \le j \le p$, $0 \le i \le p - 1$ 전체의 집합을 $i < j$인 것의 집합 $P$와 $i \ge j$인 것의 집합 $Q$로 나누면
$$
\begin{aligned}
\partial\partial\sigma
&= \sum_{(j,i) \in P} (-1)^{i+j} \sigma \circ \delta^p_j \circ \delta^{p-1}_i \\
&\quad + \sum_{(j,i) \in Q} (-1)^{i+j} \sigma \circ \delta^p_j \circ \delta^{p-1}_i
\end{aligned}
$$
이다. $(j, i) \in P$를 $(i, j - 1)$로 보내는 함수는 $P$에서 $Q$로의 전단사이고, 거꾸로는 $(j', i')$을 $(i' + 1, j')$으로 보낸다. (1)에 의해 대응하는 두 항의 함수는 같고, 부호는 $(-1)^{i+j}$과 $(-1)^{i+j-1}$로 반대이다. 그러므로 합은 $0$이다.

**(3).** $p \ge 1$이면 $f \circ (\sigma \circ \delta^p_i) = (f \circ \sigma) \circ \delta^p_i$이므로 $f_\sharp(\partial\sigma) = \partial(f_\sharp\sigma)$이고, $p \le 0$이면 두 쪽이 모두 영 준동형이다. 항등과 합성은 집합 위의 자유 가군의 (7)이다.

**(4).** $[w_0, \dots, w_p] \circ \delta^p_i$는 $t \in \Delta^{p-1}$을 $\sum_{k < i} t_k w_k + \sum_{k \ge i} t_k w_{k+1}$로 보낸다. 이것은 $w_i$를 뺀 열의 아핀 단체이다. $W \times W'$에서는 성분마다 같다.

**(5).** 평탄 가군의 (3)에 의해 $R^{(\operatorname{Sing}_p(X))}$는 평탄하고, 영가군도 평탄하다. $\sigma$를 $j \circ \sigma$로 보내는 함수는 단사이고, [[subspace-and-continuity|부분공간 위상과 연속]]에 의해 그 상은 $\sigma(\Delta^p) \subseteq A$인 특이 단체 전체이다. 그러므로 $j_\sharp$는 서로 다른 $e_\sigma$를 서로 다른 $e_{j \circ \sigma}$로 보내 단사이고(집합 위의 자유 가군의 (2)), 상은 말한 부분가군, 곧 [[free-module-on-a-set|받침]]이 그런 단체로만 이루어진 사슬 전체이다. $\partial$가 이 부분가군을 지킨다는 것은 (3)이다. 두 부분가군의 교집합은 받침의 단체의 상이 $A$에도 $B$에도 드는 사슬 전체이다. $\Delta^p \ne \emptyset$이므로 $\operatorname{Sing}_p(\emptyset) = \emptyset$이다.

**(6).** $t$를 $t_1$로 보내는 $\Delta^1 \to [0, 1]$과 $s$를 $(1 - s, s)$로 보내는 $[0, 1] \to \Delta^1$은 연속이고 서로의 역함수이다. 그래서 $\hat\gamma$의 원상은 $s$를 $\sigma(1 - s, s)$로 보내는 경로 하나이다. $\hat\gamma \circ \delta^1_0$은 점 $\hat\gamma(0, 1) = \gamma(1)$, $\hat\gamma \circ \delta^1_1$은 점 $\hat\gamma(1, 0) = \gamma(0)$이다. 마지막 말은 $f \circ \hat\gamma = \widehat{f \circ \gamma}$이다.
:::

## 예시와 반례

:::example[삼각형의 경계를 두 번]
$\iota_2 = [v_0, v_1, v_2]$이면 (4)에 의해
$$
\partial \iota_2 = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]
$$
이고, 한 번 더 하면 $(v_2 - v_1) - (v_2 - v_0) + (v_1 - v_0) = 0$입니다. 점 셋이 각각 한 번은 $+$로, 한 번은 $-$로 나왔습니다.
:::

:::example[상수 단체도 단체이다]
$X$의 점 $x$에 대하여 모든 값이 $x$인 $c^p_x : \Delta^p \to X$도 특이 단체입니다. 모든 면이 $c^{p-1}_x$이므로 $\partial c^p_x$는 $p$가 $2$ 이상인 짝수이면 $c^{p-1}_x$이고 홀수이면 $0$입니다. 한 점으로 찌그러진 단체를 버리지 않기 때문에 짝수 차원에서 경계가 $0$이 아닌 것이 나옵니다. 단체 복합체에서는 $p$-단체의 꼭짓점이 모두 다른 $p + 1$개여야 하므로 이런 단체가 없습니다.
:::

:::counterexample[뒤집은 경로와 −1배한 경로]
$X = [0, 1]$이고 $\gamma(s) = s$라 합시다. $\gamma^-(s) = 1 - s$이고 $\hat\gamma$와 $\widehat{\gamma^-}$는 서로 다른 특이 단체이므로 $C_1(X; R)$에서 $\hat\gamma + \widehat{\gamma^-} \ne 0$입니다. 경계는 $\partial(\hat\gamma + \widehat{\gamma^-}) = (1 - 0) + (0 - 1)$이고 이 식의 $0$과 $1$은 $X$의 점이며, 합은 $C_0(X; R)$의 영원입니다. 사슬로는 다르지만 경계는 서로 지워집니다.
:::

## 확인 질문

:::check[합집합의 사슬]
$X = A \cup B$이면 $C_1(X; R) = C_1(A; R) + C_1(B; R)$입니까?

---

아닐 수 있습니다. $X = [0, 1]$, $A = [0, \tfrac{2}{3}]$, $B = [\tfrac{1}{3}, 1]$이면 $\gamma(s) = s$가 주는 $1$-단체의 상은 $A$에도 $B$에도 들지 않습니다. 오른쪽의 원소는 받침의 단체마다 상이 $A$나 $B$에 들어야 하므로 $\hat\gamma$는 오른쪽에 없습니다. 교집합은 (5)처럼 잘 맞지만 합집합은 그렇지 않습니다.
:::

:::check[이산 공간의 1-사슬]
$X$가 이산위상을 준 공간이면 $\partial_1$은 무엇입니까?

---

영 준동형입니다. [[path-component|경로 성분]]의 (11)의 (i)에 의해 경로 성분이 한 점씩이므로 연속 경로는 상수뿐이고, (6)에 의해 $\partial_1\hat\gamma = \gamma(1) - \gamma(0) = 0$입니다.
:::
