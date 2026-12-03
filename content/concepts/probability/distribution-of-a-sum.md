---
title: 독립인 정수값 확률변수의 합의 분포
title_en: Distribution of a Sum of Independent Integer-Valued Random Variables
aliases: [합성곱, 이산 합성곱, 합의 분포, convolution, convolution of distributions, sum of independent random variables]
kind: theorem
field: probability
msc: ["60E05"]
level: undergrad
summary: 정수값 확률변수의 분포를 정수 전체 위로 늘인 함수와, 정수 위의 0 이상인 함수 두 개의 합성곱을 정의한다. 독립인 두 정수값 확률변수의 합의 분포가 두 분포의 합성곱이라는 것, 합성곱이 교환·결합 법칙을 만족하고 합이 1 인 함수끼리의 합성곱도 합이 1 이라는 것, 서로 독립인 n 개의 합의 분포를 합성곱을 거듭해 얻는다는 것, 값이 0 이상인 정수이면 합성곱이 유한 합이라는 것, 같은 성공 확률의 독립인 두 이항분포의 합이 이항분포라는 것을 증명한다.
requires: [set, subset, function, cartesian-product, even-and-odd, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, binomial-coefficient, binomial-coefficient-identities, number-of-subsets-of-given-size, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, binomial-distribution, geometric-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 7.1절 Sums of Discrete Random Variables, 소절 Convolutions 의 첫 문단 (p.285), Definition 7.1 과 그 뒤 문단 (p.286), Example 7.1 (p.286–287), 두 이항분포의 합성곱에 관한 문단 (p.289); 7.1절 연습문제 3, 5 (p.289), 6 (p.290); 5.1절 Important Distributions, 소절 Negative Binomial Distribution (p.186–187); 10.1절 Generating Functions for Discrete Distributions, Example 10.6 (p.372)
    checked: original
    note: "출처 7.1절(p.285)은 값이 정수인 확률변수만 다루고 분포 함수를 정수 전체 위로 늘여 정의되지 않은 곳에서 0 으로 둔다. 이 항목의 m_X^ℤ 가 그 늘인 함수이다. 출처는 Z = X + Y 의 사건 {Z = z} 가 k 를 정수 전체로 움직인 'X = k 이고 Y = z − k' 인 사건들의 서로소인 합집합이라는 것에서 P(Z = z) = Σ_k P(X = k)·P(Y = z − k) 를 얻고(p.285), Definition 7.1(p.286)에서 이것을 합성곱 m_3 = m_1 ∗ m_2 로 정의한다. 이 항목은 합성곱을 0 이상인 값의 함수에 대해 순서를 쓰지 않는 합으로 정의하고, (2)에서 같은 식을 결합분포의 주변분포 공식으로 증명한다. 출처 p.286 은 합성곱이 교환 법칙을 만족한다는 것은 'easy to see' 이고 결합 법칙은 'straightforward to show' 라고만 적는다. 이 항목의 (3)의 (i), (ii)가 이것을 전단사로 옮기기와 이중 합의 순서 바꾸기로 증명한다. 출처 p.286 은 같은 분포를 갖는 독립 시행의 합 S_n 을 S_n = S_{n−1} + X_n 으로 쓰고 S_n 의 분포를 귀납으로 구할 수 있다고 적는다. 이 항목의 (4)는 그 단계에 필요한 S_{k−1} 과 X_k 의 독립을 independent-random-variables (5)로 얻는다. 출처 p.289 는 모수가 m, p 인 이항분포와 n, p 인 이항분포의 합성곱이 모수가 m + n, p 인 이항분포라는 것이 동전을 m 번 던진 뒤 n 번 더 던지는 실험을 생각하면 쉽게 나온다고 적는다. 이 항목의 (6)은 이것을 방데르몽드 항등식으로 증명한다. 예시 '세 값의 균등 분포와 두 값의 균등 분포의 합'은 출처 Example 7.1(p.286–287, 주사위 두 번의 합)과 7.1절 연습문제 3, 5(p.289)가 작은 분포 둘의 합성곱을 구하는 것과 같은 발상이다. 확인 질문 '$X$, $Y$가 독립인 확률변수이고 $X(\\Omega) \\subseteq \\mathbb{N}$, $Y(\\Omega) \\subseteq \\mathbb{N}$이며 둘 다 기하분포 $g_p$를 따르면 $P(X + Y = 3)$은?'은 출처 p.289 가 공통 모수 p 인 기하분포 k 개의 합성곱이 음이항분포라고 적는 문장과 7.1절 연습문제 6(p.290, r 번째 성공 전의 실패 횟수 T_r 의 분포)의 r = 2 인 경우와 닿아 있다(그 연습문제는 시행 횟수가 아니라 실패 횟수를 센다). 출처 5.1절 소절 Negative Binomial Distribution(p.186–187)은 k 번째 앞면이 나올 때까지 던진 횟수 X 의 분포 u(x, k, p) = C(x − 1, k − 1) p^k q^{x−k} 를 구하고 X 를 모수가 p 인 기하분포를 따르는 결과 k 개의 합으로 이해할 수 있다고 적는데, 이 확인 질문의 값은 그 k = 2, x = 3 인 경우이다. 출처 10.1절 Example 10.6(p.372)은 값이 0 이상인 정수이고 같은 기하분포를 따르는 독립인 X, Y 의 합 Z = X + Y 의 분포를 생성함수로 구해 음이항분포라고 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(합성곱의 결합 법칙 증명 통독, 포아송 극한의 λ ≤ n 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건, 분포 $m_X$, 분포를 따른다, 정수값 확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 두 확률변수의 합 $X + Y$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이고, 독립과 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이며, 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. $[0, \infty]$와 그 연산은 [[extended-nonnegative-reals]]의 것이고, 집합 위의 $0$ 이상인 항의 합 $\sum_{k \in A} u(k)$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 합의 기호 $\sum_{k=r}^{s}$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**정수 위로 늘인 분포.** $X$가 정수값 확률변수이면 $k \in \mathbb{Z}$에서의 값이 $P(X = k)$인 함수를 $m_X^{\mathbb{Z}} : \mathbb{Z} \to \mathbb{R}$로 쓴다.

**합성곱.** $u$, $v$가 $\mathbb{Z}$에서 $[0, \infty]$로의 함수이면, $j \in \mathbb{Z}$에서의 값이
$$
(u * v)(j) = \sum_{k \in \mathbb{Z}} u(k)\, v(j - k)
$$
인 함수 $u * v : \mathbb{Z} \to [0, \infty]$를 $u$와 $v$의 **합성곱**(convolution)이라 한다. 오른쪽은 $k$에서의 값이 $u(k)\,v(j - k)$인 함수 $\mathbb{Z} \to [0, \infty]$의 합이다. 값이 $0$ 이상인 실숫값 함수 $\mathbb{Z} \to \mathbb{R}$는 $[0, \infty]$에 값을 갖는 함수로 본다.

다음이 성립한다.

1. (정수 위로 늘인 분포) $X$가 정수값 확률변수이면 $m_X^{\mathbb{Z}}$의 값은 $0$ 이상 $1$ 이하이고, $k \in X(\Omega)$에서 $m_X^{\mathbb{Z}}(k) = m_X(k)$, $k \in \mathbb{Z} - X(\Omega)$에서 $m_X^{\mathbb{Z}}(k) = 0$이며, $\sum_{k \in \mathbb{Z}} m_X^{\mathbb{Z}}(k) = 1$이다. 따라서 $(\mathbb{Z}, m_X^{\mathbb{Z}})$는 이산 확률공간이고 $X$는 이것을 따른다.
2. (독립인 두 확률변수의 합) $X$, $Y$가 독립인 정수값 확률변수이면 $X + Y$는 정수값 확률변수이고 $m_{X+Y}^{\mathbb{Z}} = m_X^{\mathbb{Z}} * m_Y^{\mathbb{Z}}$이다. 곧 모든 $j \in \mathbb{Z}$에서
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = j - k)
   \end{aligned}
   $$
   이다.
