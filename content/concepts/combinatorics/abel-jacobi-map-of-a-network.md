---
title: 회로망의 아벨–야코비 사상
title_en: The Abel–Jacobi Map of a Network
aliases: [회로망의 아벨-야코비 사상, 그래프의 아벨–야코비 사상, Abel-Jacobi map for graphs]
kind: theorem
field: combinatorics
msc: ["05C57", "05C40"]
level: undergrad
summary: 칩 k개를 빚 없이 놓은 배치에 기준점의 칩 k개를 뺀 것의 야코비 군에서의 동치류를 대응시킨다. 이 함수가 단사인 것은 점들을 둘로 나누는 변이 언제나 k + 1개 이상일 때이고, 전사인 것은 k가 종수 이상일 때이다. 겹친 변이 없으면 단사인 조건은 그래프의 변 연결도로 적힌다.
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, sum-over-a-finite-set, graph, subgraph, components-of-a-graph, edge-connectivity, weighted-network, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, rank-of-a-chip-configuration, configurations-from-vertex-orders, riemann-roch-for-networks]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.4절, Theorem 1.7, 1.8 (p.5–6), 4절 Lemma 4.1, 4.1절 (p.17), 4.3절 (p.18), 4.4절 Lemma 4.6 (p.19–20)"
    checked: original
    note: "(1)은 Lemma 4.1, (3)은 Theorem 1.7, (4)는 Theorem 1.8 이다. 출처의 그래프는 겹친 변을 허락하므로 Theorem 1.8 은 (2)와 같은 내용이고, 여기서는 이 사이트의 변 연결도가 겹친 변이 없는 그래프의 것이라 (2)와 (4)로 나누었다. 출처는 단사라는 쪽을 줄인 배치로 증명한다. 여기서는 발사한 횟수가 가장 큰 점들의 칩을 세어 바로 보였다. 출처는 (3)을 리만–로흐 정리에서 이끌어 내며, 여기서도 그렇다. Lemma 4.6 은 사이클에 들지 않는 변으로 이어진 두 점의 칩이 동치라는 것으로, 예시 '단사도 전사도 아닌 경우'에서 다리의 양 끝을 견주는 것과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, $c(x, A)$, $\chi_q$, $\deg$, $\xi \ge 0$은 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, 동치 $\sim$과 야코비 군 $\operatorname{Jac}(V, c)$, 잉여류 $[\xi]$는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], 회로망의 종수는 [[configurations-from-vertex-orders|점의 순서가 주는 칩 배치]], 변 연결도는 [[edge-connectivity|변 연결도]], 그래프 $G_c$는 [[weighted-network|회로망과 전도도]]의 (5)의 것이다. $(V, c)$는 정수 회로망이고 $g$는 그 종수, $q \in V$, $k$는 $0$ 이상인 정수라 하자.

**아벨–야코비 사상.** $\eta \ge 0$이고 $\deg \eta = k$인 칩 배치 $\eta$ 전체의 집합을 $\operatorname{Chip}^k_+(V)$로 쓰고, 함수
$$
\begin{gathered}
S_k : \operatorname{Chip}^k_+(V) \to \operatorname{Jac}(V, c), \\
S_k(\eta) = [\eta - k\chi_q]
\end{gathered}
$$
를 $q$를 기준점으로 하는 **아벨–야코비 사상**(Abel–Jacobi map)이라 한다.

$A$가 $V$의 부분집합일 때 $A$와 $V - A$를 잇는 변의 수를
$$
c(A, V - A) = \sum_{x \in A} c(x, V - A)
$$
로 쓴다.

다음이 성립한다.

