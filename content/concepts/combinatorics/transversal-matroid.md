---
title: 횡단 매트로이드
title_en: Transversal Matroid
aliases: [횡단 매트로이드, 부분 횡단, 배정 매트로이드, transversal matroid, partial transversal, matroid of a set system, matroid of partial transversals]
kind: definition
field: combinatorics
msc: ["05B35", "05D15"]
level: undergrad
summary: 유한집합 E 의 부분집합의 유한 열이 주어졌을 때, 원소마다 그것이 속하는 집합의 번호를 서로 다르게 배정할 수 있는 부분집합을 부분 횡단이라 한다. 부분 횡단 전체는 E 위의 매트로이드를 이룬다. 이것은 이분 그래프에서 매칭으로 덮을 수 있는 한쪽 꼭짓점의 집합들이기도 하다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, graph, bipartite-graph, matching-and-hall-theorem, matroid, loops-and-parallel-elements]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 4, Example 4.9, p.13"
    checked: original
    note: "부분 횡단을 단사 φ : I → {1, …, m} 으로 정하고 그 전체를 독립집합으로 하는 매트로이드를 횡단 매트로이드라 한다. 원소를 사람, 번호를 일로 보는 설명도 이 예에 있다. 매트로이드가 된다는 것의 증명은 없다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.3 Examples 의 4 (Matchings), p.113; p.115 의 첫머리 목록"
    checked: original
    note: "이분 그래프의 한쪽 꼭짓점의 부분집합 가운데 매칭으로 덮이는 것 전체로 횡단 매트로이드를 정한다. (2)는 이 정의와 앞의 정의가 같은 매트로이드를 준다는 것이다. 매트로이드가 된다는 것의 증명은 없다. p.115 에는 매칭으로 덮이는 극대 부분집합의 크기가 모두 같다는 것이 기저의 크기가 같다는 사실의 한 경우로 적혀 있다."
  - ref: nelson-matroid-lean
    loc: "WIP/Transversal.lean:13–17 (정의), 249 (matroid_of_transversals_finite), 423 (균등 매트로이드가 횡단 매트로이드임)"
    checked: original
    note: "유한 개의 유한집합의 부분 횡단이 매트로이드를 이룬다는 형식 증명과 (3)에 해당하는 사실이 있다. 이 저장소에서 아직 다듬는 중인 폴더의 파일이다. 이 항목은 (1)을 두 배정의 일치하는 곳을 가장 많게 잡는 논법으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립, 균등 매트로이드 $U_{k,n}$은 [[matroid]]의 것이고, 고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 것이다. 함수와 단사는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], 그래프와 변은 [[graph|그래프]], 이분할은 [[bipartite-graph|이분 그래프]], 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. $m = 0$이면 $\{1, \dots, m\} = \emptyset$이다.

$E$는 유한집합이고 $m \ge 0$은 정수이며, $\mathcal{A} = (A_1, \dots, A_m)$은 $E$의 부분집합의 길이 $m$인 열이다. 같은 집합이 여러 번 나와도 되고 공집합이 있어도 된다.

**부분 횡단.** $I \subseteq E$에 대하여, 모든 $e \in I$에서 $e \in A_{\varphi(e)}$인 단사 $\varphi : I \to \{1, \dots, m\}$을 $\mathcal{A}$에 관한 $I$의 **배정**이라 한다. $I$의 배정이 있으면 $I$를 $\mathcal{A}$의 **부분 횡단**(partial transversal)이라 한다.

**횡단 매트로이드.** $E$와 $\mathcal{A}$의 부분 횡단 전체의 모임의 쌍을 $M[\mathcal{A}]$로 쓴다. 아래 (1)에 의해 이것은 매트로이드이다. 이것을 $\mathcal{A}$의 **횡단 매트로이드**(transversal matroid)라 한다.

다음이 성립한다.

