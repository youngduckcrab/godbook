---
title: "분할의 개수의 로그의 크기"
title_en: "Logarithmic Growth of the Partition Numbers"
aliases: ["분할의 수의 로그의 크기", "ln pt(n) 의 크기", "logarithmic asymptotics of p(n)"]
kind: theorem
field: combinatorics
msc: ["11P82", "05A16"]
level: undergrad
summary: "n 의 분할의 개수의 자연로그를 √n 으로 나눈 수가 π√(2/3) 로 수렴한다는 것을, 분할의 생성함수의 값에서 큰 항이 몰려 있는 자리를 어림하여 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, factorial-from-zero, archimedean-property, geometric-series, sum-of-a-series, series-indexed-from-zero, linearity-and-order-of-finite-sums, limit-of-sequence, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, exponential-power-series, definition-of-pi, trigonometric-values-and-pi-estimates, partition-generating-function, elementary-bounds-for-partition-numbers, upper-bound-for-partition-numbers, growth-of-partition-generating-function]
proof: full
sources:
  - ref: nathanson-erdos-partitions
    loc: "1 Asymptotic formulas for partition functions, (1)과 (2), p. 1; Theorem 3과 그 뒤, p. 13"
    checked: original
    note: "(3)이 출처의 (2)이다. 출처는 에르되시의 방법으로 합동류에 속하는 항만 쓰는 분할에 대한 일반형(Theorem 3)을 증명하고, 증명은 np(n)의 등식에 대한 귀납이다. 이 항목의 증명은 생성함수의 값에서 √m 이 어느 범위에 있는 항이 큰지를 어림하는 다른 길이다."
  - ref: cohen-antonir-shapira-hardy-ramanujan
    loc: "1.1 Historical perspective, (2), p. 2"
    checked: original
    note: "출처는 하디와 라마누잔이 초등적인 방법으로 2√n ≤ log p(n) ≤ √(8n) 을 얻었다고 적고, (3)의 극한을 식 (2)로 적는다. 에르되시가 분할의 개수의 점화식에 대한 귀납으로 (2)를 증명했다는 것도 적는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.5 References, (169), p. 273"
    checked: original
    note: "역사와 맥락에 적은 점근식이다. 출처도 진술만 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]], $\ln$은 [[natural-logarithm|자연로그]], $\pi$는 [[definition-of-pi|원주율]]이다. $c = \pi\sqrt{\frac{2}{3}}$으로 둔다. 다음이 성립한다.

1. (위에서) 모든 자연수 $n$에서 $\ln \operatorname{pt}(n) \le c\sqrt{n}$이다.
2. (아래에서) 모든 양의 실수 $\delta$에 대하여 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$에서
   $$
   \ln \operatorname{pt}(n) \ge (c - \delta)\sqrt{n}
   $$
   이다.
3. (극한) 다음이 성립한다.
   $$
   \lim_{n \to \infty} \frac{\ln \operatorname{pt}(n)}{\sqrt{n}} = \pi\sqrt{\frac{2}{3}}
   $$
:::

:::english
$\operatorname{pt}(n)$ is the number of partitions of $n$, $\ln$ is the natural logarithm and $\pi$ is the circle constant. Put $c = \pi\sqrt{\frac{2}{3}}$. The following hold.

1. (From above) For every natural number $n$, $\ln \operatorname{pt}(n) \le c\sqrt{n}$.
2. (From below) For every positive real number $\delta$ there is a natural number $N$ such that for every natural number $n \ge N$
   $$
   \ln \operatorname{pt}(n) \ge (c - \delta)\sqrt{n} .
   $$
3. (Limit) The following holds.
   $$
   \lim_{n \to \infty} \frac{\ln \operatorname{pt}(n)}{\sqrt{n}} = \pi\sqrt{\frac{2}{3}}
   $$
:::

## 직관

상한은 이미 있습니다. 남은 것은 $\operatorname{pt}(n)$이 상한보다 너무 작지 않다는 것입니다. 앞 항목은 급수 $\sum_{m \ge 0} \operatorname{pt}(m)\exp(-tm)$의 값이 얼마나 큰지를 아래에서도 어림했습니다. 값이 크면 어떤 항은 커야 합니다. 어느 항이 큰지 알면 그 자리의 $\operatorname{pt}(m)$이 크다는 것을 알게 됩니다.

