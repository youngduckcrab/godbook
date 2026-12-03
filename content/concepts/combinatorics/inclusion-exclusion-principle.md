---
title: 포함배제 원리
title_en: Principle of Inclusion-Exclusion
aliases: [포함과 배제의 원리, 포함-배제 원리, 포함배제 공식, principle of inclusion-exclusion, inclusion-exclusion formula, PIE, sieve formula]
kind: theorem
field: combinatorics
msc: ["05A15", "05A19"]
level: undergrad
summary: 집합 X 의 부분집합 A₁, …, Aₙ 에서, 첨자의 부분집합 J 마다 J 의 모든 A_j 에 드는 원소의 집합 A_J 를 두면, 원소마다 부호 (−1)^|J| 를 붙여 센 합은 그 원소가 어느 A_i 에도 들지 않을 때 1, 아니면 0 이다. 이로부터 어느 A_i 에도 들지 않는 원소의 개수와 합집합의 원소의 개수를 |A_J| 들로 나타낸다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, image-and-preimage, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, number-groups, finite-sums-in-a-ring, binomial-coefficient, prime-power-divisors, finite-sum-of-vectors, sum-over-a-finite-set, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, binomial-coefficient-identities]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.3 Non-Disjoint Outcomes, 소절 The Principle of Inclusion/Exclusion, Theorem 3.3.5, source/sec_counting-non-disjoint.ptx:491–501, Theorem 3.3.7, 524–544, 문단 546–559, Example 3.3.8, 562–595, 문단 597–608, Reading Questions 2번, 742–749; 소절 Counting with Venn Diagrams, Example 3.3.4, 310–454; 3.3 Additional Exercises 1번, source/exercises/counting-non-disjoint.ptx:6–32; 3.8 Advanced Counting Using PIE, 소절 PIE for Multisets, source/sec_counting-advPIE.ptx:189, 231–235"
    checked: original
    note: "출처 Theorem 3.3.5 는 두 유한집합의 |A ∪ B| = |A| + |B| − |A ∩ B| 이고, 이것은 추상대수의 disjoint-union-count 의 (3)과 같은 등식이다. Theorem 3.3.7 은 세 유한집합의 합집합의 원소의 개수이고 이 항목의 (5)와 같다. 출처는 Theorem 3.3.7 을 증명하지 않고 바로 뒤 문단(546–559)에서 두 번, 세 번 센 원소를 빼고 더하는 까닭을 말로 설명한다. 그 문단의 '세 집합 모두에 든 원소는 세 번 더해지고 세 번 빠져 아직 세어지지 않았다'는 설명은 반례 '마지막 항을 빠뜨린 셈'과 같은 내용이고, Example 3.3.8(562–595)의 풀이도 수 30 으로 같은 셈을 한다. Reading Questions 2번(742–749)은 PIE 가 세 집합의 교집합의 크기를 빼지 않고 더하는 까닭을 묻는데, 반례 '마지막 항을 빠뜨린 셈'이 답하는 물음이다. 문단 597–608 은 이 과정을 Principle of Inclusion/Exclusion(PIE)이라 부르고 네 집합의 식을 적은 뒤 다섯 집합 이상의 식은 적지 않으며, 세 집합보다 많을 때의 PIE 는 실제로는 예컨대 두 집합의 교집합의 크기가 모두 같아 계산이 간단해질 때만 쓴다고 적는다(607). 이것은 (4)와 같은 발상이다. 3.8 Advanced Counting Using PIE 의 소절 PIE for Multisets 첫 문단(source/sec_counting-advPIE.ptx:189)도 세 집합의 식을 다시 적고, 문단 231–235 는 네 집합 이상에서는 식을 적지 않고 더하고 빼기를 되풀이한다는 원리만 말로 적은 뒤, 그 절의 문제들에서는 같은 개수의 집합의 교집합이 모두 크기가 같아 집합의 개수별로 묶어 조합의 수를 곱하면 된다고 한다. 이것도 (4)와 같은 발상이다. 일반 n 의 진술과 증명은 출처에 없고(원본 전체를 검색어 'any number of sets', 'n sets', 'A_n', 'inclusion/exclusion', 'PIE' 로 찾아 나온 곳을 모두 읽었다), 이 항목의 (1)–(4)는 Guichard 를 따른다. Example 3.3.4 는 시험에서 세 과목의 낙제자 수를 교집합의 크기로 주고 벤 다이어그램으로 각 영역을 센다. 예시 '세 집합의 합집합'은 세 집합의 교집합의 크기로 합집합을 세는 같은 발상이다. Additional Exercises 1번은 세 집합과 그 교집합의 원소의 개수로 |(A ∪ C) − B| 를 구하게 한다. 확인 질문 '세 집합이 모두 원소를 10 개 갖고, 어느 두 집합의 교집합도 원소를 3 개, 세 집합의 교집합이 원소를 1 개 가지면 합집합은 원소를 몇 개 갖는가?'는 교집합의 원소의 개수로 합집합의 원소의 개수를 구하는 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.1 The Inclusion-Exclusion Formula, Theorem 2.1.2, p.46–47; Corollary 2.1.3, 식 (2.1.1), p.47; Example 2.1.1, p.45–46; 1.3 Binomial coefficients, 식 (1.3.1), p.18"
    checked: original
    note: "출처 Theorem 2.1.2 는 S 의 부분집합 A_1, …, A_n 에서 |A_1^c ∩ ⋯ ∩ A_n^c| = Σ_{I⊆[n]} (−1)^{|I|} |⋂_{j∈I} A_j| 이고 ⋂_{j∈∅} A_j = S 로 둔다. 이 항목의 (3)의 (i)의 첫 등식과 같다(이 항목은 집합족의 교집합 기호 대신 A_J 를 조건으로 정의하고, 여집합의 교집합 대신 X − U 를 쓴다). 출처의 증명은 원소 x 가 정확히 k 개의 A_i 에 들면 오른쪽에서 1 − k + C(k, 2) − ⋯ = Σ_{i=0}^{k} (−1)^i C(k, i) 번 세어지고 이것이 식 (1.3.1)에 의해 0 이라고 하며, 가운데 항들은 'Continuing in this way' 로 넘긴다. 식 (1.3.1)은 1.3절에서 이항정리에 x = −1, y = 1 을 넣어 얻는다. 이 항목은 원소마다의 셈을 (1)의 점별 꼴로 진술하고 증명하며, 그 0 을 이항정리 없이 binomial-coefficient-identities 의 (6)(공집합이 아닌 T 의 부분집합에 부호를 붙인 합)에서 얻는다. 원소마다의 셈을 모두 더하면 오른쪽이 된다는 단계(합의 순서 바꾸기)는 출처가 적지 않고, 이 항목의 (2)의 증명이 sum-over-a-finite-set 의 (7)로 적는다. Corollary 2.1.3 은 합집합의 꼴이고 (3)의 (i)의 둘째 등식과 같다. 식 (2.1.1)은 k 개의 교집합의 크기가 모두 m_k 일 때의 꼴이고 (4)와 같다(출처는 k = 0 의 항을 |S| 로 따로 적는다). Example 2.1.1 은 상한이 있는 방정식의 해를 세며 Theorem 2.1.2 의 꼴을 이끌어 낸다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(오각형 칠하기 반례, 고정 번호 (1)). 자기 검토에서 틀린 부정 주장 1건(Levin Example 1.2.10), 블록 제목 1건, 줄 번호 2건, 빠진 겹침 4건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 차집합, 멱집합 $\mathscr{P}(X)$, 곱집합, 함수, 상은 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[cartesian-product|곱집합]], [[function]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 합의 기호 $\sum_{j=0}^{n}$은 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이고, $\mathscr{P}_j(A)$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이며, $0$ 이상인 지수의 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

