---
title: 연분수 숫자의 빈도
title_en: Digit Frequencies of Continued Fractions
aliases: [연분수 항의 빈도, 연분수 숫자의 분포, 가우스–쿠즈민 분포, 가우스–쿠즈민 통계, Gauss–Kuzmin distribution, frequencies of partial quotients, digit frequencies in continued fractions]
kind: theorem
field: number-theory
msc: ["11K50", "37A44"]
level: undergrad
summary: "0 과 1 사이의 거의 모든 수에서, 연분수 전개에 자연수로 된 낱말이 나오는 빈도가 그 낱말의 가우스 확률로 수렴한다는 것을 증명한다. 예외가 되는 수의 영집합은 모든 낱말에 대해 하나이고, 빈도는 수렴분수의 분자와 분모로 된 식으로 계산된다."
requires: [gauss-transformation-is-ergodic, gauss-transformation, gauss-measure-on-digit-sequences, time-average-equals-space-average, probability-on-infinite-sequences, stationary-measure-on-sequences, measure-preserving-map, simple-functions-on-a-set-algebra, indicator-function, null-sets-for-a-set-algebra, null-set-of-reals, strings-over-countable-alphabet-are-countable, infinite-continued-fraction, continued-fraction-algorithm, uniqueness-of-continued-fraction-expansion, convergent-determinant-identity, rational-and-irrational-numbers, natural-logarithm, laws-of-logarithm, telescoping-sum, limit-of-sum-and-product, continued-fraction-examples, continued-fraction-of-e]
proof: full
sources:
  - ref: singh-zhang-hildebrand-gauss-kuzmin
    loc: "1절 Proposition 1.1 (p.2–3), Proposition 1.2 (p.3), Proposition 1.3 (p.5), 2.4절 Lemma 2.5 (p.13)"
    checked: original
    note: "Proposition 1.2 가 거의 모든 수에서 모든 낱말의 빈도가 가우스 확률이라는 진술, 곧 (1)이고, Proposition 1.1 이 (3)의 (i)이다. 출처는 둘을 다른 책에서 인용한다. 이 항목은 에르고딕 보측변환의 시간 평균이 공간 평균이라는 정리에서 끌어낸다. Lemma 2.5 의 식 (2.13)이 (2)에 해당한다. 확인 질문 '$0 < x < 1$인 거의 모든 $x$에서 낱말 $12$와 낱말 $21$ 가운데 어느 것이 더 자주 나올까?'는 거꾸로 읽은 낱말의 빈도가 같다는 Proposition 1.3 의 한 경우이다."
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: "1.3절 식 (1.4), (1.5) (p.3), 1.4절 Theorem 3 (p.6)과 Table 1 (p.7), 2절 Lemma 2.1, 2.2 와 3절 Proposition 3.1 (p.9)"
    checked: original
    note: "Lemma 2.2 의 식 (2.13)이 (2)의 식이고, Lemma 2.1 이 (3)의 (i)이다. 두 보조정리는 인용이고 증명이 없다. Proposition 3.1 은 숫자가 주어진 집합에 드는 빈도의 식으로, 그 집합을 K 이상인 자연수 전체로 두면 (3)의 (ii)이다. Table 1 에 낱말 1, 11, 111 의 빈도의 수치 0.415037, 0.152003, 0.058893 이 있고, 예시 '1 이 이어지는 낱말'의 세 값이 이것이다. Theorem 3 은 1 이 이어지는 낱말의 빈도를 피보나치 수로 적는다."
  - ref: sun-n-continued-fractions
    loc: "4절 Theorem 4.1 과 Proposition 4.2 의 (1) (p.6)"
    checked: original
    note: "출처의 N = 1 인 경우가 (3)의 (i)이다. 출처도 시간 평균의 정리(Theorem 4.1)에 첫 숫자가 M 인 구간의 지시함수를 넣어 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[rational-and-irrational-numbers|무리수]]의 연분수 전개는 [[continued-fraction-algorithm|실수의 연분수 전개]]의 것이고, 낱말과 그 길이, 기둥집합 $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것을 글자가 자연수인 경우에 쓴 것이다. 가우스 확률 $\gamma$와 $p_k(u)$, $q_k(u)$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것이고, $\mathbb{R}$의 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것, $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

