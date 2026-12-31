---
title: 나무 거리를 주는 나무의 유일성
title_en: Uniqueness of the Tree of a Tree Metric
aliases: [줄인 이름표 나무, 나무의 복원, reduced labelled tree, uniqueness of tree realization, tree reconstruction]
kind: theorem
field: combinatorics
msc: ["05C05", "05C12", "92D15"]
level: undergrad
summary: 이름표가 없는 꼭짓점의 차수가 모두 3 이상인 나무를 줄인 이름표 나무라 한다. 나무 거리마다 이런 나무가 있고, 이름표와 길이까지 맞추면 하나뿐이다. 이름표가 n 개이면 꼭짓점은 2n − 2 개 이하이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, well-ordering-principle, sum-over-a-finite-set, injective-surjective-bijective, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, degree-and-handshake-lemma, tree, leaves-of-a-tree, unique-paths-in-a-tree, edges-of-a-tree, characterizations-of-trees, tree-metric]
proof: full
sources:
  - ref: pachter-speyer-subtree-weights
    loc: "1절 Introduction, Tree-Metric Theorem 의 마지막 문장, p.2, 2절의 Theorem, p.3"
    checked: original
    note: "출처의 1절은 나무가 하나뿐이라고만 적고, 정리 전체를 다른 문헌에서 인용한다. 2절의 Theorem 은 세 개 이상의 잎이 만드는 부분나무의 무게로 나무를 되찾는 것이며, 차수가 2 인 꼭짓점이 없다고 가정한다. 이 항목은 이름표가 없는 꼭짓점의 차수가 3 이상이라는 조건을 쓰고, 증명은 이 사이트에서 적었다. 차수가 2 인 이름 없는 꼭짓점을 허락하면 유일하지 않다."
  - ref: pachter-sturmfels-phylogenomics
    loc: "7절 Phylogenetic Combinatorics, Theorem 13 뒤의 문단, p.28"
    checked: original
    note: "(3)의 변의 개수 2n − 3 의 출처이다. 출처는 꼭짓점의 차수가 1 또는 3 인 나무에서 변이 정확히 2n − 3 개라고 적는다."
  - ref: speyer-sturmfels-tropical-grassmannian
    loc: "4절, p.8, Theorem 3.4 의 증명, p.10"
    checked: original
    note: "출처는 잎에만 이름표가 붙고 안쪽 꼭짓점의 이웃이 셋 이상인 나무(semi-labeled tree)를 쓰며, 네 점 조건을 만족하는 벡터에서 그런 나무가 하나로 되찾아진다고 적는다. 안쪽 꼭짓점의 조건이 이 항목의 줄인 이름표 나무와 같은 꼴이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $X = \{1, \dots, n\}$이다. 이름표 나무 $(T, \nu, \ell)$, $d_T$, 나무 거리는 [[tree-metric|나무 거리와 네 점 조건]]의 것이다.

**줄인 이름표 나무.** $X$의 이름표 나무 $(T, \nu, \ell)$에서 $T = (V, E)$이고, $\nu(X)$에 들지 않는 모든 $v \in V$의 [[degree-and-handshake-lemma|차수]]가 $3$ 이상일 때 $(T, \nu, \ell)$을 **줄인 이름표 나무**(reduced labelled tree)라 한다.

