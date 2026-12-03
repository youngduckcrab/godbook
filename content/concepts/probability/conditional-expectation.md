---
title: 조건부 기댓값
title_en: Conditional Expectation
aliases: [사건이 주어졌을 때의 기댓값, 전기댓값 공식, 전체 기댓값의 법칙, conditional expectation given an event, law of total expectation]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: P(F) > 0 인 사건 F 가 주어졌을 때 확률변수 X 의 조건부 기댓값 𝔼(X | F) 를 조건부 확률공간 (Ω, m(· | F)) 위의 기댓값으로 정의한다. 𝔼(X | F) = 𝔼(Xχ_F)/P(F) 이고 조건부 분포로 구할 수 있으며, 표본공간을 유한·가산 개의 조각이나 함수의 값으로 나누면 𝔼(X) 는 조각마다 P(A_i)𝔼(X | A_i) 를 더한 것이다(전기댓값 공식). X 와 χ_F 가 독립이면 𝔼(X | F) = 𝔼(X) 이다.
requires: [set, function, real-number-arithmetic, extended-nonnegative-reals, sequence-of-sets, finite-sum-of-reals, series-in-extended-nonnegative-reals, sum-of-a-series, absolute-convergence, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, uniform-distribution, conditional-probability, law-of-total-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, expectation-of-product-of-independent, discrete-probability-space-examples, harmonic-series-diverges, tail-sum-formula-for-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, 소절 Conditional Expectation 의 Definition 6.2, Theorem 6.5 (p.239–240), Example 6.14 (p.240), 소절 Martingales 의 Example 6.15 (p.241)
    checked: original
    note: "출처 Definition 6.2(p.239)는 사건 F 와 값이 x_1, x_2, … 인 확률변수 X 에 대해 조건부 기댓값을 E(X|F) = Σ_j x_j P(X = x_j | F) 로 정의하고, P(F) > 0 이라는 조건과 이 합이 수렴하는 조건을 적지 않는다. 이 항목은 P(F) > 0 일 때만 조건부 확률공간 (Ω, m(· | F)) 위의 기댓값으로 정의하고, 출처의 식은 (2)로 증명한다. 출처 Theorem 6.5(p.239–240)는 서로소이고 합집합이 Ω 인 사건 F_1, …, F_r 에 대해 E(X) = Σ_j E(X|F_j)P(F_j) 를 진술하는데, P(F_j) > 0 과 X 의 기댓값이 있다는 가정을 적지 않고, 증명(p.240)은 두 첨자의 합의 차례를 바꾸고 그것이 왜 되는지는 적지 않는다. 이 항목의 (4)는 P(A_i) = 0 인 조각의 항을 0 으로 두고, 차례 바꾸기를 절대합가능한 함수의 조각 나누기로 정당화하며, 가산 개의 조각과 함수의 값으로 나눈 조각으로 늘렸다(law-of-total-probability 의 (4)–(6)과 같은 세 꼴). 출처 Example 6.14(p.240)는 크랩스 한 판의 굴림 수 T 의 기댓값 557/165 를 첫 굴림의 값으로 나눈 Theorem 6.5 로 구하고, Example 6.15(p.241)는 E(S_n | S_{n−1} = a, …, S_1 = r) = a 로 공정한 게임(마팅게일)을 설명한다. (1)의 𝔼(X | F) = 𝔼(Xχ_F)/P(F), (3), (5)는 이 사이트가 덧붙였다. 예시 '두 주사위의 합을 첫 주사위로 나누기'는 출처 Example 6.14 가 첫 굴림의 값으로 나누어 Theorem 6.5 를 쓰는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(수치 161/36·253/365 재계산, 초기하분포의 두 원소 확률 (5)(iii)을 6단원을 위해 진술에 더함). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 조건부 확률 $P(E \mid F)$와 조건부 확률 질량 함수 $m(\cdot \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 확률변수, 함수가 정하는 사건 $\{X = x\}$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것, $|X|$는 [[expectation|기댓값]]의 것이다. 확률변수의 곱 $XY$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이고, 두 함수의 독립은 [[independent-random-variables|확률변수의 독립]]의 것이다. $[0, \infty]$와 그 계산은 [[extended-nonnegative-reals]]의 것이고, 집합 위의 $0$ 이상인 항의 합과 절대합가능한 함수의 합은 [[sum-of-nonnegative-terms-over-a-set]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. 집합열, 서로소, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이고, $X$, $Y$는 그 위의 확률변수이다.

**조건부 기댓값.** $F$를 $P(F) > 0$인 사건이라 하자. [[conditional-probability|조건부 확률]]의 (1)에 의해 $(\Omega, m(\cdot \mid F))$는 이산 확률공간이고, 그 확률은 사건 $E$에서의 값이 $P(E \mid F)$인 함수이다. $(\Omega, m)$ 위의 확률변수는 $(\Omega, m(\cdot \mid F))$ 위의 확률변수이기도 하다. 이 이산 확률공간 위의 기댓값을 $\mathbb{E}(\cdot \mid F)$로 쓴다. 곧 $X$가 $0$ 이상이면
$$
\mathbb{E}(X \mid F) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega \mid F)
$$
이고 이것은 $[0, \infty]$의 원소이다. $X$가 $(\Omega, m(\cdot \mid F))$ 위에서 기댓값이 있을 때, 곧 $\mathbb{E}(|X| \mid F) < \infty$일 때 $X$는 **$F$가 주어졌을 때 조건부 기댓값이 있다**고 하고, 그 기댓값인 실수 $\sum_{\omega \in \Omega} X(\omega)\,m(\omega \mid F)$를 $\mathbb{E}(X \mid F)$로 쓴다. $\mathbb{E}(X \mid F)$를 $F$가 주어졌을 때 $X$의 **조건부 기댓값**(conditional expectation of $X$ given $F$)이라 한다. $P(F) = 0$인 사건 $F$에 대해서는 $\mathbb{E}(X \mid F)$를 정하지 않는다.

