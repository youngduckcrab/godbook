---
title: 스털링 상수
title_en: The Stirling Constant
aliases: [스털링 수열의 극한, √(2π), Stirling's constant, limit of n! eⁿ / n^(n+1/2)]
kind: theorem
field: real-analysis
msc: ["41A60", "26D15"]
level: undergrad
summary: 스털링 수열 sₙ = n! exp(n)/(nⁿ √n) 의 극한 A 는 √(2π) 이다. 4ⁿ(n!)²/(√n (2n)!) 와 √(nπ) C(2n, n)/4ⁿ 을 스털링 수열의 항 sₙ, s₂ₙ 으로 쓰고, 월리스 적분에서 얻은 두 극한 √π 와 1 에 넣어 얻는다. 그래서 A exp(1/(12n+1)) < sₙ < A exp(1/(12n)) 와 그 따름들에서 A 를 √(2π) 로 바꿔 쓸 수 있다.
requires: [natural-numbers-are-infinite, factorial, factorial-from-zero, binomial-coefficient, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, subsequence, definition-of-pi, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, archimedean-property, convergent-sequence-is-bounded, stirling-sequence, central-binomial-coefficient-and-wallis]
proof: full
sources:
  - ref: smolik-elementary-stirling
    loc: "Lemma 4 와 그 증명, Theorem 5 와 그 증명, p.2 (2310.04872.txt 줄 107–146)"
    checked: original
    note: "출처 Theorem 5 는 'A := lim a_n = lim n!/(√n nⁿ e^{−n}) = √(2π)' 이다(p.2). 출처의 a_n 은 이 항목의 sₙ 과 같은 수열이다. 출처의 증명은 Lemma 4 의 극한 lim 4ⁿ n!²/(√n (2n)!) = √π 에 n! 과 (2n)! 을 a_n, a_{2n} 으로 쓴 식을 넣어 √π = lim A²/(A√2) = A/√2 를 얻는다. 이 항목의 (1)의 첫째 등식과 (2)의 증명이 같은 길이다. 출처는 극한 기호 안의 a_n, a_{2n} 자리에 A 를 바로 넣어 적는다(p.2). 이 항목은 a_{2n} 이 부분수열이라는 것과 A > 0 을 밝혀 몫의 극한을 쓴다. 출처의 Lemma 4 는 월리스 곱 (2/1)(2/3)(4/3)(4/5)⋯ = π/2 를 증명 없이 '유명한' 것으로 들고 이중계승으로 고쳐 써서 얻는다. 이 항목은 같은 극한을 중심 이항계수의 월리스 어림 항목의 (3)에서 가져온다."
  - ref: bshouty-stirling-bounds
    loc: "5. APPENDIX, p.7 (1802.07046.txt 줄 337–394)"
    checked: original
    note: "출처의 부록은 '월리스 공식과 lim n!eⁿ/n^{n+1/2} = √(2π) 의 증명의 스케치'라 적고(p.7), 월리스 부등식 √(πn) < 2^{2n}(n!)²/(2n)! < √(π(n + 1/2)) 와 Lemma 1 을 a_n = 0, a_n = 1/n 에 써서 얻은 두 부등식을 k = 2n 에 넣어 n!eⁿ/n^{n+1/2} 을 √(1 + 1/(2n))√(2π) 와 e^{1/(2n) − 1/n}√(2π) 사이에 끼우고 '조임 정리(sandwich theorem)'로 극한을 얻는다. n!eⁿ/n^{n+1/2} 은 이 항목의 sₙ 이다. 이 항목은 단조수렴정리로 극한 A 가 있다는 것을 앞 항목에서 받아 두었으므로 끼우기 대신 몫의 극한으로 값을 정한다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.5 Avoiding Stirling's formula, p.11 (cerf.txt 줄 641–645)"
    checked: original
    note: "출처는 월리스 적분이 보통 스털링 공식을 증명하는 데 쓰인다고 적고, 그 두 단계를 '먼저 어떤 양수 상수 C 로 n! ∼ C(n/e)ⁿ√n 을 보이고, 그다음 이 어림을 W_{2n} 의 식에 넣고 (52)의 어림으로 C = √(2π) 를 얻는다'고 적는다(p.11). 첫 단계가 스털링 수열 항목의 (5)이고 둘째 단계가 이 항목이다. 이 항목은 W_{2n} 의 식 대신 그 식에서 나온 중심 이항계수의 극한을 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스털링 상수 증명 통독, 계산 예의 수치와 분수 재계산"
updated: 2026-12-17
---

:::statement
스털링 수열 $(s_n)$과 그 극한 $A = \lim_{n \to \infty} s_n$은 [[stirling-sequence|스털링 수열]]의 것이다. 계승 $n!$은 [[factorial|계승]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 거듭제곱 $4^n$은 [[power-of-a-real-number]]의 것이고, 제곱근은 [[square-root-exists]]의 것이며, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

다음이 성립한다.

1. (스털링 수열로 쓰기) 모든 자연수 $n$에서
   $$
   \frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!} = \frac{s_n^2}{\sqrt{2}\,s_{2n}}
   $$
   이고
   $$
   \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} = \frac{\sqrt{2\pi}\,s_{2n}}{s_n^2}
   $$
   이다.
