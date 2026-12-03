---
title: 나무의 변의 개수
title_en: Number of Edges of a Tree
aliases: [숲의 공식, 나무의 변은 꼭짓점보다 하나 적다, 연결 그래프의 변의 개수, number of edges of a forest, a tree with n vertices has n − 1 edges]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 모든 그래프에서 꼭짓점의 개수에서 변의 개수를 뺀 수는 연결 성분의 개수 이하이고, 같은 것은 정확히 숲일 때이다. 따라서 꼭짓점이 n 개인 나무의 변은 n − 1 개이고, 연결 그래프의 변은 n − 1 개 이상, 숲의 변은 n − 1 개 이하이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, 미리보기 활동 1번 (source/sec_gt-trees.ptx:175–239), Proposition 2.2.6 (363–370)과 앞 문단 359–360, 증명 앞 문단 372–377, 증명 379–396, Reading Questions 2번 (687–717), Practice Problems 의 1–4번(웹판의 WeBWorK 문제 ww-gt-treeTF, ww-gt-forest-components, ww-gt-spanning-tree, ww-gt-tree-avgdeg — 원본 source/practice/gt-trees.ptx 에는 문제 파일 이름만 있다), Additional Exercises 2번 (source/exercises/gt-trees.ptx:73–146), 4번 (188–201), 5번 (203–215), 6번 (217–232), 7번 (234–268)"
    checked: original
    note: "Proposition 2.2.6 은 꼭짓점 v 개, 변 e 개인 나무에서 e = v − 1 이라고 진술한다. 증명은 'minimal criminal' 이라 부르는 방법으로, 꼭짓점이 가장 적은 반례를 잡고 Proposition 2.2.5 의 잎 하나를 지워 꼭짓점이 하나 적은 나무에 기댄다. 이 사이트는 잎을 쓰지 않고 모든 그래프에 대한 부등식 (1)과 그 등호 조건 (2)를 변의 개수에 대한 귀납법으로 증명하며, 변을 하나 지울 때 연결 성분의 개수가 어떻게 바뀌는지(나무와 숲 항목의 (1)의 (ii))를 쓴다. 미리보기 활동 1번은 꼭짓점 8 개에서 연결이 되게 하는 가장 적은 변의 수와 사이클이 없게 하는 가장 많은 변의 수를 묻고 답을 둘 다 7 로 둔다. Reading Questions 2번은 꼭짓점이 20 개인 나무의 변의 수를 묻는다. Additional Exercises 4번은 v = e + 1 인 그래프가 반드시 나무인지 묻고, 5번은 v > e + 1 인 그래프가 연결이 아님을 보이라 하며, 6번은 연결이고 v < e + 1 인 그래프에 사이클이 있는지 묻는다. 7번의 (b)는 나무 m 개로 이루어진 꼭짓점 v 개인 숲의 변의 수를, (c)는 v < e + 1 인 그래프에 사이클이 있음을 보이라고 한다. (4)는 5번의 대우이고, (5)는 7번 (c)의 대우이며, (2)는 7번 (b)의 답을 연결 성분으로 진술한 것이다. 반례 '변이 꼭짓점보다 하나 적은 숲이 아닌 그래프'는 4번과 같은 물음이고, 그 그래프(길이 3 인 사이클과 변 하나)는 2번 셋째 차수열 (2, 2, 2, 1, 1)의 풀이(132)가 든 그래프와 같다. 예시 '연결 성분이 셋인 숲'은 7번 (b)와 같은 발상이다. 확인 질문 '꼭짓점이 8 개이고 변이 5 개인 그래프의 연결 성분은 몇 개 이상인가?'는 5번과, '꼭짓점과 변의 개수가 같은 연결 그래프에 사이클이 있는가?'는 6번과 같은 발상이다. Practice Problems 에서 1번은 참·거짓 보기로 '변보다 꼭짓점이 둘 많은 그래프는 연결이 아니다'((4)의 대우)와 '변보다 꼭짓점이 하나 많은 그래프는 나무이다'(거짓 — 반례 '변이 꼭짓점보다 하나 적은 숲이 아닌 그래프'와 같은 물음)를 두고, 2번은 꼭짓점 50 개, 변 44 개인 숲의 연결 성분의 개수를((2)), 3번은 꼭짓점 12 개, 변 17 개인 연결 그래프에서 생성나무를 얻으려고 지우는 변의 개수의 가장 작은 값과 가장 큰 값을((3)), 4번은 차수의 평균이 1.96 인 나무의 꼭짓점의 개수를((3)) 묻는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Theorem 5.5.5 와 그 증명, p.106; Corollary 5.5.9 와 그 증명, p.106–107"
    checked: original
    note: "Theorem 5.5.5 는 꼭짓점이 n 개인 나무의 변이 정확히 n − 1 개라고 진술하고, 꼭짓점이 하나인 나무를 바탕으로 pendant vertex 와 그 변을 지우는 귀납법으로 증명한다. Corollary 5.5.9 는 연결 그래프의 변이 n − 1 개 이상이고 정확히 n − 1 개인 것은 나무일 때뿐이라고 진술하고, 생성나무로 증명한다. 이 사이트의 (4)가 그 앞부분이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(잎·생성나무 없이 변의 수에 대한 귀납, 정렬 원리로 잡은 가장 작은 연결 생성 변 집합). 자기 검토에서 메모의 블록 가리킴 1건, 메모 안 링크 1건, 예고 2곳, 끝나지 않던 확인 질문 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, $G - e$와 $G + e$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이며, 숲과 나무는 [[tree|나무와 숲]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (부등식) $|V| - |E| \le |\mathcal{C}_G|$이다.
