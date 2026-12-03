---
title: 기댓값
title_en: Expected Value
aliases: [기대값, 평균, 기댓값이 있다, expected value, expectation, mean]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 이산 확률공간 위의 0 이상인 확률변수 X 의 기댓값 𝔼(X) 를 결과마다 X(ω)m(ω) 를 모두 더한 [0, ∞] 의 원소로 정의하고, 실숫값 확률변수는 |X| 의 기댓값이 유한할 때 기댓값이 있다고 하여 그 합을 실수로 정한다. 기댓값이 0 인 경우, 양의 부분과 음의 부분, 결과를 늘어놓은 급수와 유한 표본공간, 상수와 지시확률변수의 기댓값, 확률 1 로 같은 확률변수를 다룬다.
requires: [set, subset, function, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, absolute-value, positive-and-negative-parts, power-of-a-real-number, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, harmonic-series-diverges, geometric-series, indicator-function, discrete-probability-space, properties-of-probability, discrete-probability-space-examples, discrete-probability-space-is-a-measure-space, random-variable-and-its-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.1절 Simulation of Discrete Probabilities (p.1); 6.1절 Expected Value of Discrete Random Variables, Definition 6.1 (p.226), Example 6.2 (p.226–227), Example 6.3 (p.227); 6.1절 연습문제 20, 35 (p.249, p.255)
    checked: original
    note: "출처의 Definition 6.1(p.226)은 표본공간이 Ω 이고 분포 함수가 m(x) 인 수치 확률변수 X 의 기댓값을 E(X) = Σ_{x∈Ω} x m(x) 로, 'provided this sum converges absolutely' 로 정하고, 절대수렴하지 않으면 'X does not have an expected value' 라고 적는다. 출처의 Ω 는 X 의 값의 집합이고, 출처는 1.1절(p.1)에서 확률변수를 'simply an expression whose value is the outcome of a particular experiment' 라고 한다. 이 항목은 확률변수를 이산 확률공간 위의 함수로 두고 기댓값을 표본공간 Ω 위의 합 Σ_{ω∈Ω} X(ω)m(ω) 로 정의한다. 출처의 정의(값의 집합 위의 합)는 다음 항목 expectation-from-distribution 이 정리로 보인다. 기호는 사건의 글자 E 와 겹치지 않도록 𝔼(X) 로 쓴다. 출처는 E(X) 를 평균(mean)이라고도 부르고 µ 로 줄여 쓴다고 적는다. 출처 Example 6.3(p.227)은 상트페테르부르크 역설의 지불액 Y 에 대하여 Σ 2ⁿ·(1/2ⁿ) 이 발산하므로 'Y has no expectation' 이라 적는다. 이 항목은 0 이상인 확률변수에 대해서는 기댓값이 없을 때에도 𝔼(Y) = ∞ 라고 쓰므로, 그 Y 의 기댓값은 이 항목의 말로는 '기댓값이 없고 𝔼(Y) = ∞' 이다. 연습문제 20 (a)(p.249)도 같은 놀이의 기댓값이 'does not exist (i.e., is given by a divergent sum)' 임을 보이라고 한다. 예시 '기댓값이 무한인 0 이상의 확률변수'는 0 이상인 확률변수의 합이 발산하는 예라는 점에서 Example 6.3 과 같은 결론이다. 반례 '양의 부분과 음의 부분의 기댓값이 모두 무한인 확률변수'에서 결과를 0, 1, 2, … 의 차례로 늘어놓은 급수 1 − 1/2 + 1/3 − ⋯ 은 연습문제 35(p.255)의 교대 조화급수와 같은 급수이고, 그 연습문제는 이 급수를 기댓값으로 삼으면 기댓값이 결과를 늘어놓는 차례에 기대게 된다는 것을 보이라고 한다. 확인 질문 '$\\Omega = \\mathbb{N}$이고 $m(n) = 2^{-n}$일 때 $X(n) = (-1)^n$인 확률변수의 기댓값이 있는가? 있다면 얼마인가?'의 확률 질량 함수는 출처 Example 6.2(p.226–227)의 m(i) = 1/2^i 와 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Thm 6.4 의 가정 원문 대조, 0·∞ = 0 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건, 확률 $P$, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 함수가 정하는 사건 $\{X \in B\}$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $[0, \infty]$와 그 순서, 덧셈, 곱셈은 [[extended-nonnegative-reals]]의 것이고, 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 절대합가능, 그 합, 실숫값 함수 $f$의 $|f|$, $f^+$, $f^-$는 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. 확률변수 $X$와 실수 $c$에 대하여 $\{X > c\} = \{\omega \in \Omega : X(\omega) > c\}$, $\{X \ge c\} = \{\omega \in \Omega : X(\omega) \ge c\}$로 쓰고 그 확률을 $P(X > c)$, $P(X \ge c)$로 쓴다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**$0$ 이상인 확률변수의 기댓값.** 모든 $\omega \in \Omega$에서 $X(\omega) \ge 0$인 확률변수 $X$를 **$0$ 이상인 확률변수**라 한다. 이때 $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수 $\Omega \to [0, \infty)$의 합
$$
\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega)
$$
를 $X$의 **기댓값**(expected value)이라 한다. 이것은 $[0, \infty]$의 원소로 늘 정해지고 $\infty$일 수 있다.