2. (상수의 값) $A = \sqrt{2\pi}$이다. 곧 $\lim_{n \to \infty} s_n = \sqrt{2\pi}$이고, $\ln A = \ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$이다.
3. (바꿔 쓰기) [[stirling-sequence|스털링 수열]]의 (5), (6), (7)은 $A$ 자리에 $\sqrt{2\pi}$를 넣어 성립한다. 특히 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\sqrt{2\pi}\exp\Bigl(\frac{1}{12n + 1}\Bigr) < s_n \\
   &\quad < \sqrt{2\pi}\exp\Bigl(\frac{1}{12n}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The Stirling sequence $(s_n)$ and its limit $A = \lim_{n \to \infty} s_n$ are those of the entry on the Stirling sequence. The factorial $n!$ is that of the entry on the factorial, and the binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients. The power $4^n$ is that of the entry on powers of a real number, square roots are those of the entry on the existence of square roots, and $\pi$ is that of the entry on the definition of $\pi$.

The following hold.

1. (In terms of the Stirling sequence) For every natural number $n$,
   $$
   \frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!} = \frac{s_n^2}{\sqrt{2}\,s_{2n}}
   $$
   and
   $$
   \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} = \frac{\sqrt{2\pi}\,s_{2n}}{s_n^2}.
   $$
2. (The value of the constant) $A = \sqrt{2\pi}$; that is, $\lim_{n \to \infty} s_n = \sqrt{2\pi}$, and $\ln A = \ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$.
3. (Substitution) Statements (5), (6) and (7) of the entry on the Stirling sequence hold with $\sqrt{2\pi}$ in place of $A$. In particular, for every natural number $n$,
   $$
   \begin{aligned}
   &\sqrt{2\pi}\exp\Bigl(\frac{1}{12n + 1}\Bigr) < s_n \\
   &\quad < \sqrt{2\pi}\exp\Bigl(\frac{1}{12n}\Bigr).
   \end{aligned}
   $$
:::

## 직관

[[stirling-sequence|스털링 수열]] 항목은 $s_n = n!\exp(n)/(n^n\sqrt{n})$이 어떤 양수 $A$로 수렴한다는 것까지 보였지만, $A$가 어떤 수인지는 몰랐습니다. 그 값을 알려면 $A$가 들어 있으면서 극한을 따로 아는 식이 하나 있으면 됩니다.

그런 식이 중심 이항계수입니다. $C(2n, n) = (2n)!/(n!)^2$에서 분자의 $(2n)!$은 $s_{2n}$으로, 분모의 $(n!)^2$은 $s_n^2$으로 쓸 수 있는데, 이때 $n^n$과 $\exp(n)$의 거듭제곱은 모두 지워지고 $4^n$과 $\sqrt{n}$, $\sqrt{2}$만 남습니다. 그래서 $\sqrt{n\pi}\,C(2n, n)/4^n$은 정확히 $\sqrt{2\pi}\,s_{2n}/s_n^2$입니다. 왼쪽은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]에 의해 $1$로 가고, 오른쪽은 $s_{2n}$과 $s_n$이 모두 $A$로 가므로 $\sqrt{2\pi}\,A/A^2 = \sqrt{2\pi}/A$로 갑니다. 두 극한이 같아야 하므로 $A = \sqrt{2\pi}$입니다. 원주율 $\pi$는 월리스 적분 $W_{2n}$에서 들어온 것이고, 이 항목은 그것을 계승의 크기로 옮겨 주는 다리입니다.

이 논법에서 $A$가 양수라는 것이 쓰입니다. $A$가 $0$이었다면 $\sqrt{2\pi}\,s_{2n}/s_n^2$의 분모가 $0$으로 가서 몫의 극한을 쓸 수 없고, 값을 정할 수 없었을 것입니다.

## 증명

