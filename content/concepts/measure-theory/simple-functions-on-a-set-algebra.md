---
title: 집합대수 위의 단순함수와 적분
title_en: Simple Functions on an Algebra of Sets and Their Integral
aliases: [집합대수 위의 단순함수, 𝒜-단순함수, 집합대수 위의 단순함수의 적분, 단순함수의 코시–슈바르츠 부등식, 단순함수의 마르코프 부등식, simple function on an algebra of sets, integral of a simple function]
kind: theorem
field: measure-theory
msc: ["28A25", "28A20", "26D15"]
level: undergrad
summary: "집합대수 확률공간에서 값이 유한 개이고 값마다 그 값을 갖는 점의 집합이 집합대수에 드는 함수를 단순함수라 하고, 그 적분의 선형성과 단조성, 코시–슈바르츠 부등식과 세 크기의 비교, 마르코프 부등식, 0 이상인 단순함수의 급수를 항별로 적분할 수 있다는 것을 증명한다."
requires: [set-algebra-probability, measurable-function, indicator-function, sum-over-a-finite-set, series-in-extended-nonnegative-reals, maximum-of-finite-set, square-root-exists, sigma-algebra, simple-function-approximation, integral-of-nonnegative-simple-function, real-number-arithmetic, order-properties-of-reals, absolute-value, subset-of-finite-set, mathematical-induction, extended-nonnegative-reals, limit-of-sum-and-product, limits-preserve-inequalities, tail-of-a-sequence, algebra-of-intervals-in-unit-interval, geometric-series]
proof: full
sources:
  - ref: neri-finitely-additive-ergodic
    loc: 2.1절, Definition 2.1 과 그 뒤의 설명 (p.5)
    checked: original
    note: "출처 Definition 2.1 은 집합대수의 원소로 된 유한 분할의 조각마다 값이 일정한 실숫값 함수를 simple 이라 하고, 적분을 값과 확률의 곱의 합으로 정한다. 이 항목은 값이 유한 개이고 값마다 그 값을 갖는 점의 집합이 집합대수에 든다는 것으로 정의하며, 두 정의가 같다는 것이 (1)의 (i)이다. 출처는 적분이 분할에 무관하다는 것을 'straightforward to verify' 라고만 적고, 일차결합과 절댓값이 단순함수라는 것은 다른 책을 인용한다. 이 항목은 이것들을 증명한다. 출처의 확률은 유한 가법적인 것까지 다루고, 이 항목의 (5)는 가산 가법성을 쓴다."
  - ref: sandoval-romero-measure-and-integration
    loc: "3.1절 Proposition 3.15, 3.16 (p.64–65); 5.1절 Definition 5.1, Proposition 5.2 (p.122), Proposition 5.4 (p.125); 6.4절 Exercise 6.13 (p.186); 7.2절 Theorem 7.6 (p.200), Theorem 7.7 (p.202), Theorem 7.13 의 증명 안의 식 (7.10), (7.11) (p.206)"
    checked: original
    note: "출처는 모두 측도공간의 것이다. 적분의 정의와 (2)의 (i)(ii)는 출처의 Definition 5.1, Proposition 5.2, 5.4 와 같은 꼴이고, 이 항목은 음의 값도 갖는 단순함수를 바로 다룬다. (3)의 코시–슈바르츠 부등식은 Theorem 7.6 의 (a)에서 p = q = 2 인 경우, 삼각부등식은 Theorem 7.7 에서 p 가 1, 2, ∞ 인 경우, 세 크기의 비교는 전체의 측도가 1 일 때의 식 (7.10), (7.11)에 해당한다. (4)는 Exercise 6.13 에서 φ 가 t 와 t² 인 경우이다."
  - ref: blackstone-mikusinski-daniell-integral
    loc: 2절 Daniell Spaces, Definition 2.2 (p.1–2)
    checked: original
    note: "출처의 조건 II 는 함수열이 감소하고 모든 점에서 0 으로 가면 적분이 0 으로 간다는 것이다. 이 항목의 (5)의 (iii)은 집합대수 위의 단순함수가 그 조건을 만족한다는 것을 담고 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수와 확률, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이다. $X$ 위의 실숫값 함수와 그 연산 $f + g$, $f - g$, $fg$, $cf$, $|f|$, $\max\{f, g\}$, $\min\{f, g\}$, 상수함수, 집합 $\{f = c\}$, $\{f > c\}$, $\{f \le g\}$ 등은 [[measurable-function|가측함수]]의 것이고, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 유한집합 위의 합 $\sum_{c \in C}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, $[0, \infty]$의 원소열의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이고 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이다. 그러면 $X \ne \emptyset$이다.

**𝒜-단순함수.** $X$ 위의 실숫값 함수 $f$가 **$\mathcal{A}$-단순함수**(simple function)인 것은 정확히, 값의 집합 $f(X) = \{f(x) : x \in X\}$가 유한집합이고 모든 실수 $c$에서 $\{f = c\} \in \mathcal{A}$일 때이다. $\mathcal{A}$가 분명하면 **단순함수**라 한다.

**적분.** 단순함수 $f$의 $\mu$에 대한 **적분**(integral)을
$$
\int f\,d\mu = \sum_{c \in f(X)} c\,\mu(\{f = c\})
$$
로 정한다. 이것은 실수이다.