**숫자와 빈도.** $x$가 $0 < x < 1$인 무리수이면 그 연분수 전개는 $0, a_1(x), a_2(x), \dots$이다. 자연수 $a_k(x)$를 $x$의 연분수의 $k$번째 **숫자**라 한다. $u = u_1 \cdots u_m$이 자연수를 글자로 하는 길이 $m \ge 1$인 낱말이고 $n$이 자연수이면
$$
\begin{aligned}
&N_n(x, u) = \bigl|\{k \in \mathbb{Z} : 0 \le k < n, \\
&\quad a_{k+i}(x) = u_i\ (1 \le i \le m)\}\bigr|
\end{aligned}
$$
로 쓴다. $x$의 숫자 열에서 처음 $n$개의 자리 가운데 $u$가 시작하는 자리의 개수이다.

**거의 모든 $x$.** $0 < x < 1$인 거의 모든 $x$에서 어떤 조건이 성립한다는 것은, $\mathbb{R}$의 영집합 $E$가 있어 $0 < x < 1$이고 $x \notin E$인 모든 실수 $x$가 무리수이고 그 조건을 만족한다는 뜻이다.

다음이 성립한다.

1. (낱말의 빈도) $0 < x < 1$인 거의 모든 $x$에서, 자연수를 글자로 하는 길이 $1$ 이상인 모든 낱말 $u$에 대하여
   $$
   \lim_{n \to \infty} \frac{N_n(x, u)}{n} = \gamma([u])
   $$
   이다. 영집합 $E$는 $u$와 관계없이 하나로 잡을 수 있다.
