---
title: 비네 공식
title_en: Binet's Formula
aliases: [피보나치 수의 일반항, 황금비, Binet formula, closed formula for Fibonacci numbers, golden ratio]
kind: corollary
field: combinatorics
msc: ["11B39"]
level: undergrad
summary: α = (1 + √5)/2, β = (1 − √5)/2 는 피보나치 점화식의 서로 다른 두 특성근이고, 모든 0 이상인 정수 n 에서 Fₙ = (αⁿ − βⁿ)/√5 이다. Fₙ 과 αⁿ/√5 의 차의 절댓값은 1/2 보다 작다.
requires: [two-term-recurrence, linear-recurrence-distinct-roots, fibonacci-numbers, field, ring-basic-properties, finite-products-in-a-commutative-ring, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, absolute-value, mathematical-induction]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.4 Exponential Sequences, 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:512–523; 4.1 Describing Sequences, Example 4.1.6, source/sec_seq-basics.ptx:420–470"
    checked: original
    note: "출처는 피보나치 수의 점화식 F_n = F_{n−1} + F_{n−2}, F_0 = 0, F_1 = 1 에 특성근 기법을 쓸 수 있고, 특성방정식이 인수분해되지 않아 근의 공식으로 특성근을 구하면 황금비 φ 가 나온다고 적는다. 닫힌 공식 F_n = (α^n − β^n)/√5 를 적거나 증명하지는 않는다(검색어 Binet, sqrt 5, sqrt{5}, golden — 원본 전체에서 sqrt 5 가 나오는 곳은 Example 4.1.6 의 식 하나이다). 출처 Example 4.1.6 은 닫힌 공식의 예 셋째로 ((1 + √5)/2)^n − ((1 − √5)/2)^{−n} 을 √5 로 나눈 식을 드는데, 둘째 항의 지수가 −n 이고 그 예는 이 식을 피보나치 수와 잇지 않는다. 반례 '지수가 −n 인 식'은 이 식이 n = 2 에서 F_2 와 다르다는 것을 보인다. 이 항목의 α 가 출처의 황금비 φ 이다(φ 는 이 사이트에서 오일러 피 함수의 기호이므로 쓰지 않는다). (2)의 계수는 서로 다른 특성근의 (4)로 구하고, (4)의 어림은 출처에 없다(검색어 nearest, rounded to, closest integer, sqrt 5 — 원본 전체). 예시 '루카스 수'의 점화식과 다른 초기 조건은 출처 4.1 Additional Exercises 의 3번(source/exercises/seq-basics.ptx:84–108)이 피보나치 수와 점화식이 같고 초기 조건이 다른 수열 2, 4, 6, 10, … 과 5, 6, 11, 17, … 을 보이는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(비네 공식 메모의 출처 대조, 공식과 어림을 n < 30 에서 재계산). 자기 검토에서 부정 주장 3건, 틀린 인용 번호 2건, 증명하지 않은 함의를 담은 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
