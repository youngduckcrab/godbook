---
title: π 는 초월수이다
title_en: Pi Is Transcendental
aliases: [π의 초월성, 원주율의 초월성, 린데만의 정리 (π의 초월성), transcendence of pi, Lindemann's theorem on pi]
kind: theorem
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 지수함수의 값이 −1 인 복소수는 모두 초월수이다. 특히 iπ 가 초월수이고, 따라서 원주율 π 는 초월수이다. iπ 를 근으로 갖는 유리수 계수 다항식이 있다면 그 근들의 부분집합의 합으로 만든 지수함수의 값의 합이 0 이 되는데, 힐베르트의 보조정리에 의해 그런 합은 0 이 아니다.
requires: [definition-of-pi, complex-field, integral-domain, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, splitting-fields-in-complex-numbers, roots-and-coefficients, complex-exponential-function, addition-law-of-complex-exponential, periodicity-of-trigonometric-functions, rational-and-irrational-numbers, algebraic-number, field-of-algebraic-numbers, subset-sum-polynomial, hilbert-lemma-on-exponential-sums]
proof: full
sources:
  - ref: milla-transcendence-of-pi
    loc: "2장 The Transcendence of π, Theorem 2.3 (p.10); Introduction and Historical Overview (p.2)"
    checked: original
    note: "진술 (2)와 증명의 얼개를 출처에서 가져왔다. 출처는 iπ 를 근으로 갖는 정수 계수 다항식 Q 의 근 x_i 로 (1 + e^{x_i}) 들의 곱이 0 임을 전개하고 Theorem 2.2 와 맞세운다. 출처의 증명은 x_1 = iπ 로 쓰고, (1)은 같은 논법을 e^z = −1 인 모든 z 에 쓴 것이다. 역사에 적은 1768년, 1882년, 1893년의 일은 p.2 의 연표와 본문에 있다."
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, Theorem 2.1 (p.9–11)"
    checked: original
    note: "출처는 iπ 의 최소다항식의 근 α_1, …, α_n 으로 U = (e^{α_1} + 1) ⋯ (e^{α_n} + 1) = 0 을 만들고, 이 항목이 보조정리로 떼어 둔 단계를 증명 안에서 이어서 한다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.4절 Case of π (p.4)"
    checked: original
    note: "Coq 형식 증명의 설명이다. 출처도 π 대신 iπ 를 쓰며, 하나가 대수적이라는 것을 보이는 일은 다른 하나에 대해 보이는 일과 같다고 적는다."
  - ref: afp-transcendental-numbers
    loc: "transcendental_i_pi (Pi_Transcendental.thy:126–635), transcendental_pi (Pi_Transcendental.thy:685–686); pi_transcendental (Hermite_Lindemann.thy:2376–2381)"
    checked: original
    note: "형식 증명은 iπ 가 대수적이 아니라는 것을 먼저 보이고, algebraic_times_i_iff(682)로 π 에 옮긴다. pi_transcendental 은 같은 사실을 린데만–바이어슈트라스 정리의 따름으로 다시 얻는다."
  - ref: mathlib4-transcendental-numbers
    loc: "Real.transcendental_pi (NumberTheory_Transcendental_Lindemann_Basic.lean:250–)"
    checked: original
    note: "형식 증명은 0 이 아닌 대수적 수 a 에서 exp a 가 초월수라는 정리를 먼저 보이고, π·i 에 써서 exp 의 값 −1 이 대수적이라는 것과 어긋나게 한다. 이 항목의 증명과 길이 다르다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.7 (p.262)"
    checked: original
    note: "출처는 π 와 e 가 ℚ 위에서 초월적이라는 것을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $i$와 $\iota$는 [[complex-field|복소수체]]의 것이다. $i\pi$는 $i\,\iota(\pi)$이고, 실수 $\pi$가 초월수라는 것은 $\iota(\pi)$가 초월수라는 뜻이다.

1. ($\exp(z) = -1$인 수) 복소수 $z$가 $\exp(z) = -1$을 만족하면 $z$는 초월수이다. 특히 $i\pi$는 초월수이다.
2. (린데만) $\pi$는 초월수이다. 곧 $0$이 아닌 모든 $f \in \mathbb{Q}[X]$에서 $f(\pi) \ne 0$이다. 특히 $\pi$는 무리수이다.
:::

:::english
Algebraic and transcendental numbers are those of the item on algebraic numbers, the number $\pi$ is that of the definition of $\pi$, $\exp$ is the complex exponential function, and $i$ and $\iota$ are those of the field of complex numbers. The number $i\pi$ is $i\,\iota(\pi)$, and to say that the real number $\pi$ is transcendental means that $\iota(\pi)$ is transcendental.

1. (Numbers with $\exp(z) = -1$) If a complex number $z$ satisfies $\exp(z) = -1$, then $z$ is transcendental. In particular $i\pi$ is transcendental.
2. (Lindemann) $\pi$ is transcendental. That is, $f(\pi) \ne 0$ for every nonzero $f \in \mathbb{Q}[X]$. In particular $\pi$ is irrational.
:::

## 직관

$\pi$에 관해 쓰는 사실은 $\exp(i\pi) = -1$ 하나입니다. $i\pi$가 유리수 계수 다항식 $g$의 근이라고 해 봅시다. 근 하나만 붙들고 있으면 유리수 계수라는 정보를 쓸 수 없으므로 $g$의 근 $\theta_1, \dots, \theta_d$를 모두 가져와 $1 + \exp(\theta_j)$를 곱합니다. 인수 가운데 하나가 $1 + \exp(i\pi) = 0$이므로 곱은 $0$입니다.

이 곱을 풀면 $1$이 몇 개 나오고, 나머지는 $0$이 아닌 수 $\beta_i$들의 $\exp(\beta_i)$입니다. $\beta_i$들은 다시 유리수 계수 다항식 하나의 근 전체를 이룹니다. 이런 합은 [[hilbert-lemma-on-exponential-sums|힐베르트의 보조정리]]에 의해 $0$이 될 수 없으므로 모순입니다.

값이 $-1$이라는 것은 두 곳에서 쓰입니다. $1 + \exp(z)$가 $0$이 되고, $1 = \exp(0)$이므로 전개한 식이 지수함수의 값만의 합이 됩니다.

## 증명

:::idea
$\exp(z) = -1$인 대수적 수 $z$가 있다고 가정하고, $z$를 근으로 갖는 유리수 계수 모닉 다항식의 근에 근의 부분집합의 합에 관한 보조정리를 씁니다. 얻은 등식이 힐베르트의 보조정리와 어긋납니다.
:::

:::hint
$\prod_j (1 + \exp(\theta_j))$에서 $\theta_j = z$인 인수는 $0$이다.
:::

:::hint
$i$는 대수적 수이므로 $\pi$가 대수적 수이면 $i\pi$도 대수적 수이다.
:::

:::proof
$f \in \mathbb{Q}[X]$의 계수를 $\iota$로 옮긴 다항식을 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)처럼 $f^{\iota}$로 쓴다.