3. (합성곱의 성질) $u$, $v$, $w$가 $\mathbb{Z}$에서 $[0, \infty]$로의 함수라 하자.
   - (i) (교환 법칙) $u * v = v * u$이다.
   - (ii) (결합 법칙) $(u * v) * w = u * (v * w)$이다.
   - (iii) (전체의 합) $\sum_{j \in \mathbb{Z}} (u * v)(j) = \Bigl(\sum_{k \in \mathbb{Z}} u(k)\Bigr)\Bigl(\sum_{k \in \mathbb{Z}} v(k)\Bigr)$이다. 특히 $\sum_{k \in \mathbb{Z}} u(k) = \sum_{k \in \mathbb{Z}} v(k) = 1$이면 $u * v$의 값은 모두 $0$ 이상 $1$ 이하인 실수이고 $\sum_{j \in \mathbb{Z}} (u * v)(j) = 1$이다.
4. (서로 독립인 $n$개의 합) $n \ge 2$이고 $X_1, \dots, X_n$이 서로 독립인 정수값 확률변수라 하자. $1 \le k \le n$마다 $\omega$에서의 값이 $\sum_{i=1}^{k} X_i(\omega)$인 확률변수를 $S_k$라 하면, 모든 $S_k$는 정수값 확률변수이고 $m_{S_1}^{\mathbb{Z}} = m_{X_1}^{\mathbb{Z}}$이며, $2 \le k \le n$에서
   $$
   m_{S_k}^{\mathbb{Z}} = m_{S_{k-1}}^{\mathbb{Z}} * m_{X_k}^{\mathbb{Z}}
   $$
   이다.
