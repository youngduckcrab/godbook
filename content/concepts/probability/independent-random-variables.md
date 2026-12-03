---
title: 독립인 확률변수
title_en: Independent Random Variables
aliases: [확률변수의 독립, 서로 독립인 확률변수, 쌍마다 독립인 확률변수, independent random variables, mutually independent random variables, independent trials process]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 같은 이산 확률공간 위의 두 함수가 독립이라는 것과 여러 함수가 서로 독립·쌍마다 독립이라는 것을 값마다의 곱의 등식으로 정의한다. 값의 집합으로 확인하기, 집합으로 쓴 꼴과 사건의 독립, 부분 열과 함수를 합성한 것의 독립, 앞의 몇 개를 묶은 것과 마지막 것의 독립, 곱 확률공간의 좌표 함수가 서로 독립이라는 것과 거꾸로 서로 독립인 함수들의 결합 함수가 곱 확률공간을 따른다는 것, 지시확률변수의 독립과 사건의 독립이 같다는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, prime-number, well-ordering-principle, real-number-arithmetic, finite-sum-of-reals, finite-product-of-reals, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, discrete-probability-space, properties-of-probability, uniform-distribution, independent-events, mutually-independent-events, independence-examples, product-probability-space, random-variable-and-its-distribution, joint-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, Definition 4.4 (p.143), Definition 4.5 와 그 뒤 문단 (p.144), Example 4.14 (p.144–145), Example 4.15 (p.145); 4.1절 연습문제 7 (p.151), 47 (p.158); 5.2절 연습문제 38 (p.224); 7.1절 Sums of Discrete Random Variables, Definition 7.1 뒤 문단 (p.286)
    checked: original
    note: "출처의 Definition 4.4(p.143)는 X_1, …, X_n 이 'for any choice of r_1, r_2, …, r_n' 에서 P(X_1 = r_1, …, X_n = r_n) = P(X_1 = r_1)⋯P(X_n = r_n) 일 때 서로 독립(mutually independent)이라 하고, 둘일 때는 간단히 독립이라 한다. 이 항목의 정의는 그와 같은 꼴이고, 곱은 늘어놓은 열의 곱(finite-product-of-reals)이다. 출처 Definition 4.5 와 그 뒤 문단(p.144)은 R × ⋯ × R 위에 곱 분포를 주고 X_j 를 j 번째 좌표로 두면 X_1, …, X_n 이 독립 시행 과정(independent trials process)을 이룬다고 적는다. 이 항목의 (6)의 (i)이 그것을 곱 확률공간의 좌표 함수로 증명한다. 예시 '곱 확률공간의 두 좌표 함수와 그 합'은 출처 Example 4.14(p.144–145, 주사위 세 번의 좌표)와 Example 4.15(p.145, 베르누이 시행의 좌표)처럼 곱 공간의 좌표 함수를 쓰는 같은 발상이다. 출처 4.1절 연습문제 47(p.158)은 X_1, X_2 가 독립이면 φ_1(X_1), φ_2(X_2) 도 독립임을 보이라고 하고, 5.2절 연습문제 38(p.224)은 φ_i 가 순증가일 때 같은 것을 보이라고 한 뒤 'the same result is true without the assumption that the φi's are strictly increasing, but the proof is more difficult' 라고 적는다. 이 항목의 (2)의 (ii)와 (4)의 (ii)는 이산 확률공간에서 φ 에 아무 가정 없이 그 결과를 증명한다. 출처 7.1절(p.286)은 S_n = S_{n−1} + X_n 으로 쓰고 S_n 의 분포를 귀납으로 구한다고 적는다. 이 항목의 (5)는 그 귀납에서 S_{n−1} 과 X_n 이 독립이라는 것을 준다. 반례 '쌍마다 독립이지만 서로 독립이 아닌 세 지시확률변수'의 세 사건은 이 강의의 independence-examples (1)의 것이고, 출처 4.1절 연습문제 7(p.151)이 쌍마다 독립이지만 독립이 아닌 세 사건을 보이라고 하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(Example 4.11 의 확률 0 대목 대조, 경계 경우 확률 0 인 값·상수 함수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$, 분포 $m_X$, 분포를 따른다, 같은 분포를 갖는다, 합성 $\varphi(X)$, 지시확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $P(X \in B, Y \in C)$, $P(X_1 = x_1, \dots, X_n = x_n)$, $(X, Y)$, $\operatorname{Seq}(W, \dots, W)$, 결합 함수 $\vec{X}$는 [[joint-distribution|결합분포와 주변분포]]의 것이다. 두 사건의 독립은 [[independent-events|두 사건의 독립]]의 것이고, 사건의 열의 서로 독립과 증가하는 번호의 열은 [[mutually-independent-events|여러 사건의 독립]]의 것이다. 길이 $n$인 실수의 열의 곱 $c_1 \cdots c_n$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 곱 확률공간은 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다((6)의 (i)에서는 곱 확률공간으로 둔다).

**두 함수의 독립.** $S$, $T$를 집합, $X : \Omega \to S$와 $Y : \Omega \to T$를 함수라 하자. $X$와 $Y$가 **독립**(independent)인 것은 정확히 모든 $x \in S$, $y \in T$에서
$$
\begin{aligned}
&P(X = x, Y = y) \\
&\quad = P(X = x)\,P(Y = y)
\end{aligned}
$$
일 때이다.

