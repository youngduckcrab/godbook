---
title: 연속인 누적분포함수로의 분포수렴
title_en: Convergence in Distribution to a Continuous Distribution Function
aliases: [분포수렴, 연속인 누적분포함수, 표준정규 누적함수로의 분포수렴, 표준화한 확률변수, convergence in distribution, weak convergence]
kind: definition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: ℝ 위의 연속이고 단조증가인 함수 F 가 −∞ 에서 0 으로, ∞ 에서 1 로 수렴할 때 연속인 누적분포함수라 하고, 자연수 n 마다 정해진 확률변수 W_n 의 누적분포함수가 모든 점에서 F 로 수렴할 때 F 로 분포수렴한다고 한다. 극한이 하나뿐이라는 것, 구간의 확률이 끝점을 넣든 빼든 F 의 차로 수렴한다는 것을 증명하고, 표준화한 확률변수로 쓰는 법을 정한다.
requires: [function, real-number-arithmetic, order-properties-of-reals, square-root-exists, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, continuous-function, composition-of-continuous-functions, derivative-and-monotonicity, limit-at-infinity, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, linearity-of-expectation, variance, product-probability-space, standard-normal-cumulative-function, de-moivre-laplace-for-bernoulli-trials, cumulative-distribution-function]
sources:
  - ref: chatterjee-survey-stein-method
    loc: "1. Introduction, p.1 (25–30줄)"
    checked: original
    note: "'A sequence of real-valued random variables Zn is said to converge in distribution to a limiting random variable Z if' 라 하고, t ↦ P(Z ≤ t) 가 연속인 모든 t 에서 lim P(Z_n ≤ t) = P(Z ≤ t) 일 것을 조건으로 든다. 이 항목은 극한이 되는 함수가 모든 점에서 연속일 때만 정의하므로 조건은 모든 t 에서의 수렴이 된다. 또 극한을 확률변수 Z 대신 함수 F 로 적는다. 직관의 '극한이 연속인 점에서만 수렴을 요구하는 더 넓은 정의'가 이 출처의 정의이다."
  - ref: chin-clt-individual-swapping
    loc: "Theorem 1 p.1 (29–33줄); 2. Proof of Theorem 1, p.2 (94–96줄)"
    checked: original
    note: "Theorem 1(중심극한정리)은 결론을 lim P((X_1 + ⋯ + X_n)/√n ≤ x) = P(Z ≤ x) for all x ∈ ℝ 꼴로 적고, p.2 가 이 꼴의 수렴을 'the type of convergence (called convergence in distribution) that Theorem 1 asserts' 라고 부른다. 출처의 Z 는 연속 확률변수이고 이 항목은 Φ 를 함수로만 쓴다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.4 p.343 (17310–17316줄); 9.1 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 p.330 (16687–16693줄), 연습문제 15 p.339–340 (17143–17161줄)"
    checked: original
    note: "Theorem 9.4 는 a < b 일 때 P(a < (S_n − nµ)/√(nσ²) < b) 의 극한으로 중심극한정리를 진술한다. (3)의 (ii)는 분포수렴에서 이 꼴의 결론이 나온다는 것을 보인다. 9.1절은 이항분포의 S_n 을 표준화한 것을 S_n* 로 쓰고, 연습문제 15 의 (b)가 S_n* 의 누적분포를 그리게 하고 (c)가 그것을 정규분포의 누적분포와 견주게 한다. 예시 '성공 횟수를 표준화한 확률변수'는 이 S_n* 와 같은 대상이고, Theorem 9.2 는 그 S_n* 에 대하여 P(a ≤ S_n* ≤ b) 의 극한을 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
누적분포함수 $F_X$, 사건 $\{X \le t\}$, $\{s < X \le t\}$ 따위와 그 확률, "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 분산이 있다는 것과 $aX + b$는 [[variance|분산]]의 것이다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것, 연속함수는 [[continuous-function|연속함수]]의 것, $\infty$와 $-\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

