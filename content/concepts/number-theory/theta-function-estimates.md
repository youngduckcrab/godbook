---
title: 세타 함수의 어림
title_en: Estimates for the Theta Function
aliases: [세타 함수의 감소, 세타 함수의 0 가까이에서의 크기, "decay of the theta function", "bounds for the theta function"]
kind: theorem
field: number-theory
msc: ["11F27", "26D15"]
level: undergrad
summary: "t ≥ 1 에서 0 < 𝖳(t) − 1 < 4exp(−πt) 이고, 0 < t ≤ 1 에서는 𝖳(t) 와 t^(−1/2) 의 차가 양수이며 4t^(−1/2) exp(−π/t) 보다 작다. 앞은 등비급수로, 뒤는 변환식으로 증명한다. 따라서 𝖳 는 무한대에서 1 로 수렴하고 √t 𝖳(t) 는 0 에서 1 로 수렴한다."
requires: [theta-function, exponential-function, definition-of-pi, real-power, square-root-exists, limit-at-infinity, limit-of-a-function, trigonometric-values-and-pi-estimates, laws-of-exponential-function, theta-transformation-formula]
proof: full
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, (2.11), p.7"
    checked: original
    note: "출처는 t ≥ 1 에서 θ(it) − 1/2 ≤ Σexp(−πnt) = exp(−πt)/(1 − exp(−πt)) = O(exp(−πt)) 를 적는다. θ(it) 는 𝖳(t)/2 이므로 (1)의 오른쪽 부등식에 대응하고, O(exp(−πt)) 자리에 (2)는 상수 4 를 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "norm_exp_mul_sq_le (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:55–69), norm_jacobiTheta_sub_one_le (OneVariable.lean:90–109), isBigO_at_im_infty_jacobiTheta_sub_one (OneVariable.lean:112–119)"
    checked: original
    note: "norm_jacobiTheta_sub_one_le 는 위 반평면의 τ 에서 |θ(τ) − 1| 이 2/(1 − exp(−π Im τ)) · exp(−π Im τ) 이하라는 것이다. τ = it 를 넣으면 (1)의 오른쪽 부등식에서 등호를 허락한 것이 된다. n² ≥ n 과 등비급수를 쓰는 것도 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function|세타 함수]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 양수의 실수 거듭제곱 $t^{-1/2}$은 [[real-power|양수의 실수 거듭제곱]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]], 한 점에서의 수렴은 [[limit-of-a-function|함수의 극한]]의 것이다. 다음이 성립한다.

1. (모든 $t$에서의 어림) $t$가 양의 실수이면
   $$
   \begin{aligned}
   2\exp(-\pi t) &< \mathsf{T}(t) - 1 \\
   &< \frac{2\exp(-\pi t)}{1 - \exp(-\pi t)}
   \end{aligned}
   $$
   이다.
2. (**$t$가 클 때**) $t \ge 1$이면
   $$
   0 < \mathsf{T}(t) - 1 < 4\exp(-\pi t)
   $$
   이다.
3. (**$t$가 $0$에 가까울 때**) $0 < t \le 1$이면
   $$
   \begin{aligned}
   0 &< \mathsf{T}(t) - t^{-1/2} \\
   &< 4t^{-1/2}\exp\Bigl(-\frac{\pi}{t}\Bigr)
   \end{aligned}
   $$
   이다.
4. (거듭제곱으로 누르기) $0 < t \le 1$이면
   $$
   t^{-1/2} < \mathsf{T}(t) < \frac{3}{2}\,t^{-1/2}
   $$
   이고, $t \ge 1$이면 $1 < \mathsf{T}(t) < \frac{3}{2}$이다.
5. (두 끝에서의 극한) $\mathsf{T}$는 $\infty$에서 $1$로 수렴한다. $t$에서의 값이 $\sqrt{t}\,\mathsf{T}(t)$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$는 $0$에서 $1$로 수렴한다.
:::

:::english
The theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ is that of the entry on the theta function, $\exp$ that of the entry on the exponential function, $\pi$ that of the entry on pi, the real power $t^{-1/2}$ of a positive number that of the entry on real powers, and square roots are those of the entry on the existence of square roots. Convergence at $\infty$ is that of the entry on limits at infinity, and convergence at a point that of the entry on limits of functions. The following hold.

1. (Bounds for every $t$) If $t$ is a positive real number, then
   $$
   \begin{aligned}
   2\exp(-\pi t) &< \mathsf{T}(t) - 1 \\
   &< \frac{2\exp(-\pi t)}{1 - \exp(-\pi t)} .
   \end{aligned}
   $$
