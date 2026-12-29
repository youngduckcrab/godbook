---
title: 가우스 확률에 대한 로그의 적분
title_en: The Integral of the Logarithm with Respect to the Gauss Measure
aliases: [로그의 가우스 적분, 가우스 확률과 로그 적분, 레비 상수의 적분, logarithmic integral for the Gauss measure, integral of minus log x over 1 plus x]
kind: lemma
field: number-theory
msc: ["11K50", "26A42"]
level: undergrad
summary: "연분수의 숫자 열에 그 값의 로그에 음의 부호를 붙인 수를 대응시키는 함수가 가우스 확률에 대해 적분가능하고 적분이 π²/(12 ln 2) 임을 증명한다. 로그 함수의 급수로 원시함수를 직접 만들고, 낱말의 구간마다 원시함수의 차와 확률을 비교한다."
requires: [gauss-transformation, gauss-measure-on-digit-sequences, product-formula-for-denominators, khinchin-constant, time-average-equals-space-average, gauss-transformation-is-ergodic, integral-on-a-set-algebra, simple-functions-on-a-set-algebra, probability-on-infinite-sequences, indicator-function, null-sets-for-a-set-algebra, sum-of-nonnegative-terms-over-a-set, telescoping-sum, parseval-examples, definition-of-pi, limits-preserve-inequalities, fibonacci-numbers, weierstrass-m-test, termwise-continuity-and-integration, termwise-differentiation-of-power-series, radius-of-convergence, logarithm-power-series, natural-logarithm, laws-of-logarithm, derivative-rules, chain-rule, mean-value-theorem, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, improper-integral, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: sun-n-continued-fractions
    loc: "5절 Theorem 5.1 의 증명과 그 뒤의 문단 (p.11)"
    checked: original
    note: "출처의 N = 1 인 경우의 적분 계산이 이 항목의 적분의 두 배이다. 출처는 부분적분으로 ln(1 + t)/t 의 적분에 이르고, 1 에서의 값 π²/12 를 알려진 것으로 쓴다. 이 항목은 같은 급수로 원시함수를 만들고, 그 값을 제곱수의 역수의 합에서 끌어낸다. 처음 몇 숫자로 정해지는 단순함수에서 적분까지 가는 (2)의 증명은 이 사이트에서 썼다."
  - ref: hazard-quadratic-irrationals-and-zeta-functions
    loc: "부록 A, 식 (A.7) (p.23)"
    checked: original
    note: "가우스 측도에 대한 log x 의 적분을 계산 없이 π²/(12 log 2) 로 적는다. 이 항목의 (2)의 (ii)는 −ln 의 적분이 이 수라고 진술한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
낱말과 $\mathbb{N}^m$, 기둥집합 $[u]$, 집합대수 $\mathcal{C}_{\mathbb{N}}$은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것, 낱말의 구간 $J_u = (\alpha_u, \beta_u)$와 가우스 확률 $\gamma$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것이다. $a \in \mathbb{N}^{\mathbb{N}}$의 값 $\theta(a) = [0; a_1, a_2, \dots]$는 [[gauss-transformation|가우스 변환]]의 것이고 $0 < \theta(a) < 1$이다. 적분가능과 적분은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것, 이상적분은 [[improper-integral|이상적분]]의 것, $\pi$는 [[definition-of-pi|원주율]]의 것, $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$0 \le x \le 1$이면 $n$번째 항이 $(-1)^{n+1} \dfrac{x^n}{n^2}$인 급수는 [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (1)에 의해 수렴한다. 그 합을
$$
D(x) = \sum_{n=1}^{\infty} (-1)^{n+1}\,\frac{x^n}{n^2}
$$
으로 쓰고, 함수 $\Phi : [0, 1] \to \mathbb{R}$를 $\Phi(0) = 0$과
$$
\begin{gathered}
\Phi(x) = D(x) - \ln x\,\ln(1 + x) \\
(0 < x \le 1)
\end{gathered}
$$
로 정한다.

다음이 성립한다.

1. (원시함수)
   - (i) $\Phi$는 연속함수이고, $0 < x < 1$이면 $\Phi$는 $x$에서 미분가능하며 $\Phi'(x) = \dfrac{-\ln x}{1 + x}$이다. 또 $\Phi(1) = \dfrac{\pi^2}{12}$이다.
   - (ii) $0 < x \le 1$에서의 값이 $\dfrac{-\ln x}{1 + x}$인 함수의 이상적분은 수렴하고
     $$
     \int_0^1 \frac{-\ln x}{1 + x}\,dx = \frac{\pi^2}{12}
     $$
     이다.
   - (iii) $0 \le \alpha < \beta \le 1$이면
     $$
     \begin{aligned}
     &-\ln \beta\,\ln \frac{1 + \beta}{1 + \alpha} \\
     &\quad \le \Phi(\beta) - \Phi(\alpha)
     \end{aligned}
     $$
     이고, 이에 더해 $\alpha > 0$이면
     $$
     \begin{aligned}
     &\Phi(\beta) - \Phi(\alpha) \\
     &\quad \le -\ln \alpha\,\ln \frac{1 + \beta}{1 + \alpha}
     \end{aligned}
     $$
     이다.
2. (가우스 확률에 대한 적분) $c = \dfrac{\pi^2}{12 \ln 2}$로 두자.
   - (i) 모든 자연수 $m$에서
     $$
     \begin{aligned}
     &c - \frac{1}{m} \\
     &\  \le \sum_{u \in \mathbb{N}^m} (-\ln \beta_u)\,\gamma([u]) \\
     &\  \le c
     \end{aligned}
     $$
     이다.
   - (ii) $a \in \mathbb{N}^{\mathbb{N}}$에서의 값이 $-\ln \theta(a)$인 함수는 $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$에서 적분가능하고 그 적분은 $c$이다.
:::

:::english
Words, $\mathbb{N}^m$, the cylinder $[u]$ and the set algebra $\mathcal{C}_{\mathbb{N}}$ are those of probabilities on the space of infinite sequences; the interval $J_u = (\alpha_u, \beta_u)$ of a word and the Gauss probability $\gamma$ are those of the Gauss measure on digit sequences. The value $\theta(a) = [0; a_1, a_2, \dots]$ of $a \in \mathbb{N}^{\mathbb{N}}$ is that of the Gauss transformation, and $0 < \theta(a) < 1$. Integrability and integrals are those of integrable functions on a set algebra, improper integrals are as in improper integrals, $\pi$ is as in the definition of $\pi$, and $\ln$ is the natural logarithm.

If $0 \le x \le 1$, the series whose $n$th term is $(-1)^{n+1} \dfrac{x^n}{n^2}$ converges by (1) of the Weierstrass M-test. We write its sum as
$$
D(x) = \sum_{n=1}^{\infty} (-1)^{n+1}\,\frac{x^n}{n^2}
$$
and define $\Phi : [0, 1] \to \mathbb{R}$ by $\Phi(0) = 0$ and
$$
\begin{gathered}
\Phi(x) = D(x) - \ln x\,\ln(1 + x) \\
(0 < x \le 1) .
\end{gathered}
$$

The following hold.

1. (An antiderivative)
   - (i) $\Phi$ is continuous, and if $0 < x < 1$ then $\Phi$ is differentiable at $x$ with $\Phi'(x) = \dfrac{-\ln x}{1 + x}$. Moreover $\Phi(1) = \dfrac{\pi^2}{12}$.
   - (ii) The improper integral of the function with value $\dfrac{-\ln x}{1 + x}$ at $0 < x \le 1$ converges, and
     $$
     \int_0^1 \frac{-\ln x}{1 + x}\,dx = \frac{\pi^2}{12} .
     $$
   - (iii) If $0 \le \alpha < \beta \le 1$, then
     $$
     \begin{aligned}
     &-\ln \beta\,\ln \frac{1 + \beta}{1 + \alpha} \\
     &\quad \le \Phi(\beta) - \Phi(\alpha) ,
     \end{aligned}
     $$
     and if in addition $\alpha > 0$, then
     $$
     \begin{aligned}
     &\Phi(\beta) - \Phi(\alpha) \\
     &\quad \le -\ln \alpha\,\ln \frac{1 + \beta}{1 + \alpha} .
     \end{aligned}
     $$
2. (Integral with respect to the Gauss probability) Let $c = \dfrac{\pi^2}{12 \ln 2}$.
   - (i) For every natural number $m$,
     $$
     \begin{aligned}
     &c - \frac{1}{m} \\
     &\  \le \sum_{u \in \mathbb{N}^m} (-\ln \beta_u)\,\gamma([u]) \\
     &\  \le c .
     \end{aligned}
     $$
   - (ii) The function whose value at $a \in \mathbb{N}^{\mathbb{N}}$ is $-\ln \theta(a)$ is integrable on $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$, and its integral is $c$.
:::

## 직관

가우스 확률은 $x$의 근처에 $\frac{1}{(\ln 2)(1 + x)}$에 비례하는 무게를 줍니다. 그래서 $-\ln x$의 가우스 평균은 적분 $\int_0^1 \frac{-\ln x}{1 + x}\,dx$를 $\ln 2$로 나눈 것이어야 합니다. 이 항목은 이 말을 두 단계로 확인합니다. 먼저 적분을 계산하고, 다음으로 숫자 열 위의 적분이 정말 그 값인지 봅니다.

적분의 계산은 원시함수를 직접 내놓는 것으로 합니다. $D$를 항마다 미분하면 $\frac{\ln(1 + x)}{x}$가 되고, $\ln x \ln(1 + x)$를 빼면 이 항이 지워지고 $\frac{-\ln x}{1 + x}$만 남습니다. $1$에서의 값은 부호가 번갈아 바뀌는 $\frac{1}{n^2}$의 합이고, 제곱수의 역수의 합 $\frac{\pi^2}{6}$의 절반입니다. $\pi$는 여기서 들어옵니다.

숫자 열 쪽의 적분은 단순함수로 다가가야 합니다. 처음 $m$개의 숫자만 알면 $\theta(a)$가 낱말의 구간 안에 있다는 것까지 압니다. $-\ln \theta(a)$를 구간의 큰 끝에서의 값 $-\ln \beta_u$로 바꾸면 조금 작아지고, (2)의 (i)에 의해 그렇게 잃는 양은 평균해서 많아야 $\frac{1}{m}$입니다.

## 증명

:::idea
$\Phi$의 도함수의 부호를 써서 구간마다 $\Phi$의 증가량을 로그의 값과 가우스 확률의 곱으로 위아래에서 누른다. 낱말의 구간에 걸쳐 증가량을 더하면 $\Phi(1)$이 된다. 적분가능성은 값이 유한 개인 함수들이 단조롭게 커지며 다가가는 것으로 보인다.
:::

:::hint
$0 < x \le 1$이면 $0 \le -\ln x \le \frac{2}{\sqrt{x}}$이고 $0 \le \ln(1 + x) \le x$이다. $\Phi$가 $0$에서 연속이라는 것은 여기서 나온다.
:::

:::hint
$\psi(u) = \Phi(\beta_u) - \Phi(\alpha_u)$로 두면 $\psi(u) = \sum_{k=1}^{\infty} \psi(uk)$이다. 이웃한 항끼리 지워진다.
:::

:::hint
$-\ln \theta$를 급수로 적을 때, 처음 $m$개의 숫자 가운데 앞에서부터 $m$ 이하인 것만 이어지는 데까지 보면 값이 유한 개가 된다.
:::

:::proof
**(1)** (i) 먼저 $D$를 본다. $0 \le x \le 1$이면 $\bigl|(-1)^{n+1} \frac{x^n}{n^2}\bigr| \le \frac{1}{n^2}$이고 [[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 (2)에 의해 $\sum \frac{1}{n^2}$은 수렴한다. 바이어슈트라스 M 판정법의 (2)와 [[termwise-continuity-and-integration|고르게 수렴하는 함수항 급수의 연속과 적분]]의 (2)에 의해 $D$는 $[0, 1]$에서 연속이다. 같은 어림에 의해 중심이 $0$이고 $c_0 = 0$, $c_n = \frac{(-1)^{n+1}}{n^2}$인 멱급수는 $|x| < 1$인 모든 $x$에서 수렴한다. 그래서 [[radius-of-convergence|수렴 반지름]]의 (6)의 (ii)에 의해 이 멱급수는 모든 실수에서 수렴하거나 수렴 반지름이 $1$ 이상이다. [[termwise-differentiation-of-power-series|멱급수의 항별 미분]]의 (2), (3)에 의해 $0 < x < 1$이면 $D$는 $x$에서 미분가능하고
$$
\begin{aligned}
x\,D'(x) &= x \sum_{n=1}^{\infty} n \cdot \frac{(-1)^{n+1}}{n^2}\,x^{n-1} \\
&= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} x^n}{n} \\
&= \ln(1 + x)
\end{aligned}
$$
이다. 마지막은 [[logarithm-power-series|로그함수의 멱급수]]의 (1)이다.

$0 < x < 1$이면 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (3), (4)와 [[chain-rule|연쇄 법칙]]의 (1), 자연로그의 (2)에 의해
$$
\begin{aligned}
\Phi'(x) &= \frac{\ln(1 + x)}{x} \\
&\quad - \frac{\ln(1 + x)}{x} - \frac{\ln x}{1 + x} \\
&= \frac{-\ln x}{1 + x}
\end{aligned}
$$
이다.

$\ln$은 연속함수이므로 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (1)에 의해 $\Phi$는 $0 < x \le 1$인 모든 $x$에서 연속이다. $0$에서 보자. $0 < x \le 1$이면 자연로그의 (6)에 의해 $0 \le \ln(1 + x) \le x$이고, [[laws-of-logarithm|로그의 성질]]의 (2), (4)에 의해
$$
\begin{aligned}
0 \le -\ln x &= 2 \ln \frac{1}{\sqrt{x}} \\
&\le 2\Bigl(\frac{1}{\sqrt{x}} - 1\Bigr) \le \frac{2}{\sqrt{x}}
\end{aligned}
$$
이다. 따라서 $0 \le -\ln x\,\ln(1 + x) \le 2\sqrt{x}$이다. $\varepsilon > 0$이면 $0 < x < \frac{\varepsilon^2}{4}$이고 $x \le 1$인 모든 $x$에서 이 수는 $\varepsilon$보다 작다. $D$는 $0$에서 연속이고 $D(0) = 0$이므로 $\Phi$도 $0$에서 연속이다.

$\ln 1 = 0$이므로 $\Phi(1) = D(1)$이다. 자연수 $N$에 대하여 짝수 번째 항만 부호가 바뀌므로
$$
\begin{aligned}
&\sum_{n=1}^{2N} \frac{(-1)^{n+1}}{n^2} \\
&\quad = \sum_{n=1}^{2N} \frac{1}{n^2} - 2 \sum_{n=1}^{N} \frac{1}{(2n)^2} \\
&\quad = \sum_{n=1}^{2N} \frac{1}{n^2} - \frac{1}{2} \sum_{n=1}^{N} \frac{1}{n^2}
\end{aligned}
$$
이다. $N$을 키우면 왼쪽은 $D(1)$로, 오른쪽은 $\frac{\pi^2}{6} - \frac{\pi^2}{12} = \frac{\pi^2}{12}$으로 수렴한다.

(ii) $0 < x \le 1$에서의 값이 $\frac{-\ln x}{1 + x}$인 함수는 연속이므로 이상적분의 (1)의 (iii)에 의해 국소 적분가능하다. $0 < s < 1$이면 (i)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\int_s^1 \frac{-\ln x}{1 + x}\,dx = \Phi(1) - \Phi(s)
$$
이다. $\Phi$는 $0$에서 연속이고 $\Phi(0) = 0$이므로 $s$가 $0$으로 갈 때 오른쪽은 $\Phi(1) = \frac{\pi^2}{12}$으로 수렴한다.

(iii) $0 < \alpha < \beta \le 1$이라 하자. $[\alpha, \beta]$에서 $W_1(x) = \Phi(x) + \ln \beta\,\ln(1 + x)$로 두면 $W_1$은 연속이고 $\alpha < x < \beta$에서
$$
W_1'(x) = \frac{\ln \beta - \ln x}{1 + x} \ge 0
$$
이다. [[mean-value-theorem|평균값 정리]]에 의해 $W_1(\alpha) \le W_1(\beta)$이고, 이것을 옮겨 적으면 왼쪽 부등식이다. $W_2(x) = \Phi(x) + \ln \alpha\,\ln(1 + x)$의 도함수는 $\frac{\ln \alpha - \ln x}{1 + x} \le 0$이므로 $W_2(\beta) \le W_2(\alpha)$이고, 이것이 오른쪽 부등식이다.

$\alpha = 0$이면 $0 < s < \beta$인 $s$마다 $-\ln \beta\,\ln \frac{1 + \beta}{1 + s} \le \Phi(\beta) - \Phi(s)$이다. 두 변은 $s$에 대하여 $0$에서 연속이므로 [[limits-preserve-inequalities|극한과 부등식]]에 의해 $s$를 $0$으로 보내면 된다.

**(2)** 낱말 $u$에 대하여 $\psi(u) = \Phi(\beta_u) - \Phi(\alpha_u)$로 두자. 숫자 열 위의 가우스 확률의 (2)의 (ii)에 의해 $(\ln 2)\,\gamma([u]) = \ln \frac{1 + \beta_u}{1 + \alpha_u}$이므로 (1)의 (iii)에 의해
$$
\begin{aligned}
0 &\le (\ln 2)(-\ln \beta_u)\,\gamma([u]) \\
&\le \psi(u)
\end{aligned} \qquad (\ast)
$$
이다. 왼쪽은 $0 < \beta_u \le 1$에서 나온다.

모든 $m \ge 0$에서 $\sum_{u \in \mathbb{N}^m} \psi(u) = \Phi(1)$임을 $m$에 대한 귀납법으로 보인다. 빈 낱말의 구간은 $(0, 1)$이므로 $m = 0$이면 합은 $\Phi(1) - \Phi(0) = \Phi(1)$이다. $u$의 길이가 $m$이고 $\Psi(t) = \Phi(h_u(t))$라 하자. $h_u$는 연속이므로 $\Psi$는 $[0, 1]$에서 연속이다. $m$이 짝수이면 $\delta = 1$, 홀수이면 $\delta = -1$로 두면, 숫자 열 위의 가우스 확률의 (1)의 (ii), (iii), (v)에 의해
$$
\begin{gathered}
\psi(u) = \delta\,\bigl(\Psi(1) - \Psi(0)\bigr), \\
\psi(uk) = \delta\,\Bigl(\Psi\bigl(\tfrac{1}{k}\bigr) - \Psi\bigl(\tfrac{1}{k+1}\bigr)\Bigr)
\end{gathered}
$$
이다($k$는 자연수). [[telescoping-sum|망원 합]]의 (2)에 의해 $\sum_{k=1}^{M} \psi(uk) = \delta\,\bigl(\Psi(1) - \Psi\bigl(\frac{1}{M+1}\bigr)\bigr)$이고 $M$을 키우면 $\psi(u)$로 수렴한다. $\psi \ge 0$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (7), (9), (10)에 의해
$$
\begin{aligned}
\sum_{w \in \mathbb{N}^{m+1}} \psi(w) &= \sum_{u \in \mathbb{N}^m} \sum_{k \in \mathbb{N}} \psi(uk) \\
&= \sum_{u \in \mathbb{N}^m} \psi(u)
\end{aligned}
$$
이고, 귀납 가정에 의해 이것은 $\Phi(1)$이다.

(i) $S_m = \sum_{u \in \mathbb{N}^m} (-\ln \beta_u)\,\gamma([u])$로 두자. $(\ast)$를 더하면 $(\ln 2)\,S_m \le \Phi(1)$이므로 $S_m \le c$이다.

$u$의 길이가 $m \ge 1$이라 하고 $q = q_m(u)$, $p = p_m(u)$, $q' = q_{m-1}(u)$, $p' = p_{m-1}(u)$로 두자. $u$로 시작하는 열에 [[product-formula-for-denominators|수렴분수 분모의 곱 공식]]의 (1)의 (i)을 쓰면 $p \ge 1$이고 $p' \ge 0$이며, [[fibonacci-numbers|피보나치 수]] $F_{m+1}$에 대하여 $q \ge F_{m+1}$이다. 또 $F_{m+1} \ge m$이다($F_2 = 1$, $F_3 = 2$이고, 그 뒤로는 앞 수에 $1$ 이상을 더한다). $\alpha_u$는 $\frac{p}{q}$이거나 $\frac{p + p'}{q + q'}$이므로 양수이고, 숫자 열 위의 가우스 확률의 (1)의 (iv)에 의해 $\beta_u - \alpha_u = \frac{1}{q(q + q')}$이므로, 앞의 경우에
$$
\frac{\beta_u - \alpha_u}{\alpha_u} = \frac{1}{p\,(q + q')} \le \frac{1}{q}
$$
이고 뒤의 경우에
$$
\frac{\beta_u - \alpha_u}{\alpha_u} = \frac{1}{q\,(p + p')} \le \frac{1}{q}
$$
이다. 자연로그의 (6)에 의해
$$
\begin{aligned}
\ln \beta_u - \ln \alpha_u &\le \frac{\beta_u}{\alpha_u} - 1 \\
&\le \frac{1}{q} \le \frac{1}{m}
\end{aligned}
$$
이다. (1)의 (iii)의 뒤의 부등식에 넣으면
$$
\begin{aligned}
\psi(u) &\le (\ln 2)(-\ln \alpha_u)\,\gamma([u]) \\
&\le (\ln 2)\Bigl(-\ln \beta_u + \frac{1}{m}\Bigr)\gamma([u])
\end{aligned}
$$
이고, $\sum_{u \in \mathbb{N}^m} \gamma([u]) = 1$이므로 더하면 $\Phi(1) \le (\ln 2)\bigl(S_m + \frac{1}{m}\bigr)$이다. 곧 $c - \frac{1}{m} \le S_m$이다.

(ii) $f(a) = -\ln \theta(a)$로 두자. 자연수 $m$과 열 $a$에 대하여, $a_1 a_2 \cdots a_m$의 앞부분 가운데 글자가 모두 $m$ 이하인 가장 긴 것을 $v_m(a)$라 하고(빈 낱말일 수 있다) $w_m(a) = -\ln \beta_{v_m(a)}$로 둔다. $w_m$은 앞 $m$자리의 함수이고, $v_m(a)$는 길이가 $m$ 이하이며 글자가 $m$ 이하인 유한 개의 낱말 가운데 하나이므로 값이 유한 개이다. 무한 열의 공간 위의 확률의 (4)의 (ii)에 의해 $w_m$은 단순함수이다. $0 < \beta_u \le 1$이므로 $w_m \ge 0$이다.

$v_m(a)$는 $v_{m+1}(a)$의 앞부분이므로 숫자 열 위의 가우스 확률의 (1)의 (v)에 의해 $\beta_{v_{m+1}(a)} \le \beta_{v_m(a)}$이고, 따라서 $w_m(a) \le w_{m+1}(a)$이다.

모든 $a$에서 $w_m(a)$는 $f(a)$로 수렴한다. 자연수 $l$을 정하고 $m$을 $l, a_1, \dots, a_l$ 이상으로 잡으면 $v_m(a)$의 길이는 $l$ 이상이다. 가우스 변환의 (1)의 (iii)에 의해 $\theta(a)$는 $v_m(a)$의 구간의 점이므로 숫자 열 위의 가우스 확률의 (1)의 (iv)에 의해
$$
0 < \beta_{v_m(a)} - \theta(a) \le \frac{1}{l^2}
$$
이다. 그래서 $\beta_{v_m(a)}$는 $\theta(a)$로 수렴하고, $\ln$은 연속이므로 $w_m(a)$는 $f(a)$로 수렴한다.

$v_m(a)$는 $u = a_1 \cdots a_m$의 앞부분이므로 $w_m(a) \le -\ln \beta_u$이다. 무한 열의 공간 위의 확률의 (4)의 (iii)에 의해 $\int w_m\,d\gamma \le S_m \le c$이다. $\varphi_1 = w_1$, $j \ge 2$이면 $\varphi_j = w_j - w_{j-1}$로 두자. 모두 값이 $0$ 이상인 단순함수이고
$$
\sum_{j=1}^{m} \lVert \varphi_j \rVert_1 = \int w_m\,d\gamma \le c
$$
이므로 $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 \le c$이다. 모든 $a$에서 $\sum_{j=1}^{\infty} \varphi_j(a) = \lim_{m \to \infty} w_m(a) = f(a)$이므로 $(\varphi_j)$는 $f$의 급수 표현이다. 따라서 $f$는 적분가능하고 $\int f\,d\gamma \le c$이다.

거꾸로 $m$을 자연수, $F$를 $\mathbb{N}^m$의 유한 부분집합이라 하자. $g_F = \sum_{u \in F} (-\ln \beta_u)\,\chi_{[u]}$는 단순함수이다. $a \in [u]$이면 $\theta(a) < \beta_u$이고, $f > 0$이므로 모든 $a$에서 $g_F(a) \le f(a)$이다. 적분가능한 함수의 (2)의 (i)에 의해 $\sum_{u \in F} (-\ln \beta_u)\,\gamma([u]) = \int g_F\,d\gamma \le \int f\,d\gamma$이다. 집합 위의 0 이상인 항의 합의 (2)의 (iii)에 의해 $S_m \le \int f\,d\gamma$이고, (i)에 의해 모든 자연수 $m$에서 $c - \frac{1}{m} \le \int f\,d\gamma$이다. 곧 $c \le \int f\,d\gamma$이다.
:::

## 예시와 반례

:::example[첫 숫자만 보고 어림하기]
$m = 1$이면 낱말 $k$의 구간은 $\bigl(\frac{1}{k+1}, \frac{1}{k}\bigr)$이므로 (2)의 (i)의 합은 $\sum_{k=1}^{\infty} \gamma([k]) \ln k$입니다. [[khinchin-constant|힌친 상수]]의 로그이고 약 $0.988$입니다. 큰 끝 대신 작은 끝을 쓴 $\sum_{k=1}^{\infty} \gamma([k]) \ln(k+1)$은 약 $1.410$입니다. 적분 $c$는 약 $1.18657$이고 두 수 사이에 있습니다. 숫자를 더 많이 볼수록 위아래의 차이가 줄어듭니다.
:::

:::counterexample[로그를 떼어도 적분가능하다는 추측]
$a$에서의 값이 $\frac{1}{\theta(a)}$인 함수 $g$는 적분가능하지 않습니다. 적분가능하다면 [[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)와 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)에 의해 거의 모든 $a$에서 $\operatorname{Av}_n g(a)$가 실수로 수렴합니다. 그런데 $\frac{1}{\theta(a)} \ge a_1$이므로 $\operatorname{Av}_n g(a)$는 숫자들의 산술평균 이상이고, 힌친 상수의 (2)에 의해 산술평균은 거의 모든 경우에 한없이 커집니다.

$0$ 가까이에서 $\frac{1}{x}$은 적분이 유한하지 않을 만큼 크고 $-\ln x$는 그렇지 않습니다. 로그를 취하는 것이 적분가능성에 꼭 필요한 일을 합니다.
:::

## 확인 질문

:::check[구간의 길이로 평균하면 $-\ln x$의 평균은 $c$보다 클까, 작을까?]
작습니다. $x - x \ln x$의 도함수가 $-\ln x$이므로 이상적분 $\int_0^1 (-\ln x)\,dx$는 $1$입니다. $c$는 약 $1.18657$입니다. 가우스 확률은 길이보다 $0$ 가까이에 무게를 더 주고, 거기서 $-\ln x$가 큽니다.
:::

:::check[(1)의 (iii)의 둘째 부등식에 $\alpha > 0$이라는 조건이 있는 까닭은?]
$\alpha = 0$이면 $\ln \alpha$가 뜻을 갖지 않습니다. 길이 $1$ 이상인 낱말의 구간은 작은 끝이 늘 양수이므로 (2)의 증명에서는 이 경우를 만나지 않습니다. 빈 낱말의 구간 $(0, 1)$에서만 $\alpha = 0$입니다.
:::
