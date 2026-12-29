---
title: 분위수와 정확한 신뢰구간
title_en: Quantiles and Exact Confidence Intervals
aliases: [t분포의 분위수, 카이제곱분포의 분위수, F분포의 분위수, t 신뢰구간, 분산의 신뢰구간, exact confidence interval, t interval, "confidence interval for the variance", pivotal quantity, "quantiles of the t, chi-squared and F distributions"]
kind: theorem
field: probability
msc: ["62F25", "62E15"]
level: undergrad
summary: "구간 위의 연속이고 양수인 밀도에는 오른쪽 확률이 α 인 점이 정확히 하나 있다. 이것으로 카이제곱분포, t분포, F분포의 상위 α 분위수를 정하고 서로의 관계를 보인다. 이 분위수로 정규표본의 평균과 분산, 지수표본의 비율을 담을 확률이 표본의 크기와 모수에 상관없이 정확히 1 − α 인 구간을 만든다."
requires: [probability-density-on-an-open-set, density-of-a-statistic, independence-and-samples-with-densities, gamma-and-beta-densities, normal-distribution, chi-squared-distribution, student-t-and-f-distributions, normal-sample-theorem, upper-normal-quantile, natural-logarithm]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "2.1절, Definition 2.6 (p.9); 표기표의 z_α 줄과 χ²_{k,α}, t_{k,α} 줄; 16.1절, Definition 16.1, Remark 16.2, Definition 16.3 (p.131); 16.3절, Theorem 16.6 (p.132–133), Theorem 16.9 (p.133–134); 16.4절 Worked Examples, Example 16.10, Example 16.11, Example 16.12 (p.134); 16.5.1절 (p.135)"
    checked: original
    note: "출처 Definition 16.1 은 모수를 담을 확률의 하한이 1 − α 이상인 구간을 신뢰구간이라 하고, Theorem 16.6 은 분포가 모수에 따르지 않는 양(pivot)에서 신뢰구간을 얻는다. 이 항목은 확률이 모든 모수에서 정확히 1 − α 인 경우만 정한다. (4)의 (ii), (iii), (iv)가 차례로 Example 16.10, 16.11, 16.12 의 구간이고, (i)은 Example 16.10 이 σ 를 아는 경우로 적은 것이다. Theorem 16.9 는 가장 짧은 구간을 다루고, 이 항목은 길이를 비교하지 않는다. Remark 16.2(p.131)는 자료를 본 뒤의 구간에 확률을 말할 수 없다는 것으로 반례 '자료를 본 뒤의 확률'과 같은 내용이고, 16.5.1절(p.135)은 t 의 분위수 대신 z 의 분위수를 쓴 구간이 모수를 담는 비율을 모의실험으로 구하며 반례 't 대신 z 를 쓰면'과 같은 발상이다. Definition 2.6(p.9)은 분위수를 정한다."
  - ref: statproofbook
    loc: "Definition: Quantile function (D/qf), Confidence interval (D/ci)"
    checked: original
    note: "출처는 누적분포함수의 값이 p 와 같은 가장 작은 점을 p 의 분위수로 정한다. 이 항목의 상위 α 분위수는 연속이고 양수인 밀도에서 p = 1 − α 로 읽은 것이다. D/ci 는 모든 모수에서 모수를 담을 확률이 정확히 γ = 1 − α 인 구간을 신뢰구간이라 하며, 이 항목의 정확한 신뢰구간과 같은 꼴이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 2.2절의 분위수 (p.5); 8강 3절 Pivotal statistics, Example 4 (p.6–7); 11강, Definition 1 (p.1), 1절 Test inversion, Example 1 (p.2), Example 2 (p.3)"
    checked: original
    note: "11강의 Definition 1 은 모수를 담을 확률의 하한이 1 − α 이상인 것으로 신뢰집합을 정한다. Example 1 은 분산을 아는 정규표본의 평균의 구간, Example 2 는 분산의 구간과 t 구간을 검정을 뒤집어 얻으며, (4)의 구간들과 같은 대상이다. 8강 3절은 분포가 모수에 따르지 않는 통계량을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
