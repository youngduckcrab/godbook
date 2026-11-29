---
title: 0 이상인 함수의 이상적분
title_en: Improper Integrals of Nonnegative Functions
aliases: [음이 아닌 함수의 이상적분, improper integral of a nonnegative function]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 값이 0 이상인 국소 적분가능한 함수의 이상적분은 a 부터 x 까지의 적분 전체가 위로 유계일 때 그 상한으로 수렴하고, 아니면 ∞ 로 발산한다. 끝 가까이에서만 0 이상이어도 수렴하거나 ∞ 로 발산하고, 끝으로 가는 한 수열에서의 적분이 위로 유계인지만 보면 된다. 0 이하인 함수, 왼쪽 끝, 양 끝이 이상인 적분의 판도 진술한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, interval, unbounded-interval-notation, real-valued-function, even-and-odd, sequence, limit-of-sequence, limit-is-unique, convergent-sequence-is-bounded, limits-preserve-inequalities, sequence-diverges-to-infinity, derivative, derivative-rules, derivative-and-monotonicity, continuous-function, continuity-of-sum-and-product, oriented-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, limits-of-monotone-functions, function-diverges-to-infinity, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, p-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절, Proposition 5.5.4 와 그 증명과 앞 문단 (p.215–216); 5.5.2 소절 연습문제 5.5.11 (p.225)
    checked: original
    note: "출처의 Proposition 5.5.4(p.215–216)는 [a, ∞) 위의 0 이상이고 모든 [a, b] 에서 리만 적분가능한 f 에 대하여 (i) ∫_a^∞ f = sup{∫_a^x f : x ≥ a} 이고(상한이 ∞ 이면 무한대로 발산한다는 뜻이라고 적는다), (ii) ∞ 로 가는 수열 (x_n) 에 대하여 ∫_a^∞ f 가 수렴하는 것은 정확히 lim ∫_a^{x_n} f 가 있을 때이고 그때 두 값이 같다고 진술한다. 바로 앞 문단(p.215)은 이 명제가 0 이상인 함수에서만 성립한다는 것을 연습문제가 보여 줄 것이라 하고 다른 꼴의 이상적분에 대한 판을 독자에게 맡기며, 연습문제 5.5.11(p.225)이 (ii)가 0 이상이 아니면 성립하지 않는 예를 묻는다. 이 항목의 (1)은 (i)을 [a, b), [a, ∞) 의 한 문장으로 쓰고 상한 ∞ 대신 '위로 유계가 아니면 ∞ 로 발산한다'로 쓴다. (3)은 (ii)를 끝 가까이에서만 0 이상인 함수로 넓히고 '위로 유계'와 '수렴'이 같다는 것을 더한다. (5), (6)이 출처가 독자에게 맡긴 왼쪽 끝과 양 끝의 판이다. 출처는 (ii)의 거꾸로 방향을 ε 과 단조성으로 직접 보이고, 이 항목은 (1)의 두 갈래와 '함수가 수렴하면 수열도 수렴한다'는 방향만으로 보인다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 소절 'Improper Integrals of Nonnegative Functions', Theorem 3.4.5 와 그 뒤 문단, trench_real_analysis.tex:11313–11360; 꼬리 문단, tex:11437–11471; 연습문제 3.4.11 (c), tex:12078–12092; 4.3 Infinite Series of Constants, 연습문제 4.3.9, tex:16631–16637"
    checked: original
    note: "출처의 Theorem 3.4.5(tex:11318–11331)는 [a, b) 에서 0 이상이고 국소 적분가능한 f 의 ∫_a^b f 가 F(x) = ∫_a^x f 가 유계이면 수렴하고 아니면 ∫_a^b f = ∞ 이며, 어느 경우든 그 값이 sup F 라고 진술하고, 증명은 단조함수의 극한에 관한 Theorem 2.1.9 (a)를 인용하는 한 줄이다. 이 항목의 (1)이 그 진술이고, 이 사이트는 ∫ = ∞ 라는 식을 쓰지 않으므로 '∞ 로 발산한다'로 쓴다. 그 뒤 문단(tex:11338–11360)은 0 이하인 함수의 이상적분은 −f 에 Theorem 3.4.5 를 써서 수렴하거나 −∞ 로 발산한다고 적고, 이 항목의 (4)는 그것을 단조감소인 F 로 직접 보인다. 꼬리 문단(tex:11437–11471)은 수렴·발산을 말하는 정리의 가정이 부분구간 [a₁, b) 에서만 성립해도 된다고 하고 0 ≤ f 가 [a₁, b) 에서만 성립해도 같은 약속을 쓴다고 적는다. 이 항목의 (2)가 그것을 0 이상인 함수에 대해 진술로 둔 것이다. 연습문제 3.4.11 (c)(tex:12078–12092)는 ∫_0^∞ x^p(1 + x²)^{−q} dx 가 수렴하는 p, q 를 묻고, 예시 '2x/(1 + x²)² 의 0 부터 무한대까지'의 함수는 그 p = 1, q = 2 인 것의 두 배이다. 확인 질문 '0 부터 무한대까지 0 이상인 f 의 0 부터 n 까지의 적분이 모든 자연수 n 에서 5 이하이면, f 의 이상적분은 수렴하는가?'는 4.3절 연습문제 4.3.9(tex:16631–16637, x ≥ k 에서 f(x) ≥ 0 이면 ∫_k^∞ f 가 수렴하는 것은 정확히 Σ_{n=k}^∞ ∫_n^{n+1} f 가 수렴할 때)와 같은 발상(정수까지의 적분만 보는 것)이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 끝 가까이에서 성립한다는 것, 이상적분이 $\infty$($-\infty$)로 발산한다는 것, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이다. $b$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이고, 네 경우를 한 번에 쓰는 약속과 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 상한, 하한, 위로·아래로 유계는 [[upper-bound-and-supremum]]의 것이고, 단조증가·단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.

