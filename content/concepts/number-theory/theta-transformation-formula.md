---
title: 세타 함수의 변환식
title_en: The Transformation Formula of the Theta Function
aliases: [세타 함수의 함수 방정식, 야코비의 변환식, "functional equation of the theta function", "Jacobi's transformation identity"]
kind: theorem
field: number-theory
msc: ["11F27", "42A38"]
level: undergrad
summary: "모든 양의 실수 t 에서 𝖳(1/t) = √t 𝖳(t) 이다. 가우스 함수에 푸아송 합 공식을 쓰고 x = 0 을 넣은 등식을 세타 함수로 읽은 것이다. t 가 0 에 가까울 때의 값을 1/t 에서의 값으로 바꾸어 준다."
requires: [theta-function, square-root-exists, real-power, exponential-function, definition-of-pi, sum-of-a-series, poisson-summation-examples]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.7 (Periodizing the Gauss kernel), pp.139–140"
    checked: original
    note: "출처는 (1)을 ϑ(s) = s^(−1/2) ϑ(1/s) 로 적고 'functional equation' 이라 부른다. 증명은 가우스 핵의 주기화에 푸아송 합 공식을 쓴 (23.4)에서 x = 0 으로 두고 s 를 πs 로 바꾸는 것이다. 이 항목의 증명과 같은 길이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, (2.9), p.6; 3.1절 Hecke (1936), (3.1), p.15"
    checked: original
    note: "출처는 θ(it) = (1/√t) θ(i/t) 를 'Jacobi's transformation identity' 라 부르고 가우스 함수에 푸아송 합 공식을 쓰면 된다고 한다. 출처의 θ(it) 는 𝖳(t)/2 이고, 양변에 2 를 곱하면 (1)이다. p.15 의 (3.1)은 위 반평면의 τ 에서 θ(−1/τ) = (τ/i)^(1/2) θ(τ) 로 적은 같은 변환식이다."
  - ref: perez-marco-riemann-hypothesis
    loc: "2.4절 Second proof of the functional equation, pp.12–13"
    checked: original
    note: "출처는 가우스 함수에 푸아송 합 공식을 써서 θ(x) = x^(−1/2) θ(1/x) 를 얻고, ψ = (θ − 1)/2 로 ψ(x) = x^(−1/2) ψ(1/x) + (1/2)x^(−1/2) − 1/2 을 적는다. 뒤의 것이 (3)이다. 출처는 p.12 에서 θ 와 ψ 의 항을 exp(−n²πx²) 으로 정하는데, 위의 두 등식은 항이 exp(−n²πx) 일 때의 것이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.2절 Jacobi's theta function (p.49)"
    checked: original
    note: "출처는 위 반평면의 τ 에서 θ(−1/τ) = √(−iτ) θ(τ) 를 적는다. τ = it 를 넣으면 (1)이다."
  - ref: mathlib4-fourier-gamma
    loc: "Real.tsum_exp_neg_mul_int_sq (Mathlib/Analysis/SpecialFunctions/Gaussian/PoissonSummation.lean:119–124), jacobiTheta_S_smul (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:43–53)"
    checked: original
    note: "Real.tsum_exp_neg_mul_int_sq 가 (1)의 실수 꼴이고, jacobiTheta_S_smul 은 복소변수 τ 의 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function|세타 함수]], 제곱근은 [[square-root-exists|제곱근의 존재]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 급수의 합은 [[sum-of-a-series|급수의 합의 기호]]의 것이다. $t$를 양의 실수라 하자. 다음이 성립한다.

1. (**변환식**)
   $$
   \mathsf{T}\Bigl(\frac{1}{t}\Bigr) = \sqrt{t}\,\mathsf{T}(t)
   $$
   이다.
2. (바꾸어 쓴 꼴)
   $$
   \begin{aligned}
   \mathsf{T}(t) &= t^{-1/2} \\
   &\quad + 2t^{-1/2}\sum_{n=1}^{\infty} \exp\Bigl(-\frac{\pi n^2}{t}\Bigr)
   \end{aligned}
   $$
   이다.