**크기와 짝.** $f$, $g$가 단순함수이면 아래 (1)에 의해 $|f|$, $fg$, $ff$는 단순함수이다. 다음과 같이 정한다.
$$
\begin{gathered}
\langle f, g \rangle = \int fg\,d\mu, \\
\lVert f \rVert_1 = \int |f|\,d\mu, \\
\lVert f \rVert_2 = \sqrt{\textstyle\int ff\,d\mu}, \\
\lVert f \rVert_\infty = \max\{|f(x)| : x \in X\}
\end{gathered}
$$
이 기호들은 이 강의에서 언제나 확률 $\mu$에 대한 것이다. $\lVert f \rVert_1$이나 $\lVert f \rVert_2$가 $0$이어도 $f$가 값이 $0$인 상수함수가 아닐 수 있다((3)의 (v)).

다음이 성립한다. 아래에서 $f$, $g$는 단순함수이고 $c$, $\alpha$, $\beta$는 실수이다.

1. (단순함수의 판정과 연산)
   - (i) (분할 위에서 상수인 함수) $J$가 유한집합이고 함수 $\xi : X \to J$가 모든 $j \in J$에서 $\xi^{-1}(\{j\}) \in \mathcal{A}$를 만족하며, $J$의 원소 $j$마다 실수 $v_j$가 정해져 있다고 하자($\xi^{-1}(\{j\})$가 비어 있거나 $v_j$가 서로 같아도 된다). $h(x) = v_{\xi(x)}$로 정한 함수 $h$는 단순함수이고
     $$
     \int h\,d\mu = \sum_{j \in J} v_j\,\mu(\xi^{-1}(\{j\}))
     $$
     이다.
   - (ii) (두 함수로 만든 함수) 함수 $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$에 대하여, $x$에서의 값이 $\varphi(f(x), g(x))$인 함수는 단순함수이다. 특히 $f + g$, $f - g$, $fg$, $cf$, $|f|$, $\max\{f, g\}$, $\min\{f, g\}$는 단순함수이다.
   - (iii) $X$의 부분집합 $A$에 대하여, $\chi_A$가 단순함수인 것은 정확히 $A \in \mathcal{A}$일 때이고, 이때 $\int \chi_A\,d\mu = \mu(A)$이다. 값이 $c$인 상수함수는 단순함수이고 그 적분은 $c$이다.
   - (iv) $R$이 $\mathbb{R} \times \mathbb{R}$의 부분집합이면 $\{x \in X : (f(x), g(x)) \in R\} \in \mathcal{A}$이다. 특히 $\{f > c\}$, $\{f \ge c\}$, $\{f \ne c\}$, $\{f < g\}$, $\{f \le g\}$, $\{f = g\}$는 $\mathcal{A}$의 원소이다.
   - (v) $N$이 자연수이고 $f_1, \dots, f_N$이 단순함수, $\alpha_1, \dots, \alpha_N$이 실수이면, $x$에서의 값이 $\sum_{n=1}^{N} \alpha_n f_n(x)$인 함수와 $\max\{f_1(x), \dots, f_N(x)\}$인 함수는 단순함수이다.
2. (적분의 계산)
   - (i) (선형) $\int (\alpha f + \beta g)\,d\mu = \alpha \int f\,d\mu + \beta \int g\,d\mu$이다. (1)의 (v)의 $f_n$, $\alpha_n$에 대하여 $\int \sum_{n=1}^{N} \alpha_n f_n\,d\mu = \sum_{n=1}^{N} \alpha_n \int f_n\,d\mu$이다.
   - (ii) (단조) 모든 $x \in X$에서 $f(x) \le g(x)$이면 $\int f\,d\mu \le \int g\,d\mu$이다.
   - (iii) $\left| \int f\,d\mu \right| \le \int |f|\,d\mu = \lVert f \rVert_1$이다.
3. (크기와 짝)
   - (i) $\langle f, g \rangle = \langle g, f \rangle$이고 $\langle \alpha f + \beta g, h \rangle = \alpha \langle f, h \rangle + \beta \langle g, h \rangle$이다($h$는 단순함수). $\langle f, f \rangle = \lVert f \rVert_2^2 \ge 0$이다.
   - (ii) (코시–슈바르츠) $|\langle f, g \rangle| \le \lVert f \rVert_2 \lVert g \rVert_2$이다. 또 $|\langle f, g \rangle| \le \lVert f \rVert_\infty \lVert g \rVert_1$이다.
   - (iii) (삼각부등식과 상수배) $p$가 $1$, $2$, $\infty$ 가운데 하나이면 $\lVert f + g \rVert_p \le \lVert f \rVert_p + \lVert g \rVert_p$이고 $\lVert cf \rVert_p = |c|\,\lVert f \rVert_p$이다.
   - (iv) (비교) $\lVert f \rVert_1 \le \lVert f \rVert_2 \le \lVert f \rVert_\infty$이고 $\lVert f \rVert_2^2 \le \lVert f \rVert_\infty \lVert f \rVert_1$이다. $A \in \mathcal{A}$이면 $\lVert f\chi_A \rVert_1 \le \lVert f \rVert_\infty\,\mu(A)$이다.
   - (v) ($0$이 되는 때) $\lVert f \rVert_1 = 0$, $\lVert f \rVert_2 = 0$, $\mu(\{f \ne 0\}) = 0$은 서로 같은 말이다.
4. (마르코프 부등식) 모든 양의 실수 $\varepsilon$에서
   $$
   \begin{aligned}
   \varepsilon\,\mu(\{|f| \ge \varepsilon\}) &\le \lVert f \rVert_1, \\
   \varepsilon^2\,\mu(\{|f| \ge \varepsilon\}) &\le \lVert f \rVert_2^2
   \end{aligned}
   $$
   이다.
