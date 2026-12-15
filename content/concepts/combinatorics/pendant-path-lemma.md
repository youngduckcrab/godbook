---
title: 매달린 경로 보조정리
title_en: Pendant Path Lemma
aliases: [매달린 경로, 차수 1인 꼭짓점에서 뻗은 경로, pendant path]
kind: lemma
field: combinatorics
msc: ["05C38"]
level: undergrad
summary: 그래프에서 차수가 1인 꼭짓점 x에서 출발해 차수가 2인 꼭짓점만 지나다가 차수가 2가 아닌 꼭짓점에서 멈추는 경로가 꼭 하나 있다. 그 끝의 차수는 1이거나 3 이상이고, 끝의 차수가 1이면 x의 연결 성분은 그 경로 자체이며, 경로의 어느 꼭짓점을 지워도 그 앞부분은 지운 그래프의 연결 성분이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, mathematical-induction, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.11 The longest path trick, Proposition 2.11.1 과 그 증명, p.51–52 (g.txt:2377–2434)"
    checked: original
    note: "Proposition 2.11.1 은 꼭짓점이 하나 이상이고 모든 차수가 d > 1 이상인 단순 그래프에 길이 d + 1 이상인 사이클이 있다는 것이고, 그 증명은 가장 긴 경로를 잡는다. 증명 첫머리의 괄호는 경로의 길이가 |V| − 1 이하이고 경로가 하나 이상 있으므로 유한하고 공집합이 아닌 정수의 집합의 최댓값으로 가장 긴 경로가 있다고 적고, 경로의 한 끝의 이웃 u 가 경로 위에 없으면 경로를 늘일 수 있어 가장 길다는 것에 어긋난다고 적는다. 이 항목의 (1)의 존재 증명은 같은 논법을 '안쪽 꼭짓점의 차수가 2 인, x 에서 시작하는 경로' 가운데 가장 긴 것에 쓰고, 늘인 꼭짓점이 경로 위에 없다는 것을 차수 1 과 차수 2 로 보인다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Definition 5.5.3 과 Theorem 5.5.4 의 증명, p.105"
    checked: original
    note: "Definition 5.5.3 은 차수가 1 인 꼭짓점을 pendant vertex, 거기 붙은 변을 pendant edge 라 부른다. 이 항목의 '매달린'(pendant)은 같은 낱말이다(이 사이트는 차수 1 인 꼭짓점을 '나무와 숲' 항목대로 잎이라 부른다). Theorem 5.5.4 의 증명은 모든 차수가 2 이상이면 처음 닿은 꼭짓점에서 늘 다른 변으로 떠날 수 있다는 것으로 변을 따라가는데, 이 항목의 (1)의 증명이 차수 2 인 꼭짓점에서 다음 꼭짓점이 하나로 정해진다는 것을 쓰는 것과 같은 생각이다."
  - ref: cranston-rabern-brooks-theorem
    loc: "2. Kempe chains, Proof 2 of Brooks’ Theorem, Claim 2, p.4–5 (cr.txt:186–192)"
    checked: original
    note: "Claim 2 는 색 i, j 의 켐페 사슬 C_{i,j} 가 v_i 와 v_j 를 잇는 경로라는 것이고, 그 증명은 경로가 아니면 v_i, v_j 의 차수가 1 이므로 차수 3 이상인 꼭짓점이 있다고 하고 'v_i 에 가장 가까운 그런 꼭짓점' u 를 하나뿐인 것으로 잡는다. 이 항목은 거리를 쓰지 않고, 차수 1 인 꼭짓점에서 시작하는 매달린 경로의 끝(차수가 3 이상인 경우의 p(m))과 (4)의 연결 성분으로 그 자리를 대신하는 진술을 둔다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(교대 경로 정의와 (3)(iv) 대조, E = ∅ 경계, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G - v$와 $G[S]$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 경로, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, $[v]_G$, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $p$가 길이 $m$인 경로이고 $a$, $b$가 $0 \le a \le b \le m$인 정수이면 $\{p(a), \dots, p(b)\}$는 상 $p(\{i \in \mathbb{Z} : a \le i \le b\})$를 뜻한다.