밀도, 사건, 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이며, 표본과 $\overline{X}_n$은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. $\varphi_{\mu,\sigma^2}$는 [[normal-distribution|정규분포]]의 것이고, $\chi^2_k$는 [[chi-squared-distribution|카이제곱분포]]의 것이며, $t_k$와 $F_{a,b}$는 [[student-t-and-f-distributions|t분포와 F분포]]의 것이다. 지수밀도 $\gamma_{1,\lambda}$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이고, 표본분산 $V_n$은 [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 것이며, $z_\alpha$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 것이다. $\ln$은 [[natural-logarithm]]의 것이다. $k$, $a$, $b$, $n$은 자연수이고 $\alpha$는 $0 < \alpha < 1$인 실수이다.

**상위 $\alpha$ 분위수.** $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고, $q$가 $J$ 위의 밀도이며 연속이고 모든 값이 양수라 하자. 아래 (1)에 의해 $P_q(\{t \in J : t > c\}) = \alpha$인 $c \in J$가 정확히 하나 있다. 이 $c$를 $q$의 **상위 $\alpha$ 분위수**(upper $\alpha$ quantile)라 한다. $\chi^2_k$, $t_k$, $F_{a,b}$의 밀도의 상위 $\alpha$ 분위수를 차례로 $\chi^2_{k,\alpha}$, $t_{k,\alpha}$, $F_{a,b,\alpha}$로 쓴다. $N(0, 1)$의 밀도의 상위 $\alpha$ 분위수는 $z_\alpha$이다.

**정확한 신뢰구간.** $U$가 유클리드 공간의 공집합이 아닌 열린집합이고, 공집합이 아닌 집합 $\Theta$의 원소 $\theta$마다 $U$ 위의 밀도 $p_\theta$와 실수 $u(\theta)$가 정해져 있다고 하자. 연속함수 $L, R : U \to \mathbb{R}$가 모든 점에서 $L \le R$이고, 모든 $\theta \in \Theta$에서 $\{x \in U : L(x) \le u(\theta) \le R(x)\}$가 사건이며 그 $p_\theta$에 관한 확률이 $1 - \alpha$일 때, $x$에 닫힌구간 $[L(x), R(x)]$를 짝짓는 함수를 $u(\theta)$에 대한 수준 $1 - \alpha$의 **정확한 신뢰구간**(exact confidence interval)이라 한다. $L$과 $R$은 $\theta$를 쓰지 않고 정한 함수이다.

다음이 성립한다.

1. (분위수의 존재와 성질) $J$와 $q$가 위와 같다고 하자.
   - (i) $P_q(\{t \in J : t > c\}) = \alpha$인 $c \in J$가 정확히 하나 있다. 이것을 $c_\alpha$로 쓰면, $0 < \alpha < \beta < 1$일 때 $c_\beta < c_\alpha$이다.
   - (ii) $p$가 열린집합 $U$ 위의 밀도이고 연속인 $T : U \to J$가 $q$를 밀도로 가지면 $P_p(T > c_\alpha) = \alpha$이고
     $$
     \begin{aligned}
     &P_p(c_{1-\alpha/2} \le T \le c_{\alpha/2}) \\
     &\quad = 1 - \alpha
     \end{aligned}
     $$
     이다.
2. (분위수 사이의 관계)
   - (i) $t_{k,1-\alpha} = -t_{k,\alpha}$이고 $t_{k,1/2} = 0$이다. $t_{k,\alpha/2} > 0$이고, $T$가 $t_k$를 따르면 $|T| \le t_{k,\alpha/2}$일 확률은 $1 - \alpha$이다.
   - (ii) $F_{1,k,\alpha} = (t_{k,\alpha/2})^2$이고 $F_{b,a,1-\alpha} = 1/F_{a,b,\alpha}$이다.
3. (자유도 $2$)
   $$
   \begin{aligned}
   \chi^2_{2,\alpha} &= -2\ln\alpha, \\
   t_{2,\alpha} &= \frac{1 - 2\alpha}{\sqrt{2\alpha(1-\alpha)}}
   \end{aligned}
   $$
   이다.
4. (정확한 신뢰구간의 예) (i)–(iii)에서 $X_1, \dots, X_n$은 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n$인 표본이고 표본공간은 $\mathbb{R}^n$이다. 네 경우 모두 수준 $1 - \alpha$의 정확한 신뢰구간이다.
   - (i) ($\sigma$를 알 때의 평균) $\sigma > 0$을 정해 두고 $\Theta = \mathbb{R}$라 하면, $\mu$에 대하여 양 끝이
     $$
     \overline{X}_n \pm z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}
     $$
     인 구간이다.
   - (ii) ($\sigma$를 모를 때의 평균) $n \ge 2$이고 $\Theta$가 $\mu \in \mathbb{R}$, $\sigma > 0$인 $(\mu, \sigma)$ 전체의 집합이면, $\mu$에 대하여 양 끝이
     $$
     \overline{X}_n \pm t_{n-1,\alpha/2}\sqrt{\frac{V_n}{n}}
     $$
     인 구간이다.
   - (iii) (분산) (ii)의 $n$과 $\Theta$에서, $\sigma^2$에 대하여
     $$
     \Bigl[\frac{(n-1)V_n}{\chi^2_{n-1,\alpha/2}},\ \frac{(n-1)V_n}{\chi^2_{n-1,1-\alpha/2}}\Bigr]
     $$
     이다.
   - (iv) (지수밀도의 비율) $X_1, \dots, X_n$이 $\gamma_{1,\lambda}$에서 뽑은 크기 $n$인 표본이고 $\Theta = (0, \infty)$, $S_n = X_1 + \cdots + X_n$이면, $\lambda$에 대하여
     $$
     \Bigl[\frac{\chi^2_{2n,1-\alpha/2}}{2S_n},\ \frac{\chi^2_{2n,\alpha/2}}{2S_n}\Bigr]
     $$
     이다.
