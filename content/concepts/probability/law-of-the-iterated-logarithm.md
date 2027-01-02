---
title: 반복로그의 법칙
title_en: Law of the Iterated Logarithm
aliases: ["하트먼–윈트너의 정리", "반복로그 법칙", "중복로그의 법칙", "Hartman-Wintner theorem", "LIL"]
kind: theorem
field: probability
msc: ["60F15", "60G50", "60F10"]
level: grad
summary: "분산이 있는 독립이고 같은 분포인 확률변수의 부분합이 반복로그로 정한 경계에 끝없이 자주 다가가지만 1보다 큰 배수를 끝없이 자주 넘지는 않는다는 것을 증명한다. 중심극한정리를 묶음마다 써서 큰 편차의 확률을 아래에서 어림하고, 독립인 토막에 둘째 보렐–칸텔리 보조정리를 쓴다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, independence-and-product-measures, expectation-of-independent-products, central-limit-theorem-on-a-probability-space, gaussian-tail-bounds, standard-normal-density, standard-normal-cumulative-function, second-borel-cantelli-lemma, upper-bound-in-the-iterated-logarithm, convergence-of-random-series, limit-superior-and-inferior, convergence-iff-limsup-equals-liminf, limits-of-exponential-logarithm-and-powers, harmonic-series-diverges, natural-logarithm, laws-of-logarithm, laws-of-exponential-function, archimedean-property]
proof: full
sources:
  - ref: panja-ricard-saha-noncommutative-iterated-logarithm
    loc: "1절 (p.2)"
    checked: original
    note: "독립이고 같은 분포를 가지며 평균이 0이고 분산이 있는 실수 열에서 정규화한 부분합의 상극한이 표준편차의 √2배라는 하트먼–윈트너의 정리를 증명 없이 적은 곳이다. 출처는 √2를 오른쪽에 두고, 이 항목은 경계의 수열 안에 넣는다. 출처의 본론은 비가환 확률의 위쪽 어림이다."
  - ref: aistleitner-berkes-tichy-lacunary-sequences
    loc: "5절 (p.16–17)"
    checked: original
    note: "출처는 중심화된 독립이고 같은 분포인 열에서, 유계와 같은 가정을 더하면 부분합을 √(2N log log N) 으로 나눈 것의 상극한이 거의 확실히 표준편차라고 증명 없이 적는다. 같은 몫이 분포로는 0 으로 가지만 거의 확실히 그러지는 않는다는 설명이 (4)이고, 아래쪽은 독립을 쓰는 둘째 보렐–칸텔리 보조정리로 증명한다는 설명이 (2)의 아래쪽의 길이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Brownian/IteratedLogarithm.lean, IsPreBrownianReal.ae_frequently_sqrt_log_log_le_increment (263행), IsBrownianReal.ae_frequently_sqrt_log_log_lt (304행), IsBrownianReal.ae_limsup_div_sqrt_log_log (424행), IsBrownianReal.ae_liminf_div_sqrt_log_log (437행)"
    checked: original
    note: "브라운 운동에서 같은 상극한 1 과 하극한 −1 을 증명한다. 등비수열 시각 사이의 독립인 증분에 둘째 보렐–칸텔리 보조정리를 쓰고(263행) 앞부분을 위쪽 어림으로 막는(304행) 차례가 (2)의 증명과 같다. 증분이 클 확률의 아래쪽 어림을 출처는 정규분포의 꼬리에서 얻고, 이 항목은 중심극한정리로 얻은 (1)을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 기댓값, 분산, 거의 확실히, 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이며, 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 유계인 실수열의 상극한과 하극한은 [[limit-superior-and-inferior|상극한과 하극한]]의 것이다. $L(n) = \max\{1, \ln(\ln n)\}$($n \ge 2$), $L(1) = 1$과 경계의 수열
