---
title: 함수의 개수와 멱집합의 원소의 개수
title_en: Number of Functions and Number of Subsets
aliases: [함수의 개수, 거듭제곱의 원리, 멱집합의 크기, 부분집합의 개수, number of functions, number of maps between finite sets, cardinality of the power set]
kind: theorem
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 유한집합 A 에서 유한집합 B 로의 함수 전체의 집합은 원소를 |B|^|A| 개 갖는다(공집합에서 가는 함수는 하나). 자리마다 값이 들 집합이 다른 열은 그 집합들의 원소의 개수의 곱만큼 있고, 유한집합 A 의 멱집합은 A 에서 {0, 1} 로의 함수 전체와 전단사로 짝지어져 원소를 2^|A| 개 갖는다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, cartesian-product, function, image-and-preimage, injective-surjective-bijective, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, real-function-space, finite-product, prime-power-divisors, field, number-of-elements-of-finite-vector-space, double-counting, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.2 Combining Outcomes, Example 3.2.11–3.2.14, source/sec_counting-combine-outcomes.ptx:526–651 (문단 570 포함); 3.8 Advanced Counting Using PIE, 문단 source/sec_counting-advPIE.ptx:477, Example 3.8.13, 479–488, Example 3.8.14, 490–499; 5.1 Sets, Example 5.1.6, source/sec_structures-sets.ptx:823–881; 4.7 Chapter Summary, Chapter Review 17번, source/exercises/seq-conc.ptx:405–443; 5.2 Functions, Exercises 6번, source/exercises/intro-functions.ptx:24–87; 3.5 Counting Multisets, 첫 소절의 표 source/sec_counting-multisets.ptx:71–117; 3.9 Chapter Summary, source/sec_counting-conc.ptx:117–123"
    checked: original
    note: "출처에서 함수의 개수는 예와 요약 문단으로 나온다. Example 3.2.14(Counting functions, 614–651)는 {1, 2, 3, 4, 5} 에서 {a, b, c, d} 로의 함수가 정의역의 원소마다 상을 정하는 다섯 사건의 곱으로 4⁵ 개라고 세고, 되풀이되는 사건의 결과를 세는 물음은 {1, …, n} 에서 {1, …, k} 로의 함수를 세는 물음으로 읽을 수 있다고 적는다. Example 3.2.11(번호판, 26³·10³)은 자리마다 고를 수 있는 것이 다른 열을 곱의 원리로 세고, 이것은 이 항목의 (4)와 예시 '자리마다 집합이 다른 길이 3 인 열'과 같은 발상이다. 문단 570 은 '거듭제곱의 원리'를 따로 두지 않는다고 적는다. Example 3.2.12(열두 면 주사위 일곱 번, 12⁷)는 (3)의 열의 꼴이고, Example 3.2.13 은 토핑 열 가지의 피자를 토핑마다 넣고 빼는 열 번의 선택과 길이 10 인 비트열로 세어 2¹⁰ 이라 하는데, 이것은 (5)의 전단사와 예시 '원소가 둘인 집합의 부분집합과 0·1 함수'와 같은 발상이다. 3.8절의 문단 477 은 그 장에서 배운 것이 모두 함수를 세는 것의 예라고 적고, Example 3.8.13 은 a 부터 h 까지의 글자로 만든 다섯 글자 단어를 {1, …, 5} 에서 {a, …, h} 로의 함수로 보아 8⁵ 이라 하며 |A| = 5, |B| = 8 인 아무 집합에서도 함수가 8⁵ 개라고 적고, Example 3.8.14 는 {1, …, 9} 의 부분집합이 원소마다 yes 나 no 를 주는 함수로 2⁹ 개라고 적는다. 3.5절의 표(71–117)는 순서를 구별하고 반복을 허락하는 칸에 '수열, 곱의 원리, n^k' 를 적고, 3.9절의 요약(117–123)은 순서가 중요하고 반복을 허락하면 답이 n^k 꼴이라고 적는다. Example 5.1.6 의 풀이(873–875)는 |𝒫(C)| = 8 을 센 뒤 |A| 와 |𝒫(A)| 사이의 관계를 3장에서 다룬다고 적는다. 4.7절 Chapter Review 17번은 n ≥ 1 에서 원소가 n 개인 집합의 부분집합이 2ⁿ 개임을 귀납법으로 보이라는 물음이고, 그 풀이(434)는 'a_{k+1} 을 포함하지 않는 부분집합이 2^{k+1} 개'라고 적었다가 다음 줄에서 2^k + 2^k 로 더한다(2^{k+1} 은 2^k, a^{k+1} 은 a_{k+1} 이어야 맞다). 이 항목은 n = 0 을 포함해 (3)과 (5)로 증명한다. 예시 '두 원소 집합에서 세 원소 집합으로'는 5.2절 Exercises 6번({1, 2} 에서 {a, b, c, d} 로의 함수를 모두 적고 세기)과 같은 발상이다. 확인 질문 '$\\{1, 2, 3\\}$에서 $\\{0, 1\\}$로의 함수 가운데 $1$에서의 값이 $1$인 것은 몇 개인가?'가 세는 것은 3.3절 미리보기 활동 1번(source/sec_counting-non-disjoint.ptx:82–160)이 나열하는 '1 로 시작하는 길이 3 인 비트열'과 같은 대상이다. 반례 '지수의 자리를 바꾼 셈'과 가까운 것으로, 3.8절 Example 3.8.9 의 풀이(source/sec_counting-advPIE.ptx:377)는 게임을 정의역으로, 친구를 공역으로 잡아야 하는 까닭을 적는다. 기호 B^A 는 출처에 나오지 않는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(섬유 이름을 위상수학 2 와 맞춘 것, requires 대조). 자기 검토에서 메모의 부정 주장 4건, 블록 제목 1건, 근거 없던 예시 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 합집합, 멱집합 $\mathscr{P}(X)$, 곱집합, 함수와 그 같음, 공역의 선언, 역상, 전단사는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[cartesian-product|곱집합]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 제한 $f|_X$는 [[adding-or-removing-an-element]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 정수의 열의 곱은 [[finite-product|유한 곱]]의 것이다.

