---
title: 회전계의 오일러 부등식
title_en: Euler's Inequality for Rotation Systems
aliases: [회전계의 결손, 오일러 부등식, defect of a rotation system, Euler inequality for combinatorial maps]
kind: theorem
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 회전계 ρ를 가진 그래프 G = (V, E)에서 |V| − |E| + F(G, ρ) ≤ 2|𝒞_G|이다. 두 변의 차를 결손이라 하면, 변을 지우거나 고립된 꼭짓점을 지워도 결손은 늘지 않고, 그래서 부분그래프로 내린 회전계의 결손은 원래의 결손 이하이다. 면의 개수는 연결 성분의 개수 이상이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, image-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, edges-of-a-tree, rotation-system, faces-of-a-rotation-system, deleting-an-edge-in-a-rotation-system]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Euler's Formula for Planar Graphs 의 증명 스케치와 minimal criminal 문단, source/sec_gt-planar.ptx:392–473; 면의 개수를 세는 WARNING 문단과 K_4 의 두 그림 151–188, 소절 Non-planar Graphs 의 investigation 480–517; 2.3 Additional Exercises 8번, 9번, 10번 (source/exercises/gt-planar.ptx:151–195); Practice Problems 의 ww-gt-planar-euler-gen (source/practice/gt-planar.ptx:117–133)"
    checked: original
    note: "출처는 연결 평면 그래프에서 v − e + f = 2 를 진술하고, 증명은 P_2 에서 변과 꼭짓점을 더해 가며 v − e + f 가 바뀌지 않는다는 스케치로 한다(392–469). 471–473 은 그 스케치가 근거 없는 가정에 기댄다고 밝히고, 변이나 꼭짓점을 지우는 최소 반례 논법을 연습문제 8번(변의 개수가 가장 작은 반례)과 9번(꼭짓점의 개수가 가장 작은 반례)으로 넘긴다. 8번의 풀이는 나무에서 v = e + 1, f = 1 이라 하고 사이클 위의 변을 지운다(165). 확인 질문 '나무에서 면의 개수는 몇인가?'와 같은 결론이다. 스케치는 연결 그래프가 P_2 를 품는다고 하면서 꼭짓점 하나뿐인 그래프를 예외로 둔다(414–415). 확인 질문 '꼭짓점이 하나인 그래프의 결손은 얼마인가?'가 그 그래프를 다룬다. 이 항목의 (4)의 증명은 같은 발상으로 변의 개수에 대한 귀납법을 쓰되, 지울 변을 사이클 위에서 고르지 않고 아무 변이나 지우며, 그때 결손이 늘지 않는다는 (2)를 쓴다. 출처에서 등식인 것이 회전계 일반에서는 부등식이 된다('다이아몬드 모양 그래프의 두 결손'). 연습문제 10번과 연습 파일의 ww-gt-planar-euler-gen 은 연결 성분이 k 개인 평면 그래프의 v − e + f 를 묻고, 연습 파일의 답은 1 + k 이다. 이것은 여러 성분을 한 장에 그려 바깥 영역을 한 번만 센 값이다. 이 항목의 F(G, ρ) 는 연결 성분마다 센 면을 더하므로 오른쪽이 2k 가 된다('서로 떨어진 두 삼각형'). 같은 절의 investigation(480–517)은 K_3 과 K_4 가 평면 그래프라면 면이 몇 개여야 하는지 묻고(499, 506), 예시 '완전그래프 $K_4$의 회전계'의 결손이 0 인 회전계의 면 넷이 그 답과 같은 수이다. 151–188 은 K_4 를 변이 엇갈리게 그린 그림에서 면을 5 개로 잘못 셀 수 있지만 엇갈리지 않게 그리면 면이 4 개라고 적는다. 같은 대상과 같은 면의 개수이다. 회전계로 진술한 부등식과 결손은 출처에 없다(검색어 'rotation', 'dart', 'permutation', 'orbit', 'genus', 'inequality' 를 2.3절 원본과 그 연습문제·연습 파일에서 찾아 0건)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Figure 5.10.2 와 Theorem 5.10.2 와 그 증명 (pp.126–127)"
    checked: original
    note: "출처는 연결 평면 그래프의 오일러 공식 r = m − n + 2 를 변의 개수에 대한 귀납법으로 증명한다. 바탕은 m = n − 1 인 나무(영역 하나)이고, 그보다 변이 많으면 사이클 위의 변을 지운다. 이 항목의 (4)의 증명도 변의 개수에 대한 귀납법이지만, 바탕은 변이 없는 그래프이고 아무 변이나 지운다. Figure 5.10.2(p.126)는 K_4 를 변이 만나지 않게 그려 평면 그래프임을 보인다. 예시 '완전그래프 $K_4$의 회전계'의 결손이 0 인 회전계가 같은 대상이다. 출처는 연결 그래프만 다루고 그림의 영역으로 말한다(5.10절에서 'rotation', 'dart', 'permutation', 'orbit', 'genus' 0건)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 부분그래프, $G - F$, $G - e$, $G - v$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 다트, $D_G$, $D_G(v)$, $I_G$, 회전계는 [[rotation-system|다트와 회전계]]의 것이고, 면 치환 $\varphi_\rho$, 면, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]]의 것이며, 내린 회전계는 [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 것이다. 처음 돌아오는 치환 $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. 아래에서 $G = (V, E)$는 그래프이고 $\rho$는 $G$의 회전계이다.