**기호.** $X$가 집합이고 $n$이 $0$ 이상인 정수이며 $A : \{1, \dots, n\} \to \mathscr{P}(X)$가 함수라 하자. $A(i)$를 $A_i$로 쓴다. 곧 $A_1, \dots, A_n$은 $X$의 부분집합이다. $J \subseteq \{1, \dots, n\}$마다
$$
\begin{aligned}
A_J = \{x \in X : {}&\text{모든 } j \in J\text{에서} \\
&x \in A_j\}
\end{aligned}
$$
로 둔다. 특히 $A_\emptyset = X$이다. 또
$$
\begin{aligned}
&U = \{x \in X : x \in A_i\text{인} \\
&\qquad i \in \{1, \dots, n\}\text{이 있다}\}
\end{aligned}
$$
로 두고, $x \in X$마다 $T(x) = \{i \in \{1, \dots, n\} : x \in A_i\}$로 둔다. 첨자 집합 전체를 $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$로, 공집합이 아닌 첨자 집합 전체를 $\mathcal{Q}'_n = \mathcal{Q}_n - \{\emptyset\}$로 쓴다. $\mathcal{Q}_n$은 유한집합이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)), 그 원소 $J$는 모두 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 아래의 $\sum_{J}$는 모두 $\mathcal{Q}_n$이나 그 부분집합 위의 합이다.

다음이 성립한다.

