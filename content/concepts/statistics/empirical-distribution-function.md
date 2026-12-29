---
title: 경험분포함수
title_en: The Empirical Distribution Function
aliases: [경험적 분포함수, 경험누적분포함수, 표본분포함수, empirical distribution function, empirical cumulative distribution function, ECDF]
kind: theorem
field: statistics
msc: ["62G30", "62E15"]
level: undergrad
summary: "확률변수 X₁, …, Xₙ 가운데 값이 t 이하인 것의 비율을 t 의 함수로 본 경험분포함수를 정의한다. 결과를 하나 정하면 관측값 n 개에 1/n 씩 준 분포의 누적분포함수이다. 같은 분포를 가지면 기댓값이 F(t) 이고, 서로 독립이면 n 배가 이항분포를 따르며 분산은 1/(4n) 이하이다. 체비쇼프 부등식으로 점마다의 어림과 확률수렴을 얻는다."
requires: [function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, upper-bound-and-supremum, finite-sum-of-reals, limit-of-sequence, basic-limits, squeeze-lemma, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, binomial-distribution, variance, variances-of-standard-distributions, chebyshev-inequality, cumulative-distribution-function, convergence-in-probability]
proof: full
sources:
  - ref: statproofbook
    loc: "D/ecdf, P/ecdf-mompwc"
    checked: original
    note: "D/ecdf 는 관측값 n 개 가운데 t 이하인 것의 비율로 F_n(t) 를 정의하고, 관측값을 확률변수로 바꾸면 F_n 이 확률적인 함수가 된다고 적는다. 관측이 독립이 아니거나 분포가 달라도 정의된다는 것도 적는다. P/ecdf-mompwc 는 독립이고 같은 분포를 갖는 관측에서 F_n(x) 의 평균과 분산을 지시함수의 합으로 구하고, 체비쇼프 부등식으로 1/(4nε²) 의 어림과 점마다의 확률수렴을 얻는다. (2), (3)의 분산, (4), (5)의 F̂ₙ 에 관한 부분과 같은 진술이고 증명의 길도 같다."
  - ref: guney-theory-of-statistics
    loc: "2.1절 Definitions, Definition 2.7 (p.10); 2.2절 Main Theorems and Proofs, Theorem 2.17 의 증명, Remark 2.18 (p.12); 18.1절 Definitions, Definition 18.1 (p.149)"
    checked: original
    note: "Definition 2.7 은 같은 식으로 경험분포함수를 정의하고, 점 하나를 정하면 nF̂ₙ(x) 가 이항분포를 따른다고 적는다(그 자리에 증명은 없다). (3)이 그것이다. Theorem 2.17 의 증명은 부등호가 < 인 비율도 함께 쓰는데, 이 항목은 그것을 따로 이름 붙여 같은 성질을 적는다. Remark 2.18 은 점마다의 수렴이 큰 수의 법칙에서 바로 나온다고 적는다. (5)는 이것을 확률수렴으로 말한 것이다. Definition 18.1 은 경험분포를 관측값마다 1/n 의 무게를 주는 이산 분포라고 한다. (1)과 같은 관점이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 같은 분포를 갖는다, 지시확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 사건 $\{X \le t\}$, $\{X < t\}$와 누적분포함수, "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이며, 확률수렴은 [[convergence-in-probability|확률수렴]]의 것이다.

**경험분포함수.** $n$이 자연수이고 $X_1, \dots, X_n$이 이산 확률공간 $(\Omega, m)$ 위의 확률변수라 하자. 실수 $t$에 대하여 $\omega \in \Omega$에서의 값이
$$
\widehat{F}_n(t)(\omega) = \frac{|\{i : X_i(\omega) \le t\}|}{n}
$$
인 확률변수 $\widehat{F}_n(t)$를 $X_1, \dots, X_n$의 $t$에서의 **경험분포함수**(empirical distribution function)의 값이라 한다. $\omega$를 정하면 $t$에서의 값이 $\widehat{F}_n(t)(\omega)$인 함수 $\mathbb{R} \to \mathbb{R}$가 나오고, 이것을 결과 $\omega$에서의 경험분포함수라 한다. 여기서 $i$는 $\{1, \dots, n\}$의 원소이다. 부등호 $\le$를 $<$로 바꾼 확률변수
$$
\widehat{F}_n^{-}(t)(\omega) = \frac{|\{i : X_i(\omega) < t\}|}{n}
$$
도 함께 쓴다. 정의에는 서로 독립이라거나 같은 분포를 갖는다는 가정이 없다.