**기댓값이 있다.** $X$를 확률변수라 하자. $\omega$에서의 값이 $|X(\omega)|$, $\max\{X(\omega), 0\}$, $\max\{-X(\omega), 0\}$인 확률변수를 $|X|$, $X^+$, $X^-$로 쓴다. 이것들은 $0$ 이상인 확률변수이다. $X$의 **기댓값이 있다**는 것은 정확히 $\mathbb{E}(|X|) < \infty$일 때이다. 이때 모든 $\omega$에서 $|X(\omega)\,m(\omega)| = |X(\omega)|\,m(\omega)$이므로 $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수는 $\Omega$ 위에서 절대합가능하고, 그 합인 실수
$$
\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega)
$$
를 $X$의 **기댓값**이라 한다. 기댓값을 **평균**(mean)이라고도 한다. $0$ 이상이 아닌 확률변수의 기댓값이 없으면 $\mathbb{E}(X)$라는 기호를 쓰지 않는다. $0$ 이상인 확률변수에 대해서는 기댓값이 없을 때에도 첫 정의의 $\mathbb{E}(X) = \infty$를 쓴다. 아래 (1)의 (i)에 의해 두 정의가 함께 적용되는 곳에서 $\mathbb{E}(X)$는 같은 수이다. 여러 이산 확률공간을 함께 다룰 때는 $\mathbb{E}$에 첨자를 붙여 구별한다.

다음이 성립한다. 아래에서 $X$, $Y$는 $(\Omega, m)$ 위의 확률변수이다.

1. ($0$ 이상인 확률변수) $X$가 $0$ 이상인 확률변수라 하자.
   - (i) $X$의 기댓값이 있는 것은 정확히 첫 정의의 $\mathbb{E}(X)$가 $\infty$가 아닐 때이고, 이때 두 정의의 $\mathbb{E}(X)$는 같은 실수이다.
   - (ii) $\mathbb{E}(X) = 0$인 것은 정확히 $P(X > 0) = 0$일 때이고, 또 정확히 $m(\omega) > 0$인 모든 $\omega \in \Omega$에서 $X(\omega) = 0$일 때이다.
2. (양의 부분과 음의 부분) $\mathbb{E}(|X|) = \mathbb{E}(X^+) + \mathbb{E}(X^-)$이다. $X$의 기댓값이 있는 것은 정확히 $\mathbb{E}(X^+) < \infty$이고 $\mathbb{E}(X^-) < \infty$일 때이고, 이때 $X^+$와 $X^-$의 기댓값이 있으며
   $$
   \mathbb{E}(X) = \mathbb{E}(X^+) - \mathbb{E}(X^-)
   $$
   이다.
3. (결과를 늘어놓은 급수와 유한 표본공간)
   - (i) $e : \mathbb{N} \to \Omega$가 전단사이고 $X$가 $0$ 이상이면, $\mathbb{E}(X)$는 $n$번째 항이 $X(e(n))\,m(e(n))$인 $[0, \infty]$의 원소열의 합 $\sum_{n=1}^{\infty} X(e(n))\,m(e(n))$이다.
   - (ii) $e : \mathbb{N} \to \Omega$가 전단사이면, $X$의 기댓값이 있는 것은 정확히 $n$번째 항이 $X(e(n))\,m(e(n))$인 수열의 급수가 절대수렴할 때이고, 이때 $\mathbb{E}(X)$는 그 급수의 합이다.
   - (iii) $\Omega$가 유한집합이면 모든 확률변수의 기댓값이 있고, $\mathbb{E}(X)$는 [[sum-over-a-finite-set|유한집합 위의 합]] $\sum_{\omega \in \Omega} X(\omega)\,m(\omega)$이다.
