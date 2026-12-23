---
title: 원소가 k 개인 부분집합의 유한 램지 정리
title_en: The Finite Ramsey Theorem for k-Element Subsets
aliases: [유한 램지 정리, 일반 램지 정리, finite Ramsey theorem, Ramsey's theorem for k-subsets, general Ramsey theorem]
kind: theorem
field: combinatorics
msc: ["05D10"]
level: undergrad
summary: 원소를 k 개 갖는 부분집합을 r 가지 색으로 칠할 때, 전체 집합의 원소가 충분히 많으면 원소를 k 개 갖는 부분집합의 색이 모두 같은 원소 s 개의 부분집합이 반드시 있다. 무한 램지 정리와 유한 색칠의 콤팩트성에서 이끌어 낸다. 색마다 다른 크기를 요구하는 꼴도 증명한다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, countably-infinite-set, natural-numbers-are-infinite, prime-number, well-ordering-principle, number-of-subsets-of-given-size, generalized-pigeonhole-principle, graph-homogeneous-set, multicolor-ramsey-theorem, infinite-subsets-of-naturals, infinite-ramsey-theorem, compactness-for-finite-colorings]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Ramsey's Theorem, source/s_ramsey_theorem.ptx:11–17 (thm_genramsey), 19 (증명에 관한 문단)"
    checked: original
    note: "출처의 정리는 색마다 크기 h_1, …, h_r 을 따로 정한 꼴이고, 이 항목의 (2)에 해당한다. 출처의 s 가 이 항목의 k 이고 출처의 h_i 가 이 항목의 s_i 이다. 출처는 R(s : h_1, …, h_r) 이 있다고 진술하면서 조건을 'n ≥ n_0' 로 적고 n_0 이 무엇인지는 적지 않으며, h_i ≥ s 라는 조건의 첨자 범위를 i = 1, 2, …, s 로 적었다. 색이 r 개이므로 이 범위는 1, …, r 로 읽어야 뜻이 맞는다. 19행은 증명을 싣지 않는다고 밝히고, s = 1 이면 비둘기집 원리이고 s = r = 2 이면 그래프의 램지 정리이며, 일반의 경우에는 r 과 s 에 대한 이중 귀납이 필요하다고 적는다. 이 항목은 그 귀납 대신 무한 램지 정리와 콤팩트성으로 증명한다."
  - ref: gasarch-termination-and-ramsey
    loc: "부록 C.4 Proof of the Finite Ramsey Theorem from the Infinite Ramsey Theorem, Theorem C.10, p.38–40; Theorem C.11, p.40"
    checked: original
    note: "증명의 길이다. 출처는 k = 2 이고 두 색인 경우를, 한 색인 s 개의 원소가 없는 유한한 색칠들에서 자연수의 쌍 전체의 색칠을 만들어 무한 램지 정리와 어긋남을 보이는 방법으로 증명한다. 이 항목은 색칠을 만드는 부분을 유한 색칠의 콤팩트성으로 옮겨 인용한다. 여러 색의 Theorem C.11 은 출처가 'an easy exercise' 로 남긴다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.2; 2.2 Complete hypergraphs, Theorem 2.5, p.7; 3.6 Monochromatic cliques with additional structure, p.36"
    checked: original
    note: "p.2 는 색이 둘 이상이고 색마다 찾을 모양을 따로 정한 일반 꼴로 램지 정리를 진술한다. 그 모양이 원소 s_i 개의 집합의 k 원소 부분집합 전체인 경우가 이 항목의 (2)이다. p.7 의 Theorem 2.5 는 두 색일 때 k 의 램지 수를 k − 1 의 램지 수로 어림하는 부등식이다. 이 항목은 N 의 크기를 어림하지 않는다. p.36 은 찾은 집합의 크기가 그 가장 작은 원소 이상이기를 더 요구하는 Paris–Harrington 정리를 적고, 콤팩트성 논법에서 쉽게 나온다고 말한다. 이 항목은 그 정리를 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathscr{P}_k(A)$와 "색 $j$로 동질"은 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 것이고, 유한집합의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $k$와 $r$이 자연수라 하자. 다음이 성립한다.