:::proof
아래에서 $n$은 자연수이다. 자연수는 양의 정수이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) $2n$도 자연수이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다.

**(1)의 증명.** [[stirling-sequence|스털링 수열]]의 (1)을 $n$과 $2n$에 쓰면
$$
\begin{aligned}
n! &= s_n\sqrt{n}\,n^n\exp(-n), \\
(2n)! &= s_{2n}\sqrt{2n}\,(2n)^{2n}\exp(-2n)
\end{aligned}
$$
이다. [[power-of-a-real-number]]의 (2)의 (ii), (iii)에 의해 $(2n)^{2n} = 2^{2n}n^{2n} = (2^2)^n (n^n)^2 = 4^n (n^n)^2$이고, [[square-root-exists]]의 (2)에 의해 $\sqrt{2n} = \sqrt{2}\sqrt{n}$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)을 $x = -n$에 쓰면 $\exp(-2n) = \exp(-n)^2$이다. 따라서
$$
\begin{aligned}
(n!)^2 &= s_n^2\, n\, (n^n)^2 \exp(-n)^2, \\
(2n)! &= s_{2n}\sqrt{2}\sqrt{n}\, 4^n (n^n)^2 \exp(-n)^2
\end{aligned}
$$
이다. 공통인 양수 인수 $(n^n)^2\exp(-n)^2$을 지우면([[power-of-a-real-number]]의 (6)의 (i)과 [[exponential-function]]의 (1)에 의해 양수이다)
$$
\begin{aligned}
\frac{4^n\,(n!)^2}{\sqrt{n}\,(2n)!}
&= \frac{4^n\, s_n^2\, n}{\sqrt{n}\, s_{2n}\sqrt{2}\sqrt{n}\, 4^n} \\
&= \frac{s_n^2}{\sqrt{2}\, s_{2n}}
\end{aligned}
$$
이다. 여기서 $\sqrt{n}\sqrt{n} = n$을 썼다. 이것이 첫째 등식이다.

둘째 등식을 위해, [[binomial-coefficient|이항계수]]의 (6)을 $2n$과 $n$에 쓰면 $n!\,n!\,C(2n, n) = (2n)!$이다. $n = 1$이면 (6)의 조건 $2n \ge 2$, $1 \le n \le 2n - 1$이 성립하고, $n \ge 2$이어도 그렇다. 그러므로 $C(2n, n)/4^n = (2n)!/\bigl(4^n (n!)^2\bigr)$이고, 첫째 등식의 역수에 $\sqrt{n}^{-1}$을 곱한 것이다. 곧
$$
\frac{C(2n, n)}{4^n} = \frac{\sqrt{2}\, s_{2n}}{s_n^2\sqrt{n}}
$$
이다. 양변에 $\sqrt{n\pi} = \sqrt{n}\sqrt{\pi}$를 곱하고 $\sqrt{2}\sqrt{\pi} = \sqrt{2\pi}$를 쓰면([[square-root-exists]]의 (2)) 둘째 등식이다.

**(2)의 증명.** [[stirling-sequence|스털링 수열]]의 (5)에 의해 $(s_n)$은 $A$로 수렴하고 $0 < A$이다. $i$에서의 값이 $2i$인 함수 $\mathbb{N} \to \mathbb{N}$은 $i < j$이면 $2i < 2j$이므로 [[subsequence|부분수열]]의 뜻으로 첨자열이고, 그것으로 얻은 부분수열의 $n$번째 항은 $s_{2n}$이다. 같은 항목의 (3)에 의해 $n$번째 항이 $s_{2n}$인 수열도 $A$로 수렴한다.

[[limit-of-sum-and-product]]의 (6)에 의해 $n$번째 항이 $s_n^2$인 수열은 $A^2$으로 수렴한다. 모든 $n$에서 $0 < s_n$, $0 < s_{2n}$이고([[stirling-sequence|스털링 수열]]의 (1)) $0 < A$이므로 $A^2 \ne 0$이고 $\sqrt{2}A \ne 0$이다. 같은 항목의 (4)와 (5)에 의해
$$
\lim_{n \to \infty} \frac{\sqrt{2\pi}\,s_{2n}}{s_n^2} = \frac{\sqrt{2\pi}\,A}{A^2} = \frac{\sqrt{2\pi}}{A}
$$
이다. 한편 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (3)에 의해 $n$번째 항이 $\sqrt{n\pi}\,C(2n, n)/4^n$인 수열은 $1$로 수렴한다. (1)의 둘째 등식에 의해 두 수열은 같은 수열이므로, [[limit-is-unique]]에 의해 $\sqrt{2\pi}/A = 1$, 곧 $A = \sqrt{2\pi}$이다.

