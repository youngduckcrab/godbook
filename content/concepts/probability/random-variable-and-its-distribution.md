---
title: 확률변수와 그 분포
title_en: Random Variables and Their Distributions
aliases: [확률변수, 분포, 확률변수의 분포, 같은 분포, 지시확률변수, random variable, distribution of a random variable, identically distributed, indicator random variable]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 이산 확률공간 위에서 아무 집합에 값을 갖는 함수 X 가 정하는 사건 {X ∈ B} 와 그 값의 집합 위의 분포 m_X 를 정의하고, 실숫값 함수를 확률변수라 부른다. 분포가 이산 확률공간이라는 것, 분포를 따른다·균등 분포를 따른다·같은 분포를 갖는다는 말의 뜻과 성질, 함수를 합성한 것의 분포, 지시확률변수와 상수인 함수의 분포를 보인다.
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, preimage-and-set-operations, finite-set, number-of-elements-is-unique, countably-infinite-set, operations-on-countable-sets, real-number-arithmetic, order-properties-of-reals, absolute-value, indicator-function, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, uniform-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Random Variables and Sample Spaces 의 Definition 1.1 (p.18), 소절 Distribution Functions 의 Definition 1.2 (p.19), 1.2절 연습문제 14 (p.36); 4.1절 Discrete Conditional Probability, Example 4.13 (p.143), Definition 4.5 (p.144); 5.1절 Important Distributions, 소절 Discrete Uniform Distribution (p.183), 연습문제 1, 2 (p.197)
    checked: original
    note: "출처의 Definition 1.1(p.18)은 실험의 결과를 대문자 X 로 나타내고 이것을 확률변수(random variable)라 부르며, Definition 1.2(p.19)는 확률 질량 함수(출처의 이름은 distribution function)를 'the set of all possible values of X' 인 Ω 위에서 정의한다. 이 항목은 확률변수를 이산 확률공간 위의 실숫값 함수로 정의하고, 출처의 Ω 에 해당하는 값의 집합 X(Ω) 위에 분포 m_X 를 둔다. 출처 4.1절 Example 4.13(p.143)은 C(ω), S(ω) 처럼 확률변수를 표본공간의 원소의 함수로 쓴다. 기호 m_X 는 출처 1.2절 연습문제 14(p.36)가 쓰는 것이고, 그 연습문제는 m_X 가 주어진 X 에서 Y = X + 3 과 Z = X² 의 분포를 묻는다. 예시 '여덟 개의 결과에서 4 까지의 거리'의 φ(X) 의 분포는 그 연습문제와 같은 발상(확률변수의 함수의 분포를 같은 값을 갖는 점의 확률을 모아 구한다)이다. '균등 분포를 따른다'는 출처 5.1절 소절 Discrete Uniform Distribution(p.183)의 'X is uniformly distributed' 에 해당하고, 출처는 그것을 모든 결과가 같은 확률을 갖는 실험의 결과를 나타내는 X 에 대해 말한다. 확인 질문 '$\\Omega = \\{1, \\dots, 6\\}$ 위의 균등 확률공간에서 $\\omega \\le 2$이면 $1$, $3 \\le \\omega \\le 4$이면 $5$, $\\omega \\ge 5$이면 $9$인 확률변수는 균등 분포를 따르는가?'는 출처 5.1절 연습문제 1(p.197, 주어진 확률변수 가운데 균등 분포를 주는 것이 알맞은 것을 고르기)과 연습문제 2(p.197, 무작위로 만든 치환이 균등 분포를 따르는지)처럼 주어진 확률변수가 균등 분포를 따르는지 묻는 같은 종류의 물음이다. '같은 분포를 갖는다'는 출처 Definition 4.5(p.144)가 'have the same distribution' 으로 쓰는 말이다. 분포와 같은 분포를 실숫값이 아닌 함수에도 정의하는 것은 결합분포와 독립을 같은 말로 다루기 위해서이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(Example 4.11 의 확률 0 대목 대조, 경계 경우 확률 0 인 값·상수 함수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 분포와 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 집합 위의 $0$ 이상인 항의 합 $\sum_{x \in A} u(x)$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 함수의 상 $X(\Omega)$와 역상 $X^{-1}(B)$는 [[image-and-preimage|상과 역상]]의 것이고, 합성은 [[function-composition|함수의 합성]]의 것이며, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $\Omega$ 위의 $E$의 지시함수 $\chi_E$는 [[indicator-function|지시함수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고 실수로 본다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**함수가 정하는 사건.** $S$를 집합, $X : \Omega \to S$를 함수라 하자. $B \subseteq S$이면 사건 $X^{-1}(B) = \{\omega \in \Omega : X(\omega) \in B\}$를 $\{X \in B\}$로 쓰고, $x \in S$이면 $\{X \in \{x\}\}$를 $\{X = x\}$로 쓴다. 그 확률을 $P(X \in B) = P(\{X \in B\})$, $P(X = x) = P(\{X = x\})$로 쓴다.

