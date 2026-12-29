---
title: 힌친 상수
title_en: Khinchin's Constant
aliases: [힌친의 정리, 힌친 상수와 기하평균, 연분수 숫자의 기하평균, 킨친 상수, Khinchin constant, Khintchine's constant, Khinchin's theorem on geometric means]
kind: theorem
field: number-theory
msc: ["11K50", "37A44"]
level: undergrad
summary: "0 과 1 사이의 거의 모든 수에서 연분수 숫자들의 기하평균이 수에 기대지 않는 상수, 약 2.685452 인 힌친 상수로 수렴하고 산술평균은 한없이 커진다는 것을 증명한다. 앞의 것은 첫 숫자의 로그가 가우스 확률에 대해 적분가능하다는 데서, 뒤의 것은 숫자를 자른 함수들의 적분이 유계가 아니라는 데서 나온다."
requires: [digit-frequencies-of-continued-fractions, gauss-transformation-is-ergodic, gauss-transformation, gauss-measure-on-digit-sequences, time-average-equals-space-average, integral-on-a-set-algebra, simple-functions-on-a-set-algebra, probability-on-infinite-sequences, stationary-measure-on-sequences, measure-preserving-map, indicator-function, null-sets-for-a-set-algebra, sum-of-nonnegative-terms-over-a-set, telescoping-sum, harmonic-series-diverges, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, continued-fraction-of-e, continued-fraction-examples]
proof: full
sources:
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: "1절 식 (1.2), (1.3) (p.3)"
    checked: original
    note: "기하평균의 극한과 상수의 곱 표현을 힌친의 결과로 증명 없이 적는다. 상수의 수치 2.685452… 도 여기에 있다."
  - ref: sun-n-continued-fractions
    loc: "4절 Proposition 4.2 의 (2), (3) (p.6), Theorem 4.5 와 증명 (p.7–10)"
    checked: original
    note: "출처의 N = 1 인 경우이다. 출처는 숫자의 여러 가지 평균을 한꺼번에 다루고, 산술평균이 무한대로 가는 것(p.7–8)을 M 보다 큰 숫자를 0 으로 바꾼 함수로 증명한다. (2)의 증명은 M 보다 큰 숫자를 M 으로 바꾼 함수로 같은 생각을 쓴다. 기하평균(p.9)은 첫 숫자의 로그의 적분으로 구하고 (1)의 (iii)의 증명도 같은 길이다. 출처는 그 함수가 적분가능하다는 것을 ln k/k² 의 합과 견주어 얻고, 이 항목은 합이 1/ln 2 이하라는 것을 망원합으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$0 < x < 1$인 무리수 $x$의 연분수의 $k$번째 숫자 $a_k(x)$와 "$0 < x < 1$인 거의 모든 $x$"는 [[digit-frequencies-of-continued-fractions|연분수 숫자의 빈도]]의 것이다. 낱말의 기둥집합 $[k]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것, 가우스 확률 $\gamma$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것이고, 적분가능과 적분은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**힌친 상수.** 아래 (1)의 (i)에 의해 $k$번째 항이 $\gamma([k]) \ln k$인 급수는 수렴한다. 그 합의 $\exp$의 값
