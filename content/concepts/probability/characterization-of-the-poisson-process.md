---
title: 포아송 과정의 특성화
title_en: Characterization of the Poisson Process
aliases: [포아송 과정의 공리적 정의, 독립인 정상 증분, axioms of the Poisson process, stationary independent increments]
kind: theorem
field: probability
msc: ["60G55", "60G51"]
level: undergrad
summary: "횟수를 세는 과정에서 겹치지 않는 시간의 횟수가 서로 독립이고, 횟수의 분포가 시간의 길이에만 달려 있으며, 아주 짧은 시간에 둘 이상 일어나는 일이 드물면 포아송 과정임을 증명한다. 포아송분포는 가정하지 않고 결론으로 얻으며, 세 조건을 하나씩 뺀 반례를 든다."
requires: [poisson-process, arrival-times-of-a-poisson-process, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, number-of-subsets-of-given-size, poisson-distribution, exponential-function, laws-of-exponential-function, natural-logarithm, nth-root, squeeze-lemma]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "5.1절 Construction par la fonction de comptage, Définition 5.1.1 (p.76), Théorème 5.1.3과 그 증명 (pp.77–78); 5.3절의 1번 (p.80)"
    checked: original
    note: "출처는 서로소인 구간의 독립, 길이에만 달린 분포, 유한한 기댓값, 양의 확률로 일어난다는 것, 두 번 이상 일어날 확률이 길이보다 빨리 작아진다는 것을 가정해 포아송분포를 얻는다. 이 항목은 기댓값에 관한 가정을 두지 않고, 비율을 한 단위 시간에 아무 일도 일어나지 않을 확률의 로그로 정한다. 증명은 출처와 같이 시간을 칸으로 나누지만, 이항분포의 극한을 계산하는 대신 이미 만든 포아송 과정에 같은 칸 나누기를 한 것과 견준다. 5.3절의 1번은 비율이 시간에 따라 변하는 포아송 과정이고, 반례 '(b)가 빠지면'의 과정이 그 한 예이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.1절 The Poisson process, Definition 5.1.2 (pp.65–66), Theorem 5.1.3과 그 증명 (p.66); 5.4절 Exercise 5.4, 5.5 (p.81)"
    checked: original
    note: "Definition 5.1.2 는 길이 s 인 짧은 시간의 증분이 0, 1, 2 이상일 확률을 O(s^2) 까지 가정하고, Theorem 5.1.3 의 증명은 N_t = j 일 확률들이 만족하는 미분방정식을 얻어 포아송분포가 그 해임을 적는다. 반례 '(a)가 빠지면'은 비율이 두 값 가운데 하나인 Exercise 5.5 의 과정과, '(b)가 빠지면'은 비율이 시간에 따라 변하는 Exercise 5.4 의 과정과 같은 종류이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, 좌표, $\mathcal{C}_{T,S}$ 위의 확률은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 유한 시각의 함수가 서로 독립이라는 것은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $P_{\lambda,\mathcal{T}}$는 [[poisson-process|포아송 과정]], 이진 시각의 집합 $D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$는 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이다.

$P$를 $\mathcal{C}_{D,\mathbb{Z}_{\ge 0}}$ 위의 확률이라 하고 시각 $t \in D$의 좌표를 $N_t$로 쓴다. 다음 세 조건을 생각한다.

- (a) $D$의 모든 원소 $0 = t_0 < t_1 < \dots < t_n$에서($n \ge 1$) $N_{t_1} - N_{t_0}, \dots, N_{t_n} - N_{t_{n-1}}$은 서로 독립이다.
- (b) $D$의 모든 원소 $s \le t$와 모든 정수 $a$에서 $P(N_t - N_s = a) = P(N_{t-s} = a)$이다. 특히 $s = t$, $a = 0$으로 두면 $P(N_0 = 0) = 1$이다.
- (c) $m$이 커질 때 $2^m\,P(N_{2^{-m}} \ge 2)$는 $0$으로 수렴한다.

다음이 성립한다.

1. (특성화) $P$가 (a)–(c)를 만족하면 $P(N_1 = 0) > 0$이고, $\lambda = -\ln P(N_1 = 0)$으로 두면 $\lambda \ge 0$이고 $P = P_{\lambda,D}$이다. 곧 $(N_t)_{t \in D}$는 비율이 $\lambda$인 포아송 과정이다. $\lambda = 0$인 것은 정확히 $P(N_1 = 0) = 1$일 때이다.
2. (거꾸로) $\lambda \ge 0$이면 $P_{\lambda,D}$는 (a)–(c)를 만족한다.
3. (비율은 하나) $\lambda, \mu \ge 0$이고 $P_{\lambda,D} = P_{\mu,D}$이면 $\lambda = \mu$이다.
:::

