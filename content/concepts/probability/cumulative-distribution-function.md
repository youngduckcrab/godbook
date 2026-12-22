---
title: 누적분포함수
title_en: Cumulative Distribution Function
aliases: [누적분포함수 F_X, 확률공간의 열, cumulative distribution function, CDF]
kind: definition
field: probability
msc: ["60E05"]
level: undergrad
summary: 이산 확률공간 위의 확률변수 X 의 누적분포함수를 F_X(t) = P(X ≤ t) 로 정의한다. 단조증가이고 양 끝에서 0 과 1 로 수렴한다는 것, 구간의 확률이 그 차라는 것, 두 확률변수의 분포가 같은 것과 누적분포함수가 같은 것이 서로 같은 말이라는 것, 한 점의 확률이 0 이 아닌 것과 그 점에서 불연속인 것이 같다는 것을 증명한다. n 마다 확률공간이 다른 확률변수의 열을 쓰는 약속도 정한다.
requires: [subset, set-operations, function, finite-set, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, upper-bound-and-supremum, maximum-of-finite-set, sequence, limit-of-sequence, tail-of-a-sequence, continuous-function, derivative-and-monotonicity, limit-at-infinity, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, variance, standard-normal-cumulative-function]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, 연습문제 15 p.339–340 (prob.txt 17143–17161줄); 2.2 Continuous Density Functions, 소절 Cumulative Distribution Functions of Continuous Random Variables, Definition 2.2 와 Theorem 2.1 p.61 (3112–3140줄), 이름에 관한 문단 p.63 (3245–3254줄); 10.3 Generating Functions for Continuous Densities, p.398 (20130–20138줄)"
    checked: original
    note: "연습문제 15 가 'Recall that if X is a random variable, the cumulative distribution function of X is the function F (x) defined by F (x) = P (X ≤ x)' 라고 적고 베르누이 시행의 성공 횟수의 누적분포를 그리게 한다. 이 항목의 정의가 그것이다. 2.2절의 Definition 2.2 는 연속 확률변수의 누적분포함수 F_X(x) = P(X ≤ x) 를 정의하고 Theorem 2.1 은 그것이 밀도의 적분이고 미분하면 밀도라고 한다. p.63 은 이 함수를 distribution function 이라고만 부르는 것이 관례이지만 그 책에서는 cumulative 를 붙이겠다고 적는다. 이 항목은 이산 확률공간의 확률변수만 다룬다. 10.3절의 중심극한정리 증명은 S_n* 의 누적분포함수를 F_n*(x) 로 적고 cumulative 를 빼고 distribution functions 라고도 부른다. (1)–(6)의 증명은 이 책의 0 이상인 항의 합에 관한 항목과 상한으로 썼다. 확률공간의 열에 관한 약속은 뒤의 항목들이 쓰는 말을 모은 것이다."
  - ref: ross-fundamentals-stein-method
    loc: "1.1.1 Probability Metrics, p.5 (187–190줄)"
    checked: original
    note: "확률변수의 분포를 견주는 첫째 거리(콜모고로프 거리)를 'the maximum distance between distribution functions' 라고 설명한다. 여기서 distribution function 은 이 항목의 누적분포함수이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 사건 $\{X \in B\}$와 그 확률 $P(X \in B)$, 분포 $m_X$, 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $|X|$와 $\{X > c\}$, $\{X \ge c\}$는 [[expectation|기댓값]]의 것이고, $aX + b$는 [[variance|분산]]의 것이다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, $\infty$와 $-\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이며, 한 점에서의 연속과 불연속은 [[continuous-function|연속함수]]의 것이고, 상한 $\sup$은 [[upper-bound-and-supremum|상계와 상한]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며 $X$는 그 위의 확률변수이다.

실수 $s$, $t$에 대하여
$$
\begin{aligned}
&\{X \le t\} \\
&\quad = \{\omega \in \Omega : X(\omega) \le t\}, \\
&\{X < t\} \\
&\quad = \{\omega \in \Omega : X(\omega) < t\}, \\
&\{s < X \le t\} \\
&\quad = \{\omega \in \Omega : s < X(\omega) \le t\}
\end{aligned}
$$
로 쓰고, 부등식 가운데 $<$를 $\le$로, $\le$를 $<$로 바꾼 것도 같은 방법으로 쓴다. 그 확률은 $P(X \le t)$, $P(X < t)$, $P(s < X \le t)$처럼 쓴다.

