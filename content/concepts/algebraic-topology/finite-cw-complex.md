---
title: 유한 CW 복합체
title_en: Finite CW Complexes
aliases: [CW 복합체, 세포 복합체, 세포 구조, 특성 사상, 붙임 사상, 뼈대, 부분 복합체, 세포 붙이기, CW complex, cell complex, characteristic map, attaching map, skeleton, subcomplex]
kind: definition
field: algebraic-topology
msc: ["57Q05", "55N10"]
level: grad
summary: 공을 차원이 낮은 것부터 유한 개 붙여 만든 하우스도르프 공간을 유한 CW 복합체라 한다. 닫힌집합과 연속함수를 공에서 판정하는 법, 뼈대와 부분 복합체, 세포를 하나 더 붙이는 법, 세포의 중심을 뺀 공간의 변형 수축, 곱의 세포 구조를 증명하고 구면과 단체 복합체의 실현에 세포 구조를 준다.
requires: [singular-homology-of-balls-and-spheres, hausdorff-space, continuous-map, closed-set, subspace-topology, product-topology, compact-space, unit-sphere-in-rn, interior-and-closure, homeomorphism, deformation-retraction, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, hausdorff-subspace-and-product, product-of-compact-spaces, pasting-lemma, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, quotient-map, metric-space-is-hausdorff, continuity-of-maps-into-rn, max-metric-and-product-topology, singular-simplex-and-chain-complex, geometric-realization, realization-is-compact-hausdorff, seven-vertex-torus-complex]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "14 CW-complexes, pp. 37–39 (Example 14.4, p. 38; Theorem 14.8, p. 39); 15 CW-complexes II, Definition 15.1–Remark 15.4, p. 40; 48 Examples of CW-complexes, Definition 48.1, p. 151"
    checked: original
    note: "출처는 세포가 무한히 많은 것까지 밀어내기(pushout)로 정의하고, 하우스도르프라는 것과 유한 복합체가 콤팩트라는 것을 증명 없이 적는다. 이 항목은 세포가 유한 개일 때만 다루고, 하우스도르프를 정의에 넣어 (4)에서 세포를 붙여도 유지된다는 것을 증명한다. (2)의 합집합과 교집합은 Remark 15.4, 구면의 두 세포 구조는 40쪽 Remark 15.4 아래의 문단들, 곱의 뼈대는 151쪽에 있다. 예시 '원환면'의 세포의 수는 38쪽에서 원 두 개를 붙인 공간에 2-세포 하나를 붙여 만든 것(Example 14.6)과 같다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, Cross product on cellular homology 소절, tex/homology/cup-product.tex:753–766"
    checked: original
    note: "두 CW 복합체의 곱에서 세포의 곱이 세포가 된다는 것을 증명 없이 적고, 두 선분의 곱을 예로 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $k$는 정수이다. $\mathbb{B}^n$($n \ge 0$)과 $\mathbb{S}^{n-1}$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 것이고, 한 점 공간 $\mathbb{B}^0$의 점을 $0$, 그 노름을 $0$으로 쓴다. 따라서 $\mathbb{S}^{-1} = \emptyset$이다. $\rho(x) = \lVert x \rVert^{-1}x$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이고, 부분집합에는 [[subspace-topology|부분공간 위상]]을, 곱집합에는 [[product-topology|곱위상]]을 준다.
$$
\mathring{\mathbb{B}}^n = \mathbb{B}^n - \mathbb{S}^{n-1}
$$
을 **열린 공**이라 한다. $\mathring{\mathbb{B}}^0 = \mathbb{B}^0$은 한 점이다.

**세포 구조.** $X$가 하우스도르프 공간이고 $N \ge 0$, $n_1, \dots, n_N \ge 0$이 정수라 하자. [[continuous-map|연속함수]] $\Phi_j : \mathbb{B}^{n_j} \to X$($1 \le j \le N$)에서 $\mathsf{e}_j = \Phi_j(\mathring{\mathbb{B}}^{n_j})$로 둔다. 다음 셋이 성립하면 열 $(\Phi_1, \dots, \Phi_N)$을 $X$의 **세포 구조**(cell structure)라 한다.

- (가) 모든 $j$에서 $\Phi_j$를 $\mathring{\mathbb{B}}^{n_j}$로 제한한 것은 단사이다.
- (나) $X$의 모든 점은 $\mathsf{e}_1, \dots, \mathsf{e}_N$ 가운데 정확히 하나에 든다.
- (다) 모든 $j$에서 $\Phi_j(\mathbb{S}^{n_j-1})$은 $n_i < n_j$인 $\mathsf{e}_i$들의 합집합에 든다.

세포 구조를 하나 정해 둔 하우스도르프 공간을 **유한 CW 복합체**(finite CW complex)라 한다. $\mathsf{e}_j$를 차원이 $n_j$인 **세포** 또는 $n_j$-세포(cell), $\Phi_j$를 그 **특성 사상**(characteristic map), $\Phi_j$를 $\mathbb{S}^{n_j-1}$로 제한한 것을 그 **붙임 사상**(attaching map)이라 한다. $N = 0$이면 $X = \emptyset$이다.

**뼈대와 부분 복합체.** 차원이 $k$ 이하인 세포 전체의 합집합을 $X_k$로 쓰고 $X$의 **$k$-뼈대**(skeleton)라 한다. $k < 0$이면 $X_k = \emptyset$이다. 번호의 집합 $J \subseteq \{1, \dots, N\}$에 대한 $A = \bigcup_{j \in J} \mathsf{e}_j$가 모든 $j \in J$에서 $\Phi_j(\mathbb{B}^{n_j}) \subseteq A$를 만족하면 $A$를 $X$의 **부분 복합체**(subcomplex)라 한다.