**분포.** $x \in X(\Omega)$에서의 값이 $P(X = x)$인 함수 $m_X : X(\Omega) \to \mathbb{R}$를 $X$의 **분포**(distribution)라 한다. 아래 (2)에 의해 $(X(\Omega), m_X)$는 이산 확률공간이다.

**확률변수.** 함수 $X : \Omega \to \mathbb{R}$를 $(\Omega, m)$ 위의 **확률변수**(random variable)라 한다. $X(\Omega) \subseteq \mathbb{Z}$인 확률변수를 **정수값 확률변수**라 한다. 이 이름은 실숫값 함수에만 쓰고, 분포와 아래의 말들은 값이 아무 집합에 있는 함수에 쓴다.

**분포를 따른다.** $(T, \mu)$가 이산 확률공간이고 $T \subseteq S$라 하자. 함수 $X : \Omega \to S$가 $(T, \mu)$를 **따른다**는 것은 정확히 모든 $x \in T$에서 $P(X = x) = \mu(x)$일 때이다. $T$가 공집합이 아닌 유한집합이고 $X$가 $T$ 위의 균등 분포 $\mu$에 대하여 $(T, \mu)$를 따를 때 "$X$는 $T$ 위의 균등 분포를 따른다"고 한다. $X(\Omega)$가 유한집합이고 $X$가 $X(\Omega)$ 위의 균등 분포를 따를 때 "$X$는 **균등 분포를 따른다**"고 한다.

**같은 분포.** $(\Omega', m')$이 이산 확률공간이고 $P'$이 그 확률이며 $Y : \Omega' \to S$가 함수라 하자. 모든 $x \in S$에서 $P(X = x) = P'(Y = x)$일 때 $X$와 $Y$는 **같은 분포를 갖는다**(identically distributed)고 한다. $(\Omega', m')$은 $(\Omega, m)$과 같아도 된다.

다음이 성립한다. 아래에서 $S$는 집합이고 $X : \Omega \to S$는 함수이며, $(\Omega', m')$, $P'$, $Y : \Omega' \to S$는 위와 같다.

1. (값의 집합과 사건) $X(\Omega)$는 공집합이 아닌 가산집합이다. $x \in S - X(\Omega)$이면 $\{X = x\} = \emptyset$이고 $P(X = x) = 0$이다. $\{X \in S\} = \Omega$이고 $\{X \in \emptyset\} = \emptyset$이다. $B$, $C$가 $S$의 부분집합이면
   $$
   \begin{aligned}
   &\{X \in S - B\} = \Omega - \{X \in B\}, \\
   &\{X \in B \cap C\} \\
   &\quad = \{X \in B\} \cap \{X \in C\}, \\
   &\{X \in B \cup C\} \\
   &\quad = \{X \in B\} \cup \{X \in C\}
   \end{aligned}
   $$
   이고, $B \subseteq C$이면 $\{X \in B\} \subseteq \{X \in C\}$이다.
2. (분포는 확률 질량 함수) 모든 $B \subseteq S$에서
   $$
   P(X \in B) = \sum_{x \in B \cap X(\Omega)} m_X(x)
   $$
   이다. 특히 $m_X$의 값은 $0$ 이상이고 $\sum_{x \in X(\Omega)} m_X(x) = 1$이어서 $(X(\Omega), m_X)$는 이산 확률공간이다. 그 확률을 $P_X$로 쓰면 모든 $B \subseteq S$에서 $P(X \in B) = P_X(B \cap X(\Omega))$이다.
3. (분포를 따르는 함수) $(T, \mu)$가 이산 확률공간이고 $T \subseteq S$라 하자.
   - (i) $X$는 $(X(\Omega), m_X)$를 따른다.
   - (ii) $X$가 $(T, \mu)$를 따르면 $x \in S - T$에서 $P(X = x) = 0$이고, 모든 $B \subseteq S$에서
     $$
     P(X \in B) = \sum_{x \in B \cap T} \mu(x)
     $$
     이다. 특히 $P(X \in T) = 1$이다. 또 $\mu(x) > 0$인 $x \in T$는 $X(\Omega)$의 원소이다.
