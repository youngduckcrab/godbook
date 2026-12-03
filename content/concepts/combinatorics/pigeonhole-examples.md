---
title: 비둘기집 원리의 예
title_en: Examples of the Pigeonhole Principle
aliases: [합동인 두 정수, 이웃한 두 수, 두 색으로 칠한 쌍과 같은 색의 세 원소, 여섯 사람 문제, pigeonhole principle examples, monochromatic triangle]
kind: proposition
field: combinatorics
msc: ["05", "05D10"]
level: undergrad
summary: 비둘기집 원리를 함수와 섬유로 써서 세 가지를 증명한다. 정수 n + 1 개 가운데 법 n 으로 합동인 둘이 있고, 1 부터 2n 까지의 수에서 n + 1 개를 고르면 이웃한 두 수가 들어 있으며, 원소가 6 개 이상인 집합의 원소 2 개인 부분집합을 두 색으로 칠하면 세 쌍이 모두 같은 색인 서로 다른 세 원소가 있다. 원소가 5 개이면 마지막 것이 성립하지 않는 칠하기가 있다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, divisibility, division-theorem, congruence-modulo-n, residues-modulo-n, subset-of-finite-set, counting-by-fibres, counting-principles-examples, number-of-subsets-of-given-size, generalized-pigeonhole-principle]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Example 1.6.4, p.32; Theorem 1.6.5 의 증명, p.32–33; Example 1.6.8 과 Figure 1.6.1, p.33–34; Exercises 1.6 의 2번, 5번, 7번, 8번, p.35"
    checked: original
    note: "(1)의 증명은 정수를 나머지에 따라 상자에 넣는다. 출처 Example 1.6.4(연속한 항의 합 가운데 n 의 배수가 있다)와 Theorem 1.6.5(중국인의 나머지 정리)의 증명도 나머지를 상자의 이름으로 쓰는 같은 단계를 거친다. Exercises 1.6 의 5번은 정수 52 개 가운데 합이나 차가 100 으로 나누어떨어지는 둘이 있음을 묻는데, 나머지로 상자를 정하는 같은 발상이다. (2)는 1, …, 2n 에서 n + 1 개를 고르는 꼴이 Exercises 1.6 의 2번(1, …, 1000 에서 501 개를 고르면 한쪽이 다른 쪽을 나누는 두 수가 있고 500 개로는 그렇지 않다)과 같고, 결론은 다르다. (3)은 출처 Example 1.6.8(여섯 사람 가운데 서로 아는 셋이나 서로 모르는 셋이 있다)과 같은 내용이다. 출처는 꼭짓점 6 개의 완전그래프 K_6 의 변을 두 색으로 칠하는 문제로 바꾸고, 한 꼭짓점에 붙은 변 다섯에 Corollary 1.6.7(r = 3)을 써서 같은 색의 변 셋을 얻은 뒤 두 경우로 나눈다. 이 항목의 증명은 같은 길을 그래프라는 말 없이 원소 2 개인 부분집합 위의 함수로 쓰고, 원소가 6 개 이상인 집합으로 진술한다. (4)와 반례 '원소가 5 개인 집합의 칠하기'는 Figure 1.6.1(꼭짓점 5 개에서 같은 색의 삼각형이 없는 칠하기)과 같은 대상이다. 출처는 그림으로만 보이고, 이 항목은 차의 합으로 두 색을 따로 증명한다. Exercises 1.6 의 7번은 K_6 에서 같은 색의 삼각형이 둘 이상임을, 8번은 K_5 에서 그런 삼각형이 없으면 두 색의 변이 각각 길이 5 인 사이클을 이룬다는 것을 묻는다."
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, Additional Exercises 13번, source/exercises/gt-coloring.ptx:467–483, 14번, 485–498; 1.5 Proofs about Discrete Structures, 소절 Proofs about Functions, Corollary 1.5.9, source/sec_logic-structures.ptx:476–487; 1.4 Proofs, Additional Exercises 20번, source/exercises/logic-proofs.ptx:680–696"
    checked: original
    note: "2.5절 Additional Exercises 14번은 K_6 의 변을 빨강과 파랑으로 칠하면 같은 색의 삼각형이 반드시 있음을 증명하라고 하고, 힌트(493–497)는 13번에서 시작하라고 한다. 13번의 힌트(473–477)는 K_5 를 모든 꼭짓점에 빨간 변 둘, 파란 변 둘이 붙게 칠할 수 있다고 적는다. (3)이 14번과 같은 내용이고, (4)의 칠하기에서도 원소마다 색 1 인 쌍이 둘, 색 0 인 쌍이 둘이다. Corollary 1.5.9 는 학생 25 명 가운데 생일의 달이 같은 둘이 있다는 것을 단사가 아닌 함수로 보이는데, (1)과 (2)의 증명도 같은 방식으로 함수를 만들어 일반화한 비둘기집 원리를 쓴다. 1.4절 Additional Exercises 20번은 순서가 매겨진 115 편 가운데 본 60 편에 목록에서 정확히 네 편 떨어진 두 편이 있음을 증명하게 하고 힌트는 비둘기집 원리의 증명을 흉내 내라고 한다. 절반보다 많이 고르면 정해진 거리만큼 떨어진 두 수가 있다는 점에서 (2)의 (i)과 같은 발상이다(출처의 거리는 4, (2)의 거리는 1 이다)."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(오각형 칠하기 반례, 고정 번호 (1)). 자기 검토에서 틀린 부정 주장 1건(Levin Example 1.2.10), 블록 제목 1건, 줄 번호 2건, 빠진 겹침 4건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 차집합, 멱집합, 함수, 단사, 상과 역상은 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 짝수와 홀수는 [[even-and-odd]], 나누어떨어짐 $n \mid a$는 [[divisibility|나누어떨어짐]], 합동은 [[congruence-modulo-n|합동]], 나머지는 [[residues-modulo-n|법 n에 대한 나머지]]의 것이다. 원소가 $2$개인 부분집합 전체의 집합 $\mathscr{P}_2(X)$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 섬유는 [[counting-by-fibres|섬유로 나누어 세기]]의 것이다.