1. (매트로이드) $M[\mathcal{A}]$는 $E$ 위의 매트로이드이다. $M[\mathcal{A}]$의 독립집합의 크기는 $m$ 이하이고, $e \in E$가 고리인 것은 정확히 어떤 $j$에서도 $e \in A_j$가 아닐 때이다.
2. (매칭으로 보기) $P = \{(e, 0) : e \in E\}$, $Q = \{(j, 1) : 1 \le j \le m\}$이라 하고 $P \cup Q \ne \emptyset$이라 하자. 꼭짓점 집합이 $P \cup Q$이고 변의 집합이
   $$
   \begin{aligned}
   \bigl\{\{(e, 0), (j, 1)\} :{} & 1 \le j \le m, \\
   & e \in A_j\bigr\}
   \end{aligned}
   $$
   인 그래프를 $G_{\mathcal{A}}$라 하면 $(P, Q)$는 $G_{\mathcal{A}}$의 이분할이다. $I \subseteq E$가 $\mathcal{A}$의 부분 횡단인 것은 정확히, 모든 $e \in I$에서 $(e, 0)$이 $N$의 어떤 변에 속하는 $G_{\mathcal{A}}$의 매칭 $N$이 있을 때이다.
3. (균등 매트로이드) $0 \le k \le |E|$이고 $m = k$, $A_1 = \dots = A_k = E$이면, $M[\mathcal{A}]$의 독립집합은 크기가 $k$ 이하인 $E$의 부분집합이다. 특히 $U_{k,n}$은 횡단 매트로이드이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets, independent sets and the uniform matroids $U_{k,n}$ are as in the entry on matroids, and loops are as in the entry on loops and parallel elements. Functions and injections, graphs and edges, bipartitions and matchings are as in their entries. The number of elements of a finite set $A$ is written $|A|$. If $m = 0$, then $\{1, \dots, m\} = \emptyset$.

Let $E$ be a finite set, let $m \ge 0$ be an integer, and let $\mathcal{A} = (A_1, \dots, A_m)$ be a sequence of length $m$ of subsets of $E$. The same set may occur several times, and the empty set may occur.

**Partial transversal.** For $I \subseteq E$, an injection $\varphi : I \to \{1, \dots, m\}$ with $e \in A_{\varphi(e)}$ for every $e \in I$ is called an **assignment** of $I$ with respect to $\mathcal{A}$. If $I$ has an assignment, then $I$ is called a **partial transversal** of $\mathcal{A}$.

**Transversal matroid.** The pair of $E$ and the collection of all partial transversals of $\mathcal{A}$ is written $M[\mathcal{A}]$. By (1) below it is a matroid. It is called the **transversal matroid** of $\mathcal{A}$.

The following hold.

1. (Matroid) $M[\mathcal{A}]$ is a matroid on $E$. The independent sets of $M[\mathcal{A}]$ have size at most $m$, and $e \in E$ is a loop exactly when $e \in A_j$ for no $j$.
2. (In terms of matchings) Let $P = \{(e, 0) : e \in E\}$ and $Q = \{(j, 1) : 1 \le j \le m\}$, and suppose $P \cup Q \ne \emptyset$. Let $G_{\mathcal{A}}$ be the graph with vertex set $P \cup Q$ and edge set
   $$
   \begin{aligned}
   \bigl\{\{(e, 0), (j, 1)\} :{} & 1 \le j \le m, \\
   & e \in A_j\bigr\}.
   \end{aligned}
   $$
   Then $(P, Q)$ is a bipartition of $G_{\mathcal{A}}$. A subset $I \subseteq E$ is a partial transversal of $\mathcal{A}$ exactly when there is a matching $N$ of $G_{\mathcal{A}}$ such that $(e, 0)$ belongs to some edge of $N$ for every $e \in I$.
3. (Uniform matroids) If $0 \le k \le |E|$, $m = k$ and $A_1 = \dots = A_k = E$, then the independent sets of $M[\mathcal{A}]$ are the subsets of $E$ of size at most $k$. In particular, $U_{k,n}$ is a transversal matroid.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and its part 4 (the greatest element of a set of integers that is bounded above).
:::

## 직관

$E$의 원소를 사람, 번호 $1, \dots, m$을 일로 보고 $A_j$를 일 $j$를 할 수 있는 사람의 모임이라 합시다. 부분 횡단은 모두에게 동시에 서로 다른 일을 줄 수 있는 사람들의 모임입니다. 누가 어느 일을 맡는지는 묻지 않고, 그렇게 나누어 줄 수 있는지만 묻습니다.

