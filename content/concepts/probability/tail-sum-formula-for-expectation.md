---
title: 꼬리 합으로 구하는 기댓값
title_en: Tail Sum Formula for Expectation
aliases: [꼬리 확률의 합, 기댓값의 꼬리 합 공식, tail sum formula, expectation as a sum of tail probabilities]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 값이 0 이상인 정수인 확률변수 X 의 기댓값은 [0, ∞] 에서 늘 P(X ≥ 1) + P(X ≥ 2) + ⋯ 이고 P(X > 0) + P(X > 1) + ⋯ 이기도 하다. X 의 기댓값이 있는 것은 정확히 이 급수가 수렴할 때이고, 값이 M 이하이면 기댓값은 P(X ≥ 1) 부터 P(X ≥ M) 까지의 유한 합이다.
requires: [set, function, real-number-arithmetic, prime-number, well-ordering-principle, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sum-of-a-series, series-indexed-from-zero, finite-sum-of-reals, sum-over-a-finite-set, number-of-subsets-of-given-size, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, discrete-probability-space-examples, uniform-distribution, random-variable-and-its-distribution, expectation, harmonic-series-diverges, geometric-series]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, Example 6.2 (p.226–227), 연습문제 33 (p.254–255), 40 (p.256), 41 (p.256–257); 5.1절 Important Distributions, Example 5.1 (p.186); 6.3절 Continuous Random Variables, 연습문제 13 (p.280); 7.1절 Sums of Discrete Random Variables, 연습문제 7 (p.290); 11.2절 Absorbing Markov Chains, 연습문제 30 (p.430)
    checked: original
    note: "출처 6.1절 연습문제 41(p.256–257)은 n 장의 카드 묶음이 무작위가 될 때까지 한 2-unshuffle 의 횟수 T 에 대해 E(T) = Σ_{s=0}^∞ P(T > s) 를 '연습문제 33 에서 증명한 공식(the formula ... that was proved in Exercise 33)'으로 쓰고, 연습문제 33 의 (b)(p.255)는 특정한 확률변수 X(합이 처음 n 을 넘는 번호)에 대해 E(X) = Σ_{j=0}^{n} P(X ≥ j + 1) 을 보이라고 한다. 연습문제 40 의 힌트(p.256)는 '1 + P(X > 1) + P(X > 2) + ⋯' 꼴을 '보일 수 있다(one can show)'고만 적는다. 출처 Example 6.2(p.226–227)는 처음 앞면이 나올 때까지 던진 횟수의 기댓값 Σ i/2^i 를 Σ_{i≥1} 1/2^i + Σ_{i≥2} 1/2^i + ⋯ 로 다시 묶어 2 를 얻는데, 이것이 (1)의 P(X ≥ k) 의 합으로 묶는 계산과 같은 방법이다. 기하분포의 꼬리 P(T > k) = q^k 는 출처 Example 5.1(p.186)에 있다. 연속확률변수판 E(X) = ∫_0^∞ (1 − F(x)) dx 는 6.3절 연습문제 13(p.280)이 부분적분으로 보이라고 한다. 이 항목의 증명(X(ω) 를 지시확률변수 χ_{{X ≥ k}}(ω) 의 합으로 쓰고 토넬리로 합의 차례를 바꾸는 것)과 (2)의 수렴 판정은 이 사이트가 썼다(일반형의 증명은 출처에 없다. 'P (X ≥', 'P (X >', 'P (T >' 로 책 전체를 찾은 33곳 가운데 기댓값을 꼬리 확률의 합으로 쓰는 곳은 위의 연습문제 33, 40, 41 과 11.2절 연습문제 30 이다). 출처 11.2절 연습문제 30(p.430)은 패턴 HTH 가 처음 나오는 시각 T 의 기댓값을 구하는 문제 안에서 'for any integer-valued random variable' E(T) = Σ_{n=0}^∞ P(T > n) 을 보이라고 한다. 이 항목의 (1), (2)는 값이 0 이상인 정수인 확률변수에 대해 진술한다. (3)의 유한판은 연습문제 33 의 (b)가 특정한 X(값이 n + 1 이하)에 대해 보이라고 하는 식과 같은 꼴이다. 예시 '두 주사위의 큰 눈'은 7.1절 Sums of Discrete Random Variables 의 연습문제 7(p.290)이 주사위 세 번의 최댓값 Y₃ 의 분포를 P(Y₃ ≤ j) = P(X₁ ≤ j)³ 으로 구하게 하는 것과 같은 발상(최댓값의 분포를 '이하'의 확률로)이다. 반례 '기댓값이 ∞ 인 정수값 확률변수'의 질량 1/((n + 1)(n + 2)) 는 discrete-probability-space-examples (3)의 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(수치 161/36·253/365 재계산, 초기하분포의 두 원소 확률 (5)(iii)을 6단원을 위해 진술에 더함). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것, 사건 $\{X \ge c\}$, $\{X > c\}$와 그 확률 $P(X \ge c)$, $P(X > c)$, 지시확률변수 $\chi_E$는 [[expectation|기댓값]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$과 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이고, $[0, \infty]$의 원소열의 합 $\sum_{n=1}^{\infty}$는 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이며, 급수의 수렴과 합은 [[sum-of-a-series]]와 [[series-indexed-from-zero]]의 것이다. 실수의 유한 합 $\sum_{k=1}^{M}$은 [[finite-sum-of-reals]]의 것이고, 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이고, $X$는 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$인 확률변수이다. 그러면 $X$는 $0$ 이상인 확률변수이다.

