---
title: 확률수렴
title_en: Convergence in Probability
aliases: [실수로의 확률수렴, 0으로의 확률수렴, 확률적 수렴, convergence in probability]
kind: definition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 자연수 n 마다 정해진 확률변수 D_n 이 실수 c 로 확률수렴한다는 것을, 양의 실수 ε 마다 |D_n − c| ≥ ε 일 확률이 0 으로 수렴한다는 것으로 정의한다. 기댓값과 분산으로 확인하는 법, 합과 곱과 연속함수와 어울린다는 것을 증명하고, 약한 큰 수의 법칙이 표본평균의 확률수렴을 말한다는 것을 적는다.
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, squeeze-lemma, continuous-function, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, joint-distribution, expectation, expectation-from-distribution, linearity-of-expectation, variance, markov-inequality-for-random-variables, chebyshev-inequality, weak-law-of-large-numbers, law-of-large-numbers-for-bernoulli-trials, cumulative-distribution-function]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1 Law of Large Numbers for Discrete Random Variables, Theorem 8.2 p.307 (15551–15562줄), 연습문제 12 와 14 p.313, 연습문제 17 p.315 (15988–16009줄); 9.1 Central Limit Theorem for Bernoulli Trials, Example 9.4 p.333–334"
    checked: original
    note: "Theorem 8.2(큰 수의 법칙)의 결론이 모든 ε > 0 에서 P(|S_n/n − µ| ≥ ε) → 0 이다. 이 항목의 정의는 이 결론의 S_n/n 을 아무 확률변수로 바꾼 것이고, (6)은 그 정리를 이 말로 다시 적은 것이다. 연습문제 12 는 분포가 다른 독립 확률변수의 합으로 같은 꼴을, 연습문제 14 는 P(|X − E(X)| ≥ ε) ≤ E(|X − E(X)|)/ε 를 증명하게 한다. 뒤의 것이 (2)의 (i)의 첫째 경우에 쓰는 부등식이다. 연습문제 17 은 S_n/n → p 가 확률 1 로 성립한다는 것(강한 큰 수의 법칙)에서 연속함수 f 에 대하여 f(S_n/n) → f(p) 를 얻는다. (4)는 확률수렴에서 같은 꼴의 결론을 말한다. 예시 '성공 비율로 만든 분산의 어림'은 Example 9.4 가 여론조사에서 모르는 p, q 자리에 성공 비율 p̄ 와 q̄ = 1 − p̄ 를 넣는 것과 같은 발상이다."
  - ref: ross-fundamentals-stein-method
    loc: "3.5 Zero-bias coupling, Theorem 3.23 과 그 뒤 p.31 (1567–1577줄), 그 증명 p.32 (1618–1621줄, 1636–1640줄)"
    checked: original
    note: "'in probability as n → ∞' 라는 말로 확률변수의 열이 0 으로 확률수렴한다는 것을 적는다. 출처는 이 말의 정의를 따로 적지 않고 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$, 그리고 어떤 자연수 이상인 $n$에서만 정해진 열의 수렴은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 확률변수 $Y$와 실수 $c$에 대한 사건 $\{|Y - c| \ge \varepsilon\}$과 그 확률은 [[chebyshev-inequality|체비쇼프 부등식]]의 것이고, $\{|Y - c| > \varepsilon\}$은 [[expectation|기댓값]]의 기호로 확률변수 $|Y - c|$에 대하여 쓴 것이다. 확률변수의 합과 곱은 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이고, $aX + b$와 분산이 있다는 것은 [[variance|분산]]의 것이다. 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이고, 한 점에서의 연속은 [[continuous-function|연속함수]]의 것이다.

**확률수렴.** 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $D_n$이 정해져 있고 $c$가 실수라 하자. 모든 양의 실수 $\varepsilon$에 대하여 $n$번째 항이
$$
P_n(|D_n - c| \ge \varepsilon)
$$
인 수열이 $0$으로 수렴할 때, $D_n$이 $c$로 **확률수렴한다**(converges in probability)고 한다. 이 정의에서 극한 $c$는 실수이고 확률변수가 아니다.

다음이 성립한다. 아래에서 $C_n$, $D_n$, $E_n$은 자연수 $n$마다 정해진 $(\Omega_n, m_n)$ 위의 확률변수이고, $a$, $b$, $c$, $d$는 실수이다.