$$
a_n = \sqrt{2n\,L(n)}
$$
은 [[upper-bound-in-the-iterated-logarithm|반복로그의 위쪽 어림]]의 것이다. 아래에서 $m$, $n$은 자연수이다. $(X_n)$은 독립이고 모든 $X_n$이 같은 분포를 가지는 확률변수열이며 $S_n = X_1 + \dots + X_n$이다. (1), (2), (4)에서는 $\mathbb{E}(X_1) = 0$, $\mathbb{E}(X_1^2) = 1$이라 한다.

다음이 성립한다.

1. (큰 편차의 아래쪽 어림) 모든 $\eta > 0$에 대하여 실수 $x_0 > 0$과 $c > 0$이 있어, $x \ge x_0$이고 $x^2 \le cm$인 모든 실수 $x$와 모든 $m$에서
   $$
   \begin{aligned}
   &P(S_m \ge x\sqrt{m}) \\
   &\quad \ge \exp\Bigl(-(1 + \eta)\,\frac{x^2}{2}\Bigr)
   \end{aligned}
   $$
   이다.
2. (**반복로그의 법칙**) 거의 확실히, 실수열 $(S_n/a_n)$은 유계이고
   $$
   \begin{aligned}
   &\limsup_{n \to \infty} \frac{S_n}{a_n} = 1, \\
   &\liminf_{n \to \infty} \frac{S_n}{a_n} = -1
   \end{aligned}
   $$
   이다.
3. (일반의 평균과 분산) $X_1$의 기댓값이 $\mu$, 분산이 $v$이면($v = 0$이어도 된다) 거의 확실히, $n$번째 항이 $(S_n - n\mu)/a_n$인 실수열은 유계이고 그 상극한은 $\sqrt{v}$, 하극한은 $-\sqrt{v}$이다.
4. (두 가지 수렴) $(S_n/a_n)$은 $0$으로 확률수렴하지만, 거의 확실히 이 실수열은 수렴하지 않는다.
:::

:::english
Let $L(1) = 1$, $L(n) = \max\{1, \ln(\ln n)\}$ for $n \ge 2$, and $a_n = \sqrt{2n\,L(n)}$. Let $(X_n)$ be independent random variables with the same law and $S_n = X_1 + \dots + X_n$. In (1), (2), (4) assume $\mathbb{E}(X_1) = 0$ and $\mathbb{E}(X_1^2) = 1$.

1. For every $\eta > 0$ there are real $x_0 > 0$ and $c > 0$ such that $P(S_m \ge x\sqrt{m}) \ge \exp(-(1 + \eta)x^2/2)$ for all real $x$ and all $m$ with $x \ge x_0$ and $x^2 \le cm$.
2. (**Law of the iterated logarithm**) Almost surely, $(S_n/a_n)$ is bounded, its limit superior is $1$ and its limit inferior is $-1$.
3. If $X_1$ has mean $\mu$ and variance $v$ ($v = 0$ allowed), then almost surely the sequence $(S_n - n\mu)/a_n$ is bounded with limit superior $\sqrt{v}$ and limit inferior $-\sqrt{v}$.
4. $(S_n/a_n)$ converges to $0$ in probability, but almost surely this sequence does not converge.
:::

## 직관

큰 수의 법칙은 부분합을 $n$으로 나누면 잠잠해진다고 말하고, 중심극한정리는 $\sqrt{n}$으로 나누면 흔들림의 모양이 종 모양이라고 말합니다. 반복로그의 법칙은 그 사이에서 정확한 경계를 집어냅니다. 걸음을 끝없이 지켜보면 위치는 $a_n$의 $0.99$배를 끝없이 자주 넘지만 $1.01$배는 유한 번만 넘습니다. 아래쪽에서도 마찬가지입니다.