1. (법 $n$으로 합동인 두 정수) $n$이 자연수라 하자.
   - (i) $a : \{1, \dots, n + 1\} \to \mathbb{Z}$가 함수이고 $a(i)$를 $a_i$로 쓰면, $i \ne j$이고 $a_i \equiv a_j \pmod n$, 곧 $n \mid (a_i - a_j)$인 $i, j \in \{1, \dots, n + 1\}$이 있다.
   - (ii) $0, 1, \dots, n - 1$ 가운데 서로 다른 두 정수는 법 $n$으로 합동이 아니다. 곧 $x, y \in \{0, \dots, n - 1\}$이고 $x \equiv y \pmod n$이면 $x = y$이다.
2. (이웃한 두 수) $n$이 자연수라 하자.
   - (i) $S \subseteq \{1, \dots, 2n\}$이고 $|S| \ge n + 1$이면 $x \in S$이고 $x + 1 \in S$인 정수 $x$가 있다.
   - (ii) $\{1, \dots, 2n\}$의 원소 가운데 홀수인 것 전체의 집합 $T$는 원소를 $n$개 갖고, $x \in T$이며 $x + 1 \in T$인 정수 $x$는 없다.
3. (두 색으로 칠한 쌍) $X$가 원소를 $6$개 이상 갖는 유한집합이고 $c : \mathscr{P}_2(X) \to \{0, 1\}$이 함수라 하자. 그러면 서로 다른 세 원소 $u, v, w \in X$로서
   $$
   \begin{aligned}
   c(\{u, v\}) &= c(\{u, w\}) \\
   &= c(\{v, w\})
   \end{aligned}
   $$
   인 것이 있다.
