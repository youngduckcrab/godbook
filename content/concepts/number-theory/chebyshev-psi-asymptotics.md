---
title: 비 ψ(x)/x 와 ϑ(x)/x 의 극한
title_en: The Limits of the Ratios ψ(x)/x and ϑ(x)/x
aliases: [체비쇼프 함수의 점근, ψ(x) 는 x 와 점근적으로 같다, asymptotics of the Chebyshev functions]
kind: theorem
field: number-theory
msc: ["11N05"]
level: undergrad
summary: "x 가 ∞ 로 갈 때 ψ(x)/x 와 ϑ(x)/x 가 모두 1 로 수렴함을 증명한다. ψ 는 체비쇼프 함수의 이상적분이 수렴한다는 것과 단조함수의 보조정리에서 나오고, ϑ 는 ψ 와의 차가 (√x − 1) ln x 이하라는 것에서 나온다. 따라서 α < 1 < β 이면 충분히 큰 x 에서 αx < ϑ(x) ≤ ψ(x) < βx 이다."
requires: [chebyshev-psi, chebyshev-theta, unbounded-interval-notation, limit-at-infinity, monotone-tauberian-lemma, convergence-of-chebyshev-psi-integral, real-power, limits-of-exponential-logarithm-and-powers, limit-laws-at-infinity, harmonic-sum-and-euler-constant]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "12절 Asymptotic Behavior of ϑ(x), Theorem 12.1 과 그 증명 (pp. 22–23)"
    checked: original
    note: "출처의 Theorem 12.1 은 ϑ(x) ∼ x 이고, 이 항목의 (2)와 같은 말이다. 출처는 ϑ 의 이상적분이 수렴한다는 Lemma 11.1 에서 ϑ 의 단조성으로 바로 얻는다. 그 논법은 '단조함수의 이상적분과 비의 극한' 에 따로 있고, 이 항목은 그것을 ψ 에 써서 (1)을 얻은 뒤 두 함수의 차를 어림해 (2)를 얻는다."
  - ref: hol-light-prime-number-theorem
    loc: "MERTENS_LIMIT, pnt.ml:3428–3457"
    checked: original
    note: "출처는 n 이하인 소수 p 에 걸친 (log p)/p 의 합에서 log n 을 뺀 수열이 수렴한다는 것을 소수 정리보다 먼저 증명한다. 확인 질문 '$\\sum \\Lambda(n)/n$에서 $\\ln x$를 뺀 것의 극한은?' 은 폰 망골트 함수로 쓴 같은 종류의 극한이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