다음이 성립한다. (1)–(3), (5)에서 $F$는 $P(F) > 0$인 사건이다.

1. ($F$ 위의 값으로 쓰기) $\omega$에서의 값이 $X(\omega)\,\chi_F(\omega)$인 확률변수 $X \chi_F$를 생각하자.
   - (i) $X$가 $0$ 이상이면 $[0, \infty]$에서 $P(F)\,\mathbb{E}(X \mid F) = \mathbb{E}(X \chi_F)$이고, $\mathbb{E}(X \mid F) = P(F)^{-1}\,\mathbb{E}(X \chi_F)$이다.
   - (ii) $X$가 $F$가 주어졌을 때 조건부 기댓값이 있는 것은 정확히 $X \chi_F$의 기댓값이 있을 때이고, 이때 $\mathbb{E}(X \mid F) = \mathbb{E}(X \chi_F)/P(F)$이다. 특히 $X$의 기댓값이 있으면 $X$는 $F$가 주어졌을 때 조건부 기댓값이 있다.
   - (iii) 모든 $\omega \in F$에서 $X(\omega) = Y(\omega)$라 하자. $X$, $Y$가 $0$ 이상이면 $\mathbb{E}(X \mid F) = \mathbb{E}(Y \mid F)$이다. $X$가 $F$가 주어졌을 때 조건부 기댓값이 있는 것은 정확히 $Y$가 그럴 때이고, 이때 $\mathbb{E}(X \mid F) = \mathbb{E}(Y \mid F)$이다.
2. (조건부 분포로 구하기) $X$가 $0$ 이상이면
   $$
   \begin{aligned}
   &\mathbb{E}(X \mid F) \\
   &\quad= \sum_{x \in X(\Omega)} x\,P(X = x \mid F)
   \end{aligned}
   $$
   이다. $X$가 $F$가 주어졌을 때 조건부 기댓값이 있는 것은 정확히 $\sum_{x \in X(\Omega)} |x|\,P(X = x \mid F) < \infty$일 때이고, 이때 $\mathbb{E}(X \mid F)$는 $x$에서의 값이 $x\,P(X = x \mid F)$인 함수의 $X(\Omega)$ 위의 합이다.