**결손.** 정수
$$
\operatorname{def}(G, \rho) = 2|\mathcal{C}_G| - \bigl(|V| - |E| + F(G, \rho)\bigr)
$$
를 $(G, \rho)$의 **결손**(defect)이라 한다.

다음이 성립한다.

1. (연결 성분과 면)
   - (i) $v \in V$이면, $v \in I_G$인 것은 정확히 $[v]_G = \{v\}$일 때이다.
   - (ii) $C \in \mathcal{C}_G$가 원소를 $2$개 이상 가지면, 모든 다트의 꼬리와 머리가 $C$에 있는 $(G, \rho)$의 면이 있다.
   - (iii) $|\mathcal{C}_G| \le F(G, \rho)$이다.
2. (변을 지울 때) $e = \{x, y\} \in E$이고 $a = (x, y)$, $b = (y, x)$이며 $\rho'$이 $\rho$를 $G - e$로 내린 회전계라 하자.
   - (i) $a$와 $b$가 $(G, \rho)$의 같은 면에 있고 $x$와 $y$가 $G - e$에서 이어져 있으면 $\operatorname{def}(G - e, \rho') = \operatorname{def}(G, \rho) - 2$이다.
   - (ii) 그렇지 않으면 $\operatorname{def}(G - e, \rho') = \operatorname{def}(G, \rho)$이다.
   - (iii) 따라서 언제나 $\operatorname{def}(G - e, \rho') \le \operatorname{def}(G, \rho)$이다.
3. (고립된 꼭짓점을 지울 때) $v \in I_G$이고 $V \ne \{v\}$라 하자. 그러면 $G - v = (V - \{v\}, E)$이고 $D_{G - v} = D_G$이며, $\rho$는 $G - v$의 회전계이고 $G - v$에서의 면 치환과 면도 $G$에서의 것과 같다. 또
   $$
   \begin{gathered}
   I_{G - v} = I_G - \{v\}, \qquad \mathcal{C}_{G - v} = \mathcal{C}_G - \{\{v\}\}, \\
   F(G - v, \rho) = F(G, \rho) - 1, \\
   \operatorname{def}(G - v, \rho) = \operatorname{def}(G, \rho)
   \end{gathered}
   $$
   이다.
4. (오일러 부등식) $\operatorname{def}(G, \rho) \ge 0$, 곧
   $$
   |V| - |E| + F(G, \rho) \le 2|\mathcal{C}_G|
   $$
   이다. $E = \emptyset$이면 $\operatorname{def}(G, \rho) = 0$이다. $G$가 연결 그래프이면 $|V| - |E| + F(G, \rho) \le 2$이다.
5. (부분그래프로 내리기) $H = (V_H, E_H)$가 $G$의 부분그래프이면 $D_H \subseteq D_G$이고, $\rho_{\downarrow D_H}$는 $H$의 회전계이며 $\operatorname{def}(H, \rho_{\downarrow D_H}) \le \operatorname{def}(G, \rho)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and $\Gamma_G(v)$ are as in the entry on graphs, $\deg_G(v)$ is the degree, and subgraphs, $G - F$, $G - e$ and $G - v$ are as in the entry on subgraphs. Being connected, $[v]_G$, $\mathcal{C}_G$ and connected graphs are as in the entry on components. Darts, $D_G$, $D_G(v)$, $I_G$ and rotation systems are as in the entry on darts and rotation systems, the face permutation $\varphi_\rho$, faces and the number of faces $F(G, \rho)$ are as in the entry on faces, and the restricted rotation system is as in the entry on deleting an edge. First-return permutations $\rho_{\downarrow A}$ are as before. Below, $G = (V, E)$ is a graph and $\rho$ is a rotation system of $G$.

**Defect.** The integer
$$
\operatorname{def}(G, \rho) = 2|\mathcal{C}_G| - \bigl(|V| - |E| + F(G, \rho)\bigr)
$$
is called the **defect** of $(G, \rho)$.

The following hold.

1. (Components and faces)
   - (i) For $v \in V$, $v \in I_G$ exactly when $[v]_G = \{v\}$.
   - (ii) If $C \in \mathcal{C}_G$ has at least $2$ elements, then $(G, \rho)$ has a face all of whose darts have their tails and heads in $C$.
   - (iii) $|\mathcal{C}_G| \le F(G, \rho)$.
2. (Deleting an edge) Let $e = \{x, y\} \in E$, $a = (x, y)$, $b = (y, x)$, and let $\rho'$ be the rotation system restricted from $\rho$ to $G - e$.
   - (i) If $a$ and $b$ lie in the same face of $(G, \rho)$ and $x$ and $y$ are connected in $G - e$, then $\operatorname{def}(G - e, \rho') = \operatorname{def}(G, \rho) - 2$.
   - (ii) Otherwise $\operatorname{def}(G - e, \rho') = \operatorname{def}(G, \rho)$.
   - (iii) Hence always $\operatorname{def}(G - e, \rho') \le \operatorname{def}(G, \rho)$.
3. (Deleting an isolated vertex) Let $v \in I_G$ with $V \ne \{v\}$. Then $G - v = (V - \{v\}, E)$ and $D_{G - v} = D_G$, $\rho$ is a rotation system of $G - v$, and its face permutation and faces in $G - v$ are the same as in $G$. Moreover
   $$
   \begin{gathered}
   I_{G - v} = I_G - \{v\}, \qquad \mathcal{C}_{G - v} = \mathcal{C}_G - \{\{v\}\}, \\
   F(G - v, \rho) = F(G, \rho) - 1, \\
   \operatorname{def}(G - v, \rho) = \operatorname{def}(G, \rho).
   \end{gathered}
   $$
4. (Euler's inequality) $\operatorname{def}(G, \rho) \ge 0$, that is,
   $$
   |V| - |E| + F(G, \rho) \le 2|\mathcal{C}_G|.
   $$
   If $E = \emptyset$, then $\operatorname{def}(G, \rho) = 0$. If $G$ is connected, then $|V| - |E| + F(G, \rho) \le 2$.
5. (Restricting to a subgraph) If $H = (V_H, E_H)$ is a subgraph of $G$, then $D_H \subseteq D_G$, $\rho_{\downarrow D_H}$ is a rotation system of $H$, and $\operatorname{def}(H, \rho_{\downarrow D_H}) \le \operatorname{def}(G, \rho)$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers.
:::

## 직관

평면 위의 연결된 그림에서는 $|V| - |E| + (\text{영역의 개수}) = 2$입니다. 회전계는 그림에서 오지 않아도 되고, 그런 회전계에서는 면이 그보다 적게 나올 수 있습니다. 그래서 회전계 일반에서는 등식 대신 부등식이 남고, 모자란 만큼이 결손입니다. 연결 성분마다 $2$씩 있어야 할 몫에서 실제로 모자란 양이라고 보면 됩니다.

증명은 변을 하나씩 지워 변이 없는 그래프까지 내려가는 것입니다. 변이 없으면 꼭짓점 하나하나가 연결 성분이자 면 하나로 세어져 결손이 $0$입니다. 변을 지울 때 결손이 늘지 않으므로((2)), 처음 그래프의 결손은 $0$ 이상입니다. 변을 지울 때 결손이 줄어드는 것은 두 다트가 같은 면에 있는데도 두 끝이 여전히 이어져 있는 경우뿐인데, 이것은 그림에서는 일어나지 않는 일입니다. 그림에서 두 다트가 같은 영역에 있으면 그 변을 지울 때 그림이 둘로 떨어지기 때문입니다.

결손이 늘지 않는다는 것을 되풀이하면 회전계를 아무 부분그래프로 내려도 결손이 늘지 않습니다((5)). 그래서 결손이 $0$인 회전계는 부분그래프로 내려도 결손이 $0$입니다.

## 증명

:::idea
(1)은 고립된 꼭짓점이 홀로 연결 성분을 이루고, 원소가 둘 이상인 연결 성분에는 면이 있다는 것이다. (2)는 변을 지울 때 면의 개수의 변화($\pm 1$)와 연결 성분의 개수의 변화($0$ 또는 $1$)를 맞춰 본다. (4)는 변의 개수에 대한 귀납법과 (2)이다. (5)는 부분그래프에 없는 변을 하나씩 지우고, 그러면 고립된 꼭짓점이 되는 나머지 꼭짓점을 하나씩 지운다.
:::

:::hint
(2)에서 $a$, $b$가 같은 면에 있으면 면의 개수가 $1$ 늘고, $x$, $y$가 $G - e$에서 이어져 있지 않으면 연결 성분의 개수가 $1$ 늡니다. 결손의 식에서 이 둘은 어떻게 상쇄되나요?
:::

:::proof
**(1)** (i) $v \in I_G$이면 $\Gamma_G(v) = \emptyset$이므로 $S = \{v\}$는 모든 원소의 이웃이 $S$에 포함되는 공집합이 아닌 집합이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[v]_G \subseteq \{v\}$이다. 같은 항목의 (2)에 의해 $v \in [v]_G$이므로 $[v]_G = \{v\}$이다. 거꾸로 $[v]_G = \{v\}$이면 같은 항목의 (3)의 (i)에 의해 $\Gamma_G(v) \subseteq \{v\}$이고, $\{v, v\}$는 원소가 하나이므로 변이 아니어서 $v \notin \Gamma_G(v)$이다([[graph|그래프]]). 따라서 $\Gamma_G(v) = \emptyset$이고 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = 0$, 곧 $v \in I_G$이다.

(ii) $C$는 공집합이 아니므로 $v \in C$가 있고, 연결 그래프와 그래프의 연결 성분의 (2)에 의해 $[v]_G = C$이다. $C$는 원소를 $2$개 이상 가지므로 $C \ne \{v\}$이고, (i)에 의해 $v \notin I_G$이다. [[rotation-system|다트와 회전계]]의 (1)의 (iii)에 의해 $D_G(v) \ne \emptyset$이므로 $d \in D_G(v)$가 있다. $O = O_{\varphi_\rho}(d)$는 면이고, [[faces-of-a-rotation-system|회전계의 면]]의 (2)의 (iii)에 의해 $O$의 모든 다트의 꼬리와 머리는 $[v]_G = C$에 있다.

(iii) $\mathcal{C}_1 = \{C \in \mathcal{C}_G : |C| = 1\}$, $\mathcal{C}_2 = \mathcal{C}_G - \mathcal{C}_1$로 두자. 연결 그래프와 그래프의 연결 성분의 (2)에 의해 $\mathcal{C}_G$는 유한집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|\mathcal{C}_G| = |\mathcal{C}_1| + |\mathcal{C}_2|$이다.

$v \in I_G$에 $\{v\}$를 대응시키는 함수를 생각하자. (i)에 의해 $\{v\} = [v]_G \in \mathcal{C}_1$이므로 이것은 $I_G$에서 $\mathcal{C}_1$로의 함수이고, $\{v\} = \{v'\}$이면 $v = v'$이므로 단사이다. $C \in \mathcal{C}_1$이면 $C = \{v\}$인 $v$가 있고 $[v]_G = C = \{v\}$이므로 (i)에 의해 $v \in I_G$이다. 따라서 이 함수는 전단사이고 [[number-of-elements-is-unique|원소의 개수]]의 (2)에 의해 $|\mathcal{C}_1| = |I_G|$이다.

면 $O$에 $O$의 다트의 꼬리의 연결 성분을 대응시키는 함수 $g : \operatorname{Orb}(\varphi_\rho) \to \mathcal{C}_G$를 생각하자. 회전계의 면의 (2)의 (iii)에 의해 이 연결 성분은 $O$에서 하나로 정해진다. $C \in \mathcal{C}_2$이면 $C$는 원소를 $2$개 이상 가지므로 (ii)의 면 $O$에서 $g(O) = C$이다. 따라서 $\mathcal{C}_2 \subseteq g(\operatorname{Orb}(\varphi_\rho))$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해
$$
|\mathcal{C}_2| \le |g(\operatorname{Orb}(\varphi_\rho))| \le |\operatorname{Orb}(\varphi_\rho)|
$$
이다. 합치면 (Z6)에 의해 $|\mathcal{C}_G| \le |I_G| + |\operatorname{Orb}(\varphi_\rho)| = F(G, \rho)$이다.

**(2)** $F = F(G, \rho)$, $F' = F(G - e, \rho')$, $c = |\mathcal{C}_G|$, $c' = |\mathcal{C}_{G - e}|$로 두자. $G - e = (V, E - \{e\})$이고 [[subgraph|부분그래프]]의 (5)의 (ii)에 의해 $|E - \{e\}| = |E| - 1$이므로
$$
\begin{aligned}
&\operatorname{def}(G - e, \rho') - \operatorname{def}(G, \rho) \\
&\quad = 2(c' - c) - 1 - (F' - F)
\end{aligned}
$$
이다. 세 경우로 나눈다.

$a$와 $b$가 다른 면에 있는 경우. [[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 (4)의 (ii)에 의해 $F' - F = -1$이고, 같은 항목의 (5)에 의해 $c' = c$이다. 차는 $0 - 1 + 1 = 0$이다.

$a$와 $b$가 같은 면에 있고 $x$와 $y$가 $G - e$에서 이어져 있는 경우. 회전계에서 변 지우기의 (4)의 (i)에 의해 $F' - F = 1$이고, 연결 그래프와 그래프의 연결 성분의 (7)의 (ii)에 의해 $c' = c$이다. 차는 $0 - 1 - 1 = -2$이다.

$a$와 $b$가 같은 면에 있고 $x$와 $y$가 $G - e$에서 이어져 있지 않은 경우. $F' - F = 1$이고, [[tree|나무와 숲]]의 (1)의 (i)에 의해 $e$는 $G$의 어떤 사이클도 지나지 않는 변이므로 같은 항목의 (1)의 (ii)에 의해 $c' = c + 1$이다. 차는 $2 - 1 - 1 = 0$이다.

첫째와 셋째 경우가 (ii)이고 둘째 경우가 (i)이다. (iii)은 $-2 \le 0$과 (Z6)이다.

**(3)** $v$를 원소로 갖는 변이 있으면 그 변은 어떤 $u$로 $\{v, u\}$이고 $u \in \Gamma_G(v)$이므로, $\Gamma_G(v) = \emptyset$에 어긋난다. 따라서 $v$를 원소로 갖는 변은 없다. 부분그래프의 (6)에 의해 $G - v$의 변 집합은 $\{e \in E : v \notin e\} = E$이므로 $G - v = (V - \{v\}, E)$이다. $(u, w) \in D_G$이면 $\{u, w\} \in E$이므로 $u \ne v$, $w \ne v$이고, 따라서 $D_{G - v} = D_G$이며 $u \in V - \{v\}$마다 $D_{G - v}(u) = D_G(u)$이다. 부분그래프의 (6)에 의해 $u \in V - \{v\}$이면 $u \notin \Gamma_G(v)$이므로 $\deg_{G - v}(u) = \deg_G(u)$이고, $I_{G - v} = I_G - \{v\}$이다. 그러면 $(V - \{v\}) - I_{G - v} = V - I_G$이고 이 꼭짓점마다 $D_{G - v}(u) = D_G(u)$이므로, 회전계의 조건이 $G$와 $G - v$에서 같고 $\rho$는 $G - v$의 회전계이다. 면 치환은 $D_G$와 $\rho$만으로 정해지므로 같고, 면도 같다.

연결 성분을 비교하자. $u \in V - \{v\}$라 하자. $G - v$는 $G$의 부분그래프이므로 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)에 의해 $[u]_{G - v} \subseteq [u]_G$이다. 거꾸로 $u' \in [u]_G$이면 같은 항목의 (3)에 의해 $G$에 $u$에서 $u'$으로 가는 경로 $p$가 있다. 길이가 $0$이면 $u' = u$이다. 길이 $k$가 $1$ 이상이면, $p$가 지나는 꼭짓점은 모두 $p$가 지나는 어떤 변의 원소이고 $v$를 원소로 갖는 변은 없으므로 $v$가 아니다. 같은 항목의 (5)의 (i)에 의해 $p$는 $G[V - \{v\}] = G - v$의 걸음이므로 $u' \in [u]_{G - v}$이다. 따라서 $[u]_{G - v} = [u]_G$이다. (1)의 (i)에 의해 $[v]_G = \{v\}$이고, $u \in V - \{v\}$이면 $u \in [u]_G$이므로 $[u]_G \ne \{v\}$이다. 따라서
$$
\begin{aligned}
\mathcal{C}_{G - v} &= \{[u]_G : u \in V - \{v\}\} \\
&= \mathcal{C}_G - \{\{v\}\}
\end{aligned}
$$
이다.

[[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|V - \{v\}| = |V| - 1$, $|I_{G - v}| = |I_G| - 1$, $|\mathcal{C}_{G - v}| = |\mathcal{C}_G| - 1$이다. 면이 같으므로 $F(G - v, \rho) = F(G, \rho) - 1$이고,
$$
\begin{aligned}
\operatorname{def}(G - v, \rho) &= 2(|\mathcal{C}_G| - 1) - (|V| - 1) \\
&\qquad + |E| - (F(G, \rho) - 1) \\
&= \operatorname{def}(G, \rho)
\end{aligned}
$$
이다.

**(4)** 먼저 $E = \emptyset$이라 하자. 회전계의 면의 (1)의 (iv)에 의해 $F(G, \rho) = |V|$이다. 연결 그래프와 그래프의 연결 성분의 (5)에 의해 모든 $v$에서 $[v]_G = \{v\}$이므로 $\mathcal{C}_G = \{\{v\} : v \in V\}$이고, $v$에 $\{v\}$를 대응시키는 함수는 $V$에서 $\mathcal{C}_G$로의 전단사이므로 $|\mathcal{C}_G| = |V|$이다. 따라서 $\operatorname{def}(G, \rho) = 2|V| - (|V| - 0 + |V|) = 0$이다.

$0$ 이상인 정수 $n$에 대하여 "변이 $n$개인 모든 그래프와 그 모든 회전계에서 결손이 $0$ 이상이다"를 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 방금 본 것이다. $n$에서 성립한다고 하고 $|E| = n + 1$이라 하자. $E \ne \emptyset$이므로 $e \in E$가 있고, $G - e$는 변이 $n$개인 그래프이며 회전계에서 변 지우기의 (2)에 의해 내린 회전계 $\rho'$은 $G - e$의 회전계이다. 귀납 가정과 이 항목의 (2)의 (iii)에 의해 $0 \le \operatorname{def}(G - e, \rho') \le \operatorname{def}(G, \rho)$이다.

$\operatorname{def}(G, \rho) \ge 0$은 (Z6), (Z7)에 의해 $|V| - |E| + F(G, \rho) \le 2|\mathcal{C}_G|$와 같다. $G$가 연결 그래프이면 연결 그래프와 그래프의 연결 성분의 (5)에 의해 $|\mathcal{C}_G| = 1$이다.

**(5)** $D_H$의 원소 $(u, w)$는 $\{u, w\} \in E_H \subseteq E$이므로 $D_G$의 원소이다.

첫째 단계로, $0$ 이상인 정수 $n$에 대하여 "$|F_0| = n$인 모든 $F_0 \subseteq E$에서 $\rho_{\downarrow D_{G - F_0}}$은 $G - F_0$의 회전계이고 $\operatorname{def}(G - F_0, \rho_{\downarrow D_{G - F_0}}) \le \operatorname{def}(G, \rho)$이다"를 수학적 귀납법으로 보인다. $n = 0$이면 $F_0 = \emptyset$이고 $G - \emptyset = G$이며, [[first-return-permutation|처음 돌아오는 치환]]의 (1)의 (iv)에 의해 $\rho_{\downarrow D_G} = \rho$이다. $n$에서 성립한다고 하고 $|F_0| = n + 1$이라 하자. $f \in F_0$이 있고, $F_1 = F_0 - \{f\}$는 원소 하나를 더하거나 빼기의 (b)에 의해 원소를 $n$개 갖는다. $\rho_1 = \rho_{\downarrow D_{G - F_1}}$로 두면 귀납 가정에 의해 $\rho_1$은 $G - F_1$의 회전계이고 결손이 $\operatorname{def}(G, \rho)$ 이하이다. $f \in E - F_1$이고 $(E - F_1) - \{f\} = E - F_0$이므로 $(G - F_1) - f = G - F_0$이다. 회전계에서 변 지우기의 (1)의 (i)과 (2)를 $G - F_1$, $\rho_1$, $f$에 쓰면 $(\rho_1)_{\downarrow D_{G - F_0}}$은 $G - F_0$의 회전계이고, 이 항목의 (2)의 (iii)에 의해 그 결손은 $\operatorname{def}(G - F_1, \rho_1)$ 이하이다. $D_{G - F_0} \subseteq D_{G - F_1}$이므로 처음 돌아오는 치환의 (5)에 의해 $(\rho_1)_{\downarrow D_{G - F_0}} = \rho_{\downarrow D_{G - F_0}}$이다. (Z6)으로 두 부등식을 이으면 $n + 1$에서 성립한다.

$F_0 = E - E_H$로 두면 $E - F_0 = E_H$이므로 $G_1 = G - F_0 = (V, E_H)$이고, $\rho_1 = \rho_{\downarrow D_{G_1}}$은 $G_1$의 회전계이며 $\operatorname{def}(G_1, \rho_1) \le \operatorname{def}(G, \rho)$이다. $H$가 그래프이므로 $E_H$의 모든 변은 $V_H$의 부분집합이다.

둘째 단계로, $0$ 이상인 정수 $n$에 대하여 "$V_H \subseteq W \subseteq V$이고 $|V - W| = n$인 모든 $W$에서 $(W, E_H)$는 그래프이고 $D_{(W, E_H)} = D_{G_1}$이며, $\rho_1$은 $(W, E_H)$의 회전계이고 $\operatorname{def}((W, E_H), \rho_1) = \operatorname{def}(G_1, \rho_1)$이다"를 수학적 귀납법으로 보인다. $W$는 공집합이 아닌 $V_H$를 포함하고 $E_H$의 변은 $V_H \subseteq W$의 부분집합이므로, 부분그래프의 (1)에 의해 $(W, E_H)$는 그래프이다. $n = 0$이면 $W = V$이고 $(V, E_H) = G_1$이다. $n$에서 성립한다고 하고 $|V - W| = n + 1$이라 하자. $v \in V - W$가 있고 $W' = W \cup \{v\}$로 두면 $V - W' = (V - W) - \{v\}$는 원소를 $n$개 가지므로 귀납 가정이 $W'$에 쓰인다. $v \notin V_H$이므로 $v$는 $E_H$의 어느 변의 원소도 아니고, $v$는 $(W', E_H)$의 고립된 꼭짓점이다. $W \ne \emptyset$이므로 $W' \ne \{v\}$이고, (3)에 의해 $(W', E_H) - v = (W, E_H)$, $D_{(W, E_H)} = D_{(W', E_H)} = D_{G_1}$이며 $\rho_1$은 $(W, E_H)$의 회전계이고 결손이 같다.

$W = V_H$로 두면 $(V_H, E_H) = H$이므로 $D_H = D_{G_1}$이고 $\rho_{\downarrow D_H} = \rho_1$은 $H$의 회전계이며 $\operatorname{def}(H, \rho_{\downarrow D_H}) = \operatorname{def}(G_1, \rho_1) \le \operatorname{def}(G, \rho)$이다.
:::

## 예시와 반례

:::example[다이아몬드 모양 그래프의 두 결손]
[[faces-of-a-rotation-system|회전계의 면]]의 예시 '다이아몬드 모양 그래프에서 면의 개수가 다른 두 회전계'에서 그래프는 연결 그래프이고 $|V| = 4$, $|E| = 5$입니다. 앞의 회전계는 $F(G, \rho) = 3$이므로 결손이 $2 - (4 - 5 + 3) = 0$이고, 뒤의 회전계는 $F(G, \rho) = 1$이므로 결손이 $2 - (4 - 5 + 1) = 2$입니다. 뒤의 회전계에서 대각선 $\{2, 3\}$을 지우면 두 다트가 같은 면에 있고 $2$와 $3$이 여전히 이어져 있으므로 (2)의 (i)에 의해 결손이 $2$ 줄어 $0$이 됩니다([[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]의 반례 '같은 면에 두 다트가 있는 대각선').
:::

:::example[서로 떨어진 두 삼각형]
$V = \{0, 1, 2, 3, 4, 5\}$, $E = \{\{0, 1\}, \{1, 2\}, \{0, 2\}, \{3, 4\}, \{4, 5\}, \{3, 5\}\}$라 합시다. 모든 꼭짓점의 차수가 $2$이므로 회전계는 하나뿐이고, 삼각형마다 면이 둘씩([[faces-of-a-rotation-system|회전계의 면]]의 예시 '삼각형의 두 면'과 같은 계산) 모두 $F(G, \rho) = 4$입니다. 연결 성분이 둘이므로 $|V| - |E| + F(G, \rho) = 6 - 6 + 4 = 4 = 2|\mathcal{C}_G|$이고 결손은 $0$입니다. 두 삼각형을 종이 한 장에 따로 그리면 영역은 안쪽 둘과 바깥 하나로 셋이고 $6 - 6 + 3 = 3$입니다. 이 사이트의 $F(G, \rho)$는 연결 성분마다 센 면을 더하므로 바깥 영역이 성분마다 한 번씩 세어집니다.
:::

:::example[완전그래프 $K_4$의 회전계]
$V = \{1, 2, 3, 4\}$ 위의 완전그래프는 모든 꼭짓점의 차수가 $3$이므로 꼭짓점마다 도는 차례가 두 가지이고 회전계가 $2^4 = 16$개입니다. 모두 따져 보면 면의 개수가 $4$인 것이 $2$개, $2$인 것이 $14$개입니다. 결손은 각각 $2 - (4 - 6 + 4) = 0$과 $2 - (4 - 6 + 2) = 2$입니다. 결손이 $0$인 회전계 하나는 꼭짓점 $1$, $2$, $3$, $4$에서
$$
\begin{aligned}
&(1, 2) \to (1, 4) \to (1, 3), \\
&(2, 3) \to (2, 4) \to (2, 1), \\
&(3, 1) \to (3, 4) \to (3, 2), \\
&(4, 1) \to (4, 2) \to (4, 3)
\end{aligned}
$$
으로 돌리는 것이고(화살표는 $\rho$이고, 셋째 다트는 첫째 다트로 돌아간다), 면은 $\{(1, 2), (2, 3), (3, 1)\}$, $\{(1, 4), (4, 2), (2, 1)\}$, $\{(1, 3), (3, 4), (4, 1)\}$, $\{(2, 4), (4, 3), (3, 2)\}$의 넷입니다.
:::

:::counterexample[연결 그래프인데 결손이 $2$인 $K_4$의 회전계]
'완전그래프 $K_4$의 회전계'의 회전계에서 꼭짓점 $1$의 차례만 거꾸로 $(1, 2) \to (1, 3) \to (1, 4) \to (1, 2)$로 바꾸면, $(1, 2)$에서 시작한 면 치환이
$$
\begin{aligned}
&(1, 2),\ (2, 3),\ (3, 1),\ (1, 4),\ (4, 2), \\
&(2, 1),\ (1, 3),\ (3, 4),\ (4, 1)
\end{aligned}
$$
을 지나 $(1, 2)$로 돌아오고, 남은 세 다트가 면 $\{(2, 4), (4, 3), (3, 2)\}$를 이룹니다. 면의 개수가 $2$이므로 $|V| - |E| + F(G, \rho) = 4 - 6 + 2 = 0$이고 결손은 $2$입니다. 연결 그래프라도 회전계에 따라 $|V| - |E| + F(G, \rho) = 2$가 성립하지 않으므로, (4)는 등식이 아니라 부등식입니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 그래프의 결손은 얼마인가?]
변이 없으므로 회전계는 $i_\emptyset$ 하나이고 (4)에 의해 결손은 $0$입니다. 직접 세면 $|\mathcal{C}_G| = 1$, $F(G, \rho) = 1$이므로 $2 - (1 - 0 + 1) = 0$입니다.
:::

:::check[나무에서 면의 개수는 몇인가?]
나무 $G$는 연결 그래프이므로 $|\mathcal{C}_G| = 1$이고, [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|E| = |V| - 1$입니다. (4)에 의해 $|V| - (|V| - 1) + F(G, \rho) \le 2$이므로 $F(G, \rho) \le 1$이고, (1)의 (iii)에 의해 $F(G, \rho) \ge 1$이므로 모든 회전계에서 $F(G, \rho) = 1$입니다.
:::
