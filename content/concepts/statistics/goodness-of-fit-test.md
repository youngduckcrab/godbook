---
title: 적합도 검정
title_en: The Chi-Squared Goodness-of-Fit Test
aliases: [카이제곱 적합도 검정, 카이제곱 검정, goodness-of-fit test, chi-squared test, Pearson's chi-squared test]
kind: theorem
field: statistics
msc: ["62G10", "62E20"]
level: undergrad
summary: "칸의 확률이 q 라는 가설을 피어슨의 카이제곱 통계량이 기준값 c 이상일 때 기각하는 방법을 다룬다. 가설이 참이면 기각할 확률이 미리 정한 α 로 수렴하고, 거짓이면 1 로 수렴한다는 것을 증명한다. 거짓인 경우에는 기각하지 못할 확률을 표본의 크기로 위에서 누르는 부등식을 체비쇼프 부등식으로 얻는다."
requires: [discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, multinomial-distribution, cumulative-distribution-function, central-limit-theorem-in-several-variables, natural-logarithm, pearson-chi-squared-theorem, real-number-arithmetic, order-properties-of-reals, convergence-in-distribution, triangle-inequality, properties-of-probability, chebyshev-inequality, squeeze-lemma, p-value]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2절 Important Densities, Example 5.10 (p.216–218); 7.2절 Sums of Continuous Random Variables, Example 7.8 (p.297), Exercise 15 (p.303)"
    checked: original
    note: "출처 Example 7.8 은 공정한 주사위라는 가설을 V 의 값이 카이제곱분포에서 드물게 큰 값이면 기각하고, 가설이 참일 때 나올 값의 95% 보다 크면 기각한다고 적는다. Example 5.10 은 같은 방법을 두 특성이 독립인가 하는 물음에 쓰고 5% 의 기준값을 표에서 찾는다. 이 항목은 기각할 확률의 극한을 증명하고, 두 특성의 독립은 다루지 않는다. Exercise 15 는 동전이 공정하다는 가설의 통계량을 공정한 동전과 앞면의 확률이 1/3 인 동전에서 모의실험하게 한다. (2)와 (3)의 두 경우에 해당한다."
  - ref: guney-theory-of-statistics
    loc: "15.3절 Worked Examples, Example 15.10 (p.125); 15.4.3 Multinomial Goodness of Fit (p.126–127); 15.4.4 Real Data: Deaths by Horse Kick in the Prussian Army (p.127)"
    checked: original
    note: "출처 Example 15.10 은 칸의 확률이 정해진 값이라는 가설에서 피어슨의 통계량이 자유도 k − 1 의 카이제곱분포로 분포수렴한다고 적고, 가설이 모수 s 개를 추정하게 하면 자유도가 k − 1 − s 가 된다고 적는다. 15.4.3 은 기대 도수가 작을 때의 어림을 모의실험으로 본다. 반례 '표본이 작으면 기각할 확률은 $\\alpha$가 아니다' 도 표본이 작을 때의 차이를 다룬다. 15.4.4 는 칸으로 묶지 않은 자료에서 모수를 추정하면 극한이 k − 1 − s 의 카이제곱분포와 꼭 같지는 않다고 적는다. 이 항목은 칸의 확률이 모두 정해진 가설만 다루고, 비고 '칸의 확률에 모르는 모수가 있을 때' 에서 그 까닭을 말한다."
  - ref: statproofbook
    loc: "P/mult-test"
    checked: original
    note: "칸의 확률이 정해진 값이라는 같은 가설을, 관측된 도수보다 확률이 크지 않은 도수들의 다항분포 확률을 더해 유의수준과 견주는 방법으로 검정한다. 카이제곱분포의 극한을 쓰지 않는 방법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 도수는 [[multinomial-distribution|다항분포]]의 것이다. "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 카이제곱 누적함수 $G_{k-1}$은 [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm]]의 것이다.

