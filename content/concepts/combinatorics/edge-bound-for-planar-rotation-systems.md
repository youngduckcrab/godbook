---
title: 평면 회전계를 갖는 그래프의 변의 개수
title_en: Edge Bounds for Graphs with Planar Rotation Systems
aliases: ["|E| ≤ 3|V| − 6", "|E| ≤ 2|V| − 4", 평면 그래프의 변의 개수, edge bound for planar graphs]
kind: theorem
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 이분 그래프의 회전계에서는 원소가 둘인 연결 성분이 없으면 모든 면의 길이가 4 이상인 짝수이다. 평면 회전계를 갖는 그래프의 꼭짓점이 3개 이상이면 변의 개수는 3|V| − 6 이하이고, 이분 그래프이기도 하면 2|V| − 4 이하이다. 연결 그래프가 아니어도 되지만 꼭짓점이 둘 이하이면 성립하지 않을 수 있다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, bipartite-graph, bipartite-iff-no-odd-cycle, rotation-system, faces-of-a-rotation-system, euler-inequality-for-rotation-systems, planar-rotation-system]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Figure 5.10.2, p.126 (cgt.txt:5790–5804); Lemma 5.10.3 과 그 증명, p.127 (cgt.txt:5835–5846); Exercises 5.10 의 1번, p.128 (cgt.txt:5905–5907)"
    checked: original
    note: "Lemma 5.10.3 은 꼭짓점이 n ≥ 3 개인 단순 연결 평면 그래프에서 m ≤ 3n − 6 이라고 진술한다. 증명은 영역의 둘레를 이루는 변의 수 f_i(같은 영역이 변의 양쪽에 있으면 두 번 센다)를 두고, 단순 그래프이고 n ≥ 3 이므로 모든 영역의 f_i 가 3 이상이며 Σf_i = 2m 이라는 것과 오일러 공식 r = m − n + 2 를 합친다. 이 항목의 (2)의 (i)이 이것을 회전계로 진술한 것이다. 영역의 f_i 는 이 사이트의 면의 길이에 해당하고, f_i ≥ 3 은 '회전계의 면'의 (3)의 (iii)으로, Σf_i = 2m 은 같은 항목의 (4)의 (i)로 증명된다. 이 항목의 (3)은 연결 가정을 뺀 꼴이다. Exercises 5.10 의 1번은 K_{3,3} 이 평면 그래프가 아님을 보이라고 하며 힌트로 이분 그래프에 대한 Lemma 5.10.3 과 같은 보조정리를 증명하라고 한다. (2)의 (ii)와 (3)의 이분 그래프 부분이 그 보조정리에 해당한다. Figure 5.10.2(p.126)는 K_4 를 변이 만나지 않게 그린 그림이고, 예시 '$K_4$에서 등호'의 K_4 와 같은 대상이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs 의 K_5 정리의 증명 source/sec_gt-planar.ptx:558–591, K_{3,3} 정리의 증명 636–661, 두 증명을 비교하는 문단과 girth 문단 663–685, 면의 개수를 세는 WARNING 문단과 K_4 의 두 그림 151–188, 오일러 공식의 스케치 392–469; 2.3 Additional Exercises 의 12번 (source/exercises/gt-planar.ptx:233–263)"
    checked: original
    note: "K_5 정리의 증명은 '각 면은 적어도 3 개의 변으로 둘러싸인다'(573)와 경계의 총수 B = 2e 에서 3f ≤ 2e 를 얻고, K_{3,3} 정리의 증명은 이분 그래프라 길이 3 인 사이클이 없으므로 각 면이 4 개 이상의 경계로 둘러싸인다고 하여 4f ≤ 2e 를 얻는다(648–653). 이 항목의 (2)의 (i)과 (1)이 이 두 부등식이다. 662–685 는 어떤 변들이 면을 둘러싸면 그 변들이 사이클을 이룬다고 하고(673–674) 가장 짧은 사이클의 길이 g 로 gf ≤ 2e 를 적으며, 각주는 사이클이 없는 숲의 g 를 무한대로 두고 이때는 gf ≤ 2e 가 성립하지 않는다고 적는다. 면을 둘러싸는 변이 사이클을 이룬다는 문장은 숲이 아닌 그래프에서도 성립하지 않을 수 있다. 예시 '변 하나를 매단 $K_4$의 면'의 면 {(1, 3), (3, 4), (4, 5), (5, 4), (4, 1)} 은 변 {1, 3}, {3, 4}, {4, 5}, {4, 1} 을 지나는데 이 변들은 사이클을 이루지 않는다. 연습문제 12번은 꼭짓점 v 개, 변 e 개인 모든 평면 그래프가 e ≤ 3v − 6 을 만족함을 보이라고 하고, 풀이(239–262)는 '각 면이 적어도 세 변으로 둘러싸이므로' 3f ≤ 2e 라 하고 v − e + f = 2 와 합친다. 이 진술은 꼭짓점이 하나인 그래프(e = 0, 3v − 6 = −3)와 꼭짓점이 둘이고 변이 하나인 그래프(e = 1, 3v − 6 = 0)에서 성립하지 않고, 이 두 그래프에서는 면이 하나여서 풀이의 3f ≤ 2e 도 성립하지 않는다. 이 항목은 (3)에 |V| ≥ 3 을 두고, (4)가 이 두 그래프를 적는다. 반례 '$K_2$의 면'의 그래프는 오일러 공식의 스케치가 시작하는 P_2 이고, 출처도 그 면의 개수를 1 이라 한다(467–468). 예시 '$K_4$에서 등호'의 K_4 는 151–188 이 변이 엇갈리지 않게 그려 면이 4 개라 하는 그래프와 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 다트, $D_G$, 고립된 꼭짓점과 $I_G$, 회전계는 [[rotation-system|다트와 회전계]]의 것이고, 면 치환 $\varphi_\rho$, 면, 면의 길이, $\operatorname{Orb}(\varphi_\rho)$, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]]의 것이며, 평면 회전계와 평면 회전계를 갖는 그래프는 [[planar-rotation-system|평면 회전계]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