**서로 독립과 쌍마다 독립.** $n$을 자연수, $W$를 집합이라 하고 $1 \le i \le n$인 정수 $i$마다 함수 $X_i : \Omega \to W$가 정해져 있다고 하자. $X_1, \dots, X_n$이 **서로 독립**(mutually independent)인 것은 정확히 모든 $x_1, \dots, x_n \in W$에서
$$
\begin{aligned}
&P(X_1 = x_1, \dots, X_n = x_n) \\
&\quad = P(X_1 = x_1) \cdots P(X_n = x_n)
\end{aligned}
$$
일 때이다. 오른쪽은 $i$번째 항이 $P(X_i = x_i)$인 길이 $n$인 실수의 열의 곱이다. $X_1, \dots, X_n$이 **쌍마다 독립**(pairwise independent)인 것은 정확히 $i \ne j$인 모든 $i, j \in \{1, \dots, n\}$에서 $X_i$와 $X_j$가 독립일 때이다. 확률변수에 대해서는 $W = \mathbb{R}$로 둔다.

다음이 성립한다. 아래에서 $S$, $T$, $X$, $Y$와 $n$, $W$, $X_1, \dots, X_n$은 위와 같고, $\vec{X}$는 $X_1, \dots, X_n$의 결합 함수이다.

1. (값의 집합에서 확인하기와 작은 경우)
   - (i) $X$와 $Y$가 독립인 것은 정확히 모든 $x \in X(\Omega)$, $y \in Y(\Omega)$에서 $P(X = x, Y = y) = P(X = x)\,P(Y = y)$일 때이다. $(x, y) \in X(\Omega) \times Y(\Omega)$에서의 값이 $m_X(x)\,m_Y(y)$인 함수를 $r$라 하면 $(X(\Omega) \times Y(\Omega), r)$은 이산 확률공간이고, $X$와 $Y$가 독립인 것은 정확히 $(X, Y)$가 이것을 따를 때이다.
   - (ii) $X_1, \dots, X_n$이 서로 독립인 것은 정확히 모든 $g \in \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$에서 $P(\vec{X} = g)$가 $i$번째 항이 $m_{X_i}(g(i))$인 길이 $n$인 열의 곱 $m_{X_1}(g(1)) \cdots m_{X_n}(g(n))$과 같을 때이다.
   - (iii) $n = 1$이면 $X_1$은 서로 독립이다. $n = 2$이면 $X_1, X_2$가 서로 독립인 것은 정확히 $X_1$과 $X_2$가 독립일 때이다.
   - (iv) $X$와 $Y$가 독립인 것은 정확히 $Y$와 $X$가 독립일 때이다.
2. (두 함수: 집합과 함수)
   - (i) $X$와 $Y$가 독립인 것은 정확히 모든 $B \subseteq S$, $C \subseteq T$에서
     $$
     \begin{aligned}
     &P(X \in B, Y \in C) \\
     &= P(X \in B)\,P(Y \in C)
     \end{aligned}
     $$
     일 때, 곧 모든 $B \subseteq S$, $C \subseteq T$에서 사건 $\{X \in B\}$와 $\{Y \in C\}$가 독립일 때이다.
   - (ii) $S'$, $T'$이 집합이고 $f : S \to S'$, $g : T \to T'$이 함수이며 $X$와 $Y$가 독립이면 $f(X)$와 $g(Y)$도 독립이다.
3. (여러 함수: 집합으로 쓴 꼴과 사건의 독립) 다음 셋은 서로 같다.
   - (i) $X_1, \dots, X_n$은 서로 독립이다.
   - (ii) $1 \le i \le n$마다 $B_i \subseteq W$이면 언제나 $P(X_1 \in B_1, \dots, X_n \in B_n)$은 $i$번째 항이 $P(X_i \in B_i)$인 길이 $n$인 열의 곱 $P(X_1 \in B_1) \cdots P(X_n \in B_n)$과 같다.
   - (iii) $1 \le i \le n$마다 $B_i \subseteq W$이면 언제나 사건의 열 $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$은 서로 독립이다.
4. (부분 열과 함수) $X_1, \dots, X_n$이 서로 독립이라 하자.
   - (i) $k_1 < \cdots < k_q$가 $\{1, \dots, n\}$ 안의 증가하는 번호의 열($q \ge 1$)이면, $t$번째 항이 $X_{k_t}$인 길이 $q$인 함수의 열도 서로 독립이다. 특히 $X_1, \dots, X_n$은 쌍마다 독립이다.
   - (ii) $W'$이 집합이고 $1 \le i \le n$마다 함수 $f_i : W \to W'$이 정해져 있으면 $f_1(X_1), \dots, f_n(X_n)$도 서로 독립이다.