(1)–(4)에서 $a$는 실수이고 $b$는 실수이거나 $\infty$이며(실수이면 $a < b$), $J = [a, b)$이고, $f : J \to \mathbb{R}$는 $J$에서 국소 적분가능하며, $F(x) = \int_a^x f$로 정한 $F : J \to \mathbb{R}$이다. $F(J) = \{F(x) : x \in J\}$이다.

1. ($0$ 이상인 함수) $J$의 모든 원소 $x$에서 $0 \le f(x)$라 하자. 그러면 $F$는 단조증가이다. $F(J)$가 위로 유계이면 $\int_a^b f$는 수렴하고
   $$
   \int_a^b f = \sup F(J)
   $$
   이며, 따라서 $J$의 모든 원소 $x$에서 $\int_a^x f \le \int_a^b f$이다. $F(J)$가 위로 유계가 아니면 $f$의 이상적분은 $\infty$로 발산한다. 곧 $\int_a^b f$가 수렴하는 것은 정확히 $F(J)$가 위로 유계일 때이고, $f$의 이상적분은 수렴하거나 $\infty$로 발산하며 둘 다는 아니다.
2. (끝 가까이에서만 $0$ 이상) $J$의 원소 $c$가 있어 $c \le x$인 $J$의 모든 원소 $x$에서 $0 \le f(x)$라 하자. 곧 "$0 \le f(x)$"가 $J$의 오른쪽 끝 가까이에서 성립한다. 그러면 $\int_a^b f$가 수렴하는 것은 정확히 집합 $\{\int_c^x f : x \in J,\ c \le x\}$가 위로 유계일 때이고, 그렇지 않으면 $f$의 이상적분은 $\infty$로 발산한다. 곧 $f$의 이상적분은 수렴하거나 $\infty$로 발산하며 둘 다는 아니다.
3. (한 수열로 충분하다) (2)의 가정, 곧 "$0 \le f(x)$"가 $J$의 오른쪽 끝 가까이에서 성립한다고 하자. 수열 $(x_n)$의 모든 항이 $J$에 속하고, $b$가 실수이면 $(x_n)$이 $b$로 수렴하며, $b$가 $\infty$이면 $(x_n)$이 $\infty$로 발산한다고 하자. 그러면 다음 세 조건은 서로 같다.
   - (i) $\int_a^b f$가 수렴한다.
   - (ii) $n$번째 항이 $\int_a^{x_n} f$인 수열이 수렴한다.
   - (iii) $n$번째 항이 $\int_a^{x_n} f$인 수열이 위로 유계이다.

   이때 그 수열은 $\int_a^b f$로 수렴한다. 또 $f$의 이상적분이 $\infty$로 발산하는 것은 정확히 그 수열이 $\infty$로 발산할 때이다.
4. ($0$ 이하인 함수) $J$의 모든 원소 $x$에서 $f(x) \le 0$이라 하자. 그러면 $F$는 단조감소이다. $F(J)$가 아래로 유계이면 $\int_a^b f$는 수렴하고 $\int_a^b f = \inf F(J)$이며, $F(J)$가 아래로 유계가 아니면 $f$의 이상적분은 $-\infty$로 발산한다. 곧 $\int_a^b f$가 수렴하는 것은 정확히 $F(J)$가 아래로 유계일 때이다.
5. (왼쪽 끝) $b$는 실수이고 $a$는 실수이거나 $-\infty$이며(실수이면 $a < b$), $J = (a, b]$, 곧 $a$가 실수이면 $(a, b]$, $a$가 $-\infty$이면 $(-\infty, b]$라 하자. $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고 $G(x) = \int_x^b f$로 정한 $G : J \to \mathbb{R}$이다.
   - (i) $J$의 모든 원소 $x$에서 $0 \le f(x)$이면 $G$는 단조감소이다. $G(J)$가 위로 유계이면 $\int_a^b f$는 수렴하고 $\int_a^b f = \sup G(J)$이며, $G(J)$가 위로 유계가 아니면 $f$의 이상적분은 $\infty$로 발산한다.
   - (ii) $J$의 원소 $c$가 있어 $x \le c$인 $J$의 모든 원소 $x$에서 $0 \le f(x)$이면, $\int_a^b f$가 수렴하는 것은 정확히 $\{\int_x^c f : x \in J,\ x \le c\}$가 위로 유계일 때이고, 그렇지 않으면 $f$의 이상적분은 $\infty$로 발산한다.
   - (iii) (ii)의 가정에서, 수열 $(x_n)$의 모든 항이 $J$에 속하고 $a$가 실수이면 $(x_n)$이 $a$로 수렴하며 $a$가 $-\infty$이면 $(x_n)$이 $-\infty$로 발산한다고 하자. 그러면 $\int_a^b f$가 수렴하는 것, $n$번째 항이 $\int_{x_n}^b f$인 수열이 수렴하는 것, 그 수열이 위로 유계인 것은 서로 같고, 이때 그 수열은 $\int_a^b f$로 수렴한다. $f$의 이상적분이 $\infty$로 발산하는 것은 정확히 그 수열이 $\infty$로 발산할 때이다.
