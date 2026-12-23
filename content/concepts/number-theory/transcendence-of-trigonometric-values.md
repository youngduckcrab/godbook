---
title: 삼각함수와 쌍곡함수의 값의 초월성
title_en: Transcendence of Values of Trigonometric and Hyperbolic Functions
aliases: [대수적 수에서의 코사인과 사인의 초월성, 탄젠트의 초월성, 아크코사인의 초월성, cos 1 의 초월성, transcendence of sine and cosine at algebraic numbers]
kind: corollary
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 0 이 아닌 실수 x 가 대수적 수이면 cos x, sin x 와 탄젠트, cosh x, sinh x 와 그 비가 모두 초월수이다. 거꾸로 1 이 아닌 대수적 수의 아크코사인은 초월수이다.
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, cosine-and-sine, complex-conjugate, addition-law-of-complex-exponential, hyperbolic-cosine-and-sine, inverse-cosine, rational-sine-and-tangent-values, lindemann-weierstrass-theorem, forms-of-lindemann-weierstrass, algebraic-number-examples, consequences-of-transcendence-of-e, consequences-of-transcendence-of-pi]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "Transcendence of the trigonometric and hyperbolic functions 소절, lemma transcendental_sinh (Hermite_Lindemann.thy:2391–2400), transcendental_cosh (:2402–2411), transcendental_sin (:2413–2416), transcendental_cos (:2418–2421), transcendental_tan (:2435–2480), transcendental_tanh (:2495–2498), transcendental_Arccos (:2523–2544)"
    checked: original
    note: "출처는 복소수에서의 쌍곡사인과 쌍곡코사인을 지수함수의 값 둘의 합으로 적어 먼저 증명하고, 사인과 코사인을 거기서 얻는다. 이 항목은 코사인과 사인을 실수 위에서만 정의하므로 실수에서만 진술하고, 네 함수를 모두 두 항의 합으로 적어 같은 방법으로 증명한다. 탄젠트는 출처가 사인의 제곱을 탄젠트의 제곱으로 나타내어 증명하는 것과 달리 두 항의 관계를 바로 쓴다. (2)의 비는 출처에서는 탄젠트의 초월성에서 나온다. 아크코사인은 출처가 로그의 초월성에서, 이 항목은 코사인의 초월성에서 얻는다. 출처도 아크코사인에서 1 을 빼며, 반례 'y = 1 을 넣으면 깨지는 (4)의 결론' 이 그 경우이다."
  - ref: panraksa-et-al-niven-theorem
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "출처는 유리수 r 에서 cos(rπ) 가 대수적 수라는 것과, r 이 무리수인 대수적 수이면 겔폰트–슈나이더 정리에 의해 cos(rπ) 가 초월수라는 것을 적는다. 반례 '각이 π 의 배수로 주어진 경우' 가 뒤의 것을 가리키고, 예시 '1 과 1° 의 코사인' 의 cos(π/180) 은 앞의 것의 한 경우이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "2장 Complex Number Fields, Theorem 9 (p.12)"
    checked: original
    note: "반례 '각이 π 의 배수로 주어진 경우' 에서 말하는 겔폰트–슈나이더 정리의 진술이 있는 자리이다(출처의 표기는 Gelfand-Schneider). 증명은 베이커의 책에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, $\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다. $\cos\theta \ne 0$일 때 $\dfrac{\sin\theta}{\cos\theta}$를 $\theta$의 탄젠트라 하는 것은 [[rational-sine-and-tangent-values|유리수 각의 사인과 탄젠트]]의 것이다.

1. (코사인, 사인, 탄젠트) $x$가 $0$이 아닌 실수이고 대수적 수이면, $\cos x$와 $\sin x$는 초월수이다. 특히 $\cos x \ne 0$이고, $\dfrac{\sin x}{\cos x}$도 초월수이다.
2. (쌍곡코사인, 쌍곡사인과 그 비) $x$가 $0$이 아닌 실수이고 대수적 수이면, $\cosh x$, $\sinh x$, $\dfrac{\sinh x}{\cosh x}$는 초월수이다.
3. (값이 대수적 수인 각) $\theta$가 $0$이 아닌 실수라 하자. $\cos\theta$, $\sin\theta$ 가운데 하나가 대수적 수이거나, $\cos\theta \ne 0$이고 $\dfrac{\sin\theta}{\cos\theta}$가 대수적 수이면, $\theta$는 초월수이다.
4. (아크코사인) $y$가 $-1 \le y < 1$인 실수이고 대수적 수이면 $\arccos y$는 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\cos$ and $\sin$ are the cosine and the sine, $\cosh$ and $\sinh$ the hyperbolic cosine and the hyperbolic sine, and $\arccos$ is the inverse cosine. When $\cos\theta \ne 0$, $\dfrac{\sin\theta}{\cos\theta}$ is called the tangent of $\theta$.

