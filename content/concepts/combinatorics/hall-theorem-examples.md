---
title: 홀의 정리의 예
title_en: Examples of Hall's Theorem
aliases: [차수 조건과 매칭, 부분집합의 사다리, 카드 묶음에서 값 고르기, degree condition for matchings, injection from k-subsets to (k+1)-subsets, playing card piles]
kind: proposition
field: combinatorics
msc: ["05C70", "05D05"]
level: undergrad
summary: 홀의 정리를 써서 세 가지를 증명한다. 이분할 (A, B) 에서 A 의 꼭짓점의 차수가 모두 d 이상이고 B 의 꼭짓점의 차수가 모두 d 이하이면(d ≥ 1) A 를 덮는 매칭이 있다. 원소가 n 개인 집합에서 2k + 1 ≤ n 이면 원소 k 개인 부분집합마다 그것을 품는 원소 k + 1 개인 부분집합을 서로 다르게 짝지을 수 있다. 카드를 값마다 k 장씩, 묶음마다 k 장씩 나누면 묶음마다 카드 한 장씩을 골라 모든 값을 한 번씩 얻을 수 있다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, pigeonhole-principle, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, counting-by-fibres, number-of-subsets-of-given-size, graph, degree-and-handshake-lemma, bipartite-graph, matching-and-hall-theorem]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.7 Matching in Bipartite Graphs, Example 2.7.3 (source/sec_gt-matchings.ptx:219–257)"
    checked: original
    note: "Example 2.7.3 은 카드 52 장을 4 장씩 13 묶음으로 나누면 묶음마다 카드 한 장씩 골라 13 가지 값을 하나씩 얻을 수 있음을 보이는데, 값과 묶음을 꼭짓점으로 하는 이분 그래프를 만들고, 값 k 개가 묶음 k 개보다 적은 곳에 있으면 그 묶음들에 카드가 4k 장보다 적다는 셈으로 홀 조건을 얻는다. (3)은 이것을 값의 수 q 와 장수 k 로 일반화한 것이고 증명도 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.7 Sperner's Theorem, Theorem 1.7.6 과 그 증명 (pp.36–38); 5.4 Bipartite Graphs, Exercises 5.4 의 3, 4번 (p.105)"
    checked: original
    note: "Theorem 1.7.6(스페르너 정리)의 증명은 [n] 의 부분집합 전체를 사슬로 나누되 사슬 안에서 집합의 크기가 하나씩 커지고 가장 작은 집합과 가장 큰 집합의 크기의 합이 n 이 되게 한다(pp.36–37). 이 사슬에서 원소 k 개인 집합의 다음 집합을 짝으로 잡으면 2k < n 일 때 (2)의 단사가 된다. (2)는 같은 결론을 홀의 정리로 얻는다. Exercises 5.4 의 4번(차수가 모두 같은 양수인 이분 그래프의 완전 매칭)은 (1)에서 d 를 그 공통의 차수로 둔 경우를 포함한다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(브룩스 정리의 출처 진술 대조, 경계 경우 변 없는 그래프). 독립 검토 없음."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 이분할은 [[bipartite-graph|이분 그래프]]의 것이고, 매칭, $A$를 덮는 매칭, 집합의 이웃 집합 $\Gamma_G(S)$, 홀 조건은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다. 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(X)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 원소의 개수 $|A|$와 역상 $f^{-1}(Y)$, 역함수는 [[number-of-elements-is-unique]], [[image-and-preimage|상과 역상]], [[inverse-function|역관계와 역함수]]의 것이다.

다음이 성립한다.

