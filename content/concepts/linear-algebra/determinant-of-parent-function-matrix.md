---
title: 부모 함수의 행렬의 행렬식
title_en: Determinant of the Matrix of a Parent Function
aliases: [부모 함수, 순환이 없는 부모 함수, parent function, acyclic parent function]
kind: theorem
field: linear-algebra
msc: ["15A15", "05C05"]
level: undergrad
summary: 유한집합의 부분집합 P에서 정의되어 자기 자신으로 가지 않는 함수 g를 부모 함수라 하고, g로 닫힌 공집합 아닌 집합이 없을 때 순환이 없다고 한다. {1, …, m} 위의 부모 함수 g의 행렬 M_g는 i ∈ P이면 i번째 행이 e_i − e_{g(i)}, 아니면 e_i인 행렬이고, 그 행렬식은 g에 순환이 없으면 1, 있으면 0이다. 소행렬도 같은 꼴이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, even-and-odd, well-ordering-principle, mathematical-induction, real-number-arithmetic, real-function-space, power-of-a-real-number, finite-sum-of-vectors, sum-over-a-finite-set, matrix, standard-basis, echelon-form, minor-matrix, determinant, cofactor-expansion, determinant-with-row-sums]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.6 Preparations for the proof, Lemma 5.14.10 과 그 증명, p.235–236 (g.txt:11041–11096); 5.14.7 The Matrix-Tree Theorem: proof, Lemma 5.14.11 과 그 증명, p.237–239 (11129–11258); Lemma 5.14.12 와 그 증명의 Case 1, 각주 69–71, p.239–241 (11261–11334); Lemma 5.14.13 의 둘째 증명 Case 2 의 둘째 문단, p.242 (11403–11409)"
    checked: original
    note: "출처는 이 항목의 행렬을 따로 이름 붙이지 않고, 꼭짓점 집합이 {1, …, n} 인 방향 다중그래프 D 의 Laplacian 에서 r 번째 행과 열을 지운 L_{∼r,∼r} 로 다룬다. Lemma 5.14.11 은 D 에 사이클이 없고, r 에서 나가는 화살이 없으며, r 이 아닌 꼭짓점마다 나가는 화살이 정확히 하나일 때 (b) det(L_{∼r,∼r}) = 1 이라고 진술한다. 이런 D 는 r 이 아닌 꼭짓점 v 에 그 화살의 끝을 대응시키는 부모 함수 g(정의역 P = V − {r}) 와 같은 것이고, 이때 L_{∼r,∼r} 는 이 항목의 (M_g)^{(r,r)} 이다. 출처의 증명은 'rename the vertices r, r + 1, …, n as n, r, …, n − 1' 로 r = n 이 되게 놓고, 꼭짓점마다 고리를 더한 D′ 을 생각한 뒤 라이프니츠 공식(식 (27))의 항 가운데 항등치환의 것만 0 이 아님을 보인다. 이 사이트에는 라이프니츠 공식이 없어서 (3)의 증명은 g 의 상에 없는 번호의 열로 '여인수 전개' 항목의 (1)을 써서 크기에 대한 귀납을 하고, 꼭짓점의 번호를 바꾸는 대신 (2)의 g^{(j)} 로 소행렬의 번호를 옮긴다. 번호를 바꾸면 L_{∼r,∼r} 의 행과 열이 같은 치환으로 바뀌어 행렬식이 그대로라는 것은 Lemma 5.14.13 의 둘째 증명(p.242)이 적는다. Lemma 5.14.10 은 같은 가정에서 D 가 r 로 가는 arborescence 임을 가장 긴 경로를 잡아 보이고, 각주 67 은 경로의 길이가 |V| − 1 을 넘지 않는다는 것으로 가장 긴 경로가 있다고 적는다. Lemma 5.14.12 는 사이클이 있어도 되는 경우를 다루고, 증명의 Case 1 은 사이클 v₁, …, v_m(v_m = v₁) 의 v₁, …, v_{m−1} 번째 행을 더하면 영벡터라고 적는다(각주 69, 70 은 이것을 예로 보인다). 각주 71 은 '공집합이 아닌 어떤 행들의 합이 영벡터이면 행렬은 특이하다' 는 사실을, 그 가운데 한 행을 골라 나머지 행을 그 행에 더하는 행 연산으로 증명한다. (3)의 0 인 경우가 같은 생각이고, 이 항목은 행 연산을 되풀이하는 대신 '행마다 합인 행렬의 행렬식' 항목의 (1)로 한 번에 나눈다. 출처의 사이클 대신 이 항목은 g(C) ⊆ C 인 집합 C 가운데 원소가 가장 적은 것을 잡고, 그 위에서 g 가 전단사임을 (1)의 (iii)으로 보인다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
