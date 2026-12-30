---
title: 정규화한 세대의 크기의 극한
title_en: Limit of the Normalized Generation Size
aliases: [분기과정의 마팅게일, 분기과정의 마팅게일 극한, 평균으로 나눈 세대의 크기, 살아남은 집안의 지수적 증가, normalized branching process, martingale limit of a branching process, exponential growth of a supercritical branching process]
kind: theorem
field: probability
msc: ["60J80", "60G42"]
level: undergrad
summary: "분기과정의 세대의 크기를 그 평균으로 나눈 것은 마팅게일이고 거의 확실히 수렴한다. 자손 수의 평균이 1 보다 크고 분산이 유한하면 극한의 평균은 처음 인원과 같고, 극한이 영인 것은 거의 확실히 집안이 멸종할 때뿐이다."
requires: [galton-watson-process, generating-function-of-a-generation, mean-and-variance-of-a-generation, extinction-probability, extinction-criterion, markov-chain-on-countable-states, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, martingale-on-a-path-space, martingale-convergence-theorem, square-bounded-martingales, exponential-function, laws-of-exponential-function, geometric-sequence-limit, sequences-and-continuity, limit-of-sum-and-product, limits-preserve-inequalities, derivative, geometric-distribution, expectations-of-standard-distributions, variances-of-standard-distributions, generating-functions-of-standard-distributions, natural-logarithm]
proof: full
sources:
  - ref: abraham-delmas-galton-watson-trees
    loc: "2.3.1절, Corollary 2.12 (p.11), 2.3.2절, Lemma 2.13 (p.11–12), Remark 2.14, Theorem 2.15, Remark 2.16 (p.12)"
    checked: original
    note: "Corollary 2.12 는 세대의 크기를 평균으로 나눈 것이 마팅게일이라는 것이고, Lemma 2.13 은 (1)의 수렴과 극한의 평균이 1 이하라는 것, 극한이 0 일 확률이 q 이거나 1 이라는 (4)의 내용이다. 출처는 첫 세대의 자손마다의 극한을 써서 극한 자신의 등식을 세우고 거기서 고정점을 얻는다. 이 항목은 유한한 세대의 생성함수의 등식을 극한으로 옮긴 (3)에서 고정점을 얻는다. 이 소절은 p(1) < 1 을 가정하고, 이 항목은 자손이 꼭 한 명인 경우도 (2)의 (iii)과 (4)에 넣었다. 출처의 Theorem 2.15 는 자손 수의 분산이 아니라 그보다 약한 조건으로 극한이 0 일 확률이 q 인 경우를 모두 가려낸다. 이 항목의 (5)는 분산이 유한한 경우만 다루고 제곱의 평균이 유계인 마팅게일의 수렴으로 증명한다. Remark 2.14 의 인쇄본에는 임계이고 p(1) < 1 이거나 평균이 1 보다 작은 경우에 q = 0 이라고 적혀 있지만, 이 경우의 멸종 확률은 1 이다(같은 문헌의 Corollary 2.5, p.7)."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.7절, Example 6.7.2 (p.93–94)"
    checked: original
    note: "세대의 크기를 평균의 거듭제곱으로 나눈 것이 마팅게일이라는 것을 조건부 기댓값으로 셈한다. (1)의 앞부분이 이것이고, 이 항목은 가산 상태의 연쇄의 함수에 대한 판정을 쓴다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, Example 10.11 (p.384–385), 극한에 대한 설명 (p.386–387), Example 10.13 (p.387–388), Exercise 1 (e) (p.392)"
    checked: original
    note: "출처는 평균으로 나눈 크기가 극한을 갖고 그 극한이 상수가 아니라 확률변수라는 것을 증명 없이 말하고, 모의실험으로 보인다. Example 10.11 은 자손 분포가 k ≥ 1 에서 기하급수 꼴일 때 세대의 크기의 분포를 구한다. '자손 수가 기하분포를 따를 때'의 자손 분포는 출처의 b = 2/9, c = 2/3 인 경우이고, 이 분포의 멸종 확률을 구하는 것이 Exercise 1 의 (e)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$, 갈톤–왓슨 분기과정 $(Z_n)$과 그 확률 $P_i$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 생성함수 $f$, $f_n$은 [[generating-function-of-a-generation|세대의 크기의 생성함수]], 자손 수의 평균 $m_\rho$와 분산 $\sigma_\rho^2$은 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]], 멸종과 멸종 확률 $q$는 [[extinction-probability|멸종 확률]]의 것이다. 거의 확실히와 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]], 마팅게일은 [[martingale-on-a-path-space|무한 시각의 마팅게일]], 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

