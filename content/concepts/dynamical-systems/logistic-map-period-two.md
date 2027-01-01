---
title: 로지스틱 사상의 주기 2인 점
title_en: Points of Period Two of the Logistic Map
aliases: [주기 배가, 주기 2인 궤도, period doubling, period-two orbit of the logistic map]
kind: theorem
field: dynamical-systems
msc: ["37E05", "26A18", "39A28"]
level: undergrad
summary: 로지스틱 사상 μx(1 − x) 는 0 ≤ μ ≤ 3 이면 구간 [0, 1] 에 고정점 말고는 주기점이 없고, 3 < μ ≤ 4 이면 주기 2인 점이 정확히 둘 있다. 두 점을 이차방정식으로 구하고, 그 궤도가 μ < 1 + √6 이면 끌어당기고 μ > 1 + √6 이면 밀어낸다는 것을 증명한다.
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, limit-is-unique, subsequence, divisibility, interval, continuous-function, derivative, iterates-of-a-map, periodic-point-of-a-map, attracting-and-repelling-fixed-points, attracting-periodic-orbits, logistic-map]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.1절 Period doubling, (11.5), (11.6) 과 그 아래 문단 (p.293); 10.1절 The logistic equation, 그림의 설명 (p.281)"
    checked: original
    note: "(2)의 두 점은 출처 (11.6)이고, (3)의 곱셈인자 4 + 2μ − μ² 과 3 < μ < 1 + √6 에서 끌어당긴다는 것도 출처의 (11.6) 바로 아래에 있다. 출처는 L²μ(x) = x 를 풀면 이 두 점이 나온다고 적고 셈은 적지 않는다. 고정점이 두 점 사이에 있다는 것은 출처 p.293 의 아래쪽 문단이 일반적인 함수의 경우에 사잇값으로 말한다. (1)에 해당하는 것으로 출처는 p.292–293 에서 1 < μ ≤ 3 일 때 (0, 1) 의 모든 점이 고정점으로 수렴한다고 적는다. 출처는 μ = 1 + √6 뒤에 주기 4인 끌어당기는 궤도가 나타난다고도 적는데(p.293), 이 항목은 그것을 다루지 않는다."
  - ref: ruette-chaos-on-the-interval
    loc: "3장, Remark 3.24 (p.50)"
    checked: original
    note: "출처는 로지스틱 사상의 매개변수를 바꾸면 주기의 집합으로 가능한 모든 꼴이 나타난다는 것을 증명 없이 소개한다. 이 항목은 그 가운데 고정점만 있는 경우와 주기 2 가 생기는 경우를 다룬다."
  - ref: dionne-numerical-analysis
    loc: "부록 Elementary Concepts of Discrete Dynamical Systems, discrete_dyn.tex:87–98; Qualitative Study, discrete_dyn.tex:268–279; Logistic Map, discrete_dyn.tex:549–576"
    checked: original
    note: "출처는 μ = 3.4 에서 주기 2 인 두 점의 수치를 주고 그 궤도가 끌어당긴다는 것을 그래프로 읽는다. 적힌 값 0.45195878… 은 (2)의 식에서 나오는 0.45196324… 와 소수 넷째 자리까지 같다. 출처는 μ 가 3 을 넘으면 끌어당기는 주기 2 인 궤도가 나타난다는 것을 주기 배가의 일반 정리로 설명한다. 이 궤도가 끌어당기기를 그치는 값을 출처는 3.236… 으로 적는데(570행), (3)에서 얻는 값은 1 + √6 = 3.449… 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
proof: full
---

:::statement
로지스틱 사상 $\operatorname{lgs}_\mu$와 그 고정점 $0$, $p = 1 - \mu^{-1}$은 [[logistic-map|로지스틱 사상]]의 것이고, 주기 $n$인 점은 늘 가장 작은 주기가 $n$인 점이다([[periodic-point-of-a-map|주기점과 가장 작은 주기]]). 끌어당기는 주기 궤도, 밀어내는 주기 궤도와 곱셈인자는 [[attracting-periodic-orbits|끌어당기는 주기 궤도와 곱셈인자]]의 것이다. 아래에서 $g = \operatorname{lgs}_\mu$이다.

