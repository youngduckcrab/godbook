---
title: 국소 극한 정리의 계산 예
title_en: Examples of the Local de Moivre–Laplace Theorem
aliases: [이항확률의 정규 밀도 어림의 예, 동전과 주사위의 국소 어림, examples of the local limit theorem, local normal approximation examples]
kind: proposition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 동전을 100번 던져 앞면이 50번, 55번 나올 확률과 주사위를 36번 던져 6이 8번 나올 확률에 드무아브르–라플라스 국소 극한 정리의 명시적 어림을 써서, 확률과 φ(x)/√(npq) 의 비의 로그가 각각 1/150, 38/75, 137/150 이하라는 것을 보이고, 실제 값과 견준다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, natural-logarithm, exponential-function, binomial-distribution, standard-normal-density, local-de-moivre-laplace-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Approximating Binomial Distributions 의 Example 9.1 과 그 뒤 문단 (p.329, prob.txt 줄 16628–16674); 9.1절 연습문제 2 (p.338, 줄 17060–17066), 12 (p.339, 줄 17123–17125); 3.2절 Combinations, Example 3.9 뒤 문단과 Table 3.8 (p.98–99, 줄 5052–5075)"
    checked: original
    note: "출처 Example 9.1(p.329)은 동전 100번에 앞면이 55번 나올 확률을 φ(1)/5 = .0484 로 어림하고 실제 값은 넷째 자리까지 .0485 라고 적는다. 이것이 예시 '$100$번 던져 앞면이 $55$번'이다. 그 뒤 문단은 프로그램 CLTBernoulliLocal 로 두 예를 돌려, 동전 100번에 앞면 50번은 어림 .0798, 실제 .0796 이라고 적고(예시 '$100$번 던져 앞면이 $50$번'), 주사위 36번에 6이 8번은 'the estimate is .1093, while the actual value, to four decimal places, is .1196' 이라고 적는다(예시 '주사위 $36$번에 $6$이 $4$번과 $8$번'). 다시 계산하면 어림 φ(2/√5)/√5 는 0.119593… 이고 실제 값 b_{36,1/6}(8) 은 0.109292… 이므로, 출처는 이 예의 두 값을 서로 바꿔 적었다. 출처는 어림을 기호 ∼ 와 넷째 자리까지의 값으로만 견주고, 이 항목의 (1)–(3)은 국소 극한 정리의 (1)로 비의 로그의 범위를 상수로 준다. 출처 9.1절 연습문제 2(p.338)는 공정한 동전 200번에서 P(S_200 = 100), P(S_200 = 90), P(S_200 = 80) 을 어림하라고 묻는데, 확인 질문 '$n = 400$, $p = 1/2$, $k = 210$에서 국소 극한 정리의 (1)의 오른쪽은 얼마인가?'처럼 한 점의 확률을 φ(x_k)/√(npq) 와 견주는 문제이다. 같은 확인 질문의 동전 400번은 연습문제 12(p.339)와 같은 n, p 이다(연습문제 12 는 구간의 확률을 묻는다). 확인 질문 '$b_{100,1/2}(50) < 1/10$임을 (1)로 말할 수 있는가?'의 확률은 출처 Table 3.8(p.99)의 k = 50 칸 .0796 이고, 출처는 그 앞 문단에서 이것이 가장 가능성 높은 결과이지만 약 .08 이라고 적는다(p.98). 반례 '주사위 $36$번에 $6$이 한 번도 나오지 않을 때'는 출처 p.329 의 주사위 36번 예와 같은 n, p 이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 예의 어림 상수와 G-S 주사위 예의 값을 다시 계산"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이며, 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. 다음이 성립한다.

1. (동전 $100$번에 앞면 $50$번) 
   $$
   \Bigl|\ln\frac{5\,b_{100,1/2}(50)}{\varphi(0)}\Bigr| \le \frac{1}{150}
   $$
   이다.
2. (동전 $100$번에 앞면 $55$번)
   $$
   \Bigl|\ln\frac{5\,b_{100,1/2}(55)}{\varphi(1)}\Bigr| \le \frac{38}{75}
   $$
   이다.
3. (주사위 $36$번에 $6$이 $4$번, $8$번) $k = 4$와 $k = 8$에서
   $$
   \Bigl|\ln\frac{\sqrt5\,b_{36,1/6}(k)}{\varphi(2/\sqrt5)}\Bigr| \le \frac{137}{150}
   $$
   이다.