:::english
The path space $S^T$, coordinates and probabilities on $\mathcal{C}_{T,S}$ are as in the entry on path space over countably many times; mutual independence of functions of finitely many times as in the entry on expectation on a path space; and "almost surely" as in the entry on events with determined probability. $P_{\lambda,\mathcal{T}}$ is as in the entry on the Poisson process, and the set $D = \{k/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$ of dyadic times as in the entry on jumps and arrival times of a Poisson process. $\ln$ is the natural logarithm.

Let $P$ be a probability on $\mathcal{C}_{D,\mathbb{Z}_{\ge 0}}$, and write $N_t$ for the coordinate at time $t \in D$. Consider the following three conditions.

- (a) For all elements $0 = t_0 < t_1 < \dots < t_n$ of $D$ ($n \ge 1$), $N_{t_1} - N_{t_0}, \dots, N_{t_n} - N_{t_{n-1}}$ are mutually independent.
- (b) $P(N_t - N_s = a) = P(N_{t-s} = a)$ for all elements $s \le t$ of $D$ and all integers $a$. In particular, taking $s = t$ and $a = 0$, $P(N_0 = 0) = 1$.
- (c) $2^m\,P(N_{2^{-m}} \ge 2)$ converges to $0$ as $m$ grows.

The following hold.

1. (Characterization) If $P$ satisfies (a)–(c), then $P(N_1 = 0) > 0$, and putting $\lambda = -\ln P(N_1 = 0)$ we have $\lambda \ge 0$ and $P = P_{\lambda,D}$. That is, $(N_t)_{t \in D}$ is a Poisson process with rate $\lambda$. We have $\lambda = 0$ exactly when $P(N_1 = 0) = 1$.
2. (Converse) If $\lambda \ge 0$, then $P_{\lambda,D}$ satisfies (a)–(c).
3. (The rate is unique) If $\lambda, \mu \ge 0$ and $P_{\lambda,D} = P_{\mu,D}$, then $\lambda = \mu$.
:::

## 직관

포아송 과정을 정할 때 우리는 횟수가 포아송분포를 따른다고 처음부터 적어 넣었습니다. 왜 하필 그 분포일까요? 이 항목이 답입니다. 손님들이 서로 상관없이 오고((a)), 어느 때나 붐비는 정도가 같고((b)), 둘이 한꺼번에 들어오지 않으면((c)) 다른 분포는 나올 수 없습니다. 상황을 말로 적은 조건에서 식이 하나로 정해집니다.

까닭은 이렇습니다. 시간을 아주 짧은 칸으로 나누면 (c)에 의해 칸마다 손님이 없거나 한 명입니다. (a)와 (b)에 의해 칸들은 앞면의 확률이 같은 동전을 독립으로 던진 것과 같습니다. 그러니 횟수의 확률은 동전의 앞면의 확률만으로 정해집니다. 그 확률은 한 단위 시간에 아무도 오지 않을 확률에서 거꾸로 구할 수 있습니다. 칸 $2^m$개가 모두 비어야 하므로 한 칸이 빌 확률은 그 $2^m$제곱근입니다.

그래서 이 과정 전체를 정하는 수는 $P(N_1 = 0)$ 하나입니다.

## 증명

:::idea
아무 일도 없을 확률은 시간을 이을 때 곱해지므로 $\exp(-\lambda t)$ 꼴이다. 그러면 폭 $2^{-m}$의 칸이 차 있을 확률이 정해지고, 찬 칸의 개수의 확률도 정해진다. (c)는 찬 칸의 개수와 횟수가 다를 확률이 $0$으로 감을 준다. 진짜 포아송 과정에서도 찬 칸의 개수의 확률이 같으므로 두 횟수의 분포가 같다.
:::

:::hint
$P(N_1 = 0) = 0$이라면 폭 $2^{-m}$의 칸이 빌 확률도 $0$이다. 그러면 $N_1$은 얼마 이상인가?
:::

:::hint
$N_t \ne Z$($Z$는 $0$에서 $t$까지의 찬 칸의 개수)이려면 어떤 칸의 증분이 $2$ 이상이어야 한다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[poisson-process|포아송 과정]]의 번호를 "경로 공간의 (n)", "과정의 (n)"으로 인용한다. $\psi_a$는 [[poisson-distribution|포아송분포]]이다.

**(2)** (a)와 (b)는 과정의 (2)의 (i)이다($N_{t-s}$는 거의 확실히 $N_{t-s} - N_0$이고, $a < 0$이면 양쪽이 $0$이다). 과정의 (2)의 (ii)에 의해 $2^m P(N_{2^{-m}} \ge 2) \le \tfrac{1}{2}\lambda^2 2^{-m}$이므로 (c)가 성립한다.