1. ($0 \le \mu \le 3$) $0 \le \mu \le 3$이면 $[0, 1]$에 있는 $g$의 주기점은 모두 고정점이다. 특히 $[0, 1]$에 주기 $2$인 점은 없다.
2. ($\mu > 3$) $\mu > 3$이면 $\mathbb{R}$에서 $g$의 주기 $2$인 점은 정확히 둘이고, 그 둘은
   $$
   p_\pm = \frac{\mu + 1 \pm \sqrt{(\mu + 1)(\mu - 3)}}{2\mu}
   $$
   이다. $g(p_+) = p_-$, $g(p_-) = p_+$이고 $0 < p_- < p < p_+ < 1$이며
   $$
   \begin{aligned}
   &p_+ + p_- = \frac{\mu + 1}{\mu}, \\
   &p_+p_- = \frac{\mu + 1}{\mu^2}
   \end{aligned}
   $$
   이다. 특히 $3 < \mu \le 4$이면 $\operatorname{lgs}_\mu : [0, 1] \to [0, 1]$의 주기 $2$인 점은 $p_+$와 $p_-$뿐이다.
3. (판정) $\mu > 3$이면 주기 궤도 $\{p_+, p_-\}$의 곱셈인자는 $4 + 2\mu - \mu^2$이다. $3 < \mu < 1 + \sqrt6$이면 이 궤도는 끌어당기는 주기 궤도이고, $\mu > 1 + \sqrt6$이면 밀어내는 주기 궤도이다.
:::

:::english
The logistic map $\operatorname{lgs}_\mu$ and its fixed points $0$ and $p = 1 - \mu^{-1}$ are as in the entry on the logistic map, and a point of period $n$ always means a point whose least period is $n$, as in the entry on periodic points and least periods. Attracting and repelling periodic orbits and multipliers are as in the entry of that name. Below, $g = \operatorname{lgs}_\mu$.

1. ($0 \le \mu \le 3$) If $0 \le \mu \le 3$, then every periodic point of $g$ in $[0, 1]$ is a fixed point. In particular there is no point of period $2$ in $[0, 1]$.
2. ($\mu > 3$) If $\mu > 3$, then $g$ has exactly two points of period $2$ in $\mathbb{R}$, namely
   $$
   p_\pm = \frac{\mu + 1 \pm \sqrt{(\mu + 1)(\mu - 3)}}{2\mu}.
   $$
   We have $g(p_+) = p_-$, $g(p_-) = p_+$, $0 < p_- < p < p_+ < 1$, and
   $$
   \begin{aligned}
   &p_+ + p_- = \frac{\mu + 1}{\mu}, \\
   &p_+p_- = \frac{\mu + 1}{\mu^2}.
   \end{aligned}
   $$
   In particular, if $3 < \mu \le 4$, the only points of period $2$ of $\operatorname{lgs}_\mu : [0, 1] \to [0, 1]$ are $p_+$ and $p_-$.
3. (Classification) If $\mu > 3$, the multiplier of the periodic orbit $\{p_+, p_-\}$ is $4 + 2\mu - \mu^2$. If $3 < \mu < 1 + \sqrt6$, this orbit is an attracting periodic orbit, and if $\mu > 1 + \sqrt6$, it is a repelling periodic orbit.
:::

## 직관

$\mu$를 조금씩 키우면 $\mu = 3$에서 고정점 $p$가 끌어당기기를 멈춥니다. 그 순간 $p$ 양쪽에 서로를 오가는 두 점 $p_-$와 $p_+$가 새로 생기고, $\mu$가 $3$보다 조금 클 때는 이 둘이 가까운 점을 끌어당깁니다. 한 점이 하던 일을 두 점이 나누어 맡는 셈이라 이 변화를 주기 배가(period doubling)라 부릅니다.

두 점을 찾는 셈은 네제곱식을 이차식으로 줄이는 일입니다. $g^2(x) = x$는 사차방정식이지만 고정점 $0$과 $p$가 이미 두 해이므로, 그 몫을 떼어 내면 이차식 하나만 남습니다. 이 이차식의 판별식의 부호가 $(\mu + 1)(\mu - 3)$으로 정해져서, $\mu \ge 0$에서는 $\mu$가 $3$을 넘을 때 비로소 서로 다른 두 실수 해가 나타납니다. 정확히 $\mu = 3$이면 두 해가 겹치는데, 겹친 자리는 새로운 점이 아니라 고정점 $p = \frac23$입니다.

곱셈인자의 식 $4 + 2\mu - \mu^2$의 값은 $\mu = 3$에서 $1$이고 $\mu$가 커지면 줄어들어 $\mu = 1 + \sqrt6$에서 $-1$이 됩니다. 그 사이에서만 절댓값이 $1$보다 작습니다.

