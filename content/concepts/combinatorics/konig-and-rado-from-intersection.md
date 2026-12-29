---
title: 쾨니그의 정리와 라도의 정리
title_en: König's Theorem and Rado's Theorem from Matroid Intersection
aliases: [라도의 정리, 라도-홀 정리, 독립 횡단, 횡단 매트로이드의 랭크, Rado's theorem, Rado-Hall theorem, independent transversal, rank of a transversal matroid]
kind: theorem
field: combinatorics
msc: ["05B35", "05C70", "05D15"]
level: undergrad
summary: 매트로이드 교집합 정리에서 이분 그래프의 쾨니그의 정리와 라도의 정리를 얻는다. 라도의 정리는 집합들에서 하나씩 서로 다른 원소를 골라 독립집합을 만들 수 있는 것이, 어느 몇 개의 합집합도 랭크가 그 개수 이상인 것과 같다는 것이다. 모자라는 경우에 고를 수 있는 가장 큰 개수의 식과 횡단 매트로이드의 랭크도 함께 얻고, 홀의 정리는 그 특별한 경우이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, graph, bipartite-graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path, vertex-cover, konig-matching-theorem, matroid, rank-function-of-a-matroid, transversal-matroid, minors-of-a-matroid, minors-of-linear-graphic-transversal, direct-sum-of-matroids, matroid-intersection-theorem]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Theorem 4.10 (Rado), p.13"
    checked: original
    note: "(3)의 진술이 증명 없이 있다. 이 항목은 매트로이드 교집합 정리에서 (2)를 거쳐 증명한다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Intersection.lean:155 (rado_necessary), 182–211 (주석 안의 rado_sufficient), 213–218 (주석 안의 rado_iff)"
    checked: original
    note: "집합들이 바탕 집합의 분할인 경우를 다룬다. 155번 줄은 라도의 정리의 조건이 필요하다는 쪽의 형식 증명이다. 충분하다는 쪽과 라도의 정리는 앞 판의 Lean 으로 쓴 증명이 주석으로 남아 있고, 분할 매트로이드와 매트로이드 교집합 정리에서 얻는다. (3)의 증명과 같은 생각이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.1 Theorem 4.1.1, p.72–73; 4.2 Theorem 4.2.1, p.74–76; 4.5 Theorem 4.5.4–4.5.6, p.88"
    checked: original
    note: "Theorem 4.1.1 이 (4)의 (ii)의 홀의 정리이고 Theorem 4.2.1 은 (4)의 (i)에서 X 가 E 인 경우이다. 둘 다 집합의 개수에 관한 귀납으로 증명한다. Theorem 4.5.6 은 (1)의 쾨니그의 정리이고 교대 경로를 찾는 알고리즘에서 얻는다. p.72 의, 같은 두 원소의 집합 셋이 대표를 갖지 못하는 예는 예시 '모자라는 배정'과 같은 발상이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.4 Theorem 8.4.6, 8.4.7, p.349; 9.5 p.389–390"
    checked: original
    note: "Theorem 8.4.6 이 (1)의 쾨니그의 정리이고, Theorem 8.4.7 은 이분 그래프에서 홀의 정리와 쾨니그의 정리를 함께 주는 부등식으로 (4)의 (i)에서 X 가 E 인 경우와 같은 식이다. 출처는 9.5 절에서 최대 흐름과 최소 절단으로 증명하고, 여기서는 매트로이드 교집합 정리에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립, 자유 매트로이드는 [[matroid]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 공통 독립집합은 [[matroid-intersection-theorem|매트로이드 교집합 정리]], 분할 매트로이드는 [[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]], 배정, 부분 횡단, 횡단 매트로이드 $M[\mathcal{A}]$는 [[transversal-matroid|횡단 매트로이드]]의 것이다. 이분할은 [[bipartite-graph|이분 그래프]], 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]], 최대 매칭은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]], 최소 꼭짓점 덮개는 [[vertex-cover|꼭짓점 덮개]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다.