5. (급수와 단조 수렴)
   - (i) $F$와 모든 $F_n$($n \in \mathbb{N}$)이 값이 $0$ 이상인 단순함수이고, 모든 $x \in X$에서 $F(x) \le \sum_{n=1}^{\infty} F_n(x)$이면 $\int F\,d\mu \le \sum_{n=1}^{\infty} \int F_n\,d\mu$이다. 두 합은 $[0, \infty]$의 합이다.
   - (ii) $F$와 모든 $F_n$이 값이 $0$ 이상인 단순함수이고, 모든 $x \in X$에서 $F(x) = \sum_{n=1}^{\infty} F_n(x)$이면 $\int F\,d\mu = \sum_{n=1}^{\infty} \int F_n\,d\mu$이다.
   - (iii) $G$와 모든 $G_n$이 단순함수이고, 모든 $x \in X$에서 실수열 $(G_n(x))$가 단조증가하고 $G(x)$로 수렴하면, $\left(\int G_n\,d\mu\right)$는 단조증가하고 $\int G\,d\mu$로 수렴한다. "단조증가"를 모두 "단조감소"로 바꾸어도 성립한다.
6. (σ-대수인 경우) $\mathcal{A}$가 [[sigma-algebra|σ-대수]]이면, $\mathcal{A}$-단순함수는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 뜻의 $\mathcal{A}$-단순함수와 같다. 이때 값이 $0$ 이상인 단순함수 $f$의 $\int f\,d\mu$는 [[integral-of-nonnegative-simple-function|0 이상인 단순함수의 적분]]의 $\int f\,d\mu$와 같은 수이다.
:::

:::english
Algebras of sets, probabilities and set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them. Real-valued functions on $X$ and the operations $f + g$, $f - g$, $fg$, $cf$, $|f|$, $\max\{f, g\}$, $\min\{f, g\}$, constant functions, and sets such as $\{f = c\}$, $\{f > c\}$, $\{f \le g\}$ are as in the entry on measurable functions, and the indicator function $\chi_A$ is as in the entry on indicator functions. Sums $\sum_{c \in C}$ over a finite set are as in the entry on sums over a finite set, and sums of sequences of elements of $[0, \infty]$ are as in the entry on series in the extended nonnegative reals. The maximum $\max$ is as in the entry on the maximum of a finite set, and square roots are as in the entry on the existence of square roots. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space. Then $X \ne \emptyset$.

**𝒜-simple functions.** A real-valued function $f$ on $X$ is an **$\mathcal{A}$-simple function** if and only if its set of values $f(X) = \{f(x) : x \in X\}$ is a finite set and $\{f = c\} \in \mathcal{A}$ for every real number $c$. When $\mathcal{A}$ is clear, it is called a **simple function**.

**Integral.** The **integral** of a simple function $f$ with respect to $\mu$ is defined by
$$
\int f\,d\mu = \sum_{c \in f(X)} c\,\mu(\{f = c\}).
$$
It is a real number.

**Sizes and pairing.** If $f$ and $g$ are simple functions, then $|f|$, $fg$ and $ff$ are simple functions by (1) below. Define
$$
\begin{gathered}
\langle f, g \rangle = \int fg\,d\mu, \\
\lVert f \rVert_1 = \int |f|\,d\mu, \\
\lVert f \rVert_2 = \sqrt{\textstyle\int ff\,d\mu}, \\
\lVert f \rVert_\infty = \max\{|f(x)| : x \in X\}.
\end{gathered}
$$
In this course these symbols always refer to the probability $\mu$. Even if $\lVert f \rVert_1$ or $\lVert f \rVert_2$ is $0$, $f$ need not be the constant function with value $0$ (see (3)(v)).

The following hold. Below, $f$, $g$ are simple functions and $c$, $\alpha$, $\beta$ are real numbers.

1. (Recognizing simple functions, and operations)
   - (i) (Functions constant on the pieces of a partition) Let $J$ be a finite set, let a function $\xi : X \to J$ satisfy $\xi^{-1}(\{j\}) \in \mathcal{A}$ for every $j \in J$, and let a real number $v_j$ be given for each element $j$ of $J$ (some $\xi^{-1}(\{j\})$ may be empty and some $v_j$ may coincide). The function $h$ defined by $h(x) = v_{\xi(x)}$ is a simple function, and
     $$
     \int h\,d\mu = \sum_{j \in J} v_j\,\mu(\xi^{-1}(\{j\})).
     $$
   - (ii) (Functions made from two functions) For any function $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$, the function whose value at $x$ is $\varphi(f(x), g(x))$ is a simple function. In particular $f + g$, $f - g$, $fg$, $cf$, $|f|$, $\max\{f, g\}$ and $\min\{f, g\}$ are simple functions.
   - (iii) For a subset $A$ of $X$, $\chi_A$ is a simple function if and only if $A \in \mathcal{A}$, and in that case $\int \chi_A\,d\mu = \mu(A)$. The constant function with value $c$ is a simple function and its integral is $c$.
   - (iv) If $R$ is a subset of $\mathbb{R} \times \mathbb{R}$, then $\{x \in X : (f(x), g(x)) \in R\} \in \mathcal{A}$. In particular $\{f > c\}$, $\{f \ge c\}$, $\{f \ne c\}$, $\{f < g\}$, $\{f \le g\}$ and $\{f = g\}$ are elements of $\mathcal{A}$.
   - (v) If $N$ is a natural number, $f_1, \dots, f_N$ are simple functions and $\alpha_1, \dots, \alpha_N$ are real numbers, then the function whose value at $x$ is $\sum_{n=1}^{N} \alpha_n f_n(x)$ and the function whose value at $x$ is $\max\{f_1(x), \dots, f_N(x)\}$ are simple functions.