4. (원소가 $5$개일 때) $X = \{1, \dots, 5\}$로 두고, $x < y$인 $x, y \in X$에 대하여 $y - x$가 $1$이거나 $4$이면 $c(\{x, y\}) = 1$, 그렇지 않으면 $c(\{x, y\}) = 0$으로 정한 함수 $c : \mathscr{P}_2(X) \to \{0, 1\}$을 보자. 서로 다른 세 원소 $u, v, w \in X$에 대하여 $c(\{u, v\})$, $c(\{u, w\})$, $c(\{v, w\})$ 세 값이 모두 같은 일은 없다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합, 차, 곱이 정수라는 것과 정수는 짝수이거나 홀수이며 둘 다인 것은 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, set differences, power sets, functions, injections, images and preimages are as in the entries on sets, subsets, set operations, power sets, functions, injections, surjections and bijections, and images and preimages. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Even and odd integers, divisibility $n \mid a$, congruences and remainders are as in the entries on even and odd integers, divisibility, congruence modulo $n$, and remainders modulo $n$. The set $\mathscr{P}_2(X)$ of all two-element subsets and integer intervals $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size, and fibres are as in the entry on counting by fibres.

1. (Two integers congruent modulo $n$) Let $n$ be a natural number.
   - (i) If $a : \{1, \dots, n + 1\} \to \mathbb{Z}$ is a function and we write $a_i$ for $a(i)$, then there are $i, j \in \{1, \dots, n + 1\}$ with $i \ne j$ and $a_i \equiv a_j \pmod n$, that is, $n \mid (a_i - a_j)$.
   - (ii) No two distinct integers among $0, 1, \dots, n - 1$ are congruent modulo $n$. That is, if $x, y \in \{0, \dots, n - 1\}$ and $x \equiv y \pmod n$, then $x = y$.
2. (Two neighbouring numbers) Let $n$ be a natural number.
   - (i) If $S \subseteq \{1, \dots, 2n\}$ and $|S| \ge n + 1$, then there is an integer $x$ with $x \in S$ and $x + 1 \in S$.
   - (ii) The set $T$ of odd elements of $\{1, \dots, 2n\}$ has $n$ elements, and there is no integer $x$ with $x \in T$ and $x + 1 \in T$.
3. (Pairs coloured with two colours) Let $X$ be a finite set with at least $6$ elements and let $c : \mathscr{P}_2(X) \to \{0, 1\}$ be a function. Then there are three distinct elements $u, v, w \in X$ with
   $$
   \begin{aligned}
   c(\{u, v\}) &= c(\{u, w\}) \\
   &= c(\{v, w\}).
   \end{aligned}
   $$
4. (With $5$ elements) Let $X = \{1, \dots, 5\}$, and consider the function $c : \mathscr{P}_2(X) \to \{0, 1\}$ defined, for $x, y \in X$ with $x < y$, by $c(\{x, y\}) = 1$ if $y - x$ is $1$ or $4$ and $c(\{x, y\}) = 0$ otherwise. For no three distinct elements $u, v, w \in X$ are the three values $c(\{u, v\})$, $c(\{u, w\})$, $c(\{v, w\})$ all equal.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L1)–(L3) of the entry on the well-ordering principle, and the accepted facts that sums, differences and products of integers are integers and that every integer is even or odd but not both.
:::

## 직관

세 예 모두 할 일은 같습니다. 무엇을 비둘기로, 무엇을 집으로 삼을지 정하고, "같은 집에 든 두 비둘기"가 원하는 관계에 있도록 함수를 만드는 것입니다. 그다음은 [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]가 해 줍니다.

(1)에서 비둘기는 첨자 $1, \dots, n + 1$이고 집은 나머지 $0, \dots, n - 1$입니다. 같은 집에 든 두 정수는 나머지가 같으니 차가 $n$의 배수입니다. (2)에서 집은 $\{1, 2\}, \{3, 4\}, \dots, \{2n - 1, 2n\}$의 $n$개이고, 같은 집에 든 서로 다른 두 수는 이웃한 두 수일 수밖에 없습니다.

