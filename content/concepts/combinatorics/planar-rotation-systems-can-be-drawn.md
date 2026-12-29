---
title: 평면 회전계는 그려진다
title_en: Planar Rotation Systems Can Be Drawn
aliases: [회전계를 그리기, 그림과 평면 회전계, 평면에 그릴 수 있는 그래프의 판정, drawing a rotation system, combinatorial planarity]
kind: theorem
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 그래프의 회전계가 평면 회전계이면 그것을 회전계로 갖는 꺾은선 그림이 있다. 그림의 회전계는 언제나 평면 회전계이므로, 평면에 그릴 수 있다는 것과 평면 회전계를 갖는다는 것과 꺾은선으로 그릴 수 있다는 것은 서로 같은 조건이다. 증명은 변 하나를 지운 그래프를 먼저 그리고, 그 변의 두 끝에서 정해진 자리의 부채꼴이 한 영역에 든다는 것을 보여 그 영역 안에서 잇는다.
requires: [graph, subgraph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, drawing-of-a-graph, complement-of-a-drawing, polygonal-drawing, rotation-system-of-a-drawing, faces-and-regions, rotation-system, faces-of-a-rotation-system, deleting-an-edge-in-a-rotation-system, euler-inequality-for-rotation-systems, planar-rotation-system, first-return-permutation, transposition-changes-orbit-count, orbits-of-a-permutation, polygonal-connectedness-of-open-sets, plane-and-complex-plane, arcs-do-not-separate-the-plane, compact-space, compact-metric-closed-and-bounded, open-ball, mathematical-induction, complex-exponential-function]
proof: full
sources:
  - ref: afp-planarity-certificates
    loc: "초록"
    checked: original
    note: "출처의 초록은 평면성을 combinatorial map 으로 형식화하고, 쿠라토프스키 정리에서 combinatorial planarity 가 나온다는 것을 증명한다고 적는다. 이 항목의 (3)과 (4)는 쿠라토프스키 정리를 거치지 않고 그림과 회전계를 바로 잇는다. 초록은 평면성의 증서인 combinatorial map 을 검사하는 프로그램도 다룬다고 적는다. 확인 질문 '주어진 그래프를 평면에 그릴 수 있는지를 유한 번의 셈으로 알아낼 수 있는가?'에서 회전계마다 결손을 확인하는 것과 같은 발상이다. 진술과 증명은 이 사이트가 썼다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Definition 5.10.1 (p.126), Theorem 5.10.2 의 증명 (p.127)"
    checked: original
    note: "출처는 그림이 있는 그래프를 planar 라 정의한다. (4)의 (i)이 그 정의이다. Theorem 5.10.2 의 증명은 사이클 위의 변을 하나씩 지워 나무까지 내려가는 귀납이다. 이 항목의 (3)의 증명도 차수가 1 인 꼭짓점이 없으면 사이클 위의 변을 지우는데, 지운 변을 다시 그려 넣는 방향이 증명의 내용이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:22, 64–87, 120–128"
    checked: original
    note: "출처는 변을 꺾은선 호로 그린 그림으로 planar 를 정의하고, 임의의 곡선 대신 꺾은선 호를 써도 제약이 되지 않는다고 한다. (4)의 (i)과 (ii)가 같다는 것이 그 내용이다. 오일러 공식의 증명은 변 하나를 지울 때 그래프가 연결로 남는지에 따라 나눈다. 출처는 planar 인지의 판정으로 쿠라토프스키 정리를 증명 없이 진술하고, 그것을 쓰는 효율적인 알고리즘이 있다고 적는다. (4)는 부분그래프 대신 회전계로 하는 판정이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Euler's Formula for Planar Graphs, source/sec_gt-planar.ptx:413–461; 2.8 Chapter Summary 의 Chapter Review, source/exercises/gt-conc.ptx:259–264"
    checked: original
    note: "출처는 그림을 한 단계씩 만들면서 새 꼭짓점과 그것을 잇는 변을 함께 더하거나 있던 두 꼭짓점을 변으로 잇는다. (1)과 (2)가 이 두 단계를 정해진 회전계에 맞추어 하는 것이다. 정사각형에 대각선 하나를 그은 그래프가 그 단계를 보이는 그림(424–450)에 나오며, 예시 '사각형에 대각선을 그려 넣기'에서 얻는 그래프와 같다. Chapter Review 의 풀이는 모든 나무가 planar 라고 적는다. 예시 '나무는 어떤 차례로든 그려진다'는 이웃의 차례까지 정해 준 경우이다."
  - ref: planetmath-plane-topology
    loc: "05C10-KuratowskisTheorem.tex:29"
    checked: original
    note: "출처는 유한그래프가 planar 인 것은 K_5 나 K_{3,3} 과 동형이거나 그 세분인 부분그래프를 갖지 않는 것과 같다고 증명 없이 진술한다. (4)는 같은 성질을 회전계로 판정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\rho$는 $G$의 [[rotation-system|회전계]]이다. 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], $G - e$와 $G - v$는 [[subgraph|부분그래프]], 처음 돌아오는 치환 $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]], 평면 회전계는 [[planar-rotation-system|평면 회전계]]의 것이다. $\mathfrak{s}|_H$와 "평면에 그릴 수 있다"는 [[drawing-of-a-graph|그래프의 그림]], 꺾은선 그림은 [[polygonal-drawing|꺾은선 그림]]의 것이고, 꺾은선 그림 $\mathfrak{s}$의 회전계 $\rho_{\mathfrak{s}}$, 뒤집은 다트 $d^-$, 오른쪽 영역 $R_{\mathfrak{s}}(d)$는 [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의 것이다. 다음이 성립한다.

