---
title: 일반화한 비둘기집 원리
title_en: Generalized Pigeonhole Principle
aliases: [일반화된 비둘기집 원리, 강한 비둘기집 원리, 서랍 원리의 일반화, generalized pigeonhole principle, strong pigeonhole principle]
kind: theorem
field: combinatorics
msc: ["05"]
level: undergrad
summary: 유한집합 A 에서 유한집합 B 로의 함수에서, |A| 가 k|B| 보다 크면 원소를 k + 1 개 이상 갖는 섬유가 있고, |A| 가 k|B| 보다 작으면 원소가 k − 1 개 이하인 섬유가 있으며, 섬유마다 문턱을 달리 정한 꼴도 성립한다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, pigeonhole-principle, cartesian-product, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, residues-modulo-n, sum-over-a-finite-set, counting-by-fibres, double-counting, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "1.2 Implications, 소절 Related Statements, Example 1.2.10, source/sec_logic-implications.ptx:692–726; 1.4 Proofs, 소절 Proof by Contradiction, Example 1.4.18, source/sec_logic-proofs.ptx:1001–1027; 1.5 Proofs about Discrete Structures, 소절 Proofs about Functions, Proposition 1.5.8, source/sec_logic-structures.ptx:458–469 와 그 뒤 문단 472–474, Corollary 1.5.9, 476–487; 1.4 Additional Exercises 5번, source/exercises/logic-proofs.ptx:290–353, 18번, 623–662; 3.4 Combinations and Permutations, Example 3.4.8 의 풀이, source/sec_counting-combperm.ptx:504; 3.8 Advanced Counting Using PIE, 문단 source/sec_counting-advPIE.ptx:394"
    checked: original
    note: "출처 Example 1.4.18 은 'n 마리보다 많은 비둘기가 n 개의 비둘기집에 날아들면 어느 집에는 두 마리 이상이 있다'를 귀류법으로 증명한다(모든 집에 한 마리 이하이면 비둘기는 많아야 n 마리). Proposition 1.5.8 은 유한집합 사이의 함수에서 |A| > |B| 이면 단사가 아니라는 것을 대우로 증명하고, 그 뒤 문단(472–474)이 이것을 비둘기집 원리의 한 정식화라 부른다. 이것은 이 항목의 (1)에서 k = 1 인 경우와 (5)를 함께 쓴 것이다. 출처의 증명은 '단사이면 B 의 원소마다 많아야 하나의 원소가 그리로 간다'는 말로 개수를 어림하고, 이 항목은 섬유로 나누어 센 합과 합의 단조성으로 어림한다. k ≥ 2 인 경우는 출처에 예와 연습문제로 나온다. Example 1.2.10 은 카드 아홉 장을 뽑으면 같은 무늬가 세 장 이상이라는 것을 대우('무늬마다 두 장 이하이면 많아야 여덟 장')로 보이는데, (1)과 (2)의 |B| = 4, k = 2 인 경우이다. Additional Exercises 5번의 1은 주사위 40 개를 던지면 같은 눈이 일곱 개 이상 나온다는 것을 묻고, 풀이(311–323)는 '각 눈이 여섯 번 이하이면 주사위는 36 개 이하'라는 대우로 증명한다. 이것은 (1)의 |B| = 6, k = 6 인 경우이고, 예시 '정수 100 개의 나머지'는 같은 발상이다. 18번은 카드에서 같은 숫자 셋, 같은 무늬 다섯이 반드시 나오게 하는 가장 작은 장수를 묻는데, 이것은 (1)과 반례 '섬유의 크기가 모두 k 인 함수'로 답하는 물음이다. 확인 질문 '원소가 5 개인 집합에서 원소가 7 개인 집합으로의 함수는 전사일 수 있는가?'의 답은 3.4절 Example 3.4.8 의 풀이(504)와 3.8절의 문단(394)이 공역이 정의역보다 크면 전사가 없다고 적는 것과 같은 결론이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Theorem 1.6.1, p.31; Example 1.6.4, p.32; Theorem 1.6.5, p.32–33; Theorem 1.6.6, Corollary 1.6.7, p.33"
    checked: original
    note: "출처 Theorem 1.6.1 은 물건 n + 1 개 이상을 상자 n 개에 넣으면 어느 상자에 둘 이상이 있다는 것이고, 증명은 '모든 상자에 하나 이하이면 물건은 많아야 1 + 1 + ⋯ + 1 = n 개'라는 귀류법이다. Theorem 1.6.6 은 양의 정수 r_1, …, r_n 과 물건 X ≥ (Σ r_i) − n + 1 개에서 어떤 상자 i 에 r_i 개 이상이 들어 있다는 것이고, 증명은 '그렇지 않으면 물건은 많아야 (r_1 − 1) + ⋯ + (r_n − 1) = (Σ r_i) − n < X 개'라는 귀류법이다. 이 항목의 (4)는 같은 진술을 함수와 섬유로 쓴 것이고, r(b) 가 양의 정수라는 가정은 증명에 쓰이지 않아 두지 않았다. Corollary 1.6.7 은 r > 0 이고 X ≥ n(r − 1) + 1 이면 어느 상자에 r 개 이상이 있다는 것인데, 이 항목의 (1)에서 k = r − 1 로 둔 것과 같다(정수에서 X ≥ n(r − 1) + 1 과 X > n(r − 1) 은 같은 조건이다). 출처는 물건을 상자에 '넣는' 것을 함수로 쓰지 않는다. Theorem 1.6.1 과 Theorem 1.6.6 의 증명에서 '모든 상자의 물건이 문턱보다 적으면 물건의 총수가 어떤 수 이하'라고 어림하는 단계가 (2)와 같은 내용이다. 예시 '과일 세 가지의 문턱'은 Theorem 1.6.6 에 수를 넣은 것이다. Example 1.6.4(p.32)와 Theorem 1.6.5 의 증명(p.32–33)은 정수를 나머지에 따라 상자에 넣는데, 예시 '정수 100 개의 나머지'도 나머지를 공역으로 삼는 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(오각형 칠하기 반례, 고정 번호 (1)). 자기 검토에서 틀린 부정 주장 1건(Levin Example 1.2.10), 블록 제목 1건, 줄 번호 2건, 빠진 겹침 4건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 함수, 단사와 전사, 상 $f(X)$와 역상 $f^{-1}(Y)$는 [[set]], [[subset]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이고, 함수의 제한은 [[adding-or-removing-an-element]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 섬유 $f^{-1}(\{b\})$는 [[counting-by-fibres|섬유로 나누어 세기]]의 것이고, 유한집합 위의 합 $\sum_{b \in B}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

