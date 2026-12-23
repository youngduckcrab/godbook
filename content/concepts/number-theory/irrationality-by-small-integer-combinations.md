---
title: 작은 정수 결합과 무리수 판정
title_en: Irrationality via Small Integer Combinations
aliases: [무리수 판정법, 무리성 판정, irrationality criterion, small linear forms, 정수 계수 결합과 무리성]
kind: proposition
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 유리수 x = a/b 에 정수 q 를 곱하고 정수 p 를 뺀 수는 0 이거나 절댓값이 1/b 이상이다. 따라서 0 이 아니면서 얼마든지 0 에 가까운 qx − p 가 있으면 x 는 무리수이고, 그 역도 성립한다. 여러 실수의 정수 계수 결합이 0 이 아니면서 얼마든지 작아지면 그 가운데 적어도 하나는 무리수이다.
requires: [rational-and-irrational-numbers, rational-numbers-field, dirichlet-approximation-theorem, archimedean-property, real-number-arithmetic, order-properties-of-reals, absolute-value, prime-number, even-and-odd, finite-sum-of-reals, linearity-and-order-of-finite-sums, mathematical-induction, power-of-a-real-number, sqrt2-is-irrational, square-root-exists]
proof: full
sources:
  - ref: sondow-e-is-irrational
    loc: "2절 PROOF, 식 (3)과 그 뒤 문장 (p.2); 3절 A NEW IRRATIONALITY MEASURE FOR e, Theorem 1 의 증명, 식 (6) (p.2)"
    checked: original
    note: "출처는 e 하나에 대하여, e 와 분모가 n! 인 분수의 거리가 0 이 아니라는 것에서 무리성을 얻는다. 이 항목의 (1)과 (2)는 그런 논법이 쓰는 사실을 아무 실수에 대하여 따로 적은 것이다."
  - ref: mathlib4-transcendental-numbers
    loc: "irrational_iff_ne_rational (NumberTheory_Real_Irrational.lean:37)"
    checked: original
    note: "무리수의 정의를 '정수 a 와 0 이 아닌 정수 b 로 만든 a / b 와 언제나 다르다'로 푼 정리이다. 이 항목의 증명이 유리수를 정수의 분수로 적고 시작하는 것과 같은 꼴이다."
  - ref: hammack-book-of-proof
    loc: "6.1절 Proving Statements with Contradiction, Definition 6.1 과 √2 에 대한 Proposition 및 그 증명 (p.139)"
    checked: original
    note: "출처는 √2 가 무리수라는 것을 분자와 분모의 짝홀로 증명한다. 예시 '√2 에 이 판정법 쓰기' 는 같은 결론을 (2)로 얻는다. Definition 6.1 은 무리수를 정수 a, b 의 분수 a/b 로 적을 수 없는 실수로 정한다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 用渐近分数逼近实数 소절, 정리(Dirichlet)와 증명, continued-fraction.md:601–617"
    checked: original
    note: "출처는 무리수 x 마다 |x − p/q| < 1/q² 인 기약분수 p/q 가 무한히 많다는 것을 수렴분수의 오차 어림으로 보인다. 양변에 q 를 곱하면 0 < |qx − p| < 1/q 이고 q 를 얼마든지 크게 잡을 수 있으므로 (3)에 해당한다. 이 항목은 (3)을 디리클레 근사 정리로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것이며, 유한 합 $\sum_{i=1}^{m}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 자연수는 양의 정수이다. $x$를 실수라 하자.

1. (유리수에서의 틈) $a$가 정수, $b$가 자연수이고 $x = a/b$라 하자. 정수 $p$, $q$에 대하여 $qx - p \ne 0$이면
   $$
   |qx - p| \ge \frac{1}{b}
   $$
   이다.
2. (판정법) 모든 양의 실수 $\varepsilon$에 대하여 $0 < |qx - p| < \varepsilon$인 정수 $p$, $q$가 있으면 $x$는 무리수이다.
3. (역) $x$가 무리수이면, 모든 양의 실수 $\varepsilon$에 대하여 $0 < |qx - p| < \varepsilon$인 정수 $p$와 자연수 $q$가 있다. 따라서 $x$가 무리수인 것은 정확히 (2)의 조건이 성립할 때이다.
4. (여러 수) $m$이 자연수이고 $x_1, \dots, x_m$이 실수라 하자. 모든 양의 실수 $\varepsilon$에 대하여
   $$
   0 < \Bigl| c_0 + \sum_{i=1}^{m} c_i x_i \Bigr| < \varepsilon
   $$
   인 정수 $c_0, c_1, \dots, c_m$이 있으면, $x_1, \dots, x_m$ 가운데 적어도 하나는 무리수이다.