2. (Computing integrals)
   - (i) (Linearity) $\int (\alpha f + \beta g)\,d\mu = \alpha \int f\,d\mu + \beta \int g\,d\mu$. For $f_n$, $\alpha_n$ as in (1)(v), $\int \sum_{n=1}^{N} \alpha_n f_n\,d\mu = \sum_{n=1}^{N} \alpha_n \int f_n\,d\mu$.
   - (ii) (Monotonicity) If $f(x) \le g(x)$ for every $x \in X$, then $\int f\,d\mu \le \int g\,d\mu$.
   - (iii) $\left| \int f\,d\mu \right| \le \int |f|\,d\mu = \lVert f \rVert_1$.
3. (Sizes and pairing)
   - (i) $\langle f, g \rangle = \langle g, f \rangle$ and $\langle \alpha f + \beta g, h \rangle = \alpha \langle f, h \rangle + \beta \langle g, h \rangle$ ($h$ a simple function). $\langle f, f \rangle = \lVert f \rVert_2^2 \ge 0$.
   - (ii) (Cauchy–Schwarz) $|\langle f, g \rangle| \le \lVert f \rVert_2 \lVert g \rVert_2$. Also $|\langle f, g \rangle| \le \lVert f \rVert_\infty \lVert g \rVert_1$.
   - (iii) (Triangle inequality and scalar multiples) If $p$ is one of $1$, $2$, $\infty$, then $\lVert f + g \rVert_p \le \lVert f \rVert_p + \lVert g \rVert_p$ and $\lVert cf \rVert_p = |c|\,\lVert f \rVert_p$.
   - (iv) (Comparison) $\lVert f \rVert_1 \le \lVert f \rVert_2 \le \lVert f \rVert_\infty$ and $\lVert f \rVert_2^2 \le \lVert f \rVert_\infty \lVert f \rVert_1$. If $A \in \mathcal{A}$, then $\lVert f\chi_A \rVert_1 \le \lVert f \rVert_\infty\,\mu(A)$.
   - (v) (When they vanish) $\lVert f \rVert_1 = 0$, $\lVert f \rVert_2 = 0$ and $\mu(\{f \ne 0\}) = 0$ are equivalent.
4. (Markov's inequality) For every positive real number $\varepsilon$,
   $$
   \begin{aligned}
   \varepsilon\,\mu(\{|f| \ge \varepsilon\}) &\le \lVert f \rVert_1, \\
   \varepsilon^2\,\mu(\{|f| \ge \varepsilon\}) &\le \lVert f \rVert_2^2.
   \end{aligned}
   $$
5. (Series and monotone convergence)
   - (i) If $F$ and all $F_n$ ($n \in \mathbb{N}$) are simple functions with values $\ge 0$, and $F(x) \le \sum_{n=1}^{\infty} F_n(x)$ for every $x \in X$, then $\int F\,d\mu \le \sum_{n=1}^{\infty} \int F_n\,d\mu$. Both sums are sums in $[0, \infty]$.
   - (ii) If $F$ and all $F_n$ are simple functions with values $\ge 0$, and $F(x) = \sum_{n=1}^{\infty} F_n(x)$ for every $x \in X$, then $\int F\,d\mu = \sum_{n=1}^{\infty} \int F_n\,d\mu$.
   - (iii) If $G$ and all $G_n$ are simple functions, and for every $x \in X$ the real sequence $(G_n(x))$ is monotone increasing and converges to $G(x)$, then $\left(\int G_n\,d\mu\right)$ is monotone increasing and converges to $\int G\,d\mu$. The same holds with "monotone increasing" replaced by "monotone decreasing" throughout.
6. (When $\mathcal{A}$ is a σ-algebra) If $\mathcal{A}$ is a σ-algebra, then $\mathcal{A}$-simple functions are the same as $\mathcal{A}$-simple functions in the sense of the entry on approximation by simple functions. In that case, for a simple function $f$ with values $\ge 0$, $\int f\,d\mu$ is the same number as $\int f\,d\mu$ in the entry on the integral of nonnegative simple functions.
:::

## 직관

단순함수는 공간을 유한 개의 조각으로 나누고 조각마다 점수를 하나씩 적어 둔 것입니다. 적분은 점수에 그 조각의 확률을 곱해 더한 것, 곧 점수의 평균입니다. 조각을 더 잘게 나누어도 평균은 바뀌지 않습니다. 이것이 (1)의 (i)이고, 두 함수를 함께 다룰 때에는 두 나눔을 겹친 공통의 나눔 위에서 셈하면 됩니다. 선형성과 단조성은 그 나눔 위의 유한 합의 성질입니다.

세 크기는 서로 다른 것을 잽니다. $\lVert f \rVert_1$은 $|f|$의 평균, $\lVert f \rVert_2$는 제곱의 평균의 제곱근, $\lVert f \rVert_\infty$는 가장 큰 값입니다. 전체의 확률이 $1$이므로 평균은 최댓값을 넘지 못하고, (3)의 (iv)의 순서가 나옵니다. (4)는 평균이 작으면 큰 값을 갖는 곳이 넓을 수 없다는 말입니다.

(5)에서는 무한이 처음 나옵니다. 모든 점에서 $F$를 채워 가는 함수들이 있으면, 유한 번 만에 거의 다 채운 점들의 집합이 점점 커져 $X$를 덮습니다. 이 집합들의 확률이 $1$로 간다는 것은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (ii)이고, 가산 가법성은 여기에서 쓰입니다.

## 증명

:::idea
모든 것을 (1)의 (i)로 옮긴다. 두 단순함수 $f$, $g$에는 공통의 분할 $\{f = c\} \cap \{g = d\}$가 있고, 그 위에서 적분은 유한 합이다. (5)의 (i)은 $\varepsilon$만큼 모자라게 채운 점들의 집합이 증가하며 $X$를 덮는다는 것을 쓴다.
:::

:::hint
(1)의 (i)에서 같은 값을 갖는 조각을 모아 보자. $h = c$인 점의 집합은 $v_j = c$인 $j$들의 $\xi^{-1}(\{j\})$의 합집합이다.
:::

:::hint
코시–슈바르츠 부등식은 $b = \langle g, g \rangle$, $a = \langle f, g \rangle$로 두고 $bf - ag$의 제곱의 적분이 $0$ 이상이라는 것을 풀어 쓴다. $b = 0$인 경우는 따로 다룬다.
:::

:::hint
(5)의 (i)에서 $S_N = F_1 + \dots + F_N$, $E_N = \{F - \varepsilon \le S_N\}$으로 두고, $E_N$ 위와 밖에서 $F$를 따로 어림한다.
:::

:::proof
집합대수와 확률의 성질은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 번호를 써서 "확률의 (n)"으로, 유한집합 위의 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 써서 "유한 합의 (n)"으로 인용한다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]], [[absolute-value]]의 것이다.