1. (차수가 1인 꼭짓점을 그려 넣기) $y \in V$이고 $\deg_G(y) = 1$이라 하자. $\mathfrak{t}$가 $G - y$의 꺾은선 그림이고 $\rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-y}}$이면, $\mathfrak{s}|_{G-y} = \mathfrak{t}$이고 $\rho_{\mathfrak{s}} = \rho$인 $G$의 꺾은선 그림 $\mathfrak{s}$가 있다.
2. (변 하나를 그려 넣기) $e = \{x, y\} \in E$이고 $x$와 $y$의 $G$에서의 차수가 모두 $2$ 이상이라 하자. $a = (x, y)$, $b = (y, x)$로 두면 $c_1 = \rho^{-1}(a)$와 $c_2 = \rho^{-1}(b)$는 $G - e$의 다트이다. $\mathfrak{t}$가 $G - e$의 꺾은선 그림이고 $\rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-e}}$이며 $R_{\mathfrak{t}}(c_1^-) = R_{\mathfrak{t}}(c_2^-)$이면, $\mathfrak{s}|_{G-e} = \mathfrak{t}$이고 $\rho_{\mathfrak{s}} = \rho$인 $G$의 꺾은선 그림 $\mathfrak{s}$가 있다.
3. (회전계를 그리기) $\rho$가 $G$의 평면 회전계인 것은 정확히 $\rho_{\mathfrak{s}} = \rho$인 $G$의 꺾은선 그림 $\mathfrak{s}$가 있을 때이다.
4. (평면에 그릴 수 있는 그래프의 판정) 다음 셋은 서로 같은 조건이다.
   - (i) $G$를 평면에 그릴 수 있다.
   - (ii) $G$의 꺾은선 그림이 있다.
   - (iii) $G$는 평면 회전계를 갖는 그래프이다.
:::

:::english
Let $G = (V, E)$ be a graph and let $\rho$ be a rotation system of $G$. The degree $\deg_G(v)$ is as in the entry on degrees, $G - e$ and $G - v$ as in the entry on subgraphs, the first-return permutation $\rho_{\downarrow A}$ and planar rotation systems as in the entries of those names. The drawing $\mathfrak{s}|_H$ and the phrase "can be drawn in the plane" are as in the entry on drawings of a graph, polygonal drawings as in the entry of that name, and the rotation system $\rho_{\mathfrak{s}}$ of a polygonal drawing $\mathfrak{s}$, the reversed dart $d^-$ and the region $R_{\mathfrak{s}}(d)$ to the right of $d$ as in the entry on the rotation system of a polygonal drawing. The following hold.

