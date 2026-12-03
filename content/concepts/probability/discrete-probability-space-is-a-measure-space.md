---
title: 이산 확률공간과 측도공간
title_en: Discrete Probability Spaces as Measure Spaces
aliases: [확률측도, 이산 확률측도, probability measure, discrete probability measure]
kind: theorem
field: probability
msc: ["60A05", "28A99"]
level: undergrad
summary: 이산 확률공간의 확률은 표본공간의 멱집합 위의 측도이고 전체의 측도가 1 이다. 표본공간이 자연수의 부분집합이면 이 측도는 확률 질량 함수로 정한 가중 셈측도이고, 확률 질량 함수와의 곱의 합은 그 측도에 대한 적분이다. 거꾸로 가산집합의 멱집합 위의 측도로 전체의 측도가 1 인 것은 한 점의 측도를 확률 질량 함수로 하는 이산 확률공간의 확률이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, subset-of-finite-set, mathematical-induction, countably-infinite-set, natural-numbers-are-infinite, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sequence-of-sets, sigma-algebra, measure, measure-examples, integral-of-nonnegative-measurable-function, integral-with-respect-to-counting-measure, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, discrete-probability-space, properties-of-probability, discrete-probability-space-examples]
proof: full
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: 4.1절 Definitions and examples, Definition 4.1 (p.89), Example 4.5, Example 4.6 (p.92), Example 4.7 (p.93); 4장 연습문제 4.5, 4.6 (p.112)
    checked: original
    note: "출처의 Definition 4.1(p.89)은 측도를 (M1)–(M3)으로 정의하고, 이 사이트의 measure 는 이 정의를 따른다. 이 항목의 (1)은 이산 확률공간의 확률이 이 정의의 측도라는 것이다. 출처 Example 4.7(p.93)은 0 이상인 확장된 실수의 열 (x_j) 와 A ⊆ ℕ 에 대해 μ(A) = Σ_{j∈A} x_j 가 ℕ 의 멱집합 위의 측도라고 하고, 이 사이트의 measure-examples 의 (3)이 이것을 따른다. 이 항목의 (2)는 표본공간 Ω ⊆ ℕ 인 이산 확률공간의 확률이 이 측도라는 것이다. 출처 연습문제 4.6(p.112)은 X = ℕ 위의 모든 측도가 0 이상인 확장된 실수의 열에서 이 꼴로 하나로 정해진다는 것을 보이라고 하는데, 이 항목의 (4)는 가산집합 X 와 μ(X) = 1 인 경우에 같은 발상(한 점의 측도로 모든 집합의 측도를 적는다)을 쓴다. 반례 '전체의 측도가 1 이 아니면 이산 확률공간이 아니다'의 셈측도는 출처 Example 4.6(p.92)이고, 출처 연습문제 4.5 의 (a)(p.112)는 셈측도가 유한인 것이 정확히 X 가 유한일 때라고 보이라고 한다. 확인 질문 '$X = \\{a, b\\}$ 위의 디랙 측도 $\\delta_a$는 어떤 이산 확률공간의 확률인가?'의 디랙 측도는 출처 Example 4.5(p.92)의 'unit mass concentrated at x0' 이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Infinite Sample Spaces (p.28–29), Example 1.13 (p.29)
    checked: original
    note: "출처는 가산 무한 표본공간에서 Theorem 1.1, 1.2, 1.4 가 여전히 성립한다고 적는다(p.29). 이 항목은 이산 확률공간의 확률을 르베그 적분과 측도론 강의의 측도와 잇는다. 예시 '자연수 위의 기하 꼴과 가중 셈측도'가 짝수 전체의 확률을 구하는 것은 출처 Example 1.13(p.29)이 m(n) = 1/2ⁿ 에서 첫 앞면이 짝수 번째에 나올 확률 1/3 을 구하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(가산 가법성이 출처에 명제로 없다는 메모를 원문 대조). 자기 검토에서 틀린 출처 메모 3건과 범위가 넓던 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 확률 질량 함수, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이다. σ-대수, 가측공간은 [[sigma-algebra|σ-대수와 가측공간]], 측도, 측도공간, 유한 측도는 [[measure|측도와 측도공간]], 가중 셈측도 $\mu_x$는 [[measure-examples|측도의 예]]의 (3)의 것이다. 적분 $\int f\,d\mu$는 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]]의 것이다. $[0, \infty]$와 그 곱셈은 [[extended-nonnegative-reals]]의 것이고, 실수는 $[0, \infty]$의 원소로도 본다.