5. (앞의 것들을 묶은 함수와 마지막 함수) $n \ge 2$이고 $X_1, \dots, X_n$이 서로 독립이라 하자. $X_1, \dots, X_{n-1}$의 결합 함수를 $\vec{Y}$라 하면 $\vec{Y}$와 $X_n$은 독립이다. 따라서 $U$가 집합이고 $\varphi$가 $\{1, \dots, n - 1\}$에서 $W$로의 함수 전체의 집합에서 $U$로의 함수이면 $\varphi(\vec{Y})$와 $X_n$은 독립이다. 특히 $W = \mathbb{R}$이면 $\omega$에서의 값이 $\sum_{i=1}^{n-1} X_i(\omega)$인 확률변수 $X_1 + \cdots + X_{n-1}$과 $X_n$은 독립이다.
6. (곱 확률공간) [[product-probability-space|곱 확률공간과 베르누이 시행]]의 곱 확률공간의 기호를 그 항목의 집합 $X$를 $W$로 바꾸어 쓰자. 곧 $1 \le i \le n$마다 $\Omega_i \subseteq W$이고 $(\Omega_i, m_i)$가 이산 확률공간이며, $(\operatorname{Seq}(\Omega_1, \dots, \Omega_n), m^{\times})$가 그 곱 확률공간이다(그 항목의 $m$을 여기서는 $m^{\times}$로 쓴다).
   - (i) (좌표 함수) $(\Omega, m)$이 이 곱 확률공간이고, $\omega$에서의 값이 $\omega(i)$인 함수 $Z_i : \Omega \to W$를 $i$번째 **좌표 함수**라 하면, $Z_1, \dots, Z_n$은 서로 독립이고 각 $Z_i$는 $(\Omega_i, m_i)$를 따른다. 특히 $(T, \mu)$가 이산 확률공간이고 $T \subseteq W$이며 모든 $i$에서 $(\Omega_i, m_i) = (T, \mu)$이면, $Z_1, \dots, Z_n$은 서로 독립이고 모두 $(T, \mu)$를 따르며 어느 두 좌표 함수도 같은 분포를 갖는다.
   - (ii) (결합 함수가 곱 확률공간을 따른다) $(\Omega, m)$이 아무 이산 확률공간이고 $X_i : \Omega \to W$라 하자. $X_1, \dots, X_n$이 서로 독립이고 모든 $i$에서 $X_i$가 $(\Omega_i, m_i)$를 따르는 것은 정확히 결합 함수 $\vec{X}$가 $(\operatorname{Seq}(\Omega_1, \dots, \Omega_n), m^{\times})$를 따를 때이다.
7. (지시확률변수) $A_1, \dots, A_n$이 길이 $n$인 사건의 열이면, 사건의 열 $A_1, \dots, A_n$이 서로 독립인 것은 정확히 지시확률변수 $\chi_{A_1}, \dots, \chi_{A_n}$이 서로 독립일 때이다. 특히 사건 $E$, $F$가 독립인 것은 정확히 $\chi_E$와 $\chi_F$가 독립일 때이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the events $\{X \in B\}$ determined by a function, the distribution $m_X$, having a given distribution, being identically distributed, the composite $\varphi(X)$, and indicator random variables are as in the entry on random variables and their distributions. $P(X \in B, Y \in C)$, $P(X_1 = x_1, \dots, X_n = x_n)$, $(X, Y)$, $\operatorname{Seq}(W, \dots, W)$, and the joint function $\vec{X}$ are as in the entry on joint and marginal distributions. Independence of two events is as in the entry of that name, and mutual independence of a sequence of events and increasing sequences of indices are as in the entry on mutual independence of events. The product $c_1 \cdots c_n$ of a sequence of reals of length $n$ is as in the entry on finite products of reals, and product probability spaces are as in the entry on product probability spaces and Bernoulli trials. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability (in (6)(i) it is taken to be a product probability space).

**Independence of two functions.** Let $S$, $T$ be sets and $X : \Omega \to S$, $Y : \Omega \to T$ functions. $X$ and $Y$ are **independent** exactly when for all $x \in S$, $y \in T$,
$$
\begin{aligned}
&P(X = x, Y = y) \\
&\quad = P(X = x)\,P(Y = y).
\end{aligned}
$$

**Mutual and pairwise independence.** Let $n$ be a natural number and $W$ a set, and suppose that for each integer $i$ with $1 \le i \le n$ a function $X_i : \Omega \to W$ is given. $X_1, \dots, X_n$ are **mutually independent** exactly when for all $x_1, \dots, x_n \in W$,
$$
\begin{aligned}
&P(X_1 = x_1, \dots, X_n = x_n) \\
&\quad = P(X_1 = x_1) \cdots P(X_n = x_n).
\end{aligned}
$$
The right side is the product of the sequence of reals of length $n$ whose $i$-th term is $P(X_i = x_i)$. $X_1, \dots, X_n$ are **pairwise independent** exactly when $X_i$ and $X_j$ are independent for all $i, j \in \{1, \dots, n\}$ with $i \ne j$. For random variables we take $W = \mathbb{R}$.

The following hold. Below, $S$, $T$, $X$, $Y$ and $n$, $W$, $X_1, \dots, X_n$ are as above, and $\vec{X}$ is the joint function of $X_1, \dots, X_n$.

1. (Checking on the sets of values, and small cases)
   - (i) $X$ and $Y$ are independent exactly when $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for all $x \in X(\Omega)$, $y \in Y(\Omega)$. If $r$ is the function whose value at $(x, y) \in X(\Omega) \times Y(\Omega)$ is $m_X(x)\,m_Y(y)$, then $(X(\Omega) \times Y(\Omega), r)$ is a discrete probability space, and $X$ and $Y$ are independent exactly when $(X, Y)$ has this distribution.
   - (ii) $X_1, \dots, X_n$ are mutually independent exactly when for all $g \in \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$, $P(\vec{X} = g)$ equals the product $m_{X_1}(g(1)) \cdots m_{X_n}(g(n))$ of the sequence of length $n$ whose $i$-th term is $m_{X_i}(g(i))$.
   - (iii) If $n = 1$, $X_1$ is mutually independent. If $n = 2$, $X_1, X_2$ are mutually independent exactly when $X_1$ and $X_2$ are independent.
   - (iv) $X$ and $Y$ are independent exactly when $Y$ and $X$ are independent.