:::

:::english
The binomial distribution $b_{n,p}$, the standard normal density $\varphi(x)$ and the natural logarithm $\ln$ are as in their entries. The following hold.

1. (Fifty heads in $100$ tosses)
   $$
   \Bigl|\ln\frac{5\,b_{100,1/2}(50)}{\varphi(0)}\Bigr| \le \frac{1}{150}.
   $$
2. (Fifty-five heads in $100$ tosses)
   $$
   \Bigl|\ln\frac{5\,b_{100,1/2}(55)}{\varphi(1)}\Bigr| \le \frac{38}{75}.
   $$
3. (Four or eight sixes in $36$ rolls) For $k = 4$ and $k = 8$,
   $$
   \Bigl|\ln\frac{\sqrt5\,b_{36,1/6}(k)}{\varphi(2/\sqrt5)}\Bigr| \le \frac{137}{150}.
   $$
:::

## 직관

[[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (1)은 $\sqrt{npq}\,b_{n,p}(k)$와 $\varphi(x_k)$의 비의 로그를 $n$, $p$, $x_k$만으로 정해지는 수 이하로 누릅니다. 이 항목은 그 수를 구체적인 세 경우에 계산합니다. 그 수는 증명에서 각 덩어리를 넉넉하게 어림해 얻은 것이므로, 실제 비는 그보다 훨씬 $1$에 가까울 수 있습니다. 아래 예시에서 정리가 보장하는 범위와 직접 계산한 값을 나란히 적습니다.

## 증명

:::idea
각 경우에 $s = \sqrt{npq}$와 $x_k$를 구하고, $2|x_k| \le s$를 확인한 뒤 국소 극한 정리의 (1)의 오른쪽을 계산한다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 제곱근은 [[square-root-exists]]의 것이다. 세 경우 모두 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (1)을 쓴다. 그 항목처럼 $s = \sqrt{npq}$, $x_k = (k - np)/s$로 둔다.

**(1)과 (2).** $n = 100$, $p = q = 1/2$이면 $npq = 25$이므로 $s = 5$이다. $k = 50$이면 $x_{50} = 0$이고 $2|x_{50}| = 0 \le 5$이므로, (1)의 오른쪽은 $0 + 1/(6 \cdot 25) = 1/150$이다. $k = 55$이면 $x_{55} = 5/5 = 1$이고 $2|x_{55}| = 2 \le 5$이므로, (1)의 오른쪽은
$$
\frac{\frac32 + 1}{5} + \frac{1}{150} = \frac{75 + 1}{150} = \frac{38}{75}
$$
이다.

**(3).** $n = 36$, $p = 1/6$, $q = 5/6$이면 $np = 6$, $npq = 5$이므로 $s = \sqrt5$이다. $k = 8$이면 $x_8 = 2/\sqrt5$이고, $k = 4$이면 $x_4 = -2/\sqrt5$이다. 두 경우 모두 $|x_k| = 2/\sqrt5$이고 $2|x_k| = 4/\sqrt5 \le \sqrt5$이다($4 \le 5$). $|x_k|^3 = 8/(5\sqrt5)$이므로 (1)의 오른쪽은
$$
\begin{aligned}
&\frac{1}{\sqrt5}\Bigl(\frac{12}{5\sqrt5} + \frac{2}{\sqrt5}\Bigr) + \frac{1}{30} \\
&\quad = \frac{12}{25} + \frac{2}{5} + \frac{1}{30} = \frac{137}{150}
\end{aligned}
$$
이다. [[standard-normal-density|표준정규 밀도함수]]의 (1)에 의해 $\varphi(-2/\sqrt5) = \varphi(2/\sqrt5)$이므로 두 경우의 분모는 같다.
:::

## 예시와 반례

:::example[$100$번 던져 앞면이 $55$번]
Grinstead 와 Snell 의 예입니다. 어림 $\varphi(1)/5$는 $0.048394\ldots$이고 실제 값 $b_{100,1/2}(55)$는 $0.048474\ldots$입니다. 비 $5\,b_{100,1/2}(55)/\varphi(1)$의 로그는 계산하면 $0.00165\ldots$입니다. (2)가 보장하는 것은 그 로그가 $38/75 = 0.5066\ldots$ 이하라는 것, 곧 비가 $\exp(-38/75) = 0.6025\ldots$와 $\exp(38/75) = 1.6597\ldots$ 사이라는 것뿐입니다. 정리의 상수는 넉넉하고, 실제 일치는 그보다 훨씬 좋습니다.
:::

:::example[$100$번 던져 앞면이 $50$번]
어림 $\varphi(0)/5$는 $0.079788\ldots$이고 실제 값 $b_{100,1/2}(50)$은 $0.079589\ldots$이며, 비의 로그는 $-0.0025\ldots$입니다. (1)은 $x_{50} = 0$이어서 오른쪽이 $1/150$밖에 되지 않으므로
$$
\begin{aligned}
&0.079258\ldots \\
&\quad = \frac{\varphi(0)}{5}\exp\Bigl(-\frac{1}{150}\Bigr) \\
&\quad \le b_{100,1/2}(50) \\
&\quad \le \frac{\varphi(0)}{5}\exp\Bigl(\frac{1}{150}\Bigr) \\
&\quad = 0.080322\ldots
\end{aligned}
$$
이라는 쓸모 있는 범위를 줍니다.
:::

:::example[주사위 $36$번에 $6$이 $4$번과 $8$번]
두 경우 모두 $|x_k| = 2/\sqrt5 = 0.8944\ldots$이므로 어림은 같은 수 $\varphi(2/\sqrt5)/\sqrt5 = 0.119593\ldots$입니다. 실제 값은 $b_{36,1/6}(8) = 0.109292\ldots$, $b_{36,1/6}(4) = 0.132968\ldots$이어서, 비의 로그는 $-0.0901\ldots$과 $0.1060\ldots$입니다. $p = 1/6$이면 이항확률이 $np = 6$의 양쪽에서 대칭이 아니므로, $\varphi$의 대칭인 어림이 한쪽은 크게, 다른 쪽은 작게 잡습니다. 두 로그 모두 (3)의 $137/150 = 0.9133\ldots$보다 작습니다. Grinstead 와 Snell 은 $k = 8$의 어림을 $.1093$, 실제 값을 $.1196$으로 적었는데, 위 계산으로 보면 두 값이 서로 바뀌어 있습니다.
:::

:::counterexample[주사위 $36$번에 $6$이 한 번도 나오지 않을 때]
$k = 0$이면 $x_0 = -6/\sqrt5 = -2.683\ldots$이고 $2|x_0| = 5.366\ldots > \sqrt5$이므로 국소 극한 정리의 (1)의 가정을 어깁니다. 실제 값 $b_{36,1/6}(0) = (5/6)^{36} = 0.001410\ldots$과 어림 $\varphi(x_0)/\sqrt5 = 0.004874\ldots$은 세 배 넘게 차이가 나고, 비의 로그는 $-1.239\ldots$입니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 이 어림을 동전과 주사위의 예에 쓰고, 실제 값과 넷째 자리까지 견줍니다. 이 강의는 같은 예에서 정리가 상수로 보장하는 범위와 계산한 값을 구별해 적습니다.

## 확인 질문

:::check[$n = 400$, $p = 1/2$, $k = 210$에서 국소 극한 정리의 (1)의 오른쪽은 얼마인가?]
$npq = 100$이므로 $s = 10$이고 $x_{210} = 10/10 = 1$입니다. $2|x_{210}| = 2 \le 10$이므로 (1)을 쓸 수 있고, 오른쪽은 $(\frac32 + 1)/10 + 1/600 = 151/600 = 0.2516\ldots$입니다. 같은 $x = 1$인 (2)의 $38/75$보다 작은데, 오른쪽의 모든 항이 $s$로 나뉘어 있기 때문입니다. 계산하면 실제 비의 로그는 $0.000416\ldots$입니다.
:::

:::check[$b_{100,1/2}(50) < 1/10$임을 (1)로 말할 수 있는가?]
말할 수 있습니다. (1)에 의해 $b_{100,1/2}(50) \le \frac{\varphi(0)}{5}\exp\bigl(\frac{1}{150}\bigr)$입니다. $3 < \pi$이므로 $2\pi > 6 > 2.4^2$이어서 $\varphi(0) = 1/\sqrt{2\pi} < 1/2.4$이고, 지수함수의 성질 $\exp(t) \le (1 - t)^{-1}$($t < 1$)에서 $\exp(1/150) \le 150/149$입니다. 따라서 오른쪽은 $\frac{1}{12} \cdot \frac{150}{149} = \frac{25}{298}$보다 작고, $25/298 < 1/10$입니다.
:::