위쪽 경계는 [[upper-bound-in-the-iterated-logarithm|반복로그의 위쪽 어림]]에서 보았습니다. 이 항목이 더하는 것은 경계가 실제로 거의 다 채워진다는 것입니다. 그러려면 드문 일이 충분히 자주 일어난다는 것을 보여야 하고, 여기에는 두 가지가 필요합니다. 첫째는 드문 일의 확률이 너무 작지는 않다는 어림 (1)이고, 둘째는 기회들이 서로 독립이라는 것입니다.

(1)의 생각은 일을 나누는 것입니다. 부분합이 $\sqrt{m}$의 $x$배를 넘게 하려면, $m$개의 항을 $q$개의 묶음으로 나누어 묶음마다 제 몫을 하게 하면 됩니다. 묶음 하나가 제 표준편차의 $t$배만큼 나아갈 확률은 중심극한정리로 압니다. $q$개가 모두 해낼 확률은 그것의 $q$제곱이고, $t$를 크게 잡아 두면 이 곱이 정규분포의 꼬리와 지수에서 거의 같습니다.

둘째를 위해서는 번호를 $\rho, \rho^2, \rho^3, \dots$로 성기게 잡습니다. 이웃한 두 번호 사이의 증분은 서로 독립이고, $\rho$가 크면 앞까지의 합은 새 증분에 견주어 작습니다.

## 증명

:::idea
(1)은 항을 묶음으로 나누어 묶음마다 중심극한정리를 쓴다. (2)의 아래쪽은 $n_k = \rho^k$에서 독립인 증분 $S_{n_k} - S_{n_{k-1}}$이 $(1 - \varepsilon)a_{n_k}$ 이상일 확률을 (1)로 어림하여 그 합이 $\infty$임을 보이고, 나머지 $S_{n_{k-1}}$은 위쪽 어림으로 막는다.
:::

:::hint
$t$를 고정하고 $q$를 $x^2/t^2$보다 조금 크게 잡으라. 길이가 $r$인 묶음 $q$개가 모두 $t\sqrt{r}$ 이상이면 그 합은 $qt\sqrt{r}$ 이상이고, 이것은 대략 $t\sqrt{q}\sqrt{m}$이다.
:::

:::hint
$1 - \Phi(t)$의 로그를 $-t^2/2$로 나눈 것은 $t$가 커질 때 어디로 가는가?
:::

:::hint
$n_k = \rho^k \ge 16$이면 $\exp(-L(n_k)) = 1/(k\ln\rho)$이다.
:::

:::proof
**(1)** (상수를 정하기) $\eta > 0$이라 하고 $\kappa = \min\{1, \eta/14\}$로 두자. $0 < \kappa \le 1$이므로
$$
(1 + \kappa)^3 \le 1 + 7\kappa \le 1 + \frac{\eta}{2}
$$
이다. $t > 0$에서 $p_t = 1 - \Phi(t)$라 하자. [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)에 의해 $p_t \ge t\varphi(t)/(1 + t^2) > 0$이므로
$$
\begin{aligned}
&\frac{2}{t^2}\ln\Bigl(\frac{2}{p_t}\Bigr) \\
&\quad \le 1 + \frac{2}{t^2}\ln\Bigl(\frac{2\sqrt{2\pi}\,(1 + t^2)}{t}\Bigr)
\end{aligned}
$$
이다. $t \ge 1$이면 $(1 + t^2)/t \le 2t$이므로, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 오른쪽은 $t$가 커질 때 $1$로 수렴한다. 그러므로 $t \ge 1$을 잡아
$$
\ln\Bigl(\frac{2}{p_t}\Bigr) \le (1 + \kappa)\,\frac{t^2}{2}
$$
이 되게 할 수 있다. 이 $t$를 고정한다. [[central-limit-theorem-on-a-probability-space|일반 확률공간의 중심극한정리]]의 (1)에 의해 $P(S_r \le t\sqrt{r})$은 $1 - p_t$로 수렴하므로, 자연수 $r_0$이 있어 $r \ge r_0$이면 $P(S_r \ge t\sqrt{r}) \ge p_t/2$이다. $x_0 \ge 1$을
$$
\kappa x_0 \ge 2, \quad \eta x_0^2 \ge 4(\ln 2 + t^2)
$$
이 되게 잡고, $c > 0$을
$$
\begin{aligned}
&c \le \frac{1}{10}, \quad c \le \frac{1}{5(r_0 + 1)}, \\
&1 - 5c \ge \Bigl(\frac{1 + \kappa/2}{1 + \kappa}\Bigr)^2
\end{aligned}
$$
이 되게 잡는다. 마지막 오른쪽은 $1$보다 작으므로 이런 $c$가 있다.

