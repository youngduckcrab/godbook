---
title: 세타 함수의 네제곱의 변환
title_en: Transformation of the Fourth Power of the Theta Function
aliases: [𝚯⁴ 의 변환식, 세타 함수의 여덟제곱의 변환, "theta function to the fourth power", "functional equation of the theta function on the upper half-plane"]
kind: theorem
field: number-theory
msc: ["11F27", "30B40"]
level: undergrad
summary: "상반평면의 세타 함수의 네제곱은 z 를 −1/z 로 바꾸면 −z² 배가 되고, 여덟제곱은 z⁴ 배가 된다. 허수축에서 성립하는 실수의 변환식을 네제곱해 제곱근을 없앤 뒤 일치 정리로 상반평면 전체에 넓힌다."
requires: [theta-function-on-upper-half-plane, theta-transformation-formula, theta-function, upper-half-plane, identity-theorem, complex-derivative-rules, complex-field, power-of-a-complex-number, power-of-a-real-number, square-root-exists]
proof: full
sources:
  - ref: eastwood-moore-four-squares
    loc: "7절 The normal distribution, (14), p.14; 8절 Theorem 4 와 그 증명, p.14"
    checked: original
    note: "(1)과 증명의 근거이다. 출처의 θ(τ) 는 이 사이트의 𝚯(2τ) 이고, 진술은 θ(−1/(4τ))⁴ = −4τ²θ(τ)⁴ 이다. z = 2τ 로 두면 (1)이다. 출처도 허수축에서 푸아송 합 공식으로 얻은 등식을 네제곱한 뒤 'analytic continuation' 으로 상반평면 전체에 넓힌다. 이 항목은 그 단계를 일치 정리로 적는다. 그 허수축의 등식이 7절의 (14)이다."
  - ref: cohen-introduction-modular-forms
    loc: "1.1절 Fourier Series, Corollary 1.3, p.2–3; 6.3절, p.45; 6.5절 Modular Forms with Characters, p.48–49"
    checked: original
    note: "출처는 네제곱하기 전의 식 θ(−1/(4τ)) = (2τ/i)^(1/2) θ(τ) 를 적고, 제곱근은 'principal determination' 을 쓰며 그것이 불편하면 모두 제곱하면 된다고 한다. 이어서 θ⁴ 과 θ^(4m) 이 무게 2 와 2m 의 형식이라고 적는다. (2)의 지수 4m 은 이것에 대응한다. Corollary 1.3 은 허수축의 등식이다. 6.5절은 θ² 의 변환식을 군 Γ₀(4) 에서 따로 적으며, 부호 (−1)^((d−1)/2) 가 붙는다."
  - ref: mathlib4-fourier-gamma
    loc: "jacobiTheta_S_smul (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:43–53)"
    checked: original
    note: "출처는 상반평면의 τ 에서 jacobiTheta(−1/τ) = (−iτ)^(1/2) · jacobiTheta(τ) 를 증명한다. 양변을 네제곱하면 (1)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 상반평면의 세타 함수 $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 것이다. 체 $\mathbb{C}$의 연산은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $z \in \mathfrak{H}$라 하자. 그러면 $-1/z \in \mathfrak{H}$이고 다음이 성립한다.

1. (**네제곱의 변환**)
   $$
   \mathbf{\Theta}\Bigl(-\frac{1}{z}\Bigr)^4 = -z^2\,\mathbf{\Theta}(z)^4
   $$
   이다.
2. (지수가 $4$의 배수인 경우) 모든 자연수 $m$에서
   $$
   \begin{aligned}
   &\mathbf{\Theta}\Bigl(-\frac{1}{z}\Bigr)^{4m} \\
   &\quad = (-1)^m z^{2m}\,\mathbf{\Theta}(z)^{4m}
   \end{aligned}
   $$
   이다. 특히 $\mathbf{\Theta}(-1/z)^8 = z^4\,\mathbf{\Theta}(z)^8$이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ and the theta function $\mathbf{\Theta} : \mathfrak{H} \to \mathbb{C}$ on it are as in their entries. The operations of the field $\mathbb{C}$ and powers are as in their entries. Let $z \in \mathfrak{H}$. Then $-1/z \in \mathfrak{H}$ and the following hold.

