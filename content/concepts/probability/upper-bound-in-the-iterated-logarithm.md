---
title: 반복로그의 위쪽 어림
title_en: Upper Bound in the Law of the Iterated Logarithm
aliases: ["반복로그의 법칙의 위쪽 절반", "부분합의 거의 확실한 크기", "반복로그 정규화", "upper half of the law of the iterated logarithm", "upper bound for partial sums"]
kind: theorem
field: probability
msc: ["60F15", "60G50", "60E15"]
level: grad
summary: "분산이 있는 독립이고 같은 분포인 확률변수의 부분합이 거의 확실히 어떤 번호부터 평균에서 표준편차와 반복로그로 정한 경계의 1보다 큰 배수를 넘게 벗어나지 않음을 증명한다. 항을 번호에 맞추어 자르고, 지수 부등식과 드문 번호에서의 보렐–칸텔리 보조정리를 쓴다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, expectation-of-independent-products, filtration-and-martingale, optional-sampling-theorem, strong-law-with-summable-variances, borel-cantelli-lemma, termwise-integration-of-nonnegative-series, markov-inequality-and-null-integral, linearity-of-the-measure-integral, second-borel-cantelli-lemma, natural-logarithm, laws-of-logarithm, limits-of-exponential-logarithm-and-powers, real-power, laws-of-exponential-function, exponential-power-series, square-root-exists, p-series, archimedean-property, convex-function, convexity-by-derivatives]
proof: full
sources:
  - ref: panja-ricard-saha-noncommutative-iterated-logarithm
    loc: "1절 (p.2), 4절 Proposition 4.1 (p.13), Lemma 4.2, Lemma 4.3, Theorem 4.4 와 그 증명 (p.14)"
    checked: original
    note: "1절은 독립이고 같은 분포를 가지며 평균이 0이고 분산이 있는 실수 열에 대한 하트먼–윈트너의 정리를 증명 없이 적는다. 함수 L 을 1과 반복로그의 큰 쪽으로 두는 것도 이곳과 같다. Theorem 4.4 는 비가환 확률에서의 위쪽 어림이고, 항을 크기에 따라 셋으로 잘라 마팅게일의 지수 부등식을 쓴다. 이 항목은 항을 둘로 자른다. 잘라 낸 부분은 Lemma 4.2 처럼 제곱의 합이 아니라 절댓값의 기댓값의 합으로 다루고, 작은 항에는 독립인 확률변수의 지수 부등식 (2)를 쓴다."
  - ref: aistleitner-berkes-tichy-lacunary-sequences
    loc: "5절 (p.16–17)"
    checked: original
    note: "출처는 중심화된 독립이고 같은 분포인 열에서, 유계와 같은 가정을 더하면 부분합을 √(2N log log N) 으로 나눈 것의 상극한이 거의 확실히 표준편차라고 증명 없이 적는다. 위쪽은 첫째 보렐–칸텔리 보조정리로 증명할 수 있고 아래쪽이 더 어렵다는 설명도 있다. (4)의 증명이 그 위쪽의 길이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Brownian/IteratedLogarithm.lean, IsBrownianReal.ae_eventually_forall_le_lt_sqrt_log_log (159행)"
    checked: original
    note: "브라운 운동에서의 위쪽 어림이다. 시각을 등비수열로 잡고, 그때까지의 최댓값이 클 확률을 지수함수로 어림해 더한 뒤 첫째 보렐–칸텔리 보조정리를 쓴다. (4)의 증명과 같은 차례이다. 브라운 운동에는 정규분포의 꼬리와 반사 원리를 바로 쓸 수 있고, 이 항목은 항을 자르는 (3)과 지수 부등식 (2)로 그것을 대신한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 기댓값, 분산, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이며, 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고 $\exp$는 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 것이다. 아래에서 $k$, $m$, $n$은 자연수이다.

**경계의 수열.** $L(1) = 1$, $n \ge 2$이면 $L(n) = \max\{1, \ln(\ln n)\}$으로 두고
$$
a_n = \sqrt{2n\,L(n)}
$$
이라 한다.

