---
title: 매트로이드의 직합과 분할 매트로이드
title_en: Direct Sums of Matroids and Partition Matroids
aliases: [매트로이드의 직합, 분할 매트로이드, direct sum of matroids, partition matroid]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 바탕 집합이 서로소인 두 매트로이드를 나란히 놓은 것이 직합이다. 랭크는 더해지고, 기저와 플랫은 하나씩 골라 합친 것이며, 회로는 두 쪽의 회로를 모은 것이다. 직합은 쌍대, 제한, 축약과 잘 어울린다. 한 원소를 직합으로 떼어 낼 수 있는 것은 정확히 고리이거나 쌍대고리일 때이다. 집합을 조각으로 나누고 조각마다 고를 수 있는 개수를 정하면 분할 매트로이드가 된다.
requires: [set, subset, set-operations, power-set, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, order-properties-of-reals, sum-over-a-finite-set, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, dual-matroid, minors-of-a-matroid]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "5.2 Direct sums of matroids, p.16–17; 5.3 Duality, p.17"
    checked: original
    note: "랭크의 합으로 직합을 정하고 기저, 회로, 플랫을 적는다((1), (2)). 고리와 쌍대고리를 떼어 낼 수 있다는 것은 Proposition 5.3 에 있다((4)의 한쪽). 직합이 쌍대와 어울린다는 것은 5.3 의 p.17 에 있다((3)의 (i)). 증명은 짧은 말이거나 없다. 그래프 매트로이드의 직합이 서로소인 그래프의 합집합에 해당한다는 p.16 의 말은 예시 '한 점에서 만나는 두 삼각형'과 겹친다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.4 Basic constructions, Proposition/Definition 7.4.5, p.116; 7.5 Direct sums and connectivity, p.117"
    checked: original
    note: "독립집합으로 직합을 정한다. 여기의 정의와 같다. p.117 에는 그래프의 매트로이드의 직합이 서로소인 합집합의 매트로이드라는 것과, 고리가 없는 그래프의 매트로이드가 직합으로 나뉘지 않는 것이 그래프가 2-연결인 것과 같다는 것이 있다. 예시 '한 점에서 만나는 두 삼각형'의 그래프는 2-연결이 아닌 경우이다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Sum.lean:263 (disjointSum) 과 그 뒤의 보조정리"
    checked: original
    note: "바탕 집합이 서로소인 두 매트로이드의 직합의 독립집합과 기저를 형식 증명한다. (1), (2)의 (i)에 해당한다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.3 (직합)"
    checked: original
    note: "독립집합의 합집합으로 직합을 정한다. 여기의 정의와 같다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Graphic.lean:315 (cycleMatroid_disjointSum)"
    checked: original
    note: "꼭짓점을 많아야 하나 함께 갖고 변이 서로소인 두 그래프의 합집합의 매트로이드가 두 매트로이드의 직합이라는 형식 증명이다. 예시 '한 점에서 만나는 두 삼각형'이 그 한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립과 조건 (ㄱ), (ㄴ), (ㄷ)은 [[matroid]], 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리와 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 것이다. 쌍대 $M^{*}$는 [[dual-matroid|쌍대 매트로이드]], 제한 $M|_F$, 삭제 $M - A$, 축약 $M/A$는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓰고, 수의 합 $\sum$은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 정수 $a$, $b$에 대하여 $a \le b$이면 $\min(a, b) = a$, 아니면 $\min(a, b) = b$이다.

$M_1$과 $M_2$는 매트로이드이고, 바탕 집합 $E_1$과 $E_2$는 $E_1 \cap E_2 = \emptyset$을 만족한다고 하자. $E = E_1 \cup E_2$로 둔다.

**직합.** $E$와, $I \cap E_1$이 $M_1$에서 독립이고 $I \cap E_2$가 $M_2$에서 독립인 $I \subseteq E$ 전체의 모임의 쌍을 $M_1 \oplus M_2$로 쓰고 $M_1$과 $M_2$의 **직합**(direct sum)이라 한다. 벡터공간이나 가군의 직합과는 다른 것이다.

다음이 성립한다. 아래에서 $A \subseteq E$이고 $M = M_1 \oplus M_2$이다.

1. (매트로이드와 랭크) $M$은 $E$ 위의 매트로이드이고
   $$
   \begin{aligned}
   r_M(A) &= r_{M_1}(A \cap E_1) \\
   &\quad + r_{M_2}(A \cap E_2)
   \end{aligned}
   $$
   이다.