(묶음) $x \ge x_0$, $x^2 \le cm$이라 하자. $(1 + \kappa)^2x^2/t^2$ 이상인 가장 작은 자연수를 $q$, $qr \le m$인 가장 큰 정수를 $r$라 하자. $t \ge 1$, $\kappa \le 1$, $x \ge 1$이므로
$$
\begin{aligned}
q &\le \frac{(1 + \kappa)^2x^2}{t^2} + 1 \\
&\le 5x^2 \le 5cm
\end{aligned}
$$
이다. 따라서 $q/m \le 5c \le 1/2$이고 $r > m/q - 1 \ge 1/(5c) - 1 \ge r_0$이다. 앞의 $qr$개의 항을 길이가 $r$인 이웃한 묶음 $q$개로 나누고 묶음의 합을 $B_1, \dots, B_q$, 나머지 $m - qr$개의 항의 합을 $R$라 하자(항이 없으면 $R = 0$). σ-대수의 독립의 (6)에 의해 $B_1, \dots, B_q, R$는 독립이고, [[independence-and-product-measures|독립과 곱측도]]의 (4)에 의해 모든 $B_j$는 $S_r$와 같은 분포를 갖는다.

모든 $j$에서 $B_j \ge t\sqrt{r}$이고 $R \ge -\sqrt{m}$이라 하자. $qr > m - q$이고 $t\sqrt{q} \ge (1 + \kappa)x$이므로
$$
\begin{aligned}
S_m &\ge qt\sqrt{r} - \sqrt{m} \\
&= t\sqrt{q}\,\sqrt{qr} - \sqrt{m} \\
&\ge (1 + \kappa)x\sqrt{m}\,\sqrt{1 - \tfrac{q}{m}} - \sqrt{m} \\
&\ge \bigl(1 + \tfrac{\kappa}{2}\bigr)x\sqrt{m} - \sqrt{m} \\
&\ge x\sqrt{m}
\end{aligned}
$$
이다. 마지막 부등식은 $\kappa x/2 \ge 1$에서 나온다.

(확률) $R$의 분산은 $m - qr$이고 이것은 $q$보다 작으므로 $m/2$ 이하이다. 체비쇼프 부등식에 의해 $P(R < -\sqrt{m}) \le 1/2$이다. 독립이므로
$$
\begin{aligned}
&P(S_m \ge x\sqrt{m}) \ge \frac{1}{2}\Bigl(\frac{p_t}{2}\Bigr)^q \\
&\quad = \exp\Bigl(-q\ln\Bigl(\frac{2}{p_t}\Bigr) - \ln 2\Bigr)
\end{aligned}
$$
이다. $q \le (1 + \kappa)^2x^2/t^2 + 1$이고 $\ln(2/p_t) \le (1 + \kappa)t^2/2 \le t^2$이므로
$$
\begin{aligned}
&q\ln\Bigl(\frac{2}{p_t}\Bigr) + \ln 2 \\
&\quad \le (1 + \kappa)^3\,\frac{x^2}{2} + t^2 + \ln 2 \\
&\quad \le \Bigl(1 + \frac{\eta}{2}\Bigr)\frac{x^2}{2} + \frac{\eta x^2}{4} \\
&\quad = (1 + \eta)\,\frac{x^2}{2}
\end{aligned}
$$
이다.

