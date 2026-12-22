---
title: 푸리에 변환은 무한대에서 0 으로 간다
title_en: The Fourier Transform Vanishes at Infinity
aliases: [푸리에 변환의 리만–르베그 보조정리, 실수 전체 위의 리만–르베그 보조정리, Riemann–Lebesgue lemma for the Fourier transform, Fourier transform vanishes at infinity]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "알맞게 감소하는 함수의 푸리에 변환은 |ξ| 가 커지면 0 으로 간다. 함수와 그것을 1/(2ξ) 만큼 옮긴 것의 차를 적분한 값으로 변환을 누르고 고른 연속을 쓴다. 연속미분가능하고 도함수도 알맞게 감소하면 1/|ξ| 보다 빨리 0 으로 간다."
requires: [modulus-of-complex-number, derivative-of-complex-valued-function, function-of-moderate-decrease, fourier-transform, improper-integral-of-complex-valued-function, riemann-lebesgue-lemma, fourier-transform-symmetries, periodicity-of-trigonometric-functions, fourier-transform-and-derivatives, fourier-transform-examples]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Lemma 14.5, Lemma 14.6, Corollary 14.7 (p.81), Example 14.8 의 3번 (p.82), Theorem 14.11 (pp.84–85)"
    checked: original
    note: "(1)은 출처 Lemma 14.5(Difference formula)에서 나오는 부등식의 d = 1 인 경우이고, (2)는 Corollary 14.7(Riemann–Lebesgue lemma)이다. 출처는 L¹ 함수를 옮기는 것이 L¹ 노름에 대해 연속이라는 Lemma 14.6 을 쓰고, 그 보조정리를 콤팩트 받침을 갖는 연속함수의 조밀성으로 증명한다. 이 항목은 알맞게 감소하는 함수의 고른 연속과 꼬리의 어림으로 직접 보인다. (3)은 Theorem 14.11 의 (b)와 같은 내용이다. 출처는 콤팩트 받침을 갖는 연속미분가능한 함수로 진술하고, 증명은 도함수의 변환에 (1)과 (2)에 해당하는 것을 쓰는 같은 길이다. 예시 '뾰족한 점이 있어도 0 으로 가는 변환'의 함수는 눈금을 바꾸면 Example 14.8 의 3번의 exp(−|x|) 이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
절댓값은 [[modulus-of-complex-number]]의 것이고, 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]], 이상적분은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자.

1. (옮긴 함수와의 차) $\xi$가 $0$이 아닌 실수이면
   $$
   \begin{aligned}
   &2\,|\mathsf{F}f(\xi)| \\
   &\quad \le \int_{-\infty}^{\infty} \bigl|f(x) - f\bigl(x - \tfrac{1}{2\xi}\bigr)\bigr|\,dx
   \end{aligned}
   $$
   이다.
2. (**무한대에서 $0$**) 모든 양의 실수 $\varepsilon$에 대하여 실수 $R > 0$이 있어 $|\xi| \ge R$인 모든 실수 $\xi$에서 $|\mathsf{F}f(\xi)| < \varepsilon$이다.
3. (도함수가 있을 때) $f$가 연속미분가능하고 $f'$도 알맞게 감소하면, $0$이 아닌 모든 실수 $\xi$에서
   $$
   |\mathsf{F}f(\xi)| \le \frac{1}{2\pi|\xi|}\int_{-\infty}^{\infty} |f'(x)|\,dx
   $$
   이고, 모든 양의 실수 $\varepsilon$에 대하여 실수 $R > 0$이 있어 $|\xi| \ge R$인 모든 실수 $\xi$에서 $|\xi|\,|\mathsf{F}f(\xi)| < \varepsilon$이다.
:::

:::english
Moduli are those of the entry on the modulus of a complex number, and continuous differentiability and derivatives those of the entry on differentiation of complex-valued functions of a real variable. Moderate decrease and its constant, the Fourier transform $\mathsf{F}f$ and improper integrals are those of the entries on functions of moderate decrease, on the Fourier transform and on the improper integral of a complex-valued function. Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease.

1. (Difference with a translate) If $\xi$ is a nonzero real number, then
   $$
   \begin{aligned}
   &2\,|\mathsf{F}f(\xi)| \\
   &\quad \le \int_{-\infty}^{\infty} \bigl|f(x) - f\bigl(x - \tfrac{1}{2\xi}\bigr)\bigr|\,dx.
   \end{aligned}
   $$