2. (기저, 회로, 폐포)
   - (i) $M$의 기저는 $M_1$의 기저 $B_1$과 $M_2$의 기저 $B_2$에 대한 $B_1 \cup B_2$이다.
   - (ii) $M$의 회로는 $M_1$의 회로와 $M_2$의 회로이다.
   - (iii) $\operatorname{cl}_M(A) = \operatorname{cl}_{M_1}(A \cap E_1) \cup \operatorname{cl}_{M_2}(A \cap E_2)$이다. $A$가 $M$의 플랫인 것은 정확히 $A \cap E_1$이 $M_1$의 플랫이고 $A \cap E_2$가 $M_2$의 플랫일 때이다.
3. (쌍대, 제한, 축약)
   - (i) $(M_1 \oplus M_2)^{*} = M_1^{*} \oplus M_2^{*}$이다.
   - (ii) $M|_A = M_1|_{A \cap E_1} \oplus M_2|_{A \cap E_2}$이고 $M/A = M_1/(A \cap E_1) \oplus M_2/(A \cap E_2)$이다. 특히 $M|_{E_1} = M_1$이고 $M/E_1 = M_2$이다.
4. (고리와 쌍대고리를 떼어 내기) $N$이 매트로이드이고 $e$가 $N$의 바탕 집합의 원소라 하자. $N = N|_{\{e\}} \oplus (N - \{e\})$인 것은 정확히 $e$가 $N$의 고리이거나 쌍대고리일 때이다.
5. (분할 매트로이드) $m \ge 0$은 정수이고 $S$는 유한집합이며, $S_1, \dots, S_m$은 $i \ne j$이면 $S_i \cap S_j = \emptyset$이고 합집합이 $S$인 부분집합의 열이고, $k_1, \dots, k_m \ge 0$은 정수라 하자. $S_i$ 가운데 공집합이 있어도 된다. $m = 0$이면 $S = \emptyset$이다. $S$와, 모든 $i$에서 $|I \cap S_i| \le k_i$인 $I \subseteq S$ 전체의 모임의 쌍은 $S$ 위의 매트로이드이다. 이것을 **분할 매트로이드**(partition matroid)라 한다. $X \subseteq S$의 랭크는
   $$
   \sum_{i=1}^{m} \min\bigl(|X \cap S_i|, k_i\bigr)
   $$
   이다. 특히 $k_1, \dots, k_m$이 모두 $1$이면 $X$의 랭크는 $X \cap S_i \ne \emptyset$인 $i$의 개수이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Matroids, ground sets, independent sets and the conditions (ㄱ), (ㄴ), (ㄷ) are as in the entry on matroids; bases and $r(M)$, circuits, the rank $r_M$, the closure $\operatorname{cl}_M$ and flats, loops and coloops are as in their entries. The dual $M^{*}$, the restriction $M|_F$, the deletion $M - A$ and the contraction $M/A$ are as in their entries. The number of elements of a finite set $A$ is written $|A|$, and the sum $\sum$ of numbers is as in the entry on sums over a finite set. For integers $a$, $b$ we put $\min(a, b) = a$ if $a \le b$, and $\min(a, b) = b$ otherwise.

Let $M_1$ and $M_2$ be matroids whose ground sets $E_1$ and $E_2$ satisfy $E_1 \cap E_2 = \emptyset$. Put $E = E_1 \cup E_2$.

**Direct sum.** The pair of $E$ and the collection of all $I \subseteq E$ such that $I \cap E_1$ is independent in $M_1$ and $I \cap E_2$ is independent in $M_2$ is written $M_1 \oplus M_2$ and called the **direct sum** of $M_1$ and $M_2$. It is different from the direct sum of vector spaces or modules.

The following hold. Below, $A \subseteq E$ and $M = M_1 \oplus M_2$.

1. (Matroid and rank) $M$ is a matroid on $E$, and
   $$
   \begin{aligned}
   r_M(A) &= r_{M_1}(A \cap E_1) \\
   &\quad + r_{M_2}(A \cap E_2)
   \end{aligned}.
   $$