2. (Large $t$) If $t \ge 1$, then
   $$
   0 < \mathsf{T}(t) - 1 < 4\exp(-\pi t) .
   $$
3. ($t$ near $0$) If $0 < t \le 1$, then
   $$
   \begin{aligned}
   0 &< \mathsf{T}(t) - t^{-1/2} \\
   &< 4t^{-1/2}\exp\Bigl(-\frac{\pi}{t}\Bigr) .
   \end{aligned}
   $$
4. (Bounds by powers) If $0 < t \le 1$, then
   $$
   t^{-1/2} < \mathsf{T}(t) < \frac{3}{2}\,t^{-1/2} ,
   $$
   and if $t \ge 1$, then $1 < \mathsf{T}(t) < \frac{3}{2}$.
5. (Limits at the two ends) $\mathsf{T}$ converges to $1$ at $\infty$. The function $\mathbb{R}_{>0} \to \mathbb{R}$ with value $\sqrt{t}\,\mathsf{T}(t)$ at $t$ converges to $1$ at $0$.
:::

## 직관

$t$가 크면 $\mathsf{T}(t)$에서 $1$ 말고 남는 것은 사실상 $2\exp(-\pi t)$ 하나입니다. (1)은 이 항이 아래쪽 어림이고, 위쪽도 거의 같은 크기라고 말합니다. $t \ge 1$이면 분모 $1 - \exp(-\pi t)$가 $\frac{1}{2}$보다 크므로 (2)의 $4$가 나옵니다. 상수 $4$는 외우기 쉽게 잡은 것이고 가장 작은 값이 아닙니다.

$t$가 $0$에 가까운 쪽은 급수만 보아서는 알기 어렵습니다. 여기서 변환식이 일합니다. $\frac{1}{t}$은 $1$ 이상이므로 (2)를 쓸 수 있고, 변환식의 인수가 $t^{-1/2}$을 만들어 냅니다. (3)의 오른쪽에 있는 $\exp(-\pi/t)$는 $t$가 $0$으로 갈 때 $t$의 어떤 거듭제곱보다도 빨리 작아지므로, $\mathsf{T}(t)$와 $t^{-1/2}$은 $0$ 가까이에서 거의 구별되지 않습니다.

두 어림이 만나는 자리가 $t = 1$입니다. $\mathsf{T}$가 들어간 이상적분을 다룰 때는 $1$에서 나누어, 오른쪽에서는 (2)를, 왼쪽에서는 (3)이나 (4)를 씁니다.

## 증명

:::idea
(1)과 (2)는 급수의 첫 항과 등비급수로 얻는다. (3)은 (2)를 $\frac{1}{t}$에 쓰고 변환식으로 옮긴 것이다. (4)와 (5)는 $4\exp(-\pi t)$의 크기를 재면 된다.
:::

:::hint
$0 < t \le 1$이면 변환식에 의해 $\mathsf{T}(t) - t^{-1/2} = t^{-1/2}(\mathsf{T}(1/t) - 1)$입니다.
:::

:::proof
먼저 $\exp(-\pi)$의 크기를 잰다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이고, [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e = \exp(1) > 2$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(\pi) > \exp(3) = e^3 > 8$이므로
$$
\exp(-\pi) < \frac{1}{8}
$$
이다. $t \ge 1$이면 $\exp(-\pi t) \le \exp(-\pi) < \frac{1}{8}$이다.

**(1).** [[theta-function|세타 함수]]의 (2)에 $m = 0$을 넣으면 오른쪽 부등식이고, $m = 1$을 넣으면 $\mathsf{T}(t) - 1 - 2\exp(-\pi t) > 0$이다.

**(2).** $t \ge 1$이면 $1 - \exp(-\pi t) > \frac{7}{8} > \frac{1}{2}$이므로 (1)의 오른쪽은 $4\exp(-\pi t)$보다 작다. $2\exp(-\pi t) > 0$이므로 왼쪽 부등식도 성립한다.

**(3).** $0 < t \le 1$이면 $\frac{1}{t} \ge 1$이므로 (2)에 의해
$$
0 < \mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1 < 4\exp\Bigl(-\frac{\pi}{t}\Bigr)
$$
이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)의 양변에 $t^{-1/2}$을 곱하면 $\mathsf{T}(t) = t^{-1/2}\,\mathsf{T}\bigl(\frac{1}{t}\bigr)$이고, 따라서
$$
\begin{aligned}
&\mathsf{T}(t) - t^{-1/2} \\
&\quad = t^{-1/2}\Bigl(\mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1\Bigr)
\end{aligned}
$$
이다. $t^{-1/2} > 0$이므로 앞의 부등식에 $t^{-1/2}$을 곱하면 된다.