2. (Two functions: sets and functions)
   - (i) $X$ and $Y$ are independent exactly when for all $B \subseteq S$, $C \subseteq T$,
     $$
     \begin{aligned}
     &P(X \in B, Y \in C) \\
     &= P(X \in B)\,P(Y \in C),
     \end{aligned}
     $$
     that is, exactly when the events $\{X \in B\}$ and $\{Y \in C\}$ are independent for all $B \subseteq S$, $C \subseteq T$.
   - (ii) If $S'$, $T'$ are sets, $f : S \to S'$ and $g : T \to T'$ are functions, and $X$ and $Y$ are independent, then $f(X)$ and $g(Y)$ are independent.
3. (Several functions: the form with sets, and independence of events) The following three are equivalent.
   - (i) $X_1, \dots, X_n$ are mutually independent.
   - (ii) Whenever $B_i \subseteq W$ for $1 \le i \le n$, $P(X_1 \in B_1, \dots, X_n \in B_n)$ equals the product $P(X_1 \in B_1) \cdots P(X_n \in B_n)$ of the sequence of length $n$ whose $i$-th term is $P(X_i \in B_i)$.
   - (iii) Whenever $B_i \subseteq W$ for $1 \le i \le n$, the sequence of events $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$ is mutually independent.
4. (Subsequences and functions) Suppose $X_1, \dots, X_n$ are mutually independent.
   - (i) If $k_1 < \cdots < k_q$ is an increasing sequence of indices in $\{1, \dots, n\}$ ($q \ge 1$), the sequence of functions of length $q$ whose $t$-th term is $X_{k_t}$ is mutually independent. In particular $X_1, \dots, X_n$ are pairwise independent.
   - (ii) If $W'$ is a set and a function $f_i : W \to W'$ is given for each $1 \le i \le n$, then $f_1(X_1), \dots, f_n(X_n)$ are mutually independent.
5. (The combined earlier functions and the last one) Suppose $n \ge 2$ and $X_1, \dots, X_n$ are mutually independent. If $\vec{Y}$ is the joint function of $X_1, \dots, X_{n-1}$, then $\vec{Y}$ and $X_n$ are independent. Hence if $U$ is a set and $\varphi$ is a function from the set of all functions $\{1, \dots, n - 1\} \to W$ to $U$, then $\varphi(\vec{Y})$ and $X_n$ are independent. In particular, if $W = \mathbb{R}$, the random variable $X_1 + \cdots + X_{n-1}$ whose value at $\omega$ is $\sum_{i=1}^{n-1} X_i(\omega)$ and $X_n$ are independent.
6. (Product probability spaces) Use the notation of product probability spaces from the entry on product probability spaces and Bernoulli trials, with the set $X$ of that entry renamed $W$: for $1 \le i \le n$, $\Omega_i \subseteq W$, $(\Omega_i, m_i)$ is a discrete probability space, and $(\operatorname{Seq}(\Omega_1, \dots, \Omega_n), m^{\times})$ is their product probability space (the $m$ of that entry is written $m^{\times}$ here).
   - (i) (Coordinate functions) If $(\Omega, m)$ is this product probability space and $Z_i : \Omega \to W$, the function whose value at $\omega$ is $\omega(i)$, is called the $i$-th **coordinate function**, then $Z_1, \dots, Z_n$ are mutually independent and each $Z_i$ has distribution $(\Omega_i, m_i)$. In particular, if $(T, \mu)$ is a discrete probability space with $T \subseteq W$ and $(\Omega_i, m_i) = (T, \mu)$ for all $i$, then $Z_1, \dots, Z_n$ are mutually independent, all have distribution $(T, \mu)$, and any two coordinate functions are identically distributed.
   - (ii) (The joint function has the product distribution) Let $(\Omega, m)$ be any discrete probability space and $X_i : \Omega \to W$. $X_1, \dots, X_n$ are mutually independent and each $X_i$ has distribution $(\Omega_i, m_i)$ exactly when the joint function $\vec{X}$ has distribution $(\operatorname{Seq}(\Omega_1, \dots, \Omega_n), m^{\times})$.
7. (Indicator random variables) If $A_1, \dots, A_n$ is a sequence of events of length $n$, the sequence of events $A_1, \dots, A_n$ is mutually independent exactly when the indicator random variables $\chi_{A_1}, \dots, \chi_{A_n}$ are mutually independent. In particular, events $E$ and $F$ are independent exactly when $\chi_E$ and $\chi_F$ are independent.
:::

## 직관

두 함수가 독립이라는 것은 한쪽이 확률이 양수인 어떤 값을 가졌다는 것을 알아도 다른 쪽의 값에 대한 확률이 바뀌지 않는다는 것입니다. 이것을 값마다 "둘이 함께 그 값을 가질 확률이 각 확률의 곱"이라는 등식으로 쓰면 확률이 $0$인 값도 따로 다루지 않아도 됩니다. 주사위를 두 번 굴릴 때 첫째 눈과 둘째 눈이 전형적인 예이고, 첫째 눈과 두 눈의 합은 독립이 아닌 예입니다(아래 예시는 눈이 셋인 경우를 계산합니다). 정의는 값 하나하나에서만 곱을 요구하지만, 그것으로 "값이 어떤 집합에 든다"는 사건들의 곱까지 따라 나오고((2), (3)), 그래서 독립인 함수들에 다시 함수를 합성해도 독립입니다.