2. (Bases, circuits, closure)
   - (i) The bases of $M$ are the sets $B_1 \cup B_2$ for the bases $B_1$ of $M_1$ and $B_2$ of $M_2$.
   - (ii) The circuits of $M$ are the circuits of $M_1$ and the circuits of $M_2$.
   - (iii) $\operatorname{cl}_M(A) = \operatorname{cl}_{M_1}(A \cap E_1) \cup \operatorname{cl}_{M_2}(A \cap E_2)$. $A$ is a flat of $M$ exactly when $A \cap E_1$ is a flat of $M_1$ and $A \cap E_2$ is a flat of $M_2$.
3. (Dual, restriction, contraction)
   - (i) $(M_1 \oplus M_2)^{*} = M_1^{*} \oplus M_2^{*}$.
   - (ii) $M|_A = M_1|_{A \cap E_1} \oplus M_2|_{A \cap E_2}$ and $M/A = M_1/(A \cap E_1) \oplus M_2/(A \cap E_2)$. In particular, $M|_{E_1} = M_1$ and $M/E_1 = M_2$.
4. (Splitting off loops and coloops) Let $N$ be a matroid and let $e$ be an element of its ground set. Then $N = N|_{\{e\}} \oplus (N - \{e\})$ exactly when $e$ is a loop or a coloop of $N$.
5. (Partition matroids) Let $m \ge 0$ be an integer, let $S$ be a finite set, let $S_1, \dots, S_m$ be a sequence of subsets with $S_i \cap S_j = \emptyset$ for $i \ne j$ and with union $S$, and let $k_1, \dots, k_m \ge 0$ be integers. Some of the $S_i$ may be empty. If $m = 0$, then $S = \emptyset$. The pair of $S$ and the collection of all $I \subseteq S$ with $|I \cap S_i| \le k_i$ for every $i$ is a matroid on $S$. It is called a **partition matroid**. The rank of $X \subseteq S$ is
   $$
   \sum_{i=1}^{m} \min\bigl(|X \cap S_i|, k_i\bigr).
   $$
   In particular, if $k_1, \dots, k_m$ are all $1$, then the rank of $X$ is the number of $i$ with $X \cap S_i \ne \emptyset$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3). That the order of the integers agrees with the order of the real numbers is (10) of the entry on order properties of the reals.
:::

## 직관

두 매트로이드를 서로 아무 상관 없이 나란히 놓은 것이 직합입니다. 한쪽에서 무엇을 골랐는지가 다른 쪽의 선택을 전혀 제한하지 않습니다. 그래서 랭크는 더해지고, 가장 큰 선택은 양쪽에서 가장 큰 선택을 하나씩 합친 것입니다. 회로는 서로를 막는 최소의 모임인데, 서로 상관없는 두 쪽에 걸쳐 있을 까닭이 없으므로 한쪽에만 있습니다.

그래프로 말하면 만나지 않는 두 그래프를 한 장에 그린 것이고, 벡터로 말하면 서로 다른 좌표를 쓰는 두 묶음의 벡터를 모은 것입니다.

고리는 언제 보아도 고를 수 없는 원소이고 쌍대고리는 언제나 골라도 되는 원소입니다. 어느 쪽이든 나머지 원소와 상관이 없으므로 떼어 놓을 수 있습니다. 그 밖의 원소는 어떤 회로에 다른 원소와 함께 들어 있으므로 떼어 놓을 수 없습니다.

분할 매트로이드는 반마다 대표를 몇 명까지 뽑을 수 있는지 정해 둔 것입니다. 조각마다 균등 매트로이드를 하나씩 놓은 것과 같습니다. 이분 그래프의 매칭은 변의 집합 위의 두 분할 매트로이드, 곧 왼쪽 꼭짓점마다 하나와 오른쪽 꼭짓점마다 하나라는 두 규칙에서 함께 독립인 집합입니다.

## 증명

:::idea
독립의 조건이 두 쪽에서 따로 정해지므로 모든 것이 두 쪽의 것을 합친 꼴이다. 랭크의 식을 먼저 얻고 나머지는 랭크로 확인한다.
:::

:::hint
$|I| < |J|$이면 $|I \cap E_1| < |J \cap E_1|$이거나 $|I \cap E_2| < |J \cap E_2|$입니다.
:::

:::hint
(4)에서 직합의 랭크 식을 적고, 삭제와 축약이 같을 조건과 견주어 보십시오.
:::

:::proof
$E_1 \cap E_2 = \emptyset$이므로 $X \subseteq E$이면 $|X| = |X \cap E_1| + |X \cap E_2|$이다([[disjoint-union-count]]의 (1)).

