---
title: 기댓값의 선형성
title_en: Linearity of Expectation
aliases: [기댓값의 덧셈, 기댓값의 단조성, linearity of expectation, monotonicity of expectation]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 기댓값이 있는 두 확률변수 X, Y 와 실수 c 에 대하여 cX + Y 의 기댓값이 있고 𝔼(cX + Y) = c𝔼(X) + 𝔼(Y) 이다. 0 이상인 확률변수에서는 같은 등식이 [0, ∞] 에서 늘 성립한다. 기댓값은 단조이고 |𝔼(X)| ≤ 𝔼(|X|) 이며, 기댓값이 유한한 0 이상의 확률변수로 눌리는 확률변수는 기댓값이 있다. 확률변수 n 개의 합의 기댓값은 기댓값의 합이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, extended-nonnegative-reals, finite-sum-of-reals, series-in-extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, discrete-probability-space-examples, uniform-distribution, random-variable-and-its-distribution, joint-distribution, expectation, expectation-from-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, 소절 The Sum of Two Random Variables, Theorem 6.2 (p.231), p.232 의 귀납에 관한 문단; 6.2절 Variance of Discrete Random Variables, 소절 Properties of Variance 의 첫 문단 (p.259), 6.2절 연습문제 4 (p.263)
    checked: original
    note: "출처 Theorem 6.2(p.231)는 X, Y 가 유한 기댓값을 갖는 실숫값 확률변수일 때 E(X + Y) = E(X) + E(Y), E(cX) = cE(X) 를 진술하고, 증명은 Theorem 6.1 을 결합 확률변수 (X, Y) 와 φ(x, y) = x + y 에 써서 X, Y 의 값의 집합 Ω_X, Ω_Y 위의 이중합 Σ_j Σ_k (x_j + y_k)P(X = x_j, Y = y_k) 를 두 이중합으로 나누어 한다. 출처는 그 뒤(p.232)에서 'It is easy to prove by mathematical induction' 이라며 이것이 유한 개의 확률변수의 합으로 늘어난다고 적고, 더하는 확률변수들의 독립이 가정으로 필요하지 않았다는 것('First Fundamental Mystery of Probability')을 적는다. 이 항목의 직관의 '독립이든 아니든' 문장이 그 대목과 같은 말이다. 이 항목은 확률변수를 같은 표본공간 위의 함수로 두므로 등식을 표본공간 위의 합의 선형성(absolutely-summable-function 의 (3))으로 바로 얻고, (5)에서 n 개의 합을 끝항 떼기와 귀납으로 증명한다. 출처 6.2절 소절 Properties of Variance 의 첫 문단(p.259)은 'E(cX) = cE(X) and E(X + c) = E(X) + c' 라고 적고 이 둘이 기댓값이 선형이라는 것을 뜻한다고 한다. 이 항목의 (2)의 '특히' 부분이 그것이다. 출처의 E(X + c) 는 이 항목의 X + c 와 같다. 6.2절 연습문제 4(p.263)는 E(X) = 100 일 때 (b) E(3X + 10), (c) E(−X) 를 구하라고 한다. 예시 '주사위 눈의 일차식'이 E(cX + d) 꼴을 구하는 것과 같은 발상이다. (1), (3), (4)는 이 강의의 기댓값의 정의(0 이상인 확률변수의 [0, ∞] 값 기댓값, 절대합가능)에 맞추어 둔 진술이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Thm 6.4 의 가정 원문 대조, 0·∞ = 0 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것, $|X|$는 [[expectation|기댓값]]의 것이고, 확률변수의 합 $X + Y$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이다. $[0, \infty]$와 그 계산은 [[extended-nonnegative-reals]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $\mathbb{E}$는 그 위의 기댓값이며 $X$, $Y$는 그 위의 확률변수, $c$는 실수이다. $\omega$에서의 값이 $c\,X(\omega)$, $X(\omega) - Y(\omega)$, $X(\omega) + c$인 확률변수를 $cX$, $X - Y$, $X + c$로 쓴다. $n$이 자연수이고 $1 \le i \le n$인 정수 $i$마다 확률변수 $X_i$가 정해져 있으면 $\omega$에서의 값이 [[finite-sum-of-reals|유한 합]] $\sum_{i=1}^{n} X_i(\omega)$인 확률변수를 $X_1 + \cdots + X_n$으로 쓴다.