1. (차수 조건) $G = (V, E)$가 그래프이고 $(A, B)$가 그 이분할이며 $d \ge 1$이 정수라 하자. 모든 $a \in A$에서 $\deg_G(a) \ge d$이고 모든 $b \in B$에서 $\deg_G(b) \le d$이면, $G$와 $(A, B)$는 홀 조건을 만족하고 $A$를 덮는 매칭이 있다.
2. (부분집합의 사다리) $X$가 원소를 $n$개 갖는 집합이고 $k$가 $2k + 1 \le n$인 $0$ 이상의 정수라 하자. 그러면 단사 $f : \mathscr{P}_k(X) \to \mathscr{P}_{k + 1}(X)$로서 모든 $T \in \mathscr{P}_k(X)$에서 $T \subseteq f(T)$인 것이 있다.
3. (카드 묶음에서 값 고르기) $C$, $X$, $Y$가 유한집합이고 $X \cap Y = \emptyset$, $|X| = |Y| \ge 1$이며, $k \ge 1$이 정수이고 $\nu : C \to X$, $\pi : C \to Y$가 함수로서 모든 $x \in X$에서 $\nu^{-1}(\{x\})$가, 모든 $y \in Y$에서 $\pi^{-1}(\{y\})$가 원소를 $k$개 갖는다고 하자. ($C$를 카드, $\nu(c)$를 카드 $c$의 값, $\pi(c)$를 카드 $c$가 든 묶음으로 읽는다.) 그러면 전단사 $\sigma : Y \to X$로서 모든 $y \in Y$에서 $\pi(c) = y$이고 $\nu(c) = \sigma(y)$인 $c \in C$가 있는 것이 있다.

증명에서 정수의 계산과 순서에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L2)를 쓰고, 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로도 본다.
:::

:::english
Graphs, vertices, edges and neighbourhoods are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; bipartitions are as in the entry on bipartite graphs; matchings, matchings covering $A$, the neighbourhood $\Gamma_G(S)$ of a set and Hall's condition are as in the entry on matchings and Hall's theorem. The set $\mathscr{P}_k(X)$ of all subsets with $k$ elements is as in the entry on the number of subsets of a given size, and the number of elements $|A|$, preimages $f^{-1}(Y)$ and inverse functions are as in the entries on the uniqueness of the number of elements, images and preimages, and inverse relations and inverse functions.

The following hold.

1. (Degree condition) Let $G = (V, E)$ be a graph, $(A, B)$ a bipartition of it and $d \ge 1$ an integer. If $\deg_G(a) \ge d$ for every $a \in A$ and $\deg_G(b) \le d$ for every $b \in B$, then $G$ and $(A, B)$ satisfy Hall's condition and there is a matching covering $A$.
2. (A ladder of subsets) Let $X$ be a set with $n$ elements and $k$ an integer with $k \ge 0$ and $2k + 1 \le n$. Then there is an injection $f : \mathscr{P}_k(X) \to \mathscr{P}_{k + 1}(X)$ with $T \subseteq f(T)$ for every $T \in \mathscr{P}_k(X)$.
3. (Choosing values from piles of cards) Let $C$, $X$ and $Y$ be finite sets with $X \cap Y = \emptyset$ and $|X| = |Y| \ge 1$, let $k \ge 1$ be an integer, and let $\nu : C \to X$ and $\pi : C \to Y$ be functions such that $\nu^{-1}(\{x\})$ has $k$ elements for every $x \in X$ and $\pi^{-1}(\{y\})$ has $k$ elements for every $y \in Y$. (Read $C$ as the cards, $\nu(c)$ as the value of the card $c$ and $\pi(c)$ as the pile containing $c$.) Then there is a bijection $\sigma : Y \to X$ such that for every $y \in Y$ there is $c \in C$ with $\pi(c) = y$ and $\nu(c) = \sigma(y)$.

In the proofs we use, for the arithmetic and order of integers, the arithmetic rules, (Z5)–(Z7) and (L2) accepted in the statement of the well-ordering principle, and integers are regarded as real numbers by (K7) of the entry on real number arithmetic.
:::

## 직관

홀의 정리를 쓸 때 가장 많이 하는 일은 홀 조건을 변의 개수로 확인하는 것입니다. $A$의 꼭짓점 모임 $S$에 붙은 변은 모두 $S$의 이웃에 닿으므로, $S$에서 나가는 변이 많고 이웃 하나가 받는 변이 적으면 이웃이 많을 수밖에 없습니다. (1)은 이것을 "보내는 쪽은 $d$개 이상, 받는 쪽은 $d$개 이하"로 적은 것입니다.

(2)에서는 원소 $k$개인 부분집합마다 원소 하나를 더할 방법이 $n - k$가지이고, 원소 $k + 1$개인 부분집합은 원소 하나를 빼서 얻는 부분집합이 $k + 1$개입니다. $k + 1 \le n - k$이면 한 꼭짓점이 보내는 변의 수 $n - k$가 한 꼭짓점이 받는 변의 수 $k + 1$ 이상이어서 (1)을 쓸 수 있습니다.

