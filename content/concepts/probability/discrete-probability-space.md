---
title: 이산 확률공간
title_en: Discrete Probability Space
aliases: [확률 질량 함수, 표본공간, 사건, 확률, probability mass function, sample space, event, discrete probability space]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 가산집합 Ω 와, 값이 0 이상이고 합이 1 인 함수 m 의 쌍을 이산 확률공간이라 하고, Ω 의 부분집합 E 의 확률을 E 위의 m 의 합으로 정의한다. 확률은 0 이상 1 이하의 실수이고, 한 원소로 된 사건의 확률은 m 의 값이며, 확률이 0 인 사건은 m 이 0 인 결과로만 이루어진다. 표본공간을 자연수로 늘어놓으면 m 의 값의 급수의 합이 1 이라는 것과 같다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, countably-infinite-set, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sequence, series-and-partial-sums, sum-of-a-series, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, harmonic-series-diverges]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Random Variables and Sample Spaces 의 Definition 1.1 과 그 뒤 문단 (p.18), 소절 Distribution Functions 의 Definition 1.2 (p.19)와 그 뒤 문단 (p.20), 소절 Infinite Sample Spaces (p.28–29)
    checked: original
    note: "출처의 Definition 1.2(p.19)는 결과가 유한 개인 실험의 표본공간 Ω 위에서, 값이 0 이상이고 Σ_{ω∈Ω} m(ω) = 1 인 실숫값 함수 m 을 'distribution function' 이라 부르고, 부분집합 E 의 확률을 P(E) = Σ_{ω∈E} m(ω) 로 정한다. p.18 은 표본공간의 원소를 'outcomes', 부분집합을 'events' 라 정의하고, p.20 은 P({ω}) = m(ω) 를 정의의 곧바른 결과로 적는다. p.29 는 가산 무한 표본공간 Ω = {ω₁, ω₂, ω₃, …} 에서 'the sum must now be a convergent infinite sum' 으로 같은 정의를 쓴다. 이 항목은 표본공간을 가산집합으로 두고, 합을 sum-of-nonnegative-terms-over-a-set 의 순서 없는 합으로 정의하며, 출처의 '수렴하는 무한 합' 과 같다는 것을 (4)로 보인다. 출처는 표본공간을 확률변수 X 의 가능한 값 전체로 도입하지만(Definition 1.1, 1.2), 이 항목은 표본공간과 m 만으로 정의한다. 출처의 이름 'distribution function' 대신 '확률 질량 함수' 를 쓴다(출처 전체에서 'mass function' 은 0건이다). 'probability space' 는 4.1절 각주에 든 논문 제목 'Independent Events in a Discrete Uniform Probability Space'(p.160)와 10.3절의 연속 확률변수의 적률을 다루는 문장(p.393)에 나온다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(가산 가법성이 출처에 명제로 없다는 메모를 원문 대조). 자기 검토에서 틀린 출처 메모 3건과 범위가 넓던 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
가산집합은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $[0, \infty]$와 그 순서는 [[extended-nonnegative-reals]]의 것이고, 집합 위의 $0$ 이상인 항의 합 $\sum_{x \in A} u(x)$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 값이 $0$ 이상인 실숫값 함수는 $[0, \infty)$에 값을 갖는 함수로 보아 그 항목의 합을 쓴다.

**이산 확률공간.** $\Omega$를 가산집합, $m : \Omega \to \mathbb{R}$를 함수라 하자. 모든 $\omega \in \Omega$에서 $0 \le m(\omega)$이고
$$
\sum_{\omega \in \Omega} m(\omega) = 1
$$
일 때, 순서쌍 $(\Omega, m)$을 **이산 확률공간**(discrete probability space)이라 한다. 이때 $\Omega$를 **표본공간**(sample space), $\Omega$의 원소를 **결과**(outcome), $m$을 **확률 질량 함수**(probability mass function)라 하고, $\Omega$의 부분집합을 **사건**(event)이라 한다. 사건 $E$의 **확률**(probability)을
$$
P(E) = \sum_{\omega \in E} m(\omega)
$$
로 정한다. 아래 (1)에 의해 $P(E)$는 실수이므로, 이것은 함수 $P : \mathscr{P}(\Omega) \to \mathbb{R}$를 정한다. $P$를 $(\Omega, m)$의 **확률**이라 한다. 여러 이산 확률공간을 함께 다룰 때는 $P$에 첨자를 붙여 구별한다.

