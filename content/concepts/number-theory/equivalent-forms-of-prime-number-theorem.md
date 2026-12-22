---
title: 세 비의 극한
title_en: The Limits of Three Ratios
aliases: [소수의 개수와 체비쇼프 함수의 비, 소수 정리의 동치인 꼴, equivalent forms of the prime number theorem]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "세 비 ϑ(x)/x, ψ(x)/x, |Pr(x)| ln x/x 의 차는 x 가 ∞ 로 갈 때 모두 0 으로 간다. 따라서 셋 가운데 하나가 실수 L 로 수렴하면 나머지 둘도 L 로 수렴하고, 체비쇼프의 조건부 정리에 의해 그때 L = 1 이다. 0 < ε < 1 과 x > 1 에서 (1 − ε)(|Pr(x)| − x^{1−ε}) ln x ≤ ϑ(x) ≤ |Pr(x)| ln x 라는 부등식과, 차를 ε 으로 어림한 식을 함께 진술한다. 세 비가 수렴한다는 것은 이 정리의 결론이 아니다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, function, real-valued-function, sequence, limit-of-sequence, sum-of-a-series, prime-number, floor-function, square-root-exists, finite-sum-of-reals, sum-over-a-finite-set, prime-counting, chebyshev-theta, von-mangoldt-function, chebyshev-psi, chebyshev-bounds-for-primes, chebyshev-conditional-prime-number-theorem, natural-logarithm, laws-of-logarithm, real-power, unbounded-interval-notation, limit-at-infinity, limit-laws-at-infinity, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "13절 Completion of the Proof, Theorem 13.1 의 증명의 Step 1–3 (pp. 23–24); 12절 Asymptotic Behavior of ϑ(x), Remark 12.4 (p. 23); 2절 Prime Number Theorem, Table 1 과 Remark 2.3 (p. 5)"
    checked: original
    note: "진술 (1)의 오른쪽 부등식은 출처의 Step 1, 왼쪽 부등식은 Step 2 의 것이다. 출처는 ϑ(x)/x 가 1 로 수렴한다는 것을 앞에서 얻은 뒤 이 두 부등식에서 상극한과 하극한으로 π(x)log x/x 가 1 로 수렴한다는 것을 얻는다. 거꾸로 π(x) ∼ x/log x 에서 ϑ(x) ∼ x 가 나온다는 것은 Remark 12.4 가 증명 없이 'One can show that' 으로 적고 두 식이 서로 동치라고 말한다. 이 항목은 극한이 1 이라는 가정 없이 비의 차가 0 으로 간다는 것을 ε 꼴로 보여 두 방향과 임의의 극한 L 을 함께 얻고, 출처의 상극한·하극한은 쓰지 않는다. ψ 를 포함한 비교는 체비쇼프 함수 ψ 항목의 (4)와 (5)로 한다. 출처의 Remark 2.3 은 f(x) = x² + x, g(x) = x² 를 들어 f(x) ∼ g(x) 이어도 f(x) − g(x) 가 유계가 아닐 수 있다고 적으며, 반례 '(3)을 함수의 차로 읽으면: ψ 와 ϑ' 와 발상이 같다. 예 '세 비의 값' 이 쓰는 소수의 개수 168 과 78498 은 Table 1 에도 있다."
  - ref: stein-elementary-number-theory
    loc: "1.2.5 소절 How Many Primes are There?, Question 1.2.8 뒤의 정의와 Table 1.1 (pp. 15–16)"
    checked: original
    note: "출처의 Table 1.1 은 π(100) = 25 와 π(1000) = 168 을 싣고, 예 '세 비의 값' 이 같은 두 값을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]], $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것, 양수의 실수 거듭제곱 $x^r$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $(1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, $\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이다.

$1 < x$인 실수 $x$에서 정한 세 수
$$
\frac{\vartheta(x)}{x}, \quad \frac{\psi(x)}{x}, \quad \frac{|\operatorname{Pr}(x)| \ln x}{x}
$$
를 $x$에서의 값으로 갖는 세 함수 $(1, \infty) \to \mathbb{R}$를 이 항목에서 **세 비**라 부른다. 다음이 성립한다.