$X$, $Y$가 유한 CW 복합체일 때 다음이 성립한다.

1. (닫힌집합과 연속) $\Phi_j(\mathbb{B}^{n_j})$는 콤팩트한 닫힌집합이고 $\mathsf{e}_j$의 [[interior-and-closure|폐포]]이다. $X$는 [[compact-space|콤팩트]]하다.
   - (i) $F \subseteq X$가 닫힌집합인 것은 정확히 모든 $j$에서 $\Phi_j^{-1}(F)$가 $\mathbb{B}^{n_j}$의 닫힌집합일 때이다.
   - (ii) $Z$가 위상공간일 때 함수 $f : X \to Z$가 연속인 것은 정확히 모든 $j$에서 $f \circ \Phi_j$가 연속일 때이다.
2. (부분 복합체) 세포들의 합집합 $A$가 부분 복합체인 것은 정확히 $A$가 닫힌집합일 때이다. 부분 복합체 $A$는 거기에 든 세포의 특성 사상으로 유한 CW 복합체이고 $A_k = A \cap X_k$이다. 모든 $X_k$는 부분 복합체이고, 두 부분 복합체의 합집합과 교집합도 부분 복합체이다.
3. (세포의 위상) 모든 $j$에서 $\Phi_j$는 $\mathring{\mathbb{B}}^{n_j}$에서 $\mathsf{e}_j$로의 [[homeomorphism|위상동형사상]]을 준다. $A \subseteq B$가 부분 복합체이고 $B - A$에 드는 세포의 차원이 모두 $k$이면, $B - A$에 드는 세포는 모두 $B$의 열린집합이다. 특히 $k$-세포는 $X_k$에서 열려 있고, $X_0$은 점이 유한 개인 이산공간이다.
4. (세포 붙이기) $k \ge 0$이고 $\varphi : \mathbb{S}^{k-1} \to X$가 연속이며 $\varphi(\mathbb{S}^{k-1}) \subseteq X_{k-1}$이라 하자. $X$와 $\mathring{\mathbb{B}}^k$의 서로소 합집합을 $X \cup_\varphi \mathbb{B}^k$로 쓰고, $\mathbb{S}^{k-1}$에서는 $\varphi$, $\mathring{\mathbb{B}}^k$에서는 포함함수인 함수를 $\Phi : \mathbb{B}^k \to X \cup_\varphi \mathbb{B}^k$로 쓴다. $F \cap X$가 $X$에서 닫혀 있고 $\Phi^{-1}(F)$가 $\mathbb{B}^k$에서 닫혀 있는 $F$ 전체를 닫힌집합으로 하는 위상을 주면 다음이 성립한다.
   - (i) $X \cup_\varphi \mathbb{B}^k$는 하우스도르프 공간이고 $X$의 위상은 부분공간 위상과 같다. $X$의 특성 사상들 뒤에 $\Phi$를 더한 것은 세포 구조이고, $X$는 부분 복합체이다.
   - (ii) (알아보기) $Z$가 하우스도르프 공간이고 $g : X \to Z$가 연속인 단사, $\Psi : \mathbb{B}^k \to Z$가 연속이며, $\mathbb{S}^{k-1}$에서 $\Psi = g \circ \varphi$이고, $\Psi$가 $\mathring{\mathbb{B}}^k$를 $Z - g(X)$로 전단사로 보낸다고 하자. 그러면 $X$에서 $g$, $\mathring{\mathbb{B}}^k$에서 $\Psi$인 함수는 위상동형사상 $X \cup_\varphi \mathbb{B}^k \to Z$이다.
5. (중심을 뺀 공간) $k \ge 1$이고 $A \subseteq B$가 부분 복합체이며 $B - A$에 드는 세포의 차원이 모두 $k$라 하자. $D$가 그 세포들의 중심 $\Phi_j(0)$ 전체의 집합이면, $D$는 $B$의 닫힌집합이고 $B - D$는 $A$로 [[deformation-retraction|변형 수축된다]].
6. (곱) $X \times Y$는 유한 CW 복합체이다. 세포는 $X$의 세포 $\mathsf{e}$와 $Y$의 세포 $\mathsf{e}'$의 곱 $\mathsf{e} \times \mathsf{e}'$이고, 그 차원은 두 차원의 합이다.
7. (구면) $n \ge 1$이라 하자. 아래의 둘은 각각 $\mathbb{S}^n$의 세포 구조이다.
   - (i) (세포 둘) $\psi_n : \mathbb{B}^n \to \mathbb{S}^n$을
     $$
     \begin{aligned}
     \psi_n(x) = \bigl(&2\sqrt{1 - \lVert x \rVert^2}\;x, \\
     &2\lVert x \rVert^2 - 1\bigr)
     \end{aligned}
     $$
     로 정하면 $\psi_n(\mathbb{S}^{n-1}) = \{e_{n+1}\}$이고, $\psi_n$은 $\mathring{\mathbb{B}}^n$을 $\mathbb{S}^n - \{e_{n+1}\}$로 전단사로 보낸다. 세포는 점 $e_{n+1}$과 그 여집합이다.
   - (ii) (차원마다 둘) $0 \le k \le n$과 $s \in \{1, -1\}$마다
     $$
     \begin{aligned}
     &\Phi^{s}_k(x) \\
     &= \bigl(x,\ s\sqrt{1 - \lVert x \rVert^2}, \\
     &\qquad 0, \dots, 0\bigr)
     \end{aligned}
     $$
     인 $\Phi^{s}_k : \mathbb{B}^k \to \mathbb{S}^n$. $k = 0$이면 $\Phi^s_0(0) = s e_1$이다. $0 \le k \le n$에서 $k$-뼈대는 $k + 1$번째 뒤의 좌표가 모두 $0$인 점 전체이다.
