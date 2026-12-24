---
title: 이분 그래프의 스펙트럼 판정
title_en: Spectral Characterization of Bipartite Graphs
aliases: [이분 그래프와 고윳값의 대칭, 0 에 대하여 대칭인 스펙트럼, symmetric spectrum, bipartite graph spectrum]
kind: theorem
field: combinatorics
msc: ["05C50", "05C75"]
level: undergrad
summary: 그래프가 이분 그래프인 것은 정확히 인접 사상의 고윳값의 열이 0에 대하여 대칭일 때이고, 또 정확히 고윳값의 홀수 거듭제곱의 합이 모두 0일 때이다. 연결 그래프에서는 가장 큰 고윳값에 −1을 곱한 수가 고윳값인지만 보면 된다.
requires: [set-operations, function, even-and-odd, real-number-arithmetic, power-of-a-real-number, sum-over-a-finite-set, function-space-on-a-finite-set, linear-map, injective-surjective-bijective, eigenvalue-and-eigenvector, inner-product-space, graph, components-of-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, spectrum-closed-walks-and-diameter, perron-theorem-for-symmetric-weights, largest-eigenvalue-and-degrees]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First properties, Theorem 8.3 과 그 증명, 뒤 문단, p.48; 10절 Largest eigenvalues 의 Largest adjacency eigenvalue, Corollary 10.5 와 그 앞뒤 문단, 두 증명, p.63, Largest laplacian eigenvalue of bipartite graphs 의 첫 문단, p.67"
    checked: original
    note: "Theorem 8.3 이 (2)의 (i)과 (ii)가 동치라는 것이고, 그 증명은 한쪽에서 부호를 바꾼 함수와 홀수 길이의 닫힌 걸음의 개수를 쓴다. 이것이 (1)과 (2)의 증명의 길이다. 출처는 대칭을 말할 때 중복도를 따로 적지 않고, 이 항목은 되풀이를 센 열로 진술한다. Corollary 10.5 의 등호의 경우가 (3)이고, 출처는 증명을 둘 적는다. 첫째는 고유함수와 그 절댓값을 견주는 것으로 이 항목이 인용하는 페론 정리의 (5)의 길이고, 둘째는 홀수 거듭제곱의 대각합과 이분 겹덮개를 쓴다. Theorem 8.3 뒤의 문단은 d-정칙인 이분 그래프에서 d 와 −d 가 단순한 고윳값이라고 적고, p.67 은 연결 이분 그래프의 가장 작은 고윳값이 한쪽에서 양수이고 다른 쪽에서 음수인 고유함수를 갖는다고 적는다. (1)을 가장 큰 고윳값의 고유벡터에 쓴 것이다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Theorem 5.4.2 와 그 증명, p.103"
    checked: original
    note: "이분 그래프인 것이 모든 닫힌 걸음의 길이가 짝수인 것과 같다는 정리이다. (2)의 (iii)은 이 조건을 고윳값의 거듭제곱의 합으로 적은 것이다."
  - ref: sason-strongly-regular-friendship
    loc: "5절, Remark 5.1, p.20"
    checked: original
    note: "꼭짓점이 넷인 경로 그래프의 고윳값을 적는다. 예시 '꼭짓점 넷을 한 줄로 이은 그래프'의 네 고윳값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $a^G$, $\mathrm{M}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$, $\mathrm{M} = \mathrm{M}_{a^G}$라 하자. $1 \le k \le n$이면 $\lambda^\uparrow_k(\mathrm{M}) = \lambda^\downarrow_{n+1-k}(G)$이다. 다음이 성립한다.