피보나치 수 $F_n$과 실수의 수열 $(F_n)_{n \ge 0}$은 [[fibonacci-numbers|피보나치 수]]의 것이고, $\operatorname{Sol}_{\mathbb{R}}(1, 1)$은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 것, 특성근은 [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 것이다. 체는 $\mathbb{R}$([[field|체]]의 (4))이고, 거듭제곱 $x^n$($x^0 = 1$)은 환 $\mathbb{R}$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것, $\sqrt{5}$는 [[square-root-exists|제곱근]]의 것, 절댓값 $|x|$는 [[absolute-value|절댓값]]의 것이다. 실수
$$
\alpha = \frac{1 + \sqrt{5}}{2}, \quad \beta = \frac{1 - \sqrt{5}}{2}
$$
를 두자.

1. (특성근) $\alpha$와 $\beta$는 점화식 $a_{n+2} = a_{n+1} + a_n$의 특성근이고 $\alpha \ne \beta$이다. 또 $\alpha + \beta = 1$, $\alpha\beta = -1$, $\alpha - \beta = \sqrt{5}$이다.
2. (비네 공식) $0$ 이상인 모든 정수 $n$에서
   $$
   F_n = \frac{\alpha^n - \beta^n}{\sqrt{5}}
   $$
   이다.
3. (점화식의 모든 해) $\operatorname{Sol}_{\mathbb{R}}(1, 1)$의 모든 해 $a$는 $0$ 이상인 모든 정수 $n$에서 $a_n = \lambda \alpha^n + \mu \beta^n$이고, 이런 $\lambda$, $\mu$는
   $$
   \begin{aligned}
   \lambda &= \frac{a_1 - \beta a_0}{\sqrt{5}}, \\
   \mu &= \frac{\alpha a_0 - a_1}{\sqrt{5}}
   \end{aligned}
   $$
   뿐이다.
4. (어림) $2 < \sqrt{5} < 3$이고 $-1 < \beta < 0$이며, $0$ 이상인 모든 정수 $n$에서
   $$
   \Bigl|F_n - \frac{\alpha^n}{\sqrt{5}}\Bigr| < \frac{1}{2}
   $$
   이다.
:::

:::english
The Fibonacci numbers $F_n$ and the real sequence $(F_n)_{n \ge 0}$ are as in the entry on Fibonacci numbers, $\operatorname{Sol}_{\mathbb{R}}(1, 1)$ as in the entry on recurrences determined by two initial terms, and characteristic roots as in the entry on distinct characteristic roots. The field is $\mathbb{R}$ ((4) of the entry on fields); powers $x^n$ ($x^0 = 1$) are powers in the ring $\mathbb{R}$ as in the entry on finite products and powers in a commutative ring, $\sqrt{5}$ is as in the entry on square roots, and $|x|$ as in the entry on absolute value. Put
$$
\alpha = \frac{1 + \sqrt{5}}{2}, \quad \beta = \frac{1 - \sqrt{5}}{2}.
$$

1. (Characteristic roots) $\alpha$ and $\beta$ are characteristic roots of the recurrence $a_{n+2} = a_{n+1} + a_n$, and $\alpha \ne \beta$. Moreover $\alpha + \beta = 1$, $\alpha\beta = -1$ and $\alpha - \beta = \sqrt{5}$.
2. (Binet's formula) For every integer $n \ge 0$,
   $$
   F_n = \frac{\alpha^n - \beta^n}{\sqrt{5}}.
   $$
3. (All solutions of the recurrence) Every solution $a$ in $\operatorname{Sol}_{\mathbb{R}}(1, 1)$ satisfies $a_n = \lambda \alpha^n + \mu \beta^n$ for every integer $n \ge 0$, and the only such $\lambda$, $\mu$ are
   $$
   \begin{aligned}
   \lambda &= \frac{a_1 - \beta a_0}{\sqrt{5}}, \\
   \mu &= \frac{\alpha a_0 - a_1}{\sqrt{5}}.
   \end{aligned}
   $$
4. (Approximation) $2 < \sqrt{5} < 3$ and $-1 < \beta < 0$, and for every integer $n \ge 0$,
   $$
   \Bigl|F_n - \frac{\alpha^n}{\sqrt{5}}\Bigr| < \frac{1}{2}.
   $$
:::

## 직관

피보나치 수는 정수인데, 그 일반항에는 무리수 $\sqrt{5}$가 들어갑니다. 점화식 $a_{n+2} = a_{n+1} + a_n$의 특성다항식 $X^2 - X - 1$이 정수 근을 갖지 않기 때문입니다. 두 특성근으로 만든 등비수열 $\alpha^n$, $\beta^n$을 알맞게 섞으면 무리수 부분이 지워지고 정수만 남습니다.

$\beta$는 $-1$과 $0$ 사이의 수이므로 $\beta^n$은 부호를 바꾸며 $0$에 가까워지고, $F_n$의 크기는 거의 $\alpha^n/\sqrt{5}$가 정합니다. (4)는 그 차이가 언제나 $\frac{1}{2}$보다 작다는 것을 말합니다.

## 증명

:::idea
$\alpha$, $\beta$가 $t^2 = t + 1$의 근임을 계산하고, 피보나치 수열이 $\operatorname{Sol}_{\mathbb{R}}(1, 1)$의 해라는 것에 서로 다른 특성근의 (4)를 쓴다. (4)는 $|\beta| < 1$에서 나온다.
:::

:::hint
$\alpha^2 = \frac{1 + 2\sqrt{5} + 5}{4}$를 $\alpha + 1$과 비교해 보라.
:::

:::proof
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)–(K12)를 쓴다. 특히 $\frac{x}{2} = x \cdot 2^{-1}$이고, 정수끼리의 계산은 (K7)에 의해 실수로서의 계산과 같다. $q = \sqrt{5}$라 쓰면 $0 < q$이고 $qq = 5$이다(제곱근의 (1)).

**(1)** $\alpha + \beta = \frac{(1 + q) + (1 - q)}{2} = \frac{2}{2} = 1$, $\alpha - \beta = \frac{2q}{2} = q$이고, $\alpha\beta = \frac{(1 + q)(1 - q)}{4} = \frac{1 - 5}{4} = -1$이다. 서로 다른 특성근의 (1)에 의해 특성근인 것은 $t^2 - t - 1 = 0$인 것이다.
$$
\begin{aligned}
\alpha^2 &= \frac{1 + 2q + 5}{4} = \frac{3 + q}{2} \\
&= \frac{1 + q}{2} + 1 = \alpha + 1
\end{aligned}
$$
이고, 같은 계산으로 $\beta^2 = \frac{3 - q}{2} = \beta + 1$이다. 따라서 $\alpha$, $\beta$는 특성근이다. $0 < q$이므로 $\alpha - \beta = q \ne 0$([[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (i)), 곧 $\alpha \ne \beta$이다.

**(3)** 서로 다른 특성근의 (4)를 $r = \alpha$, $s = \beta$에 쓰면, 모든 해 $a$에 대하여 $a_n = \lambda\alpha^n + \mu\beta^n$인 $\lambda$, $\mu$가 정확히 한 쌍 있고 $\lambda = (\alpha - \beta)^{-1}(a_1 - \beta a_0)$, $\mu = (\alpha - \beta)^{-1}(\alpha a_0 - a_1)$이다. (1)의 $\alpha - \beta = \sqrt{5}$를 넣으면 진술의 꼴이다.

**(2)** [[fibonacci-numbers|피보나치 수]]의 (7)에 의해 실수의 수열 $(F_n)$은 $\operatorname{Sol}_{\mathbb{R}}(1, 1)$의 해이고 $F_0 = 0$, $F_1 = 1$이다. (3)에 의해 $\lambda = \frac{1 - 0}{\sqrt{5}} = \frac{1}{\sqrt{5}}$, $\mu = \frac{0 - 1}{\sqrt{5}} = -\frac{1}{\sqrt{5}}$이므로 $F_n = \frac{\alpha^n - \beta^n}{\sqrt{5}}$이다.

**(4)** $4 < 5 < 9$이고 $2 \cdot 2 = 4$, $3 \cdot 3 = 9$이며 $0 \le 2$, $0 \le 3$이므로 제곱근의 (1)의 유일성에 의해 $\sqrt{4} = 2$, $\sqrt{9} = 3$이고, 제곱근의 (2)에 의해 $2 < q < 3$이다. 그러면 $-3 < -q < -2$이고 양변에 $1$을 더하면 $-2 < 1 - q < -1$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (iii)과 (2)의 (ii)). 양수 $2^{-1}$을 곱하면 $-1 < \beta < -\frac{1}{2} < 0$이다(같은 항목의 (4)의 (i)). 따라서 [[absolute-value|절댓값]]의 (1)에 의해 $|\beta| = -\beta$이고, $-1 < \beta$이므로 $-\beta < 1$이다(같은 항목의 (3)의 (iii)). 곧 $|\beta| < 1$이다.

$n \ge 0$에 관한 명제 "$|\beta^n| \le 1$"을 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 보인다. $|\beta^0| = |1| = 1$이다. $|\beta^n| \le 1$이면 가환환의 유한 곱과 거듭제곱의 (6)의 (i)과 절댓값의 (4)에 의해 $|\beta^{n+1}| = |\beta^n|\,|\beta|$이고, $0 \le |\beta|$(절댓값의 (2))이므로 실수의 순서의 성질의 (4)의 (iii)에 의해 $|\beta^n|\,|\beta| \le 1 \cdot |\beta| = |\beta| < 1$이다.

(2)에 의해 $F_n - \frac{\alpha^n}{q} = -\frac{\beta^n}{q}$이므로, 절댓값의 (3), (4), (9)와 (1)에 의해
$$
\begin{aligned}
\Bigl|F_n - \frac{\alpha^n}{q}\Bigr| &= |\beta^n|\, q^{-1} \\
&\le q^{-1} < 2^{-1}
\end{aligned}
$$
이다. 여기서 $0 < q^{-1}$이고(실수의 순서의 성질의 (6)의 (i)) $|\beta^n| \le 1$이므로 앞의 부등식이 성립하고(같은 항목의 (4)의 (iii)), $0 < 2 < q$이므로 같은 항목의 (6)의 (ii)에 의해 $q^{-1} < 2^{-1}$이다.
:::

## 예시와 반례

:::example[루카스 수]
$\operatorname{Sol}_{\mathbb{R}}(1, 1)$에서 $a_0 = 2$, $a_1 = 1$인 해 $2, 1, 3, 4, 7, 11, 18, \dots$를 생각합시다. (3)에 의해
$$
\begin{aligned}
\lambda &= \frac{1 - 2\beta}{\sqrt{5}} = \frac{\sqrt{5}}{\sqrt{5}} = 1, \\
\mu &= \frac{2\alpha - 1}{\sqrt{5}} = \frac{\sqrt{5}}{\sqrt{5}} = 1
\end{aligned}
$$
이므로($2\beta = 1 - \sqrt{5}$, $2\alpha = 1 + \sqrt{5}$) 이 해는 $a_n = \alpha^n + \beta^n$입니다. 이 수들을 루카스 수(Lucas numbers)라 부르기도 합니다. $n = 2$이면 (1)에 의해 $\alpha^2 + \beta^2 = (\alpha + 1) + (\beta + 1) = 3$으로 점화식의 값과 같습니다.
:::

:::example[F₁₀ 과 가장 가까운 정수]
(4)에 의해 $\alpha^{10}/\sqrt{5}$와 $F_{10} = 55$의 차는 $\frac{1}{2}$보다 작습니다. (2)에서 $\frac{\alpha^{10}}{\sqrt{5}} = 55 + \frac{\beta^{10}}{\sqrt{5}}$이고, $\beta^{10} = \beta^5\beta^5$는 $\beta^5 \ne 0$의 제곱이므로 양수입니다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)). 따라서 $\alpha^{10}/\sqrt{5}$는 $55$보다 크고 $55 + \frac{1}{2}$보다 작습니다.
:::