1. (Adding a vertex of degree 1) Let $y \in V$ with $\deg_G(y) = 1$. If $\mathfrak{t}$ is a polygonal drawing of $G - y$ with $\rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-y}}$, then there is a polygonal drawing $\mathfrak{s}$ of $G$ with $\mathfrak{s}|_{G-y} = \mathfrak{t}$ and $\rho_{\mathfrak{s}} = \rho$.
2. (Adding an edge) Let $e = \{x, y\} \in E$ and suppose that $x$ and $y$ both have degree at least $2$ in $G$. Put $a = (x, y)$, $b = (y, x)$. Then $c_1 = \rho^{-1}(a)$ and $c_2 = \rho^{-1}(b)$ are darts of $G - e$. If $\mathfrak{t}$ is a polygonal drawing of $G - e$ with $\rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-e}}$ and $R_{\mathfrak{t}}(c_1^-) = R_{\mathfrak{t}}(c_2^-)$, then there is a polygonal drawing $\mathfrak{s}$ of $G$ with $\mathfrak{s}|_{G-e} = \mathfrak{t}$ and $\rho_{\mathfrak{s}} = \rho$.
3. (Drawing a rotation system) $\rho$ is a planar rotation system of $G$ if and only if there is a polygonal drawing $\mathfrak{s}$ of $G$ with $\rho_{\mathfrak{s}} = \rho$.
4. (A criterion for graphs that can be drawn in the plane) The following three conditions are equivalent.
   - (i) $G$ can be drawn in the plane.
   - (ii) $G$ has a polygonal drawing.
   - (iii) $G$ is a graph with a planar rotation system.
:::

## 직관

평면 회전계는 꼭짓점마다 이웃의 차례를 적어 둔 표이고, 그 표로 면을 세었을 때 오일러 공식의 수가 맞는 것입니다. 표에는 점의 자리도 곡선도 없습니다. 이 정리는 수만 맞으면 표대로 그릴 수 있다고 말합니다.

그리는 방법은 변을 하나 지운 표를 먼저 그리고, 지운 변을 제자리에 다시 넣는 것입니다. 표는 새 변이 $x$에서 어느 두 변 사이로 나가야 하는지, $y$에서 어느 두 변 사이로 들어가야 하는지를 정해 줍니다. 문제는 그 두 틈이 같은 영역을 보고 있는지입니다. 서로 다른 영역을 보고 있으면 다른 변을 건너지 않고는 이을 수 없습니다.

바로 여기서 "평면"이라는 가정이 쓰입니다. 지운 변이 사이클 위에 있으면, 평면 회전계에서는 그 변의 두 다트가 서로 다른 면에 있습니다. 변을 지우면 두 면이 하나로 합쳐집니다. 두 틈은 합쳐진 면의 두 모퉁이이고, 앞의 항목에서 본 대로 한 면의 다트는 모두 같은 영역을 오른쪽에 둡니다. 그래서 두 틈은 같은 영역을 봅니다. 영역은 연결된 열린집합이므로 그 안에서 꺾은선으로 이을 수 있습니다.

## 증명

:::idea
(1)과 (2)는 그려 넣은 변이 정해진 부채꼴 안에서 나가면 회전계가 $\rho$가 된다는 것입니다. (3)은 연결 그래프에서 변의 개수에 대한 귀납으로 보입니다. 차수가 $1$인 꼭짓점이 있으면 (1)을, 없으면 사이클 위의 변을 하나 지워 (2)를 씁니다. 연결 그래프가 아니면 연결 성분마다 그려 떨어뜨려 놓습니다.
:::

:::hint
$\rho$와 $\sigma$가 둘 다 $G$의 회전계이고 $G - e$로 내린 것이 같다고 합시다. $\sigma(c_1) = a$이고 $\sigma(c_2) = b$이면 $\sigma = \rho$입니까? 남은 다트 $a$에서의 값은 무엇으로 정해집니까?
:::

