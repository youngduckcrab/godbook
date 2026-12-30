---
title: 멸종의 판정
title_en: Criterion for Extinction
aliases: [분기과정의 멸종 조건, 멸종과 자손 수의 평균, criterion for extinction, extinction criterion for branching processes]
kind: theorem
field: probability
msc: ["60J80"]
level: undergrad
summary: "모두가 자손을 꼭 한 명씩 남기는 경우를 빼면, 분기과정이 거의 확실히 멸종하는 것은 정확히 자손 수의 평균이 1 이하일 때이다. 평균이 1 보다 크면 무한하더라도 살아남을 확률이 양수이고, 생성함수의 고정점은 멸종 확률과 1 뿐이다."
requires: [galton-watson-process, generating-function-of-a-generation, mean-and-variance-of-a-generation, extinction-probability, sum-of-nonnegative-terms-over-a-set, intermediate-value-theorem, geometric-series, monotone-convergence-theorem, squeeze-lemma, continuity-of-sum-and-product, power-of-a-real-number]
proof: full
sources:
  - ref: abraham-delmas-galton-watson-trees
    loc: "2.2.2절, 특별한 경우와 Remark 2.4 (p.6), Corollary 2.5 (p.7)"
    checked: original
    note: "출처는 p(0) + p(1) < 1 이면 g 가 순볼록이어서 g(r) = r 의 해가 [0, 1] 에 둘 이하라는 것과 g′(1) 로 나눈다. Corollary 2.5 는 임계일 때 p(1) < 1 을 함께 가정하고, p(1) = 1 이면 멸종 확률이 0 이라는 것은 p.6 의 특별한 경우에 있다. 이것이 (3)이다. 이 항목은 볼록성과 도함수 대신 (1 − f(s))/(1 − s) 의 단조성을 쓴다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, Theorem 10.2 와 그 앞의 설명 (p.379–380), p_0/p_2 의 계산 (p.381), 표 10.1 (p.382)"
    checked: original
    note: "출처의 정리는 m ≤ 1 이면 d = 1, m > 1 이면 d < 1 이라는 것이고, 두 그래프가 많아야 두 점에서 만난다는 그림으로 설명한다. p_1 = 1 이면 두 그래프가 겹치고 m = 1 이지만 d = 0 이므로 이 항목은 그 경우를 (3)으로 떼어 놓았다. 자손이 두 명을 넘지 않을 때 평균을 1 과 견주는 것이 p_0 과 p_2 를 견주는 것과 같다는 예시 '두 가지 자손 분포'의 셈은 출처 p.381 의 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$와 갈톤–왓슨 분기과정의 확률 $P_i$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 생성함수 $f$, $f_n$은 [[generating-function-of-a-generation|세대의 크기의 생성함수]]의 것이다. 자손 수의 평균 $m_\rho \in [0, \infty]$는 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 것이고, 멸종과 멸종 확률 $q$는 [[extinction-probability|멸종 확률]]의 것이다.

다음이 성립한다.

1. (평균이 $1$ 이하일 때) $\rho(1) < 1$이고 $m_\rho \le 1$이면 $q = 1$이고, 모든 $s \in [0, 1)$에서 $f(s) > s$이다. 따라서 모든 $i \ge 0$에서 $P_i(\text{멸종}) = 1$이다.
2. (평균이 $1$보다 클 때) $m_\rho > 1$이면, $m_\rho = \infty$일 때에도 $q < 1$이다. $[0, 1]$에서 $f(s) = s$인 $s$는 $q$와 $1$뿐이고, $0 \le s < q$이면 $f(s) > s$이며 $q < s < 1$이면 $f(s) < s$이다. 따라서 $i \ge 1$이면 $P_i(\text{멸종}) = q^i < 1$이다.
3. (꼭 한 명씩) $\rho(1) = 1$이면 $m_\rho = 1$이지만 $q = 0$이고, 모든 $s \in [0, 1]$에서 $f(s) = s$이다.
4. (거듭 합성의 극한) $\rho(1) < 1$이면 모든 $s \in [0, 1)$에서 $\lim_{n \to \infty} f_n(s) = q$이다.
:::

:::english
The offspring distribution $\rho$ and the probabilities $P_i$ of the Galton–Watson branching process are as in the entry on the Galton–Watson branching process, and the generating functions $f$, $f_n$ are as in the entry on the generating function of a generation size. The mean number of offspring $m_\rho \in [0, \infty]$ is as in the entry on the mean and variance of a generation size, and extinction and the extinction probability $q$ are as in the entry on the extinction probability.

The following hold.

1. (Mean at most $1$) If $\rho(1) < 1$ and $m_\rho \le 1$, then $q = 1$, and $f(s) > s$ for all $s \in [0, 1)$. Hence $P_i(\text{extinction}) = 1$ for all $i \ge 0$.
2. (Mean greater than $1$) If $m_\rho > 1$, then $q < 1$, also when $m_\rho = \infty$. The only $s$ in $[0, 1]$ with $f(s) = s$ are $q$ and $1$, and $f(s) > s$ for $0 \le s < q$ while $f(s) < s$ for $q < s < 1$. Hence $P_i(\text{extinction}) = q^i < 1$ for $i \ge 1$.
3. (Exactly one each) If $\rho(1) = 1$, then $m_\rho = 1$ but $q = 0$, and $f(s) = s$ for all $s \in [0, 1]$.
4. (Limit of the iterates) If $\rho(1) < 1$, then $\lim_{n \to \infty} f_n(s) = q$ for all $s \in [0, 1)$.
:::