2. (숲의 공식) $G$가 숲인 것은 정확히 $|V| - |E| = |\mathcal{C}_G|$일 때이다.
3. (나무) $G$가 나무이면 $|E| = |V| - 1$이다.
4. (연결 그래프) $G$가 연결 그래프이면 $|E| \ge |V| - 1$이다.
5. (숲) $G$가 숲이면 $|E| \le |V| - 1$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, and $G - e$ and $G + e$ are as in the entry on subgraphs. Being joined, $[v]_G$, $\mathcal{C}_G$ and connected graphs are as in the entry on connected graphs and components of a graph; cycles are as in the entry on cycles in a graph; forests and trees are as in the entry on trees and forests. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Inequality) $|V| - |E| \le |\mathcal{C}_G|$.
2. (Forest formula) $G$ is a forest exactly when $|V| - |E| = |\mathcal{C}_G|$.
3. (Trees) If $G$ is a tree, then $|E| = |V| - 1$.
4. (Connected graphs) If $G$ is connected, then $|E| \ge |V| - 1$.
5. (Forests) If $G$ is a forest, then $|E| \le |V| - 1$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

변이 하나도 없으면 꼭짓점마다 따로 떨어져 있으므로 연결 성분의 개수는 꼭짓점의 개수와 같습니다. 여기에 변을 하나씩 더해 갈 때, 새 변이 서로 다른 두 덩어리를 이으면 덩어리가 하나 줄고, 이미 같은 덩어리 안의 두 꼭짓점을 이으면 덩어리의 개수는 그대로이고 고리가 생깁니다. 그래서 변의 개수만큼 덩어리가 줄 수 있는 것이 최대이고((1)), 한 번도 고리를 만들지 않은 경우, 곧 숲일 때만 그만큼 줄어듭니다((2)).

나무는 덩어리가 하나인 숲이므로 꼭짓점 $n$개를 고리 없이 한 덩어리로 묶는 데는 변이 정확히 $n - 1$개 필요합니다((3)). 고리가 있어도 되면 변은 더 많을 수 있지만 $n - 1$개보다 적을 수는 없고((4)), 덩어리가 여러 개여도 되면 변은 더 적을 수 있지만 고리가 없는 한 $n - 1$개를 넘을 수 없습니다((5)).

## 증명

:::idea
변의 개수에 대한 귀납법으로 (1)과 (2)를 함께 보인다. 변 $e$를 하나 지우면, $e$가 사이클 위에 있을 때 연결 성분은 그대로이고 그렇지 않을 때 하나 는다(나무와 숲 항목의 (1)의 (ii)). (3)–(5)는 (1), (2)에 $|\mathcal{C}_G| = 1$, $|\mathcal{C}_G| \ge 1$을 넣은 것이다.
:::