3. ($1$을 뺀 꼴)
   $$
   \begin{aligned}
   \mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1 &= \sqrt{t}\,\bigl(\mathsf{T}(t) - 1\bigr) \\
   &\quad + \sqrt{t} - 1
   \end{aligned}
   $$
   이다.
:::

:::english
The theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ is that of the entry on the theta function, square roots are those of the entry on the existence of square roots, real powers of positive numbers those of the entry on real powers, $\exp$ that of the entry on the exponential function, $\pi$ that of the entry on pi, and sums of series those of the entry on the notation for the sum of a series. Let $t$ be a positive real number. The following hold.

1. (Transformation formula)
   $$
   \mathsf{T}\Bigl(\frac{1}{t}\Bigr) = \sqrt{t}\,\mathsf{T}(t) .
   $$
2. (Rewritten form)
   $$
   \begin{aligned}
   \mathsf{T}(t) &= t^{-1/2} \\
   &\quad + 2t^{-1/2}\sum_{n=1}^{\infty} \exp\Bigl(-\frac{\pi n^2}{t}\Bigr) .
   \end{aligned}
   $$
3. (The form with $1$ subtracted)
   $$
   \begin{aligned}
   \mathsf{T}\Bigl(\frac{1}{t}\Bigr) - 1 &= \sqrt{t}\,\bigl(\mathsf{T}(t) - 1\bigr) \\
   &\quad + \sqrt{t} - 1 .
   \end{aligned}
   $$
:::

## 직관

종 모양의 함수 $\exp(-\pi t x^2)$의 푸리에 변환은 다시 종 모양입니다. 원래 종이 좁으면 변환은 넓고, 원래 종이 넓으면 변환은 좁습니다. 푸아송 합 공식은 정수에서 잰 종의 높이의 합과 정수에서 잰 변환의 높이의 합이 같다고 말합니다. 그래서 폭이 $t$로 정해지는 종의 합과 폭이 $1/t$로 정해지는 종의 합이 인수 $\sqrt{t}$를 사이에 두고 이어집니다.

$t$가 $0$에 가까우면 $\mathsf{T}(t)$의 급수는 많은 항을 더해야 하지만, (2)의 오른쪽 급수는 첫 항부터 아주 작습니다. $t^{-1/2}$은 적분으로 어림한 값이기도 합니다. $\int_{-\infty}^{\infty} \exp(-\pi t x^2)\,dx = t^{-1/2}$이고, 종이 넓으면 정수에서 더한 합이 이 넓이에 가깝습니다. (2)는 그 차이가 얼마인지까지 알려 줍니다.

(3)은 $n = 0$인 항을 뺀 함수로 쓴 것입니다. 여기에는 $\sqrt{t} - 1$이 덧붙습니다. 이 덧붙은 항이 없으면 좋겠지만, $n = 0$인 항은 변환식의 양쪽에서 $\sqrt{t}$와 $1$로 크기가 다르므로 없앨 수 없습니다.

## 증명

:::idea
[[poisson-summation-examples|푸아송 합 공식의 예]]의 (1)에서 $x = 0$으로 둔 등식의 두 극한이 각각 $\mathsf{T}(t)$와 $\mathsf{T}(1/t)$이다. 나머지는 식을 옮겨 적은 것이다.
:::

:::hint
$\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi n^2/t)$를 $\mathsf{T}$의 값으로 쓰면 무엇입니까?
:::

:::proof
**(1).** [[poisson-summation-examples|푸아송 합 공식의 예]]의 (1)의 $x = 0$인 경우에 의해
$$
\begin{aligned}
&\sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi t n^2) \\
&\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \exp\Bigl(-\frac{\pi n^2}{t}\Bigr)
\end{aligned}
$$
이다. [[theta-function|세타 함수]]의 (1)을 $t$와 $\frac{1}{t}$에 쓰면 왼쪽의 극한은 $\mathsf{T}(t)$이고 오른쪽의 극한은 $\mathsf{T}\bigl(\frac{1}{t}\bigr)$이다.