3. (기댓값의 성질) $E$가 사건이면 $\mathbb{E}(\chi_E \mid F) = P(E \mid F)$이다. $c$가 실수이고 모든 값이 $c$인 확률변수를 $Z$라 하면 $\mathbb{E}(Z \mid F) = c$이다. $X$와 $Y$가 $F$가 주어졌을 때 조건부 기댓값이 있으면 $cX + Y$도 그렇고 $\mathbb{E}(cX + Y \mid F) = c\,\mathbb{E}(X \mid F) + \mathbb{E}(Y \mid F)$이다. 여기서 $cX + Y$는 [[linearity-of-expectation|기댓값의 선형성]]의 것이다.
4. (전기댓값 공식)
   - (i) (함수의 값으로 나눈 조각) $I$를 집합, $p : \Omega \to I$를 함수라 하고 $i \in I$마다 $A_i = \{\omega \in \Omega : p(\omega) = i\}$로 두자. $P(A_i) > 0$인 $i$와 $0$ 이상인 $X$, 또는 $P(A_i) > 0$인 $i$와 $A_i$가 주어졌을 때 조건부 기댓값이 있는 $X$에 대해서는 $d_i = P(A_i)\,\mathbb{E}(X \mid A_i)$, $P(A_i) = 0$이면 $d_i = 0$으로 둔다. $X$가 $0$ 이상이면 모든 $i \in I$에서 $d_i = \mathbb{E}(X \chi_{A_i})$이고 $[0, \infty]$에서 $\mathbb{E}(X) = \sum_{i \in I} d_i$이다. $X$의 기댓값이 있으면 $P(A_i) > 0$인 모든 $i$에서 $X$는 $A_i$가 주어졌을 때 조건부 기댓값이 있고, 모든 $i \in I$에서 $d_i = \mathbb{E}(X \chi_{A_i})$이며, $i$에서의 값이 $d_i$인 함수는 $I$ 위에서 절대합가능하고 $\mathbb{E}(X) = \sum_{i \in I} d_i$이다.
   - (ii) (유한 개의 조각) $N$을 자연수, $(A_n)$을 $\Omega$의 집합열이라 하고, $1 \le n \le N$, $1 \le k \le N$, $n \ne k$인 모든 정수 $n$, $k$에서 $A_n \cap A_k = \emptyset$이며 $\bigcup_{n=1}^{N} A_n = \Omega$라 하자. $1 \le n \le N$인 $n$마다 $d_n$을 (i)과 같이 정하면, $X$가 $0$ 이상일 때 $[0, \infty]$에서 $\mathbb{E}(X) = \sum_{n=1}^{N} d_n$이고, $X$의 기댓값이 있을 때 $\mathbb{E}(X) = \sum_{n=1}^{N} d_n$이다. 특히 $X$의 기댓값이 있고 $1 \le n \le N$인 모든 $n$에서 $P(A_n) > 0$이면
     $$
     \begin{aligned}
     \mathbb{E}(X) &= \sum_{n=1}^{N} P(A_n) \\
     &\qquad \cdot \mathbb{E}(X \mid A_n)
     \end{aligned}
     $$
     이다.
   - (iii) (가산 개의 조각) $(A_n)$이 $\Omega$의 서로소인 집합열이고 $\bigcup_{n=1}^{\infty} A_n = \Omega$라 하자. 자연수 $n$마다 $d_n$을 (i)과 같이 정하면, $X$가 $0$ 이상일 때 $\mathbb{E}(X)$는 $n$번째 항이 $d_n$인 $[0, \infty]$의 원소열의 합 $\sum_{n=1}^{\infty} d_n$이다. $X$의 기댓값이 있으면 $n$번째 항이 $d_n$인 수열의 급수는 절대수렴하고 $\mathbb{E}(X) = \sum_{n=1}^{\infty} d_n$이다.
5. (독립) $X$와 $\chi_F$가 독립이라 하자. $X$가 $0$ 이상이면 $\mathbb{E}(X \mid F) = \mathbb{E}(X)$이다. $X$의 기댓값이 있으면 $X$는 $F$가 주어졌을 때 조건부 기댓값이 있고 $\mathbb{E}(X \mid F) = \mathbb{E}(X)$이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces; the conditional probability $P(E \mid F)$ and the conditional mass function $m(\cdot \mid F)$ are as in the entry on conditional probability. Random variables, the events $\{X = x\}$ determined by a function, and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions; expected values, nonnegative random variables, having an expected value, and $|X|$ are as in the entry on expected value. The product $XY$ of random variables is as in (4) of the entry on joint and marginal distributions, and independence of two functions is as in the entry on independent random variables. $[0, \infty]$ and its arithmetic are as in the entry on extended nonnegative reals; sums of nonnegative terms over a set and sums of absolutely summable functions are as in the entries of those names. Sequences of sets, disjointness, $\bigcup_{n=1}^{N} A_n$, and $\bigcup_{n=1}^{\infty} A_n$ are as in the entry on sequences of sets. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $X$, $Y$ random variables on it.

