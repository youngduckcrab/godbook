---
title: 합이 없는 큰 부분집합
title_en: Large Sum-Free Subsets
aliases: [합이 없는 집합, 에르되시의 합 없는 부분집합 정리, sum-free set, sum-free subset, Erdős sum-free theorem]
kind: theorem
field: combinatorics
msc: ["11B75", "05D40"]
level: undergrad
summary: "0 이 아닌 정수 n개로 이루어진 모든 집합에는, x + y = z 인 세 원소(x = y 를 허락한다)가 없고 원소가 (n + 1)/3 개 이상인 부분집합이 있음을, 충분히 큰 소수를 법으로 무작위 배수를 곱하는 방법으로 증명한다."
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, well-ordering-principle, prime-number, divisibility, division-theorem, euclids-lemma, set-of-primes-is-infinite, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, uniform-distribution, expectation-by-indicators, first-moment-principle]
proof: full
sources:
  - ref: eberhard-green-manners-sum-free-sets
    loc: "1. Introduction, p. 1–2"
    checked: original
    note: "같은 진술이다. 출처는 원소의 1/3 이상을 고르는 논법을 에르되시의 1965년 논문에, (n + 1)/3 으로 고치는 것을 앨런과 클라이트먼의 지적에 돌린다. 출처의 증명은 실수 θ 를 고르게 뽑아 θx 의 소수 부분이 1/3 과 2/3 사이인 x 를 모으는 것이다. 이 항목은 이산 확률공간만 쓰려고 θ 대신 t/p (p 는 큰 소수, t 는 1 이상 p − 1 이하)를 쓴다. 큰 소수를 법으로 하는 이 꼴은 아래 Cao 와 Liu 의 글 2.1절에 있다. t = 1 일 때 고른 집합이 공집합이라는 단계는 출처에서 θ 가 0 에 가까울 때에 해당한다. p. 1–2 는 이보다 나은 하한으로 부르갱의 (n + 2)/3 (n ≥ 3)을, p. 2 는 위쪽 한계의 역사를 적는다. p. 2 의 첫 위쪽 한계는 {1, …, n} 의 합이 없는 부분집합의 원소가 (n + 1)/2 개 이하라는 것이고, n = 4 이면 예시 '1 부터 4 까지의 수'의 2 개, n = 2 이면 확인 질문 '원소가 하나나 둘인 집합'의 1 개이다."
  - ref: cao-liu-alon-kleitman-sum-free
    loc: "2.1 Review, Theorem 2, p. 2; 2.3 An explicit proof, p. 3–4"
    checked: original
    note: "Theorem 2 는 0 이 아닌 정수 n개의 집합에 원소가 n/3 개보다 많은 합이 없는 부분집합이 있다는 것이고, 출처는 이 정리를 앨런과 클라이트먼(1990)의 것으로 적는다. 원소의 개수가 정수이므로 이 항목의 3|B| ≥ n + 1 과 같은 말이다. 이 항목의 증명은 2.1절의 증명과 같은 길이다: 큰 소수 p 를 잡고, 1 이상 p − 1 이하의 수를 고르게 뽑아 곱한 나머지가 가운데 토막에 드는 원소를 모으고, 그 개수의 기댓값을 어림한다. 다른 점은 셋이다. 출처는 p = 3k + 2 꼴이고 원소의 절댓값의 두 배보다 큰 소수를 쓰고, 이 항목은 절댓값의 세 배보다 큰 소수를 3 으로 나눈 나머지에 관계없이 쓴다. 출처는 가운데 토막의 비율 (k + 1)/(3k + 1) 이 1/3 보다 크다는 것에서 n/3 보다 많다는 결론을 얻고, 이 항목은 비율이 1/3 이상이라는 것과 t = 1 일 때 고른 집합이 공집합이라는 것에서 얻는다. 합이 없다는 것을 출처는 가운데 토막이 순환군에서 합이 없는 집합이라는 것으로 말하고, 이 항목은 나머지의 부등식으로 보인다. 2.3절은 같은 결론을 확률 없이, 원소와 곱하는 수를 두 축으로 하는 나머지의 표에서 가운데 토막에 드는 칸을 세어 증명한다. 3절은 유한 아벨군의 0 이 아닌 원소 n개에 관한 2n/7 꼴의 진술을 다루며, 이 항목은 그 진술을 싣지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 정수의 집합 $B$에 **합이 없다**(sum-free)는 것은 정확히 $x + y = z$인 $x, y, z \in B$가 없을 때이다. 여기서 $x = y$인 경우도 허락하므로, 합이 없는 집합은 $x$와 $2x$를 함께 갖지 않고 $0$을 원소로 갖지 않는다. 공집합에는 합이 없다.