다음이 성립한다.

1. ($[0, \infty]$에서의 꼬리 합) $[0, \infty]$에서
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{k \in \mathbb{N}} P(X \ge k) \\
   &= \sum_{s \in \mathbb{Z}_{\ge 0}} P(X > s)
   \end{aligned}
   $$
   이다. 가운데 합은 $k$번째 항이 $P(X \ge k)$인 $[0, \infty]$의 원소열의 합 $\sum_{k=1}^{\infty} P(X \ge k)$와 같다. 세 수는 $\infty$일 수 있다.
2. (기댓값이 있을 때) $X$의 기댓값이 있는 것은 정확히 $n$번째 항이 $P(X \ge n)$인 수열의 급수가 수렴할 때이고, 또 정확히 $n$에서의 값이 $P(X > n)$인 $0$부터 번호가 붙은 수열의 급수가 수렴할 때이다. 이때
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{n=1}^{\infty} P(X \ge n) \\
   &= \sum_{n=0}^{\infty} P(X > n)
   \end{aligned}
   $$
   이다. 오른쪽의 두 합은 급수의 합이다.
3. (값이 유한 개일 때) $M$이 $0$ 이상인 정수이고 $X(\Omega) \subseteq \{0, \dots, M\}$이면, $M$보다 큰 모든 정수 $k$에서 $P(X \ge k) = 0$이다. 또 $X$의 기댓값이 있고
   $$
   \mathbb{E}(X) = \sum_{k=1}^{M} P(X \ge k)
   $$
   이다. $M = 0$이면 오른쪽은 빈 합 $0$이다.
:::

:::english
Expected values, nonnegative random variables, having an expected value, the events $\{X \ge c\}$, $\{X > c\}$ with their probabilities $P(X \ge c)$, $P(X > c)$, and indicator random variables $\chi_E$ are as in the entry on expected value. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ and sums of nonnegative terms over a set are as in the entry of that name; the sum $\sum_{n=1}^{\infty}$ of a sequence in $[0, \infty]$ is as in the entry on sums in the extended nonnegative reals; convergence and sums of series are as in the entries on sums of series and series indexed from zero. The finite sum $\sum_{k=1}^{M}$ of reals is as in the entry on finite sums of reals, and integer intervals $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $X$ a random variable with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$. Then $X$ is a nonnegative random variable.

The following hold.

1. (Tail sums in $[0, \infty]$) In $[0, \infty]$,
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{k \in \mathbb{N}} P(X \ge k) \\
   &= \sum_{s \in \mathbb{Z}_{\ge 0}} P(X > s).
   \end{aligned}
   $$
   The middle sum equals the sum $\sum_{k=1}^{\infty} P(X \ge k)$ of the sequence in $[0, \infty]$ whose $k$th term is $P(X \ge k)$. All three may be $\infty$.