**매달린 경로.** $G = (V, E)$가 그래프이고 $x \in V$, $\deg_G(x) = 1$이라 하자. $m \ge 1$인 정수 $m$과 $G$의 길이 $m$인 경로 $p$가 $p(0) = x$이고 다음 두 조건을 만족할 때, $p$를 **$x$에서 시작하는 매달린 경로**(pendant path starting at $x$)라 한다.

- (i) $1 \le t \le m - 1$인 모든 정수 $t$에서 $\deg_G(p(t)) = 2$이다.
- (ii) $\deg_G(p(m)) \ne 2$이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고, $x \in V$이며 $\deg_G(x) = 1$이다.

1. (있다) $x$에서 시작하는 매달린 경로가 있다.
2. (이웃과 끝의 차수) $p$가 $x$에서 시작하는 길이 $m$인 매달린 경로이면 다음이 성립한다.
   - (i) $\Gamma_G(p(0)) = \{p(1)\}$이고, $1 \le t \le m - 1$인 정수 $t$에서 $\Gamma_G(p(t)) = \{p(t - 1), p(t + 1)\}$이다.
   - (ii) $p(m - 1) \in \Gamma_G(p(m))$이고, $\deg_G(p(m)) = 1$이거나 $\deg_G(p(m)) \ge 3$이다.
3. (하나뿐이다) $x$에서 시작하는 매달린 경로는 하나뿐이다. 곧 $p$와 $q$가 $x$에서 시작하는 매달린 경로이면 두 경로의 길이가 같고 $p = q$이다.
4. (앞부분은 연결 성분) $p$가 $x$에서 시작하는 길이 $m$인 매달린 경로이고 $s$가 $1 \le s \le m$인 정수이면, $V \ne \{p(s)\}$이고
   $$
   \begin{aligned}
   &[x]_{G - p(s)} \\
   &\quad = \{p(0), \dots, p(s - 1)\}
   \end{aligned}
   $$
   이다. 곧 $\{p(0), \dots, p(s - 1)\}$은 $G - p(s)$의 연결 성분이다.
5. (끝의 차수가 $1$일 때) $p$가 $x$에서 시작하는 길이 $m$인 매달린 경로이고 $\deg_G(p(m)) = 1$이면 다음이 성립한다.
   - (i) $\Gamma_G(p(m)) = \{p(m - 1)\}$이고, $[x]_G = \{p(0), \dots, p(m)\}$은 원소를 $m + 1$개 갖는다.
   - (ii) $G$의 변 가운데 $[x]_G$에 포함되는 것은 정확히 $1 \le t \le m$인 정수 $t$에 대한 $\{p(t - 1), p(t)\}$이고, 그런 변은 $m$개이다.
   - (iii) $[x]_G$의 꼭짓점 가운데 차수가 $1$인 것은 정확히 $x$와 $p(m)$이고, $x \ne p(m)$이다. $[x]_G$의 나머지 꼭짓점의 차수는 $2$이다.
6. (차수가 $2$ 이하일 때) $[x]_G$의 모든 꼭짓점의 차수가 $2$ 이하이면, $x$에서 시작하는 매달린 경로 $p$의 길이를 $m$이라 할 때 $\deg_G(p(m)) = 1$이고, 따라서 (5)가 성립한다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; $G - v$ and $G[S]$ are as in the entry on subgraphs. $\{0, \dots, k\}$, walks, lengths, paths and parts of walks are as in the entry on walks and paths in a graph; being joined, $[v]_G$ and $\mathcal{C}_G$ are as in the entry on connected graphs and components of a graph. If $p$ is a path of length $m$ and $a$, $b$ are integers with $0 \le a \le b \le m$, then $\{p(a), \dots, p(b)\}$ denotes the image $p(\{i \in \mathbb{Z} : a \le i \le b\})$.

**Pendant paths.** Let $G = (V, E)$ be a graph, $x \in V$ and $\deg_G(x) = 1$. If $m \ge 1$ is an integer and $p$ is a path of length $m$ in $G$ with $p(0) = x$ satisfying the following two conditions, then $p$ is called a **pendant path starting at $x$**.