아래에서 $A$와 $B$는 유한집합이고 $f : A \to B$는 함수이며 $k$는 $0$ 이상인 정수이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (1)의 (iii)에 의해 모든 $b \in B$에서 섬유 $f^{-1}(\{b\})$는 유한집합이므로 그 원소의 개수가 정해진다.

1. (원소가 많은 섬유) $|A| > k \cdot |B|$이면 $|f^{-1}(\{b\})| \ge k + 1$인 $b \in B$가 있다.
2. (모든 섬유가 작을 때) 모든 $b \in B$에서 $|f^{-1}(\{b\})| \le k$이면 $|A| \le k \cdot |B|$이다.
3. (원소가 적은 섬유) $|A| < k \cdot |B|$이면 $|f^{-1}(\{b\})| \le k - 1$인 $b \in B$가 있다. 특히 $|A| < |B|$이면 $f^{-1}(\{b\}) = \emptyset$, 곧 $b \notin f(A)$인 $b \in B$가 있고, 따라서 $f$는 전사가 아니다.
4. (섬유마다 다른 문턱) $r : B \to \mathbb{Z}$가 함수이고
   $$
   |A| \ge \sum_{b \in B} r(b) - |B| + 1
   $$
   이면 $|f^{-1}(\{b\})| \ge r(b)$인 $b \in B$가 있다. 오른쪽의 합은 $b$에서의 값이 정수 $r(b)$인 함수 $B \to \mathbb{R}$의 합이고, 이 부등식은 실수의 부등식이다.