상한 $\operatorname{pt}(m) \le \exp(c\sqrt{m})$을 쓰면 $m$번째 항은 $\exp(c\sqrt{m} - tm)$ 이하입니다. 이 지수는 $\sqrt{m}$의 이차식이고 $\sqrt{m} = \frac{c}{2t}$에서 가장 큽니다. 거기서 멀어지면 항이 빠르게 작아집니다. 그래서 $\sqrt{m}$이 $\frac{c}{2t}$에서 멀리 떨어진 항은 모두 더해도 전체의 절반이 되지 않습니다. 나머지 절반은 $\sqrt{m}$이 $\frac{c}{2t}$에 가까운 항들이 맡습니다.

$n$이 주어졌을 때 $t$를 잘 고르면 큰 항들이 $n$ 바로 아래에 모입니다. $\operatorname{pt}(m) \le \operatorname{pt}(n)$이므로 그 항들에서 $\operatorname{pt}(m)$을 $\operatorname{pt}(n)$으로 바꾸면 $\operatorname{pt}(n)$의 아래 어림이 나옵니다.

## 증명

:::idea
$\sqrt{n}$이 가장 큰 항의 자리보다 $1 + \varepsilon$배만큼 크도록 $t$를 고른다. $m > n$인 항과 $\sqrt{m}$이 작은 항의 합은 전체의 절반 이하이고, 남은 항에서 $\operatorname{pt}(m) \le \operatorname{pt}(n)$을 쓴다.
:::

:::hint
$s = \frac{c}{2t}$, $E = ts^2$이면 $c\sqrt{m} - tm = E - t(\sqrt{m} - s)^2$이다.
:::

:::hint
$m > n$이면 $\sqrt{m} - s$는 $\sqrt{m}$의 일정한 비율보다 크다. 그래서 그런 항의 합은 등비급수로 어림된다.
:::

:::hint
마지막에는 $\exp(b\sqrt{n})$이 $n^2$의 상수배보다 커지는 $n$을 $y^5/120 \le \exp(y)$로 찾는다.
:::

:::proof
**1의 증명.** [[upper-bound-for-partition-numbers|분할의 개수의 상한]]의 (3)에서 $\operatorname{pt}(n) \le \exp(c\sqrt{n})$이다. $\operatorname{pt}(n) \ge 1$이므로 양쪽에 $\ln$을 쓴다.

**2의 증명.** 먼저 $c$를 어림한다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에서 $3 < \pi < \frac{16}{5}$이고 $c^2 = \frac{2\pi^2}{3}$이므로 $6 < c^2 < 9$이다. 따라서 $2 < c < 3$이다. 또 $\frac{c^2}{4} = \frac{\pi^2}{6}$이다.

**수를 정한다.** $\delta > 0$에 대하여
$$
\begin{aligned}
\varepsilon &= \min\Bigl\{ \frac{1}{2}, \frac{\delta}{4c} \Bigr\}, \\
\kappa &= \Bigl( \frac{\varepsilon}{1 + \varepsilon} \Bigr)^2, \\
b &= \frac{2\varepsilon^2}{3}, \\
B &= 2\exp\Bigl(\frac{5}{2}\Bigr)\Bigl( 2 + \frac{1}{\kappa} \Bigr)
\end{aligned}
$$
로 둔다. 모두 양수이고 $\delta$만으로 정해진다. $n$이 자연수일 때
$$
\begin{aligned}
s &= \frac{\sqrt{n}}{1 + \varepsilon}, \\
t &= \frac{c}{2s} = \frac{c(1 + \varepsilon)}{2\sqrt{n}}, \\
E &= ts^2 = \frac{c\sqrt{n}}{2(1 + \varepsilon)}
\end{aligned}
$$
로 둔다. $c = 2ts$이고 $E = \frac{c^2}{4t} = \frac{\pi^2}{6t}$이다. $N$을 다음 세 조건을 만족하는 자연수로 잡는다.
$$
\begin{gathered}
N \ge 6, \qquad \sqrt{N} \ge \frac{120B}{b^5}, \\
\sqrt{\sqrt{N}} \ge \frac{16}{\delta}
\end{gathered}
$$
[[archimedean-property|아르키메데스 성질]]에 의해 그런 $N$이 있다. 이제 $n \ge N$이라 하자. 세 조건은 $N$ 대신 $n$을 써도 성립한다.

