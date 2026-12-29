---
title: 레비의 정리
title_en: Lévy's Theorem
aliases: [레비 상수, 힌친–레비 상수, 수렴분수 분모의 증가율, 레비의 연분수 정리, Lévy constant, Khinchin–Lévy theorem, growth rate of denominators of convergents]
kind: theorem
field: number-theory
msc: ["11K50", "37A44"]
level: undergrad
summary: "0 과 1 사이의 거의 모든 수에서 n번째 수렴분수의 분모의 n제곱근이 하나의 상수, 약 3.275823 으로 수렴한다는 것을 증명한다. 상수의 로그는 π²/(12 ln 2) 이고, 수렴분수의 오차와 처음 n개의 숫자가 정하는 구간의 길이는 그 두 배의 지수로 줄어든다."
requires: [product-formula-for-denominators, logarithmic-integral-for-gauss-measure, gauss-transformation-is-ergodic, gauss-transformation, gauss-measure-on-digit-sequences, digit-frequencies-of-continued-fractions, time-average-equals-space-average, integral-on-a-set-algebra, null-sets-for-a-set-algebra, stationary-measure-on-sequences, probability-on-infinite-sequences, measure-preserving-map, continued-fraction-tail, infinite-continued-fraction, continued-fraction-examples, natural-logarithm, laws-of-logarithm, exponential-function, real-power, limit-of-sum-and-product, squeeze-lemma, definition-of-pi]
proof: full
sources:
  - ref: hazard-quadratic-irrationals-and-zeta-functions
    loc: "1.1절 식 (1.1)–(1.3) (p.1), 부록 A The Gauss transformation and the theorem of Lévy (pp.23–24)"
    checked: original
    note: "(1)의 진술과, 가우스 변환의 에르고딕성과 버코프 정리로 끌어내는 증명의 개요가 있다. 부록의 (A.10)은 qₙ 의 n 제곱근의 극한을 지수에 음의 부호를 붙여 적고, (1.2)는 (1/n) log qₙ 의 극한을 양수 π²/(12 log 2) 로 적는다. 이 항목의 값은 (1.2)의 것이다. 이 항목은 앞 항목들의 곱 공식과 적분에서 끌어낸다. 이차 무리수에서는 극한이 있지만 일반적으로 다른 값이라는 것이 (1.3)과 (A.14)에 있고, 반례 '모든 무리수에서 같은 상수가 나온다는 추측'의 앞의 두 수가 그런 경우이다."
  - ref: sun-n-continued-fractions
    loc: "1절 Theorem 1.4 의 (2) (p.3), 5절 Theorem 5.2 와 증명 (p.11–12), 그 뒤의 Remark 의 식 (6) (p.12), 6절 (p.13–15)"
    checked: original
    note: "출처의 N = 1 인 경우가 (1)이고, 식 (6)이 (2)이다. 식 (6) 뒤에서 말하는 로흐의 상수는 ln 10 을 (2)의 상수로 나눈 수로, 예시 '상수의 값과 소수의 자리수'의 약 1.0306 의 역수이다. p.13–14 는 숫자가 모두 같은 수에서 따로 계산한 값을 적으며 반례 '모든 무리수에서 같은 상수가 나온다는 추측'의 앞의 두 수가 이런 수이다. Corollary 6.2 (p.15)에서 N = 1 로 두면 모든 무리수에서 하극한이 ln((1 + √5)/2) 이상이라는 것이고, 확인 질문 '어떤 무리수 $x$에서도 $\\frac{1}{n} \\ln q_n(x)$의 극한이 $0.4$가 될 수 없는 까닭은?'의 답과 같은 사실이다."
  - ref: cheung-chevallier-levy-khintchin
    loc: "1절 Introduction 의 첫 문단과 Theorem 1 (p.1–2)"
    checked: original
    note: "극한의 존재는 힌친이 1936년에 보였고 값은 그 뒤 레비가 구했다는 역사가 있다. Theorem 1 은 행렬의 가장 좋은 근사로 넓힌 정리이고, 1 × 1 행렬이면 (1)의 극한과 (1/n) ln |qₙx − pₙ| 의 극한이 있다는 것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$0 < x < 1$인 무리수 $x$의 연분수의 $k$번째 숫자 $a_k(x)$와 "$0 < x < 1$인 거의 모든 $x$"는 [[digit-frequencies-of-continued-fractions|연분수 숫자의 빈도]]의 것이다. $x$의 연분수 $0, a_1(x), a_2(x), \dots$의 $n$번째 수렴분수는 [[infinite-continued-fraction|무한 단순 연분수]]의 것이고, 그 분자와 분모를 $p_n(x)$, $q_n(x)$로 쓴다. 낱말의 기둥집합 $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것, 낱말의 구간의 길이 $L(u)$와 가우스 확률 $\gamma$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]], $\exp$는 [[exponential-function|지수함수]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

