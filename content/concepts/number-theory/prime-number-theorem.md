---
title: 소수 정리
title_en: The Prime Number Theorem
aliases: [PNT, 소수의 개수의 점근, x 이하인 소수의 개수와 x/ln x 의 비의 극한, prime number theorem]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "x 이하인 소수의 개수 |Pr(x)| 에 ln x 를 곱하고 x 로 나눈 비는 x 가 ∞ 로 갈 때 1 로 수렴한다. 따라서 α < 1 < β 이면 충분히 큰 x 에서 소수의 개수는 αx/ln x 와 βx/ln x 사이에 있고, 정수 n 에서의 값으로 만든 수열도 1 로 수렴하며, |Pr(x)|/x 는 0 으로 수렴한다."
requires: [prime-counting, natural-logarithm, unbounded-interval-notation, limit-at-infinity, sum-of-a-series, limit-of-sequence, equivalent-forms-of-prime-number-theorem, chebyshev-conditional-prime-number-theorem, chebyshev-psi-asymptotics, chebyshev-psi, limit-laws-at-infinity, archimedean-property, limits-of-exponential-logarithm-and-powers, set-of-primes-is-infinite]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Theorem 2.1 과 그 앞의 문단 (p. 3), Theorem 2.2 와 그 뒤의 문단들 (pp. 4–5), Table 1 과 Remark 2.3 (p. 5); 13절 Completion of the Proof, Theorem 13.1 과 그 증명 (pp. 23–24)"
    checked: original
    note: "진술 (1)은 출처의 Theorem 2.2 이고, 출처는 같은 정리를 Theorem 13.1 로 다시 적고 증명한다. 출처는 소수의 개수를 π(x), 자연로그를 log 로 쓰고 비의 극한이 1 이라는 것을 π(x) ∼ x/log x 로 적는다. 출처는 정리의 첫 꼴(Theorem 2.1)을 로그 적분 Li(x) 로 적은 뒤 x/log x 꼴과 동치라고 한다. 출처의 증명은 ϑ(x) ∼ x 에서 상극한과 하극한으로 결론을 얻고, 그 부등식들은 '세 비의 극한' 항목에 있으므로 이 항목은 ψ(x)/x 의 극한에서 그 항목의 (4)로 바로 얻는다. Remark 2.3 은 f(x) ∼ g(x) 에서 f(x) − g(x) 가 0 으로 간다고 여기는 것이 흔한 오해라고 적고 x² + x 와 x² 을 든다. 반례 '(1)을 차의 극한으로 읽으면: 소수를 지날 때의 뜀' 은 소수의 개수에서 같은 오해를 다룬다. 예 '비의 값' 의 소수의 개수는 Table 1 의 수이고, 역사 문단은 pp. 3–5 의 서술을 따랐다."
  - ref: hol-light-prime-number-theorem
    loc: "PNT, pnt.ml:3812–3814"
    checked: original
    note: "출처의 진술은 자연수 n 에서 정한 비 CARD {p | prime p /\\ p <= n} / (n / log n) 의 수열이 1 로 수렴한다는 것이고, 진술 (3)과 같은 꼴이다. 출처는 (log p)/p 의 합에 관한 극한(MERTENS_LIMIT)에서 부분합으로 이것을 얻는다."
  - ref: stein-elementary-number-theory
    loc: "1.2.5 소절 How Many Primes are There?, Table 1.1, Theorem 1.2.10 과 그 앞뒤의 문단 (p. 16); 1.3 Exercises, Exercise 1.4 (p. 19)"
    checked: original
    note: "Theorem 1.2.10 은 진술 (1)과 같은 극한이고, 출처는 이 책에서 증명하지 않는다고 적는다. 그 바로 뒤에서 π(x)/x 의 극한이 0 이라는 것을 이끌어 내고 Exercise 1.4 에서 다시 묻는다. 진술 (4)가 그것이다. Table 1.1 은 π(1000) = 168 을 싣고, 예 '비의 값' 이 같은 값을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$x$ 이하인 소수의 개수 $|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $(1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], $\infty$에서의 수렴, "충분히 큰 $x$에서 성립한다"와 기호 $\lim_{x \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. $n \ge 2$에서 정해진 항을 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합의 기호]], 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. $1 < x$이면 $0 < \ln x$이므로 아래의 나눗셈은 모두 뜻이 있다. (1), (2), (4)의 함수는 모두 $(1, \infty)$ 위의 실함수이다. 다음이 성립한다.