2. (**Vanishing at infinity**) For every positive real $\varepsilon$ there is a real number $R > 0$ such that $|\mathsf{F}f(\xi)| < \varepsilon$ for every real $\xi$ with $|\xi| \ge R$.
3. (When there is a derivative) If $f$ is continuously differentiable and $f'$ is also of moderate decrease, then for every nonzero real $\xi$
   $$
   |\mathsf{F}f(\xi)| \le \frac{1}{2\pi|\xi|}\int_{-\infty}^{\infty} |f'(x)|\,dx,
   $$
   and for every positive real $\varepsilon$ there is a real number $R > 0$ such that $|\xi|\,|\mathsf{F}f(\xi)| < \varepsilon$ for every real $\xi$ with $|\xi| \ge R$.
:::

## 직관

$|\xi|$가 크면 $\exp(-2\pi i x\xi)$는 아주 빨리 돕니다. $x$가 $\frac{1}{2\xi}$만큼 움직이면 반 바퀴를 돌아 부호가 바뀝니다. 그 짧은 사이에 $f$가 거의 변하지 않으면 이웃한 두 곳에서의 기여가 서로 지워지고, 남는 것은 $f(x)$와 $f\bigl(x - \frac{1}{2\xi}\bigr)$의 차이뿐입니다. (1)이 이것을 식으로 쓴 것입니다.

$f$가 고르게 연속이므로 $|\xi|$가 크면 이 차이는 모든 $x$에서 한꺼번에 작습니다. 다만 작은 수도 실수 전체에서 적분하면 작다고 말할 수 없으므로, 먼 곳은 $\frac{A}{1 + x^2}$의 꼬리로 따로 누릅니다. 가운데에서는 고른 연속을, 바깥에서는 알맞게 감소한다는 것을 씁니다.

푸리에 급수에서도 연속함수의 [[riemann-lebesgue-lemma|푸리에 계수가 0 으로 간다는 정리]]가 있었습니다. 얼마나 빨리 $0$으로 가는지는 (2)만으로는 알 수 없습니다. (3)은 알맞게 감소하는 도함수가 있으면 적어도 $\frac{1}{|\xi|}$ 정도의 빠르기가 있다는 것을 말해 줍니다.

## 증명

:::idea
(1)은 $\frac{1}{2\xi}$만큼 옮긴 함수의 변환이 $-\mathsf{F}f(\xi)$라는 것이다. (2)는 (1)의 적분을 $[-S, S]$와 그 밖으로 나눈다. (3)은 도함수의 변환을 적분으로 누르고, 도함수에 (2)를 쓴다.
:::

:::hint
(2)에서는 꼬리를 먼저 누르는 $S$를 정하고, 그다음에 $S$에 맞추어 $\delta$를 정합니다.
:::

:::proof
**(1).** $a = \frac{1}{2\xi}$로 두고 $f_a(x) = f(x - a)$라 하자. [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1)에 의해 $\mathsf{F}(f_a)(\xi) = \exp(-2\pi i a\xi)\,\mathsf{F}f(\xi) = \exp(-i\pi)\,\mathsf{F}f(\xi)$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$이므로 $\exp(-i\pi) = -1$이다. 따라서 $2\,\mathsf{F}f(\xi) = \mathsf{F}f(\xi) - \mathsf{F}(f_a)(\xi)$이고, [[fourier-transform|푸리에 변환]]의 (3)의 부등식이 결론을 준다.