1. (기본 꼴)
   - (i) 정의의 $\ge \varepsilon$을 $> \varepsilon$으로 바꾸어도 같은 뜻이다.
   - (ii) $D_n$이 $c$로 확률수렴하고 $d$로도 확률수렴하면 $c = d$이다.
   - (iii) $D_n$이 $c$로 확률수렴하는 것은 정확히 $D_n - c$가 $0$으로 확률수렴할 때이다.
   - (iv) $(d_n)$이 수열이고 모든 $n$에서 $D_n$이 값이 $d_n$인 상수 확률변수이면, $D_n$이 $c$로 확률수렴하는 것은 정확히 수열 $(d_n)$이 $c$로 수렴할 때이다.
   - (v) 모든 $n$과 모든 $\omega \in \Omega_n$에서 $|D_n(\omega)| \le |E_n(\omega)|$이고 $E_n$이 $0$으로 확률수렴하면 $D_n$도 $0$으로 확률수렴한다.
   - (vi) $n$번째 항이 $P_n(D_n \ne 0)$인 수열이 $0$으로 수렴하면 $D_n$은 $0$으로 확률수렴한다.
2. (기댓값과 분산으로 확인하기)
   - (i) 모든 $n$에서 $D_n$의 기댓값이 있고 $\mathbb{E}_n(|D_n|)$의 수열이 $0$으로 수렴하면 $D_n$은 $0$으로 확률수렴한다. 모든 $n$에서 $D_n$의 분산이 있고 $\mathbb{E}_n(D_n^2)$의 수열이 $0$으로 수렴할 때에도 그렇다.
   - (ii) 모든 $n$에서 $D_n$의 분산이 있고, $\mathbb{E}_n(D_n)$의 수열이 $c$로, $\operatorname{Var}_n(D_n)$의 수열이 $0$으로 수렴하면 $D_n$은 $c$로 확률수렴한다.
3. (합과 일차식) $C_n$이 $c$로, $D_n$이 $d$로 확률수렴하면 $C_n + D_n$은 $c + d$로, $aC_n + b$는 $ac + b$로 확률수렴한다.
4. (연속함수) $S \subseteq \mathbb{R}$이고 $g : S \to \mathbb{R}$가 함수이며 $c \in S$라 하자. 모든 $n$에서 $D_n$의 값이 모두 $S$에 들고, $D_n$이 $c$로 확률수렴하며 $g$가 $c$에서 연속이면, $g(D_n)$은 $g(c)$로 확률수렴한다. $c$가 아닌 점에서 $g$가 연속일 필요는 없다.
5. (곱) $C_n$이 $c$로, $D_n$이 $d$로 확률수렴하면 $C_nD_n$은 $cd$로 확률수렴한다.
6. (약한 큰 수의 법칙) [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)의 가정에서 평균 $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$은 $\mu$로 확률수렴한다.
:::

:::english
The phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable on it are given", the corresponding $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$, and the convergence of sequences given only for $n$ at least some natural number are as in the entry on cumulative distribution functions. For a random variable $Y$ and a real $c$, the event $\{|Y - c| \ge \varepsilon\}$ and its probability are as in the entry on Chebyshev's inequality, and $\{|Y - c| > \varepsilon\}$ is the notation of the entry on expected value applied to the random variable $|Y - c|$. Sums and products of random variables are as in (4) of the entry on joint distributions, and $aX + b$ and having a variance are as in the entry on variance. Convergence of sequences is as in the entry on limits of sequences, and continuity at a point is as in the entry on continuous functions.

**Convergence in probability.** Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $D_n$ on it are given, and let $c$ be a real number. When, for every positive real $\varepsilon$, the sequence with $n$th term
$$
P_n(|D_n - c| \ge \varepsilon)
$$
converges to $0$, we say that $D_n$ **converges in probability** to $c$. In this definition the limit $c$ is a real number, not a random variable.

The following hold. Below, $C_n$, $D_n$, $E_n$ are random variables on $(\Omega_n, m_n)$ given for each natural number $n$, and $a$, $b$, $c$, $d$ are real numbers.

1. (Basic forms)
   - (i) The meaning is unchanged if $\ge \varepsilon$ in the definition is replaced by $> \varepsilon$.
   - (ii) If $D_n$ converges in probability to $c$ and also to $d$, then $c = d$.
   - (iii) $D_n$ converges in probability to $c$ exactly when $D_n - c$ converges in probability to $0$.
   - (iv) If $(d_n)$ is a sequence and, for every $n$, $D_n$ is the constant random variable with value $d_n$, then $D_n$ converges in probability to $c$ exactly when the sequence $(d_n)$ converges to $c$.
   - (v) If $|D_n(\omega)| \le |E_n(\omega)|$ for all $n$ and all $\omega \in \Omega_n$, and $E_n$ converges in probability to $0$, then so does $D_n$.
   - (vi) If the sequence with $n$th term $P_n(D_n \ne 0)$ converges to $0$, then $D_n$ converges in probability to $0$.