$M$은 매트로이드이고 $E$는 $M$의 바탕 집합이며, $m \ge 0$은 정수이고 $\mathcal{A} = (A_1, \dots, A_m)$은 $E$의 부분집합의 열이다. $J \subseteq \{1, \dots, m\}$에 대하여 $A_J$를 $j \in J$인 $A_j$들의 합집합으로 두고, $A_\emptyset = \emptyset$으로 한다. 다음이 성립한다.

1. (쾨니그의 정리) $G$가 [[graph|그래프]]이고 $(P, Q)$가 $G$의 이분할이면, $|N| = |C|$인 $G$의 매칭 $N$과 꼭짓점 덮개 $C$가 있다. 이때 $N$은 최대 매칭이고 $C$는 최소 꼭짓점 덮개이다.
2. (독립인 부분 횡단의 크기) $M$의 독립집합이면서 $\mathcal{A}$의 부분 횡단인 집합의 크기의 가장 큰 값은, $J$가 $\{1, \dots, m\}$의 부분집합 전체를 움직일 때
   $$
   r_M(A_J) + m - |J|
   $$
   의 가장 작은 값과 같다.
3. (라도의 정리) $\{e_1, \dots, e_m\}$이 $M$에서 독립이고 모든 $j$에서 $e_j \in A_j$인 서로 다른 $e_1, \dots, e_m \in E$가 있는 것은 정확히, 모든 $J \subseteq \{1, \dots, m\}$에서 $r_M(A_J) \ge |J|$일 때이다.
4. (횡단 매트로이드의 랭크와 홀의 정리)
   - (i) $X \subseteq E$이면 $M[\mathcal{A}]$에서 $X$의 랭크는, $J$가 $\{1, \dots, m\}$의 부분집합 전체를 움직일 때 $|X \cap A_J| + m - |J|$의 가장 작은 값과 같다.
   - (ii) 모든 $j$에서 $e_j \in A_j$인 서로 다른 $e_1, \dots, e_m \in E$가 있는 것은 정확히, 모든 $J \subseteq \{1, \dots, m\}$에서 $|A_J| \ge |J|$일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3), 그리고 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)과 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Matroids, ground sets, independent sets and free matroids are as in the entry on matroids; the rank $r_M$, common independent sets, partition matroids, and assignments, partial transversals and the transversal matroid $M[\mathcal{A}]$ are as in their entries. Bipartitions, matchings, maximum matchings and minimum vertex covers are as in the entries on graphs. The number of elements of a finite set $A$ is written $|A|$.

Let $M$ be a matroid with ground set $E$, let $m \ge 0$ be an integer, and let $\mathcal{A} = (A_1, \dots, A_m)$ be a sequence of subsets of $E$. For $J \subseteq \{1, \dots, m\}$, let $A_J$ be the union of the $A_j$ with $j \in J$, and let $A_\emptyset = \emptyset$. The following hold.