$0 < m_\rho < \infty$라 하고 $m = m_\rho$로 쓴다. $0$ 이상인 정수 $n$에 대하여
$$
M_n = \frac{Z_n}{m^n}
$$
으로 두고 **정규화한 세대의 크기**(normalized generation size)라 한다. [[martingale-convergence-theorem|마팅게일 수렴 정리]]에서와 같이, 실수열 $(M_n(x))$가 실수로 수렴하는 경로 $x$에서는 그 극한, 나머지 $x$에서는 $0$을 값으로 하는 함수를 $M_\infty$로 쓴다.

다음이 성립한다. $i$, $n$은 $0$ 이상인 정수이고 $\lambda$는 $0$ 이상인 실수이다.

1. (수렴) $(M_n)$은 $P_i$에 대한 마팅게일이고, $P_i$에 대하여 거의 확실히 $M_n \to M_\infty$이다. $M_\infty \ge 0$이고, $M_\infty$는 적분가능하며 $\mathbb{E}_i(M_\infty) \le i$이다.
2. (극한이 바로 정해지는 경우) 다음은 모두 $P_i$에 대하여 거의 확실히 성립한다.
   - (i) 멸종하면 $M_\infty = 0$이다.
   - (ii) $m \le 1$이고 $\rho(1) < 1$이면 $M_\infty = 0$이다.
   - (iii) $\rho(1) = 1$이면 $M_\infty = i$이다.
3. (지수의 평균) $\varphi(\lambda) = \mathbb{E}_1\bigl(\exp(-\lambda M_\infty)\bigr)$로 두면
   $$
   \begin{aligned}
   &\mathbb{E}_i\bigl(\exp(-\lambda M_\infty)\bigr) = \varphi(\lambda)^i, \\
   &\varphi(\lambda) = \lim_{n \to \infty} f_n\Bigl(\exp\Bigl(-\frac{\lambda}{m^n}\Bigr)\Bigr), \\
   &\varphi(m\lambda) = f(\varphi(\lambda))
   \end{aligned}
   $$
   이다.
4. (극한이 $0$일 확률) 모든 $i$에서 $\{M_\infty = 0\}$의 확률이 $P_i$에 대하여 정해진다. $r = P_1(M_\infty = 0)$으로 두면 $P_i(M_\infty = 0) = r^i$이고 $f(r) = r$이며, $r$은 $q$이거나 $1$이다. $r < 1$이면 모든 $i$에서, $P_i$에 대하여 거의 확실히, $M_\infty = 0$인 것은 정확히 멸종할 때이다.
5. (평균이 $1$보다 크고 분산이 유한할 때) $m > 1$이고 $\sum_{k \ge 0} k^2 \rho(k) < \infty$라 하자.
   - (i) $\mathbb{E}_i(M_\infty) = i$이고
     $$
     \begin{aligned}
     &\mathbb{E}_i(M_\infty^2) = i^2 + \frac{i\,\sigma_\rho^2}{m(m - 1)}, \\
     &\mathbb{E}_i\bigl((M_\infty - M_n)^2\bigr) \\
     &\quad = \frac{i\,\sigma_\rho^2}{m^{n+1}(m - 1)}
     \end{aligned}
     $$
     이다.
   - (ii) $P_i(M_\infty = 0) = q^i$이다. $P_i$에 대하여 거의 확실히, 멸종하지 않으면 $\dfrac{Z_n}{m^n}$은 양수로 수렴한다.
:::