$$
K_0 = \exp\Bigl(\sum_{k=1}^{\infty} \gamma([k]) \ln k\Bigr)
$$
를 **힌친 상수**(Khinchin's constant)라 한다.

다음이 성립한다.

1. (기하평균)
   - (i) $a \in \mathbb{N}^{\mathbb{N}}$에서의 값이 $\ln a_1$인 함수는 $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$에서 적분가능하고, 그 적분은 $\sum_{k=1}^{\infty} \gamma([k]) \ln k$이며 이 합은 $\dfrac{1}{\ln 2}$ 이하이다.
   - (ii) (곱으로 쓰기) $m$번째 항이
     $$
     \prod_{k=1}^{m} \Bigl(1 + \frac{1}{k(k+2)}\Bigr)^{\frac{\ln k}{\ln 2}}
     $$
     인 수열은 $K_0$으로 수렴한다.
   - (iii) (힌친의 정리) $0 < x < 1$인 거의 모든 $x$에서
     $$
     \begin{aligned}
     &\lim_{n \to \infty} \bigl(a_1(x) \cdots a_n(x)\bigr)^{1/n} \\
     &\quad = K_0
     \end{aligned}
     $$
     이다.
2. (산술평균) $0 < x < 1$인 거의 모든 $x$에서, 모든 실수 $M$에 대하여 자연수 $n_0$이 있어 $n_0$ 이상인 모든 자연수 $n$에서
   $$
   \frac{a_1(x) + \cdots + a_n(x)}{n} > M
   $$
   이다. 곧 숫자들의 산술평균은 $n$이 커질 때 한없이 커진다.
:::

:::english
For an irrational $x$ with $0 < x < 1$, the $k$th digit $a_k(x)$ of its continued fraction, and "almost every $x$ with $0 < x < 1$", are those of digit frequencies of continued fractions. The cylinder $[k]$ of a word is that of probabilities on the space of infinite sequences, the Gauss probability $\gamma$ is that of the Gauss measure on digit sequences, and integrability and integrals are those of integrable functions on a set algebra. The natural logarithm $\ln$, the exponential function $\exp$ and real powers of positive numbers are the usual ones.

**Khinchin's constant.** By (1)(i) below, the series whose $k$th term is $\gamma([k]) \ln k$ converges. The value of $\exp$ at its sum,
$$
K_0 = \exp\Bigl(\sum_{k=1}^{\infty} \gamma([k]) \ln k\Bigr) ,
$$
is called **Khinchin's constant**.

The following hold.

1. (Geometric mean)
   - (i) The function whose value at $a \in \mathbb{N}^{\mathbb{N}}$ is $\ln a_1$ is integrable on $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$; its integral is $\sum_{k=1}^{\infty} \gamma([k]) \ln k$, and this sum is at most $\dfrac{1}{\ln 2}$.
   - (ii) (As a product) The sequence whose $m$th term is
     $$
     \prod_{k=1}^{m} \Bigl(1 + \frac{1}{k(k+2)}\Bigr)^{\frac{\ln k}{\ln 2}}
     $$
     converges to $K_0$.
   - (iii) (Khinchin's theorem) For almost every $x$ with $0 < x < 1$,
     $$
     \begin{aligned}
     &\lim_{n \to \infty} \bigl(a_1(x) \cdots a_n(x)\bigr)^{1/n} \\
     &\quad = K_0 .
     \end{aligned}
     $$
2. (Arithmetic mean) For almost every $x$ with $0 < x < 1$, for every real $M$ there is a natural number $n_0$ such that for every natural number $n \ge n_0$,
   $$
   \frac{a_1(x) + \cdots + a_n(x)}{n} > M .
   $$
   That is, the arithmetic mean of the digits grows without bound as $n$ grows.
:::

## 직관

연분수 숫자의 평균을 두 가지로 내 봅시다. 더해서 $n$으로 나누는 산술평균과, 곱해서 $n$제곱근을 잡는 기하평균입니다. 거의 모든 수에서 앞의 것은 끝없이 커지고, 뒤의 것은 언제나 같은 상수로 갑니다. 그 상수가 약 $2.685452$입니다.

차이는 드물게 나오는 큰 숫자를 얼마나 무겁게 세느냐에 있습니다. 숫자 $k$의 빈도는 대략 $\frac{1}{k^2}$에 비례합니다. 산술평균에서는 $k$를 그대로 세므로 $k \cdot \frac{1}{k^2} = \frac{1}{k}$의 합이 되고, 이 합은 끝없이 커집니다. 기하평균의 로그에서는 $\ln k$를 세므로 $\frac{\ln k}{k^2}$의 합이 되고, 이 합은 유한합니다.

놀라운 점은 이 상수가 수를 가리지 않는다는 것입니다. 수마다 숫자 열은 다르지만, 기하평균은 이동 사상을 따라 낸 $\ln a_1$의 시간 평균이고 에르고딕성이 그것을 적분 하나로 정해 줍니다.

## 증명

:::idea
$\ln a_1$은 $\ln k$를 $[k]$의 지시함수에 곱해 더한 급수로 적힌다. 이 급수가 적분가능의 정의를 그대로 만족하므로 에르고딕 정리를 쓸 수 있다. 산술평균은 숫자를 $M$에서 자른 단순함수의 시간 평균으로 아래에서 누른다.
:::

:::hint
$\gamma([k]) \le \frac{1}{(\ln 2)\,k(k+1)}$이다. $\ln k$를 이웃한 로그의 차의 합으로 적고 더하는 순서를 바꾼다.
:::

:::hint
(2)에서 $\min\{a_1, M\}$은 단순함수이고 $a_1$ 이하이다. 자연수 $M$마다 하나씩, 가산 개의 단순함수에 정리를 한꺼번에 쓴다.
:::

:::proof
$\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 이동 사상, $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 시간 평균, $\theta : \mathbb{N}^{\mathbb{N}} \to X$는 [[gauss-transformation|가우스 변환]]의 전단사이다. 연분수 숫자의 빈도의 증명의 첫 문단과 같이, 가우스 변환의 (1)의 (ii)와 숫자의 정의에 의해 $x = \theta(a)$이면 $a_k(x) = a_k$이다.

**(1)** (i) 자연수 $k$에 대하여 $\varphi_k = (\ln k)\,\chi_{[k]}$로 두자. 이것은 값이 $0$ 이상인 단순함수이고 $\lVert \varphi_k \rVert_1 = \int \varphi_k\,d\gamma = \gamma([k]) \ln k$이다([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (iii), (2)의 (i)).

이 수들의 합을 누른다. 숫자 열 위의 가우스 확률의 (2)의 (iii)과 (4)의 (ii)에 의해
$$
\begin{aligned}
(\ln 2)\,\gamma([k]) &\le \lambda_{\mathbb{N}}([k]) \\
&= \frac{1}{k(k+1)}
\end{aligned}
$$
이다. $j \ge 2$이면 [[laws-of-logarithm|로그의 성질]]의 (2)와 자연로그의 (6)에 의해
$$
\begin{aligned}
\ln j - \ln(j-1) &= \ln \frac{j}{j-1} \\
&\le \frac{1}{j-1}
\end{aligned}
$$
이므로 [[telescoping-sum|망원 합]]의 (1)에 의해 $\ln k \le \sum_{j=2}^{k} \frac{1}{j-1}$이다. $2 \le j \le k$이면 $w(j, k) = \frac{1}{(j-1)\,k(k+1)}$, 그 밖의 자연수의 짝에서는 $w(j, k) = 0$으로 두고 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)로 더하는 순서를 바꾸면
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \frac{\ln k}{k(k+1)} \\
&\quad \le \sum_{k=1}^{\infty} \sum_{j=1}^{\infty} w(j, k) \\
&\quad = \sum_{j=2}^{\infty} \frac{1}{j-1} \sum_{k=j}^{\infty} \frac{1}{k(k+1)} \\
&\quad = \sum_{j=2}^{\infty} \frac{1}{(j-1)\,j} = 1
\end{aligned}
$$
이다. 뒤의 두 등식은 $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$과 망원 합의 (2)에서 나온다. 따라서
$$
\sum_{k=1}^{\infty} \lVert \varphi_k \rVert_1 = \sum_{k=1}^{\infty} \gamma([k]) \ln k \le \frac{1}{\ln 2}
$$
이다.

모든 $a \in \mathbb{N}^{\mathbb{N}}$에서 $\varphi_k(a)$는 $k = a_1$일 때 $\ln a_1$이고 다른 $k$에서 $0$이므로 $\sum_{k=1}^{\infty} \varphi_k(a) = \ln a_1$이다. 곧 $(\varphi_k)$는 $\ln a_1$의 급수 표현이고, 적분의 정의에 의해 (i)이 성립한다.

(ii) $s_m = \sum_{k=1}^{m} \gamma([k]) \ln k$로 두자. 숫자 열 위의 가우스 확률의 (2)의 (iii)에 의해
$$
\begin{aligned}
&\gamma([k]) \ln k \\
&\quad = \frac{\ln k}{\ln 2}\,\ln\Bigl(1 + \frac{1}{k(k+2)}\Bigr)
\end{aligned}
$$
이므로 양수의 실수 거듭제곱의 정의에 의해 문제의 곱의 $k$번째 인수는 $\exp(\gamma([k]) \ln k)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $m$번째 항은 $\exp(s_m)$이다. $s_m$은 $\sum_{k=1}^{\infty} \gamma([k]) \ln k$로 수렴하고 지수함수의 (2)에 의해 $\exp$는 연속이므로, $\exp(s_m)$은 $K_0$으로 수렴한다.

(iii) $f(a) = \ln a_1$로 두자. $\operatorname{shift}^k(a)$의 첫 숫자는 $a_{k+1}$이므로 로그의 성질의 (1)에 의해
$$
\begin{aligned}
\operatorname{Av}_n f(a) &= \frac{1}{n} \sum_{k=0}^{n-1} \ln a_{k+1} \\
&= \frac{1}{n} \ln(a_1 a_2 \cdots a_n)
\end{aligned}
$$
이다. [[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)에 의해 $\operatorname{shift}$는 에르고딕이고 $f$는 적분가능하므로, [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)에 의해 $\gamma$-거의 모든 $a$에서 $\operatorname{Av}_n f(a)$는 $\int f\,d\gamma = \ln K_0$으로 수렴한다. 그런 $a$에서는 $\exp$의 연속성에 의해 $(a_1 \cdots a_n)^{1/n} = \exp(\operatorname{Av}_n f(a))$가 $K_0$으로 수렴한다. 이것은 $x = \theta(a)$에 관한 조건이므로 가우스 변환의 (2)의 (iv)에 의해 $0 < x < 1$인 거의 모든 $x$에서 성립한다.

**(2)** 자연수 $M$에 대하여 $f_M(a) = \min\{a_1, M\}$으로 두자. $f_M$은 첫 숫자로 정해지고 값이 $1, \dots, M$ 가운데 있으므로 무한 열의 공간 위의 확률의 (4)의 (ii)에 의해 단순함수이다. $\sum_{k=1}^{M} k\,\chi_{[k]} \le f_M$이므로 단순함수의 적분의 (2)의 (i), (ii)와 숫자 열 위의 가우스 확률의 (4)의 (ii)에 의해
$$
\begin{aligned}
\int f_M\,d\gamma &\ge \sum_{k=1}^{M} k\,\gamma([k]) \\
&\ge \frac{1}{2 \ln 2} \sum_{k=1}^{M} \frac{1}{k+1}
\end{aligned}
$$
이다. [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 오른쪽은 $M$을 키우면 어느 실수보다도 커진다.

$\operatorname{shift}$는 에르고딕이므로 에르고딕이면 시간 평균은 공간 평균의 (3)을 단순함수열 $(f_M)$에 쓰면, $\gamma$-거의 모든 $a$에서 모든 자연수 $M$에 대하여 $\operatorname{Av}_n f_M(a)$가 $\int f_M\,d\gamma$로 수렴한다. 그런 $a$와 실수 $R$를 잡자. $\int f_M\,d\gamma > R$인 $M$을 잡으면, 어떤 번호부터 모든 $n$에서
$$
\begin{aligned}
\frac{a_1 + \cdots + a_n}{n} &\ge \operatorname{Av}_n f_M(a) \\
&> R
\end{aligned}
$$
이다. 이것도 $\theta(a)$에 관한 조건이므로 가우스 변환의 (2)의 (iv)에 의해 (2)를 얻는다.
:::

## 예시와 반례

:::example[상수의 값]
$\gamma([k]) \ln k$의 처음 몇 항은 $k = 1$에서 $0$, $k = 2$에서 약 $0.1178$, $k = 3$에서 약 $0.1023$, $k = 4$에서 약 $0.0816$입니다. 합은 약 $0.98785$이고 $K_0$은 약 $2.685452$입니다. (1)의 (i)이 주는 상계 $\frac{1}{\ln 2}$, 약 $1.4427$은 이것보다 꽤 큽니다.

급수는 천천히 수렴합니다. $k > m$인 항들의 합은 $\frac{\ln m}{m}$ 정도의 크기입니다. 처음 $1000$개의 항만 더해 $\exp$의 값을 구하면 약 $2.655$로, 소수 둘째 자리부터 다릅니다.
:::

:::counterexample[산술평균도 어떤 상수로 간다는 추측]
(2)에 의해 거의 모든 수에서 산술평균은 유한한 극한을 갖지 않습니다. 기하평균이 수렴한다고 해서 산술평균도 수렴하지는 않습니다. $a_1$은 단순함수의 급수로 적히지만 $\sum_k k\,\gamma([k])$가 유한하지 않습니다.

예외인 수에서는 산술평균이 수렴할 수 있습니다. [[continued-fraction-examples|무한 연분수의 예]]의 (3)에 의해 $\sqrt{2} - 1 = [0; 2, 2, 2, \dots]$이므로 이 수에서는 산술평균도 기하평균도 $2$입니다. 이 수는 (1)의 (iii)에도 예외입니다.
:::

:::counterexample[수의 연분수를 식으로 알면 힌친 상수가 나온다는 추측]
[[continued-fraction-of-e|e 의 연분수 전개]]의 (2)에 의해 $e - 2 = [0; 1, 2, 1, 1, 4, 1, 1, 6, \dots]$입니다. 처음 $3m$개의 숫자의 곱은 $2 \cdot 4 \cdots 2m$이고 이것은 $m!$ 이상입니다. $m!$의 로그를 $3m$으로 나눈 값은 $m$이 커질 때 한없이 커지므로 $e - 2$의 숫자들의 기하평균은 어떤 실수로도 수렴하지 않습니다. 숫자 열의 규칙을 완전히 아는 수가 예외인 셈입니다.
:::

## 확인 질문

:::check[큰 숫자 하나가 끼면 두 평균은 얼마나 달라질까?]
숫자 $1000$개가 모두 $2$이면 두 평균은 $2$입니다. 하나를 $10^6$으로 바꾸면 산술평균은 약 $1002$가 됩니다. 기하평균은 $2 \cdot (5 \cdot 10^5)^{1/1000}$, 약 $2.026$입니다. 산술평균은 드물게 나오는 큰 숫자에 끌려다니고 기하평균은 거의 움직이지 않습니다.
:::

:::check[(2)의 증명에서 $a_1$에 바로 에르고딕 정리를 쓰지 않은 까닭은?]
쓰려는 정리는 적분가능한 함수에 대한 것인데 $a_1$은 적분가능하지 않습니다. 적분가능하다면 모든 $M$에서 $\int f_M\,d\gamma$가 $a_1$의 적분 이하여야 하지만, 이 수들은 유계가 아닙니다. 그래서 적분가능한 $f_M$들로 아래에서 누릅니다.
:::