**$t$의 크기.** $c < 3$이고 $1 + \varepsilon \le \frac{3}{2}$이므로 $t < \frac{9}{4\sqrt{n}}$이다. $n \ge 6$이면 $n > \frac{81}{16}$이므로 $t < 1$이다. 또 $c(1 + \varepsilon) > 2$이므로 $\frac{1}{t} < \sqrt{n}$이다.

**항의 어림.** $m \ge 0$인 정수이면 $\operatorname{pt}(m) \le \exp(c\sqrt{m})$이고($m = 0$이면 양쪽이 $1$이다)
$$
\begin{aligned}
&c\sqrt{m} - tm \\
&\quad = 2ts\sqrt{m} - tm \\
&\quad = E - t(\sqrt{m} - s)^2
\end{aligned}
$$
이다. 따라서 $a_m = \operatorname{pt}(m)\exp(-tm)$으로 두면
$$
a_m \le \exp\bigl( E - t(\sqrt{m} - s)^2 \bigr)
$$
이다. $m$을 $\sqrt{m} \le (1 - \varepsilon)s$인 것, $\sqrt{m} > (1 - \varepsilon)s$이고 $m \le n$인 것, $m > n$인 것의 세 무리로 나누고, 무리마다 $a_m$의 합을 $A_1$, $A_2$, $A_3$이라 하자. $s < \sqrt{n}$이므로 첫째 무리의 $m$은 모두 $n$보다 작다. $a_m \ge 0$이므로 $A_1 + A_2 + A_3 = \sum_{m=0}^{\infty} a_m$이다.

**첫째 무리.** $s - \sqrt{m} \ge \varepsilon s$이므로 $t(\sqrt{m} - s)^2 \ge \varepsilon^2 ts^2 = \varepsilon^2 E$이다. 이런 $m$은 많아야 $n + 1$개이므로
$$
A_1 \le (n + 1)\exp(E - \varepsilon^2 E)
$$
이다.

**셋째 무리.** $m > n$이면 $\sqrt{m} > \sqrt{n} = (1 + \varepsilon)s$이므로 $s < \frac{\sqrt{m}}{1 + \varepsilon}$이고 $\sqrt{m} - s > \frac{\varepsilon}{1 + \varepsilon}\sqrt{m}$이다. 따라서 $t(\sqrt{m} - s)^2 \ge t\kappa m$이고
$$
\begin{aligned}
A_3 &\le \exp(E) \sum_{m=n+1}^{\infty} \exp(-t\kappa m) \\
&= \exp(E)\,\frac{\exp(-t\kappa n)}{\exp(t\kappa) - 1} \\
&\le \frac{\exp(E - t\kappa n)}{t\kappa}
\end{aligned}
$$
이다. 가운데는 등비급수의 합이고 마지막은 $1 + t\kappa \le \exp(t\kappa)$이다. $n = (1 + \varepsilon)^2 s^2$이므로 $t\kappa n = \varepsilon^2 ts^2 = \varepsilon^2 E$이고, $\frac{1}{t} < \sqrt{n}$이므로
$$
A_3 \le \frac{\sqrt{n}}{\kappa}\exp(E - \varepsilon^2 E)
$$
이다.

**전체의 아래 어림.** $0 < t \le 1$이고 $E = \frac{\pi^2}{6t}$이므로 [[growth-of-partition-generating-function|분할의 생성함수의 크기]]의 (2)에 의해
$$
\sum_{m=0}^{\infty} a_m \ge \exp\Bigl( E - \frac{5}{2} \Bigr)\sqrt{t}
$$
이다. $-\frac{1}{2}\ln\frac{1}{t} = \ln\sqrt{t}$이기 때문이다. 오른쪽을 $G$라 하자.