1. (Cosine, sine, tangent) If $x$ is a nonzero real number which is algebraic, then $\cos x$ and $\sin x$ are transcendental. In particular, $\cos x \ne 0$, and $\dfrac{\sin x}{\cos x}$ is transcendental as well.
2. (Hyperbolic cosine, hyperbolic sine and their ratio) If $x$ is a nonzero real number which is algebraic, then $\cosh x$, $\sinh x$ and $\dfrac{\sinh x}{\cosh x}$ are transcendental.
3. (Angles with algebraic values) Let $\theta$ be a nonzero real number. If one of $\cos\theta$, $\sin\theta$ is algebraic, or if $\cos\theta \ne 0$ and $\dfrac{\sin\theta}{\cos\theta}$ is algebraic, then $\theta$ is transcendental.
4. (Inverse cosine) If $y$ is a real number with $-1 \le y < 1$ which is algebraic, then $\arccos y$ is transcendental.
:::

## 직관

코사인과 사인은 겉보기에 지수함수와 다르지만, 복소수에서는 $\exp(ix)$와 $\exp(-ix)$ 두 수를 섞은 것입니다. $x$가 $0$이 아닌 대수적 수이면 지수 $ix$와 $-ix$는 서로 다르고 $0$이 아닌 대수적 수입니다. 계수 $\frac{1}{2}$이나 $\frac{1}{2i}$도 대수적 수입니다. 린데만–바이어슈트라스 정리가 말하는 바로 그 모양이고, 쌍곡함수에서는 지수 $ix$ 자리에 $x$가 들어갈 뿐입니다.

이 결과는 라디안으로 잰 각에 대한 것입니다. $1$라디안의 코사인은 초월수입니다. 반면 도($^\circ$)로 재어 유리수인 각은 $\pi$의 유리수배이므로 그 코사인은 대수적 수입니다([[algebraic-number-examples|대수적 수의 예]]의 (3)). $0$이 아닌 이런 각에 (3)을 쓰면 거꾸로 각 쪽이 초월수라는 것을 다시 확인하게 됩니다.