(ㄷ)이 말하는 것은 이렇습니다. 일을 줄 수 있는 두 모임 $I$, $J$가 있고 $J$가 더 크면, $J$의 어떤 사람을 $I$에 받아들여도 여전히 모두에게 일을 줄 수 있습니다. 이때 이미 있던 사람의 일을 바꾸어야 할 수도 있습니다. 증명은 두 모임의 배정을 되도록 비슷하게 맞추어 두고 시작하는 것으로 이 어려움을 피합니다. $J$ 쪽에서만 쓰는 일이 하나는 있는데, 그 일을 맡은 사람이 이미 $I$에도 있다면 그 사람에게 $I$에서도 그 일을 주어 두 배정을 더 비슷하게 만들 수 있기 때문입니다.

독립집합이 매칭 자체가 아니라 매칭이 덮는 한쪽 꼭짓점의 집합이라는 데 주의합니다. 변의 집합으로서의 매칭은 매트로이드를 이루지 않습니다.

## 증명

:::idea
$|I| < |J|$이면 $J$의 배정이 쓰는 번호 가운데 $I$의 배정이 쓰지 않는 것이 있다. 두 배정이 일치하는 원소의 개수가 가장 많은 짝을 잡으면, 그 번호를 쓰는 $J$의 원소는 $I$에 있을 수 없다. 그 원소를 $I$에 더한다.
:::

:::hint
$I$의 배정 $\varphi$와 $J$의 배정 $\psi$에서 $\psi(J)$와 $\varphi(I)$의 원소의 개수를 견주어 보십시오.
:::

:::hint
$\psi(e) = j$이고 $j$가 $\varphi$의 값이 아닌데 $e \in I$라면, $\varphi$의 $e$에서의 값을 $j$로 바꾸어도 배정입니까? 두 배정이 일치하는 곳은 어떻게 됩니까?
:::

:::proof
**(1)의 증명.** (ㄱ): 빈 함수는 $\emptyset$의 배정이다. (ㄴ): $J$의 배정을 $I \subseteq J$로 제한하면 $I$의 배정이다.

(ㄷ): $I$, $J$가 부분 횡단이고 $|I| < |J|$라 하자. $I$의 배정 $\varphi$와 $J$의 배정 $\psi$의 짝마다 일치하는 원소의 개수
$$
|\{e \in I \cap J : \varphi(e) = \psi(e)\}|
$$
는 $|I|$ 이하인 정수이다. 이 정수가 가장 큰 짝 $(\varphi, \psi)$를 잡는다. $\varphi$와 $\psi$가 단사이므로 $|\varphi(I)| = |I| < |J| = |\psi(J)|$이고([[image-of-finite-set|유한집합의 상]]의 (2)), 따라서 $\psi(J)$는 $\varphi(I)$의 부분집합이 아니다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $j \in \psi(J) - \varphi(I)$를 잡고 $\psi(e) = j$인 $e \in J$를 잡는다. $e \in A_j$이다.

$e \in I$라고 가정하자. $j \notin \varphi(I)$이므로 $\varphi(e) \ne j = \psi(e)$이다. $e$에서의 값이 $j$이고 $I$의 나머지 원소에서 $\varphi$와 값이 같은 함수 $\varphi' : I \to \{1, \dots, m\}$은 $j \notin \varphi(I)$이므로 단사이고 $e \in A_j$이므로 $I$의 배정이다. $\varphi'$과 $\psi$는 $\varphi$와 $\psi$가 일치하는 원소 모두와 $e$에서 일치하므로 일치하는 원소의 개수가 하나 더 많다. 이것은 $(\varphi, \psi)$를 잡은 것에 모순이다.

따라서 $e \in J - I$이다. $e$에서의 값이 $j$이고 $I$에서 $\varphi$와 값이 같은 함수 $I \cup \{e\} \to \{1, \dots, m\}$은 단사이고 $I \cup \{e\}$의 배정이다. 곧 $I \cup \{e\}$는 부분 횡단이다.

배정은 $I$에서 원소가 $m$개인 집합으로의 단사이므로 $|I| \le m$이다. $\{e\}$의 배정이 있는 것은 $e \in A_j$인 $j$가 있는 것과 같으므로 고리에 관한 말이 성립한다.