(3)은 여섯 사람 가운데 서로 아는 셋이나 서로 모르는 셋이 있다는 이야기를, 두 사람의 쌍마다 "안다"($1$)와 "모른다"($0$)를 붙인 함수 $c$로 쓴 것입니다. 한 사람 $u$를 정하면 나머지 다섯 이상과의 관계가 두 색 가운데 하나이므로, 일반화한 비둘기집 원리에 의해 같은 색인 상대가 셋 이상 있습니다. 그 셋 사이에 그 색이 하나라도 있으면 $u$와 함께 같은 색의 세 원소가 되고, 하나도 없으면 그 셋이 모두 다른 색으로 이어져 있습니다. (4)는 사람이 다섯이면 이 결론이 성립하지 않는 관계가 있다는 것입니다. $1, 2, 3, 4, 5$를 원 위에 차례로 놓고 원 위에서 이웃한 쌍에만 $1$을 붙인 것입니다.

## 증명

:::idea
(1)은 첨자를 나머지로 보내는 함수에, (2)는 $x$를 $\{2q + 1, 2q + 2\}$의 번호 $q + 1$로 보내는 함수에 일반화한 비둘기집 원리를 $k = 1$로 쓴다. (3)은 한 원소 $u$에서 나머지 원소로 가는 쌍의 색을 함수로 보고 $k = 2$로 쓴 뒤 두 경우로 나눈다. (4)는 $u < v < w$로 두고 두 차의 합을 따진다.
:::

:::hint
(2)에서 $x \in \{1, \dots, 2n\}$이면 [[division-theorem|나눗셈 정리]]로 $x - 1 = 2q + r$, $0 \le r < 2$인 $q$, $r$이 하나로 정해집니다. 같은 $q$를 갖는 서로 다른 두 $x$는 $r$만 다릅니다.
:::

:::hint
(4)에서 $u < v < w$이면 $w - u = (v - u) + (w - v)$입니다. 세 쌍이 모두 색 $1$이면 세 차가 모두 $1$이나 $4$이고, 모두 색 $0$이면 세 차가 모두 $2$나 $3$입니다. 두 경우 모두 이 등식과 맞지 않습니다.
:::

:::proof
먼저 작은 사실 둘을 보인다.

(가) 집합 $X$의 서로 다른 두 원소 $x$, $y$에 대하여 $\{x, y\}$는 원소를 $2$개 갖는다. [[finite-set]]의 (F2)에 의해 $\{1\}$은 원소를 $1$개 가지므로 $1$을 $x$로 보내는 함수가 $\{1\}$에서 $\{x\}$로의 전단사이고, $\{x\}$는 원소를 $1$개 갖는다. $y \notin \{x\}$이므로 [[adding-or-removing-an-element]]의 (a)에 의해 $\{x\} \cup \{y\} = \{x, y\}$는 원소를 $2$개 갖는다. 따라서 $X$가 유한집합이면 $\{x, y\} \in \mathscr{P}_2(X)$이다.

(나) [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (5)의 마지막 문장에 의해, 유한집합 $A$, $B$와 함수 $f : A \to B$에서 $|A| > |B|$이면 $a \ne a'$이고 $f(a) = f(a')$인 $a, a' \in A$가 있다.

**(1)의 증명.** (i) $i \in \{1, \dots, n + 1\}$마다 $a_i$를 $n$으로 나눈 나머지를 $f(i)$로 둔다. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $f(i)$는 $0 \le f(i) \le n - 1$인 정수로 하나 정해지므로 $f : \{1, \dots, n + 1\} \to \{0, \dots, n - 1\}$은 함수이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $\{0, \dots, n - 1\}$은 원소를 $(n - 1) - 0 + 1 = n$개 갖고, (F2)에 의해 $\{1, \dots, n + 1\}$은 원소를 $n + 1$개 갖는다. (L3)에 의해 $n + 1 > n$이므로 (나)에 의해 $i \ne j$이고 $f(i) = f(j)$인 $i, j$가 있다. 나머지에 관한 항목의 (2)에 의해 $a_i \equiv a_j \pmod n$이고, [[congruence-modulo-n|합동]]의 정의에 의해 $n \mid (a_i - a_j)$이다.