1. (유한 램지 정리) $s$가 $s \ge k$인 자연수이면 자연수 $N$이 있어, $|V| \ge N$인 모든 유한집합 $V$와 모든 함수 $c : \mathscr{P}_k(V) \to \{1, \dots, r\}$에 대하여 $|A| = s$이고 $c$에 대하여 어떤 색 $j$로 동질인 $A \subseteq V$가 있다. 곧 이 $A$에 대하여 모든 $S \in \mathscr{P}_k(A)$에서 $c(S) = j$이다.
2. (색마다 다른 크기) $s_1, \dots, s_r$이 자연수이면 자연수 $N$이 있어, $|V| \ge N$인 모든 유한집합 $V$와 모든 함수 $c : \mathscr{P}_k(V) \to \{1, \dots, r\}$에 대하여 $|A| = s_j$이고 색 $j$로 동질인 $A \subseteq V$가 있는 $j \in \{1, \dots, r\}$이 있다.
3. (바로 알 수 있는 $N$) $s$가 $s \ge k$인 자연수일 때, 다음 경우에는 적힌 수가 (1)의 $N$이 된다.
   - (i) $k = 1$이면 $r(s - 1) + 1$.
   - (ii) $s = k$이면 $k$.
   - (iii) $r = 1$이면 $s$.
   - (iv) $k = 2$이면 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)의 $\operatorname{R}_r(s)$. 이때 $\operatorname{R}_r(s)$는 (1)의 $N$이 되는 자연수 가운데 가장 작다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7)을 쓴다.
:::

:::english
$\mathscr{P}_k(A)$ and "homogeneous with color $j$" are those of the entry on infinite subsets of the natural numbers and subsets of size k, and $|A|$ is the number of elements of a finite set. Let $k$ and $r$ be natural numbers. The following hold.

1. (The finite Ramsey theorem) If $s$ is a natural number with $s \ge k$, there is a natural number $N$ such that for every finite set $V$ with $|V| \ge N$ and every function $c : \mathscr{P}_k(V) \to \{1, \dots, r\}$ there is an $A \subseteq V$ with $|A| = s$ that is homogeneous with some color $j$ for $c$. That is, for this $A$, $c(S) = j$ for all $S \in \mathscr{P}_k(A)$.
2. (A different size for each color) If $s_1, \dots, s_r$ are natural numbers, there is a natural number $N$ such that for every finite set $V$ with $|V| \ge N$ and every function $c : \mathscr{P}_k(V) \to \{1, \dots, r\}$ there is a $j \in \{1, \dots, r\}$ for which some $A \subseteq V$ with $|A| = s_j$ is homogeneous with color $j$.
3. (Cases in which an $N$ is known at once) Let $s$ be a natural number with $s \ge k$. In the following cases the number given serves as the $N$ of (1).
   - (i) If $k = 1$, the number $r(s - 1) + 1$.
   - (ii) If $s = k$, the number $k$.
   - (iii) If $r = 1$, the number $s$.
   - (iv) If $k = 2$, the number $\operatorname{R}_r(s)$ of (1)(iv) of the entry on Ramsey's theorem for several colors. In this case $\operatorname{R}_r(s)$ is the least natural number that serves as the $N$ of (1).

For computations with integers and their order the proofs use (Z1) of the entry on prime numbers and the laws of arithmetic and (Z5)–(Z7) accepted in the entry on the well-ordering principle.
:::

## 직관

비둘기집 원리는 원소를 칠할 때의 말이고, [[multicolor-ramsey-theorem|여러 색의 램지 정리]]는 두 원소의 쌍을 칠할 때의 말입니다. 이 정리는 세 원소씩, 네 원소씩 묶어 칠해도 같은 일이 일어난다고 합니다. 원소가 많으면 그 안의 $k$개씩의 묶음이 모두 한 색인 $s$개의 원소가 반드시 있습니다.

