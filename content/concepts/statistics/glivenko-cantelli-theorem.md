---
title: 글리벤코–칸텔리 정리
title_en: The Glivenko–Cantelli Theorem
aliases: [글리벤코 칸텔리 정리, 경험분포함수의 고른 수렴, Glivenko–Cantelli theorem, fundamental theorem of statistics]
kind: theorem
field: statistics
msc: ["62G30", "60F05"]
level: undergrad
summary: "서로 독립이고 누적분포함수가 F 인 확률변수 n 개의 경험분포함수와 F 의 차의 상한을 Dₙ 이라 하자. 모든 자연수 m 과 양의 실수 d 에서 P(Dₙ ≥ d + 1/m) ≤ (m − 1)/(2nd²) 이고, 따라서 P(Dₙ ≥ ε) ≤ 4/(nε³) 이다. 오른쪽이 F 에 따라 달라지지 않으므로 Dₙ 은 0 으로 확률수렴한다. F 의 값을 m 등분하는 점을 하한으로 정하고 체비쇼프 부등식을 유한 번 쓴다."
requires: [function, finite-set, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, archimedean-property, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, maximum-of-finite-set, finite-sum-of-reals, limit-of-sequence, basic-limits, squeeze-lemma, limits-preserve-inequalities, derivative-and-monotonicity, limit-at-infinity, sequence-of-sets, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, cumulative-distribution-function, convergence-in-probability, empirical-distribution-function]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "2.2절 Main Theorems and Proofs, Definition 2.6 (p.9), Theorem 2.17 과 그 증명 (p.11–12); 2.7절 Exercises, Exercise 2.4 (p.16)"
    checked: original
    note: "Theorem 2.17 은 하나의 확률공간 위의 무한 독립열에 대하여 Dₙ 이 확률 1 로 0 으로 수렴한다고 진술하고, F 의 값을 k 등분하는 분위수를 격자로 잡아 유한 개의 점에 강한 큰 수의 법칙을 쓴다. 이 항목의 증명은 같은 격자를 쓰되, 유한 개의 점에 체비쇼프 부등식을 써서 (2)와 (3)의 부등식을 얻고 확률수렴으로 진술한다. 출처는 Dₙ 이 ε 보다 클 확률이 2exp(−2nε²) 이하라는 드보레츠키–키퍼–울포위츠 부등식도 적지만 증명하지 않으며, 이 항목은 그것을 쓰지 않는다. Exercise 2.4 는 그 부등식으로 Dₙ 이 0.02 보다 클 확률을 0.05 이하로 만드는 가장 작은 n 을 구하게 한다. 예시 '필요한 시행 횟수' 는 같은 종류의 물음에 (3)의 부등식으로 답한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-29
---

:::statement
경험분포함수의 값 $\widehat{F}_n(t)$는 [[empirical-distribution-function|경험분포함수]]의 것이고, 누적분포함수와 "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말, 그 확률 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 확률수렴은 [[convergence-in-probability|확률수렴]]의 것이며, 상한 $\sup$은 [[upper-bound-and-supremum|상계와 상한]]의 것이다.

자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 서로 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 이들의 누적분포함수가 $n$과 $i$에 상관없이 모두 $F$라 하자. $\widehat{F}_n$은 $X_{n,1}, \dots, X_{n,n}$의 경험분포함수이다. $\omega \in \Omega_n$에 대하여
$$
D_n(\omega) = \sup_{t \in \mathbb{R}} |\widehat{F}_n(t)(\omega) - F(t)|
$$
로 둔다. 오른쪽은 $t$가 모든 실수일 때의 값의 집합의 상한이다.

다음이 성립한다.