**연속인 누적분포함수.** 함수 $F : \mathbb{R} \to \mathbb{R}$가 단조증가인 연속함수이고 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴할 때 $F$를 **연속인 누적분포함수**(continuous distribution function)라 한다. 표준정규 누적함수의 (4)와 (5)에 의해 $\Phi$는 연속인 누적분포함수이다. 이 말은 함수 $F$의 네 가지 성질만 가리키며, $F$를 누적분포함수로 갖는 확률변수가 있다는 뜻이 아니다. 누적분포함수의 (6)에 의해 이산 확률공간 위에는 그런 확률변수가 없다.

**분포수렴.** 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$이 정해져 있고 $F$가 연속인 누적분포함수라 하자. 모든 실수 $t$에서 $n$번째 항이 $F_{W_n}(t) = P_n(W_n \le t)$인 수열이 $F(t)$로 수렴할 때, $W_n$이 $F$로 **분포수렴한다**(converges in distribution)고 한다. $F$가 표준정규 누적함수이면 "$W_n$이 $\Phi$로 분포수렴한다"고 하고, 이 말에서는 $\Phi$를 인자 없이 쓴다. 이 정의는 $F$가 연속인 누적분포함수일 때만 쓰고, 극한이 연속이 아닌 경우의 분포수렴은 정의하지 않는다.

다음이 성립한다. (1)–(4)에서 $W_n$은 위와 같고 $F$, $G$는 연속인 누적분포함수이며, $s$, $t$, $a$, $b$는 실수이다.

1. (극한은 하나) $W_n$이 $F$로 분포수렴하고 $G$로도 분포수렴하면 $F = G$이다.
2. (분포만으로 정해진다) 자연수 $n$마다 이산 확률공간 $(\Omega'_n, m'_n)$과 그 위의 확률변수 $W'_n$이 정해져 있고, 어떤 자연수 $K$ 이상인 모든 $n$에서 $W'_n$이 $W_n$과 같은 분포를 갖는다고 하자. $W_n$이 $F$로 분포수렴하는 것은 정확히 $W'_n$이 $F$로 분포수렴할 때이다.
3. (끝점은 상관없다) $W_n$이 $F$로 분포수렴한다고 하자.
   - (i) 모든 $t$에서 $P_n(W_n \le t)$와 $P_n(W_n < t)$의 수열은 $F(t)$로, $P_n(W_n > t)$와 $P_n(W_n \ge t)$의 수열은 $1 - F(t)$로, $P_n(W_n = t)$의 수열은 $0$으로 수렴한다.
   - (ii) $a < b$이면 $P_n(a < W_n \le b)$, $P_n(a \le W_n \le b)$, $P_n(a \le W_n < b)$, $P_n(a < W_n < b)$의 네 수열은 모두 $F(b) - F(a)$로 수렴한다.
4. (표준화) 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 확률변수 $S_n$과 실수 $a_n$, 양의 실수 $b_n$이 정해져 있다고 하자. $(S_n - a_n)/b_n$은 확률변수 $\tfrac{1}{b_n}S_n + \bigl(-\tfrac{a_n}{b_n}\bigr)$이다.
   - (i) $(S_n - a_n)/b_n$이 $F$로 분포수렴하는 것은 정확히, 모든 $t$에서 $n$번째 항이 $P_n(S_n \le a_n + b_n t)$인 수열이 $F(t)$로 수렴할 때이다.
   - (ii) $X$가 분산이 있고 $\operatorname{Var}(X) > 0$인 확률변수이면 $\bigl(X - \mathbb{E}(X)\bigr)/\sqrt{\operatorname{Var}(X)}$를 $X$를 **표준화한** 확률변수(standardized random variable)라 한다. 그 기댓값은 $0$이고 분산은 $1$이다.
5. (연속인 누적분포함수의 값과 일차식) $F$가 연속인 누적분포함수라 하자.
   - (i) 모든 $t$에서 $0 \le F(t) \le 1$이다.
   - (ii) $a > 0$이면 $t$에서의 값이 $F\bigl((t - b)/a\bigr)$인 함수는 연속인 누적분포함수이고, $W_n$이 $F$로 분포수렴하면 $aW_n + b$는 이 함수로 분포수렴한다.
:::