1. (점별 꼴) $x \in X$라 하자.
   - (i) $J \subseteq \{1, \dots, n\}$이면, $x \in A_J$인 것은 정확히 $J \subseteq T(x)$일 때이다. $x \in U$인 것은 정확히 $T(x) \ne \emptyset$일 때이다.
   - (ii) 다음 등식이 성립한다.
     $$
     \begin{aligned}
     &\sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, c_{A_J}(x) \\
     &\quad = c_{X - U}(x)
     \end{aligned}
     $$
     곧 왼쪽은 $x \notin U$이면 $1$이고 $x \in U$이면 $0$이다.
   - (iii) (합집합의 꼴) 다음 등식이 성립한다.
     $$
     \begin{aligned}
     &\sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, c_{A_J}(x) \\
     &\quad = c_U(x)
     \end{aligned}
     $$
     곧 왼쪽은 $x \in U$이면 $1$이고 $x \notin U$이면 $0$이다.
2. (값을 붙인 꼴) $X$가 유한집합이고 $w : X \to \mathbb{R}$가 함수이면
   $$
   \begin{aligned}
   &\sum_{x \in X - U} w(x) \\
   &\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} \sum_{x \in A_J} w(x)
   \end{aligned}
   $$
   이다.
3. (개수 꼴)
   - (i) $X$가 유한집합이면
     $$
     |X - U| = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, |A_J|
     $$
     이고
     $$
     |U| = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, |A_J|
     $$
     이다.
   - (ii) $X$가 유한집합이 아니어도 $A_1, \dots, A_n$이 모두 유한집합이면, $U$는 유한집합이고 (i)의 둘째 등식이 성립한다.
4. (크기가 같은 교집합) $X$가 유한집합이고 $m : \{0, \dots, n\} \to \mathbb{Z}$가 함수이며, 모든 $J \subseteq \{1, \dots, n\}$에서 $|A_J| = m(|J|)$라 하자. $m(j)$를 $m_j$로 쓰면 $(\mathbb{Z}, +)$에서
   $$
   |X - U| = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, m_j
   $$
   이다.
5. (세 집합) $B_1$, $B_2$, $B_3$이 유한집합이면 $B_1 \cup B_2 \cup B_3$은 유한집합이고
   $$
   \begin{aligned}
   &|B_1 \cup B_2 \cup B_3| \\
   &\quad = |B_1| + |B_2| + |B_3| \\
   &\qquad - |B_1 \cap B_2| - |B_1 \cap B_3| \\
   &\qquad - |B_2 \cap B_3| \\
   &\qquad + |B_1 \cap B_2 \cap B_3|
   \end{aligned}
   $$
   이다. 두 집합의 경우 $|B_1 \cup B_2| + |B_1 \cap B_2| = |B_1| + |B_2|$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)이다.

기호 $A_J$, $U$, $T(x)$, $\mathcal{Q}_n$, $\mathcal{Q}'_n$은 이 항목 안에서 쓰는 이름이다. 정수와 그 합은 [[real-number-arithmetic]]의 (K7)에 의해 실수로도 본다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, set differences, power sets $\mathscr{P}(X)$, Cartesian products, functions and images are as in the entries on sets, subsets, set operations, power sets, Cartesian products, functions, and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The function $c_S$ is that of (5) of the entry on the number of functions and the number of subsets. Sums $\sum_{x \in A}$ over a finite set are as in the entry on sums over a finite set, and the summation symbol $\sum_{j=0}^{n}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (by (1) of the entry on groups of numbers). Binomial coefficients $C(n, j)$ are as in the entry on binomial coefficients, $\mathscr{P}_j(A)$ and integer intervals $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size, and integer powers $(-1)^k$ with exponents at least $0$ are those of the entry on prime-power divisors.

**Notation.** Let $X$ be a set, let $n$ be an integer at least $0$ and let $A : \{1, \dots, n\} \to \mathscr{P}(X)$ be a function. We write $A_i$ for $A(i)$; thus $A_1, \dots, A_n$ are subsets of $X$. For each $J \subseteq \{1, \dots, n\}$ put
$$
\begin{aligned}
A_J = \{x \in X : {}&x \in A_j \\
&\text{for every } j \in J\}.
\end{aligned}
$$
In particular $A_\emptyset = X$. Also put
$$
\begin{aligned}
U = \{x \in X : {}&\text{there is} \\
&i \in \{1, \dots, n\} \\
&\text{with } x \in A_i\},
\end{aligned}
$$
and for each $x \in X$ put $T(x) = \{i \in \{1, \dots, n\} : x \in A_i\}$. We write $\mathcal{Q}_n = \mathscr{P}(\{1, \dots, n\})$ for the set of all index sets and $\mathcal{Q}'_n = \mathcal{Q}_n - \{\emptyset\}$ for the set of all nonempty index sets. The set $\mathcal{Q}_n$ is finite (by (5)(ii) of the entry on the number of functions), and each of its elements $J$ is finite (by (1) of the entry on subsets of a finite set). All sums $\sum_{J}$ below are sums over $\mathcal{Q}_n$ or a subset of it.