1. (König's theorem) If $G$ is a graph and $(P, Q)$ is a bipartition of $G$, then there are a matching $N$ and a vertex cover $C$ of $G$ with $|N| = |C|$. In this case $N$ is a maximum matching and $C$ is a minimum vertex cover.
2. (Size of an independent partial transversal) The largest size of a set that is both an independent set of $M$ and a partial transversal of $\mathcal{A}$ is equal to the smallest value of
   $$
   r_M(A_J) + m - |J|
   $$
   as $J$ ranges over all subsets of $\{1, \dots, m\}$.
3. (Rado's theorem) There are distinct $e_1, \dots, e_m \in E$ such that $\{e_1, \dots, e_m\}$ is independent in $M$ and $e_j \in A_j$ for every $j$ exactly when $r_M(A_J) \ge |J|$ for every $J \subseteq \{1, \dots, m\}$.
4. (Rank of a transversal matroid and Hall's theorem)
   - (i) If $X \subseteq E$, then the rank of $X$ in $M[\mathcal{A}]$ is equal to the smallest value of $|X \cap A_J| + m - |J|$ as $J$ ranges over all subsets of $\{1, \dots, m\}$.
   - (ii) There are distinct $e_1, \dots, e_m \in E$ with $e_j \in A_j$ for every $j$ exactly when $|A_J| \ge |J|$ for every $J \subseteq \{1, \dots, m\}$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7), (L1)–(L3), and also items 3 (least element of a set of integers bounded below) and 4 (greatest element of a set of integers bounded above) of that entry.
:::

## 직관

홀의 정리는 사람마다 서로 다른 일을 줄 수 있는지를 묻습니다. 라도의 정리는 여기에 조건을 하나 더합니다. 고른 것들이 서로 다르기만 해서는 안 되고 독립이어야 합니다. 예를 들어 벡터의 유한집합 몇 개에서 벡터를 하나씩 골라 일차독립이 되게 할 수 있을까요? 어느 $k$개의 집합이든 합쳐서 생성하는 공간의 차원이 $k$ 이상이어야 한다는 것은 분명히 필요합니다. 라도의 정리는 이것으로 충분하다고 말합니다. 개수를 세던 자리에 랭크가 들어갔을 뿐입니다.

증명은 "누구를 어느 집합의 대표로 뽑았는가"를 원소와 번호의 쌍으로 적는 것에서 시작합니다. 쌍의 모임에 규칙이 둘 있습니다. 하나는 뽑힌 원소들이 서로 다르고 독립이라는 것이고, 다른 하나는 번호마다 대표가 하나까지라는 것입니다. 두 규칙이 각각 매트로이드이므로 교집합 정리가 답을 줍니다.

쾨니그의 정리도 같은 모양입니다. 변의 집합 위에 왼쪽 꼭짓점의 규칙과 오른쪽 꼭짓점의 규칙을 놓으면 공통 독립집합이 매칭이고, 바탕 집합을 둘로 나누는 것이 꼭짓점 덮개를 줍니다. 모자라는 만큼을 적은 (2)의 식은 정리가 실패할 때에도 몇 개까지 고를 수 있는지를 알려 줍니다.

## 증명

:::idea
$S = \{(e, j) : 1 \le j \le m,\ e \in A_j\}$ 위에 두 매트로이드를 놓는다. 하나에서 $Y \subseteq S$의 랭크는 첫째 성분의 집합의 $r_M$이고, 다른 하나는 번호마다 하나까지인 분할 매트로이드이다. 교집합 정리가 주는 $Y$에서 $J$를, $S - Y$에 나타나지 않는 번호의 집합으로 잡는다.
:::

:::hint
변의 집합을 $F$와 나머지로 나누고, $F$의 변의 $P$ 쪽 끝과 나머지 변의 $Q$ 쪽 끝을 모으면 무엇이 됩니까?
:::

:::hint
$Y \subseteq S$에 나타나는 첫째 성분의 집합을 $\pi(Y)$라 하면, $\pi(Y \cap Z)$와 $\pi(Y) \cap \pi(Z)$는 어떤 관계입니까?
:::

:::proof
**(1)의 증명.** $D$를 $G$의 변 전체의 집합이라 하자. 변마다 $P$에 속하는 끝과 $Q$에 속하는 끝이 하나씩 있다. $p \in P$마다 $p$를 끝으로 갖는 변의 집합을 잡으면 이것들은 서로소이고 합집합이 $D$이다. 각 조각에서 하나까지 고르는 분할 매트로이드를 $M_P$라 하고, $Q$로 똑같이 만든 것을 $M_Q$라 하자. $M_P$와 $M_Q$의 공통 독립집합은 서로 다른 두 변이 끝을 함께 갖지 않는 변의 집합, 곧 매칭이다. [[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]]의 (5)에 의해 $M_P$에서 $F \subseteq D$의 랭크는 $F$의 변의 끝인 $P$의 원소의 개수이고, $M_Q$에서도 같다.

[[matroid-intersection-theorem|매트로이드 교집합 정리]]의 (2)에 의해, $|N|$이 $M_P$에서 $F$의 랭크와 $M_Q$에서 $D - F$의 랭크의 합과 같은 매칭 $N$과 $F \subseteq D$가 있다. $C$를 $F$의 변의 끝인 $P$의 원소와 $D - F$의 변의 끝인 $Q$의 원소를 모은 집합이라 하자. $P \cap Q = \emptyset$이므로 $|C| = |N|$이다. 모든 변은 $F$나 $D - F$에 속하므로 끝 하나가 $C$에 있다. 곧 $C$는 꼭짓점 덮개이다. [[vertex-cover|꼭짓점 덮개]]의 (3)에 의해 $N$은 최대 매칭이고 $C$는 최소 꼭짓점 덮개이다. 이것은 [[konig-matching-theorem|쾨니그의 정리]]의 (1)이다.

**(2)의 증명.** *한쪽 부등식.* $I$가 $M$의 독립집합이고 $\mathcal{A}$의 부분 횡단이며 $\varphi$가 $I$의 배정이라 하자. $J \subseteq \{1, \dots, m\}$이면 $|I \cap A_J| \le r_M(A_J)$이다. $e \in I - A_J$이면 $e \in A_{\varphi(e)}$이므로 $\varphi(e) \notin J$이고, $\varphi$가 단사이므로 $|I - A_J| \le m - |J|$이다. 따라서 $|I| \le r_M(A_J) + m - |J|$이다.

*두 매트로이드.* $S = \{(e, j) : 1 \le j \le m,\ e \in A_j\}$라 하고 $Y \subseteq S$에 나타나는 첫째 성분의 집합을 $\pi(Y)$라 하자. $\rho(Y) = r_M(\pi(Y))$가 랭크의 세 조건([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (2)의 (i)–(iii))을 만족함을 확인한다. $0 \le \rho(Y) \le |\pi(Y)| \le |Y|$이다. $Y \subseteq Z$이면 $\pi(Y) \subseteq \pi(Z)$이므로 $\rho(Y) \le \rho(Z)$이다. $\pi(Y \cup Z) = \pi(Y) \cup \pi(Z)$이고 $\pi(Y \cap Z) \subseteq \pi(Y) \cap \pi(Z)$이므로
$$
\begin{aligned}
&\rho(Y \cup Z) + \rho(Y \cap Z) \\
&\quad \le r_M\bigl(\pi(Y) \cup \pi(Z)\bigr) \\
&\qquad + r_M\bigl(\pi(Y) \cap \pi(Z)\bigr) \\
&\quad \le \rho(Y) + \rho(Z)
\end{aligned}
$$
이다. 따라서 같은 항목의 (4)에 의해 랭크 함수가 $\rho$인 $S$ 위의 매트로이드 $M_1$이 있다. $Y$가 $M_1$에서 독립인 것은 $r_M(\pi(Y)) = |Y|$인 것이고, 이것은 $|\pi(Y)| = |Y|$이고 $\pi(Y)$가 $M$에서 독립인 것이다. $M_2$는 $j$마다 둘째 성분이 $j$인 쌍을 하나까지 고르는 분할 매트로이드라 하자.

$Y$가 공통 독립집합이면 $Y$의 서로 다른 두 쌍은 첫째 성분도 다르고 둘째 성분도 다르다. 따라서 $e \in \pi(Y)$에 $(e, j) \in Y$인 $j$를 대응시키는 함수는 $\pi(Y)$의 배정이고, $\pi(Y)$는 $M$에서 독립인 크기 $|Y|$의 부분 횡단이다.

*다른 쪽 부등식.* [[matroid-intersection-theorem|매트로이드 교집합 정리]]의 (2)에 의해, $|Y|$가 $\rho(Z)$와 $M_2$에서 $S - Z$의 랭크의 합과 같은 공통 독립집합 $Y$와 $Z \subseteq S$가 있다. $S - Z$에 둘째 성분으로 나타나지 않는 번호의 집합을 $J$라 하자. $M_2$에서 $S - Z$의 랭크는 $S - Z$에 나타나는 번호의 개수 $m - |J|$이다. $j \in J$이고 $e \in A_j$이면 $(e, j) \in Z$이므로 $A_J \subseteq \pi(Z)$이다. 따라서
$$
\begin{aligned}
|\pi(Y)| &= |Y| \\
&= r_M(\pi(Z)) + m - |J| \\
&\ge r_M(A_J) + m - |J|
\end{aligned}
$$
이다. 앞의 한쪽 부등식과 함께 이 부등식은 등식이고, $\pi(Y)$의 크기가 가장 큰 값이며 이 $J$에서의 값이 가장 작은 값이다.

**(3)의 증명.** 이런 $e_1, \dots, e_m$이 있으면 $\{e_1, \dots, e_m\}$은 크기가 $m$이고 $e_j$에 $j$를 배정한 독립인 부분 횡단이다. 거꾸로 크기가 $m$인 독립인 부분 횡단의 배정은 전단사이므로 $j$에 배정된 원소를 $e_j$로 두면 된다. 부분 횡단의 크기는 $m$ 이하이므로, (2)에 의해 이것이 있는 것은 모든 $J$에서 $r_M(A_J) + m - |J| \ge m$, 곧 $r_M(A_J) \ge |J|$인 것과 같다.

**(4)의 증명.** (i): $X \cap A_J$는 $j \in J$인 $A_j \cap X$들의 합집합이다. [[minors-of-linear-graphic-transversal|선형, 그래프, 횡단 매트로이드의 마이너]]의 (3)의 (i)과 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (1)의 (i)에 의해, $M[\mathcal{A}]$에서 $X$의 랭크는 $X$의 부분집합의 열 $(A_1 \cap X, \dots, A_m \cap X)$의 부분 횡단의 크기의 가장 큰 값이다. $X$ 위의 자유 매트로이드에 (2)를 쓰면 된다. 자유 매트로이드에서 집합의 랭크는 크기이다.

(ii): $E$ 위의 자유 매트로이드에 (3)을 쓰면 된다.
:::

## 예시와 반례

:::example[평면의 벡터 묶음에서 고르기]
$\mathbb{R}^2$의 벡터 $v_1 = (1, 0)$, $v_2 = (2, 0)$, $v_3 = (0, 1)$의 선형 매트로이드에서 $A_1 = \{1, 2\}$, $A_2 = \{1, 2, 3\}$이라 합시다. $r(A_1) = 1$, $r(A_2) = 2$, $r(A_1 \cup A_2) = 2$이므로 라도의 조건이 성립하고, $e_1 = 1$, $e_2 = 3$이 실제로 독립인 선택입니다. $e_1 = 1$, $e_2 = 2$는 서로 다르지만 독립이 아닙니다.
:::

:::counterexample[홀의 조건만으로는 독립인 선택이 없다]
같은 벡터에서 $A_1 = A_2 = \{1, 2\}$이면 $|A_1 \cup A_2| = 2$이므로 서로 다른 대표를 고를 수 있습니다. 그러나 $r(A_1 \cup A_2) = 1 < 2$이므로 독립인 대표는 고를 수 없습니다. (2)의 식에서 $J = \{1, 2\}$의 값이 $1 + 2 - 2 = 1$이므로 하나까지만 고를 수 있습니다.
:::

:::example[모자라는 배정]
$E = \{1, 2, 3\}$이고 $A_1 = A_2 = A_3 = \{1\}$, $A_4 = \{2, 3\}$이면 $J = \{1, 2, 3\}$에서 $|A_J| + 4 - 3 = 2$입니다. 부분 횡단의 가장 큰 크기는 $2$이고 $\{1, 2\}$가 그런 것입니다. 세 집합이 $1$ 하나를 다투므로 둘이 모자랍니다.
:::

## 확인 질문

:::check[(2)의 식에서 $J = \emptyset$과 $J = \{1, \dots, m\}$은 어떤 상한을 주는가?]
$J = \emptyset$이면 $m$, 곧 집합의 개수가 상한입니다. $J = \{1, \dots, m\}$이면 합집합 전체의 랭크가 상한입니다. 나머지 $J$는 두 상한을 섞은 것입니다.
:::

:::check[두 매트로이드 $M_1$과 $M_2$ 가운데 어느 것이 $A_1, \dots, A_m$에 같은 집합이 여러 번 나오는 것을 처리하는가?]
바탕 집합 $S$ 자체입니다. $A_1 = A_2$여도 $(e, 1)$과 $(e, 2)$는 다른 원소입니다. $M_1$은 $e$를 두 번 쓰지 못하게 하고 $M_2$는 번호를 두 번 쓰지 못하게 합니다.
:::