**Conditional expectation.** Let $F$ be an event with $P(F) > 0$. By (1) of the entry on conditional probability, $(\Omega, m(\cdot \mid F))$ is a discrete probability space whose probability is the function with value $P(E \mid F)$ at an event $E$. Random variables on $(\Omega, m)$ are also random variables on $(\Omega, m(\cdot \mid F))$. We write $\mathbb{E}(\cdot \mid F)$ for the expected value on this discrete probability space. That is, if $X$ is nonnegative, then
$$
\mathbb{E}(X \mid F) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega \mid F),
$$
an element of $[0, \infty]$. When $X$ has an expected value on $(\Omega, m(\cdot \mid F))$, that is, when $\mathbb{E}(|X| \mid F) < \infty$, we say that $X$ **has a conditional expectation given $F$**, and we write $\mathbb{E}(X \mid F)$ for that expected value, the real number $\sum_{\omega \in \Omega} X(\omega)\,m(\omega \mid F)$. We call $\mathbb{E}(X \mid F)$ the **conditional expectation** of $X$ given $F$. For events $F$ with $P(F) = 0$, $\mathbb{E}(X \mid F)$ is not defined.

The following hold. In (1)–(3) and (5), $F$ is an event with $P(F) > 0$.

1. (Writing with the values on $F$) Consider the random variable $X \chi_F$ whose value at $\omega$ is $X(\omega)\,\chi_F(\omega)$.
   - (i) If $X$ is nonnegative, then $P(F)\,\mathbb{E}(X \mid F) = \mathbb{E}(X \chi_F)$ in $[0, \infty]$, and $\mathbb{E}(X \mid F) = P(F)^{-1}\,\mathbb{E}(X \chi_F)$.
   - (ii) $X$ has a conditional expectation given $F$ exactly when $X \chi_F$ has an expected value, and then $\mathbb{E}(X \mid F) = \mathbb{E}(X \chi_F)/P(F)$. In particular, if $X$ has an expected value, then $X$ has a conditional expectation given $F$.
   - (iii) Suppose $X(\omega) = Y(\omega)$ for all $\omega \in F$. If $X$, $Y$ are nonnegative, then $\mathbb{E}(X \mid F) = \mathbb{E}(Y \mid F)$. $X$ has a conditional expectation given $F$ exactly when $Y$ does, and then $\mathbb{E}(X \mid F) = \mathbb{E}(Y \mid F)$.
2. (Computing with the conditional distribution) If $X$ is nonnegative, then
   $$
   \begin{aligned}
   &\mathbb{E}(X \mid F) \\
   &\quad= \sum_{x \in X(\Omega)} x\,P(X = x \mid F).
   \end{aligned}
   $$
   $X$ has a conditional expectation given $F$ exactly when $\sum_{x \in X(\Omega)} |x|\,P(X = x \mid F) < \infty$, and then $\mathbb{E}(X \mid F)$ is the sum over $X(\Omega)$ of the function with value $x\,P(X = x \mid F)$ at $x$.