**(1)** (i) $V = \{v_j : j \in J\}$는 유한집합이고([[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (1)의 (i)) $h(X) \subseteq V$이므로 $h(X)$는 유한집합이다([[subset-of-finite-set]]). 실수 $c$에서 $J_c = \{j \in J : v_j = c\}$라 하면
$$
\{h = c\} = \bigcup \{\xi^{-1}(\{j\}) : j \in J_c\}
$$
이고, 확률의 (1)의 (ii)에 의해 이것은 $\mathcal{A}$의 원소이다. 따라서 $h$는 단순함수이다. $j \ne j'$이면 $\xi^{-1}(\{j\})$와 $\xi^{-1}(\{j'\})$은 서로소이므로 확률의 (2)의 (ii)에 의해 $\mu(\{h = c\}) = \sum_{j \in J_c} \mu(\xi^{-1}(\{j\}))$이다. $j$를 $v_j$로 보내는 함수 $J \to V$에 유한 합의 (6)을 쓰면
$$
\begin{aligned}
&\sum_{j \in J} v_j\,\mu(\xi^{-1}(\{j\})) \\
&\quad = \sum_{c \in V} \sum_{j \in J_c} c\,\mu(\xi^{-1}(\{j\})) \\
&\quad = \sum_{c \in V} c\,\mu(\{h = c\})
\end{aligned}
$$
이다. $c \in V - h(X)$이면 $\{h = c\} = \emptyset$이고 그 항은 $0$이므로, 유한 합의 (5)의 (ii)와 (4)의 (iv)에 의해 이 값은 $\sum_{c \in h(X)} c\,\mu(\{h = c\}) = \int h\,d\mu$이다.

(ii) $J = f(X) \times g(X)$는 유한 합의 (7)에 의해 유한집합이다. $\xi(x) = (f(x), g(x))$로 두면 $(c, d) \in J$에서 $\xi^{-1}(\{(c, d)\}) = \{f = c\} \cap \{g = d\} \in \mathcal{A}$이다. $v_{(c, d)} = \varphi(c, d)$로 두고 (i)을 쓰면 문제의 함수는 단순함수이고, $m(c, d) = \mu(\{f = c\} \cap \{g = d\})$로 쓰면 그 적분은
$$
\sum_{(c, d) \in f(X) \times g(X)} \varphi(c, d)\,m(c, d)
$$
이다. 이 식을 식 (∗)이라 하자. 진술의 나머지는 $\varphi(s, t)$를 차례로 $s + t$, $s - t$, $st$, $cs$, $|s|$, $\max\{s, t\}$, $\min\{s, t\}$로 둔 것이다.

(iii) $\chi_A$의 값은 $0$과 $1$뿐이고 $\{\chi_A = 1\} = A$, $\{\chi_A = 0\} = X - A$이며, 다른 $c$에서 $\{\chi_A = c\} = \emptyset$이다. 따라서 $\chi_A$가 단순함수인 것은 정확히 $A \in \mathcal{A}$일 때이다. 이때 $J = \{0, 1\}$, $\xi = \chi_A$, $v_j = j$로 (i)을 쓰면 적분은 $0 \cdot \mu(X - A) + 1 \cdot \mu(A) = \mu(A)$이다. 값이 $c$인 상수함수는 $J = \{1\}$, $v_1 = c$로 (i)을 쓰면 적분이 $c\,\mu(X) = c$이다.

(iv) (ii)에서 $(s, t) \in R$이면 $\varphi(s, t) = 1$, 아니면 $\varphi(s, t) = 0$으로 두면 얻는 함수는 문제의 집합의 지시함수이고 단순함수이다. (iii)에 의해 그 집합은 $\mathcal{A}$의 원소이다.

(v) $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 앞의 $N$개로 만든 함수와 $f_{N+1}$에 (ii)를 쓴다.

**(2)** (i) $\varphi(s, t) = \alpha s + \beta t$로 식 (∗)을 쓰고 유한 합의 (4)의 (i)을 쓰면 $\int (\alpha f + \beta g)\,d\mu$는 $\varphi(s, t) = s$일 때의 식 (∗)의 $\alpha$배와 $\varphi(s, t) = t$일 때의 식 (∗)의 $\beta$배의 합이다. 앞의 것은 $\int f\,d\mu$, 뒤의 것은 $\int g\,d\mu$이다. $N$개의 경우는 $N$에 대한 귀납법으로 나온다.