5. (같은 값을 갖는 서로 다른 원소) $b \in B$이고 $|f^{-1}(\{b\})| \ge k + 1$이면, 단사 $g : \{1, \dots, k + 1\} \to A$로서 $1 \le i \le k + 1$인 모든 정수 $i$에서 $f(g(i)) = b$인 것이 있다. 곧 $f$의 값이 모두 $b$인 서로 다른 원소 $g(1), \dots, g(k + 1)$이 있다. 특히 $|A| > |B|$이면 $a \ne a'$이고 $f(a) = f(a')$인 $a, a' \in A$가 있다. 이 마지막 문장은 [[pigeonhole-principle|비둘기집 원리]]의 2와 같은 결론이다.

$k \cdot |B|$, $k + 1$, $k - 1$은 정수의 계산이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), (L3)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이고, 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Sets, subsets, functions, injections and surjections, images $f(X)$ and preimages $f^{-1}(Y)$ are as in the entries on sets, subsets, functions, injections, surjections and bijections, and images and preimages, and restrictions of functions are as in the entry on adding or removing one element. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Fibres $f^{-1}(\{b\})$ are as in the entry on counting by fibres, and sums $\sum_{b \in B}$ over a finite set are as in the entry on sums over a finite set.

Below, $A$ and $B$ are finite sets, $f : A \to B$ is a function and $k$ is an integer at least $0$. By (1)(iii) of the entry on counting by fibres, every fibre $f^{-1}(\{b\})$ with $b \in B$ is a finite set, so its number of elements is defined.

1. (A fibre with many elements) If $|A| > k \cdot |B|$, then there is $b \in B$ with $|f^{-1}(\{b\})| \ge k + 1$.
2. (When every fibre is small) If $|f^{-1}(\{b\})| \le k$ for every $b \in B$, then $|A| \le k \cdot |B|$.
3. (A fibre with few elements) If $|A| < k \cdot |B|$, then there is $b \in B$ with $|f^{-1}(\{b\})| \le k - 1$. In particular, if $|A| < |B|$, then there is $b \in B$ with $f^{-1}(\{b\}) = \emptyset$, that is, $b \notin f(A)$, and hence $f$ is not surjective.
4. (A different threshold for each fibre) If $r : B \to \mathbb{Z}$ is a function and
   $$
   |A| \ge \sum_{b \in B} r(b) - |B| + 1,
   $$
   then there is $b \in B$ with $|f^{-1}(\{b\})| \ge r(b)$. The sum on the right is the sum of the function $B \to \mathbb{R}$ whose value at $b$ is the integer $r(b)$, and the inequality is an inequality of real numbers.
5. (Distinct elements with the same value) If $b \in B$ and $|f^{-1}(\{b\})| \ge k + 1$, then there is an injection $g : \{1, \dots, k + 1\} \to A$ with $f(g(i)) = b$ for every integer $i$ with $1 \le i \le k + 1$. That is, there are distinct elements $g(1), \dots, g(k + 1)$ at which $f$ takes the value $b$. In particular, if $|A| > |B|$, then there are $a, a' \in A$ with $a \ne a'$ and $f(a) = f(a')$. This last sentence is the same conclusion as 2 of the entry on the pigeonhole principle.

$k \cdot |B|$, $k + 1$ and $k - 1$ are computed as integers. In the proof we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7), (L1), (L3) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. By (K7) of the entry on real-number arithmetic, integers are real numbers, and the agreement of the order of the integers with the order of the reals is (10) of the entry on order properties of the reals.
:::

## 직관

비둘기 $|A|$마리가 집 $|B|$개에 들어가고, $f(a)$는 비둘기 $a$가 들어간 집입니다. 섬유 $f^{-1}(\{b\})$는 집 $b$에 들어간 비둘기들입니다. 모든 집에 $k$마리 이하가 들어 있으면 비둘기는 모두 합해 많아야 $k \cdot |B|$마리입니다. 이것이 (2)이고, 그 대우가 (1)입니다. 비둘기가 그보다 많으면 어느 집에는 $k + 1$마리 이상이 들어 있습니다. 거꾸로 모든 집에 $k$마리 이상이 있으면 비둘기는 $k \cdot |B|$마리 이상이므로, 그보다 적으면 어느 집은 $k - 1$마리 이하입니다. 이것이 (3)입니다.