다음이 성립한다.

1. (이분 그래프의 면) $G$가 이분 그래프이고 원소를 정확히 $2$개 갖는 연결 성분이 없으며 $\rho$가 $G$의 회전계이면, $(G, \rho)$의 모든 면의 길이는 $4$ 이상인 짝수이고 $4\,|\operatorname{Orb}(\varphi_\rho)| \le 2|E|$이다.
2. (연결 그래프) $G$가 연결 그래프이고 $|V| \ge 3$이며 $\rho$가 $G$의 평면 회전계이면 $I_G = \emptyset$이고 $F(G, \rho) = |\operatorname{Orb}(\varphi_\rho)|$이며 다음이 성립한다.
   - (i) $3F(G, \rho) \le 2|E|$이고 $|E| \le 3|V| - 6$이다.
   - (ii) $G$가 이분 그래프이기도 하면 $2F(G, \rho) \le |E|$이고 $|E| \le 2|V| - 4$이다.
3. (변의 개수의 상한) $G$가 평면 회전계를 갖는 그래프이고 $|V| \ge 3$이면 $|E| \le 3|V| - 6$이다. $G$가 이분 그래프이기도 하면 $|E| \le 2|V| - 4$이다.
4. (꼭짓점이 둘 이하인 그래프) $|V| \le 2$이면 $G$는 평면 회전계를 갖는 그래프이고 이분 그래프이다. 꼭짓점이 하나인 그래프와 $K_2$에서는 $|E| \le 3|V| - 6$도 $|E| \le 2|V| - 4$도 성립하지 않는다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓰고, [[real-number-arithmetic]]의 (K7)과 [[order-properties-of-reals|부등식의 기본 성질]]의 (10)에 의해 원소의 개수를 합의 항으로 쓰고 합의 부등식을 정수의 부등식으로 읽는다.
:::