5. (값이 $0$ 이상인 정수일 때) $X$, $Y$가 독립인 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, $Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이면, 음의 정수 $j$에서 $P(X + Y = j) = 0$이고 $0$ 이상인 정수 $j$에서
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k=0}^{j} P(X = k)\,P(Y = j - k)
   \end{aligned}
   $$
   이다. 오른쪽은 $(\mathbb{R}, +)$에서의 유한 합이다.
6. (이항분포의 합) $m$, $n$이 자연수이고 $p$가 $0 \le p \le 1$인 실수이며, $X$, $Y$가 독립인 정수값 확률변수로서 $X$는 이항분포 $b_{m,p}$를, $Y$는 이항분포 $b_{n,p}$를 따르면, $X + Y$는 이항분포 $b_{m+n,p}$를 따른다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the events determined by a function, the distribution $m_X$, having a given distribution, and integer-valued random variables are as in the entry on random variables and their distributions. The sum $X + Y$ of two random variables is as in (4) of the entry on joint and marginal distributions, independence and mutual independence are as in the entry on independent random variables, and the binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions. $[0, \infty]$ and its operations are as in the entry on the extended nonnegative reals, and the sum $\sum_{k \in A} u(k)$ of nonnegative terms over a set is as in the entry of that name. The summation symbol $\sum_{k=r}^{s}$ and the integer interval $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

**Distribution extended to the integers.** If $X$ is an integer-valued random variable, the function $\mathbb{Z} \to \mathbb{R}$ whose value at $k \in \mathbb{Z}$ is $P(X = k)$ is written $m_X^{\mathbb{Z}}$.

**Convolution.** If $u$, $v$ are functions from $\mathbb{Z}$ to $[0, \infty]$, the function $u * v : \mathbb{Z} \to [0, \infty]$ whose value at $j \in \mathbb{Z}$ is
$$
(u * v)(j) = \sum_{k \in \mathbb{Z}} u(k)\, v(j - k)
$$
is called the **convolution** of $u$ and $v$. The right side is the sum of the function $\mathbb{Z} \to [0, \infty]$ whose value at $k$ is $u(k)\,v(j - k)$. A real-valued function $\mathbb{Z} \to \mathbb{R}$ with nonnegative values is regarded as a function with values in $[0, \infty]$.

The following hold.

1. (Distribution extended to the integers) If $X$ is an integer-valued random variable, the values of $m_X^{\mathbb{Z}}$ lie between $0$ and $1$, $m_X^{\mathbb{Z}}(k) = m_X(k)$ for $k \in X(\Omega)$, $m_X^{\mathbb{Z}}(k) = 0$ for $k \in \mathbb{Z} - X(\Omega)$, and $\sum_{k \in \mathbb{Z}} m_X^{\mathbb{Z}}(k) = 1$. Hence $(\mathbb{Z}, m_X^{\mathbb{Z}})$ is a discrete probability space and $X$ has this distribution.
2. (Sum of two independent random variables) If $X$, $Y$ are independent integer-valued random variables, then $X + Y$ is an integer-valued random variable and $m_{X+Y}^{\mathbb{Z}} = m_X^{\mathbb{Z}} * m_Y^{\mathbb{Z}}$. That is, for all $j \in \mathbb{Z}$,
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = j - k).
   \end{aligned}
   $$
