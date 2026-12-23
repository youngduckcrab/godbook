---
title: 초월수의 계산
title_en: Arithmetic of Transcendental Numbers
aliases: [초월수와 대수적 수의 합과 곱, 초월수의 거듭제곱, 두 수의 합과 곱의 초월성, arithmetic of transcendental numbers]
kind: proposition
field: number-theory
msc: ["11J81"]
level: undergrad
summary: "초월수에 대수적 수를 더하거나 0 이 아닌 대수적 수를 곱해도, 역수나 거듭제곱을 잡아도 초월수임을 보인다. 초월수를 대수적 수를 계수로 갖고 상수가 아닌 다항식에 대입한 값도 초월수이고, 두 수 가운데 하나라도 초월수이면 합과 곱 가운데 적어도 하나가 초월수이다."
requires: [complex-field, polynomial-ring, evaluation-homomorphism, algebraic-number, field-of-algebraic-numbers]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 10 (p.276), 26, 27 (p.277); 21.1절 Extension Fields, Example 21.7 다음 문단 (p.262)"
    checked: original
    note: "(3)은 출처 연습문제 26 'Let α, β be transcendental over Q. Prove that either αβ or α + β is also transcendental.' 을 둘 가운데 하나만 초월수이어도 되게 넓힌 것이다. (2)는 초월적인 원소를 붙인 체에서 밑체 밖의 원소가 모두 초월적이라는 출처 연습문제 27 과 닮았는데, 이 항목은 값이 다항식의 값인 경우만 다루고 계수를 대수적 수까지 넓혔다. 연습문제 10 은 π 가 Q(π³) 위에서 대수적인지를 묻는데, 거듭제곱의 근을 붙이는 것이 대수적이라는 점에서 (1)의 (iv)와 이어진다. p.262 는 대수적 수와 초월수의 정의이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 것이다. $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 실수에 대한 말은 $\iota$로 옮긴 복소수에 대한 말로 읽는다.

아래에서 $t$는 초월수이고 $\alpha$는 대수적 수이다.

1. (대수적 수와의 계산, 역수, 거듭제곱)
   - (i) $t + \alpha$, $t - \alpha$, $\alpha - t$는 초월수이다. 특히 $-t$는 초월수이다.
   - (ii) $\alpha \ne 0$이면 $\alpha t$와 $t/\alpha$는 초월수이다.
   - (iii) $t \ne 0$이고 $1/t$은 초월수이다.
   - (iv) 자연수 $n$에 대하여 $t^n$은 초월수이고, $w^n = t$인 복소수 $w$도 초월수이다.
2. (다항식의 값) $f \in \mathbb{A}[X]$가 상수 다항식이 아니면 $f(t)$는 초월수이다. 특히 $f \in \mathbb{Q}[X]$가 상수 다항식이 아니면 $f^{\iota}(t)$는 초월수이다.
3. (합과 곱 가운데 하나) 복소수 $s$, $u$ 가운데 적어도 하나가 초월수이면 $s + u$와 $su$ 가운데 적어도 하나는 초월수이다.
4. (초월수끼리의 계산) 초월수 둘의 합과 곱은 대수적 수일 수 있다. $t + (-t) = 0$이고 $t \cdot (1/t) = 1$이다.
:::

:::english
Let $\mathbb{A}$ be the field of algebraic numbers. Statements about real numbers refer to their images under $\iota$. Below, $t$ is a transcendental number and $\alpha$ is an algebraic number.

1. (Arithmetic with algebraic numbers, reciprocals, powers)
   - (i) $t + \alpha$, $t - \alpha$ and $\alpha - t$ are transcendental. In particular $-t$ is transcendental.
   - (ii) If $\alpha \ne 0$, then $\alpha t$ and $t/\alpha$ are transcendental.
   - (iii) $t \ne 0$ and $1/t$ is transcendental.
   - (iv) For every positive integer $n$, the number $t^n$ is transcendental, and so is every complex number $w$ with $w^n = t$.