:::english
Graphs, vertices, edges, the neighborhood $\Gamma_G(v)$ and $K_n$ are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degrees, and subgraphs and $G[S]$ are as in the entry on subgraphs. Being connected, $[v]_G$, $\mathcal{C}_G$ and connected graphs are as in the entry on components, and bipartite graphs are as in the entry on bipartite graphs. Darts, $D_G$, isolated vertices and $I_G$, and rotation systems are as in the entry on darts and rotation systems, the face permutation $\varphi_\rho$, faces, the length of a face, $\operatorname{Orb}(\varphi_\rho)$ and the number of faces $F(G, \rho)$ are as in the entry on faces, and planar rotation systems and graphs with a planar rotation system are as in the entry on planar rotation systems. Sums $\sum_{x \in A}$ over a finite set are as before. Below, $G = (V, E)$ is a graph.

The following hold.

1. (Faces of bipartite graphs) If $G$ is bipartite, has no component with exactly $2$ elements, and $\rho$ is a rotation system of $G$, then every face of $(G, \rho)$ has even length at least $4$, and $4\,|\operatorname{Orb}(\varphi_\rho)| \le 2|E|$.
2. (Connected graphs) If $G$ is connected, $|V| \ge 3$, and $\rho$ is a planar rotation system of $G$, then $I_G = \emptyset$, $F(G, \rho) = |\operatorname{Orb}(\varphi_\rho)|$, and the following hold.
   - (i) $3F(G, \rho) \le 2|E|$ and $|E| \le 3|V| - 6$.
   - (ii) If moreover $G$ is bipartite, then $2F(G, \rho) \le |E|$ and $|E| \le 2|V| - 4$.
3. (Upper bound on edges) If $G$ is a graph with a planar rotation system and $|V| \ge 3$, then $|E| \le 3|V| - 6$. If moreover $G$ is bipartite, then $|E| \le 2|V| - 4$.
4. (Graphs with at most two vertices) If $|V| \le 2$, then $G$ is a graph with a planar rotation system and is bipartite. For the graph with one vertex and for $K_2$, neither $|E| \le 3|V| - 6$ nor $|E| \le 2|V| - 4$ holds.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, the facts that sums and differences of integers are integers and that every integer is even or odd but not both, and reads numbers of elements as terms of sums and inequalities of sums as inequalities of integers.
:::

## 직관

평면에 변이 서로 만나지 않게 그린 연결 그래프에서 영역마다 둘레의 변을 세면, 변 하나는 양쪽 영역에서 한 번씩 모두 두 번 세어지므로 둘레의 합은 $2|E|$입니다. 둘레가 변 셋 이상이면 영역은 많아야 $\tfrac{2}{3}|E|$개이고, 이것을 오일러 공식 $|V| - |E| + (\text{영역의 개수}) = 2$에 넣으면 변의 개수가 꼭짓점의 개수의 약 $3$배를 넘지 못합니다. 이분 그래프에는 길이가 홀수인 닫힌 걸음이 없어 둘레가 $4$ 이상이므로 상한이 약 $2$배로 내려갑니다.

이 사이트에서는 영역 대신 면 치환의 궤도인 면을 세고, 둘레의 합이 $2|E|$라는 것과 둘레가 $3$ 이상이라는 것은 이미 [[faces-of-a-rotation-system|회전계의 면]]에서 증명되었습니다. 이 항목은 그것을 평면 회전계의 등식 $|V| - |E| + F(G, \rho) = 2$와 합칩니다. 둘레가 $3$ 이상이라는 것이 연결 성분의 꼭짓점이 $3$개 이상일 때만 성립하므로, 꼭짓점이 하나뿐인 그래프와 $K_2$에서는 부등식이 깨집니다((4)). 연결 성분이 여럿이어도 성분마다 상한을 더하면 전체의 상한이 나옵니다((3)).

## 증명

:::idea
면의 길이의 합이 $2|E|$이고 면마다 길이가 $3$ 이상(이분 그래프이면 $4$ 이상)이라는 것을 평면 회전계의 면의 개수 $F = 2 - |V| + |E|$와 합친다. 연결이 아니면 연결 성분마다의 상한을 더한다.
:::

:::hint
(1)에서 면을 따라 도는 닫힌 걸음의 길이는 면의 길이와 같습니다. 이분 그래프에 길이가 홀수인 닫힌 걸음이 있을 수 있나요?
:::