$k \ge 2$는 정수이고, $q = (q_1, \dots, q_k)$는 양의 실수의 열로서 $q_1 + \cdots + q_k = 1$이다. $p = (p_1, \dots, p_k)$는 $0$ 이상인 실수의 열로서 $p_1 + \cdots + p_k = 1$이다. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 함수 $X_{n,1}, \dots, X_{n,n} : \Omega_n \to \{1, \dots, k\}$가 정해져 있고, 이들은 서로 독립이며 모두 $(\{1, \dots, k\}, p)$를 따른다고 하자. $N_{n,i}$는 칸 $i$의 도수이다. $q$는 우리가 확인하려는 값이고 $p$는 실제의 확률이다.

**적합도 검정.** $\alpha$를 $0 < \alpha < 1$인 실수라 하고, 아래 (1)이 주는 양수 $c$를 $c_{k-1,\alpha}$로 쓴다.
$$
Q_n = \sum_{i=1}^{k} \frac{(N_{n,i} - nq_i)^2}{nq_i}
$$
로 두고, $Q_n \ge c_{k-1,\alpha}$이면 "$p = q$"라는 가설을 **기각한다**고 하며 $Q_n < c_{k-1,\alpha}$이면 기각하지 않는다. 이 방법을 칸의 확률이 $q$라는 가설의 **적합도 검정**(goodness-of-fit test)이라 한다. 가설을 기각한다는 것은 $Q_n \ge c_{k-1,\alpha}$라는 사건이 일어났다는 뜻일 뿐이고, 가설이 거짓임을 증명했다는 뜻이 아니다.

다음이 성립한다.

1. (기준값) $G_{k-1}(c) = 1 - \alpha$인 실수 $c$가 정확히 하나 있고 그것은 양수이다. $0 < \alpha < \alpha' < 1$이면 $c_{k-1,\alpha} > c_{k-1,\alpha'}$이다. $k = 3$이면 $c_{2,\alpha} = -2\ln\alpha$이다.
2. (가설이 참일 때) $p = q$이면
   $$
   \lim_{n \to \infty} P_n(Q_n \ge c_{k-1,\alpha}) = \alpha
   $$
   이다.
3. (가설이 거짓일 때) $p \ne q$라 하자. $e = |p_i - q_i| > 0$인 $i$를 하나 정하면, 모든 양의 실수 $c$와 $n \ge 4cq_i/e^2$인 모든 자연수 $n$에서
   $$
   \begin{aligned}
   P_n(Q_n < c) &\le \frac{4p_i(1 - p_i)}{ne^2} \\
   &\le \frac{1}{ne^2}
   \end{aligned}
   $$
   이다. 따라서 모든 양의 실수 $c$에서 $P_n(Q_n \ge c)$의 수열은 $1$로 수렴한다. 특히 $c = c_{k-1,\alpha}$일 때 그렇다.
4. (꼬리 확률로 쓰기) $\omega \in \Omega_n$에서 $Q_n(\omega) \ge c_{k-1,\alpha}$인 것은 정확히 $1 - G_{k-1}(Q_n(\omega)) \le \alpha$일 때이다. 따라서 $p = q$이면 $P_n\bigl(1 - G_{k-1}(Q_n) \le \alpha\bigr)$의 수열은 $\alpha$로 수렴한다.
:::

:::english
Fix a hypothesised probability vector $q$ with positive entries on $k \ge 2$ cells, and let $Q_n = \sum_i (N_{n,i} - nq_i)^2/(nq_i)$, where the counts come from $n$ independent trials with true law $p$. The goodness-of-fit test rejects "$p = q$" when $Q_n \ge c$, where $G_{k-1}(c) = 1 - \alpha$ and $G_{k-1}$ is the chi-squared distribution function with $k - 1$ degrees of freedom. If $p = q$, the probability of rejection tends to $\alpha$. If $p \ne q$, it tends to $1$; more precisely, if $e = |p_i - q_i| > 0$ then $P_n(Q_n < c) \le 1/(ne^2)$ for all $n \ge 4cq_i/e^2$.
:::