The following hold.

1. (Pointwise form) Let $x \in X$.
   - (i) If $J \subseteq \{1, \dots, n\}$, then $x \in A_J$ exactly when $J \subseteq T(x)$. Also $x \in U$ exactly when $T(x) \ne \emptyset$.
   - (ii) The following equality holds.
     $$
     \begin{aligned}
     &\sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, c_{A_J}(x) \\
     &\quad = c_{X - U}(x)
     \end{aligned}
     $$
     That is, the left side is $1$ if $x \notin U$ and $0$ if $x \in U$.
   - (iii) (Union form) The following equality holds.
     $$
     \begin{aligned}
     &\sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, c_{A_J}(x) \\
     &\quad = c_U(x)
     \end{aligned}
     $$
     That is, the left side is $1$ if $x \in U$ and $0$ if $x \notin U$.
2. (Weighted form) If $X$ is finite and $w : X \to \mathbb{R}$ is a function, then
   $$
   \begin{aligned}
   &\sum_{x \in X - U} w(x) \\
   &\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} \sum_{x \in A_J} w(x).
   \end{aligned}
   $$
3. (Counting form)
   - (i) If $X$ is finite, then
     $$
     |X - U| = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|}\, |A_J|,
     $$
     and
     $$
     |U| = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1}\, |A_J|.
     $$
   - (ii) Even if $X$ is not finite, if $A_1, \dots, A_n$ are all finite, then $U$ is finite and the second equality of (i) holds.
4. (Intersections of equal size) Let $X$ be finite, let $m : \{0, \dots, n\} \to \mathbb{Z}$ be a function, and suppose $|A_J| = m(|J|)$ for every $J \subseteq \{1, \dots, n\}$. Writing $m_j$ for $m(j)$, we have in $(\mathbb{Z}, +)$
   $$
   |X - U| = \sum_{j=0}^{n} (-1)^j\, C(n, j)\, m_j.
   $$
5. (Three sets) If $B_1$, $B_2$, $B_3$ are finite sets, then $B_1 \cup B_2 \cup B_3$ is finite and
   $$
   \begin{aligned}
   &|B_1 \cup B_2 \cup B_3| \\
   &\quad = |B_1| + |B_2| + |B_3| \\
   &\qquad - |B_1 \cap B_2| - |B_1 \cap B_3| \\
   &\qquad - |B_2 \cap B_3| \\
   &\qquad + |B_1 \cap B_2 \cap B_3|.
   \end{aligned}
   $$
   For two sets, $|B_1 \cup B_2| + |B_1 \cap B_2| = |B_1| + |B_2|$ is (3) of the entry on the number of elements of a disjoint union.

The names $A_J$, $U$, $T(x)$, $\mathcal{Q}_n$ and $\mathcal{Q}'_n$ are used only in this entry. Integers and their sums are also regarded as real numbers by (K7) of the entry on real-number arithmetic. In the proof we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5), (Z7) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers.
:::

## 직관

어느 $A_i$에도 들지 않는 원소를 세고 싶다고 합시다. 먼저 $X$의 원소를 모두 셉니다. 그다음 $A_i$마다 그 원소를 빼면, 두 집합에 함께 든 원소는 두 번 빠집니다. 그래서 두 집합의 교집합마다 다시 더하고, 세 집합의 교집합마다 다시 빼고, 이렇게 번갈아 갑니다. 이 일이 끝났을 때 원소 하나가 몇 번 세어졌는지를 따지는 것이 (1)입니다.

원소 $x$가 정확히 $T(x)$에 속한 첨자의 $A_i$들에만 든다면, $x$가 세어지는 항은 $J \subseteq T(x)$인 항뿐이고 그 항에서 부호 $(-1)^{|J|}$로 한 번 세어집니다. $T(x)$가 공집합이면 $J = \emptyset$의 항 하나에서 $+1$번, 공집합이 아니면 [[binomial-coefficient-identities|이항계수의 항등식]]의 (6)에 의해 모두 합해 $0$번입니다. 원소마다 이 셈을 더한 것이 (2)와 (3)이고, 원소마다 무게 $w(x)$를 붙여 더하면 (2)가 됩니다.