:::hint
(3)에서 연결 성분 $C$마다 $|\{e \in E : e \subseteq C\}| \le 3|C| - 3$이 늘 성립합니다. 원소가 $3$개 이상인 성분이 하나라도 있으면 거기서 $3$을 더 뺄 수 있습니다.
:::

:::proof
**(1)** $O$가 $(G, \rho)$의 면이고 $d = (u, w) \in O$라 하자. [[faces-of-a-rotation-system|회전계의 면]]의 (2)의 (ii)에 의해 $G$에 길이가 $|O|$인 닫힌 걸음이 있다. $G$가 이분 그래프이므로 [[bipartite-iff-no-odd-cycle|이분 그래프의 판정]]의 (2)에 의해 $G$에 길이가 홀수인 닫힌 걸음이 없고, 따라서 $|O|$는 짝수이다. 한편 $w \in \Gamma_G(u)$이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (3)의 (i)에 의해 $w \in [u]_G$이고, $u \in [u]_G$이며 $u \ne w$이므로 $[u]_G$는 원소를 $2$개 이상 갖는다. 가정에 의해 정확히 $2$개는 아니므로 $3$개 이상이고, 회전계의 면의 (3)의 (iii)에 의해 $|O| \ge 3$이다. $|O| = 2m$($m$은 정수)이면 $m \le 1$일 때 $|O| \le 2$이므로 $m \ge 2$이고 $|O| \ge 4$이다.

모든 면에서 $4 \le |O|$이므로 회전계의 면의 (4)의 (i)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
4\,|\operatorname{Orb}(\varphi_\rho)| &= \sum_{O \in \operatorname{Orb}(\varphi_\rho)} 4 \\
&\le \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = 2|E|
\end{aligned}
$$
이다.