$k = 1$이면 (1)은 [[pigeonhole-principle|비둘기집 원리]]가 말하는 "어느 집에 두 마리 이상"입니다. 이 항목은 그 원리를 쓰지 않고 섬유로 나누어 센 개수와 합의 크기 비교로 다시 증명합니다. 어느 집인지는 알려 주지 않고 그런 집이 있다는 것만 말합니다. (4)는 집마다 문턱을 다르게 둔 것으로, 모든 문턱이 $k + 1$이면 (1)이 됩니다.

## 증명

:::idea
[[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|A|$는 섬유의 원소의 개수를 모두 더한 것이다. 섬유가 모두 작으면 그 합이 작고, 모두 크면 합이 크다. (1), (3), (4)는 이 어림의 대우이고, (5)는 섬유를 $\{1, \dots, m\}$으로 늘어놓은 전단사를 앞부분으로 제한한 것이다.
:::

:::hint
$|A| = \sum_{b \in B} |f^{-1}(\{b\})|$에서 각 항을 $k$로 바꾸면 합이 어떻게 되는지 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)로 따져 보세요.
:::

:::hint
(4)에서는 각 항이 $r(b) - 1$ 이하라고 가정하고 합을 어림합니다. 정수 $x$가 "$x \ge r$"이 아니면 $x \le r - 1$이라는 것은 (Z5)와 (Z1)로 보입니다.
:::

:::proof
$b \in B$마다 $n_b = |f^{-1}(\{b\})|$로 둔다. 이것은 $0$ 이상인 정수이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)를 $I = B$, $p = f$에 쓰면 ($A$가 유한집합이므로)
$$
|A| = \sum_{b \in B} n_b
$$
이다. 오른쪽은 $b$에서의 값이 $n_b$인 함수 $B \to \mathbb{R}$의 합이다. 정수 $x$, $c$에 대하여 다음 (가)를 쓴다.

(가) "$x \ge c$"가 아니면 $x \le c - 1$이고, "$x \le c - 1$"이 아니면 $x \ge c$이다. 앞의 것: (Z5)에 의해 $x < c$이고 (Z1)에 의해 $x + 1 \le c$이며, 양변에서 $1$을 빼면 (Z7)에 의해 $x \le c - 1$이다. 뒤의 것: (Z5)에 의해 $c - 1 < x$이고 (Z1)에 의해 $(c - 1) + 1 \le x$, 곧 $c \le x$이다.

**(2)의 증명.** 모든 $b \in B$에서 $n_b \le k$라 하자. [[order-properties-of-reals]]의 (10)에 의해 이것은 실수의 부등식이기도 하다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)와 (iv)에 의해
$$
|A| = \sum_{b \in B} n_b \le \sum_{b \in B} k = |B| \cdot k
$$
이다. (10)에 의해 정수로서 $|A| \le k \cdot |B|$이다.

**(1)의 증명.** $|A| > k \cdot |B|$라 하고, $n_b \ge k + 1$인 $b \in B$가 없다고 가정한다. 그러면 모든 $b \in B$에서 "$n_b \ge k + 1$"이 아니므로 (가)에 의해 $n_b \le k$이다. (2)에 의해 $|A| \le k \cdot |B|$인데, 이것은 $k \cdot |B| < |A|$와 (L1)에 의해 함께 성립하지 않는다. 따라서 $n_b \ge k + 1$인 $b \in B$가 있다.