8. (단체 복합체의 실현) $p \ge 0$이고 $t \in \Delta^p$일 때 $\nu(t) = 1 - (p + 1)\min_i t_i$로 두자. $b$가 모든 좌표가 $(p + 1)^{-1}$인 점이고 $L(t) = (t_1, \dots, t_p)$이면, $h_p(b) = 0$이고 $t \ne b$에서
   $$
   h_p(t) = \nu(t)\,\frac{L(t) - L(b)}{\lVert L(t) - L(b) \rVert}
   $$
   인 $h_p : \Delta^p \to \mathbb{B}^p$는 위상동형사상이고 $h_p(\partial\Delta^p) = \mathbb{S}^{p-1}$이다. $h_1(t) = t_1 - t_0$이다. $K$가 단체 복합체이고 $\sigma \in K$의 꼭짓점이 $u_0 < \dots < u_p$이면
   $$
   \Phi_\sigma = [e_{K,u_0}, \dots, e_{K,u_p}] \circ h_p^{-1}
   $$
   로 두자. $K$의 단체 전체에 걸친 $\Phi_\sigma$들은 [[geometric-realization|기하적 실현]] $X_K$의 세포 구조이고, $\sigma$의 세포는 운반 단체가 $\sigma$인 점 전체이다. $K$의 부분 복합체 $L$에 대한 $X_K(L)$은 부분 복합체이다.
:::

:::english
Here $n$ and $k$ are integers, $\mathbb{B}^n$ ($n \ge 0$) is the closed ball, $\mathbb{B}^0 = \{0\}$ is a point and $\mathbb{S}^{-1} = \emptyset$; $\rho(x) = \lVert x \rVert^{-1}x$. The **open ball** is $\mathring{\mathbb{B}}^n = \mathbb{B}^n - \mathbb{S}^{n-1}$; $\mathring{\mathbb{B}}^0 = \mathbb{B}^0$.

**Cell structures.** Let $X$ be a Hausdorff space, $N \ge 0$ and $n_1, \dots, n_N \ge 0$ integers, $\Phi_j : \mathbb{B}^{n_j} \to X$ continuous for $1 \le j \le N$, and $\mathsf{e}_j = \Phi_j(\mathring{\mathbb{B}}^{n_j})$. The list $(\Phi_1, \dots, \Phi_N)$ is a **cell structure** on $X$ if

- (a) each $\Phi_j$ is injective on $\mathring{\mathbb{B}}^{n_j}$;
- (b) every point of $X$ lies in exactly one of $\mathsf{e}_1, \dots, \mathsf{e}_N$;
- (c) for each $j$, $\Phi_j(\mathbb{S}^{n_j-1})$ lies in the union of the $\mathsf{e}_i$ with $n_i < n_j$.

A Hausdorff space with a chosen cell structure is a **finite CW complex**. We call $\mathsf{e}_j$ a **cell** of dimension $n_j$, or an $n_j$-cell, $\Phi_j$ its **characteristic map**, and the restriction of $\Phi_j$ to $\mathbb{S}^{n_j-1}$ its **attaching map**. If $N = 0$ then $X = \emptyset$.

**Skeleta and subcomplexes.** The **$k$-skeleton** $X_k$ is the union of the cells of dimension at most $k$; $X_k = \emptyset$ for $k < 0$. A union $A$ of cells $\mathsf{e}_j$ ($j \in J$) is a **subcomplex** if $\Phi_j(\mathbb{B}^{n_j}) \subseteq A$ for all $j \in J$.

Let $X$ and $Y$ be finite CW complexes. The following hold.

1. (Closed sets and continuity) $\Phi_j(\mathbb{B}^{n_j})$ is compact and closed, and is the closure of $\mathsf{e}_j$. $X$ is compact. (i) $F \subseteq X$ is closed if and only if every $\Phi_j^{-1}(F)$ is closed in $\mathbb{B}^{n_j}$. (ii) A function $f$ from $X$ to a space $Z$ is continuous if and only if every $f \circ \Phi_j$ is.
2. (Subcomplexes) A union $A$ of cells is a subcomplex if and only if it is closed. A subcomplex is a finite CW complex with the characteristic maps of its cells, and $A_k = A \cap X_k$. Every $X_k$ is a subcomplex; unions and intersections of two subcomplexes are subcomplexes.
3. (Topology of cells) $\Phi_j$ gives a homeomorphism $\mathring{\mathbb{B}}^{n_j} \to \mathsf{e}_j$. If $A \subseteq B$ are subcomplexes and all cells in $B - A$ have dimension $k$, these cells are open in $B$. In particular the $k$-cells are open in $X_k$, and $X_0$ is a finite discrete space.
4. (Attaching a cell) Let $k \ge 0$ and let $\varphi : \mathbb{S}^{k-1} \to X$ be continuous with $\varphi(\mathbb{S}^{k-1}) \subseteq X_{k-1}$. Let $X \cup_\varphi \mathbb{B}^k$ be the disjoint union of $X$ and $\mathring{\mathbb{B}}^k$, and let $\Phi : \mathbb{B}^k \to X \cup_\varphi \mathbb{B}^k$ be $\varphi$ on $\mathbb{S}^{k-1}$ and the inclusion on $\mathring{\mathbb{B}}^k$. Call $F$ closed if $F \cap X$ is closed in $X$ and $\Phi^{-1}(F)$ is closed in $\mathbb{B}^k$.
   - (i) $X \cup_\varphi \mathbb{B}^k$ is Hausdorff and $X$ has the subspace topology. The characteristic maps of $X$ together with $\Phi$ form a cell structure, and $X$ is a subcomplex.
   - (ii) (Recognition) Let $Z$ be Hausdorff, $g : X \to Z$ continuous and injective, $\Psi : \mathbb{B}^k \to Z$ continuous with $\Psi = g \circ \varphi$ on $\mathbb{S}^{k-1}$, and suppose $\Psi$ maps $\mathring{\mathbb{B}}^k$ bijectively onto $Z - g(X)$. Then the map that is $g$ on $X$ and $\Psi$ on $\mathring{\mathbb{B}}^k$ is a homeomorphism $X \cup_\varphi \mathbb{B}^k \to Z$.