$n$이 자연수이고 $A$가 $0$이 아닌 정수를 원소로 갖는 집합이며 $|A| = n$이라 하자. 그러면 합이 없고
$$
3|B| \ge n + 1
$$
인 $B \subseteq A$가 있다. 곧 $|B| \ge (n + 1)/3$이다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Finite sets and the number of elements are as in their entries. A set $B$ of integers is **sum-free** exactly when there are no $x, y, z \in B$ with $x + y = z$. Here $x = y$ is allowed, so a sum-free set does not contain both $x$ and $2x$ and does not contain $0$. The empty set is sum-free.

Let $n$ be a natural number and let $A$ be a set of nonzero integers with $|A| = n$. Then there is a sum-free $B \subseteq A$ with
$$
3|B| \ge n + 1.
$$
That is, $|B| \ge (n + 1)/3$. For computation and order in the integers, the proof uses (Z1)–(Z4) of the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

$A$가 $\{1, \dots, n\}$이면 합이 없는 부분집합을 찾기가 쉽습니다. 홀수만 모으면 홀수 둘의 합은 짝수이므로 합이 없고, 절반쯤 됩니다. 그런데 $A$가 아무 집합이면 어떤 규칙을 써야 할지 알 수 없습니다. $A$가 짝수만으로 되어 있을 수도 있습니다.

원의 둘레를 셋으로 나누어 가운데 토막만 봅니다. 둘레의 길이를 $1$이라 할 때 $1/3$과 $2/3$ 사이에 있는 두 점의 위치를 더하면 $2/3$과 $4/3$ 사이이고, 한 바퀴를 빼고 보면 가운데 토막을 벗어나 있습니다. 그래서 가운데 토막에 떨어지는 수만 모으면 합이 없습니다. 이제 $A$의 원소에 같은 수 $t$를 곱해 원에 감습니다. $t$를 무작위로 고르면 원소마다 가운데 토막에 떨어질 확률이 적어도 $1/3$이므로 평균 $n/3$개 이상이 떨어집니다.

증명은 원 대신 큰 소수 $p$로 나눈 나머지를 씁니다. $p$가 소수이면 $t$가 $1$부터 $p - 1$까지 움직일 때 $ta$의 나머지도 $1$부터 $p - 1$까지를 꼭 한 번씩 지나므로 확률을 정확히 셀 수 있습니다. 또 $p$가 $A$의 원소들보다 훨씬 크면, $t = 1$일 때는 모든 원소가 $0$ 근처에 머물러 가운데 토막에 하나도 떨어지지 않습니다. 평균보다 못한 $t$가 있으니 평균보다 나은 $t$도 있고, 그래서 $n/3$이 아니라 $(n + 1)/3$을 얻습니다.

## 증명

:::idea
$A$의 원소의 절댓값의 $3$배보다 큰 소수 $p$를 잡고, $\{1, \dots, p - 1\}$ 위의 균등 확률공간에서 $t$를 고른다. $ta$를 $p$로 나눈 나머지가 $p/3$과 $2p/3$ 사이인 $a$ 전체의 집합 $B_t$에는 언제나 합이 없고, $|B_t|$의 기댓값은 $n/3$ 이상이다.
:::

:::hint
$a, b, c \in B_t$이고 $a + b = c$이면 세 나머지 $r_a$, $r_b$, $r_c$에 대하여 $p$는 $r_a + r_b - r_c$를 나눕니다. 이 수는 $0$보다 크고 $p$보다 작습니다.
:::