1. (차의 상한) 이 상한은 언제나 있고 $0 \le D_n(\omega) \le 1$이다. 곧 $D_n$은 $(\Omega_n, m_n)$ 위의 확률변수이다.
2. (격자로 얻는 어림) 모든 자연수 $n$, $m$과 양의 실수 $d$에서
   $$
   \begin{aligned}
   &P_n\Bigl(D_n \ge d + \frac1m\Bigr) \\
   &\quad \le \frac{m - 1}{2nd^2}
   \end{aligned}
   $$
   이다.
3. (글리벤코–칸텔리 정리) 모든 자연수 $n$과 양의 실수 $\varepsilon$에서
   $$
   P_n(D_n \ge \varepsilon) \le \frac{4}{n\varepsilon^3}
   $$
   이다. 따라서 $D_n$은 $0$으로 확률수렴한다. 오른쪽은 $F$에 따라 달라지지 않는다.

이 항목에서는 $n$마다 확률공간이 따로 있으므로, 하나의 공간 위의 무한 독립열에 대하여 "확률 $1$로 수렴한다"고 말하는 강한 꼴은 진술하지 않는다.
:::

:::english
The values $\widehat{F}_n(t)$ of the empirical distribution function are as in the entry on it; cumulative distribution functions, the phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", and the probability $P_n$ are as in the entry on cumulative distribution functions. Mutual independence is as in the entry on independent random variables, convergence in probability is as in its entry, and the supremum is as in the entry on upper bounds and suprema.

Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and mutually independent random variables $X_{n,1}, \dots, X_{n,n}$ on it are given, and that their cumulative distribution functions are all $F$, regardless of $n$ and $i$. Let $\widehat{F}_n$ be the empirical distribution function of $X_{n,1}, \dots, X_{n,n}$. For $\omega \in \Omega_n$ put
$$
D_n(\omega) = \sup_{t \in \mathbb{R}} |\widehat{F}_n(t)(\omega) - F(t)| .
$$
The right-hand side is the supremum of the set of values as $t$ ranges over all reals.

The following hold.

1. (Supremum of the difference) The supremum always exists and $0 \le D_n(\omega) \le 1$. Thus $D_n$ is a random variable on $(\Omega_n, m_n)$.
2. (Estimate by a grid) For all natural numbers $n$, $m$ and every positive real $d$,
   $$
   \begin{aligned}
   &P_n\Bigl(D_n \ge d + \frac1m\Bigr) \\
   &\quad \le \frac{m - 1}{2nd^2} .
   \end{aligned}
   $$
3. (Glivenko–Cantelli theorem) For every natural number $n$ and every positive real $\varepsilon$,
   $$
   P_n(D_n \ge \varepsilon) \le \frac{4}{n\varepsilon^3} .
   $$
   Hence $D_n$ converges to $0$ in probability. The right-hand side does not depend on $F$.

In this entry there is a separate probability space for each $n$, so the strong form, which asserts convergence with probability $1$ for an infinite independent sequence on a single space, is not stated.
:::

## 직관

[[empirical-distribution-function|경험분포함수]]의 (4)는 기준 $t$를 먼저 정하면 $\widehat{F}_n(t)$가 $F(t)$에 가깝다고 말합니다. 그런데 실제로는 관측값을 본 뒤에 "어디가 가장 크게 어긋났나"를 찾습니다. 기준은 무한히 많으므로, 하나하나에서는 어긋날 확률이 작아도 어딘가 한 곳에서 크게 어긋날 확률까지 작은지는 따로 보아야 합니다. 이 정리는 관측을 많이 하면 가장 크게 어긋난 곳에서도 차가 작을 확률이 $1$에 가깝다고 말합니다. 모르는 분포의 모양 전체가 관측에서 드러난다는 뜻입니다.

무한히 많은 기준을 다룰 수 있는 것은 두 함수가 모두 단조증가이기 때문입니다. $F$의 높이를 $m$ 등분하는 자리에 표지판을 세우면, 이웃한 두 표지판 사이에서 $F$는 $1/m$ 넘게 오르지 못합니다. 표지판에서 두 함수가 가까우면, 내려가는 일이 없는 $\widehat{F}_n$도 그 사이에서 멀리 벗어나지 못합니다. 표지판은 $m - 1$개뿐이므로 점마다의 어림을 유한 번 쓰면 됩니다.