## 직관

가위바위보를 하는 기계가 셋을 똑같은 확률로 낸다고 합니다. $120$번 시켜 보니 가위 $50$번, 바위 $30$번, 보 $40$번이 나왔습니다. 정확히 $40$번씩 나오리라고 기대하는 사람은 없습니다. 문제는 이만큼의 어긋남이 우연으로 흔히 생기는가입니다.

[[pearson-chi-squared-theorem|피어슨의 정리]]가 자를 줍니다. 가설이 참이면 어긋남을 한 수로 모은 $Q_n$은 $n$이 클 때 자유도 $2$의 카이제곱분포에 가깝게 놓입니다. 그래서 "가설이 참일 때 $Q_n$이 이 값 이상일 확률이 $5\%$쯤"인 기준값을 미리 정해 두고, 그 값 이상이면 가설을 버립니다. 가설이 참인데도 버리는 잘못은 백 번에 다섯 번쯤 생기고, 이것은 우리가 받아들이기로 한 값입니다.

가설이 거짓이면 어떻게 될까요? 어느 칸의 실제 확률이 $q_i$와 $e$만큼 다르면 그 칸의 도수는 기대 도수에서 $ne$쯤 벗어나고, 제곱해서 $nq_i$로 나누면 $ne^2/q_i$쯤 됩니다. $n$에 비례해 커지므로 어떤 기준값이라도 언젠가는 넘습니다. 표본이 크면 작은 차이도 드러납니다. 거꾸로 표본이 작으면 가설을 기각하지 못한 것이 가설이 맞다는 뜻은 아닙니다.

(4)의 $1 - G_{k-1}(Q_n)$은 $Q_n$이 클 때 기각하기로 한 [[p-value|p값]]을 극한분포로 어림한 것입니다.

## 증명

:::idea
(1)은 카이제곱 누적함수가 $(0, \infty)$에서 $(0, 1)$로의 순증가하는 전단사라는 것이고, (2)와 (4)는 피어슨의 정리를 이 $c$에서 읽은 것이다. (3)에서는 $Q_n < c$이면 칸 $i$의 도수가 $nq_i$에서 $\sqrt{cnq_i}$보다 가깝다. $n$이 크면 이것은 $ne/2$ 이하이므로 도수는 평균 $np_i$에서 $ne/2$ 넘게 떨어져 있고, 체비쇼프 부등식을 쓴다.
:::

:::hint
$Q_n$의 항은 모두 $0$ 이상입니다. $Q_n < c$이면 칸 $i$의 항 하나에 대해 무엇을 알 수 있나요?
:::

:::hint
$N_{n,i}$의 평균은 $np_i$입니다. $N_{n,i}$가 $nq_i$에 가까우면 $np_i$에서는 얼마나 멀어야 하나요?
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**1의 증명.** $0 < 1 - \alpha < 1$이다. [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 (1)에 의해 $G_{k-1}$은 $(0, \infty)$에서 $(0, 1)$로의 전단사이므로 $G_{k-1}(c) = 1 - \alpha$인 양수 $c$가 정확히 하나 있다. $x \le 0$이면 $G_{k-1}(x) = 0 \ne 1 - \alpha$이므로 다른 실수는 없다. $\alpha < \alpha'$이면 $G_{k-1}(c_{k-1,\alpha'}) = 1 - \alpha' < 1 - \alpha = G_{k-1}(c_{k-1,\alpha})$이고 $G_{k-1}$이 단조증가이므로 $c_{k-1,\alpha'} < c_{k-1,\alpha}$이다. $k = 3$이면 같은 (1)에 의해 $e^{-c/2} = \alpha$이고, $c = -2\ln\alpha$이다.

