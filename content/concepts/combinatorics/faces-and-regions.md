---
title: 회전계의 면과 그림의 영역
title_en: Faces of the Rotation System and Regions of the Drawing
aliases: [면과 영역의 대응, 결손의 더하기, 그릴 수 있으면 평면 회전계를 갖는다, faces and regions, additivity of the defect]
kind: theorem
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 꺾은선 그림의 회전계에서 면마다 그 다트들의 오른쪽 영역을 대응시키면, 변이 있는 연결 그래프에서는 면과 그림의 영역이 하나씩 짝지어진다. 회전계의 결손은 연결 성분마다의 결손을 더한 것이고, 그림의 회전계는 연결 그래프가 아니어도 언제나 평면 회전계이다. 따라서 평면에 그릴 수 있는 그래프는 평면 회전계를 갖는다.
requires: [graph, subgraph, components-of-a-graph, degree-and-handshake-lemma, drawing-of-a-graph, complement-of-a-drawing, euler-formula-for-drawings, polygonal-drawing, edges-and-regions-of-a-drawing, rotation-system-of-a-drawing, rotation-system, faces-of-a-rotation-system, euler-inequality-for-rotation-systems, planar-rotation-system, first-return-permutation, sum-over-a-finite-set, image-of-finite-set]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.2 와 그 증명 (pp.126–127), Lemma 5.10.3 의 증명 (p.127)"
    checked: original
    note: "출처는 연결 그래프를 변이 가로지르지 않게 그렸을 때 영역의 개수가 r = m − n + 2 임을 증명하고, 영역에 붙은 변을 셀 때 같은 영역이 변의 양쪽에 있으면 그 변을 두 번 센다고 적는다. 영역마다 붙은 변의 수를 더한 것이 2m 이라는 출처의 셈은, (2)의 (ii)의 대응으로 보면 면의 길이의 합이 다트의 개수라는 것이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs, source/sec_gt-planar.ptx:571–583 (K_5 정리의 증명); Additional Exercises 10번, source/exercises/gt-planar.ptx:184–195; Practice Problems, source/practice/gt-planar.ptx:117–133"
    checked: original
    note: "출처는 모든 face 를 둘러싼 변의 수를 더하면 변마다 두 번씩 세어 2e 라고 적는다. (2)의 (ii)가 영역의 둘레를 다트의 집합인 면으로 바꾸어 이 셈을 정확히 한다. 연습문제 10번은 연결 성분이 둘일 때와 k개일 때 v − e + f 의 값을 묻고, Practice Problems 에도 같은 물음이 있으며 그 답은 1 + k 이다. 반례 '떨어져 있는 두 삼각형의 면과 영역'의 영역 3개가 k = 2 인 경우의 셈이다."
  - ref: afp-planarity-certificates
    loc: "초록"
    checked: original
    note: "출처의 초록은 평면성을 combinatorial map 으로 형식화하고, 쿠라토프스키 정리에서 combinatorial planarity 가 나온다는 것을 증명한다고 적는다. 이 항목의 (4)는 그림에서 조합적인 자료로 가는 방향이고, 증명은 이 사이트가 썼다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, Euler's Formula 의 증명, source/s_graphs_planar.ptx:64–87; 활동지 Euler's Polyhedral Formula, source/worksheets/graphs.ptx:499–506"
    checked: original
    note: "출처는 변 하나를 지워 두 연결 성분으로 나뉜 그래프에서 유계가 아닌 face 가 성분마다 한 번씩 두 번 세어진다고 하고, 두 성분의 face 의 수를 더한 것에서 1 을 뺀다. (3)의 둘째 등식에서 |𝒞_G| = 2 인 경우와 같은 셈이다. 활동지는 연결이 아닌 그래프에서 n − m + f = 2 가 성립하지 않는 예를 찾으라고 한다. 반례 '떨어져 있는 두 삼각형의 면과 영역'이 그런 예이기도 하다."
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:47 (Description)"
    checked: original
    note: "출처는 변이 m개, 꼭짓점이 n개, 연결 성분이 k개일 때 face 의 수가 m − n + k + 1 이라고 증명 없이 적는다. (3)의 영역의 개수 N 이 이 수이다. 회전계의 면의 개수는 이것보다 k − 1 만큼 크다."
  - ref: przytycki-graphs-and-links
    loc: "V장 1절, p. 16"
    checked: original
    note: "출처는 연결인 plane graph 의 쌍대그래프의 꼭짓점을 평면에서 그래프를 뺀 것의 연결 성분으로 정하고, 연결이 아닌 그래프의 쌍대그래프는 성분마다의 쌍대그래프를 서로소로 합한 것으로 정한다. 그래서 그 꼭짓점의 개수는 영역의 개수가 아니라 성분마다 센 영역의 개수의 합이고, (3)의 F(G, ρ) 가 면을 세는 방식과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이다. $G[C]$는 [[subgraph|부분그래프]], $\mathcal{C}_G$와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 다트, $D_G$, 고립된 꼭짓점과 $I_G$, 회전계는 [[rotation-system|다트와 회전계]], 면 치환 $\varphi_\rho$, 면의 집합 $\operatorname{Orb}(\varphi_\rho)$, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]], 결손 $\operatorname{def}(G, \rho)$는 [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]], 평면 회전계는 [[planar-rotation-system|평면 회전계]], $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. [[drawing-of-a-graph|그림]] $\mathfrak{s}$의 영역은 [[complement-of-a-drawing|그림의 영역]], 꺾은선 그림은 [[polygonal-drawing|꺾은선 그림]], 꺾은선 그림의 회전계 $\rho_{\mathfrak{s}}$와 다트의 오른쪽 영역 $R_{\mathfrak{s}}(d)$는 [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의 것이다.