**함수 전체의 집합.** $A$, $B$가 집합일 때 $\mathscr{P}(A \times B)$의 원소 가운데 $A$에서 $B$로의 함수인 것 전체의 집합, 곧 $A$에서 $B$로의 함수 전체의 집합을 $B^A$로 쓴다. [[function]]에 의해 $A$에서 $B$로의 함수는 $A \times B$의 부분집합이므로, $A$에서 $B$로의 함수는 모두 $B^A$의 원소이다. $B = \mathbb{R}$이면 $B^A$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 $\mathbb{R}^A$와 같은 집합이다. 지수 자리에는 집합이 온다. 이 항목은 정수 $n$을 지수로 둔 $B^n$을 쓰지 않는다([[cartesian-product|곱집합]]의 $A^2 = A \times A$는 순서쌍의 집합이고 $B^A$와 다른 기호이다). 집합 $B$의 원소의 **길이 $n$인 열**은 $\{1, \dots, n\}$에서 $B$로의 함수, 곧 $B^{\{1, \dots, n\}}$의 원소이다($n \ge 0$인 정수).

다음이 성립한다. 아래에서 $A$, $B$는 집합이다.

1. (빈 정의역과 빈 공역) $B^{\emptyset} = \{\emptyset\}$이고, 이 집합은 원소를 $1$개 갖는다. $A \ne \emptyset$이면 $\emptyset^A = \emptyset$이다.
2. (원소 하나 더하기) $x \notin A$라 하자. $f \in B^{A \cup \{x\}}$에 순서쌍 $(f|_A, f(x))$를 대응시키는 함수
   $$
   \Phi : B^{A \cup \{x\}} \to B^A \times B
   $$
   는 전단사이다. $(g, b) \in B^A \times B$이면 $g \cup \{(x, b)\}$는 $B^{A \cup \{x\}}$의 원소이고 $\Phi(g \cup \{(x, b)\}) = (g, b)$이다.
3. (함수의 개수) $A$와 $B$가 유한집합이면 $B^A$는 유한집합이고
   $$
   |B^A| = |B|^{|A|}
   $$
   이다. 특히 $B$가 원소를 $m$개 갖는 집합이고 $n \ge 0$이 정수이면 $B$의 원소의 길이 $n$인 열은 $m^n$개 있다.