다음이 성립한다. $t$는 실수이고 $\varepsilon$은 양의 실수이다. (2)–(5)에서 $X_1, \dots, X_n$은 모두 같은 분포를 갖고, $F$는 그 누적분포함수이며, $F^{-}(t) = P(X_1 < t)$이다.

1. (결과를 정했을 때) $\omega \in \Omega$라 하자. $i$에서의 값이 $X_i(\omega)$인 함수를 $\{1, \dots, n\}$ 위의 균등 확률공간의 확률변수로 보면, 결과 $\omega$에서의 경험분포함수는 그 누적분포함수이다. 따라서 $t$에 대해 단조증가이고, 값은 $0, \tfrac1n, \tfrac2n, \dots, 1$ 가운데 하나이며, $\infty$에서 $1$로, $-\infty$에서 $0$으로 수렴한다. 또 $\widehat{F}_n^{-}(t)(\omega)$는 $s < t$인 실수 $s$에서의 $\widehat{F}_n(s)(\omega)$의 상한이다.
2. (기댓값) $\mathbb{E}(\widehat{F}_n(t)) = F(t)$이고 $\mathbb{E}(\widehat{F}_n^{-}(t)) = F^{-}(t)$이다. 독립을 가정하지 않아도 된다.
3. (분포와 분산) $X_1, \dots, X_n$이 서로 독립이면 $n\widehat{F}_n(t)$는 이항분포 $b_{n,F(t)}$를, $n\widehat{F}_n^{-}(t)$는 $b_{n,F^{-}(t)}$를 따르고
   $$
   \begin{aligned}
   &\operatorname{Var}(\widehat{F}_n(t)) \\
   &\quad = \frac{F(t)(1 - F(t))}{n} \le \frac{1}{4n}, \\
   &\operatorname{Var}(\widehat{F}_n^{-}(t)) \\
   &\quad = \frac{F^{-}(t)(1 - F^{-}(t))}{n} \\
   &\quad \le \frac{1}{4n}
   \end{aligned}
   $$
   이다.
4. (점 하나에서의 어림) $X_1, \dots, X_n$이 서로 독립이면
   $$
   \begin{aligned}
   &P(|\widehat{F}_n(t) - F(t)| \ge \varepsilon) \\
   &\quad \le \frac{1}{4n\varepsilon^2}, \\
   &P(|\widehat{F}_n^{-}(t) - F^{-}(t)| \ge \varepsilon) \\
   &\quad \le \frac{1}{4n\varepsilon^2}
   \end{aligned}
   $$
   이다. 오른쪽은 $F$와 $t$에 따라 달라지지 않는다.
5. (점마다의 확률수렴) 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 서로 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 이들의 누적분포함수가 $n$과 $i$에 상관없이 모두 $F$이면, 모든 실수 $t$에서 $X_{n,1}, \dots, X_{n,n}$의 경험분포함수의 값 $\widehat{F}_n(t)$는 $F(t)$로 확률수렴한다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; random variables, having the same distribution, and indicator random variables are as in the entry on random variables and their distributions. The events $\{X \le t\}$, $\{X < t\}$, cumulative distribution functions, and the phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given" are as in the entry on cumulative distribution functions. Mutual independence is as in the entry on independent random variables, the binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions, and convergence in probability is as in its entry.

**Empirical distribution function.** Let $n$ be a natural number and $X_1, \dots, X_n$ random variables on a discrete probability space $(\Omega, m)$. For a real $t$, the random variable $\widehat{F}_n(t)$ whose value at $\omega \in \Omega$ is
$$
\widehat{F}_n(t)(\omega) = \frac{|\{i : X_i(\omega) \le t\}|}{n}
$$
is called the value at $t$ of the **empirical distribution function** of $X_1, \dots, X_n$. Fixing $\omega$ gives the function $\mathbb{R} \to \mathbb{R}$ whose value at $t$ is $\widehat{F}_n(t)(\omega)$, called the empirical distribution function at the outcome $\omega$. Here $i$ ranges over $\{1, \dots, n\}$. We also use the random variable obtained by replacing $\le$ with $<$,
$$
\widehat{F}_n^{-}(t)(\omega) = \frac{|\{i : X_i(\omega) < t\}|}{n} .
$$
The definition assumes neither independence nor a common distribution.