3. (Properties of expected values) If $E$ is an event, then $\mathbb{E}(\chi_E \mid F) = P(E \mid F)$. If $c$ is a real number and $Z$ is the random variable all of whose values are $c$, then $\mathbb{E}(Z \mid F) = c$. If $X$ and $Y$ have conditional expectations given $F$, then so does $cX + Y$, and $\mathbb{E}(cX + Y \mid F) = c\,\mathbb{E}(X \mid F) + \mathbb{E}(Y \mid F)$. Here $cX + Y$ is as in the entry on linearity of expectation.
4. (Law of total expectation)
   - (i) (Pieces given by the values of a function) Let $I$ be a set, $p : \Omega \to I$ a function, and $A_i = \{\omega \in \Omega : p(\omega) = i\}$ for $i \in I$. For $i$ with $P(A_i) > 0$ and nonnegative $X$, or for $i$ with $P(A_i) > 0$ and $X$ having a conditional expectation given $A_i$, put $d_i = P(A_i)\,\mathbb{E}(X \mid A_i)$; if $P(A_i) = 0$, put $d_i = 0$. If $X$ is nonnegative, then $d_i = \mathbb{E}(X \chi_{A_i})$ for all $i \in I$ and $\mathbb{E}(X) = \sum_{i \in I} d_i$ in $[0, \infty]$. If $X$ has an expected value, then $X$ has a conditional expectation given $A_i$ for every $i$ with $P(A_i) > 0$, $d_i = \mathbb{E}(X \chi_{A_i})$ for all $i \in I$, the function with value $d_i$ at $i$ is absolutely summable on $I$, and $\mathbb{E}(X) = \sum_{i \in I} d_i$.
   - (ii) (Finitely many pieces) Let $N$ be a natural number and $(A_n)$ a sequence of subsets of $\Omega$ such that $A_n \cap A_k = \emptyset$ for all integers $n$, $k$ with $1 \le n \le N$, $1 \le k \le N$, $n \ne k$, and $\bigcup_{n=1}^{N} A_n = \Omega$. Defining $d_n$ for $1 \le n \le N$ as in (i), we have $\mathbb{E}(X) = \sum_{n=1}^{N} d_n$ in $[0, \infty]$ when $X$ is nonnegative, and $\mathbb{E}(X) = \sum_{n=1}^{N} d_n$ when $X$ has an expected value. In particular, if $X$ has an expected value and $P(A_n) > 0$ for all $n$ with $1 \le n \le N$, then
     $$
     \begin{aligned}
     \mathbb{E}(X) &= \sum_{n=1}^{N} P(A_n) \\
     &\qquad \cdot \mathbb{E}(X \mid A_n).
     \end{aligned}
     $$
   - (iii) (Countably many pieces) Let $(A_n)$ be a disjoint sequence of subsets of $\Omega$ with $\bigcup_{n=1}^{\infty} A_n = \Omega$. Defining $d_n$ for each natural number $n$ as in (i), if $X$ is nonnegative then $\mathbb{E}(X)$ is the sum $\sum_{n=1}^{\infty} d_n$ of the sequence in $[0, \infty]$ whose $n$th term is $d_n$. If $X$ has an expected value, then the series of the sequence whose $n$th term is $d_n$ converges absolutely and $\mathbb{E}(X) = \sum_{n=1}^{\infty} d_n$.
5. (Independence) Suppose $X$ and $\chi_F$ are independent. If $X$ is nonnegative, then $\mathbb{E}(X \mid F) = \mathbb{E}(X)$. If $X$ has an expected value, then $X$ has a conditional expectation given $F$ and $\mathbb{E}(X \mid F) = \mathbb{E}(X)$.
:::

## 직관

$F$가 일어났다는 것을 알면 $F$ 밖의 결과는 버리고 $F$ 안의 결과의 확률을 $P(F)$로 나누어 다시 매깁니다. 그것이 조건부 확률공간 $(\Omega, m(\cdot \mid F))$이고, 그 위에서 잰 평균이 조건부 기댓값입니다. 그래서 $\mathbb{E}(X \mid F)$는 "$F$ 안에서만 더한 $X(\omega)\,m(\omega)$를 $P(F)$로 나눈 것"이고((1)), $F$ 밖에서 $X$가 무슨 값을 갖든 상관이 없습니다((1)의 (iii)). 새 이산 확률공간 위의 기댓값이므로 선형성 같은 성질은 그대로 따라옵니다((3)).

전기댓값 공식((4))은 표본공간을 조각으로 나누어, 조각마다의 평균 $\mathbb{E}(X \mid A_i)$에 그 조각의 확률을 곱해 더하면 전체의 평균이 된다는 것입니다. 조각마다 "$A_i$ 안에서만 더한 것"을 모두 더하면 전체를 더한 것이 되기 때문입니다. $X = \chi_E$로 두면 이것은 [[law-of-total-probability|전확률 공식]]입니다. 확률이 $0$인 조각은 평균을 정할 수 없지만 전체 합에도 아무것도 보태지 않으므로 그 항을 $0$으로 둡니다.