4. (균등 분포)
   - (i) $X$가 균등 분포를 따르는 것은 정확히 $X(\Omega)$가 유한집합이고 $(X(\Omega), m_X)$가 균등 확률공간일 때이다.
   - (ii) $T$가 $S$의 공집합이 아닌 유한 부분집합이고 $X$가 $T$ 위의 균등 분포를 따르면, 모든 $B \subseteq S$에서 $B \cap T$는 유한집합이고 $P(X \in B) = |B \cap T|/|T|$이다. 이에 더해 모든 $\omega \in \Omega$에서 $m(\omega) > 0$이면 $X(\Omega) = T$이고 $X$는 균등 분포를 따른다.
5. (같은 분포)
   - (i) $X$와 $Y$가 같은 분포를 갖는 것은 정확히 모든 $B \subseteq S$에서 $P(X \in B) = P'(Y \in B)$일 때이고, 또 정확히 $Y$가 $(X(\Omega), m_X)$를 따를 때이다.
   - (ii) $(T, \mu)$가 이산 확률공간이고 $T \subseteq S$이며 $X$가 $(T, \mu)$를 따르면, $Y$가 $(T, \mu)$를 따르는 것은 정확히 $X$와 $Y$가 같은 분포를 가질 때이다.
6. (함수를 합성한 것의 분포) $S'$이 집합이고 $\varphi : S \to S'$이 함수이면 합성 $\varphi \circ X : \Omega \to S'$을 $\varphi(X)$로 쓴다. $\varphi(X)(\Omega) = \varphi(X(\Omega))$이고, $B' \subseteq S'$이면 $\{\varphi(X) \in B'\} = \{X \in \varphi^{-1}(B')\}$이며, $y \in S'$이면
   $$
   \begin{aligned}
   &P(\varphi(X) = y) \\
   &\quad = \sum_{x \in X(\Omega) \cap \varphi^{-1}(\{y\})} m_X(x)
   \end{aligned}
   $$
   이다. $X$와 $Y$가 같은 분포를 가지면 $\varphi(X)$와 $\varphi(Y)$도 같은 분포를 갖는다.
7. (지시확률변수) $E$가 사건이면 $\Omega$ 위의 $E$의 지시함수 $\chi_E$는 확률변수이고, $\chi_E(\Omega) \subseteq \{0, 1\}$, $\{\chi_E = 1\} = E$, $\{\chi_E = 0\} = \Omega - E$, $P(\chi_E = 1) = P(E)$, $P(\chi_E = 0) = 1 - P(E)$이다. 이 확률변수를 $E$의 **지시확률변수**(indicator random variable)라 한다. 거꾸로 $Z$가 $Z(\Omega) \subseteq \{0, 1\}$인 확률변수이면 $Z = \chi_{\{Z = 1\}}$이다.
8. (상수인 함수) $c \in S$이고 모든 $\omega \in \Omega$에서 $X(\omega) = c$이면 $X(\Omega) = \{c\}$이고 $m_X(c) = 1$이며 $X$는 균등 분포를 따른다. 또 $c \in S$이고 $Y$가 모든 $\omega' \in \Omega'$에서 $Y(\omega') = c$인 함수이면, $X$(상수라고 가정하지 않는다)와 $Y$가 같은 분포를 갖는 것은 정확히 $P(X = c) = 1$일 때이다.
:::

:::english
Discrete probability spaces, events, the probability $P$, and probability mass functions are as in the entry on discrete probability spaces, and the uniform distribution and uniform probability spaces are as in the entry on the uniform distribution. The sum $\sum_{x \in A} u(x)$ of nonnegative terms over a set is as in the entry of that name. The image $X(\Omega)$ and preimage $X^{-1}(B)$ are as in the entry on images and preimages, composition is as in the entry on composition of functions, and countability is as in the entry on countably infinite sets. The indicator function $\chi_E$ on $\Omega$ of $E$ is as in the entry on indicator functions. The number of elements $|A|$ is as in the entry on uniqueness of the number of elements and is regarded as a real number. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

**Events determined by a function.** Let $S$ be a set and $X : \Omega \to S$ a function. For $B \subseteq S$ the event $X^{-1}(B) = \{\omega \in \Omega : X(\omega) \in B\}$ is written $\{X \in B\}$, and for $x \in S$ the event $\{X \in \{x\}\}$ is written $\{X = x\}$. Their probabilities are written $P(X \in B) = P(\{X \in B\})$ and $P(X = x) = P(\{X = x\})$.

**Distribution.** The function $m_X : X(\Omega) \to \mathbb{R}$ whose value at $x \in X(\Omega)$ is $P(X = x)$ is called the **distribution** of $X$. By (2) below, $(X(\Omega), m_X)$ is a discrete probability space.

**Random variables.** A function $X : \Omega \to \mathbb{R}$ is called a **random variable** on $(\Omega, m)$. A random variable with $X(\Omega) \subseteq \mathbb{Z}$ is called an **integer-valued random variable**. This name is used only for real-valued functions; the distribution and the terms below are used for functions with values in any set.

**Having a given distribution.** Let $(T, \mu)$ be a discrete probability space with $T \subseteq S$. A function $X : \Omega \to S$ **has distribution** $(T, \mu)$ exactly when $P(X = x) = \mu(x)$ for all $x \in T$. When $T$ is a nonempty finite set and $X$ has distribution $(T, \mu)$ for the uniform distribution $\mu$ on $T$, we say "$X$ is uniformly distributed on $T$". When $X(\Omega)$ is a finite set and $X$ is uniformly distributed on $X(\Omega)$, we say "$X$ is **uniformly distributed**".

**Same distribution.** Let $(\Omega', m')$ be a discrete probability space with probability $P'$, and $Y : \Omega' \to S$ a function. When $P(X = x) = P'(Y = x)$ for all $x \in S$, $X$ and $Y$ are said to be **identically distributed** (to have the same distribution). $(\Omega', m')$ may be equal to $(\Omega, m)$.

The following hold. Below, $S$ is a set, $X : \Omega \to S$ is a function, and $(\Omega', m')$, $P'$, $Y : \Omega' \to S$ are as above.

1. (Set of values and events) $X(\Omega)$ is a nonempty countable set. If $x \in S - X(\Omega)$, then $\{X = x\} = \emptyset$ and $P(X = x) = 0$. $\{X \in S\} = \Omega$ and $\{X \in \emptyset\} = \emptyset$. If $B$, $C$ are subsets of $S$, then
   $$
   \begin{aligned}
   &\{X \in S - B\} = \Omega - \{X \in B\}, \\
   &\{X \in B \cap C\} \\
   &\quad = \{X \in B\} \cap \{X \in C\}, \\
   &\{X \in B \cup C\} \\
   &\quad = \{X \in B\} \cup \{X \in C\},
   \end{aligned}
   $$
   and if $B \subseteq C$, then $\{X \in B\} \subseteq \{X \in C\}$.
2. (The distribution is a probability mass function) For all $B \subseteq S$,
   $$
   P(X \in B) = \sum_{x \in B \cap X(\Omega)} m_X(x).
   $$
   In particular the values of $m_X$ are nonnegative and $\sum_{x \in X(\Omega)} m_X(x) = 1$, so $(X(\Omega), m_X)$ is a discrete probability space. Writing $P_X$ for its probability, $P(X \in B) = P_X(B \cap X(\Omega))$ for all $B \subseteq S$.
3. (Functions with a given distribution) Let $(T, \mu)$ be a discrete probability space with $T \subseteq S$.
   - (i) $X$ has distribution $(X(\Omega), m_X)$.
   - (ii) If $X$ has distribution $(T, \mu)$, then $P(X = x) = 0$ for $x \in S - T$, and for all $B \subseteq S$,
     $$
     P(X \in B) = \sum_{x \in B \cap T} \mu(x).
     $$
     In particular $P(X \in T) = 1$. Moreover, every $x \in T$ with $\mu(x) > 0$ belongs to $X(\Omega)$.
4. (Uniform distribution)
   - (i) $X$ is uniformly distributed exactly when $X(\Omega)$ is a finite set and $(X(\Omega), m_X)$ is a uniform probability space.
   - (ii) If $T$ is a nonempty finite subset of $S$ and $X$ is uniformly distributed on $T$, then for all $B \subseteq S$, $B \cap T$ is a finite set and $P(X \in B) = |B \cap T|/|T|$. If moreover $m(\omega) > 0$ for all $\omega \in \Omega$, then $X(\Omega) = T$ and $X$ is uniformly distributed.
5. (Same distribution)
   - (i) $X$ and $Y$ are identically distributed exactly when $P(X \in B) = P'(Y \in B)$ for all $B \subseteq S$, and also exactly when $Y$ has distribution $(X(\Omega), m_X)$.
   - (ii) If $(T, \mu)$ is a discrete probability space with $T \subseteq S$ and $X$ has distribution $(T, \mu)$, then $Y$ has distribution $(T, \mu)$ exactly when $X$ and $Y$ are identically distributed.
6. (Distribution of a composite) If $S'$ is a set and $\varphi : S \to S'$ a function, the composite $\varphi \circ X : \Omega \to S'$ is written $\varphi(X)$. Then $\varphi(X)(\Omega) = \varphi(X(\Omega))$; for $B' \subseteq S'$, $\{\varphi(X) \in B'\} = \{X \in \varphi^{-1}(B')\}$; and for $y \in S'$,
   $$
   \begin{aligned}
   &P(\varphi(X) = y) \\
   &\quad = \sum_{x \in X(\Omega) \cap \varphi^{-1}(\{y\})} m_X(x).
   \end{aligned}
   $$
   If $X$ and $Y$ are identically distributed, so are $\varphi(X)$ and $\varphi(Y)$.
7. (Indicator random variables) If $E$ is an event, the indicator function $\chi_E$ on $\Omega$ of $E$ is a random variable with $\chi_E(\Omega) \subseteq \{0, 1\}$, $\{\chi_E = 1\} = E$, $\{\chi_E = 0\} = \Omega - E$, $P(\chi_E = 1) = P(E)$, and $P(\chi_E = 0) = 1 - P(E)$. This random variable is called the **indicator random variable** of $E$. Conversely, if $Z$ is a random variable with $Z(\Omega) \subseteq \{0, 1\}$, then $Z = \chi_{\{Z = 1\}}$.
8. (Constant functions) If $c \in S$ and $X(\omega) = c$ for all $\omega \in \Omega$, then $X(\Omega) = \{c\}$, $m_X(c) = 1$, and $X$ is uniformly distributed. Also, if $c \in S$ and $Y$ is the function with $Y(\omega') = c$ for all $\omega' \in \Omega'$, then $X$ (not assumed constant) and $Y$ are identically distributed exactly when $P(X = c) = 1$.
:::

## 직관

동전을 세 번 던지는 실험에서 "앞면의 개수"는 결과마다 수 하나를 정합니다. 결과 하나하나보다 이 수에 관심이 있을 때가 많으므로, 결과의 집합 $\Omega$ 위의 함수를 확률변수라 부르고 "그 값이 $x$일 확률"을 모아 놓은 것을 분포라 합니다. 비유하자면 학생 한 명을 무작위로 뽑는 실험에서 확률변수는 "뽑힌 학생의 키"이고, 분포는 "키가 몇인 학생이 얼마의 비율로 있는가"를 적은 표입니다. 표의 칸은 학생이 아니라 키의 값이므로, 분포는 값의 집합 $X(\Omega)$ 위의 함수입니다.

같은 표를 갖는 두 확률변수는 서로 다른 함수일 수 있습니다. 확률로 묻는 질문 가운데 $X$ 하나만 쓰는 것($X$가 어떤 집합에 들 확률)은 표만으로 답이 정해지므로((5)의 (i)), 그런 질문에서는 $X$를 같은 분포를 갖는 다른 함수로 바꾸어도 됩니다. 확률이 $0$인 결과가 있으면 값의 집합에 확률이 $0$인 값이 끼어들 수 있어서, "분포를 따른다"는 말은 값의 집합을 따지지 않고 정해진 값마다의 확률로 정합니다.

## 성질의 증명

:::proof
[[discrete-probability-space|이산 확률공간]]의 번호를 "이산 확률공간의 (1)"처럼, [[properties-of-probability|확률의 기본 성질]]의 번호를 "기본 성질의 (1)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (3)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다. 확률의 값은 $0$ 이상인 실수이므로(이산 확률공간의 (1)) 그 합은 합 항목의 합이다.

**1의 증명.** $\Omega$는 가산집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i)에 의해 $X(\Omega)$는 가산이다. 이산 확률공간의 (1)에 의해 $\Omega$에는 원소 $\omega$가 있고 $X(\omega) \in X(\Omega)$이므로 $X(\Omega)$는 공집합이 아니다. $x \in S - X(\Omega)$일 때 $\omega \in \{X = x\}$이면 $x = X(\omega) \in X(\Omega)$가 되어 모순이므로 $\{X = x\} = \emptyset$이고, 이산 확률공간의 (1)에 의해 $P(X = x) = 0$이다. 나머지 등식과 포함은 [[preimage-and-set-operations|역상과 집합의 연산]]의 (7), (3), (1)의 (v)와 (iv)를 $X$에 쓴 것이다.

**2의 증명.** $B \subseteq S$라 하자. $\omega \in \{X \in B\}$이면 $X(\omega)$는 $B \cap X(\Omega)$의 원소이므로, $\omega$에 $X(\omega)$를 대응시키는 함수 $p : \{X \in B\} \to B \cap X(\Omega)$가 있다. $x \in B \cap X(\Omega)$ 위의 $p$의 섬유 $\{\omega \in \{X \in B\} : X(\omega) = x\}$는 $\{X = x\}$이다($X(\omega) = x$이면 $x \in B$이므로 $\omega \in \{X \in B\}$이다). 합의 (8)에 의해
$$
\begin{aligned}
P(X \in B) &= \sum_{\omega \in \{X \in B\}} m(\omega) \\
&= \sum_{x \in B \cap X(\Omega)} \sum_{\omega \in \{X = x\}} m(\omega) \\
&= \sum_{x \in B \cap X(\Omega)} m_X(x)
\end{aligned}
$$
이다. $B = S$이면 (1)에 의해 왼쪽은 $P(\Omega) = 1$이고 $S \cap X(\Omega) = X(\Omega)$이다. $m_X$의 값은 확률이므로 $0$ 이상이고, (1)에 의해 $X(\Omega)$는 가산이므로 $(X(\Omega), m_X)$는 이산 확률공간이다. 그 확률의 정의에 의해 $P_X(B \cap X(\Omega)) = \sum_{x \in B \cap X(\Omega)} m_X(x)$이다.

**3의 증명.** (i) $x \in X(\Omega)$에서 $m_X(x) = P(X = x)$인 것은 $m_X$의 정의이다.

(ii) $x \in S$에서의 값이 $P(X = x)$인 함수 $g : S \to [0, \infty)$를 생각하자. $g$는 $X(\Omega)$ 위에서 $m_X$와 같고, 가정에 의해 $T$ 위에서 $\mu$와 같다. $x \in T - X(\Omega)$이면 (1)에 의해 $\mu(x) = g(x) = 0$이므로, 합의 (3)의 등호 부분과 (2)에 의해
$$
\begin{aligned}
1 &= \sum_{x \in T} \mu(x) = \sum_{x \in T \cap X(\Omega)} m_X(x) \\
&= P(X \in T)
\end{aligned}
$$
이다. 첫 등호는 $(T, \mu)$가 이산 확률공간이라는 것이다. (1)과 기본 성질의 (2)에 의해 $P(X \in S - T) = 1 - 1 = 0$이고, $x \in S - T$이면 (1)에 의해 $\{X = x\} \subseteq \{X \in S - T\}$이므로 기본 성질의 (1)과 이산 확률공간의 (1)에 의해 $0 \le P(X = x) \le 0$, 곧 $g(x) = 0$이다. 이제 $B \subseteq S$라 하고 $U = (B \cap T) \cup (B \cap X(\Omega))$로 두자. $U - (B \cap X(\Omega))$의 원소는 $T - X(\Omega)$에 들어 (1)에 의해 $g$의 값이 $0$이고, $U - (B \cap T)$의 원소는 $S - T$에 들어 방금 보인 것에 의해 $g$의 값이 $0$이다. 합의 (3)의 등호 부분을 두 번 쓰면
$$
\begin{aligned}
\sum_{x \in B \cap X(\Omega)} m_X(x) &= \sum_{x \in U} g(x) \\
&= \sum_{x \in B \cap T} \mu(x)
\end{aligned}
$$
이고, 왼쪽은 (2)에 의해 $P(X \in B)$이다. 마지막으로 $x \in T$이고 $\mu(x) > 0$이면 $P(X = x) = \mu(x) > 0$이므로 $\{X = x\} \ne \emptyset$이고(이산 확률공간의 (1)의 $P(\emptyset) = 0$), $X(\omega) = x$인 $\omega$가 있어 $x \in X(\Omega)$이다.

**4의 증명.** (i) $X(\Omega)$가 유한집합이면 (1)에 의해 공집합이 아니므로 그 위의 균등 분포 $\mu$가 정해지고, $\mu(x) = 1/|X(\Omega)|$이다. $X$가 $(X(\Omega), \mu)$를 따른다는 것은 모든 $x \in X(\Omega)$에서 $m_X(x) = P(X = x) = 1/|X(\Omega)|$라는 것, 곧 $m_X$가 $X(\Omega)$ 위의 균등 분포라는 것이다. 이것은 $(X(\Omega), m_X)$가 균등 확률공간이라는 것과 같다.

(ii) $T$ 위의 균등 분포를 $\mu$라 하자. $B \cap T$는 균등 확률공간 $(T, \mu)$의 사건이므로 [[uniform-distribution|균등 분포]]의 (2)에 의해 유한집합이고, (3)의 (ii)와 $(T, \mu)$의 확률의 정의, 균등 분포의 (2)에 의해 $P(X \in B) = \sum_{x \in B \cap T} \mu(x) = |B \cap T|/|T|$이다. 이제 모든 $\omega$에서 $m(\omega) > 0$이라 하자. $\omega \in \Omega$이면 $\{\omega\} \subseteq \{X = X(\omega)\}$이므로 이산 확률공간의 (1)과 기본 성질의 (1)에 의해 $P(X = X(\omega)) \ge m(\omega) > 0$이고, (3)의 (ii)에 의해 $X(\omega) \in T$이다. 그래서 $X(\Omega) \subseteq T$이다. 거꾸로 $x \in T$이면 $\mu(x) = 1/|T| > 0$이므로 (3)의 (ii)에 의해 $x \in X(\Omega)$이다. 따라서 $X(\Omega) = T$이고, $X$는 $X(\Omega)$ 위의 균등 분포를 따른다.

**5의 증명.** (i) 모든 $B \subseteq S$에서 $P(X \in B) = P'(Y \in B)$이면 $B = \{x\}$로 두어 같은 분포를 얻는다. $X$와 $Y$가 같은 분포를 가지면 모든 $x \in X(\Omega)$에서 $P'(Y = x) = P(X = x) = m_X(x)$이므로 $Y$는 $(X(\Omega), m_X)$를 따른다. $Y$가 $(X(\Omega), m_X)$를 따르면, (3)의 (ii)를 $Y$에 쓰고 (2)를 $X$에 쓰면 모든 $B \subseteq S$에서
$$
\begin{aligned}
P'(Y \in B) &= \sum_{x \in B \cap X(\Omega)} m_X(x) \\
&= P(X \in B)
\end{aligned}
$$
이다. 세 조건이 차례로 다음 것을 이끌므로 모두 같다.

(ii) $Y$가 $(T, \mu)$를 따르면, $x \in T$에서 $P'(Y = x) = \mu(x) = P(X = x)$이고, $x \in S - T$에서 (3)의 (ii)를 $X$와 $Y$에 쓰면 $P'(Y = x) = 0 = P(X = x)$이다. 거꾸로 같은 분포를 가지면 $x \in T$에서 $P'(Y = x) = P(X = x) = \mu(x)$이다.

**6의 증명.** $\varphi(X)(\Omega) = \varphi(X(\Omega))$와 $(\varphi \circ X)^{-1}(B') = X^{-1}(\varphi^{-1}(B'))$는 역상과 집합의 연산의 (4)이다. $B' = \{y\}$로 두고 (2)를 $B = \varphi^{-1}(\{y\})$에 쓰면 확률의 식을 얻는다($B \cap X(\Omega) = X(\Omega) \cap \varphi^{-1}(\{y\})$). $X$와 $Y$가 같은 분포를 가지면 $y \in S'$에서 (5)의 (i)에 의해
$$
\begin{aligned}
P(\varphi(X) = y) &= P(X \in \varphi^{-1}(\{y\})) \\
&= P'(Y \in \varphi^{-1}(\{y\})) \\
&= P'(\varphi(Y) = y)
\end{aligned}
$$
이다.

**7의 증명.** [[indicator-function|지시함수]]의 (1)에 의해 $\chi_E(\omega)$는 $0$이거나 $1$이고, $\chi_E(\omega) = 1$인 것은 정확히 $\omega \in E$일 때, $\chi_E(\omega) = 0$인 것은 정확히 $\omega \notin E$일 때이다. 그래서 $\chi_E(\Omega) \subseteq \{0, 1\}$, $\{\chi_E = 1\} = E$, $\{\chi_E = 0\} = \Omega - E$이고, 기본 성질의 (2)에 의해 $P(\chi_E = 0) = 1 - P(E)$이다. 거꾸로 $F = \{Z = 1\}$로 두자. $\omega \in F$이면 $Z(\omega) = 1 = \chi_F(\omega)$이다. $\omega \notin F$이면 $Z(\omega) \in \{0, 1\}$이고 $Z(\omega) \ne 1$이므로 $Z(\omega) = 0 = \chi_F(\omega)$이다. 모든 점에서 값이 같으므로 [[function]]에 의해 $Z = \chi_F$이다.

**8의 증명.** $X(\Omega) = \{X(\omega) : \omega \in \Omega\}$이고 $\Omega$는 공집합이 아니므로 $X(\Omega) = \{c\}$이다. $\{X = c\} = \Omega$이므로 $m_X(c) = P(\Omega) = 1 = 1/|\{c\}|$이고, (4)의 (i)과 균등 분포의 정의에 의해 $X$는 균등 분포를 따른다. 둘째 문장: 같은 까닭으로 $P'(Y = c) = 1$이고 (1)에 의해 $x \ne c$이면 $P'(Y = x) = 0$이다. 같은 분포를 가지면 $P(X = c) = P'(Y = c) = 1$이다. 거꾸로 $P(X = c) = 1$이면 $x \in S$, $x \ne c$에서 $\{X = x\} \subseteq \Omega - \{X = c\}$이므로 기본 성질의 (1), (2)에 의해 $0 \le P(X = x) \le 1 - 1 = 0$이고, 모든 $x \in S$에서 $P(X = x) = P'(Y = x)$이다.
:::

## 예시와 반례

:::example[여덟 개의 결과에서 4 까지의 거리]
$\Omega = \{1, \dots, 8\}$ 위의 균등 확률공간에서 $X(\omega) = |\omega - 4|$인 확률변수를 생각합시다. 값은 $\omega = 1, \dots, 8$에서 차례로 $3, 2, 1, 0, 1, 2, 3, 4$이므로 $X(\Omega) = \{0, 1, 2, 3, 4\}$이고, [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
\begin{aligned}
&m_X(0) = m_X(4) = 1/8, \\
&m_X(1) = m_X(2) = m_X(3) = 2/8
\end{aligned}
$$
입니다. 다섯 값의 합은 $8/8 = 1$로 (2)와 맞습니다. $\varphi(x) = \min\{x, 2\}$인 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 (6)을 쓰면 $\varphi(X)$의 값은 $0, 1, 2$이고
$$
\begin{aligned}
&P(\varphi(X) = 2) \\
&\quad = m_X(2) + m_X(3) + m_X(4) \\
&\quad = 5/8
\end{aligned}
$$
이며 $P(\varphi(X) = 0) = 1/8$, $P(\varphi(X) = 1) = 2/8$입니다. $X$는 균등 분포를 따르지 않습니다($m_X(0) \ne m_X(1)$).
:::

:::example[서로 다른 두 함수가 같은 분포를 갖는 예]
$\Omega = \{1, \dots, 10\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = 11 - \omega$라 합시다. 정수 $k$가 $1 \le k \le 10$이면 $11 - k$도 $1$ 이상 $10$ 이하인 정수이고 $Y(\omega) = k$인 것은 정확히 $\omega = 11 - k$일 때이므로, $Y(\Omega) = \{1, \dots, 10\}$이고 $\{Y = k\} = \{11 - k\}$의 확률은 $1/10$입니다. $X$도 마찬가지로 $P(X = k) = 1/10$이고, $\{1, \dots, 10\}$ 밖의 실수 $x$에서는 (1)에 의해 두 확률이 모두 $0$입니다. 그래서 $X$와 $Y$는 같은 분포를 갖고 둘 다 균등 분포를 따르지만, $11 - \omega = \omega$인 정수 $\omega$는 없으므로 모든 결과에서 $X(\omega) \ne Y(\omega)$입니다.
:::

:::counterexample[값의 집합이 다른데 분포가 같은 예]
$\Omega = \{1, 2\}$에서 $m(1) = 1$, $m(2) = 0$이라 하면 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\Omega, m)$은 이산 확률공간입니다. $X(\omega) = \omega$인 확률변수는 $X(\Omega) = \{1, 2\}$이고 $m_X(1) = 1$, $m_X(2) = 0$입니다. $P(X = 1) = 1$이므로 (8)에 의해 $X$는 상수 $1$인 함수와 같은 분포를 갖고, $X$는 $\{1\}$ 위의 균등 분포를 따릅니다. 그러나 $m_X(1) \ne m_X(2)$이므로 $(X(\Omega), m_X)$는 균등 확률공간이 아니고, $X$는 "균등 분포를 따른다"의 뜻으로는 균등 분포를 따르지 않습니다. (4)의 (ii)에서 모든 질량이 양수라는 가정은 이런 경우를 막습니다.
:::

## 확인 질문

:::check[$\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 $\omega \le 2$이면 $1$, $3 \le \omega \le 4$이면 $5$, $\omega \ge 5$이면 $9$인 확률변수는 균등 분포를 따르는가?]
따릅니다. 값의 집합은 $\{1, 5, 9\}$이고 세 사건 $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$의 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 모두 $2/6 = 1/3$이므로, 분포는 $\{1, 5, 9\}$ 위의 균등 분포입니다.
:::

:::check[사건 $E$의 지시확률변수가 균등 분포를 따르는 것은 언제인가?]
$E = \emptyset$이거나 $E = \Omega$이거나 $P(E) = 1/2$일 때입니다. $E = \emptyset$이면 $\chi_E$는 상수 $0$, $E = \Omega$이면 상수 $1$이어서 (8)에 의해 균등 분포를 따릅니다. 그 밖에는 $E$와 $\Omega - E$가 둘 다 공집합이 아니므로 값의 집합이 $\{0, 1\}$이고, (7)에 의해 $P(\chi_E = 1) = P(E)$, $P(\chi_E = 0) = 1 - P(E)$이므로 균등 분포를 따르는 것은 정확히 $P(E) = 1/2$일 때입니다.
:::