**$A_1 + A_3 \le \frac{1}{2}G$이다.** 앞의 두 어림에 의해
$$
\begin{aligned}
&\Bigl( n + 1 + \frac{\sqrt{n}}{\kappa} \Bigr) \cdot 2\exp\Bigl(\frac{5}{2}\Bigr)\frac{1}{\sqrt{t}} \\
&\quad \le \exp(\varepsilon^2 E)
\end{aligned}
$$
를 보이면 된다. $n + 1 \le 2n$이고 $\sqrt{n} \le n$이므로 괄호 안은 $n\bigl(2 + \frac{1}{\kappa}\bigr)$ 이하이다. $\frac{1}{t} < \sqrt{n} \le n^2$이므로 $\frac{1}{\sqrt{t}} \le n$이다. 따라서 왼쪽은 $Bn^2$ 이하이다. 한편 $c > 2$이고 $1 + \varepsilon \le \frac{3}{2}$이므로
$$
\begin{aligned}
\varepsilon^2 E &= \frac{\varepsilon^2 c\sqrt{n}}{2(1 + \varepsilon)} \\
&\ge \frac{2\varepsilon^2}{3}\sqrt{n} = b\sqrt{n}
\end{aligned}
$$
이다. $y \ge 0$이면 [[exponential-power-series|지수함수의 멱급수]]의 (3)에서 $\frac{y^5}{120} \le \exp(y)$이므로
$$
\begin{aligned}
\exp(\varepsilon^2 E) &\ge \frac{(b\sqrt{n})^5}{120} \\
&= n^2 \cdot \frac{b^5\sqrt{n}}{120} \\
&\ge Bn^2
\end{aligned}
$$
이다. 마지막은 $\sqrt{n} \ge \frac{120B}{b^5}$이다.

