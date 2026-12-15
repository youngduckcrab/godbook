---
title: x 이하인 d 의 배수의 개수
title_en: Number of Multiples of d up to x
aliases: [배수의 개수, number of multiples, multiples of d up to x]
kind: theorem
field: number-theory
msc: ["11A05"]
level: undergrad
summary: 자연수 d 와 0 이상인 실수 x 에 대하여, x 이하인 자연수 가운데 d 의 배수인 것은 정확히 ⌊x/d⌋ 개이고 d, 2d, …, ⌊x/d⌋d 가 그것들이다. 이 개수는 x/d − 1 보다 크고 x/d 이하이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, divisibility, integer-cancellation, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: SumOfPrimeReciprocalsDiverges.lean:12–37 (파일 머리의 증명 줄거리 4단계); 정리 card_le_mul_sum, SumOfPrimeReciprocalsDiverges.lean:118
    checked: original
    note: "출처의 줄거리 4단계는 k 와 x 사이의 소수 p 마다 그 배수의 개수를 'at most x / p' 라 적는다. card_le_mul_sum 의 증명(126행)은 라이브러리의 보조정리 Nat.card_multiples 를 불러 이 어림을 얻으며, 그 보조정리의 진술은 이 파일에 적혀 있지 않다. 출처는 0 부터 x − 1 까지의 e 가운데 p | e + 1 인 것을 센다. 이 항목의 (1)은 x 이하인 d 의 배수의 개수가 ⌊x/d⌋ 와 같다는 등식이고, 출처가 쓰는 것은 그 개수가 x/p 이하라는 (2)의 둘째 부등식이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
나누어떨어짐 $d \mid k$는 [[divisibility|나누어떨어짐]]의 것이고, 유한집합, $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, (K7)에 의해 정수는 실수이며 순서의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

$d$가 자연수이고 $x$가 $0 \le x$인 실수라 하자. $x$ 이하인 자연수 가운데 $d$의 배수인 것 전체의 집합을
$$
D = \{k \in \mathbb{N} : k \le x,\ d \mid k\}
$$
로 두고 $m = \left\lfloor \dfrac{x}{d} \right\rfloor$로 두자.

1. (개수) $m$은 $0$ 이상인 정수이다. $j$에 $dj$를 대응시키는 함수 $\{1, \dots, m\} \to D$는 전단사이다. 따라서 $D$는 유한집합이고 $|D| = m$이다.
2. (어림) $\dfrac{x}{d} - 1 < |D| \le \dfrac{x}{d}$이다.
3. ($d = 1$) $x$ 이하인 자연수 전체의 집합은 $\{1, \dots, \lfloor x \rfloor\}$이고 원소를 $\lfloor x \rfloor$개 갖는다.
:::

:::english
Divisibility $d \mid k$ is as in the entry on divisibility, and finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers; by (K7) integers are real numbers, and by (10) of the order properties an inequality between integers means the same whether read for integers or for real numbers. The floor $\lfloor x \rfloor$ is as in the entry on the floor function.

Let $d$ be a natural number and $x$ a real number with $0 \le x$. Let
$$
D = \{k \in \mathbb{N} : k \le x,\ d \mid k\}
$$
be the set of natural numbers at most $x$ that are multiples of $d$, and let $m = \left\lfloor \dfrac{x}{d} \right\rfloor$.

1. (Count) $m$ is an integer with $m \ge 0$. The function $\{1, \dots, m\} \to D$ sending $j$ to $dj$ is a bijection. Hence $D$ is a finite set and $|D| = m$.
2. (Bounds) $\dfrac{x}{d} - 1 < |D| \le \dfrac{x}{d}$.
3. ($d = 1$) The set of natural numbers at most $x$ is $\{1, \dots, \lfloor x \rfloor\}$, and it has $\lfloor x \rfloor$ elements.
:::

## 직관

$d$의 배수는 수직선 위에 $d, 2d, 3d, \dots$로 간격 $d$를 두고 놓여 있습니다. $x$ 이하에 놓인 것은 $jd \le x$, 곧 $j \le x/d$인 $j$번째 것까지이므로 $x/d$를 넘지 않는 가장 큰 정수만큼 있습니다. $x/d$가 정수가 아니면 $x$ 이하인 마지막 배수(그런 배수가 없으면 $0$) 뒤에 $d$보다 짧은 자투리가 남는데, 그 자투리 때문에 개수가 $x/d$보다 작아지는 양은 $1$보다 작습니다. 이것이 (2)입니다.

## 증명