3. (Properties of convolution) Let $u$, $v$, $w$ be functions from $\mathbb{Z}$ to $[0, \infty]$.
   - (i) (Commutativity) $u * v = v * u$.
   - (ii) (Associativity) $(u * v) * w = u * (v * w)$.
   - (iii) (Total sum) $\sum_{j \in \mathbb{Z}} (u * v)(j) = \Bigl(\sum_{k \in \mathbb{Z}} u(k)\Bigr)\Bigl(\sum_{k \in \mathbb{Z}} v(k)\Bigr)$. In particular, if $\sum_{k \in \mathbb{Z}} u(k) = \sum_{k \in \mathbb{Z}} v(k) = 1$, then all values of $u * v$ are real numbers between $0$ and $1$ and $\sum_{j \in \mathbb{Z}} (u * v)(j) = 1$.
4. (Sum of $n$ mutually independent random variables) Let $n \ge 2$ and let $X_1, \dots, X_n$ be mutually independent integer-valued random variables. For $1 \le k \le n$ let $S_k$ be the random variable whose value at $\omega$ is $\sum_{i=1}^{k} X_i(\omega)$. Then every $S_k$ is an integer-valued random variable, $m_{S_1}^{\mathbb{Z}} = m_{X_1}^{\mathbb{Z}}$, and for $2 \le k \le n$,
   $$
   m_{S_k}^{\mathbb{Z}} = m_{S_{k-1}}^{\mathbb{Z}} * m_{X_k}^{\mathbb{Z}}.
   $$
5. (Values in the nonnegative integers) If $X$, $Y$ are independent random variables with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$ and $Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, then $P(X + Y = j) = 0$ for negative integers $j$, and for integers $j \ge 0$,
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k=0}^{j} P(X = k)\,P(Y = j - k),
   \end{aligned}
   $$
   where the right side is a finite sum in $(\mathbb{R}, +)$.
6. (Sum of binomial distributions) If $m$, $n$ are natural numbers, $p$ is a real number with $0 \le p \le 1$, and $X$, $Y$ are independent integer-valued random variables such that $X$ has the binomial distribution $b_{m,p}$ and $Y$ has the binomial distribution $b_{n,p}$, then $X + Y$ has the binomial distribution $b_{m+n,p}$.
:::

## 직관

두 수 $X$와 $Y$의 합이 $j$가 되는 방법은 "$X$가 $k$이고 $Y$가 $j - k$"를 $k$마다 모은 것입니다. 두 확률변수가 독립이면 그 각각의 확률이 $P(X = k)\,P(Y = j - k)$이므로, 합의 분포는 두 분포만으로 정해지고 합성곱이 그 식입니다. 독립을 가정하지 않으면 합의 분포는 두 분포만으로 정해지지 않을 수 있습니다(아래 반례).

합성곱은 교환·결합 법칙을 만족하므로((3)), 예를 들어 함수 세 개의 합성곱 $(u * v) * w$, $u * (v * w)$, $(v * u) * w$는 모두 같습니다. 다만 거듭한 합성곱이 서로 독립인 여러 확률변수의 합의 분포라는 것은 (4)처럼 앞의 것들의 합과 다음 것이 독립이라는 데서 옵니다.

## 증명

:::idea
(2)는 결합분포의 주변분포 공식을 순서쌍 $(X + Y, X)$에 쓰고 독립으로 곱을 나눈다. (3)은 정수 위의 전단사로 첨자를 옮기고 이중 합의 순서를 바꾼다. (4)는 앞의 $k - 1$개의 합과 $k$번째가 독립이라는 것과 (2)이다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (9)"처럼, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (3)"처럼, [[independent-random-variables|독립인 확률변수]]의 번호를 "독립의 (5)"처럼 쓴다. $[0, \infty]$의 덧셈과 곱셈의 교환·결합 법칙은 [[extended-nonnegative-reals]]의 것이고, 실수의 계산은 [[real-number-arithmetic]]의 것이다. 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다.