(ii) $x \in \{0, \dots, n - 1\}$이면 $x - x = 0 = n \cdot 0$이므로 $n \mid (x - x)$, 곧 $x \equiv x \pmod n$이고 $0 \le x \le n - 1$이다. 나머지에 관한 항목의 (1)에 의해 이런 성질의 정수는 $x$를 $n$으로 나눈 나머지 하나뿐이므로, $x$를 $n$으로 나눈 나머지는 $x$이다. $y$도 같다. $x \equiv y \pmod n$이면 같은 항목의 (2)에 의해 두 나머지가 같으므로 $x = y$이다.

**(2)의 증명.** (i) $x \in \{1, \dots, 2n\}$이라 하자. [[division-theorem|나눗셈 정리]]를 $x - 1$과 $2$에 쓰면 $x - 1 = 2q + r$이고 $0 \le r < 2$인 정수 $q$, $r$이 하나씩 정해진다. (Z1)에 의해 $r = 0$이거나 $r = 1$이다($0 < r$이면 $1 \le r$이고, $r < 2$와 (Z1)에서 $r + 1 \le 2$, 곧 $r \le 1$이므로 (L2)에 의해 $r = 1$이다). $q \ge 0$이다. $q < 0$이면 (Z1)에 의해 $q \le -1$이고, (Z7)을 두 번 쓰면 $2q = q + q \le (-1) + (-1) = -2$이며 $r \le 1$과 (Z7)에서 $x - 1 = 2q + r \le -2 + 1 = -1$이다. 그런데 $1 \le x$이므로 (Z7)에 의해 $0 \le x - 1$이고, (L3)의 $-1 < 0$과 (Z6)에 의해 $x - 1 < x - 1$이 되어 (L1)에 어긋난다. $q \le n - 1$이다. $q \ge n$이면 같은 방법으로 $2q \ge 2n$이고 $r \ge 0$이므로 $x - 1 = 2q + r \ge 2n$인데, $x \le 2n$이므로 $x - 1 \le 2n - 1$이고 (L3)에 의해 $2n - 1 < 2n$이어서 (Z6)에 의해 $x - 1 < 2n \le x - 1$, 곧 (L1)에 어긋난다. 따라서 $1 \le q + 1 \le n$이고, $f(x) = q + 1$로 정한 $f : \{1, \dots, 2n\} \to \{1, \dots, n\}$은 함수이다.