**(3)** $P_{\lambda,D}(N_1 = 0) = \exp(-\lambda)$이고 $\exp$는 단사이다([[exponential-function|지수함수]]의 (2)).

**(1)** *아무 일도 없을 확률.* $t \in D$에 대하여 $\varphi(t) = P(N_t = 0)$이라 하자. (b)에 의해 모든 증분은 거의 확실히 $0$ 이상이다. $N_{t-s}$의 값이 $0$ 이상이기 때문이다. $s, t \in D$이면 $P(N_0 = 0) = 1$이므로 거의 확실히 $N_{s+t} = (N_s - N_0) + (N_{s+t} - N_s)$이고, 두 항이 모두 $0$ 이상이므로 합이 $0$인 것은 둘 다 $0$일 때이다. (a)와 (b)에 의해
$$
\varphi(s + t) = \varphi(s)\,\varphi(t)
$$
이다($s = 0$이거나 $t = 0$이면 $\varphi(0) = 1$에서 나온다). 따라서 $k, m \in \mathbb{Z}_{\ge 0}$에서 $\varphi(k2^{-m}) = \varphi(2^{-m})^k$이다.

$\varphi(1) = 0$이라 해 보자. $\varphi(2^{-m})^{2^m} = 0$이므로 모든 $m$에서 $\varphi(2^{-m}) = 0$이고, (b)에 의해 $0$에서 $1$까지의 폭 $2^{-m}$인 칸 $2^m$개의 증분은 거의 확실히 모두 $1$ 이상이다. 따라서 모든 $m$에서 $P(N_1 \ge 2^m) = 1$이다. 그러면 모든 $a \in \mathbb{Z}_{\ge 0}$에서 $a < 2^m$인 $m$을 잡아 $P(N_1 = a) = 0$인데, 이 확률들의 합은 $1$이므로 모순이다. 그러므로 $0 < \varphi(1) \le 1$이고 $\lambda = -\ln \varphi(1) \ge 0$이다([[natural-logarithm|자연로그]]의 (1), (3)). 또 $\exp(-\lambda) = \varphi(1)$이다(지수함수의 (1)). $\lambda = 0$인 것은 정확히 $\varphi(1) = 1$일 때이다. $\varphi(2^{-m})$은 $0$ 이상이고 $2^m$제곱이 $\varphi(1) = \exp(-\lambda)$이며, $\exp(-\lambda 2^{-m})$도 그러하므로([[laws-of-exponential-function]]의 (3)) $n$제곱근의 유일성([[nth-root]]의 (1))에 의해
$$
\varphi(2^{-m}) = \exp(-\lambda 2^{-m}) \qquad (*)
$$
이다.