다음이 성립한다.

1. (확률은 측도이다) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이면, $\mathscr{P}(\Omega)$는 $\Omega$ 위의 σ-대수이고, $P$를 $\mathscr{P}(\Omega)$에서 $[0, \infty]$로의 함수로 보면 $(\Omega, \mathscr{P}(\Omega))$ 위의 측도이며, $P(\Omega) = 1$이므로 유한 측도이다. 곧 $(\Omega, \mathscr{P}(\Omega), P)$는 측도공간이다.
2. (자연수의 부분집합 위에서는 가중 셈측도) $(\Omega, m)$이 이산 확률공간이고 $\Omega \subseteq \mathbb{N}$이라 하자. $n \in \Omega$이면 $x_n = m(n)$, $n \notin \Omega$이면 $x_n = 0$인 $[0, \infty]$의 원소열 $(x_n)$에 대하여 $P = \mu_x$이다.
3. (확률 질량 함수와의 곱의 합은 적분이다) (2)와 같은 가정 아래, $f : \Omega \to [0, \infty]$이면
   $$
   \sum_{\omega \in \Omega} f(\omega)\,m(\omega) = \int f\,d\mu_x
   $$
   이다. 왼쪽은 $\omega$에서의 값이 $[0, \infty]$의 곱 $f(\omega)\,m(\omega)$인 함수의 [[sum-of-nonnegative-terms-over-a-set]]의 합이다.
4. (전체의 측도가 $1$인 측도는 이산 확률공간을 준다) $X$가 가산집합이고 $\mu$가 $(X, \mathscr{P}(X))$ 위의 측도이며 $\mu(X) = 1$이라 하자. $x \in X$에서 $m(x) = \mu(\{x\})$로 정하면 $m$은 실숫값 함수이고 $(X, m)$은 이산 확률공간이며, 그 확률은 $\mu$와 같다. 곧 모든 $E \subseteq X$에서 $\mu(E) = \sum_{x \in E} \mu(\{x\})$이다.
:::

:::english
Discrete probability spaces, probability mass functions, and the probability $P$ are as in the entry on discrete probability spaces. σ-algebras and measurable spaces are as in the entry on σ-algebras; measures, measure spaces, and finite measures as in the entry on measures; and the weighted counting measure $\mu_x$ as in (3) of the entry on examples of measures. The integral $\int f\,d\mu$ is as in the entry on integrals of nonnegative measurable functions. $[0, \infty]$ and its multiplication are as in the entry on extended nonnegative reals, and real numbers are also regarded as elements of $[0, \infty]$.

The following hold.

1. (Probability is a measure) If $(\Omega, m)$ is a discrete probability space with probability $P$, then $\mathscr{P}(\Omega)$ is a σ-algebra on $\Omega$, and $P$, regarded as a function from $\mathscr{P}(\Omega)$ to $[0, \infty]$, is a measure on $(\Omega, \mathscr{P}(\Omega))$; since $P(\Omega) = 1$ it is a finite measure. That is, $(\Omega, \mathscr{P}(\Omega), P)$ is a measure space.
2. (Weighted counting measure on subsets of the natural numbers) Let $(\Omega, m)$ be a discrete probability space with $\Omega \subseteq \mathbb{N}$. For the sequence $(x_n)$ in $[0, \infty]$ with $x_n = m(n)$ if $n \in \Omega$ and $x_n = 0$ if $n \notin \Omega$, we have $P = \mu_x$.
3. (Sums against the mass function are integrals) Under the assumptions of (2), if $f : \Omega \to [0, \infty]$, then
   $$
   \sum_{\omega \in \Omega} f(\omega)\,m(\omega) = \int f\,d\mu_x,
   $$
   where the left side is the sum, in the sense of the entry on sums of nonnegative terms over a set, of the function whose value at $\omega$ is the product $f(\omega)\,m(\omega)$ in $[0, \infty]$.
4. (Measures of total mass one give discrete probability spaces) Let $X$ be a countable set and $\mu$ a measure on $(X, \mathscr{P}(X))$ with $\mu(X) = 1$. If $m(x) = \mu(\{x\})$ for $x \in X$, then $m$ is real-valued, $(X, m)$ is a discrete probability space, and its probability equals $\mu$; that is, $\mu(E) = \sum_{x \in E} \mu(\{x\})$ for all $E \subseteq X$.
:::

## 직관