4. (자리마다 집합이 다른 열) $n \ge 0$이 정수이고 $X$가 집합이며, $1 \le i \le n$인 정수 $i$마다 $X$의 부분집합 $A_i$가 정해져 있다고 하자. $X$의 원소의 길이 $n$인 열 $g$ 가운데 $1 \le i \le n$인 모든 $i$에서 $g(i) \in A_i$인 것 전체의 집합을 $S$라 하자. 모든 $A_i$가 유한집합이면 $S$는 유한집합이고, $n = 0$이면 $|S| = 1$, $n \ge 1$이면
   $$
   |S| = |A_1| \, |A_2| \cdots |A_n|
   $$
   이다. 오른쪽은 $i$번째 항이 $|A_i|$인 길이 $n$인 정수의 열의 곱이다.
5. (멱집합) $S \in \mathscr{P}(A)$이면 $x \in S$에서 값이 $1$이고 $x \in A - S$에서 값이 $0$인 함수를 $c_S : A \to \{0, 1\}$로 쓴다.
   - (i) $S$에 $c_S$를 대응시키는 함수 $\mathscr{P}(A) \to \{0, 1\}^A$는 전단사이고, $g \in \{0, 1\}^A$를 $g^{-1}(\{1\})$로 보내는 함수가 그 역이다. 특히 $S = c_S^{-1}(\{1\})$이다.
   - (ii) $A$가 유한집합이면 $\mathscr{P}(A)$는 유한집합이고 $|\mathscr{P}(A)| = 2^{|A|}$이다.

$F$가 유한집합인 [[field|체]]일 때 (3)의 둘째 문장은 [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)의 $|F^n| = |F|^n$과 같은 등식이다. 증명에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (L3)을, 정수끼리의 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, unions, the power set $\mathscr{P}(X)$, Cartesian products, functions and their equality, declaring codomains, preimages and bijections are as in the entries on sets, subsets, set operations, power sets, Cartesian products, functions, images and preimages, and injections, surjections and bijections, and the restriction $f|_X$ is that of the entry on adding or removing an element. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The integer power $a^k$ for integers $k \ge 0$ (with $a^0 = 1$) is that of the entry on prime-power divisors, and products of sequences of integers are those of the entry on finite products.

**The set of all functions.** For sets $A$ and $B$, the set of those elements of $\mathscr{P}(A \times B)$ that are functions from $A$ to $B$, that is, the set of all functions from $A$ to $B$, is written $B^A$.
Since a function from $A$ to $B$ is a subset of $A \times B$, every function from $A$ to $B$ is an element of $B^A$. When $B = \mathbb{R}$, $B^A$ is the same set as $\mathbb{R}^A$ of the entry on spaces of real-valued functions. The exponent is a set. This entry does not use $B^n$ with an integer $n$ as exponent ($A^2 = A \times A$ of the entry on Cartesian products is a set of ordered pairs and a different symbol from $B^A$). A **sequence of length $n$** of elements of a set $B$ is a function from $\{1, \dots, n\}$ to $B$, that is, an element of $B^{\{1, \dots, n\}}$ (for an integer $n \ge 0$).

The following hold. Below, $A$ and $B$ are sets.

1. (Empty domain and empty codomain) $B^{\emptyset} = \{\emptyset\}$, and this set has $1$ element. If $A \ne \emptyset$, then $\emptyset^A = \emptyset$.
2. (Adding one element) Let $x \notin A$. The function
   $$
   \Phi : B^{A \cup \{x\}} \to B^A \times B
   $$
   sending $f \in B^{A \cup \{x\}}$ to the ordered pair $(f|_A, f(x))$ is a bijection. If $(g, b) \in B^A \times B$, then $g \cup \{(x, b)\}$ is an element of $B^{A \cup \{x\}}$ and $\Phi(g \cup \{(x, b)\}) = (g, b)$.
3. (Number of functions) If $A$ and $B$ are finite sets, then $B^A$ is a finite set and
   $$
   |B^A| = |B|^{|A|}.
   $$
   In particular, if $B$ is a set with $m$ elements and $n \ge 0$ is an integer, then there are $m^n$ sequences of length $n$ of elements of $B$.