- (i) $\deg_G(p(t)) = 2$ for every integer $t$ with $1 \le t \le m - 1$.
- (ii) $\deg_G(p(m)) \ne 2$.

The following hold. Below, $G = (V, E)$ is a graph, $x \in V$ and $\deg_G(x) = 1$.

1. (Existence) There is a pendant path starting at $x$.
2. (Neighbourhoods and the degree of the end) If $p$ is a pendant path of length $m$ starting at $x$, then:
   - (i) $\Gamma_G(p(0)) = \{p(1)\}$, and $\Gamma_G(p(t)) = \{p(t - 1), p(t + 1)\}$ for every integer $t$ with $1 \le t \le m - 1$.
   - (ii) $p(m - 1) \in \Gamma_G(p(m))$, and either $\deg_G(p(m)) = 1$ or $\deg_G(p(m)) \ge 3$.
3. (Uniqueness) There is only one pendant path starting at $x$: if $p$ and $q$ are pendant paths starting at $x$, then they have the same length and $p = q$.
4. (Initial parts are components) If $p$ is a pendant path of length $m$ starting at $x$ and $s$ is an integer with $1 \le s \le m$, then $V \ne \{p(s)\}$ and
   $$
   \begin{aligned}
   &[x]_{G - p(s)} \\
   &\quad = \{p(0), \dots, p(s - 1)\}.
   \end{aligned}
   $$
   That is, $\{p(0), \dots, p(s - 1)\}$ is a component of $G - p(s)$.
5. (When the end has degree $1$) If $p$ is a pendant path of length $m$ starting at $x$ and $\deg_G(p(m)) = 1$, then:
   - (i) $\Gamma_G(p(m)) = \{p(m - 1)\}$, and $[x]_G = \{p(0), \dots, p(m)\}$ has $m + 1$ elements.
   - (ii) The edges of $G$ contained in $[x]_G$ are exactly the sets $\{p(t - 1), p(t)\}$ for integers $t$ with $1 \le t \le m$, and there are $m$ of them.
   - (iii) The vertices of degree $1$ in $[x]_G$ are exactly $x$ and $p(m)$, and $x \ne p(m)$. The remaining vertices of $[x]_G$ have degree $2$.
6. (Degrees at most $2$) If every vertex of $[x]_G$ has degree at most $2$, and $p$ is the pendant path starting at $x$, of length $m$, then $\deg_G(p(m)) = 1$; hence (5) holds.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

나뭇가지 끝에서 줄기 쪽으로 거슬러 올라간다고 생각해 봅시다. 가지 끝 $x$는 이웃이 하나뿐이니 갈 길이 하나이고, 지나는 마디마다 이웃이 둘뿐이면 "온 길"과 "갈 길"이 하나씩이어서 역시 갈 길이 정해집니다. 가지가 갈라지는 마디(차수 $3$ 이상)나 막다른 끝(차수 $1$)에 닿을 때 멈추면, 그때까지 걸은 길이 매달린 경로입니다. 갈림길이 없으니 길은 하나뿐입니다((3)).

막다른 끝에 닿았다면, 지나온 꼭짓점들은 바깥으로 나가는 변이 하나도 없으므로 그것만으로 연결 성분 하나를 이룹니다((5)). 갈라지는 마디에 닿았다면, 그 마디를 잘라 낼 때 지나온 앞부분이 따로 떨어져 나옵니다((4)). 경로의 중간 마디를 잘라도 그 앞부분이 떨어져 나오는 것은 같은 까닭입니다.

이 비유에서 "갈 길이 하나"는 (2)의 (i), 곧 지나는 꼭짓점의 이웃이 바로 앞과 바로 뒤의 꼭짓점뿐이라는 것에 해당합니다. 출발점의 차수가 $1$이라는 가정은 (2)의 (i)의 $\Gamma_G(p(0)) = \{p(1)\}$을 주고, (1)의 증명에서는 길이 $1$인 경로가 있다는 것(출발점에 이웃이 있다)과, 차수가 $2$인 꼭짓점을 따라 돌다 출발점으로 되돌아오는 일을 막는 데 쓰입니다(반례 '출발점의 차수가 2일 때'). 나머지 진술의 증명은 이 가정을 (1)과 (2)를 거쳐 쓰고, (5)의 (iii)은 $\deg_G(x) = 1$을 직접 씁니다.