**면의 영역.** $\mathfrak{s}$가 $G$의 꺾은선 그림이고 $O$가 $(G, \rho_{\mathfrak{s}})$의 면이면, $O$의 모든 다트의 오른쪽 영역은 같다(꺾은선 그림의 회전계의 (4)). 그 영역을 $R_{\mathfrak{s}}(O)$로 쓴다.

다음이 성립한다.

1. (결손의 더하기) $\rho$가 $G$의 회전계라 하자. $C \in \mathcal{C}_G$마다 $\rho_C = \rho_{\downarrow D_{G[C]}}$는 $G[C]$의 회전계이고, 모든 $d \in D_{G[C]}$에서 $\rho_C(d) = \rho(d)$이다. 또
   $$
   \operatorname{def}(G, \rho) = \sum_{C \in \mathcal{C}_G} \operatorname{def}(G[C], \rho_C)
   $$
   이다. 따라서 $\rho$가 $G$의 평면 회전계인 것은 정확히 모든 $C \in \mathcal{C}_G$에서 $\rho_C$가 $G[C]$의 평면 회전계일 때이다.
2. (면과 영역) $\mathfrak{s}$가 $G$의 꺾은선 그림이고 $E \ne \emptyset$이라 하자. $O$에 $R_{\mathfrak{s}}(O)$를 대응시키는, $(G, \rho_{\mathfrak{s}})$의 면 전체의 집합에서 $\mathfrak{s}$의 영역 전체의 집합으로 가는 함수를 생각한다.
   - (i) 이 함수는 전사이다.
   - (ii) $G$가 연결 그래프이면 이 함수는 전단사이다.
   - (iii) 이 함수가 단사인 것은 정확히 $|\mathcal{C}_G| = |I_G| + 1$일 때, 곧 변이 있는 연결 성분이 하나뿐일 때이다.
3. (평면 회전계이다) $\mathfrak{s}$가 $G$의 꺾은선 그림이면 $\rho_{\mathfrak{s}}$는 $G$의 평면 회전계이다. $\mathfrak{s}$의 영역의 개수를 $N$이라 하면 $F(G, \rho_{\mathfrak{s}}) = N + |\mathcal{C}_G| - 1$이다.
4. (그릴 수 있는 그래프) $G$를 평면에 그릴 수 있으면 $G$는 평면 회전계를 갖는 그래프이다.
:::