**(1)의 증명.** (ㄱ)과 (ㄴ)은 $M_1$과 $M_2$의 것에서 나온다. $I$, $J$가 직합에서 독립이고 $|I| < |J|$이면 $|I \cap E_i| < |J \cap E_i|$인 $i \in \{1, 2\}$가 있다. $M_i$의 (ㄷ)에 의해 $(I \cap E_i) \cup \{e\}$가 $M_i$에서 독립인 $e \in (J \cap E_i) - I$가 있다. $I \cup \{e\}$와 다른 쪽 바탕 집합의 교집합은 $I$의 것과 같으므로 $I \cup \{e\}$는 직합에서 독립이다. 따라서 $M$은 매트로이드이다.

$A$의 부분집합인 $M$의 독립집합은 $A \cap E_1$의 부분집합인 $M_1$의 독립집합 $I_1$과 $A \cap E_2$의 부분집합인 $M_2$의 독립집합 $I_2$를 따로 골라 합친 것이다. 크기 $|I_1| + |I_2|$의 가장 큰 값은 각각의 가장 큰 값의 합이다.

**(2)의 증명.** (i): $M$의 독립집합 $B$가 기저인 것은 $|B| = r_M(E) = r(M_1) + r(M_2)$인 것이다. $|B \cap E_1| \le r(M_1)$이고 $|B \cap E_2| \le r(M_2)$이므로, 이것은 두 부등식이 모두 등식인 것, 곧 $B \cap E_1$과 $B \cap E_2$가 각각 기저인 것이다.

(ii): $C$가 $M_1$의 회로이면 $C \cap E_1 = C$는 $M_1$에서 종속이므로 $C$는 $M$에서 종속이고, $C$와 다른 $C$의 부분집합은 $M_1$에서 독립이므로 $M$에서 독립이다. 따라서 $C$는 $M$의 회로이다. $M_2$에서도 같다. 거꾸로 $C$가 $M$의 회로이면 어떤 $i$에서 $C \cap E_i$가 $M_i$에서 종속이고, $C \cap E_i$는 $M_i$의 회로 $C'$을 품는다([[circuits-of-a-matroid|매트로이드의 회로]]의 (1)). $C' \subseteq C$이고 둘 다 $M$의 회로이므로 $C = C'$이다.

(iii): $e \in E_1$이면 (1)에 의해
$$
\begin{aligned}
&r_M(A \cup \{e\}) - r_M(A) \\
&\quad = r_{M_1}\bigl((A \cap E_1) \cup \{e\}\bigr) \\
&\qquad - r_{M_1}(A \cap E_1)
\end{aligned}
$$
이므로, $e \in \operatorname{cl}_M(A)$인 것은 $e \in \operatorname{cl}_{M_1}(A \cap E_1)$인 것이다. $E_2$에서도 같다. 플랫에 관한 말은 $\operatorname{cl}_M(A) = A$를 $E_1$과 $E_2$에서 각각 적은 것이다.

**(3)의 증명.** (i): (2)의 (i)에 의해 $M^{*}$의 기저는 $E - (B_1 \cup B_2) = (E_1 - B_1) \cup (E_2 - B_2)$ 꼴의 집합 전부이고, 이것은 $M_1^{*} \oplus M_2^{*}$의 기저 전부이다. 기저 전체의 집합이 같은 두 매트로이드는 같다([[bases-of-a-matroid|매트로이드의 기저]]의 (4)).

(ii): 제한에 관한 식은 독립집합을 견주면 나온다. $X \subseteq E - A$라 하고 $A_i = A \cap E_i$, $X_i = X \cap E_i$라 하자. (1)에 의해 $M/A$에서 $X$의 랭크는
$$
\begin{aligned}
&r_{M_1}(X_1 \cup A_1) - r_{M_1}(A_1) \\
&\quad + r_{M_2}(X_2 \cup A_2) - r_{M_2}(A_2)
\end{aligned}
$$
이고, 이것은 오른쪽 직합에서 $X$의 랭크이다. $A = E_1$로 두면 $M|_{E_1}$은 $M_1$과 바탕 집합이 $\emptyset$인 매트로이드의 직합이므로 $M_1$이고, $M/E_1$은 바탕 집합이 $\emptyset$인 매트로이드와 $M_2$의 직합이므로 $M_2$이다.