## 증명

:::idea
$x$에서 시작하고 안쪽 꼭짓점의 차수가 모두 $2$인 경로 가운데 가장 긴 것을 잡는다. 끝의 차수가 $2$라면 끝의 다른 이웃은 경로 위에 있을 수 없으므로(출발점은 차수가 $1$이고 안쪽 꼭짓점은 이웃 둘을 이미 경로 위에 두었다) 경로를 늘일 수 있어 어긋난다. 연결 성분에 관한 진술은 앞부분의 꼭짓점의 이웃이 모두 앞부분과 지운 꼭짓점 안에 있다는 것에서 나온다.
:::

:::hint
경로의 길이는 $|V| - 1$ 이하이므로 "안쪽 꼭짓점의 차수가 모두 $2$인, $x$에서 시작하는 경로"의 길이 전체의 집합은 위로 유계입니다. 길이 $1$인 것이 있다는 것부터 보이십시오.
:::

:::hint
끝 $p(m)$의 차수가 $2$이고 그 다른 이웃이 $y$라 합시다. $y = p(0)$이면 $p(m)$은 $x$의 이웃이고, $y = p(t)$($1 \le t \le m - 2$)이면 $p(m)$은 $p(t)$의 이웃입니다. 두 꼭짓점의 이웃 집합이 무엇이었는지 떠올려 보십시오.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "그래프의 (n)"은 [[graph|그래프]]의 (n)을 뜻한다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 모든 꼭짓점 $v$에서 $\deg_G(v) = |\Gamma_G(v)|$이다. 경로는 단사인 걸음이므로, 경로 $p$와 정수 $s$, $t$에서 $p(s) = p(t)$이면 $s = t$이다.

**(가) 안쪽의 차수가 $2$인 경로의 이웃.** $k \ge 1$이 정수이고 $q$가 $q(0) = x$인 $G$의 길이 $k$인 경로이며 $1 \le t \le k - 1$인 모든 정수 $t$에서 $\deg_G(q(t)) = 2$라 하자. 그러면 $\Gamma_G(q(0)) = \{q(1)\}$이고 $1 \le t \le k - 1$에서 $\Gamma_G(q(t)) = \{q(t - 1), q(t + 1)\}$임을 보이자. 걸음의 정의에 의해 $1 \le i \le k$에서 $\{q(i - 1), q(i)\} \in E$이므로 $q(1) \in \Gamma_G(q(0))$이다. $\{q(1)\}$은 원소를 $1$개 갖는 $\Gamma_G(x)$의 부분집합이고 $|\Gamma_G(x)| = \deg_G(x) = 1$이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\Gamma_G(q(0)) = \{q(1)\}$이다. $1 \le t \le k - 1$이면 $i = t$와 $i = t + 1$이 $1 \le i \le k$를 만족하므로 $q(t - 1)$과 $q(t + 1)$은 $q(t)$의 이웃이다. $t - 1 \ne t + 1$이고 $q$는 단사이므로 $q(t - 1) \ne q(t + 1)$이고, 그래프의 (1)의 (i)에 의해 $\{q(t - 1), q(t + 1)\}$은 원소를 $2$개 갖는다. 이 집합은 원소를 $|\Gamma_G(q(t))| = 2$개 갖는 $\Gamma_G(q(t))$의 부분집합이므로 유한집합의 부분집합의 2에 의해 둘은 같다.

**(2)의 증명.** (i)은 (가)를 $q = p$, $k = m$에 쓴 것이다. $i = m$에서 $\{p(m - 1), p(m)\} \in E$이므로 $p(m - 1) \in \Gamma_G(p(m))$이고, 따라서 정수 $d = \deg_G(p(m)) = |\Gamma_G(p(m))|$은 $1$ 이상이다(유한집합의 부분집합의 1). 매달린 경로의 조건 (ii)에 의해 $d \ne 2$이므로 (Z5)에 의해 $d < 2$이거나 $d > 2$이다. $d < 2$이면 (Z1)에 의해 $d + 1 \le 2$, 곧 $d \le 1$이고 $1 \le d$와 (L2)에 의해 $d = 1$이다. $d > 2$이면 (Z1)에 의해 $d \ge 3$이다.