여러 함수에서는 함께 일어나는 값의 확률을 전부 곱으로 요구하는 서로 독립과, 두 개씩만 곱을 요구하는 쌍마다 독립이 다릅니다. 앞의 것이 뒤의 것을 이끌고((4)의 (i)), 셋 이상에서 둘이 다른 예가 아래의 반례입니다. 서로 독립이면 앞의 몇 개를 묶어 만든 양(예컨대 그 합)이 마지막 것과 독립이라는 (5)는 합의 분포를 하나씩 더해 가며 구할 때 쓸 수 있습니다. 쌍마다 독립만으로는 이것이 성립하지 않을 수 있습니다(반례).

## 성질의 증명

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (2)"처럼, [[joint-distribution|결합분포와 주변분포]]의 번호를 "결합의 (1)"처럼, [[finite-product-of-reals|실수의 유한 곱]]의 번호를 "유한 곱의 (1)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (9)"처럼 쓴다. 사건의 열의 교집합 $\bigcap_{i=1}^{n} A_i$의 원소는 정확히 모든 $i$에서 $A_i$의 원소인 $\omega \in \Omega$이다([[mutually-independent-events|여러 사건의 독립]]의 진술). 길이가 같고 모든 자리의 항이 같은 두 실수의 열의 곱은 같다(유한 곱의 진술). 실수의 계산은 [[real-number-arithmetic]]의 것이고, 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)로 다룬다.

**1의 증명.** (i) 앞 문장: 정의는 모든 $x \in S$, $y \in T$에서 등식을 요구하므로 정의에서 이 조건이 바로 나온다. 거꾸로 $x \notin X(\Omega)$이면 분포의 (1)에 의해 $\{X = x\} = \emptyset$이므로 양변이 $0$이고, $y \notin Y(\Omega)$일 때도 같다. 뒤 문장: $R = X(\Omega) \times Y(\Omega)$는 분포의 (1)과 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)에 의해 가산이고, $r$의 값은 $0$ 이상이며, 합의 (9)의 끝 문장과 분포의 (2)에 의해 $\sum_{z \in R} r(z) = \bigl(\sum_{x \in X(\Omega)} m_X(x)\bigr)\bigl(\sum_{y \in Y(\Omega)} m_Y(y)\bigr) = 1$이다. 결합의 (1)의 (i)에 의해 $(x, y) \in R$에서 $P((X, Y) = (x, y)) = P(X = x, Y = y)$이므로, $(X, Y)$가 $(R, r)$을 따른다는 것은 앞 문장의 조건과 같다.

(ii) 결합의 (1)의 (ii)에 의해 $P(\vec{X} = g) = P(X_1 = g(1), \dots, X_n = g(n))$이고, $g(i) \in X_i(\Omega)$이면 $m_{X_i}(g(i)) = P(X_i = g(i))$이므로 서로 독립이면 이 등식이 성립한다. 거꾸로 $x_1, \dots, x_n \in W$를 잡자. 모든 $i$에서 $x_i \in X_i(\Omega)$이면 $g(i) = x_i$인 $g$에 조건을 쓴다. 어떤 $k$에서 $x_k \notin X_k(\Omega)$이면 분포의 (1)에 의해 $\{X_k = x_k\} = \emptyset$이므로 교집합 $\bigcap_{i} \{X_i = x_i\}$는 공집합이어서 왼쪽은 $0$이고, 오른쪽은 $0$인 항 $P(X_k = x_k)$를 가지므로 유한 곱의 (5)에 의해 $0$이다.

(iii) $n = 1$이면 $\bigcap_{i=1}^{1} \{X_i = x_i\} = \{X_1 = x_1\}$이고 유한 곱의 (1)에 의해 길이 $1$인 열의 곱은 $P(X_1 = x_1)$이다. $n = 2$이면 $\bigcap_{i=1}^{2} \{X_i = x_i\} = \{X_1 = x_1\} \cap \{X_2 = x_2\}$이고 유한 곱의 (1)에 의해 길이 $2$인 열의 곱은 두 수의 곱이므로, 정의가 두 함수의 독립의 정의($S = T = W$)와 같다.

(iv) $\{Y = y\} \cap \{X = x\} = \{X = x\} \cap \{Y = y\}$이고 실수의 곱은 교환법칙을 만족한다.