다음이 성립한다.

1. ($0$ 이상인 확률변수) $X$, $Y$가 $0$ 이상이고 $c \ge 0$이면 $X + Y$, $cX$는 $0$ 이상이고, $[0, \infty]$에서
   $$
   \begin{aligned}
   \mathbb{E}(X + Y) &= \mathbb{E}(X) + \mathbb{E}(Y), \\
   \mathbb{E}(cX) &= c\,\mathbb{E}(X)
   \end{aligned}
   $$
   이다. 특히 $c = 0$이면 $\mathbb{E}(X)$가 $\infty$여도 $\mathbb{E}(cX) = 0$이다.
2. (선형성) $X$와 $Y$의 기댓값이 있으면 $cX + Y$와 $X - Y$의 기댓값이 있고
   $$
   \begin{aligned}
   \mathbb{E}(cX + Y) &= c\,\mathbb{E}(X) + \mathbb{E}(Y), \\
   \mathbb{E}(X - Y) &= \mathbb{E}(X) - \mathbb{E}(Y)
   \end{aligned}
   $$
   이다. 특히 $\mathbb{E}(X + Y) = \mathbb{E}(X) + \mathbb{E}(Y)$, $\mathbb{E}(cX) = c\,\mathbb{E}(X)$이고, $X + c$의 기댓값이 있으며 $\mathbb{E}(X + c) = \mathbb{E}(X) + c$이다.
3. (단조성)
   - (i) $X$의 기댓값이 있고 모든 $\omega \in \Omega$에서 $X(\omega) \ge 0$이면 $\mathbb{E}(X) \ge 0$이다.
   - (ii) 모든 $\omega \in \Omega$에서 $X(\omega) \le Y(\omega)$라 하자. $X$, $Y$가 $0$ 이상이면 $[0, \infty]$에서 $\mathbb{E}(X) \le \mathbb{E}(Y)$이다. $X$와 $Y$의 기댓값이 있으면 $\mathbb{E}(X) \le \mathbb{E}(Y)$이다.
   - (iii) (ii)의 두 문장은 "모든 $\omega \in \Omega$에서" 대신 "$m(\omega) > 0$인 모든 $\omega \in \Omega$에서"로 가정해도 성립한다.
   - (iv) $X$의 기댓값이 있으면 $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$이다.
4. (눌리는 확률변수) $Y$가 $0$ 이상이고 $\mathbb{E}(Y) < \infty$이며 모든 $\omega \in \Omega$에서 $|X(\omega)| \le Y(\omega)$이면 $X$의 기댓값이 있고 $|\mathbb{E}(X)| \le \mathbb{E}(Y)$이다. 특히 실수 $M$이 있어 모든 $\omega \in \Omega$에서 $|X(\omega)| \le M$이면 $X$의 기댓값이 있고 $|\mathbb{E}(X)| \le M$이다.
5. ($n$개의 합) $n$이 자연수이고 $X_1, \dots, X_n$이 확률변수라 하자.
   - (i) 모든 $X_i$가 $0$ 이상이면 $X_1 + \cdots + X_n$은 $0$ 이상이고 $\mathbb{E}(X_1 + \cdots + X_n) = \sum_{i=1}^{n} \mathbb{E}(X_i)$이다. 오른쪽은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 $[0, \infty]$의 유한 합이다.
   - (ii) 모든 $X_i$의 기댓값이 있으면 $X_1 + \cdots + X_n$의 기댓값이 있고 $\mathbb{E}(X_1 + \cdots + X_n) = \sum_{i=1}^{n} \mathbb{E}(X_i)$이다.
:::