$F$가 뛰는 곳은 조심해야 합니다. $F$가 한 점에서 $\tfrac15$에서 $\tfrac45$로 뛴다면 높이가 $\tfrac12$인 자리는 없고, 표지판은 뛰는 점에 섭니다. 그 바로 왼쪽에서의 높이와 그 점에서의 높이가 크게 다르므로, 표지판마다 두 높이를 모두 견주어야 합니다. $\widehat{F}_n^{-}$와 $F^{-}$가 왼쪽의 높이입니다. 표지판 하나에 사건이 두 개씩 생기는 까닭입니다.

더 강한 꼴은 뒤의 강의에 있습니다. σ-대수 위의 확률공간 하나에 쌍마다 독립이고 분포함수가 모두 $F$인 확률변수의 무한열이 있으면, 그 열의 $D_n$은 확률 $1$로 $0$으로 수렴합니다([[glivenko-cantelli-almost-surely|경험분포의 거의 확실한 고른 수렴]]의 (3)). 그런 열이 있다는 것은 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 (3)이 그 항목의 조건 (L)을 가정하여 증명합니다. 아래의 증명은 이 두 항목을 쓰지 않습니다.

## 증명

:::idea
$1 \le j \le m - 1$마다 $t_j$를 $F(t) \ge j/m$인 $t$의 하한으로 정한다. $F(t_j) \ge j/m$이고 $P(X < t_j) \le j/m$이다. $2(m - 1)$개의 차가 모두 $c$ 이하이면 단조성으로 모든 $t$에서 차가 $c + 1/m$ 이하이다. 체비쇼프 부등식으로 어느 하나라도 $d$ 이상일 확률을 어림한다. (3)은 $d = \varepsilon/2$, $1/m \le \varepsilon/2$로 두어 얻는다.
:::

:::hint
$F$는 $j/m$을 값으로 갖지 않고 건너뛸 수 있습니다. $\{t : F(t) \ge j/m\}$의 하한에서 $F$의 값은 어떤가요?
:::

:::hint
$t_j \le t < t_{j+1}$이면 $\widehat{F}_n(t)$는 $\widehat{F}_n(t_j)$ 이상이고, $t$ 이하인 관측값은 모두 $t_{j+1}$보다 작으므로 $\widehat{F}_n^{-}(t_{j+1})$ 이하입니다.
:::

:::proof
자연수 $n$을 정하고 $P_n$, $X_{n,i}$를 $P$, $X_i$로 줄여 쓴다. 확률변수들의 누적분포함수가 모두 $F$이므로 [[cumulative-distribution-function|누적분포함수]]의 (4)의 (ii)에 의해 이들은 모두 같은 분포를 갖는다. $F^{-}(t) = P(X_1 < t)$로 쓰고, $\widehat{F}_n^{-}(t)$는 [[empirical-distribution-function|경험분포함수]]의 것이다. $s \le t$이면 사건의 포함에 의해 $F(s) \le F(t)$이고, $s < t$이면 $\{X_1 \le s\} \subseteq \{X_1 < t\}$이므로 $F(s) \le F^{-}(t)$이다([[properties-of-probability|확률의 기본 성질]]의 (1)). 결과 $\omega$를 정하면 $\widehat{F}_n$과 $\widehat{F}_n^{-}$도 같은 부등식을 만족한다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**1의 증명.** $\widehat{F}_n(t)(\omega)$와 $F(t)$는 모두 $0$ 이상 $1$ 이하이므로 $|\widehat{F}_n(t)(\omega) - F(t)|$도 $0$ 이상 $1$ 이하이다. 이 값들의 집합은 공집합이 아니고 $1$이 상계이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 상한이 있고, 상한은 $0$ 이상 $1$ 이하이다. 이산 확률공간 위의 실숫값 함수는 모두 확률변수이다.