5. (Removing centres) Let $k \ge 1$ and let $A \subseteq B$ be subcomplexes such that all cells in $B - A$ have dimension $k$. If $D$ is the set of their centres $\Phi_j(0)$, then $D$ is closed in $B$ and $B - D$ deformation retracts onto $A$.
6. (Products) $X \times Y$ is a finite CW complex whose cells are the products $\mathsf{e} \times \mathsf{e}'$ of a cell of $X$ and a cell of $Y$; dimensions add.
7. (Spheres) Let $n \ge 1$. Each of the following is a cell structure on $\mathbb{S}^n$.
   - (i) (Two cells) For $\psi_n(x) = (2\sqrt{1 - \lVert x \rVert^2}\,x,\ 2\lVert x \rVert^2 - 1)$ we have $\psi_n(\mathbb{S}^{n-1}) = \{e_{n+1}\}$, and $\psi_n$ maps $\mathring{\mathbb{B}}^n$ bijectively onto $\mathbb{S}^n - \{e_{n+1}\}$. The cells are the point $e_{n+1}$ and its complement.
   - (ii) (Two in each dimension) The maps $\Phi^{s}_k : \mathbb{B}^k \to \mathbb{S}^n$, $\Phi^{s}_k(x) = (x, s\sqrt{1 - \lVert x \rVert^2}, 0, \dots, 0)$, for $0 \le k \le n$ and $s \in \{1, -1\}$; $\Phi^s_0(0) = se_1$. For $0 \le k \le n$ the $k$-skeleton consists of the points whose coordinates after the $(k+1)$-st are all zero.
8. (Realizations) For $t \in \Delta^p$ put $\nu(t) = 1 - (p+1)\min_i t_i$, let $b$ be the point with all coordinates $(p+1)^{-1}$ and $L(t) = (t_1, \dots, t_p)$. The map $h_p : \Delta^p \to \mathbb{B}^p$ with $h_p(b) = 0$ and $h_p(t) = \nu(t)(L(t) - L(b))/\lVert L(t) - L(b) \rVert$ for $t \ne b$ is a homeomorphism with $h_p(\partial\Delta^p) = \mathbb{S}^{p-1}$, and $h_1(t) = t_1 - t_0$. For a simplicial complex $K$ and $\sigma \in K$ with vertices $u_0 < \dots < u_p$ put $\Phi_\sigma = [e_{K,u_0}, \dots, e_{K,u_p}] \circ h_p^{-1}$. The maps $\Phi_\sigma$, over all simplices of $K$, form a cell structure on the realization $X_K$; the cell of $\sigma$ is the set of points with carrier $\sigma$. For a subcomplex $L$ of $K$, $X_K(L)$ is a subcomplex.
:::

## 직관

단체 복합체는 단체를 면끼리 맞추어 붙인 공간이라 조각의 수가 금세 늘어납니다. 구면 $\mathbb{S}^2$를 사면체의 겉면으로 만들면 꼭짓점 넷, 변 여섯, 삼각형 넷을 씁니다. CW 복합체는 붙이는 규칙을 느슨하게 합니다. 공의 둘레를 이미 만든 공간으로 보내는 연속함수라면 무엇이든 붙임 사상이 될 수 있습니다. 둘레 전체를 한 점으로 보내도 되고, 여러 겹으로 감아도 됩니다. 그래서 $\mathbb{S}^2$는 점 하나와 원판 하나로 만들어집니다.

세포 $\mathsf{e}_j$는 공의 안쪽이 그대로 들어간 모습이고, 겹치거나 찌그러지는 일은 둘레에서만 일어납니다. 정의의 (가)와 (나)는 공간이 열린 공들로 겹침 없이 나뉜다는 것이고, (다)는 둘레가 이미 만든 낮은 차원의 부분에 놓인다는 것입니다. 이름은 공간 $X$가 아니라 특성 사상까지 고른 것에 붙습니다. 같은 공간에 세포 구조가 여럿 있을 수 있고, (7)이 그 예입니다.

(1)은 이 강의에서 거듭 쓰는 판정입니다. 복잡한 공간에서 연속인지 따지는 대신 공마다 따지면 됩니다. 세포가 유한 개여서 이 판정은 콤팩트 공간과 하우스도르프 공간의 일반론만으로 나옵니다.

(5)는 호몰로지 계산의 출발점입니다. 공에서 중심을 빼면 남은 부분이 둘레로 밀려나므로, 세포마다 중심만 빼면 그 세포들을 붙이기 전의 공간으로 줄어듭니다.

[[attaching-a-disk|원판을 붙인 공간]]에서는 $2$차원 공 하나를 붙이는 경우만 다루었습니다. 여기서는 차원과 개수를 풀고, 붙이기 전의 공간이 연결일 필요도 없습니다.

## 성질의 증명