**누적분포함수.** 실수 $t$에서의 값이
$$
F_X(t) = P(X \le t)
$$
인 함수 $F_X : \mathbb{R} \to \mathbb{R}$를 $X$의 **누적분포함수**(cumulative distribution function)라 한다. 분포 $m_X$는 $X$의 값의 집합 위의 함수이고 누적분포함수 $F_X$는 $\mathbb{R}$ 위의 함수여서, 둘은 다른 함수이다.

**확률공간의 열.** "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$이 정해져 있다"고 하면, 따로 말하지 않는 한 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$은 $(\Omega_n, m_n)$ 위의 확률, 기댓값, 분산이다. 이 확률공간들은 $n$마다 달라도 되고 모두 같아도 된다. 어느 확률공간의 것인지 분명하면 첨자를 줄여 $P$, $\mathbb{E}$, $\operatorname{Var}$로 쓴다. 어떤 자연수 $K$ 이상인 $n$에서만 이것들이 정해져 있어도 같은 말을 쓴다. 이때 $K$ 이상인 $n$에서만 정해진 실수 $x_n$이 실수 $L$로 수렴한다는 것은, $n$번째 항이 $x_{n+K}$인 수열이 $L$로 수렴한다는 뜻이다. [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $K$를 더 큰 자연수로 바꾸어도, 모든 자연수 $n$에서 $x_n$이 정해져 있을 때 원래의 수열로 말해도 같은 뜻이다.

다음이 성립한다. 아래에서 $s$, $t$, $a$, $b$는 실수이고 $\varepsilon$은 양의 실수이다.

1. (값의 범위와 단조) $0 \le F_X(t) \le 1$이고 $F_X$는 단조증가이다.
2. (구간의 확률은 차) $P(X > t) = 1 - F_X(t)$이다. $s < t$이면 $P(s < X \le t) = F_X(t) - F_X(s)$이다.
3. (양 끝) 양의 실수 $A$가 있어 $P(|X| > A) < \varepsilon$이다. $F_X$는 $\infty$에서 $1$로, $-\infty$에서 $0$으로 수렴한다.
4. (한 점의 확률과 분포)
   - (i) 집합 $\{F_X(s) : s \in \mathbb{R},\ s < t\}$의 상한은 $P(X < t)$이다. 따라서
     $$
     \begin{aligned}
     &P(X = t) \\
     &\quad = F_X(t) \\
     &\qquad - \sup\{F_X(s) : s < t\}
     \end{aligned}
     $$
     이다.
   - (ii) $(\Omega', m')$이 이산 확률공간이고 $Y$가 그 위의 확률변수일 때, $X$와 $Y$가 같은 분포를 갖는 것은 정확히 $F_X = F_Y$일 때이다.
5. (일차식) $a > 0$이면 모든 $t$에서
   $$
   F_{aX+b}(t) = F_X\Bigl(\frac{t - b}{a}\Bigr)
   $$
   이다.
6. (불연속인 점) $F_X$가 $t$에서 연속인 것은 정확히 $P(X = t) = 0$일 때이다. $P(X = t) > 0$인 실수 $t$가 적어도 하나 있으므로, 이산 확률공간 위의 어느 확률변수의 누적분포함수도 $\mathbb{R}$에서 연속은 아니다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces; random variables, the event $\{X \in B\}$ and its probability $P(X \in B)$, the distribution $m_X$, and being identically distributed are as in the entry on random variables and their distributions. $|X|$ and $\{X > c\}$, $\{X \ge c\}$ are as in the entry on expected value, and $aX + b$ is as in the entry on variance. Increasing functions are as in the entry on derivatives and monotonicity; convergence at $\infty$ and $-\infty$ is as in the entry on limits at infinity; continuity and discontinuity at a point are as in the entry on continuous functions; and the supremum $\sup$ is as in the entry on upper bounds and suprema. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $X$ a random variable on it.

For real numbers $s$, $t$ we write
$$
\begin{aligned}
&\{X \le t\} \\
&\quad = \{\omega \in \Omega : X(\omega) \le t\}, \\
&\{X < t\} \\
&\quad = \{\omega \in \Omega : X(\omega) < t\}, \\
&\{s < X \le t\} \\
&\quad = \{\omega \in \Omega : s < X(\omega) \le t\},
\end{aligned}
$$
and similarly when some $<$ is changed to $\le$ or some $\le$ to $<$. Their probabilities are written $P(X \le t)$, $P(X < t)$, $P(s < X \le t)$, and so on.

**Cumulative distribution function.** The function $F_X : \mathbb{R} \to \mathbb{R}$ whose value at a real $t$ is
$$
F_X(t) = P(X \le t)
$$
is called the **cumulative distribution function** of $X$. The distribution $m_X$ is a function on the set of values of $X$, while the cumulative distribution function $F_X$ is a function on $\mathbb{R}$; they are different functions.

**Sequences of probability spaces.** When we say that "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $W_n$ on it are given", then, unless stated otherwise, $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$ are the probability, expected value, and variance on $(\Omega_n, m_n)$. These probability spaces may vary with $n$ or may all be the same. When it is clear which space is meant, the subscript is dropped and we write $P$, $\mathbb{E}$, $\operatorname{Var}$. The same words are used when these are given only for $n$ at least some natural number $K$. In that case, that the real numbers $x_n$, given only for $n \ge K$, converge to a real $L$ means that the sequence with $n$th term $x_{n+K}$ converges to $L$. By (1) of the entry on tails of sequences, the meaning is unchanged if $K$ is replaced by a larger natural number, and, when $x_n$ is given for all natural $n$, if one speaks of the original sequence.

The following hold. Below, $s$, $t$, $a$, $b$ are real numbers and $\varepsilon$ is a positive real number.

1. (Range and monotonicity) $0 \le F_X(t) \le 1$, and $F_X$ is increasing.
2. (Probabilities of intervals are differences) $P(X > t) = 1 - F_X(t)$. If $s < t$, then $P(s < X \le t) = F_X(t) - F_X(s)$.
3. (The two ends) There is a positive real $A$ with $P(|X| > A) < \varepsilon$. $F_X$ converges to $1$ at $\infty$ and to $0$ at $-\infty$.
4. (Probability of a point, and the distribution)
   - (i) The supremum of the set $\{F_X(s) : s \in \mathbb{R},\ s < t\}$ is $P(X < t)$. Hence
     $$
     \begin{aligned}
     &P(X = t) \\
     &\quad = F_X(t) \\
     &\qquad - \sup\{F_X(s) : s < t\}.
     \end{aligned}
     $$
   - (ii) If $(\Omega', m')$ is a discrete probability space and $Y$ is a random variable on it, then $X$ and $Y$ are identically distributed exactly when $F_X = F_Y$.
5. (Affine functions) If $a > 0$, then for all $t$
   $$
   F_{aX+b}(t) = F_X\Bigl(\frac{t - b}{a}\Bigr).
   $$
6. (Points of discontinuity) $F_X$ is continuous at $t$ exactly when $P(X = t) = 0$. Since there is at least one real $t$ with $P(X = t) > 0$, the cumulative distribution function of a random variable on a discrete probability space is never continuous on $\mathbb{R}$.
:::

## 직관

분포 $m_X$는 값 하나하나에 실린 확률을 말합니다. 누적분포함수는 같은 정보를 다르게 적습니다. 수직선을 왼쪽 끝에서부터 훑어 오면서, 지금까지 지나온 확률이 모두 얼마인지를 적어 가는 것입니다. 길가에 모래더미가 군데군데 놓여 있고 그것을 모두 주워 담으며 걷는 사람을 떠올리면, 자리 $t$에서 자루에 든 모래의 양이 $F_X(t)$입니다. 자루의 양은 줄지 않고((1)), 두 자리 사이에서 주운 양은 자루의 양의 차이고((2)), 더미가 있는 자리에서만 갑자기 늘어납니다((6)).

두 가지 표현은 서로를 정합니다((4)). 자루의 양이 $t$에서 얼마나 뛰는지를 보면 그 자리의 더미의 크기를 알 수 있기 때문입니다. 그런데 누적분포함수에는 분포에 없는 좋은 점이 있습니다. 값의 집합이 서로 다른 두 확률변수도 누적분포함수는 모두 $\mathbb{R}$ 위의 함수이므로, 자리마다 값을 견줄 수 있습니다. 값이 $0, 1, \dots, n$인 확률변수들의 확률이 $n$이 커질 때 하나의 매끄러운 곡선에 가까워진다는 말도, 그 곡선이 누적분포함수처럼 생긴 함수일 때 이 비교로 할 수 있습니다.

(3)은 값이 무한히 많은 확률변수에서도 확률의 거의 전부가 어떤 유계인 범위 안에 있다는 것입니다. 확률의 합이 $1$이므로 유한 개의 값만으로 $1$에 얼마든지 가까워지고, 그 유한 개의 값은 유계인 범위 안에 있습니다. (6)의 뒷문장은 이산 확률공간의 한계를 말합니다. 이산 확률공간 위의 확률은 점에 실려 있으므로 누적분포함수는 어딘가에서 뜁니다. 표준정규 누적함수처럼 연속인 함수는 그런 누적분포함수들이 가까워지는 목표일 수는 있어도, 그 가운데 하나일 수는 없습니다.

## 성질의 증명

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (2)"처럼, [[properties-of-probability|확률의 기본 성질]]의 번호를 "확률의 (1)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (2)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. 위의 사건들은 모두 $\{X \in B\}$의 꼴이다. 이를테면 $\{X \le t\} = \{X \in B\}$에서 $B = \{x \in \mathbb{R} : x \le t\}$이다.

여러 번 쓰는 사실을 먼저 보인다.

(가) 양의 실수 $\varepsilon$에 대하여, 공집합이 아닌 유한집합 $F \subseteq X(\Omega)$가 있어 $1 - \varepsilon < P(X \in F)$이다.

분포의 (2)에 의해 $\sum_{x \in X(\Omega)} m_X(x) = 1$이고, $F \subseteq X(\Omega)$가 유한집합이면 $P(X \in F) = \sum_{x \in F} m_X(x)$이다. $\varepsilon < 1$이면 $0 < 1 - \varepsilon < 1$이므로 합의 (2)의 (iv)에 의해 $1 - \varepsilon < \sum_{x \in F} m_X(x)$인 유한 부분집합 $F$가 있고, 이 합이 양수이므로 합의 (1)의 (i)에 의해 $F \ne \emptyset$이다. $1 \le \varepsilon$이면, 합의 (5)에 의해 $m_X(x) \ne 0$인 $x \in X(\Omega)$가 있으므로 $F = \{x\}$로 두면 $1 - \varepsilon \le 0 < m_X(x) = P(X \in F)$이다.

**1의 증명.** [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le F_X(t) \le 1$이다. $s < t$이면 $\{X \le s\} \subseteq \{X \le t\}$이므로 확률의 (1)에 의해 $F_X(s) \le F_X(t)$이다.

**2의 증명.** $\{X > t\} = \Omega - \{X \le t\}$이므로 확률의 (2)에 의해 첫 등식이 성립한다. $s < t$이면 $\{X \le s\} \subseteq \{X \le t\}$이고 $\{s < X \le t\} = \{X \le t\} - \{X \le s\}$이므로 확률의 (1)에 의해 둘째 등식이 성립한다.

**3의 증명.** (가)의 $F$를 잡자. $F$의 원소의 절댓값 전체의 집합은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고 공집합이 아니므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $r$를 갖고, $0 \le r$이다. $A = 1 + r$로 두면 $0 < A$이고, $x \in F$이면 $|x| \le r < A$이다. 따라서 $\{|X| > A\} \subseteq \Omega - \{X \in F\}$이고, 확률의 (1), (2)에 의해 $P(|X| > A) \le 1 - P(X \in F) < \varepsilon$이다.

$A < t$이면 $\{X > t\} \subseteq \{|X| > A\}$이므로 (2)에 의해 $0 \le 1 - F_X(t) = P(X > t) < \varepsilon$이다. $t < -A$이면 $\{X \le t\} \subseteq \{|X| > A\}$이므로 $0 \le F_X(t) < \varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 $F_X$는 $\infty$에서 $1$로, $-\infty$에서 $0$으로 수렴한다.

**4의 증명.** (i) $s < t$이면 $\{X \le s\} \subseteq \{X < t\}$이므로 $P(X < t)$는 집합 $E = \{F_X(s) : s < t\}$의 상계이다. 실수 $c$가 $c < P(X < t)$이면 $c$가 $E$의 상계가 아님을 보인다. $c < 0$이면 $c < 0 \le F_X(t - 1)$이므로 그렇다. $0 \le c$라 하고 $D = \{x \in X(\Omega) : x < t\}$로 두자. 분포의 (2)에 의해 $P(X < t) = \sum_{x \in D} m_X(x)$이므로, 합의 (2)의 (iv)에 의해 $c < \sum_{x \in F} m_X(x)$인 유한집합 $F \subseteq D$가 있다. 이 합은 양수이므로 $F \ne \emptyset$이다. $s$를 $F$의 최댓값이라 하면 $s \in D$이므로 $s < t$이고, $x \in F$이면 $x \le s$이므로 $\{X \in F\} \subseteq \{X \le s\}$이다. 따라서 $c < P(X \in F) \le F_X(s)$이다. 그러므로 $E$의 상계는 모두 $P(X < t)$ 이상이고, $P(X < t)$가 $E$의 상한이다.

$\{X < t\} \subseteq \{X \le t\}$이고 $\{X = t\} = \{X \le t\} - \{X < t\}$이므로 확률의 (1)에 의해 $P(X = t) = F_X(t) - P(X < t)$이다.

(ii) $P'$을 $(\Omega', m')$의 확률이라 하자. $X$와 $Y$가 같은 분포를 가지면 분포의 (5)의 (i)에 의해 모든 $t$에서 $P(X \le t) = P'(Y \le t)$, 곧 $F_X(t) = F_Y(t)$이다. 거꾸로 $F_X = F_Y$이면, (i)의 등식을 $X$와 $Y$에 써서 모든 실수 $t$에서 $P(X = t) = P'(Y = t)$이다. 이것은 $X$와 $Y$가 같은 분포를 갖는다는 정의이다.

**5의 증명.** $a > 0$이므로 $aX(\omega) + b \le t$인 것은 정확히 $X(\omega) \le (t - b)/a$일 때이다. 따라서 $\{aX + b \le t\} = \{X \le (t - b)/a\}$이고 두 확률이 같다.

**6의 증명.** $P(X = t) > 0$이라 하자. $s < t$이면 $F_X(s) \le P(X < t) = F_X(t) - P(X = t)$이므로 $|F_X(s) - F_X(t)| \ge P(X = t)$이다. 양의 실수 $\delta$가 무엇이든 $s = t - \delta/2$는 $|s - t| < \delta$이고 $s < t$이므로, [[continuous-function|연속함수]]의 (1)에 의해 $F_X$는 $t$에서 불연속이다.

$P(X = t) = 0$이라 하고 양의 실수 $\varepsilon$이 주어졌다고 하자. (i)에 의해 $F_X(t) = P(X < t)$는 $\{F_X(s) : s < t\}$의 상한이므로, [[upper-bound-and-supremum|상계와 상한]]의 (4)에 의해 $F_X(t) - \varepsilon < F_X(s_0)$인 $s_0 < t$가 있다. (가)의 $F$를 이 $\varepsilon$에 대하여 잡고 $G = \{x \in F : t < x\}$로 두자. $G \ne \emptyset$이면 $s_1$을 유한집합 $G$의 최솟값으로, $G = \emptyset$이면 $s_1 = t + 1$로 둔다. 어느 쪽이든 $t < s_1$이고, $t \le s < s_1$이면 $t < x \le s$인 $x \in F$가 없으므로 $\{t < X \le s\} \subseteq \Omega - \{X \in F\}$이고
$$
\begin{aligned}
&F_X(s) - F_X(t) \\
&\quad = P(t < X \le s) \\
&\quad \le 1 - P(X \in F) < \varepsilon
\end{aligned}
$$
이다($s = t$이면 왼쪽은 $0$이다). $\delta$를 $t - s_0$과 $s_1 - t$ 가운데 작은 것이라 하면 $\delta > 0$이다. $|s - t| < \delta$라 하자. $s < t$이면 $s_0 < s$이므로 (1)에 의해 $F_X(t) - \varepsilon < F_X(s_0) \le F_X(s) \le F_X(t)$이고, $t \le s$이면 $s < s_1$이므로 $F_X(t) \le F_X(s) < F_X(t) + \varepsilon$이다. 어느 쪽이든 $|F_X(s) - F_X(t)| < \varepsilon$이므로 $F_X$는 $t$에서 연속이다.

끝으로 $\sum_{x \in X(\Omega)} m_X(x) = 1$은 $0$이 아니므로 합의 (5)에 의해 $m_X(x) \ne 0$인 $x \in X(\Omega)$가 있고, 이 $x$에서 $P(X = x) > 0$이므로 $F_X$는 $x$에서 불연속이다.
:::

## 예시와 반례

:::example[값이 셋인 확률변수의 계단]
확률변수 $X$의 값이 $0$, $1$, $3$이고 그 확률이 차례로 $\tfrac14$, $\tfrac12$, $\tfrac14$이라 합시다. 누적분포함수는
$$
F_X(t) = \begin{cases} 0 & (t < 0) \\ \tfrac14 & (0 \le t < 1) \\ \tfrac34 & (1 \le t < 3) \\ 1 & (3 \le t) \end{cases}
$$
입니다. 뛰는 자리는 $0$, $1$, $3$이고 뛰는 크기는 $\tfrac14$, $\tfrac12$, $\tfrac14$로 각 값의 확률입니다. (2)에 의해 $P(0 < X \le 2) = F_X(2) - F_X(0) = \tfrac34 - \tfrac14 = \tfrac12$이고, 이것은 $P(X = 1)$입니다. 왼쪽 끝 $0$은 이 사건에 들지 않으므로 $P(X = 0)$은 더해지지 않습니다.
:::

:::example[상수인 확률변수]
모든 $\omega$에서 $X(\omega) = c$이면 $t < c$에서 $F_X(t) = 0$이고 $c \le t$에서 $F_X(t) = 1$입니다. 계단이 하나뿐이고 높이가 $1$입니다. 거꾸로 $F_X$가 이 함수이면, (4)의 (ii)에 의해 $X$는 값이 $c$인 상수 확률변수와 같은 분포를 갖고, 그래서 $P(X = c) = 1$입니다. 확률이 $0$인 결과에서는 $X$의 값이 $c$가 아닐 수 있으므로 $X$가 상수함수라고까지는 말할 수 없습니다.
:::

:::counterexample[음수를 곱한 확률변수에 (5)의 식을 쓰면]
$P(X = 0) = \tfrac13$, $P(X = 1) = \tfrac23$인 확률변수에서 $a = -1$, $b = 0$으로 두고 (5)의 식을 $t = 0$에 써 봅시다. $-X$의 값은 $0$과 $-1$이므로 $F_{-X}(0) = P(-X \le 0) = 1$입니다. 그런데 $F_X\bigl((0 - 0)/(-1)\bigr) = F_X(0) = \tfrac13$입니다. 음수를 곱하면 부등호의 방향이 바뀌어 $\{-X \le t\} = \{X \ge -t\}$가 되고, 그 확률은 $1 - P(X < -t)$입니다. $t = 0$이면 $1 - P(X < 0) = 1$로 맞습니다.
:::

## 확인 질문

:::check[$X$가 $\{1, \dots, 6\}$ 위의 균등 분포를 따를 때 $F_X(2.5)$, $F_X(-1)$, $P(2 \le X \le 4)$는 얼마인가?]
$F_X(2.5) = P(X \le 2.5) = P(X \in \{1, 2\}) = \tfrac13$이고 $F_X(-1) = 0$입니다. $P(2 \le X \le 4)$는 왼쪽 끝이 들어가므로 (2)의 차 $F_X(4) - F_X(2) = \tfrac23 - \tfrac13 = \tfrac13$에 $P(X = 2) = \tfrac16$을 더한 $\tfrac12$입니다.
:::

:::check[표준정규 누적함수 $\Phi$가 어떤 이산 확률공간 위의 확률변수의 누적분포함수일 수 있는가?]
없습니다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 $|\Phi(x) - \Phi(y)| \le |x - y|/\sqrt{2\pi} \le |x - y|$이므로 $\Phi$는 모든 점에서 연속인데(양의 실수 $\varepsilon$에 $\delta = \varepsilon$으로 두면 됩니다), (6)에 의해 이산 확률공간 위의 확률변수의 누적분포함수는 $P(X = t) > 0$인 $t$에서 불연속이고 그런 $t$가 늘 있습니다.
:::
