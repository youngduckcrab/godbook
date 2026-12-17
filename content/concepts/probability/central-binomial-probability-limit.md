---
title: 가운데 이항확률의 극한
title_en: Limit of the Central Binomial Probability
aliases: [최빈값에서의 이항확률, 가운데 항의 극한, central term of the binomial distribution, limit of the central binomial probability]
kind: corollary
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 이항분포의 최빈값 m = ⌊(n + 1)p⌋ 에서 npq ≥ 2 이면 |ln(√(2πnpq) b_{n,p}(m))| ≤ 5/(3npq) + 3/(2(npq)²) 이고, 그래서 √(npq) b_{n,p}(m) 은 1/√(2π) 로 수렴한다. p = 1/2 이고 시행이 2n 번이면 √(πn) b_{2n,1/2}(n) 이 1 로 수렴하며, 이것은 월리스 적분으로 얻은 중심 이항계수의 극한과 같은 수열이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-function, floor-function, sequence, limit-of-sequence, binomial-distribution, standard-normal-density, mode-of-binomial-distribution, local-de-moivre-laplace-theorem, central-binomial-coefficient-and-wallis]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.3절 Conclusion 의 (35) (p.8, cerf.txt 줄 442–445); 2.5절 Avoiding Stirling's formula 의 첫머리 (p.10, cerf.txt 줄 608–611); 3절 de Moivre–Laplace theorem 의 첫머리 (p.13, cerf.txt 줄 803–811)"
    checked: original
    note: "출처 (35)(p.8)는 'It follows from Stirling’s formula that lim √(nπ) P(S_{2n} = n) = 1' 이라고 적는다. 이것이 이 항목의 (3)이다. 출처 2.5절(p.10)은 앞의 논증에서 스털링 공식은 이 극한 (35)를 보이는 데만 쓰이고, 이 극한은 월리스 적분으로 직접 보일 수 있다고 적는다. 이 항목의 (3)의 마지막 문장이 그 두 길이 같은 수열을 다룬다는 것이다. 출처 3절(p.13)은 Feller 를 따라 가운데 항의 번호 m 을 m = np + δ, −q < δ ≤ p 인 정수로 두고, 일반 p 에서 √(2πnpq) P(S_n = m) 을 부등식 (83), (89)의 인수로 남긴다. 이 항목의 (1), (2)가 그 m 에서의 어림과 극한이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Theorem 9.1 의 증명 (p.328–329, prob.txt 줄 16603–16626); 9.1절 연습문제 2 (p.338, 줄 17060–17066), 9 (p.339, 줄 17104–17112); 9.1절 Example 9.1 (p.329, 줄 16653–16667)과 Theorem 9.2 앞 문단 (p.330, 줄 16677); 3.2절 Combinations, Figure 3.5 앞 문단 (p.99, 줄 5085–5092)과 연습문제 14 (p.115, 줄 5823–5827)"
    checked: original
    note: "출처는 Theorem 9.1 의 x = 0 인 경우를 lim √(npq) b(n, p, ⟨np⟩) = 1/√(2π) = .3989… 로 적고, np 가 정수라고 두어 기호 ∼ 로 계산한다. 이 항목의 (2)는 ⟨np⟩ 대신 최빈값 ⌊(n + 1)p⌋ 에서, np 가 정수라는 가정 없이 같은 극한을 준다. 출처 9.1절 연습문제 2 (a)(p.338)는 공정한 동전 200번에서 P(S_200 = 100) 을 어림하라고 묻고, 이것은 (3)의 가운데 확률이다. 연습문제 9 (a)(p.339)는 성공 확률 .8 에서 lim P(A_n = .8) 을 묻는데, 확인 질문 '(2)에서 $\\sqrt{npq}$를 곱하지 않은 $b_{n,p}(m_n)$은 어디로 가는가?'와 같은 발상(가운데 확률이 0 으로 간다)이다. 같은 결론을 출처는 3.2절 Figure 3.5 앞 문단(p.99)에서 가장 큰 확률이 n 이 커지면 작아진다고, 9.1절(p.330)에서 'The individual binomial probabilities tend to 0 as n tends to infinity' 라고 적는다. 3.2절 연습문제 14(p.115)는 스털링 공식으로 b(2n, .5, n) ∼ 1/√(πn) 을 보이라고 하는데, 이것이 (3)의 극한이다. 반례 '$k_n = \\lfloor np + \\sqrt{npq} \\rfloor$로 바꾼 수열'의 극한 φ(1) 은 출처 Example 9.1(p.329)이 x = 1 인 자리의 확률을 φ(1)/5 로 어림하는 것과 같은 값을 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 예의 어림 상수와 G-S 주사위 예의 값을 다시 계산"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 이항계수 $C(n, k)$는 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]에서와 같다. 수열과 그 극한은 [[sequence|수열]]과 [[limit-of-sequence|수열의 극한]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, 자연수 $n$마다 $m_n = \lfloor (n + 1)p \rfloor$로 둔다. $m_n$은 [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (3)의 $m$이다.

1. (최빈값에서의 어림) $npq \ge 2$이면
   $$
   \begin{aligned}
   &\bigl|\ln\bigl(\sqrt{2\pi npq}\;b_{n,p}(m_n)\bigr)\bigr| \\
   &\quad \le \frac{5}{3npq} + \frac{3}{2(npq)^2}
   \end{aligned}
   $$
   이다.
2. (극한) $n$번째 항이 $\sqrt{npq}\,b_{n,p}(m_n)$인 수열은 $\varphi(0) = 1/\sqrt{2\pi}$로 수렴한다.
3. ($p = 1/2$이고 시행이 짝수 번) $n$번째 항이 $\sqrt{\pi n}\,b_{2n,1/2}(n)$인 수열은 $1$로 수렴한다. 자연수 $n$에서 $b_{2n,1/2}(n) = C(2n, n)/4^n$이므로, 이 수열은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (3)에서 $1$로 수렴하는 첫째 수열 $\sqrt{n\pi}\,C(2n, n)/4^n$과 같은 수열이다.
:::

:::english
The binomial distribution $b_{n,p}$, the standard normal density $\varphi(x)$ and the floor $\lfloor x \rfloor$ are as in their entries. The binomial coefficient $C(n, k)$ is as in the entry on the Wallis bound for central binomial coefficients. Sequences and their limits are as in their entries.

Let $p$ be a real number with $0 < p < 1$, $q = 1 - p$, and for each natural number $n$ put $m_n = \lfloor (n + 1)p \rfloor$. Then $m_n$ is the $m$ of (3) in the entry on the mode of the binomial distribution.

1. (Bound at the mode) If $npq \ge 2$, then
   $$
   \begin{aligned}
   &\bigl|\ln\bigl(\sqrt{2\pi npq}\;b_{n,p}(m_n)\bigr)\bigr| \\
   &\quad \le \frac{5}{3npq} + \frac{3}{2(npq)^2}.
   \end{aligned}
   $$
2. (Limit) The sequence whose $n$-th term is $\sqrt{npq}\,b_{n,p}(m_n)$ converges to $\varphi(0) = 1/\sqrt{2\pi}$.
3. ($p = 1/2$ with an even number of trials) The sequence whose $n$-th term is $\sqrt{\pi n}\,b_{2n,1/2}(n)$ converges to $1$. Since $b_{2n,1/2}(n) = C(2n, n)/4^n$ for natural $n$, this is the same sequence as the first sequence $\sqrt{n\pi}\,C(2n, n)/4^n$ of (3) in the entry on the Wallis bound for central binomial coefficients, which converges to $1$.
:::

## 직관

이항확률이 가장 큰 곳 $m_n$은 $np$와의 차가 $1$보다 작으므로, 표준화한 자리 $x_{m_n} = (m_n - np)/\sqrt{npq}$는 $n$이 커질수록 $0$에 다가갑니다. 그래서 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]에 따라 $\sqrt{npq}$배 한 가장 큰 확률은 $\varphi(0) = 1/\sqrt{2\pi}$에 다가갑니다. 가장 큰 확률 자체는 $1/\sqrt{2\pi npq}$쯤의 크기로 $0$에 다가가고, 이 크기 $1/\sqrt{2\pi npq}$는 같은 $n$에서 $p$가 $0$이나 $1$에 가까울수록 큽니다.

$p = 1/2$이고 $2n$번 던질 때 앞면이 정확히 $n$번 나올 확률은 $C(2n, n)/4^n$입니다. 1단원은 이 수를 월리스 적분으로 $1/\sqrt{\pi n}$ 근처에 끼웠고, 여기서는 같은 결론을 스털링 공식의 길로 다시 얻습니다.

## 증명

:::idea
최빈값은 $np$와의 차가 $1$보다 작으므로 표준화한 자리가 $1/\sqrt{npq}$보다 작다. 국소 극한 정리의 (1)과 (4)를 $x = 0$에서 쓴다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 절댓값의 계산은 [[absolute-value|절댓값]]과 [[triangle-inequality|삼각부등식]]의 (1)로 한다. 자연수 $n$마다 $s = \sqrt{npq}$, $x = (m_n - np)/s$로 둔다. [[square-root-exists]]의 (1), (2)에 의해 $0 < s$이고 $s^2 = npq$이다. [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (4)에 의해 $|m_n - np| < 1$이므로 $|x| < 1/s$이다.

**(1)의 증명.** $s^2 = npq \ge 2$라 하자. 그러면 $2/s \le s$이므로 $2|x| < 2/s \le s$이고, [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (1)에 의해 $0 < b_{n,p}(m_n)$이고
$$
\Bigl|\ln\frac{s\,b_{n,p}(m_n)}{\varphi(x)}\Bigr| \le \frac{\frac32|x|^3 + |x|}{s} + \frac{1}{6s^2}
$$
이다. $|x| < 1/s$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $|x|^3 \le 1/s^3$이고, 오른쪽은
$$
\frac{3}{2s^4} + \frac{1}{s^2} + \frac{1}{6s^2} = \frac{3}{2s^4} + \frac{7}{6s^2}
$$
이하이다. 한편 $\sqrt{2\pi}\,\varphi(x) = \exp(-x^2/2)$이므로 [[laws-of-logarithm|로그의 법칙]]의 (1)과 [[exponential-function]]의 (1)에 의해
$$
\begin{aligned}
&\ln\bigl(\sqrt{2\pi}\,s\,b_{n,p}(m_n)\bigr) \\
&\quad = \ln\frac{s\,b_{n,p}(m_n)}{\varphi(x)} - \frac{x^2}{2}
\end{aligned}
$$
이고, $x^2/2 < 1/(2s^2)$이다. 삼각부등식으로 더하면 왼쪽의 절댓값은 $\frac{3}{2s^4} + \frac{7}{6s^2} + \frac{1}{2s^2} = \frac{3}{2s^4} + \frac{5}{3s^2}$ 이하이다. [[square-root-exists]]의 (2)에 의해 $\sqrt{2\pi}\,s = \sqrt{2\pi npq}$이고 $s^2 = npq$이므로 (1)이다.

**(2)의 증명.** 모든 자연수 $n$에서 $|m_n - np - 0 \cdot \sqrt{npq}| = |m_n - np| < 1$이므로, 국소 극한 정리의 (4)를 $x = 0$과 정수열 $(m_n)$에 쓰면 수열은 $\varphi(0)$으로 수렴한다. [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $\varphi(0) = 1/\sqrt{2\pi}$이다.

**(3)의 증명.** $p = 1/2$로 두고 자연수 $j$마다 $a_j = \sqrt{j/4}\;b_{j,1/2}(m_j)$로 두자. (2)에 의해 $(a_j)$는 $1/\sqrt{2\pi}$로 수렴한다. 자연수 $n$에서 $j = 2n$이면 $(j + 1)/2 = n + \frac12$이고 [[floor-function|바닥 함수]]의 (1)에 의해 $m_{2n} = \lfloor n + \frac12 \rfloor = n$이며, $\sqrt{2\pi}\sqrt{2n/4} = \sqrt{\pi n}$이므로
$$
\sqrt{\pi n}\;b_{2n,1/2}(n) = \sqrt{2\pi}\,a_{2n}
$$
이다. $\varepsilon$을 양의 실수라 하면, $(a_j)$의 수렴에서 자연수 $M$이 있어 $j \ge M$인 모든 자연수 $j$에서 $|a_j - 1/\sqrt{2\pi}| < \varepsilon/\sqrt{2\pi}$이다. $n \ge M$이면 $2n \ge M$이므로
$$
\begin{aligned}
&\bigl|\sqrt{\pi n}\;b_{2n,1/2}(n) - 1\bigr| \\
&\quad = \sqrt{2\pi}\,\Bigl|a_{2n} - \frac{1}{\sqrt{2\pi}}\Bigr| < \varepsilon
\end{aligned}
$$
이다. 따라서 수열은 $1$로 수렴한다. 마지막 문장은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (4)의 $b_{2n,1/2}(n) = C(2n, n)/4^n$이다.
:::

## 예시와 반례

:::example[$n = 100$, $p = 0.3$에서 (1)]
$(n + 1)p = 30.3$이므로 $m_{100} = 30$이고 $npq = 21$입니다. (1)의 오른쪽은 $5/63 + 3/882 = 0.08276\ldots$이고, 실제로 $\sqrt{42\pi}\;b_{100,0.3}(30) = 0.99687\ldots$이어서 그 로그는 $-0.00313\ldots$입니다.
:::

:::example[$n = 10$, $p = 1/2$에서 (1)]
$(n + 1)p = 5.5$이므로 $m_{10} = 5$이고 $npq = 5/2$입니다. (1)의 오른쪽은 $2/3 + 6/25 = 0.9066\ldots$이고, 실제로 $\sqrt{5\pi}\;b_{10,1/2}(5) = \sqrt{5\pi} \cdot 252/1024 = 0.97535\ldots$이어서 그 로그는 $-0.02495\ldots$입니다.
:::

:::counterexample[$k_n = \lfloor np + \sqrt{npq} \rfloor$로 바꾼 수열]
최빈값 대신 $\sqrt{npq}$만큼 오른쪽의 $k_n = \lfloor np + \sqrt{npq} \rfloor$를 잡으면, $|k_n - np - 1 \cdot \sqrt{npq}| \le 1$이므로 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 (4)를 $x = 1$에 써서 $\sqrt{npq}\,b_{n,p}(k_n)$은 $\varphi(1) = \exp(-1/2)/\sqrt{2\pi} = 0.24197\ldots$로 수렴합니다. 이것은 $1/\sqrt{2\pi} = 0.39894\ldots$와 다릅니다. (2)의 극한은 최빈값과 $np$의 차가 $1$보다 작아서, 표준화한 자리가 $0$으로 가기 때문에 나옵니다.
:::

## 역사와 맥락

Cerf 는 $p = 1/2$에서 $\sqrt{n\pi}\,P(S_{2n} = n) \to 1$이 스털링 공식에서 따른다고 적은 뒤, 같은 극한을 월리스 적분만으로도 얻을 수 있다고 밝힙니다. 이 강의의 1단원이 월리스 적분의 길이고, 이 항목이 스털링 공식의 길입니다. 일반 $p$의 가운데 항은 Cerf 가 Feller 를 따라 $m = np + \delta$, $-q < \delta \le p$로 둔 번호이고, 이 항목의 $m_n$이 바로 그 번호입니다.

## 확인 질문

:::check[$p = 1/3$일 때 $m_n$이 $np$와 다른 $n$을 하나 들 수 있는가?]
$n = 2$이면 $(n + 1)p = 1$이므로 $m_2 = 1$이고 $np = 2/3$입니다. 이때 $(n + 1)p$가 정수이므로 [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (3)에 의해 $0$과 $1$이 둘 다 최빈값입니다. 실제로 $b_{2,1/3}(0) = 4/9 = b_{2,1/3}(1)$입니다.
:::

:::check[(2)에서 $\sqrt{npq}$를 곱하지 않은 $b_{n,p}(m_n)$은 어디로 가는가?]
$\sqrt{npq}\,b_{n,p}(m_n)$이 수렴하므로 유계이고, $1/\sqrt{npq}$는 $0$으로 갑니다. 따라서 $b_{n,p}(m_n) = \sqrt{npq}\,b_{n,p}(m_n) \cdot (1/\sqrt{npq})$는 $0$으로 갑니다.
:::