(같은 값을 (1)의 첫째 등식으로도 얻는다. [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (3)에 의해 왼쪽 수열은 $\sqrt{\pi}$로 수렴하고, 오른쪽 수열은 같은 이유로 $A^2/(\sqrt{2}A) = A/\sqrt{2}$로 수렴하므로 $A = \sqrt{2}\sqrt{\pi} = \sqrt{2\pi}$이다.)

끝으로 [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln A = \ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$이다. 여기서 $0 < 2\pi$는 [[definition-of-pi|원주율]]의 (4)의 $2 < \pi$에서 온다.

**(3)의 증명.** [[stirling-sequence|스털링 수열]]의 (5), (6), (7)은 그 항목의 (5)에서 정한 수 $A$에 대한 진술이고, (2)에 의해 그 수는 $\sqrt{2\pi}$이다. 그러므로 $A$를 $\sqrt{2\pi}$로 바꿔 써도 같은 진술이다. 특히 그 항목의 (5)의 부등식이 (3)의 부등식이다.
:::

## 예시와 반례

:::example[$n = 1$에서 (1)의 두 쪽]
$n = 1$이면 $s_1 = e$이고 $s_2 = 2!\exp(2)/(2^2\sqrt{2}) = e^2/(2\sqrt{2})$입니다. (1)의 둘째 등식의 오른쪽은
$$
\frac{\sqrt{2\pi}\,s_2}{s_1^2} = \frac{\sqrt{2\pi}\,e^2}{2\sqrt{2}\,e^2} = \frac{\sqrt{\pi}}{2}
$$
이고, 왼쪽은 $\sqrt{\pi}\cdot C(2, 1)/4 = \sqrt{\pi}/2$입니다. 두 쪽이 같습니다. 수치로는 $0.8862\ldots$입니다. 이 값은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)이 주는 범위 $1/\sqrt{3/2} = 0.8164\ldots$와 $1$ 사이에 있습니다.
:::

:::example[스털링 수열의 극한과 앞 항목의 어림]
[[stirling-sequence|스털링 수열]] 항목의 예시는 $n = 4$의 줄에서 $2.5065 < A < 2.5076$을 얻었습니다. (2)의 값 $\sqrt{2\pi} = 2.50662\ldots$은 이 범위 안에 있습니다. 같은 항목의 확인 질문이 $n = 1$에서 얻은 $\exp(11/12) < A < \exp(12/13)$, 곧 $2.5009\ldots < A < 2.5170\ldots$에도 들어 있습니다.
:::

:::counterexample[극한이 $0$인 수열 $x_n = 1/n$에서 (2)의 논법]
(2)의 증명은 $0 < A$를 써서 몫 $s_{2n}/s_n^2$의 극한을 $A/A^2$으로 계산했습니다. 극한이 $0$이면 이 계산이 통하지 않습니다. 예를 들어 $n$번째 항이 $x_n = 1/n$인 수열은 $0$으로 수렴하고 $x_{2n}$도 $0$으로 수렴하지만, $x_{2n}/x_n^2 = n^2/(2n) = n/2$입니다. [[archimedean-property|아르키메데스 성질]]에 의해 이 수열은 유계가 아니므로 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 수렴하지 않습니다. 그래서 (2)에는 [[stirling-sequence|스털링 수열]]의 (5)가 준 $0 < A$가 꼭 있어야 합니다.
:::

## 확인 질문

:::check[(3)에 $n = 1$을 넣으면 $e$와 $\sqrt{2\pi}$ 사이에 어떤 부등식을 얻는가?]
$s_1 = e$이므로 $\sqrt{2\pi}\exp(1/13) < e < \sqrt{2\pi}\exp(1/12)$입니다. 곧 $\exp(12/13) > \sqrt{2\pi} > \exp(11/12)$이고, 수치로는 $2.5170\ldots > 2.5066\ldots > 2.5009\ldots$입니다.
:::

:::check[(1)의 첫째 등식의 왼쪽은 $n = 1$에서 얼마인가?]
$4 \cdot 1 / (\sqrt{1}\cdot 2) = 2$입니다. 오른쪽은 $s_1^2/(\sqrt{2}s_2) = e^2 \cdot 2\sqrt{2}/(\sqrt{2}e^2) = 2$로 같습니다. 이 수열은 $\sqrt{\pi} = 1.7724\ldots$로 수렴합니다.
:::