:::english
Expected values, nonnegative random variables, having an expected value, and $|X|$ are as in the entry on expected value; the sum $X + Y$ of random variables is as in (4) of the entry on joint and marginal distributions. $[0, \infty]$ and its arithmetic are as in the entry on extended nonnegative reals. Below, $(\Omega, m)$ is a discrete probability space with expected value $\mathbb{E}$, $X$ and $Y$ are random variables on it, and $c$ is a real number. We write $cX$, $X - Y$, $X + c$ for the random variables with values $c\,X(\omega)$, $X(\omega) - Y(\omega)$, $X(\omega) + c$ at $\omega$. If $n$ is a natural number and a random variable $X_i$ is given for each integer $i$ with $1 \le i \le n$, we write $X_1 + \cdots + X_n$ for the random variable whose value at $\omega$ is the finite sum $\sum_{i=1}^{n} X_i(\omega)$.

The following hold.

1. (Nonnegative random variables) If $X$, $Y$ are nonnegative and $c \ge 0$, then $X + Y$ and $cX$ are nonnegative, and in $[0, \infty]$
   $$
   \begin{aligned}
   \mathbb{E}(X + Y) &= \mathbb{E}(X) + \mathbb{E}(Y), \\
   \mathbb{E}(cX) &= c\,\mathbb{E}(X).
   \end{aligned}
   $$
   In particular, if $c = 0$ then $\mathbb{E}(cX) = 0$ even if $\mathbb{E}(X) = \infty$.
2. (Linearity) If $X$ and $Y$ have expected values, then $cX + Y$ and $X - Y$ have expected values and
   $$
   \begin{aligned}
   \mathbb{E}(cX + Y) &= c\,\mathbb{E}(X) + \mathbb{E}(Y), \\
   \mathbb{E}(X - Y) &= \mathbb{E}(X) - \mathbb{E}(Y).
   \end{aligned}
   $$
   In particular $\mathbb{E}(X + Y) = \mathbb{E}(X) + \mathbb{E}(Y)$ and $\mathbb{E}(cX) = c\,\mathbb{E}(X)$, and $X + c$ has an expected value with $\mathbb{E}(X + c) = \mathbb{E}(X) + c$.
3. (Monotonicity)
   - (i) If $X$ has an expected value and $X(\omega) \ge 0$ for all $\omega \in \Omega$, then $\mathbb{E}(X) \ge 0$.
   - (ii) Suppose $X(\omega) \le Y(\omega)$ for all $\omega \in \Omega$. If $X$, $Y$ are nonnegative, then $\mathbb{E}(X) \le \mathbb{E}(Y)$ in $[0, \infty]$. If $X$ and $Y$ have expected values, then $\mathbb{E}(X) \le \mathbb{E}(Y)$.
   - (iii) Both sentences of (ii) still hold if "for all $\omega \in \Omega$" is replaced by "for all $\omega \in \Omega$ with $m(\omega) > 0$".
   - (iv) If $X$ has an expected value, then $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$.
4. (Dominated random variables) If $Y$ is nonnegative with $\mathbb{E}(Y) < \infty$ and $|X(\omega)| \le Y(\omega)$ for all $\omega \in \Omega$, then $X$ has an expected value and $|\mathbb{E}(X)| \le \mathbb{E}(Y)$. In particular, if there is a real $M$ with $|X(\omega)| \le M$ for all $\omega \in \Omega$, then $X$ has an expected value and $|\mathbb{E}(X)| \le M$.
5. (Sums of $n$ random variables) Let $n$ be a natural number and $X_1, \dots, X_n$ random variables.
   - (i) If every $X_i$ is nonnegative, then $X_1 + \cdots + X_n$ is nonnegative and $\mathbb{E}(X_1 + \cdots + X_n) = \sum_{i=1}^{n} \mathbb{E}(X_i)$, the right side being the finite sum in $[0, \infty]$ from the entry on sums in the extended nonnegative reals.
   - (ii) If every $X_i$ has an expected value, then $X_1 + \cdots + X_n$ has an expected value and $\mathbb{E}(X_1 + \cdots + X_n) = \sum_{i=1}^{n} \mathbb{E}(X_i)$.
:::

## 직관