1. (**소수 정리**, prime number theorem)
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)| \ln x}{x} = 1
   $$
   이다. 곧 $|\operatorname{Pr}(x)|$를 $\dfrac{x}{\ln x}$로 나눈 비가 $\infty$에서 $1$로 수렴한다.
2. (부등식으로) $\alpha$, $\beta$가 $\alpha < 1 < \beta$인 실수이면, 충분히 큰 $x$에서
   $$
   \alpha\,\frac{x}{\ln x} < |\operatorname{Pr}(x)| < \beta\,\frac{x}{\ln x}
   $$
   이다.
3. (정수에서의 값) $n \ge 2$에서 정해진 항 $\dfrac{|\operatorname{Pr}(n)| \ln n}{n}$을 1부터 다시 번호 붙인 수열은 $1$로 수렴한다.
4. (소수의 비율)
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|}{x} = 0
   $$
   이다.
:::

:::english
The number $|\operatorname{Pr}(x)|$ of primes up to $x$ is that of the entry on the set and number of primes up to $x$, and $\ln$ is the natural logarithm. $(1, \infty)$ is as in the entry on notation for unbounded intervals; convergence at $\infty$, the phrase "for all sufficiently large $x$" and the symbol $\lim_{x \to \infty}$ are as in the entry on limits at infinity. The sequence obtained by renumbering from 1 the terms defined for $n \ge 2$ is as in the entry on sums of series, and convergence of sequences is as in the entry on limits of sequences. If $1 < x$, then $0 < \ln x$, so all divisions below make sense. The functions in (1), (2) and (4) are real-valued functions on $(1, \infty)$. The following hold.

1. (**Prime number theorem**)
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)| \ln x}{x} = 1.
   $$
   That is, the ratio of $|\operatorname{Pr}(x)|$ to $\dfrac{x}{\ln x}$ converges to $1$ at $\infty$.
2. (As inequalities) If $\alpha$ and $\beta$ are real numbers with $\alpha < 1 < \beta$, then for all sufficiently large $x$
   $$
   \alpha\,\frac{x}{\ln x} < |\operatorname{Pr}(x)| < \beta\,\frac{x}{\ln x}.
   $$
3. (Values at integers) The sequence obtained by renumbering from 1 the terms $\dfrac{|\operatorname{Pr}(n)| \ln n}{n}$, defined for $n \ge 2$, converges to $1$.
4. (The proportion of primes)
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|}{x} = 0.
   $$
:::

## 직관

$x$까지의 수 가운데 소수가 차지하는 비율은 대략 $1/\ln x$입니다. $\ln x$는 천천히 커지므로 소수는 천천히 드물어집니다. $x$를 제곱하면 $\ln x$는 두 배가 되고, $x$가 크면 비율은 거의 절반이 됩니다.

소수의 개수를 직접 세는 대신 소수마다 $\ln p$를 매겨 더하면 합이 $x$와 거의 같다는 것을 먼저 알았습니다. $x$ 이하인 소수의 대부분은 $\ln p$가 $\ln x$와 비율로 거의 같은 큰 소수이므로, 합 $x$를 $\ln x$로 나누면 소수의 개수가 됩니다. 이 옮기기가 [[equivalent-forms-of-prime-number-theorem|세 비의 극한]]입니다.

[[chebyshev-conditional-prime-number-theorem|체비쇼프의 조건부 정리]]는 (3)의 수열이 수렴한다면 극한은 $1$이라는 정리였습니다. 수렴한다는 것은 거기서 가정이었고, 이 정리가 그것을 증명합니다. 이 정리의 증명은 조건부 정리를 거치지 않습니다. 극한이 $1$이라는 것도 $\psi(x)/x$가 $1$로 수렴한다는 데서 함께 나옵니다. 거꾸로 조건부 정리는 메르텐스의 제2 정리에서 나왔고 이 정리에 기대지 않습니다. 두 정리는 서로 다른 길로 같은 수 $1$에 닿습니다.