다음이 성립한다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며 $E$는 사건이다.

1. (값의 범위) $\Omega$는 공집합이 아니다. $P(E)$는 실수이고 $0 \le P(E) \le 1$이다. $P(\emptyset) = 0$, $P(\Omega) = 1$이다. 모든 $\omega \in \Omega$에서 $P(\{\omega\}) = m(\omega)$이고, 따라서 $0 \le m(\omega) \le 1$이다.
2. (확률이 $0$인 사건) $P(E) = 0$인 것은 정확히 모든 $\omega \in E$에서 $m(\omega) = 0$일 때이다.
3. (유한 표본공간) $\Omega$가 유한집합이면 모든 사건 $E$는 유한집합이고, $P(E)$는 [[sum-over-a-finite-set]]의 유한 합 $\sum_{\omega \in E} m(\omega)$이다. 또 $\Omega$가 유한집합이고 $m : \Omega \to \mathbb{R}$의 값이 모두 $0$ 이상이면, $(\Omega, m)$이 이산 확률공간인 것은 정확히 그 유한 합 $\sum_{\omega \in \Omega} m(\omega)$가 $1$일 때이다.
4. (표본공간을 늘어놓은 급수) $e : \mathbb{N} \to \Omega$가 전단사이면, $n$번째 항이 $m(e(n))$인 수열의 급수는 수렴하고 그 합은 $1$이며, 모든 사건 $E$에서 $P(E)$는 $n$번째 항이 "$e(n) \in E$이면 $m(e(n))$, 아니면 $0$"인 수열의 급수의 합이다. 거꾸로 $\Omega$가 가산 무한이고 $e : \mathbb{N} \to \Omega$가 전단사이며 $m : \Omega \to \mathbb{R}$의 값이 모두 $0$ 이상이고 $n$번째 항이 $m(e(n))$인 수열의 급수의 합이 $1$이면, $(\Omega, m)$은 이산 확률공간이다.
5. (확률은 확률 질량 함수를 정한다) $(\Omega, m)$과 $(\Omega, m')$이 같은 표본공간 위의 이산 확률공간이고 $P$, $P'$이 그 확률이면, $P = P'$인 것은 정확히 $m = m'$일 때이다.
:::

:::english
Countable sets are as in the entry on countably infinite sets. $[0, \infty]$ and its order are as in the entry on extended nonnegative reals, and sums $\sum_{x \in A} u(x)$ of nonnegative terms over a set are as in the entry of that name. A real-valued function with nonnegative values is regarded as a function into $[0, \infty)$, and the sum of that entry is used.

**Discrete probability space.** Let $\Omega$ be a countable set and $m : \Omega \to \mathbb{R}$ a function. If $0 \le m(\omega)$ for all $\omega \in \Omega$ and
$$
\sum_{\omega \in \Omega} m(\omega) = 1,
$$
the ordered pair $(\Omega, m)$ is called a **discrete probability space**. Then $\Omega$ is called the **sample space**, its elements **outcomes**, $m$ the **probability mass function**, and subsets of $\Omega$ **events**. The **probability** of an event $E$ is defined by
$$
P(E) = \sum_{\omega \in E} m(\omega).
$$
By (1) below $P(E)$ is a real number, so this defines a function $P : \mathscr{P}(\Omega) \to \mathbb{R}$, called the **probability** of $(\Omega, m)$. When several discrete probability spaces are considered together, $P$ is distinguished by a subscript.

The following hold. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $E$ an event.

1. (Range of values) $\Omega$ is nonempty. $P(E)$ is a real number with $0 \le P(E) \le 1$. $P(\emptyset) = 0$ and $P(\Omega) = 1$. For all $\omega \in \Omega$, $P(\{\omega\}) = m(\omega)$, and hence $0 \le m(\omega) \le 1$.
2. (Events of probability zero) $P(E) = 0$ exactly when $m(\omega) = 0$ for all $\omega \in E$.
3. (Finite sample spaces) If $\Omega$ is finite, every event $E$ is finite and $P(E)$ is the finite sum $\sum_{\omega \in E} m(\omega)$ of the entry on sums over a finite set. Moreover, if $\Omega$ is finite and $m : \Omega \to \mathbb{R}$ has nonnegative values, then $(\Omega, m)$ is a discrete probability space exactly when that finite sum $\sum_{\omega \in \Omega} m(\omega)$ equals $1$.
4. (Series over an enumeration of the sample space) If $e : \mathbb{N} \to \Omega$ is a bijection, then the series of the sequence with $n$-th term $m(e(n))$ converges with sum $1$, and for every event $E$, $P(E)$ is the sum of the series of the sequence whose $n$-th term is $m(e(n))$ if $e(n) \in E$ and $0$ otherwise. Conversely, if $\Omega$ is countably infinite, $e : \mathbb{N} \to \Omega$ is a bijection, $m : \Omega \to \mathbb{R}$ has nonnegative values, and the series of the sequence with $n$-th term $m(e(n))$ has sum $1$, then $(\Omega, m)$ is a discrete probability space.
5. (The probability determines the mass function) If $(\Omega, m)$ and $(\Omega, m')$ are discrete probability spaces on the same sample space with probabilities $P$, $P'$, then $P = P'$ exactly when $m = m'$.
:::

## 직관

동전을 던지거나 주사위를 굴리는 실험에서는 일어날 수 있는 결과를 먼저 모읍니다. 그 모임이 표본공간 $\Omega$이고, 결과마다 "그 결과가 나올 가능성"을 나타내는 $0$ 이상인 수 $m(\omega)$를 붙입니다. 이 수들의 합이 $1$이 되게 붙이면, 어떤 일이 일어날 확률은 그 일에 해당하는 결과들에 붙인 수를 모두 더한 것이 됩니다. "주사위의 눈이 짝수"라는 일은 결과 $2, 4, 6$의 모임, 곧 사건 $\{2, 4, 6\}$이고 그 확률은 $m(2) + m(4) + m(6)$입니다.

전체 무게가 $1$인 모래를 칸마다 나누어 담는 일에 견줄 수 있습니다. 칸이 결과이고, 칸에 담은 모래의 무게가 $m(\omega)$이며, 여러 칸을 묶은 것이 사건이고 그 묶음에 든 모래의 무게가 확률입니다. 모래가 하나도 없는 칸이 있어도 되고(확률이 $0$인 결과), 칸이 끝없이 많아도 됩니다. 다만 이 강의는 칸에 자연수로 번호를 붙일 수 있는 경우, 곧 표본공간이 가산집합인 경우만 다룹니다. 칸이 끝없이 많을 때 "모두 더한 무게"는 칸을 늘어놓는 차례를 쓰지 않는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]으로 정하므로, 어느 칸부터 세든 같습니다.

## 성질의 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (3)"처럼 쓴다. $m$의 값은 $[0, \infty)$의 원소이므로 $m$은 $\Omega$에서 $[0, \infty]$로의 함수이다.

**1의 증명.** $\Omega = \emptyset$이면 음 아닌 합의 (5)에 의해 $\sum_{\omega \in \Omega} m(\omega) = 0 \ne 1$이므로 $\Omega$는 공집합이 아니다. $E \subseteq \Omega$이므로 음 아닌 합의 (3)에 의해 $P(E) \le P(\Omega) = 1$이고, [[extended-nonnegative-reals]]의 (2)의 (iv)에 의해 $P(E)$는 $0$ 이상인 실수이다. $P(\emptyset) = 0$은 음 아닌 합의 (5)의 마지막 문장이다. $\{\omega\}$는 유한집합이므로 음 아닌 합의 (2)의 (i)과 (1)의 (i)에 의해 $P(\{\omega\}) = m(\omega)$이고, 앞의 것에 의해 $0 \le m(\omega) \le 1$이다.

**2의 증명.** 음 아닌 합의 (5)의 첫 문장을 $E$로 제한한 $m$에 쓴 것이다.

**3의 증명.** [[subset-of-finite-set]]의 1에 의해 $E$는 유한집합이고, 음 아닌 합의 (2)의 (i)과 그 항목의 유한집합 위의 합의 정의(값이 모두 실수인 경우)에 의해 $P(E)$는 [[sum-over-a-finite-set]]의 합이다. 둘째 문장은 같은 까닭으로 $\sum_{\omega \in \Omega} m(\omega)$가 두 뜻에서 같은 수이기 때문이다. $\Omega$가 유한집합이면 [[countably-infinite-set|가산]]의 정의에 의해 가산이다.

**4의 증명.** 음 아닌 합의 (10)의 (iv)에 의해 $1 = \sum_{\omega \in \Omega} m(\omega)$는 $n$번째 항이 $m(e(n))$인 $[0, \infty]$의 원소열의 합이다. 이 합이 실수 $1$이므로 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 (3)의 (i)에 의해 그 수열의 급수는 수렴하고 [[sum-of-a-series]]의 뜻의 합이 $1$이다. 사건 $E$에 대해서는 $\omega \in E$이면 $m(\omega)$, 아니면 $0$인 함수 $m_E : \Omega \to [0, \infty)$를 두면 음 아닌 합의 (3)의 셋째 문장에 의해 $P(E) = \sum_{\omega \in \Omega} m_E(\omega)$이고, 같은 논법을 $m_E$에 쓰면($P(E) \le 1$은 실수) 된다. 거꾸로의 문장: 급수의 합이 $1$이므로 같은 항목의 (3)의 (i)과 음 아닌 합의 (10)의 (iv)에 의해 $\sum_{\omega \in \Omega} m(\omega) = 1$이다. $\Omega$는 가산 무한이므로 가산이다.

**5의 증명.** $m = m'$이면 정의에 의해 $P = P'$이다. 거꾸로 $P = P'$이면 (1)에 의해 모든 $\omega$에서 $m(\omega) = P(\{\omega\}) = P'(\{\omega\}) = m'(\omega)$이다.
:::

## 예시와 반례

:::example[확률이 0 인 결과가 있는 표본공간]
$\Omega = \{1, 2, 3\}$이고 $m(1) = 1/2$, $m(2) = 1/2$, $m(3) = 0$이라 합시다. 값이 모두 $0$ 이상이고 유한 합이 $1/2 + 1/2 + 0 = 1$이므로 (3)에 의해 $(\Omega, m)$은 이산 확률공간입니다. 사건 $\{3\}$은 공집합이 아니지만 (2)에 의해 $P(\{3\}) = 0$이고, $P(\{1, 3\}) = 1/2 + 0 = 1/2$입니다. 이렇게 확률이 $0$인 사건이 공집합일 필요는 없습니다.
:::

:::counterexample[값이 0 으로 가도 확률 질량 함수가 아닐 수 있다]
$\Omega = \mathbb{N}$, $m(n) = n^{-1}$이면 값은 모두 $0$보다 크고 $1$ 이하이며 $n$이 커질수록 $0$에 가까워집니다. 그러나 [[harmonic-series-diverges|조화급수의 발산]]의 2에 의해 $n$번째 항이 $n^{-1}$인 수열의 급수는 발산하므로, [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)에 의해 $\sum_{\omega \in \mathbb{N}} m(\omega) = \infty \ne 1$입니다. 그래서 $(\mathbb{N}, m)$은 이산 확률공간이 아닙니다. 어떤 양수를 곱해도 합은 $\infty$로 남습니다(그 항목의 (4)와 [[extended-nonnegative-reals]]의 (4)의 (i)).
:::

## 확인 질문

:::check[$\Omega = \{a, b\}$에서 $m(a) = 0.7$, $m(b) = 0.4$이면 $(\Omega, m)$은 이산 확률공간인가?]
아닙니다. 값은 모두 $0$ 이상이지만 합이 $0.7 + 0.4 = 1.1 \ne 1$이므로 (3)의 둘째 문장에 의해 이산 확률공간이 아닙니다. 값이 하나하나 $1$ 이하라는 것만으로는 부족합니다.
:::

:::check[$P(E) = 1$이면 $E = \Omega$인가?]
그렇지 않을 수 있습니다. 예시 '확률이 0 인 결과가 있는 표본공간'에서 $E = \{1, 2\}$이면 $P(E) = 1/2 + 1/2 = 1$이지만 $E \ne \Omega$입니다. $\Omega - E = \{3\}$의 확률이 $0$이기 때문입니다.
:::