4. (상수와 지시확률변수) $c$가 실수이고 모든 $\omega \in \Omega$에서 $X(\omega) = c$이면 $X$의 기댓값이 있고 $\mathbb{E}(X) = c$이다. $E$가 사건이면 지시확률변수 $\chi_E$의 기댓값이 있고 $\mathbb{E}(\chi_E) = P(E)$이다.
5. (확률 $1$로 같은 확률변수) $\{X = Y\} = \{\omega \in \Omega : X(\omega) = Y(\omega)\}$로 쓰고 그 확률을 $P(X = Y)$로 쓴다. $P(X = Y) = 1$인 것은 정확히 $m(\omega) > 0$인 모든 $\omega \in \Omega$에서 $X(\omega) = Y(\omega)$일 때이다. 이때 $X$와 $Y$가 $0$ 이상이면 $\mathbb{E}(X) = \mathbb{E}(Y)$이고, $X$의 기댓값이 있는 것은 정확히 $Y$의 기댓값이 있을 때이며 그때 $\mathbb{E}(X) = \mathbb{E}(Y)$이다.
:::

:::english
Discrete probability spaces, events, the probability $P$, and probability mass functions are as in the entry on discrete probability spaces; random variables, the events $\{X \in B\}$ determined by a function, and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions. $[0, \infty]$ with its order, addition, and multiplication is as in the entry on extended nonnegative reals, and sums of nonnegative terms over a set are as in the entry of that name. Absolute summability, its sum, and $|f|$, $f^+$, $f^-$ for a real-valued function $f$ are as in the entry on absolutely summable functions. For a random variable $X$ and a real $c$ we write $\{X > c\} = \{\omega \in \Omega : X(\omega) > c\}$, $\{X \ge c\} = \{\omega \in \Omega : X(\omega) \ge c\}$, and $P(X > c)$, $P(X \ge c)$ for their probabilities. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

**Expected value of a nonnegative random variable.** A random variable $X$ with $X(\omega) \ge 0$ for all $\omega \in \Omega$ is called a **nonnegative random variable**. The sum of the function $\Omega \to [0, \infty)$ with value $X(\omega)\,m(\omega)$ at $\omega$,
$$
\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega),
$$
is called the **expected value** of $X$. It is always defined as an element of $[0, \infty]$ and may be $\infty$.

**Having an expected value.** Let $X$ be a random variable. Write $|X|$, $X^+$, $X^-$ for the random variables with values $|X(\omega)|$, $\max\{X(\omega), 0\}$, $\max\{-X(\omega), 0\}$ at $\omega$; these are nonnegative random variables. $X$ **has an expected value** exactly when $\mathbb{E}(|X|) < \infty$. In that case, since $|X(\omega)\,m(\omega)| = |X(\omega)|\,m(\omega)$ for all $\omega$, the function with value $X(\omega)\,m(\omega)$ at $\omega$ is absolutely summable on $\Omega$, and its sum, the real number
$$
\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega),
$$
is called the **expected value** of $X$. The expected value is also called the **mean**. For a random variable that is not nonnegative and has no expected value, the symbol $\mathbb{E}(X)$ is not used. For a nonnegative random variable, $\mathbb{E}(X) = \infty$ from the first definition is used even when it has no expected value. By (1)(i) below, $\mathbb{E}(X)$ is the same number wherever both definitions apply. When several discrete probability spaces are considered together, $\mathbb{E}$ carries a subscript to distinguish them.

The following hold. Below, $X$, $Y$ are random variables on $(\Omega, m)$.

1. (Nonnegative random variables) Let $X$ be a nonnegative random variable.
   - (i) $X$ has an expected value exactly when $\mathbb{E}(X)$ of the first definition is not $\infty$, and then the two definitions give the same real number $\mathbb{E}(X)$.
   - (ii) $\mathbb{E}(X) = 0$ exactly when $P(X > 0) = 0$, and also exactly when $X(\omega) = 0$ for every $\omega \in \Omega$ with $m(\omega) > 0$.