다음이 성립한다. (3)과 (4)에서 $(X_n)$은 독립이고 모든 $X_n$이 같은 분포를 가지며 $\mathbb{E}(X_1) = 0$, $\mathbb{E}(X_1^2) = 1$인 확률변수열이고 $S_n = X_1 + \dots + X_n$이다.

1. (경계의 크기)
   - (i) $0 \le L(n+1) - L(n) \le 1/(2n)$이고 $L(n)$은 $\infty$로 발산한다.
   - (ii) $(n/L(n))$은 순증가이고 $n/L(n) \ge \sqrt{n}/2$이며
     $$
     \sum_{k=1}^{n} \frac{1}{\sqrt{k\,L(k)}} \le 4\sqrt{\frac{n}{L(n)}}
     $$
     이다.
   - (iii) $(a_n)$은 순증가이고, $a_n/\sqrt{n}$은 $\infty$로 발산하며 $a_n/n$은 $0$으로 수렴한다. $m \le n$이면 $a_n/a_m \le n/m$이다.
2. (지수 부등식) $Y_1, \dots, Y_n$이 독립인 확률변수이고 $\beta \ge 0$이 있어 모든 $i$에서 $|Y_i| \le \beta$, $\mathbb{E}(Y_i) = 0$, $\mathbb{E}(Y_i^2) \le 1$이라 하자. $T_k = Y_1 + \dots + Y_k$로 두면 모든 실수 $\theta > 0$과 $\lambda$에서
   $$
   \begin{aligned}
   &P\Bigl(\max_{1 \le k \le n} T_k \ge \lambda\Bigr) \\
   &\quad \le \exp\Bigl(-\theta\lambda + \frac{n\theta^2}{2}\exp(\theta\beta)\Bigr)
   \end{aligned}
   $$
   이다.