**2의 증명.** $m = 1$이면 (1)에 의해 $D_n \le 1 < d + 1$이므로 왼쪽이 $0$이고 오른쪽도 $0$이다. 아래에서 $m \ge 2$라 하자.

*점 $t_j$.* $1 \le j \le m - 1$인 정수 $j$마다 $E_j = \{t \in \mathbb{R} : F(t) \ge j/m\}$로 두자. $0 < j/m < 1$이다. $F$는 $\infty$에서 $1$로 수렴하므로([[cumulative-distribution-function|누적분포함수]]의 (3)) $E_j$는 공집합이 아니고, $-\infty$에서 $0$으로 수렴하므로 $F(u) < j/m$인 $u$가 있다. $F$가 단조증가이므로 $t \le u$인 $t$는 $E_j$의 원소가 아니고, $u$는 $E_j$의 하계이다. [[infimum-exists|하한의 존재]]의 (4)에 의해 $t_j = \inf E_j$가 있다. $E_{j+1} \subseteq E_j$이므로 $t_j \le t_{j+1}$이다.

(가) $F(t_j) \ge j/m$이다. 자연수 $r$마다 $t_j + 1/r$은 $E_j$의 하계가 아니므로 $s < t_j + 1/r$인 $s \in E_j$가 있고, $j/m \le F(s) \le F(t_j + 1/r)$이다. $r$번째 항이 $\{X_1 \le t_j + 1/r\}$인 사건열은 감소하고, 그 교집합은 $\{X_1 \le t_j\}$이다. $x > t_j$이면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $t_j + 1/r < x$인 $r$가 있기 때문이다. 따라서 [[properties-of-probability|확률의 기본 성질]]의 (8)의 (ii)에 의해 $F(t_j + 1/r)$의 수열은 $F(t_j)$로 수렴하고, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $F(t_j) \ge j/m$이다.

(나) $F^{-}(t_j) \le j/m$이다. $s < t_j$이면 $s \notin E_j$이므로 $F(s) < j/m$이다. 곧 $j/m$은 $\{F(s) : s < t_j\}$의 상계이고, [[cumulative-distribution-function|누적분포함수]]의 (4)의 (i)에 의해 이 집합의 상한이 $F^{-}(t_j)$이다.