증명 전체에서 복소해석이 하는 일은 한 곳, $\psi$의 이상적분이 수렴한다는 데에 모여 있습니다. 그 뒤로는 단조성과 실수의 부등식뿐입니다.

## 증명

:::idea
$\psi(x)/x$가 $1$로 수렴하면, 세 비의 차가 $0$으로 가므로 $|\operatorname{Pr}(x)| \ln x/x$도 $1$로 수렴한다. (2)–(4)는 (1)을 다른 꼴로 읽은 것이다.
:::

:::hint
세 비의 극한의 (4)는 셋 가운데 하나가 실수 $L$로 수렴하면 나머지도 $L$로 수렴한다고 말합니다. 어느 비의 극한을 이미 알고 있습니까?
:::

:::hint
$|\operatorname{Pr}(x)|/x$를 (1)의 비와 $1/\ln x$의 곱으로 쓰세요.
:::

:::proof
**1의 증명.** [[chebyshev-psi-asymptotics|비 ψ(x)/x 와 ϑ(x)/x 의 극한]]의 (1)에 의해 $x$에서의 값이 $\psi(x)/x$인 함수 $[1, \infty) \to \mathbb{R}$는 $\infty$에서 $1$로 수렴한다($\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]]). 무한대에서의 극한의 (6)의 (iii)에 의해 이것을 $(1, \infty)$로 제한한 함수도 $\infty$에서 $1$로 수렴한다. 이 함수는 [[equivalent-forms-of-prime-number-theorem|세 비의 극한]]의 세 비 가운데 하나이므로, 그 항목의 (4)를 $L = 1$로 쓰면 $|\operatorname{Pr}(x)| \ln x/x$도 $\infty$에서 $1$로 수렴한다. $1 < x$이면 $\ln x \ne 0$이고
$$
\frac{|\operatorname{Pr}(x)|}{x/\ln x} = \frac{|\operatorname{Pr}(x)| \ln x}{x}
$$
이므로 둘째 문장이 성립한다.

**2의 증명.** (1)과 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (3)의 (i)에 의해 "$\alpha < |\operatorname{Pr}(x)| \ln x/x$"와 "$|\operatorname{Pr}(x)| \ln x/x < \beta$"가 각각 충분히 큰 $x$에서 성립하고, 무한대에서의 극한의 (2)의 (i)에 의해 둘이 함께 충분히 큰 $x$에서 성립한다. $1 < x$이므로 $x/\ln x$는 양수이고, 이것을 곱하면 된다.

**3의 증명.** 자연수 $j$에 대하여 $x_j = j + 1$로 두면 $x_j \in (1, \infty)$이고, 1부터 다시 번호 붙인 수열의 $j$번째 항은 (1)의 함수의 $x_j$에서의 값이다. 실수 $K$에 대하여 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < N$인 자연수 $N$이 있고, $N \le j$이면 $K < x_j$이다. 무한대에서의 극한의 (8)에 의해 이 수열은 $1$로 수렴한다.