이 정리는 유한집합에 대한 말이지만 증명은 무한집합을 거쳐 갑니다. 결론이 거짓이라면 아무리 큰 유한집합에도 바라는 $A$가 없는 색칠이 있을 것입니다. [[compactness-for-finite-colorings|유한 색칠의 콤팩트성]]은 그런 색칠들이 있으면 자연수 전체에서도 바라는 $A$가 없는 색칠이 있다고 말합니다. 그런데 [[infinite-ramsey-theorem|무한 램지 정리]]에 따르면 자연수 전체에서는 어떤 색칠에도 동질인 무한집합이 있고, 거기서 $s$개를 떼면 바라는 $A$가 됩니다.

이 길은 짧은 대신 $N$이 얼마나 큰지를 알려 주지 않습니다. 쌍을 칠하는 경우의 증명은 점화식을 거치므로 $N$으로 쓸 수 있는 수를 계산해 낼 수 있었습니다. 여기서 얻는 것은 $N$이 있다는 사실뿐입니다.

## 증명

:::idea
칠하는 대상이 $k$개씩의 묶음이므로, 콤팩트성을 자연수의 집합이 아니라 $Y = \mathscr{P}_k(\mathbb{N})$에 쓴다. $\mathcal{F}$는 원소가 $s$개인 집합 $A$의 $\mathscr{P}_k(A)$ 전체이다. 무한 램지 정리가 $Y$의 모든 색칠에 한 색인 $\mathcal{F}$의 원소를 준다. 얻은 유한한 $Z$에 나오는 자연수를 모두 $N$ 이하로 가둔다.
:::

:::hint
$Z$가 $\mathscr{P}_k(\mathbb{N})$의 유한 부분집합이면, $Z$의 원소들에 나오는 자연수가 모두 $\{1, \dots, N\}$에 드는 $N$이 있습니까? 원소가 $N$개 이상인 아무 집합 $V$의 색칠을 $\{1, \dots, N\}$의 색칠로 바꾸려면 무엇을 쓰면 됩니까?
:::

:::proof
이 증명에서 "앞 항목의 (n)"은 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (n)을 뜻한다.

**(1)** $Y = \mathscr{P}_k(\mathbb{N})$이라 하면 앞 항목의 (7)에 의해 $Y$는 가산 무한이다.
$$
\mathcal{F} = \{\mathscr{P}_k(A) : A \in \mathscr{P}_s(\mathbb{N})\}
$$
로 둔다. $A$가 유한집합이면 $\mathscr{P}_k(A)$는 유한집합이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)). 따라서 $\mathcal{F}$의 원소는 $Y$의 유한 부분집합이다.

$h : Y \to \{1, \dots, r\}$이 함수라 하자. [[infinite-ramsey-theorem|무한 램지 정리]]의 (1)에 의해 $h$에 대하여 어떤 색 $j$로 동질인 무한집합 $B \subseteq \mathbb{N}$이 있다. 앞 항목의 (1)의 (v)에 의해 $A \in \mathscr{P}_s(B)$가 있고, (2)의 (i)에 의해 $A$도 색 $j$로 동질이다. 곧 $\mathscr{P}_k(A) \in \mathcal{F}$의 모든 원소에서 $h$의 값이 $j$이다. 따라서 $Y$와 $\mathcal{F}$는 [[compactness-for-finite-colorings|유한 색칠의 콤팩트성]]의 (2)의 (가)를 만족하고, (나)를 만족하는 유한 부분집합 $Z \subseteq Y$가 있다.

$S \in Z$는 $k \ge 1$개의 자연수로 된 유한집합이므로 가장 큰 원소 $\max S$를 갖는다. 실제로 앞 항목의 (5)의 함수 $h_S$에 대하여 $\max S = h_S(k)$이다. $\{\max S : S \in Z\}$는 유한집합 $Z$의 상이므로 유한집합이고([[image-of-finite-set|유한집합의 상]]의 1), 앞 항목의 (3)의 (i)에 의해 이 집합의 모든 원소가 $N$ 이하인 자연수 $N$이 있다. 따라서 $Z \subseteq \mathscr{P}_k(\{1, \dots, N\})$이다. $Z' = \mathscr{P}_k(\{1, \dots, N\})$으로 둔다.