:::english
The offspring distribution $\rho$ and the Galton–Watson branching process $(Z_n)$ with its probabilities $P_i$ are as in the entry on the Galton–Watson branching process; the generating functions $f$, $f_n$ are as in the entry on the generating function of a generation size, the mean $m_\rho$ and the variance $\sigma_\rho^2$ of the number of offspring as in the entry on the mean and variance of a generation size, and extinction and the extinction probability $q$ as in the entry on the extinction probability. "Almost surely" and events whose probability is determined are as in the entry on events with determined probability, martingales are as in the entry on martingales in infinite time, and $\exp$ is the exponential function.

Let $0 < m_\rho < \infty$ and write $m = m_\rho$. For an integer $n \ge 0$ put
$$
M_n = \frac{Z_n}{m^n},
$$
the **normalized generation size**. As in the martingale convergence theorem, $M_\infty$ denotes the function whose value at a path $x$ is the limit of the real sequence $(M_n(x))$ if this sequence converges to a real number, and $0$ at all other $x$.

The following hold. Here $i$, $n$ are integers $\ge 0$ and $\lambda$ is a real number $\ge 0$.

1. (Convergence) $(M_n)$ is a martingale with respect to $P_i$, and $M_n \to M_\infty$ almost surely with respect to $P_i$. We have $M_\infty \ge 0$, and $M_\infty$ is integrable with $\mathbb{E}_i(M_\infty) \le i$.
2. (Cases in which the limit is determined at once) All of the following hold almost surely with respect to $P_i$.
   - (i) If the process becomes extinct, then $M_\infty = 0$.
   - (ii) If $m \le 1$ and $\rho(1) < 1$, then $M_\infty = 0$.
   - (iii) If $\rho(1) = 1$, then $M_\infty = i$.
3. (Exponential means) With $\varphi(\lambda) = \mathbb{E}_1\bigl(\exp(-\lambda M_\infty)\bigr)$,
   $$
   \begin{aligned}
   &\mathbb{E}_i\bigl(\exp(-\lambda M_\infty)\bigr) = \varphi(\lambda)^i, \\
   &\varphi(\lambda) = \lim_{n \to \infty} f_n\Bigl(\exp\Bigl(-\frac{\lambda}{m^n}\Bigr)\Bigr), \\
   &\varphi(m\lambda) = f(\varphi(\lambda)).
   \end{aligned}
   $$
4. (Probability that the limit is $0$) For every $i$ the probability of $\{M_\infty = 0\}$ with respect to $P_i$ is determined. With $r = P_1(M_\infty = 0)$ we have $P_i(M_\infty = 0) = r^i$ and $f(r) = r$, and $r$ is either $q$ or $1$. If $r < 1$, then for every $i$, almost surely with respect to $P_i$, $M_\infty = 0$ if and only if the process becomes extinct.
5. (Mean greater than $1$ and finite variance) Let $m > 1$ and $\sum_{k \ge 0} k^2 \rho(k) < \infty$.
   - (i) We have $\mathbb{E}_i(M_\infty) = i$ and
     $$
     \begin{aligned}
     &\mathbb{E}_i(M_\infty^2) = i^2 + \frac{i\,\sigma_\rho^2}{m(m - 1)}, \\
     &\mathbb{E}_i\bigl((M_\infty - M_n)^2\bigr) \\
     &\quad = \frac{i\,\sigma_\rho^2}{m^{n+1}(m - 1)}.
     \end{aligned}
     $$
   - (ii) We have $P_i(M_\infty = 0) = q^i$. Almost surely with respect to $P_i$, if the process does not become extinct, then $\dfrac{Z_n}{m^n}$ converges to a positive number.
:::

## 직관

한 사람이 평균 $\tfrac43$명의 자손을 남기는 집안을 생각합시다. $n$세대의 크기의 평균은 $(\tfrac43)^n$입니다. 그러나 이 평균은 끊긴 집안과 번성한 집안을 섞은 것이어서, 한 집안이 실제로 어떻게 자라는지는 말해 주지 않습니다. (5)는 자손 수의 분산이 유한할 때 그 답을 줍니다. 집안은 끊기거나, 아니면 $(\tfrac43)^n$에 양수 $M_\infty$를 곱한 만큼 자랍니다. 자라는 속도는 살아남은 모든 집안에서 같고, 집안마다 다른 것은 앞에 곱하는 수뿐입니다.