*유한 개의 점에서 모든 점으로.* $\omega \in \Omega_n$이라 하고
$$
\begin{gathered}
|\widehat{F}_n(t_j)(\omega) - F(t_j)|, \\
|\widehat{F}_n^{-}(t_j)(\omega) - F^{-}(t_j)|
\end{gathered}
$$
($1 \le j \le m - 1$) 가운데 가장 큰 것을 $c$라 하자([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 모든 실수 $t$에서
$$
|\widehat{F}_n(t)(\omega) - F(t)| \le c + \frac1m
$$
임을 보인다. $\omega$는 줄여 쓴다. 세 경우로 나눈다.

첫째, $t < t_1$이면 (나)에 의해
$$
\begin{aligned}
0 &\le F(t) \le F^{-}(t_1) \le \frac1m, \\
0 &\le \widehat{F}_n(t) \le \widehat{F}_n^{-}(t_1) \\
&\le F^{-}(t_1) + c \le \frac1m + c
\end{aligned}
$$
이다. 두 수가 모두 $0$ 이상 $c + 1/m$ 이하이므로 차의 절댓값도 $c + 1/m$ 이하이다.

둘째, $t_{m-1} \le t$이면 (가)에 의해
$$
\begin{aligned}
1 &\ge F(t) \ge F(t_{m-1}) \ge 1 - \frac1m, \\
1 &\ge \widehat{F}_n(t) \ge \widehat{F}_n(t_{m-1}) \\
&\ge F(t_{m-1}) - c \ge 1 - \frac1m - c
\end{aligned}
$$
이다. 두 수가 모두 $1 - (c + 1/m)$ 이상 $1$ 이하이므로 차의 절댓값도 $c + 1/m$ 이하이다.

셋째, $t_1 \le t < t_{m-1}$이면 $t_j \le t$인 $j$ 가운데 가장 큰 것을 $j$라 하자. $j \le m - 2$이고 $t_j \le t < t_{j+1}$이다. (가)와 (나)에 의해
$$
\begin{aligned}
\frac{j}{m} &\le F(t_j) \le F(t) \\
&\le F^{-}(t_{j+1}) \le \frac{j + 1}{m}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\widehat{F}_n(t) &\le \widehat{F}_n^{-}(t_{j+1}) \\
&\le F^{-}(t_{j+1}) + c \\
&\le \frac{j + 1}{m} + c \\
&\le F(t) + \frac1m + c, \\
\widehat{F}_n(t) &\ge \widehat{F}_n(t_j) \\
&\ge F(t_j) - c \\
&\ge \frac{j}{m} - c \\
&\ge F(t) - \frac1m - c
\end{aligned}
$$
이다. [[absolute-value|절댓값]]의 (8)에 의해 차의 절댓값은 $c + 1/m$ 이하이다.

따라서 $D_n(\omega) \le c + 1/m$이다.

*확률의 어림.* $D_n(\omega) \ge d + 1/m$이면 $c \ge d$이므로, 위의 $2(m - 1)$개의 수 가운데 적어도 하나가 $d$ 이상이다. 곧 $\omega$는 $2(m - 1)$개의 사건
$$
\begin{gathered}
\{|\widehat{F}_n(t_j) - F(t_j)| \ge d\}, \\
\{|\widehat{F}_n^{-}(t_j) - F^{-}(t_j)| \ge d\}
\end{gathered}
$$
의 합집합의 원소이다. [[empirical-distribution-function|경험분포함수]]의 (4)에 의해 각 사건의 확률은 $1/(4nd^2)$ 이하이므로, [[properties-of-probability|확률의 기본 성질]]의 (1)과 (7)의 (i)에 의해
$$
\begin{aligned}
P\Bigl(D_n \ge d + \frac1m\Bigr) &\le \frac{2(m - 1)}{4nd^2} \\
&= \frac{m - 1}{2nd^2}
\end{aligned}
$$
이다.

**3의 증명.** [[archimedean-property|아르키메데스 성질]]의 (1)과 [[well-ordering-principle|정렬 원리]]에 의해 $2/\varepsilon \le m$인 자연수 $m$ 가운데 가장 작은 것이 있다. 그것을 $m$이라 하면 $m - 1 < 2/\varepsilon$이다. $m = 1$이면 $0 < 2/\varepsilon$이고, $m \ge 2$이면 자연수 $m - 1$이 조건을 만족하지 않기 때문이다. $d = \varepsilon/2$로 두면 $1/m \le \varepsilon/2$이므로 $d + 1/m \le \varepsilon$이고, (2)에 의해
$$
\begin{aligned}
P_n(D_n \ge \varepsilon) &\le P_n\Bigl(D_n \ge d + \frac1m\Bigr) \\
&\le \frac{m - 1}{2nd^2} = \frac{2(m - 1)}{n\varepsilon^2} \\
&\le \frac{4}{n\varepsilon^3}
\end{aligned}
$$
이다. $\varepsilon$을 정하면 오른쪽의 수열은 $0$으로 수렴하므로([[basic-limits]]) [[squeeze-lemma|조임 정리]]에 의해 $P_n(D_n \ge \varepsilon)$의 수열도 $0$으로 수렴한다. $D_n \ge 0$이므로 $|D_n - 0| = D_n$이고, 이것이 $D_n$이 $0$으로 확률수렴한다는 정의이다.
:::

## 예시와 반례

:::example[동전 던지기의 $D_n$]
공정한 동전을 $n$번 던져 앞면을 $1$, 뒷면을 $0$으로 적습니다. $F$의 값은 $t < 0$에서 $0$, $0 \le t < 1$에서 $\tfrac12$, $t \ge 1$에서 $1$입니다. $t < 0$과 $t \ge 1$에서는 $\widehat{F}_n(t) = F(t)$이고, $0 \le t < 1$에서 $\widehat{F}_n(t)$는 뒷면의 비율입니다. 따라서
$$
D_n = \Bigl|\frac{\text{뒷면의 수}}{n} - \frac12\Bigr|
$$
입니다. $n = 1$이면 $D_1$은 언제나 $\tfrac12$입니다. $F$가 뛰는 점이 둘뿐이어서 이 경우에는 정리가 한 점에서의 약한 큰 수의 법칙과 같습니다.
:::

:::example[필요한 시행 횟수]
$F$를 모르는 채로, 모든 $t$에서 한꺼번에 차가 $\tfrac15$보다 작을 확률을 $95\%$ 이상으로 하고 싶다고 합시다. (3)에 의해 $\tfrac{4}{n(1/5)^3} = \tfrac{500}{n} \le \tfrac{1}{20}$, 곧 $n \ge 10000$이면 충분합니다. 이 수는 넉넉하게 잡은 것입니다. 정리의 요점은 어떤 $F$에서나 통하는 횟수를 관측 전에 정할 수 있다는 데 있습니다.
:::

:::counterexample[모든 점에서 가깝다고 해서 그림이 맞닿는 것은 아니다]
$F$가 연속이 아니면 그 뛰는 자리를 조금만 잘못 잡아도 차의 상한이 커집니다. $G$를 $t < 0$에서 $0$, $t \ge 0$에서 $1$인 함수라 하고, 자연수 $r$마다 $G_r(t) = G(t - 1/r)$이라 합시다. $t \ne 0$인 모든 $t$에서 $G_r(t)$는 $G(t)$로 수렴하지만, $0 \le t < 1/r$에서 $|G_r(t) - G(t)| = 1$이므로 차의 상한은 늘 $1$입니다. 표본이 클 때 경험분포함수에서 이런 일이 드문 것은 관측값이 $F$가 뛰는 바로 그 점에 떨어지기 때문이고, 증명에서는 표지판마다 왼쪽의 높이 $\widehat{F}_n^{-}(t_j)$까지 견준 것이 그 몫을 합니다.
:::

## 확인 질문

:::check[$X_{n,i}$가 모두 확률 $1$로 같은 상수 $a$이면 $D_n$은 무엇인가?]
$F$는 $t < a$에서 $0$, $t \ge a$에서 $1$입니다. 모든 $X_{n,i}$의 값이 $a$인 결과에서는 경험분포함수가 $F$와 같으므로 $D_n = 0$이고, 그런 결과들의 확률은 $1$입니다. 증명의 표지판 $t_1, \dots, t_{m-1}$은 모두 $a$에 겹쳐 서고, 셋째 경우에 해당하는 $t$는 없습니다.
:::

:::check[증명에서 $\widehat{F}_n^{-}$를 쓰지 않고 $\widehat{F}_n(t_{j+1})$만으로 위쪽 어림을 하면 무엇이 잘못되는가?]
$t_j \le t < t_{j+1}$에서 $\widehat{F}_n(t) \le \widehat{F}_n(t_{j+1}) \le F(t_{j+1}) + c$까지는 맞습니다. 그러나 $F$가 $t_{j+1}$에서 크게 뛰면 $F(t_{j+1})$이 $(j + 1)/m$보다 훨씬 클 수 있어, $F(t) + 1/m + c$로 누를 수 없습니다. $F$가 $t_{j+1}$에서 뛰지 않으면 $F(t_{j+1}) = F^{-}(t_{j+1}) = (j + 1)/m$이라 그 점에서는 이 문제가 없습니다.
:::