$X$와 $\chi_F$가 독립이면 $F$가 일어났다는 정보는 $X$의 분포를 바꾸지 않으므로 평균도 그대로입니다((5)).

## 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (5)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼 쓴다. [[conditional-probability|조건부 확률]]의 (2)의 마지막 문장에 의해 모든 $\omega \in \Omega$에서 $P(F)\,m(\omega \mid F) = \chi_F(\omega)\,m(\omega)$이다. 이 등식을 아래에서 (가)라 부른다. $P(F)$는 양의 실수이다.

**1의 증명.** (i) $X \chi_F$는 $0$ 이상이다. 합의 (4)의 상수배($c = P(F)$)와 (가)에 의해
$$
\begin{aligned}
&P(F)\,\mathbb{E}(X \mid F) \\
&\quad= \sum_{\omega \in \Omega} X(\omega)\,P(F)\,m(\omega \mid F) \\
&\quad= \sum_{\omega \in \Omega} X(\omega)\,\chi_F(\omega)\,m(\omega)
\end{aligned}
$$
이고, 이것은 $\mathbb{E}(X \chi_F)$이다. 양쪽에 $P(F)^{-1}$을 곱하면 [[extended-nonnegative-reals]]의 (4)의 (i)에 의해 $P(F)^{-1}\bigl(P(F)\,\mathbb{E}(X \mid F)\bigr) = (P(F)^{-1} P(F))\,\mathbb{E}(X \mid F) = \mathbb{E}(X \mid F)$이므로 둘째 등식이 나온다.

(ii) $|X \chi_F| = |X|\,\chi_F$이므로 (i)을 $|X|$에 쓰면 $P(F)\,\mathbb{E}(|X| \mid F) = \mathbb{E}(|X \chi_F|)$이다. $[0, \infty]$의 곱의 정의에 의해, 양의 실수 $P(F)$를 곱한 것이 실수인 것은 정확히 곱하기 전의 것이 실수일 때이므로, $\mathbb{E}(|X| \mid F) < \infty$인 것은 정확히 $\mathbb{E}(|X \chi_F|) < \infty$일 때이다. 이때 (가)에 의해 모든 $\omega$에서 $X(\omega)\,m(\omega \mid F) = P(F)^{-1}\,X(\omega)\,\chi_F(\omega)\,m(\omega)$이므로, 절대합의 (3)의 "특히"에 의해 $\mathbb{E}(X \mid F) = P(F)^{-1}\,\mathbb{E}(X \chi_F)$이다. "특히"는 모든 $\omega$에서 $|X(\omega)\,\chi_F(\omega)| \le |X(\omega)|$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 $X$의 기댓값이 있으면 $X \chi_F$의 기댓값이 있다는 것과 앞 문장에서 나온다.

(iii) 모든 $\omega$에서 $X(\omega)\,\chi_F(\omega) = Y(\omega)\,\chi_F(\omega)$이므로 $X \chi_F = Y \chi_F$이다. (i)과 (ii)에서 나온다.

**2의 증명.** $(\Omega, m(\cdot \mid F))$에서 $X$의 분포는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 정의에 의해 $x \in X(\Omega)$에서의 값이 $\{X = x\}$의 확률, 곧 $P(X = x \mid F)$인 함수이다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (3)을 이산 확률공간 $(\Omega, m(\cdot \mid F))$에 쓰면 (2)가 나온다.

**3의 증명.** $(\Omega, m(\cdot \mid F))$의 확률은 $P(\cdot \mid F)$이므로, 첫 두 문장은 기댓값의 (4)를, 셋째 문장은 [[linearity-of-expectation|기댓값의 선형성]]의 (2)를 이산 확률공간 $(\Omega, m(\cdot \mid F))$에 쓴 것이다.