르베그 적분과 측도론 강의의 측도는 집합마다 $0$ 이상인 크기를 주되, 서로소인 집합열의 합집합의 크기가 각 크기의 합이 되게 한 것입니다. 이산 확률공간의 확률은 사건마다 질량의 합을 주므로, 가산 가법성([[properties-of-probability|확률의 기본 성질]]의 (5))에 의해 바로 이 조건을 만족합니다((1)). 그래서 이산 확률공간은 측도공간 가운데 전체의 크기가 $1$인 것의 한 예이고, 측도 강의에서 증명한 성질을 확률에 그대로 쓸 수 있습니다.

거꾸로 가산집합의 멱집합 위의 측도로서 전체의 측도가 $1$인 것은 한 점짜리 집합의 크기만 알면 모두 정해집니다. 가산집합의 부분집합은 한 점짜리 집합들의 서로소인 합집합(유한 개이거나 가산 무한 개)으로 쓸 수 있기 때문입니다((4)). 동전 주머니에 견주면, 주머니에 든 돈은 동전 하나하나의 값을 더한 것이고, 동전 하나하나의 값이 확률 질량 함수입니다. 이 비유가 맞는 까닭은 동전이 셀 수 있게(가산 개) 들어 있기 때문입니다.

## 증명

:::idea
(1)은 확률의 가산 가법성이 측도의 σ-가법성과 같은 말이라는 것이다. (4)는 사건을 한 점짜리 집합들로 나누어 σ-가법성을 쓴다. 사건이 무한이면 전단사 $\mathbb{N} \to E$로 그 집합열을 만든다.
:::

:::hint
(1)에서 측도의 σ-가법성의 오른쪽은 $[0, \infty]$의 원소열의 합이고, 확률의 가산 가법성의 오른쪽은 급수의 합이다. 항이 $0$ 이상인 실수이면 두 합이 같다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (10)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (1)"처럼 쓴다.

**1의 증명.** [[sigma-algebra|σ-대수]]의 (5)에 의해 $\mathscr{P}(\Omega)$는 $\Omega$ 위의 σ-대수이다. 확률공간의 (1)에 의해 $P$의 값은 $0$ 이상인 실수이므로 $[0, \infty]$의 원소이다. (M1): $P(\emptyset) = 0$(확률공간의 (1)). (M2): $(A_n)$이 $\mathscr{P}(\Omega)$의 원소로 된 서로소인 집합열이면 [[properties-of-probability|확률의 기본 성질]]의 (5)에 의해 $n$번째 항이 $P(A_n)$인 수열의 급수는 수렴하고 그 합이 $P\bigl(\bigcup_{n=1}^{\infty} A_n\bigr)$이다. [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (3)의 (i)에 의해 이것은 $[0, \infty]$의 원소열의 합 $\sum_{n=1}^{\infty} P(A_n)$과 같다. 그래서 $P$는 측도이고, $P(\Omega) = 1 < \infty$이므로 유한 측도이다.

**2의 증명.** $E \subseteq \Omega$이면 $E \subseteq \mathbb{N}$이고 $E$ 위에서 $x_n = m(n)$이다. 음 아닌 합의 (10)의 (i)에 의해 $P(E) = \sum_{n \in E} m(n) = \sum_{n \in E} x_n$이고, 오른쪽은 [[measure-examples|측도의 예]]의 (3)에 의해 $\mu_x(E)$이다. 두 함수 $P$, $\mu_x$의 정의역은 둘 다 $\mathscr{P}(\Omega)$이므로 $P = \mu_x$이다.

**3의 증명.** [[integral-with-respect-to-counting-measure|셈측도에 대한 적분]]의 (1)을 $X = \Omega$, $A = \Omega$에 쓰면 $\int f\,d\mu_x = \sum_{n \in \Omega} f(n)\,x_n$이다. 오른쪽은 $n \in \Omega$이면 $f(n)\,x_n$, 아니면 $0$인 원소열의 $\Omega$ 위의 합(그 항목의 약속)이고, $\Omega$ 위에서 $x_n = m(n)$이므로 음 아닌 합의 (10)의 (i)에 의해 $\sum_{\omega \in \Omega} f(\omega)\,m(\omega)$와 같다.

**4의 증명.** [[measure|측도]]의 (2)에 의해 $\{x\} \subseteq X$이므로 $\mu(\{x\}) \le \mu(X) = 1$이고, [[extended-nonnegative-reals]]의 (2)의 (iv)에 의해 $m(x)$는 $0$ 이상인 실수이다. 먼저 모든 $E \subseteq X$에서 $\mu(E) = \sum_{x \in E} m(x)$임을 보인다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)에 의해 $E$는 가산이므로 유한집합이거나 가산 무한이다.