기댓값은 결과마다 "값 곱하기 확률"을 더한 것이므로, 값을 더하거나 상수배하면 그 합도 같이 더해지고 상수배됩니다. $(X + Y)(\omega)\,m(\omega) = X(\omega)\,m(\omega) + Y(\omega)\,m(\omega)$를 결과마다 더하면 두 기댓값의 합이 되는 것입니다. $X$와 $Y$가 서로 어떻게 얽혀 있든(독립이든 아니든) 이 등식은 성립합니다.

다만 합이 끝없이 많은 항을 가질 수 있으므로 조건이 붙습니다. 부호가 섞인 확률변수는 둘 다 기댓값이 있어야 하고((2)), 그렇지 않으면 $\infty - \infty$ 같은 꼴이 나올 수 있습니다. $0$ 이상인 확률변수는 늘 $[0, \infty]$에서 더할 수 있으므로 조건이 없습니다((1)).

단조성((3))은 "늘 같거나 더 큰 값을 주는 확률변수는 기댓값도 같거나 더 크다"는 것이고, 확률이 $0$인 결과는 기댓값에 아무것도 보태지 않으므로 그런 결과에서는 부등식이 깨져도 됩니다((3)의 (iii)). 값의 크기가 기댓값이 유한한 확률변수로 눌리면 절댓값의 기댓값도 유한해서 기댓값이 있습니다((4)). 특히 값이 유계인 확률변수는 늘 기댓값이 있습니다.

## 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (3)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼 쓴다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 모든 $\omega$에서 $m(\omega) \ge 0$이다. $X$의 기댓값이 있는 것은 정의에 의해 정확히 $\omega$에서의 값이 $X(\omega)\,m(\omega)$인 함수가 $\Omega$ 위에서 절대합가능할 때이고, 그때 $\mathbb{E}(X)$는 그 합이다.

**1의 증명.** $X(\omega) \ge 0$, $Y(\omega) \ge 0$, $c \ge 0$이므로 $X(\omega) + Y(\omega) \ge 0$이고 $c\,X(\omega) \ge 0$이다. 모든 $\omega$에서 $(X(\omega) + Y(\omega))\,m(\omega) = X(\omega)\,m(\omega) + Y(\omega)\,m(\omega)$, $c\,X(\omega)\,m(\omega) = c\,(X(\omega)\,m(\omega))$이므로 합의 (4)에 의해 두 등식이 나온다. 여기서 $0$ 이상인 실수의 합과 곱은 $[0, \infty]$의 합과 곱과 같다. $c = 0$이면 [[extended-nonnegative-reals]]의 (4)의 (i)에 의해 $0 \cdot \mathbb{E}(X) = 0$이다.

**2의 증명.** $f(\omega) = X(\omega)\,m(\omega)$, $g(\omega) = Y(\omega)\,m(\omega)$로 두면 $f$, $g$는 절대합가능하다. 절대합의 (3)에 의해 $\omega$에서의 값이 $c f(\omega) + g(\omega)$, $f(\omega) - g(\omega)$인 함수는 절대합가능하고
$$
\begin{aligned}
&\sum_{\omega \in \Omega} \bigl(c f(\omega) + g(\omega)\bigr) \\
&\quad = c \sum_{\omega \in \Omega} f(\omega) + \sum_{\omega \in \Omega} g(\omega), \\
&\sum_{\omega \in \Omega} \bigl(f(\omega) - g(\omega)\bigr) \\
&\quad = \sum_{\omega \in \Omega} f(\omega) - \sum_{\omega \in \Omega} g(\omega)
\end{aligned}
$$
이다. $(cX + Y)(\omega)\,m(\omega) = c f(\omega) + g(\omega)$, $(X - Y)(\omega)\,m(\omega) = f(\omega) - g(\omega)$이므로 $cX + Y$와 $X - Y$의 기댓값이 있고 두 등식이 나온다. "특히"의 앞 둘은 $c = 1$로 두거나, $Y$ 대신 모든 값이 $0$인 확률변수(기댓값의 (4)에 의해 기댓값이 $0$)를 둔 것이다. $X + c$는 $X$와 모든 값이 $c$인 확률변수의 합이므로, 기댓값의 (4)와 앞의 것에서 나온다.