(4)는 교집합의 크기가 몇 개의 집합을 겹쳤는지에만 달린 경우입니다. 원소가 $j$개인 $J$는 $C(n, j)$개 있으므로 같은 크기의 항을 묶으면 $2^n$개의 항이 $n + 1$개로 줄어듭니다.

## 증명

:::idea
(1)은 $x$를 고정하고 합을 $J \subseteq T(x)$인 항과 나머지 항으로 나누면, 나머지 항은 모두 $0$이고 앞의 항들의 합은 이항계수의 항등식의 (6)이다. (2)는 (1)의 양변에 $w(x)$를 곱해 $x$에 대하여 더하고 두 합의 순서를 바꾼 것이다. (3)은 $w = 1$인 경우이고, (4)는 $J$를 원소의 개수로 묶은 것이다.
:::

:::hint
$x$를 고정하면 $c_{A_J}(x)$는 $J \subseteq T(x)$일 때만 $1$입니다. 합을 $\mathscr{P}(T(x))$ 위의 합과 그 바깥의 합으로 나누어 보세요.
:::

:::hint
(2)에서는 $\sum_{x \in X} w(x)\, c_E(x) = \sum_{x \in E} w(x)$($E \subseteq X$)를 먼저 보이고, 곱집합 $X \times \mathcal{Q}_n$ 위의 합의 두 반복 합이 같다는 것을 쓰세요.
:::

:::proof
**(1)의 증명.** (i) $x \in A_J$라 하자. $j \in J$이면 $x \in A_j$이고 $j \in \{1, \dots, n\}$이므로 $j \in T(x)$이다. 따라서 $J \subseteq T(x)$이다. 거꾸로 $J \subseteq T(x)$이면 모든 $j \in J$에서 $j \in T(x)$, 곧 $x \in A_j$이고 $x \in X$이므로 $x \in A_J$이다. 다음에 $x \in U$이면 $x \in A_i$인 $i \in \{1, \dots, n\}$이 있어 $i \in T(x)$이므로 $T(x) \ne \emptyset$이다. 거꾸로 $i \in T(x)$이면 $x \in A_i$이므로 $x \in U$이다.

(ii) $T = T(x)$로 둔다. $J \in \mathscr{P}(T)$이면 $J \subseteq T \subseteq \{1, \dots, n\}$이므로 $\mathscr{P}(T) \subseteq \mathcal{Q}_n$이다. $J \in \mathcal{Q}_n$에서 값이 $F(J) = (-1)^{|J|} c_{A_J}(x)$인 함수 $F : \mathcal{Q}_n \to \mathbb{R}$에 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)를 $E = \mathscr{P}(T)$로 쓰면
$$
\begin{aligned}
\sum_{J \in \mathcal{Q}_n} F(J) &= \sum_{J \in \mathscr{P}(T)} F(J) \\
&\quad + \sum_{J \in \mathcal{Q}_n - \mathscr{P}(T)} F(J)
\end{aligned}
$$
이다. $J \in \mathscr{P}(T)$이면 (i)에 의해 $x \in A_J$이므로 $c_{A_J}(x) = 1$이고 $F(J) = (-1)^{|J|}$이다. $J \in \mathcal{Q}_n - \mathscr{P}(T)$이면 $J \subseteq T$가 아니므로 (i)에 의해 $x \notin A_J$이고 $c_{A_J}(x) = 0$, 곧 $F(J) = 0$이다. 같은 항목의 (4)의 (iv)에 의해 둘째 합은 $|\mathcal{Q}_n - \mathscr{P}(T)| \cdot 0 = 0$이므로
$$
\sum_{J \in \mathcal{Q}_n} F(J) = \sum_{J \in \mathscr{P}(T)} (-1)^{|J|}
$$
이다. $T$는 $\{1, \dots, n\}$의 부분집합이므로 유한집합이다. $x \notin U$이면 (i)에 의해 $T = \emptyset$이고 [[binomial-coefficient-identities|이항계수의 항등식]]의 (6)의 마지막 문장에 의해 이 합은 $1$이다. $x \in U$이면 $T \ne \emptyset$이고 같은 (6)에 의해 이 합은 $0$이다. 한편 $c_{X - U}(x)$는 $x \in X - U$, 곧 $x \notin U$이면 $1$이고 $x \in U$이면 $0$이다. 따라서 두 경우 모두 양변이 같다.