(2)는 $x$가 유리수일 때 [[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (3)에서 증명한 것을 대수적 수로 넓힌 것입니다.

## 증명

:::idea
네 함수는 모두 $\exp$의 값 두 개를 대수적 수를 계수로 하여 더한 것이다. 비는 대수적 수라고 가정하고, 분모를 넘겨 $\exp$의 두 값 사이의 관계로 바꾼다.
:::

:::hint
$t = \dfrac{\sin x}{\cos x}$로 두고 $\sin x = t\cos x$를 $\exp(ix)$와 $\exp(-ix)$로 적는다.
:::

:::hint
얻은 관계의 두 계수가 모두 $0$일 수는 없다. 둘을 더해 본다.
:::

:::proof
"다른 꼴의 (3)"은 [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]의 (3)이다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 (3)이다. $x$가 $0$이 아닌 실수이고 대수적 수라 하자. $i \in \mathbb{A}$이고 $\mathbb{A}$는 체이므로([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)) $ix$, $-ix$, $x$, $-x$는 $0$이 아닌 대수적 수이고, $ix \ne -ix$, $x \ne -x$이다.

**(1)의 증명.** $u = \exp(ix)$로 두면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\overline{u} = \exp(-ix)$이다. $\cos x = \operatorname{Re} u$, $\sin x = \operatorname{Im} u$이므로 [[complex-conjugate|켤레복소수]]의 (3)에 의해
$$
\begin{aligned}
\cos x &= \tfrac{1}{2}\exp(ix) + \tfrac{1}{2}\exp(-ix), \\
\sin x &= \tfrac{1}{2i}\exp(ix) - \tfrac{1}{2i}\exp(-ix)
\end{aligned}
$$
이다. 지수는 서로 다르고 $0$이 아닌 대수적 수이고 계수는 $0$이 아닌 대수적 수이므로, 다른 꼴의 (3)에 의해 $\cos x$와 $\sin x$는 초월수이다. $0$은 대수적 수이므로 $\cos x \ne 0$이다.

$t = \dfrac{\sin x}{\cos x}$가 대수적 수라고 가정하자. $\sin x = t\cos x$의 양변에 $2i$를 곱하고 위의 식을 넣으면 $\exp(ix) - \exp(-ix) = it\bigl(\exp(ix) + \exp(-ix)\bigr)$, 곧
$$
(1 - it)\exp(ix) + (-1 - it)\exp(-ix) = 0
$$
이다. 두 계수는 대수적 수이고 $ix \ne -ix$이므로 [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (2)를 $T = \{ix, -ix\}$에 쓰면 $1 - it = 0$이고 $-1 - it = 0$이다. 두 등식을 빼면 $2 = 0$이 되어 모순이다. 따라서 $t$는 초월수이다.

**(2)의 증명.** $\cosh$와 $\sinh$의 정의에서 $\iota$로 옮기면, [[complex-exponential-function|복소 지수함수]]의 (2)에 의해
$$
\begin{aligned}
\cosh x &= \tfrac{1}{2}\exp(x) + \tfrac{1}{2}\exp(-x), \\
\sinh x &= \tfrac{1}{2}\exp(x) - \tfrac{1}{2}\exp(-x)
\end{aligned}
$$
이다. 다른 꼴의 (3)에 의해 $\cosh x$와 $\sinh x$는 초월수이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)에 의해 $\cosh x \ne 0$이다. $y = \dfrac{\sinh x}{\cosh x}$가 대수적 수라고 가정하면 $\sinh x = y\cosh x$에서
$$
(1 - y)\exp(x) + (-1 - y)\exp(-x) = 0
$$
이고, 린데만–바이어슈트라스 정리의 (2)를 $T = \{x, -x\}$에 쓰면 $1 - y = 0$이고 $-1 - y = 0$이다. 두 등식을 빼면 $2 = 0$이 되어 모순이다.

**(3)의 증명.** $\theta$가 대수적 수이면 $\theta \ne 0$이므로 (1)에 의해 $\cos\theta$, $\sin\theta$, $\dfrac{\sin\theta}{\cos\theta}$가 모두 초월수이다. 이것의 대우가 (3)이다.

**(4)의 증명.** $\theta = \arccos y$로 두면 [[inverse-cosine|아크코사인]]의 (2)에 의해 $\cos\theta = y$이다. $\cos 0 = 1 \ne y$이므로 $\theta \ne 0$이다. (3)에 의해 $\theta$는 초월수이다.
:::

## 예시와 반례

:::example[1 과 1° 의 코사인]
$\cos 1$, $\sin 1$, $\frac{\sin 1}{\cos 1}$은 (1)에 의해 모두 초월수입니다. 한편 $1^\circ$는 $\frac{\pi}{180}$라디안이고 $\cos\frac{\pi}{180}$는 대수적 수입니다([[algebraic-number-examples|대수적 수의 예]]의 (3)). 여기서 $x = \frac{\pi}{180}$는 초월수이므로 (1)과 어긋나지 않습니다.
:::

:::example[변의 길이가 3, 4, 5 인 직각삼각형의 각]
길이가 $3$인 변과 $5$인 빗변 사이의 각은 $\arccos\frac{3}{5}$입니다. 이 각과 $\pi$의 비는 무리수입니다([[rational-sine-and-tangent-values|유리수 각의 사인과 탄젠트]]의 (4)). (4)는 다른 것을 말합니다. 각의 크기 $\arccos\frac{3}{5}$ 자신이 초월수라는 것입니다.
:::

:::counterexample[y = 1 을 넣으면 깨지는 (4)의 결론]
$\arccos 1 = 0$은 대수적 수입니다. $y = -1$에서는 $\arccos(-1) = \pi$로 초월수이고, 이것은 (4)에 들어 있습니다.
:::

:::counterexample[각이 π 의 배수로 주어진 경우]
$\cos(\sqrt{2}\,\pi)$에는 (1)을 쓸 수 없습니다. $\sqrt{2}\,\pi$가 초월수이기 때문입니다([[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (2)). 출처(출처 항목 `panraksa-et-al-niven-theorem`)는 이 수가 초월수라는 것을 겔폰트–슈나이더 정리에서 얻는다고 적습니다. 이 강의는 그 정리를 증명하지 않습니다.
:::

## 확인 질문

:::check[(2)의 비에 대한 증명에서 $\sinh x$와 $\cosh x$가 초월수라는 것을 썼는가?]
쓰지 않았습니다. 초월수의 비는 대수적 수일 수도 있으므로, 분자와 분모가 초월수라는 것만으로는 비에 대해 아무것도 알 수 없습니다. 그래서 $\exp(x)$와 $\exp(-x)$ 사이의 관계로 돌아갔습니다.
:::

:::check[$x$가 $0$이 아닌 실수이고 대수적 수일 때 $(\cos x)^2$과 $\cos x + \sin x$도 초월수인가?]
그렇습니다. 앞의 것은 초월수의 제곱이므로 초월수입니다. 뒤의 것은 $\exp(ix)$와 $\exp(-ix)$의 계수가 $\frac{1}{2} + \frac{1}{2i} = \frac{1 - i}{2}$와 $\frac{1}{2} - \frac{1}{2i} = \frac{1 + i}{2}$인 합이고, 두 계수가 $0$이 아니므로 다른 꼴의 (3)에 의해 초월수입니다.
:::