:::hint
$t = 1$일 때 $a > 0$인 원소와 $a < 0$인 원소의 나머지를 따로 보세요.
:::

:::proof
$n \ge 1$이므로 $A$는 공집합이 아닌 유한집합이고, $A$의 원소의 절댓값 가운데 가장 큰 것 $H$가 있다([[well-ordering-principle|정렬 원리]]의 4). $H \ge 1$이다. [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $p > 3H$인 소수 $p$가 있다. $p > 3$이다. 정수 $z$를 $p$로 나눈 나머지([[division-theorem|나눗셈 정리]])를 $r(z)$로 쓴다. $0 \le r(z) \le p - 1$이고 $p \mid z - r(z)$이며, $0 \le s \le p - 1$이고 $p \mid z - s$인 정수 $s$는 $r(z)$뿐이다.

**가운데 토막.** $T = \{1, \dots, p - 1\}$, $M = \{m \in T : p < 3m < 2p\}$로 두자. $3|M| \ge p - 1$임을 보인다. $p$는 $3$보다 큰 소수이므로 $3$으로 나누어떨어지지 않고, $p = 3u + 1$이거나 $p = 3u + 2$인 자연수 $u$가 있다.

- $p = 3u + 1$이면 $3u + 1 < 3m < 6u + 2$인 것은 정확히 $u + 1 \le m \le 2u$일 때이므로 $|M| = u$이고 $3|M| = 3u = p - 1$이다.
- $p = 3u + 2$이면 $3u + 2 < 3m < 6u + 4$인 것은 정확히 $u + 1 \le m \le 2u + 1$일 때이므로 $|M| = u + 1$이고 $3|M| = 3u + 3 = p + 1$이다.

**합이 없다.** $t \in T$에 대하여
$$
B_t = \{a \in A : r(ta) \in M\}
$$
으로 두자. $a, b, c \in B_t$이고 $a + b = c$라 하자($a = b$여도 된다). $d = r(ta) + r(tb) - r(tc)$로 두면 $ta + tb - tc = 0$이므로 $p \mid d$이다. 그런데 $p < 3r(ta)$, $p < 3r(tb)$, $3r(tc) < 2p$이므로 $3d > p + p - 2p = 0$이고, $3r(ta) < 2p$, $3r(tb) < 2p$, $3r(tc) > p$이므로 $3d < 2p + 2p - p = 3p$이다. 곧 $0 < d < p$이므로 $p \mid d$일 수 없다. 이 모순에 의해 $B_t$에는 합이 없다.

**평균.** $a \in A$라 하자. $1 \le |a| \le H < p$이므로 $p \nmid a$이다. $t \in T$이면 $p \nmid t$이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $p \nmid ta$이고 $r(ta) \in T$이다. $t, t' \in T$이고 $r(ta) = r(t'a)$이면 $p \mid (t - t')a$이므로 같은 보조정리에 의해 $p \mid t - t'$이고, $|t - t'| < p$이므로 $t = t'$이다. 따라서 $t$를 $r(ta)$로 보내는 함수 $T \to T$는 단사이고, $T$가 유한집합이므로 전단사이다([[image-of-finite-set|유한집합의 상]]의 2). 그러므로 $D_a = \{t \in T : r(ta) \in M\}$은 원소를 $|M|$개 갖는다.

$T$ 위의 [[uniform-distribution|균등 확률공간]]에서 $P(D_a) = |M|/(p - 1) \ge 1/3$이다. $|B_t| = |\{a \in A : t \in D_a\}|$이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $t$에서의 값이 $|B_t|$인 확률변수의 기댓값은
$$
\mu = \sum_{a \in A} P(D_a) = \frac{n|M|}{p - 1} \ge \frac{n}{3} > 0
$$
이다.

**평균보다 작은 값.** $B_1 = \emptyset$임을 보인다. $a \in A$라 하자. $a > 0$이면 $0 < a \le H < p$이므로 $r(a) = a$이고 $3a \le 3H < p$이므로 $r(a) \notin M$이다. $a < 0$이면 $0 < p - |a| < p$이므로 $r(a) = p - |a|$이고 $3(p - |a|) \ge 3p - 3H > 2p$이므로 $r(a) \notin M$이다. 따라서 $|B_1| = 0 < \mu$이다.

[[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (4)의 마지막 문장에 의해 $|B_t| > \mu \ge n/3$인 $t \in T$가 있다. $3|B_t|$와 $n$은 정수이고 $3|B_t| > n$이므로 $3|B_t| \ge n + 1$이다. $B = B_t$로 둔다.
:::

## 예시와 반례

:::example[1 부터 4 까지의 수]
$A = \{1, 2, 3, 4\}$이면 정리는 $3|B| \ge 5$, 곧 원소가 $2$개 이상인 $B$를 약속합니다. $\{1, 3\}$은 $1 + 1 = 2$, $1 + 3 = 4$, $3 + 3 = 6$이 모두 $B$ 밖이므로 합이 없습니다. 원소가 $3$개이면서 합이 없는 부분집합은 없습니다. 원소가 셋인 부분집합은 $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$인데 차례로 $1 + 2 = 3$, $1 + 1 = 2$, $1 + 3 = 4$, $2 + 2 = 4$가 있기 때문입니다.
:::

:::example[증명을 따라가 보기]
$A = \{1, 2, 3, 4\}$이면 $H = 4$이고 $p = 13$을 쓸 수 있습니다. $M$은 $13 < 3m < 26$인 $m$이므로 $\{5, 6, 7, 8\}$입니다. $t = 1$이면 나머지가 $1, 2, 3, 4$여서 $B_1 = \emptyset$입니다. $t = 2$이면 나머지가 $2, 4, 6, 8$이므로 $B_2 = \{3, 4\}$입니다. $t = 5$이면 나머지가 $5, 10, 2, 7$이므로 $B_5 = \{1, 4\}$입니다. 둘 다 합이 없습니다.
:::

:::counterexample[0 을 원소로 갖는 집합]
$A = \{0\}$이면 $0 + 0 = 0$이므로 합이 없는 부분집합은 공집합뿐이고, $3 \cdot 0 \ge 2$는 거짓입니다. $A$의 원소가 $0$이 아니라는 가정이 필요합니다.
:::

:::counterexample[x + y = z 에서 x = y 를 놓친 집합]
$\{1, 2\}$에서 서로 다른 두 원소의 합은 $3$뿐이고 $3$은 이 집합에 없습니다. 그러나 $1 + 1 = 2$이므로 이 항목의 뜻으로는 합이 없는 집합이 아닙니다.
:::

## 확인 질문

:::check[원소가 하나나 둘인 집합]
$n = 1$과 $n = 2$에서 정리가 약속하는 $|B|$는 얼마이고, 그보다 크게 할 수 없는 예가 있나요?

---

$n = 1$이면 $3|B| \ge 2$이므로 $|B| \ge 1$입니다. $a \ne 0$이면 $a + a \ne a$이므로 $\{a\}$ 자신입니다. $n = 2$이면 $3|B| \ge 3$이므로 $|B| \ge 1$입니다. $A = \{1, 2\}$는 $1 + 1 = 2$ 때문에 $A$ 전체를 쓸 수 없으므로 $1$보다 크게 할 수 없습니다.
:::

:::check[소수라는 가정이 쓰인 곳]
$p$를 소수가 아닌 큰 수로 바꾸면 증명의 어느 단계가 깨지나요?

---

$t$에 $r(ta)$를 대응시키는 함수가 $T$에서 $T$로의 전단사라는 단계입니다. 예를 들어 $15$를 법으로 $a = 3$이면 $t = 5$에서 $ta = 15$의 나머지가 $0$이고, $t = 1$과 $t = 6$에서 나머지가 $3$으로 같습니다. 그러면 원소마다 확률을 $|M|/(p - 1)$이라고 셀 수 없습니다.
:::