1. (같은 값을 갖는 배치) $\eta, \eta' \in \operatorname{Chip}^k_+(V)$에서 $S_k(\eta) = S_k(\eta')$인 것은 정확히 $\eta \sim \eta'$일 때이다. 따라서 $S_k$가 단사인지는 기준점 $q$에 따라 달라지지 않는다. $S_k$가 전사인지도 그렇다.
2. (단사인 조건) $S_k$가 단사인 것은 정확히 $\emptyset \ne A \ne V$인 모든 $A \subseteq V$에서 $c(A, V - A) \ge k + 1$일 때이다.
3. (전사인 조건) $S_k$가 전사인 것은 정확히 $k \ge g$일 때이다.
4. (겹친 변이 없을 때) 모든 $x, y \in V$에서 $c(x, y) \le 1$이면, $S_k$가 단사인 것은 정확히 그래프 $G_c$가 $(k + 1)$-변-연결일 때이다.
:::

:::english
Integral networks $(V, c)$, the numbers $c(x, A)$, $\chi_q$, $\deg$, $\xi \ge 0$, the equivalence $\sim$, the Jacobian group $\operatorname{Jac}(V, c)$, the cosets $[\xi]$, the genus of a network, edge connectivity and the graph $G_c$ are as in the earlier items. Let $(V, c)$ be an integral network of genus $g$, let $q \in V$, and let $k \ge 0$ be an integer.

**The Abel–Jacobi map.** Let $\operatorname{Chip}^k_+(V)$ be the set of all configurations $\eta \ge 0$ with $\deg \eta = k$. The function $S_k : \operatorname{Chip}^k_+(V) \to \operatorname{Jac}(V, c)$ with $S_k(\eta) = [\eta - k\chi_q]$ is called the **Abel–Jacobi map** with base point $q$.

For a subset $A$ of $V$ write $c(A, V - A) = \sum_{x \in A} c(x, V - A)$ for the number of edges joining $A$ and $V - A$.

The following hold.

1. (Configurations with the same value) For $\eta, \eta' \in \operatorname{Chip}^k_+(V)$ we have $S_k(\eta) = S_k(\eta')$ if and only if $\eta \sim \eta'$. Hence whether $S_k$ is injective does not depend on the base point $q$. The same is true of surjectivity.
2. (When it is injective) $S_k$ is injective if and only if $c(A, V - A) \ge k + 1$ for every $A \subseteq V$ with $\emptyset \ne A \ne V$.
3. (When it is surjective) $S_k$ is surjective if and only if $k \ge g$.
4. (Without multiple edges) If $c(x, y) \le 1$ for all $x, y \in V$, then $S_k$ is injective if and only if the graph $G_c$ is $(k + 1)$-edge-connected.
:::

## 직관

칩 $k$개를 놓는 방법은 유한 가지이고 야코비 군도 유한군입니다. $S_k$는 놓는 방법마다 동치류를 읽습니다. $k$가 작으면 놓는 방법이 적어 서로 다른 방법이 다른 동치류를 줄 만하고, $k$가 크면 놓는 방법이 많아 모든 동치류를 얻을 만합니다. 이 정리는 그 경계가 어디인지 정확히 말합니다.

단사가 깨지는 것은 빚 없는 배치에서 다른 빚 없는 배치로 옮겨 갈 수 있을 때입니다. 마을 둘을 잇는 다리가 몇 개 있다고 합시다. 한쪽 마을 사람들이 함께 발사하면 다리마다 칩 하나가 건너갑니다. 다리가 $k$개 이하이면 다리 앞에 칩을 놓아둔 배치에서 이 일을 빚 없이 할 수 있습니다. 어디를 갈라도 다리가 $k + 1$개 이상이면 칩 $k$개로는 할 수 없습니다.

전사인지는 칩 $k$개인 배치의 빚을 언제나 없앨 수 있는지와 같습니다. 그 경계가 종수라는 것이 앞의 리만–로흐 정리에서 나옵니다.

## 증명

:::idea
단사는 $f$가 최댓값을 갖는 점들이 잃는 칩의 수를 세고, 전사는 칩이 $k$개인 배치의 빚을 모두 없앨 수 있는지로 바꾼다.
:::