(ii) 식 (∗)에서 $m(c, d) \ne 0$이면 $\{f = c\} \cap \{g = d\}$에 원소 $x$가 있고 $c = f(x) \le g(x) = d$이다. 따라서 모든 $(c, d)$에서 $c\,m(c, d) \le d\,m(c, d)$이고, 유한 합의 (4)의 (ii)에 의해 $\int f\,d\mu \le \int g\,d\mu$이다.

(iii) 모든 $x$에서 $-|f(x)| \le f(x) \le |f(x)|$이므로 (i)과 (ii)에 의해 $-\int |f|\,d\mu \le \int f\,d\mu \le \int |f|\,d\mu$이다.

**(3)** (i) $fg = gf$이고 $(\alpha f + \beta g)h = \alpha fh + \beta gh$이므로 (2)의 (i)에서 나온다. $ff$의 값은 $0$ 이상이므로 (2)의 (ii)에 의해 $\langle f, f \rangle \ge 0$이고, 제곱근의 정의에 의해 $\lVert f \rVert_2^2 = \langle f, f \rangle$이다.

(v) (1)의 (i)을 $J = f(X)$, $\xi = f$와 $v_c = |c|$로, 그리고 $v_c = c^2$으로 쓰면
$$
\begin{aligned}
\lVert f \rVert_1 &= \sum_{c \in f(X)} |c|\,\mu(\{f = c\}), \\
\lVert f \rVert_2^2 &= \sum_{c \in f(X)} c^2\,\mu(\{f = c\})
\end{aligned}
$$
이다. 모든 항이 $0$ 이상이므로, 유한 합의 (5)의 (iii)에 의해 어느 쪽이든 합이 $0$인 것은 정확히 모든 항이 $0$일 때, 곧 $0$이 아닌 모든 $c \in f(X)$에서 $\mu(\{f = c\}) = 0$일 때이다. $\{f \ne 0\}$은 이 집합들의 서로소인 합집합이므로 확률의 (2)의 (ii)에 의해 이것은 $\mu(\{f \ne 0\}) = 0$과 같다.

(ii) $a = \langle f, g \rangle$, $b = \langle g, g \rangle$, $d = \langle f, f \rangle$라 하자. $b > 0$이면 (i)에 의해
$$
\begin{aligned}
0 &\le \langle bf - ag,\ bf - ag \rangle \\
&= b^2 d - 2ba^2 + a^2 b \\
&= b\,(bd - a^2)
\end{aligned}
$$
이므로 $a^2 \le db$이다. $b = 0$이면 (v)에 의해 $\mu(\{g \ne 0\}) = 0$이고, $\{fg \ne 0\} \subseteq \{g \ne 0\}$이므로 $\mu(\{fg \ne 0\}) = 0$이다. (v)와 (2)의 (iii)에 의해 $|a| \le \lVert fg \rVert_1 = 0$이므로 이때도 $a^2 \le db$이다. 제곱근을 취하면([[square-root-exists|제곱근의 존재]]의 (2)) 첫 부등식이다. 둘째 부등식은 모든 $x$에서 $|f(x)g(x)| \le \lVert f \rVert_\infty |g(x)|$이므로 (2)에서 나온다.

(iii) 모든 $x$에서 $|f(x) + g(x)| \le |f(x)| + |g(x)|$이다. $p = 1$이면 (2)의 (i), (ii)에서, $p = \infty$이면 오른쪽이 $\lVert f \rVert_\infty + \lVert g \rVert_\infty$ 이하라는 것에서 나온다. $p = 2$이면 (i)과 (ii)에 의해
$$
\begin{aligned}
\lVert f + g \rVert_2^2 &= \lVert f \rVert_2^2 + 2\langle f, g \rangle + \lVert g \rVert_2^2 \\
&\le \bigl(\lVert f \rVert_2 + \lVert g \rVert_2\bigr)^2
\end{aligned}
$$
이고, $0$ 이상인 두 수의 제곱의 순서는 두 수의 순서와 같다. 상수배는 $|cf| = |c|\,|f|$, $(cf)(cf) = c^2 ff$와 (2)의 (i), 그리고 최댓값의 정의에서 나온다($c = 0$이면 양쪽이 $0$이다).

(iv) $u$를 값이 $1$인 상수함수라 하면 $\lVert f \rVert_1 = \langle |f|, u \rangle$이고, $|f||f| = ff$이므로 $\lVert |f| \rVert_2 = \lVert f \rVert_2$이고 $\lVert u \rVert_2 = 1$이다. (ii)에 의해 $\lVert f \rVert_1 \le \lVert f \rVert_2$이다. 모든 $x$에서 $f(x)f(x) \le \lVert f \rVert_\infty |f(x)|$이므로 (2)에 의해 $\lVert f \rVert_2^2 \le \lVert f \rVert_\infty \lVert f \rVert_1$이고, $|f(x)| \le \lVert f \rVert_\infty$이므로 $\lVert f \rVert_1 \le \lVert f \rVert_\infty$이다. 따라서 $\lVert f \rVert_2^2 \le \lVert f \rVert_\infty^2$이고 $\lVert f \rVert_2 \le \lVert f \rVert_\infty$이다. 끝 부등식은 모든 $x$에서 $|f(x)\chi_A(x)| \le \lVert f \rVert_\infty \chi_A(x)$라는 것과 (2), (1)의 (iii)에서 나온다.