집합, 부분집합, 함수, 상 $g(C)$, 전단사, 제한 $g|_C$는 [[set]], [[subset]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[adding-or-removing-an-element]]의 것이다. 유한집합, $\{1, \dots, n\}$, 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 행렬, 성분, 행, 열은 [[matrix|행렬]]의 것이고, $e_k \in \mathbb{R}^m$과 그 $q$에서의 값 $e_k(q)$는 [[standard-basis|표준기저]]의 것이며, $s_j$와 소행렬 $A^{(j,k)}$는 [[minor-matrix|소행렬]]의 것이고, 행렬식 $\det$는 [[determinant|행렬식]]의 것이다.

**부모 함수.** $X$가 유한집합이라 하자. $P \subseteq X$이고 $g : P \to X$가 함수이며 모든 $x \in P$에서 $g(x) \ne x$일 때, $g$를 $X$ **위의 부모 함수**(parent function)라 하고 $P$를 그 정의역이라 한다. $P = \emptyset$이면 $g$는 빈 함수이다. $X$ 위의 부모 함수 $g$가 **순환이 없다**(acyclic)는 것은 $g(C) \subseteq C$인 $P$의 공집합이 아닌 부분집합 $C$가 없다는 것이다.

**부모 함수의 행렬.** $m$이 자연수이고 $g$가 $\{1, \dots, m\}$ 위의 부모 함수이며 그 정의역이 $P$라 하자. $i$, $q \in \{1, \dots, m\}$마다 실수를, $q = i$이면 $1$, $i \in P$이고 $q = g(i)$이면 $-1$, 그 밖에는 $0$으로 정한다($i \in P$이면 $g(i) \ne i$이므로 앞의 두 경우는 겹치지 않는다). [[real-function-space|(G)]]와 [[matrix|행렬]]의 (2)에 의해 $(i, q)$ 성분이 이 수인 $m \times m$ 행렬이 하나 있고, 이것을 $g$의 **행렬**이라 하며 $M_g$로 쓴다. 곧 모든 $q$에서
$$
\begin{aligned}
(M_g)_{i,q} &= e_i(q) - e_{g(i)}(q) && (i \in P), \\
(M_g)_{i,q} &= e_i(q) && (i \notin P)
\end{aligned}
$$
이고, $M_g$의 $i$번째 행은 $i \in P$이면 $e_i - e_{g(i)}$, $i \notin P$이면 $e_i$이다.