1. (개수와 $\vartheta$의 부등식) $\varepsilon$이 $0 < \varepsilon < 1$인 실수이고 $x$가 $1 < x$인 실수이면 $1 < x^{1-\varepsilon} < x$이고
   $$
   \begin{aligned}
   &(1 - \varepsilon)\bigl(|\operatorname{Pr}(x)| - x^{1-\varepsilon}\bigr) \ln x \\
   &\quad \le \vartheta(x) \le |\operatorname{Pr}(x)| \ln x
   \end{aligned}
   $$
   이다.
2. (차의 어림) $1 < x$인 실수 $x$에서 다음이 성립한다.
   - (i) (순서)
     $$
     \begin{aligned}
     \frac{\vartheta(x)}{x} &\le \frac{\psi(x)}{x} \\
     &\le \frac{|\operatorname{Pr}(x)| \ln x}{x}
     \end{aligned}
     $$
     이다.
   - (ii) $\psi(x)/x - \vartheta(x)/x \le (\ln x)/\sqrt{x}$이다.
   - (iii) $0 < \varepsilon < 1$인 모든 실수 $\varepsilon$에서
     $$
     \begin{aligned}
     &\frac{|\operatorname{Pr}(x)| \ln x}{x} - \frac{\vartheta(x)}{x} \\
     &\quad \le 6\varepsilon + \frac{\ln x}{x^{\varepsilon}}
     \end{aligned}
     $$
     이다.
3. (차의 극한) 세 비 가운데 어느 둘의 차도 $\infty$에서 $0$으로 수렴한다.
4. (같은 극한) $L$을 실수라 하자. 세 비 가운데 하나가 $\infty$에서 $L$로 수렴하면 나머지 둘도 $\infty$에서 $L$로 수렴한다.
5. (가능한 극한) 세 비 가운데 하나가 $\infty$에서 실수 $L$로 수렴하면 $L = 1$이다.

(4)와 (5)는 "수렴하면"의 진술이고, 세 비가 수렴한다는 것은 이 정리의 결론이 아니다.
:::

:::english
$|\operatorname{Pr}(x)|$ is the number of primes up to $x$, and $\vartheta$, $\psi$ are the Chebyshev functions. $\ln$ is the natural logarithm, and $x^r$ is the real power of a positive number. $(1, \infty)$ is as in the entry on notation for unbounded intervals, and convergence at $\infty$ is as in the entry on limits at infinity.

The three functions $(1, \infty) \to \mathbb{R}$ whose values at a real number $x > 1$ are
$$
\frac{\vartheta(x)}{x}, \quad \frac{\psi(x)}{x}, \quad \frac{|\operatorname{Pr}(x)| \ln x}{x}
$$
are called **the three ratios** in this entry. Then the following hold.

1. (Inequality between the count and $\vartheta$) If $\varepsilon$ is a real number with $0 < \varepsilon < 1$ and $x$ is a real number with $1 < x$, then $1 < x^{1-\varepsilon} < x$ and
   $$
   \begin{aligned}
   &(1 - \varepsilon)\bigl(|\operatorname{Pr}(x)| - x^{1-\varepsilon}\bigr) \ln x \\
   &\quad \le \vartheta(x) \le |\operatorname{Pr}(x)| \ln x.
   \end{aligned}
   $$
2. (Estimates of the differences) For every real number $x$ with $1 < x$ the following hold.
   - (i) (Order)
     $$
     \begin{aligned}
     \frac{\vartheta(x)}{x} &\le \frac{\psi(x)}{x} \\
     &\le \frac{|\operatorname{Pr}(x)| \ln x}{x}.
     \end{aligned}
     $$
   - (ii) $\psi(x)/x - \vartheta(x)/x \le (\ln x)/\sqrt{x}$.
   - (iii) For every real number $\varepsilon$ with $0 < \varepsilon < 1$,
     $$
     \begin{aligned}
     &\frac{|\operatorname{Pr}(x)| \ln x}{x} - \frac{\vartheta(x)}{x} \\
     &\quad \le 6\varepsilon + \frac{\ln x}{x^{\varepsilon}}.
     \end{aligned}
     $$
3. (Limit of the differences) The difference of any two of the three ratios converges to $0$ at $\infty$.
4. (Common limit) Let $L$ be a real number. If one of the three ratios converges to $L$ at $\infty$, then the other two also converge to $L$ at $\infty$.
5. (Possible limit) If one of the three ratios converges to a real number $L$ at $\infty$, then $L = 1$.