The following hold. Here $t$ is a real and $\varepsilon$ a positive real. In (2)–(5), $X_1, \dots, X_n$ all have the same distribution, $F$ is its cumulative distribution function, and $F^{-}(t) = P(X_1 < t)$.

1. (At a fixed outcome) Let $\omega \in \Omega$. Regard the function whose value at $i$ is $X_i(\omega)$ as a random variable on the uniform probability space on $\{1, \dots, n\}$. The empirical distribution function at the outcome $\omega$ is its cumulative distribution function. Hence it is increasing in $t$, its values are among $0, \tfrac1n, \tfrac2n, \dots, 1$, and it converges to $1$ at $\infty$ and to $0$ at $-\infty$. Moreover $\widehat{F}_n^{-}(t)(\omega)$ is the supremum of $\widehat{F}_n(s)(\omega)$ over reals $s < t$.
2. (Expectation) $\mathbb{E}(\widehat{F}_n(t)) = F(t)$ and $\mathbb{E}(\widehat{F}_n^{-}(t)) = F^{-}(t)$. Independence is not needed.
3. (Distribution and variance) If $X_1, \dots, X_n$ are mutually independent, then $n\widehat{F}_n(t)$ has the binomial distribution $b_{n,F(t)}$, $n\widehat{F}_n^{-}(t)$ has the binomial distribution $b_{n,F^{-}(t)}$, and
   $$
   \begin{aligned}
   &\operatorname{Var}(\widehat{F}_n(t)) \\
   &\quad = \frac{F(t)(1 - F(t))}{n} \le \frac{1}{4n}, \\
   &\operatorname{Var}(\widehat{F}_n^{-}(t)) \\
   &\quad = \frac{F^{-}(t)(1 - F^{-}(t))}{n} \\
   &\quad \le \frac{1}{4n} .
   \end{aligned}
   $$
4. (Estimate at one point) If $X_1, \dots, X_n$ are mutually independent, then
   $$
   \begin{aligned}
   &P(|\widehat{F}_n(t) - F(t)| \ge \varepsilon) \\
   &\quad \le \frac{1}{4n\varepsilon^2}, \\
   &P(|\widehat{F}_n^{-}(t) - F^{-}(t)| \ge \varepsilon) \\
   &\quad \le \frac{1}{4n\varepsilon^2} .
   \end{aligned}
   $$
   The right-hand sides depend on neither $F$ nor $t$.
5. (Pointwise convergence in probability) Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and mutually independent random variables $X_{n,1}, \dots, X_{n,n}$ on it are given, and that their cumulative distribution functions are all $F$, regardless of $n$ and $i$. Then for every real $t$ the value $\widehat{F}_n(t)$ of the empirical distribution function of $X_{n,1}, \dots, X_{n,n}$ converges in probability to $F(t)$.
:::

## 직관

학생 열 명의 키를 재어 "$170$ 이하인 사람은 몇 분의 몇인가"를 묻는다고 합시다. 기준 $170$을 움직이면 답도 움직입니다. 기준 $t$마다 비율을 적은 함수가 경험분포함수입니다. 관측값을 작은 것부터 늘어놓으면, 관측값을 하나 지날 때마다 $1/n$씩 올라가는 계단이 됩니다. 같은 값이 세 번 나왔으면 그 자리에서 $3/n$만큼 한꺼번에 올라갑니다.

진짜 누적분포함수 $F$는 보통 모릅니다. 우리가 가진 것은 관측값뿐이고, 관측값만으로 만들 수 있는 함수가 $\widehat{F}_n$입니다. $t$를 하나 정하면 "$X_i \le t$인가"는 성공 확률이 $F(t)$인 시행이고, $\widehat{F}_n(t)$는 $n$번의 시행에서 성공한 비율입니다. 그래서 동전 던지기에서 알던 것이 모두 그대로 쓰입니다. 관측이 서로 독립이면 평균은 $F(t)$이고 분산은 $1/(4n)$을 넘지 않습니다.