:::

:::english
Densities, events and probabilities are those of the entry on probability densities on an open set, the density of a statistic is that of the entry on the density of a continuous statistic, and samples and $\overline{X}_n$ are those of the entry on independence with densities. $\varphi_{\mu,\sigma^2}$ is that of the entry on the normal distribution, $\chi^2_k$ that of the entry on the chi-squared distribution, and $t_k$ and $F_{a,b}$ those of the entry on the t- and F-distributions. The exponential density $\gamma_{1,\lambda}$ is that of the entry on gamma and beta densities, the sample variance $V_n$ that of the entry on the sample mean and sample variance of a normal sample, and $z_\alpha$ that of the entry on upper quantiles of the standard normal. $\ln$ is the natural logarithm. Here $k$, $a$, $b$, $n$ are positive integers and $\alpha$ is a real with $0 < \alpha < 1$.

**Upper $\alpha$ quantiles.** Let $J$ be a bounded or unbounded open interval of $\mathbb{R}$ and let $q$ be a density on $J$ that is continuous with all values positive. By (1) below there is exactly one $c \in J$ with $P_q(\{t \in J : t > c\}) = \alpha$. This $c$ is the **upper $\alpha$ quantile** of $q$. We write $\chi^2_{k,\alpha}$, $t_{k,\alpha}$, $F_{a,b,\alpha}$ for the upper $\alpha$ quantiles of the densities of $\chi^2_k$, $t_k$, $F_{a,b}$ respectively. The upper $\alpha$ quantile of the density of $N(0, 1)$ is $z_\alpha$.

**Exact confidence intervals.** Let $U$ be a nonempty open subset of a Euclidean space, and for each element $\theta$ of a nonempty set $\Theta$ let a density $p_\theta$ on $U$ and a real $u(\theta)$ be given. Suppose that continuous functions $L, R : U \to \mathbb{R}$ satisfy $L \le R$ at every point and that for every $\theta \in \Theta$ the set $\{x \in U : L(x) \le u(\theta) \le R(x)\}$ is an event whose probability with respect to $p_\theta$ is $1 - \alpha$. Then the function assigning to $x$ the closed interval $[L(x), R(x)]$ is an **exact confidence interval** for $u(\theta)$ of level $1 - \alpha$. $L$ and $R$ are functions defined without using $\theta$.