(4) and (5) are statements of the form "if it converges"; that the three ratios converge is not a conclusion of this theorem.
:::

## 직관

$\vartheta(x)$는 $x$ 이하인 소수 $p$마다 $\ln p$를 더한 것이고, $|\operatorname{Pr}(x)| \ln x$는 같은 소수마다 $\ln p$ 대신 가장 큰 무게 $\ln x$를 더한 것입니다. $x$가 크면 작은 소수에서는 두 무게가 많이 다르지만, 작은 소수의 개수는 $x$에 비해 적습니다. $x^{1-\varepsilon}$보다 큰 소수에서는 $\ln p$가 $(1 - \varepsilon)\ln x$보다 크므로 무게의 차이가 $\varepsilon$의 비율 안에 들고, $x^{1-\varepsilon}$ 이하인 소수는 $x^{1-\varepsilon}$개를 넘지 않아서 무게를 다 합쳐도 $x$로 나누면 $\ln x / x^{\varepsilon}$ 이하입니다. 그래서 차는 "$\varepsilon$에 비례하는 몫"과 "$x$가 커지면 사라지는 몫"의 합으로 묶입니다. 앞의 몫을 비례 상수까지 유계로 만드는 것이 체비쇼프의 위 어림 $|\operatorname{Pr}(x)| \ln x < 6x$입니다.

$\psi(x)$는 $\vartheta(x)$에 $4, 8, 9, 16, \dots$ 같은 소수의 거듭제곱의 몫을 더한 것인데, 그런 몫은 $\sqrt{x}$ 이하인 소수에서만 나오므로 $x$에 비해 작습니다.

이렇게 세 비는 서로 가까워집니다. 그래서 소수의 개수를 알고 싶을 때 가장 다루기 쉬운 것 하나, 예를 들어 무게가 고르게 붙은 $\psi$의 극한을 구하면 나머지의 극한도 함께 정해집니다.

## 증명

:::idea
(1)은 $x^{1-\varepsilon}$보다 큰 소수만 남기고 무게를 $(1-\varepsilon)\ln x$로 낮추어 얻는다. (1)을 $x$로 나누고 $|\operatorname{Pr}(x)| \ln x / x < 6$을 쓰면 (2)의 (iii)이 되고, 주어진 $\eta$에 맞추어 $\varepsilon$을 먼저 정한 뒤 $x$를 크게 하면 (3)이 나온다.
:::

:::hint
$y = x^{1-\varepsilon}$로 두고 $\vartheta(x) - \vartheta(y)$를 $y < p \le x$인 소수 위의 합으로 쓰세요. 그런 소수에서 $\ln p$는 얼마보다 큽니까?
:::

:::hint
(3)에서 $\varepsilon$을 고정한 채로는 차가 $6\varepsilon$ 근처까지만 작아집니다. $\eta$가 주어졌을 때 $6\varepsilon \le \eta/2$가 되게 $\varepsilon$을 먼저 정하세요.
:::

:::hint
(4)는 $u = v + (u - v)$로, (5)는 $x = n + 1$을 넣어 체비쇼프의 조건부 정리로 얻습니다.
:::