**소행렬에 맞춘 부모 함수.** $m \ge 2$이고 $g$가 $\{1, \dots, m\}$ 위의 부모 함수이며 그 정의역이 $P$이고 $j \in \{1, \dots, m\}$이라 하자.
$$
\begin{aligned}
&P^{(j)} = \bigl\{\, i \in \{1, \dots, m - 1\} : {} \\
&\qquad s_j(i) \in P,\ g(s_j(i)) \ne j \,\bigr\}
\end{aligned}
$$
로 둔다. $i \in P^{(j)}$이면 $g(s_j(i))$는 $j$가 아닌 $\{1, \dots, m\}$의 원소이므로 [[minor-matrix|소행렬]]의 (1)에 의해 $s_j(i') = g(s_j(i))$인 $i' \in \{1, \dots, m - 1\}$이 정확히 하나 있다. 이 $i'$을 $g^{(j)}(i)$로 써서 함수 $g^{(j)} : P^{(j)} \to \{1, \dots, m - 1\}$을 정한다. $g^{(j)}$는 $g$를 $s_j$로 번호를 옮긴 것이고, $g$를 거듭 적용한 것이 아니다.

다음이 성립한다.

1. (순환) $X$가 유한집합이고 $g$가 정의역이 $P$인 $X$ 위의 부모 함수라 하자.
   - (i) $P = \emptyset$이면 $g$는 순환이 없다.
   - (ii) $g$가 순환이 없고 $X \ne \emptyset$이면 $x \in X - g(P)$인 $x$가 있다.
   - (iii) $g$가 순환이 없지 않으면, $g(C) \subseteq C$인 $P$의 공집합이 아닌 부분집합 $C$ 가운데 원소가 가장 적은 것이 있다. 그런 $C$마다 $g(C) = C$이고, 공역을 $C$로 선언한 제한 $g|_C : C \to C$는 전단사이며, $|C| \ge 2$이다.
2. (소행렬) $m \ge 2$이고 $g$가 정의역이 $P$인 $\{1, \dots, m\}$ 위의 부모 함수이며 $j \in \{1, \dots, m\}$이라 하자.
   - (i) $g^{(j)}$는 정의역이 $P^{(j)}$인 $\{1, \dots, m - 1\}$ 위의 부모 함수이고, 모든 $i \in P^{(j)}$에서 $s_j(g^{(j)}(i)) = g(s_j(i))$이다.
   - (ii) $(M_g)^{(j,j)} = M_{g^{(j)}}$이다.
   - (iii) $g$가 순환이 없으면 $g^{(j)}$도 순환이 없다. $j \notin P$이면 거꾸로 $g^{(j)}$가 순환이 없을 때 $g$도 순환이 없다.
3. (행렬식) $m$이 자연수이고 $g$가 $\{1, \dots, m\}$ 위의 부모 함수이면, $g$가 순환이 없을 때 $\det M_g = 1$이고, 순환이 없지 않을 때 $\det M_g = 0$이다.
4. (정의역 밖의 번호를 지운 소행렬) $m \ge 2$이고 $g$가 정의역이 $P$인 $\{1, \dots, m\}$ 위의 부모 함수이며 $j \in \{1, \dots, m\}$이고 $j \notin P$이면, $g$가 순환이 없을 때 $\det (M_g)^{(j,j)} = 1$이고, 순환이 없지 않을 때 $\det (M_g)^{(j,j)} = 0$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 합과 곱이 정수라는 것과 $2j$가 짝수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, functions, images $g(C)$, bijections and restrictions $g|_C$ are as in the entries on sets, subsets, functions, images and preimages, injections, surjections and bijections, and adding or removing an element. Finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Matrices, entries, rows and columns are as in the entry on matrices; $e_k \in \mathbb{R}^m$ and its value $e_k(q)$ at $q$ are as in the entry on the standard basis; $s_j$ and the minor matrix $A^{(j,k)}$ are as in the entry on minor matrices; and $\det$ is as in the entry on determinants.

**Parent functions.** Let $X$ be a finite set. If $P \subseteq X$ and $g : P \to X$ is a function with $g(x) \ne x$ for all $x \in P$, we call $g$ a **parent function on** $X$ with domain $P$. If $P = \emptyset$, then $g$ is the empty function. A parent function $g$ on $X$ is **acyclic** if there is no nonempty subset $C$ of $P$ with $g(C) \subseteq C$.

**The matrix of a parent function.** Let $m$ be a natural number and $g$ a parent function on $\{1, \dots, m\}$ with domain $P$. For $i$, $q \in \{1, \dots, m\}$ take the number $1$ if $q = i$, $-1$ if $i \in P$ and $q = g(i)$, and $0$ otherwise (the first two cases do not overlap, since $g(i) \ne i$ for $i \in P$). The $m \times m$ matrix with these entries is called the **matrix** of $g$ and written $M_g$. Thus $(M_g)_{i,q} = e_i(q) - e_{g(i)}(q)$ if $i \in P$ and $(M_g)_{i,q} = e_i(q)$ if $i \notin P$; the $i$-th row of $M_g$ is $e_i - e_{g(i)}$ if $i \in P$ and $e_i$ if $i \notin P$.

**The parent function adapted to a minor.** Let $m \ge 2$, let $g$ be a parent function on $\{1, \dots, m\}$ with domain $P$, and let $j \in \{1, \dots, m\}$. Put $P^{(j)} = \{ i \in \{1, \dots, m - 1\} : s_j(i) \in P,\ g(s_j(i)) \ne j \}$. For $i \in P^{(j)}$ the number $g(s_j(i))$ is an element of $\{1, \dots, m\}$ other than $j$, so there is exactly one $i' \in \{1, \dots, m - 1\}$ with $s_j(i') = g(s_j(i))$. Writing $g^{(j)}(i)$ for this $i'$ defines a function $g^{(j)} : P^{(j)} \to \{1, \dots, m - 1\}$. It is $g$ with its labels moved by $s_j$, not an iterate of $g$.