**(2)** (위쪽) 반복로그의 위쪽 어림의 (4)에 의해 거의 확실히, 모든 $\varepsilon > 0$에 대하여 어떤 번호부터 $|S_n/a_n| < 1 + \varepsilon$이다. 그러므로 $(S_n/a_n)$은 유계이고 상극한은 $1$ 이하, 하극한은 $-1$ 이상이다.

(아래쪽) $0 < \varepsilon < 1$이라 하고 $2$ 이상이며 $1/\varepsilon^2$ 이상인 가장 작은 자연수를 $\rho$라 하자. $k \ge 0$에서 $n_k = \rho^k$, $k \ge 1$에서
$$
m_k = n_k - n_{k-1}, \quad D_k = S_{n_k} - S_{n_{k-1}}
$$
로 두자. $D_k$들은 겹치지 않는 번호의 항의 합이므로 σ-대수의 독립의 (6)에 의해 독립이고, $D_k$는 $S_{m_k}$와 같은 분포를 갖는다.
$$
x_k = \frac{(1 - \varepsilon)\,a_{n_k}}{\sqrt{m_k}}
$$
라 하자. $n_k/m_k = 1/(1 - 1/\rho) \le 1/(1 - \varepsilon^2)$이므로
$$
\begin{aligned}
\frac{x_k^2}{2} &= (1 - \varepsilon)^2\,\frac{n_k}{m_k}\,L(n_k) \\
&\le \frac{1 - \varepsilon}{1 + \varepsilon}\,L(n_k)
\end{aligned}
$$
이다. 또 $m_k \ge n_k/2$이므로 $x_k^2/m_k \le 4L(n_k)/n_k$이고 이것은 $0$으로 수렴한다. $x_k^2 \ge 2(1 - \varepsilon)^2L(n_k)$이므로 $x_k$는 $\infty$로 발산한다. 따라서 (1)을 $\eta = \varepsilon$으로 쓰면 어떤 $k$부터
$$
\begin{aligned}
&P\bigl(D_k \ge (1 - \varepsilon)a_{n_k}\bigr) \\
&\quad \ge \exp\bigl(-(1 - \varepsilon)L(n_k)\bigr) \\
&\quad \ge \exp\bigl(-L(n_k)\bigr)
\end{aligned}
$$
이다. $n_k \ge 16$이면 $L(n_k) = \ln(k\ln\rho)$이므로 마지막 값은 $1/(k\ln\rho)$이다. [[harmonic-series-diverges|조화급수]]는 발산하므로 [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (3)에 의해 거의 확실히, 끝없이 많은 $k$에서 $D_k \ge (1 - \varepsilon)a_{n_k}$이다.

위쪽 어림에 의해 거의 확실히 어떤 $k$부터 $S_{n_{k-1}} > -2a_{n_{k-1}}$이다. $L(n_{k-1}) \le L(n_k)$이므로
$$
a_{n_{k-1}} \le \frac{a_{n_k}}{\sqrt{\rho}} \le \varepsilon\,a_{n_k}
$$
이다. 그러므로 거의 확실히, 끝없이 많은 $k$에서
$$
S_{n_k} = D_k + S_{n_{k-1}} > (1 - 3\varepsilon)a_{n_k}
$$
이고, 상극한은 $1 - 3\varepsilon$ 이상이다. $j \ge 2$인 자연수 $j$마다 $\varepsilon = 1/j$로 둔 사건의 교집합은 확률이 $1$이므로 거의 확실히 상극한은 $1$이다. $(-X_n)$도 같은 가정을 만족하므로 거의 확실히 $(-S_n/a_n)$의 상극한도 $1$이고, 곧 $(S_n/a_n)$의 하극한은 $-1$이다.

**(3)** $v > 0$이면 $(X_n - \mu)/\sqrt{v}$에 (2)를 쓴다. $v = 0$이면 거의 확실히 모든 $n$에서 $S_n = n\mu$이므로 수열의 모든 항이 $0$이다.

**(4)** $S_n$의 분산은 $n$이므로 체비쇼프 부등식에 의해 $\varepsilon > 0$이면
$$
P(|S_n| \ge \varepsilon a_n) \le \frac{n}{\varepsilon^2a_n^2} = \frac{1}{2\varepsilon^2L(n)}
$$
이고 오른쪽은 $0$으로 수렴한다. (2)에 의해 거의 확실히 상극한과 하극한이 다르므로 [[convergence-iff-limsup-equals-liminf|상극한과 하극한이 같을 조건]]에 의해 실수열 $(S_n/a_n)$은 수렴하지 않는다.
:::

## 예시와 반례

:::example[경계에 다가가는 속도]
공정한 동전으로 $\pm 1$씩 움직이는 걸음에서도 거의 확실히 끝없이 많은 $n$에서 $S_n > 0.9\,a_n$입니다. 그러나 정해진 $n$에서 그럴 확률은 $0$으로 갑니다. (4)의 부등식으로는 $n = 10^6$에서 이 확률이 $1/(2 \cdot 0.81 \cdot L(10^6)) \approx 0.24$ 이하라는 것만 알 수 있고, 정규분포로 어림하면 약 $0.02$입니다. 드물지만 끝없이 되풀이되는 일입니다.
:::

:::example[강법칙에서 벗어나는 정도]
$X_1$의 평균이 $\mu$, 분산이 $v > 0$이면 (3)에 의해 평균의 오차 $S_n/n - \mu$는 거의 확실히, 끝없이 많은 $n$에서 $0.9\sqrt{2vL(n)/n}$보다 크고, 또 끝없이 많은 $n$에서 그 수의 음의 값보다 작습니다. 그러므로 $S_n$은 거의 확실히 $n\mu$의 위와 아래를 끝없이 번갈아 오갑니다.
:::

:::counterexample[분산이 모두 1이어도 분포가 서로 다르면]
[[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (6)의 가산 확률공간과 독립인 사건열 $(A_n)$을 씁니다. $P(A_n) = 1/(n+1)^2$입니다.
$$
X_n = \frac{(n+1)^2}{\sqrt{n(n+2)}}\Bigl(\chi_{A_n} - \frac{1}{(n+1)^2}\Bigr)
$$
로 두면 $(X_n)$은 독립이고 모든 항의 평균이 $0$, 분산이 $1$입니다. 그런데 이 공간의 점마다 $\chi_{A_n}$이 $0$이 아닌 $n$은 유한 개이고, 나머지 부분의 합의 크기는 $\sum_{i=1}^{n} 1/\sqrt{i(i+2)} \le 1 + \ln n$입니다. 그러므로 모든 점에서 $S_n/a_n$은 $0$으로 수렴합니다. 같은 분포를 갖는다는 가정을 평균과 분산이 같다는 것으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[증명의 아래쪽에서 $S_{n_k}$가 아니라 $D_k$에 둘째 보렐–칸텔리 보조정리를 쓴 까닭은?]
$S_{n_1}, S_{n_2}, \dots$는 앞쪽의 항을 함께 가지므로 독립이 아닙니다. 둘째 보조정리는 사건이 쌍마다 독립일 때의 정리입니다. 겹치지 않는 토막의 합 $D_k$는 독립이고, 버린 앞부분 $S_{n_{k-1}}$은 $\rho$를 크게 잡아 작게 만들었습니다.
:::

:::check[거의 확실히, 실수열 $(S_n/\sqrt{n})$은 유계인가?]
평균이 $0$이고 분산이 $1$이면 그렇지 않습니다. $S_n/\sqrt{n} = (S_n/a_n)\sqrt{2L(n)}$이고, 끝없이 많은 $n$에서 $S_n/a_n > 1/2$이며 $L(n)$은 $\infty$로 발산하기 때문입니다.
:::
