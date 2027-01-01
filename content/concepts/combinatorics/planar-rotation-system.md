---
title: 평면 회전계
title_en: Planar Rotation Systems
aliases: [평면 회전계를 갖는 그래프, 회전계의 오일러 공식, planar rotation system, graph with a planar rotation system, Euler's formula for rotation systems]
kind: definition
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 결손이 0인 회전계, 곧 |V| − |E| + F(G, ρ) = 2|𝒞_G|인 회전계를 평면 회전계라 하고, 평면 회전계가 있는 그래프를 평면 회전계를 갖는 그래프라 한다. 연결 그래프에서는 |V| − |E| + F(G, ρ) = 2가 된다. 숲의 회전계는 모두 평면 회전계이고, 평면 회전계를 부분그래프로 내려도 평면 회전계이며, 평면 회전계에서 변의 두 다트가 같은 면에 있는 것은 정확히 그 변이 어떤 사이클 위에도 없을 때이다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, symmetric-group, orbits-of-a-permutation, first-return-permutation, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, edges-of-a-tree, rotation-system, faces-of-a-rotation-system, deleting-an-edge-in-a-rotation-system, euler-inequality-for-rotation-systems]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 평면 그래프의 정의 문단 source/sec_gt-planar.ptx:62–68, 소절 Euler's Formula for Planar Graphs 의 진술과 증명 스케치 371–473, 소절 Non-planar Graphs 의 investigation 480–517과 K_{3,3} 정리의 증명 636–661; 2.3 Additional Exercises 1번, 8번, 10번 (source/exercises/gt-planar.ptx:7–22, 151–174, 184–195); 2.8 Chapter Summary 의 Chapter Review 6번 (source/exercises/gt-conc.ptx:289–305); Practice Problems 의 ww-gt-planar-euler-gen (source/practice/gt-planar.ptx:117–133)"
    checked: original
    note: "출처는 평면 그래프를 변이 서로 만나지 않게 그릴 수 있는 그래프로 정의하고(62–68), 연결 평면 그래프에서 v − e + f = 2 를 진술한다(380–390). 이 항목은 그림 대신 결손이 0 인 회전계를 평면 회전계라 정의한다. 그래서 (1)의 연결 그래프의 등식은 정의에서 바로 나오며, 출처의 오일러 공식과 같은 꼴이지만 증명할 내용이 다르다. 평면 회전계가 평면 위의 그림과 같은 것을 가리킨다는 것은 강의 '조르당 곡선 정리와 평면의 위상'에서 증명한다. 출처의 스케치는 '회로를 완성하는 변'(458–459)을 더하면 면이 하나 는다고 하고, 연습문제 8번의 풀이는 사이클 위의 변을 지우면 f' = f − 1 이라 한다(165–170). (4)가 이것을 평면 회전계에서 다트로 진술한 것이다. 같은 풀이는 나무에서 f = 1 이라 하고(165), (2)의 (ii)가 그것을 숲으로 넓혀 진술한다. 연습문제 10번과 ww-gt-planar-euler-gen 은 연결 성분이 k 개인 평면 그래프의 v − e + f 를 묻고 연습 파일의 답은 1 + k 이다. 이 항목의 (1)에서는 2k 이다. 이 사이트의 F(G, ρ) 는 연결 성분마다 센 면을 더하고, 출처는 여러 성분을 한 장에 그려 바깥 영역을 한 번 센다. 예시 '$K_4$에 변 하나를 매단 그래프의 평면 회전계'는 출처 스케치의 spike(새 꼭짓점과 새 변을 함께 더하는 것, 417–421)를 K_4 에 한 번 한 것과 같은 발상이고, 출처는 spike 를 더해도 면의 개수가 그대로라고 적는다(454–456). 같은 절의 investigation 은 K_3 이 평면 그래프라면 면이 몇 개여야 하는지 묻는다(499. 예시 '삼각형과 사각형의 평면 회전계'의 삼각형). Chapter Review 6번은 꼭짓점 10 개, 변 10 개인 그래프가 오일러 공식에 의해 면이 2 개라 하고 그런 그래프가 C_10 뿐이라 답한다(289–305). 같은 예시의 삼각형과 사각형이 꼭짓점과 변의 개수가 같은 사이클이고 면이 2 개인 것과 같은 결론이다. 확인 질문 '연결 그래프의 평면 회전계에서 꼭짓점이 $6$개, 변이 $9$개이면 면의 개수는 몇인가?'의 셈 6 − 9 + f = 2, f = 5 는 K_{3,3} 정리의 증명의 셈(640–641)과 같은 수이고, 연습문제 1번은 꼭짓점 6 개, 변 10 개, 면 5 개인 평면 그래프가 있느냐고 물어 같은 등식으로 아니라고 답한다(7–22). 회전계로 평면성을 정의하는 것은 출처에 없다(검색어 'rotation', 'dart', 'permutation', 'orbit' 을 2.3절 원본과 그 연습문제·연습 파일에서 찾아 0건)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Definition 5.10.1 과 Figure 5.10.2 (p.126), Theorem 5.10.2 와 그 증명 (pp.126–127)"
    checked: original
    note: "출처는 그림으로 평면 그래프를 정의하고(Definition 5.10.1), 연결 평면 그래프의 오일러 공식 r = m − n + 2 를 증명한다(Theorem 5.10.2). 그 증명은 나무가 영역 하나로 평면을 나누고 사이클 위의 변을 지우면 연결이 유지되며 영역이 하나 준다고 그림으로 적는다. (2)의 (ii)와 (4)가 회전계로 같은 사실을 진술한 것이다. Figure 5.10.2(p.126)는 K_4 를 변이 만나지 않게 그린 그림이고, 예시 '$K_4$에 변 하나를 매단 그래프의 평면 회전계'는 그 K_4 에 변 하나를 더한 그래프를 쓴다. 출처는 그림의 영역으로 말하고 다트나 치환을 쓰지 않는다(5.10절에서 'rotation', 'dart', 'permutation', 'orbit' 0건)."