The following hold.

1. (Cycles) Let $X$ be a finite set and $g$ a parent function on $X$ with domain $P$.
   - (i) If $P = \emptyset$, then $g$ is acyclic.
   - (ii) If $g$ is acyclic and $X \ne \emptyset$, then there is some $x \in X - g(P)$.
   - (iii) If $g$ is not acyclic, then among the nonempty subsets $C$ of $P$ with $g(C) \subseteq C$ there is one with the fewest elements. For every such $C$ we have $g(C) = C$, the restriction $g|_C : C \to C$ (with codomain declared to be $C$) is a bijection, and $|C| \ge 2$.
2. (Minors) Let $m \ge 2$, let $g$ be a parent function on $\{1, \dots, m\}$ with domain $P$, and let $j \in \{1, \dots, m\}$.
   - (i) $g^{(j)}$ is a parent function on $\{1, \dots, m - 1\}$ with domain $P^{(j)}$, and $s_j(g^{(j)}(i)) = g(s_j(i))$ for all $i \in P^{(j)}$.
   - (ii) $(M_g)^{(j,j)} = M_{g^{(j)}}$.
   - (iii) If $g$ is acyclic, so is $g^{(j)}$. If $j \notin P$, then conversely $g$ is acyclic whenever $g^{(j)}$ is.