6. (양 끝) $a$는 실수이거나 $-\infty$이고 $b$는 실수이거나 $\infty$이며(둘 다 실수이면 $a < b$), $J = (a, b)$이고 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하며 $J$의 모든 원소 $x$에서 $0 \le f(x)$라 하자. 집합
   $$
   T = \Bigl\{\int_c^d f : c,\ d \in J,\ c < d\Bigr\}
   $$
   에 대하여, $f$의 이상적분이 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하는 것은 정확히 $T$가 위로 유계일 때이고, 이때 $\int_a^b f = \sup T$이다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals, holding near an end of an interval, an improper integral diverging to $\infty$ ($-\infty$), and the convention for larger domains are as in [[improper-integral]]. The convention of writing $\infty$ in the place of $b$ is as in [[properties-of-improper-integrals]], and the convention covering four cases at once and improper integrals with both ends improper are as in [[improper-integral-on-open-interval]]. Suprema, infima and being bounded above or below are as in [[upper-bound-and-supremum]]; increasing and decreasing are as in [[derivative-and-monotonicity]].

In (1)–(4), $a$ is real, $b$ is real or $\infty$ (with $a < b$ when $b$ is real), $J = [a, b)$, $f : J \to \mathbb{R}$ is locally integrable on $J$, and $F : J \to \mathbb{R}$ is defined by $F(x) = \int_a^x f$. We write $F(J) = \{F(x) : x \in J\}$.

1. (Nonnegative functions) Suppose $0 \le f(x)$ for every element $x$ of $J$. Then $F$ is increasing. If $F(J)$ is bounded above, then $\int_a^b f$ converges and
   $$
   \int_a^b f = \sup F(J),
   $$
   so that $\int_a^x f \le \int_a^b f$ for every element $x$ of $J$. If $F(J)$ is not bounded above, then the improper integral of $f$ diverges to $\infty$. That is, $\int_a^b f$ converges exactly when $F(J)$ is bounded above, and the improper integral of $f$ either converges or diverges to $\infty$, but not both.
2. (Nonnegative only near the end) Suppose there is an element $c$ of $J$ such that $0 \le f(x)$ for every element $x$ of $J$ with $c \le x$; that is, "$0 \le f(x)$" holds near the right end of $J$. Then $\int_a^b f$ converges exactly when the set $\{\int_c^x f : x \in J,\ c \le x\}$ is bounded above, and otherwise the improper integral of $f$ diverges to $\infty$. That is, the improper integral of $f$ either converges or diverges to $\infty$, but not both.
3. (One sequence suffices) Assume the hypothesis of (2), that is, "$0 \le f(x)$" holds near the right end of $J$. Let $(x_n)$ be a sequence all of whose terms lie in $J$ such that $(x_n)$ converges to $b$ if $b$ is real and $(x_n)$ diverges to $\infty$ if $b$ is $\infty$. Then the following three conditions are equivalent.
   - (i) $\int_a^b f$ converges.
   - (ii) The sequence whose $n$th term is $\int_a^{x_n} f$ converges.
   - (iii) The sequence whose $n$th term is $\int_a^{x_n} f$ is bounded above.

   In this case that sequence converges to $\int_a^b f$. Moreover, the improper integral of $f$ diverges to $\infty$ exactly when that sequence diverges to $\infty$.
4. (Nonpositive functions) Suppose $f(x) \le 0$ for every element $x$ of $J$. Then $F$ is decreasing. If $F(J)$ is bounded below, then $\int_a^b f$ converges and $\int_a^b f = \inf F(J)$; if $F(J)$ is not bounded below, then the improper integral of $f$ diverges to $-\infty$. That is, $\int_a^b f$ converges exactly when $F(J)$ is bounded below.
5. (Left end) Let $b$ be real and $a$ real or $-\infty$ (with $a < b$ when $a$ is real), and $J = (a, b]$, that is, $(a, b]$ if $a$ is real and $(-\infty, b]$ if $a$ is $-\infty$. Let $f : J \to \mathbb{R}$ be locally integrable on $J$ and $G : J \to \mathbb{R}$ defined by $G(x) = \int_x^b f$.
   - (i) If $0 \le f(x)$ for every element $x$ of $J$, then $G$ is decreasing. If $G(J)$ is bounded above, then $\int_a^b f$ converges and $\int_a^b f = \sup G(J)$; if $G(J)$ is not bounded above, then the improper integral of $f$ diverges to $\infty$.
   - (ii) If there is an element $c$ of $J$ such that $0 \le f(x)$ for every element $x$ of $J$ with $x \le c$, then $\int_a^b f$ converges exactly when $\{\int_x^c f : x \in J,\ x \le c\}$ is bounded above, and otherwise the improper integral of $f$ diverges to $\infty$.
   - (iii) Under the hypothesis of (ii), let $(x_n)$ be a sequence all of whose terms lie in $J$ such that $(x_n)$ converges to $a$ if $a$ is real and $(x_n)$ diverges to $-\infty$ if $a$ is $-\infty$. Then convergence of $\int_a^b f$, convergence of the sequence whose $n$th term is $\int_{x_n}^b f$, and boundedness above of that sequence are equivalent, and in this case that sequence converges to $\int_a^b f$. The improper integral of $f$ diverges to $\infty$ exactly when that sequence diverges to $\infty$.