(3)은 값과 묶음을 꼭짓점으로 두고, 어떤 값의 카드가 들어 있는 묶음과 그 값을 변으로 잇습니다. 값 $j$가지의 카드는 모두 $kj$장이고, 그 카드들이 든 묶음들에는 카드가 묶음 수의 $k$배만큼 있으므로 묶음이 $j$개 이상이어야 합니다.

## 증명

:::idea
(1)은 $S \subseteq A$에 붙은 변의 개수를 $A$ 쪽 끝의 섬유로 세어 $d|S|$ 이상, 그 변들이 $\Gamma_G(S)$에 붙은 변이므로 $d|\Gamma_G(S)|$ 이하라고 보인다. (2)는 원소 $k$개인 부분집합과 원소 $k + 1$개인 부분집합을 포함 관계로 이은 이분 그래프의 차수를 세어 (1)을 쓴다. (3)은 카드의 개수를 값과 묶음의 섬유로 세어 홀 조건을 얻는다.
:::

:::hint
(2)에서 $T \in \mathscr{P}_k(X)$의 이웃은 $x \in X - T$에 대한 $T \cup \{x\}$들이고, $U \in \mathscr{P}_{k + 1}(X)$의 이웃은 $u \in U$에 대한 $U - \{u\}$들입니다.
:::

:::proof
이 증명에서 "홀의 (n)"은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (n)을 뜻한다. 다음 사실 (가)를 쓴다: 정수 $x$, $y$와 $1$ 이상인 정수 $d$에 대하여 실수로서 $dx \le dy$이면 $x \le y$이다. 그렇지 않다면 (Z5)에 의해 $y < x$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 실수로서도 $y < x$이며 $0 < d$이므로 같은 항목의 (4)의 (i)에 의해 $dy < dx$가 되어 같은 항목의 (1)의 (i)에 어긋난다. 실수로서의 $\le$와 정수로서의 $\le$는 같은 항목의 (10)에 의해 같다.

**(1)의 증명.** $S \subseteq A$, $T = \Gamma_G(S)$라 하자. 홀의 (1)의 (ii)에 의해 $T \subseteq B$이다. $E_S = \{e \in E : e \cap S \ne \emptyset\}$, $E_T = \{e \in E : e \cap T \ne \emptyset\}$으로 두자. 이분할의 정의에 의해 변 $e$마다 $e \cap A$와 $e \cap B$는 원소를 하나씩 갖는다. $e \in E_S$에 $e \cap A$의 원소를 대응시키는 함수 $p : E_S \to S$가 [[recursion-theorem|재귀 정리]]의 (1)에 의해 있고($e \cap S \subseteq e \cap A$이고 $e \cap S \ne \emptyset$이므로 그 원소는 $S$에 있다), $a \in S$ 위의 섬유 $p^{-1}(\{a\})$는 $a$에 붙은 변 전체의 집합이다($a \in e \in E$이면 $e \in E_S$이고 $e \cap A = \{a\}$이며, 거꾸로 $p(e) = a$이면 $a \in e$). $E_S$는 유한집합 $E$의 부분집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
|E_S| = \sum_{a \in S} \deg_G(a) \ge \sum_{a \in S} d = d|S|
$$
이다. 같은 방법으로 $e \in E_T$에 $e \cap B$의 원소를 대응시키는 함수로 $|E_T| = \sum_{b \in T} \deg_G(b) \le d|T|$이다. $e \in E_S$이면 $e = \{a, u\}$, $a \in S$이므로 $u \in \Gamma_G(S) = T$이고 $e \in E_T$이다. 따라서 $E_S \subseteq E_T$이고 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|E_S| \le |E_T|$이다. 이어 붙이면 실수로서 $d|S| \le d|T|$이고, (가)에 의해 $|S| \le |T|$이다. 곧 홀 조건이 성립하고 홀의 (3)에 의해 $A$를 덮는 매칭이 있다.

**(2)의 증명.** $\mathcal{A} = \mathscr{P}_k(X)$, $\mathcal{B} = \mathscr{P}_{k + 1}(X)$라 하자. 정수 $k \ne k + 1$이므로 원소의 개수의 유일성([[number-of-elements-is-unique]]의 1)에 의해 $\mathcal{A} \cap \mathcal{B} = \emptyset$이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 둘은 유한집합이다. 전단사 $h : \{1, \dots, n\} \to X$를 잡으면 $k \le n$이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $h(\{1, \dots, k\})$는 원소를 $k$개 가져 $\mathcal{A} \ne \emptyset$이다.

