---
title: 닫힌 걸음, 지름과 스펙트럼
title_en: Closed Walks, Diameter, and the Spectrum
aliases: [그래프의 거리, 그래프의 지름, 서로 다른 고윳값의 개수, 그래프의 고윳값, graph distance, diameter of a graph, number of distinct eigenvalues, spectrum of a graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C12"]
level: undergrad
summary: 그래프의 두 꼭짓점 사이의 거리와 연결 그래프의 지름을 정의한다. 인접 사상의 고윳값의 거듭제곱의 합이 닫힌 걸음의 개수라는 것과, 인접 사상과 라플라스 사상의 서로 다른 고윳값이 각각 지름보다 많다는 것을 증명한다. 서로 다른 고윳값이 둘뿐인 연결 그래프는 완전그래프이다.
requires: [set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, maximum-of-finite-set, power-of-a-real-number, sum-over-a-finite-set, finite-sum-of-vectors, function-space-on-a-finite-set, linear-map, kernel-and-range, power-of-linear-map, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, inner-product-space, orthonormal-basis, graph, degree-and-handshake-lemma, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, mantel-theorem, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "1절 Graphs 의 거리의 정의, p.5; 2절 Invariants 의 Diameter and girth, p.10; 8절 Eigenvalues of graphs 의 First properties, 식 (5)와 그 아래 문단, p.48, Theorem 8.6 과 그 증명과 뒤 문단, p.49; Example 8.7, p.50; Exercise 8.13 (iii), p.51"
    checked: original
    note: "식 (5)와 그 아래 문단이 이 항목의 (2)의 첫 등식과 고윳값의 합, 제곱의 합이고, Theorem 8.6 이 (3)과 (4)의 (ii)이다. 출처는 서로 다른 고윳값이 s 개인 대칭행렬이 차수 s 인 다항식 관계를 만족한다는 것을 쓰고, 이 항목은 그 다항식을 고유벡터 전개로 바로 대입한다. 라플라스 행렬의 거듭제곱이 0 이 아니라는 것은 출처에서 'Note that the same is true for L' 이라는 한 문장이고, 이 항목은 부호까지 귀납으로 적었다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이다. Example 8.7 은 완전그래프의 두 고윳값을 적으며 (5)의 한 방향에 쓰인다. p.10 은 지름이 1 이상 n − 1 이하이고, 지름이 1 인 것은 완전그래프뿐이며 n − 1 인 것은 경로 그래프뿐이라고 적는다. (1)의 (iv)와 확인 질문 '꼭짓점이 $n$개인 연결 그래프의 지름이 $n - 1$이면 $\\mathrm{M}$의 고윳값에 겹친 것이 있을 수 있는가?'가 이것과 닿아 있다. Theorem 8.6 뒤의 문단은 지름이 2 이면서 서로 다른 고윳값이 얼마든지 많은 두 그래프의 무리를 말하고, Exercise 8.13 (iii)이 그 하나인 바퀴 그래프를 묻는다. 반례 '지름이 2 인데 서로 다른 고윳값이 넷인 그래프'는 같은 사실을 작은 그래프로 보인다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.5.1 Distances, Definition 5.5.1 과 Remark 5.5.3, pp.182–183"
    checked: original
    note: "출처는 다중그래프에서 가장 짧은 경로의 길이로 거리를 정하고, 이어져 있지 않은 두 꼭짓점의 거리는 ∞ 로 둔다. 이 항목은 이어져 있는 두 꼭짓점에만 거리를 정한다. Remark 5.5.3 의 (a)–(c)가 (1)의 (i)과 (ii), (e)가 (1)의 (iv)의 부등식이고, (d)는 경로 대신 걸음을 써도 거리가 같다는 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Definition 5.4.1, p.103"
    checked: original
    note: "두 꼭짓점의 거리를 가장 짧은 걸음의 길이로 정하고, 걸음이 없으면 거리를 정하지 않는다. 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 이웃 집합 $\Gamma_G(x)$, 완전그래프는 [[graph|그래프]], 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 이어져 있다는 것과 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 닫힌 걸음은 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 삼각형은 [[mantel-theorem|만텔 정리]]의 것이다. $a^G$와 $\mathrm{M}_a$, $\mathrm{L}_a$, $e_x$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$, $\mathrm{M} = \mathrm{M}_{a^G}$, $\mathrm{L} = \mathrm{L}_{a^G}$라 하자. $1 \le k \le n$일 때 $\lambda^\downarrow_k(\mathrm{M})$을 $\lambda^\downarrow_k(G)$로 줄여 쓴다. 라플라스 사상의 고윳값은 줄이지 않고 $\lambda^\uparrow_k(\mathrm{L})$로 쓴다.

**거리.** $x, y \in V$가 $G$에서 이어져 있을 때, $x$에서 $y$로 가는 걸음의 길이 가운데 가장 작은 것을 $x$와 $y$의 **거리**(distance)라 하고 $\operatorname{dist}_G(x, y)$로 쓴다. 이어져 있지 않은 두 꼭짓점에는 거리를 정하지 않는다.

**지름.** $G$가 연결 그래프일 때, $x, y \in V$에서 $\operatorname{dist}_G(x, y)$가 갖는 값 가운데 가장 큰 것을 $G$의 **지름**(diameter)이라 하고 $\operatorname{diam}(G)$로 쓴다. 거리공간의 부분집합의 [[diameter|지름]]도 같은 기호를 쓰지만, 여기서는 괄호 안이 그래프이다.

다음이 성립한다.

1. (거리의 성질) $x, y, z \in V$가 둘씩 $G$에서 이어져 있다고 하자.
   - (i) $\operatorname{dist}_G(x, y) = \operatorname{dist}_G(y, x)$는 $0$ 이상인 정수이다. 이 값이 $0$인 것은 정확히 $x = y$일 때이고, $1$인 것은 정확히 $\{x, y\} \in E$일 때이다.
   - (ii) $\operatorname{dist}_G(x, z) \le \operatorname{dist}_G(x, y) + \operatorname{dist}_G(y, z)$이다. 특히 $\{y, z\} \in E$이면 $|\operatorname{dist}_G(x, y) - \operatorname{dist}_G(x, z)| \le 1$이다.
   - (iii) $p$가 $x$에서 $y$로 가는 길이 $m = \operatorname{dist}_G(x, y)$인 걸음이면 $0 \le i \le j \le m$인 모든 정수 $i$, $j$에서 $\operatorname{dist}_G(p(i), p(j)) = j - i$이다. 따라서 $x \ne y$이면 $\operatorname{dist}_G(w, y) = \operatorname{dist}_G(x, y) - 1$인 $w \in \Gamma_G(x)$가 있다.
   - (iv) $G$가 연결 그래프이면 $\operatorname{diam}(G) \le |V| - 1$이다. $\operatorname{diam}(G) = 0$인 것은 정확히 $|V| = 1$일 때이고, $\operatorname{diam}(G) \le 1$인 것은 정확히 $G$가 $V$ 위의 완전그래프일 때이다.
   - (v) $\varphi$가 $G$에서 그래프 $G'$으로의 [[graph-isomorphism|동형사상]]이면 $\operatorname{dist}_{G'}(\varphi(x), \varphi(y)) = \operatorname{dist}_G(x, y)$이다.
2. (닫힌 걸음의 개수) $j$가 $0$ 이상인 정수이면 $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j$은 $G$의 길이 $j$인 닫힌 걸음의 개수이다. 특히 다음이 성립한다.
   - (i) $\sum_{k=1}^{n} \lambda^\downarrow_k(G) = 0$이다.
   - (ii) $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^2 = 2|E|$이다.
   - (iii) $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^3$은 $G$의 삼각형의 개수의 $6$배이다.
3. (거리와 인접 사상의 고윳값) $x, y \in V$가 $G$에서 이어져 있고 $m = \operatorname{dist}_G(x, y)$이며 $N$이 $x$에서 $y$로 가는 길이 $m$인 걸음의 개수라 하자. $N \ge 1$이다.
   - (i) $0 \le j < m$이면 $(\mathrm{M}^j e_y)(x) = 0$이고, $(\mathrm{M}^m e_y)(x) = N$이다.
   - (ii) $\mathrm{M}$의 서로 다른 고윳값은 $m + 1$개 이상이다. 따라서 $G$가 연결 그래프이면 $\operatorname{diam}(G) + 1$개 이상이다.
4. (거리와 라플라스 사상의 고윳값) $x$, $y$, $m$, $N$이 (3)과 같다고 하자.
   - (i) $0 \le j < m$이면 $(\mathrm{L}^j e_y)(x) = 0$이고, $(\mathrm{L}^m e_y)(x) = (-1)^m N$이다.
   - (ii) $\mathrm{L}$의 서로 다른 고윳값은 $m + 1$개 이상이다. 따라서 $G$가 연결 그래프이면 $\operatorname{diam}(G) + 1$개 이상이다.
5. (서로 다른 고윳값이 둘일 때) $G$가 연결 그래프이고 $n \ge 2$이면 $\mathrm{M}$과 $\mathrm{L}$은 각각 서로 다른 고윳값을 $2$개 이상 갖는다. 다음 셋은 서로 동치이다: $G$가 $V$ 위의 완전그래프이다; $\mathrm{M}$의 서로 다른 고윳값이 정확히 $2$개이다; $\mathrm{L}$의 서로 다른 고윳값이 정확히 $2$개이다. 이때 $\mathrm{M}$의 고윳값은 $n - 1$과 $-1$, $\mathrm{L}$의 고윳값은 $0$과 $n$이다.
:::

:::english
Graphs, the neighbour sets $\Gamma_G(x)$, complete graphs, walks, being joined, connected graphs, closed walks, and triangles are as in the entries on those notions. The weight $a^G$, the operators $\mathrm{M}_a$, $\mathrm{L}_a$ and the functions $e_x$ are those of the entry on the two operators defined by a symmetric weight, and $\lambda^\downarrow_k$, $\lambda^\uparrow_k$ are those of the entry on ordered eigenvalues.

Let $G = (V, E)$ be a graph, $n = |V|$, $\mathrm{M} = \mathrm{M}_{a^G}$ and $\mathrm{L} = \mathrm{L}_{a^G}$. For $1 \le k \le n$ we abbreviate $\lambda^\downarrow_k(\mathrm{M})$ to $\lambda^\downarrow_k(G)$. Eigenvalues of the Laplacian operator are not abbreviated and are written $\lambda^\uparrow_k(\mathrm{L})$.

**Distance.** If $x, y \in V$ are joined in $G$, the smallest length of a walk from $x$ to $y$ is called the **distance** between $x$ and $y$ and is written $\operatorname{dist}_G(x, y)$. No distance is defined for two vertices that are not joined.

**Diameter.** If $G$ is a connected graph, the largest of the values $\operatorname{dist}_G(x, y)$ for $x, y \in V$ is called the **diameter** of $G$ and is written $\operatorname{diam}(G)$. The diameter of a subset of a metric space uses the same symbol, but here a graph stands in the parentheses.

The following hold.

1. (Properties of the distance) Let $x, y, z \in V$ be pairwise joined in $G$.
   - (i) $\operatorname{dist}_G(x, y) = \operatorname{dist}_G(y, x)$ is a nonnegative integer. It is $0$ exactly when $x = y$, and it is $1$ exactly when $\{x, y\} \in E$.
   - (ii) $\operatorname{dist}_G(x, z) \le \operatorname{dist}_G(x, y) + \operatorname{dist}_G(y, z)$. In particular, if $\{y, z\} \in E$, then $|\operatorname{dist}_G(x, y) - \operatorname{dist}_G(x, z)| \le 1$.
   - (iii) If $p$ is a walk from $x$ to $y$ of length $m = \operatorname{dist}_G(x, y)$, then $\operatorname{dist}_G(p(i), p(j)) = j - i$ for all integers $i$, $j$ with $0 \le i \le j \le m$. Hence, if $x \ne y$, there is $w \in \Gamma_G(x)$ with $\operatorname{dist}_G(w, y) = \operatorname{dist}_G(x, y) - 1$.
   - (iv) If $G$ is a connected graph, then $\operatorname{diam}(G) \le |V| - 1$. We have $\operatorname{diam}(G) = 0$ exactly when $|V| = 1$, and $\operatorname{diam}(G) \le 1$ exactly when $G$ is the complete graph on $V$.
   - (v) If $\varphi$ is an isomorphism from $G$ to a graph $G'$, then $\operatorname{dist}_{G'}(\varphi(x), \varphi(y)) = \operatorname{dist}_G(x, y)$.