**(1)의 증명.** $K$를 다음 조건을 만족하는 정수 $k$ 전체의 집합이라 하자: $k \ge 1$이고, $q(0) = x$인 $G$의 길이 $k$인 경로 $q$로서 $1 \le t \le k - 1$인 모든 정수 $t$에서 $\deg_G(q(t)) = 2$인 것이 있다.

$|\Gamma_G(x)| = 1$이므로 $\Gamma_G(x) = \{y\}$인 $y$가 있다. $\{x, y\} \in E$이므로 걸음의 (1)의 (iii)에 의해 $0$에서 $x$, $1$에서 $y$를 값으로 갖는 길이 $1$인 걸음이 있고, 그래프의 (2)의 (i)에 의해 $x \ne y$이므로 이 걸음은 단사, 곧 경로이다. $1 \le t \le 0$인 정수 $t$는 없으므로 차수에 관한 조건은 저절로 성립하고, $1 \in K$이다. 걸음의 (4)에 의해 $K$의 원소는 모두 $|V| - 1$ 이하이다. 따라서 $K$는 공집합이 아니고 위로 유계인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $m$이 있다. $m \in K$이므로 $K$의 조건을 만족하는 길이 $m$인 경로 $p$가 있다. 이 $p$가 매달린 경로의 조건 (ii)를 만족함을 보이면 된다.

$\deg_G(p(m)) = 2$라 하자. (가)에 의해 $\Gamma_G(p(0)) = \{p(1)\}$이고 $1 \le t \le m - 1$에서 $\Gamma_G(p(t)) = \{p(t - 1), p(t + 1)\}$이다. $i = m$에서 $p(m - 1) \in \Gamma_G(p(m))$이고 $\Gamma_G(p(m))$은 원소를 $2$개 가지므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\Gamma_G(p(m)) - \{p(m - 1)\}$은 원소를 $1$개 갖는다. 그 원소를 $y$라 하면 $y \in \Gamma_G(p(m))$, $y \ne p(m - 1)$이다. $0 \le t \le m$인 모든 정수 $t$에서 $y \ne p(t)$임을 보이자.

- $t = m$: 그래프의 (2)의 (i)에 의해 $y \ne p(m)$이다.
- $t = m - 1$: $y$를 그렇게 잡았다.
- $t = 0$이고 $m \ge 2$: $y = p(0) = x$라면 그래프의 (2)의 (ii)에 의해 $p(m) \in \Gamma_G(x) = \{p(1)\}$이므로 $p(m) = p(1)$, 곧 $m = 1$이 되어 $m \ge 2$에 어긋난다.
- $1 \le t \le m - 2$: $y = p(t)$라면 그래프의 (2)의 (ii)에 의해 $p(m) \in \Gamma_G(p(t)) = \{p(t - 1), p(t + 1)\}$이므로 $m = t - 1$이거나 $m = t + 1$이다. 그런데 $t - 1 < t + 1 \le m - 1 < m$((Z7), (L3), (Z6))이므로 둘 다 (L1)에 어긋난다.

(Z5)와 (Z1)에 의해 $0 \le t \le m$인 정수 $t$는 이 네 경우 가운데 하나에 든다($m = 1$이면 $t = 0$은 $t = m - 1$의 경우이다). 이제 $\{p(m), y\} \in E$이므로 걸음의 (1)의 (iii)과 (2)의 (ii)에 의해 $p$와 길이 $1$인 걸음 $p(m), y$를 이은 걸음 $q$가 있다. $q$는 길이 $m + 1$인 걸음이고 $0 \le i \le m$에서 $q(i) = p(i)$, $q(m + 1) = y$이다. $p$는 단사이고 $y$는 $p$의 값이 아니므로 $q$는 단사, 곧 경로이다. $q(0) = x$이고 $1 \le t \le m - 1$에서 $\deg_G(q(t)) = \deg_G(p(t)) = 2$, $\deg_G(q(m)) = \deg_G(p(m)) = 2$이므로 $m + 1 \in K$이다. 그런데 (L3)에 의해 $m < m + 1$이므로 이것은 $m$이 $K$의 최대 원소라는 것에 (L1)로 어긋난다. 따라서 $\deg_G(p(m)) \ne 2$이고, $p$는 $x$에서 시작하는 매달린 경로이다.