2. (Positive and negative parts) $\mathbb{E}(|X|) = \mathbb{E}(X^+) + \mathbb{E}(X^-)$. $X$ has an expected value exactly when $\mathbb{E}(X^+) < \infty$ and $\mathbb{E}(X^-) < \infty$, and then $X^+$ and $X^-$ have expected values and
   $$
   \mathbb{E}(X) = \mathbb{E}(X^+) - \mathbb{E}(X^-).
   $$
3. (Series of the listed outcomes and finite sample spaces)
   - (i) If $e : \mathbb{N} \to \Omega$ is a bijection and $X$ is nonnegative, then $\mathbb{E}(X)$ is the sum $\sum_{n=1}^{\infty} X(e(n))\,m(e(n))$ of the sequence in $[0, \infty]$ with $n$-th term $X(e(n))\,m(e(n))$.
   - (ii) If $e : \mathbb{N} \to \Omega$ is a bijection, then $X$ has an expected value exactly when the series of the sequence with $n$-th term $X(e(n))\,m(e(n))$ converges absolutely, and then $\mathbb{E}(X)$ is the sum of that series.
   - (iii) If $\Omega$ is finite, then every random variable has an expected value, and $\mathbb{E}(X)$ is the sum over a finite set $\sum_{\omega \in \Omega} X(\omega)\,m(\omega)$.
4. (Constants and indicator random variables) If $c$ is real and $X(\omega) = c$ for all $\omega \in \Omega$, then $X$ has an expected value and $\mathbb{E}(X) = c$. If $E$ is an event, then the indicator random variable $\chi_E$ has an expected value and $\mathbb{E}(\chi_E) = P(E)$.
5. (Random variables equal with probability $1$) Write $\{X = Y\} = \{\omega \in \Omega : X(\omega) = Y(\omega)\}$ and $P(X = Y)$ for its probability. $P(X = Y) = 1$ exactly when $X(\omega) = Y(\omega)$ for every $\omega \in \Omega$ with $m(\omega) > 0$. In that case, if $X$ and $Y$ are nonnegative then $\mathbb{E}(X) = \mathbb{E}(Y)$; and $X$ has an expected value exactly when $Y$ does, in which case $\mathbb{E}(X) = \mathbb{E}(Y)$.
:::

## 직관

기댓값은 확률을 무게로 한 평균입니다. 한 반의 학생 가운데 한 명을 무작위로 뽑아 그 학생의 점수를 확률변수 $X$로 보면, 결과 $\omega$는 학생이고 $m(\omega)$는 그 학생이 뽑힐 확률입니다. $X(\omega)\,m(\omega)$를 모두 더한 $\mathbb{E}(X)$는 반 전체의 평균 점수이고, 학생마다 뽑힐 확률이 다르면 그 확률을 무게로 한 평균입니다. 결과마다의 무게 $m(\omega)$가 정의의 확률 질량 함수에, 점수가 확률변수의 값에 해당합니다.

결과가 끝없이 많으면 평균은 무한 합이 됩니다. 이 강의의 합은 결과를 늘어놓는 차례를 쓰지 않으므로, 항이 모두 $0$ 이상이면 합이 늘 정해지지만 $\infty$일 수 있습니다. 항의 부호가 섞이면 양의 항의 합과 음의 항의 합이 둘 다 $\infty$일 때 그 차가 정해지지 않습니다. 그래서 부호가 섞인 확률변수는 $|X|$의 기댓값이 유한할 때만 기댓값이 있다고 합니다((2)). 결과가 무한히 많아 자연수로 번호를 붙여 한 줄로 늘어놓을 수 있을 때, 그 급수로 말하면 이것은 급수의 절대수렴이고((3)의 (ii)), 절대수렴하는 급수는 늘어놓는 차례를 바꾸어도 합이 같으므로 기댓값이 차례에 기대지 않습니다.

확률이 $0$인 결과는 합에 아무것도 보태지 않습니다. 그래서 확률변수의 값을 그런 결과에서만 바꾸어도 기댓값은 그대로이고((5)), $0$ 이상인 확률변수의 기댓값이 $0$인 것은 확률이 양수인 모든 결과에서 그 값이 $0$일 때입니다((1)의 (ii)).