2. (Number of closed walks) If $j$ is a nonnegative integer, then $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j$ is the number of closed walks of length $j$ in $G$. In particular the following hold.
   - (i) $\sum_{k=1}^{n} \lambda^\downarrow_k(G) = 0$.
   - (ii) $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^2 = 2|E|$.
   - (iii) $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^3$ is $6$ times the number of triangles of $G$.
3. (Distance and eigenvalues of the adjacency operator) Let $x, y \in V$ be joined in $G$, let $m = \operatorname{dist}_G(x, y)$, and let $N$ be the number of walks of length $m$ from $x$ to $y$. Then $N \ge 1$.
   - (i) We have $(\mathrm{M}^j e_y)(x) = 0$ for $0 \le j < m$, and $(\mathrm{M}^m e_y)(x) = N$.
   - (ii) $\mathrm{M}$ has at least $m + 1$ distinct eigenvalues. Hence, if $G$ is a connected graph, it has at least $\operatorname{diam}(G) + 1$ of them.
4. (Distance and eigenvalues of the Laplacian operator) Let $x$, $y$, $m$, $N$ be as in (3).
   - (i) We have $(\mathrm{L}^j e_y)(x) = 0$ for $0 \le j < m$, and $(\mathrm{L}^m e_y)(x) = (-1)^m N$.
   - (ii) $\mathrm{L}$ has at least $m + 1$ distinct eigenvalues. Hence, if $G$ is a connected graph, it has at least $\operatorname{diam}(G) + 1$ of them.