**(4)** $E = \{|f| \ge \varepsilon\}$은 (1)에 의해 $\mathcal{A}$의 원소이고, 모든 $x$에서 $\varepsilon\,\chi_E(x) \le |f(x)|$, $\varepsilon^2\,\chi_E(x) \le f(x)f(x)$이다. (2)와 (1)의 (iii)을 쓰면 된다.

**(5)** (i) $T = \sum_{n=1}^{\infty} \int F_n\,d\mu$라 하자. $T = \infty$이면 보일 것이 없으므로 $T$를 실수라 하자. $\varepsilon$을 양의 실수라 하고, 자연수 $N$에서 $S_N = F_1 + \dots + F_N$, $E_N = \{F - \varepsilon \le S_N\}$이라 하자. (1)에 의해 $S_N$은 단순함수이고 $E_N \in \mathcal{A}$이다. $F_{N+1}$의 값이 $0$ 이상이므로 $E_N \subseteq E_{N+1}$이다.

$\bigcup_{N=1}^{\infty} E_N = X$이다. $x \in X$라 하자. $F(x) - \varepsilon < 0$이면 $x \in E_1$이다. $F(x) - \varepsilon \ge 0$이면 $F(x) - \varepsilon < F(x) \le \sum_{n=1}^{\infty} F_n(x)$이고, 오른쪽은 부분합 $S_N(x)$들의 상한이므로 $F(x) - \varepsilon < S_N(x)$인 $N$이 있다([[extended-nonnegative-reals|0 이상인 확장된 실수]]의 (5)의 (v)). 따라서 확률의 (3)의 (ii)에 의해 $\mu(E_N)$은 $1$로 수렴한다.