**4의 증명.** (i) 먼저 $X$가 $0$ 이상이거나 기댓값이 있을 때 모든 $i \in I$에서 $d_i = \mathbb{E}(X \chi_{A_i})$임을 보인다. $P(A_i) > 0$이면, $X$의 기댓값이 있을 때 (1)의 (ii)의 "특히"에 의해 $X$는 $A_i$가 주어졌을 때 조건부 기댓값이 있고, 두 경우 모두 (1)에 의해 $P(A_i)\,\mathbb{E}(X \mid A_i) = \mathbb{E}(X \chi_{A_i})$이다. $P(A_i) = 0$이면 [[discrete-probability-space|이산 확률공간]]의 (2)에 의해 $A_i$의 모든 원소에서 $m = 0$이고, $A_i$ 밖에서 $\chi_{A_i} = 0$이므로 모든 $\omega$에서 $X(\omega)\,\chi_{A_i}(\omega)\,m(\omega) = 0$이다. 그래서 합의 (5)나 절대합의 (1)의 (ii)에 의해 $\mathbb{E}(X \chi_{A_i}) = 0 = d_i$이다.

또 $\omega$에서의 값이 $X(\omega)\,\chi_{A_i}(\omega)\,m(\omega)$인 함수는 $A_i$ 밖에서 $0$이고 $A_i$에서 $X(\omega)\,m(\omega)$이므로, 합의 (3)의 등호의 경우(또는 절대합의 (5))에 의해
$$
\mathbb{E}(X \chi_{A_i}) = \sum_{\omega \in A_i} X(\omega)\,m(\omega)
$$
이다. $X$가 $0$ 이상이면 합의 (8)에 의해 $\mathbb{E}(X) = \sum_{\omega \in \Omega} X(\omega)\,m(\omega) = \sum_{i \in I} \sum_{\omega \in A_i} X(\omega)\,m(\omega) = \sum_{i \in I} d_i$이다. $X$의 기댓값이 있으면 $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수는 $\Omega$ 위에서 절대합가능하므로, 절대합의 (7)에 의해 $i$에서의 값이 $\sum_{\omega \in A_i} X(\omega)\,m(\omega) = d_i$인 함수는 $I$ 위에서 절대합가능하고 $\mathbb{E}(X) = \sum_{i \in I} d_i$이다.

(ii) $\omega \in \Omega = \bigcup_{n=1}^{N} A_n$이면 [[sequence-of-sets|집합열]]의 (1)에 의해 $\omega \in A_n$인 $n \in \{1, \dots, N\}$이 있고, 서로 다른 두 조각은 만나지 않으므로 그런 $n$은 하나뿐이다. 그 $n$을 $p(\omega)$라 하여 함수 $p : \Omega \to \{1, \dots, N\}$을 정하면 $1 \le n \le N$에서 $\{\omega \in \Omega : p(\omega) = n\} = A_n$이다. (i)에 의해 $\mathbb{E}(X) = \sum_{n \in \{1, \dots, N\}} d_n$이다. $X$가 $0$ 이상이면 합의 (1)의 (vi)에 의해 이것은 $\sum_{n=1}^{N} d_n$이다. $X$의 기댓값이 있으면 절대합의 (1)의 (i)에 의해 이것은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 그 항목의 (2)의 (i)에 의해 [[finite-sum-of-reals|실수의 유한 합]] $\sum_{n=1}^{N} d_n$과 같다. "특히"는 모든 $d_n$이 $P(A_n)\,\mathbb{E}(X \mid A_n)$인 경우이다.

(iii) (ii)와 같이, 집합열의 (1)과 서로소에 의해 $\omega \in A_n$인 자연수 $n$이 하나뿐이므로 그 $n$을 $p(\omega)$로 두어 함수 $p : \Omega \to \mathbb{N}$을 정하면 모든 자연수 $n$에서 $\{\omega \in \Omega : p(\omega) = n\} = A_n$이다. (i)에 의해 $\mathbb{E}(X) = \sum_{n \in \mathbb{N}} d_n$이다. $X$가 $0$ 이상이면 합의 (10)의 (i)에 의해 이것은 $\sum_{n=1}^{\infty} d_n$이다. $X$의 기댓값이 있으면 $n$에서의 값이 $d_n$인 함수가 $\mathbb{N}$ 위에서 절대합가능하므로, 절대합의 (9)의 (i)에 의해 그 급수는 절대수렴하고 합이 같다.