The following hold.

1. (Existence and properties of quantiles) Let $J$ and $q$ be as above.
   - (i) There is exactly one $c \in J$ with $P_q(\{t \in J : t > c\}) = \alpha$. Writing $c_\alpha$ for it, we have $c_\beta < c_\alpha$ whenever $0 < \alpha < \beta < 1$.
   - (ii) If $p$ is a density on an open set $U$ and a continuous $T : U \to J$ has density $q$, then $P_p(T > c_\alpha) = \alpha$ and
     $$
     \begin{aligned}
     &P_p(c_{1-\alpha/2} \le T \le c_{\alpha/2}) \\
     &\quad = 1 - \alpha.
     \end{aligned}
     $$
2. (Relations between quantiles)
   - (i) $t_{k,1-\alpha} = -t_{k,\alpha}$ and $t_{k,1/2} = 0$. We have $t_{k,\alpha/2} > 0$, and if $T$ follows $t_k$ then the probability of $|T| \le t_{k,\alpha/2}$ is $1 - \alpha$.
   - (ii) $F_{1,k,\alpha} = (t_{k,\alpha/2})^2$ and $F_{b,a,1-\alpha} = 1/F_{a,b,\alpha}$.
3. (Two degrees of freedom)
   $$
   \begin{aligned}
   \chi^2_{2,\alpha} &= -2\ln\alpha, \\
   t_{2,\alpha} &= \frac{1 - 2\alpha}{\sqrt{2\alpha(1-\alpha)}}.
   \end{aligned}
   $$
4. (Examples of exact confidence intervals) In (i)–(iii), $X_1, \dots, X_n$ is a sample of size $n$ from $\varphi_{\mu,\sigma^2}$ and the sample space is $\mathbb{R}^n$. All four are exact confidence intervals of level $1 - \alpha$.
   - (i) (Mean with known $\sigma$) Fix $\sigma > 0$ and let $\Theta = \mathbb{R}$. For $\mu$, the interval with endpoints
     $$
     \overline{X}_n \pm z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}.
     $$
   - (ii) (Mean with unknown $\sigma$) Let $n \ge 2$ and let $\Theta$ be the set of all $(\mu, \sigma)$ with $\mu \in \mathbb{R}$ and $\sigma > 0$. For $\mu$, the interval with endpoints
     $$
     \overline{X}_n \pm t_{n-1,\alpha/2}\sqrt{\frac{V_n}{n}}.
     $$
   - (iii) (Variance) With $n$ and $\Theta$ as in (ii), for $\sigma^2$, the interval
     $$
     \Bigl[\frac{(n-1)V_n}{\chi^2_{n-1,\alpha/2}},\ \frac{(n-1)V_n}{\chi^2_{n-1,1-\alpha/2}}\Bigr].
     $$
   - (iv) (Rate of an exponential density) Let $X_1, \dots, X_n$ be a sample of size $n$ from $\gamma_{1,\lambda}$, $\Theta = (0, \infty)$ and $S_n = X_1 + \cdots + X_n$. For $\lambda$, the interval
     $$
     \Bigl[\frac{\chi^2_{2n,1-\alpha/2}}{2S_n},\ \frac{\chi^2_{2n,\alpha/2}}{2S_n}\Bigr].
     $$
:::

## 직관

신뢰구간을 만드는 방법은 네 경우 모두 같습니다. 자료와 모르는 모수로 만든 양 가운데 분포가 모수에 따르지 않는 것을 찾습니다. 정규표본에서는 $(\overline{X}_n - \mu)/\sqrt{V_n/n}$이 그렇고, 언제나 $t_{n-1}$을 따릅니다. 이 양이 두 분위수 사이에 있을 확률은 $1 - \alpha$이고, 그 부등식을 모수에 대해 풀면 구간이 나옵니다.