5. (Two distinct eigenvalues) If $G$ is a connected graph and $n \ge 2$, then each of $\mathrm{M}$ and $\mathrm{L}$ has at least $2$ distinct eigenvalues. The following three are equivalent: $G$ is the complete graph on $V$; $\mathrm{M}$ has exactly $2$ distinct eigenvalues; $\mathrm{L}$ has exactly $2$ distinct eigenvalues. In that case the eigenvalues of $\mathrm{M}$ are $n - 1$ and $-1$, and those of $\mathrm{L}$ are $0$ and $n$.
:::

## 직관

(2)는 한 수를 두 가지로 읽은 것입니다. $\mathrm{M}^j$의 대각합은 꼭짓점의 기저로 셈하면 닫힌 걸음의 개수이고, 고유벡터의 기저로 셈하면 고윳값의 거듭제곱의 합입니다. 그래서 고윳값만 알아도 변의 개수와 삼각형의 개수를 알 수 있습니다.

(3)과 (4)는 거듭제곱이 번지는 속도를 봅니다. $y$에만 $1$을 적은 함수에 $\mathrm{M}$을 한 번 쓸 때마다 $0$이 아닌 값은 한 칸씩만 퍼집니다. 거리가 $m$인 $x$에는 $m$번째에야 처음으로 $0$이 아닌 값이 닿습니다. 만약 서로 다른 고윳값이 $m$개 이하라면 $\mathrm{M}^m$은 더 낮은 거듭제곱들의 일차결합이 되고, 그 낮은 거듭제곱은 모두 $x$에서 $0$이라 모순입니다. 라플라스 사상도 한 번에 한 칸만 퍼지므로 같은 논법이 통합니다. 다만 부호가 바뀔 수 있어서 $m$번째 값이 서로 지워지지 않는지 따로 확인합니다.

