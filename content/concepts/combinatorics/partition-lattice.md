---
title: 분할의 순서격자
title_en: The Partition Lattice
aliases: [분할의 순서격자, 분할 격자, partition lattice]
kind: theorem
field: combinatorics
msc: ["06C10", "05A18", "05B35", "06A07"]
level: undergrad
summary: 1부터 n까지의 정수의 집합의 분할 전체에 더 잘게 나눈 것이 작다는 순서를 주면 완전그래프의 그래프 매트로이드의 플랫의 순서격자와 순서동형이다. 따라서 기하 순서격자이고, 최소 원소에서 최대 원소까지의 뫼비우스 함수의 값은 완전그래프의 채색다항식에서 나와 부호를 빼면 n - 1 의 계승이다.
requires: [partition, partial-order, covering-relation-and-hasse-diagram, order-preserving-map, geometric-lattice, lattice-of-flats, mobius-function-of-a-poset, graph, components-of-a-graph, graphic-matroid, factorial-from-zero, prime-power-divisors, finite-set, prime-number, well-ordering-principle, geometric-lattices-and-simple-matroids, characteristic-polynomial-of-a-matroid, chromatic-polynomial, chromatic-polynomial-examples, order-lattice-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Example 4.2.6 p.66; 4.2 Example 4.2.1 p.64; 4.5.1 Theorem 4.5.1 의 5, p.71; 4.5 p.75–76 (Partition lattice); 6.4 의 3 (Braid arrangement), p.102"
    checked: original
    note: "Theorem 4.5.1 의 5 가 (3)의 값이다. Example 4.2.6 은 원소가 셋인 집합의 분할의 순서격자가 기하 순서격자라는 것으로 (1)에서 n = 3 인 경우이다. 그 자리에는 증명이 없다. p.75 는 낱말을 같은 글자의 자리로 나누어 세고 뫼비우스 반전으로 q(q − 1)⋯(q − n + 1) 을 분할의 합으로 쓴 뒤 일차항의 계수를 견주어 (3)을 얻는다. 완전그래프의 채색다항식에서 계수를 읽는 (3)의 증명과 같은 계산이고, p.102 에도 이 다항식이 있다. p.76 은 바이스너의 정리의 쌍대로 다시 구한다. 두 분할의 하한이 조각의 교집합들이라는 Example 4.2.1 의 말은 확인 질문 '두 분할 $\\pi$와 $\\sigma$의 하한은 무엇인가?'와 겹친다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "14 p.23 의 연습문제; 16 의 끝, p.27; 18 The Partition Lattice, p.29"
    checked: original
    note: "분할의 순서격자의 원자를 완전그래프의 변과 같게 보고 (3)의 값을 얻는다. 이 출처는 16 절에서 모듈러 원소로 점화식을 세워, 18 절에서 끊긴 회로가 없는 숲을 세어 두 번 증명하고, 여기서는 완전그래프의 채색다항식을 쓴다. p.23 의 연습문제는 분할의 순서격자가 기하 순서격자임을 보이라는 것이다((1))."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
분할은 [[partition|분할]]의 것이고, 이 항목에서는 분할의 원소를 그 분할의 **조각**(block)이라 한다. 부분순서와 $\lessdot$는 [[partial-order]]와 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 기하 순서격자와 랭크 $\rho_L$은 [[geometric-lattice|기하 순서격자]], 플랫의 순서격자 $\mathscr{L}(M)$은 [[lattice-of-flats|플랫의 순서격자]], $\mu_L$은 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. $K_n$은 [[graph|그래프]], 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]]의 것이고, $0$ 이상인 정수의 계승은 [[factorial-from-zero|0부터의 계승]], 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $n$은 자연수이고 $V = \{1, \dots, n\}$이며 $E$는 $K_n$의 변 전체의 집합이다.

**분할의 순서격자.** $V$의 분할 전체의 집합을 $\Pi_n$으로 쓴다. $\pi, \sigma \in \Pi_n$에 대하여 $\pi$의 모든 조각이 $\sigma$의 어떤 조각의 부분집합일 때 $\pi \preceq \sigma$로 쓴다. 아래 (1)에 의해 $\preceq$는 부분순서이고 $\Pi_n$은 순서격자이다. 이것을 **분할의 순서격자**(partition lattice)라 한다. 논리학의 $\Pi_n$과는 다른 것이다.

다음이 성립한다.