구간의 뜻은 조심해서 읽어야 합니다. $\mu$는 정해진 수이고 움직이는 것은 표본에 따라 달라지는 구간입니다. 확률 $1 - \alpha$는 이 방법으로 구간을 만들 때 $\mu$를 담을 확률입니다. 자료를 하나 얻어 구간을 계산하고 나면 그 구간은 $\mu$를 담거나 담지 않거나 둘 가운데 하나입니다.

이산형의 [[asymptotic-confidence-interval|평균의 근사 신뢰구간]]도 꼴은 비슷하지만 말하는 내용이 다릅니다. 그쪽은 정규분포를 가정하지 않는 대신 $n$이 커질 때의 극한만 말합니다. 여기서는 정규분포를 가정하는 대신 $n = 2$에서도 확률이 정확합니다.

## 증명

:::idea
연속이고 양수인 밀도의 누적확률은 구간에서 $(0, 1)$로 가는 순증가하는 전단사이다. 신뢰구간은 분포를 아는 양이 두 분위수 사이에 있다는 사건을 모수에 대한 부등식으로 고쳐 쓴 것이다.
:::

:::hint
$V_n = 0$인 점에서는 t분포를 따르는 비가 정해지지 않는다. 이 점들을 넣어도 확률이 같은 까닭은 무엇인가?
:::