4. (Sequences with a different set at each position) Let $n \ge 0$ be an integer and $X$ a set, and suppose that for each integer $i$ with $1 \le i \le n$ a subset $A_i$ of $X$ is given. Let $S$ be the set of sequences $g$ of length $n$ of elements of $X$ with $g(i) \in A_i$ for all $i$ with $1 \le i \le n$. If every $A_i$ is a finite set, then $S$ is a finite set, $|S| = 1$ if $n = 0$, and if $n \ge 1$,
   $$
   |S| = |A_1| \, |A_2| \cdots |A_n|.
   $$
   The right-hand side is the product of the sequence of integers of length $n$ whose $i$-th term is $|A_i|$.
5. (Power set) For $S \in \mathscr{P}(A)$, write $c_S : A \to \{0, 1\}$ for the function with value $1$ at $x \in S$ and value $0$ at $x \in A - S$.
   - (i) The function $\mathscr{P}(A) \to \{0, 1\}^A$ sending $S$ to $c_S$ is a bijection, and its inverse is the function sending $g \in \{0, 1\}^A$ to $g^{-1}(\{1\})$. In particular, $S = c_S^{-1}(\{1\})$.
   - (ii) If $A$ is a finite set, then $\mathscr{P}(A)$ is a finite set and $|\mathscr{P}(A)| = 2^{|A|}$.

When $F$ is a finite field, the second sentence of (3) is the same equality as $|F^n| = |F|^n$ in (2) of the entry on the number of elements of a finite vector space. In the proof we use the accepted laws of integer arithmetic and (L3) from the entry on the well-ordering principle, and the accepted fact that products of integers are integers.
:::

## 직관

함수 $f : A \to B$를 정한다는 것은 $A$의 원소마다 $B$의 원소를 하나씩 적어 넣는 것입니다. 옷장의 서랍 $|A|$개에 각각 색 $|B|$가지 가운데 하나의 꼬리표를 붙인다고 생각하면, 서랍마다 $|B|$가지씩이므로 모두 $|B| \cdot |B| \cdots |B|$가지, 곧 $|B|^{|A|}$가지입니다. 서랍이 함수의 정의역의 원소, 꼬리표의 색이 함숫값에 해당합니다. (2)는 이 셈을 서랍 하나씩 늘리며 하는 것입니다. 서랍 $x$를 하나 더하면, 나머지 서랍의 꼬리표 붙이기와 $x$의 꼬리표가 짝을 이루어 새 꼬리표 붙이기 하나가 됩니다.

서랍이 하나도 없으면 꼬리표를 붙이는 방법은 "아무것도 하지 않기" 하나뿐입니다. 이것이 $B^{\emptyset} = \{\emptyset\}$이고, $B$가 공집합이어도 그렇습니다. 그래서 $|B|^0 = 1$이 맞습니다. 거꾸로 서랍은 있는데 꼬리표가 하나도 없으면 붙이는 방법이 없습니다.

(4)는 서랍마다 쓸 수 있는 꼬리표가 다를 때입니다. (5)는 부분집합 $S$를 "원소마다 넣는다($1$) 뺀다($0$)"의 기록 $c_S$로 바꾸어 (3)으로 셉니다. $c_S$의 값이 $1$인 곳이 바로 $S$이므로 기록에서 $S$를 되찾을 수 있습니다.

## 증명

:::idea
(2)의 전단사가 핵심이다. 정의역에 원소 $x$를 하나 더한 함수는 원래 정의역 위의 함수와 $x$의 값의 쌍과 짝지어지므로, $|A|$에 대한 귀납법과 [[double-counting|두 가지로 세기]]의 곱집합의 개수로 (3)이 나온다. (4)는 같은 일을 자리마다 다른 집합으로 하고, (5)는 부분집합을 값이 $0$과 $1$인 함수로 바꾼다.
:::

:::hint
$g \in B^A$이고 $x \notin A$이면 $g$의 어떤 순서쌍도 첫째 성분이 $x$가 아닙니다. 그래서 $g \cup \{(x, b)\}$에서 첫째 성분이 $x$인 순서쌍은 $(x, b)$ 하나뿐입니다.
:::

:::hint
(5)에서는 $S$에서 $c_S$로, $c_S$에서 $c_S^{-1}(\{1\})$로 가면 $S$로 돌아오고, $g$에서 $g^{-1}(\{1\})$로, 다시 그 $c$로 가면 $g$로 돌아온다는 것을 보이세요.
:::