**1의 증명.** $\exp(z) = -1$이고 $z$가 대수적 수라고 가정하자. [[algebraic-number|대수적 수와 초월수]]의 (1)에 의해 $g_0^{\iota}(z) = 0$이고 $0$이 아닌 $g_0 \in \mathbb{Q}[X]$가 있다. $g_0$을 그 최고차계수로 나눈 것을 $g$라 하면 $g$는 모닉이고 $g^{\iota}(z) = 0$이다. $g$가 상수 다항식이면 $g = 1$이어서 $g^{\iota}(z) = 1$이므로, $d = \deg g \ge 1$이다. [[roots-and-coefficients|근과 계수의 관계]]의 (5)에 의해 $g^{\iota} = (X - \theta_1) \cdots (X - \theta_d)$인 복소수의 열 $\theta_1, \dots, \theta_d$가 있다. $z$를 대입하면 $(z - \theta_1) \cdots (z - \theta_d) = 0$이므로 $\theta_t = z$인 $t$가 있다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (7)).

이 $g$와 열 $\theta_1, \dots, \theta_d$에 대하여 [[subset-sum-polynomial|근의 부분집합의 합]]의 $k$, $r$과 (4)의 $\beta_1, \dots, \beta_r$, $P_1$을 잡자. $1 + \exp(\theta_t) = 1 + \exp(z) = 0$이므로 그 항목의 (4)에 의해
$$
\begin{aligned}
&\iota(k) + \sum_{i=1}^{r} \exp(\beta_i) \\
&\quad = \prod_{j \in \{1, \dots, d\}} \bigl(1 + \exp(\theta_j)\bigr) = 0
\end{aligned}
$$
이다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (8)). 한편 $k \ge 1$이고, $\beta_1, \dots, \beta_r$은 모두 $0$이 아니며, $P_1 \in \mathbb{Q}[X]$이고 $P_1^{\iota} = (X - \beta_1) \cdots (X - \beta_r)$이다. [[hilbert-lemma-on-exponential-sums|힐베르트의 보조정리]]에 의해 왼쪽은 $0$이 아니다($r = 0$이어도 그렇다). 모순이므로 $z$는 초월수이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$이므로 $i\pi$는 초월수이다.