**1의 증명.** $m_X^{\mathbb{Z}}$의 값은 확률이므로 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0$ 이상 $1$ 이하이다. $k \in X(\Omega)$이면 $m_X^{\mathbb{Z}}(k) = P(X = k) = m_X(k)$이고, $k \in \mathbb{Z} - X(\Omega)$이면 분포의 (1)에 의해 $P(X = k) = 0$이다. $X(\Omega) \subseteq \mathbb{Z}$이므로 합의 (3)의 등호 부분과 분포의 (2)에 의해 $\sum_{k \in \mathbb{Z}} m_X^{\mathbb{Z}}(k) = \sum_{k \in X(\Omega)} m_X(k) = 1$이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 $\mathbb{Z}$는 가산이므로 $(\mathbb{Z}, m_X^{\mathbb{Z}})$는 이산 확률공간이고, 모든 $k \in \mathbb{Z}$에서 $P(X = k) = m_X^{\mathbb{Z}}(k)$이므로 $X$는 이것을 따른다.

**2의 증명.** $X(\omega)$와 $Y(\omega)$가 정수이므로 $(X + Y)(\omega) = X(\omega) + Y(\omega)$는 정수이다. $Z = X + Y$로 두고 $j \in \mathbb{Z}$라 하자. [[joint-distribution|결합분포와 주변분포]]의 (2)의 (i)을 두 함수 $Z$, $X$에 쓰면
$$
P(Z = j) = \sum_{k \in X(\Omega)} P(Z = j, X = k)
$$
이다. $X(\omega) = k$인 $\omega$에서 $Z(\omega) = j$인 것은 정확히 $Y(\omega) = j - k$일 때이므로 $\{Z = j\} \cap \{X = k\} = \{X = k\} \cap \{Y = j - k\}$이고, $X$와 $Y$가 독립이므로 그 확률은 $P(X = k)\,P(Y = j - k)$이다. $k \in \mathbb{Z} - X(\Omega)$이면 (1)에 의해 $P(X = k) = 0$이어서 이 곱이 $0$이므로, 합의 (3)의 등호 부분에 의해
$$
\begin{aligned}
&P(Z = j) \\
&= \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = j - k) \\
&= (m_X^{\mathbb{Z}} * m_Y^{\mathbb{Z}})(j)
\end{aligned}
$$
이다.

**3의 증명.** 정수 $c$마다 $k$에 $c - k$를 대응시키는 함수 $\mathbb{Z} \to \mathbb{Z}$와 $k$에 $k + c$를 대응시키는 함수 $\mathbb{Z} \to \mathbb{Z}$는 전단사이다(앞의 것은 자기 자신이 역함수이고, 뒤의 것은 $k$에 $k - c$를 대응시키는 함수가 역함수이다).

(i) $j \in \mathbb{Z}$라 하자. 합의 (7)을 $k$에 $j - k$를 대응시키는 전단사에 쓰면
$$
\begin{aligned}
&(u * v)(j) \\
&= \sum_{k \in \mathbb{Z}} u(j - k)\, v(j - (j - k)) \\
&= \sum_{k \in \mathbb{Z}} v(k)\, u(j - k) = (v * u)(j)
\end{aligned}
$$
이다.

(ii) $j \in \mathbb{Z}$라 하자. 정의와 합의 (4)의 상수배에 의해
$$
\begin{aligned}
&((u * v) * w)(j) \\
&= \sum_{l \in \mathbb{Z}} \sum_{k \in \mathbb{Z}} u(k)\,v(l - k)\,w(j - l)
\end{aligned}
$$
이고, 합의 (9)(토넬리)에 의해 두 합의 순서를 바꿀 수 있다. $k$를 고정하면 합의 (7)을 $t$에 $t + k$를 대응시키는 전단사에 써서
$$
\begin{aligned}
&\sum_{l \in \mathbb{Z}} v(l - k)\,w(j - l) \\
&= \sum_{t \in \mathbb{Z}} v(t)\,w((j - k) - t) \\
&= (v * w)(j - k)
\end{aligned}
$$
이다. 합의 (4)의 상수배로 $u(k)$를 안쪽 합 밖으로 내면
$$
\begin{aligned}
&((u * v) * w)(j) \\
&= \sum_{k \in \mathbb{Z}} u(k)\,(v * w)(j - k)
\end{aligned}
$$
이고, 이것은 $(u * (v * w))(j)$이다.