모든 $x \in X$에서
$$
\begin{aligned}
F(x) &\le S_N(x) + \varepsilon \\
&\quad + \lVert F \rVert_\infty\,\chi_{X - E_N}(x)
\end{aligned}
$$
이다. $x \in E_N$이면 $E_N$의 정의에서, $x \notin E_N$이면 $F(x) \le \lVert F \rVert_\infty$에서 나온다. (2)와 (1)의 (iii)에 의해
$$
\begin{aligned}
\int F\,d\mu &\le \sum_{n=1}^{N} \int F_n\,d\mu + \varepsilon \\
&\quad + \lVert F \rVert_\infty \bigl(1 - \mu(E_N)\bigr) \\
&\le T + \varepsilon \\
&\quad + \lVert F \rVert_\infty \bigl(1 - \mu(E_N)\bigr)
\end{aligned}
$$
이다. $N$이 커질 때 오른쪽은 $T + \varepsilon$으로 수렴하므로([[limit-of-sum-and-product|극한의 사칙연산]]) [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $\int F\,d\mu \le T + \varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 $\int F\,d\mu \le T$이다([[order-properties-of-reals]]의 (9)).

(ii) (i)에 의해 $\int F\,d\mu \le \sum_{n=1}^{\infty} \int F_n\,d\mu$이다. 모든 자연수 $N$과 $x$에서 $S_N(x) \le F(x)$이므로 (2)에 의해 $\sum_{n=1}^{N} \int F_n\,d\mu \le \int F\,d\mu$이고, 무한 합은 부분합의 상한이므로 반대쪽 부등식이 나온다.

(iii) 단조증가인 경우. $F = G - G_1$, $F_n = G_{n+1} - G_n$은 값이 $0$ 이상인 단순함수이고, $\sum_{n=1}^{N} F_n(x) = G_{N+1}(x) - G_1(x)$는 $G(x) - G_1(x)$로 수렴한다. 따라서 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (3)에 의해 모든 $x$에서 $F(x) = \sum_{n=1}^{\infty} F_n(x)$이다. (ii)에 의해 $\sum_{n=1}^{N} \int F_n\,d\mu = \int G_{N+1}\,d\mu - \int G_1\,d\mu$는 $\int G\,d\mu - \int G_1\,d\mu$로 수렴하고, 따라서 $\int G_n\,d\mu$는 $\int G\,d\mu$로 수렴한다([[tail-of-a-sequence|수열의 꼬리]]의 (1)). 단조증가라는 것은 (2)의 (ii)이다. 단조감소인 경우는 $-G_n$과 $-G$에 이것을 쓴다.

**(6)** $f$가 이 항목의 단순함수이면 (1)의 (iv)에 의해 모든 $c$에서 $\{f > c\} \in \mathcal{A}$이므로 [[measurable-function|가측함수]]의 (2)에 의해 $\mathcal{A}$-가측이고, 값의 집합은 유한집합이다. 거꾸로 $f$가 $\mathcal{A}$-가측이고 값의 집합이 유한집합이면 그 항목의 (3)에 의해 모든 $c$에서 $\{f = c\} \in \mathcal{A}$이다. 확률의 (5)의 (ii)에 의해 $(X, \mathcal{A}, \mu)$는 측도공간이다. 값이 $0$ 이상인 단순함수 $f$의 표준 표현을 $\alpha_1 < \dots < \alpha_N$, $A_j = \{f = \alpha_j\}$라 하면 $j$를 $\alpha_j$로 보내는 함수는 $\{1, \dots, N\}$에서 $f(X)$로의 전단사이므로
$$
\sum_{c \in f(X)} c\,\mu(\{f = c\}) = \sum_{j=1}^{N} \alpha_j\,\mu(A_j)
$$
이고, 모든 항이 실수이므로 오른쪽은 $[0, \infty]$의 유한 합으로 읽어도 같은 수이다. 이것이 [[integral-of-nonnegative-simple-function|0 이상인 단순함수의 적분]]의 정의이다.
:::

## 예시와 반례

:::example[구간에서 네 값을 갖는 함수]
[[algebra-of-intervals-in-unit-interval|구간들의 집합대수]] 위의 확률공간 $([0, 1), \mathcal{I}, \lambda)$에서 $f = 2\chi_{[0, 1/2)} - \chi_{[1/4, 3/4)}$를 봅시다. $f$의 값은 $[0, \tfrac{1}{4})$에서 $2$, $[\tfrac{1}{4}, \tfrac{1}{2})$에서 $1$, $[\tfrac{1}{2}, \tfrac{3}{4})$에서 $-1$, $[\tfrac{3}{4}, 1)$에서 $0$입니다. 정의로 셈하면 $\int f\,d\lambda = \tfrac{1}{4}(2 + 1 - 1 + 0) = \tfrac{1}{2}$이고, 선형성으로 셈하면 $2 \cdot \tfrac{1}{2} - \tfrac{1}{2} = \tfrac{1}{2}$입니다.

세 크기는 $\lVert f \rVert_1 = \tfrac{1}{4}(2 + 1 + 1) = 1$, $\lVert f \rVert_2^2 = \tfrac{1}{4}(4 + 1 + 1) = \tfrac{3}{2}$, $\lVert f \rVert_\infty = 2$입니다. $1 \le \sqrt{3/2} \le 2$이고 $\tfrac{3}{2} \le 2 \cdot 1$이어서 (3)의 (iv)와 맞습니다. (4)에서 $\varepsilon = 1$이면 $\lambda(\{|f| \ge 1\}) = \tfrac{3}{4} \le 1$입니다.
:::

:::example[조각을 끝없이 이어 상수함수 채우기]
같은 공간에서 $F_n = \chi_{[1 - (1/2)^{n-1},\ 1 - (1/2)^n)}$이라 합시다. $[0, \tfrac{1}{2})$, $[\tfrac{1}{2}, \tfrac{3}{4})$, $[\tfrac{3}{4}, \tfrac{7}{8})$, …은 서로소이고 합집합이 $[0, 1)$이므로 모든 $x$에서 $\sum_{n=1}^{\infty} F_n(x) = 1$입니다. (5)의 (ii)가 말하는 대로 $\sum_{n=1}^{\infty} \int F_n\,d\lambda = \sum_{n=1}^{\infty} (\tfrac{1}{2})^n = 1$이 상수함수 $1$의 적분과 같습니다([[geometric-series|등비급수]]의 (2)).
:::

:::counterexample[크기가 0 이지만 0 이 아닌 함수]
$X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $1 \in A$이면 $\mu(A) = 1$, $1 \notin A$이면 $\mu(A) = 0$인 확률 $\mu$를 봅시다. $f = \chi_{\{2\}}$는 값이 $0$인 상수함수가 아니지만 $\lVert f \rVert_1 = \lVert f \rVert_2 = \mu(\{2\}) = 0$입니다. $\lVert f \rVert_\infty = 1$이므로 (3)의 (iv)의 부등호는 이렇게 크게 벌어질 수 있습니다.
:::

:::counterexample[유한 가법성만으로는 항별로 적분할 수 없는 예]
$X = \mathbb{N}$이고, 유한집합이거나 여집합이 유한집합인 부분집합 전체 $\mathcal{A}$에서 유한집합이면 $\nu(A) = 0$, 아니면 $\nu(A) = 1$인 함수를 봅시다. [[set-algebra-probability|집합대수와 그 위의 확률]]의 반례에서 본 대로 $\nu$는 유한 가법적이지만 확률이 아닙니다. 적분을 같은 식으로 정하면 $F_n = \chi_{\{n\}}$은 모든 점에서 $\sum_{n=1}^{\infty} F_n(x) = 1$을 만족하는데, $F_n$의 적분은 모두 $0$이고 상수함수 $1$의 적분은 $1$입니다. (5)에는 가산 가법성이 쓰입니다.
:::

## 확인 질문

:::check[값이 유한 개인 함수는 모두 $\mathcal{A}$-단순함수인가?]
그렇지 않을 수 있습니다. $([0, 1), \mathcal{I}, \lambda)$에서 유리수이면 $1$, 무리수이면 $0$인 함수는 값이 두 개뿐이지만, 값이 $1$인 점의 집합 $\mathbb{Q} \cap [0, 1)$이 $\mathcal{I}$의 원소가 아니므로([[algebra-of-intervals-in-unit-interval|구간들의 집합대수]]의 반례) 단순함수가 아닙니다. 거꾸로 $f(x) = x$는 값이 무한히 많으므로 단순함수가 아닙니다.
:::

:::check[(5)의 (ii)에서 $F_n$의 값이 $0$ 이상이라는 가정을 빼고 급수가 모든 점에서 수렴한다고만 하면 성립하는가?]
성립하지 않을 수 있습니다. $([0, 1), \mathcal{I}, \lambda)$에서 $G_n = 2^n \chi_{[1 - (1/2)^n,\ 1)}$이라 하면 $\int G_n\,d\lambda = 1$이고, $x$를 고정하면 큰 $n$에서 $x < 1 - (\tfrac{1}{2})^n$이므로 $G_n(x)$는 $0$으로 수렴합니다. $F_1 = G_1$, $F_{n+1} = G_{n+1} - G_n$으로 두면 모든 $x$에서 급수의 합은 $0$입니다. 그러나 적분은 첫 항이 $1$이고 나머지가 $0$이므로 적분의 합은 $1$입니다.
:::