**(4).** $t \ge 1$이면 (2)에 의해 $0 < \mathsf{T}(t) - 1 < 4 \cdot \frac{1}{8} = \frac{1}{2}$이다. $0 < t \le 1$이면 $\frac{1}{t} \ge 1$이므로 $1 < \mathsf{T}\bigl(\frac{1}{t}\bigr) < \frac{3}{2}$이고, 여기에 $t^{-1/2}$을 곱한다.

**(5).** $x > 0$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)와 (4)에 의해 $\exp(-x) = \frac{1}{\exp(x)} \le \frac{1}{1 + x} < \frac{1}{x}$이다. $\pi > 3$이므로 $t \ge 1$에서 (2)에 의해
$$
0 < \mathsf{T}(t) - 1 < \frac{4}{\pi t} < \frac{2}{t}
$$
이다. $\varepsilon$을 양의 실수라 하자. $K$를 $1$과 $\frac{2}{\varepsilon}$ 가운데 작지 않은 것이라 하면, $t > K$인 모든 $t$에서 $|\mathsf{T}(t) - 1| < \frac{2}{t} < \varepsilon$이다. 이것이 첫째 문장이다.

$0$은 $\mathbb{R}_{>0}$의 집적점이다. $0 < t \le 1$이면 [[theta-transformation-formula|세타 함수의 변환식]]의 (1)과 방금 얻은 부등식에 의해
$$
\begin{aligned}
&\bigl|\sqrt{t}\,\mathsf{T}(t) - 1\bigr| \\
&\quad = \Bigl|\mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1\Bigr| < 2t
\end{aligned}
$$
이다. $\delta$를 $1$과 $\frac{\varepsilon}{2}$ 가운데 크지 않은 것이라 하면, $0 < t < \delta$인 모든 $t$에서 왼쪽은 $\varepsilon$보다 작다.
:::

## 예시와 반례

:::example[t = 1/4 에서 (3)이 주는 범위]
$t = \frac{1}{4}$이면 $t^{-1/2} = 2$이고 $\exp(-4\pi)$는 약 $0.0000034873$입니다. (3)에 의해 $\mathsf{T}(1/4)$는 $2$보다 크고, 그 차는 $8\exp(-4\pi)$, 곧 약 $0.0000279$보다 작습니다. 실제 차는 약 $0.0000139$로 이 한계의 절반쯤입니다. (1)에 $\frac{1}{4}$을 그대로 넣으면 $1.91$과 $2.68$ 사이라는 것만 알 수 있습니다.
:::

:::counterexample[(2)를 t < 1 로 넓히기]
(2)의 조건 $t \ge 1$을 $t > 0$으로 바꿀 수는 없습니다. $t = \frac{1}{100}$이면 (3)에 의해 $\mathsf{T}(t) - 1 > 9$이지만 $4\exp(-\pi/100) < 4$입니다. $0$ 가까이에서는 $\mathsf{T}(t)$가 끝없이 커지는데 $4\exp(-\pi t)$는 $4$를 넘지 못합니다.
:::

## 확인 질문

:::check[같은 t = 1 에서 두 어림 견주기]
(2)와 (3)에 모두 $t = 1$을 넣을 수 있습니다. 두 결과가 서로 어긋나지 않는지 확인하십시오.

**답.** (2)는 $0 < \mathsf{T}(1) - 1 < 4\exp(-\pi)$이고, (3)은 $1^{-1/2} = 1$이므로 $0 < \mathsf{T}(1) - 1 < 4\exp(-\pi)$입니다. 같은 부등식입니다. $4\exp(-\pi)$는 약 $0.173$이고 $\mathsf{T}(1) - 1$은 약 $0.0864$입니다.
:::

:::check[0 가까이에서의 차]
$t$가 $0$으로 갈 때 $\mathsf{T}(t) - t^{-1/2}$은 어떤 수로 수렴합니까?

**답.** $0$으로 수렴합니다. $x > 0$에서 $\exp(-x) < \frac{1}{x}$이므로, $0 < t \le 1$일 때 (3)에 의해
$$
\begin{aligned}
0 &< \mathsf{T}(t) - t^{-1/2} \\
&< 4t^{-1/2} \cdot \frac{t}{\pi} = \frac{4\sqrt{t}}{\pi}
\end{aligned}
$$
입니다. $\mathsf{T}(t)$와 $t^{-1/2}$은 각각 끝없이 커지지만 차는 $0$으로 갑니다. (5)의 $\sqrt{t}\,\mathsf{T}(t)$에 대한 극한은 비가 $1$로 간다는 것이므로 이것보다 약한 말입니다.
:::