거꾸로의 어림은 없습니다. 지름이 작아도 서로 다른 고윳값은 많을 수 있습니다.

## 증명

:::idea
(1)은 걸음을 잇고 떼는 일이다. (2)는 인접행렬과 걸음의 개수의 (3)과 크기순 고윳값의 (5)를 견준다. (3)과 (4)의 (i)은 거듭제곱에 대한 귀납이고, (ii)는 서로 다른 고윳값을 모두 근으로 갖는 다항식을 사상에 넣는다.
:::

:::hint
(4)의 (i)은 거리로 진술하지 말고 "$x$에서 $y$로 가는 길이가 $j$보다 작은 걸음이 없으면"이라는 가정으로 $j$에 대한 귀납을 해 보십시오.
:::

:::hint
(3)과 (4)의 (ii)에서 서로 다른 고윳값이 $r \le m$개이면, 그 고윳값에서 모두 $0$이 되고 최고차항이 $t^m$인 다항식을 만들 수 있습니다.
:::

:::proof
이어져 있는 두 꼭짓점 사이에 길이가 가장 작은 걸음이 있다는 것은 그래프의 걸음과 경로의 (3)이다. 정의에서 $x$에서 $y$로 가는 길이 $k$인 걸음이 있으면 $\operatorname{dist}_G(x, y) \le k$이다. $G$가 연결 그래프이면 거리의 값은 $0$ 이상 $|V| - 1$ 이하의 정수이므로(아래 (iv)) [[maximum-of-finite-set|최댓값]]이 있다.