## 성질의 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (5)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (1)"처럼, [[extended-nonnegative-reals]]의 번호를 "확장된 실수의 (3)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이고 절댓값은 [[absolute-value]]의 것이다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 모든 $\omega$에서 $m(\omega)$는 $0$ 이상인 실수이므로, $X$가 $0$ 이상이면 $X(\omega)\,m(\omega)$는 $0$ 이상인 실수이고 이 곱은 $[0, \infty]$의 곱과 같다(확장된 실수의 덧셈과 곱셈의 정의). 정의에 든 $|X(\omega)\,m(\omega)| = |X(\omega)|\,m(\omega)$는 $|ab| = |a|\,|b|$와 $|m(\omega)| = m(\omega)$(절댓값의 정의, $m(\omega) \ge 0$)에서 나온다.

**1의 증명.** (i) $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수를 $h$라 하면 $h$의 값은 $0$ 이상인 실수이고, $|X| = X$이므로 $\mathbb{E}(|X|)$는 첫 정의의 $\mathbb{E}(X)$이다. 따라서 $X$의 기댓값이 있는 것은 정확히 첫 정의의 $\mathbb{E}(X)$가 $\infty$가 아닐 때이다. 그때 절대합의 (1)의 (ii)에 의해 $h$의 절대합가능한 합과 $0$ 이상인 항의 합은 같은 실수이다.

(ii) 합의 (5)에 의해 $\mathbb{E}(X) = 0$인 것은 정확히 모든 $\omega$에서 $X(\omega)\,m(\omega) = 0$일 때, 곧 모든 $\omega$에서 $X(\omega) = 0$이거나 $m(\omega) = 0$일 때이다. $X(\omega) \ge 0$이므로 $X(\omega) \ne 0$인 것은 정확히 $X(\omega) > 0$일 때이다. 따라서 이 조건은 "$X(\omega) > 0$인 모든 $\omega$에서 $m(\omega) = 0$"과 같고, 이것은 대우로 "$m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) = 0$"과 같다. 이산 확률공간의 (2)에 의해 앞의 조건은 $P(X > 0) = 0$과 같다.

**2의 증명.** [[positive-and-negative-parts|양의 부분과 음의 부분]]의 (1)에 의해 모든 $\omega$에서 $|X(\omega)| = X^+(\omega) + X^-(\omega)$이고 $X^+(\omega)$, $X^-(\omega)$는 $0$ 이상이다. 따라서 $|X|(\omega)\,m(\omega) = X^+(\omega)\,m(\omega) + X^-(\omega)\,m(\omega)$이고, 합의 (4)에 의해 $\mathbb{E}(|X|) = \mathbb{E}(X^+) + \mathbb{E}(X^-)$이다. 확장된 실수의 (3)의 (iii)에 의해 이 합이 $\infty$가 아닌 것은 정확히 두 항이 모두 $\infty$가 아닐 때이다. 그때 (1)의 (i)에 의해 $X^+$, $X^-$의 기댓값이 있다.

$h(\omega) = X(\omega)\,m(\omega)$로 두고 $h^+(\omega) = X^+(\omega)\,m(\omega)$임을 보이자. $X(\omega) \ge 0$이면 $h(\omega) \ge 0$이므로 양의 부분과 음의 부분의 (1)에 의해 $h^+(\omega) = h(\omega) = X(\omega)\,m(\omega)$이고 $X^+(\omega) = X(\omega)$이다. $X(\omega) < 0$이면 $h(\omega) \le 0$이므로 같은 (1)의 두 경우($h(\omega) < 0$, $h(\omega) = 0$)에 의해 $h^+(\omega) = 0$이고, $X^+(\omega) = 0$이다. 같은 방법으로 $h^-(\omega) = X^-(\omega)\,m(\omega)$이다. $X$의 기댓값이 있으면 절대합의 정의와 (1)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &= \sum_{\omega \in \Omega} h^+(\omega) - \sum_{\omega \in \Omega} h^-(\omega) \\
&= \mathbb{E}(X^+) - \mathbb{E}(X^-)
\end{aligned}
$$
이다.

**3의 증명.** (i) 합의 (10)의 (iv)를 $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수에 쓴 것이다. (ii) 절대합의 (9)의 (ii)를 $h(\omega) = X(\omega)\,m(\omega)$에 쓰면, $h$가 절대합가능한 것, 곧 $X$의 기댓값이 있는 것은 정확히 $n$번째 항이 $h(e(n))$인 수열의 급수가 절대수렴할 때이고 그때 $\sum_{\omega \in \Omega} h(\omega)$는 그 급수의 합이다. (iii) 절대합의 (1)의 (i)에 의해 유한집합 위의 실숫값 함수 $h$는 절대합가능하고 그 합은 유한집합 위의 합과 같다.