이 항목이 말하는 것은 $t$를 먼저 정했을 때의 이야기입니다. 모든 $t$에서 한꺼번에 가까운지는 다른 질문이고, 그 답은 [[glivenko-cantelli-theorem|글리벤코–칸텔리 정리]]입니다. 부등호가 $<$인 $\widehat{F}_n^{-}$를 함께 적어 두는 것은 그 증명에서 계단이 뛰기 바로 앞의 높이가 필요하기 때문입니다.

## 증명

:::idea
(1)은 균등 확률공간의 확률이 원소의 개수의 비라는 것이다. (2)와 (3)은 $n\widehat{F}_n(t)$를 지시확률변수 $\chi_{\{X_i \le t\}}$의 합으로 써서 얻고, (4)는 체비쇼프 부등식이다.
:::

:::hint
$X_1, \dots, X_n$이 서로 독립이면 사건 $\{X_1 \le t\}, \dots, \{X_n \le t\}$도 서로 독립입니다. 각 사건의 확률은 얼마인가요?
:::

:::hint
$p(1 - p) \le \tfrac14$은 $\tfrac14 - p(1 - p)$를 완전제곱으로 쓰면 나옵니다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**1의 증명.** $i$에서의 값이 $X_i(\omega)$인 함수를 $x : \{1, \dots, n\} \to \mathbb{R}$, $\{1, \dots, n\}$ 위의 균등 확률공간의 확률을 $Q$라 하자. [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
\begin{aligned}
Q(x \le t) &= \frac{|\{i : x(i) \le t\}|}{n} \\
&= \widehat{F}_n(t)(\omega)
\end{aligned}
$$
이고, 같은 까닭으로 $Q(x < t) = \widehat{F}_n^{-}(t)(\omega)$이다. 앞의 식은 경험분포함수가 $x$의 누적분포함수라는 것이다. 단조와 양 끝의 극한은 [[cumulative-distribution-function|누적분포함수]]의 (1)과 (3)이고, 마지막 문장은 그 (4)의 (i)이다. 분자는 $0$ 이상 $n$ 이하인 정수이므로 값은 $j/n$ 꼴이다.

**2의 증명.** 모든 $\omega$에서
$$
n\widehat{F}_n(t) = \chi_{\{X_1 \le t\}} + \cdots + \chi_{\{X_n \le t\}}
$$
이다. 오른쪽의 $i$번째 항은 $X_i(\omega) \le t$일 때 $1$, 아닐 때 $0$이기 때문이다. $X_i$는 $X_1$과 같은 분포를 가지므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (i)에 의해 $P(X_i \le t) = P(X_1 \le t) = F(t)$이고, [[expectation|기댓값]]의 (4)에 의해 각 항의 기댓값은 $F(t)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 (2)에 의해 $n\,\mathbb{E}(\widehat{F}_n(t)) = nF(t)$이다. $\le$를 $<$로, $F(t)$를 $F^{-}(t)$로 바꾸면 $\widehat{F}_n^{-}(t)$에 대한 등식이 나온다.

**3의 증명.** $X_1, \dots, X_n$이 서로 독립이면 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $\chi_{\{X_1 \le t\}}, \dots, \chi_{\{X_n \le t\}}$도 서로 독립이다($f_i$를 $\{y \in \mathbb{R} : y \le t\}$의 지시함수로 둔다). [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 모두 성공 확률이 $F(t)$인 베르누이 분포를 따르고, 같은 항목의 (4)에 의해 그 합 $n\widehat{F}_n(t)$는 $b_{n,F(t)}$를 따른다. $p = F(t)$로 쓰면 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(n\widehat{F}_n(t)) = np(1 - p)$이고, [[variance|분산]]의 (3)에 의해
$$
\operatorname{Var}(\widehat{F}_n(t)) = \frac{np(1 - p)}{n^2} = \frac{p(1 - p)}{n}
$$
이다. $\tfrac14 - p(1 - p) = (p - \tfrac12)^2 \ge 0$이므로 이것은 $1/(4n)$ 이하이다. $\widehat{F}_n^{-}(t)$는 $\le$를 $<$로, $p$를 $F^{-}(t)$로 바꾼 같은 셈으로 얻는다.

**4의 증명.** (2)에 의해 $\widehat{F}_n(t)$의 기댓값은 $F(t)$이므로, [[chebyshev-inequality|체비쇼프 부등식]]의 (1)과 (3)에 의해
$$
\begin{aligned}
&P(|\widehat{F}_n(t) - F(t)| \ge \varepsilon) \\
&\quad \le \frac{\operatorname{Var}(\widehat{F}_n(t))}{\varepsilon^2} \le \frac{1}{4n\varepsilon^2}
\end{aligned}
$$
이다. $\widehat{F}_n^{-}(t)$도 같다.

**5의 증명.** 누적분포함수가 같으면 분포가 같으므로([[cumulative-distribution-function|누적분포함수]]의 (4)의 (ii)) 자연수 $n$마다 (4)를 쓸 수 있고, 모든 양의 실수 $\varepsilon$에서 $0 \le P_n(|\widehat{F}_n(t) - F(t)| \ge \varepsilon) \le 1/(4n\varepsilon^2)$이다. 오른쪽의 수열은 $0$으로 수렴하므로([[basic-limits]]) [[squeeze-lemma|조임 정리]]에 의해 가운데의 수열도 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[관측값 다섯 개의 계단]
어느 결과에서 관측값이 $2, 5, 2, 7, 4$였다고 합시다. 경험분포함수의 값은 $t < 2$에서 $0$, $2 \le t < 4$에서 $\tfrac25$, $4 \le t < 5$에서 $\tfrac35$, $5 \le t < 7$에서 $\tfrac45$, $t \ge 7$에서 $1$입니다. $2$가 두 번 나왔으므로 $t = 2$에서 $\tfrac25$만큼 뜁니다. $\widehat{F}_n^{-}(2) = 0$이고 $\widehat{F}_n(2) = \tfrac25$여서, 두 값의 차가 뛰는 크기입니다. 관측의 순서를 바꾸어도 계단은 같습니다.
:::

:::example[점 하나에서 필요한 시행 횟수]
$t$를 하나 정하고, $\widehat{F}_n(t)$가 $F(t)$에서 $0.1$ 이상 벗어날 확률을 $5\%$ 이하로 만들고 싶다고 합시다. (4)에 의해 $\tfrac{1}{4n \cdot 0.01} \le 0.05$, 곧 $n \ge 500$이면 충분합니다. $F$가 무엇인지 몰라도 되고 $t$가 어디인지도 상관없습니다. 이 $500$은 충분한 횟수이고 꼭 필요한 횟수라는 뜻은 아닙니다.
:::

:::counterexample[독립이 아니면 가까워지지 않을 수 있다]
공정한 동전을 한 번만 던져 앞면이면 $1$, 뒷면이면 $0$인 확률변수를 $Y$라 하고, 모든 $n$에서 $X_{n,1} = \cdots = X_{n,n} = Y$로 둡시다. 모두 같은 분포를 가지므로 (2)에 의해 $\mathbb{E}(\widehat{F}_n(0)) = F(0) = \tfrac12$입니다. 그러나 $\widehat{F}_n(0)$의 값은 $Y = 0$이면 $1$, $Y = 1$이면 $0$이라 언제나 $F(0)$과 $\tfrac12$만큼 떨어져 있습니다. $n$이 아무리 커도 $P_n(|\widehat{F}_n(0) - F(0)| \ge \tfrac12) = 1$입니다. 같은 관측을 여러 번 베껴 적은 것은 새 관측이 아닙니다.
:::

## 확인 질문

:::check[$n = 1$이면 경험분포함수는 어떤 함수인가?]
관측값이 $x = X_1(\omega)$ 하나이므로 $t < x$에서 $0$, $t \ge x$에서 $1$입니다. $\widehat{F}_1(t)$는 성공 확률이 $F(t)$인 베르누이 분포를 따릅니다. 기댓값은 이때에도 $F(t)$이지만, $0 < F(t) < 1$이면 $\widehat{F}_1(t)$의 어느 값도 $F(t)$와 같지 않습니다.
:::

:::check[$F(t) = 0$이거나 $F(t) = 1$인 $t$에서는 어떤 일이 생기는가?]
(3)에 의해 분산이 $0$이므로 $P(\widehat{F}_n(t) = F(t)) = 1$입니다. 예컨대 $F(t) = 0$이면 $t$ 이하인 관측값이 나올 확률이 $0$이고, 모든 $n$에서 경험분포함수의 값이 확률 $1$로 $0$입니다.
:::