status: reviewed
updated: 2027-01-01
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 부분그래프, $G - e$, $G - v$, $G[S]$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 사이클이 지나는 변은 [[cycle-in-a-graph|그래프의 사이클]]의 것이며, 숲과 나무는 [[tree|나무와 숲]]의 것이다. 다트, $D_G$, 회전계는 [[rotation-system|다트와 회전계]]의 것이고, 면 치환 $\varphi_\rho$, 면, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]]의 것이며, 내린 회전계는 [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 것이고, 결손 $\operatorname{def}(G, \rho)$는 [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 것이다. 처음 돌아오는 치환 $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**평면 회전계.** $G$의 회전계 $\rho$가 $G$의 **평면 회전계**(planar rotation system)인 것은 정확히 $\operatorname{def}(G, \rho) = 0$일 때, 곧
$$
|V| - |E| + F(G, \rho) = 2|\mathcal{C}_G|
$$
일 때이다. $G$에 평면 회전계가 있을 때 $G$를 **평면 회전계를 갖는 그래프**라 한다.

이 사이트는 "평면 그래프"라는 이름을 정의하지 않는다. 평면 회전계를 갖는 그래프가 평면에 변이 서로 만나지 않게 그릴 수 있는 그래프와 같다는 것은 강의 "조르당 곡선 정리와 평면의 위상"에서 증명하며, 이 항목은 쓰지 않는다. 아래 (1)의 등식 $|V| - |E| + F(G, \rho) = 2$를 **회전계의 오일러 공식**이라 한다. 이것은 복소수 강의의 코사인과 사인 항목에서 오일러 공식이라 부르는 $\exp(iy) = \cos y + i \sin y$와 다른 것이다.

다음이 성립한다.

1. (면의 개수) $\rho$가 $G$의 평면 회전계이면
   $$
   F(G, \rho) = 2|\mathcal{C}_G| - |V| + |E|
   $$
   이다. $G$가 연결 그래프이기도 하면 $|V| - |E| + F(G, \rho) = 2$이다.
2. (변이 없는 그래프와 숲)
   - (i) $E = \emptyset$이면 $G$의 회전계는 하나뿐이고 평면 회전계이다.
   - (ii) $G$가 숲이면 $G$의 모든 회전계 $\rho$는 평면 회전계이고 $F(G, \rho) = |\mathcal{C}_G|$이다. 특히 $G$가 나무이면 $F(G, \rho) = 1$이다.
3. (부분그래프) $\rho$가 $G$의 평면 회전계이고 $H$가 $G$의 부분그래프이면 $\rho_{\downarrow D_H}$는 $H$의 평면 회전계이다. 따라서 평면 회전계를 갖는 그래프의 부분그래프는 평면 회전계를 갖는 그래프이다. 특히 $e \in E$이면 $G - e$가, $v \in V$이고 $V \ne \{v\}$이면 $G - v$가, $S$가 $V$의 공집합이 아닌 부분집합이면 $G[S]$가 평면 회전계를 갖는 그래프이다.
4. (변 지우기) $\rho$가 $G$의 평면 회전계이고 $e = \{x, y\} \in E$, $a = (x, y)$, $b = (y, x)$이며 $\rho'$이 $\rho$를 $G - e$로 내린 회전계라 하자. 다음 셋은 서로 같은 조건이다.
   - (i) $a$와 $b$가 $(G, \rho)$의 같은 면에 있다.
   - (ii) $x$와 $y$가 $G - e$에서 이어져 있지 않다.
   - (iii) $e$는 $G$의 어떤 사이클도 지나지 않는 변이다.
   
   이 조건이 성립하면 $F(G - e, \rho') = F(G, \rho) + 1$이고 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다. 성립하지 않으면 $F(G - e, \rho') = F(G, \rho) - 1$이고 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, and subgraphs, $G - e$, $G - v$ and $G[S]$ are as in the entry on subgraphs. Being connected, $\mathcal{C}_G$ and connected graphs are as in the entry on components, an edge that a cycle passes through is as in the entry on cycles, and forests and trees are as in the entry on trees. Darts, $D_G$ and rotation systems are as in the entry on darts and rotation systems, the face permutation $\varphi_\rho$, faces and the number of faces $F(G, \rho)$ are as in the entry on faces, the restricted rotation system is as in the entry on deleting an edge, and the defect $\operatorname{def}(G, \rho)$ is as in the entry on Euler's inequality. First-return permutations $\rho_{\downarrow A}$ are as before. Below, $G = (V, E)$ is a graph.

**Planar rotation systems.** A rotation system $\rho$ of $G$ is a **planar rotation system** of $G$ exactly when $\operatorname{def}(G, \rho) = 0$, that is, when
$$
|V| - |E| + F(G, \rho) = 2|\mathcal{C}_G|.
$$
If $G$ has a planar rotation system, $G$ is called a **graph with a planar rotation system**.

This site does not define the name "planar graph". That a graph has a planar rotation system exactly when it can be drawn in the plane without crossing edges is proved in the course "The Jordan Curve Theorem and the Topology of the Plane" and is not used in this entry. The equality $|V| - |E| + F(G, \rho) = 2$ in (1) below is called **Euler's formula for rotation systems**. It is different from the formula $\exp(iy) = \cos y + i \sin y$ called Euler's formula in the entry on cosine and sine of the complex numbers course.

The following hold.

1. (Number of faces) If $\rho$ is a planar rotation system of $G$, then
   $$
   F(G, \rho) = 2|\mathcal{C}_G| - |V| + |E|.
   $$
   If moreover $G$ is connected, then $|V| - |E| + F(G, \rho) = 2$.
2. (Graphs without edges and forests)
   - (i) If $E = \emptyset$, then $G$ has exactly one rotation system, and it is planar.
   - (ii) If $G$ is a forest, then every rotation system $\rho$ of $G$ is planar and $F(G, \rho) = |\mathcal{C}_G|$. In particular, if $G$ is a tree, then $F(G, \rho) = 1$.
3. (Subgraphs) If $\rho$ is a planar rotation system of $G$ and $H$ is a subgraph of $G$, then $\rho_{\downarrow D_H}$ is a planar rotation system of $H$. Hence every subgraph of a graph with a planar rotation system is a graph with a planar rotation system. In particular, $G - e$ for $e \in E$, $G - v$ for $v \in V$ with $V \ne \{v\}$, and $G[S]$ for a nonempty subset $S$ of $V$ are graphs with a planar rotation system.
4. (Deleting an edge) Let $\rho$ be a planar rotation system of $G$, $e = \{x, y\} \in E$, $a = (x, y)$, $b = (y, x)$, and let $\rho'$ be the rotation system restricted from $\rho$ to $G - e$. The following three conditions are equivalent.
   - (i) $a$ and $b$ lie in the same face of $(G, \rho)$.
   - (ii) $x$ and $y$ are not connected in $G - e$.
   - (iii) No cycle of $G$ passes through $e$.
   
   If the condition holds, then $F(G - e, \rho') = F(G, \rho) + 1$ and $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$. If it does not hold, then $F(G - e, \rho') = F(G, \rho) - 1$ and $\mathcal{C}_{G - e} = \mathcal{C}_G$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers.
:::

## 직관

평면 위에 변이 서로 만나지 않게 그린 연결 그래프에서는 $|V| - |E| + (\text{영역의 개수}) = 2$입니다. [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]은 회전계 일반에서 이것이 부등식 $\le$로 남는다는 것이었고, 평면 회전계는 등호가 성립하는 회전계입니다. 그림을 쓰지 않고 이 등호로 "평면에 그린 것처럼 행동하는" 회전계를 가려냅니다.

비유가 정의에 맞는 곳은 이렇습니다. 연결 성분마다 따로 그린 그림의 영역을 모두 더한 것이 $F(G, \rho)$이고, 성분마다 오일러 공식을 더하면 오른쪽이 $2|\mathcal{C}_G|$가 됩니다. 이 정의가 실제 그림과 맞는다는 것은 증명하지 않으므로, 이 사이트에서 "평면 회전계"라는 말은 이 정의의 뜻으로만 씁니다.

결손은 부분그래프로 내려도 늘지 않으므로, 평면 회전계를 갖는 그래프에서 변이나 꼭짓점을 지워도 평면 회전계를 갖는 그래프입니다((3)). 그림으로 말하면 그린 그림에서 몇 변을 지워도 여전히 만나지 않게 그린 그림이라는 것입니다. 또 평면 회전계에서는 회전계 일반에서 한 방향만 성립하던 "두 다트가 다른 면에 있으면 사이클 위의 변"이 양방향이 됩니다((4)).

:::figure{name="planar-rotation-system" alt="꼭짓점이 1, 2, 3, 4인 완전그래프의 그림. 변마다 두 다트가 나란히 있고, 다트 (1, 4)에서 출발한 면이 1, 4, 2를 지나 1로 돌아온다. 면은 넷이다."}
$K_4$의 회전계에서 다트 하나의 면을 따라가는 그림입니다. 번호는 지나는 차례입니다. 꼭짓점을 하나도 뒤집지 않으면 꼭짓점마다 시계 반대 방향으로 돌고, 면이 넷이어서 평면 회전계입니다. 꼭짓점 하나의 차례를 뒤집으면 면이 둘로 줄어 등식이 깨집니다.
:::

## 증명

:::idea
(1)은 정의를 옮겨 적은 것이다. (2)는 숲에서 $|V| - |E| = |\mathcal{C}_G|$라는 것과, 면의 개수가 연결 성분의 개수 이상이라는 것을 오일러 부등식과 맞물린다. (3)은 결손이 부분그래프로 내려도 늘지 않고 $0$ 이상이라는 것이다. (4)는 두 다트가 같은 면에 있는데 두 끝이 이어져 있으면 결손이 $2$ 줄어 음수가 된다는 것이다.
:::

:::hint
(4)에서 (i)이고 (ii)가 아니라고 해 보세요. [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (2)의 (i)에 의해 $\operatorname{def}(G - e, \rho')$는 얼마인가요?
:::

:::proof
**(1)** 결손의 정의에 의해 $\operatorname{def}(G, \rho) = 0$은 $|V| - |E| + F(G, \rho) = 2|\mathcal{C}_G|$이고, (Z6), (Z7)로 옮기면 $F(G, \rho) = 2|\mathcal{C}_G| - |V| + |E|$이다. $G$가 연결 그래프이면 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $|\mathcal{C}_G| = 1$이다.

**(2)** (i) [[rotation-system|다트와 회전계]]의 (3)에 의해 회전계는 $i_\emptyset$ 하나뿐이고, [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (4)에 의해 그 결손은 $0$이다.

(ii) $G$가 숲이면 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $|V| - |E| = |\mathcal{C}_G|$이므로
$$
\begin{aligned}
\operatorname{def}(G, \rho) &= 2|\mathcal{C}_G| - |\mathcal{C}_G| - F(G, \rho) \\
&= |\mathcal{C}_G| - F(G, \rho)
\end{aligned}
$$
이다. 회전계의 오일러 부등식의 (1)의 (iii)에 의해 이것은 $0$ 이하이고, 같은 항목의 (4)에 의해 $0$ 이상이다. (L1)에 의해 $\operatorname{def}(G, \rho) = 0$이고 $F(G, \rho) = |\mathcal{C}_G|$이다. $G$가 나무이면 연결 그래프이므로 $|\mathcal{C}_G| = 1$이다.

**(3)** 회전계의 오일러 부등식의 (5)에 의해 $\rho_{\downarrow D_H}$는 $H$의 회전계이고 $\operatorname{def}(H, \rho_{\downarrow D_H}) \le \operatorname{def}(G, \rho) = 0$이며, 같은 항목의 (4)에 의해 $\operatorname{def}(H, \rho_{\downarrow D_H}) \ge 0$이다. (L1)에 의해 결손은 $0$이다. $G - e$, $G - v$, $G[S]$는 [[subgraph|부분그래프]]의 (2)의 (i)에 의해 $G$의 부분그래프이다.

**(4)** (i)이 성립하고 (ii)가 성립하지 않는다고, 곧 $a$와 $b$가 같은 면에 있고 $x$와 $y$가 $G - e$에서 이어져 있다고 하자. 회전계의 오일러 부등식의 (2)의 (i)에 의해 $\operatorname{def}(G - e, \rho') = 0 - 2 = -2$이다. 그런데 회전계에서 변 지우기의 (2)에 의해 $\rho'$은 $G - e$의 회전계이고, 오일러 부등식의 (4)에 의해 그 결손은 $0$ 이상이므로 어긋난다. 따라서 (i)이면 (ii)이다.

(i)이 성립하지 않으면, 곧 $a$와 $b$가 다른 면에 있으면 [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 (5)에 의해 $x$와 $y$는 $G - e$에서 이어져 있으므로 (ii)가 성립하지 않는다. 따라서 (ii)이면 (i)이다. (ii)와 (iii)이 같은 조건이라는 것은 [[tree|나무와 숲]]의 (1)의 (i)이다.

조건이 성립하면 회전계에서 변 지우기의 (4)의 (i)에 의해 $F(G - e, \rho') = F(G, \rho) + 1$이고, (iii)과 나무와 숲의 (1)의 (ii)에 의해 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다. 성립하지 않으면 회전계에서 변 지우기의 (4)의 (ii)와 (5)에 의해 $F(G - e, \rho') = F(G, \rho) - 1$이고 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다.
:::

## 예시와 반례

:::example[삼각형과 사각형의 평면 회전계]
변이 셋인 삼각형 $V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}\}$의 회전계는 하나뿐이고 면이 둘이므로([[faces-of-a-rotation-system|회전계의 면]]의 예시 '삼각형의 두 면') $3 - 3 + 2 = 2$이고 평면 회전계입니다. 사각형 $V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 4\}, \{4, 3\}, \{3, 1\}\}$의 회전계도 하나뿐이고 면이
$$
\begin{gathered}
\{(1, 2), (2, 4), (4, 3), (3, 1)\}, \\
\{(1, 3), (3, 4), (4, 2), (2, 1)\}
\end{gathered}
$$
의 둘이므로 $4 - 4 + 2 = 2$이고 평면 회전계입니다. 이 사각형은 [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 예시 '다이아몬드 모양 그래프에서 대각선 지우기'의 $G - e$입니다. 거기서 결손이 $0$인 회전계를 내린 것이므로 (3)에 의해서도 평면 회전계입니다.
:::

:::example[$K_4$에 변 하나를 매단 그래프의 평면 회전계]
[[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 예시 '완전그래프 $K_4$의 회전계'의 결손이 $0$인 회전계에 꼭짓점 $5$와 변 $\{4, 5\}$를 더한 그래프를 생각합니다. 꼭짓점 $4$에서는 $(4, 1) \to (4, 2) \to (4, 3) \to (4, 5) \to (4, 1)$로 돌리고, 나머지 꼭짓점에서는 그 회전계 그대로 돌립니다. 면을 따라가면 $\{(1, 2), (2, 3), (3, 1)\}$, $\{(1, 4), (4, 2), (2, 1)\}$, $\{(2, 4), (4, 3), (3, 2)\}$, 그리고
$$
\{(1, 3), (3, 4), (4, 5), (5, 4), (4, 1)\}
$$
의 넷이고, $5 - 7 + 4 = 2$이므로 평면 회전계입니다. 변 $\{4, 5\}$는 어떤 사이클도 지나지 않고, 그 두 다트 $(4, 5)$와 $(5, 4)$는 같은 면에 있습니다((4)). 변 $\{1, 2\}$는 사이클 $1, 2, 3, 1$이 지나는 변이고, 두 다트는 서로 다른 면 $\{(1, 2), (2, 3), (3, 1)\}$과 $\{(1, 4), (4, 2), (2, 1)\}$에 있습니다.
:::

:::counterexample[다이아몬드 모양 그래프의 평면이 아닌 회전계]
[[faces-of-a-rotation-system|회전계의 면]]의 예시 '다이아몬드 모양 그래프에서 면의 개수가 다른 두 회전계'의 뒤의 회전계는 결손이 $2$이므로 평면 회전계가 아닙니다. 그래프는 앞의 회전계로 평면 회전계를 갖는 그래프이지만, 그 그래프의 회전계가 모두 평면 회전계인 것은 아닙니다. 이 회전계에서는 대각선 $\{2, 3\}$이 사이클 위의 변인데도 두 다트가 같은 면에 있어 (4)가 성립하지 않습니다.
:::

## 확인 질문

:::check[연결 그래프의 평면 회전계에서 꼭짓점이 $6$개, 변이 $9$개이면 면의 개수는 몇인가?]
$\rho$가 평면 회전계이면 (1)에 의해 $F(G, \rho) = 2 - 6 + 9 = 5$입니다. 이 계산은 $\rho$가 평면 회전계라는 가정에서 나온 것이고, 평면 회전계가 아닌 회전계에서는 오일러 부등식에 의해 $F(G, \rho) \le 5$만 알 수 있습니다.
:::

:::check[연결 그래프의 평면 회전계에서 변 하나를 지웠더니 연결 그래프가 아니게 되었다. 내린 회전계의 면의 개수는 어떻게 되는가?]
$x$와 $y$가 $G - e$에서 이어져 있지 않으므로 (4)의 (ii)가 성립하고, 면의 개수가 $1$ 늡니다. 연결 성분도 하나에서 둘로 늘어 $|V| - (|E| - 1) + (F(G, \rho) + 1) = 2 + 2 = 4 = 2 \cdot 2$입니다.
:::