2. (When the expected value exists) $X$ has an expected value exactly when the series of the sequence whose $n$th term is $P(X \ge n)$ converges, and also exactly when the series of the sequence indexed from zero whose value at $n$ is $P(X > n)$ converges. In that case
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{n=1}^{\infty} P(X \ge n) \\
   &= \sum_{n=0}^{\infty} P(X > n),
   \end{aligned}
   $$
   the two sums on the right being sums of series.
3. (Finitely many values) If $M$ is an integer $\ge 0$ and $X(\Omega) \subseteq \{0, \dots, M\}$, then $P(X \ge k) = 0$ for every integer $k > M$. Moreover $X$ has an expected value and
   $$
   \mathbb{E}(X) = \sum_{k=1}^{M} P(X \ge k).
   $$
   If $M = 0$, the right side is the empty sum $0$.
:::

## 직관

값이 $0, 1, 2, \dots$인 확률변수 $X$의 값 $X(\omega) = a$는 "$1 \le k \le a$인 $k$의 개수"이므로, $k = 1, 2, \dots$마다 "$X(\omega) \ge k$이면 $1$, 아니면 $0$"을 더한 것입니다. 이 합을 결과마다 확률 $m(\omega)$를 곱해 모두 더한 것이 기댓값이고, 더하는 차례를 바꾸어 $k$마다 먼저 결과에 대해 더하면 그것이 $P(X \ge k)$입니다. 그래서 기댓값은 "적어도 $1$일 확률 + 적어도 $2$일 확률 + ⋯"입니다.

막대 그래프로 보면, 값 $j$에 높이 $P(X = j)$인 막대를 세운 그림에서 $\sum_j j\,P(X = j)$는 막대를 세로로 잘라 더한 것이고, $\sum_k P(X \ge k)$는 같은 넓이를 가로로 잘라 더한 것입니다. 모든 항이 $0$ 이상이므로 차례를 바꿔도 합은 같고, 그래서 이 등식은 $[0, \infty]$에서 늘 성립합니다((1)). 기하분포처럼 $P(X \ge k)$가 간단한 꼴이면 이쪽으로 더하는 것이 더 쉽습니다.

값이 정수라는 것은 $X(\omega)$를 $k$의 개수로 쓰는 데 쓰였습니다. 값이 정수가 아니면 이 등식은 깨질 수 있습니다(아래 반례).

## 증명

:::idea
$X(\omega) = a$이면 $a = \sum_{k \in \mathbb{N}} \chi_{\{X \ge k\}}(\omega)$이다. 이것에 $m(\omega)$를 곱해 $\omega$에 대해 더한 뒤, $\Omega \times \mathbb{N}$ 위의 토넬리로 합의 차례를 바꾼다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼 쓴다. $P(E)$는 [[discrete-probability-space|이산 확률공간]]의 정의에 의해 합 $\sum_{\omega \in E} m(\omega)$이다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z7)을 쓴다.

**1단계: 값을 지시확률변수의 합으로 쓰기.** $\omega \in \Omega$를 고정하고 $a = X(\omega)$라 하자. $a$는 $0$ 이상인 정수이다. 자연수 $k$에 대하여 $\omega \in \{X \ge k\}$인 것은 정확히 $k \le a$일 때이므로, $\chi_{\{X \ge k\}}(\omega)$는 $k \in \{1, \dots, a\}$이면 $1$이고 $k \in \mathbb{N} - \{1, \dots, a\}$이면 $0$이다. $\{1, \dots, a\}$는 $\mathbb{N}$의 부분집합이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에서 $r = 1$, $s = a$로 두면 원소를 $a$개 갖는 유한집합이다. 합의 (3)의 등호의 경우와 합의 (11)에 의해
$$
\begin{aligned}
\sum_{k \in \mathbb{N}} \chi_{\{X \ge k\}}(\omega) &= \sum_{k \in \{1, \dots, a\}} 1 \\
&= a = X(\omega)
\end{aligned}
$$
이다.