**3의 증명.** (i) 모든 $\omega$에서 $X(\omega)\,m(\omega) \ge 0$이므로 절대합의 (4)의 (i)의 둘째 문장에 의해 $\mathbb{E}(X) \ge 0$이다.

(ii) 모든 $\omega$에서 $X(\omega)\,m(\omega) \le Y(\omega)\,m(\omega)$이다. $0$ 이상인 경우는 합의 (3)에서, 기댓값이 있는 경우는 절대합의 (4)의 (i)의 첫 문장에서 나온다.

(iii) $\omega$에서의 값이 "$m(\omega) > 0$이면 $X(\omega)$, $m(\omega) = 0$이면 $Y(\omega)$"인 확률변수를 $X'$이라 하자. 그러면 모든 $\omega$에서 $X'(\omega) \le Y(\omega)$이고($m(\omega) = 0$이면 등호), $m(\omega) > 0$인 모든 $\omega$에서 $X'(\omega) = X(\omega)$이므로 기댓값의 (5)에 의해 $P(X = X') = 1$이다. $X$, $Y$가 $0$ 이상이면 $X'$도 $0$ 이상이고 기댓값의 (5)에 의해 $\mathbb{E}(X) = \mathbb{E}(X')$이며, (ii)에 의해 $\mathbb{E}(X') \le \mathbb{E}(Y)$이다. $X$와 $Y$의 기댓값이 있으면 기댓값의 (5)에 의해 $X'$의 기댓값이 있고 $\mathbb{E}(X) = \mathbb{E}(X')$이며, (ii)에 의해 $\mathbb{E}(X') \le \mathbb{E}(Y)$이다.

(iv) 절대합의 (4)의 (ii)에 의해 $|\mathbb{E}(X)| \le \sum_{\omega \in \Omega} |X(\omega)\,m(\omega)|$이고, $m(\omega) \ge 0$이므로 오른쪽은 $\sum_{\omega \in \Omega} |X(\omega)|\,m(\omega) = \mathbb{E}(|X|)$이다.

**4의 증명.** 모든 $\omega$에서 $|X(\omega)|\,m(\omega) \le Y(\omega)\,m(\omega)$이므로 합의 (3)에 의해 $\mathbb{E}(|X|) \le \mathbb{E}(Y) < \infty$이고, $X$의 기댓값이 있다. (3)의 (iv)에 의해 $|\mathbb{E}(X)| \le \mathbb{E}(|X|) \le \mathbb{E}(Y)$이다. 이 부등식의 오른쪽 두 항은 [[extended-nonnegative-reals]]의 (2)의 (i)에 의해 실수의 순서로 읽어도 된다. "특히"에서는 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $\Omega$가 공집합이 아니므로 $0 \le |X(\omega)| \le M$인 $\omega$가 있어 $M \ge 0$이다. 모든 값이 $M$인 확률변수를 $Y$로 두면 기댓값의 (4)에 의해 $\mathbb{E}(Y) = M$이다.

**5의 증명.** $n$에 대한 귀납법으로 보인다. [[finite-sum-of-reals|유한 합]]의 (2)에 의해 $\sum_{i=1}^{1} X_i(\omega) = X_1(\omega)$이므로 $X_1 + \cdots + X_1 = X_1$이고, [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (1)의 (i)과 유한 합의 (2)에 의해 $n = 1$이면 양쪽이 모두 $\mathbb{E}(X_1)$이다. $n$에서 성립한다고 하고 $X_1, \dots, X_{n+1}$을 생각하자. 유한 합의 (3)에 의해 모든 $\omega$에서
$$
\sum_{i=1}^{n+1} X_i(\omega) = \sum_{i=1}^{n} X_i(\omega) + X_{n+1}(\omega)
$$
이므로 $X_1 + \cdots + X_{n+1}$은 두 확률변수 $X_1 + \cdots + X_n$과 $X_{n+1}$의 합이다.

(i) 귀납 가정에 의해 $X_1 + \cdots + X_n$은 $0$ 이상이므로 위 식의 값도 $0$ 이상이다. (1)과 귀납 가정에 의해
$$
\begin{aligned}
&\mathbb{E}(X_1 + \cdots + X_{n+1}) \\
&\quad = \mathbb{E}(X_1 + \cdots + X_n) + \mathbb{E}(X_{n+1}) \\
&\quad = \sum_{i=1}^{n} \mathbb{E}(X_i) + \mathbb{E}(X_{n+1})
\end{aligned}
$$
이고, 확장된 실수의 합의 (1)의 (i)에 의해 이것은 $\sum_{i=1}^{n+1} \mathbb{E}(X_i)$이다.

(ii) 귀납 가정에 의해 $X_1 + \cdots + X_n$의 기댓값이 있으므로 (2)에 의해 $X_1 + \cdots + X_{n+1}$의 기댓값이 있고, (i)과 같은 식에서 유한 합의 (3)을 쓰면 $\mathbb{E}(X_1 + \cdots + X_{n+1}) = \sum_{i=1}^{n+1} \mathbb{E}(X_i)$이다.
:::

## 예시와 반례

:::example[주사위 눈의 일차식]
$\Omega = \{1, 2, 3, 4, 5, 6\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$라 합시다. $\Omega$가 유한하므로 $X$의 기댓값이 있고 $\mathbb{E}(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 7/2$입니다. (2)에 의해 $\omega$에서의 값이 $10 - 2\omega$인 확률변수 $(-2)X + 10$의 기댓값은
$$
\begin{aligned}
\mathbb{E}\bigl((-2)X + 10\bigr) &= (-2) \cdot \tfrac{7}{2} + 10 \\
&= 3
\end{aligned}
$$
입니다. 직접 더해도 값 $8, 6, 4, 2, 0, -2$의 합 $18$을 $6$으로 나눈 $3$입니다.
:::

:::counterexample[기댓값이 없는 두 확률변수의 합의 기댓값이 있는 예]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)에서 $r = 1/2$로 둔 이산 확률공간 $(\mathbb{N}, m)$, $m(n) = 2^{-n}$에서 $X(n) = 2^n$, $Y = (-1)X$라 합시다. 모든 $n$에서 $X(n)\,m(n) = 1$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (11)에 의해 $\mathbb{E}(X) = \infty$이고, $|Y| = X$이므로 $X$와 $Y$ 모두 기댓값이 없습니다. 그런데 $X + Y$는 모든 값이 $0$이어서 기댓값이 $0$입니다. 여기서 $\mathbb{E}(X) + \mathbb{E}(Y)$는 뜻이 없습니다($\mathbb{E}(Y)$라는 기호를 쓰지 않습니다). (2)의 가정 "$X$와 $Y$의 기댓값이 있으면"은 이런 경우를 빼기 위한 것입니다.
:::

## 확인 질문

:::check[$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$이면 $\omega$에서의 값이 $X(\omega)^2 - 4X(\omega)$인 확률변수의 기댓값은 얼마인가?]
$-10/3$입니다. $\omega$에서의 값이 $X(\omega)^2$인 확률변수 $XX$의 기댓값은 $(1 + 4 + 9)/3 = 14/3$이고 $\mathbb{E}(X) = 2$이므로, (2)에 의해 기댓값은 $14/3 - 4 \cdot 2 = -10/3$입니다. 직접 더하면 값 $-3, -4, -3$의 평균으로 같습니다.
:::

:::check[$\Omega$가 무한집합이어도 모든 $\omega$에서 $|X(\omega)| \le 5$이면 $X$의 기댓값이 있는가?]
있습니다. (4)의 "특히"에 의해 $X$의 기댓값이 있고 $|\mathbb{E}(X)| \le 5$입니다. $\Omega$가 무한집합이어도 $\mathbb{E}(|X|) \le 5 \sum_{\omega \in \Omega} m(\omega) = 5$입니다.
:::

:::check[$0$ 이상인 확률변수 $X$의 기댓값이 $\infty$이면 $\mathbb{E}(0X)$는 무엇인가?]
$0$입니다. $0X$는 모든 값이 $0$인 확률변수이므로 기댓값이 $0$이고, (1)로 계산해도 $[0, \infty]$에서 $0 \cdot \infty = 0$입니다.
:::