**(3)의 증명.** $p$와 $q$가 $x$에서 시작하는 매달린 경로이고 길이가 각각 $m$, $m'$이라 하자. $n$을 $m$과 $m'$ 가운데 크지 않은 것이라 하면 $n \ge 1$이다. $0 \le t \le n$인 모든 정수 $t$에서 $p(t) = q(t)$임을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이자. $p(0) = x = q(0)$이고, (2)의 (i)에 의해 $\{p(1)\} = \Gamma_G(x) = \{q(1)\}$이므로 $p(1) = q(1)$이다. $1 \le t \le n - 1$이고 $p(t - 1) = q(t - 1)$, $p(t) = q(t)$라 하자. $t \le m - 1$, $t \le m' - 1$이므로 (2)의 (i)에 의해
$$
\begin{aligned}
&\{p(t - 1), p(t + 1)\} \\
&\quad = \Gamma_G(p(t)) \\
&\quad = \{q(t - 1), q(t + 1)\}
\end{aligned}
$$
이다. $p(t + 1) \ne p(t - 1) = q(t - 1)$이므로 $p(t + 1) = q(t + 1)$이다. 따라서 $0 \le t \le n$에서 $p(t) = q(t)$이다.

$m < m'$이라 하자. 그러면 $n = m$이고 $1 \le m \le m' - 1$이므로 $q$에 대한 조건 (i)에 의해 $\deg_G(p(m)) = \deg_G(q(m)) = 2$인데, 이것은 $p$에 대한 조건 (ii)에 어긋난다. $m' < m$이라 해도 $p$와 $q$를 바꾸어 같은 모순이 나온다. (Z5)에 의해 $m = m'$이고, 두 함수는 정의역 $\{0, \dots, m\}$의 모든 점에서 값이 같으므로 $p = q$이다.

**(4)의 증명.** $S' = \{p(0), \dots, p(s - 1)\}$로 두자. $s \ge 1$이고 $p$는 단사이므로 $x = p(0) \ne p(s)$이고, $x \in V$이므로 $V \ne \{p(s)\}$이다. $G' = G - p(s) = G[V - \{p(s)\}]$라 하자. $0 \le t \le s - 1$이면 $p(t) \ne p(s)$이므로 $S' \subseteq V - \{p(s)\}$이다.