:::figure{name="logistic-map-period-two" alt="μ가 3.2일 때 포물선 y = g(x)와 직선 y = x. 0.2에서 출발한 꺾은선이 가로축의 두 점 p−와 p+를 오가는 주황 네모에 다가가 있다."}
$0.2$에서 출발한 궤도를 $y = g(x)$와 $y = x$ 사이의 꺾은선으로 $24$번까지 따라간 그림입니다. $\mu$를 키우면 $3$을 넘으면서 $p_-$와 $p_+$를 오가는 주황 네모가 생깁니다. 곱셈인자는 $\mu = 1 + \sqrt6 \approx 3.449$에서 $-1$이 됩니다. $\mu = 3.2$와 $\mu = 3.6$에서 꺾은선이 네모에 다가가는지 견주어 보십시오.
:::

## 증명

:::proof
**1의 증명.** $x \in [0, 1]$이고 $m \ge 1$이며 $g^m(x) = x$라 하자. [[logistic-map|로지스틱 사상]]의 (5), (6)에 의해 $n$번째 항이 $g^n(x)$인 수열은 $g$의 어떤 고정점 $q$로 수렴한다($1 < \mu \le 3$이고 $x$가 $0$이나 $1$이면 $q = 0$이다). 주기점과 가장 작은 주기의 (1)에 의해 모든 자연수 $k$에서 $g^{km}(x) = x$이므로, 이 수열의 부분수열인 $k$번째 항이 $g^{km}(x)$인 수열은 상수 수열 $x$이다. [[subsequence|부분수열]]도 $q$로 수렴하므로 $x = q$이고 $x$는 고정점이다.

**2의 증명.** $\mu \ne 0$이면 모든 실수 $x$에서
$$
\begin{aligned}
&g^2(x) - x = \mu x(p - x)\,r(x), \\
&r(x) = \mu^2x^2 - \mu(\mu + 1)x + \mu + 1
\end{aligned}
$$
이다. 실제로 로지스틱 사상의 (3)의 첫 등식을 $x$와 $g(x)$에 쓰고 둘째 등식 $p - g(x) = (p - x)(1 - \mu x)$를 넣으면
$$
\begin{aligned}
&g^2(x) - x \\
&\quad = \mu g(x)\bigl(p - g(x)\bigr) + \mu x(p - x) \\
&\quad = \mu x(p - x) \\
&\qquad \bigl(\mu(1 - x)(1 - \mu x) + 1\bigr)
\end{aligned}
$$
이고, 마지막 괄호를 전개하면 $r(x)$이다. 따라서 $g^2(x) = x$인 것은 정확히 $x = 0$이거나 $x = p$이거나 $r(x) = 0$일 때이다.

$\mu > 3$이라 하자. $D = (\mu + 1)(\mu - 3) > 0$이고
$$
4r(x) = (2\mu x - \mu - 1)^2 - D
$$
이므로 $r(x) = 0$인 실수는 정확히 $p_+$와 $p_-$이고 $p_- < p_+$이다. 합은 $\dfrac{2(\mu + 1)}{2\mu}$이고, 곱은
$$
\begin{aligned}
\frac{(\mu + 1)^2 - D}{4\mu^2} &= \frac{(\mu + 1) \cdot 4}{4\mu^2} \\
&= \frac{\mu + 1}{\mu^2}
\end{aligned}
$$
이다. 합과 곱이 모두 양수이므로 $p_-$, $p_+$는 양수이다. 또 $(1 - p_+) + (1 - p_-) = \dfrac{\mu - 1}{\mu} > 0$이고 $(1 - p_+)(1 - p_-) = 1 - \dfrac{\mu + 1}{\mu} + \dfrac{\mu + 1}{\mu^2} = \dfrac{1}{\mu^2} > 0$이므로 두 점은 $1$보다 작다. $r(x) = \mu^2(x - p_+)(x - p_-)$이고 $\mu p = \mu - 1$에서
$$
\begin{aligned}
r(p) &= (\mu - 1)^2 - (\mu + 1)(\mu - 1) \\
&\quad + \mu + 1 \\
&= 3 - \mu < 0
\end{aligned}
$$
이므로 $p_- < p < p_+$이다.

그러므로 $p_+$와 $p_-$는 $0$도 $p$도 아니어서 고정점이 아니고, $g^2(p_\pm) = p_\pm$이다. 주기점과 가장 작은 주기의 (1)에 의해 가장 작은 주기는 $2$를 나누고 $1$이 아니므로 $2$이다. 거꾸로 주기 $2$인 점은 $g^2(x) = x$를 만족하고 $0$도 $p$도 아니므로 $r(x) = 0$이고, $p_+$나 $p_-$이다. $g(p_+)$는 주기점과 가장 작은 주기의 (2)에 의해 $p_+$와 다른 주기 $2$인 점이므로 $p_-$이고, $g(p_-) = p_+$이다. 마지막 문장은 $p_\pm \in [0, 1]$이라는 것과 같은 항목의 (8)에 의한다.