:::english
Let $G = (V, E)$ be a graph. The graph $G[C]$ is as in the entry on subgraphs, and $\mathcal{C}_G$ and connected graphs are as in the entry on components of a graph. Darts, $D_G$, isolated vertices and $I_G$, and rotation systems are as in the entry on darts and rotation systems; the face permutation $\varphi_\rho$, the set $\operatorname{Orb}(\varphi_\rho)$ of faces and the number of faces $F(G, \rho)$ as in the entry on faces of a rotation system; the defect $\operatorname{def}(G, \rho)$ as in the entry on Euler's inequality; planar rotation systems as in the entry of that name; and $\rho_{\downarrow A}$ as in the entry on first-return permutations. The sum $\sum_{x \in A}$ is the sum over a finite set. Regions of a drawing $\mathfrak{s}$ are as in the entry on regions of a drawing, polygonal drawings as in the entry of that name, and the rotation system $\rho_{\mathfrak{s}}$ of a polygonal drawing and the region $R_{\mathfrak{s}}(d)$ to the right of a dart as in the entry on the rotation system of a polygonal drawing.

**The region of a face.** If $\mathfrak{s}$ is a polygonal drawing of $G$ and $O$ is a face of $(G, \rho_{\mathfrak{s}})$, then all darts of $O$ have the same region to the right, by (4) of the entry on the rotation system of a polygonal drawing. This region is written $R_{\mathfrak{s}}(O)$.

The following hold.

1. (Additivity of the defect) Let $\rho$ be a rotation system of $G$. For each $C \in \mathcal{C}_G$ the permutation $\rho_C = \rho_{\downarrow D_{G[C]}}$ is a rotation system of $G[C]$, and $\rho_C(d) = \rho(d)$ for all $d \in D_{G[C]}$. Moreover
   $$
   \operatorname{def}(G, \rho) = \sum_{C \in \mathcal{C}_G} \operatorname{def}(G[C], \rho_C).
   $$
   Hence $\rho$ is a planar rotation system of $G$ if and only if $\rho_C$ is a planar rotation system of $G[C]$ for every $C \in \mathcal{C}_G$.
2. (Faces and regions) Let $\mathfrak{s}$ be a polygonal drawing of $G$ and let $E \ne \emptyset$. Consider the function from the set of all faces of $(G, \rho_{\mathfrak{s}})$ to the set of all regions of $\mathfrak{s}$ whose value at $O$ is $R_{\mathfrak{s}}(O)$.
   - (i) This function is surjective.
   - (ii) If $G$ is a connected graph, this function is bijective.
   - (iii) This function is injective if and only if $|\mathcal{C}_G| = |I_G| + 1$, that is, if and only if only one component has edges.
3. (Planarity) If $\mathfrak{s}$ is a polygonal drawing of $G$, then $\rho_{\mathfrak{s}}$ is a planar rotation system of $G$. If $N$ is the number of regions of $\mathfrak{s}$, then $F(G, \rho_{\mathfrak{s}}) = N + |\mathcal{C}_G| - 1$.
4. (Graphs that can be drawn) If $G$ can be drawn in the plane, then $G$ is a graph with a planar rotation system.
:::

## 직관

회전계의 면은 다트의 고리이고 그림의 영역은 평면의 조각입니다. 다트마다 오른쪽 영역이 있고 면을 도는 동안 그것이 바뀌지 않으므로, 면마다 영역이 하나 정해집니다. 오른손을 울타리 밖으로 내밀고 울타리를 따라 한 바퀴 도는 것과 같습니다. 손끝이 드는 마당이 그 면의 영역입니다.