:::proof
$\mathbb{B}^n$은 콤팩트하다(단위구면의 (6), $n = 0$이면 한 점). $\mathbb{R}^m$의 부분집합과 $[0, 1]$의 곱위상은 최대 거리의 위상이므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)), 그런 집합에서 $\mathbb{R}^k$로 가는 함수의 연속은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]으로 판정한다. "닫힌 조각"은 [[pasting-lemma|붙이기 보조정리]]의 (3)을 조각의 수에 대한 귀납으로 유한 개까지 늘려 쓴 것을 뜻한다.

**(1).** $\Phi_j(\mathbb{B}^{n_j})$는 콤팩트하고([[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)) $X$가 하우스도르프이므로 닫혀 있다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). 따라서 $\mathsf{e}_j$의 폐포를 품는다. 거꾸로 $x \in \mathbb{S}^{n_j-1}$이면 $(1 - m^{-1})x \in \mathring{\mathbb{B}}^{n_j}$은 $m$이 커질 때 $x$로 수렴하므로, $\mathsf{e}_j$를 품는 닫힌집합 $F$에서 닫힌집합 $\Phi_j^{-1}(F)$는 $x$를 품는다. 그러므로 $\Phi_j(\mathbb{B}^{n_j})$는 그 폐포이다. $X$는 이 콤팩트 집합 $N$개의 합집합이므로 콤팩트하다.

(i) 연속함수의 닫힌집합의 역상은 닫혀 있다. 거꾸로 모든 $\Phi_j^{-1}(F)$가 닫혀 있으면 이들은 콤팩트하고, (나)에 의해 $F$는 콤팩트 집합 $\Phi_j(\Phi_j^{-1}(F))$들의 유한 개의 합집합이므로 닫혀 있다. (ii) $Z$의 닫힌집합 $G$마다 $\Phi_j^{-1}(f^{-1}(G)) = (f \circ \Phi_j)^{-1}(G)$이므로 (i)에서 나온다.

**(2).** $A = \bigcup_{j \in J} \mathsf{e}_j$라 하자. $A$가 닫혀 있으면 (1)에 의해 $j \in J$마다 $\mathsf{e}_j$의 폐포 $\Phi_j(\mathbb{B}^{n_j})$를 품으므로 부분 복합체이다. 부분 복합체이면 $A$는 $j \in J$인 $\Phi_j(\mathbb{B}^{n_j})$들의 유한 개의 합집합이므로 닫혀 있다.

부분 복합체 $A$는 하우스도르프이다([[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱]]의 (1)). $j \in J$이면 $\Phi_j$는 $A$로 가는 연속함수이고, (가)와 (나)는 그대로이다. $\Phi_j(\mathbb{S}^{n_j-1})$은 $A$에 들고 $n_i < n_j$인 $\mathsf{e}_i$들의 합집합에 들므로, (나)에 의해 그 가운데 $i \in J$인 것들의 합집합에 든다. 곧 (다)가 성립한다. $A_k = A \cap X_k$도 (나)에서 나온다. $X_k$가 부분 복합체라는 것은 (다)이다. 합집합과 교집합은 (나)에 의해 세포들의 합집합이고 닫혀 있다.

**(3).** $A \subseteq B$가 그런 부분 복합체이고 $\mathsf{e}_j \subseteq B - A$라 하자. $W$가 $\mathring{\mathbb{B}}^k$의 열린집합이면 $\Phi_j(W)$는 $B$에서 열려 있음을 보인다. $\mathring{\mathbb{B}}^k$는 $\mathbb{B}^k$에서 열려 있으므로 $W$도 그렇다. (2)에 의해 $B$는 유한 CW 복합체이므로 (1)의 (i)을 쓴다. $B$의 세포 $\mathsf{e}_i$에서 $\Phi_i^{-1}(B - \Phi_j(W))$를 구하면,

- $\mathsf{e}_i \subseteq A$이면 $\Phi_i(\mathbb{B}^{n_i}) \subseteq A$이므로 $\mathbb{B}^{n_i}$ 전체이고,
- $\mathsf{e}_i \subseteq B - A$이고 $i \ne j$이면 $\Phi_i(\mathbb{B}^k)$는 $\mathsf{e}_i$와 차원이 $k$보다 작은 세포들의 합집합에 들어 $\mathsf{e}_j$와 만나지 않으므로 $\mathbb{B}^k$ 전체이며,
- $i = j$이면 (다)와 (나)에 의해 $\Phi_j(\mathbb{S}^{k-1})$은 $\mathsf{e}_j$와 만나지 않고 $\Phi_j$는 $\mathring{\mathbb{B}}^k$에서 단사이므로 $\mathbb{B}^k - W$이다.

모두 닫혀 있으므로 $\Phi_j(W)$는 열려 있다. $W = \mathring{\mathbb{B}}^k$로 두면 $\mathsf{e}_j$가 $B$에서 열려 있다. 또 $\mathring{\mathbb{B}}^k$에서 $\mathsf{e}_j$로의 연속인 전단사가 열린집합을 열린집합으로 보내므로 위상동형사상이다. $k$-세포마다 $A = X_{k-1}$, $B = X_k$로 두면 진술의 첫 문장과 $k$-세포가 $X_k$에서 열려 있다는 것을 얻는다. $k = 0$이면 $X_0$의 모든 점이 열려 있다.

**(4).** $Y' = X \cup_\varphi \mathbb{B}^k$라 하자. 정한 닫힌집합들은 $\emptyset$과 $Y'$을 품고 유한 합집합과 임의의 교집합에 닫혀 있으므로 위상이 정해지고, 정의에서 $\Phi$는 연속이다. $F \subseteq X$가 $X$에서 닫혀 있으면 $\Phi^{-1}(F) = \varphi^{-1}(F)$는 $\mathbb{S}^{k-1}$에서, 따라서 $\mathbb{B}^k$에서 닫혀 있으므로 $F$는 $Y'$에서 닫혀 있다. 그러므로 $X$는 $Y'$의 닫힌집합이고 $X$의 위상은 부분공간 위상이다.