## 직관

한 사람이 평균 한 명 넘게 자손을 남기면 집안이 이어질 가망이 있고, 평균이 한 명보다 적으면 줄어들다 끊깁니다. 경계인 평균 $1$에서는 어느 쪽일까요? 답은 멸종입니다. 평균은 세대마다 $1$로 그대로이지만, 크기가 우연히 오르내리다가 $0$에 닿으면 거기서 끝나기 때문입니다. 우연이 전혀 없는 경우, 곧 모두가 꼭 한 명씩 남기는 경우만 예외입니다.

식으로는 $1$에서 $f$의 그래프가 직선 $y = s$보다 얼마나 가파르게 올라오는지를 봅니다. $\frac{1 - f(s)}{1 - s}$는 점 $(s, f(s))$와 $(1, 1)$을 잇는 직선의 기울기이고, $s$가 $1$에 다가가면 $m_\rho$로 올라갑니다. 이 기울기가 늘 $1$보다 작으면 그래프는 $1$에 이르기까지 직선 위에 있고, $1$을 넘는 곳이 있으면 그래프는 직선 아래로 내려갔다가 $1$에서 만납니다. 내려가는 곳이 $q$입니다.

## 증명

:::idea
$1 - f(s) = (1 - s)\,g(s)$로 쓰고 $g(s)$를 $1$과 견준다.
:::

:::hint
$1 - s^k = (1 - s)(1 + s + \dots + s^{k-1})$이다.
:::

:::hint
$\rho(k) > 0$인 $k \ge 2$가 있으면 $g$는 순증가이다. 그런 $k$가 없으면 $m_\rho \le 1$이다.
:::

:::proof
[[generating-function-of-a-generation|세대의 크기의 생성함수]]의 번호를 "생성함수의 (n)"으로, [[extinction-probability|멸종 확률]]의 번호를 "멸종 확률의 (n)"으로 인용한다.

**기울기 함수.** $s \in [0, 1)$에서
$$
g(s) = \sum_{k \ge 1} \rho(k)\,(1 + s + \dots + s^{k-1})
$$
로 두자. $\sum_{k \ge 0} \rho(k) = 1$이고 $1 - s^k = (1 - s)(1 + \dots + s^{k-1})$이므로([[geometric-series|등비급수]]의 (1)) $1 - f(s) = (1 - s)\,g(s)$이고, $g(s)$는 실수이다. 따라서 $s \in [0, 1)$에서

- (a) $f(s) > s$, $f(s) = s$, $f(s) < s$인 것은 각각 정확히 $g(s) < 1$, $g(s) = 1$, $g(s) > 1$일 때이다.

또 다음이 성립한다.

- (b) $s \le t$이면 $g(s) \le g(t)$이고, $[0, \infty]$에서 $g(s) \le \sum_{k \ge 1} k\,\rho(k) = m_\rho$이다.
- (c) $\rho(k) > 0$인 $k \ge 2$가 있으면 $s < t$일 때 $g(s) < g(t)$이다. 이에 더해 $m_\rho < \infty$이면 $g(s) < m_\rho$이다. 그 $k$의 항에서 부등호가 순부등호이고 두 합이 유한하기 때문이다.
- (d) $c$가 실수이고 $c < m_\rho$이면 $g(s) > c$인 $s \in [0, 1)$이 있다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (2)의 (iv)에 의해 $\sum_{k=1}^{K} k\,\rho(k) > c$인 $K$가 있다. $s$의 다항식 $\sum_{k=1}^{K} \rho(k)(1 + \dots + s^{k-1})$은 연속이고 $1$에서의 값이 $c$보다 크므로([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]), $1$에 가까운 $s < 1$에서도 $c$보다 크고 $g(s)$는 그 이상이다.

**(1)** $\rho(1) < 1$이고 $m_\rho \le 1$이라 하고 $s \in [0, 1)$이라 하자. $\rho(k) > 0$인 $k \ge 2$가 있으면 (c)에 의해 $g(s) < m_\rho \le 1$이다. 없으면 $g(s) = \rho(1) < 1$이다. 어느 쪽이든 (a)에 의해 $f(s) > s$이므로 $f(s) = s$인 $s \in [0, 1]$은 $1$뿐이다. 멸종 확률의 (2)에 의해 $q = 1$이고, 같은 항목의 (3)에 의해 $P_i(\text{멸종}) = 1^i = 1$이다.