모든 영역은 어떤 변에 닿아 있으므로 빠지는 영역은 없습니다. 남는 물음은 서로 다른 두 고리가 같은 마당을 도는 일이 있는지입니다. 울타리가 한 덩어리이면 그런 일이 없습니다. 이것을 그림에서 바로 보이려면 영역의 둘레가 어떻게 생겼는지 따져야 하지만, 여기서는 개수만 셉니다. 영역의 개수는 그림의 오일러 공식이 알려 주고, 면의 개수는 회전계의 오일러 부등식이 그보다 많지 않다고 말합니다. 전사인데 개수가 더 많지 않으니 하나씩 짝지어질 수밖에 없습니다.

울타리가 두 덩어리로 떨어져 있으면 같은 마당을 두 고리가 돕니다. 덩어리마다 바깥쪽 고리가 하나씩 있고 바깥 마당은 하나이기 때문입니다. 연결이라는 가정은 이렇게 개수를 견주는 곳에서만 쓰입니다. 그래도 덩어리마다 따로 보면 짝이 맞고 결손은 덩어리마다의 결손을 더한 것이므로, 그림의 회전계는 언제나 평면 회전계입니다.

## 증명

:::idea
(1)은 꼭짓점, 변, 면, 고립된 꼭짓점을 연결 성분마다 나누어 세는 것입니다. (2)의 (i)은 영역의 경계에 변이 있다는 것에서 나옵니다. 연결 그래프에서는 영역의 개수 $2 - |V| + |E|$와 면의 개수의 상한이 같으므로 (ii)와 결손이 $0$이라는 것이 함께 나옵니다. (3)은 (1)로 연결 성분마다 나누어 얻습니다.
:::

:::hint
$G$가 연결 그래프이고 변이 있을 때, $\mathfrak{s}$의 영역은 몇 개이고 $(G, \rho_{\mathfrak{s}})$의 면은 많아야 몇 개입니까?
:::

:::hint
$G[C]$의 그림 $\mathfrak{s}|_{G[C]}$의 회전계는 $\rho_{\mathfrak{s}}$와 어떤 관계입니까?
:::