:::hint
변이 없는 그래프에서는 꼭짓점 $v$마다 $[v]_G = \{v\}$입니다. $v$에 $[v]_G$를 대응시키는 함수가 $V$에서 $\mathcal{C}_G$로의 전단사임을 보이십시오.
:::

:::hint
$G - e$가 숲이고 $e$의 두 끝이 $G - e$에서 이어져 있지 않으면 $G = (G - e) + e$는 숲입니다([[tree|나무와 숲]]의 (6)).
:::

:::proof
이 증명에서 "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "나무의 (n)"은 [[tree|나무와 숲]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을 뜻한다. [[graph|그래프]]의 (2)의 (iv)에 의해 $E$는 유한집합이다.

$0$ 이상인 정수 $m$마다 명제 $S_m$을 "변이 $m$개인 모든 그래프 $G = (V, E)$에서 $|V| - m \le |\mathcal{C}_G|$이고, $G$가 숲인 것은 정확히 $|V| - m = |\mathcal{C}_G|$일 때이다"로 두고, 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 모든 $m \ge 0$에서 $S_m$을 보인다. 그러면 (1), (2)가 성립한다.

**기초 단계.** $|E| = 0$이면 [[finite-set|유한집합]]의 (F2)에 의해 $E = \emptyset$이고, $G$는 $V$ 위의 변이 없는 그래프이다. 성분의 (5)에 의해 모든 $v \in V$에서 $[v]_G = \{v\}$이다. $v$에 $[v]_G$를 대응시키는 함수 $V \to \mathcal{C}_G$는 성분의 (2)에 의해 값이 $\mathcal{C}_G$에 있고, $\mathcal{C}_G$의 원소는 모두 어떤 $v$의 $[v]_G$(동치류)이므로 전사이며, $[u]_G = [v]_G$이면 $\{u\} = \{v\}$이어서 $u = v$이므로 단사이다. [[finite-set|유한집합]]의 (F4)에 의해 $|\mathcal{C}_G| = |V| = |V| - 0$이다. 나무의 (4)에 의해 $G$는 숲이므로, $S_0$의 두 주장이 모두 성립한다.

**귀납 단계.** $m \ge 0$이고 $S_m$이 참이라 하자. $G = (V, E)$가 변이 $m + 1$개인 그래프라 하자. $m + 1 \ge 1$이므로 (F2)에 의해 $E \ne \emptyset$이고, $e = \{x, y\} \in E$를 하나 잡는다. 부분그래프의 (2)의 (i)과 (5)의 (ii)에 의해 $H = G - e = (V, E - \{e\})$는 꼭짓점 집합이 $V$이고 변이 $m$개인 그래프이므로, $S_m$에 의해 $|V| - m \le |\mathcal{C}_H|$이고 $H$가 숲인 것은 정확히 $|V| - m = |\mathcal{C}_H|$일 때이다. 두 경우로 나눈다.

($e$가 $G$의 어떤 사이클이 지나는 변인 경우) 나무의 (1)의 (ii)에 의해 $\mathcal{C}_H = \mathcal{C}_G$이다. (L3)과 (Z6)에 의해
$$
|V| - (m + 1) < |V| - m \le |\mathcal{C}_G|
$$
이므로 부등식이 성립하고, (L1)에 의해 $|V| - (m + 1) \ne |\mathcal{C}_G|$이다. 한편 $G$에는 사이클이 있으므로 숲이 아니다. 따라서 "숲이다"와 "등호가 성립한다"가 둘 다 거짓이어서 서로 같다.

($e$가 $G$의 어떤 사이클도 지나지 않는 변인 경우) 나무의 (1)의 (ii)에 의해 $x$와 $y$는 $H$에서 이어져 있지 않고 $|\mathcal{C}_H| = |\mathcal{C}_G| + 1$이다. (Z7)에 의해
$$
\begin{aligned}
|V| - (m + 1) &= (|V| - m) - 1 \\
&\le |\mathcal{C}_H| - 1 = |\mathcal{C}_G|
\end{aligned}
$$
이고, 등호 $|V| - (m + 1) = |\mathcal{C}_G|$가 성립하는 것은 정확히 $|V| - m = |\mathcal{C}_H|$일 때, 곧 $S_m$에 의해 $H$가 숲일 때이다. 부분그래프의 (2)의 (ii)에 의해 $e$는 원소를 $2$개 갖는 $V$의 부분집합으로서 $H$의 변이 아니고 $H + e = G$이다. 나무의 (6)을 $H$와 $e$에 쓰면, $G$가 숲인 것은 정확히 $H$가 숲이고 $x$와 $y$가 $H$에서 이어져 있지 않을 때이며, 뒤의 조건은 이미 성립하므로 정확히 $H$가 숲일 때이다. 따라서 $G$가 숲인 것은 정확히 등호가 성립할 때이다.