**3의 증명.** $s = p_+ + p_-$, $t = p_+p_-$라 하자. 곱셈인자는
$$
\begin{aligned}
&g'(p_+)\,g'(p_-) \\
&= \mu^2(1 - 2p_+)(1 - 2p_-) \\
&= \mu^2(1 - 2s + 4t) \\
&= \mu^2 - 2\mu(\mu + 1) + 4(\mu + 1) \\
&= 4 + 2\mu - \mu^2
\end{aligned}
$$
이다. 이 수를 $\lambda$라 하면 $1 - \lambda = \mu^2 - 2\mu - 3 = (\mu + 1)(\mu - 3) > 0$이므로 $\lambda < 1$이다. 또 $\lambda + 1 = 6 - (\mu - 1)^2$이다. $\mu - 1 > 0$이므로 $\mu < 1 + \sqrt6$이면 $\lambda > -1$이고 $\mu > 1 + \sqrt6$이면 $\lambda < -1$이다. [[attracting-periodic-orbits|끌어당기는 주기 궤도와 곱셈인자]]의 (3), (4)를 쓴다.
:::

## 예시와 반례

:::example[μ = 16/5 의 두 점]
$\mu = \frac{16}{5}$이면 $(\mu + 1)(\mu - 3) = \frac{21}{5} \cdot \frac15 = \frac{21}{25}$이므로
$$
p_\pm = \frac{21 \pm \sqrt{21}}{32}
$$
이고, 어림값은 $0.7995$와 $0.5130$입니다. 합은 $\frac{21}{16}$이고, 곱셈인자는 $4 + \frac{32}{5} - \frac{256}{25} = \frac{4}{25}$이므로 이 궤도는 끌어당깁니다. $0.2$에서 출발하면 $0.512$, $0.7995\ldots$, $0.5128\ldots$, $0.7994\ldots$로 곧 두 값을 번갈아 갖는 모습에 가까워집니다.
:::

:::example[μ = 7/2 에서 유리수인 두 점]
$\mu = \frac72$이면 $(\mu + 1)(\mu - 3) = \frac92 \cdot \frac12 = \left(\frac32\right)^2$이므로 $p_+ = \frac67$, $p_- = \frac37$입니다. 직접 확인하면 $\frac72 \cdot \frac67 \cdot \frac17 = \frac37$이고 $\frac72 \cdot \frac37 \cdot \frac47 = \frac67$입니다. 곱셈인자는 $4 + 7 - \frac{49}{4} = -\frac54$이므로 이 궤도는 밀어냅니다. $1 + \sqrt6 = 3.449\ldots$이므로 (3)과 맞습니다.
:::

:::counterexample[μ = 3 에서 두 번 반복의 방정식의 겹친 해]
$\mu = 3$이면 $r(x) = 9x^2 - 12x + 4 = (3x - 2)^2$이고 해는 $\frac23$ 하나입니다. $g^2\left(\frac23\right) = \frac23$이지만 $\frac23$은 고정점이므로 주기 $2$인 점이 아닙니다. $g^2(x) = x$의 해라는 것과 주기 $2$인 점이라는 것은 다릅니다.
:::

## 확인 질문

:::check[μ = 4 의 주기 2인 궤도]
$\mu = 4$일 때 주기 $2$인 점을 구하고 이 궤도가 끌어당기는지 밀어내는지 판정해 보세요.

---

$(\mu + 1)(\mu - 3) = 5$이므로 $p_\pm = \dfrac{5 \pm \sqrt5}{8}$입니다. 곱셈인자는 $4 + 8 - 16 = -4$이고 절댓값이 $1$보다 크므로 (3)에 의해 밀어냅니다.
:::

:::check[주기 2인 점의 평균]
$\mu > 3$일 때 두 점 $p_+$와 $p_-$의 평균은 고정점 $p$보다 클까요, 작을까요?

---

평균은 $\dfrac{\mu + 1}{2\mu}$이고 $p = \dfrac{\mu - 1}{\mu} = \dfrac{2\mu - 2}{2\mu}$입니다. $p$에서 평균을 빼면 $\dfrac{\mu - 3}{2\mu} > 0$이므로 평균은 $p$보다 작습니다. $p$는 두 점 사이에 있지만 한가운데가 아니라 $p_+$ 쪽에 치우쳐 있습니다.
:::