**2의 증명.** (i) 집합으로 쓴 등식이 성립하면 $B = \{x\}$, $C = \{y\}$로 두어 독립을 얻는다. 거꾸로 $X$와 $Y$가 독립이면 (1)의 (i)에 의해 $(X, Y)$는 $(R, r)$을 따른다($R = X(\Omega) \times Y(\Omega)$). $R' = (B \cap X(\Omega)) \times (C \cap Y(\Omega))$로 두면 $(B \times C) \cap R = R'$이므로, 분포의 (3)의 (ii)를 $(X, Y)$와 $B \times C$에 쓰고 결합의 (1)의 (i)을 쓰면
$$
\begin{aligned}
&P(X \in B, Y \in C) \\
&\quad = \sum_{(x, y) \in R'} m_X(x)\,m_Y(y)
\end{aligned}
$$
이다. 합의 (9)의 끝 문장에 의해 이것은 $\bigl(\sum_{x \in B \cap X(\Omega)} m_X(x)\bigr)\bigl(\sum_{y \in C \cap Y(\Omega)} m_Y(y)\bigr)$이고, 분포의 (2)에 의해 $P(X \in B)\,P(Y \in C)$이다. 사건의 꼴은 [[independent-events|두 사건의 독립]]의 정의 그대로이다.

(ii) $s \in S'$, $t \in T'$이면 분포의 (6)에 의해 $\{f(X) = s\} = \{X \in f^{-1}(\{s\})\}$, $\{g(Y) = t\} = \{Y \in g^{-1}(\{t\})\}$이므로 (i)에 의해
$$
\begin{aligned}
&P(f(X) = s, g(Y) = t) \\
&\quad = P(X \in f^{-1}(\{s\})) \\
&\qquad \cdot P(Y \in g^{-1}(\{t\})) \\
&\quad = P(f(X) = s)\,P(g(Y) = t)
\end{aligned}
$$
이다.

**3의 증명.** (ii)에서 (i): $B_i = \{x_i\}$로 둔다.

(i)에서 (ii): $A_i = B_i \cap X_i(\Omega)$로 두자. 분포의 (2)에 의해 $(X_i(\Omega), m_{X_i})$는 이산 확률공간이고 $X_i(\Omega) \subseteq W$이므로, [[product-probability-space|곱 확률공간과 베르누이 시행]]에서 집합 $X$를 $W$로, $(\Omega_i, m_i)$를 $(X_i(\Omega), m_{X_i})$로 둔 곱 확률공간 $(Q, \nu)$를 생각한다. 곧 $Q = \operatorname{Seq}(X_1(\Omega), \dots, X_n(\Omega))$이고 $\nu(g) = m_{X_1}(g(1)) \cdots m_{X_n}(g(n))$이다. 곱 확률공간 항목의 (3)에 의해 $(Q, \nu)$는 이산 확률공간이고, (1)의 (ii)에 의해 $Q$의 모든 원소 $g$에서 $P(\vec{X} = g) = \nu(g)$이므로 $\vec{X}$는 $(Q, \nu)$를 따른다. 분포의 (1)에 의해 $\{X_i \in B_i\} = \{X_i \in A_i\}$이고, 결합의 (1)의 (ii)에 의해 $\bigcap_i \{X_i \in A_i\} = \{\vec{X} \in \operatorname{Seq}(A_1, \dots, A_n)\}$이다. $A_i \subseteq X_i(\Omega)$이므로 $\operatorname{Seq}(A_1, \dots, A_n) \subseteq Q$이고, 분포의 (3)의 (ii)와 곱 확률공간 항목의 (2)에 의해
$$
\begin{aligned}
&P(X_1 \in B_1, \dots, X_n \in B_n) \\
&\quad = \sum_{g \in \operatorname{Seq}(A_1, \dots, A_n)} \nu(g) \\
&\quad = P_{X_1}(A_1) \cdots P_{X_n}(A_n)
\end{aligned}
$$
이다. 여기서 $P_{X_i}$는 $(X_i(\Omega), m_{X_i})$의 확률이고, 분포의 (2)에 의해 $P_{X_i}(A_i) = P(X_i \in B_i)$이다.

(ii)에서 (iii): $\{1, \dots, n\}$ 안의 증가하는 번호의 열 $j_1 < \cdots < j_r$($r \ge 1$)을 잡자. $i$가 어느 $j_s$와 같으면 $B'_i = B_i$, 아니면 $B'_i = W$로 둔다. 분포의 (1)에 의해 $\{X_i \in W\} = \Omega$이므로 $\bigcap_{i=1}^{n} \{X_i \in B'_i\} = \bigcap_{s=1}^{r} \{X_{j_s} \in B_{j_s}\}$이고, 어느 $j_s$와도 같지 않은 $i$에서 $P(X_i \in B'_i) = 1$이다. (ii)를 $B'_i$에 쓰고 곱 확률공간 항목의 (1)(곱에서 $1$인 항 떼기)을 쓰면
$$
\begin{aligned}
&P\Bigl( \bigcap_{s=1}^{r} \{X_{j_s} \in B_{j_s}\} \Bigr) \\
&\quad = P(X_{j_1} \in B_{j_1}) \cdots P(X_{j_r} \in B_{j_r})
\end{aligned}
$$
이다. 이것이 서로 독립인 사건의 열의 정의이다.

(iii)에서 (ii): 여러 사건의 독립의 (4)이다.

**4의 증명.** (i) $x_1, \dots, x_q \in W$를 잡고, $i = k_t$이면 $B_i = \{x_t\}$, $i$가 어느 $k_t$와도 같지 않으면 $B_i = W$로 두자($k_t$들은 서로 다르므로 $B_i$가 하나로 정해진다. 여러 사건의 독립의 (2)의 첫 문장). (3)에 의해 사건의 열 $\{X_1 \in B_1\}, \dots, \{X_n \in B_n\}$은 서로 독립이고, 그 정의를 증가하는 번호의 열 $k_1 < \cdots < k_q$에 쓰면 $\{X_{k_t} \in B_{k_t}\} = \{X_{k_t} = x_t\}$이므로 원하는 등식이 나온다. 쌍마다 독립: $i \ne j$이면 (Z5)에 의해 $i < j$이거나 $j < i$이다. $i < j$이면 길이 $2$인 증가하는 번호의 열 $i < j$에 앞 문장과 (1)의 (iii)을 쓰면 $X_i$와 $X_j$가 독립이다. $j < i$이면 같은 방법으로 $X_j$와 $X_i$가 독립이고 (1)의 (iv)를 쓴다.

(ii) $y_1, \dots, y_n \in W'$이면 분포의 (6)에 의해 $\{f_i(X_i) = y_i\} = \{X_i \in f_i^{-1}(\{y_i\})\}$이므로, (3)의 (ii)를 $B_i = f_i^{-1}(\{y_i\})$에 쓰면 된다.

**5의 증명.** $\vec{Y}$의 공역은 $\{1, \dots, n - 1\}$에서 $W$로의 함수 전체의 집합이다. 그 원소 $h$와 $y \in W$를 잡자. $i \le n - 1$이면 $B_i = \{h(i)\}$, $B_n = \{y\}$로 두고, $B'_i = B_i$($i \le n - 1$), $B'_n = W$로 둔다. 결합의 (1)의 (ii)를 $X_1, \dots, X_{n-1}$에 쓰면 $\{\vec{Y} = h\} = \bigcap_{i=1}^{n-1} \{X_i = h(i)\}$이므로
$$
\begin{aligned}
&\{\vec{Y} = h\} \cap \{X_n = y\} \\
&\quad = \bigcap_{i=1}^{n} \{X_i \in B_i\}, \\
&\{\vec{Y} = h\} = \bigcap_{i=1}^{n} \{X_i \in B'_i\}
\end{aligned}
$$
이다(둘째 등식에는 $\{X_n \in W\} = \Omega$를 쓴다). $b_i = P(X_i \in B_i)$로 두면 (3)의 (ii)와 유한 곱의 (1)에 의해 첫째 사건의 확률은 $(b_1 \cdots b_{n-1})\,b_n$이고 둘째 사건의 확률은 $(b_1 \cdots b_{n-1}) \cdot 1$이다. 그래서 $P(\vec{Y} = h, X_n = y) = P(\vec{Y} = h)\,P(X_n = y)$이고 $\vec{Y}$와 $X_n$은 독립이다. 둘째 문장은 (2)의 (ii)를 $f = \varphi$로, $g$를 $W$ 위의 항등함수로 두어 쓴 것이다. 셋째 문장: $h$에서의 값이 $\sum_{i=1}^{n-1} h(i)$([[finite-sum-of-reals]]의 범위에서만 정해진 항의 합)인 $\varphi$에 대하여 모든 $\omega$에서 $\varphi(\vec{Y}(\omega)) = \sum_{i=1}^{n-1} X_i(\omega)$이므로 $X_1 + \cdots + X_{n-1} = \varphi(\vec{Y})$이다.

**6의 증명.** (i) 곱 확률공간 항목의 (4)의 첫 문장과 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해, $x \in \Omega_i$이면 $P(Z_i = x) = P(\{\omega \in \Omega : \omega(i) \in \{x\}\}) = P_i(\{x\}) = m_i(x)$이므로 $Z_i$는 $(\Omega_i, m_i)$를 따른다. $x_1, \dots, x_n \in W$를 잡자. 어떤 $k$에서 $x_k \notin \Omega_k$이면 $Z_k(\omega) = \omega(k) \in \Omega_k$이므로 $\{Z_k = x_k\} = \emptyset$이고, (1)의 (ii)의 증명과 같이 양변이 $0$이다. 모든 $i$에서 $x_i \in \Omega_i$이면 $E_i = \{\omega \in \Omega : \omega(i) \in \{x_i\}\} = \{Z_i = x_i\}$이고, 곱 확률공간 항목의 (4)의 둘째 문장에 의해 $E_1, \dots, E_n$은 서로 독립이므로 여러 사건의 독립의 (4)에 의해 $P\bigl(\bigcap_i E_i\bigr) = P(E_1) \cdots P(E_n)$이다. 마지막 문장의 같은 분포는 분포의 (5)의 (ii)이다.

(ii) $Q = \operatorname{Seq}(\Omega_1, \dots, \Omega_n)$이라 하자. 앞 조건이 성립하면, $g \in Q$에서 결합의 (1)의 (ii)와 서로 독립의 정의에 의해 $P(\vec{X} = g) = P(X_1 = g(1)) \cdots P(X_n = g(n))$이고, $g(i) \in \Omega_i$이므로 각 항은 $m_i(g(i))$이어서 이 곱은 $m^{\times}(g)$이다. 그래서 $\vec{X}$는 $(Q, m^{\times})$를 따른다. 거꾸로 $\vec{X}$가 $(Q, m^{\times})$를 따른다고 하자. $(Q, m^{\times})$ 위의 좌표 함수 $Z_1, \dots, Z_n$의 결합 함수 $\vec{Z}$는 모든 $\omega \in Q$에서 $\vec{Z}(\omega) = \omega$이므로 $(Q, m^{\times})$를 따른다. 그래서 분포의 (5)의 (ii)에 의해 $\vec{X}$와 $\vec{Z}$는 같은 분포를 갖는다. $x_1, \dots, x_n \in W$이면 결합의 (1)의 (ii)와 분포의 (5)의 (i)을 $\operatorname{Seq}(\{x_1\}, \dots, \{x_n\})$에 쓰면 $P(X_1 = x_1, \dots, X_n = x_n)$은 $\vec{Z}$의 같은 확률과 같고, $i$마다 분포의 (6)을 $g$에 $g(i)$를 대응시키는 함수에 쓰면 $X_i$와 $Z_i$는 같은 분포를 갖는다. (i)에 의해 $Z_1, \dots, Z_n$은 서로 독립이고 $Z_i$는 $(\Omega_i, m_i)$를 따른다. 그래서 $P(X_1 = x_1, \dots, X_n = x_n) = P(Z_1 = x_1) \cdots P(Z_n = x_n) = P(X_1 = x_1) \cdots P(X_n = x_n)$이므로 $X_1, \dots, X_n$은 서로 독립이고, 분포의 (5)의 (ii)에 의해 $X_i$는 $(\Omega_i, m_i)$를 따른다. 여기서 $Z_i$에 관한 확률은 $(Q, m^{\times})$의 확률이다.

**7의 증명.** $\chi_i = \chi_{A_i}$로 쓰자. 분포의 (7)에 의해 $\{\chi_i = 1\} = A_i$, $\{\chi_i = 0\} = \Omega - A_i$이고 $\chi_i(\Omega) \subseteq \{0, 1\}$이다. $\chi_1, \dots, \chi_n$이 서로 독립이면 (3)의 (iii)을 $B_i = \{1\}$에 쓰면 $A_1, \dots, A_n$이 서로 독립이다. 거꾸로 사건의 열이 서로 독립이면, (1)의 (ii)에 의해 $g \in \operatorname{Seq}(\chi_1(\Omega), \dots, \chi_n(\Omega))$에서 등식을 보이면 된다. $K = \{i : g(i) = 0\}$으로 두고 $i \in K$이면 $C_i = \Omega - A_i$, 아니면 $C_i = A_i$로 두면 $\{\chi_i = g(i)\} = C_i$이다. [[mutually-independent-events|여러 사건의 독립]]의 (4)의 둘째 등식에 의해 $P\bigl(\bigcap_i C_i\bigr) = P(C_1) \cdots P(C_n)$이고, 결합의 (1)의 (ii)에 의해 왼쪽은 $P(\vec{X} = g)$이며 $P(C_i) = m_{\chi_i}(g(i))$이다. 끝 문장은 $n = 2$인 경우에 (1)의 (iii)과 여러 사건의 독립의 (1)을 쓴 것이다.
:::

## 예시와 반례

:::example[곱 확률공간의 두 좌표 함수와 그 합]
$\{1, 2, 3\}$ 위의 균등 확률공간 두 개의 곱 확률공간에서 좌표 함수 $Z_1$, $Z_2$를 생각합시다. (6)의 (i)에 의해 $Z_1$, $Z_2$는 서로 독립이고 둘 다 $\{1, 2, 3\}$ 위의 균등 분포를 따르며, 원소마다의 질량은 $(1/3)(1/3) = 1/9$입니다. $f(x)$가 $x = 3$이면 $1$, 아니면 $0$인 $f : \mathbb{R} \to \mathbb{R}$에 대하여 (2)의 (ii)에 의해 $f(Z_1)$과 $f(Z_2)$도 독립이고, 실제로 $P(f(Z_1) = 1, f(Z_2) = 1) = P(Z_1 = 3, Z_2 = 3) = 1/9 = (1/3)(1/3)$입니다. 반면 $Z_1$과 $Z_1 + Z_2$는 독립이 아닙니다. $Z_1 + Z_2 = 6$인 결과는 두 좌표 함수의 값이 모두 $3$인 것뿐이어서 $P(Z_1 + Z_2 = 6) = 1/9$인데, $P(Z_1 = 1, Z_1 + Z_2 = 6) = 0 \ne (1/3)(1/9)$입니다.
:::

:::counterexample[쌍마다 독립이지만 서로 독립이 아닌 세 지시확률변수]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$, $A_3 = \{1, 4\}$의 지시확률변수를 $\chi_1$, $\chi_2$, $\chi_3$이라 합시다. [[independence-examples|독립의 예와 반례]]의 (1)에 의해 세 사건은 쌍마다 독립이지만 서로 독립이 아니므로, (7)과 (1)의 (iii), [[mutually-independent-events|여러 사건의 독립]]의 (1)에 의해 $\chi_1, \chi_2, \chi_3$은 쌍마다 독립이지만 서로 독립이 아닙니다. 이때 (5)의 결론도 성립하지 않습니다. $\chi_1 + \chi_2 = 2$인 결과는 $1$뿐이므로
$$
\begin{aligned}
&P(\chi_1 + \chi_2 = 2, \chi_3 = 1) = 1/4, \\
&P(\chi_1 + \chi_2 = 2)\,P(\chi_3 = 1) = 1/8
\end{aligned}
$$
이어서 $\chi_1 + \chi_2$와 $\chi_3$은 독립이 아닙니다.
:::

## 확인 질문

:::check[$P(X = c) = 1$인 $c \in S$가 있으면 $X$는 같은 공간 위의 모든 함수 $Y$와 독립인가?]
독립입니다. $F = \{X = c\}$라 하면 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(\Omega - F) = 0$입니다. $y \in T$이고 $E = \{Y = y\}$이면 $E - F \subseteq \Omega - F$이므로 기본 성질의 (1)에 의해 $P(E - F) = 0$이고, 기본 성질의 (4)의 첫 등식에 의해 $P(X = c, Y = y) = P(E) = P(X = c)\,P(Y = y)$입니다. $x \in S$, $x \ne c$이면 $\{X = x\} \subseteq \Omega - F$이므로 같은 까닭으로 $P(X = x) = 0$이고 양변이 $0$입니다. 상수인 함수가 그런 예입니다.
:::

:::check[$X$가 자기 자신과 독립인 것은 언제인가?]
정확히 $P(X = c) = 1$인 $c \in S$가 있을 때입니다. 독립이면 $x \in X(\Omega)$에서 $P(X = x) = P(X = x, X = x) = P(X = x)^2$이므로 $m_X(x)$는 $0$이거나 $1$입니다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (2)에 의해 $m_X$의 값의 합이 $1$이므로, 모든 값이 $0$일 수는 없고 값이 $1$인 $x$가 있습니다. 거꾸로는 앞 질문의 답입니다. 이것은 [[independent-events|두 사건의 독립]]의 (5)와 같은 모양입니다.
:::