6. (Both ends) Let $a$ be real or $-\infty$ and $b$ real or $\infty$ (with $a < b$ when both are real), $J = (a, b)$, and let $f : J \to \mathbb{R}$ be locally integrable on $J$ with $0 \le f(x)$ for every element $x$ of $J$. For the set
   $$
   T = \Bigl\{\int_c^d f : c,\ d \in J,\ c < d\Bigr\},
   $$
   the improper integral of $f$ converges in the sense of [[improper-integral-on-open-interval]] exactly when $T$ is bounded above, and in this case $\int_a^b f = \sup T$.
:::

## 직관

빗물을 받는 통을 떠올려 봅시다. 물이 새지 않으면 수위는 내려가지 않습니다. 그러면 수위는 어떤 높이 아래에 머물며 그 높이들 가운데 가장 낮은 것, 곧 상한에 다가가거나, 어떤 눈금도 언젠가 넘어섭니다. 수위가 $F(x) = \int_a^x f$이고, 물이 새지 않는다는 것이 $0 \le f$입니다. 비유가 맞지 않는 곳은, 시간은 한없이 흐르기만 하지만 이상적분에서는 $x$가 실수인 끝 $b$로 다가가는 경우도 같은 꼴로 다룬다는 것입니다.

$0 \le f$라는 가정은 $F$가 단조증가라는 데에만 쓰입니다. 단조증가인 함수는 끝에서 상한으로 수렴하거나 $\infty$로 발산하므로([[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]), 이상적분이 수렴하는지 보려면 $F$의 값들이 위로 유계인지만 보면 되고, 극한을 따로 구할 필요가 없습니다. 끝 가까이의 꼬리만 이상적분의 수렴을 정하므로 (2)처럼 끝 가까이에서만 $0$ 이상이어도 됩니다.

(3)은 끝으로 가는 수열 하나에서의 값 $\int_a^{x_n} f$만 보아도 된다는 것입니다. 단조증가인 $F$는 그 수열의 값보다 크게 튀어 오를 수 없기 때문입니다. 부호가 바뀌는 함수에서는 이것이 깨질 수 있습니다. 위로 올라갔다 내려오는 $F$에서 내려온 자리만 골라 보면 수열은 수렴해도 $F$는 수렴하지 않을 수 있습니다.

## 증명

:::idea
$0 \le f$이면 $F$는 단조증가이므로, 단조함수의 극한에 관한 정리가 $F$의 끝에서의 행동을 "상한으로 수렴하거나 $\infty$로 발산"의 두 갈래로 정한다. 수열에 관한 (3)은 이 두 갈래와, 함수가 수렴하거나 발산하면 끝으로 가는 수열의 값도 그렇다는 한 방향만으로 얻는다.
:::

:::hint
$b$가 실수이면 [[improper-integral|이상적분]]의 (2)의 (i)에 의해 "$J$의 오른쪽 끝에서 수렴한다"는 "$b$에서 왼쪽에서 수렴한다"와 같고, $b$가 $\infty$이면 (2)의 (ii)에 의해 "$\infty$에서 수렴한다"와 같습니다.
:::

:::hint
(3)의 (iii)에서 (i)로 갈 때는 귀류법을 씁니다. 수렴하지 않으면 (2)에 의해 $\infty$로 발산하는데, 그러면 $\int_a^{x_n} f$도 $\infty$로 발산합니다.
:::

:::proof
"이상적분 (6)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "단조 극한 (1)"은 [[limits-of-monotone-functions]]의 번호, "발산 함수 (7)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호이다. $f$는 국소 적분가능하므로 이상적분 (1)의 (i)에 의해 $J$의 어느 두 점 사이에서도 적분가능하고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $J$의 모든 $x$, $y$에서
$$
F(y) - F(x) = \int_x^y f
$$
이다. 이것을 (ㄱ)이라 부른다. 또 $\alpha$를 $b$가 실수이면 기호 $b^-$, $b$가 $\infty$이면 기호 $\infty$로 둔다. 이상적분 (6)의 (i), (ii)에 의해 $\alpha$는 $J$의 극한의 자리이고 "$J$의 오른쪽 끝 가까이에서 성립한다"는 "$\alpha$ 가까이에서 성립한다"와 같으며, 따라서 $J$ 위의 실함수가 $J$의 오른쪽 끝에서 $\infty$($-\infty$)로 발산하는 것은 정확히 $\alpha$에서 $\infty$($-\infty$)로 발산할 때이다. 이상적분 (2)의 (i), (ii)에 의해 $J$ 위의 실함수가 $J$의 오른쪽 끝에서 실수 $L$로 수렴하는 것은 정확히 $\alpha$에서 $L$로 수렴할 때이다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 자리의 표). 이것을 (ㄴ)이라 부른다.