3. (Determinant) If $m$ is a natural number and $g$ is a parent function on $\{1, \dots, m\}$, then $\det M_g = 1$ if $g$ is acyclic and $\det M_g = 0$ if $g$ is not acyclic.
4. (Deleting an index outside the domain) If $m \ge 2$, $g$ is a parent function on $\{1, \dots, m\}$ with domain $P$, $j \in \{1, \dots, m\}$ and $j \notin P$, then $\det (M_g)^{(j,j)} = 1$ if $g$ is acyclic and $\det (M_g)^{(j,j)} = 0$ if $g$ is not acyclic.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1), (L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted facts that sums and products of integers are integers and that $2j$ is even.
:::

## 직관

부모 함수는 사람마다 부모 한 명을 가리키는 족보처럼 생각할 수 있습니다. $P$에 든 원소는 부모를 가리키고, $P$ 밖의 원소는 부모를 가리키지 않는 "맨 위"입니다. 순환이 없다는 것은 부모를 따라 올라가다 제자리로 돌아오는 고리가 없다는 뜻이고, 그 정의는 "부모를 따라가도 빠져나갈 수 없는 집합 $C$가 없다"로 적었습니다.

행렬 $M_g$의 $i$번째 행은 $i$ 자리에 $1$, 부모의 자리에 $-1$을 둡니다. 순환이 없으면 누구의 부모도 아닌 원소 $x$가 있고((1)의 (ii)), 그 열에는 $x$ 자리의 $1$ 하나만 있습니다. 그 열로 전개하면 $x$를 지운 더 작은 족보의 행렬이 남으므로, 크기를 하나씩 줄여 가며 행렬식이 $1$임을 얻습니다. 순환이 있으면 순환을 이루는 원소들의 행을 더할 때 $+1$과 $-1$이 서로 지워져 $0$이 되므로 행렬식이 $0$입니다. 다만 순환 밖에서 순환으로 들어오는 원소까지 넣으면 지워지지 않으므로, 가장 작은 닫힌 집합을 잡습니다((1)의 (iii)).

## 증명

:::idea
(1)의 (ii)는 $g(P) = X$이면 $|X| \le |P| \le |X|$이어서 $P = X$이고 $X$ 자신이 닫힌 집합이 된다는 것이다. (1)의 (iii)은 가장 작은 닫힌 집합 $C$의 상 $g(C)$도 닫혀 있다는 것이다. (2)는 성분을 하나씩 맞춘다. (3)의 $0$은 $C$의 행들의 합이 $0$이라는 것을 [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (1)에 넣고, $1$은 $g$의 상에 없는 $j$의 열로 [[cofactor-expansion|여인수 전개]]하여 (2)로 크기를 줄이는 귀납이다.
:::

:::hint
(1)의 (iii)에서 $D = g(C)$라 하면 $D \subseteq C$이므로 $g(D) \subseteq g(C) = D$입니다. $C$가 가장 작으므로 $|D| \ge |C|$입니다.
:::

:::hint
(3)의 $0$인 경우, $c \in C$의 행은 $C - \{c\}$의 행들의 합에 $-1$을 곱한 것입니다. 행 $c$를 행 $x$의 $-1$배로 바꾼 행렬에는 같은 두 행에 $-1$배를 한 꼴이 들어 있습니다.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을, "행렬식의 (n)"은 [[determinant|행렬식]]의 (n)을, "소행렬의 (n)"은 [[minor-matrix|소행렬]]의 (n)을 뜻한다. 같은 크기의 두 행렬은 [[matrix|행렬]]의 (2)에 의해 모든 성분이 같을 때 같다. 부모 함수의 정의역 $P$는 유한집합 $X$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고 $|P| \le |X|$이다.

**(1)의 증명.** (i) $P = \emptyset$이면 $P$의 공집합이 아닌 부분집합이 없다.

(ii) $X - g(P) = \emptyset$이라 하자. $g(P) \subseteq X$이므로 $g(P) = X$이다. [[image-of-finite-set|유한집합의 상]]의 1에 의해 $|X| = |g(P)| \le |P|$이고 $|P| \le |X|$이므로 $|P| = |X|$이며, 유한집합의 부분집합의 2에 의해 $P = X$이다. 그러면 $C = X$는 $P$의 공집합이 아닌 부분집합이고 $g(C) = X \subseteq C$이므로 $g$는 순환이 없지 않다. 대우를 취하면 (ii)이다.

(iii) $g(C) \subseteq C$인 $P$의 공집합이 아닌 부분집합 $C$의 원소의 개수 전체의 집합을 $N$이라 하자. $g$가 순환이 없지 않으므로 $N$은 공집합이 아니고, $N$의 원소는 $1$ 이상이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $a$가 있다. 따라서 원소가 가장 적은 $C$가 있다.

$C$가 그런 집합이고 $|C| = a$라 하자. $D = g(C)$로 두면 $D \subseteq C \subseteq P$이고, $C$의 원소 $c$에 대하여 $g(c) \in D$이므로 $D \ne \emptyset$이다. $D \subseteq C$이므로 $g(D) \subseteq g(C) = D$이다. 따라서 $|D| \in N$이고 $|D| \ge a = |C|$이다. 유한집합의 상의 1에 의해 $|D| \le |C|$이므로 $|D| = |C|$이고, 유한집합의 부분집합의 2에 의해 $g(C) = D = C$이다. 유한집합의 상의 2에 의해 공역을 $g(C) = C$로 선언한 $g|_C : C \to C$는 전단사이다. $|C| = 1$이면 $C = \{c\}$이고 $g(c) \in C$이므로 $g(c) = c$가 되어 부모 함수의 정의에 어긋난다. 따라서 $|C| \ge 2$이다.

**(2)의 증명.** (i) $i \in P^{(j)}$이고 $i' = g^{(j)}(i)$라 하자. 정의에 의해 $s_j(i') = g(s_j(i))$이다. $i' = i$이면 $g(s_j(i)) = s_j(i)$이고 $s_j(i) \in P$이므로 부모 함수의 정의에 어긋난다. 따라서 $g^{(j)}(i) \ne i$이고, $P^{(j)} \subseteq \{1, \dots, m - 1\}$이므로 $g^{(j)}$는 정의역이 $P^{(j)}$인 $\{1, \dots, m - 1\}$ 위의 부모 함수이다.

(ii) $i$, $l \in \{1, \dots, m - 1\}$이라 하자. 소행렬의 정의에 의해 $((M_g)^{(j,j)})_{i,l} = (M_g)_{s_j(i), s_j(l)}$이다. $l = i$이면 이 성분은 $1$이고, $(M_{g^{(j)}})_{i,i}$도 $1$이다. $l \ne i$라 하자. 소행렬의 (1)에 의해 $s_j(l) \ne s_j(i)$이므로, $M_g$의 정의에 의해 $(M_g)_{s_j(i), s_j(l)}$은 $s_j(i) \in P$이고 $g(s_j(i)) = s_j(l)$일 때 $-1$, 그 밖에는 $0$이다. 이 조건이 성립하면 소행렬의 (1)에 의해 $g(s_j(i)) = s_j(l) \ne j$이므로 $i \in P^{(j)}$이고, $g^{(j)}(i)$의 유일성에 의해 $g^{(j)}(i) = l$이다. 거꾸로 $i \in P^{(j)}$이고 $g^{(j)}(i) = l$이면 $s_j(i) \in P$이고 (i)에 의해 $g(s_j(i)) = s_j(l)$이다. 따라서 이 성분이 $-1$인 것은 정확히 $i \in P^{(j)}$이고 $l = g^{(j)}(i)$일 때이고, 이것은 $(M_{g^{(j)}})_{i,l}$의 정의와 같다.

(iii) $g^{(j)}$가 순환이 없지 않다고 하자. 곧 $g^{(j)}(C') \subseteq C'$인 $P^{(j)}$의 공집합이 아닌 부분집합 $C'$이 있다. $C = s_j(C')$으로 두면 $C$는 공집합이 아니고, $P^{(j)}$의 정의에 의해 $C \subseteq P$이다. $x \in C$이면 $x = s_j(i)$인 $i \in C'$이 있고, (i)에 의해 $g(x) = s_j(g^{(j)}(i))$이며 $g^{(j)}(i) \in C'$이므로 $g(x) \in C$이다. 따라서 $g(C) \subseteq C$이고 $g$는 순환이 없지 않다. 대우를 취하면 첫 문장이다.

$j \notin P$이고 $g$가 순환이 없지 않다고 하자. 곧 $g(C) \subseteq C$인 $P$의 공집합이 아닌 부분집합 $C$가 있다. $j \notin P$이므로 $j \notin C$이다. $C' = \{ i \in \{1, \dots, m - 1\} : s_j(i) \in C \}$로 두자. $C$의 원소 $x$는 $j$가 아니므로 소행렬의 (1)에 의해 $s_j(i) = x$인 $i$가 있고, 따라서 $s_j(C') = C$이며 $C' \ne \emptyset$이다. $i \in C'$이면 $s_j(i) \in C \subseteq P$이고 $g(s_j(i)) \in C$이므로 $g(s_j(i)) \ne j$이다. 따라서 $i \in P^{(j)}$이고, (i)에 의해 $s_j(g^{(j)}(i)) = g(s_j(i)) \in C$이므로 $g^{(j)}(i) \in C'$이다. 곧 $C' \subseteq P^{(j)}$이고 $g^{(j)}(C') \subseteq C'$이므로 $g^{(j)}$는 순환이 없지 않다. 대우를 취하면 둘째 문장이다.

**(3)의 증명: 순환이 없지 않은 경우.** $g$의 정의역을 $P$라 하고, (1)의 (iii)의 원소가 가장 적은 $C$를 잡자. $g(C) = C$, $g|_C : C \to C$는 전단사이고 $|C| \ge 2$이다. $C$의 원소 $c$를 하나 잡는다. $q \in \{1, \dots, m\}$이라 하자. $C \subseteq P$이므로 $x \in C$이면 $(M_g)_{x,q} = e_x(q) - e_{g(x)}(q)$이고, 합의 (4)의 (i)과 합의 (3)을 전단사 $g|_C$에 쓰면
$$
\begin{aligned}
&\sum_{x \in C} (M_g)_{x,q} \\
&\quad = \sum_{x \in C} e_x(q) - \sum_{x \in C} e_{g(x)}(q) \\
&\quad = \sum_{x \in C} e_x(q) - \sum_{y \in C} e_y(q) = 0
\end{aligned}
$$
이다. 합의 (5)의 (ii)를 $E = \{c\}$에 쓰고 합의 (1)의 (iii)과 (4)의 (i)을 쓰면
$$
(M_g)_{c,q} = \sum_{x \in C - \{c\}} \bigl(-(M_g)_{x,q}\bigr)
$$
이다. $x \in C - \{c\}$마다 $q$에서의 값이 $-(M_g)_{x,q}$인 $\mathbb{R}^m$의 원소를 $b(x)$라 하자. [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (1)을 $p = c$, $S = C - \{c\}$에 쓰면, $M_g$의 $c$번째 행을 $b(x)$로 바꾼 행렬을 $B_x$라 할 때 $\det M_g = \sum_{x \in C - \{c\}} \det B_x$이다. $x \in C - \{c\}$를 고정하고, $M_g$의 $c$번째 행을 $M_g$의 $x$번째 행으로 바꾼 행렬을 $B'_x$라 하자. $x \ne c$이고 $B'_x$의 $c$번째 행과 $x$번째 행이 같으므로 행렬식의 (1)의 (ii)에 의해 $\det B'_x = 0$이다. $B_x$는 $c$번째 행을 뺀 모든 행에서 $B'_x$와 같고 $B_x$의 $c$번째 행은 $-1$($B'_x$의 $c$번째 행)이므로, 행렬식의 (7)의 (b)에 의해 $\det B_x = -\det B'_x = 0$이다. 합의 (4)의 (iv)에 의해 $\det M_g = 0$이다.

**(3)의 증명: 순환이 없는 경우.** 자연수 $m$에 대하여 "$\{1, \dots, m\}$ 위의 순환이 없는 부모 함수 $g$마다 $\det M_g = 1$"을 $R(m)$이라 하고 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$m = 1$이라 하자. $g$의 정의역 $P$가 $1$을 품으면 $g(1) \in \{1\}$이므로 $g(1) = 1$이 되어 부모 함수의 정의에 어긋난다. 따라서 $P = \emptyset$이고 $M_g$의 하나뿐인 성분은 $1$이며, 행렬식의 (2)에 의해 $\det M_g = 1$이다.

$R(m)$을 가정하고 $g$가 $\{1, \dots, m + 1\}$ 위의 순환이 없는 부모 함수이며 그 정의역이 $P$라 하자. (1)의 (ii)에 의해 $j \notin g(P)$인 $j \in \{1, \dots, m + 1\}$이 있다. $i \ne j$이면 $(M_g)_{i,j}$가 $-1$이려면 $i \in P$이고 $g(i) = j$여야 하는데 $j \notin g(P)$이므로 $(M_g)_{i,j} = 0$이다. 또 $(M_g)_{j,j} = 1$이다. $m + 1 \ge 2$이므로 [[cofactor-expansion|여인수 전개]]의 (1)을 $k = j$에 쓰면 $\det M_g$는 $i$번째 항이 $(M_g)_{i,j} \cdot (-1)^{i+j} \det (M_g)^{(i,j)}$인 길이 $m + 1$인 실수의 열의 합이다. $i \ne j$인 항은 $0$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 이 합은 $j$번째 항 $(-1)^{2j} \det (M_g)^{(j,j)}$이다. $2j$는 짝수이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 $(-1)^{2j} = 1$이다. (2)의 (ii)에 의해 $(M_g)^{(j,j)} = M_{g^{(j)}}$이고, (2)의 (i), (iii)에 의해 $g^{(j)}$는 $\{1, \dots, m\}$ 위의 순환이 없는 부모 함수이므로 $R(m)$에 의해 $\det M_{g^{(j)}} = 1$이다. 따라서 $\det M_g = 1$이고 $R(m + 1)$이 성립한다.

**(4)의 증명.** (2)의 (ii)에 의해 $\det (M_g)^{(j,j)} = \det M_{g^{(j)}}$이고, (2)의 (i)과 (3)에 의해 이것은 $g^{(j)}$가 순환이 없으면 $1$, 아니면 $0$이다. $j \notin P$이므로 (2)의 (iii)에 의해 $g^{(j)}$가 순환이 없는 것은 정확히 $g$가 순환이 없을 때이다.
:::

## 예시와 반례

:::example[순환이 없는 부모 함수와 그 소행렬]
$m = 3$, $P = \{1, 2\}$, $g(1) = 2$, $g(2) = 3$이라 합시다. $g(C) \subseteq C$인 공집합이 아닌 $C \subseteq P$를 찾아보면, $1 \in C$이면 $2 \in C$이고 $2 \in C$이면 $3 \in C$인데 $3 \notin P$이므로 그런 $C$는 없습니다. 곧 $g$는 순환이 없고
$$
M_g = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}
$$
의 행렬식은 (3)대로 $1$입니다. $g(P) = \{2, 3\}$이므로 (1)의 (ii)의 $x$는 $1$이고, 첫째 열은 $e_1$입니다. $j = 3 \notin P$로 (4)를 보면 $P^{(3)} = \{1\}$이고($s_3(2) = 2$이지만 $g(2) = 3$이므로 $2 \notin P^{(3)}$), $g^{(3)}(1) = 2$이며
$$
(M_g)^{(3,3)} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = M_{g^{(3)}}
$$
의 행렬식은 $1$입니다.
:::

:::example[서로를 가리키는 두 원소]
$m = 3$, $P = \{1, 2\}$, $g(1) = 2$, $g(2) = 1$이면 $C = \{1, 2\}$에서 $g(C) = C$이므로 $g$는 순환이 없지 않습니다.
$$
M_g = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
의 첫째 행과 둘째 행을 더하면 영벡터이고, 행렬식은 $0$입니다. $(M_g)^{(3,3)}$도 행렬식이 $1 \cdot 1 - (-1)(-1) = 0$이어서 (4)와 맞습니다.
:::

:::counterexample[순환 밖에서 순환으로 들어오는 원소가 있을 때]
$m = 3$, $P = \{1, 2, 3\}$, $g(1) = 2$, $g(2) = 1$, $g(3) = 1$이라 합시다. $C = \{1, 2, 3\}$은 $g(C) = \{1, 2\} \subseteq C$이어서 닫혀 있지만 $g(C) \ne C$이고, $C$의 세 행
$$
\begin{aligned}
&(1, -1, 0) + (-1, 1, 0) + (-1, 0, 1) \\
&\quad = (-1, 0, 1)
\end{aligned}
$$
을 더하면 영벡터가 아닙니다. 원소가 가장 적은 닫힌 집합은 $\{1, 2\}$이고, 그 두 행을 더하면 영벡터이므로 $\det M_g = 0$입니다. (1)의 (iii)에서 가장 작은 $C$를 잡는 까닭이 이것입니다.
:::

## 확인 질문

:::check[P = {1, …, m} 이면 g 는 순환이 없을 수 있는가?]
없습니다. $C = P = \{1, \dots, m\}$으로 두면 $g(C) \subseteq \{1, \dots, m\} = C$이고 $C \ne \emptyset$이므로 $g$는 순환이 없지 않습니다. (3)에 의해 이때 $\det M_g = 0$이고, 실제로 모든 행의 성분의 합이 $1 - 1 = 0$이어서 모든 값이 $1$인 벡터가 $M_g$에 곱해져 $0$이 됩니다.
:::

:::check[(4)에서 j ∉ P 라는 가정이 필요한 곳은?]
(2)의 (iii)의 둘째 문장, 곧 $g^{(j)}$가 순환이 없으면 $g$도 순환이 없다는 방향입니다. $m = 2$, $P = \{1, 2\}$, $g(1) = 2$, $g(2) = 1$, $j = 2$이면 $P^{(2)} = \emptyset$이어서 $g^{(2)}$는 빈 함수로 순환이 없고 $\det (M_g)^{(2,2)} = \det (1) = 1$이지만, $g$는 순환이 없지 않습니다.
:::