1. (존재) $\delta$가 $X$ 위의 나무 거리이면 $\delta$를 주는 줄인 이름표 나무가 있다.
2. (유일성) $(T, \nu, \ell)$과 $(T', \nu', \ell')$이 같은 $\delta$를 주는 줄인 이름표 나무이고 $T = (V, E)$, $T' = (V', E')$이라 하자. 그러면 다음 세 조건을 만족하는 [[injective-surjective-bijective|전단사]] $\varphi : V \to V'$이 정확히 하나 있다.
   - (i) 모든 $i \in X$에서 $\varphi(\nu(i)) = \nu'(i)$이다.
   - (ii) $u, v \in V$에 대하여 $\{u, v\} \in E$인 것은 정확히 $\{\varphi(u), \varphi(v)\} \in E'$일 때이다.
   - (iii) $\{u, v\} \in E$이면 $\ell'(\{\varphi(u), \varphi(v)\}) = \ell(\{u, v\})$이다.
3. (크기) $n \ge 2$이고 $(T, \nu, \ell)$이 줄인 이름표 나무이면 $|V| \le 2n - 2$이고 $|E| \le 2n - 3$이다.
:::

:::english
Let $X = \{1, \dots, n\}$. A labelled tree $(T, \nu, \ell)$ on $X$ with $T = (V, E)$ is **reduced** if every $v \in V$ outside $\nu(X)$ has degree at least $3$. (1) Every tree metric $\delta$ on $X$ is given by some reduced labelled tree. (2) If $(T, \nu, \ell)$ and $(T', \nu', \ell')$ are reduced labelled trees giving the same $\delta$, there is exactly one bijection $\varphi : V \to V'$ such that (i) $\varphi(\nu(i)) = \nu'(i)$ for all $i \in X$; (ii) $\{u, v\} \in E$ if and only if $\{\varphi(u), \varphi(v)\} \in E'$; (iii) $\ell'(\{\varphi(u), \varphi(v)\}) = \ell(\{u, v\})$ for $\{u, v\} \in E$. (3) If $n \ge 2$ and $(T, \nu, \ell)$ is reduced, then $|V| \le 2n - 2$ and $|E| \le 2n - 3$.
:::

## 직관

거리의 표에서 나무를 만들었다면, 다른 사람이 다른 방법으로 만든 나무도 같은 나무일까요? 그대로는 아닙니다. 변의 한가운데에 이름 없는 점을 하나 찍거나, 이름표가 없는 가지를 새로 달아도 이름표 사이의 거리는 그대로입니다. 줄인 이름표 나무는 이런 군더더기를 모두 뺀 것입니다. 남은 이름 없는 꼭짓점은 길이 세 갈래 이상으로 갈라지는 곳뿐입니다.

갈라지는 곳은 거리의 표에 흔적을 남깁니다. $1$에서 출발하는 두 여행자가 $i$와 $j$로 갈 때 헤어지는 곳이 바로 갈림길이고, 거기까지의 거리는 $(i \mid j)_1$입니다. 그 갈림길을 지나는 여행자가 누구인지도 표에서 읽힙니다. 그래서 갈림길마다 "높이"와 "그곳을 지나는 이름표들"을 적은 명찰을 달 수 있고, 명찰은 표만으로 정해집니다. 두 나무의 갈림길을 명찰이 같은 것끼리 짝지으면 (2)의 $\varphi$가 됩니다.

## 증명

:::idea
(1)은 꼭짓점의 개수가 가장 적은 나무를 고른다. (2)는 $\nu(1)$을 뿌리로 삼아, 꼭짓점 $v$를 높이 $h(v)$와 $v$를 지나는 이름표의 집합 $\Lambda(v)$로 알아본다.
:::

:::hint
이름 없는 꼭짓점 $v$에서 뿌리 쪽이 아닌 두 방향으로 더 갈 수 없을 때까지 가 보세요. 끝에는 이름표가 있습니다.
:::

:::hint
$v$가 $\rho$에서 $\nu(i)$로 가는 경로와 $\nu(j)$로 가는 경로의 마지막 공통 꼭짓점이면 $h(v) = (i \mid j)_1$이고 $\Lambda(v) = \{k : (i \mid k)_1 \ge (i \mid j)_1\}$입니다.
:::

:::proof
이웃에 관한 사실 하나를 먼저 적는다. (★) 나무에서 $q$가 $\rho$에서 $v$로 가는 길이 $k \ge 1$인 경로이고 $u$가 $q(k-1)$이 아닌 $v$의 이웃이면, $u$는 $q$ 위에 없다. $u = q(i)$, $i < k - 1$이면 $q$의 $i$부터 $k$까지의 부분은 길이가 $2$ 이상인 경로이고 그 두 끝이 변으로 이어져 있어 [[cycle-in-a-graph|그래프의 사이클]]의 (4)에 의해 사이클이 생기기 때문이다. 따라서 $q$ 뒤에 $u$를 붙인 것은 $\rho$에서 $u$로 가는 경로이다.

**(1)** $\delta$를 주는 이름표 나무 가운데 꼭짓점의 개수가 가장 적은 $(T, \nu, \ell)$을 고른다. $v \notin \nu(X)$이고 $v$의 차수가 $2$ 이하라 하자. $\nu(1)$과 $v$가 있으므로 $|V| \ge 2$이고, [[leaves-of-a-tree|나무의 잎]]의 (2)에 의해 차수는 $1$ 또는 $2$이다.

차수가 $1$이면 그 항목의 (3)에 의해 $T - v$는 나무이다. $v$가 아닌 두 꼭짓점을 잇는 경로가 $v$를 지나면 $v$의 이웃을 둘 지나야 하므로, 그런 경로는 $v$를 지나지 않고 $T - v$의 경로이다. 따라서 $T - v$에 $\nu$와 $\ell$을 그대로 두면 $\delta$를 주는 더 작은 나무이고, 어긋난다.

차수가 $2$이고 이웃이 $a$, $b$라 하자. $\{a, b\} \in E$이면 $a, v, b$와 함께 사이클이 생기므로 $\{a, b\} \notin E$이다. $V$에서 $v$를 빼고, $E$에서 $v$에 붙은 두 변을 빼고 길이가 $\ell(\{a, v\}) + \ell(\{v, b\})$인 변 $\{a, b\}$를 더한 그래프를 $T_1$이라 하자. $v$가 아닌 두 꼭짓점을 잇는 $T$의 경로는 $v$를 지나지 않거나 $a, v, b$를 이 순서 또는 거꾸로 지나므로, $v$를 빼면 $T_1$의 경로이고 길이의 합이 같다. 따라서 $T_1$은 연결 그래프이고 변의 개수는 꼭짓점의 개수보다 하나 적으므로 [[characterizations-of-trees|나무의 여러 판정]]의 (ii)에 의해 나무이며, $\delta$를 준다. 다시 어긋난다.

**(2)** $\rho = \nu(1)$, $h(v) = d_T(\rho, v)$라 하고, $(i \mid j) = (i \mid j)_1$은 $\delta$로 계산한 것이다. $i \in X$에 대하여 $\rho$에서 $\nu(i)$로 가는 경로를 $P_i$라 하고
$$
\Lambda(v) = \{k \in X : v \text{는 } P_k \text{ 위에 있다}\}
$$
로 둔다. $h$는 경로를 따라 커진다.

*갈림길.* 모든 $v \in V$는 어떤 $i, j \in X$에 대하여 $P_i$와 $P_j$의 마지막 공통 꼭짓점이다. $v = \nu(i)$이면 $j = i$로 둔다. $v \notin \nu(X)$이면 $v \ne \rho$이고 $v$의 차수는 $3$ 이상이다. $\rho$에서 $v$로 가는 경로를 $q$, 그 길이를 $k$라 하면 $q(k - 1)$이 아닌 $v$의 이웃 $u_1 \ne u_2$가 있고, (★)에 의해 $q$ 뒤에 $u_1$을 붙인 것은 경로이다. 이 경로로 시작하는 경로 가운데 가장 긴 것의 끝을 $w$라 하자. $w \notin \nu(X)$이면 차수가 $3$ 이상이므로 경로에서 바로 앞의 꼭짓점이 아닌 이웃이 있고, (★)에 의해 더 이을 수 있어 어긋난다. 따라서 $w = \nu(i)$인 $i$가 있고 $P_i$는 $q$, $u_1$로 시작한다. 마찬가지로 $q$, $u_2$로 시작하는 $P_j$가 있다. $P_i$와 $P_j$의 마지막 공통 꼭짓점은 $v$이다.

*명찰.* $v$가 $P_i$와 $P_j$의 마지막 공통 꼭짓점이라 하자. 나무 거리의 항목의 (3)의 (ii)에 의해 $h(v) = (i \mid j)$이다. 또 $P_i$와 $P_k$의 공통 꼭짓점은 $P_i$의 꼭짓점 가운데 높이가 $(i \mid k)$ 이하인 것들이므로
$$
\Lambda(v) = \{k \in X : (i \mid k) \ge (i \mid j)\}
$$
이다. $g(v) = (\Lambda(v), h(v))$로 두자. 앞 문단과 이 식에 의해 $g(v)$ 전체의 집합은
$$
\begin{aligned}
Q = \bigl\{ \bigl(\{k : (i \mid k) &\ge (i \mid j)\},\ (i \mid j)\bigr) \\
: {}& i, j \in X \bigr\}
\end{aligned}
$$
이고, 이것은 $\delta$만으로 정해진다. $g(u) = g(v)$이면 $k \in \Lambda(u) = \Lambda(v)$를 잡을 때 $u$와 $v$가 모두 $P_k$ 위에 있고 높이가 같으므로 $u = v$이다. 따라서 $g : V \to Q$는 전단사이다. $\nu(i)$는 $P_i$와 $P_i$의 마지막 공통 꼭짓점이므로 $g(\nu(i))$도 $\delta$만으로 정해진다.

*변.* $\Lambda(v) \subset \Lambda(u)$이고 $h(u) < h(v)$이면, $k \in \Lambda(v)$에 대한 $P_k$ 위에 둘이 모두 있으므로 $u$는 $\rho$에서 $v$로 가는 경로 위에 있다. 거꾸로 $u \ne v$가 이 경로 위에 있으면 $h(u) < h(v)$이고, $v$를 지나는 $P_k$는 이 경로로 시작하므로 $\Lambda(v) \subset \Lambda(u)$이다. $h(u) < h(v)$일 때 $\{u, v\} \in E$인 것은 정확히 $u$가 이 경로에서 $v$의 바로 앞에 있을 때이다. $\{u, v\} \in E$이면 $\rho$에서 $u$로 가는 경로는 $h(v) > h(u)$이므로 $v$를 지나지 않고, 그 뒤에 $v$를 붙인 것이 $\rho$에서 $v$로 가는 경로이기 때문이다. 그러므로 $h(u) < h(v)$인 $u$, $v$에 대하여 $\{u, v\} \in E$인 것은 정확히 다음 둘이 성립할 때이다.

- $\Lambda(v) \subset \Lambda(u)$이다.
- $\Lambda(v) \subset \Lambda(w)$이고 $h(u) < h(w) < h(v)$인 $w \in V$가 없다.

이때 $\ell(\{u, v\}) = h(v) - h(u)$이다. 두 조건과 길이는 $g(u)$, $g(v)$와 $Q$만으로 정해진다.

*결론.* $(T', \nu', \ell')$에도 같은 방법으로 전단사 $g' : V' \to Q$가 있다. $\varphi$를 $g'(\varphi(v)) = g(v)$로 정하면 위에 의해 (i), (ii), (iii)이 성립한다. $\psi$도 (i)–(iii)을 만족하는 전단사이면, $\psi$는 경로를 경로로 옮기고 길이를 지키며 $\nu(i)$를 $\nu'(i)$로 보내므로 높이와 $\Lambda$를 지킨다. 따라서 $g'(\psi(v)) = g(v)$이고 $\psi = \varphi$이다.

**(3)** $|V| = 1$이면 $n \ge 2$에서 $1 \le 2n - 2$이고 $|E| = 0$이다. $|V| \ge 2$라 하고 $a = |\nu(X)| \le n$, $b = |V| - a$라 하자. 모든 차수는 $1$ 이상이고 이름표가 없는 $b$개의 꼭짓점의 차수는 $3$ 이상이므로, 악수 보조정리와 $|E| = |V| - 1$([[edges-of-a-tree|나무의 변의 개수]]의 (3))에 의해
$$
\begin{aligned}
2(a + b - 1) &= \sum_{v \in V} \deg_T(v) \\
&\ge a + 3b
\end{aligned}
$$
이다. 따라서 $b \le a - 2$이고 $|V| = a + b \le 2a - 2 \le 2n - 2$이며 $|E| \le 2n - 3$이다.
:::

## 예시와 반례

:::example[거리의 표에서 명찰 읽기]
$\delta(1,2) = 3$, $\delta(1,3) = 7$, $\delta(1,4) = 5$, $\delta(2,3) = 6$, $\delta(2,4) = 4$, $\delta(3,4) = 4$이면 $(2 \mid 3)_1 = (2 \mid 4)_1 = 2$이고 $(3 \mid 4)_1 = 4$입니다. 명찰은
$$
\begin{gathered}
(\{1,2,3,4\}, 0), \quad (\{2,3,4\}, 2), \\
(\{3,4\}, 4), \quad (\{2\}, 3), \\
(\{3\}, 7), \quad (\{4\}, 5)
\end{gathered}
$$
의 여섯입니다. 꼭짓점이 $6 = 2 \cdot 4 - 2$개이고, 변은 $\{1,2,3,4\}$와 $\{2,3,4\}$, $\{2,3,4\}$와 $\{3,4\}$, $\{2,3,4\}$와 $\{2\}$, $\{3,4\}$와 $\{3\}$, $\{3,4\}$와 $\{4\}$를 잇는 다섯입니다.
:::

:::counterexample[줄이지 않은 나무는 유일하지 않다]
$n = 2$, $\delta(1, 2) = 2$라 합시다. 길이 $2$인 변 하나의 양 끝에 $1$과 $2$를 붙인 나무와, 길이 $1$인 변 둘을 이은 경로의 양 끝에 $1$과 $2$를 붙인 나무는 같은 $\delta$를 주지만 꼭짓점의 개수가 다릅니다. 뒤의 나무는 가운데 꼭짓점의 차수가 $2$이므로 줄인 이름표 나무가 아닙니다.
:::

## 확인 질문

:::check[$n = 1$일 때 줄인 이름표 나무는 무엇인가?]
꼭짓점이 하나인 나무뿐입니다. 꼭짓점이 둘 이상이면 잎이 둘 이상이고 그 가운데 하나에는 이름표가 없는데, 그 차수가 $1$이므로 조건에 어긋납니다. (3)의 $2n - 2 = 0$은 이때 맞지 않으므로 $n \ge 2$라는 가정이 필요합니다.
:::

:::check[(3)에서 $|V| = 2n - 2$가 되면 나무는 어떤 모양인가?]
증명의 부등식이 모두 등식이어야 합니다. $a = n$이므로 이름표가 서로 다른 꼭짓점에 붙고, $|V| \ge 2$이면 이름표가 붙은 꼭짓점의 차수는 모두 $1$, 이름표가 없는 꼭짓점의 차수는 모두 $3$입니다. $n \ge 2$에서 $2n - 2 \ge 2$이므로 $|V| \ge 2$는 저절로 성립합니다.
:::