**1의 증명.** $x < y$인 $J$의 원소 $x$, $y$에서 $x$와 $y$ 사이의 모든 $t$는 $J$의 원소이고([[oriented-integral]]의 (1)) $0 \le f(t)$이며, 값이 $0$인 상수함수의 $x$부터 $y$까지의 적분은 [[oriented-integral]]의 (4)에 의해 $0$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $0 \le \int_x^y f$이다. (ㄱ)에 의해 $F(x) \le F(y)$이므로 $F$는 단조증가이다.

$b$가 실수라 하자. 이상적분 (2)의 (i)에 의해 $J_{<b} = J$이고 $b$는 $J_{<b}$의 집적점이므로 단조 극한 (1)의 (i)을 $S = J$, $c = b$에 쓸 수 있고, 그때 $E = F(J_{<b}) = F(J)$이다. $F(J)$가 위로 유계이면 $F$는 $b$에서 왼쪽에서 $\sup F(J)$로 수렴하고, (ㄴ)에 의해 $J$의 오른쪽 끝에서 $\sup F(J)$로 수렴한다. 이상적분의 정의에 의해 $\int_a^b f$는 수렴하고 그 값은 $\sup F(J)$이다. $\sup F(J)$는 $F(J)$의 상계이므로 모든 $x \in J$에서 $F(x) \le \int_a^b f$이다. $F(J)$가 위로 유계가 아니면 단조 극한 (1)의 (i)에 의해 $F$는 $b^-$에서 $\infty$로 발산하고, (ㄴ)에 의해 $J$의 오른쪽 끝에서 $\infty$로 발산하므로 $f$의 이상적분은 $\infty$로 발산한다.

$b$가 $\infty$이면 이상적분 (2)의 (ii)에 의해 $J$는 위로 유계가 아니므로, 단조 극한 (3)의 (i)을 $S = J$, $E = F(J)$에 써서 같은 결론을 얻는다: $F(J)$가 위로 유계이면 $F$는 $\infty$에서 $\sup F(J)$로 수렴하고, 아니면 $\infty$에서 $\infty$로 발산하며, (ㄴ)으로 옮긴다.

이상적분 (6)의 (iv)에 의해 $\infty$로 발산하는 이상적분은 수렴하지 않으므로 두 갈래는 함께 일어나지 않는다. 따라서 $\int_a^b f$가 수렴하면 $F(J)$는 위로 유계이다(유계가 아니면 $\infty$로 발산해 수렴하지 않으므로). 곧 수렴하는 것은 정확히 $F(J)$가 위로 유계일 때이다.

**2의 증명.** [[improper-integral|이상적분]]의 (5)에 의해 $J' = \{x \in J : c \le x\}$는 $[c, b)$($b$가 $\infty$이면 $[c, \infty)$)이고 $f|_{J'}$은 $J'$에서 국소 적분가능하며, 가정에 의해 $J'$의 모든 원소에서 $0 \le f|_{J'}(x)$이다. $J'$의 원소 $x$에서 $c$와 $x$ 사이의 점은 모두 $J'$의 원소이므로 [[oriented-integral]]의 (5)에 의해 $\int_c^x f|_{J'} = \int_c^x f$이다. 따라서 (1)을 $a$ 대신 $c$, $f$ 대신 $f|_{J'}$에 쓰면, $\int_c^b f$가 수렴하는 것은 정확히 $\{\int_c^x f : x \in J'\}$이 위로 유계일 때이고 그렇지 않으면 $\int_c^b f$로 쓰는 $f|_{J'}$의 이상적분이 $\infty$로 발산한다. 이상적분 (5)에 의해 $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^b f$가 수렴할 때이고, 이상적분 (6)의 (v)에 의해 $f$의 이상적분이 $\infty$로 발산하는 것은 정확히 $f|_{J'}$의 이상적분이 $\infty$로 발산할 때이다. 두 갈래가 함께 일어나지 않는 것은 이상적분 (6)의 (iv)에서 나온다.

**3의 증명.** $b$가 실수이면 $(x_n)$의 모든 항이 $J$에 속하므로 $x_n < b$이고 $(x_n)$은 $b$로 수렴한다. 곧 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 뜻으로 $(x_n)$은 자리 $b^-$로 간다. $b$가 $\infty$이면 $(x_n)$은 $\infty$로 발산하므로 자리 $\infty$로 간다. 어느 경우든 $(x_n)$은 $\alpha$로 간다. $s_n = F(x_n) = \int_a^{x_n} f$로 두자.

(i)이면 (ii): $\int_a^b f = I$이면 $F$는 $J$의 오른쪽 끝에서 $I$로 수렴하고 (ㄴ)에 의해 $\alpha$에서 $I$로 수렴하므로, 발산 함수 (7)에 의해 $(s_n)$은 $I$로 수렴한다. 이것은 "이때 그 수열은 $\int_a^b f$로 수렴한다"도 보인다.