*하우스도르프.* $X$에서 $1$이고 $x \in \mathring{\mathbb{B}}^k$에서 $\lVert x \rVert$인 함수 $u : Y' \to [0, 1]$을 두면 $u(\Phi(x)) = \lVert x \rVert$이다. 닫힌집합 $C$에서 $u^{-1}(C) \cap X$는 $X$나 $\emptyset$이고 $\Phi^{-1}(u^{-1}(C)) = \{x : \lVert x \rVert \in C\}$이므로 $u$는 연속이다. $a \ne a'$이 $Y'$의 점이라 하자. $u(a) \ne u(a')$이면 두 값을 떼어 놓는 두 열린구간의 역상이 $a$와 $a'$을 가른다. $u(a) = u(a') < 1$이면 $a, a' \in \mathring{\mathbb{B}}^k$이다. $\mathring{\mathbb{B}}^k$의 열린집합 $W$는 $Y'$에서도 열려 있으므로(그 여집합 $F$는 $F \cap X = X$, $\Phi^{-1}(F) = \mathbb{B}^k - W$이다) 둘은 갈라진다.

$u(a) = u(a') = 1$이면 $a, a' \in X$이다. $X$에서 $a \in U$, $a' \in U'$인 서로소인 열린집합 $U$, $U'$을 잡는다. $X$의 열린집합 $U$에 대하여
$$
\begin{aligned}
V(U) = U \cup \bigl\{&x \in \mathring{\mathbb{B}}^k : \lVert x \rVert > \tfrac12, \\
&\rho(x) \in \varphi^{-1}(U)\bigr\}
\end{aligned}
$$
라 하자($k = 0$이면 $V(U) = U$이다). $V(U) \cap X = U$이고, $\mathbb{S}^{k-1}$에서 $\rho(x) = x$이므로 $\Phi^{-1}(V(U))$는 $\lVert x \rVert > \frac12$이고 $\rho(x) \in \varphi^{-1}(U)$인 $x \in \mathbb{B}^k$ 전체이다. $\rho$가 연속이므로 이것은 열려 있다. 따라서 $V(U)$와 $V(U')$은 $Y'$의 열린집합이고, $U \cap U' = \emptyset$이므로 서로소이다.

*세포 구조.* $\Phi(\mathring{\mathbb{B}}^k) = Y' - X$이므로 (가)와 (나)가 성립하고, $\Phi(\mathbb{S}^{k-1}) \subseteq X_{k-1}$이 (다)이다. $X$는 세포들의 합집합이고 닫혀 있으므로 (2)에 의해 부분 복합체이다.

(ii) 그 함수를 $G$라 하자. 가정에 의해 $G$는 전단사이고 $G \circ \Phi = \Psi$이다. $C$가 $Z$의 닫힌집합이면 $G^{-1}(C) \cap X = g^{-1}(C)$와 $\Phi^{-1}(G^{-1}(C)) = \Psi^{-1}(C)$가 닫혀 있으므로 $G$는 연속이다. (1)에 의해 $Y'$은 콤팩트하고 $Z$는 하우스도르프이므로 $G$는 위상동형사상이다(콤팩트 집합의 연속 상의 (3)의 (i)).

**(5).** $B$는 하우스도르프이므로 유한집합 $D$는 닫혀 있다. $B - A$에 드는 세포의 번호를 $j \in J$라 하자. $a \in A$이면 $H(a, t) = a$, $j \in J$이고 $x \in \mathbb{B}^k - \{0\}$이면
$$
\begin{aligned}
&H(\Phi_j(x), t) \\
&\quad = \Phi_j\bigl((1 - t)x + t\rho(x)\bigr)
\end{aligned}
$$
로 둔다. $(1 - t)x + t\rho(x)$는 $x$의 양수배이고 노름이 $1$ 이하이므로 $\mathbb{B}^k - \{0\}$의 점이다. $x \in \mathbb{S}^{k-1}$이면 $\rho(x) = x$이어서 값이 $\Phi_j(x) \in A$이므로 두 식은 어긋나지 않는다. 그러므로 $H : (B - D) \times [0, 1] \to B - D$가 정해지고, $H(y, 0) = y$, $H(y, 1) \in A$이며 $A$의 점은 움직이지 않는다.

연속임을 보인다. $Q_j = \Phi_j(\mathbb{B}^k - \{0\}) = \Phi_j(\mathbb{B}^k) \cap (B - D)$이므로, $(B - D) \times [0, 1]$은 닫힌집합 $A \times [0, 1]$과 $Q_j \times [0, 1]$($j \in J$)의 유한 개의 합집합이다. $A \times [0, 1]$에서 $H$는 사영이다. $\pi(x, t) = (\Phi_j(x), t)$인 $\pi : \mathbb{B}^k \times [0, 1] \to \Phi_j(\mathbb{B}^k) \times [0, 1]$은 콤팩트 공간([[product-of-compact-spaces|콤팩트 공간의 곱]])에서 하우스도르프 공간으로 가는 연속인 전사이므로 닫힌 사상이다(콤팩트 집합의 연속 상의 (2)). $\pi^{-1}(Q_j \times [0, 1]) = (\mathbb{B}^k - \{0\}) \times [0, 1]$이므로, $\pi$를 이 역상에서 $Q_j \times [0, 1]$로 제한한 것도 닫힌 사상이다. 실제로 역상의 닫힌집합은 $\mathbb{B}^k \times [0, 1]$의 닫힌집합 $C$와 역상의 교집합이고, 그 상은 $\pi(C) \cap (Q_j \times [0, 1])$이다. 따라서 제한은 [[open-or-closed-surjection-is-a-quotient-map|몫사상]]이고(그 (2)), $H$와 이 제한의 합성이 연속이므로 $H$는 $Q_j \times [0, 1]$에서 연속이다([[universal-property-of-quotient-maps|몫사상의 보편 성질]]). 닫힌 조각에 의해 $H$는 연속이다.

**(6).** $X \times Y$는 하우스도르프이다(하우스도르프 공간의 부분공간과 곱의 (2)의 (i)). $m, n \ge 1$이고 $z = (x, y) \in \mathbb{B}^{m+n}$, $x \in \mathbb{R}^m$, $y \in \mathbb{R}^n$일 때 $M(z) = \max(\lVert x \rVert, \lVert y \rVert)$로 두고
$$
\begin{aligned}
&h(z) = \frac{\lVert z \rVert}{M(z)}\,z \quad (z \ne 0), \\
&h(0) = 0
\end{aligned}
$$
라 하자. $M(h(z)) = \lVert z \rVert$이므로 $h$는 $\mathbb{B}^{m+n}$을 $M \le 1$인 점 전체 $\mathbb{B}^m \times \mathbb{B}^n$으로 보내고, $M(z)\lVert z \rVert^{-1}z$가 역함수를 준다. $\lVert z \rVert \le \sqrt2\,M(z)$이므로 $\lVert h(z) \rVert \le \sqrt2\,\lVert z \rVert$이고 $h$는 $0$에서도 연속이다. 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사이므로 위상동형사상이다. $\lVert z \rVert < 1$인 것은 $M(h(z)) < 1$인 것과 같으므로 $h(\mathring{\mathbb{B}}^{m+n}) = \mathring{\mathbb{B}}^m \times \mathring{\mathbb{B}}^n$이다. $m = 0$이나 $n = 0$이면 한 점과의 곱을 없애는 위상동형사상을 $h$로 쓴다.

$X$의 특성 사상 $\Phi_i$와 $Y$의 특성 사상 $\Phi'_j$마다 $(x, y)$를 $(\Phi_i(x), \Phi'_j(y))$로 보내는 함수와 $h$의 합성을 잡는다. 이 함수들은 연속이고 (가)와 (나)가 성립한다. $\lVert z \rVert = 1$이고 $h(z) = (x, y)$이면 $\lVert x \rVert = 1$이거나 $\lVert y \rVert = 1$이므로, $\Phi_i(x)$와 $\Phi'_j(y)$는 각각 차원이 $n_i$ 이하, $n'_j$ 이하인 세포에 들고 둘 가운데 하나는 차원이 더 작다. 따라서 (다)도 성립한다.

**(7).** (i) $r = \lVert x \rVert$이면 $4(1 - r^2)r^2 + (2r^2 - 1)^2 = 1$이므로 $\psi_n(x) \in \mathbb{S}^n$이고 $\psi_n$은 연속이다. $r = 1$이면 값은 $e_{n+1}$이다. $s < 1$인 $(y, s) \in \mathbb{S}^n$에 대하여 $\psi_n(x) = (y, s)$이려면 $r^2 = (1 + s)/2 < 1$이고 $x = y/(2\sqrt{1 - r^2})$이어야 한다. 거꾸로 이 $x$는 $\lVert x \rVert^2 = (1 - s^2)/(4(1 - r^2)) = (1 + s)/2$를 만족하므로 $\psi_n(x) = (y, s)$이다. 그러므로 $\mathring{\mathbb{B}}^n$은 $\mathbb{S}^n - \{e_{n+1}\}$로 전단사로 간다. $\mathbb{B}^0$의 값이 $e_{n+1}$인 함수와 $\psi_n$에서 (가), (나), (다)가 성립한다.

(ii) $\Phi^s_k$의 열린 공에서의 상은 $k + 1$번째 좌표가 부호 $s$를 갖고 그 뒤의 좌표가 모두 $0$인 $\mathbb{S}^n$의 점 전체이고, 앞의 $k$개 좌표가 $x$이므로 단사이다. $\mathbb{S}^n$의 점은 $0$이 아닌 마지막 좌표의 자리와 부호로 정확히 한 세포에 든다. $\lVert x \rVert = 1$이면 $k + 1$번째 좌표부터 모두 $0$이므로 값은 차원이 더 작은 세포에 든다.

**(8).** $p = 0$이면 두 공간이 모두 한 점이다. $p \ge 1$이라 하자. $t \ne b$이고 $w = t - b$이면 $w$의 좌표의 합은 $0$이므로 $L(w) \ne 0$이고 $\min_i w_i < 0$이다. $\min_i t_i = (p + 1)^{-1} + \min_i w_i$이므로 $\nu(t) = -(p + 1)\min_i w_i$이고, $t$의 좌표가 음이 아니므로 $0 < \nu(t) \le 1$이며, $\nu(t) = 1$인 것은 정확히 $t \in \partial\Delta^p$일 때이다. $\nu(b) = 0$이다. $\lVert h_p(t) \rVert = \nu(t)$이고 $\nu$는 연속이므로 $h_p$는 $b$에서도 연속이다.

$y \in \mathbb{B}^p - \{0\}$이라 하자. 좌표의 합이 $0$이고 $L(w) = \rho(y)$인 $w \in \mathbb{R}^{p+1}$이 정확히 하나 있다. $h_p(t) = y$인 것은 $c > 0$으로 $t = b + cw$이고 $-(p + 1)c\min_i w_i = \lVert y \rVert$인 것과 같다. 이런 $c$는 정확히 하나이고, 그때 $\min_i t_i = (1 - \lVert y \rVert)/(p + 1) \ge 0$이므로 $t \in \Delta^p$이다. 따라서 $h_p$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사이고 위상동형사상이다. $p = 1$이면 $L(t) - L(b) = t_1 - \frac12 = \frac12(t_1 - t_0)$이고 $\nu(t) = 1 - 2\min(t_0, t_1) = |t_1 - t_0|$이므로 $h_1(t) = t_1 - t_0$이다.

$X_K$는 하우스도르프이다([[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (2)). 아핀 단체 $[e_{K,u_0}, \dots, e_{K,u_p}]$는 연속이고, 기하적 실현의 (1)의 (iii)에 의해 $\Delta^p$를 $\operatorname{conv}_K\sigma$로 전단사로 보내며 $t_i$는 $e_{K,u_i}$의 무게중심 좌표이다. 그러므로 $\Phi_\sigma(\mathring{\mathbb{B}}^p)$는 그 좌표가 모두 양수인 점, 곧 운반 단체가 $\sigma$인 점 전체이다(그 (2)의 (iii)). $X_K$의 모든 점은 운반 단체를 정확히 하나 가지므로 (가)와 (나)가 성립한다. $\partial\Delta^p$의 점의 상은 운반 단체가 $\sigma$의 진부분집합인 단체이므로 (다)가 성립한다. $K = \emptyset$이면 세포가 없다. $X_K(L)$은 운반 단체가 $L$에 드는 점 전체이고(기하적 실현의 (4)의 (i)) 닫혀 있으므로(실현은 콤팩트 하우스도르프 공간이다의 (1)의 (ii)) (2)에 의해 부분 복합체이다.
:::

## 예시와 반례

:::example[원환면]
원 $\mathbb{S}^1$에 (7)의 (i)의 세포 구조를 주면 세포는 $0$차원과 $1$차원에 하나씩입니다. (6)에 의해 $\mathbb{S}^1 \times \mathbb{S}^1$은 $0$-세포 하나, $1$-세포 둘, $2$-세포 하나로 된 유한 CW 복합체입니다. 단체 복합체로 나눈 [[seven-vertex-torus-complex|꼭짓점 일곱 개의 원환면]]은 꼭짓점이 $7$개, 변이 $21$개, 삼각형이 $14$개입니다.
:::

:::counterexample[둘레가 높은 차원의 세포에 닿는 경우]
(가)와 (나)만으로는 (다)가 나오지 않습니다. $\mathbb{S}^1$의 점 $a$를 지나는 원 $C$를 $\mathbb{S}^1$과 $a$에서만 만나게 그려 $X = \mathbb{S}^1 \cup C$라 하고, $\mathbb{S}^1 - \{b\}$와 $\{b\}$와 $C - \{a\}$로 나눕시다($b \ne a$). 셋은 겹치지 않고 각각 열린 공과 위상동형이지만, $C - \{a\}$의 둘레가 가는 점 $a$는 $1$차원 조각 $\mathbb{S}^1 - \{b\}$에 듭니다. 둘레의 점들이 $0$-세포에 들어야 하므로 이 나누기는 세포 구조가 아닙니다.
:::

:::counterexample[하우스도르프가 아닌 붙이기]
$[-1, 1]$ 두 벌에서 $0$이 아닌 같은 점끼리 하나로 본 공간 $X$에는 원점이 둘 있고, 두 원점을 가르는 열린집합이 없습니다. 두 벌의 포함이 주는 사상들을 써서 점 $-1$, $1$, 두 원점과 열린 선분 둘로 나누면 (가), (나), (다)의 조건은 모두 만족합니다. 그러나 하우스도르프가 아니므로 CW 복합체가 아닙니다. (4)의 방법으로는 이런 공간이 나오지 않습니다.
:::

## 확인 질문

:::check[0차원 세포의 특성 사상]
$0$-세포에서 정의의 (가)와 (다)는 무엇을 요구합니까? $0$-세포를 하나 더 붙이는 것은 무엇을 하는 것입니까?

---

아무것도 요구하지 않습니다. $\mathbb{B}^0$은 한 점이라 어떤 함수도 단사이고, $\mathbb{S}^{-1} = \emptyset$의 상은 공집합이므로 낮은 차원의 세포가 없어도 됩니다. (4)에서 $k = 0$이면 $\varphi$는 공집합에서 가는 함수이고, $X \cup_\varphi \mathbb{B}^0$은 $X$에 떨어진 점 하나를 더한 공간입니다.
:::

:::check[열린 세포가 전체에서 열려 있는가]
$k$-세포는 $X_k$에서 열려 있습니다. $X$에서도 늘 열려 있습니까?

---

아닙니다. $X = [-1, 1]$을 점 $-1$, $1$과 열린구간 $(-1, 1)$로 나누면 $0$-세포 $\{1\}$은 $X$에서 열려 있지 않습니다. $\{1\}$을 품는 열린집합은 $1$-세포의 점도 품습니다. 차원이 가장 높은 세포는 (3)에서 $B = X$로 두면 $X$에서 열려 있습니다.
:::

:::check[부분 복합체가 아닌 합집합]
$\mathbb{S}^2$에 세포가 둘인 구조를 줄 때 부분 복합체는 모두 몇 개입니까?

---

셋입니다. 세포들의 합집합은 $\emptyset$, $\{e_3\}$, $\mathbb{S}^2 - \{e_3\}$, $\mathbb{S}^2$의 넷이고, 그 가운데 닫혀 있는 것은 $\mathbb{S}^2 - \{e_3\}$을 뺀 셋입니다.
:::