(iii) 합의 (9)와 (4)에 의해
$$
\begin{aligned}
&\sum_{j \in \mathbb{Z}} (u * v)(j) \\
&= \sum_{k \in \mathbb{Z}} \sum_{j \in \mathbb{Z}} u(k)\,v(j - k) \\
&= \sum_{k \in \mathbb{Z}} u(k) \sum_{j \in \mathbb{Z}} v(j - k)
\end{aligned}
$$
이다. $k$를 고정하면 합의 (7)을 $j$에 $j - k$를 대응시키는 전단사에 써서 $\sum_{j \in \mathbb{Z}} v(j - k) = \sum_{t \in \mathbb{Z}} v(t)$이고, 합의 (4)의 상수배로 이 상수를 밖으로 내면 원하는 등식을 얻는다. 두 합이 $1$이면 오른쪽은 $1 \cdot 1 = 1$이고, 합의 (2)의 (ii)에 의해 모든 $j$에서 $0 \le (u * v)(j) \le 1$이므로 $(u * v)(j)$는 실수이다.

**4의 증명.** 정수끼리의 합은 정수이므로 $k$에 대한 귀납법으로 모든 $S_k(\omega)$는 정수이다([[finite-sum-of-reals]]의 (2), (3)). 그 (2)에 의해 $S_1(\omega) = X_1(\omega)$이므로 $S_1 = X_1$이고 $m_{S_1}^{\mathbb{Z}} = m_{X_1}^{\mathbb{Z}}$이다. $2 \le k \le n$이라 하자. $1 < 2 < \cdots < k$는 $\{1, \dots, n\}$ 안의 증가하는 번호의 열이므로 독립의 (4)의 (i)에 의해 $X_1, \dots, X_k$는 서로 독립이다. 독립의 (5)를 이 $k$개에 쓰면 $\omega$에서의 값이 $\sum_{i=1}^{k-1} X_i(\omega)$인 확률변수, 곧 $S_{k-1}$과 $X_k$는 독립이다. finite-sum-of-reals 의 (3)에 의해 $S_k(\omega) = S_{k-1}(\omega) + X_k(\omega)$이므로 $S_k = S_{k-1} + X_k$이고, (2)를 $S_{k-1}$과 $X_k$에 쓰면 원하는 등식을 얻는다.

**5의 증명.** $X$, $Y$는 정수값 확률변수이므로 (2)에 의해 $j \in \mathbb{Z}$에서 $P(X + Y = j) = \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = j - k)$이다. $k < 0$이면 $k \notin X(\Omega)$이므로 (1)에 의해 $P(X = k) = 0$이고, $k > j$이면 $j - k < 0$이어서 $P(Y = j - k) = 0$이다. 따라서 항이 $0$이 아닐 수 있는 $k$는 $0 \le k \le j$인 것뿐이다. $j < 0$이면 모든 항이 $0$이므로 합의 (5)에 의해 $P(X + Y = j) = 0$이다. $j \ge 0$이면 합의 (3)의 등호 부분에 의해 합은 유한집합 $\{0, \dots, j\}$ 위의 합이고, 합의 (2)의 (i)과 합 항목의 "유한집합 위의 합"의 정의에 의해(항이 모두 실수이다) 이것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 합이며, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $(\mathbb{R}, +)$에서의 $\sum_{k=0}^{j}$와 같다.

**6의 증명.** $q = 1 - p$로 두자. $X$가 $(\{0, \dots, m\}, b_{m,p})$를 따르므로 분포의 (3)의 (ii)에 의해 $k \in \mathbb{Z} - \{0, \dots, m\}$이면 $P(X = k) = 0$이고, $k \in \{0, \dots, m\}$이면 $P(X = k) = b_{m,p}(k)$이다. $Y$도 같다. $j \in \{0, \dots, m + n\}$이라 하자. (2)에 의해 $P(X + Y = j) = \sum_{k \in \mathbb{Z}} P(X = k)\,P(Y = j - k)$이고, 5의 증명과 같이 항이 $0$이 아닐 수 있는 $k$는 $\{0, \dots, j\}$의 원소뿐이다. $k \in \{0, \dots, j\}$에서 $t(k) = C(m, k)\,C(n, j - k)\,p^j q^{m+n-j}$로 두자.

- $k \le m$이고 $j - k \le n$이면 [[power-of-a-real-number]]의 (2)의 (i)에 의해 $p^k p^{j-k} = p^j$, $q^{m-k} q^{n-j+k} = q^{m+n-j}$이므로 $P(X = k)\,P(Y = j - k) = b_{m,p}(k)\,b_{n,p}(j - k) = t(k)$이다.
- $k > m$이거나 $j - k > n$이면 왼쪽 $P(X = k)\,P(Y = j - k)$는 $0$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(m, k) = 0$이거나 $C(n, j - k) = 0$이어서 $t(k) = 0$이다.