2. (Checking by expected value and variance)
   - (i) If $D_n$ has an expected value for every $n$ and the sequence $\mathbb{E}_n(|D_n|)$ converges to $0$, then $D_n$ converges in probability to $0$. The same holds if $D_n$ has a variance for every $n$ and the sequence $\mathbb{E}_n(D_n^2)$ converges to $0$.
   - (ii) If $D_n$ has a variance for every $n$, the sequence $\mathbb{E}_n(D_n)$ converges to $c$, and the sequence $\operatorname{Var}_n(D_n)$ converges to $0$, then $D_n$ converges in probability to $c$.
3. (Sums and affine functions) If $C_n$ converges in probability to $c$ and $D_n$ to $d$, then $C_n + D_n$ converges in probability to $c + d$, and $aC_n + b$ to $ac + b$.
4. (Continuous functions) Let $S \subseteq \mathbb{R}$, let $g : S \to \mathbb{R}$ be a function, and let $c \in S$. If for every $n$ all values of $D_n$ lie in $S$, $D_n$ converges in probability to $c$, and $g$ is continuous at $c$, then $g(D_n)$ converges in probability to $g(c)$. The function $g$ need not be continuous at points other than $c$.
5. (Products) If $C_n$ converges in probability to $c$ and $D_n$ to $d$, then $C_nD_n$ converges in probability to $cd$.
6. (Weak law of large numbers) Under the assumptions of (3) of the entry on the weak law of large numbers, the average $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$ converges in probability to $\mu$.
:::

## 직관

확률수렴은 "값이 $c$에서 눈에 띄게 벗어나는 일이 드물어진다"는 말입니다. 과녁의 한가운데를 $c$라 하고, 허용할 반지름 $\varepsilon$을 먼저 정합니다. $n$번째 사수가 쏜 화살이 그 원 밖에 꽂힐 확률을 적어 가면 그 확률이 $0$으로 갑니다. 반지름을 아무리 작게 정해 두어도 그렇다는 것이 정의입니다. 사수는 $n$마다 다른 사람이어도 되고, 그래서 이 말은 확률공간이 $n$마다 달라도 뜻이 통합니다.

벗어나는 일이 드물어질 뿐이지, 벗어날 때 얼마나 멀리 벗어나는지는 아무 말도 하지 않습니다. 그래서 기댓값은 따라가지 않을 수 있습니다. 아래 반례에서는 거의 언제나 $0$인 확률변수가 드물게 아주 큰 값을 가져서 기댓값이 오히려 커집니다. (2)는 거꾸로 가는 길입니다. $|D_n|$의 기댓값이 작으면, 크게 벗어날 확률은 마르코프 부등식에 의해 작을 수밖에 없습니다.

(3)–(5)는 수열의 극한의 계산 법칙과 같은 모양이고 증명의 생각도 같습니다. "두 양이 모두 작으면 합도 작다"를 "합이 크면 둘 가운데 하나는 크다"로 뒤집어 읽고, 두 사건의 확률을 더해 어림합니다. (4)에서는 $g$의 연속이 "$g(D_n)$이 $g(c)$에서 멀면 $D_n$이 $c$에서 멀다"를 줍니다.

## 성질의 증명

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. [[properties-of-probability|확률의 기본 성질]]의 (1)은 $A \subseteq B$이면 $P(A) \le P(B)$라는 것이고, (4)에서 $P(A \cup B) \le P(A) + P(B)$이다. 또 확률은 $0$ 이상이므로, $0$으로 수렴하는 수열 $(q_n)$이 있어 모든 $n$에서 $P_n(A_n) \le q_n$이면 [[squeeze-lemma|조임 정리]]에 의해 $P_n(A_n)$의 수열은 $0$으로 수렴한다. 이것을 "조임"이라 하고 되풀이해 쓴다. $\varepsilon$은 양의 실수이다.

**1의 증명.** (i) $\{|D_n - c| > \varepsilon\} \subseteq \{|D_n - c| \ge \varepsilon\} \subseteq \{|D_n - c| > \varepsilon/2\}$이므로 조임에 의해 두 조건이 서로를 준다.