(iii) 유한집합 위의 합의 (5)의 (ii)를 $E = \{\emptyset\}$으로 쓰고 같은 항목의 (1)의 (iii)을 쓰면, $|\emptyset| = 0$이고 $A_\emptyset = X \ni x$이므로 (ii)의 왼쪽은 $(-1)^0 \cdot 1 + \sum_{J \in \mathcal{Q}'_n} (-1)^{|J|} c_{A_J}(x)$이다. $J \in \mathcal{Q}'_n$이면 아래 (가)에 의해 $(-1)^{|J|} = -(-1)^{|J| - 1}$이므로, 같은 항목의 (4)의 (i)에 의해 $\sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1} c_{A_J}(x) = 1 - c_{X - U}(x)$이다. 오른쪽은 $x \in U$이면 $1 - 0 = 1$, $x \notin U$이면 $1 - 1 = 0$이므로 $c_U(x)$와 같다.

(가) $J \in \mathcal{Q}'_n$이면 $J \ne \emptyset$이므로 [[finite-set]]의 (F2)에 의해 $|J| \ne 0$이고, $|J| \ge 0$과 (Z5), (Z1)에 의해 $|J| \ge 1$이다. 그러면 $|J| - 1 \ge 0$이고 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)에 의해 $(-1)^{|J|} = (-1)^{|J| - 1} \cdot (-1)$이므로 $-(-1)^{|J|} = (-1)^{|J| - 1}$이다.

**(2)의 증명.** 먼저 다음 (나)를 보인다.

(나) $X$가 유한집합이고 $E \subseteq X$이며 $g : X \to \mathbb{R}$가 함수이면 $\sum_{x \in X} g(x)\, c_E(x) = \sum_{x \in E} g(x)$이다. 유한집합 위의 합의 (5)의 (ii)에 의해 왼쪽은 $\sum_{x \in E} g(x) c_E(x) + \sum_{x \in X - E} g(x) c_E(x)$이다. $x \in E$이면 $c_E(x) = 1$이므로 첫째 합의 항은 $g(x)$이고, $x \in X - E$이면 $c_E(x) = 0$이므로 둘째 합의 항은 $0$이며 같은 항목의 (4)의 (iv)에 의해 둘째 합은 $0$이다.

$X$와 $\mathcal{Q}_n$은 유한집합이다. $(x, J) \in X \times \mathcal{Q}_n$에서 값이 $t(x, J) = (-1)^{|J|} w(x)\, c_{A_J}(x)$인 함수 $t$를 두자. (나)를 $E = X - U$, $g = w$에 쓰고 (1)의 (ii)를 쓰면
$$
\begin{aligned}
&\sum_{x \in X - U} w(x) \\
&\quad = \sum_{x \in X} w(x)\, c_{X - U}(x) \\
&\quad = \sum_{x \in X} w(x) \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} c_{A_J}(x) \\
&\quad = \sum_{x \in X} \sum_{J \in \mathcal{Q}_n} t(x, J)
\end{aligned}
$$
이다. 마지막 등호는 $x$마다 유한집합 위의 합의 (4)의 (i)(상수 $w(x)$를 곱하기)이다. 같은 항목의 (7)에 의해 두 반복 합은 같으므로
$$
\begin{aligned}
&\sum_{x \in X - U} w(x) \\
&\quad = \sum_{J \in \mathcal{Q}_n} \sum_{x \in X} t(x, J) \\
&\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} \sum_{x \in X} w(x)\, c_{A_J}(x) \\
&\quad = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} \sum_{x \in A_J} w(x)
\end{aligned}
$$
이다. 둘째 등호는 $J$마다 (4)의 (i)(상수 $(-1)^{|J|}$를 곱하기)이고, 셋째 등호는 $J$마다 (나)를 $E = A_J$에 쓴 것이다.

**(3)의 증명.** (i) $X - U$와 $A_J$는 $X$의 부분집합이므로 유한집합이다. (2)를 모든 $x$에서 $w(x) = 1$인 함수에 쓰면, 유한집합 위의 합의 (4)의 (iv)에 의해 $\sum_{x \in S} 1 = |S|$이므로 첫 등식을 얻는다.