이 $N$이 (1)의 결론을 만족함을 보이자. $V$가 $|V| \ge N$인 유한집합이고 $c : \mathscr{P}_k(V) \to \{1, \dots, r\}$이 함수라 하자. [[number-of-elements-is-unique]]의 3에 의해 단사 $u : \{1, \dots, N\} \to V$가 있다. 앞 항목의 (1)의 (iv)에 의해 $S \in Z'$이면 $u(S) \in \mathscr{P}_k(V)$이므로 $h(S) = c(u(S))$로 $h : Z' \to \{1, \dots, r\}$이 정해진다. $Z \subseteq Z' \subseteq Y$이므로 (나)에 의해 $\mathscr{P}_k(A_0) \subseteq Z$이고 어떤 색 $j$가 있어 모든 $S \in \mathscr{P}_k(A_0)$에서 $h(S) = j$인 $A_0 \in \mathscr{P}_s(\mathbb{N})$이 있다.

$A_0 \subseteq \{1, \dots, N\}$이다. $a \in A_0$이면 $A_0 - \{a\}$는 원소를 $s - 1 \ge k - 1$개 가지므로 앞 항목의 (1)의 (v)에 의해 $S_0 \in \mathscr{P}_{k-1}(A_0 - \{a\})$가 있고, (1)의 (iii)에 의해 $S_0 \cup \{a\} \in \mathscr{P}_k(A_0) \subseteq Z'$이다. 따라서 $a \in \{1, \dots, N\}$이다.

$A = u(A_0)$으로 두면 $A \subseteq V$이고 $|A| = s$이다. $u$는 $A_0$에서 $A$로의 전단사를 주므로 앞 항목의 (1)의 (iv)에 의해 $\mathscr{P}_k(A)$의 원소는 $S \in \mathscr{P}_k(A_0)$인 $u(S)$ 꼴이고, $c(u(S)) = h(S) = j$이다. 곧 $A$는 $c$에 대하여 색 $j$로 동질이다.

**(2)** $k, s_1, \dots, s_r$ 모두 이상인 자연수 $s$를 하나 잡는다. 예를 들어 이 수들의 합이 그렇다. (1)이 이 $s$에 주는 $N$을 쓴다. $V$와 $c$가 주어지면 $|A_1| = s$이고 어떤 색 $j$로 동질인 $A_1 \subseteq V$가 있다. $s_j \le s$이므로 앞 항목의 (1)의 (v)에 의해 $A \in \mathscr{P}_{s_j}(A_1)$이 있고, (2)의 (i)에 의해 $A$는 색 $j$로 동질이다.