*찬 칸의 개수.* $t \in D$, $t > 0$이라 하고 $2^m t$가 정수인 $m$을 생각하자. 그런 $m$은 어떤 $m_0$ 이상의 모든 정수를 포함한다. $K = 2^m t$로 두고, $1 \le k \le K$ 가운데 $N_{k2^{-m}} - N_{(k-1)2^{-m}} \ge 1$인 $k$의 개수를 $Z_m$이라 하자. (a), (b), $(*)$에 의해 칸이 차 있는 사건들은 서로 독립이고 확률은 $1 - \exp(-\lambda 2^{-m})$이므로, $q = \exp(-\lambda 2^{-m})$으로 쓰면 $j \in \mathbb{Z}_{\ge 0}$에서
$$
P(Z_m = j) = C(K, j)\,(1 - q)^j q^{K-j}
$$
이다($j > K$이면 $0$. 꼭 $j$개의 칸이 차 있는 방법이 [[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (1)에 의해 $C(K, j)$가지이다). 오른쪽은 $\lambda$, $t$, $m$, $j$만으로 정해진다. 이 수를 $\beta_m(j)$라 하자.

거의 확실히 $N_t$는 $K$개의 증분의 합이고 증분은 모두 $0$ 이상이므로, $N_t \ne Z_m$이면 어떤 칸의 증분이 $2$ 이상이다. (b)에 의해
$$
\begin{aligned}
&P(N_t \ne Z_m) \le K\,P(N_{2^{-m}} \ge 2) \\
&\quad = t \cdot 2^m P(N_{2^{-m}} \ge 2)
\end{aligned}
$$
이고 (c)에 의해 오른쪽은 $0$으로 수렴한다. $|P(N_t = j) - P(Z_m = j)| \le P(N_t \ne Z_m)$이므로 $\beta_m(j)$는 $m$이 커질 때 $P(N_t = j)$로 수렴한다([[squeeze-lemma]]).

*견주기.* (2)에 의해 $P_{\lambda,D}$도 (a)–(c)를 만족하고 $P_{\lambda,D}(N_1 = 0) = \exp(-\lambda)$이므로, 같은 $\lambda$로 위의 논의가 모두 성립한다. 따라서 같은 $\beta_m(j)$가 $P_{\lambda,D}(N_t = j) = \psi_{\lambda t}(j)$로도 수렴한다. 극한은 하나이므로 모든 $t \in D$와 $j \in \mathbb{Z}_{\ge 0}$에서
$$
P(N_t = j) = \psi_{\lambda t}(j)
$$
이다($t = 0$이면 $P(N_0 = 0) = 1$이다). $0 = t_0 < t_1 < \dots < t_n$이 $D$의 원소이고 $k_1, \dots, k_n \in \mathbb{Z}_{\ge 0}$이면 (a)와 (b)에 의해 모든 $i$에서 $N_{t_i} - N_{t_{i-1}} = k_i$일 확률은 $\prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}(k_i)$이다. $P(N_0 = 0) = 1$이므로 과정의 (2)의 (iii)에 의해 $(N_t)_{t \in D}$는 비율이 $\lambda$인 포아송 과정이고, 과정의 (1)에 의해 $P = P_{\lambda,D}$이다.
:::

## 예시와 반례

:::example[비율을 재는 방법]
전화가 걸려 오는 일이 세 조건을 만족한다고 믿을 만하다고 합시다. 여러 날을 살펴보니 한 시간 동안 한 통도 오지 않는 일이 열 번에 한 번꼴이었다면 $\lambda = -\ln 0.1 \approx 2.303$입니다. 그러면 한 시간에 꼭 두 통이 올 확률은 $\psi_{\lambda}(2) = 0.1 \cdot \tfrac{\lambda^2}{2} \approx 0.265$라고 셈할 수 있습니다. 두 통이 오는 일을 세어 본 적이 없어도 됩니다.
:::

:::counterexample[(c)가 빠지면]
비율이 $\lambda > 0$인 포아송 과정 $(N_t)$에 대하여 $M_t = 2N_t$의 확률은 (a)와 (b)를 만족합니다. 그러나 $2^m P(M_{2^{-m}} \ge 2) = 2^m(1 - \exp(-\lambda 2^{-m}))$은 $\lambda$로 수렴하므로 (c)를 어기고, $M_1$은 홀수가 되지 않으므로 포아송 과정이 아닙니다.
:::

:::counterexample[(b)가 빠지면]
$(N_t)$가 비율이 $1$인 포아송 과정이고 $M_t = N_{t^2}$이라 합시다. $t \in D$이면 $t^2 \in D$입니다. 시간이 갈수록 붐비는 가게입니다. (a)는 그대로이고, $P(M_{2^{-m}} \ge 2) \le \tfrac{1}{2}(2^{-2m})^2$이므로 (c)도 성립합니다. 그러나 $P(M_1 = 0) = e^{-1}$이고 $P(M_2 - M_1 = 0) = e^{-3}$이므로 (b)를 어깁니다.
:::

:::counterexample[(a)가 빠지면]
비율을 공정한 동전으로 $1$과 $3$ 가운데 골라 그 비율의 포아송 과정을 따르게 하면, 곧 $P = \tfrac{1}{2}P_{1,D} + \tfrac{1}{2}P_{3,D}$이면 (b)와 (c)는 두 확률에서 물려받습니다. 그러나 $P(N_1 = 0,\ N_2 - N_1 = 0) = \tfrac{1}{2}(e^{-2} + e^{-6}) \approx 0.069$이고 $\bigl(\tfrac{1}{2}(e^{-1} + e^{-3})\bigr)^2 \approx 0.044$이므로 (a)를 어깁니다.
:::

## 확인 질문

:::check[처음부터 $1$이나 $0$으로 저마다 확률 $\tfrac{1}{2}$씩 시작하고 그 뒤로 움직이지 않는 과정은 어느 조건을 어기는가?]
(b)입니다. $s = t$, $a = 0$에서 왼쪽은 $P(N_t - N_t = 0) = 1$이고 오른쪽은 $P(N_0 = 0) = \tfrac{1}{2}$입니다. 증분이 언제나 $0$이므로 (a)는 성립합니다. $P(N_{2^{-m}} \ge 2) = 0$이므로 (c)도 성립합니다.
:::

:::check[(c) 대신 $P(N_{2^{-m}} \ge 2)$가 $0$으로 수렴한다고만 하면 충분한가?]
충분하지 않습니다. 두 배한 과정 $M_t = 2N_t$에서도 $P(M_{2^{-m}} \ge 2) = 1 - \exp(-\lambda 2^{-m})$은 $0$으로 수렴합니다. 칸의 수가 $2^m$에 비례해 늘어나므로, 모든 칸을 더해도 작으려면 칸 하나의 확률이 $2^{-m}$보다 빨리 작아져야 합니다.
:::