(ii)이면 (iii): [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 $(s_n)$은 유계이고, 특히 위로 유계이다.

(iii)이면 (i): $(s_n)$이 위로 유계인데 $\int_a^b f$가 수렴하지 않는다고 하자. (2)에 의해 $f$의 이상적분은 $\infty$로 발산하므로 $F$는 $J$의 오른쪽 끝에서 $\infty$로 발산하고, (ㄴ)에 의해 $\alpha$에서 $\infty$로 발산한다. 발산 함수 (7)에 의해 $(s_n)$은 $\infty$로 발산하고, [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (3)에 의해 위로 유계가 아니다. 이것은 가정과 어긋나므로 $\int_a^b f$는 수렴한다.

마지막 문장: $f$의 이상적분이 $\infty$로 발산하면 위와 같이 (ㄴ)과 발산 함수 (7)에 의해 $(s_n)$은 $\infty$로 발산한다. 거꾸로 $(s_n)$이 $\infty$로 발산하면 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (3)에 의해 위로 유계가 아니므로 (iii)이 거짓이고, 위의 동치에 의해 $\int_a^b f$는 수렴하지 않으며, (2)에 의해 $\infty$로 발산한다.

**4의 증명.** $x < y$인 $J$의 원소에서 $f(t) \le 0$이므로 (1)의 증명과 같이 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $\int_x^y f \le 0$이고, (ㄱ)에 의해 $F(y) \le F(x)$이다. 곧 $F$는 단조감소이다. $b$가 실수이면 단조 극한 (1)의 (ii)에 의해 $F(J)$가 아래로 유계일 때 $F$는 $b$에서 왼쪽에서 $\inf F(J)$로 수렴하고, 아닐 때 $b^-$에서 $-\infty$로 발산한다. $b$가 $\infty$이면 단조 극한 (3)의 (i)의 단조감소의 경우에 의해 $F(J)$가 아래로 유계일 때 $F$는 $\infty$에서 $\inf F(J)$로 수렴하고, 아닐 때 $\infty$에서 $-\infty$로 발산한다. (ㄴ)으로 옮기면 앞의 둘이고, 이상적분 (6)의 (iv)에 의해 $-\infty$로 발산하는 이상적분은 수렴하지 않으므로 마지막 문장이 나온다.

**5의 증명.** $f$는 $J$의 어느 두 점 사이에서도 적분가능하고(이상적분 (1)의 (i)), [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $J$의 모든 $x$, $y$에서 $\int_x^b f = \int_x^y f + \int_y^b f$, 곧
$$
G(x) - G(y) = \int_x^y f
$$
이다. 이것을 (ㄷ)이라 부른다. 이번에는 $\alpha$를 $a$가 실수이면 기호 $a^+$, $a$가 $-\infty$이면 기호 $-\infty$로 둔다. 이상적분 (6)의 (iii)과 (2)의 (iv)에 의해 (ㄴ)이 "왼쪽 끝"과 이 $\alpha$에 대하여 그대로 성립한다. 이것을 (ㄴ′)이라 부른다.

(i) $x < y$이면 (1)의 증명과 같이 $0 \le \int_x^y f$이고 (ㄷ)에 의해 $G(y) \le G(x)$이므로 $G$는 단조감소이다. $a$가 실수이면 이상적분 (2)의 (iv)에 의해 $J_{>a} = J$이고 $a$는 $J_{>a}$의 집적점이므로, 단조 극한 (2)의 (ii)를 $S = J$, $c = a$, $E = G(J)$에 쓰면 $G(J)$가 위로 유계일 때 $G$는 $a$에서 오른쪽에서 $\sup G(J)$로 수렴하고, 아닐 때 $a^+$에서 $\infty$로 발산한다. $a$가 $-\infty$이면 이상적분 (2)의 (iv)에 의해 $J$는 아래로 유계가 아니므로, 단조 극한 (3)의 (ii)의 단조감소의 경우에 의해 $G(J)$가 위로 유계일 때 $G$는 $-\infty$에서 $\sup G(J)$로 수렴하고, 아닐 때 $-\infty$에서 $\infty$로 발산한다. (ㄴ′)으로 옮기면 (i)이다.

(ii) 이상적분 (5)의 왼쪽 판에 의해 $J'' = \{x \in J : x \le c\}$는 $(a, c]$($a$가 $-\infty$이면 $(-\infty, c]$)이고 $f|_{J''}$은 국소 적분가능하며, $\int_a^b f$가 수렴하는 것은 정확히 $\int_a^c f$가 수렴할 때이다. 이상적분 (6)의 (v)의 왼쪽 판에 의해 $\infty$로의 발산도 서로 같다. [[oriented-integral]]의 (5)에 의해 $J''$의 원소 $x$에서 $\int_x^c f|_{J''} = \int_x^c f$이므로, (i)을 $b$ 대신 $c$, $f$ 대신 $f|_{J''}$에 쓰면 된다.

(iii) $a$가 실수이면 $(x_n)$의 항은 $J$에 속하므로 $a < x_n$이고 $(x_n)$은 $a$로 수렴하므로 자리 $a^+$로 가며, $a$가 $-\infty$이면 $(x_n)$은 $-\infty$로 발산하므로 자리 $-\infty$로 간다. $s_n = G(x_n)$으로 두고 (3)의 증명에서 $F$를 $G$로, (ㄴ)을 (ㄴ′)으로, (2)를 (ii)로 바꾸면 같은 세 단계가 그대로 성립한다: 수렴하면 발산 함수 (7)로 $(s_n)$이 $\int_a^b f$로 수렴하고, 수렴하는 수열은 위로 유계이며, 위로 유계인데 수렴하지 않으면 (ii)에 의해 $G$가 $\alpha$에서 $\infty$로 발산해 $(s_n)$이 $\infty$로 발산하므로 위로 유계가 아니다. 마지막 문장도 (3)의 증명과 같다.

**6의 증명.** $J$의 원소 $p$를 하나 잡는다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 첫 문단에 의해 $\int_p^b f$는 $f|_{[p, b)}$의 이상적분이고 $\int_a^p f$는 $f|_{(a, p]}$의 이상적분이며, 두 제한은 국소 적분가능하고(이상적분 (1)의 (ii)) 값이 $0$ 이상이다.

$T$가 위로 유계라 하고 $B$를 그 상계라 하자. $p < x$인 $[p, b)$의 원소 $x$에서 $\int_p^x f \in T$이므로 $\int_p^x f \le B$이고, $x = p$에서는 [[oriented-integral]]의 정의에 의해 $\int_p^p f = 0$이다. 따라서 [[absolute-value|절댓값]]의 (10)에 의해 $\max\{B, 0\}$은 $\{\int_p^x f : x \in [p, b)\}$의 상계이고, (1)을 $f|_{[p, b)}$에 쓰면 $\int_p^b f$가 수렴한다. 같은 꼴로 $x < p$이면 $\int_x^p f \in T$이므로 $\max\{B, 0\}$은 $\{\int_x^p f : x \in (a, p]\}$의 상계이고, (5)의 (i)을 $f|_{(a, p]}$에 쓰면 $\int_a^p f$가 수렴한다. 양 끝이 이상인 적분의 정의에 의해 $f$의 이상적분은 수렴한다.

거꾸로 $f$의 이상적분이 수렴하고 $I = \int_a^b f = \int_a^p f + \int_p^b f$라 하자. $c < d$인 $J$의 원소 $c$, $d$에 대하여 $c' = \min\{c, p\}$, $d' = \max\{d, p\}$로 두면 [[absolute-value|절댓값]]의 (10)에 의해 $c' \le c < d \le d'$이고 $c' \le p \le d'$이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $\int_{c'}^{d'} f = \int_{c'}^c f + \int_c^d f + \int_d^{d'} f$이고, (1)의 증명과 같이 $0 \le \int_{c'}^c f$, $0 \le \int_d^{d'} f$이므로 순서 성질 (2)의 (iii)에 의해 $\int_c^d f \le \int_{c'}^{d'} f$이다. 또 $\int_{c'}^{d'} f = \int_{c'}^p f + \int_p^{d'} f$이고, (5)의 (i)을 $f|_{(a, p]}$에 쓰면 $\int_{c'}^p f \le \sup\{\int_x^p f : x \in (a, p]\} = \int_a^p f$이며, (1)을 $f|_{[p, b)}$에 쓰면 $\int_p^{d'} f \le \int_p^b f$이다. 따라서 $\int_c^d f \le I$이고, $I$는 $T$의 상계이다. 특히 $T$는 위로 유계이다.

$I$가 $T$의 상한임을 보이자. $B'$이 $T$의 상계이고 $B' < I$라 하면 $\varepsilon = I - B'$은 양수이다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (3)에 의해 $r < s$인 $J$의 원소 $r$, $s$가 있어 $c = r$, $d = s$에서 $|\int_r^s f - I| < \varepsilon$이고, [[absolute-value|절댓값]]의 (8)에 의해 $B' = I - \varepsilon < \int_r^s f$이다. 그런데 $\int_r^s f \in T$이므로 $\int_r^s f \le B'$이어서 순서 성질 (1)의 (i)에 의해 모순이다. 따라서 $T$의 모든 상계 $B'$에서 $I \le B'$이고(순서 성질 (1)의 (iii)), [[upper-bound-and-supremum]]의 상한의 정의에 의해 $I = \sup T$이다. $\blacksquare$
:::

## 예시와 반례

:::example[2x/(1 + x²)² 의 0 부터 무한대까지]
$J = [0, \infty)$ 위에서 $f(x) = 2x\bigl((1 + x^2)^2\bigr)^{-1}$로 둡니다. $x \in J$이면 $0 \le x$이고 $1 \le 1 + x^2$이므로 $0 \le f(x)$입니다([[order-properties-of-reals]]의 (5)의 (iii), (2)의 (i), (6)의 (i), (4)의 (iv)).

$g(x) = 1 + x \cdot x$로 정한 $g : J \to \mathbb{R}$는 [[derivative]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $g'(x) = 2x$이며, 모든 $x \in J$에서 $g(x) \ne 0$입니다. $H = (-1)(1/g)$로 두면 같은 항목의 (5)와 (1)에 의해 $H$는 미분가능하고 $H'(x) = 2x\bigl(g(x)^2\bigr)^{-1} = f(x)$입니다. $f$는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이므로 국소 적분가능하고([[improper-integral|이상적분]]의 (1)의 (iii)), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
F(x) = \int_0^x f &= H(x) - H(0) \\
&= 1 - \frac{1}{1 + x^2}
\end{aligned}
$$
입니다. $0 < (1 + x^2)^{-1}$이므로 $F(x) < 1$이고, $1$은 $F(J)$의 상계입니다. (1)에 의해 $\int_0^\infty f$는 수렴하고 그 값은 $\sup F(J)$입니다.

상한이 $1$임을 극한 없이 봅니다. $c < 1$이라 합시다. $c < 0$이면 $F(0) = 0 > c$입니다. $0 \le c < 1$이면 $x = (1 - c)^{-1}$로 두면 $1 \le x$이므로 $x \le x \cdot x$이고, $(1 - c)^{-1} = x < 1 + x^2$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $(1 + x^2)^{-1} < 1 - c$, 곧 $c < F(x)$입니다. 어느 경우든 $c$는 상계가 아니므로 $\sup F(J) = 1$이고
$$
\int_0^\infty \frac{2x}{(1 + x^2)^2}\,dx = 1
$$
입니다.
:::

:::counterexample[끝으로 가지 않는 수열]
(3)에서 수열이 끝으로 간다는 가정을 "위로 유계가 아니다"로 약하게 하면 "그 수열은 $\int_a^b f$로 수렴한다"가 깨질 수 있습니다. $J = [1, \infty)$ 위에서 $f(x) = x^{-2}$로 두면 $0 < f(x)$이고, [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$로 쓰면 $\int_1^\infty f = 1$입니다. $H(x) = -x^{-1}$은 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5), (1)과 [[derivative]]의 (1)에 의해 미분가능하고 $H' = f$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_1^x f = 1 - x^{-1}$입니다.

$n$이 홀수이면 $x_n = n$, 짝수이면 $x_n = 1$로 둡니다([[even-and-odd]]에 의해 각 자연수는 정확히 둘 중 하나입니다). 모든 항은 $J$에 속하고, 홀수 번째 항이 $n$이므로 $(x_n)$은 위로 유계가 아니지만, 짝수 번째 항이 늘 $1$이므로 $\infty$로 발산하지 않습니다. $s_n = \int_1^{x_n} f$는 $n$이 짝수이면 $0$이고 $n$이 홀수이면 $1 - n^{-1}$입니다. $(s_n)$이 실수 $L$로 수렴한다면 [[limit-of-sequence]]의 수렴의 정의에서 $\varepsilon = 4^{-1}$에 대한 자연수 $M$을 잡고 짝수 $m = 2(M + 2)$와 홀수 $m' = m + 1$을 보면, 둘 다 $M$ 이상이므로 $|0 - L| < 4^{-1}$이고 $|1 - m'^{-1} - L| < 4^{-1}$입니다. [[triangle-inequality|삼각부등식]]의 (4)에 의해 $|1 - m'^{-1}| < 2^{-1}$입니다. 그러나 $m' \ge 4$이므로 $1 - m'^{-1} \ge 3/4$이어서 모순입니다. 따라서 $(s_n)$은 수렴하지 않습니다. 그래도 $(s_n)$은 $1$을 상계로 갖고, 실제로 $\int_1^\infty f$는 수렴합니다.
:::

## 확인 질문

:::check[0 부터 무한대까지 0 이상인 f 의 0 부터 n 까지의 적분이 모든 자연수 n 에서 5 이하이면, f 의 이상적분은 수렴하는가?]
수렴하고 값은 $5$ 이하입니다. $J = [0, \infty)$이고 $x_n = n$으로 두면 모든 항이 $J$에 속하고, [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)에 의해 $(x_n)$은 $\infty$로 발산합니다. 수열 $\bigl(\int_0^n f\bigr)$은 $5$를 상계로 가지므로 위로 유계이고, (3)에 의해 $\int_0^\infty f$는 수렴하며 그 수열은 $\int_0^\infty f$로 수렴합니다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $\int_0^\infty f \le 5$입니다.
:::

:::check[0 보다 크고 1 이하인 실수 위에서 0 이상인 f 의 이상적분이 수렴하지 않으면, x 부터 1 까지의 적분은 x 가 0 으로 갈 때 어떻게 되는가?]
$\infty$로 발산합니다. (5)의 (i)에 의해 $G(x) = \int_x^1 f$는 단조감소이고, $G((0, 1])$이 위로 유계이면 이상적분이 수렴하므로 위로 유계가 아니며, 그때 $f$의 이상적분은 $\infty$로 발산합니다. 이상적분의 정의와 [[improper-integral|이상적분]]의 (6)의 (iii)에 의해 이것은 $G$가 $0^+$에서 $\infty$로 발산한다는 것, 곧 모든 실수 $M$에 대하여 $0$의 오른쪽 가까이의 $x$에서 $M < \int_x^1 f$라는 것입니다. 부호가 바뀌는 함수와 달리 이리저리 흔들리며 수렴하지 않는 일은 없습니다.
:::