2. (Values of polynomials) If $f \in \mathbb{A}[X]$ is not constant, then $f(t)$ is transcendental. In particular, if $f \in \mathbb{Q}[X]$ is not constant, then $f^{\iota}(t)$ is transcendental.
3. (The sum or the product) If at least one of the complex numbers $s$, $u$ is transcendental, then at least one of $s + u$ and $su$ is transcendental.
4. (Two transcendental numbers) The sum and the product of two transcendental numbers may be algebraic: $t + (-t) = 0$ and $t \cdot (1/t) = 1$.
:::

## 직관

대수적 수의 세계 $\mathbb{A}$를 섬이라고 생각해 봅시다. 섬 안에서는 사칙연산을 하고 방정식을 풀어도 섬을 벗어나지 않습니다. 초월수 $t$는 섬 밖에 있습니다. $t$에 섬 안의 수만 써서 되돌릴 수 있는 조작을 해도 섬에 들어갈 수는 없습니다. 들어갔다면 거꾸로 되돌리는 길을 따라 $t$도 섬 안에 있었을 것이기 때문입니다.

(1)의 덧셈과 곱셈은 바로 되돌릴 수 있고, 거듭제곱과 다항식의 값은 방정식을 풀어 되돌립니다. (2)에서 $f$가 상수 다항식이 아니라는 가정은 $f(X) - f(t)$가 여전히 근을 정하는 방정식이 되는 데 쓰입니다. 계수가 모두 섬 안에 있다는 가정도 필요합니다.

(3)은 두 수 $s$, $u$를 합과 곱으로 되찾는 이야기입니다. 합과 곱을 알면 두 수는 이차방정식 $X^2 - (s + u)X + su = 0$의 근입니다. 합과 곱이 둘 다 대수적 수이면 두 수도 모두 대수적 수입니다. 어느 쪽이 초월수인지는 알려 주지 않습니다. (4)를 보면 그 까닭을 알 수 있습니다. $s = t$, $u = -t$이면 곱이 초월수이고, $u = 1/t$이면 합이 초월수입니다.

## 증명

:::idea
결론이 거짓이라고 하고, $\mathbb{A}$가 체라는 것과 계수가 대수적 수인 다항식의 근이 대수적 수라는 것으로 $t$가 대수적 수임을 끌어냅니다.
:::

:::hint
$c = f(t)$가 대수적 수라면 $t$는 어떤 다항식의 근인가요? 그 다항식의 차수는 얼마인가요?
:::

:::hint
(3)은 $(X - s)(X - u)$를 전개해 보세요.
:::

:::proof
$\mathbb{A}$가 $\mathbb{C}$의 부분체라는 것은 대수적 수 전체의 체의 (1)이다.

**(1)** (i) $t + \alpha \in \mathbb{A}$이면 $t = (t + \alpha) - \alpha \in \mathbb{A}$가 되어 어긋난다. $\alpha$ 대신 $-\alpha \in \mathbb{A}$를 쓰면 $t - \alpha$도 초월수이다. $\alpha - t \in \mathbb{A}$이면 $t = \alpha - (\alpha - t) \in \mathbb{A}$가 되어 어긋난다. $\alpha = 0$이면 $-t$가 초월수라는 말이다.

(ii) $\alpha t \in \mathbb{A}$이면 $t = (\alpha t)/\alpha \in \mathbb{A}$가 되어 어긋난다. $\alpha$ 대신 $0$이 아닌 $1/\alpha \in \mathbb{A}$를 쓰면 $t/\alpha$도 초월수이다.

(iii) $0 \in \mathbb{A}$이므로 $t \ne 0$이다. $1/t \in \mathbb{A}$이면 $1/t \ne 0$이므로 $t = 1/(1/t) \in \mathbb{A}$가 되어 어긋난다.

(iv) $t^n \in \mathbb{A}$이면 대수적 수 전체의 체의 (2)의 (ii)에 의해 $t \in \mathbb{A}$가 되어 어긋난다. $w \in \mathbb{A}$이면 부분체는 곱에 닫혀 있으므로 $t = w^n \in \mathbb{A}$가 되어 어긋난다.