**(2)** $m_\rho > 1$이면 $\rho(k) > 0$인 $k \ge 2$가 있다. 없으면 $m_\rho = \rho(1) \le 1$이기 때문이다. (d)에 의해 $g(s_1) > 1$인 $s_1 \in [0, 1)$이 있다. $g(0) = \sum_{k \ge 1} \rho(k) \le 1$이므로 $s_1 > 0$이다. $g(s) = \frac{1 - f(s)}{1 - s}$는 $[0, s_1]$에서 연속이므로(생성함수의 (3), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]) [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g(c) = 1$인 $c \in [0, s_1]$이 있다. (c)에 의해 $0 \le s < c$이면 $g(s) < 1$이고 $c < s < 1$이면 $g(s) > 1$이다. (a)에 의해 $[0, 1]$에서 $f(s) = s$인 것은 $c$와 $1$뿐이고, 가장 작은 것은 $c$이므로 $q = c < 1$이다. 부등식도 (a)에서 나온다. $i \ge 1$이면 $q^i \le q < 1$이다.

**(3)** $\rho(1) = 1$이면 $m_\rho = 1$이고 $f(s) = s$이다. 가장 작은 고정점은 $0$이다.

**(4)** $\rho(1) < 1$이고 $s \in [0, 1)$이라 하자. $s \le q$이면 생성함수의 (3)과 $f_n(q) = q$에 의해 $f_n(0) \le f_n(s) \le q$이고, $f_n(0)$이 $q$로 수렴하므로 $f_n(s)$도 $q$로 수렴한다([[squeeze-lemma]]). $q < s < 1$이라 하자. (1)에 의해 $m_\rho > 1$이고 (2)를 쓸 수 있다. $q \le t \le s$이면 $q = f(q) \le f(t) \le t \le s$이므로, $(f_n(s))$는 $[q, s]$ 안에서 늘지 않는 수열이고 [[monotone-convergence-theorem|단조수렴정리]]의 (2)에 의해 어떤 $L \in [q, s]$로 수렴한다. $f_{n+1}(s) = f(f_n(s))$와 $f$의 연속성에서 $f(L) = L$이고 $L \le s < 1$이므로 $L = q$이다.
:::

## 예시와 반례

:::example[두 가지 자손 분포]
$\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$이면 $m_\rho = \tfrac{7}{6} > 1$이고 $q = \tfrac{2}{3}$입니다. $\rho(0)$과 $\rho(2)$를 바꾸면 $m_\rho = \tfrac{5}{6}$이고 $q = 1$입니다. 자손이 두 명을 넘지 않으면 $m_\rho - 1 = \rho(2) - \rho(0)$이므로 (1), (2)는 $\rho(0)$과 $\rho(2)$를 견주는 것과 같습니다.
:::

:::example[평균이 무한해도 멸종할 수 있다]
$\rho(0) = \tfrac{1}{2}$이고 $k \ge 1$에서 $\rho(k) = \tfrac{1}{2k(k+1)}$이면 $m_\rho = \infty$이므로 $q < 1$이지만, $q \ge \rho(0) = \tfrac{1}{2}$입니다. $s = \tfrac{9}{10}$에서 $\sum_{k \ge 1} \tfrac{s^k}{k(k+1)}$의 처음 네 항의 합은 $0.679$보다 작고, 나머지의 합은 $s^5 \sum_{k \ge 5} \tfrac{1}{k(k+1)} = \tfrac{1}{5}s^5$ 이하여서 $0.119$보다 작습니다. 따라서 $f(\tfrac{9}{10}) < \tfrac{1}{2}(1 + 0.798) = 0.899 < \tfrac{9}{10}$이고, (2)에 의해 $q < \tfrac{9}{10}$입니다.
:::

:::counterexample[평균이 크면 잘 살아남는다는 추측]
$\rho(0) = \tfrac{9}{10}$, $\rho(20) = \tfrac{1}{10}$이면 $m_\rho = 2$입니다. 평균은 세대마다 두 배가 되지만 $q = f(q) = \tfrac{9}{10} + \tfrac{1}{10}q^{20} > \tfrac{9}{10}$이므로 한 명에서 시작한 집안은 열에 아홉 넘게 멸종합니다. $m_\rho > 1$은 살아남을 확률이 $0$이 아니라는 것만 말하고 그 크기는 말하지 않습니다.
:::

## 확인 질문

:::check[$m_\rho = 1$이고 $\rho(0) = 0$일 수 있는가?]
$\rho(1) = 1$일 때뿐입니다. $\rho(0) = 0$이면 $m_\rho - 1 = \sum_{k \ge 1} (k - 1)\rho(k)$이고, 이것이 $0$이려면 $k \ge 2$에서 $\rho(k) = 0$이어야 합니다. 그래서 (1)의 가정에서는 $\rho(0) > 0$입니다.
:::

:::check[$m_\rho > 1$이고 $q > 0$일 때, $n$이 크면 $f_n(\tfrac{1}{2})$과 $f_n(\tfrac{99}{100})$은 어떤가?]
(4)에 의해 둘 다 $q$로 갑니다. $0 < s < 1$이고 $k \ge 1$이면 $P_1(Z_n = k)\,s^k \le f_n(s) - f_n(0)$이고 오른쪽이 $0$으로 가므로, $n$세대의 크기가 정해진 자연수 $k$일 확률은 $0$으로 갑니다.
:::