1. (한쪽의 부호 바꾸기) $(A, B)$가 $G$의 이분할이라 하자. $f \in \mathbb{R}^V$에 대하여 $A$ 위에서 $f$와 같고 $B$ 위에서 $-f$와 같은 함수를 $Rf$로 쓰면, $R : \mathbb{R}^V \to \mathbb{R}^V$는 전단사인 선형사상이고 $\mathrm{M} \circ R = -(R \circ \mathrm{M})$이다. 따라서 $f$가 $\mu$에 속하는 $\mathrm{M}$의 고유벡터이면 $Rf$는 $-\mu$에 속하는 $\mathrm{M}$의 고유벡터이다.
2. (이분 그래프의 판정) 다음 셋은 서로 동치이다.
   - (i) $G$는 이분 그래프이다.
   - (ii) $1 \le k \le n$인 모든 $k$에서 $\lambda^\downarrow_k(G) = -\lambda^\downarrow_{n+1-k}(G)$이다.
   - (iii) $j$가 양의 홀수이면 $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j = 0$이다.
3. (연결 그래프일 때) $G$가 연결 그래프이면, $G$가 이분 그래프인 것은 정확히 $-\lambda^\downarrow_1(G)$가 $\mathrm{M}$의 고윳값일 때이다.
:::

:::english
Bipartitions, bipartite graphs, and connected graphs are as in the entries on those notions. The weight $a^G$ and the operator $\mathrm{M}_a$ are those of the entry on the two operators defined by a symmetric weight, $\lambda^\downarrow_k$ and $\lambda^\uparrow_k$ are those of the entry on ordered eigenvalues, and $\lambda^\downarrow_k(G)$ is that of the entry on closed walks, diameter, and the spectrum.

Let $G = (V, E)$ be a graph, $n = |V|$ and $\mathrm{M} = \mathrm{M}_{a^G}$. For $1 \le k \le n$ we have $\lambda^\uparrow_k(\mathrm{M}) = \lambda^\downarrow_{n+1-k}(G)$. The following hold.

1. (Changing the sign on one side) Let $(A, B)$ be a bipartition of $G$. For $f \in \mathbb{R}^V$ write $Rf$ for the function that equals $f$ on $A$ and $-f$ on $B$. Then $R : \mathbb{R}^V \to \mathbb{R}^V$ is a bijective linear map and $\mathrm{M} \circ R = -(R \circ \mathrm{M})$. Hence, if $f$ is an eigenvector of $\mathrm{M}$ for $\mu$, then $Rf$ is an eigenvector of $\mathrm{M}$ for $-\mu$.
2. (Characterization of bipartite graphs) The following three are equivalent.
   - (i) $G$ is a bipartite graph.
   - (ii) $\lambda^\downarrow_k(G) = -\lambda^\downarrow_{n+1-k}(G)$ for all $k$ with $1 \le k \le n$.
   - (iii) $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j = 0$ for every positive odd integer $j$.
3. (Connected graphs) If $G$ is a connected graph, then $G$ is a bipartite graph exactly when $-\lambda^\downarrow_1(G)$ is an eigenvalue of $\mathrm{M}$.
:::

## 직관

이분 그래프에서는 이웃이 모두 반대쪽에 있습니다. 그래서 한쪽의 값에 모두 $-1$을 곱하면, 이웃의 값을 더한 수의 부호가 꼭짓점마다 원래와 어긋나게 됩니다. 고유벡터 하나에서 부호가 반대인 고윳값의 고유벡터가 바로 나오고, 고윳값이 $0$을 가운데 두고 짝을 이룹니다.

거꾸로는 걸음을 셉니다. 고윳값의 $j$제곱의 합은 길이 $j$인 닫힌 걸음의 개수입니다. 고윳값이 $0$에 대하여 대칭이면 홀수 거듭제곱은 서로 지워지므로 홀수 길이의 닫힌 걸음이 하나도 없고, 그런 그래프가 이분 그래프입니다.

연결 그래프이면 양 끝만 보아도 됩니다. 가장 큰 고윳값의 짝이 있으면 그 고유벡터의 부호가 이분할을 알려 줍니다. 연결 그래프가 아니면 양 끝은 연결 성분 하나가 정할 수 있어서, 다른 성분에 무엇이 있는지는 알려 주지 않습니다.

## 증명