**(1).** (i) 걸음을 거꾸로 가면 길이가 같은 걸음이므로 대칭이다. 길이 $0$인 걸음은 시작점과 끝점이 같고, 길이 $1$인 걸음이 $x$에서 $y$로 가는 것은 정확히 $\{x, y\} \in E$일 때이며 이때 $x \ne y$이다(같은 항목의 (1)). (ii) 거리만큼의 길이를 갖는 두 걸음을 이으면 $x$에서 $z$로 가는 걸음이다(같은 항목의 (2)의 (ii)). $\{y, z\} \in E$이면 $\operatorname{dist}_G(y, z) = 1$이므로 $\operatorname{dist}_G(x, z) \le \operatorname{dist}_G(x, y) + 1$이고, $y$와 $z$를 바꾼 것도 성립한다.

(iii) $p$의 $i$부터 $j$까지의 부분은 길이 $j - i$인 걸음이므로 $\operatorname{dist}_G(p(i), p(j)) \le j - i$이다. 같은 까닭으로 $\operatorname{dist}_G(x, p(i)) \le i$이고 $\operatorname{dist}_G(p(j), y) \le m - j$이다. (ii)를 두 번 쓰면 $m \le i + \operatorname{dist}_G(p(i), p(j)) + (m - j)$이므로 $\operatorname{dist}_G(p(i), p(j)) \ge j - i$이다. $x \ne y$이면 $m \ge 1$이고 $w = p(1)$로 두면 된다.

(iv) 길이가 가장 작은 걸음은 경로이고 경로의 길이는 $|V| - 1$ 이하이다(그래프의 걸음과 경로의 (3), (4)). $\operatorname{diam}(G) = 0$이면 (i)에 의해 모든 두 꼭짓점이 같으므로 $|V| = 1$이고, 거꾸로도 그렇다. $\operatorname{diam}(G) \le 1$인 것은 (i)에 의해 정확히 서로 다른 두 꼭짓점이 모두 인접할 때이고, 이것은 [[graph|그래프]]의 (4)의 (iii)에 의해 $G$가 완전그래프라는 것이다. (v) 동형사상은 걸음을 길이가 같은 걸음으로 옮기고(그래프의 걸음과 경로의 (5)의 (ii)) 역함수도 동형사상이므로, 두 최솟값이 같다.

**(2).** 크기순 고윳값의 (5)에 의해 $\sum_{k=1}^{n} \lambda^\downarrow_k(G)^j = \operatorname{tr} \mathrm{M}^j$이고, 인접행렬과 걸음의 개수의 (3)에 의해 이것은 길이 $j$인 닫힌 걸음의 개수이다. $j = 1, 2, 3$의 값도 그 (3)에 있다.

**(3)과 (4)의 (i).** $j \ge 0$에 대하여 $x$에서 $y$로 가는 길이 $j$인 걸음의 개수를 $W_j(x)$로 쓴다. 인접행렬과 걸음의 개수의 (1)에 의해 $(\mathrm{M}^j e_y)(x) = W_j(x)$이다. $j < m$이면 그런 걸음이 없으므로 $0$이고, $W_m(x) = N \ge 1$이다.

$\mathrm{L}$에 대하여 다음을 $j$에 대한 귀납으로 증명한다: $x \in V$이고 $x$에서 $y$로 가는 길이가 $j$보다 작은 걸음이 없으면 $(\mathrm{L}^j e_y)(x) = (-1)^j W_j(x)$이다. $j = 0$이면 $e_y(x) = W_0(x)$이다. $j$에서 성립하고 $x$에서 $y$로 가는 길이 $j$ 이하인 걸음이 없다고 하자. $j$에서의 주장에 의해 $(\mathrm{L}^j e_y)(x) = (-1)^j W_j(x) = 0$이다. $z \in \Gamma_G(x)$이면 $z$에서 $y$로 가는 길이가 $j$보다 작은 걸음은 없다. 있다면 앞에 $x$를 붙여 $x$에서 $y$로 가는 길이 $j$ 이하인 걸음을 얻기 때문이다. 그러므로 $(\mathrm{L}^j e_y)(z) = (-1)^j W_j(z)$이고, $\mathrm{L}^{j+1} = \mathrm{L} \circ \mathrm{L}^j$에서
$$
\begin{aligned}
&(\mathrm{L}^{j+1} e_y)(x) \\
&= \sum_{z \in \Gamma_G(x)} \bigl((\mathrm{L}^j e_y)(x) - (\mathrm{L}^j e_y)(z)\bigr) \\
&= (-1)^{j+1} \sum_{z \in \Gamma_G(x)} W_j(z)
\end{aligned}
$$
이다. 마지막 합은 첫걸음에 따라 나눈 $W_{j+1}(x)$이다.