**(2)** $c = f(t)$로 두고 $c \in \mathbb{A}$라 하자. $g = f - c \in \mathbb{A}[X]$이다. $f$가 상수 다항식이 아니므로 [[polynomial-ring|다항식환]]의 (3)의 (ii)에 의해 $\operatorname{coef}_n(f) \ne 0$인 $n \ge 1$이 있고, $n \ge 1$이므로 $\operatorname{coef}_n(g) = \operatorname{coef}_n(f) \ne 0$이다. 따라서 $g$도 상수 다항식이 아니다. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $g(t) = f(t) - c = 0$이므로 대수적 수 전체의 체의 (2)의 (i)에 의해 $t \in \mathbb{A}$가 되어 어긋난다.

$f \in \mathbb{Q}[X]$가 상수 다항식이 아니면, $f^{\iota}$의 계수는 $\iota(\mathbb{Q}) \subseteq \mathbb{A}$에 속하고 $\iota$가 단사이므로 $f^{\iota}$도 상수 다항식이 아니다. 앞의 결과를 $f^{\iota}$에 쓴다.

**(3)** $s + u$와 $su$가 둘 다 $\mathbb{A}$에 속한다고 하자. $\mathbb{C}[X]$에서
$$
\begin{aligned}
g &= (X - s)(X - u) \\
&= X^2 - (s + u)X + su
\end{aligned}
$$
이고, 계수 $1$, $-(s + u)$, $su$가 모두 $\mathbb{A}$에 속하므로 다항식환의 (7)의 (i)에 의해 $g \in \mathbb{A}[X]$이다. $\operatorname{coef}_2(g) = 1 \ne 0$이므로 $g$는 상수 다항식이 아니고, $g(s) = 0$, $g(u) = 0$이다. 대수적 수 전체의 체의 (2)의 (i)에 의해 $s, u \in \mathbb{A}$이다. 이것의 대우가 (3)이다.

**(4)** (1)의 (i)과 (iii)에 의해 $-t$와 $1/t$은 초월수이고, $0$과 $1$은 대수적 수이다.
:::

## 예시와 반례

:::example[초월수 하나에서 만든 초월수들]
$t$가 초월수이면 $2t - 5$, $\sqrt{2}\,t$, $t^3$, $t^2 + \sqrt{3}\,t + i$는 모두 초월수입니다. 앞의 셋은 (1)에서도 나오고, 마지막 것은 $f = X^2 + \sqrt{3}\,X + i \in \mathbb{A}[X]$에 (2)를 쓴 것입니다. $\sqrt{3}$과 $i$는 유리수가 아니지만 대수적 수이므로 계수로 쓸 수 있습니다.
:::

:::example[합이 대수적 수이면 곱은 초월수]
$t$가 초월수일 때 $s = t$, $u = 1 - t$로 두면 합은 $1$입니다. (3)에 의해 곱 $t(1 - t) = t - t^2$은 초월수여야 합니다. (2)를 상수 다항식이 아닌 $X - X^2$에 써도 같은 결론이 나옵니다.
:::

:::counterexample[계수로 초월수 t 를 허락한 다항식]
(2)에서 계수가 대수적 수라는 가정은 뺄 수 없습니다. $f = X - t$는 상수 다항식이 아니지만 $f(t) = 0$입니다. $f$의 상수항 $-t$가 $\mathbb{A}$에 없습니다.
:::

:::counterexample[α = 0 을 곱하기]
(1)의 (ii)에서 $\alpha \ne 0$을 빼면 $0 \cdot t = 0$이 되어 결론이 거짓입니다.
:::

## 확인 질문

:::check[초월수 t 와 대수적 수 α 에 대하여 t 의 α 배와 t 의 합이 대수적 수일 수 있는가?]
$\alpha t + t = (\alpha + 1)t$입니다. $\alpha \ne -1$이면 $\alpha + 1$은 $0$이 아닌 대수적 수이므로 (1)의 (ii)에 의해 초월수입니다. $\alpha = -1$이면 합이 $0$이어서 대수적 수입니다.
:::

:::check[s 와 u 의 합과 곱이 둘 다 초월수일 수 있는가?]
있습니다. $t$가 초월수이고 $s = u = t$이면 합 $2t$는 (1)의 (ii)에 의해, 곱 $t^2$은 (1)의 (iv)에 의해 초월수입니다. (3)은 "적어도 하나"라고 말할 뿐 하나만 그렇다고 말하지 않습니다.
:::