**(3)의 증명.** $|A| < k \cdot |B|$라 하고, $n_b \le k - 1$인 $b \in B$가 없다고 가정한다. 그러면 (가)에 의해 모든 $b \in B$에서 $k \le n_b$이고, 유한집합 위의 합의 (4)의 (ii)와 (iv)에 의해 실수로서
$$
k \cdot |B| = \sum_{b \in B} k \le \sum_{b \in B} n_b = |A|
$$
이다. (10)에 의해 정수로서 $k \cdot |B| \le |A|$인데, 이것은 $|A| < k \cdot |B|$와 (L1)에 의해 함께 성립하지 않는다. 따라서 $n_b \le k - 1$인 $b \in B$가 있다.

특히 $|A| < |B|$이면 $|A| < 1 \cdot |B|$이므로 $n_b \le 0$인 $b \in B$가 있다. $n_b \ge 0$이므로 [[well-ordering-principle]]의 (L2)에 의해 $n_b = 0$이고, [[finite-set]]의 (F2)에 의해 $f^{-1}(\{b\}) = \emptyset$이다. $b \in f(A)$라면 [[image-and-preimage|상과 역상]]의 1에 의해 $f(a) = b$인 $a \in A$가 있고, 같은 항목의 2에 의해 $a \in f^{-1}(\{b\})$이어서 섬유가 공집합인 것에 어긋난다. 따라서 $b \notin f(A)$이고, $b$는 어느 $a \in A$의 값도 아니므로 $f$는 전사가 아니다.

**(4)의 증명.** $n_b \ge r(b)$인 $b \in B$가 없다고 가정한다. 그러면 (가)에 의해 모든 $b \in B$에서 $n_b \le r(b) - 1$이다. 유한집합 위의 합의 (4)의 (ii), (i), (iv)를 차례로 쓰면 실수로서
$$
\begin{aligned}
|A| &= \sum_{b \in B} n_b \\
&\le \sum_{b \in B} \bigl(r(b) - 1\bigr) \\
&= \sum_{b \in B} r(b) - \sum_{b \in B} 1 \\
&= \sum_{b \in B} r(b) - |B|
\end{aligned}
$$
이다. $s = \sum_{b \in B} r(b) - |B|$로 두면 [[order-properties-of-reals]]의 (5)의 (ii)에 의해 $0 < 1$이고 같은 항목의 (2)의 (ii)에 의해 $s + 0 < s + 1$, 곧 $s < s + 1$이다. 가정에 의해 $s + 1 \le |A|$이므로 같은 항목의 (1)의 (v)에 의해 $|A| \le s < s + 1 \le |A|$에서 $|A| < |A|$가 되어, 같은 항목의 (1)의 (i)의 "$a < b$이면 $a \ne b$"에 어긋난다. 따라서 $n_b \ge r(b)$인 $b \in B$가 있다.

**(5)의 증명.** $m = n_b$로 두면 $m \ge k + 1$이고, 전단사 $h : \{1, \dots, m\} \to f^{-1}(\{b\})$가 있다. $1 \le i \le k + 1$인 정수 $i$는 (Z6)에 의해 $1 \le i \le m$이므로 $\{1, \dots, k + 1\} \subseteq \{1, \dots, m\}$이다. $h$를 공역이 $A$인 함수로 보아도 단사이고(값이 같으면 $h$의 값으로서 같다), 그 $\{1, \dots, k + 1\}$로의 제한 $g$는 [[adding-or-removing-an-element]]의 함수의 제한에 관한 문장에 의해 단사이다. 모든 $i$에서 $g(i) = h(i) \in f^{-1}(\{b\})$이므로 [[image-and-preimage|상과 역상]]의 2에 의해 $f(g(i)) = b$이다.