:::english
The cumulative distribution function $F_X$, the events $\{X \le t\}$, $\{s < X \le t\}$, and so on with their probabilities, the phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable on it are given", and the corresponding $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$ are as in the entry on cumulative distribution functions. Being identically distributed is as in the entry on random variables and their distributions; having a variance and $aX + b$ are as in the entry on variance. Increasing functions are as in the entry on derivatives and monotonicity, continuous functions as in the entry on continuous functions, convergence at $\infty$ and $-\infty$ as in the entry on limits at infinity, convergence of sequences as in the entry on limits of sequences, and $\Phi$ is the standard normal cumulative distribution function.

**Continuous distribution functions.** A function $F : \mathbb{R} \to \mathbb{R}$ is called a **continuous distribution function** when it is an increasing continuous function converging to $0$ at $-\infty$ and to $1$ at $\infty$. By (4) and (5) of the entry on the standard normal cumulative distribution function, $\Phi$ is a continuous distribution function. The phrase refers only to these four properties of $F$; it does not mean that there is a random variable whose cumulative distribution function is $F$. By (6) of the entry on cumulative distribution functions, there is no such random variable on a discrete probability space.

**Convergence in distribution.** Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $W_n$ on it are given, and let $F$ be a continuous distribution function. When, for every real $t$, the sequence with $n$th term $F_{W_n}(t) = P_n(W_n \le t)$ converges to $F(t)$, we say that $W_n$ **converges in distribution** to $F$. If $F$ is the standard normal cumulative distribution function we say "$W_n$ converges in distribution to $\Phi$", and in this phrase $\Phi$ is written without an argument. This definition is used only when $F$ is a continuous distribution function; convergence in distribution with a limit that is not continuous is not defined.

The following hold. In (1)–(4), $W_n$ is as above, $F$, $G$ are continuous distribution functions, and $s$, $t$, $a$, $b$ are real numbers.

1. (The limit is unique) If $W_n$ converges in distribution to $F$ and also to $G$, then $F = G$.
2. (Only the distributions matter) Suppose that for each natural number $n$ a discrete probability space $(\Omega'_n, m'_n)$ and a random variable $W'_n$ on it are given, and that for all $n$ at least some natural number $K$, $W'_n$ and $W_n$ are identically distributed. Then $W_n$ converges in distribution to $F$ exactly when $W'_n$ does.
3. (Endpoints do not matter) Suppose $W_n$ converges in distribution to $F$.
   - (i) For every $t$, the sequences $P_n(W_n \le t)$ and $P_n(W_n < t)$ converge to $F(t)$, the sequences $P_n(W_n > t)$ and $P_n(W_n \ge t)$ converge to $1 - F(t)$, and the sequence $P_n(W_n = t)$ converges to $0$.
   - (ii) If $a < b$, then the four sequences $P_n(a < W_n \le b)$, $P_n(a \le W_n \le b)$, $P_n(a \le W_n < b)$, $P_n(a < W_n < b)$ all converge to $F(b) - F(a)$.
4. (Standardization) Suppose that for each natural number $n$ a random variable $S_n$ on $(\Omega_n, m_n)$, a real $a_n$, and a positive real $b_n$ are given. $(S_n - a_n)/b_n$ is the random variable $\tfrac{1}{b_n}S_n + \bigl(-\tfrac{a_n}{b_n}\bigr)$.
   - (i) $(S_n - a_n)/b_n$ converges in distribution to $F$ exactly when, for every $t$, the sequence with $n$th term $P_n(S_n \le a_n + b_n t)$ converges to $F(t)$.
   - (ii) If $X$ is a random variable that has a variance and $\operatorname{Var}(X) > 0$, then $\bigl(X - \mathbb{E}(X)\bigr)/\sqrt{\operatorname{Var}(X)}$ is called the **standardized** random variable of $X$. Its expected value is $0$ and its variance is $1$.
5. (Values and affine changes of a continuous distribution function) Let $F$ be a continuous distribution function.
   - (i) $0 \le F(t) \le 1$ for all $t$.
   - (ii) If $a > 0$, then the function with value $F\bigl((t - b)/a\bigr)$ at $t$ is a continuous distribution function, and if $W_n$ converges in distribution to $F$, then $aW_n + b$ converges in distribution to this function.
:::

## 직관