**4의 증명.** [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln x$는 $\infty$에서 $\infty$로 발산한다. 양의 실수 $\varepsilon$에 대하여 충분히 큰 $x$에서 $\varepsilon^{-1} < \ln x$이고, 이때 $0 < 1/\ln x < \varepsilon$이다. 따라서 $1/\ln x$는 $(1, \infty)$ 위의 함수로서 $\infty$에서 $0$으로 수렴한다. $1 < x$이면
$$
\frac{|\operatorname{Pr}(x)|}{x} = \frac{|\operatorname{Pr}(x)| \ln x}{x} \cdot \frac{1}{\ln x}
$$
이므로, (1)과 무한대에서의 극한의 성질의 (2)의 (i)에 의해 이 함수는 $\infty$에서 $1 \cdot 0 = 0$으로 수렴한다.
:::

## 예시와 반례

:::example[비의 값]
비 $|\operatorname{Pr}(x)| \ln x/x$를 소수점 아래 넷째 자리까지 어림했습니다. 소수의 개수는 출처의 표의 값입니다.

| $x$ | 소수의 개수 | 비 |
|---|---|---|
| $10^3$ | $168$ | $1.1605$ |
| $10^6$ | $78498$ | $1.0845$ |
| $10^9$ | $50847534$ | $1.0537$ |
| $10^{12}$ | $37607912018$ | $1.0391$ |

비는 $1$에 다가가지만 느립니다. (1)은 얼마나 빨리 다가가는지를 말하지 않습니다. 표는 정리의 근거가 아니라 크기의 감각을 주는 것입니다.
:::

:::counterexample[(1)을 차의 극한으로 읽으면: 소수를 지날 때의 뜀]
$d(x) = |\operatorname{Pr}(x)| - \dfrac{x}{\ln x}$로 둡니다($1 < x$). $d$는 $\infty$에서 $0$으로 수렴하지 않고, 어떤 실수로도 수렴하지 않습니다. $p$를 소수라 합시다. $1 < x < p$이고 $p - 1 \le x$이면 $|\operatorname{Pr}(p)| = |\operatorname{Pr}(x)| + 1$이고([[prime-counting|x 이하인 소수의 집합과 개수]]의 (1), (3)), $x/\ln x$는 $p$에서 연속이므로 $x$를 $p$에 충분히 가깝게 잡으면 $d(p) - d(x)$가 $\frac{1}{2}$보다 큽니다. 소수는 어떤 실수보다도 큰 것이 있으므로([[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)) 이런 뜀은 얼마든지 먼 곳에서 일어나고, $d$가 실수 $L$로 수렴한다면 생길 수 없는 일입니다. 실제로 위의 표의 개수에서 $x/\ln x$를 빼면 $d(10^6)$은 약 $6116$, $d(10^{12})$는 약 $1.4 \times 10^9$입니다. 비가 $1$에 가깝다는 것은 차가 $x/\ln x$에 비해 작다는 뜻입니다.
:::

## 역사

출처(Garcia, pp. 3–5)는 다음과 같이 적습니다. 소수 정리는 1798년 무렵 르장드르(Legendre)가 처음 추측했고, 아마 몇 해 앞서 젊은 가우스(Gauss)도 추측했습니다. 1896년에 아다마르(Hadamard)와 드 라 발레 푸생(de la Vallée Poussin)이 1859년 리만(Riemann)의 논문을 바탕으로 복소해석의 방법으로 서로 독립으로 증명했습니다. 1948년에는 에르되시(Erdős)와 셀베르그(Selberg)가 복소해석을 쓰지 않는 증명을 서로 독립으로 찾았습니다. 출처의 증명은 뉴먼(Newman)과 자기어(Zagier)가 단순하게 한 길을 따르고, 이 강의도 그 길을 따릅니다.

## 확인 질문

:::check[(1)의 함수의 정의역에서 $x = 1$을 뺀 까닭은?]
$\ln 1 = 0$이어서 $x/\ln x$로 나눈 비가 $x = 1$에서 뜻이 없기 때문입니다. $|\operatorname{Pr}(x)| \ln x/x$ 자체는 $x = 1$에서 $0$으로 정할 수 있고, 그렇게 해도 극한은 바뀌지 않습니다. $1 < x < 2$에서는 소수가 없어서 비가 $0$입니다.
:::

:::check[(1)에서 충분히 큰 $x$에 대하여 $0.99\,x/\ln x < |\operatorname{Pr}(x)|$임을 안다. 얼마나 커야 하는가?]
이 정리는 말하지 않습니다. (2)는 그런 문턱이 있다는 것만 줍니다. 이 증명이 인용하는 진술들에서도 문턱의 값은 나오지 않습니다. 뉴먼의 타우버 정리의 (2)는 이상적분이 수렴한다는 것만 말하고 얼마나 빨리 수렴하는지는 말하지 않기 때문입니다.
:::

:::check[$x$가 커질 때 $|\operatorname{Pr}(x^2)|$을 $|\operatorname{Pr}(x)|$로 나눈 비와 $x$를 견주면?]
$|\operatorname{Pr}(x^2)|/|\operatorname{Pr}(x)|$를 $x$로 나눈 것은 $\frac{1}{2}$로 수렴합니다. (1)의 비를 $q(x)$로 쓰면 $|\operatorname{Pr}(x)| = q(x)\,x/\ln x$이고 $\ln(x^2) = 2\ln x$이므로, $2 \le x$일 때 이 값은 $q(x^2)/\bigl(2q(x)\bigr)$입니다. $q(x)$와 $q(x^2)$은 모두 $1$로 수렴합니다.
:::