:::idea
(1)은 이웃이 반대쪽에 있다는 것을 식에 넣는다. (2)는 (1)과 크기순 고윳값의 (2)의 (ii)로 (i)에서 (ii)로 가고, 짝을 지어 더해 (iii)을 얻고, 닫힌 걸음의 개수로 (i)로 돌아온다. (3)은 대칭 무게의 페론 정리의 (5)이다.
:::

:::hint
$\mathrm{M}$과 $-\mathrm{M}$이 $R$로 서로 옮겨지면 두 사상의 크기순 고윳값은 같습니다. $-\mathrm{M}$의 $k$번째로 큰 고윳값은 $\mathrm{M}$의 고윳값으로 어떻게 쓰입니까?
:::

:::proof
**(1).** $R$은 선형이고 $R \circ R$이 항등함수이므로 전단사이다. $(A, B)$가 이분할이므로 $x \in A$이면 $\Gamma_G(x) \subseteq B$이고 $x \in B$이면 $\Gamma_G(x) \subseteq A$이다(이분 그래프의 (1)). $\mathrm{M}f(x) = \sum_{y \in \Gamma_G(x)} f(y)$이므로 $x \in A$이면
$$
\begin{aligned}
\mathrm{M}(Rf)(x) &= -\sum_{y \in \Gamma_G(x)} f(y) \\
&= -\mathrm{M}f(x) \\
&= -R(\mathrm{M}f)(x)
\end{aligned}
$$
이고, $x \in B$이면 $\mathrm{M}(Rf)(x) = \mathrm{M}f(x) = -R(\mathrm{M}f)(x)$이다. $\mathrm{M}f = \mu f$이고 $f \ne 0$이면 $\mathrm{M}(Rf) = -R(\mu f) = -\mu Rf$이고 $Rf \ne 0$이다.

**(2).** (i) $\Rightarrow$ (ii). $(A, B)$가 $G$의 이분할이고 $R$이 (1)의 사상이면 $R \circ \mathrm{M} = (-\mathrm{M}) \circ R$이다. 크기순 고윳값의 (2)의 (ii)에 의해 모든 $k$에서 $\lambda^\downarrow_k(-\mathrm{M}) = \lambda^\downarrow_k(\mathrm{M})$이다. 같은 항목의 (4)의 (ii)에 의해 왼쪽은 $-\lambda^\uparrow_k(\mathrm{M}) = -\lambda^\downarrow_{n+1-k}(G)$이다.

(ii) $\Rightarrow$ (iii). $j$가 양의 홀수이고 $\sigma_j = \sum_{k=1}^{n} \lambda^\downarrow_k(G)^j$이라 하자. 홀수 거듭제곱에서는 $(-t)^j = -t^j$이므로, (ii)와 $k$를 $n + 1 - k$로 바꾸는 전단사에 의해
$$
\begin{aligned}
\sigma_j &= -\sum_{k=1}^{n} \lambda^\downarrow_{n+1-k}(G)^j \\
&= -\sigma_j
\end{aligned}
$$
이고, $\sigma_j = 0$이다.