**(4)의 증명.** $N' = N|_{\{e\}} \oplus (N - \{e\})$라 하고 $X$를 $N$의 바탕 집합의 부분집합으로서 $e \notin X$인 것이라 하자. (1)에 의해 $r_{N'}(X) = r_N(X)$이고 $r_{N'}(X \cup \{e\}) = r_N(\{e\}) + r_N(X)$이다. 따라서 $N' = N$인 것은 이런 모든 $X$에서 $r_N(X \cup \{e\}) - r_N(\{e\}) = r_N(X)$인 것, 곧 $N/\{e\} = N - \{e\}$인 것이다. [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (5)의 (ii)에 의해 이것은 $e$가 고리이거나 쌍대고리인 것과 같다.

**(5)의 증명.** $m$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $m = 0$이면 $S = \emptyset$이고 독립집합은 $\emptyset$뿐이므로 매트로이드이며 랭크는 $0$, 곧 빈 합이다. $m \ge 1$이라 하고 $S' = S_1 \cup \dots \cup S_{m-1}$이라 하자. 귀납 가정에 의해 $S_1, \dots, S_{m-1}$과 $k_1, \dots, k_{m-1}$의 분할 매트로이드 $P'$이 있다. $S_m$의 부분집합 가운데 크기가 $k_m$ 이하인 것을 독립이라 하면 (ㄱ), (ㄴ), (ㄷ)이 성립한다. (ㄷ)은 $|I| < |J| \le k_m$이면 $J - I$의 아무 원소나 $I$에 더해도 크기가 $k_m$ 이하라는 것이다. 이 매트로이드를 $P''$이라 하면 $P''$에서 $Y \subseteq S_m$의 랭크는 $\min(|Y|, k_m)$이다. $S' \cap S_m = \emptyset$이고 $P' \oplus P''$의 독립집합은 모든 $i$에서 $|I \cap S_i| \le k_i$인 $I$이므로, (1)에 의해 이것은 매트로이드이고 랭크는 식대로이다. $k_i = 1$이면 $\min(|X \cap S_i|, 1)$은 $X \cap S_i \ne \emptyset$일 때 $1$, 아닐 때 $0$이다.
:::

## 예시와 반례

:::example[두 묶음에서 하나씩 고르기]
$S_1 = \{1, 2\}$, $S_2 = \{3, 4\}$이고 $k_1 = k_2 = 1$이면 기저는 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$입니다. 두 묶음 위의, 크기 $1$ 이하가 독립인 매트로이드의 직합입니다. 회로는 $\{1, 2\}$와 $\{3, 4\}$이고, 플랫은 각 묶음에서 $\emptyset$이나 전체를 골라 합친 $\emptyset$, $\{1, 2\}$, $\{3, 4\}$, $S$ 넷입니다.
:::

:::example[한 점에서 만나는 두 삼각형]
삼각형 두 개가 꼭짓점 하나를 함께 가진 그래프 $G$의 매트로이드 $M(G)$는 두 삼각형의 그래프 매트로이드의 직합입니다. 사이클이 두 삼각형뿐이기 때문입니다. 두 삼각형을 떼어 놓은 그래프의 매트로이드와 동형입니다. 매트로이드는 두 그래프가 한 점에서 붙어 있는지 떨어져 있는지를 구별하지 못합니다.
:::

:::counterexample[고리가 아니라는 것만으로는 떼어 낼 수 없다]
$U_{1,2}$에서 $e = 1$을 봅시다. $U_{1,2}|_{\{1\}}$과 $U_{1,2} - \{1\}$은 각각 원소가 하나이고 그 원소가 독립인 매트로이드이므로, 직합에서는 $\{1, 2\}$가 독립입니다. $U_{1,2}$에서는 종속이므로 둘은 다릅니다. $1$은 고리도 쌍대고리도 아닙니다.
:::

## 확인 질문

:::check[자유 매트로이드는 직합으로 어떻게 적히는가?]
원소가 하나이고 그 원소가 독립인 매트로이드를 원소마다 하나씩 놓고 모두 직합한 것입니다. 모든 원소가 쌍대고리이므로 (4)로 하나씩 떼어 낼 수 있습니다.
:::

:::check[$M_1 \oplus M_2$에서 $E_1$의 원소와 $E_2$의 원소를 함께 포함하는 회로가 있는가?]
없습니다. (2)의 (ii)에 의해 회로는 $E_1$의 부분집합이거나 $E_2$의 부분집합입니다.
:::