그 수는 초기의 우연이 정합니다. 처음 몇 세대에 운이 좋아 사람이 많아지면 그 뒤의 모든 세대가 그만큼 큽니다. 사람이 많아진 뒤에는 한 사람 한 사람의 우연이 서로 지워지므로 비율이 거의 바뀌지 않습니다. (5)의 (i)에서 $M_\infty$와 $M_n$의 차이의 제곱의 평균이 $m^{-n}$의 상수배로 줄어드는 것이 이 말입니다. 은행 이자에 비유하면, 이율은 모두에게 같고 원금은 처음 몇 해의 운으로 정해지는 셈입니다. 여기서 이율은 $m$에, 원금은 $M_\infty$에 해당합니다.

[[polya-urn|폴리아 항아리]]에서 비율의 극한이 항아리마다 달랐던 것과 같은 모습입니다. 다만 항아리의 비율은 유계여서 극한의 평균이 저절로 지켜졌지만, 여기서는 그렇지 않습니다. $M_n$의 평균은 언제나 처음 인원과 같은데도 (2)의 (ii)에서는 극한이 $0$입니다. 평균이 극한까지 지켜지는지가 이 정리의 핵심이고, 제곱의 평균이 유계라는 것이 그것을 보장합니다.

(4)는 극한이 $0$이 되는 길이 두 가지뿐이라고 말합니다. 집안이 끊기는 경우에만 $0$이거나, 언제나 $0$입니다. 살아남은 집안 가운데 일부만 $m^n$보다 느리게 자라는 일은 일어나지 않습니다. $r$이 $f$의 고정점이고, $f$의 고정점은 자손이 꼭 한 명씩인 경우를 빼면 $q$와 $1$뿐이기 때문입니다.

## 증명

:::idea
$M_n$은 $0$ 이상인 마팅게일이므로 수렴한다. 극한이 $0$일 확률은 $\exp(-kM_\infty)$의 평균의 $k \to \infty$일 때의 극한이다. 이 평균은 생성함수로 셈할 수 있고, $f_{n+1} = f \circ f_n$에서 $\varphi(m\lambda) = f(\varphi(\lambda))$가 나온다. $\lambda$를 키우면 극한이 $0$일 확률이 $f$의 고정점이 된다.
:::

:::hint
$\exp(-\lambda M_n) = s^{Z_n}$인 $s$는 무엇인가? 이것의 평균은 $f_n(s)$이다.
:::

:::hint
$\exp(-kM_\infty)$는 $k$가 커질 때 $\{M_\infty = 0\}$의 지시함수로 줄어든다. $M_\infty$는 유한 시각의 함수가 아니므로 이 열의 급수 표현의 족은 $\exp(-kM_n)$들에서 얻는다.
:::

:::hint
(5)에서는 $\mathbb{E}_1(M_\infty) = 1$이므로 $M_\infty$가 거의 확실히 $0$일 수는 없다.
:::