3. (자르기) $\delta > 0$이고 $b_k = \delta\sqrt{k/L(k)}$, $Y_k' = X_k\chi_{\{|X_k| \le b_k\}}$라 하자. $T_n = \sum_{k=1}^{n} (Y_k' - \mathbb{E}(Y_k'))$로 두면 $(S_n - T_n)/a_n$은 거의 확실히 $0$으로 수렴한다.
4. (**위쪽 어림**) 거의 확실히, 모든 $\varepsilon > 0$에 대하여 어떤 번호부터
   $$
   |S_n| < (1 + \varepsilon)\,a_n
   $$
   이다.
5. (일반의 평균과 분산) $(X_n)$이 독립이고 모든 $X_n$이 같은 분포를 가지며 기댓값이 $\mu$, 분산이 $v$라 하자. $v = 0$이어도 된다. 거의 확실히, 모든 $\varepsilon > 0$에 대하여 어떤 번호부터 $|X_1 + \dots + X_n - n\mu| < (\sqrt{v} + \varepsilon)\,a_n$이다.
:::

:::english
Put $L(1) = 1$, $L(n) = \max\{1, \ln(\ln n)\}$ for $n \ge 2$, and $a_n = \sqrt{2n\,L(n)}$. In (3) and (4), $(X_n)$ are independent with the same law, $\mathbb{E}(X_1) = 0$, $\mathbb{E}(X_1^2) = 1$, and $S_n = X_1 + \dots + X_n$.

1. (i) $0 \le L(n+1) - L(n) \le 1/(2n)$ and $L(n) \to \infty$. (ii) $(n/L(n))$ is strictly increasing, $n/L(n) \ge \sqrt{n}/2$, and $\sum_{k=1}^{n} 1/\sqrt{k\,L(k)} \le 4\sqrt{n/L(n)}$. (iii) $(a_n)$ is strictly increasing, $a_n/\sqrt{n} \to \infty$, $a_n/n \to 0$, and $a_n/a_m \le n/m$ for $m \le n$.
2. Let $Y_1, \dots, Y_n$ be independent with $|Y_i| \le \beta$, $\mathbb{E}(Y_i) = 0$, $\mathbb{E}(Y_i^2) \le 1$ for some $\beta \ge 0$, and $T_k = Y_1 + \dots + Y_k$. Then for all real $\theta > 0$ and $\lambda$, $P(\max_{1 \le k \le n} T_k \ge \lambda) \le \exp(-\theta\lambda + \frac{n\theta^2}{2}\exp(\theta\beta))$.
3. Let $\delta > 0$, $b_k = \delta\sqrt{k/L(k)}$, let $Y_k'$ equal $X_k$ where $|X_k| \le b_k$ and $0$ elsewhere, and $T_n = \sum_{k=1}^{n} (Y_k' - \mathbb{E}(Y_k'))$. Then $(S_n - T_n)/a_n \to 0$ almost surely.
4. (**Upper bound**) Almost surely, for every $\varepsilon > 0$, $|S_n| < (1 + \varepsilon)\,a_n$ from some index on.
5. Let $(X_n)$ be independent with the same law, mean $\mu$ and variance $v$; $v = 0$ is allowed. Almost surely, for every $\varepsilon > 0$, $|X_1 + \dots + X_n - n\mu| < (\sqrt{v} + \varepsilon)\,a_n$ from some index on.
:::

## 직관

공정한 동전으로 한 걸음씩 걷는 사람은 $n$걸음 뒤에 출발점에서 대략 $\sqrt{n}$만큼 떨어져 있습니다. 중심극한정리가 말하는 것이 이것입니다. 그런데 끝없이 걷는 동안 가끔은 $\sqrt{n}$의 몇 배까지 나갈 것입니다. 얼마나 멀리까지 나갈까요?

정해진 $n$에서 $\sqrt{n}$의 $x$배보다 멀리 있을 확률은 대략 $\exp(-x^2/2)$의 크기입니다. 시각 $n$마다 새로운 기회를 얻는 것은 아닙니다. 위치는 천천히 바뀌므로, 걸음 수가 두 배쯤 늘어날 때마다 새 기회를 한 번 얻는다고 보는 것이 맞습니다. 걸음 수 $n$까지의 기회는 $\ln n$번 정도입니다. 그러니 기회마다의 확률이 $1/\ln n$보다 눈에 띄게 작으면 나쁜 일은 유한 번만 일어납니다. $\exp(-x^2/2) = 1/\ln n$을 풀면 $x = \sqrt{2\ln(\ln n)}$입니다. 반복로그는 여기서 나옵니다.

$\ln(\ln n)$은 몹시 느리게 자랍니다. $n$이 $10^{100}$이어도 $5.5$가 안 됩니다. 그래서 $a_n$은 $\sqrt{n}$보다 아주 조금 클 뿐입니다. $n$이 작을 때 $\ln(\ln n)$이 음수이거나 아주 작은 것은 극한과 상관없으므로 $L(n)$을 $1$ 이상으로 잘라 두었습니다.

증명의 어려움은 항이 유계가 아니라는 데 있습니다. 지수 부등식은 유계인 항에만 쓸 수 있습니다. 그래서 $k$번째 항을 $\sqrt{k/L(k)}$의 작은 배수에서 자릅니다. 이 높이는 잘라 낸 부분의 합이 $a_n$에 견주어 무시할 만하면서 지수 부등식의 오차도 작게 하는 경계입니다.

## 증명

:::idea
(2)에서 $\lambda = (1 + \varepsilon)a_n$, $\theta = (1 + \varepsilon)\sqrt{2L(n)/n}$으로 두고 자르는 높이의 $\delta$를 작게 잡으면 오른쪽이 $\exp(-(1 + \varepsilon)L(n))$ 이하가 된다. 번호 $n_k$를 등비수열처럼 잡으면 이 확률의 합이 유한하다. $n_{k-1}$과 $n_k$ 사이의 번호는 최댓값에 대한 부등식이 맡는다.
:::

:::hint
$u_n = n/L(n)$으로 두고 $u_n - u_{n-1}$을 아래에서 어림하면 (1)의 합은 $\sqrt{u_n}$의 차로 막힌다.
:::

:::hint
(3)에서 잘라 낸 부분 $|X_k| - |Y_k'|$의 기댓값을 $\sqrt{kL(k)}$로 나누어 모두 더하라. 합과 기댓값의 차례를 바꾸면 $|X_1|$의 값마다 (1)의 유한한 합이 나온다.
:::

:::hint
$\exp(y) \le 1 + y + \frac{1}{2}y^2\exp(|y|)$이다. 기댓값을 잡으면 $y$의 항은 사라진다.
:::

:::proof
**(1)** (i) $\ln$이 순증가이므로 $L(n) \le L(n+1)$이다. $L(n+1) = 1$이면 $L(n) = 1$이고 차는 $0$이다. $L(n+1) > 1$이면 $\ln(n+1) > e$이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $2 < e$이므로 $\ln(n+1) > 2$이고, $n + 1 > e^2 > 4$에서 $n \ge 4$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln(n+1) - \ln n \le 1/n \le 1/4$이고, 같은 (8)에 의해 $e > 9/4$이므로 $\ln n > 9/4 - 1/4 = 2$이다. 같은 (6)을 다시 쓰면
$$
\begin{aligned}
L(n+1) - L(n) &\le \ln\Bigl(\frac{\ln(n+1)}{\ln n}\Bigr) \\
&\le \frac{\ln(n+1) - \ln n}{\ln n} \\
&\le \frac{1}{n\ln n} \le \frac{1}{2n}
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $L(n)$은 $\infty$로 발산한다.

(ii) $u_0 = 0$, $u_n = n/L(n)$으로 두자. $n \ge 2$이면 (i)에 의해 $(n-1)(L(n) - L(n-1)) \le 1/2$이고 $L(n-1) \ge 1$이므로
$$
\begin{aligned}
&u_n - u_{n-1} \\
&\quad = \frac{nL(n-1) - (n-1)L(n)}{L(n)L(n-1)} \\
&\quad \ge \frac{L(n-1) - 1/2}{L(n)L(n-1)} \\
&\quad \ge \frac{1}{2L(n)}
\end{aligned}
$$
이다. $n = 1$이면 왼쪽이 $1$이므로 이 부등식은 모든 $n$에서 성립한다. 따라서 $(u_n)$은 순증가이다. 지수·로그·거듭제곱의 무한대에서의 극한의 (4)에 의해 $\ln(\ln n) \le \ln n < 2\sqrt{n}$이므로($n \ge 2$) $L(n) \le 2\sqrt{n}$이고 $u_n \ge \sqrt{n}/2$이다. $\sqrt{kL(k)} = L(k)\sqrt{u_k}$이므로
$$
\begin{aligned}
\frac{1}{\sqrt{kL(k)}} &\le \frac{2(u_k - u_{k-1})}{\sqrt{u_k}} \\
&\le 4\bigl(\sqrt{u_k} - \sqrt{u_{k-1}}\bigr)
\end{aligned}
$$
이다. 둘째 부등식은 $\sqrt{u_k} + \sqrt{u_{k-1}} \le 2\sqrt{u_k}$에서 나온다. $k = 1$부터 $n$까지 더하면 된다.

(iii) $n\,L(n)$은 순증가이므로 $(a_n)$도 그러하다. $a_n/\sqrt{n} = \sqrt{2L(n)}$은 $\infty$로 발산한다. $a_n = n\sqrt{2/u_n}$이므로 $a_n/n$은 $0$으로 수렴하고, $m \le n$이면 $a_n/a_m = (n/m)\sqrt{u_m/u_n} \le n/m$이다.

**(2)** [[exponential-power-series|지수함수의 멱급수]]의 (1)과, $0$ 이상인 모든 정수 $j$에서 $(j+2)! \ge 2 \cdot j!$이라는 것에 의해 모든 실수 $y$에서
$$
\begin{aligned}
\exp(y) - 1 - y &\le \sum_{j=0}^{\infty} \frac{|y|^{j+2}}{(j+2)!} \\
&\le \frac{y^2}{2}\exp(|y|)
\end{aligned}
$$
이다. $y = \theta Y_i$로 두고 기댓값을 잡으면 지수함수의 덧셈 법칙의 (4)에 의해
$$
\begin{aligned}
\mathbb{E}\bigl(\exp(\theta Y_i)\bigr) &\le 1 + \frac{\theta^2}{2}\exp(\theta\beta) \\
&\le \exp\Bigl(\frac{\theta^2}{2}\exp(\theta\beta)\Bigr)
\end{aligned}
$$
이다. [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (3)에 의해
$$
\mathbb{E}\bigl(\exp(\theta T_n)\bigr) \le \exp\Bigl(\frac{n\theta^2}{2}\exp(\theta\beta)\Bigr)
$$
이다. $T_0 = 0$으로 두고 $i > n$에서는 $Y_i = 0$으로 늘리자. [[filtration-and-martingale|여과와 마팅게일]]의 (4)에 의해 $(T_k)$는 마팅게일이다. $x$에서의 값이 $\exp(\theta x)$인 함수는 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)와 [[convex-function|볼록함수]]의 (2)에 의해 볼록이고 $(T_k)$의 각 항은 유계이므로 여과와 마팅게일의 (2)에 의해 $(\exp(\theta T_k))$는 하방 마팅게일이다. [[optional-sampling-theorem|임의 표본 정리]]의 (5)에 의해
$$
\begin{aligned}
&\exp(\theta\lambda) \\
&\quad \cdot P\Bigl(\max_{0 \le k \le n} \exp(\theta T_k) \ge \exp(\theta\lambda)\Bigr) \\
&\quad \le \mathbb{E}\bigl(\exp(\theta T_n)\bigr)
\end{aligned}
$$
이다. $1 \le k \le n$인 어떤 $k$에서 $T_k \ge \lambda$이면 왼쪽의 사건이 일어나므로 결론이 나온다.

**(3)** $c_k = \sqrt{kL(k)}$, $Y_k'' = X_k - Y_k'$로 두자. $(c_k)$는 단조증가이고 $1/c_k$은 $0$으로 수렴한다. $|X_1(\omega)| = y > 0$이면, $b_k < y$는 $u_k < y^2/\delta^2$과 같은 말이고 $(u_k)$는 순증가이며 $\infty$로 발산하므로, 이것을 만족하는 $k$는 어떤 $r \ge 0$에 대하여 $1, \dots, r$이다. (1)에 의해 $r \ge 1$이면
$$
\sum_{k=1}^{r} \frac{1}{c_k} \le 4\sqrt{u_r} \le \frac{4y}{\delta}
$$
이다. 모든 $X_k$가 $X_1$과 같은 분포를 가지므로 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \frac{\mathbb{E}(|Y_k''|)}{c_k} \\
&\quad = \mathbb{E}\Bigl(|X_1|\sum_{k=1}^{\infty} \frac{\chi_{\{|X_1| > b_k\}}}{c_k}\Bigr) \\
&\quad \le \frac{4}{\delta}\,\mathbb{E}(X_1^2) = \frac{4}{\delta}
\end{aligned}
$$
이다. 따라서 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 거의 확실히 $\sum_{k=1}^{\infty} |Y_k''|/c_k < \infty$이다. [[strong-law-with-summable-variances|콜모고로프의 강법칙과 크로네커 보조정리]]의 (2)에 의해 거의 확실히 $\frac{1}{c_n}\sum_{k=1}^{n} |Y_k''|$은 $0$으로 수렴하고, $\frac{1}{c_n}\sum_{k=1}^{n} \mathbb{E}(|Y_k''|)$도 $0$으로 수렴한다. $\mathbb{E}(X_k) = 0$이므로 $\mathbb{E}(Y_k') = -\mathbb{E}(Y_k'')$이고
$$
S_n - T_n = \sum_{k=1}^{n} Y_k'' - \sum_{k=1}^{n} \mathbb{E}(Y_k'')
$$
이다. $a_n = \sqrt{2}\,c_n$이므로 결론이 나온다.

**(4)** (한 번호의 확률) $\varepsilon > 0$이라 하고
$$
\delta = \frac{1}{2\sqrt{2}\,(1 + \varepsilon)}\ln\Bigl(\frac{1 + 2\varepsilon}{1 + \varepsilon}\Bigr)
$$
로 두자. $\delta > 0$이다. 이 $\delta$로 (3)의 $T_n$을 만든다. $n$을 고정하고 $Y_k = Y_k' - \mathbb{E}(Y_k')$라 하자. $k \le n$이면 $|Y_k| \le 2b_k \le 2b_n$이고 $\mathbb{E}(Y_k^2) \le \mathbb{E}(Y_k'^2) \le 1$이며, σ-대수의 독립의 (6)에 의해 $Y_1, \dots, Y_n$은 독립이다.
$$
\begin{aligned}
&\theta = (1 + \varepsilon)\sqrt{\frac{2L(n)}{n}}, \\
&\lambda = (1 + \varepsilon)a_n
\end{aligned}
$$
으로 두고 (2)를 쓴다. $\theta \cdot 2b_n = 2\sqrt{2}\,(1 + \varepsilon)\delta$이므로 $\exp(\theta \cdot 2b_n) = (1 + 2\varepsilon)/(1 + \varepsilon)$이다. $\theta\lambda = 2(1 + \varepsilon)^2L(n)$이고 $n\theta^2/2 = (1 + \varepsilon)^2L(n)$이므로 지수는
$$
\begin{aligned}
&-(1 + \varepsilon)^2L(n)\Bigl(2 - \frac{1 + 2\varepsilon}{1 + \varepsilon}\Bigr) \\
&\quad = -(1 + \varepsilon)L(n)
\end{aligned}
$$
이다. 곧 모든 $n$에서
$$
\begin{aligned}
&P\Bigl(\max_{1 \le k \le n} T_k \ge (1 + \varepsilon)a_n\Bigr) \\
&\quad \le \exp\bigl(-(1 + \varepsilon)L(n)\bigr)
\end{aligned}
$$
이다.

(드문 번호) $\rho = 1 + \varepsilon$이라 하고, $\rho^k$ 이상인 가장 작은 자연수를 $n_k$라 하자. $\rho^k \le n_k < \rho^k + 1$이고 $(n_k)$는 단조증가이며 $\infty$로 발산한다. $n_k \ge 2$이므로 $L(n_k) \ge \ln(\ln n_k) \ge \ln(k\ln\rho)$이고
$$
\begin{aligned}
&\exp\bigl(-(1 + \varepsilon)L(n_k)\bigr) \\
&\quad \le (\ln\rho)^{-(1+\varepsilon)}\,k^{-(1+\varepsilon)}
\end{aligned}
$$
이다. [[p-series|p-급수]]의 (1)에 의해 오른쪽의 합은 유한하다. [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)에 의해 거의 확실히, 어떤 $k$부터 $\max_{1 \le i \le n_k} T_i < (1 + \varepsilon)a_{n_k}$이다.

(사이의 번호) 그런 $\omega$를 잡자. $n_{k-1} < n \le n_k$이면 (1)에 의해
$$
\begin{aligned}
T_n &< (1 + \varepsilon)\,a_{n_k} \\
&\le (1 + \varepsilon)\,\frac{n_k}{n_{k-1}}\,a_{n_{k-1}} \\
&\le (1 + \varepsilon)\,\frac{n_k}{n_{k-1}}\,a_n
\end{aligned}
$$
이다. $n_k/n_{k-1} \le \rho + \rho^{-(k-1)}$이므로 어떤 $k$부터 이 비는 $1 + 2\varepsilon$ 이하이다. $n_1$보다 큰 자연수는 모두 $n_{k-1} < n \le n_k$인 $k \ge 2$를 가지므로, 어떤 번호부터 $T_n < (1 + \varepsilon)(1 + 2\varepsilon)a_n$이다. (3)과 합치면 거의 확실히, 어떤 번호부터
$$
S_n < \bigl((1 + \varepsilon)(1 + 2\varepsilon) + \varepsilon\bigr)a_n
$$
이다.

(마무리) $j$가 자연수일 때 $\varepsilon = 1/j$로 둔 위의 사건은 모두 확률이 $1$이고, 그 교집합의 확률도 $1$이다. $j$가 커지면 괄호 안의 수는 $1$로 수렴하므로, 거의 확실히 모든 $\varepsilon > 0$에 대하여 어떤 번호부터 $S_n < (1 + \varepsilon)a_n$이다. $(-X_n)$도 같은 가정을 만족하므로 $-S_n$에서도 그러하다.

**(5)** $v > 0$이면 $(X_n - \mu)/\sqrt{v}$에 (4)를 쓰고 $\varepsilon$ 대신 $\varepsilon/\sqrt{v}$를 넣는다. $v = 0$이면 거의 확실히 모든 $n$에서 $X_n = \mu$이므로 왼쪽은 $0$이고 $a_n > 0$이다.
:::

## 예시와 반례

:::example[동전 백만 번]
공정한 동전으로 $\pm 1$씩 움직이는 걸음에서 $n = 10^6$이면 $L(n) \approx 2.63$이고 $a_n \approx 2292$입니다. 표준편차 $\sqrt{n} = 1000$의 약 $2.3$배입니다. (4)는 걸음을 끝없이 할 때 어떤 번호부터 경계를 지킨다는 정리이고, 그 번호가 $10^6$보다 작다는 말은 아닙니다.
:::

:::example[강법칙의 빠르기]
[[strong-law-with-summable-variances|콜모고로프의 강법칙과 크로네커 보조정리]]의 (4)는 부분합을 $n^{1/2 + \delta}$로 나누면 $0$으로 간다고 말합니다. (5)는 평균과 $\mu$의 차가 $\sqrt{2L(n)/n}$의 상수배 안에 있다고 말합니다. $L(n)$은 $n$의 어떤 양의 거듭제곱보다도 느리게 자라므로 더 자세한 어림입니다.
:::

:::counterexample[분산이 없으면]
$X_1$과 $-X_1$이 같은 분포를 갖고 $t \ge 1$에서 $P(|X_1| > t) = t^{-3/2}$라 합시다. $\mathbb{E}(|X_1|)$은 유한하고 평균은 $0$이지만 $\mathbb{E}(X_1^2) = \infty$입니다. 이런 분포를 갖는 독립인 열이 주어졌다고 하고 $C \ge 1$을 어떤 수로든 잡읍시다. $L(n) \le 3n^{1/3}$이므로 $a_n \le 3n^{2/3}$이고
$$
P(|X_n| > 2Ca_n) \ge (6C)^{-3/2}\,\frac{1}{n}
$$
입니다. 오른쪽의 합이 $\infty$이므로 [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]에 의해 거의 확실히 끝없이 많은 $n$에서 $|X_n| > 2Ca_n$입니다. 그때 $|S_n|$과 $|S_{n-1}|$ 가운데 하나는 $Ca_n$보다 크므로, $C$를 아무리 크게 잡아도 어떤 번호부터 $|S_n| \le Ca_n$인 일은 일어나지 않습니다.
:::

## 확인 질문

:::check[증명에서 모든 $n$의 확률을 더하지 않고 $n_k$만 쓴 까닭은?]
한 번호의 확률의 어림은 $n \ge 16$에서 $(\ln n)^{-(1 + \varepsilon)}$인데, 이것을 모든 $n$에서 더하면 $\infty$입니다. 번호를 등비수열처럼 잡으면 $\ln n_k$가 $k$에 비례하므로 합이 유한해집니다. 그 사이의 번호는 확률을 따로 더하지 않고 $n_k$까지의 최댓값으로 한꺼번에 막았습니다.
:::

:::check[(4)에서 중심극한정리를 썼는가?]
쓰지 않았습니다. 지수 부등식은 정규분포의 꼬리와 같은 모양의 상계를 모든 $n$에서 직접 줍니다. 분포의 극한만으로는 $n$과 함께 커지는 $\sqrt{2L(n)}$의 자리에서 확률이 얼마나 작은지를 알 수 없습니다.
:::