(ii) $c \ne d$라 하고 $\varepsilon = |c - d|/2$로 두자. $\omega \in \Omega_n$이 $|D_n(\omega) - c| < \varepsilon$이고 $|D_n(\omega) - d| < \varepsilon$이면 [[triangle-inequality|삼각부등식]]에 의해 $|c - d| < 2\varepsilon = |c - d|$가 되어 모순이다. 따라서 $\Omega_n$은 두 사건 $\{|D_n - c| \ge \varepsilon\}$, $\{|D_n - d| \ge \varepsilon\}$의 합집합이고, 모든 $n$에서 $1$은 두 확률의 합 이하이다. 두 확률의 합의 수열은 $0$으로 수렴하므로 합이 $1$보다 작은 $n$이 있고, 이것은 모순이다.

(iii) $|(D_n - c) - 0| = |D_n - c|$이므로 두 정의의 확률이 같다.

(iv) $P_n(|D_n - c| \ge \varepsilon)$은 $|d_n - c| \ge \varepsilon$이면 $1$이고 아니면 $0$이다. 이 수열이 $0$으로 수렴하는 것은 정확히 어떤 자연수 이상인 모든 $n$에서 $|d_n - c| < \varepsilon$일 때이다. 이것이 모든 $\varepsilon$에서 성립한다는 것이 $(d_n)$이 $c$로 수렴한다는 것이다.

(v) $\{|D_n| \ge \varepsilon\} \subseteq \{|E_n| \ge \varepsilon\}$에 조임을 쓴다.

(vi) $\{|D_n| \ge \varepsilon\} \subseteq \{D_n \ne 0\}$에 조임을 쓴다.

**2의 증명.** (i) [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)에 의해 첫째 가정에서는 $P_n(|D_n| \ge \varepsilon) \le \mathbb{E}_n(|D_n|)/\varepsilon$이고, 둘째 가정에서는 $P_n(|D_n| \ge \varepsilon) \le \mathbb{E}_n(D_n^2)/\varepsilon^2$이다. $\varepsilon$은 $n$과 무관하므로 오른쪽은 $0$으로 수렴하고, 조임을 쓴다.