$\mathcal{V} = \mathcal{A} \cup \mathcal{B}$, $\mathcal{E} = \{\{T, U\} : T \in \mathcal{A},\ U \in \mathcal{B},\ T \subseteq U\}$로 두자. $\mathcal{V}$는 공집합이 아닌 유한집합이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iv)), $\mathcal{E}$의 원소 $\{T, U\}$는 $T \ne U$이므로 원소를 $2$개 갖는다([[graph|그래프]]의 (1)의 (i)). 따라서 $G = (\mathcal{V}, \mathcal{E})$는 그래프이고, 모든 변이 $\mathcal{A}$의 원소 하나와 $\mathcal{B}$의 원소 하나를 가지므로 $(\mathcal{A}, \mathcal{B})$는 이분할이다.

$T \in \mathcal{A}$의 차수를 세자. $x \in X - T$에 $T \cup \{x\}$를 대응시키는 함수 $\alpha$를 보자. $T$는 원소를 $k$개 갖고 $x \notin T$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $T \cup \{x\} \in \mathcal{B}$이고 $T \subseteq T \cup \{x\}$이므로 $\alpha(x) \in \Gamma_G(T)$이다. $(T \cup \{x\}) - T = \{x\}$이므로 $\alpha$는 단사이다. 거꾸로 $U \in \Gamma_G(T)$이면 $T \subseteq U$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|U| = |T| + |U - T|$이므로 $|U - T| = 1$, 곧 $U - T = \{x\}$이고 $U = \alpha(x)$이다. 따라서 $\alpha : X - T \to \Gamma_G(T)$는 전단사이다. $X = T \cup (X - T)$이고 두 집합은 서로소이므로 유한집합 위의 합의 (5)의 (i)에 의해 $|X - T| = n - k$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 [[number-of-elements-is-unique]]의 2에 의해 $\deg_G(T) = |\Gamma_G(T)| = n - k$이다.

$U \in \mathcal{B}$의 차수를 세자. $u \in U$에 $U - \{u\}$를 대응시키는 함수 $\beta$는 원소 하나를 더하거나 빼기의 (b)에 의해 값이 $\mathcal{A}$에 있고 $U - \{u\} \subseteq U$이므로 $\Gamma_G(U)$로 가는 함수이다. $U - (U - \{u\}) = \{u\}$이므로 $\beta$는 단사이다. 거꾸로 $T \in \Gamma_G(U)$이면 $T \subseteq U$이고 앞 문단과 같은 셈으로 $U - T = \{u\}$, $T = U - \{u\}$이다. 따라서 같은 방법으로 $\deg_G(U) = |U| = k + 1$이다.

$d = n - k$로 두면 $2k + 1 \le n$이므로 (Z7)에 의해 $k + 1 \le d$이고 $d \ge 1$이다. $\mathcal{A}$의 꼭짓점의 차수는 $d$, $\mathcal{B}$의 꼭짓점의 차수는 $k + 1 \le d$이므로 (1)에 의해 $\mathcal{A}$를 덮는 매칭 $M$이 있다. 홀의 (1)의 (iv)의 $\mu_M : \mathcal{A} \to \mathcal{B}$는 단사이고 $\{T, \mu_M(T)\} \in \mathcal{E}$이므로 $T \subseteq \mu_M(T)$이다. $f = \mu_M$이 구하는 함수이다.

**(3)의 증명.** $V = X \cup Y$, $E = \{\{\nu(c), \pi(c)\} : c \in C\}$로 두자. $V$는 공집합이 아닌 유한집합이고, $\nu(c) \in X$, $\pi(c) \in Y$, $X \cap Y = \emptyset$이므로 $E$의 원소는 원소를 $2$개 가져 $G = (V, E)$는 그래프이며, $(X, Y)$는 이분할이다.