:::proof
[[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (n)을 "밀도 (n)", [[density-of-a-statistic|연속인 통계량의 밀도]]의 (n)을 "통계량 (n)", [[student-t-and-f-distributions|t분포와 F분포]]의 (n)을 "t·F (n)"이라 부른다. $c \in J$에서 $F(c) = P_q(\{t \in J : t \le c\})$로 둔다.

**(1)의 증명.** (i) 밀도 (9)의 (iii)에 의해 $F$는 $J$에서 $(0, 1)$로의 순증가하는 전단사이다. $t > c$인 점들의 확률은 $1 - F(c)$이므로, 이것이 $\alpha$인 $c$는 $F(c) = 1 - \alpha$인 하나뿐인 점이다. $\alpha < \beta$이면 $F(c_\beta) = 1 - \beta < 1 - \alpha = F(c_\alpha)$이므로 $c_\beta < c_\alpha$이다.

(ii) 통계량 (7)의 (i)에 의해 $P_p(T \le c_\alpha) = F(c_\alpha) = 1 - \alpha$이므로 첫 식이 성립한다. $\alpha/2 < 1 - \alpha/2$이므로 (i)에 의해 $c_{1-\alpha/2} < c_{\alpha/2}$이고, 통계량 (7)의 (i)과 밀도 (9)의 (i)에 의해 둘째 식의 왼쪽은
$$
\begin{aligned}
&F(c_{\alpha/2}) - F(c_{1-\alpha/2}) \\
&\quad = \Bigl(1 - \frac{\alpha}{2}\Bigr) - \frac{\alpha}{2} = 1 - \alpha
\end{aligned}
$$
이다.

$N(0, 1)$의 밀도에서 $F(c) = \Phi(c)$이므로([[normal-distribution|정규분포]]의 (2)) 그 상위 $\alpha$ 분위수는 $z_\alpha$의 정의와 같다. $\chi^2_k$, $t_k$, $F_{a,b}$의 밀도는 연속이고 모든 값이 양수이다([[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (3), t·F (1)).

**(2)의 증명.** 밀도 $q$에 관해 $J$의 항등함수는 $q$를 밀도로 가지므로, 그 분포를 따르는 통계량이 있다.

(i) $T$가 $t_k$를 따른다고 하자. t·F (4)의 (i)에 의해 $-T$도 $t_k$를 따르고 $P(T \le 0) = 1/2$이므로 $t_{k,1/2} = 0$이다. $c = t_{k,\alpha}$이면 $P(T < -c) = P(-T > c) = \alpha$이고 한 점의 확률은 $0$이므로 $P(T > -c) = 1 - \alpha$이다. 곧 $t_{k,1-\alpha} = -c$이다. $\alpha/2 < 1/2$이므로 (1)의 (i)에 의해 $t_{k,\alpha/2} > t_{k,1/2} = 0$이고, 마지막 말은 (1)의 (ii)에 $t_{k,1-\alpha/2} = -t_{k,\alpha/2}$를 넣은 것이다.

(ii) $T$를 $\mathbb{R}$ 위의 밀도 $f_k$에 관한 항등함수라 하고 $c = t_{k,\alpha/2} > 0$이라 하자. $f_k$는 연속이고 양수이므로 t·F (4)의 (i)에 의해 $T^2$은 $T \ne 0$인 곳에서 $F_{1,k}$를 따른다. $T^2 > c^2$일 확률은 $|T| > c$일 확률이고, (i)에 의해 $\alpha$이다. 따라서 $F_{1,k,\alpha} = c^2$이다. 또 $X$를 밀도 $f_{a,b}$에 관한 $(0, \infty)$의 항등함수라 하고 $c = F_{a,b,\alpha}$라 하자. t·F (4)의 (ii)에 의해 $1/X$는 $F_{b,a}$를 따르고, $1/X < 1/c$일 확률은 $X > c$일 확률 $\alpha$이다. 따라서 $1/X > 1/c$일 확률은 $1 - \alpha$이고 $F_{b,a,1-\alpha} = 1/c$이다.

**(3)의 증명.** $\chi^2_2$의 밀도는 $\gamma_{1,1/2}$이므로 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (5)에 의해 $c > 0$보다 클 확률은 $e^{-c/2}$이고, 이것이 $\alpha$인 $c$는 $-2\ln\alpha$이다. $T$가 $t_2$를 따르면 t·F (6)에 의해 $P(T > c) = \tfrac{1}{2} - c/(2\sqrt{2 + c^2})$이다. $s = 1 - 2\alpha$라 하면 이것이 $\alpha$라는 것은 $c/\sqrt{2 + c^2} = s$라는 것이다. $c = s\sqrt{2/(1 - s^2)}$로 두면 $2 + c^2 = 2/(1 - s^2)$이므로 이 식이 성립한다. $1 - s^2 = 4\alpha(1 - \alpha)$이므로 $c = (1 - 2\alpha)/\sqrt{2\alpha(1 - \alpha)}$이다.

**(4)의 증명.** 네 경우 모두 $L$과 $R$은 표본공간에서 연속이고 $L \le R$이다. (iii)과 (iv)에서는 (1)의 (i)에 의해 $\chi^2_{k,1-\alpha/2} < \chi^2_{k,\alpha/2}$이고 $V_n \ge 0$, $S_n > 0$이기 때문이다.

(i) [[normal-distribution|정규분포]]의 (4)와 (2)에 의해 $\sqrt{n}(\overline{X}_n - \mu)/\sigma$는 $N(0, 1)$을 따른다. $\mu$가 구간에 속하는 것은 정확히 이 값의 절댓값이 $z_{\alpha/2}$ 이하일 때이고, $z_{1-\alpha/2} = -z_{\alpha/2}$이므로([[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (2)) (1)의 (ii)에 의해 그 확률은 $1 - \alpha$이다.

(ii) $N = \{V_n = 0\}$이라 하고, $\mu$가 구간에 속하는 표본 전체의 집합을 $A$라 하자. $\mathbb{R}^n - N$에서 $A$에 속하는 것은 정확히 $(\overline{X}_n - \mu)/\sqrt{V_n/n}$의 절댓값이 $t_{n-1,\alpha/2}$ 이하일 때이다. [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)와 (4)에 의해 $N$은 뺄 수 있는 집합이고 이 비는 $\mathbb{R}^n - N$에서 $t_{n-1}$을 따른다. 따라서 (2)의 (i)에 의해 $A - N$은 $\mathbb{R}^n - N$의 사건이고 확률은 $1 - \alpha$이다. 밀도 (8)의 (i)에 의해 $A$는 $\mathbb{R}^n$의 사건이고 확률은 같다.

(iii) $V_n > 0$이면 $\sigma^2$이 구간에 속하는 것은 정확히
$$
\chi^2_{n-1,1-\alpha/2} \le \frac{(n-1)V_n}{\sigma^2} \le \chi^2_{n-1,\alpha/2}
$$
일 때이다. 가운데 것은 [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)에 의해 $\mathbb{R}^n - N$에서 $\chi^2_{n-1}$을 따르므로 (1)의 (ii)에 의해 확률은 $1 - \alpha$이고, (ii)처럼 밀도 (8)의 (i)으로 $\mathbb{R}^n$에 옮긴다.

(iv) $\lambda$가 구간에 속하는 것은 정확히 $2\lambda S_n$이 $\chi^2_{2n,1-\alpha/2}$와 $\chi^2_{2n,\alpha/2}$ 사이에 있을 때이다(양 끝을 넣는다). [[chi-squared-distribution|카이제곱분포]]의 (4)의 (ii)에 의해 $2\lambda S_n$은 $\chi^2_{2n}$을 따르므로 (1)의 (ii)에 의해 확률은 $1 - \alpha$이다.
:::

## 예시와 반례

:::example[관측 하나로 만드는 신뢰구간]
(4)의 (iv)는 $n = 1$에서도 쓸 수 있습니다. (3)에 의해 $\chi^2_{2,\alpha/2} = -2\ln(\alpha/2)$이므로, 지수밀도 $\gamma_{1,\lambda}$에서 뽑은 관측 $X_1$ 하나로 만든 구간은
$$
\Bigl[\frac{-\ln(1 - \alpha/2)}{X_1},\ \frac{-\ln(\alpha/2)}{X_1}\Bigr]
$$
입니다. $\alpha = 1/10$이면 양 끝은 약 $0.051/X_1$과 $3.00/X_1$입니다. 확률은 정확히 $9/10$이지만 구간이 매우 넓습니다. 정확하다는 말은 확률이 맞다는 뜻이고 구간이 쓸모 있게 좁다는 뜻은 아닙니다.
:::

:::counterexample[t 대신 z 를 쓰면]
$n = 3$이고 $\alpha = 1/20$이라 합시다. (3)에 의해 $t_{2,1/40} = 0.95/\sqrt{0.04875}$이고 약 $4.30$입니다. (4)의 (ii)에서 이 자리에 $z_{1/40}$을 넣으면, [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (4)에 의해 $z_{1/40} < 1.97$이므로 구간이 $\mu$를 담을 확률은 $1.97/\sqrt{2 + 1.97^2}$보다 작고, 이것은 약 $0.812$입니다. $0.95$라고 적었지만 실제로는 다섯 번에 한 번 가까이 빗나갑니다.
:::

:::counterexample[자료를 본 뒤의 확률]
$\varphi_{\mu,1}$에서 뽑은 관측 하나에 (4)의 (i)을 $\sigma = 1$로 써서 $\mu$에 대한 구간을 만들었더니 $[2, 6]$에 가까운 구간이 나왔다고 합시다. "$\mu$가 이 구간에 속할 확률이 $1 - \alpha$"라고 말할 수 없습니다. 이 항목의 확률은 표본공간의 사건에 대한 것이고 $\mu$는 그 위의 함수가 아니기 때문입니다. $\mu = 0$이라면 이 구간이 $\mu$를 담지 않는다는 것은 그냥 사실입니다.
:::

## 확인 질문

:::check[(4)의 (ii)의 구간의 길이는 표본마다 다른가요? (i)의 구간은 어떤가요?]
(ii)의 길이는 $2t_{n-1,\alpha/2}\sqrt{V_n/n}$이므로 $V_n$에 따라 달라집니다. (i)의 길이는 $2z_{\alpha/2}\sigma/\sqrt{n}$으로 모든 표본에서 같고, 표본에 따라 움직이는 것은 구간의 가운데뿐입니다.
:::

:::check[(4)의 (iii)에서 σ 의 정확한 신뢰구간도 얻을 수 있나요?]
있습니다. 양 끝의 제곱근을 잡으면 됩니다. $V_n \ge 0$이므로 $\sigma^2$이 원래 구간에 속하는 것과 $\sigma$가 새 구간에 속하는 것은 같은 사건이고, 확률도 $1 - \alpha$입니다.
:::