**2단계: 합의 차례 바꾸기.** $(\omega, k) \in \Omega \times \mathbb{N}$에서 $w(\omega, k) = \chi_{\{X \ge k\}}(\omega)\,m(\omega)$로 두면 $w$의 값은 $0$ 이상인 실수이다. $\omega$마다 합의 (4)의 상수배($c = m(\omega)$)와 1단계에 의해
$$
\begin{aligned}
\sum_{k \in \mathbb{N}} w(\omega, k) &= m(\omega) \sum_{k \in \mathbb{N}} \chi_{\{X \ge k\}}(\omega) \\
&= X(\omega)\,m(\omega)
\end{aligned}
$$
이다. 여기서 [[extended-nonnegative-reals]]의 (2)의 (i)과 (4)의 (i)에 의해 실수의 곱은 $[0, \infty]$의 곱과 같고 순서를 바꿀 수 있다. 따라서 기댓값의 정의와 합의 (9)(토넬리, $B = \Omega$, $C = \mathbb{N}$)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &= \sum_{\omega \in \Omega} \sum_{k \in \mathbb{N}} w(\omega, k) \\
&= \sum_{k \in \mathbb{N}} \sum_{\omega \in \Omega} \chi_{\{X \ge k\}}(\omega)\,m(\omega)
\end{aligned}
$$
이다. 안쪽 합은 $0$ 이상인 확률변수 $\chi_{\{X \ge k\}}$의 기댓값(첫 정의)이고, 기댓값의 (4)와 (1)의 (i)에 의해 $P(X \ge k)$이다. 그래서 $\mathbb{E}(X) = \sum_{k \in \mathbb{N}} P(X \ge k)$이고, 합의 (10)의 (i)에 의해 이것은 $\sum_{k=1}^{\infty} P(X \ge k)$이다.

**3단계: $P(X > s)$로 쓰기.** $s \in \mathbb{Z}_{\ge 0}$이고 $a$가 $0$ 이상인 정수일 때, $a > s$이면 (Z1)에 의해 $a \ge s + 1$이고, 거꾸로 $a \ge s + 1$이면 $s < s + 1 \le a$이므로 $a > s$이다. 따라서 $\{X > s\} = \{X \ge s + 1\}$이다. $s$에 $s + 1$을 대응시키는 함수 $\varphi : \mathbb{Z}_{\ge 0} \to \mathbb{N}$은 전단사이다: $s \ge 0$이면 $s + 1 \ge 1$이고, 자연수 $k$에 대하여 $k - 1$은 (Z7)에 의해 $0$ 이상인 정수이며 $\varphi(k - 1) = k$이고, $s + 1 = s' + 1$이면 $s = s'$이다. 합의 (7)에 의해
$$
\begin{aligned}
&\sum_{s \in \mathbb{Z}_{\ge 0}} P(X > s) \\
&\quad= \sum_{s \in \mathbb{Z}_{\ge 0}} P\bigl(X \ge \varphi(s)\bigr) \\
&\quad= \sum_{k \in \mathbb{N}} P(X \ge k)
\end{aligned}
$$
이다. 이로써 (1)이 증명되었다.

**2의 증명.** 기댓값의 (1)의 (i)에 의해 $X$의 기댓값이 있는 것은 정확히 $\mathbb{E}(X) < \infty$일 때이고, 그때 두 정의의 $\mathbb{E}(X)$는 같은 실수이다. 모든 $P(X \ge n)$과 $P(X > n)$은 실수이므로, 합의 (10)의 (ii)에 의해 $\sum_{k \in \mathbb{N}} P(X \ge k) < \infty$인 것은 정확히 $n$번째 항이 $P(X \ge n)$인 수열의 급수가 수렴할 때이고 그때 두 수는 같다. 합의 (10)의 (iii)에 의해 $\sum_{s \in \mathbb{Z}_{\ge 0}} P(X > s) < \infty$인 것은 정확히 $n$에서의 값이 $P(X > n)$인 $0$부터 번호가 붙은 수열의 급수가 수렴할 때이고 그때 두 수는 같다. (1)과 합치면 (2)가 나온다.