홀 조건을 확인하자. $S \subseteq X$, $T = \Gamma_G(S)$라 하자. $C_S = \nu^{-1}(S)$라 하면 $\nu$의 $C_S$로의 제한은 $C_S$에서 $S$로의 함수이고 $x \in S$ 위의 섬유는 $\nu^{-1}(\{x\})$이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|C_S| = k|S|$이다. 같은 방법으로 $|\pi^{-1}(T)| = k|T|$이다. $c \in C_S$이면 $\{\nu(c), \pi(c)\} \in E$이고 $\nu(c) \in S$이므로 $\pi(c) \in T$이다. 곧 $C_S \subseteq \pi^{-1}(T)$이고 유한집합의 부분집합의 1에 의해 $k|S| \le k|T|$이며, (가)에 의해 $|S| \le |T|$이다. 홀의 (3)에 의해 $X$를 덮는 매칭 $M$이 있다.

홀의 (1)의 (iv)의 $\mu = \mu_M : X \to Y$는 단사이고 모든 $x \in X$에서 $\{x, \mu(x)\} \in E$이다. 그러므로 $\{x, \mu(x)\} = \{\nu(c), \pi(c)\}$인 $c \in C$가 있고, $x$와 $\nu(c)$는 $X$에, $\mu(x)$와 $\pi(c)$는 $Y$에 있으므로 $\nu(c) = x$, $\pi(c) = \mu(x)$이다. $|X| = |Y|$이므로 유한집합의 상의 2와 유한집합의 부분집합의 2에 의해 $\mu(X) = Y$이고, $\mu$는 전단사이다. $\sigma = \mu^{-1} : Y \to X$([[finite-set]]의 (F3))로 두면, $y \in Y$에서 $x = \sigma(y)$로 둔 앞의 카드 $c$가 $\pi(c) = \mu(x) = y$, $\nu(c) = \sigma(y)$를 만족한다.
:::

## 예시와 반례

:::example[원소 셋인 집합의 한 원소 부분집합과 두 원소 부분집합]
$X = \{1, 2, 3\}$, $k = 1$이면 $2k + 1 = 3 \le 3$이므로 (2)가 적용됩니다. 예를 들어 $f(\{1\}) = \{1, 2\}$, $f(\{2\}) = \{2, 3\}$, $f(\{3\}) = \{1, 3\}$은 단사이고 $T \subseteq f(T)$를 만족합니다. 이때 $\mathscr{P}_1(X)$와 $\mathscr{P}_2(X)$는 둘 다 원소가 $3$개이므로 $f$는 전단사이기도 합니다.
:::

:::counterexample[원소 넷인 집합의 두 원소 부분집합]
$X = \{1, 2, 3, 4\}$, $k = 2$이면 $2k + 1 = 5 > 4$입니다. 원소 $2$개인 부분집합은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$의 $6$개이고 원소 $3$개인 부분집합은 $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$의 $4$개이므로, [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $\mathscr{P}_2(X)$에서 $\mathscr{P}_3(X)$로의 단사는 없습니다. 이 $X$와 $k$에서는 (2)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[값 1, 2 의 카드가 두 장씩 있고 묶음 3 에 값 1 인 카드 두 장, 묶음 4 에 값 2 인 카드 두 장이 있으면 (3)의 σ 는 무엇인가?]
$\sigma(3) = 1$, $\sigma(4) = 2$입니다. 묶음 $3$에는 값 $1$인 카드만 있으므로 $\sigma(3) = 1$이어야 하고, $\sigma$가 전단사이므로 $\sigma(4) = 2$입니다. 실제로 묶음 $4$에는 값 $2$인 카드가 있습니다. 여기서 $X = \{1, 2\}$, $Y = \{3, 4\}$, $k = 2$입니다.
:::

:::check[X 가 원소 다섯인 집합이고 k = 2 이면 (2)의 f 는 전사인가?]
그렇습니다. $T \in \mathscr{P}_2(X)$이면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|X - T| = 5 - 2 = 3$이고 $X - (X - T) = T$이므로, $T$에 $X - T$를 대응시키는 함수는 $\mathscr{P}_2(X)$에서 $\mathscr{P}_3(X)$로의 단사이고, $U$에 $X - U$를 대응시키는 함수는 거꾸로 가는 단사이므로 두 집합은 원소의 개수가 같습니다([[number-of-elements-is-unique]]의 3과 [[well-ordering-principle|정렬 원리]]의 (L2)). 단사 $f$가 원소의 개수가 같은 유한집합 사이의 함수이면 [[image-of-finite-set|유한집합의 상]]의 2와 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 상이 공역 전체이므로 $f$는 전사입니다.
:::