**2의 증명.** $p = q$이면 모든 $p_i$가 양수이고 $Q_n$은 [[pearson-chi-squared-theorem|피어슨의 정리]]의 통계량이다. 그 (2)에 의해 $Q_n$은 $G_{k-1}$로 분포수렴하므로, [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)에 의해 $P_n(Q_n \ge c_{k-1,\alpha})$는 $1 - G_{k-1}(c_{k-1,\alpha}) = \alpha$로 수렴한다.

**3의 증명.** $n \ge 4cq_i/e^2$이라 하고 $N = N_{n,i}$로 쓴다. $\omega$에서 $Q_n < c$라 하자. $Q_n$의 항은 모두 $0$ 이상이므로 $(N - nq_i)^2 < cnq_i$이다. $4cq_i \le ne^2$이므로 $cnq_i \le n^2e^2/4$이고, 따라서 $|N - nq_i| < ne/2$이다. [[triangle-inequality|삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
ne &= |np_i - nq_i| \\
&\le |np_i - N| + |N - nq_i| \\
&< |N - np_i| + \frac{ne}{2}
\end{aligned}
$$
이므로 $|N - np_i| > ne/2$이다. 곧 $\{Q_n < c\} \subseteq \{|N - np_i| \ge ne/2\}$이다. [[multinomial-distribution|다항분포]]의 (3)에 의해 $N$의 평균은 $np_i$이고 분산은 $np_i(1 - p_i)$이므로, [[properties-of-probability|확률의 기본 성질]]의 (1)과 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
$$
\begin{aligned}
P_n(Q_n < c) &\le \frac{np_i(1 - p_i)}{(ne/2)^2} \\
&= \frac{4p_i(1 - p_i)}{ne^2}
\end{aligned}
$$
이다. $1 - 4p_i(1 - p_i) = (1 - 2p_i)^2 \ge 0$이므로 오른쪽은 $1/(ne^2)$ 이하이다. $1/(ne^2)$의 수열은 $0$으로 수렴하므로 $P_n(Q_n < c)$도 $0$으로 수렴하고(어떤 번호부터 $0 \le P_n(Q_n < c) \le 1/(ne^2)$이다. [[squeeze-lemma|조임 정리]]의 (2)), $P_n(Q_n \ge c) = 1 - P_n(Q_n < c)$는 $1$로 수렴한다.

$p \ne q$이면 $p_i \ne q_i$인 $i$가 있으므로 이 결론은 $p \ne q$인 모든 경우에 성립한다.

**4의 증명.** $x = Q_n(\omega) \ge 0$이고 $c = c_{k-1,\alpha} > 0$이라 하자. [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 (1)에 의해 $G_{k-1}$은 $[0, \infty)$에서 순증가하므로, $x \ge c$인 것은 정확히 $G_{k-1}(x) \ge G_{k-1}(c) = 1 - \alpha$일 때, 곧 $1 - G_{k-1}(x) \le \alpha$일 때이다. 두 사건이 같으므로 뒤의 말은 (2)이다.
:::

## 예시와 반례

:::example[가위바위보 기계]
$q = (\tfrac13, \tfrac13, \tfrac13)$, $n = 120$이고 도수가 $50$, $30$, $40$이면 기대 도수는 모두 $40$이고
$$
Q_{120} = \frac{100 + 100 + 0}{40} = 5
$$
입니다. $\alpha = 0.05$의 기준값은 $c_{2,0.05} = 2\ln 20$으로 약 $5.99$이므로 기각하지 않습니다. (4)의 꼬리 확률은 $e^{-5/2}$으로 약 $0.082$입니다. 같은 비율로 두 배를 관측해 $n = 240$에 도수가 $100$, $60$, $80$이면 $Q_{240} = (400 + 400)/80 = 10$이고 꼬리 확률은 $e^{-5}$으로 약 $0.0067$이므로 기각합니다. 비율이 같아도 표본이 크면 같은 어긋남이 더 드문 일이 됩니다.
:::

:::example[칸의 확률이 서로 다른 가설]
주사위의 눈을 $\{1\}$, $\{2, 3\}$, $\{4, 5, 6\}$의 세 칸으로 나누면 공정한 주사위라는 가설에서 $q = (\tfrac16, \tfrac13, \tfrac12)$입니다. $n = 120$이면 기대 도수는 $20$, $40$, $60$입니다. 도수가 $30$, $42$, $48$이면
$$
\begin{aligned}
Q_{120} &= \frac{100}{20} + \frac{4}{40} + \frac{144}{60} \\
&= 5 + 0.1 + 2.4 = 7.5
\end{aligned}
$$
이고 꼬리 확률은 $e^{-3.75}$으로 약 $0.024$이므로 $\alpha = 0.05$에서 기각합니다. $\alpha = 0.01$이면 기준값이 $2\ln 100$으로 약 $9.21$이라 기각하지 않습니다. 기준 $\alpha$는 자료를 보기 전에 정해 두어야 합니다.
:::

:::counterexample[표본이 작으면 기각할 확률은 $\alpha$가 아니다]
(2)는 $n$이 커질 때의 극한이고, 정해진 $n$에서 기각할 확률이 $\alpha$라는 말이 아닙니다. $k = 2$이고 $p = q = (\tfrac12, \tfrac12)$, $n = 1$이면 도수는 $(1, 0)$이거나 $(0, 1)$이고 어느 쪽이든
$$
Q_1 = \frac{1/4}{1/2} + \frac{1/4}{1/2} = 1
$$
입니다. 따라서 기각할 확률은 $c_{1,\alpha} \le 1$이면 $1$이고 $c_{1,\alpha} > 1$이면 $0$입니다. 어떤 $\alpha$를 골라도 $\alpha$와 같지 않습니다. 기대 도수가 작은 칸이 있으면 극한으로 어림한 값을 조심해서 써야 합니다.
:::

:::remark[칸의 확률에 모르는 모수가 있을 때]
이 항목의 가설은 $q_1, \dots, q_k$가 모두 정해진 수일 때의 것입니다. "이항분포이지만 성공 확률은 모른다"처럼 모수를 자료에서 추정해 $q$를 만들면 $q$ 자체가 도수에 따라 달라지므로 위의 증명을 쓸 수 없습니다. 극한도 달라질 수 있으므로 $c_{k-1,\alpha}$를 그대로 기준값으로 쓰면 안 됩니다. 이 항목에서는 그런 가설을 다루지 않습니다.
:::

## 확인 질문

:::check[가설을 기각하지 않았다면 $p = q$라고 말해도 되는가?]
아닙니다. (3)의 부등식은 $n \ge 4cq_i/e^2$일 때만 말합니다. $p$와 $q$의 차 $e$가 작으면 필요한 $n$이 $1/e^2$에 비례해 커집니다. 기각하지 않았다는 것은 이만한 크기의 표본으로는 어긋남이 드러나지 않았다는 뜻입니다.
:::

:::check[$k = 2$이고 $q = (\tfrac12, \tfrac12)$일 때, 실제 확률이 $(\tfrac35, \tfrac25)$이면 $n = 10000$에서 기각하지 못할 확률은 얼마 이하인가? 기준값은 $c = 4$로 둔다.]
$e = \tfrac{1}{10}$, $q_1 = \tfrac12$이므로 $4cq_1/e^2 = 800$이고 $n = 10000$은 이보다 큽니다. (3)에 의해 확률은 $4 \cdot \tfrac35 \cdot \tfrac25/(10000 \cdot \tfrac{1}{100}) = 0.96/100 = 0.0096$ 이하입니다. 체비쇼프 부등식으로 얻은 거친 어림이므로 실제 확률은 이보다 작을 수 있습니다.
:::