:::hint
$\varphi$가 $\rho$의 면 치환일 때 $\varphi(c_1^-)$과 $\varphi(c_2^-)$은 무엇입니까?
:::

:::proof
"그림 (4)", "꺾은선 (3)", "회전계 그림 (2)", "변 지우기 (3)", "평면 (4)"는 차례로 [[drawing-of-a-graph|그래프의 그림]], [[polygonal-drawing|꺾은선 그림]], [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]], [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]], [[planar-rotation-system|평면 회전계]]의 번호이다. $\operatorname{ccw}$와 부채꼴 $W_{\mathfrak{t}}(d, r)$는 꺾은선 그림의 회전계의 것이다. $W_{\mathfrak{t}}(d, r)$는 $d$와 $\rho_{\mathfrak{t}}(d)$ 사이의 부채꼴이고, 작은 $r$에서 $|\mathfrak{t}|$와 만나지 않으며 영역 $R_{\mathfrak{t}}(d^-)$에 포함된다.

**회전계의 비교.** $e = \{x, y\} \in E$, $a = (x, y)$, $b = (y, x)$, $D' = D_G - \{a, b\}$이고 $\sigma$가 $G$의 회전계이며 $\sigma_{\downarrow D'} = \rho_{\downarrow D'}$이라 하자. 또 $x$의 차수가 $2$ 이상이면 $\sigma(\rho^{-1}(a)) = a$이고, $y$의 차수가 $2$ 이상이면 $\sigma(\rho^{-1}(b)) = b$라 하자. 그러면 $\sigma = \rho$이다.

$d \in D'$이고 $\sigma(d) \in D'$, $\rho(d) \in D'$이면 [[first-return-permutation|처음 돌아오는 치환]]의 (1)의 (iv)에 의해 $\sigma(d) = \sigma_{\downarrow D'}(d) = \rho_{\downarrow D'}(d) = \rho(d)$이다. 회전계는 꼬리를 지키므로 꼬리가 $x$도 $y$도 아닌 다트에서는 이 조건이 성립하고 두 값이 같다. $D_G(x)$에는 $a$가 들고 $b$는 들지 않는다. $x$의 차수가 $1$이면 $\sigma(a) = a = \rho(a)$이다. $2$ 이상이면 $c = \rho^{-1}(a)$는 $a$와 다르고 $\sigma(c) = a = \rho(c)$이다. $D_G(x)$의 $a$도 $c$도 아닌 다트에서는 $\sigma$의 값도 $\rho$의 값도 $a$가 아니므로 두 값이 같다. $\sigma$와 $\rho$는 둘 다 $D_G(x)$ 위의 전단사이고 $a$가 아닌 모든 다트에서 같으므로 $a$에서도 같다. $D_G(y)$에서도 같은 논법이 통한다.

**(1).** $y$의 이웃을 $x$라 하고 $e = \{x, y\}$, $a$, $b$를 위와 같이 둔다. $y$에 붙은 변은 $e$뿐이므로 $D_{G-y} = D_G - \{a, b\}$이다. $z = \mathfrak{t}(x)$라 하자.

$\deg_G(x) \ge 2$이면 $c = \rho^{-1}(a)$는 $a$와 다르고(다트와 회전계의 (4)의 (i)) 꼬리가 $x$이므로 $D_{G-y}$의 다트이다. $W_{\mathfrak{t}}(c, r) \cap |\mathfrak{t}| = \emptyset$인 $r > 0$을 잡고, $\theta = \operatorname{ccw}\bigl(u_{\mathfrak{t}}(c), u_{\mathfrak{t}}(\rho_{\mathfrak{t}}(c))\bigr)$에 대하여 $u_1 = u_{\mathfrak{t}}(c)\exp(i\theta/2)$로 둔다. $\deg_G(x) = 1$이면 $x$는 $G - y$의 고립된 꼭짓점이므로, $C(z, r) \cap |\mathfrak{t}| = \{z\}$인 $r > 0$을 잡고(꺾은선 (3)의 (i)) $u_1 = 1$로 둔다. 두 경우 모두 $0 < s < r$이면 $z + su_1 \notin |\mathfrak{t}|$이다.

$y$의 자리를 $z + (r/2)u_1$로 하고 $e$의 호를 선분 $[z, z + (r/2)u_1]$로 하면, 그림 (4)의 (i)과 (ii)에 의해 $G$의 꺾은선 그림 $\mathfrak{s}$를 얻는다. $\mathfrak{s}|_{G-y} = \mathfrak{t}$이고 $u_{\mathfrak{s}}(a) = u_1$이다. 회전계 그림 (5)에 의해 $(\rho_{\mathfrak{s}})_{\downarrow D_{G-y}} = \rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-y}}$이다. $\deg_G(x) \ge 2$이면 $\operatorname{ccw}(u_{\mathfrak{s}}(c), u_1) = \theta/2$이고, $D_{G-y}(x)$의 모든 다트 $g$에서 $\operatorname{ccw}(u_{\mathfrak{s}}(c), u_{\mathfrak{s}}(g)) \ge \theta$이므로($\rho_{\mathfrak{t}}$의 정의) $\rho_{\mathfrak{s}}(c) = a$이다. $y$의 차수는 $1$이다. 회전계의 비교에 의해 $\rho_{\mathfrak{s}} = \rho$이다.