[[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $S$는 유한집합이다. $S$가 원소를 $m$개 갖는다고 하면 $m \ge n + 1 > n$이다((L3)과 (Z6)). $f$의 $S$로의 제한 $f|_S : S \to \{1, \dots, n\}$에 (나)를 쓰면 $x \ne y$이고 $f(x) = f(y)$인 $x, y \in S$가 있다. $x - 1 = 2q + r$, $y - 1 = 2q' + r'$을 위와 같이 두면 $q + 1 = q' + 1$이므로 $q = q'$이다. $r = r'$이면 $x - 1 = y - 1$이므로 $x = y$가 되어 어긋난다. 따라서 $r$과 $r'$은 하나가 $0$, 다른 하나가 $1$이다. $r = 0$, $r' = 1$이면 $y = 2q + 2 = x + 1$이므로 $x \in S$, $x + 1 = y \in S$이다. $r = 1$, $r' = 0$이면 $x = y + 1$이므로 $y \in S$, $y + 1 \in S$이다.

(ii) [[counting-principles-examples|세기의 기본 원리의 예]]의 (1)의 (i)을 $m = n$에 쓰면 $T$는 원소를 $n$개 갖는다. $x \in T$이고 $x + 1 \in T$라 하면 $x$가 홀수이므로 $x = 2a + 1$인 정수 $a$가 있고, $x + 1 = 2(a + 1)$은 짝수이다. 그런데 $x + 1 \in T$이므로 $x + 1$은 홀수이기도 하여 [[even-and-odd]]에서 받아들인 사실(둘 다인 정수는 없다)에 어긋난다.

**(3)의 증명.** $X$가 원소를 $m$개 갖고 $m \ge 6$이라 하자. 전단사 $h : \{1, \dots, m\} \to X$가 있고 $1 \in \{1, \dots, m\}$이므로 $u = h(1)$은 $X$의 원소이다. $Y = X - \{u\}$로 두면 [[adding-or-removing-an-element]]의 (b)에 의해 $Y$는 원소를 $m - 1$개 갖고, $m - 1 \ge 5$이다. $y \in Y$이면 $y \ne u$이므로 (가)에 의해 $\{u, y\} \in \mathscr{P}_2(X)$이고, $g(y) = c(\{u, y\})$로 정한 $g : Y \to \{0, 1\}$은 함수이다. (가)에 의해 $\{0, 1\}$은 원소를 $2$개 갖고 $m - 1 \ge 5 > 2 \cdot 2$이므로 일반화한 비둘기집 원리의 (1)을 $k = 2$에 쓰면 $|g^{-1}(\{e\})| \ge 3$인 $e \in \{0, 1\}$이 있고, 같은 항목의 (5)에 의해 단사 $t : \{1, 2, 3\} \to Y$로서 $g(t(1)) = g(t(2)) = g(t(3)) = e$인 것이 있다. $y_i = t(i)$로 두면 $y_1$, $y_2$, $y_3$은 서로 다르고 모두 $u$와 다르며 $c(\{u, y_i\}) = e$이다.

*경우 1: 어떤 $i < j$에서 $c(\{y_i, y_j\}) = e$.* 그러면 $u$, $y_i$, $y_j$는 서로 다른 세 원소이고 $c(\{u, y_i\}) = c(\{u, y_j\}) = c(\{y_i, y_j\}) = e$이다.

*경우 2: 모든 $i < j$에서 $c(\{y_i, y_j\}) \ne e$.* $c$의 값은 $0$이나 $1$이므로 세 값 $c(\{y_1, y_2\})$, $c(\{y_1, y_3\})$, $c(\{y_2, y_3\})$은 모두 $\{0, 1\}$에서 $e$가 아닌 하나의 원소와 같다. 따라서 $y_1$, $y_2$, $y_3$이 구하는 세 원소이다.

**(4)의 증명.** 먼저 $c$가 함수로 정해진다는 것을 본다. $\{x, y\} \in \mathscr{P}_2(X)$이면 $x \ne y$이므로 (Z5)에 의해 $x < y$이거나 $y < x$이고, 두 원소 가운데 작은 쪽과 큰 쪽이 정해져 $c$의 값이 하나 정해진다. $x < y$이고 $x, y \in X$이면 $1 \le y - x$((Z1)과 (Z7))이고 $y - x \le 5 - 1 = 4$((Z7))이므로 $y - x \in \{1, 2, 3, 4\}$이다. 따라서 $c(\{x, y\}) = 0$인 것은 정확히 $y - x$가 $2$이거나 $3$일 때이다.

서로 다른 $u, v, w \in X$에서 세 값이 모두 같다고 가정한다. 세 쌍은 세 원소의 이름을 바꾸어도 같은 세 집합이므로, (Z5)로 세 수를 크기순으로 다시 이름 붙여 $u < v < w$라 해도 된다. $p = v - u$, $s = w - v$로 두면 $w - u = p + s$이고, 세 차 $p$, $s$, $p + s$는 모두 $\{1, 2, 3, 4\}$에 속한다.

*세 값이 모두 $1$인 경우.* $p$, $s$, $p + s$가 모두 $1$이나 $4$이다. $p$, $s$ 가운데 하나가 $4$이면 $p + s \ge 4 + 1 = 5 > 4$가 되어 어긋나므로 $p = s = 1$이고 $p + s = 2$인데, $2$는 $1$도 $4$도 아니다.

*세 값이 모두 $0$인 경우.* $p$, $s$, $p + s$가 모두 $2$나 $3$이다. 그러면 $p + s \ge 2 + 2 = 4 > 3$이므로 $p + s$는 $2$도 $3$도 아니다.

두 경우 모두 어긋나므로 세 값이 모두 같은 일은 없다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 로 합동인 두 수]
정수 $17, -3, 40, 9, 26, 11$을 차례로 $a_1, \dots, a_6$이라 합시다. $n = 5$이고 수가 $6$개이므로 (1)의 (i)에 의해 차가 $5$의 배수인 두 수가 있습니다. 실제로 나머지를 구하면 $17 = 3 \cdot 5 + 2$, $-3 = (-1) \cdot 5 + 2$, $40 = 8 \cdot 5 + 0$, $9 = 1 \cdot 5 + 4$, $26 = 5 \cdot 5 + 1$, $11 = 2 \cdot 5 + 1$이므로 나머지는 $2, 2, 0, 4, 1, 1$입니다. $17 - (-3) = 20 = 5 \cdot 4$, $26 - 11 = 15 = 5 \cdot 3$이 그런 두 쌍입니다. 이 정리는 그런 쌍이 있다는 것만 말하고, 몇 쌍인지는 말하지 않습니다.
:::

:::example[1 부터 8 까지에서 다섯 개 고르기]
$n = 4$이면 $\{1, \dots, 8\}$의 집은 $\{1, 2\}, \{3, 4\}, \{5, 6\}, \{7, 8\}$입니다. 다섯 개 $\{1, 3, 5, 7, 8\}$을 고르면 $7$과 $8$이 같은 집에 들고 이웃합니다. (2)의 (ii)의 $T = \{1, 3, 5, 7\}$처럼 네 개만 고르면 이웃한 두 수가 없을 수 있습니다. 그래서 (2)의 (i)의 $n + 1$은 $n$으로 낮출 수 없습니다.
:::

:::counterexample[원소가 5 개인 집합의 칠하기]
(3)에서 "원소를 $6$개 이상"을 "원소를 $5$개"로 바꾸면 결론이 성립하지 않을 수 있습니다. (4)의 칠하기에서 색이 $1$인 쌍은 $\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}, \{1, 5\}$이고 색이 $0$인 쌍은 $\{1, 3\}, \{1, 4\}, \{2, 4\}, \{2, 5\}, \{3, 5\}$입니다. 예를 들어 $\{1, 2, 3\}$의 세 쌍은 색이 $1, 0, 1$이고, $\{1, 3, 5\}$의 세 쌍은 색이 $0, 1, 0$입니다. (4)가 말하듯 어느 세 원소도 세 쌍의 색이 모두 같지 않습니다. 원소가 다섯이면 한 원소에 붙은 쌍이 넷뿐이고 $4 > 2 \cdot 2$가 아니어서 (3)의 증명처럼 [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (1)을 $k = 2$로 쓸 수 없습니다. 실제로 이 칠하기에서는 각 원소에 색 $1$인 쌍이 둘, 색 $0$인 쌍이 둘씩 붙습니다.
:::

## 확인 질문

:::check[1 부터 10 까지의 정수에서 몇 개를 고르면 이웃한 두 수가 반드시 들어 있는가?]
$6$개입니다. (2)의 (i)을 $n = 5$에 쓰면 $6$개를 고를 때 이웃한 두 수가 들어 있고, (2)의 (ii)에 의해 홀수 $1, 3, 5, 7, 9$의 다섯 개에는 이웃한 두 수가 없습니다.
:::

:::check[정수 8 개가 있으면 차가 7 의 배수인 두 수가 반드시 있는가? 정수 7 개이면 어떤가?]
$8$개이면 있습니다. (1)의 (i)을 $n = 7$에 쓰면 됩니다. $7$개이면 없을 수 있습니다. (1)의 (ii)에 의해 $0, 1, \dots, 6$은 어느 두 수도 법 $7$로 합동이 아닙니다.
:::