1. (완전그래프의 플랫) $F$에 $\mathcal{C}_{(V, F)}$를 대응시키는 함수는 $\mathscr{L}(M(K_n))$에서 $\Pi_n$으로의 전단사이고, 두 플랫 $F$, $F'$에 대하여 $F \subseteq F'$인 것은 정확히 $\mathcal{C}_{(V, F)} \preceq \mathcal{C}_{(V, F')}$일 때이다. 따라서 $\Pi_n$은 $\mathscr{L}(M(K_n))$과 순서동형인 기하 순서격자이다. 최소 원소는 조각이 모두 원소를 하나씩 갖는 분할이고 최대 원소는 $\{V\}$이며, $\rho_{\Pi_n}(\pi) = n - |\pi|$이다.
2. (바로 위의 분할) $\pi \lessdot \sigma$인 것은 정확히 $\pi$의 서로 다른 두 조각 $B$, $C$가 있어 $\sigma = (\pi - \{B, C\}) \cup \{B \cup C\}$일 때이다.
3. (뫼비우스 함수) $\Pi_n$의 최소 원소를 $\pi_0$이라 하면
   $$
   \mu_{\Pi_n}(\pi_0, \{V\}) = (-1)^{n-1} (n - 1)!
   $$
   이다.

$\pi_0$은 이 항목 안에서 쓰는 이름이다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Partitions are as in their entry, and in this entry an element of a partition is called a **block** of the partition. Partial orders and $\lessdot$ are as in the entries on partial orders and on the covering relation, order isomorphisms as in the entry on order-preserving maps, geometric lattices and the rank $\rho_L$ as in the entry on geometric lattices, the lattice of flats $\mathscr{L}(M)$ as in its entry, and $\mu_L$ as in the entry on the Möbius function of a partially ordered set. $K_n$ is as in the entry on graphs, the set $\mathcal{C}_G$ of all connected components as in the entry on connected graphs and components, the graphic matroid $M(G)$ as in its entry, factorials of integers that are at least $0$ as in the entry on the factorial from zero, and the integer powers $(-1)^k$ as in the entry on divisors of prime powers. Write $|A|$ for the number of elements of a finite set $A$. Below, $n$ is a natural number, $V = \{1, \dots, n\}$, and $E$ is the set of all edges of $K_n$.

**The partition lattice.** Write $\Pi_n$ for the set of all partitions of $V$. For $\pi, \sigma \in \Pi_n$, write $\pi \preceq \sigma$ if every block of $\pi$ is a subset of some block of $\sigma$. By (1) below, $\preceq$ is a partial order and $\Pi_n$ is a lattice. It is called the **partition lattice**. It is different from the $\Pi_n$ of logic.

The following hold.

1. (Flats of the complete graph) The function sending $F$ to $\mathcal{C}_{(V, F)}$ is a bijection from $\mathscr{L}(M(K_n))$ to $\Pi_n$, and for two flats $F$ and $F'$, $F \subseteq F'$ if and only if $\mathcal{C}_{(V, F)} \preceq \mathcal{C}_{(V, F')}$. Hence $\Pi_n$ is a geometric lattice order-isomorphic to $\mathscr{L}(M(K_n))$. Its least element is the partition all of whose blocks have one element, its greatest element is $\{V\}$, and $\rho_{\Pi_n}(\pi) = n - |\pi|$.
2. (The partitions just above) $\pi \lessdot \sigma$ if and only if there are two different blocks $B$ and $C$ of $\pi$ such that $\sigma = (\pi - \{B, C\}) \cup \{B \cup C\}$.
3. (The Möbius function) If $\pi_0$ is the least element of $\Pi_n$, then
   $$
   \mu_{\Pi_n}(\pi_0, \{V\}) = (-1)^{n-1} (n - 1)!.
   $$

The name $\pi_0$ is used only in this entry. For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

사람 $n$명을 모둠으로 나누는 방법을 모두 모읍니다. 아무도 묶이지 않은 상태가 맨 아래이고, 모두 한 모둠인 상태가 맨 위입니다. 한 칸 올라가는 것은 모둠 둘을 하나로 합치는 것입니다.

이 그림을 그래프로 볼 수 있습니다. 같은 모둠의 두 사람을 모두 선으로 이으면 완전그래프의 변의 집합이 하나 나옵니다. 이렇게 나온 변의 집합은 "이미 이어진 두 사람 사이에는 반드시 변이 있는" 집합이고, 그것이 바로 그래프 매트로이드의 플랫입니다. 그래서 분할의 순서는 매트로이드의 이야기이고, 앞에서 증명한 것이 모두 적용됩니다.

뫼비우스 함수의 값을 정의대로 구하려면 모든 분할에 대해 더해야 합니다. 그런데 그 값은 특성다항식의 상수항이고, 특성다항식은 완전그래프의 색칠의 개수에서 이미 알고 있습니다. 분할에 관한 물음의 답을 색칠을 세어 얻는 것이 이 정리의 재미있는 점입니다.

## 증명

:::idea
분할 $\pi$에 "한 조각에 든 두 점을 잇는 변 전체"를 대응시키면 역함수가 된다. (3)은 $\operatorname{Chr}_{K_n} = X \operatorname{Ch}_{M(K_n)}$의 양쪽에서 $X$를 하나 떼고 상수항을 읽는다.
:::

:::hint
변의 집합 $F$가 플랫이라는 것을 $(V, F)$에서 이어져 있는 두 꼭짓점의 말로 바꾸어 보십시오.
:::

:::hint
$\mathscr{L}(M(K_n))$의 최대 원소에서의 뫼비우스 함수의 값은 $\operatorname{Ch}_{M(K_n)}$의 어느 계수입니까?
:::

:::proof
**(1)의 증명.** $\pi \in \Pi_n$에 대하여
$$
\begin{aligned}
E(\pi) = \{e \in E : {}&e \subseteq B\text{인 조각} \\
&B \in \pi\text{가 있다}\}
\end{aligned}
$$
라 하자. $(V, E(\pi))$의 변의 두 끝은 $\pi$의 한 조각에 들어 있으므로 걸음은 한 조각을 벗어나지 않고, 한 조각의 서로 다른 두 원소는 변으로 이어진다. 따라서 $\mathcal{C}_{(V, E(\pi))} = \pi$이다. $e \in E$가 $(V, E(\pi))$의 어떤 연결 성분의 부분집합이면 $e \in E(\pi)$이므로 그래프 매트로이드의 (3)에 의해 $E(\pi)$는 $M(K_n)$의 플랫이다. 거꾸로 $F$가 플랫이라 하자. $F$의 변의 두 끝은 $(V, F)$의 한 연결 성분에 속하고, 한 연결 성분에 두 끝이 속하는 $E$의 원소는 그래프 매트로이드의 (3)에 의해 $F$에 속한다. 그러므로 $E(\mathcal{C}_{(V, F)}) = F$이다. $F$에 $\mathcal{C}_{(V, F)}$를 대응시키는 함수와 $\pi$에 $E(\pi)$를 대응시키는 함수는 서로 역함수이다.

$F$, $F'$이 플랫이고 $F \subseteq F'$이면 $(V, F)$에서 이어져 있는 두 꼭짓점은 $(V, F')$에서도 이어져 있으므로 $\mathcal{C}_{(V, F)} \preceq \mathcal{C}_{(V, F')}$이다. 거꾸로 $\pi \preceq \sigma$이면 $E(\pi) \subseteq E(\sigma)$이다. 플랫 사이의 $\subseteq$가 부분순서이므로 전단사로 옮긴 $\preceq$도 $\Pi_n$의 부분순서이고, 위의 함수는 순서동형사상이다. [[geometric-lattices-and-simple-matroids|기하 순서격자와 단순 매트로이드]]의 (1)에 의해 $\mathscr{L}(M(K_n))$은 기하 순서격자이므로 $\Pi_n$도 그렇다.

모든 조각이 원소를 하나씩 갖는 분할은 모든 분할 이하이고, 모든 분할은 $\{V\}$ 이하이다. 순서동형사상은 $\lessdot$를 지키므로(바로 위에서 덮는 관계의 (5)의 (i)) $\rho$의 값을 지킨다. $\pi$에 대응하는 플랫의 랭크는 그래프 매트로이드의 (1)에 의해 $n - |\pi|$이다.

**(2)의 증명.** $\pi \preceq \sigma$라 하자. $\pi$의 조각마다 그것을 품는 $\sigma$의 조각이 하나뿐이고, $\sigma$의 조각은 그것에 들어 있는 $\pi$의 조각들의 합집합이다. 따라서 $\pi$의 조각을 그것을 품는 $\sigma$의 조각으로 보내는 함수 $p : \pi \to \sigma$는 전사이다. (1)과 플랫의 순서격자의 (2)의 (ii)에 의해 $\pi \lessdot \sigma$인 것은 정확히 $\pi \preceq \sigma$이고 $|\pi| = |\sigma| + 1$일 때이다. $p$가 전사이므로 이때 $p$에서 같은 값을 갖는 서로 다른 두 조각의 쌍이 정확히 하나 있다. 그 두 조각을 $B$, $C$라 하면 $B \cup C$가 $\sigma$의 조각이고 나머지 조각은 $\pi$와 $\sigma$에 똑같이 있다. 거꾸로 $\sigma$가 진술의 꼴이면 $\sigma$는 분할이고 $\pi \preceq \sigma$이며 $|\sigma| = |\pi| - 1$이다.

**(3)의 증명.** $M = M(K_n)$이라 하자. $M$은 단순하므로 고리가 없고, 순서동형사상은 뫼비우스 함수의 값을 지키므로([[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (3)의 (ii)) 구하는 값은 $\mu_{\mathscr{L}(M)}(\emptyset, E)$이다. 이것은 $\operatorname{Ch}_M$의 상수항이다([[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (2)의 (i)). $K_n$은 연결 그래프이므로 [[chromatic-polynomial|채색다항식]]의 (2)와 [[chromatic-polynomial-examples|채색다항식의 예]]의 (3)에 의해
$$
\begin{aligned}
&X \operatorname{Ch}_M = \operatorname{Chr}_{K_n} \\
&\quad = X (X - 1) \cdots (X - n + 1)
\end{aligned}
$$
이다. $X f = X g$이면 두 쪽의 계수를 견주어 $f = g$이므로 $\operatorname{Ch}_M$은 $1 \le i \le n - 1$에서 $X - i$를 곱한 것이다($n = 1$이면 $1$이다). 상수항은 $0$에서의 값이고, $1 \le i \le n - 1$에서 $-i$를 곱한 것이므로 $(-1)^{n-1} (n - 1)!$이다.
:::

## 예시와 반례

:::example[$n = 3$인 경우]
$\{1, 2, 3\}$의 분할은 다섯 개입니다. 맨 아래에 $\{\{1\}, \{2\}, \{3\}\}$, 가운데에 두 원소를 묶은 것 셋, 맨 위에 $\{\{1, 2, 3\}\}$이 있습니다. [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 $M_3$과 같은 모양입니다. 뫼비우스 함수의 값은 아래에서부터 $1$, 가운데가 모두 $-1$, 맨 위가 $-(1 - 3) = 2 = 2!$입니다.
:::

:::example[$n = 4$인 경우]
분할은 열다섯 개입니다. 조각이 $4$개인 것이 하나, $3$개인 것이 여섯, $2$개인 것이 일곱, $1$개인 것이 하나입니다. 조각이 $2$개인 것 가운데 $\{\{1, 2, 3\}, \{4\}\}$처럼 $3$개와 $1$개로 나뉜 것이 넷이고, $\{\{1, 2\}, \{3, 4\}\}$처럼 $2$개씩 나뉜 것이 셋입니다. 앞의 것에서는 뫼비우스 함수의 값이 $2$이고 뒤의 것에서는 $1$입니다. 그래서 맨 위의 값은 $-(1 - 6 + 4 \cdot 2 + 3) = -6 = -3!$입니다.
:::

:::counterexample[같은 층의 두 분할도 아래쪽 모양은 다르다]
바로 위의 예에서 $\{\{1, 2, 3\}, \{4\}\}$와 $\{\{1, 2\}, \{3, 4\}\}$는 랭크가 모두 $2$입니다. 그러나 앞의 것 아래에는 원자가 셋 있고 뒤의 것 아래에는 둘뿐입니다. 랭크만 알아서는 최소 원소에서의 뫼비우스 함수의 값을 알 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (3)은 무엇을 말하는가?]
분할이 $\{\{1\}\}$ 하나뿐이라 최소 원소와 최대 원소가 같고 뫼비우스 함수의 값은 $1$입니다. 식은 $(-1)^0 \cdot 0! = 1$로 맞습니다.
:::

:::check[두 분할 $\pi$와 $\sigma$의 하한은 무엇인가?]
$\pi$의 조각과 $\sigma$의 조각의 교집합 가운데 공집합이 아닌 것 전체입니다. 이것은 분할이고 $\pi$와 $\sigma$ 이하입니다. 두 분할 이하인 분할의 조각은 $\pi$의 한 조각과 $\sigma$의 한 조각에 모두 들어 있으므로 그 교집합에 들어 있습니다.
:::