:::proof
**(1)의 증명.** $\emptyset \times B$에는 원소가 없다. 원소가 있다면 첫째 성분이 $\emptyset$에 드는 순서쌍이어야 하기 때문이다. 따라서 $f \in B^{\emptyset}$이면 $f \subseteq \emptyset \times B = \emptyset$이고, [[empty-set-is-subset|공집합은 모든 집합의 부분집합]]이므로 $f = \emptyset$이다. 거꾸로 $\emptyset \subseteq \emptyset \times B$이고, [[function]]의 두 조건은 "$\emptyset$의 모든 원소 $a$에 대하여"로 시작하므로 $\emptyset$은 $\emptyset$에서 $B$로의 함수이다. 그러므로 $B^{\emptyset} = \{\emptyset\}$이다. [[finite-set]]의 (F1)에 의해 $\{1, \dots, 1\} = \emptyset \cup \{1\} = \{1\}$이고, $\{(1, \emptyset)\}$은 $\{1\}$에서 $\{\emptyset\}$으로의 전단사이므로 $\{\emptyset\}$은 원소를 $1$개 갖는다.

$A \ne \emptyset$이고 $a \in A$라 하자. $f$가 $A$에서 $\emptyset$으로의 함수라면 함수의 조건 (존재)에 의해 $(a, b) \in f$인 $b \in \emptyset$이 있어야 하는데 그런 $b$는 없다. 따라서 $\emptyset^A$에는 원소가 없고 $\emptyset^A = \emptyset$이다.

**(2)의 증명.** $f \in B^{A \cup \{x\}}$이면 [[adding-or-removing-an-element|제한]] $f|_A$는 $A$에서 $B$로의 함수이고 $f(x) \in B$이므로 $(f|_A, f(x)) \in B^A \times B$이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\Phi$는 함수이다.