:::proof
아래에서 $x$는 $1 < x$인 실수이고 $q(x) = |\operatorname{Pr}(x)| \ln x/x$로 쓴다. [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < \ln x$이다.

**(1)** 오른쪽 부등식은 [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]의 (1)이다. $y = x^{1-\varepsilon}$으로 두자. $0 < 1 - \varepsilon < 1$이고 $1 < x$이므로 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $x^0 < x^{1-\varepsilon} < x^1$, 곧 $1 < y < x$이고, 그 항목의 (4)의 (i)에 의해 $\ln y = (1 - \varepsilon)\ln x$이다.

$y < p \le x$인 소수 $p$에서 $(1 - \varepsilon)\ln x = \ln y < \ln p$이다. [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (i)에 의해
$$
\begin{aligned}
\vartheta(x) &\ge \vartheta(x) - \vartheta(y) \\
&= \sum_{y < p \le x} \ln p \\
&\ge (1 - \varepsilon)\ln x \sum_{y < p \le x} 1
\end{aligned}
$$
이다. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)과 (5)의 (ii)에 의해 마지막 합은 $|\operatorname{Pr}(x)| - |\operatorname{Pr}(y)|$이다. $1 < y$이므로 $\lfloor y \rfloor$는 자연수이고, 같은 항목의 (1)의 (i)과 (iii), [[floor-function|바닥 함수]]의 (1)에 의해
$$
\begin{aligned}
|\operatorname{Pr}(y)| &= |\operatorname{Pr}(\lfloor y \rfloor)| \\
&\le \lfloor y \rfloor - 1 \le y
\end{aligned}
$$
이다. $0 < (1 - \varepsilon)\ln x$이므로 왼쪽 부등식이 나온다.

**(2)** (i) [[chebyshev-psi|체비쇼프 함수 ψ]]의 (4)와 (5)의 (i)에 의해 $\vartheta(x) \le \psi(x) \le |\operatorname{Pr}(x)| \ln x$이고, 양의 실수 $x$로 나누면 된다.

(ii) 같은 항목의 (4)에 의해 $\psi(x) - \vartheta(x) \le (\sqrt{x} - 1)\ln x \le \sqrt{x}\,\ln x$이고, $x = \sqrt{x}\sqrt{x}$로 나누면 된다.

(iii) (1)의 왼쪽 부등식을 $x$로 나누면, 양수의 실수 거듭제곱의 (4)의 (ii)에 의해 $x^{1-\varepsilon}/x = 1/x^{\varepsilon}$이므로
$$
(1 - \varepsilon)\left(q(x) - \frac{\ln x}{x^{\varepsilon}}\right) \le \frac{\vartheta(x)}{x}
$$
이다. 따라서
$$
\begin{aligned}
q(x) - \frac{\vartheta(x)}{x} &\le \varepsilon\, q(x) \\
&\quad + (1 - \varepsilon)\frac{\ln x}{x^{\varepsilon}}
\end{aligned}
$$
이다. 체비쇼프의 소수 어림의 (3)에 의해 $q(x) < 6$이고 $0 < (\ln x)/x^{\varepsilon}$, $1 - \varepsilon < 1$이므로 오른쪽은 $6\varepsilon + (\ln x)/x^{\varepsilon}$ 이하이다.

**(3)** [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)와 [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (iii)에 의해, $0 < \varepsilon$인 모든 실수 $\varepsilon$에서 $(\ln x)/x^{\varepsilon}$은 $(1, \infty)$ 위의 함수로서 $\infty$에서 $0$으로 수렴한다.

$q(x) - \vartheta(x)/x$를 보자. $\eta$를 양의 실수라 하고 $\varepsilon$을 $\eta/12$와 $\frac{1}{2}$ 가운데 크지 않은 쪽이라 하자. $0 < \varepsilon < 1$이고 $6\varepsilon \le \eta/2$이다. 이 $\varepsilon$에 대하여 실수 $K$가 있어 $1 < x$, $K < x$인 모든 $x$에서 $(\ln x)/x^{\varepsilon} < \eta/2$이다. 그런 $x$에서 (2)의 (i)과 (iii)에 의해
$$
0 \le q(x) - \frac{\vartheta(x)}{x} < \eta
$$
이다. 따라서 이 차는 $\infty$에서 $0$으로 수렴한다.

(2)의 (i)에 의해 $\psi(x)/x - \vartheta(x)/x$와 $q(x) - \psi(x)/x$는 모두 $0$ 이상이고 $q(x) - \vartheta(x)/x$ 이하이다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (3)의 (iii)에 의해 이 두 차도 $\infty$에서 $0$으로 수렴한다. 빼는 순서를 바꾼 차는 그 항목의 (2)의 (i)에 의해 $-0 = 0$으로 수렴한다.

**(4)** $u$, $v$를 세 비 가운데 둘이라 하고 $v$가 $\infty$에서 $L$로 수렴한다고 하자. (3)에 의해 $u - v$는 $\infty$에서 $0$으로 수렴하므로, 무한대에서의 극한의 성질의 (2)의 (i)에 의해 $u = v + (u - v)$는 $\infty$에서 $L + 0 = L$로 수렴한다.

**(5)** (4)에 의해 $q$가 $\infty$에서 $L$로 수렴한다. $x_n = n + 1$로 정한 수열은 모든 자연수 $n$에서 $x_n \in (1, \infty)$이고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 모든 실수 $K$에 대하여 $K < N$인 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $K < n + 1$이다. 무한대에서의 극한의 (8)에 의해 $n$번째 항이 $q(n + 1)$인 수열은 $L$로 수렴한다. 이것은 $n \ge 2$에서 정해진 항 $|\operatorname{Pr}(n)| \ln n/n$을 1부터 다시 번호 붙인 수열이므로, [[chebyshev-conditional-prime-number-theorem|체비쇼프의 조건부 정리]]의 (2)에 의해 $L = 1$이다.
:::

## 예시와 반례

:::example[x = 4 에서의 세 비]
$4$ 이하인 소수는 $2$, $3$이고 $\Lambda(4) = \ln 2$이므로([[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (i))
$$
\begin{aligned}
\vartheta(4) &= \ln 2 + \ln 3 = \ln 6, \\
\psi(4) &= 2\ln 2 + \ln 3 = \ln 12, \\
|\operatorname{Pr}(4)| \ln 4 &= 2 \ln 4 = \ln 16
\end{aligned}
$$
입니다. $6 < 12 < 16$이므로 (2)의 (i)의 두 부등호는 $x = 4$에서 모두 $<$입니다. $x = 2$에서는 세 수가 모두 $\ln 2$여서 세 비가 $\frac{\ln 2}{2}$로 같고, $1 < x < 2$에서는 소수가 없어서 세 비가 모두 $0$입니다.
:::

:::example[세 비의 값]
$x$가 $10$, $100$, $1000$, $10^6$일 때 $x$ 이하인 소수는 차례로 $4$, $25$, $168$, $78498$개입니다. 아래 표는 소수점 아래 넷째 자리까지 어림한 값입니다. 첫째 비는 $\vartheta(x)/x$, 둘째 비는 $\psi(x)/x$, 셋째 비는 $|\operatorname{Pr}(x)| \ln x / x$입니다.

| $x$ | 첫째 비 | 둘째 비 | 셋째 비 |
|---|---|---|---|
| $10$ | $0.5347$ | $0.7832$ | $0.9210$ |
| $100$ | $0.8373$ | $0.9405$ | $1.1513$ |
| $1000$ | $0.9562$ | $0.9967$ | $1.1605$ |
| $10^6$ | $0.9985$ | $0.9996$ | $1.0845$ |

(3)은 세 비 사이의 차가 $0$으로 간다는 것입니다. 표에서 셋째 비와 첫째 비의 차는 $0.3863$, $0.3140$, $0.2043$, $0.0860$으로 천천히 줄어듭니다.
:::

:::counterexample[(3)을 함수의 차로 읽으면: ψ 와 ϑ]
(3)을 "$\psi(x) - \vartheta(x)$가 유계이다"로 읽으면 안 됩니다. $x = 2^k$($k$는 자연수)이면 [[von-mangoldt-function|폰 망골트 함수]]의 (4)의 (i)에 의해 $c_2(x) = k$입니다. $k \ge 2$이면 $2 \le \sqrt{x}$이고, [[chebyshev-psi|체비쇼프 함수 ψ]]의 (3)의 오른쪽 항은 모두 $0$ 이상이므로 $p = 2$의 항만 남기면
$$
\psi(2^k) - \vartheta(2^k) \ge (k - 1)\ln 2
$$
입니다. $k$가 커지면 오른쪽은 얼마든지 커집니다. $x$로 나눈 뒤에야 차가 $0$으로 갑니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $\varepsilon = \frac{1}{10}$로 고정하면 무엇을 얻는가?]
(2)의 (iii)에서 차가 $\frac{6}{10} + (\ln x)/x^{1/10}$ 이하라는 것만 얻습니다. 둘째 항은 $0$으로 가지만 첫째 항은 줄지 않으므로, 차가 $0$으로 간다는 결론은 나오지 않습니다. 그래서 주어진 $\eta$에 따라 $\varepsilon$을 작게 정하고, 그 $\varepsilon$에 맞추어 $x$를 크게 합니다.
:::

:::check[$1 < x < 2$일 때 (1)의 부등식은 무엇을 말하는가?]
소수가 없으므로 $\vartheta(x) = 0$이고 $|\operatorname{Pr}(x)| = 0$입니다. 부등식은 $-(1 - \varepsilon)x^{1-\varepsilon}\ln x \le 0 \le 0$이고, 왼쪽은 음수입니다.
:::