:::counterexample[지수가 −n 인 식]
$\beta^n$ 대신 $\beta^{-n}$을 쓴 식 $\frac{\alpha^n - \beta^{-n}}{\sqrt{5}}$은 피보나치 수가 아닙니다. (1)의 $\alpha\beta = -1$에 의해 $\beta^{-1} = -\alpha$이므로 $\beta^{-2} = (\beta^{-1})^2 = \alpha^2$이고, $n = 2$에서 이 식의 값은 $0$인데 $F_2 = 1$입니다. 음의 지수 $\beta^{-n}$은 $\beta \ne 0$이어서 정해지는 체 $\mathbb{R}$의 곱셈군에서의 거듭제곱입니다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)).
:::

## 확인 질문

:::check[$n \ge 1$일 때 $\alpha^n$을 $F_n$과 $F_{n-1}$로 나타내면?]
$\alpha^n = F_n \alpha + F_{n-1}$입니다. $n = 1$이면 $\alpha = 1 \cdot \alpha + 0$이고, 성립한다고 하면 $\alpha^2 = \alpha + 1$을 써서 $\alpha^{n+1} = F_n \alpha^2 + F_{n-1}\alpha = (F_n + F_{n-1})\alpha + F_n = F_{n+1}\alpha + F_n$입니다. 예를 들어 $\alpha^3 = 2\alpha + 1$입니다.
:::

:::check[$a_0 = 1$, $a_1 = \beta$인 해는 무엇인가?]
(3)에 의해 $\lambda = \frac{\beta - \beta}{\sqrt{5}} = 0$, $\mu = \frac{\alpha - \beta}{\sqrt{5}} = 1$이므로 이 해는 등비수열 $(\beta^n)$ 자신입니다.
:::