분포수렴은 확률변수 $W_n$의 값이 어디로 가는지를 말하지 않습니다. $W_n$은 $n$마다 다른 확률공간 위에 있을 수 있어서, 같은 결과 $\omega$에서의 값을 $n$을 바꾸어 가며 견줄 수조차 없습니다. 견주는 것은 확률입니다. 자리 $t$를 하나 정하고 "$W_n$이 $t$ 이하일 확률"을 $n$마다 적으면 실수의 열이 되고, 그 열이 $F(t)$로 가는지를 봅니다. 이것을 모든 자리에서 요구합니다.

모래더미로 말하면, $n$이 커질 때 점점 잘게 나누어 놓은 모래더미들과 고르게 깔아 놓은 모래밭을 견주는 것입니다. 더미가 아무리 잘아도 모래밭 그 자체는 아니지만, 왼쪽 끝에서 $t$까지 주운 모래의 양은 모래밭의 것에 가까워질 수 있습니다. 극한 $F$가 연속이라는 것은 모래밭에 더미가 없다는 뜻이고, 그래서 $W_n$의 더미도 어느 자리에서나 결국 사라져야 합니다. (3)의 $P_n(W_n = t) \to 0$이 그 말입니다. 끝점을 넣든 빼든 극한이 같은 것도 이 때문이고, 증명에서 $F$의 연속은 바로 이 자리에서 쓰입니다.

극한을 연속인 것으로 좁힌 까닭은 반례에 있습니다. 극한이 뛰는 함수이면 뛰는 점에서까지 수렴을 요구하는 것은 지나친 조건이 됩니다. 여러 책은 극한이 연속인 점에서만 수렴을 요구하는 더 넓은 정의를 씁니다. 극한이 연속이면 그 정의도 모든 점에서의 수렴을 요구하므로, 이 항목의 정의와 같은 말이 됩니다.

(4)는 이 말을 실제로 쓰는 꼴입니다. 합 $S_n$은 $n$이 커지면 대개 값이 멀리 퍼지므로 그대로는 분포수렴하지 않습니다. 기댓값을 빼서 가운데를 $0$으로 옮기고 표준편차로 나누어 퍼진 정도를 $1$로 맞춘 뒤에 견줍니다.

## 성질의 증명

:::proof
[[cumulative-distribution-function|누적분포함수]]의 번호를 "누적의 (2)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. 어떤 자연수 $K$ 이상인 $n$에서만 $W_n$이 정해져 있을 때에도, 아래의 증명에서 수열을 누적분포함수 항목이 정한 뜻(첨자를 $K$만큼 옮긴 수열)으로 읽으면 그대로 성립한다. 먼저 (5)의 (i)을 보인다.

**5의 (i)의 증명.** $F(t) < 0$이라 하면, 모든 $x < t$에서 $F(x) \le F(t) < 0$이므로 $|F(x) - 0| \ge -F(t) > 0$이다. 그런데 $F$는 $-\infty$에서 $0$으로 수렴하므로 어떤 실수 $K$보다 작은 모든 $x$에서 $|F(x)| < -F(t)$이어야 하고, $t$와 $K$보다 모두 작은 $x$에서 모순이다. $F(t) > 1$이라 하면, 모든 $x > t$에서 $F(x) - 1 \ge F(t) - 1 > 0$이므로 $F$가 $\infty$에서 $1$로 수렴하는 것과 같은 방법으로 모순이다.

**1의 증명.** 모든 $t$에서 $F_{W_n}(t)$의 수열이 $F(t)$와 $G(t)$로 수렴하므로 [[limit-is-unique|극한의 유일성]]에 의해 $F(t) = G(t)$이다.