(1) (**Transformation of the fourth power**) $\mathbf{\Theta}(-1/z)^4 = -z^2\,\mathbf{\Theta}(z)^4$.

(2) (Exponents divisible by $4$) For every natural number $m$, $\mathbf{\Theta}(-1/z)^{4m} = (-1)^m z^{2m}\,\mathbf{\Theta}(z)^{4m}$. In particular $\mathbf{\Theta}(-1/z)^8 = z^4\,\mathbf{\Theta}(z)^8$.
:::

## 직관

허수축의 점 $z = it$에서는 $-1/z = i/t$이고, $\mathbf{\Theta}$의 값은 실변수의 세타 함수의 값입니다. 거기서는 [[theta-transformation-formula|세타 함수의 변환식]] $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$를 이미 알고 있습니다. 이 식을 상반평면 전체로 옮기려면 $t$ 자리에 $z/i$를 넣어야 하는데, 복소수의 제곱근은 둘이라서 $\sqrt{z/i}$가 어느 것인지 정해야 합니다.

네제곱하면 그 일이 필요 없어집니다. $\sqrt{t}$의 네제곱은 $t^2$이고, $z = it$이면 $t^2 = -z^2$입니다. $-z^2$은 모든 복소수에서 뜻이 분명한 식입니다. 그래서 양변이 모두 상반평면 위의 정칙함수가 되고, 허수축에서 같은 두 정칙함수는 상반평면 전체에서 같습니다.

(1)에는 음의 부호가 있고, 여덟제곱에서는 그 부호가 제곱되어 사라집니다.

## 증명

:::idea
양변은 $\mathfrak{H}$ 위의 정칙함수이고 허수축 위에서 같다. 허수축의 점 $i$가 그 점들의 집적점이므로 일치 정리를 쓸 수 있다.
:::

:::hint
$t > 0$일 때 $\mathsf{T}(1/t) = \sqrt{t}\,\mathsf{T}(t)$의 양변을 네제곱하고, $t^2$을 $z = it$로 써 보세요.
:::

:::proof
[[upper-half-plane|상반평면]]의 (3)에 의해 $z \in \mathfrak{H}$이면 $z \ne 0$이고 $-1/z \in \mathfrak{H}$이다.

**1의 증명.** $L(z) = \mathbf{\Theta}(-1/z)^4$, $R(z) = -z^2\,\mathbf{\Theta}(z)^4$으로 함수 $L$, $R : \mathfrak{H} \to \mathbb{C}$를 정한다. [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)에 의해 $\mathbf{\Theta}$는 정칙함수이고, $z$에서의 값이 $-1/z$인 함수 $\mathfrak{H} \to \mathfrak{H}$도 정칙이므로 $L$과 $R$은 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (2), (3)의 (iii), (4)의 (i), (5)).

(허수축) $t$를 양의 실수라 하고 $z = it$라 하자. $-1/(it) = i/t$이므로 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (2)에 의해 $\mathbf{\Theta}(-1/z) = \mathsf{T}(1/t)$이고 $\mathbf{\Theta}(z) = \mathsf{T}(t)$이다. 여기서 $\mathsf{T}$는 [[theta-function|세타 함수]]의 것이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (1)을 네제곱하면 $(\sqrt{t})^4 = t^2$이므로([[square-root-exists|제곱근의 존재]]의 1, [[power-of-a-real-number|실수의 거듭제곱]]의 (2))
$$
\mathsf{T}\Bigl(\frac{1}{t}\Bigr)^4 = t^2\,\mathsf{T}(t)^4
$$
이다. $z^2 = i^2 t^2 = -t^2$이므로 $t^2 = -z^2$이고, 따라서 $L(it) = R(it)$이다.