$0 < x < 1$인 거의 모든 $x$에서 다음이 모두 성립한다.

1. (레비의 정리)
   $$
   \lim_{n \to \infty} \frac{1}{n} \ln q_n(x) = \frac{\pi^2}{12 \ln 2}
   $$
   이고, 따라서
   $$
   \lim_{n \to \infty} q_n(x)^{1/n} = \exp\Bigl(\frac{\pi^2}{12 \ln 2}\Bigr)
   $$
   이다. 이 극한값을 **레비 상수**(Lévy's constant)라 한다.
2. (수렴분수의 오차)
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln\Bigl|x - \frac{p_n(x)}{q_n(x)}\Bigr| \\
   &\quad = -\frac{\pi^2}{6 \ln 2}
   \end{aligned}
   $$
   이다.
3. (처음 $n$개의 숫자가 정하는 구간) 자연수 $n$에 대하여 $u^{(n)}$을 낱말 $a_1(x) \cdots a_n(x)$라 하면, 두 수열
   $$
   \frac{1}{n} \ln L(u^{(n)}), \qquad \frac{1}{n} \ln \gamma([u^{(n)}])
   $$
   은 모두 $-\dfrac{\pi^2}{6 \ln 2}$으로 수렴한다.
:::

:::english
For an irrational $x$ with $0 < x < 1$, the $k$th digit $a_k(x)$ of its continued fraction, and "almost every $x$ with $0 < x < 1$", are those of digit frequencies of continued fractions. The $n$th convergent of the continued fraction $0, a_1(x), a_2(x), \dots$ of $x$ is that of infinite simple continued fractions, and we write its numerator and denominator as $p_n(x)$, $q_n(x)$. The cylinder $[u]$ of a word is that of probabilities on the space of infinite sequences; the length $L(u)$ of the interval of a word and the Gauss probability $\gamma$ are those of the Gauss measure on digit sequences. The natural logarithm $\ln$, the exponential function $\exp$, real powers of positive numbers and $\pi$ are the usual ones.

For almost every $x$ with $0 < x < 1$, all of the following hold.

1. (Lévy's theorem)
   $$
   \lim_{n \to \infty} \frac{1}{n} \ln q_n(x) = \frac{\pi^2}{12 \ln 2} ,
   $$
   and hence
   $$
   \lim_{n \to \infty} q_n(x)^{1/n} = \exp\Bigl(\frac{\pi^2}{12 \ln 2}\Bigr) .
   $$
   This limit is called **Lévy's constant**.
2. (Error of the convergents)
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln\Bigl|x - \frac{p_n(x)}{q_n(x)}\Bigr| \\
   &\quad = -\frac{\pi^2}{6 \ln 2} .
   \end{aligned}
   $$
3. (The interval determined by the first $n$ digits) For a natural number $n$ let $u^{(n)}$ be the word $a_1(x) \cdots a_n(x)$. The two sequences
   $$
   \frac{1}{n} \ln L(u^{(n)}), \qquad \frac{1}{n} \ln \gamma([u^{(n)}])
   $$
   both converge to $-\dfrac{\pi^2}{6 \ln 2}$.
:::

## 직관

수렴분수의 분모는 적어도 피보나치 수만큼 빨리 커집니다. 위로는 끝이 없습니다. 숫자가 크면 분모도 한 번에 크게 뜁니다. 그런데도 거의 모든 수에서 분모는 한 걸음에 평균 약 $3.2758$배씩 커집니다. 이 상수에 $\pi$와 $\ln 2$가 함께 들어 있습니다.

세 가지가 모여 이 값이 나옵니다. 분모의 로그는 $-\ln \theta$를 숫자 열을 밀며 잰 값의 합과 $\ln 2$보다 적게 다릅니다. 이동 사상이 에르고딕이므로 이 합을 $n$으로 나눈 것은 $-\ln \theta$의 가우스 적분으로 갑니다. 그 적분이 $\frac{\pi^2}{12 \ln 2}$입니다.

(2)와 (3)은 같은 사실의 다른 얼굴입니다. 수렴분수의 오차도, 처음 $n$개의 숫자가 정하는 구간의 길이도 $\frac{1}{q_n^2}$과 비슷한 크기입니다. 제곱의 로그는 두 배이므로 상수도 두 배가 되고 부호가 바뀝니다.

## 증명

:::idea
분모의 곱 공식으로 $\frac{1}{n} \ln q_n$을 $-\ln \theta$의 시간 평균으로 바꾸고, 에르고딕 정리와 로그의 적분을 쓴다. (2)와 (3)은 오차와 길이를 $q_n$으로 누르는 부등식에 로그를 취한 것이다.
:::

:::hint
$x = \theta(a)$이고 $f(a) = -\ln \theta(a)$이면, $\ln q_n(x)$와 $n \operatorname{Av}_n f(a)$의 차는 $\ln 2$보다 작다.
:::

:::hint
$\frac{1}{n} \ln q_{n+1}$은 $\frac{n+1}{n} \cdot \frac{1}{n+1} \ln q_{n+1}$이므로 $\frac{1}{n} \ln q_n$과 극한이 같다.
:::

:::proof
$c = \frac{\pi^2}{12 \ln 2}$로 두자. $\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 이동 사상, $\theta(a) = [0; a_1, a_2, \dots]$는 [[gauss-transformation|가우스 변환]]의 것이고, $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 시간 평균이다. $f(a) = -\ln \theta(a)$로 둔다.

**(1)** $x = \theta(a)$이면 가우스 변환의 (1)의 (ii)와 숫자의 정의에 의해 $a_k(x) = a_k$이고, 따라서 $q_n(x)$는 무한 단순 연분수 $0, a_1, a_2, \dots$의 $q_n$이다. [[product-formula-for-denominators|수렴분수 분모의 곱 공식]]의 (3)에 의해 모든 자연수 $n$에서
$$
-\ln 2 < \ln q_n(x) - n \operatorname{Av}_n f(a) < 0
$$
이다. 곧
$$
\Bigl|\frac{1}{n} \ln q_n(x) - \operatorname{Av}_n f(a)\Bigr| < \frac{\ln 2}{n}
$$
이다.

[[logarithmic-integral-for-gauss-measure|가우스 확률에 대한 로그의 적분]]의 (2)의 (ii)에 의해 $f$는 적분가능하고 $\int f\,d\gamma = c$이다. [[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)와 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)에 의해 $\gamma$-거의 모든 $a$에서 $\operatorname{Av}_n f(a)$는 $c$로 수렴한다. 그런 $a$에서는 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $\frac{1}{n} \ln q_n(\theta(a))$도 $c$로 수렴한다. 가우스 변환의 (2)의 (iv)에 의해 $0 < x < 1$인 거의 모든 $x$에서 $\frac{1}{n} \ln q_n(x)$가 $c$로 수렴한다.

이런 $x$를 하나 잡아 아래에서 계속 쓴다. $q_n = q_n(x)$, $p_n = p_n(x)$로 줄여 쓴다. 양수의 실수 거듭제곱의 정의에 의해 $q_n^{1/n} = \exp\bigl(\frac{1}{n} \ln q_n\bigr)$이고 지수함수의 (2)에 의해 $\exp$는 연속이므로 $q_n^{1/n}$은 $\exp(c)$로 수렴한다. (2)와 (3)은 $\frac{1}{n} \ln q_n$이 $c$로 수렴한다는 것만으로 나오므로 새로 뺄 수는 없다.

**(2)** [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (5)에 의해
$$
\frac{1}{2 q_{n+1}^2} < \Bigl|x - \frac{p_n}{q_n}\Bigr| < \frac{1}{q_n q_{n+1}}
$$
이다. [[laws-of-logarithm|로그의 성질]]의 (1), (2)와 자연로그의 (3)에 의해
$$
\begin{aligned}
&\frac{1}{n}\bigl(\ln q_n + \ln q_{n+1}\bigr) \\
&\quad < -\frac{1}{n} \ln\Bigl|x - \frac{p_n}{q_n}\Bigr| \\
&\quad < \frac{1}{n}\bigl(\ln 2 + 2 \ln q_{n+1}\bigr)
\end{aligned}
$$
이다. $\frac{1}{n} \ln q_{n+1} = \frac{n+1}{n} \cdot \frac{1}{n+1} \ln q_{n+1}$은 $c$로 수렴하므로 두 끝은 모두 $2c$로 수렴한다. [[squeeze-lemma|조임 정리]]의 (1)에 의해 가운데도 $2c = \frac{\pi^2}{6 \ln 2}$으로 수렴한다.

**(3)** 유한 연분수의 분모는 처음 숫자들로 정해지므로 $q_n(u^{(n)}) = q_n$이다. 숫자 열 위의 가우스 확률의 (1)의 (iv)에 의해 $\frac{1}{2 q_n^2} \le L(u^{(n)}) \le \frac{1}{q_n^2}$이고, 따라서
$$
\begin{aligned}
\frac{2}{n} \ln q_n &\le -\frac{1}{n} \ln L(u^{(n)}) \\
&\le \frac{2}{n} \ln q_n + \frac{\ln 2}{n}
\end{aligned}
$$
이다. 조임 정리에 의해 $\frac{1}{n} \ln L(u^{(n)})$은 $-2c$로 수렴한다. 같은 항목의 (2)의 (ii)와 (4)의 (ii)에 의해 $(\ln 2)\,\gamma([u^{(n)}]) \le L(u^{(n)}) \le (2 \ln 2)\,\gamma([u^{(n)}])$이므로 $\ln \gamma([u^{(n)}])$과 $\ln L(u^{(n)})$의 차는 $-\ln(2 \ln 2)$ 이상 $-\ln(\ln 2)$ 이하이다. $n$으로 나누면 이 차는 $0$으로 수렴하므로 $\frac{1}{n} \ln \gamma([u^{(n)}])$도 $-2c$로 수렴한다.
:::

## 예시와 반례

:::example[상수의 값과 소수의 자리수]
$\frac{\pi^2}{12 \ln 2}$은 약 $1.1865691$이고 레비 상수는 약 $3.275823$입니다. (2)와 (3)의 상수 $\frac{\pi^2}{6 \ln 2}$은 약 $2.3731382$입니다.

(3)을 상용로그로 읽으면 숫자 하나의 값어치가 나옵니다. $2.3731382$를 $\ln 10$으로 나누면 약 $1.0306$입니다. 거의 모든 $x$에서, 처음 $n$개의 숫자가 정하는 구간의 길이는 $10^{-1.0306\,n}$쯤으로 줄어듭니다. 십진법의 처음 $n$자리가 정하는 구간의 길이는 $10^{-n}$이므로, 연분수의 숫자 하나는 소수 한 자리보다 조금 더 많은 것을 알려 줍니다.
:::

:::counterexample[모든 무리수에서 같은 상수가 나온다는 추측]
$\frac{\sqrt{5} - 1}{2} = [0; 1, 1, 1, \dots]$에서는 숫자 열을 밀어도 그대로입니다. [[product-formula-for-denominators|수렴분수 분모의 곱 공식]]의 (3)에 의해 $\frac{1}{n} \ln q_n$은 $-\ln \frac{\sqrt{5} - 1}{2} = \ln \frac{1 + \sqrt{5}}{2}$, 약 $0.4812$로 수렴합니다. $\sqrt{2} - 1 = [0; 2, 2, 2, \dots]$에서는 같은 까닭으로 $\ln(1 + \sqrt{2})$, 약 $0.8814$입니다. 두 값 모두 $1.1866$보다 작습니다.

실수인 극한이 아예 없을 수도 있습니다. $a_k = 2^k$인 $x = [0; 2, 4, 8, \dots]$에서는 $q_n \ge a_n q_{n-1}$이므로 $q_n \ge 2^{1 + 2 + \cdots + n}$이고, $\frac{1}{n} \ln q_n \ge \frac{n+1}{2} \ln 2$는 한없이 커집니다.
:::

## 확인 질문

:::check[어떤 무리수 $x$에서도 $\frac{1}{n} \ln q_n(x)$의 극한이 $0.4$가 될 수 없는 까닭은?]
[[continued-fraction-examples|무한 연분수의 예]]의 (2)의 (iii)에 의해 모든 $x$에서 $q_n(x)$는 숫자가 모두 $1$인 수의 $q_n$ 이상입니다. 그래서 극한이 있다면 $\ln \frac{1 + \sqrt{5}}{2}$, 약 $0.4812$ 이상입니다. 황금비가 나오는 이 수에서 분모가 가장 느리게 자랍니다.
:::

:::check[$0 < x < 1$인 거의 모든 $x$에서 $\Bigl|x - \frac{p_n}{q_n}\Bigr| < 10^{-n}$이 어떤 번호부터 늘 성립할까?]
성립합니다. (2)에 의해 $\frac{1}{n} \ln\bigl|x - \frac{p_n}{q_n}\bigr|$은 약 $-2.3731$로 수렴하고, $-\ln 10$은 약 $-2.3026$입니다. 극한이 더 작으므로 어떤 번호부터는 왼쪽이 $-\ln 10$보다 작습니다. $10^{-n}$을 $11^{-n}$으로 바꾸면 $\ln 11$이 약 $2.3979$이므로 거꾸로 어떤 번호부터 늘 성립하지 않습니다.
:::