**(3)** (i) $|V| \ge r(s-1) + 1$이고 $c : \mathscr{P}_1(V) \to \{1, \dots, r\}$이라 하자. [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (1)을 $k$ 자리에 $s - 1$을 넣어 $v$를 $c(\{v\})$로 보내는 함수에 쓰면, $c(\{v\}) = j$인 $v \in V$가 $s$개 이상인 색 $j$가 있다. 앞 항목의 (1)의 (v)에 의해 그런 $v$로 이루어진 원소 $s$개의 집합 $A$가 있고, $A$는 색 $j$로 동질이다. (ii) $|V| \ge k$이면 $A \in \mathscr{P}_k(V)$가 있다. $\mathscr{P}_k(A) = \{A\}$이므로([[subset-of-finite-set|유한집합의 부분집합]]의 2) $A$는 색 $c(A)$로 동질이다. (iii) $|V| \ge s$이면 $A \in \mathscr{P}_s(V)$가 있고, 색이 $1$뿐이므로 $A$는 색 $1$로 동질이다.

(iv) $k = 2$이면 $c$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 쌍의 색칠이고 "동질"의 뜻도 같다. 여러 색의 램지 정리의 (1)의 (iv)에 의해 $N = \operatorname{R}_r(s)$는 (1)의 결론을 만족한다. 거꾸로 $N$이 (1)의 결론을 만족하면 $|V| = N$인 모든 $V$와 모든 쌍의 색칠에 원소가 $s$개인 동질 부분집합이 있으므로, $N$은 그 항목의 뜻으로 모든 $s_i$가 $s$인 $(s_1, \dots, s_r)$ 성질을 갖는다. $\operatorname{R}_r(s)$는 그런 자연수 가운데 가장 작으므로 $N \ge \operatorname{R}_r(s)$이다.
:::

## 예시와 반례

:::example[세 수의 합의 짝홀로 칠하기]
$k = 3$, $r = 2$, $s = 4$라 하고 $V = \{1, 2, 3, 4, 5, 6\}$의 세 원소 부분집합을 그 합이 짝수이면 $1$, 홀수이면 $2$로 칠합시다. 원소가 넷인 $A$가 동질이라고 해 봅시다. $A$의 서로 다른 두 원소 $a$, $b$와 나머지 두 원소 $x$, $y$에 대하여 $a + x + y$와 $b + x + y$의 짝홀이 같으므로 $a$와 $b$의 짝홀도 같습니다. 따라서 $A$의 네 수는 모두 짝수이거나 모두 홀수입니다. 그런데 $V$에는 짝수도 홀수도 셋뿐이므로 그런 $A$는 없습니다. 이때 (1)의 $N$은 $7$ 이상이어야 합니다.
:::

:::example[원소를 칠할 때의 가장 작은 N]
$k = 1$, $r = 3$, $s = 4$이면 (3)의 (i)이 주는 수는 $3 \cdot 3 + 1 = 10$입니다. 이보다 작은 $N$은 쓸 수 없습니다. 원소가 $9$개인 집합을 셋씩 나누어 세 색으로 칠하면 어느 색도 원소를 넷 갖지 않기 때문입니다.
:::

:::counterexample[색의 개수를 정하지 않은 채 N 을 잡기]
$N$은 $k$, $r$, $s$를 모두 정한 뒤에 정해집니다. $k = 2$, $s = 3$에서 $N$ 하나가 모든 $r$에 통한다고 해 봅시다. $|V| = N$이면 $V$의 쌍마다 서로 다른 색을 줄 수 있는 만큼 $r$을 크게 잡습니다. 원소가 셋인 $A$에는 쌍이 셋 있고 색이 모두 다르므로 동질인 $A$가 없습니다. 따라서 그런 $N$은 없습니다.
:::

## 확인 질문

:::check[(1)에서 $s < k$이면 어떤 $N$을 쓸 수 있습니까?]
$N = s$이면 됩니다. $|A| = s < k$이면 $\mathscr{P}_k(A) = \emptyset$이므로 $A$는 모든 색으로 동질입니다. (1)에서 $s \ge k$를 가정한 것은 결론이 거짓이 되기 때문이 아니라, 이 경우에는 색에 대해 말해 주는 것이 없기 때문입니다. (2)에서는 $s_j < k$인 색을 허락했습니다. 그런 색이 하나라도 있고 $V$의 원소가 $s_j$개 이상이면 (2)의 결론은 바로 성립합니다.
:::

:::check[증명에서 콤팩트성을 $\mathbb{N}$이 아니라 $\mathscr{P}_k(\mathbb{N})$에 쓴 까닭은 무엇입니까?]
색을 받는 것이 자연수 하나하나가 아니라 원소가 $k$개인 부분집합이기 때문입니다. 유한 색칠의 콤팩트성은 가산집합의 원소를 칠할 때의 정리이므로, 칠할 대상 전체인 $\mathscr{P}_k(\mathbb{N})$을 $Y$로 두어야 합니다. 그래서 $\mathscr{P}_k(\mathbb{N})$이 가산이라는 사실이 필요합니다. 얻은 유한집합 $Z$도 자연수의 집합이 아니라 부분집합들의 집합이므로, 거기에 나오는 자연수를 $N$ 이하로 가두는 단계가 따로 있습니다.
:::