**둘째 무리.** 그러므로 $A_2 \ge \frac{1}{2}G$이다. 둘째 무리의 $m$은 $1 \le m \le n$이므로 많아야 $n$개이고, [[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (1)에 의해 $\operatorname{pt}(m) \le \operatorname{pt}(n)$이다. 또 $m > (1 - \varepsilon)^2 s^2$이므로 $tm > (1 - \varepsilon)^2 E$이다. 따라서
$$
\begin{aligned}
&n \operatorname{pt}(n)\exp\bigl( -(1 - \varepsilon)^2 E \bigr) \\
&\quad \ge A_2 \\
&\quad \ge \frac{1}{2}\exp\Bigl( E - \frac{5}{2} \Bigr)\sqrt{t}
\end{aligned}
$$
이다. 양쪽에 $\ln$을 쓰면
$$
\begin{aligned}
\ln \operatorname{pt}(n) &\ge E\bigl( 1 + (1 - \varepsilon)^2 \bigr) \\
&\qquad - \frac{5}{2} - \ln 2 - \ln n \\
&\qquad - \frac{1}{2}\ln\frac{1}{t}
\end{aligned}
$$
이다.

**정리.** $\ln 2 < 1$이고, $\frac{1}{t} < \sqrt{n}$이므로 $\frac{1}{2}\ln\frac{1}{t} \le \frac{1}{4}\ln n \le \ln n$이다. 그러므로 빼는 네 항의 합은 $4 + 2\ln n$ 이하이다. 또
$$
\begin{aligned}
&E\bigl( 1 + (1 - \varepsilon)^2 \bigr) \\
&\quad = c\sqrt{n} \cdot \frac{2 - 2\varepsilon + \varepsilon^2}{2(1 + \varepsilon)} \\
&\quad \ge c\sqrt{n} \cdot \frac{1 - \varepsilon}{1 + \varepsilon} \\
&\quad \ge c\sqrt{n}\,(1 - 2\varepsilon)
\end{aligned}
$$
이다. 마지막은 $(1 - 2\varepsilon)(1 + \varepsilon) = 1 - \varepsilon - 2\varepsilon^2 \le 1 - \varepsilon$이다. $\varepsilon \le \frac{\delta}{4c}$이므로 $2c\varepsilon \le \frac{\delta}{2}$이고
$$
\begin{aligned}
\ln \operatorname{pt}(n) &\ge c\sqrt{n} - \frac{\delta}{2}\sqrt{n} \\
&\qquad - (4 + 2\ln n)
\end{aligned}
$$
이다.

$w = \sqrt{\sqrt{n}}$이라 하면 $\ln n = 4\ln w \le 4(w - 1)$이므로 $4 + 2\ln n \le 8w - 4 < 8w$이다. $w \ge \frac{16}{\delta}$이므로 $8w \le \frac{\delta}{2}w^2 = \frac{\delta}{2}\sqrt{n}$이다. 따라서 $\ln \operatorname{pt}(n) \ge (c - \delta)\sqrt{n}$이다.

**3의 증명.** $\eta$가 양의 실수라 하자. (2)를 $\delta = \frac{\eta}{2}$로 써서 $N$을 얻는다. $n \ge N$이면 (1)과 (2)에 의해
$$
c - \frac{\eta}{2} \le \frac{\ln \operatorname{pt}(n)}{\sqrt{n}} \le c
$$
이므로 가운데 수와 $c$의 차는 $\eta$보다 작다.
:::

## 예시와 반례

:::example[비가 $c$에 가까워지는 빠르기]
$c$는 약 $2.5651$입니다. $\frac{\ln \operatorname{pt}(n)}{\sqrt{n}}$은 $n = 10$에서 약 $1.182$, $n = 100$에서 약 $1.907$, $n = 1000$에서 약 $2.285$, $n = 6000$에서 약 $2.428$입니다. 이 값들은 모두 $c$보다 작고, 가까워지는 속도는 느립니다.
:::

:::example[$\delta = 1$일 때 증명이 주는 $N$]
$\varepsilon = \frac{1}{4c}$은 약 $0.0975$이고, 둘째 조건이 요구하는 $N$은 약 $1.4 \times 10^{33}$입니다. 한편 위의 예의 값으로는 $n = 100$에서 이미 $\frac{\ln \operatorname{pt}(n)}{\sqrt{n}} > c - 1$입니다. 증명은 그런 $N$이 있다는 것을 보일 뿐이고 가장 작은 $N$을 찾지 않습니다.
:::

:::counterexample[$\operatorname{pt}(n)$과 $\exp(c\sqrt{n})$의 비]
(3)에서 "$\operatorname{pt}(n)$을 $\exp(c\sqrt{n})$으로 나눈 수가 $1$로 간다"를 끌어낼 수는 없습니다. 이 비는 $n = 10$에서 약 $0.0126$, $n = 100$에서 약 $0.00138$, $n = 1000$에서 약 $0.000142$입니다. 로그를 $\sqrt{n}$으로 나누면 $\ln n$ 크기의 차는 보이지 않게 됩니다.
:::

:::counterexample[상수를 $\ln 2$로 바꾸기]
[[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (5)에서 $n$이 제곱수이고 $n \ne 1$이면 $\ln \operatorname{pt}(n) \ge \sqrt{n}\ln 2$입니다. $\ln 2$는 약 $0.693$이고 $c$보다 작습니다. 그 부등식은 $\ln \operatorname{pt}(n)$이 $\sqrt{n}$의 크기보다 작지 않다는 것을 알려 줍니다. 그러나 (3)의 극한은 $\ln 2$가 아닙니다. $\sqrt{n}$이 자연수일 때의 옳은 아래 어림이 있다고 해서 그 상수가 극한인 것은 아닙니다.
:::

## 역사와 맥락

네이선슨의 글은 하디와 라마누잔이, 그리고 따로 우스펜스키가 $\operatorname{pt}(n)$과 $\frac{1}{4n\sqrt{3}}\exp\bigl(\pi\sqrt{\frac{2n}{3}}\bigr)$의 비가 $1$로 간다는 것을 발견했고, (3)이 거기에서 나온다고 적습니다. 같은 글은 그 점근식의 증명이 복소해석과 모듈러 함수를 쓰며, 나중에 에르되시가 초등적인 증명을 찾았다고 적습니다. 코언 안토니르와 샤피라의 글은 하디와 라마누잔이 초등적인 방법으로 $2\sqrt{n} \le \ln \operatorname{pt}(n) \le \sqrt{8n}$을 얻었다고 적습니다. 이 강의는 점근식을 증명하지 않습니다.

## 확인 질문

:::check[(2)의 증명에서 $\operatorname{pt}(n)$의 단조성은 어디에 쓰이는가?]
둘째 무리에서 $m \le n$인 $\operatorname{pt}(m)$을 모두 $\operatorname{pt}(n)$으로 바꿀 때 씁니다. 급수의 값은 어떤 $\operatorname{pt}(m)$이 크다는 것만 말해 주므로, 그것을 정해진 $n$에 대한 말로 옮기려면 단조성이 필요합니다.
:::

:::check[모든 $n \ge N$에서 $\operatorname{pt}(n) \le \exp(2\sqrt{n})$인 $N$이 있는가?]
없습니다. $c > 2.4$이므로($c^2 > 6 > 5.76$) $\delta = 0.4$로 (2)를 쓰면, 충분히 큰 모든 $n$에서 $\ln \operatorname{pt}(n) \ge (c - 0.4)\sqrt{n} > 2\sqrt{n}$입니다.
:::