(iii) $\Rightarrow$ (i). 닫힌 걸음, 지름과 스펙트럼의 (2)에 의해 $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j$은 길이 $j$인 [[adjacency-matrix-and-walks|닫힌 걸음]]의 개수이다. 그러므로 $G$에는 길이가 홀수인 닫힌 걸음이 없고, [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해 $G$는 이분 그래프이다.

**(3).** $G$가 연결 그래프이면 $a^G$는 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 뜻으로 연결되어 있다. 그 (5)에 의해 $-\lambda^\downarrow_1(G)$가 고윳값인 것은 정확히, $A \cup B = V$이고 $A \cap B = \emptyset$이며 두 끝점이 모두 $A$에 있거나 모두 $B$에 있는 변이 없는 $A$, $B$가 있을 때이다. 이분 그래프의 (1)에 의해 이것은 $(A, B)$가 $G$의 이분할이라는 것이다.
:::

## 예시와 반례

:::example[꼭짓점 넷을 한 줄로 이은 그래프]
변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$이고 $t = \frac{1 + \sqrt{5}}{2}$라 합시다. $t^2 = t + 1$이므로 $(1, t, t, 1)$은 $t$에 속하는 고유벡터입니다. $A = \{1, 3\}$, $B = \{2, 4\}$가 이분할이고, $B$에서 부호를 바꾼 $(1, -t, t, -1)$은 $-t$에 속합니다. 또 $s = t - 1 = \frac{1}{t}$이면 $(1, s, -s, -1)$이 $s$에 속하고 $(1, -s, -s, 1)$이 $-s$에 속합니다. 예를 들어 둘째 좌표에서 $1 - s = s^2$입니다. 고윳값의 열 $t, s, -s, -t$는 $0$에 대하여 대칭입니다.
:::

:::example[꼭짓점 하나와 변이 없는 그래프]
변이 없는 그래프는 이분 그래프이고 고윳값이 모두 $0$이라 (2)의 (ii)와 (iii)이 성립합니다. 꼭짓점이 하나이면 연결 그래프이고 $-\lambda^\downarrow_1(G) = 0$이 고윳값이므로 (3)과도 맞습니다.
:::

:::counterexample[연결 그래프가 아닐 때의 (3)]
$V = \{1, \dots, 9\}$에서 $1, 2, 3$은 둘씩 인접하고, $4, 5, 6$의 각각이 $7, 8, 9$의 각각과 인접하며, 다른 변은 없는 그래프를 $G$라 합시다. 최대 차수가 $3$이므로 [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)에 의해 가장 큰 고윳값은 $3$ 이하입니다. $4, \dots, 9$에서 $1$이고 나머지에서 $0$인 함수가 $3$에 속하므로 $\lambda^\downarrow_1(G) = 3$입니다. $4, 5, 6$에서 $1$, $7, 8, 9$에서 $-1$, 나머지에서 $0$인 함수는 $-3$에 속합니다. $-\lambda^\downarrow_1(G)$가 고윳값이지만 $1, 2, 3$이 삼각형을 이루므로 $G$는 이분 그래프가 아닙니다. (3)에는 연결 그래프라는 가정이 필요합니다.
:::

:::counterexample[세제곱의 합만 0인 그래프]
$V = \{1, \dots, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{1, 5\}$인 그래프에는 삼각형이 없으므로 닫힌 걸음, 지름과 스펙트럼의 (2)에 의해 고윳값의 합도 세제곱의 합도 $0$입니다. 그런데 한 바퀴 도는 길이 $5$인 닫힌 걸음이 있어 다섯제곱의 합은 $0$이 아니고, 이분 그래프가 아닙니다. (2)의 (iii)에서 $j = 1$과 $j = 3$만 보아서는 모자랍니다.
:::

## 확인 질문

:::check[꼭짓점의 개수가 홀수인 이분 그래프의 인접 사상은 가역일 수 있는가?]
없습니다. $n$이 홀수이면 $k = \frac{n + 1}{2}$에서 $n + 1 - k = k$이므로, (2)의 (ii)에 의해 $\lambda^\downarrow_k(G) = -\lambda^\downarrow_k(G)$, 곧 $\lambda^\downarrow_k(G) = 0$입니다. $0$이 고윳값이므로 $\mathrm{M}$은 단사가 아닙니다.
:::

:::check[이분 그래프가 아닌 연결 그래프에서 $k \ge 2$이면 $|\lambda^\downarrow_k(G)| < \lambda^\downarrow_1(G)$인 까닭은 무엇인가?]
대칭 무게의 페론 정리의 (1)의 (ii)에 의해 $|\lambda^\downarrow_k(G)| \le \lambda^\downarrow_1(G)$이고, (2)의 (ii)에 의해 $\lambda^\downarrow_k(G) < \lambda^\downarrow_1(G)$입니다. 그러므로 절댓값이 같으려면 $\lambda^\downarrow_k(G) = -\lambda^\downarrow_1(G)$이어야 하는데, 이것은 이 항목의 (3)에 의해 일어나지 않습니다.
:::