$j \le m$이면 $x$에서 $y$로 가는 길이가 $j$보다 작은 걸음이 없으므로 $(\mathrm{L}^j e_y)(x) = (-1)^j W_j(x)$이다. 이것은 $j < m$이면 $0$이고 $j = m$이면 $(-1)^m N$이다.

**(3)과 (4)의 (ii).** 먼저 $m \ge 1$이고 $c_1, \dots, c_m$이 실수이면 실수 $b_0, \dots, b_{m-1}$이 있어 모든 실수 $t$에서
$$
\begin{aligned}
&(t - c_1) \cdots (t - c_m) \\
&\quad = t^m + \sum_{j=0}^{m-1} b_j t^j
\end{aligned}
$$
이다. $m = 1$이면 $b_0 = -c_1$이다. $m$에서 성립하면 양변에 $t - c_{m+1}$을 곱해 정리한 것이 $m + 1$의 식이다.

$T$가 $\mathrm{M}$이거나 $\mathrm{L}$이고, $x$, $y$가 이어져 있으며 $m = \operatorname{dist}_G(x, y)$라 하자. $T$에는 고윳값이 있으므로 $m = 0$이면 할 것이 없다. $m \ge 1$이고 서로 다른 고윳값이 $\nu_1, \dots, \nu_r$로 $r \le m$개뿐이라고 가정하자. $c_1, \dots, c_m$을 $\nu_1, \dots, \nu_r$ 뒤에 $0$을 $m - r$개 붙인 열로 두고 위의 $b_j$를 잡는다. $u_1, \dots, u_n$이 $T$의 크기순 고윳값 기저이고 $\lambda_k = \lambda^\downarrow_k(T)$이면, 크기순 고윳값의 (5)에 의해
$$
\begin{aligned}
&T^m e_y + \sum_{j=0}^{m-1} b_j T^j e_y \\
&= \sum_{k=1}^{n} \Bigl(\lambda_k^m + \sum_{j=0}^{m-1} b_j \lambda_k^j\Bigr) \langle e_y, u_k \rangle u_k
\end{aligned}
$$
이다. $\lambda_k$는 $\nu_1, \dots, \nu_r$ 가운데 하나이므로 괄호 안은 $0$이고, 왼쪽은 영벡터이다. $x$에서의 값을 보면 (i)에 의해 $j < m$인 항이 모두 $0$이므로 $(T^m e_y)(x) = 0$이다. 그런데 (i)에 의해 이 값은 $N$이거나 $(-1)^m N$이고 $N \ge 1$이므로 모순이다. 그러므로 $r \ge m + 1$이다. $G$가 연결 그래프이면 거리가 $\operatorname{diam}(G)$인 두 꼭짓점에 이것을 쓴다.

**(5).** $n \ge 2$이면 (1)의 (iv)에 의해 $\operatorname{diam}(G) \ge 1$이므로 (3)과 (4)에 의해 서로 다른 고윳값이 각각 $2$개 이상이다. $\mathrm{M}$이나 $\mathrm{L}$의 서로 다른 고윳값이 정확히 $2$개이면 (3)이나 (4)에 의해 $\operatorname{diam}(G) \le 1$이고, (1)의 (iv)에 의해 $G$는 완전그래프이다.

$G$가 완전그래프라 하자. $\Gamma_G(x) = V - \{x\}$이므로 $s = \sum_{y \in V} f(y)$라 하면 $\mathrm{M} f(x) = s - f(x)$이다. $f \ne 0$이고 $\mathrm{M} f = \nu f$이면 모든 $x$에서 $(\nu + 1) f(x) = s$이다. $\nu \ne -1$이면 $f$는 모든 값이 같은 함수이고, 그 값을 $b \ne 0$이라 하면 $(\nu + 1) b = nb$에서 $\nu = n - 1$이다. 거꾸로 $\mathrm{M} e_V = (n - 1) e_V$이고, 서로 다른 두 꼭짓점 $x$, $y$에서 $\mathrm{M}(e_x - e_y) = -(e_x - e_y)$이다. 곧 $\mathrm{M}$의 고윳값은 $n - 1$과 $-1$ 둘이다. 모든 차수가 $n - 1$이므로 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{L} = (n - 1) i - \mathrm{M}$이고, $\mathrm{L}$의 고윳값은 $0$과 $n$ 둘이다.
:::