:::proof
"회전계 그림 (3)"은 [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의, "면 (2)"는 [[faces-of-a-rotation-system|회전계의 면]]의, "부등식 (4)"는 [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의, "성분 (3)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의, "합 (6)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다.

**(1).** $C \in \mathcal{C}_G$라 하자. 부등식 (5)에 의해 $\rho_C$는 $G[C]$의 회전계이다. 꼬리가 $C$에 있는 $G$의 다트는 머리도 $C$에 있으므로(성분 (3)의 (i)) $D_{G[C]}$는 꼬리가 $C$에 있는 $G$의 다트 전체의 집합이다. $\rho$는 꼬리를 지키므로 $d \in D_{G[C]}$이면 $\rho(d) \in D_{G[C]}$이고, [[first-return-permutation|처음 돌아오는 치환]]의 (1)의 (iv)에 의해 $\rho_C(d) = \rho(d)$이다.

$d \in D_{G[C]}$이면 뒤집은 다트도 $D_{G[C]}$에 들므로 $\rho_C$의 면 치환은 $D_{G[C]}$에서 $\varphi_\rho$와 같은 값을 갖는다. 따라서 $(G[C], \rho_C)$의 면은 다트가 모두 $D_{G[C]}$에 드는 $(G, \rho)$의 면이다. $(G, \rho)$의 면마다 그 다트의 꼬리가 모두 드는 $C$가 하나로 정해지므로(면 (2)의 (iii)), 합 (6)으로 면을 $C$마다 나누어 셀 수 있다. 꼭짓점은 $C$마다, 변은 그것을 포함하는 $C$마다(성분 (3)의 (iii)) 나누어 세고, $v \in C$의 차수는 $G[C]$에서나 $G$에서나 같으므로 $I_G \cap C = I_{G[C]}$이다. 그러므로
$$
\begin{gathered}
|V| = \sum_{C} |C|, \qquad |E| = \sum_{C} |E_C|, \\
F(G, \rho) = \sum_{C} F(G[C], \rho_C)
\end{gathered}
$$
이다. 합은 모두 $C \in \mathcal{C}_G$에 대한 것이고 $E_C$는 $G[C]$의 변 집합이다. $G[C]$는 연결 그래프이므로(성분 (4)의 (ii)) $|\mathcal{C}_{G[C]}| = 1$이고, $2|\mathcal{C}_G| = \sum_{C} 2$이다. 결손의 정의에 넣고 합 (4)의 (i)을 쓰면 등식을 얻는다. 부등식 (4)에 의해 더하는 항은 모두 $0$ 이상이므로, 합이 $0$인 것은 모든 항이 $0$인 것과 같다.

**(2)의 (i).** $P$가 $\mathfrak{s}$의 영역이라 하자. $E \ne \emptyset$이므로 [[edges-and-regions-of-a-drawing|변의 두 쪽]]의 (3)에 의해 $\mathfrak{s}(e) \subseteq \partial P$인 $e \in E$가 있다. $e$의 두 다트를 $d$, $d^-$라 하면 회전계 그림 (3)의 (iii)에 의해 $P$는 $R_{\mathfrak{s}}(d)$이거나 $R_{\mathfrak{s}}(d^-)$이다. 그러므로 $P$는 $d$나 $d^-$가 든 면의 영역이다.

**연결 그래프일 때의 (2)의 (ii)와 (3)의 첫 문장.** $G$가 연결 그래프이고 $E \ne \emptyset$이라 하자. 꼭짓점이 둘 이상이고 서로 이어져 있으므로 고립된 꼭짓점이 없고(부등식 (1)의 (i)), 따라서 $F(G, \rho_{\mathfrak{s}}) = |\operatorname{Orb}(\varphi_{\rho_{\mathfrak{s}}})|$이다. 영역의 개수 $N$은 [[euler-formula-for-drawings|그림의 오일러 공식]]의 (2)에 의해 $2 - |V| + |E|$이다. (i)의 전사와 부등식 (4)에 의해
$$
\begin{aligned}
2 - |V| + |E| = N &\le |\operatorname{Orb}(\varphi_{\rho_{\mathfrak{s}}})| \\
&\le 2 - |V| + |E|
\end{aligned}
$$
이다(첫 부등호는 [[image-of-finite-set|유한집합의 상]]의 4). 그러므로 등호가 성립하고 $\operatorname{def}(G, \rho_{\mathfrak{s}}) = 0$이다. 또 (i)의 함수는 원소의 개수가 같은 두 유한집합 사이의 전사이므로 단사이다(유한집합의 상의 2).

**(3).** $C \in \mathcal{C}_G$라 하고 $\mathfrak{s}_C = \mathfrak{s}|_{G[C]}$라 하자. 이것은 $G[C]$의 꺾은선 그림이고([[polygonal-drawing|꺾은선 그림]]의 (5)의 (i)) 회전계 그림 (5)에 의해 그 회전계는 $(\rho_{\mathfrak{s}})_C$이다. $G[C]$는 연결 그래프이다. $G[C]$에 변이 있으면 바로 앞에서 보인 것에 의해, 변이 없으면 부등식 (4)에 의해 $\operatorname{def}(G[C], (\rho_{\mathfrak{s}})_C) = 0$이다. (1)에 의해 $\rho_{\mathfrak{s}}$는 평면 회전계이다.

[[planar-rotation-system|평면 회전계]]의 (1)에 의해 $F(G, \rho_{\mathfrak{s}}) = 2|\mathcal{C}_G| - |V| + |E|$이고, 그림의 오일러 공식의 (1)에 의해 $N = |E| - |V| + |\mathcal{C}_G| + 1$이다. 둘을 빼면 둘째 등식이다.

**(2)의 (iii).** 면은 $F(G, \rho_{\mathfrak{s}}) - |I_G|$개이므로 (3)에 의해 $N + |\mathcal{C}_G| - 1 - |I_G|$개이다. (i)에 의해 함수는 $N$개의 영역 전체로의 전사이므로, 유한집합의 상의 2에 의해 단사인 것은 면의 개수가 $N$인 것, 곧 $|\mathcal{C}_G| = |I_G| + 1$인 것과 같다. 고립된 꼭짓점은 저마다 변이 없는 연결 성분 하나를 이루고(부등식 (1)의 (i)) 변이 없는 연결 성분은 그것뿐이므로, $|\mathcal{C}_G| - |I_G|$는 변이 있는 연결 성분의 개수이다.

**(4).** $G$를 평면에 그릴 수 있으면 꺾은선 그림의 (4)에 의해 $G$의 꺾은선 그림 $\mathfrak{s}$가 있고, (3)에 의해 $\rho_{\mathfrak{s}}$가 $G$의 평면 회전계이다.
:::

## 예시와 반례

:::example[변이 하나뿐인 그림]
$V = \{1, 2\}$이고 변이 $\{1, 2\}$ 하나인 그래프를 선분으로 그립시다. 두 꼭짓점의 차수가 모두 $1$이므로 $\rho_{\mathfrak{s}}$는 항등치환이고, $\varphi(1, 2) = (2, 1)$, $\varphi(2, 1) = (1, 2)$입니다. 면은 두 다트로 이루어진 것 하나이고, 영역도 선분의 여집합 하나입니다. 변의 오른쪽과 왼쪽이 같은 영역이라는 것이 두 다트가 한 면에 있다는 것으로 나타납니다.
:::

:::example[고립된 꼭짓점이 있는 삼각형]
삼각형을 그리고 그 안쪽에 꼭짓점을 하나 더 찍읍시다. 변은 $3$개, 꼭짓점은 $4$개, 연결 성분은 $2$개이므로 영역은 $3 - 4 + 2 + 1 = 2$개입니다. 면도 $2$개이고, 변이 있는 연결 성분이 하나뿐이므로 면과 영역은 하나씩 짝지어집니다. 면의 개수 $F(G, \rho_{\mathfrak{s}})$는 고립된 꼭짓점의 몫을 더한 $3$이고, (3)의 식 $2 + 2 - 1$과 맞습니다.
:::

:::counterexample[떨어져 있는 두 삼각형의 면과 영역]
서로 만나지 않는 두 삼각형을 나란히 그린 그림에서는 면이 삼각형마다 둘씩 $4$개이고 영역은 $6 - 6 + 2 + 1 = 3$개입니다. (2)의 (i)의 함수는 단사가 아닙니다. 삼각형마다 유계가 아닌 영역을 오른쪽에 두는 면이 하나씩 있어, 두 면이 같은 영역으로 갑니다. (2)의 (ii)에서 연결 그래프라는 가정을 빼면 성립하지 않습니다. 그래도 $F(G, \rho_{\mathfrak{s}}) = 4 = 2 \cdot 2 - 6 + 6$이므로 회전계는 평면 회전계입니다.
:::

## 확인 질문

:::check[삼각형 하나가 다른 삼각형의 안쪽에 있게 그려도 회전계의 결손은 $0$인가?]
그렇습니다. (3)에는 두 삼각형을 어떻게 놓는지에 관한 조건이 없습니다. 면은 역시 $4$개, 영역은 $3$개입니다. 이번에 두 면이 함께 가는 곳은 두 삼각형 사이의 영역입니다. 바깥 삼각형을 그 안쪽을 오른쪽에 두고 도는 면과, 안쪽 삼각형을 그 바깥쪽을 오른쪽에 두고 도는 면이 그 영역을 함께 갖습니다.
:::

:::check[연결 그래프의 그림에서 어떤 영역의 면의 길이가 그 영역의 경계에 포함되는 변의 개수보다 크다면, 그 까닭은 무엇인가?]
두 다트가 모두 그 면에 드는 변이 있기 때문입니다. [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의 (3)의 (iii)에 의해 영역 $P$의 경계에 포함되는 변은 두 다트 가운데 적어도 하나의 오른쪽 영역이 $P$인 변입니다. (2)의 (ii)에 의해 $P$의 면은 오른쪽 영역이 $P$인 다트 전체의 집합이므로, 그 변마다 면의 다트가 하나나 둘 있습니다. 둘인 변만큼 길이가 더 큽니다.
:::