마지막 문장: $|A| > |B| = 1 \cdot |B|$이므로 (1)을 $k = 1$에 쓰면 $n_b \ge 2$인 $b \in B$가 있다. 위의 $g : \{1, 2\} \to A$에서 $a = g(1)$, $a' = g(2)$로 두면 (L3)에 의해 $1 \ne 2$이고 $g$가 단사이므로 $a \ne a'$이며, $f(a) = b = f(a')$이다. $\blacksquare$
:::

## 예시와 반례

:::example[정수 100 개의 나머지]
정수 $a_1, a_2, \dots, a_{100}$이 주어졌다고 합시다(같은 수가 여러 번 나와도 됩니다). 곧 $a : \{1, \dots, 100\} \to \mathbb{Z}$가 함수입니다. $i$마다 $a_i$를 $7$로 나눈 나머지를 $f(i)$로 두면 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $f : \{1, \dots, 100\} \to \{0, 1, \dots, 6\}$인 함수가 정해집니다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $\{0, \dots, 6\}$은 원소를 $7$개 갖습니다.

$100 > 14 \cdot 7 = 98$이므로 (1)에 의해 원소를 $15$개 이상 갖는 섬유가 있고, (5)에 의해 나머지가 같은 서로 다른 첨자 $15$개가 있습니다. 나머지에 관한 항목의 (2)에 의해 그 $15$개의 $a_i$는 법 $7$로 서로 합동입니다. (1)을 $k = 15$에 쓸 수는 없습니다. $100 > 15 \cdot 7 = 105$가 아니기 때문입니다.
:::

:::example[과일 세 가지의 문턱]
사과, 배, 귤 가운데 하나씩을 골라 과일 $t$개를 담는다고 합시다. 곧 원소를 $t$개 갖는 집합 $A$에서 $B = \{\text{사과}, \text{배}, \text{귤}\}$로의 함수 $f$입니다. 사과 $3$개 이상, 배 $5$개 이상, 귤 $2$개 이상 가운데 적어도 하나가 반드시 일어나게 하려면 $r(\text{사과}) = 3$, $r(\text{배}) = 5$, $r(\text{귤}) = 2$로 두고 (4)를 씁니다.
$$
\begin{aligned}
&\sum_{b \in B} r(b) - |B| + 1 \\
&\quad = 10 - 3 + 1 = 8
\end{aligned}
$$
이므로 과일이 $8$개 이상이면 됩니다. $7$개로는 되지 않습니다. 사과 $2$개, 배 $4$개, 귤 $1$개를 담으면 $2 + 4 + 1 = 7$개이고 어느 문턱에도 닿지 않습니다.
:::

:::counterexample[섬유의 크기가 모두 k 인 함수]
(1)의 부등호 $|A| > k \cdot |B|$를 $|A| \ge k \cdot |B|$로 바꾸면 결론이 거짓일 수 있습니다. $B$가 유한집합이고 $k \ge 1$일 때 $A = B \times \{1, \dots, k\}$로 두고 $f(b, j) = b$로 정합니다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $|A| = |B| \cdot k$입니다. $b \in B$이면 섬유 $f^{-1}(\{b\})$는 $\{b\} \times \{1, \dots, k\}$이고, $j$를 $(b, j)$로 보내는 함수는 $\{1, \dots, k\}$에서 이 섬유로의 전단사이므로 섬유는 원소를 정확히 $k$개 갖습니다. 따라서 $|A| = k \cdot |B|$이지만 원소를 $k + 1$개 이상 갖는 섬유는 없습니다. (1)의 문턱 $k \cdot |B|$는 더 낮출 수 없습니다.
:::

## 확인 질문

:::check[원소가 10 개인 집합에서 원소가 4 개인 집합으로의 함수에는 원소가 몇 개 이상인 섬유가 반드시 있는가?]
$3$개입니다. $10 > 2 \cdot 4 = 8$이므로 (1)에 의해 원소를 $3$개 이상 갖는 섬유가 있습니다. $4$개는 보장되지 않습니다. 정의역을 $\{1, \dots, 10\}$, 공역을 $\{1, 2, 3, 4\}$로 두고 $1, 2, 3$은 $1$로, $4, 5, 6$은 $2$로, $7, 8$은 $3$으로, $9, 10$은 $4$로 보내면 섬유의 원소의 개수가 $3, 3, 2, 2$입니다.
:::

:::check[원소가 5 개인 집합에서 원소가 7 개인 집합으로의 함수는 전사일 수 있는가?]
없습니다. $5 < 7$이므로 (3)에 의해 상에 속하지 않는 공역의 원소가 있습니다.
:::