**3의 증명.** $k > M$이면 모든 $\omega$에서 $X(\omega) \le M < k$이므로 $\{X \ge k\} = \emptyset$이고, 이산 확률공간의 (1)에 의해 $P(X \ge k) = 0$이다. $\{1, \dots, M\} \subseteq \mathbb{N}$이고 $\mathbb{N} - \{1, \dots, M\}$의 원소 $k$는 $k > M$이므로, 합의 (3)의 등호의 경우에 의해
$$
\begin{aligned}
&\sum_{k \in \mathbb{N}} P(X \ge k) \\
&\quad= \sum_{k \in \{1, \dots, M\}} P(X \ge k)
\end{aligned}
$$
이다. 오른쪽은 실수만 더하는 유한집합 위의 합이므로 정의에 의해 [[sum-over-a-finite-set]]의 합이고, 그 항목의 (2)의 (i)에서 $m = 1$, $n = M$으로 두면 $\sum_{k=1}^{M} P(X \ge k)$와 같은 실수이다. 따라서 (1)에 의해 $\mathbb{E}(X)$는 이 실수이고, 기댓값의 (1)의 (i)에 의해 $X$의 기댓값이 있다.
:::

## 예시와 반례

:::example[두 주사위의 큰 눈]
$\Omega = \{1, \dots, 6\} \times \{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(i, j)$를 $i$와 $j$ 가운데 크거나 같은 쪽이라 합시다. $1 \le k \le 6$이면 $X(i, j) \le k - 1$인 것은 $i \le k - 1$이고 $j \le k - 1$일 때이므로 그런 결과는 $(k - 1)^2$개이고,
$$
P(X \ge k) = 1 - \frac{(k - 1)^2}{36}
$$
입니다. $X(\Omega) \subseteq \{0, \dots, 6\}$이므로 (3)에 의해
$$
\begin{aligned}
&\mathbb{E}(X) \\
&\quad= 6 - \frac{0 + 1 + 4 + 9 + 16 + 25}{36} \\
&\quad= 6 - \frac{55}{36} = \frac{161}{36}
\end{aligned}
$$
입니다. 분포로 더해도 $P(X = j) = (2j - 1)/36$이어서 $\sum_{j=1}^{6} j(2j - 1)/36 = 161/36$입니다.
:::

:::example[기댓값이 ∞ 인 정수값 확률변수]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (3)의 이산 확률공간 $(\mathbb{Z}_{\ge 0}, m)$, $m(n) = 1/((n + 1)(n + 2))$에서 $X(n) = n$이라 합시다. 그 항목의 (3)에 의해 자연수 $k$에서 $P(X \ge k) = 1/(k + 1)$입니다. $k$번째 항이 $1/(k + 1)$인 수열의 급수의 부분합은 조화급수의 부분합에서 $1$을 뺀 것이므로, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 위로 유계가 아니어서 이 급수는 발산합니다. 따라서 (2)에 의해 $X$의 기댓값이 없고, (1)에 의해 $\mathbb{E}(X) = \infty$입니다. 모든 $m(n)$이 양수이고 합이 $1$이어도 기댓값은 $\infty$일 수 있습니다.
:::

:::counterexample[값이 정수가 아니어서 꼬리 합이 기댓값과 다른 예]
아무 이산 확률공간에서 모든 값이 $1/2$인 확률변수 $X$를 생각합시다. [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}(X) = 1/2$이지만, 모든 자연수 $k$에서 $1/2 < k$이므로 $\{X \ge k\} = \emptyset$이고 $\sum_{k \in \mathbb{N}} P(X \ge k) = 0$입니다. 값이 $0$ 이상이어도 정수가 아니면 (1)의 가정이 빠지고, 이 예에서는 등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$이면 $P(X \ge 1) + P(X \ge 2) + P(X \ge 3)$은 얼마인가?]
$2$입니다. 세 확률은 $1$, $2/3$, $1/3$이고 그 합 $2$는 $\mathbb{E}(X) = (1 + 2 + 3)/3$과 같습니다. $X(\Omega) \subseteq \{0, \dots, 3\}$이므로 (3)이 이것을 보장합니다.
:::

:::check[$X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 모든 자연수 $k$에서 $P(X \ge k) = 2^{-k}$이면 $\mathbb{E}(X)$는 얼마인가?]
$1$입니다. (2)에 의해 $\mathbb{E}(X)$는 $k$번째 항이 $2^{-k}$인 수열의 급수의 합이고, 그 합은 첫째 항이 $1/2$이고 공비가 $1/2$인 등비급수의 합 $(1/2)/(1 - 1/2) = 1$입니다([[geometric-series|등비급수]]의 (2)).
:::