**(2).** $f$가 상수 $A$로 알맞게 감소한다고 하고 $\varepsilon > 0$을 잡는다. $|\xi| \ge \frac{1}{2}$이고 $a = \frac{1}{2\xi}$이면 $|a| \le 1$이므로, [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (3)의 (ii)에 의해 $f_a$는 상수 $2(1 + a^2)A \le 4A$로 알맞게 감소한다. 따라서 $h = f - f_a$는 상수 $5A$로 알맞게 감소한다(그 항목의 (2)의 (i)). $S = 1 + \frac{10A}{\varepsilon}$으로 두면 그 항목의 (1)의 (ii)에 의해
$$
\int_{-\infty}^{\infty} |h| - \int_{-S}^{S} |h| \le \frac{10A}{S} < \varepsilon
$$
이다. $f$는 고르게 연속이므로(그 항목의 (4)) $\delta > 0$이 있어 $|x - y| < \delta$이면 $|f(x) - f(y)| < \frac{\varepsilon}{2S}$이다. $R$을 $\frac{1}{2}$과 $\frac{1}{\delta}$ 가운데 큰 것으로 두자. $|\xi| \ge R$이면 $|a| = \frac{1}{2|\xi|} \le \frac{\delta}{2} < \delta$이므로 모든 $x$에서 $|h(x)| \le \frac{\varepsilon}{2S}$이고 $\int_{-S}^{S} |h| \le \varepsilon$이다. (1)에 의해
$$
2\,|\mathsf{F}f(\xi)| \le \int_{-\infty}^{\infty} |h| < 2\varepsilon
$$
이다.

**(3).** [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)에 의해 $2\pi|\xi|\,|\mathsf{F}f(\xi)| = |\mathsf{F}(f')(\xi)|$이고, [[fourier-transform|푸리에 변환]]의 (1)에 의해 오른쪽은 $\int_{-\infty}^{\infty} |f'|$ 이하이다. $2\pi|\xi|$로 나누면 첫 주장이다. $\varepsilon > 0$에 대하여 $f'$과 $2\pi\varepsilon$에 (2)를 쓰면 $R > 0$이 있어 $|\xi| \ge R$일 때 $2\pi|\xi|\,|\mathsf{F}f(\xi)| < 2\pi\varepsilon$이다.
:::

## 예시와 반례

:::example[(1)의 부등식을 가우스 함수에서 보기]
$f(x) = \exp(-\pi x^2)$이고 $a = \frac{1}{2\xi} > 0$이라 합시다. $f(x) - f(x - a)$는 $x < \frac{a}{2}$에서 양수, $x > \frac{a}{2}$에서 음수입니다. 두 부분의 적분은 크기가 같고, 치환하면 오른쪽 적분 전체는 $2\int_{-a/2}^{a/2}\exp(-\pi x^2)\,dx \le 2a = \frac{1}{\xi}$입니다. (1)은 $|\mathsf{F}f(\xi)| \le \frac{1}{2\xi}$을 주는데, 실제 값 $\exp(-\pi\xi^2)$은 이보다 훨씬 빨리 작아집니다. (1)은 간단한 대신 매끄러운 함수에서는 헐거운 어림입니다.
:::

:::example[뾰족한 점이 있어도 0 으로 가는 변환]
$f(x) = \exp(-2\pi|x|)$은 $0$에서 미분가능하지 않으므로 (3)을 쓸 수 없지만 (2)는 쓸 수 있습니다. [[fourier-transform-examples|푸리에 변환의 예]]의 (1)에 의해 변환은 $\frac{1}{\pi(1 + \xi^2)}$이고 정말 $0$으로 갑니다. 이 경우에는 $|\xi|\,|\mathsf{F}f(\xi)|$도 $0$으로 가므로, (3)의 가정은 결론에 필요한 조건이 아닙니다.
:::

:::counterexample[|ξ| 를 곱하면 0 으로 가지 않는 변환]
[[fourier-transform-examples|푸리에 변환의 예]]의 (4)의 함수 $f$는 알맞게 감소하고 $\mathsf{F}f(4^m) \ge 2^{-m}$입니다. $\xi = 4^m$에서 $|\xi|\,|\mathsf{F}f(\xi)| \ge 2^m$이므로 (3)의 결론이 성립하지 않습니다. 따라서 $f$는 연속미분가능하지 않거나 $f'$이 알맞게 감소하지 않습니다. (2)는 모든 알맞게 감소하는 함수에서 성립하지만 빠르기까지 약속하지는 않습니다.
:::

## 확인 질문

:::check[값이 1 인 상수함수는 알맞게 감소하는 함수의 푸리에 변환일 수 있는가?]
그럴 수 없습니다. (2)에 의해 알맞게 감소하는 함수의 변환은 $|\xi|$가 크면 $1$보다 작아야 하기 때문입니다. 값이 $\exp(2\pi i a\xi)$인 함수도 절댓값이 늘 $1$이므로 같은 까닭으로 변환이 될 수 없습니다.
:::

:::check[(2)의 R 은 상수 A 만으로 정해지는가?]
그렇지 않습니다. 증명에서 $S$는 $A$와 $\varepsilon$만으로 정해지지만 $\delta$는 $f$의 고른 연속에서 나옵니다. 실제로 $f_n(x) = \exp(2\pi i n x)\exp(-\pi x^2)$은 모든 자연수 $n$에서 같은 상수로 알맞게 감소하지만 변환은 $\xi = n$에서 값이 $1$입니다. 모든 $f_n$에 함께 통하는 $R$은 $\varepsilon \le 1$이면 없습니다.
:::