**2의 증명.** 대수적 수 전체의 집합 $\mathbb{A}$는 $i$를 원소로 갖는 $\mathbb{C}$의 부분체이다([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)). $\iota(\pi) \in \mathbb{A}$이면 $i\pi = i\,\iota(\pi) \in \mathbb{A}$가 되어 (1)과 어긋난다. 그러므로 $\pi$는 초월수이다. 둘째 문장은 대수적 수와 초월수의 (2), 셋째 문장은 그 항목의 (3)의 (iii)이다.
:::

## 예시와 반례

:::example[$\exp(z) = -1$인 다른 수]
정수 $m$에 대하여 $z = (2m + 1)\pi i$로 두면 $\exp(z) = \exp(i\pi)\exp(2\pi i)^m = -1$입니다. (1)에 의해 $3\pi i$, $-\pi i$, $5\pi i$는 모두 초월수입니다. (2)에서 바로 얻을 수도 있습니다. $z$가 대수적 수이면 $\pi = z / ((2m + 1)i)$도 대수적 수이기 때문입니다.
:::

:::example[$i\pi$가 $X^2 + 10$의 근이라고 가정하면]
$\pi^2$은 $10$에 가깝습니다. $i\pi$가 $g = X^2 + 10$의 근이라고 가정하고 증명을 따라가 봅시다. 근은 $\theta_1 = i\pi$, $\theta_2 = -i\pi$이고 부분집합의 합은 $0, i\pi, -i\pi, 0$이므로 $k = 2$, $P_1 = X^2 + 10$입니다. $\exp(i\pi) + \exp(-i\pi) = -2$이므로 $k + \exp(\beta_1) + \exp(\beta_2) = 0$입니다. 이 등식 자체는 참입니다. 힐베르트의 보조정리가 말하는 것은 이때 $(X - i\pi)(X + i\pi) = X^2 + \pi^2$의 계수가 모두 유리수일 수는 없다는 것이고, 따라서 $\pi^2$은 $10$도 아니고 다른 유리수도 아닙니다.
:::

:::counterexample[$\exp(z) = 1$로 바꾸면 성립하지 않는 예]
$z = 0$은 $\exp(z) = 1$을 만족하는 대수적 수입니다. $\exp(z)$가 $-1$이라는 조건은 $z \ne 0$이라는 것까지 담고 있습니다.
:::

## 역사와 맥락

람베르트가 1768년에 $\pi$가 무리수임을 증명하면서 초월수일 것이라고 추측했고, 린데만이 1882년에 $\pi$가 초월수임을 증명했습니다. 힐베르트는 1893년에 그 증명을 간단하게 만들었습니다. 린데만의 증명으로 자와 컴퍼스만으로 원과 넓이가 같은 정사각형을 작도하는 [[squaring-the-circle|원적 문제]]가 불가능하다는 것이 밝혀졌습니다.

## 확인 질문

:::check[$\pi$가 무리수라는 것만으로는 왜 초월수라고 할 수 없는가?]
무리수이면서 대수적 수인 실수가 있기 때문입니다. $\sqrt{10}$은 무리수이지만 $X^2 - 10$의 근입니다. 무리수라는 것은 차수가 $1$인 유리수 계수 다항식의 근이 아니라는 것이고, 초월수라는 것은 차수가 $1$ 이상인 모든 유리수 계수 다항식의 근이 아니라는 것입니다.
:::

:::check[증명에서 $g$를 $\mathbb{Q}$ 위에서 기약인 것으로 잡아야 하는가?]
아닙니다. 쓰는 것은 $g$가 유리수 계수의 모닉 다항식이고 $z$를 근으로 갖는다는 것뿐입니다. $g$의 근이 겹치거나 $0$인 근이 있어도 근의 부분집합의 합에 관한 보조정리는 그대로 성립합니다. $k$와 $r$이 달라질 뿐입니다.
:::