*$\Phi$는 단사이다.* $\Phi(f) = \Phi(f')$이면 순서쌍의 같음에 의해 $f|_A = f'|_A$이고 $f(x) = f'(x)$이다. $y \in A \cup \{x\}$이면 $y \in A$일 때 $f(y) = f|_A(y) = f'|_A(y) = f'(y)$이고, $y = x$일 때 $f(y) = f'(y)$이다. [[function]]의 함수의 같음에 의해 $f = f'$이다.

*$\Phi$는 전사이다.* $(g, b) \in B^A \times B$라 하고 $h = g \cup \{(x, b)\}$로 둔다. $g \subseteq A \times B$이고 $(x, b) \in (A \cup \{x\}) \times B$이므로 $h \subseteq (A \cup \{x\}) \times B$이다. $h$가 $A \cup \{x\}$에서 $B$로의 함수임을 보인다. $y \in A$이면 $y \ne x$이므로($x \notin A$) $h$에서 첫째 성분이 $y$인 순서쌍은 $g$의 것뿐이고, $g$가 함수이므로 그런 순서쌍은 정확히 하나 $(y, g(y))$이다. $y = x$이면 $g$의 순서쌍의 첫째 성분은 $A$에 들어 $x$가 아니므로, 첫째 성분이 $x$인 $h$의 순서쌍은 $(x, b)$ 하나뿐이다. 따라서 $h \in B^{A \cup \{x\}}$이고 $h(x) = b$이며 $y \in A$에서 $h(y) = g(y)$이다. 그러므로 $h|_A = \{(y, c) \in h : y \in A\} = g$이고 $\Phi(h) = (g, b)$이다.

**(3)의 증명.** 정수 $n \ge 0$에 대하여 $T(n)$을 "원소를 $n$개 갖는 모든 집합 $A$와 모든 유한집합 $B$에 대하여 $B^A$는 원소를 $|B|^n$개 갖는다"로 정하고 시작점이 $0$인 [[mathematical-induction]]으로 보인다.

*기초 단계.* $A$가 원소를 $0$개 가지면 [[finite-set]]의 (F2)에 의해 $A = \emptyset$이고, (1)에 의해 $B^A$는 원소를 $1 = |B|^0$개 갖는다.

*귀납 단계.* $k \ge 0$에서 $T(k)$가 참이라 하자. $A$가 원소를 $k + 1$개 갖고 $B$가 유한집합이라 하자. 전단사 $g : \{1, \dots, k+1\} \to A$를 잡으면 (F1)에 의해 $a = g(k+1)$은 $A$의 원소이다. $A' = A - \{a\}$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 원소를 $k$개 갖는다. $a \notin A'$이고 $A' \cup \{a\} = A$이다($A$의 원소는 $a$이거나 $a$가 아니어서 $A - \{a\}$에 든다). 귀납 가정에 의해 $B^{A'}$은 원소를 $|B|^k$개 가지므로, [[double-counting|두 가지로 세기]]의 (4)에 의해 $B^{A'} \times B$는 유한집합이고 원소를 $|B|^k \cdot |B|$개 갖는다. [[prime-power-divisors]]의 (1)의 (i)에 의해 $|B|^k \cdot |B| = |B|^{k+1}$이다. (2)의 $\Phi : B^{A} \to B^{A'} \times B$는 전단사이므로 (F3)에 의해 그 역관계는 $B^{A'} \times B$에서 $B^A$로의 전단사이고, (F4)에 의해 $B^A$는 원소를 $|B|^{k+1}$개 갖는다. 따라서 $T(k + 1)$이 참이다.

귀납법의 원리에 의해 모든 $n \ge 0$에서 $T(n)$이 참이다. $A$가 유한집합이면 원소를 $|A|$개 가지므로 $T(|A|)$에서 $|B^A| = |B|^{|A|}$이다. 둘째 문장은 (F2)에 의해 $\{1, \dots, n\}$이 원소를 $n$개 가지므로 $A = \{1, \dots, n\}$으로 둔 경우이다.

**(4)의 증명.** $1 \le i \le n$인 $i$마다 $X$의 부분집합 $A_i$가 정해져 있을 때의 $S$를 $S_n$으로 쓴다. 모든 $A_i$가 유한집합이면 $S_n$이 유한집합이고 $|S_n| = q_n$임을 $n$에 대한 [[mathematical-induction]](시작점 $0$)으로 보인다. 여기서 $q_0 = 1$이고, $n \ge 1$이면 $q_n$은 $|A_1|, \dots, |A_n|$의 [[finite-product|곱]]이다.

*기초 단계.* $n = 0$이면 [[finite-set]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고, 조건 "$1 \le i \le 0$인 모든 $i$에서 $g(i) \in A_i$"에는 해당하는 $i$가 없으므로 $S_0 = X^{\emptyset}$이다. (1)에 의해 이것은 원소를 $1 = q_0$개 갖는다.

*귀납 단계.* $n \ge 0$에서 성립한다고 하고, $1 \le i \le n + 1$인 $i$마다 유한집합 $A_i \subseteq X$가 정해져 있다고 하자. $S_n$은 처음 $n$개의 $A_1, \dots, A_n$에 대한 집합이고, 귀납 가정에 의해 유한집합이며 원소를 $q_n$개 갖는다. (F1)에 의해 $\{1, \dots, n+1\} = \{1, \dots, n\} \cup \{n + 1\}$이고 $n + 1 \notin \{1, \dots, n\}$이므로, (2)를 $A = \{1, \dots, n\}$, $x = n + 1$, $B = X$에 쓰면 $g$에 $(g|_{\{1, \dots, n\}}, g(n+1))$을 대응시키는 $\Phi$는 $X^{\{1, \dots, n+1\}}$에서 $X^{\{1, \dots, n\}} \times X$로의 전단사이다.

$g \in S_{n+1}$이면 $1 \le i \le n$에서 $g|_{\{1, \dots, n\}}(i) = g(i) \in A_i$이고 $g(n+1) \in A_{n+1}$이므로 $\Phi(g) \in S_n \times A_{n+1}$이다. 따라서 $\Phi$를 $S_{n+1}$로 제한하고 공역을 $S_n \times A_{n+1}$로 선언한 함수 $\Phi' : S_{n+1} \to S_n \times A_{n+1}$이 있고, $\Phi$가 단사이므로 $\Phi'$도 단사이다. $\Phi'$은 전사이다. $(h, a) \in S_n \times A_{n+1}$이면 (2)에 의해 $g = h \cup \{(n + 1, a)\}$는 $X^{\{1, \dots, n+1\}}$의 원소이고 $\Phi(g) = (h, a)$, 곧 $g|_{\{1, \dots, n\}} = h$이고 $g(n+1) = a$이다. 그러면 $1 \le i \le n$에서 $g(i) = h(i) \in A_i$이고 $g(n+1) = a \in A_{n+1}$이므로 $g \in S_{n+1}$이고 $\Phi'(g) = (h, a)$이다.

[[double-counting|두 가지로 세기]]의 (4)에 의해 $S_n \times A_{n+1}$은 유한집합이고 원소를 $q_n \cdot |A_{n+1}|$개 갖는다. $\Phi'$이 전단사이므로 (F3)에 의해 그 역관계는 $S_n \times A_{n+1}$에서 $S_{n+1}$로의 전단사이고, (F4)에 의해 $S_{n+1}$은 원소를 $q_n \cdot |A_{n+1}|$개 갖는다. 끝으로 $q_n \cdot |A_{n+1}| = q_{n+1}$이다. $n = 0$이면 $q_0 \cdot |A_1| = 1 \cdot |A_1| = |A_1|$이고 이것은 길이 $1$인 열의 곱 $q_1$이다. $n \ge 1$이면 [[finite-product|유한 곱]]의 정의에 의해 길이 $n + 1$인 열의 곱은 처음 $n$개의 곱에 $(n+1)$번째 항을 곱한 것이다. 귀납법의 원리에 의해 모든 $n \ge 0$에서 성립한다.

**(5)의 증명.** $x \in A$마다 $x \in S$인지 아닌지에 따라 값 $1$ 또는 $0$이 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $c_S$는 $A$에서 $\{0, 1\}$로의 함수이다. [[well-ordering-principle]]의 (L3)에 의해 $0 \ne 1$이다.

(i) $\Psi(S) = c_S$, $\Theta(g) = g^{-1}(\{1\})$로 둔다. [[image-and-preimage|역상]]은 $A$의 부분집합이므로 $\Theta(g) \in \mathscr{P}(A)$이다. 먼저 $\Theta(\Psi(S)) = S$이다. $x \in S$이면 $c_S(x) = 1$이어서 $x \in c_S^{-1}(\{1\})$이고, $x \in A$이고 $x \notin S$이면 $c_S(x) = 0 \ne 1$이어서 $x \notin c_S^{-1}(\{1\})$이기 때문이다. 다음으로 $\Psi(\Theta(g)) = g$이다. $x \in A$에서 $g(x) = 1$이면 $x \in g^{-1}(\{1\})$이므로 $c_{g^{-1}(\{1\})}(x) = 1 = g(x)$이다. $g(x) \ne 1$이면 $g(x) \in \{0, 1\}$이므로 $g(x) = 0$이고, $x \notin g^{-1}(\{1\})$이므로 $c_{g^{-1}(\{1\})}(x) = 0 = g(x)$이다. 함수의 같음에 의해 $\Psi(\Theta(g)) = g$이다.

$\Psi$는 단사이다. $\Psi(S) = \Psi(S')$이면 $S = \Theta(\Psi(S)) = \Theta(\Psi(S')) = S'$이다. $\Psi$는 전사이다. $g = \Psi(\Theta(g))$이다. 따라서 $\Psi$는 전단사이고, 두 등식에 의해 $\Theta$가 그 역이다.

(ii) $\{(1, 0), (2, 1)\}$은 $\{1, 2\}$에서 $\{0, 1\}$로의 전단사이므로($0 \ne 1$) $\{0, 1\}$은 원소를 $2$개 갖는다. (3)에 의해 $\{0, 1\}^A$는 원소를 $2^{|A|}$개 갖는다. (i)의 $\Psi$는 전단사이므로 [[finite-set]]의 (F3)에 의해 그 역 $\Theta$는 $\{0, 1\}^A$에서 $\mathscr{P}(A)$로의 전단사이고, (F4)에 의해 $\mathscr{P}(A)$는 원소를 $2^{|A|}$개 갖는다. $\blacksquare$
:::

## 예시와 반례

:::example[두 원소 집합에서 세 원소 집합으로]
$A = \{1, 2\}$, $B = \{p, q, r\}$이면 (3)에 의해 $|B^A| = 3^2 = 9$입니다. 함수 $f$는 순서쌍 $(f(1), f(2))$로 정해지므로 아홉 개는
$$
\begin{aligned}
&(p, p), (p, q), (p, r), \\
&(q, p), (q, q), (q, r), \\
&(r, p), (r, q), (r, r)
\end{aligned}
$$
입니다. 가로줄 하나가 $f(1)$이 같은 함수들인데, 이것은 (2)를 $A = \{2\}$, $x = 1$에 쓴 것과 같습니다. $f(1)$을 정하면 $f(2)$를 정하는 방법이 $B^{\{2\}}$의 원소의 개수 $3^1 = 3$만큼 있습니다.
:::

:::example[자리마다 집합이 다른 길이 3 인 열]
$X = \mathbb{Z}$, $A_1 = \{1, 2\}$, $A_2 = \{4, 5, 6\}$, $A_3 = \{9\}$로 두면 (4)에 의해 첫째 자리가 $A_1$에, 둘째 자리가 $A_2$에, 셋째 자리가 $A_3$에 드는 정수의 열은 $(2 \cdot 3) \cdot 1 = 6$개입니다. 열 $g$를 $(g(1), g(2), g(3))$으로 적으면
$$
\begin{aligned}
&(1, 4, 9), (1, 5, 9), (1, 6, 9), \\
&(2, 4, 9), (2, 5, 9), (2, 6, 9)
\end{aligned}
$$
입니다. $A_3$을 $\emptyset$으로 바꾸면 (4)의 곱은 $(2 \cdot 3) \cdot 0 = 0$이고, 실제로 셋째 자리에 들 수 있는 것이 없으므로 그런 열은 하나도 없습니다.
:::

:::example[원소가 둘인 집합의 부분집합과 0·1 함수]
$A = \{s, t\}$의 부분집합은 $\emptyset$, $\{s\}$, $\{t\}$, $\{s, t\}$의 넷이고, (5)의 (i)이 짝짓는 함수는 순서쌍 $(c_S(s), c_S(t))$로 적어 차례로 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$입니다. $\{0, 1\}^A$의 원소는 이 네 개뿐이므로 둘 사이가 전단사이고, (5)의 (ii)가 말하는 대로 $|\mathscr{P}(A)| = 2^2 = 4$입니다.
:::

:::counterexample[지수의 자리를 바꾼 셈]
$A = \{1, 2\}$, $B = \{p, q, r\}$이면 $A$에서 $B$로의 함수는 $|B|^{|A|} = 3^2 = 9$개이고 $B$에서 $A$로의 함수는 $|A|^{|B|} = 2^3 = 8$개입니다. 두 수가 다르므로 "정의역의 원소의 개수를 밑으로" 쓰면 이 경우에 틀린 답이 나옵니다. 지수가 되는 것은 값을 정해야 하는 자리, 곧 정의역의 원소의 개수입니다.
:::

## 확인 질문

:::check[$\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 가운데 $1$에서의 값이 $1$인 것은 몇 개인가?]
$4$개입니다. (2)를 $A = \{2, 3\}$, $x = 1$, $B = \{0, 1\}$에 쓰면 $\Phi$는 전단사이고, $f(1) = 1$인 $f$는 정확히 $\Phi(f)$의 둘째 성분이 $1$인 $f$입니다. 따라서 그런 $f$ 전체는 $\Phi$로 $\{0, 1\}^{\{2, 3\}} \times \{1\}$과 전단사로 짝지어지고, (3)과 [[double-counting|두 가지로 세기]]의 (4)에 의해 이 집합은 원소를 $2^2 \cdot 1 = 4$개 갖습니다.
:::

:::check[$\mathscr{P}(\mathscr{P}(\emptyset))$는 원소를 몇 개 갖는가?]
$\emptyset$은 원소를 $0$개 가지므로 (5)의 (ii)에 의해 $\mathscr{P}(\emptyset)$은 원소를 $2^0 = 1$개 갖습니다(그 원소는 $\emptyset$입니다). 다시 (5)의 (ii)에 의해 $\mathscr{P}(\mathscr{P}(\emptyset))$은 원소를 $2^1 = 2$개 갖고, 그 둘은 $\emptyset$과 $\{\emptyset\}$입니다.
:::