**(2).** [[real-power|양수의 실수 거듭제곱]]의 (3)과 (4)의 (ii)에 의해 $\sqrt{t} = t^{1/2}$이고 $t^{-1/2}$은 그 역수이다. (1)의 양변에 $t^{-1/2}$을 곱하면 $\mathsf{T}(t) = t^{-1/2}\,\mathsf{T}\bigl(\frac{1}{t}\bigr)$이고, $\mathsf{T}\bigl(\frac{1}{t}\bigr)$을 정의대로 쓴다.

**(3).** (1)의 오른쪽을 $\sqrt{t}\,(\mathsf{T}(t) - 1) + \sqrt{t}$로 쓰고 양변에서 $1$을 뺀다.
:::

## 예시와 반례

:::example[t = 100 에서 t = 1/100 의 값 얻기]
(1)에 $t = 100$을 넣으면 $\mathsf{T}(1/100) = 10\,\mathsf{T}(100)$입니다. [[theta-function|세타 함수]]의 (2)에 $m = 0$을 넣으면 $\mathsf{T}(100) - 1$은 $\frac{2\exp(-100\pi)}{1 - \exp(-100\pi)}$보다 작고, 이 수는 $10^{-135}$보다 작습니다. 따라서 $\mathsf{T}(1/100)$은 소수점 아래 백 자리가 넘게 $10$과 같습니다. 정의대로 더하면 항이 천천히 줄어 $n = 10$인 항도 $\exp(-\pi)$, 곧 약 $0.043$이나 됩니다.
:::

:::counterexample[1 을 뺀 함수에 같은 꼴의 변환식 쓰기]
$n = 0$인 항을 뺀 $g(t) = \mathsf{T}(t) - 1$이 $g(1/t) = \sqrt{t}\,g(t)$를 만족한다고 생각하기 쉽습니다. $t = 4$에서 보면 $\sqrt{4}\,g(4)$는 약 $0.0000139$이지만 $g(1/4)$는 약 $1.0000139$입니다. (3)이 말하는 대로 $\sqrt{4} - 1 = 1$만큼 다릅니다. $\sqrt{t} - 1$이 $0$인 것은 $t = 1$일 때뿐이므로, 다른 모든 $t$에서 이 등식은 깨집니다.
:::

## 확인 질문

:::check[변환식을 두 번 쓰기]
(1)에서 $t$를 $1/t$로 바꾼 등식을 적고, 두 등식을 이어 쓰면 무엇이 나오는지 말하십시오. $t = 1$에서 (1)은 무엇을 알려 줍니까?

**답.** $\mathsf{T}(t) = \sqrt{1/t}\;\mathsf{T}(1/t)$입니다. 여기에 (1)을 넣으면 $\sqrt{1/t}\,\sqrt{t}\,\mathsf{T}(t) = \mathsf{T}(t)$이므로 처음으로 돌아옵니다. $t = 1$에서는 (1)이 $\mathsf{T}(1) = \mathsf{T}(1)$이 되어 $\mathsf{T}(1)$의 값에 대해 아무것도 알려 주지 않습니다.
:::

:::check[t = 9 와 t = 1/9 의 값]
$\mathsf{T}(9)$는 $1$과 거의 같습니다. $\mathsf{T}(1/9)$는 어떤 정수와 거의 같습니까?

**답.** $\sqrt{9} = 3$이므로 $\mathsf{T}(1/9) = 3\,\mathsf{T}(9)$이고 $3$과 거의 같습니다. 차이는 $3(\mathsf{T}(9) - 1)$이고 약 $6\exp(-9\pi)$, 곧 약 $3.2 \times 10^{-12}$입니다.
:::