:::proof
[[generating-function-of-a-generation|세대의 크기의 생성함수]], [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]], [[events-with-determined-probability|확률이 정해지는 사건]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 번호를 차례로 "생성함수의 (n)", "평균의 (n)", "사건의 (n)", "극한의 (n)"으로 인용한다. $M_n$은 $Z_n$의 함수이므로 유한 시각의 함수이다.

**(1)** $h_n(j) = \tfrac{j}{m^n}$로 두면 $M_n = h_n(Z_n)$이다. 평균의 (2)에 의해 $\mathbb{E}_i(Z_n) = i\,m^n < \infty$이므로 $M_n$은 적분가능하고, 평균의 (1)에 의해 모든 상태 $k$에서
$$
\begin{aligned}
\sum_{j \ge 0} p(k, j)\,h_{n+1}(j) &= \frac{k\,m}{m^{n+1}} \\
&= h_n(k)
\end{aligned}
$$
이다. $p$는 이 분기과정의 전이함수이다. [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (6)에 의해 $(M_n)$은 $P_i$에 대한 마팅게일이다. $M_n \ge 0$이므로 [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (2)에 의해 거의 확실히 $M_n \to M_\infty$이고, $M_\infty$는 적분가능하며 $\mathbb{E}_i(M_\infty) \le \mathbb{E}_i(M_0) = i$이다. $M_\infty$의 값은 $0$ 이상인 수들의 극한이거나 $0$이므로 $0$ 이상이다([[limits-preserve-inequalities|극한과 부등식]]).

**(2)** (i) [[galton-watson-process|갈톤–왓슨 분기과정]]의 (5)에 의해 거의 확실히, 멸종하면 어떤 $n$부터 $Z_n = 0$이고 따라서 $M_n = 0$이므로 $M_\infty = 0$이다.

(ii) [[extinction-criterion|멸종의 판정]]의 (1)에 의해 거의 확실히 멸종하므로 (i)을 쓴다.

(iii) 이때 $m = 1$이므로 $M_n = Z_n$이고, 갈톤–왓슨 분기과정의 (6)의 (i)에 의해 거의 확실히 모든 $n$에서 $Z_n = Z_0$이다. $P_i(Z_0 = i) = 1$이다([[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (1)).

**(3)** $s_n = \exp(-\lambda/m^n)$으로 두면 $0 < s_n \le 1$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)에 의해 $\exp(-\lambda M_n) = s_n^{Z_n}$이다. 생성함수의 (1)에 의해
$$
\mathbb{E}_i\bigl(\exp(-\lambda M_n)\bigr) = f_n(s_n)^i
$$
이다. $\exp$는 연속이므로 거의 확실히 $\exp(-\lambda M_n) \to \exp(-\lambda M_\infty)$이고([[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)), $0 < \exp(-\lambda M_n) \le 1$이다. 극한의 (5)의 (ii)에 의해 $\exp(-\lambda M_\infty)$는 적분가능하고
$$
\begin{aligned}
&\mathbb{E}_i\bigl(\exp(-\lambda M_\infty)\bigr) \\
&\quad = \lim_{n \to \infty} f_n(s_n)^i
\end{aligned}
$$
이다. $i = 1$이면 이것은 $\varphi(\lambda) = \lim_{n \to \infty} f_n(s_n)$이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (6)에 의해 일반 $i$에서 극한은 $\varphi(\lambda)^i$이다.

셋째 등식은 다음과 같다. $\tfrac{m\lambda}{m^{n+1}} = \tfrac{\lambda}{m^n}$이므로 방금 보인 것을 $m\lambda$에 쓰면 $\varphi(m\lambda) = \lim_{n \to \infty} f_{n+1}(s_n)$이다. 생성함수의 (2)에 의해 $f_{n+1}(s_n) = f(f_n(s_n))$이고, $f$는 $[0, 1]$에서 연속이므로(생성함수의 (3)) 이것은 $f(\varphi(\lambda))$로 수렴한다. $\varphi(\lambda)$는 $[0, 1]$에 드는 수들의 극한이므로 $[0, 1]$에 든다.

**(4)** $i$를 고정하고 $0$ 이상인 정수 $k$에 대하여 $Y_k = \exp(-kM_\infty)$로 두자. $Y_k$는 유한 시각의 함수라고 할 수 없으므로 $(Y_k)_{k \ge 0}$의 급수 표현의 족을 먼저 얻는다. $Y_{k,n} = \exp(-kM_n)$은 유한 시각의 함수이고 $0 < Y_{k,n} \le 1$이므로, $(k, n)$에 대한 $Y_{k,n}$들의 표준 급수 표현이 급수 표현의 족이다([[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (2), (5)의 (i)). $M_n(x) \to M_\infty(x)$인 $x$에서는 모든 $k$에 대하여 $Y_{k,n}(x) \to Y_k(x)$이므로, 거의 확실히 모든 $k$에서 그렇다. 따라서 극한의 (7)을 $C = 1$인 극한의 (5)의 가정으로 쓰면, $(Y_k)_{k \ge 0}$의 급수 표현의 족이 $Y_{k,n}$들의 족만으로 정해진다.

$M_\infty \ge 0$이므로 $Y_{k+1} \le Y_k$이고 $\mathbb{E}_i(Y_k) \ge 0$이다. $M_\infty(x) = 0$이면 모든 $k$에서 $Y_k(x) = 1$이고, $M_\infty(x) > 0$이면 지수함수의 덧셈 법칙의 (3)에 의해 $Y_k(x) = \exp(-M_\infty(x))^k$이고 $0 < \exp(-M_\infty(x)) < 1$이므로 $Y_k(x) \to 0$이다([[geometric-sequence-limit|등비수열의 극한]]의 (1)). 곧 모든 $x$에서 $Y_k(x)$는 $\{M_\infty = 0\}$의 지시함수의 값으로 수렴한다. 줄어드는 열에 대한 극한의 (3)에 의해 이 지시함수는 적분가능하고, (3)에 의해
$$
\begin{aligned}
P_i(M_\infty = 0) &= \lim_{k \to \infty} \mathbb{E}_i(Y_k) \\
&= \lim_{k \to \infty} \varphi(k)^i
\end{aligned}
$$
이다. $i = 1$이면 $r = \lim_{k \to \infty} \varphi(k)$이고, 극한의 사칙연산의 (6)에 의해 $P_i(M_\infty = 0) = r^i$이다.

$f(r) = r$임을 보인다. $\lambda \le \lambda'$이면 $\exp(-\lambda' M_\infty) \le \exp(-\lambda M_\infty)$이므로 $\varphi(\lambda') \le \varphi(\lambda)$이다. 또 모든 $\lambda$에서 $\lambda \le k$인 자연수 $k$를 잡으면 $r \le \varphi(k) \le \varphi(\lambda)$이다. $\varepsilon$이 양의 실수이면 $\varphi(K) \le r + \varepsilon$인 자연수 $K$가 있고, $mk \ge K$인 모든 자연수 $k$에서 $r \le \varphi(mk) \le \varphi(K) \le r + \varepsilon$이다. $m > 0$이므로 이것은 $\varphi(mk) \to r$라는 뜻이다. (3)에 의해 $\varphi(mk) = f(\varphi(k))$이고 $f$는 연속이므로 $k$를 키우면 $r = f(r)$이다.

$r \in \{q, 1\}$은 세 경우로 나누어 본다. $m > 1$이면 멸종의 판정의 (2)에 의해 $f$의 고정점은 $q$와 $1$뿐이다. $m \le 1$이고 $\rho(1) < 1$이면 (2)의 (ii)에 의해 $r = 1$이다. $\rho(1) = 1$이면 (2)의 (iii)에 의해 $P_1$에 대하여 거의 확실히 $M_\infty = 1$이므로 $r = 0$이고, 멸종의 판정의 (3)에 의해 $q = 0$이다.

끝으로 $r < 1$이라 하자. 그러면 $r = q$이므로 $P_i(M_\infty = 0) = q^i$이고, [[extinction-probability|멸종 확률]]의 (3)에 의해 이것은 $P_i(\text{멸종})$과 같다. $E = \{M_\infty = 0\}$, $E' = \{\text{멸종}\}$으로 두면 (2)의 (i)에 의해 $E' - E$는 영집합이다. 사건의 (2)의 (i), (iii)에 의해 $P_i(E \cap E') = P_i(E') - P_i(E' - E) = P_i(E')$이고
$$
\begin{aligned}
P_i(E - E') &= P_i(E) - P_i(E \cap E') \\
&= P_i(E) - P_i(E') = 0
\end{aligned}
$$
이다. 따라서 $E - E'$도 영집합이고, 거의 확실히 $E$와 $E'$은 함께 일어나거나 함께 일어나지 않는다.

**(5)** (i) $\ell_n = \mathbb{E}_i(M_n^2)$으로 두자. 평균의 (3)에 의해 $\mathbb{E}_i(Z_n^2) < \infty$이고 $\mathbb{E}_i(Z_n^2) = V_{i,n} + i^2m^{2n}$이다. 그 항목의 $V_{i,n}$의 식을 $m^{2n}$으로 나누면 $n \ge 1$에서
$$
\begin{aligned}
\ell_n &= i^2 + \frac{i\,\sigma_\rho^2\,m^{n-1}(m^n - 1)}{m^{2n}(m - 1)} \\
&= i^2 + \frac{i\,\sigma_\rho^2}{m(m - 1)}\Bigl(1 - \frac{1}{m^n}\Bigr)
\end{aligned}
$$
이고, $n = 0$에서도 $\ell_0 = i^2$이므로 맞다. $m > 1$이므로 $(\tfrac1m)^n \to 0$이고(등비수열의 극한의 (1)), $\ell_n$은 $\ell = i^2 + \tfrac{i\,\sigma_\rho^2}{m(m - 1)}$ 이하이면서 $\ell$로 수렴한다. [[square-bounded-martingales|제곱의 평균이 유계인 마팅게일]]의 (1)의 (ii)와 (iii)에 의해 $\mathbb{E}_i(M_\infty^2) = \ell$, $\mathbb{E}_i(M_\infty) = \mathbb{E}_i(M_0) = i$이고
$$
\begin{aligned}
&\mathbb{E}_i\bigl((M_\infty - M_n)^2\bigr) = \ell - \ell_n \\
&\quad = \frac{i\,\sigma_\rho^2}{m^{n+1}(m - 1)}
\end{aligned}
$$
이다.

(ii) $r = 1$이면 $P_1$에 대하여 거의 확실히 $M_\infty = 0$이므로 $\mathbb{E}_1(M_\infty) = 0$이 되어 (i)과 맞지 않는다. 따라서 $r < 1$이고, (4)에 의해 $r = q$이므로 $P_i(M_\infty = 0) = q^i$이다. 또 (4)에 의해 거의 확실히, 멸종하지 않으면 $M_\infty \ne 0$이다. $M_\infty \ge 0$이고 거의 확실히 $M_n \to M_\infty$이므로 이때 $M_n$은 양수로 수렴한다.
:::

## 예시와 반례

:::example[끊기거나 둘로 갈라지는 집안]
$\rho(0) = \tfrac13$, $\rho(2) = \tfrac23$이라 하자. $m = \tfrac43$이고 $\sigma_\rho^2 = \tfrac83 - \tfrac{16}9 = \tfrac89$이다. $f(s) = \tfrac13 + \tfrac23s^2 = s$의 해는 $\tfrac12$과 $1$이므로 $q = \tfrac12$이다. 한 명에서 시작하면 $m(m - 1) = \tfrac49$이므로 (5)에 의해
$$
\begin{aligned}
&\mathbb{E}_1(M_\infty) = 1, \qquad \mathbb{E}_1(M_\infty^2) = 3, \\
&\mathbb{E}_1\bigl((M_\infty - M_n)^2\bigr) = 2\,\bigl(\tfrac34\bigr)^n
\end{aligned}
$$
이고 $P_1(M_\infty = 0) = \tfrac12$이다. 절반의 집안은 끊기고, 나머지 절반에서 $M_\infty$는 양수이다. 평균 $1$을 모두 살아남은 쪽이 채우므로 살아남은 집안에서 $M_\infty$의 평균은 $2$이다. $n = 20$이면 차이의 제곱의 평균은 $0.0064$보다 작다. 스무 세대쯤 지나면 그 집안의 $M_\infty$는 거의 드러난다.
:::

:::example[자손 수가 기하분포를 따를 때]
$\rho(k) = \tfrac13(\tfrac23)^k$($k \ge 0$)이라 하자. 성공 확률이 $\tfrac13$이고 $0$부터 센 [[geometric-distribution|기하분포]]이다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (2)에 의해 $m = 2$, $\sigma_\rho^2 = 6$이고, [[generating-functions-of-standard-distributions|여러 분포의 생성함수]]의 (2)에 의해 $f(s) = \tfrac{1}{3 - 2s}$이다. $f(s) = s$의 해는 $\tfrac12$과 $1$이므로 $q = \tfrac12$이다. $a = 2^n$으로 쓰면
$$
f_n(s) = \frac{(a - 1) - (a - 2)s}{(2a - 1) - (2a - 2)s}
$$
이다. $n = 0$이면 $s$이고, 오른쪽을 $f$에 넣으면 $a$를 $2a$로 바꾼 식이 되므로 귀납법으로 확인된다. $s = \exp(-\tfrac{\lambda}{a})$를 넣고 $b = a(1 - s)$로 두면 $f_n(s) = \tfrac{b - 1 + 2s}{2b - 1 + 2s}$이고, $n \to \infty$일 때 $s \to 1$이며 $\exp$의 $0$에서의 [[derivative|미분계수]]가 $1$이므로 $b \to \lambda$이다. 따라서 (3)에 의해
$$
\varphi(\lambda) = \frac{1 + \lambda}{1 + 2\lambda}
$$
이다. 실제로 $f(\varphi(\lambda)) = \tfrac{1 + 2\lambda}{1 + 4\lambda} = \varphi(2\lambda)$이고, $\lambda$가 커질 때 $\varphi(\lambda) \to \tfrac12 = q$이다.
:::

:::counterexample[평균은 그대로인데 극한은 영인 집안]
$\rho(0) = \rho(2) = \tfrac12$이면 $m = 1$이고 $M_n = Z_n$이다. 모든 $n$에서 $\mathbb{E}_1(M_n) = 1$이지만 (2)의 (ii)에 의해 거의 확실히 $M_\infty = 0$이므로 $\mathbb{E}_1(M_\infty) = 0$이다. (5)에서 $m > 1$이라는 가정을 빼면 $\mathbb{E}_i(M_\infty) = i$가 성립하지 않을 수 있다. 이 예에서는 $\sigma_\rho^2 = 1$이므로 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 (3)에 의해 $\mathbb{E}_1(M_n^2) = 1 + n$이고, 이것은 유계가 아니다.
:::

:::remark[분산이 무한할 때]
$1 < m < \infty$이지만 $\sum_{k \ge 0} k^2\rho(k) = \infty$일 때에도 (1)–(4)는 성립한다. 이때 $r$이 $q$인지 $1$인지는 자손 분포에 따라 다르다. Abraham 과 Delmas 의 강의록(출처 항목 `abraham-delmas-galton-watson-trees`)의 Theorem 2.15 에 따르면 $r = q$인 것은 정확히 $\sum_{k \ge 1} k\ln(k)\,\rho(k) < \infty$일 때이다. $\ln$은 [[natural-logarithm|자연로그]]이다. 이 사이트는 이것을 증명하지 않고 쓰지도 않는다.
:::

## 확인 질문

:::check[모두가 꼭 두 명씩 남기면 (3)의 세 등식은 무엇이 되는가?]
$\rho(2) = 1$이면 $m = 2$이고 한 명에서 시작할 때 거의 확실히 $Z_n = 2^n$이므로 $M_n = 1$, $M_\infty = 1$이다. 따라서 $\varphi(\lambda) = \exp(-\lambda)$이고, $i$명에서 시작하면 $\exp(-i\lambda) = \varphi(\lambda)^i$이다. $f(s) = s^2$이고 $f_n(s) = s^{2^n}$이므로 둘째 등식은 $\exp(-\lambda/2^n)$의 $2^n$제곱이 $\exp(-\lambda)$라는 것이고, 셋째 등식은 $\exp(-2\lambda) = \exp(-\lambda)^2$이다. $\sigma_\rho^2 = 0$이므로 (5)의 (i)에서 $M_\infty$와 $M_n$의 차이도 $0$이다.
:::

:::check['끊기거나 둘로 갈라지는 집안'을 세 명에서 시작하면 극한이 영일 확률과 극한의 평균은?]
(5)에 의해 $P_3(M_\infty = 0) = (\tfrac12)^3 = \tfrac18$이고 $\mathbb{E}_3(M_\infty) = 3$이다. 한 명에서 시작할 때보다 끊길 위험이 훨씬 작다. $\mathbb{E}_3(M_\infty^2) = 9 + 3 \cdot 2 = 15$이므로 $M_\infty$의 분산은 $6$이고, 한 명에서 시작할 때의 분산 $2$의 세 배이다.
:::
