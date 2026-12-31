---
title: 퀴리–바이스 모형의 압력
title_en: The Pressure of the Curie–Weiss Model
aliases: [퀴리–바이스 모형의 자유 에너지, 평균장 변분 공식, free energy of the Curie–Weiss model, mean-field variational formula]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 스핀의 개수로 나눈 퀴리–바이스 모형의 분배함수의 로그는 한 변수 함수의 최댓값으로 수렴하고, 오차는 스핀이 n개일 때 0 이상이고 n+1의 로그를 n으로 나눈 것 이하이다. 같은 최댓값을 엔트로피와 에너지의 합의 최댓값으로도 쓸 수 있고, 두 함수의 최댓값을 주는 점은 평균장 방정식의 해이다.
requires: [set, function, order-properties-of-reals, sum-over-a-finite-set, product-of-finite-sums, natural-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, continuous-function, extreme-value-theorem, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, convex-function, limit-of-sequence, limit-of-sum-and-product, limits-of-exponential-logarithm-and-powers, squeeze-lemma, binary-entropy-function, entropy-of-a-finite-distribution, finite-gibbs-distribution, gibbs-variational-principle, curie-weiss-model]
proof: full
sources:
  - ref: guerra-mean-field-spin-glasses
    loc: "2절, 식 (13)–(14) (p.6), 식 (15)–(18)과 Theorem 1 (p.7)"
    checked: original
    note: "(2)의 아래쪽 부등식이 (14), 위쪽 부등식이 (16)이고, 극한이 Theorem 1의 (18)이다. 아래쪽 어림(제곱의 부등식)과 위쪽 어림(스핀의 평균의 값마다 나누기)도 출처의 증명이다. 출처의 외부장에는 역온도가 곱해진다. 출처는 오른쪽을 상한으로 적고, 이 항목은 최댓값을 주는 점이 있다는 것을 (1)에서 보인다."
  - ref: hohm-statistical-physics-notes
    loc: "2.4절, 식 (2.49)–(2.54) (p.11)"
    checked: original
    note: "출처는 스털링 근사와 적분을 써서 분배함수가 엔트로피와 에너지의 합의 최댓값으로 정해진다고 어림한다. (3)의 함수가 출처의 (2.53)이다. 이 항목은 어림을 쓰지 않고 깁스 변분 원리로 두 꼴의 최댓값이 같다는 것을 증명한다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$Z^{\mathrm{cw}}_n(\beta, h)$는 [[curie-weiss-model|퀴리–바이스 모형]]의 것이고, $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. $\cosh$와 $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 것이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이다. 실수 $m$과 $-1 \le s \le 1$인 실수 $s$에서
$$
\begin{aligned}
g(m) &= \ln(2\cosh(\beta m + h)) - \frac{\beta m^2}{2}, \\
\eta(s) &= \operatorname{h}\Bigl(\frac{1 + s}{2}\Bigr), \\
I(s) &= \frac{\beta s^2}{2} + hs + \eta(s)
\end{aligned}
$$
로 둔다. $\beta$와 $h$를 밝혀야 하면 $g_{\beta,h}$, $I_{\beta,h}$로 쓴다. 다음이 성립한다.

1. (최댓값) $g : \mathbb{R} \to \mathbb{R}$는 최댓값을 갖는다. 이 최댓값을 $\psi^{\mathrm{cw}}(\beta, h)$로 쓰고 퀴리–바이스 모형의 **압력**이라 한다. $\beta > 0$이면 $g$가 최댓값을 갖는 점 $m$은 모두 $m = \tanh(\beta m + h)$를 만족하고, 따라서 $|m| < 1$이다.
2. (극한) 모든 자연수 $n$에서
   $$
   \begin{aligned}
   0 &\le \frac{\ln Z^{\mathrm{cw}}_n(\beta, h)}{n} - \psi^{\mathrm{cw}}(\beta, h) \\
   &\le \frac{\ln(n + 1)}{n}
   \end{aligned}
   $$
   이다. 따라서 $n$이 $\infty$로 갈 때 $n^{-1}\ln Z^{\mathrm{cw}}_n(\beta, h)$는 $\psi^{\mathrm{cw}}(\beta, h)$로 수렴한다.