(ii) $\mu_n = \mathbb{E}_n(D_n)$으로 두자. [[variance|분산]]의 (1)의 (iii)과 (3)에 의해 $D_n - c$의 분산이 있고 $\operatorname{Var}_n(D_n - c) = \operatorname{Var}_n(D_n)$이며, [[linearity-of-expectation|기댓값의 선형성]]에 의해 $\mathbb{E}_n(D_n - c) = \mu_n - c$이다. 분산의 (2)를 $D_n - c$에 쓰면
$$
\begin{aligned}
&\mathbb{E}_n\bigl((D_n - c)^2\bigr) \\
&\quad = \operatorname{Var}_n(D_n) + (\mu_n - c)^2
\end{aligned}
$$
이고, [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 오른쪽은 $0$으로 수렴한다. (i)과 (1)의 (iii)을 쓴다.

**3의 증명.** $|C_n(\omega) - c| < \varepsilon/2$이고 $|D_n(\omega) - d| < \varepsilon/2$이면 삼각부등식에 의해 $|C_n(\omega) + D_n(\omega) - (c + d)| < \varepsilon$이다. 따라서
$$
\begin{aligned}
&P_n(|C_n + D_n - (c + d)| \ge \varepsilon) \\
&\quad \le P_n(|C_n - c| \ge \varepsilon/2) \\
&\qquad + P_n(|D_n - d| \ge \varepsilon/2)
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴하므로 조임을 쓴다. 둘째 주장은, $a = 0$이면 $aC_n + b$가 상수 $b$이므로 (1)의 (iv)이고, $a \ne 0$이면 $\{|aC_n + b - (ac + b)| \ge \varepsilon\} = \{|C_n - c| \ge \varepsilon/|a|\}$이므로 가정에서 나온다.

**4의 증명.** $g$가 $c$에서 연속이므로 양의 실수 $\delta$가 있어 $x \in S$이고 $|x - c| < \delta$인 모든 $x$에서 $|g(x) - g(c)| < \varepsilon$이다. $D_n(\omega) \in S$이므로 $\{|g(D_n) - g(c)| \ge \varepsilon\} \subseteq \{|D_n - c| \ge \delta\}$이고, $\delta$는 $n$과 무관하므로 조임을 쓴다.

**5의 증명.** 먼저 $c = d = 0$이라 하자. $r = \sqrt{\varepsilon}$은 [[square-root-exists|제곱근의 존재]]에 의해 양의 실수이고 $rr = \varepsilon$이다. $|C_n(\omega)| < r$이고 $|D_n(\omega)| < r$이면 $|C_n(\omega)D_n(\omega)| < \varepsilon$이므로
$$
\begin{aligned}
P_n(|C_nD_n| \ge \varepsilon) &\le P_n(|C_n| \ge r) \\
&\quad + P_n(|D_n| \ge r)
\end{aligned}
$$
이고, 조임에 의해 $C_nD_n$은 $0$으로 확률수렴한다.

일반의 경우, 모든 $\omega$에서
$$
\begin{aligned}
C_nD_n &= (C_n - c)(D_n - d) \\
&\quad + (cD_n + dC_n - cd)
\end{aligned}
$$
이다. (1)의 (iii)과 위에서 보인 것에 의해 첫 항은 $0$으로 확률수렴한다. (3)에 의해 $cD_n$은 $cd$로, $dC_n - cd$는 $dc - cd = 0$으로 확률수렴하므로 둘째 항은 $cd$로 확률수렴한다. 다시 (3)에 의해 $C_nD_n$은 $cd$로 확률수렴한다.

**6의 증명.** 약한 큰 수의 법칙의 (3)은 모든 양의 실수 $\varepsilon$에서 $P_n(|\overline{S}_n - \mu| \ge \varepsilon)$의 수열이 $0$으로 수렴한다고 말한다. 이것이 정의이다.
:::

## 예시와 반례

:::example[성공 비율로 만든 분산의 어림]
$0 \le p \le 1$이라 하고, 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공 비율을 $\bar{k}_n$이라 합시다. [[law-of-large-numbers-for-bernoulli-trials|베르누이 시행의 큰 수의 법칙]]의 (3)에 의해 $\bar{k}_n$은 $p$로 확률수렴합니다. (3)에 의해 $1 - \bar{k}_n$은 $1 - p$로, (5)에 의해 $\bar{k}_n(1 - \bar{k}_n)$은 $p(1 - p)$로 확률수렴합니다. 시행 한 번의 분산 $p(1 - p)$를 모를 때에도 결과에서 셈한 $\bar{k}_n(1 - \bar{k}_n)$이 드문 경우를 빼고 그 가까이에 있다는 뜻입니다. $g(x) = x(1 - x)$에 (4)를 써도 같은 결론입니다.
:::

:::counterexample[확률수렴하지만 기댓값은 커지는 확률변수]
$D_n$이 확률 $\tfrac1n$로 값 $n^2$을, 확률 $1 - \tfrac1n$로 값 $0$을 갖는다고 합시다. $P_n(D_n \ne 0) = \tfrac1n$이므로 (1)의 (vi)에 의해 $D_n$은 $0$으로 확률수렴합니다. 그런데 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해 $\mathbb{E}_n(D_n) = n^2 \cdot \tfrac1n = n$이고 이 수열은 수렴하지 않습니다. (2)의 (i)의 역은 이 $D_n$에서 성립하지 않습니다. 확률수렴은 벗어나는 일의 확률만 보고, 벗어난 크기는 보지 않기 때문입니다.
:::

:::counterexample[$c$에서 연속이 아닌 함수를 씌우면]
$D_n$을 값이 $\tfrac1n$인 상수 확률변수라 하면 (1)의 (iv)에 의해 $D_n$은 $0$으로 확률수렴합니다. $g(x)$를 $x \le 0$이면 $0$, $x > 0$이면 $1$로 정하면 $g(D_n)$은 값이 $1$인 상수이므로 $1$로 확률수렴하고, $g(0) = 0$이 아닙니다. (4)에서 $g$가 $c$에서 연속이라는 가정이 이 $g$에서 깨집니다.
:::

## 확인 질문

:::check[$D_n$이 $0$으로 확률수렴하면 $nD_n$도 $0$으로 확률수렴하는가?]
그렇지 않을 수 있습니다. $D_n$이 값이 $\tfrac1n$인 상수이면 $nD_n$은 값이 $1$인 상수이므로 $1$로 확률수렴합니다. (3)의 $a$는 $n$과 무관한 실수여야 합니다. 곱하는 수가 $n$과 함께 커지면 "$|nD_n| \ge \varepsilon$"은 "$|D_n| \ge \varepsilon/n$"이 되어, 허용하는 반지름도 함께 줄어듭니다.
:::

:::check[$D_n$이 $2$로 확률수렴하고 모든 $D_n$의 값이 양수이면 $1/D_n$은 어디로 확률수렴하는가?]
$\tfrac12$입니다. $S = \{x \in \mathbb{R} : x > 0\}$ 위에서 $g(x) = 1/x$는 $2$에서 연속이므로 (4)를 쓰면 됩니다. $D_n$이 $0$에 얼마나 가까운 값을 갖는지는 묻지 않아도 됩니다. 그런 값을 가질 확률이 $0$으로 가기 때문입니다.
:::