**(2)** $G$가 연결 그래프이므로 연결 그래프와 그래프의 연결 성분의 (5)에 의해 $\mathcal{C}_G = \{V\}$이고, 모든 $v \in V$에서 $[v]_G = V$는 원소를 $3$개 이상 갖는다. 따라서 $[v]_G \ne \{v\}$이고 [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (1)의 (i)에 의해 $v \notin I_G$이다. 곧 $I_G = \emptyset$이고 면의 개수의 정의에 의해 $F(G, \rho) = |\operatorname{Orb}(\varphi_\rho)|$이다. 또 [[planar-rotation-system|평면 회전계]]의 (1)에 의해 $F(G, \rho) = 2 - |V| + |E|$이다.

(i) $G$의 유일한 연결 성분 $V$는 원소를 $3$개 이상 가지므로 원소를 정확히 $2$개 갖는 연결 성분이 없고, 회전계의 면의 (4)의 (iii)에 의해 $3F(G, \rho) \le 2|E|$이다. 여기에 $F(G, \rho) = 2 - |V| + |E|$를 넣으면 $6 - 3|V| + 3|E| \le 2|E|$, 곧 $|E| \le 3|V| - 6$이다.

(ii) 원소를 정확히 $2$개 갖는 연결 성분이 없으므로 (1)에 의해 $4F(G, \rho) \le 2|E|$이고, 양변을 $2$로 나누면 $2F(G, \rho) \le |E|$이다. 여기에 $F(G, \rho) = 2 - |V| + |E|$를 넣으면 $4 - 2|V| + 2|E| \le |E|$, 곧 $|E| \le 2|V| - 4$이다.

**(3)** $\rho$를 $G$의 평면 회전계라 하자. 두 경우로 나눈다.

(가) 모든 연결 성분이 원소를 $2$개 이하 갖는 경우. $v \in V$이면 연결 그래프와 그래프의 연결 성분의 (3)의 (i)에 의해 $\Gamma_G(v) \subseteq [v]_G$이고, [[graph|그래프]]의 정의에 의해 $v \notin \Gamma_G(v)$이므로 $\Gamma_G(v) \subseteq [v]_G - \{v\}$이다. 따라서 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = |\Gamma_G(v)| \le 1$이다. 같은 항목의 (2)와 유한집합 위의 합의 (4)의 (ii), (iv)에 의해
$$
2|E| = \sum_{v \in V} \deg_G(v) \le \sum_{v \in V} 1 = |V|
$$
이다. $|V| \ge 3$이므로 $(6|V| - 12) - |V| = 5|V| - 12 \ge 3 > 0$이고 $(4|V| - 8) - |V| = 3|V| - 8 \ge 1 > 0$이다. 따라서 $2|E| \le 6|V| - 12$이고 $2|E| \le 4|V| - 8$이며, $|E| \le 3|V| - 6$이고 $|E| \le 2|V| - 4$이다.

(나) 원소를 $3$개 이상 갖는 연결 성분 $C_0$이 있는 경우. $C \in \mathcal{C}_G$마다 $E_C = \{e \in E : e \subseteq C\}$로 두면 $G[C] = (C, E_C)$이고, 연결 그래프와 그래프의 연결 성분의 (4)의 (ii)에 의해 $G[C]$는 연결 그래프이며, 평면 회전계의 (3)에 의해 평면 회전계를 갖는 그래프이다. 다음을 보인다.
$$
\begin{gathered}
|E_C| \le 3|C| - 3 \quad (C \in \mathcal{C}_G), \\
|E_{C_0}| \le 3|C_0| - 6
\end{gathered}
$$
$|C| \ge 3$이면 (2)의 (i)을 $G[C]$에 써서 $|E_C| \le 3|C| - 6 \le 3|C| - 3$이다. $|C| = 1$이면 변은 원소가 $2$개인 집합이므로 $E_C = \emptyset$이고 $0 \le 0$이다. $|C| = 2$이면 $C$의 원소 $2$개인 부분집합은 $C$ 하나뿐이므로 $|E_C| \le 1 \le 3$이다.

$\mathcal{C}_G$의 원소 $C$에서의 값이 $3|C| - 3$인 함수의 합을 셈한다. 연결 그래프와 그래프의 연결 성분의 (2)에 의해 $\mathcal{C}_G$는 $V$의 분할이고 $v \in [v]_G$이므로, $v$를 $[v]_G$로 보내는 함수 $V \to \mathcal{C}_G$로 유한집합 위의 합의 (6)을 쓰면 $C$의 조각은 $\{v \in V : [v]_G = C\} = C$이고
$$
\begin{aligned}
|V| &= \sum_{v \in V} 1 = \sum_{C \in \mathcal{C}_G} \sum_{v \in C} 1 \\
&= \sum_{C \in \mathcal{C}_G} |C|
\end{aligned}
$$
이다. 연결 그래프와 그래프의 연결 성분의 (3)의 (iii)에 의해 $|E| = \sum_{C \in \mathcal{C}_G} |E_C|$이다. $\mathcal{C}' = \mathcal{C}_G - \{C_0\}$로 두고, 유한집합 위의 합의 (5)의 (ii)로 $C_0$의 항을 떼어 내고 (4)의 (i), (ii), (iv)를 쓰면
$$
\begin{aligned}
|E| &= |E_{C_0}| + \sum_{C \in \mathcal{C}'} |E_C| \\
&\le (3|C_0| - 6) + \sum_{C \in \mathcal{C}'} (3|C| - 3) \\
&= \sum_{C \in \mathcal{C}_G} (3|C| - 3) - 3 \\
&= 3|V| - 3|\mathcal{C}_G| - 3
\end{aligned}
$$
이다. $|\mathcal{C}_G| \ge 1$이므로 $|E| \le 3|V| - 6$이다.

$G$가 이분 그래프이기도 하면 [[bipartite-graph|이분 그래프]]의 (4)의 (i)에 의해 $G[C]$도 이분 그래프이다. $|C| \ge 3$이면 (2)의 (ii)에 의해 $|E_C| \le 2|C| - 4 \le 2|C| - 2$이고, $|C| = 1$이면 $0 \le 0$, $|C| = 2$이면 $|E_C| \le 1 \le 2$이다. 위와 같이 더하면
$$
\begin{aligned}
|E| &\le (2|C_0| - 4) + \sum_{C \in \mathcal{C}'} (2|C| - 2) \\
&= 2|V| - 2|\mathcal{C}_G| - 2 \\
&\le 2|V| - 4
\end{aligned}
$$
이다.

**(4)** $E = \emptyset$이면 평면 회전계의 (2)의 (i)에 의해 $G$는 평면 회전계를 갖는 그래프이고, 이분 그래프의 (5)의 (i)에 의해 이분 그래프이다. $E \ne \emptyset$이면 변은 원소가 $2$개인 $V$의 부분집합이므로 $|V| = 2$이고, $V = \{a, b\}$라 하면 $E = \{\{a, b\}\}$이다. [[tree|나무와 숲]]의 (4)에 의해 $G$는 나무이므로 평면 회전계의 (2)의 (ii)에 의해 평면 회전계를 갖는 그래프이고, 이분 그래프의 (1)에 의해 $(\{a\}, \{b\})$가 $G$의 이분할이다.

꼭짓점이 하나인 그래프에서는 $|E| = 0$이고 $3|V| - 6 = -3$, $2|V| - 4 = -2$이다. $K_2$에서는 $|E| = 1$이고 $3|V| - 6 = 0$, $2|V| - 4 = 0$이다. 어느 쪽에서도 두 부등식이 성립하지 않는다.
:::

## 예시와 반례

:::example[$K_4$에서 등호]
[[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 예시 '완전그래프 $K_4$의 회전계'에는 결손이 $0$인 회전계가 있고, 그 면 넷은 모두 길이가 $3$입니다. 그래서 $3F = 12 = 2|E|$이고 $|E| = 6 = 3 \cdot 4 - 6$으로 (2)의 (i)의 두 부등식이 모두 등호입니다.
:::

:::example[변 하나를 매단 $K_4$의 면]
[[planar-rotation-system|평면 회전계]]의 예시 '$K_4$에 변 하나를 매단 그래프의 평면 회전계'에서 꼭짓점은 $5$개, 변은 $7$개, 면은 넷이고 그 길이는 $3, 3, 3, 5$입니다. 길이가 $5$인 면
$$
\{(1, 3), (3, 4), (4, 5), (5, 4), (4, 1)\}
$$
은 변 $\{4, 5\}$를 두 다트로 두 번 지나고, 이 면의 다트의 변 $\{1, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{4, 1\}$은 사이클을 이루지 않습니다. 그래도 길이는 $3$ 이상이므로 $3F = 12 \le 14 = 2|E|$이고 $7 \le 3 \cdot 5 - 6 = 9$입니다.
:::

:::counterexample[$K_2$의 면]
$K_2$는 이분 그래프이고, 회전계는 다트 $(1, 2)$와 $(2, 1)$을 각각 고정하는 것 하나뿐입니다. 면 치환은 $(1, 2)$를 $(2, 1)$로, $(2, 1)$을 $(1, 2)$로 보내므로 면은 $\{(1, 2), (2, 1)\}$ 하나이고 길이가 $2$입니다. $4 \cdot 1 \le 2 \cdot 1$이 성립하지 않으므로, (1)에서 원소를 정확히 $2$개 갖는 연결 성분이 없다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점이 $8$개이고 변이 $19$개인 그래프는 평면 회전계를 가질 수 있는가?]
가질 수 없습니다. 평면 회전계를 가지면 (3)에 의해 변은 $3 \cdot 8 - 6 = 18$개 이하여야 합니다. 연결 그래프인지는 상관없습니다.
:::

:::check[연결 성분이 셋이고 그 원소의 개수가 $1$, $2$, $5$인 그래프가 평면 회전계를 가지면 변은 많아야 몇 개인가?]
(3)의 증명의 셈으로 성분마다 $0$, $1$, $3 \cdot 5 - 6 = 9$개 이하이므로 모두 $10$개 이하입니다. 이것은 $3|V| - 3|\mathcal{C}_G| - 3 = 24 - 9 - 3 = 12$보다 작고 $3|V| - 6 = 18$보다도 작습니다.
:::