**(2)의 증명.** $P$와 $Q$의 원소는 둘째 성분이 다르므로 $P \cap Q = \emptyset$이다. 모든 변은 $P$의 원소 하나와 $Q$의 원소 하나로 이루어지므로 $(P, Q)$는 이분할이다. $\varphi$가 $I$의 배정이면 $N = \{\{(e, 0), (\varphi(e), 1)\} : e \in I\}$는 변의 집합이고, $\varphi$가 단사이므로 $N$의 서로 다른 두 변은 공통인 꼭짓점을 갖지 않는다. 곧 $N$은 매칭이고 $e \in I$마다 $(e, 0)$은 $N$의 변에 속한다. 거꾸로 그런 매칭 $N$이 있으면, $e \in I$마다 $(e, 0)$이 속하는 $N$의 변은 하나뿐이다([[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)). 그 변의 다른 끝을 $(\varphi(e), 1)$이라 하면 $e \in A_{\varphi(e)}$이다. $e \ne e'$이고 $\varphi(e) = \varphi(e')$이면 $N$의 서로 다른 두 변이 $(\varphi(e), 1)$을 공통으로 가져 모순이므로 $\varphi$는 단사이다. 따라서 $I$는 부분 횡단이다.

**(3)의 증명.** (1)에 의해 부분 횡단의 크기는 $k$ 이하이다. $I \subseteq E$이고 $|I| \le k$이면 $I$에서 $\{1, \dots, |I|\}$로의 전단사를 $\{1, \dots, k\}$로의 함수로 본 것이 $I$의 배정이다. $E = \{1, \dots, n\}$으로 두면 $U_{k,n}$을 얻는다.
:::

## 예시와 반례

:::example[두 묶음에서 하나씩]
$E = \{1, 2, 3, 4\}$, $\mathcal{A} = (\{1, 2\}, \{3, 4\})$이면 부분 횡단은 $\{1, 2\}$에서 많아야 하나, $\{3, 4\}$에서 많아야 하나를 고른 집합입니다. 집합들이 서로소이면 배정은 원소마다 하나로 정해져 있습니다.
:::

:::example[배정을 바꾸어야 하는 경우]
$E = \{1, 2, 3\}$, $\mathcal{A} = (\{1, 2\}, \{2, 3\})$이라 합시다. $\{2\}$의 배정으로 $\varphi(2) = 1$을 잡았다면, 여기에 $1$을 더하려 할 때 $1$이 맡을 수 있는 번호 $1$이 이미 쓰였습니다. 그러나 $\varphi(2)$를 $2$로 바꾸면 $\{1, 2\}$의 배정이 됩니다. 크기가 $2$인 부분집합이 모두 부분 횡단이므로 $M[\mathcal{A}] = U_{2,3}$입니다. $(E, E)$로도 같은 매트로이드를 얻으므로 매트로이드가 $\mathcal{A}$를 정하지는 않습니다.
:::

:::counterexample[매칭의 변의 집합은 매트로이드를 이루지 않는다]
꼭짓점 $1, 2, 3, 4$를 차례로 이은 그래프에서 매칭을 변의 집합으로 봅시다. $I = \{\{2, 3\}\}$과 $J = \{\{1, 2\}, \{3, 4\}\}$는 매칭이지만, $J$의 어느 변을 $I$에 더해도 공통인 꼭짓점이 생겨 매칭이 아닙니다. (ㄷ)이 성립하지 않습니다. 매칭이 덮는 한쪽 꼭짓점의 집합을 보면 이런 일이 없다는 것이 (1)과 (2)입니다.
:::

## 확인 질문

:::check[$m = 0$이면 $M[\mathcal{A}]$는 어떤 매트로이드인가?]
$\{1, \dots, m\}$이 공집합이므로 배정이 있는 것은 $\emptyset$뿐입니다. 독립집합이 $\emptyset$ 하나이고 모든 원소가 고리입니다.
:::

:::check[$M[\mathcal{A}]$의 랭크가 $m$보다 작을 수 있는가?]
있습니다. $A_j = \emptyset$인 $j$가 있으면 그 번호는 쓸 수 없고, $\mathcal{A} = (\{1\}, \{1\})$처럼 집합은 둘이지만 배정할 원소가 하나뿐일 수도 있습니다. (1)이 말하는 것은 랭크가 $m$ 이하라는 것뿐입니다.
:::