:::idea
$D$의 원소는 $dj$($j$는 자연수) 꼴이고, $dj \le x$는 $j \le x/d$와 같으며, 정수 $j$에 대해 이것은 $j \le \lfloor x/d \rfloor$와 같다.
:::

:::hint
$d > 0$이므로 $dj \le x$의 양변에 $d^{-1}$을 곱해도 부등호의 방향이 그대로입니다. 단사는 정수의 소거법칙으로 보입니다.
:::

:::proof
$d$는 자연수이므로 $0 < d$이고, 순서의 (6)의 (i)에 의해 $0 < d^{-1}$이다. 실수 $t$에 대하여 순서의 (4)의 (iii)을 $d$와 $d^{-1}$로 각각 쓰면 다음을 얻는다.

(*) $dt \le x$인 것은 정확히 $t \le x/d$일 때이다.

**(1)** $0 \le x$이므로 $(*)$를 $t = 0$에 쓰면 $0 \le x/d$이고, [[floor-function|바닥 함수]]의 (1)의 (i)을 정수 $0$에 쓰면 $0 \le m$이다.

함수가 잘 정해진다. $j \in \{1, \dots, m\}$이면 $j$는 자연수이므로 $dj$는 자연수이고 $d \mid dj$이다. 또 $j \le m \le x/d$이므로 $(*)$에 의해 $dj \le x$이다. 따라서 $dj \in D$이다.

단사이다. $dj = dj'$이면 $d \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]의 (2)에 의해 $j = j'$이다.

전사이다. $k \in D$라 하자. $d \mid k$이므로 $k = dj$인 정수 $j$가 있다. $j \le 0$이면 (Z2)에 의해 $k = dj \le 0$이 되어 $k$가 자연수라는 것과 어긋나므로, (Z5)에 의해 $0 < j$이고 (Z1)에 의해 $1 \le j$이다. $dj = k \le x$이므로 $(*)$에 의해 $j \le x/d$이고, 바닥 함수의 (1)의 (i)에 의해 $j \le m$이다. 따라서 $j \in \{1, \dots, m\}$이고 $k$는 $j$의 상이다.

이 전단사와 (F2), (F4)에 의해 $D$는 원소를 $m$개 갖는다.

**(2)** 바닥 함수의 (1)에 의해 $m \le x/d < m + 1$이고, 순서의 (2)의 (ii)에 의해 $x/d - 1 < m$이다. (1)에 의해 $|D| = m$이다.

**(3)** $d = 1$이면 모든 자연수 $k$에서 $1 \mid k$이므로 $D$는 $x$ 이하인 자연수 전체의 집합이다. (1)의 함수는 $j$를 $j$로 보내므로 그 상이 $\{1, \dots, \lfloor x \rfloor\}$이고, $D = \{1, \dots, \lfloor x \rfloor\}$이며 $|D| = \lfloor x \rfloor$이다.
:::

## 예시와 반례

:::example[100 이하인 7 의 배수]
$x = 100$, $d = 7$이면 $7 \cdot 14 = 98 \le 100 < 105 = 7 \cdot 15$이므로 바닥 함수의 (1)에 의해 $\left\lfloor \dfrac{100}{7} \right\rfloor = 14$입니다. 그래서 $100$ 이하인 $7$의 배수는 $7, 14, \dots, 98$의 $14$개입니다. (2)의 어림은 $\dfrac{100}{7} - 1 = \dfrac{93}{7} < 14 \le \dfrac{100}{7}$입니다.
:::

:::counterexample[음수인 x]
$0 \le x$라는 가정을 빼면 (1)의 등식이 깨집니다. $x = -5$, $d = 1$이면 $-5$ 이하인 자연수는 없으므로 $D = \emptyset$이고 $|D| = 0$인데, $\lfloor -5 \rfloor = -5$입니다. 이때 $\{1, \dots, -5\}$는 $n \ge 0$에서만 정의한 기호라 쓸 수 없습니다.
:::

## 확인 질문

:::check[$x = 2.5$, $d = 3$이면 $D$와 $m$은?]
$3$ 이상인 자연수는 $2.5$보다 크므로 $D = \emptyset$입니다. $0 \le \dfrac{2.5}{3} < 1$이므로 $m = 0$이고, (1)의 함수는 공집합에서 공집합으로 가는 함수입니다.
:::

:::check[$x$ 이하인 $d$의 배수의 개수가 $x/d$와 같은 것은 언제인가?]
(1)에 의해 $|D| = \lfloor x/d \rfloor$이므로, 바닥 함수의 (3)에 의해 정확히 $x/d$가 정수일 때입니다. 예를 들어 $x = 12$, $d = 4$이면 $4, 8, 12$의 $3$개이고 $12/4 = 3$입니다.
:::