**(2).** $x$의 차수가 $2$ 이상이므로 $c_1 \ne a$이고, $c_1$의 꼬리는 $x$이므로 $c_1 \ne b$이다. 따라서 $c_1 \in D_G - \{a, b\} = D_{G-e}$이고, $c_2$도 그렇다.

$P = R_{\mathfrak{t}}(c_1^-) = R_{\mathfrak{t}}(c_2^-)$, $z_1 = \mathfrak{t}(x)$, $z_2 = \mathfrak{t}(y)$라 하자. $W_{\mathfrak{t}}(c_1, r)$와 $W_{\mathfrak{t}}(c_2, r)$가 $P$에 포함되는 $r > 0$을 잡는다. $k = 1, 2$에 대하여 $\theta_k = \operatorname{ccw}\bigl(u_{\mathfrak{t}}(c_k), u_{\mathfrak{t}}(\rho_{\mathfrak{t}}(c_k))\bigr)$, $u_k = u_{\mathfrak{t}}(c_k)\exp(i\theta_k/2)$, $p_k = z_k + (r/2)u_k$로 두면, 선분 $[z_k, p_k]$에서 $z_k$를 뺀 것은 $P$에 포함된다. $P$는 연결인 열린집합이므로([[complement-of-a-drawing|그림의 영역]]의 (2)) $p_1$에서 $p_2$로 가는 $P$ 안의 꺾은선이 있다([[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (5)를 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]으로 옮긴다). 그 상을 $Q$라 하고
$$
L = [z_1, p_1] \cup Q \cup [p_2, z_2]
$$
로 두자. $L$은 $z_1$에서 $z_2$로 가는 꺾은선의 상이고 $L - \{z_1, z_2\} \subseteq P$이다. 꺾은선 (2)에 의해 $L$은 끝점이 $z_1$, $z_2$인 꺾은선 호 $A$를 포함한다. $A - \{z_1, z_2\} \subseteq P$이므로 $A \cap |\mathfrak{t}| = \{z_1, z_2\}$이고, 그림 (4)의 (ii)에 의해 $\mathfrak{t}$에 $e$의 호 $A$를 더한 것은 $G$의 꺾은선 그림이다. 이것을 $\mathfrak{s}$라 하자. $\mathfrak{s}|_{G-e} = \mathfrak{t}$이다.

$u_{\mathfrak{s}}(a) = u_1$이다. $Q \cup [p_2, z_2]$는 콤팩트이고 $z_1$을 품지 않는다($z_1 \notin P$이고 $z_1 \ne z_2$이다). 그러므로 충분히 작은 $\delta > 0$에서 $L \cap C(z_1, \delta) = [z_1, z_1 + \delta u_1]$이다. $A \subseteq L$이므로 꺾은선 (3)의 (i)에 의해, 더 작은 $\delta$에서 $[z_1, z_1 + \delta u_{\mathfrak{s}}(a)] = A \cap C(z_1, \delta) \subseteq [z_1, z_1 + \delta u_1]$이고 두 방향은 같다. 마찬가지로 $u_{\mathfrak{s}}(b) = u_2$이다.

(1)에서처럼 $\operatorname{ccw}(u_{\mathfrak{s}}(c_1), u_{\mathfrak{s}}(a)) = \theta_1/2$이고 $D_{G-e}(x)$의 다트까지의 각은 모두 $\theta_1$ 이상이므로 $\rho_{\mathfrak{s}}(c_1) = a$이다. 같은 까닭으로 $\rho_{\mathfrak{s}}(c_2) = b$이다. 회전계 그림 (5)에 의해 $(\rho_{\mathfrak{s}})_{\downarrow D_{G-e}} = \rho_{\mathfrak{t}} = \rho_{\downarrow D_{G-e}}$이다. 회전계의 비교에 의해 $\rho_{\mathfrak{s}} = \rho$이다.

**(3).** 그런 $\mathfrak{s}$가 있으면 [[faces-and-regions|회전계의 면과 그림의 영역]]의 (3)에 의해 $\rho = \rho_{\mathfrak{s}}$는 평면 회전계이다. 거꾸로 $\rho$가 평면 회전계라 하자.

*$G$가 연결 그래프일 때.* $|E|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $E = \emptyset$이면 꼭짓점은 하나이고, 그 자리를 $0$으로 한 그림이 있으며, 회전계는 공집합 위의 치환 하나뿐이다. $|E| \ge 1$이고 변이 더 적은 연결 그래프의 모든 평면 회전계에서 성립한다고 하자. $G$는 연결 그래프이고 꼭짓점이 둘 이상이므로 차수가 $0$인 꼭짓점은 없다.

차수가 $1$인 꼭짓점 $y$가 있다고 하자. $G - y$의 변은 $|E| - 1$개이다([[subgraph|부분그래프]]의 (6)). $G - y$는 연결 그래프이다. $u$, $w$가 $y$가 아닌 꼭짓점이고 $p$가 $u$에서 $w$로 가는 $G$의 경로이면, $p$가 $y$를 지난다면 $y$는 양 끝이 아니고 $p$에서 앞뒤의 두 꼭짓점이 $y$의 서로 다른 이웃이 되어 차수가 $1$이라는 것에 어긋난다. 그러므로 $p$는 $G - y$의 경로이다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)). 평면 (3)에 의해 $\rho_{\downarrow D_{G-y}}$는 $G - y$의 평면 회전계이고, 귀납 가정으로 이것을 회전계로 갖는 꺾은선 그림이 있다. (1)을 쓴다.