:::

:::english
**Proposition.** Let $x$ be a real number.

1. If $x = a/b$ with $a \in \mathbb{Z}$, $b \in \mathbb{N}$, and $p, q$ are integers with $qx - p \neq 0$, then $|qx - p| \geq 1/b$.
2. If for every $\varepsilon > 0$ there are integers $p, q$ with $0 < |qx - p| < \varepsilon$, then $x$ is irrational.
3. Conversely, if $x$ is irrational, then for every $\varepsilon > 0$ there are $p \in \mathbb{Z}$ and $q \in \mathbb{N}$ with $0 < |qx - p| < \varepsilon$.
4. Let $x_1, \dots, x_m$ be real numbers. If for every $\varepsilon > 0$ there are integers $c_0, \dots, c_m$ with $0 < |c_0 + \sum_{i=1}^m c_i x_i| < \varepsilon$, then at least one of $x_1, \dots, x_m$ is irrational.
:::

## 직관

분모가 $b$인 분수들은 수직선 위에 $1/b$ 간격으로 놓여 있습니다. $x = a/b$에 정수를 곱하고 정수를 빼도 분모는 $b$ 그대로이므로, 결과는 $0$이거나 $0$에서 적어도 $1/b$만큼 떨어져 있습니다. (1)이 말하는 것은 이 틈입니다.

그래서 어떤 수가 무리수임을 보이려면 이 틈 안으로 들어가는 정수 결합 $qx - p$를 찾으면 됩니다. 두 가지를 함께 확인해야 합니다. 값이 얼마든지 작아진다는 것과, 그러면서도 $0$은 아니라는 것입니다. 이 강의에서 무리수를 다루는 증명 가운데 여럿이 이 두 확인으로 이루어집니다.

(3)은 이 방법이 원리상 모든 무리수에 통한다는 뜻입니다. 다만 (3)이 주는 것은 정수 $p$, $q$가 있다는 사실뿐이고, 구체적인 수에서 그런 정수를 찾는 방법은 알려 주지 않습니다. (4)에서는 결론이 "적어도 하나"라는 점을 눈여겨보세요. 어느 것이 무리수인지는 말해 주지 않습니다.

## 증명

:::idea
$x = a/b$이면 $b(qx - p) = qa - pb$는 정수이다. $0$이 아닌 정수의 절댓값은 $1$ 이상이다. 여러 수일 때는 공통분모를 곱한다. (3)은 디리클레 근사 정리이다.
:::

:::hint[어디에서 모순이 나는가]
$x = a/b$라 가정하고, 가정의 $\varepsilon$ 자리에 $1/b$을 넣어 본다.
:::

:::proof
**쓰는 사실.** 정수의 합, 차, 곱은 정수이다([[even-and-odd|짝수와 홀수]]의 진술). $k$가 $0$이 아닌 정수이면 $|k|$는 양의 정수이고, [[prime-number|소수]]의 (Z1)에 의해 $|k| \ge 1$이다. 순서의 계산은 [[order-properties-of-reals|실수의 순서의 성질]]로 한다.

**(1)의 증명.** $x = a/b$이면
$$
qx - p = \frac{qa - pb}{b}
$$
이다. $k = qa - pb$는 정수이고, $qx - p \ne 0$이므로 $k \ne 0$이다. 따라서 $|k| \ge 1$이다. $b > 0$이므로 $|qx - p| = |k|/b \ge 1/b$이다.