## 예시와 반례

:::example[꼭짓점 셋을 한 줄로 이은 그래프]
변이 $\{1, 2\}$, $\{2, 3\}$이면 $\operatorname{dist}_G(1, 3) = 2$이고 지름은 $2$입니다. 크기순 고윳값의 예시에서 구한 대로 $\mathrm{M}$의 고윳값은 $\sqrt{2}, 0, -\sqrt{2}$, $\mathrm{L}$의 고윳값은 $0, 1, 3$이라 둘 다 서로 다른 고윳값이 꼭 $3$개입니다. (2)는 $0 = 0$, $2 + 0 + 2 = 4 = 2|E|$, $2\sqrt{2} + 0 - 2\sqrt{2} = 0$이고, 마지막 것은 삼각형이 없다는 것과 맞습니다. $\mathrm{L}^2 e_3 = (1, -3, 2)$이므로 $(\mathrm{L}^2 e_3)(1) = 1 = (-1)^2 \cdot 1$이고, $\mathrm{L} e_3 = (0, -1, 1)$이므로 $(\mathrm{L} e_3)(1) = 0$입니다.
:::

:::example[꼭짓점 하나]
$|V| = 1$이면 지름은 $0$이고 $\mathrm{M}$과 $\mathrm{L}$은 영사상이라 고윳값은 $0$ 하나입니다. (3)과 (4)는 $1 \ge 0 + 1$로 등호입니다. 이 그래프도 완전그래프이지만 서로 다른 고윳값이 하나라서 (5)에는 $n \ge 2$라는 가정이 있습니다.
:::

:::counterexample[지름이 2 인데 서로 다른 고윳값이 넷인 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프는 $\operatorname{dist}_G(1, 4) = 2$이고 지름이 $2$입니다. $\mathrm{M} f = \nu f$를 풀면 $(1, -1, 0, 0)$이 고윳값 $-1$에 속하고, $f(1) = f(2)$인 나머지에서는 $\nu$가 $t^3 - t^2 - 3t + 1 = 0$의 근이어야 합니다. 이 식의 왼쪽은 $t = -2, -1, 0, 1, 3$에서 차례로 $-5, 2, 1, -2, 10$이라 서로 다른 근이 $-2$와 $-1$ 사이, $0$과 $1$ 사이, $1$과 $3$ 사이에 하나씩 있습니다. 그러므로 서로 다른 고윳값이 $4$개이고 $\operatorname{diam}(G) + 1 = 3$보다 많습니다. (3)의 부등호는 등호가 아닐 수 있습니다.
:::

:::counterexample[연결 그래프가 아닐 때의 (5)]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$이면 $\mathrm{M}$의 고윳값은 $1, 1, -1, -1$로 서로 다른 것이 $2$개이지만 완전그래프가 아닙니다. $\{1, 2\}$와 $\{3, 4\}$가 이어져 있지 않아서 지름이 정해지지 않고, (5)의 증명을 시작할 수 없습니다.
:::

## 확인 질문

:::check[모든 고윳값 $\lambda^\downarrow_k(G)$가 $0$이면 $G$는 어떤 그래프인가?]
(2)의 (ii)에서 $2|E| = 0$이므로 변이 없는 그래프입니다. 거꾸로 변이 없으면 $\mathrm{M}$은 영사상이고 고윳값이 모두 $0$입니다.
:::

:::check[꼭짓점이 $n$개인 연결 그래프의 지름이 $n - 1$이면 $\mathrm{M}$의 고윳값에 겹친 것이 있을 수 있는가?]
없습니다. (3)에 의해 서로 다른 고윳값이 $n$개 이상인데, 되풀이를 센 고윳값이 $n$개이므로 모두 서로 다릅니다. $\mathrm{L}$도 (4)에 의해 마찬가지입니다. 꼭짓점을 한 줄로 이은 그래프가 이런 경우입니다.
:::