**2의 증명.** 누적의 (4)의 (ii)에 의해 $K$ 이상인 모든 $n$에서 $F_{W'_n} = F_{W_n}$이다. $K$ 이상인 모든 $n$에서 항이 같은 두 수열은, 하나가 $L$로 수렴하면 다른 것도 $L$로 수렴한다([[limit-of-sequence|수열의 극한]]의 정의의 $M$을 $K$ 이상으로 잡으면 된다). 이것을 $t$마다 쓴다.

**3의 증명.** (i) $P_n(W_n \le t)$의 수열은 정의에 의해 $F(t)$로 수렴한다. $P_n(W_n < t)$를 보자. 양의 실수 $\varepsilon$이 주어졌다고 하자. $F$가 $t$에서 연속이므로 양의 실수 $\delta$가 있어 $|x - t| < \delta$인 모든 $x$에서 $|F(x) - F(t)| < \varepsilon/2$이다. $s = t - \delta/2$로 두면 $s < t$이고 $F(s) > F(t) - \varepsilon/2$이다. $\{W_n \le s\} \subseteq \{W_n < t\} \subseteq \{W_n \le t\}$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해
$$
\begin{aligned}
&F_{W_n}(s) \le P_n(W_n < t) \\
&\quad \le F_{W_n}(t)
\end{aligned}
$$
이다. 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 $F_{W_n}(s) > F(s) - \varepsilon/2$이고 $F_{W_n}(t) < F(t) + \varepsilon$이다. 그런 $n$에서 $F(t) - \varepsilon < P_n(W_n < t) < F(t) + \varepsilon$이므로 $P_n(W_n < t)$의 수열은 $F(t)$로 수렴한다.

누적의 (2)와 확률의 기본 성질의 (2)에 의해 $P_n(W_n > t) = 1 - P_n(W_n \le t)$이고 $P_n(W_n \ge t) = 1 - P_n(W_n < t)$이므로 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 둘 다 $1 - F(t)$로 수렴한다. $P_n(W_n = t) = P_n(W_n \le t) - P_n(W_n < t)$이므로 이 수열은 $F(t) - F(t) = 0$으로 수렴한다.

(ii) $a < b$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해
$$
\begin{aligned}
P_n(a < W_n \le b) &= P_n(W_n \le b) \\
&\quad - P_n(W_n \le a), \\
P_n(a \le W_n \le b) &= P_n(W_n \le b) \\
&\quad - P_n(W_n < a), \\
P_n(a \le W_n < b) &= P_n(W_n < b) \\
&\quad - P_n(W_n < a), \\
P_n(a < W_n < b) &= P_n(W_n < b) \\
&\quad - P_n(W_n \le a)
\end{aligned}
$$
이다. (i)과 극한의 사칙연산에 의해 네 수열 모두 $F(b) - F(a)$로 수렴한다.

**4의 증명.** (i) 누적의 (5)를 $S_n$과 $\tfrac{1}{b_n} > 0$, $-\tfrac{a_n}{b_n}$에 쓰면 $(S_n - a_n)/b_n$의 누적분포함수의 $t$에서의 값은 $F_{S_n}(a_n + b_n t) = P_n(S_n \le a_n + b_n t)$이다. 분포수렴의 정의에 넣으면 된다.

(ii) $\mu = \mathbb{E}(X)$, $\sigma = \sqrt{\operatorname{Var}(X)}$로 두면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sigma > 0$이고 $\sigma\sigma = \operatorname{Var}(X)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\tfrac{1}{\sigma}X - \tfrac{\mu}{\sigma}$의 기댓값은 $\tfrac{\mu}{\sigma} - \tfrac{\mu}{\sigma} = 0$이고, [[variance|분산]]의 (3)에 의해 분산은 $\tfrac{1}{\sigma^2}\operatorname{Var}(X) = 1$이다.

**5의 (ii)의 증명.** $G(t) = F\bigl((t - b)/a\bigr)$로 두자. $a > 0$이므로 $s < t$이면 $(s - b)/a < (t - b)/a$이고 $G(s) \le G(t)$이다. 곧 $G$는 단조증가이다. $t$에서의 값이 $(t - b)/a$인 함수는 연속이므로($|(x - b)/a - (t - b)/a| = |x - t|/a$이어서 양의 실수 $\varepsilon$에 $\delta = a\varepsilon$으로 두면 된다) [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $G$는 연속함수이다. 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어 $K < x$인 모든 $x$에서 $|F(x) - 1| < \varepsilon$이면, $aK + b < t$인 모든 $t$에서 $K < (t - b)/a$이므로 $|G(t) - 1| < \varepsilon$이다. 따라서 $G$는 $\infty$에서 $1$로 수렴하고, 부등호를 반대로 한 같은 계산으로 $-\infty$에서 $0$으로 수렴한다. 누적의 (5)에 의해 모든 $t$에서 $F_{aW_n + b}(t) = F_{W_n}\bigl((t - b)/a\bigr)$이고, $W_n$이 $F$로 분포수렴하면 이 수열은 $F\bigl((t - b)/a\bigr) = G(t)$로 수렴한다.
:::

## 예시와 반례

:::example[성공 횟수를 표준화한 확률변수]
$0 < p < 1$, $q = 1 - p$라 하고, 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간([[product-probability-space|곱 확률공간과 베르누이 시행]])을 $(\Omega_n, m_n)$으로, 그 성공 횟수를 $k_n$으로 둡시다. [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (4)는 모든 실수 $t$에서
$$
P_n\Bigl(\frac{k_n - np}{\sqrt{npq}} \le t\Bigr)
$$
의 수열이 $\Phi(t)$로 수렴한다고 말합니다. 이 항목의 말로는 $(k_n - np)/\sqrt{npq}$가 $\Phi$로 분포수렴한다는 것입니다. 확률공간은 $n$마다 다르고, 표본공간의 원소는 길이 $n$인 $0$과 $1$의 열입니다.
:::

:::example[표준화한 확률변수를 되돌리기]
$W_n$이 $\Phi$로 분포수렴하면, (5)의 (ii)를 $a = 2$, $b = 5$에 써서 $2W_n + 5$는 $t$에서의 값이 $\Phi\bigl((t - 5)/2\bigr)$인 함수로 분포수렴합니다. 이를테면 $P_n(2W_n + 5 \le 7)$의 수열은 $\Phi(1)$로 수렴합니다. 처음 확률변수로 바꾸어 말하면 $\{2W_n + 5 \le 7\} = \{W_n \le 1\}$입니다.
:::

:::counterexample[상수 $1/n$인 확률변수와 뛰는 점]
$W_n$을 값이 $\tfrac1n$인 상수 확률변수라 합시다. 값은 $0$으로 갑니다. 그런데 누적분포함수는 $t \le 0$이면 모든 $n$에서 $F_{W_n}(t) = 0$이고, $t > 0$이면 $\tfrac1n \le t$인 모든 $n$에서 $F_{W_n}(t) = 1$입니다. 따라서 $F_{W_n}(t)$의 극한은 $t \le 0$에서 $0$, $t > 0$에서 $1$입니다. 값이 $0$인 상수 확률변수의 누적분포함수는 $t = 0$에서 $1$이므로, 이 극한과 $t = 0$ 한 점에서 다릅니다.

극한이 연속이 아니면 이렇게 뛰는 점에서 어긋날 수 있습니다. 이 항목이 극한을 연속인 누적분포함수로 한정한 것은 이 때문입니다. 위의 $W_n$은 어느 연속인 누적분포함수로도 분포수렴하지 않습니다. 모든 $t$에서의 극한이 $0$에서 연속이 아닌 함수이기 때문입니다.
:::

## 확인 질문

:::check[$W_n$이 $\Phi$로 분포수렴하면 $-W_n$도 그런가?]
그렇습니다. $P_n(-W_n \le t) = P_n(W_n \ge -t)$이고, (3)의 (i)에 의해 이 수열은 $1 - \Phi(-t)$로 수렴합니다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $1 - \Phi(-t) = \Phi(t)$입니다. 끝점 $-t$가 들어 있는 사건이므로 (3)이 필요합니다.
:::

:::check[$W_n$이 $\Phi$로 분포수렴하면 $P_n(W_n = 0)$은 $0$으로 가야 하는가? $n$ 하나에서 $P_n(W_n = 0) = 0$이어야 하는가?]
앞의 것은 그렇습니다. (3)의 (i)이 $t = 0$에서 말하는 것입니다. 뒤의 것은 아닙니다. 공정한 동전을 $2n$번 던진 앞면의 수를 표준화한 확률변수는 앞면이 정확히 $n$번일 때 값이 $0$이고 그 확률은 양수입니다. 확률은 $n$이 커질 때 $0$으로 갈 뿐입니다.
:::