모든 꼭짓점의 차수가 $2$ 이상이라 하자. [[cycle-in-a-graph|그래프의 사이클]]의 (6)에 의해 $G$에 사이클이 있다. 그것이 지나는 변 $e = \{x, y\}$를 하나 잡고 $a$, $b$, $c_1$, $c_2$를 (2)와 같이 둔다. $\rho' = \rho_{\downarrow D_{G-e}}$라 하자. $G - e$는 연결 그래프이고(그래프의 사이클의 (5)) $\rho'$은 $G - e$의 평면 회전계이므로(평면 (3)), 귀납 가정에 의해 $\rho_{\mathfrak{t}} = \rho'$인 $G - e$의 꺾은선 그림 $\mathfrak{t}$가 있다. $c_1^-$과 $c_2^-$이 $(G - e, \rho')$의 같은 면에 있다는 것을 보이면, 회전계 그림 (4)에 의해 $R_{\mathfrak{t}}(c_1^-) = R_{\mathfrak{t}}(c_2^-)$이고 (2)로 끝난다.

$\varphi$를 $\rho$의 면 치환이라 하고 $\theta = (a\ b)\varphi$라 하자. $e$는 사이클이 지나는 변이므로 평면 (4)에 의해 $a$와 $b$는 $(G, \rho)$의 다른 면에 있다. [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (3)의 (ii)에 의해 $O_\theta(a) = O_\varphi(a) \cup O_\varphi(b)$이다. $\varphi(c_1^-) = \rho(c_1) = a$이고 $\varphi(c_2^-) = \rho(c_2) = b$이므로 $c_1^-$과 $c_2^-$은 $\theta$의 이 궤도에 든다. 둘은 $D_{G-e}$의 다트를 뒤집은 것이므로 $D_{G-e}$에 든다. 변 지우기 (3)의 (i)에 의해 $\rho'$의 면 치환은 $\theta_{\downarrow D_{G-e}}$이고, 처음 돌아오는 치환의 (4)에 의해 그 궤도는 $\theta$의 궤도와 $D_{G-e}$의 교집합이다. 따라서 $c_1^-$과 $c_2^-$은 $\rho'$의 같은 면에 있다.

*일반의 경우.* $|\mathcal{C}_G|$에 대한 귀납법으로 보인다. $|\mathcal{C}_G| = 1$이면 앞의 경우이다. $|\mathcal{C}_G| \ge 2$이고 연결 성분이 하나 적은 그래프에서 성립한다고 하자. $C \in \mathcal{C}_G$를 하나 잡고 $H = G[C]$, $H' = G[V - C]$로 둔다. 변은 저마다 한 연결 성분에 포함되므로 $E$는 $H$와 $H'$의 변 집합의 합집합이다. $H$는 연결 그래프이고 $H'$의 연결 성분은 $C$가 아닌 $\mathcal{C}_G$의 원소 전부이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)). 평면 (3)과 귀납 가정에 의해 $\rho_{\downarrow D_H}$와 $\rho_{\downarrow D_{H'}}$을 회전계로 갖는 $H$, $H'$의 꺾은선 그림 $\mathfrak{t}$, $\mathfrak{t}'$이 있다. 두 상은 유계이므로 절댓값이 큰 $\mu$로 $\mathfrak{t}'$을 $z + \mu$로 옮기면 상이 서로 만나지 않고, 회전계 그림 (6)에 의해 회전계는 그대로이다. 그림 (4)의 (iii)으로 둘을 합한 $G$의 꺾은선 그림을 $\mathfrak{s}$라 하자. $d \in D_H$이면 $\rho_{\mathfrak{s}}(d)$와 $\rho(d)$는 $d$와 꼬리가 같아 $D_H$에 들므로, 처음 돌아오는 치환의 (1)의 (iv)와 회전계 그림 (5)에 의해
$$
\begin{aligned}
\rho_{\mathfrak{s}}(d) &= (\rho_{\mathfrak{s}})_{\downarrow D_H}(d) = \rho_{\mathfrak{t}}(d) \\
&= \rho_{\downarrow D_H}(d) = \rho(d)
\end{aligned}
$$
이다. $d \in D_{H'}$일 때도 같다. 그러므로 $\rho_{\mathfrak{s}} = \rho$이다.

**(4).** (i)이면 꺾은선 (4)에 의해 (ii)이다. (ii)이면 그 그림의 회전계가 (3)에 의해 평면 회전계이므로 (iii)이다. (iii)이면 (3)에 의해 꺾은선 그림이 있으므로 (i)이다.
:::

## 예시와 반례

:::example[나무는 어떤 차례로든 그려진다]
[[planar-rotation-system|평면 회전계]]의 (2)의 (ii)에 의해 나무의 회전계는 모두 평면 회전계입니다. 그러므로 꼭짓점마다 이웃의 차례를 아무렇게나 정해도 그 차례대로 그린 그림이 있습니다. 예를 들어 꼭짓점 $0$이 $1, 2, 3, 4$와 이어진 나무에서 $0$ 둘레의 차례를 $1, 3, 2, 4$로 정했다면, $1$, $3$, $2$, $4$의 자리를 차례로 $1$, $i$, $-1$, $-i$로 하고 $0$의 자리 $0$에서 선분을 그으면 됩니다.
:::

:::example[사각형에 대각선을 그려 넣기]
꼭짓점 $1, 2, 3, 4$의 자리를 $1$, $i$, $-1$, $-i$로 하여 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$를 선분으로 그린 그림을 $\mathfrak{t}$라 하고, 변 $e = \{1, 3\}$을 더합시다. 꼭짓점 $1$ 둘레의 차례를 $2, 3, 4$로, 꼭짓점 $3$ 둘레의 차례를 $1, 2, 4$로 정합시다. $a = (1, 3)$, $b = (3, 1)$이면 $c_1 = (1, 2)$, $c_2 = (3, 4)$입니다. $c_1^- = (2, 1)$과 $c_2^- = (4, 3)$의 오른쪽은 모두 사각형 안의 영역이므로 (2)로 $e$를 그 안에 그려 넣을 수 있고, 선분 $[1, -1]$이 그런 호입니다.
:::

:::counterexample[안에서 나가 밖에서 들어오는 대각선]
앞 예시에서 꼭짓점 $1$ 둘레의 차례는 그대로 두고 꼭짓점 $3$ 둘레의 차례만 $1, 4, 2$로 바꿉시다. 이제 $c_2 = (3, 2)$이고, $c_2^- = (2, 3)$의 오른쪽은 사각형 밖의 영역입니다. 두 틈이 다른 영역을 보고 있어 (2)를 쓸 수 없습니다. 이 회전계의 면 치환은 열 개의 다트를 하나의 궤도로 돕니다.
$$
\begin{gathered}
(1, 2), (2, 3), (3, 1), (1, 4), (4, 3), \\
(3, 2), (2, 1), (1, 3), (3, 4), (4, 1)
\end{gathered}
$$
그래서 $|V| - |E| + F = 4 - 5 + 1 = 0$이고 결손은 $2$입니다. (3)에 의해 이 차례대로 그린 그림은 없습니다. 그래프는 앞 예시와 같으므로 평면에 그릴 수 있습니다. 그릴 수 없는 것은 그래프가 아니라 이 차례입니다.
:::

## 확인 질문

:::check[(2)에서 $R_{\mathfrak{t}}(c_1^-) \ne R_{\mathfrak{t}}(c_2^-)$이면, 같은 $\mathfrak{t}$에 $e$를 그려 넣어 회전계가 $\rho$인 그림을 얻을 수 있는가?]
없습니다. 그런 그림 $\mathfrak{s}$가 있다고 합시다. $\rho_{\mathfrak{s}}(c_1) = a$이므로 $e$는 $x$에서 $\mathfrak{t}$의 $c_1$과 $\rho_{\mathfrak{t}}(c_1)$ 사이의 부채꼴로 나갑니다. 그래서 $\mathfrak{s}(e)$의 $x$ 가까운 점은 $R_{\mathfrak{t}}(c_1^-)$에 듭니다. 같은 까닭으로 $y$ 가까운 점은 $R_{\mathfrak{t}}(c_2^-)$에 듭니다. 그런데 [[complement-of-a-drawing|그림의 영역]]의 (3)에 의해 $\mathfrak{s}(e)$에서 양 끝을 뺀 것은 $\mathfrak{t}$의 영역 하나에 포함되므로 두 영역은 같아야 합니다.
:::

:::check[주어진 그래프를 평면에 그릴 수 있는지를 유한 번의 셈으로 알아낼 수 있는가?]
있습니다. (4)에 의해 평면 회전계가 있는지를 보면 됩니다. $D_G$는 유한집합이므로 그 위의 치환은 유한 개이고, 그 가운데 회전계마다 면 치환의 궤도를 세어 결손이 $0$인지 확인합니다. 곡선을 그리는 방법은 한없이 많지만 확인할 표는 유한 개입니다. 표의 개수는 그래프가 커지면 아주 빨리 늘어나므로, 이것이 쓸 만한 방법이라는 뜻은 아닙니다.
:::