3. (엔트로피로 쓴 꼴) $I : [-1, 1] \to \mathbb{R}$의 최댓값도 $\psi^{\mathrm{cw}}(\beta, h)$이다. $I$가 최댓값을 갖는 점 전체의 집합을 $\mathcal{M}(\beta, h)$로 쓰면, $\mathcal{M}(\beta, h) \ne \emptyset$이고 모든 $s \in \mathcal{M}(\beta, h)$에서 $s = \tanh(\beta s + h)$이다. $\beta > 0$이면 $\mathcal{M}(\beta, h)$는 $g$가 최댓값을 갖는 점 전체의 집합과 같고, $\beta = 0$이면 $\mathcal{M}(0, h) = \{\tanh h\}$이다.
4. (압력의 성질) $\psi^{\mathrm{cw}}(\beta, -h) = \psi^{\mathrm{cw}}(\beta, h)$이고 $\psi^{\mathrm{cw}}(0, h) = \ln(2\cosh h)$이며 $\psi^{\mathrm{cw}}(\beta, h) \ge \ln(2\cosh h)$이다. $\beta$를 고정하면 $\psi^{\mathrm{cw}}(\beta, h)$는 $h$의 [[convex-function|볼록함수]]이다. $s \in \mathcal{M}(\beta, h)$이면 모든 실수 $h'$에서
   $$
   \begin{aligned}
   &\psi^{\mathrm{cw}}(\beta, h') \\
   &\quad \ge \psi^{\mathrm{cw}}(\beta, h) + s\,(h' - h)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\beta \ge 0$ and let $h$ be real. For real $m$ and for $-1 \le s \le 1$ put $g(m) = \ln(2\cosh(\beta m + h)) - \beta m^2/2$, $\eta(s) = \operatorname{h}((1 + s)/2)$, where $\operatorname{h}$ is the binary entropy function, and $I(s) = \beta s^2/2 + hs + \eta(s)$. We write $g_{\beta,h}$, $I_{\beta,h}$ when the parameters have to be named. The following hold.

1. (Maximum) $g : \mathbb{R} \to \mathbb{R}$ has a maximum. It is denoted $\psi^{\mathrm{cw}}(\beta, h)$ and called the **pressure** of the Curie–Weiss model. If $\beta > 0$, every $m$ at which $g$ attains its maximum satisfies $m = \tanh(\beta m + h)$, hence $|m| < 1$.
2. (Limit) For every natural number $n$, $0 \le n^{-1}\ln Z^{\mathrm{cw}}_n(\beta, h) - \psi^{\mathrm{cw}}(\beta, h) \le n^{-1}\ln(n + 1)$. Hence $n^{-1}\ln Z^{\mathrm{cw}}_n(\beta, h) \to \psi^{\mathrm{cw}}(\beta, h)$ as $n \to \infty$.
3. (Entropy form) The maximum of $I : [-1, 1] \to \mathbb{R}$ is also $\psi^{\mathrm{cw}}(\beta, h)$. Let $\mathcal{M}(\beta, h)$ be the set of all points where $I$ attains its maximum. Then $\mathcal{M}(\beta, h) \ne \emptyset$, and $s = \tanh(\beta s + h)$ for every $s \in \mathcal{M}(\beta, h)$. If $\beta > 0$, $\mathcal{M}(\beta, h)$ is the set of all points where $g$ attains its maximum; if $\beta = 0$, $\mathcal{M}(0, h) = \{\tanh h\}$.
4. (Properties of the pressure) $\psi^{\mathrm{cw}}(\beta, -h) = \psi^{\mathrm{cw}}(\beta, h)$, $\psi^{\mathrm{cw}}(0, h) = \ln(2\cosh h)$ and $\psi^{\mathrm{cw}}(\beta, h) \ge \ln(2\cosh h)$. For fixed $\beta$, $\psi^{\mathrm{cw}}(\beta, h)$ is a convex function of $h$. If $s \in \mathcal{M}(\beta, h)$, then $\psi^{\mathrm{cw}}(\beta, h') \ge \psi^{\mathrm{cw}}(\beta, h) + s(h' - h)$ for every real $h'$.
:::

## 직관

스핀의 평균이 $s$인 배열은 약 $\exp(n\eta(s))$개이고, 그 하나하나의 가중치는 $\exp(n(\beta s^2/2 + hs))$입니다. 둘을 곱하면 $\exp(nI(s))$입니다. 평균이 될 수 있는 값은 $n + 1$개뿐인데 항들은 $n$에 대해 지수적으로 크므로, 합의 크기는 가장 큰 항이 정합니다. 이것이 $n^{-1}\ln Z$가 $I$의 최댓값으로 가는 까닭입니다. $\eta(s)$는 배열이 많은 쪽을, $\beta s^2/2$는 스핀이 한쪽으로 몰린 쪽을 좋아하고, 최댓값은 둘의 타협입니다.

$g$는 다른 길에서 나옵니다. 스핀들이 서로 영향을 주는 대신, 저마다 고정된 힘 $\beta m + h$를 받는 독립인 스핀이라고 바꾸어 생각하면 분배함수를 바로 계산할 수 있습니다. 이 바꿈으로 얻는 값은 실제보다 크지 않고, $m$을 가장 잘 고르면 극한에서는 손해가 없습니다.

최댓값을 주는 $m$이 만족하는 식 $m = \tanh(\beta m + h)$는 앞뒤가 맞아야 한다는 조건으로 읽을 수 있습니다. 평균이 $m$이라고 믿은 스핀들이 그 믿음에 따라 정해졌을 때 실제로 평균이 $m$이 되어야 한다는 뜻입니다.

## 증명

:::idea
부등식 $x^2 \ge 2xm - m^2$은 $x = m$에서 등호가 된다. 이것으로 제곱을 일차식으로 바꾸면 합이 독립인 스핀들의 곱으로 나뉜다. 아래쪽 어림은 $m$ 하나로, 위쪽 어림은 스핀의 평균의 값마다 그 값을 $m$으로 써서 얻는다.
:::

:::hint
$\sum_{\sigma} \exp(aM(\sigma))$는 얼마인가? 스핀마다의 합의 곱으로 나누어 보자.
:::

:::hint
(3)에서는 원소가 둘인 집합 $\{-1, 1\}$ 위의 깁스 변분 원리로 $\eta(s) + as \le \ln(2\cosh a)$를 얻고, $a = \beta s + h$로 두어 보자.
:::

:::proof
**(1)의 증명.** $\ln$과 $\cosh$의 도함수([[natural-logarithm|자연로그]]의 (2), 쌍곡코사인과 쌍곡사인의 (4))와 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $g$는 미분가능하고
$$
g'(m) = \beta\bigl(\tanh(\beta m + h) - m\bigr)
$$
이다. $|\tanh| < 1$이므로 $m \ge 1$이면 $g'(m) \le 0$, $m \le -1$이면 $g'(m) \ge 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $g$는 $[1, \infty)$에서 단조감소, $(-\infty, -1]$에서 단조증가이다. 따라서 연속함수 $g$의 $[-1, 1]$에서의 최댓값([[extreme-value-theorem|최대·최소 정리]]의 (2))이 $\mathbb{R}$ 전체에서의 최댓값이다. $g$가 $m$에서 최댓값을 가지면 $g'(m) = 0$이다. $g'(m) > 0$이면 $m$보다 조금 큰 점에서, $g'(m) < 0$이면 조금 작은 점에서 값이 더 크기 때문이다. $\beta > 0$이면 $m = \tanh(\beta m + h)$이고 $|m| < 1$이다.

**(2)의 증명.** 실수 $a$에서, [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{\sigma \in \Omega_n} \exp(aM(\sigma)) \\
&\quad = \bigl(\exp(a) + \exp(-a)\bigr)^n \\
&\quad = (2\cosh a)^n
\end{aligned}
$$
이다. $m$이 실수이면
$$
\begin{aligned}
&\sum_{\sigma \in \Omega_n} \exp\Bigl((\beta m + h)M(\sigma) - \frac{n\beta m^2}{2}\Bigr) \\
&\quad = \exp(n\,g(m))
\end{aligned}
$$
이다. 이것을 (★)라 하자.

아래쪽. 모든 실수 $m$에서 $(M(\sigma)/n)^2 \ge 2m M(\sigma)/n - m^2$이므로
$$
\frac{\beta M(\sigma)^2}{2n} \ge \beta m M(\sigma) - \frac{n\beta m^2}{2}
$$
이다. 양변에 $hM(\sigma)$를 더하고 지수를 취해 모든 $\sigma$에서 더하면 (★)에 의해 $Z^{\mathrm{cw}}_n(\beta, h) \ge \exp(n\,g(m))$이다. $g(m)$이 최댓값인 $m$을 넣는다.

위쪽. $M/n$의 값은 퀴리–바이스 모형의 (2)에 의해 $n + 1$개이다. 그 값 $m$ 하나를 잡으면, $M(\sigma) = nm$인 $\sigma$에서는 위의 부등식이 등식이다. 따라서 이런 $\sigma$의 가중치의 합은 (★)의 합의 일부이고, 항이 모두 양수이므로 $\exp(n\,g(m)) \le \exp(n\,\psi^{\mathrm{cw}}(\beta, h))$ 이하이다. $n + 1$개의 $m$에서 더하면
$$
\begin{aligned}
&Z^{\mathrm{cw}}_n(\beta, h) \\
&\quad \le (n + 1)\exp\bigl(n\,\psi^{\mathrm{cw}}(\beta, h)\bigr)
\end{aligned}
$$
이다. 두 부등식의 로그를 $n$으로 나누면 된다. $\ln(n + 1) \le \ln 2 + \ln n$이고 $(\ln n)/n$은 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)) [[squeeze-lemma|조임 정리]]의 (1)에 의해 극한이 나온다.

**(3)의 증명.** 먼저 $-1 \le s \le 1$인 모든 $s$와 모든 실수 $a$에서
$$
\eta(s) + as \le \ln(2\cosh a)
$$
이고 등호가 성립하는 것은 정확히 $s = \tanh a$일 때임을 보인다. $\{-1, 1\}$ 위의 에너지 $U(\omega) = -\omega$와 역온도 $a$에 [[gibbs-variational-principle|깁스 변분 원리]]의 (2)를 쓴다. 분배함수는 $2\cosh a$이다. $p(1) = (1 + s)/2$인 확률 질량 함수 $p$에서 엔트로피는 이진 엔트로피 함수의 (2)의 (i)에 의해 $\eta(s)$이고 $U$의 기댓값은 $-s$이다. 최댓값을 주는 것은 $\exp(a)/(2\cosh a) = (1 + \tanh a)/2$를 $1$에서의 값으로 갖는 분포뿐이다.

$a = \beta s + h$로 두면
$$
\begin{aligned}
I(s) &= \eta(s) + (\beta s + h)s - \frac{\beta s^2}{2} \\
&\le g(s) \le \psi^{\mathrm{cw}}(\beta, h)
\end{aligned}
$$
이고, 첫 등호가 성립하는 것은 정확히 $s = \tanh(\beta s + h)$일 때이다. 이것을 (★★)라 하자.

$\beta > 0$이라 하자. $m$에서 $g$가 최댓값을 가지면 (1)에 의해 $m = \tanh(\beta m + h)$이므로 $I(m) = g(m) = \psi^{\mathrm{cw}}(\beta, h)$이다. 따라서 $I$의 최댓값은 $\psi^{\mathrm{cw}}(\beta, h)$이고 $m \in \mathcal{M}(\beta, h)$이다. 거꾸로 $s \in \mathcal{M}(\beta, h)$이면 (★★)의 두 부등호가 모두 등호이므로 $s = \tanh(\beta s + h)$이고 $g$는 $s$에서 최댓값을 갖는다. $\beta = 0$이면 $g$는 값이 $\ln(2\cosh h)$인 상수함수이고, (★★)에 의해 $I(s) = \psi^{\mathrm{cw}}(0, h)$인 것은 정확히 $s = \tanh h$일 때이다.

**(4)의 증명.** $g_{\beta,-h}(-m) = g_{\beta,h}(m)$이므로 두 최댓값이 같다. $\beta = 0$의 값은 방금 보았고, $\psi^{\mathrm{cw}}(\beta, h) \ge g(0) = \ln(2\cosh h)$이다. 마지막 부등식을 보자. $s \in \mathcal{M}(\beta, h)$이면 (3)에 의해
$$
\begin{aligned}
\psi^{\mathrm{cw}}(\beta, h') &\ge I_{\beta,h'}(s) \\
&= I_{\beta,h}(s) + s(h' - h) \\
&= \psi^{\mathrm{cw}}(\beta, h) + s(h' - h)
\end{aligned}
$$
이다. 볼록성을 보자. $0 \le t \le 1$이고 $h = (1 - t)h_1 + th_2$라 하고 $s \in \mathcal{M}(\beta, h)$를 하나 잡는다. 방금의 부등식을 $h' = h_1$과 $h' = h_2$에 쓰고 $1 - t$배와 $t$배를 해서 더하면, $(1 - t)(h_1 - h) + t(h_2 - h) = 0$이므로 $(1 - t)\psi^{\mathrm{cw}}(\beta, h_1) + t\,\psi^{\mathrm{cw}}(\beta, h_2) \ge \psi^{\mathrm{cw}}(\beta, h)$이다.
:::

## 예시와 반례

:::example[$h = 0$이고 $\beta \le 1$이면 압력은 $\ln 2$]
$0 < x$이면 $\tanh x < x$이므로 $0 < \beta \le 1$, $h = 0$이고 $m > 0$이면 $g'(m) < 0$입니다. $g$는 짝함수이므로 최댓값은 $g(0) = \ln 2$입니다. $n^{-1}\ln Z^{\mathrm{cw}}_n$은 이 값보다 작지 않으면서 이 값으로 다가갑니다. $\beta = 1$이고 $n = 1$이면 $\ln Z^{\mathrm{cw}}_1 = \ln 2 + \tfrac{1}{2}$이고, (2)의 위쪽 한계는 $\ln 2 + \ln 2$입니다.
:::

:::example[$\beta = 2$, $h = 0$]
$m = \tanh(2m)$의 양의 해는 약 $0.9575$이고 $\psi^{\mathrm{cw}}(2, 0) = g(0.9575\ldots)$는 약 $1.0197$입니다. $\ln 2$는 약 $0.6931$이므로 스핀이 한쪽으로 몰린 배열들이 이깁니다. $n = 100$에서 $n^{-1}\ln Z^{\mathrm{cw}}_n$을 (2)의 식으로 계산하면 약 $1.0279$이고, 압력과의 차는 약 $0.0080$으로 $(\ln 101)/100$, 약 $0.0462$보다 작습니다.
:::

:::counterexample[$g$와 $I$는 같은 함수가 아니다]
$\beta = 2$, $h = 0$이면 $I(1) = 1$이지만 $g(1) = \ln(2\cosh 2) - 1$은 약 $1.0181$입니다. (★★)에서 보듯 $I \le g$이고, 둘이 같은 것은 $s = \tanh(\beta s + h)$인 점에서뿐입니다. 최댓값과 최댓값을 주는 점이 같을 뿐입니다.
:::

## 확인 질문

:::check[(2)의 위쪽 어림에서 $n + 1$은 어디에서 왔는가?]
$M/n$이 가질 수 있는 값의 개수입니다. 값마다의 몫이 $\exp(n\psi^{\mathrm{cw}})$을 넘지 않고, 그런 몫이 $n + 1$개입니다. 로그를 취해 $n$으로 나누면 $\ln(n + 1)/n$이 되어 사라집니다. 값의 개수가 $n$의 지수함수만큼 많았다면 이 논증은 통하지 않습니다.
:::

:::check[$h$가 매우 크면 압력은 대략 얼마인가?]
$I(1) = \beta/2 + h$이므로 $\psi^{\mathrm{cw}}(\beta, h) \ge \beta/2 + h$입니다. 또 $\eta \le \ln 2$이므로 $h \ge 0$이면 $\psi^{\mathrm{cw}}(\beta, h) \le \beta/2 + h + \ln 2$입니다. 실제로 $h$가 $\infty$로 가면 $\psi^{\mathrm{cw}}(\beta, h) - \beta/2 - h$는 $0$으로 갑니다. 최댓값을 주는 $s$가 $0$ 이상이면 $1 > s = \tanh(\beta s + h) \ge \tanh h$이므로 $s$는 $1$로, $\eta(s)$는 $0$으로 가기 때문입니다.
:::