따라서 합의 (3)의 등호 부분과 5의 증명의 마지막 문장, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&P(X + Y = j) \\
&= p^j q^{m+n-j} \sum_{k=0}^{j} C(m, k)\,C(n, j - k)
\end{aligned}
$$
이다. [[binomial-coefficient-identities|이항계수의 항등식]]의 (3)(방데르몽드 항등식)에 의해 이 합은 $C(m + n, j)$이므로($(\mathbb{Z}, +)$에서의 합과 $(\mathbb{R}, +)$에서의 합이 같은 수라는 것은 원소의 개수가 정해진 부분집합의 개수의 (4)의 마지막 문장이다) $P(X + Y = j) = b_{m+n,p}(j)$이다. 이것이 모든 $j \in \{0, \dots, m + n\}$에서 성립하므로 $X + Y$는 이항분포 $b_{m+n,p}$를 따른다.
:::

## 예시와 반례

:::example[세 값의 균등 분포와 두 값의 균등 분포의 합]
$\{1, 2, 3\}$ 위의 균등 확률공간과 $\{0, 1\}$ 위의 균등 확률공간의 곱 확률공간에서 두 좌표 함수를 $X$, $Y$라 하면, [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $X$와 $Y$는 독립이고 $X$는 $\{1, 2, 3\}$ 위의 균등 분포를, $Y$는 $\{0, 1\}$ 위의 균등 분포를 따릅니다. $X$, $Y$는 정수값 확률변수이고, (5)에 의해
$$
\begin{aligned}
&P(X + Y = 1) = \tfrac13 \cdot \tfrac12 = \tfrac16, \\
&P(X + Y = 2) = \tfrac13 \cdot \tfrac12 + \tfrac13 \cdot \tfrac12 = \tfrac13, \\
&P(X + Y = 3) = \tfrac13 \cdot \tfrac12 + \tfrac13 \cdot \tfrac12 = \tfrac13, \\
&P(X + Y = 4) = \tfrac13 \cdot \tfrac12 = \tfrac16
\end{aligned}
$$
이고, 나머지 정수 $j$에서는 $P(X + Y = j) = 0$입니다. 네 값의 합은 $1$입니다.
:::

:::counterexample[독립이 아닌 두 확률변수의 합]
$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = 4 - \omega$라 합시다. $X$와 $Y$는 둘 다 $\{1, 2, 3\}$ 위의 균등 분포를 따르지만, 모든 결과에서 $X + Y = 4$이므로 $P(X + Y = 4) = 1$입니다. 한편 $(m_X^{\mathbb{Z}} * m_Y^{\mathbb{Z}})(4) = \tfrac19 + \tfrac19 + \tfrac19 = \tfrac13$이어서 (2)의 등식이 성립하지 않습니다. $P(X = 1, Y = 1) = 0$이고 $P(X = 1)\,P(Y = 1) = 1/9$이므로 $X$와 $Y$는 독립이 아닙니다.
:::

## 확인 질문

:::check[$X$, $Y$가 독립인 정수값 확률변수이고 둘 다 성공 확률이 $p$인 베르누이 분포를 따르면 $P(X + Y = 1)$은?]
$2p(1 - p)$입니다. (6)을 $m = n = 1$에 쓰면 $X + Y$는 이항분포 $b_{2,p}$를 따르므로 $P(X + Y = 1) = b_{2,p}(1) = C(2, 1)\,p\,(1 - p) = 2p(1 - p)$입니다.
:::

:::check[$X$, $Y$가 독립인 확률변수이고 $X(\Omega) \subseteq \mathbb{N}$, $Y(\Omega) \subseteq \mathbb{N}$이며 둘 다 기하분포 $g_p$를 따르면 $P(X + Y = 3)$은?]
$2p^2(1 - p)$입니다. (5)에 의해 $P(X + Y = 3) = \sum_{k=0}^{3} P(X = k)\,P(Y = 3 - k)$이고, $0 \notin \mathbb{N}$이므로 $k = 0$과 $k = 3$인 항은 $0$입니다. [[geometric-distribution|기하분포]]의 정의에 의해 $P(X = 1) = P(Y = 1) = p$, $P(X = 2) = P(Y = 2) = (1 - p)p$이므로 합은 $p \cdot (1 - p)p + (1 - p)p \cdot p = 2p^2(1 - p)$입니다.
:::