:::hint
$\eta' = \eta - \mathrm{L}_c f$이고 둘 다 빚이 없으면, $f$가 최댓값을 갖는 점들의 집합 $A$는 $\eta$의 칩을 적어도 $c(A, V - A)$개 가지고 있습니다.
:::

:::proof
칩 배치와 칩 발사의 (n)을 "발사의 (n)", 칩 배치의 동치와 야코비 군의 (n)을 "동치의 (n)"으로 쓴다.

**(1)의 증명.** 두 배치의 칩의 수가 $k$로 같으므로 동치의 (3)에 의해 $S_k(\eta) = S_k(\eta')$인 것은 정확히 $\eta \sim \eta'$일 때이고, 이 조건에는 $q$가 나오지 않는다. 같은 (3)에 의해 $\operatorname{Jac}(V, c)$의 원소는 칩의 수가 $k$인 배치의 동치류와 $[\xi - k\chi_q]$로 하나씩 짝지어지므로, $S_k$가 전사인 것은 정확히 칩의 수가 $k$인 모든 배치의 빚을 없앨 수 있을 때이다. 이 조건에도 $q$가 나오지 않는다.

**(2)의 증명.** $c(A, V - A) \le k$이고 $\emptyset \ne A \ne V$인 $A$가 있다고 하자. $x \in A$에서 $\eta(x) = c(x, V - A)$, $x \notin A$에서 $\eta(x) = 0$으로 둔 배치에, 한 점에 칩 $k - c(A, V - A)$개를 더 놓은 배치를 $\eta$라 하자. $\eta \in \operatorname{Chip}^k_+(V)$이다. $\eta' = \eta - \mathrm{L}_c \chi_A$는 발사의 (1)에 의해 빚이 없고 칩의 수가 $k$이다. $\chi_A$는 상수함수가 아니므로 발사의 (3)의 (ii)에 의해 $\eta' \ne \eta$이고, $\eta \sim \eta'$이므로 (1)에 의해 $S_k$는 단사가 아니다.

거꾸로 $S_k$가 단사가 아니라 하자. (1)에 의해 $\eta \ne \eta'$이고 $\eta' = \eta - \mathrm{L}_c f$인 $\eta, \eta' \in \operatorname{Chip}^k_+(V)$와 $f : V \to \mathbb{Z}$가 있다. $\mathrm{L}_c f \ne 0$이므로 $f$는 상수함수가 아니다. $f$가 최댓값을 갖는 점 전체의 집합을 $A$라 하면 $\emptyset \ne A \ne V$이다. $x \in A$이면 발사의 (3)의 (i)에 의해 $0 \le \eta'(x) \le \eta(x) - c(x, V - A)$이다. $A$ 위에서 더하고 $\eta \ge 0$을 쓰면
$$
c(A, V - A) \le \sum_{x \in A} \eta(x) \le \deg \eta = k
$$
이다.

**(3)의 증명.** (1)의 증명에서 본 대로, $S_k$가 전사인 것은 정확히 칩의 수가 $k$인 모든 배치의 빚을 없앨 수 있을 때이다. $k \ge g$이고 $\deg \xi = k$이면 [[riemann-roch-for-networks|회로망의 리만–로흐 정리]]의 (2)에 의해 $\operatorname{rk} \xi \ge k - g \ge 0$이므로 $\xi$의 빚을 없앨 수 있다. $k \le g - 1$이라 하자. 순서 $o$를 하나 잡고 $\xi = \nu_o - (g - 1 - k)\chi_q$라 하면 점의 순서가 주는 칩 배치의 (1)에 의해 $\deg \xi = k$이다. $\xi$의 빚을 없앨 수 있으면 $(g - 1 - k)\chi_q \ge 0$을 더한 $\nu_o$의 빚도 없앨 수 있어 같은 항목의 (2)에 모순이다. 따라서 $S_k$는 전사가 아니다.

**(4)의 증명.** 전도도가 $0$이거나 $1$이므로 $c(A, V - A)$는 $A$의 점과 $V - A$의 점을 잇는 $G_c$의 변 전체의 집합 $E(A)$의 원소의 개수이다. $|V| \ge 2$이고 $k + 1 \ge 1$이므로 변 연결도의 (2)에 의해, $G_c$가 $(k + 1)$-변-연결인 것은 정확히 모든 변 절단 집합의 원소가 $k + 1$개 이상일 때이다. $\emptyset \ne A \ne V$이면 $E(A)$를 지운 그래프에는 $A$의 점과 $V - A$의 점을 잇는 변이 없으므로 연결 그래프가 아니고, $E(A)$는 변 절단 집합이다. 거꾸로 $F$가 변 절단 집합이면 $F$를 지운 그래프는 연결 그래프가 아니므로 그 연결 성분 $A$ 가운데 $\emptyset \ne A \ne V$인 것이 있다. 지운 그래프에는 $A$와 $V - A$를 잇는 변이 없으므로 $E(A) \subseteq F$이고 $|E(A)| \le |F|$이다. 따라서 모든 변 절단 집합의 원소가 $k + 1$개 이상인 것은 정확히 $\emptyset \ne A \ne V$인 모든 $A$에서 $c(A, V - A) \ge k + 1$일 때이고, (2)로 끝난다.
:::

## 예시와 반례

:::example[사이클에서 칩 하나]
점이 $r \ge 3$개이고 전도도가 $1$인 사이클에서는 $g = 1$이고, 점들을 둘로 나누면 잇는 변이 언제나 $2$개 이상입니다. 따라서 $S_1$은 단사이고 전사입니다. 곧 $q$를 정하면 $x$에 $[\chi_x - \chi_q]$를 대응시키는 것이 점 $r$개와 야코비 군의 원소 $r$개를 하나씩 짝짓습니다. $S_2$는 전사이지만 단사가 아닙니다. 점 하나만 떼어 내면 잇는 변이 $2$개이기 때문입니다.
:::

:::example[단사도 전사도 아닌 경우]
전도도가 $1$인 삼각형 두 개를 변 하나로 이은 여섯 점의 회로망에서 $\mathrm{e}_c = 7$, $g = 2$입니다. 두 삼각형을 나누는 변이 하나이므로 $S_1$은 단사가 아닙니다. 실제로 다리의 양 끝에 놓인 칩 하나는 서로 옮겨 갑니다. $1 < g$이므로 전사도 아닙니다.
:::

:::counterexample[겹친 변을 잊은 (4)]
두 점을 변 $3$개로 이으면 $c(\{1\}, \{2\}) = 3$이므로 $S_1$과 $S_2$는 단사입니다. 그러나 $G_c$는 변이 하나인 그래프여서 $2$-변-연결이 아닙니다. (4)에서는 $c(x, y) \le 1$이라는 조건이 필요합니다.
:::

## 확인 질문

:::check[나무이고 전도도가 모두 1이면 S_1 은 어떤 함수인가?]
야코비 군의 원소가 하나이고 $g = 0$이므로 $S_1$은 전사입니다. 점이 둘 이상이므로 단사는 아닙니다. 변 하나를 지우면 점들이 둘로 나뉘고 그 사이의 변이 하나뿐이라는 것으로도 알 수 있습니다.
:::

:::check[S_k 가 전단사이면 배치의 수와 생성나무의 무게의 합은 어떤 관계인가?]
칩 $k$개를 빚 없이 놓는 방법의 수가 야코비 군의 위수, 곧 생성나무의 무게의 합과 같습니다. 두 점을 변 $m$개로 이은 회로망에서 $k = m - 1 = g$이면 놓는 방법이 $m$가지이고 위수도 $m$입니다.
:::