체비쇼프 함수 $\psi$와 $\vartheta$는 [[chebyshev-psi|체비쇼프 함수 ψ]]와 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다. $[1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], $\infty$에서의 수렴, "충분히 큰 $x$에서 성립한다"와 기호 $\lim_{x \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. $x$에서의 값이 $\psi(x)/x$, $\vartheta(x)/x$인 두 함수 $[1, \infty) \to \mathbb{R}$를 생각한다. 다음이 성립한다.

1. (**$\psi$의 점근**)
   $$
   \lim_{x \to \infty} \frac{\psi(x)}{x} = 1
   $$
   이다.
2. (**$\vartheta$의 점근**)
   $$
   \lim_{x \to \infty} \frac{\vartheta(x)}{x} = 1
   $$
   이다.
3. (부등식으로) $\alpha$, $\beta$가 $\alpha < 1 < \beta$인 실수이면, 충분히 큰 $x$에서
   $$
   \alpha x < \vartheta(x) \le \psi(x) < \beta x
   $$
   이다.
:::

:::english
The Chebyshev functions $\psi$ and $\vartheta$ are those of their own entries. $[1, \infty)$ is as in the entry on notation for unbounded intervals; convergence at $\infty$, the phrase "for all sufficiently large $x$" and the symbol $\lim_{x \to \infty}$ are as in the entry on limits at infinity. Consider the two functions $[1, \infty) \to \mathbb{R}$ whose values at $x$ are $\psi(x)/x$ and $\vartheta(x)/x$. The following hold.

1. (**Asymptotics of $\psi$**)
   $$
   \lim_{x \to \infty} \frac{\psi(x)}{x} = 1.
   $$
2. (**Asymptotics of $\vartheta$**)
   $$
   \lim_{x \to \infty} \frac{\vartheta(x)}{x} = 1.
   $$
3. (As inequalities) If $\alpha$ and $\beta$ are real numbers with $\alpha < 1 < \beta$, then for all sufficiently large $x$
   $$
   \alpha x < \vartheta(x) \le \psi(x) < \beta x.
   $$
:::

## 직관

체비쇼프의 어림은 $\psi(x)$가 $x$의 상수배 이하라는 것까지 말합니다. 이 정리는 그 상수가 결국 $1$이라고 말합니다. $x$ 이하인 소수의 거듭제곱마다 $\ln p$를 더하면 합이 $x$와 거의 같다는 것입니다. 소수 $p$ 근처에서 소수가 평균 $\ln p$ 간격으로 나온다면 소수 하나에 $\ln p$를 매긴 합은 구간의 길이만큼이 될 것이므로, 이것은 소수의 밀도에 관한 말입니다.

증명은 두 성질을 합칩니다. $\psi(\exp(t))\exp(-t) - 1$의 이상적분이 수렴한다는 것은 복소해석이 준 사실이고, $\psi$가 단조증가라는 것은 정의에서 보이는 사실입니다. 앞의 것만으로는 비가 드문드문 튀는 일을 막지 못하고, 뒤의 것만으로는 비가 $1$ 근처에 있다고 말하지 못합니다. $\psi$에서 $\vartheta$로 가는 것은 쉽습니다. 둘의 차는 지수가 $2$ 이상인 소수의 거듭제곱에서만 나오고, $x$로 나누면 $0$으로 갑니다.

## 증명

:::idea
(1)은 단조함수의 보조정리에 $g = \psi$를 넣는다. (2)는 $0 \le \psi(x)/x - \vartheta(x)/x \le (\ln x)/\sqrt{x}$에 조임을 쓴다.
:::

:::hint
$[1, \infty)$로 제한한 $\psi$를 $g$로 두면 단조함수의 보조정리의 $f$는 무엇입니까?
:::

:::hint
$x \ge 1$이면 $(\sqrt{x} - 1)\ln x \le \sqrt{x}\ln x$이고 $\sqrt{x}\cdot\sqrt{x} = x$입니다.
:::

:::proof
**1의 증명.** $\psi$를 $[1, \infty)$로 제한한 실함수를 $g$라 하자. [[chebyshev-psi|체비쇼프 함수 ψ]]의 (2)에 의해 $g$는 단조증가이다. $0 \le t$이면 $1 \le \exp(t)$이고, [[monotone-tauberian-lemma|단조함수의 이상적분과 비의 극한]]의 함수 $f(t) = g(\exp(t))\exp(-t) - 1$은 [[convergence-of-chebyshev-psi-integral|체비쇼프 함수의 이상적분]]의 $f$와 같은 함수이다. 뒤 항목의 (1)에 의해 $\int_0^\infty f$가 수렴하므로 앞 항목의 (3)에 의해 $g(x)/x = \psi(x)/x$는 $\infty$에서 $1$로 수렴한다.

**2의 증명.** $x \ge 1$이라 하자. $0 \le \ln x$이고, 체비쇼프 함수 ψ의 (4)에 의해
$$
\begin{aligned}
0 &\le \frac{\psi(x)}{x} - \frac{\vartheta(x)}{x} \\
&\le \frac{(\sqrt{x} - 1)\ln x}{x} \le \frac{\ln x}{\sqrt{x}}
\end{aligned}
$$
이다. [[real-power|양수의 실수 거듭제곱]]의 (3)에 의해 $\sqrt{x} = x^{1/2}$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/\sqrt{x}$는 $\infty$에서 $0$으로 수렴한다. 정의역을 $[1, \infty)$로 줄여도 그렇다([[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)). [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (3)의 (iii)에 의해 $\psi(x)/x - \vartheta(x)/x$는 $\infty$에서 $0$으로 수렴한다. (1)의 비에서 이 차를 빼면 같은 항목의 (2)의 (i)에 의해 $\vartheta(x)/x$는 $\infty$에서 $1 - 0 = 1$로 수렴한다.

**3의 증명.** (1), (2)와 무한대에서의 극한의 성질의 (3)의 (i)에 의해 $\alpha < \vartheta(x)/x$와 $\psi(x)/x < \beta$가 각각 충분히 큰 $x$에서 성립하고, 무한대에서의 극한의 (2)의 (i)에 의해 둘이 함께 충분히 큰 $x$에서 성립한다. $x$는 $1$ 이상이므로 $x$를 곱하고, 체비쇼프 함수 ψ의 (4)의 $\vartheta(x) \le \psi(x)$를 가운데에 넣는다.
:::

## 예시와 반례

:::example[x 와 2x 사이]
$\psi(2x)/x = 2 \cdot \psi(2x)/(2x)$이므로 (1)에 의해
$$
\frac{\psi(2x) - \psi(x)}{x}
$$
는 $\infty$에서 $2 - 1 = 1$로 수렴합니다. $x$보다 크고 $2x$ 이하인 소수의 거듭제곱에 매긴 $\Lambda(n)$의 합이 그 구간의 길이 $x$와 거의 같다는 뜻입니다. $x = 100$에서는 비 $\bigl(\psi(200) - \psi(100)\bigr)/100$이 약 $1.1210$입니다.
:::

:::counterexample[(1)을 차의 극한으로 읽으면: ψ(x) − x]
$\psi(x) - x$는 $\infty$에서 $0$으로 수렴하지 않고, 어떤 실수로도 수렴하지 않습니다. 자연수 $n$에서 $\psi$는 $n$과 $n + \frac{1}{2}$에서 같은 값을 가지므로([[chebyshev-psi|체비쇼프 함수 ψ]]의 (1))
$$
\begin{aligned}
&\bigl(\psi(n) - n\bigr) \\
&\quad - \Bigl(\psi\bigl(n + \tfrac{1}{2}\bigr) - \bigl(n + \tfrac{1}{2}\bigr)\Bigr) = \tfrac{1}{2}
\end{aligned}
$$
입니다. 실수 $L$로 수렴한다면 충분히 큰 $n$에서 두 값이 모두 $L$에서 $\frac{1}{8}$보다 가까워야 하는데, 그러면 두 값의 차는 $\frac{1}{4}$보다 작습니다. (1)은 $\psi(x) - x$가 $x$에 비해 작아진다는 말이지 작다는 말이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $\alpha = 1$로 둘 수 있는가?]
이 정리에서는 나오지 않습니다. (1), (2)는 비가 $1$로 수렴한다는 것만 말하고 어느 쪽에서 다가가는지는 말하지 않습니다. 실제로 $\vartheta(100)/100 \approx 0.8373$, $\psi(100)/100 \approx 0.9405$처럼 $1$보다 작은 값도 있고, $\psi(10^4)/10^4 \approx 1.0013$처럼 $1$보다 큰 값도 있습니다.
:::

:::check[$\sum \Lambda(n)/n$에서 $\ln x$를 뺀 것의 극한은?]
오일러–마스케로니 상수 $\gamma_E$([[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]])에 음의 부호를 붙인 $-\gamma_E$입니다. $x > 1$일 때 [[convergence-of-chebyshev-psi-integral|체비쇼프 함수의 이상적분]]의 (2)를 $T = \ln x$로 쓰면
$$
\begin{aligned}
&\sum_{n=1}^{\lfloor x \rfloor} \frac{\Lambda(n)}{n} - \ln x \\
&\quad = \int_0^{\ln x} f + \frac{\psi(x)}{x}
\end{aligned}
$$
입니다. $x$가 $\infty$로 갈 때 첫째 항은 같은 항목의 (1)에 의해 $-1 - \gamma_E$로, 둘째 항은 (1)에 의해 $1$로 수렴합니다.
:::