**(2)의 증명.** $x$가 유리수라고 가정하자. [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $x = a/b$인 정수 $a$와 자연수 $b$가 있다. $\varepsilon = 1/b$에 가정을 쓰면 $0 < |qx - p| < 1/b$인 정수 $p$, $q$가 있다. $qx - p \ne 0$이므로 (1)에 의해 $|qx - p| \ge 1/b$이고, 이것은 모순이다. 따라서 $x$는 무리수이다.

**(3)의 증명.** $x$가 무리수이고 $\varepsilon > 0$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/N < \varepsilon$인 자연수 $N$이 있다. [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 (1)에 의해 $1 \le q \le N$인 정수 $q$와 정수 $p$로서 $|qx - p| \le 1/(N + 1)$인 것이 있고, $x$가 무리수이므로 같은 정리의 (3)에 의해 $0 < |qx - p| < 1/(N + 1)$이다. $1/(N + 1) < 1/N < \varepsilon$이므로 이 $p$, $q$가 구하는 것이다. 이 $p$, $q$는 (2)의 조건을 만족하므로, (2)와 합하면 마지막 문장을 얻는다.

**(4)의 증명.** $x_1, \dots, x_m$이 모두 유리수라고 가정하자. 유리수체의 (3)에 의해 $d x_1, \dots, d x_m$이 모두 정수인 자연수 $d$가 있다. $\varepsilon = 1/d$에 가정을 써서 $L = c_0 + \sum_{i=1}^{m} c_i x_i$가 $0 < |L| < 1/d$을 만족하는 정수 $c_0, \dots, c_m$을 얻는다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)에 의해
$$
dL = d c_0 + \sum_{i=1}^{m} c_i (d x_i)
$$
이다. 정수의 유한 합은 정수이므로($m$에 대한 귀납과 실수의 유한 합의 (2), (3)) $dL$은 정수이다. $L \ne 0$이므로 $dL \ne 0$이고 $|dL| \ge 1$, 곧 $|L| \ge 1/d$이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[√2 에 이 판정법 쓰기]
$t = \sqrt{2} - 1$로 둡니다. $1 < 2 < 9/4$이므로 $1 < \sqrt{2} < 3/2$이고 $0 < t < 1/2$입니다. 모든 자연수 $n$에서 $t^n = q_n \sqrt{2} - p_n$인 정수 $p_n$, $q_n$이 있습니다. $n = 1$이면 $q_1 = p_1 = 1$이고,
$$
\begin{aligned}
&(q\sqrt{2} - p)(\sqrt{2} - 1) \\
&\quad = -(p + q)\sqrt{2} + (2q + p)
\end{aligned}
$$
이므로 $n$에서 $n + 1$로 넘어갑니다. $0 < t^n < 1/2^n$이므로 $q_n\sqrt{2} - p_n$은 $0$이 아니면서 얼마든지 작아지고, (2)에 의해 $\sqrt{2}$는 무리수입니다. [[sqrt2-is-irrational|√2는 무리수]]의 증명과 달리 짝수와 홀수를 쓰지 않았습니다.
:::

:::example[두 수 가운데 하나만 무리수인 경우]
$x_1 = \sqrt{2}$, $x_2 = 1/3$이면 $c_2 = 0$으로 두고 앞의 예의 정수를 쓰면 (4)의 조건이 성립합니다. 무리수인 것은 $x_1$뿐입니다. 그래서 (4)의 결론을 "모두 무리수이다"로 바꿀 수 없습니다.
:::

:::counterexample[0 이 아니라는 조건을 뺀 경우]
$x = 1/2$이고 $q = 2$, $p = 1$이면 $|qx - p| = 0$이므로 모든 양수 $\varepsilon$에 대하여 $|qx - p| < \varepsilon$입니다. 그러나 $x$는 유리수입니다. (2)에서 $0 < |qx - p|$를 빼면 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[$x = 22/7$일 때, 정수 $p$, $q$로 만든 $|qx - p|$의 $0$이 아닌 값 가운데 가장 작은 것은?]
$1/7$입니다. (1)에 의해 $0$이 아닌 값은 $1/7$ 이상이고, $q = 1$, $p = 3$이면 $22/7 - 3 = 1/7$이므로 실제로 그 값이 나옵니다.
:::

:::check[어떤 실수 $x$에 대하여 $0 < |qx - p| < 1/1000$인 정수 $p$, $q$를 하나 찾았다. $x$는 무리수인가?]
그것만으로는 알 수 없습니다. (1)에서 얻는 것은 "$x$가 유리수라면 자연수 분모 $b$는 $1000$보다 크다"는 것입니다. 예를 들어 $x = 1/2000$이면 $q = 1$, $p = 0$에서 값이 $1/2000$입니다. (2)를 쓰려면 모든 양수 $\varepsilon$에 대하여 그런 정수가 있어야 합니다.
:::