$E$가 유한집합이면 $|E|$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 보인다. $|E| = 0$이면 $E = \emptyset$이고 (M1)과 음 아닌 합의 (5)에 의해 양쪽이 $0$이다. $|E| = N + 1$이면 $a \in E$를 하나 잡아 $E' = E - \{a\}$로 두면 [[adding-or-removing-an-element]]의 (b)에 의해 $|E'| = N$이고, $E'$과 $\{a\}$는 서로소이며 합집합이 $E$이다. 측도의 (1)의 (iii), 귀납 가정, 음 아닌 합의 (6)과 (1)의 (i)에 의해 $\mu(E) = \mu(E') + \mu(\{a\}) = \sum_{x \in E'} m(x) + m(a) = \sum_{x \in E} m(x)$이다.

$E$가 가산 무한이면 전단사 $e : \mathbb{N} \to E$가 있다. $n$번째 항이 $\{e(n)\}$인 $X$의 집합열은 $e$가 단사이므로 서로소이고, $e$가 전사이므로 그 합집합은 $E$이다([[sequence-of-sets|집합열]]의 (1)). (M2)와 음 아닌 합의 (10)의 (iv)에 의해 $\mu(E) = \sum_{n=1}^{\infty} \mu(\{e(n)\}) = \sum_{n=1}^{\infty} m(e(n)) = \sum_{x \in E} m(x)$이다.

$E = X$로 두면 $\sum_{x \in X} m(x) = \mu(X) = 1$이고 $X$는 가산이며 $m$의 값은 $0$ 이상이므로 $(X, m)$은 이산 확률공간이다. 그 확률은 정의에 의해 $E$에서 $\sum_{x \in E} m(x) = \mu(E)$이다.
:::

## 예시와 반례

:::example[자연수 위의 기하 꼴과 가중 셈측도]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)에서 $r = 1/3$이면 $\Omega = \mathbb{N}$, $m(n) = (2/3)(1/3)^{n-1}$이고 (2)에 의해 그 확률은 $x_n = m(n)$인 가중 셈측도 $\mu_x$입니다. (3)을 $f(n) = 1$(모든 $n$)에 쓰면 $\int 1\,d\mu_x = \sum_{n \in \mathbb{N}} m(n) = 1$이고, $f$가 짝수에서 $1$, 홀수에서 $0$인 함수이면 (3)과 [[sum-of-nonnegative-terms-over-a-set]]의 (3)(홀수에서 값이 $0$)에 의해 $\int f\,d\mu_x$는 짝수 전체의 확률이고, 같은 항목의 (2)의 (ii)에 의해 그것은 $(1/3)/(1 + 1/3) = 1/4$입니다.
:::

:::counterexample[전체의 측도가 1 이 아니면 이산 확률공간이 아니다]
$X = \mathbb{N}$ 위의 셈측도 $\mu^{\sharp}$([[measure-examples|측도의 예]]의 (4))는 $\mu^{\sharp}(\{x\}) = 1$이지만 $\mu^{\sharp}(\mathbb{N}) = \infty$입니다. 한 점의 측도는 모두 $1$이라 실수이지만 그 합이 $1$이 아니므로 $(\mathbb{N}, m)$($m(x) = 1$)은 이산 확률공간이 아닙니다. (4)의 가정 $\mu(X) = 1$은 이 경우를 막습니다. $\mu(X)$가 양의 실수 $c$이면 $\mu$에 $1/c$를 곱한 측도([[measure-examples|측도의 예]]의 (5)의 (i))는 (4)의 가정을 만족합니다.
:::

## 확인 질문

:::check[$X = \{a, b\}$ 위의 디랙 측도 $\delta_a$는 어떤 이산 확률공간의 확률인가?]
$\delta_a(X) = 1$이므로 (4)에 의해 $m(a) = \delta_a(\{a\}) = 1$, $m(b) = \delta_a(\{b\}) = 0$인 이산 확률공간 $(X, m)$의 확률입니다([[measure-examples|측도의 예]]의 (2)). 결과 $b$는 확률이 $0$입니다.
:::

:::check[(4)에서 $X$가 가산이라는 가정은 증명의 어디에 쓰이는가?]
$E \subseteq X$가 유한집합이거나 가산 무한이어서, 한 점짜리 집합들로 나누어 유한 가법성이나 σ-가법성을 쓸 수 있다는 데 쓰입니다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)). 또 이산 확률공간의 정의가 표본공간을 가산집합으로 요구하므로 결론에도 필요합니다.
:::