둘째 등식. $U \subseteq X$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|X - U| = |X| - |U|$이다. 첫 등식의 합에 유한집합 위의 합의 (5)의 (ii)를 $E = \{\emptyset\}$으로 쓰고 같은 항목의 (1)의 (iii)을 쓰면, $|\emptyset| = 0$이고 $A_\emptyset = X$이므로
$$
\begin{aligned}
&\sum_{J \in \mathcal{Q}_n} (-1)^{|J|} |A_J| \\
&\quad = |X| + \sum_{J \in \mathcal{Q}'_n} (-1)^{|J|} |A_J|
\end{aligned}
$$
이다. 따라서 $|X| - |U| = |X| + \sum_{J \in \mathcal{Q}'_n} (-1)^{|J|} |A_J|$이고, 같은 항목의 (4)의 (i)에 의해
$$
|U| = \sum_{J \in \mathcal{Q}'_n} \bigl(-(-1)^{|J|}\bigr) |A_J|
$$
이다. (1)의 증명의 (가)에 의해 $-(-1)^{|J|} = (-1)^{|J| - 1}$이므로 이것이 둘째 등식이다.

(ii) 먼저 $U$가 유한집합임을 보인다. $D = \{(i, x) \in \{1, \dots, n\} \times X : x \in A_i\}$로 두고 $p : D \to \{1, \dots, n\}$을 $p(i, x) = i$로 정한다. $i \in \{1, \dots, n\}$이면 섬유 $p^{-1}(\{i\})$는 $x$를 $(i, x)$로 보내는 함수 $X \to \{1, \dots, n\} \times X$에 의한 $A_i$의 상이고, $A_i$가 유한집합이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $D$는 유한집합이다. $q : D \to X$를 $q(i, x) = x$로 정하면 $q(D) = U$이다($x \in U$인 것은 정확히 $(i, x) \in D$인 $i$가 있을 때이다). 유한집합의 상의 (1)에 의해 $U$는 유한집합이다.

이제 $X$ 대신 $U$를 두고 (i)을 쓴다. $x \in A_i$이면 $x \in U$이므로 $A_i \subseteq U$이고, $A$를 공역이 $\mathscr{P}(U)$인 함수로 볼 수 있다. 이 새 기호에서 $U$ 안의 원소로 만든 집합을 $U'$, $A'_J$라 하면 $U' = \{x \in U : x \in A_i\text{인 } i\text{가 있다}\} = U$이다. $J \ne \emptyset$이면 $A'_J = A_J$이다. $A'_J \subseteq A_J$는 정의에서 나오고, $x \in A_J$이면 $J$의 원소 $j$에서 $x \in A_j$이므로 $x \in U$이고, 따라서 $x \in A'_J$이다. (i)의 둘째 등식에 의해 $|U| = |U'| = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1} |A'_J| = \sum_{J \in \mathcal{Q}'_n} (-1)^{|J| - 1} |A_J|$이다.

**(4)의 증명.** (3)의 (i)과 가정에 의해 $|X - U| = \sum_{J \in \mathcal{Q}_n} (-1)^{|J|} m_{|J|}$이다. $J \in \mathcal{Q}_n$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le |J| \le n$이므로, $J$에 $|J|$를 대응시키는 함수 $\pi : \mathcal{Q}_n \to \{0, \dots, n\}$이 있다. $j \in \{0, \dots, n\}$이면 섬유 $\pi^{-1}(\{j\})$는 $\mathscr{P}_j(\{1, \dots, n\})$이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 원소를 $C(n, j)$개 갖는다. 그 위에서 항은 상수 $(-1)^j m_j$이다. 유한집합 위의 합의 (6)과 (4)의 (iv)에 의해
$$
\begin{aligned}
&|X - U| \\
&\quad = \sum_{j \in \{0, \dots, n\}} C(n, j) \cdot (-1)^j m_j
\end{aligned}
$$
이고, 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 오른쪽은 $(\mathbb{Z}, +)$에서의 합 $\sum_{j=0}^{n} (-1)^j C(n, j) m_j$와 같다.

**(5)의 증명.** $X = B_1 \cup B_2 \cup B_3$, $n = 3$, $A_i = B_i$로 둔다. $x \in U$인 것은 정확히 $x$가 $B_1$, $B_2$, $B_3$ 가운데 하나에 들 때이므로 $U = X$이다. $\{1, 2, 3\}$의 부분집합 $J$는 $1$, $2$, $3$이 각각 $J$에 드는지로 정해지므로(집합의 같음) 공집합이 아닌 것은
$$
\begin{gathered}
\{1\}, \{2\}, \{3\}, \{1, 2\}, \\
\{1, 3\}, \{2, 3\}, \{1, 2, 3\}
\end{gathered}
$$
의 일곱이고, 이 일곱은 어느 둘도 $1$, $2$, $3$ 가운데 하나가 드는지가 달라 서로 다르다. 이 차례로 $1, \dots, 7$을 보내는 함수 $h$는 $\{1, \dots, 7\}$에서 $\mathcal{Q}'_3$으로의 전단사이다. $A_{\{1\}} = B_1$, $A_{\{1, 2\}} = B_1 \cap B_2$, $A_{\{1, 2, 3\}} = B_1 \cap B_2 \cap B_3$이고 나머지도 같다. 원소의 개수는 $\{i\}$가 $1$개, 서로 다른 두 원소의 집합이 $2$개([[adding-or-removing-an-element]]의 (a)를 $\{i\}$에 쓴다), $\{1, 2, 3\}$이 $3$개((F2))이므로 부호 $(-1)^{|J| - 1}$은 차례로 $1, 1, 1, -1, -1, -1, 1$이다. (3)의 (ii)의 등식의 오른쪽에 유한집합 위의 합의 (3)을 $h$로, (2)의 (ii)를 쓰면 이 일곱 항을 차례로 더한 것이 되어 (5)의 등식을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[세 집합의 합집합]
$X = \{1, \dots, 7\}$에서 $A_1 = \{1, 2, 3, 4\}$, $A_2 = \{3, 4, 5\}$, $A_3 = \{1, 4, 6\}$이라 합시다. 교집합은 $A_1 \cap A_2 = \{3, 4\}$, $A_1 \cap A_3 = \{1, 4\}$, $A_2 \cap A_3 = \{4\}$, $A_1 \cap A_2 \cap A_3 = \{4\}$이므로 (5)에 의해
$$
|U| = 4 + 3 + 3 - 2 - 2 - 1 + 1 = 6
$$
입니다. 실제로 $U = \{1, 2, 3, 4, 5, 6\}$이고, $|X - U| = 7 - 6 = 1$이며 $X - U = \{7\}$입니다.

(1)의 셈을 원소마다 보면, $4$는 세 집합 모두에 들어 $T(4) = \{1, 2, 3\}$이고 $\mathscr{P}(T(4))$의 여덟 항의 부호를 더하면 $1 - 3 + 3 - 1 = 0$입니다. $3$은 $T(3) = \{1, 2\}$이고 $1 - 2 + 1 = 0$입니다. $7$은 $T(7) = \emptyset$이고 $J = \emptyset$의 항 하나만 남아 $1$입니다.
:::

:::example[1 이 들어 있지 않은 길이 3 인 열]
$X$를 $\{1, 2, 3, 4\}$의 원소의 길이 $3$인 열 전체, $A_i$를 $g(i) = 1$인 열 $g$ 전체($i = 1, 2, 3$)라 합시다. $U$는 $1$이 어딘가에 들어 있는 열 전체이고 $X - U$는 $1$이 들어 있지 않은 열 전체입니다. $A_J$는 $J$의 자리마다 값이 $1$인 열 전체이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에서 $J$의 자리의 집합을 $\{1\}$, 나머지 자리의 집합을 $\{1, 2, 3, 4\}$로 두면 $|A_J|$는 $|J|$가 $0, 1, 2, 3$일 때 $64, 16, 4, 1$입니다. (4)에 의해
$$
\begin{aligned}
|X - U| &= 64 - 3 \cdot 16 + 3 \cdot 4 - 1 \\
&= 27
\end{aligned}
$$
입니다. 같은 항목의 (4)에서 세 자리의 집합을 모두 $\{2, 3, 4\}$로 두고 직접 세면 $1$이 들어 있지 않은 열은 $3 \cdot 3 \cdot 3 = 27$개이고, 두 답이 같습니다.
:::

:::counterexample[마지막 항을 빠뜨린 셈]
세 집합에서 두 집합의 교집합까지만 빼고 세 집합의 교집합을 다시 더하지 않으면 틀릴 수 있습니다. 예시 '세 집합의 합집합'의 집합들에서 $4 + 3 + 3 - 2 - 2 - 1 = 5$이지만 $|U| = 6$입니다. 빠진 $1$은 세 집합 모두에 든 원소 $4$의 몫입니다. $4$는 처음에 세 번 더해지고 두 집합의 교집합에서 세 번 빠져 $0$번 세어졌습니다. 세 집합의 교집합이 공집합이면 이 셈도 맞으므로, 이 반례는 그 교집합이 공집합이 아닌 경우입니다.
:::

## 확인 질문

:::check[n = 0 이면 (3)의 (i)의 두 등식은 무엇을 말하는가?]
첨자가 없으므로 $U = \emptyset$이고 $\mathscr{P}(\emptyset) = \{\emptyset\}$입니다. 첫 등식의 오른쪽은 $J = \emptyset$의 항 $(-1)^0 |A_\emptyset| = |X|$ 하나이므로 $|X - \emptyset| = |X|$를 말합니다. 둘째 등식의 오른쪽은 공집합 위의 합 $0$이므로 $|\emptyset| = 0$을 말합니다.
:::

:::check[세 집합이 모두 원소를 10 개 갖고, 어느 두 집합의 교집합도 원소를 3 개, 세 집합의 교집합이 원소를 1 개 가지면 합집합은 원소를 몇 개 갖는가?]
(5)에 의해 $10 + 10 + 10 - 3 - 3 - 3 + 1 = 22$개입니다.
:::