**4의 증명.** 상수 $c$인 $X$에서 $|X(\omega)|\,m(\omega) = |c|\,m(\omega)$이므로 합의 (4)에 의해 $\mathbb{E}(|X|) = |c| \sum_{\omega \in \Omega} m(\omega) = |c| < \infty$이다. $m$은 값이 $0$ 이상이고 합이 $1$이므로 절대합의 (1)의 (ii)에 의해 절대합가능하고 그 합은 $1$이다. 절대합의 (3)의 "특히"에 의해 $\mathbb{E}(X) = \sum_{\omega \in \Omega} c\,m(\omega) = c \cdot 1 = c$이다.

$\chi_E$는 [[indicator-function|지시함수]]의 (1)에 의해 값이 $0$ 또는 $1$이므로 $0$ 이상이고, $\omega \in E$이면 $\chi_E(\omega)\,m(\omega) = m(\omega)$, $\omega \notin E$이면 $0$이다. 합의 (3)의 등호 부분에 의해
$$
\begin{aligned}
\mathbb{E}(\chi_E) &= \sum_{\omega \in E} \chi_E(\omega)\,m(\omega) \\
&= \sum_{\omega \in E} m(\omega) = P(E)
\end{aligned}
$$
이고, 이산 확률공간의 (1)에 의해 이것은 $1$ 이하의 실수이다. (1)의 (i)에 의해 $\chi_E$의 기댓값이 있다.

**5의 증명.** [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 $P(X = Y) = 1$인 것은 정확히 $\Omega - \{X = Y\}$의 모든 $\omega$, 곧 $X(\omega) \ne Y(\omega)$인 모든 $\omega$에서 $m(\omega) = 0$일 때이고, 이것은 대우로 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) = Y(\omega)$일 때와 같다. 이때 모든 $\omega$에서 $X(\omega)\,m(\omega) = Y(\omega)\,m(\omega)$이고 $|X(\omega)|\,m(\omega) = |Y(\omega)|\,m(\omega)$이다($m(\omega) = 0$이면 양쪽이 $0$이고, 아니면 $X(\omega) = Y(\omega)$이다). 따라서 $X$, $Y$가 $0$ 이상이면 두 합이 같고, $\mathbb{E}(|X|) = \mathbb{E}(|Y|)$이므로 기댓값이 있는 것이 함께 성립하며, 그때 두 절대합가능한 함수가 같으므로 기댓값도 같다.
:::

## 예시와 반례

:::example[세 결과 위의 기댓값]
$\Omega = \{1, 2, 3\}$, $m(1) = 1/2$, $m(2) = 1/3$, $m(3) = 1/6$인 이산 확률공간에서 $X(1) = -2$, $X(2) = 1$, $X(3) = 4$인 확률변수를 생각합시다. $\Omega$가 유한하므로 (3)의 (iii)에 의해 기댓값이 있고
$$
\begin{aligned}
\mathbb{E}(X) &= (-2) \cdot \tfrac{1}{2} + 1 \cdot \tfrac{1}{3} + 4 \cdot \tfrac{1}{6} \\
&= -1 + \tfrac{1}{3} + \tfrac{2}{3} = 0
\end{aligned}
$$
입니다. (2)로 확인하면 $\mathbb{E}(X^+) = \tfrac{1}{3} + \tfrac{2}{3} = 1$, $\mathbb{E}(X^-) = 2 \cdot \tfrac{1}{2} = 1$이고 그 차가 $0$입니다. $\mathbb{E}(|X|) = 2$입니다.
:::