2. (빈도의 식) $u$의 길이가 $m \ge 0$이고 $p = p_m(u)$, $q = q_m(u)$, $q' = q_{m-1}(u)$이면
   $$
   \begin{aligned}
   &\gamma([u]) \\
   &= \frac{1}{\ln 2}\Bigl|\ln\Bigl(1 + \tfrac{(-1)^m}{(p + q)(q + q')}\Bigr)\Bigr|
   \end{aligned}
   $$
   이다.
3. (한 숫자의 빈도) $0 < x < 1$인 거의 모든 $x$에서, 모든 자연수 $K$에 대하여 다음 둘이 성립한다.
   - (i) $x$의 처음 $n$개의 숫자 가운데 $K$와 같은 것의 비율은 $n$이 커질 때
     $$
     \frac{1}{\ln 2}\,\ln\Bigl(1 + \frac{1}{K(K+2)}\Bigr)
     $$
     로 수렴한다.
   - (ii) $x$의 처음 $n$개의 숫자 가운데 $K$ 이상인 것의 비율은 $n$이 커질 때 $\dfrac{1}{\ln 2}\,\ln\Bigl(1 + \dfrac{1}{K}\Bigr)$로 수렴한다.
4. (모든 낱말이 나온다) $0 < x < 1$인 거의 모든 $x$에서, 길이 $1$ 이상인 모든 낱말은 $x$의 숫자 열에 무한히 많은 자리에서 나온다. 따라서 그런 $x$의 숫자 열은 유계가 아니다.
:::

:::english
The continued fraction expansion of an irrational number is that of continued fraction expansions of real numbers; words, their lengths and the cylinder $[u]$ are those of probabilities on the space of infinite sequences, with natural numbers as letters. The Gauss probability $\gamma$ and $p_k(u)$, $q_k(u)$ are those of the Gauss measure on digit sequences; null sets of $\mathbb{R}$ are as in null sets of reals, and $\ln$ is the natural logarithm.

**Digits and frequencies.** If $x$ is an irrational number with $0 < x < 1$, its continued fraction expansion is $0, a_1(x), a_2(x), \dots$. The natural number $a_k(x)$ is called the $k$th **digit** of the continued fraction of $x$. For a word $u = u_1 \cdots u_m$ of length $m \ge 1$ whose letters are natural numbers and a natural number $n$, we write
$$
\begin{aligned}
&N_n(x, u) = \bigl|\{k \in \mathbb{Z} : 0 \le k < n, \\
&\quad a_{k+i}(x) = u_i\ (1 \le i \le m)\}\bigr| .
\end{aligned}
$$
This is the number of places, among the first $n$ places of the digit sequence of $x$, at which $u$ begins.

**Almost every $x$.** A condition holds for almost every $x$ with $0 < x < 1$ if there is a null set $E$ of $\mathbb{R}$ such that every real $x$ with $0 < x < 1$ and $x \notin E$ is irrational and satisfies the condition.

The following hold.

1. (Frequency of a word) For almost every $x$ with $0 < x < 1$, for every word $u$ of length at least $1$ whose letters are natural numbers,
   $$
   \lim_{n \to \infty} \frac{N_n(x, u)}{n} = \gamma([u]) .
   $$
   A single null set $E$ can be taken for all $u$.
2. (Formula for the frequency) If $u$ has length $m \ge 0$ and $p = p_m(u)$, $q = q_m(u)$, $q' = q_{m-1}(u)$, then
   $$
   \begin{aligned}
   &\gamma([u]) \\
   &= \frac{1}{\ln 2}\Bigl|\ln\Bigl(1 + \tfrac{(-1)^m}{(p + q)(q + q')}\Bigr)\Bigr| .
   \end{aligned}
   $$
3. (Frequency of one digit) For almost every $x$ with $0 < x < 1$, the following two hold for every natural number $K$.
   - (i) The proportion of digits equal to $K$ among the first $n$ digits of $x$ converges, as $n$ grows, to
     $$
     \frac{1}{\ln 2}\,\ln\Bigl(1 + \frac{1}{K(K+2)}\Bigr) .
     $$
   - (ii) The proportion of digits at least $K$ among the first $n$ digits of $x$ converges, as $n$ grows, to $\dfrac{1}{\ln 2}\,\ln\Bigl(1 + \dfrac{1}{K}\Bigr)$.
4. (Every word occurs) For almost every $x$ with $0 < x < 1$, every word of length at least $1$ occurs at infinitely many places in the digit sequence of $x$. Hence the digit sequence of such an $x$ is unbounded.
:::

## 직관

수를 하나 아무렇게나 골라 연분수로 적으면 $1$이 많이 보입니다. 이 정리는 얼마나 많은지를 정확히 말합니다. 거의 모든 수에서 $1$의 비율은 약 $41.5\%$, $2$는 약 $17.0\%$, $3$은 약 $9.3\%$입니다. 수마다 숫자 열은 전혀 다르지만 길게 세면 같은 비율이 나옵니다.

비율이 이 값인 까닭은 에르고딕성입니다. 숫자 열을 한 칸씩 밀면서 "지금 첫 숫자가 $1$인가"를 물으면 $1$의 비율은 이 물음의 시간 평균입니다. 이동 사상이 에르고딕이므로 시간 평균은 공간 평균, 곧 첫 숫자가 $1$일 가우스 확률입니다. 낱말의 빈도도 같습니다.

큰 숫자는 드물지만 아주 드물지는 않습니다. $K$가 크면 $K$ 이상인 숫자의 비율은 대략 $\frac{1}{K \ln 2}$입니다. $K$를 열 배로 늘려도 비율은 열 배쯤 줄 뿐입니다. 숫자들의 평균 같은 것을 물을 때 이 느린 감소가 큰 차이를 만듭니다.

## 증명

:::idea
낱말 $u$의 빈도는 기둥집합 $[u]$의 지시함수의 시간 평균이다. 낱말은 가산 개이므로 단순함수열의 정리를 한 번만 쓰면 모든 낱말의 예외가 영집합 하나에 들어간다.
:::

:::hint
$x = \theta(a)$이면 $a_k(x) = a_k$이다. 숫자 열 쪽의 영집합을 실수 쪽의 영집합으로 옮기는 정리를 쓴다.
:::

:::hint
(2)에서는 $\gamma([u])$가 $\frac{1 + h_u(1)}{1 + h_u(0)}$의 로그의 크기라는 것에서 시작한다. 이 분수의 분자와 분모의 차는 $(-1)^m$이다.
:::

:::proof
**숫자 열로 옮기기.** $\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 이동 사상, $\theta(a) = [0; a_1, a_2, \dots]$는 [[gauss-transformation|가우스 변환]]의 것이다. 그 항목의 (1)의 (i)에 의해 $0 < x < 1$인 무리수 $x$마다 $x = \theta(a)$인 $a \in \mathbb{N}^{\mathbb{N}}$이 하나 있고, [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 $x$의 연분수 전개는 $0, a_1, a_2, \dots$이다. 곧 모든 자연수 $k$에서 $a_k(x) = a_k$이다.

$u$의 길이가 $m \ge 1$이면, $0$ 이상인 정수 $k$에 대하여 $a_{k+i} = u_i$($1 \le i \le m$)인 것은 정확히 $\operatorname{shift}^k(a) \in [u]$일 때이다. 따라서 [[measure-preserving-map|시간 평균]]의 기호와 [[indicator-function|지시함수]]로 쓰면
$$
\begin{aligned}
\frac{N_n(\theta(a), u)}{n} &= \frac{1}{n} \sum_{k=0}^{n-1} \chi_{[u]}(\operatorname{shift}^k(a)) \\
&= \operatorname{Av}_n \chi_{[u]}(a)
\end{aligned}
$$
이다.

**(1)** [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (3)에 의해 있는 자연수의 집합에서 낱말 전체의 집합으로의 전단사 $e$를 잡고, 자연수 $j$마다 $f_j = \chi_{[e(j)]}$로 두자. [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (iii)에 의해 $f_j$는 단순함수이고 그 적분은 $\gamma([e(j)])$이다. [[gauss-transformation-is-ergodic|가우스 변환은 에르고딕]]의 (4)에 의해 $\operatorname{shift}$는 $\gamma$에 대하여 에르고딕이므로, [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (3)에 의해 $\gamma$-거의 모든 $a$에서, 모든 $j$에 대하여 $\operatorname{Av}_n f_j(a)$가 $\gamma([e(j)])$로 수렴한다. $e$는 전사이므로 $\gamma$-거의 모든 $a$에서, 길이 $1$ 이상인 모든 낱말 $u$에 대하여 $\frac{1}{n} N_n(\theta(a), u)$가 $\gamma([u])$로 수렴한다.

이것은 $x = \theta(a)$에 관한 조건이므로 가우스 변환의 (2)의 (iv)에 의해 $0 < x < 1$인 거의 모든 $x$에서 성립한다. 그 항목이 주는 영집합은 "모든 낱말 $u$에 대하여"가 들어 있는 조건 하나의 것이므로 $u$와 관계없다.

**(2)** $p' = p_{m-1}(u)$로 두자. 숫자 열 위의 가우스 확률의 (1)의 (iii)에 의해 $u$의 구간의 두 끝은 $h_u(0) = \frac{p}{q}$와 $h_u(1) = \frac{p + p'}{q + q'}$이다. 두 끝에 $1$을 더해 나눈 값은
$$
\begin{aligned}
R &= \frac{1 + h_u(1)}{1 + h_u(0)} \\
&= \frac{q\,(p + p' + q + q')}{(p + q)(q + q')}
\end{aligned}
$$
이다. 분자에서 분모를 빼면 $q p' - p q'$이고, [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (1)에 의해 $p q' - p' q = (-1)^{m+1}$이므로 이 차는 $(-1)^m$이다. 따라서
$$
R = 1 + \frac{(-1)^m}{(p + q)(q + q')}
$$
이다. $m$이 짝수이면 $h_u(0) = \alpha_u$, $h_u(1) = \beta_u$이므로 $\gamma([u]) = \frac{1}{\ln 2} \ln R$이고, 홀수이면 두 끝이 바뀌어 $\gamma([u]) = \frac{1}{\ln 2} \ln \frac{1}{R}$, 곧 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $-\frac{1}{\ln 2} \ln R$이다. $\gamma([u]) \ge 0$이므로 두 경우 모두 $\gamma([u]) = \frac{1}{\ln 2} |\ln R|$이다.

**(3)** (1)의 영집합 밖에 있는 $x$를 잡자. (i) (1)을 한 글자로 된 낱말 $K$에 쓰면 된다. 극한 $\gamma([K])$의 식은 숫자 열 위의 가우스 확률의 (2)의 (iii)이다.

(ii) 처음 $n$개의 숫자 가운데 $K$ 이상인 것의 비율은 $1$에서 $1 \le j \le K - 1$인 $j$마다의 비율을 뺀 것이다. (i)과 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 이것은 $1 - \sum_{j=1}^{K-1} \gamma([j])$로 수렴한다.
$$
1 + \frac{1}{j(j+2)} = \frac{j+1}{j} \cdot \frac{j+1}{j+2}
$$
이므로 로그의 성질의 (1), (2)에 의해
$$
\begin{aligned}
(\ln 2)\,\gamma([j]) &= \ln \frac{j+1}{j} \\
&\quad - \ln \frac{j+2}{j+1}
\end{aligned}
$$
이다. [[telescoping-sum|망원 합]]의 (2)에 의해 $1 \le j \le K - 1$에 걸친 합은 $\ln 2 - \ln \frac{K+1}{K}$이다. 따라서 극한은 $\frac{1}{\ln 2} \ln\bigl(1 + \frac{1}{K}\bigr)$이다. $K = 1$이면 뺄 것이 없고 극한은 $1$이다.

**(4)** (1)의 영집합 밖에 있는 $x$를 잡고 $u$를 길이 $1$ 이상인 낱말이라 하자. 숫자 열 위의 가우스 확률의 (2)의 (i), (ii)에 의해 $\gamma([u]) > 0$이다. $u$가 나오는 자리가 $C$개뿐이면 모든 $n$에서 $\frac{1}{n} N_n(x, u) \le \frac{C}{n}$이고 극한이 $0$이 되어 (1)에 어긋난다. 그래서 $u$는 무한히 많은 자리에서 나온다. 한 글자로 된 낱말에 쓰면 모든 자연수가 $x$의 숫자로 나오므로 숫자 열은 유계가 아니다.
:::

## 예시와 반례

:::example[1 이 이어지는 낱말]
낱말 $1$에서 $p = q = q' = 1$이고 $m = 1$이므로 (2)의 식은 $\frac{1}{\ln 2}\bigl|\ln\bigl(1 - \frac{1}{4}\bigr)\bigr|$, 약 $0.41504$입니다. 낱말 $11$에서는 $p = 1$, $q = 2$, $q' = 1$이므로 $\frac{1}{\ln 2} \ln\bigl(1 + \frac{1}{9}\bigr)$, 약 $0.15200$입니다. 낱말 $111$에서는 $p = 2$, $q = 3$, $q' = 2$이므로 $\frac{1}{\ln 2}\bigl|\ln\bigl(1 - \frac{1}{25}\bigr)\bigr|$, 약 $0.05889$입니다.

$100$ 이상인 숫자의 비율은 (3)의 (ii)에 의해 $\frac{1}{\ln 2} \ln \frac{101}{100}$, 약 $0.01436$입니다. 숫자 $70$개에 하나쯤은 $100$ 이상이라는 뜻입니다.
:::

:::counterexample[모든 무리수에서 빈도가 같다는 추측]
"거의 모든"을 "모든"으로 바꿀 수 없습니다. [[continued-fraction-examples|무한 연분수의 예]]의 (2)에서 모든 항이 $1$인 연분수의 값은 $\frac{1 + \sqrt{5}}{2}$이므로, $\frac{\sqrt{5} - 1}{2} = [0; 1, 1, 1, \dots]$에서는 $1$의 빈도가 $1$이고 다른 숫자는 나오지 않습니다. $\sqrt{2} - 1 = [0; 2, 2, 2, \dots]$에는 $1$이 한 번도 없습니다.

숫자 열이 유계가 아니어도 예외일 수 있습니다. [[continued-fraction-of-e|e 의 연분수 전개]]의 (2)에 의해 $e - 2 = [0; 1, 2, 1, 1, 4, 1, 1, 6, \dots]$이고, 셋 가운데 둘이 $1$이므로 $1$의 빈도는 $\frac{2}{3}$입니다. 이 정리는 이런 수를 모두 모아도 영집합이라고 말할 뿐, 정해진 수 하나가 예외인지는 알려 주지 않습니다.
:::

## 확인 질문

:::check[첫 숫자가 $1$인 수들의 구간의 길이는 $\frac{1}{2}$이다. 그런데 왜 $1$의 빈도는 $\frac{1}{2}$이 아닐까?]
길이는 첫 숫자 하나의 분포를 말하고, 빈도는 숫자를 끝없이 밀어 가며 센 비율입니다. 이동 사상은 길이를 보존하지 않으므로 둘째 숫자, 셋째 숫자의 분포는 첫 숫자와 다릅니다. 시간 평균의 극한은 보존되는 확률인 가우스 확률로 정해지고, 그 값은 약 $0.415$입니다.
:::

:::check[$0 < x < 1$인 거의 모든 $x$에서 낱말 $12$와 낱말 $21$ 가운데 어느 것이 더 자주 나올까?]
똑같이 자주 나옵니다. 낱말 $12$에서는 $p = 2$, $q = 3$, $q' = 1$이므로 $(p + q)(q + q') = 20$입니다. 낱말 $21$에서는 $p = 1$, $q = 3$, $q' = 2$이므로 $4 \cdot 5 = 20$입니다. 두 빈도는 모두 $\frac{1}{\ln 2} \ln \frac{21}{20}$, 약 $0.0704$입니다.
:::