**5의 증명.** 기댓값의 (4)와 (1)의 (i)에 의해 $\chi_F$의 기댓값이 있고 $\mathbb{E}(\chi_F) = P(F)$이다. $X$가 $0$ 이상이면 $\chi_F$도 $0$ 이상이므로 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (1)에 의해 $\mathbb{E}(X \chi_F) = \mathbb{E}(X)\,P(F)$이고, (1)의 (i)과 [[extended-nonnegative-reals]]의 (4)의 (i)에 의해 $\mathbb{E}(X \mid F) = P(F)^{-1}\,P(F)\,\mathbb{E}(X) = \mathbb{E}(X)$이다. $X$의 기댓값이 있으면 같은 항목의 (2)에 의해 $X \chi_F$의 기댓값이 있고 $\mathbb{E}(X \chi_F) = \mathbb{E}(X)\,P(F)$이므로, (1)의 (ii)에 의해 $X$는 $F$가 주어졌을 때 조건부 기댓값이 있고 $\mathbb{E}(X \mid F) = \mathbb{E}(X)\,P(F)/P(F) = \mathbb{E}(X)$이다.
:::

## 예시와 반례

:::example[두 주사위의 합을 첫 주사위로 나누기]
$\Omega = \{1, \dots, 6\} \times \{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(a, b) = a + b$이고 $p(a, b) = a$라 합시다. $A_j = \{(a, b) : a = j\}$는 원소가 $6$개이므로 $P(A_j) = 1/6$이고, (1)의 (ii)에 의해
$$
\begin{aligned}
\mathbb{E}(X \mid A_j) &= \frac{1}{1/6} \cdot \frac{6j + 21}{36} \\
&= j + \frac{7}{2}
\end{aligned}
$$
입니다. (4)의 (ii)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &= \sum_{j=1}^{6} \frac{1}{6}\Bigl(j + \frac{7}{2}\Bigr) \\
&= \frac{7}{2} + \frac{7}{2} = 7
\end{aligned}
$$
입니다.
:::

:::counterexample[조각의 확률을 곱하지 않고 평균 내면 기댓값이 나오지 않는 예]
$\{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $A_1 = \{6\}$, $A_2 = \{1, \dots, 5\}$라 합시다. (2)에 의해 $\mathbb{E}(X \mid A_1) = 6$, $\mathbb{E}(X \mid A_2) = 3$이고, 두 수의 단순한 평균은 $9/2$이지만 $\mathbb{E}(X) = 7/2$입니다. (4)의 (ii)대로 조각의 확률을 곱하면 $(1/6) \cdot 6 + (5/6) \cdot 3 = 7/2$로 맞습니다. 이 예에서는 조각의 확률이 서로 달라서 단순 평균이 틀립니다.
:::

## 확인 질문

:::check[$\{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$이고 $F = \{5, 6\}$이면 $\mathbb{E}(X \mid F)$는 얼마인가?]
$11/2$입니다. [[conditional-probability|조건부 확률]]의 (5)에 의해 $P(X = 5 \mid F) = P(X = 6 \mid F) = 1/2$이고 $X(\Omega)$의 다른 값 $x$에서는 $P(X = x \mid F) = 0$이므로 (2)에 의해 $\mathbb{E}(X \mid F) = 5/2 + 6/2 = 11/2$입니다.
:::

:::check[$X$의 기댓값이 없어도 $X$가 $F$가 주어졌을 때 조건부 기댓값이 있을 수 있는가?]
있을 수 있습니다. [[discrete-probability-space-examples|이산 확률공간의 예]]의 (3)의 $(\mathbb{Z}_{\ge 0}, m)$, $m(n) = 1/((n + 1)(n + 2))$에서 $X(n) = n$이라 합시다. 그 항목의 (3)에 의해 자연수 $k$에서 $P(X \ge k) = 1/(k + 1)$이고, 이 수들의 급수는 부분합이 조화급수의 부분합에서 $1$을 뺀 것이어서 [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 발산하므로, [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (2)에 의해 $X$의 기댓값이 없습니다. $F = \{0\}$이면 $P(F) = 1/2 > 0$이고 $X \chi_F$는 모든 값이 $0$이므로, (1)의 (ii)에 의해 $X$는 $F$가 주어졌을 때 조건부 기댓값이 있고 $\mathbb{E}(X \mid F) = 0$입니다.
:::