(일치) [[upper-half-plane|상반평면]]의 (1)에 의해 $\mathfrak{H}$는 영역이다. 점 $i \in \mathfrak{H}$는 집합 $\{it : t > 0\}$의 집적점이다. $\varepsilon > 0$마다 $t = 1 + \varepsilon/2$로 두면 $it \ne i$이고 $|it - i| = \varepsilon/2 < \varepsilon$이기 때문이다. 이 집합의 모든 점에서 $L$과 $R$의 값이 같으므로 $i$는 두 함수의 값이 같은 점 전체의 집합의 집적점이기도 하다. [[identity-theorem|일치 정리]]의 (2)에 의해 $\mathfrak{H}$ 전체에서 $L = R$이다.

**2의 증명.** (1)의 양변을 $m$제곱한다. $(-z^2)^m = (-1)^m z^{2m}$이고 $\bigl(\mathbf{\Theta}(z)^4\bigr)^m = \mathbf{\Theta}(z)^{4m}$이다([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)). $m = 2$이면 $(-1)^2 = 1$이다.
:::

## 예시와 반례

:::example[허수축의 점 2i]
$z = 2i$이면 $-1/z = i/2$이고 $-z^2 = 4$입니다. (1)은 $\mathsf{T}(1/2)^4 = 4\,\mathsf{T}(2)^4$이라는 실수의 등식입니다. $\mathsf{T}(2)$는 약 $1.0037349$이고 $\mathsf{T}(1/2)$은 약 $1.4194955$입니다. 두 수의 네제곱은 약 $1.0150233$과 $4.0600930$이고 앞의 수의 네 배가 뒤의 수입니다.
:::

:::example[허수축 밖의 점]
$z = \frac{-1 + \sqrt{3}\,i}{2}$이면 $|z| = 1$이고 $-1/z = \frac{1 + \sqrt{3}\,i}{2} = z + 1$입니다. $z^2 = \frac{-1 - \sqrt{3}\,i}{2}$이므로 $-z^2$도 $z + 1$입니다. 그래서 (1)은
$$
\mathbf{\Theta}(z + 1)^4 = (z + 1)\,\mathbf{\Theta}(z)^4
$$
이 됩니다. 이 $z$에서 $\mathbf{\Theta}(z)^4$과 $\mathbf{\Theta}(z + 1)^4$은 절댓값이 같고, 값은 $z + 1$배만큼 다릅니다.
:::

:::counterexample[음의 부호를 빼고 쓰기]
$z = i$이면 $-1/z = i$이므로 양쪽에 같은 값 $\mathbf{\Theta}(i)^4$이 나옵니다. $-z^2 = 1$이어서 (1)은 성립합니다. 부호를 빼고 $\mathbf{\Theta}(-1/z)^4 = z^2\,\mathbf{\Theta}(z)^4$이라 쓰면 $z = i$에서 $\mathbf{\Theta}(i)^4 = -\mathbf{\Theta}(i)^4$이 되어 $\mathbf{\Theta}(i) = 0$이어야 합니다. 그러나 $\mathbf{\Theta}(i) = \mathsf{T}(1) > 1$입니다.
:::

## 확인 질문

:::check[(1)을 두 번 쓰면 무엇이 나옵니까?]
$w = -1/z$로 두면 $-1/w = z$이므로 (1)을 $w$에 써서 $\mathbf{\Theta}(z)^4 = -w^2\,\mathbf{\Theta}(w)^4$을 얻습니다. $\mathbf{\Theta}(w)^4$에 다시 (1)을 넣으면 오른쪽은 $w^2 z^2\,\mathbf{\Theta}(z)^4$이고, $wz = -1$이므로 처음의 $\mathbf{\Theta}(z)^4$으로 돌아옵니다.
:::

:::check[허수축에서만 확인하고도 상반평면 전체에서 성립한다고 말할 수 있는 까닭은 무엇입니까?]
양변이 $\mathfrak{H}$ 위의 정칙함수이고 $\mathfrak{H}$가 영역이며, 두 값이 같은 점들이 $\mathfrak{H}$ 안의 점 $i$에 얼마든지 가까이 있기 때문입니다. 정칙이 아닌 함수에서는 이렇게 말할 수 없습니다. 예컨대 $\operatorname{Re} z$는 허수축에서 $0$이지만 $\mathfrak{H}$ 전체에서 $0$은 아닙니다.
:::