먼저 $0 \le t \le s - 1$에서 $\Gamma_G(p(t)) \subseteq \{p(0), \dots, p(s)\}$이다. $t = 0$이면 (2)의 (i)에 의해 $\Gamma_G(p(0)) = \{p(1)\}$이고 $1 \le s$이다. $t \ge 1$이면 $t \le s - 1 \le m - 1$이므로 (2)의 (i)에 의해 $\Gamma_G(p(t)) = \{p(t - 1), p(t + 1)\}$이고 $t + 1 \le s$이다. [[subgraph|부분그래프]]의 (4)의 (ii)에 의해 $\Gamma_{G'}(p(t)) = \Gamma_G(p(t)) \cap (V - \{p(s)\})$이므로 $\Gamma_{G'}(p(t)) \subseteq S'$이다. $S'$은 $x$를 포함하므로 공집합이 아니고, 성분의 (4)의 (i)에 의해 $[x]_{G'} \subseteq S'$이다.

거꾸로 $0 \le t \le s - 1$이면 걸음의 (2)의 (iii)에 의해 $p$의 $0$부터 $t$까지의 부분은 $G$에서 $x$에서 $p(t)$로 가는 걸음이고, 지나는 꼭짓점이 모두 $S' \subseteq V - \{p(s)\}$에 있으므로 걸음의 (5)의 (i)에 의해 $G'$의 걸음이다. 따라서 $p(t)$는 $G'$에서 $x$와 이어져 있고 $p(t) \in [x]_{G'}$이다. 그러므로 $[x]_{G'} = S'$이고, $[x]_{G'}$은 $G'$의 연결 성분이다.

**(5)의 증명.** $S = \{p(0), \dots, p(m)\}$으로 두자. (2)의 (ii)에 의해 $p(m - 1) \in \Gamma_G(p(m))$이고 $|\Gamma_G(p(m))| = 1$이므로, 유한집합의 부분집합의 2에 의해 $\Gamma_G(p(m)) = \{p(m - 1)\}$이다. (2)의 (i)과 함께 $S$의 모든 꼭짓점의 이웃은 $S$에 있다. $S$는 공집합이 아니므로 성분의 (4)의 (i)에 의해 $[x]_G \subseteq S$이다. 거꾸로 $0 \le t \le m$이면 걸음의 (2)의 (iii)에 의해 $p$의 $0$부터 $t$까지의 부분이 $x$에서 $p(t)$로 가는 걸음이므로 $p(t) \in [x]_G$이다. 따라서 $[x]_G = S$이고, 걸음의 (4)에 의해 $S$는 원소를 $m + 1$개 갖는다. 이것이 (i)이다.

(ii): $1 \le t \le m$이면 $\{p(t - 1), p(t)\}$는 $G$의 변이고 $S$에 포함된다. 거꾸로 $e \in E$이고 $e \subseteq S$라 하자. 그래프의 (1)의 (ii)에 의해 $e = \{p(a), p(b)\}$이고 $p(a) \ne p(b)$인 $0 \le a, b \le m$이 있고, $a \ne b$이므로 (Z5)에 의해 필요하면 $a$와 $b$를 바꾸어 $a < b$라 해도 된다. $p(b) \in \Gamma_G(p(a))$이다. $a = 0$이면 $\Gamma_G(p(0)) = \{p(1)\}$이므로 $b = 1$이다. $1 \le a$이면 $a < b \le m$이므로 $a \le m - 1$이고, $p(b) \in \{p(a - 1), p(a + 1)\}$에서 $b = a - 1$은 $a < b$에 (L1)로 어긋나므로 $b = a + 1$이다. 어느 쪽이든 $t = b$로 두면 $e = \{p(t - 1), p(t)\}$이다. 걸음의 (4)에 의해 이런 변은 $m$개이다.

(iii): $[x]_G$의 꼭짓점은 $0 \le t \le m$인 $p(t)$이다. $\deg_G(p(0)) = \deg_G(x) = 1$, $\deg_G(p(m)) = 1$이고, 매달린 경로의 조건 (i)에 의해 $1 \le t \le m - 1$에서 $\deg_G(p(t)) = 2 \ne 1$이다. $m \ge 1$이고 $p$는 단사이므로 $x = p(0) \ne p(m)$이다.

**(6)의 증명.** (1)과 (3)에 의해 $x$에서 시작하는 매달린 경로 $p$가 하나 있다. 그 길이를 $m$이라 하자. 걸음의 (2)의 (iii)에 의해 $p$의 $0$부터 $m$까지의 부분, 곧 $p$ 자신이 $x$에서 $p(m)$으로 가는 걸음이므로 $p(m) \in [x]_G$이고 가정에 의해 $\deg_G(p(m)) \le 2$이다. (2)의 (ii)에 의해 $\deg_G(p(m)) = 1$이거나 $\deg_G(p(m)) \ge 3$인데, $3 \le \deg_G(p(m)) \le 2$는 (Z6)에 의해 $3 \le 2$가 되어 성립하지 않는다. 따라서 $\deg_G(p(m)) = 1$이다.
:::

## 예시와 반례

:::example[가지가 갈라지는 그래프]
$V = \{1, 2, 3, 4, 5, 6\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$, $\{5, 6\}$인 그래프 $G$를 봅시다. 차수는 꼭짓점 $1, \dots, 6$에서 차례로 $1, 2, 3, 1, 2, 1$입니다.

- $x = 1$: $1$의 이웃은 $2$뿐이고 $2$의 차수는 $2$이므로 $3$으로 갑니다. $3$의 차수는 $3$이므로 멈추고, 매달린 경로는 $1, 2, 3$($m = 2$)입니다. (4)에서 $s = 2$이면 $G - 3$의 꼭짓점은 $1, 2, 4, 5, 6$, 변은 $\{1, 2\}$, $\{5, 6\}$이고 $[1]_{G - 3} = \{1, 2\}$입니다. $s = 1$이면 $G - 2$에서 $[1]_{G - 2} = \{1\}$입니다.
- $x = 6$: 매달린 경로는 $6, 5, 3$입니다.
- $x = 4$: $4$의 이웃 $3$의 차수가 $3$이므로 매달린 경로는 $4, 3$($m = 1$)이고 조건 (i)은 저절로 성립합니다.
:::

:::example[경로 모양의 연결 성분]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프 $G$에서 $x = 1$이면 매달린 경로는 $1, 2, 3, 4$이고 끝 $4$의 차수가 $1$입니다. (5)에 의해 $[1]_G = \{1, 2, 3, 4\}$이고, 이 성분에 포함되는 변은 경로의 세 변뿐이며, 차수가 $1$인 꼭짓점은 $1$과 $4$입니다. 고립된 꼭짓점 $5$는 다른 연결 성분입니다. $x = 4$에서 시작하면 매달린 경로는 거꾸로 간 $4, 3, 2, 1$입니다.
:::

:::counterexample[출발점의 차수가 2일 때]
완전그래프 $K_3$에서 $x = 1$의 차수는 $2$입니다. $1$에서 시작하고 안쪽 꼭짓점의 차수가 $2$인 경로는 $1, 2$, $1, 3$, $1, 2, 3$, $1, 3, 2$이고, 그 끝의 차수는 모두 $2$입니다. 가장 긴 $1, 2, 3$에서 끝 $3$의 다른 이웃은 출발점 $1$이어서 경로를 늘일 수 없습니다. (1)의 증명에서 $y = p(0)$인 경우를 막은 것이 출발점의 차수 $1$이었고, 그 가정이 없으면 끝의 차수가 $2$가 아닌 경로가 없을 수 있습니다.
:::

:::counterexample[차수가 2인 꼭짓점에서 멈춘 경로]
앞의 예 '경로 모양의 연결 성분'의 그래프에서 경로 $1, 2$는 조건 (i)은 만족하지만 끝 $2$의 차수가 $2$여서 조건 (ii)를 만족하지 않습니다. 이 경로의 꼭짓점 $\{1, 2\}$는 $[1]_G = \{1, 2, 3, 4\}$가 아니므로, (5)의 결론은 조건 (ii)를 뺀 경로에서는 깨질 수 있습니다.
:::

## 확인 질문

:::check[완전 이분 그래프 $K_{1,3}$에서 꼭짓점 $2$에서 시작하는 매달린 경로는 무엇이고, (4)는 무엇을 말하는가?]
$K_{1,3}$의 꼭짓점은 $1, 2, 3, 4$이고 변은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$입니다. $2$의 이웃은 $1$뿐이고 $1$의 차수는 $3$이므로 매달린 경로는 $2, 1$($m = 1$)입니다. (4)에서 $s = 1$이면 $[2]_{K_{1,3} - 1} = \{2\}$, 곧 꼭짓점 $1$을 지운 그래프(변이 없는 그래프)에서 $\{2\}$가 연결 성분이라는 것입니다.
:::

:::check[변이 하나뿐인 그래프에서 매달린 경로와 (5)의 결론은?]
꼭짓점 집합이 $\{1, 2\}$이고 변이 $\{1, 2\}$뿐인 그래프 $G$에서 $x = 1$이면 매달린 경로는 $1, 2$이고 끝 $2$의 차수는 $1$입니다. (5)에 의해 $[1]_G = \{1, 2\}$, 그 안의 변은 $\{1, 2\}$ 하나이고, 차수가 $1$인 꼭짓점은 $1$과 $2$입니다. 안쪽 꼭짓점이 없으므로 "나머지 꼭짓점"은 없습니다.
:::