두 경우 모두 $G$에 대한 주장이 성립하므로 $S_{m + 1}$이 참이다.

**(3)–(5)의 증명.** 성분의 (2)에 의해 $|\mathcal{C}_G| \ge 1$이고, 성분의 (5)에 의해 $G$가 연결 그래프인 것은 정확히 $|\mathcal{C}_G| = 1$일 때이다. $G$가 나무이면 숲이고 연결 그래프이므로 (2)에 의해 $|V| - |E| = 1$, 곧 $|E| = |V| - 1$이다. $G$가 연결 그래프이면 (1)에 의해 $|V| - |E| \le 1$이므로 (Z7)에 의해 $|E| \ge |V| - 1$이다. $G$가 숲이면 (2)에 의해 $|V| - |E| = |\mathcal{C}_G| \ge 1$이므로 $|E| \le |V| - 1$이다.
:::

## 예시와 반례

:::example[연결 성분이 셋인 숲]
꼭짓점 집합이 $\{1, 2, 3, 4, 5, 6, 7\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{4, 5\}$, $\{4, 6\}$의 넷인 그래프 $G$를 봅시다. 세 집합 $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{7\}$은 저마다 그 꼭짓점의 이웃을 모두 품고 그것이 유도하는 부분그래프가 연결 그래프이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $G$의 연결 성분이고, $|V| - |E| = 7 - 4 = 3 = |\mathcal{C}_G|$이므로 (2)에 의해 $G$는 숲입니다. 사이클이 없다는 것을 사이클을 하나하나 찾지 않고 개수만으로 안 것입니다. 여기에 변 $\{3, 4\}$를 더하면 꼭짓점 $7$개, 변 $5$개, 연결 성분 $2$개로 다시 등호가 성립하고, 변 $\{1, 3\}$을 더하면 꼭짓점 $7$개, 변 $5$개, 연결 성분 $3$개로 $7 - 5 = 2 < 3$이어서 숲이 아닙니다. 실제로 $1, 2, 3, 1$이 사이클입니다.
:::

:::counterexample[변이 꼭짓점보다 하나 적은 숲이 아닌 그래프]
(3)의 역은 성립하지 않습니다. 꼭짓점 집합이 $\{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 1\}$, $\{4, 5\}$의 넷인 그래프는 $|E| = 4 = |V| - 1$이지만, $1, 2, 3, 1$이 사이클이므로 숲이 아니고, 연결 성분이 $\{1, 2, 3\}$과 $\{4, 5\}$의 둘이므로 연결 그래프도 아닙니다. (1)대로 $|V| - |E| = 1 \le 2 = |\mathcal{C}_G|$이고, (2)대로 등호가 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 8 개이고 변이 5 개인 그래프의 연결 성분은 몇 개 이상인가?]
$3$개 이상입니다. (1)에 의해 $|\mathcal{C}_G| \ge 8 - 5 = 3$입니다. 특히 이 그래프는 연결 그래프가 아니고, 연결 성분이 정확히 $3$개인 것은 (2)에 의해 정확히 숲일 때입니다.
:::

:::check[꼭짓점과 변의 개수가 같은 연결 그래프에 사이클이 있는가?]
있습니다. 사이클이 없으면 숲이므로 (5)에 의해 $|E| \le |V| - 1 < |V|$이 되어 $|E| = |V|$에 어긋납니다. 이 논법에는 연결 그래프라는 조건이 쓰이지 않으므로, 꼭짓점과 변의 개수가 같은 그래프에는 연결이 아니어도 사이클이 있습니다.
:::