:::example[기댓값이 무한인 0 이상의 확률변수]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (3)의 이산 확률공간 $(\mathbb{Z}_{\ge 0}, m)$, $m(n) = 1/((n+1)(n+2))$에서 $X(n) = n + 1$인 $0$ 이상인 확률변수를 생각합시다. $X(n)\,m(n) = 1/(n + 2)$입니다. 자연수 $k$에 $k - 1$을 대응시키는 함수 $\mathbb{N} \to \mathbb{Z}_{\ge 0}$는 전단사이므로 합의 (7)에 의해 $\mathbb{E}(X) = \sum_{k \in \mathbb{N}} 1/(k + 1)$입니다. 모든 자연수 $k$에서 $1/(k+1) \ge 1/(2k)$이고, [[harmonic-series-diverges|조화급수]]의 (2)에 의해 조화급수가 발산하므로 합의 (10)의 (ii)에 의해 $\sum_{k \in \mathbb{N}} 1/k = \infty$입니다. 합의 (3)과 (4)에 의해
$$
\mathbb{E}(X) \ge \tfrac{1}{2} \sum_{k \in \mathbb{N}} \tfrac{1}{k} = \infty
$$
이므로 $\mathbb{E}(X) = \infty$이고, $X$의 기댓값은 없습니다. 그래도 $X$의 값은 모두 실수입니다.
:::

:::counterexample[양의 부분과 음의 부분의 기댓값이 모두 무한인 확률변수]
같은 $(\mathbb{Z}_{\ge 0}, m)$에서 $Y(n) = (-1)^n (n + 2)$로 두면 $Y(n)\,m(n) = (-1)^n/(n + 1)$입니다. 짝수 $n = 2k - 2$($k \in \mathbb{N}$)에서 $Y^+(n)\,m(n) = 1/(2k - 1) \ge 1/(2k)$이고, 홀수 $n = 2k - 1$에서 $Y^-(n)\,m(n) = 1/(2k)$입니다. 짝수인 $0$ 이상의 정수 전체와 홀수인 자연수 전체를 각각 $k$에 $2k - 2$, $2k - 1$을 대응시키는 함수로 $\mathbb{N}$과 전단사로 잇고 합의 (3), (4), (7)을 쓰면, 위의 예시와 같이 $\mathbb{E}(Y^+) \ge \tfrac{1}{2} \sum_{k \in \mathbb{N}} \tfrac{1}{k} = \infty$, $\mathbb{E}(Y^-) = \tfrac{1}{2} \sum_{k \in \mathbb{N}} \tfrac{1}{k} = \infty$입니다. (2)에 의해 $Y$의 기댓값은 없습니다. (3)의 (ii)로 말하면, 결과를 어떤 차례로 늘어놓아도 $Y(e(n))\,m(e(n))$의 급수는 절대수렴하지 않습니다.
:::

:::remark[측도의 적분과의 관계]
$\Omega \subseteq \mathbb{N}$이면 [[discrete-probability-space-is-a-measure-space|이산 확률공간과 측도공간]]의 (3)에 의해, $0$ 이상인 확률변수 $X$를 $[0, \infty]$에 값을 갖는 함수로 보아 $\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega) = \int X\,d\mu_x$입니다. 여기서 $\mu_x$는 그 항목의 (2)의 가중 셈측도입니다. 곧 이 경우 기댓값은 르베그 적분과 측도론 강의의 적분과 같은 수입니다.
:::

## 확인 질문

:::check[$\Omega = \mathbb{N}$이고 $m(n) = 2^{-n}$일 때 $X(n) = (-1)^n$인 확률변수의 기댓값이 있는가? 있다면 얼마인가?]
있습니다. $|X(n)|\,m(n) = 2^{-n}$이므로 [[geometric-series|등비급수]]의 (2)와 합의 (10)의 (ii)에 의해 $\mathbb{E}(|X|) = \sum_{n \in \mathbb{N}} 2^{-n} = 1 < \infty$입니다. 항등함수 $\mathbb{N} \to \mathbb{N}$을 $e$로 두면 (3)의 (ii)에 의해 $\mathbb{E}(X)$는 첫째 항이 $-1/2$이고 공비가 $-1/2$인 등비급수의 합 $\dfrac{-1/2}{1 + 1/2} = -\dfrac{1}{3}$입니다.
:::

:::check[$\Omega = \{1, 2\}$, $m(1) = 1$, $m(2) = 0$인 이산 확률공간에서 $X(1) = 0$, $X(2) = 5$인 확률변수의 기댓값은 무엇인가?]
$0$입니다. $X$는 $0$ 이상이고 $m(\omega) > 0$인 결과는 $1$뿐이며 $X(1) = 0$이므로 (1)의 (ii)에 의해 $\mathbb{E}(X) = 0$입니다. 직접 계산해도 $0 \cdot 1 + 5 \cdot 0 = 0$입니다. $X$는 상수 $0$인 확률변수와 확률 $1$로 같습니다((5)).
:::
