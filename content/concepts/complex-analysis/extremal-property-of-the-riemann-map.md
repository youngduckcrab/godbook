---
title: 리만 사상의 극값 성질
title_en: Extremal Property of the Riemann Map
aliases: [리만 사상의 극값, 미분계수가 가장 큰 함수, extremal property of the Riemann map, extremal characterization]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "한 점에서의 리만 사상은 원판으로 가는 모든 정칙함수 가운데 그 점에서의 미분계수의 절댓값이 가장 크다. 단사가 아닌 함수와 견주어도 그렇고, 같은 값을 갖는 함수는 리만 사상을 돌린 것뿐이다. 영역이 커지면 미분계수는 작아진다."
requires: [riemann-mapping-theorem, schwarz-pick-theorem, schwarz-lemma, disk-automorphisms, biholomorphic-function, cauchy-theorem-for-simply-connected-regions, elementary-biholomorphic-maps, biholomorphic-maps-between-standard-regions, riemann-removable-singularity-theorem, maximum-modulus-principle, simply-connected-regions-examples, upper-half-plane, complex-derivative, complex-derivative-rules, addition-law-of-complex-exponential, complex-plane-as-metric-space, complex-number, complex-field, modulus-of-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.2절 Montel's theorem, Exercise 6.2.7 (p.155); 6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Theorem 6.3.1 뒤의 글 (p.156)과 증명 (p.157–158); 3.5.2 소절 Automorphisms of the disc, Exercise 3.5.10 과 그 뒤의 글 (p.90)"
    checked: original
    note: "출처는 정리 뒤의 글(p.156)에서 'The f in the theorem maximizes |f′(p)| among injective holomorphic to 𝔻 maps taking p to 0.' 라고 적는다. (4)의 (iii)과 닿는 문장이다. 증명은 p 를 0 으로 보내는 단사 정칙함수 가운데 |f′(p)| 가 상한과 같은 것을 몽텔 정리로 얻고, 그 함수가 원판을 채운다는 것을 보인다. 이 항목은 방향이 거꾸로이다. 리만 사상이 이미 있을 때 그것이 가장 큰 값을 이룬다는 것을 슈바르츠–픽 정리로 보인다. Exercise 3.5.10 뒤의 글은 f(a) = b 이면 |f′(a)| ≤ (1 − |b|²)/(1 − |a|²) 라는 것과 등호의 경우를 적고, U = 𝔻 일 때의 (1)의 (i)에 해당한다. (1)에서 단사와 h(p) = 0 을 가정하지 않고 견주는 것은 Exercise 6.2.7 a) 와 같다. 그 문제는 상수함수가 아닌 유계 정칙함수가 있는 영역에서 |f′(p)| 가 가장 크고 0 이 아닌 정칙함수 F : U → 𝔻 가 있음을, b) 는 'necessarily F(p) = 0' 임을 보이라는 것이다. (1)의 (ii)에서 h(p) = 0 이 나오는 것이 단일연결 영역에서의 b) 이다. 반례 '한 점을 뺀 원판'은 이 문제의 영역 가운데 하나에서 F 를 구한 것이다."
  - ref: qu-univalent-functions
    loc: "3.2절 Loewner's theory and Further Lemmas, Theorem 3.2.2 (Subordination Principle) 와 증명 (p.37)"
    checked: original
    note: "출처의 정리는 f 가 단위 원판에서 단사이고 g(0) = f(0), g(D) ⊂ f(D) 이면 |g′(0)| ≤ |f′(0)| 라는 것이고, f⁻¹ ∘ g 에 슈바르츠 보조정리를 쓴다. V 와 U 의 점 p 에서의 리만 사상의 역함수를 각각 f 와 g 로 두면 (5)의 부등식이 된다. 등호의 경우는 출처의 정리에 없다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"점 $p$에서의 리만 사상"은 [[riemann-mapping-theorem|리만 사상 정리]]의 (1)의 것이다. 쌍정칙 함수와 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 유사쌍곡거리 $\rho_{\mathbb{D}}$는 [[schwarz-pick-theorem|슈바르츠–픽 정리]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 열린 공 $B(0, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $p \in U$이며, $f$가 $U$의 점 $p$에서의 리만 사상이라 하자. $f'(p)$는 양의 실수이다. 다음이 성립한다.

1. (**미분계수**) $h : U \to \mathbb{D}$가 정칙함수라 하자. 단사가 아니어도 되고 $h(p) \ne 0$이어도 되며 상수함수여도 된다.
   - (i)
     $$
     \begin{aligned}
     |h'(p)| &\le f'(p)\bigl(1 - |h(p)|^2\bigr) \\
     &\le f'(p)
     \end{aligned}
     $$
     이다. 왼쪽 부등식이 등식인 것은 정확히 $h$가 쌍정칙 함수일 때이다.
   - (ii) $|h'(p)| = f'(p)$인 것은 정확히, $|\lambda| = 1$인 복소수 $\lambda$가 있어 $h = \lambda f$일 때이다. 이때 $h(p) = 0$이다.
2. (**함숫값**) $h : U \to \mathbb{D}$가 정칙함수이고 $h(p) = 0$이면 $U$의 모든 $z$에서
   $$
   |h(z)| \le |f(z)|
   $$
   이다. $z \ne p$인 어떤 점 $z \in U$에서 등식인 것은 정확히, $|\lambda| = 1$인 복소수 $\lambda$가 있어 $h = \lambda f$일 때이다.
3. (**두 점의 거리**) $h : U \to \mathbb{D}$가 정칙함수이면 $U$의 모든 $z$, $w$에서
   $$
   \rho_{\mathbb{D}}(h(z), h(w)) \le \rho_{\mathbb{D}}(f(z), f(w))
   $$
   이다. $z \ne w$인 어떤 두 점 $z$, $w \in U$에서 등식인 것은 정확히 $h$가 쌍정칙 함수일 때이고, 이때 모든 $z$, $w$에서 등식이다.
4. (**극값으로 정하기**) $g : U \to \mathbb{D}$가 정칙함수이고 $g'(p)$가 양의 실수라 하자. 다음은 같은 말이다.
   - (i) $g = f$이다.
   - (ii) 모든 정칙함수 $h : U \to \mathbb{D}$에서 $|h'(p)| \le g'(p)$이다.
   - (iii) 단사인 모든 정칙함수 $h : U \to \mathbb{D}$에서 $|h'(p)| \le g'(p)$이다.
5. (**영역이 커지면**) $V$도 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $U \subseteq V$라 하자. $k$가 $V$의 점 $p$에서의 리만 사상이면 $U$의 모든 $z$에서 $|k(z)| \le |f(z)|$이고
   $$
   k'(p) \le f'(p)
   $$
   이다. $k'(p) = f'(p)$인 것은 정확히 $U = V$일 때이다. $z \ne p$인 어떤 점 $z \in U$에서 $|k(z)| = |f(z)|$인 것도 정확히 $U = V$일 때이다.
6. (**미분계수를 $1$로 맞추면**) $r_1 = 1/f'(p)$로 두자.
   - (i) $r$이 양의 실수이고 $F : U \to B(0, r)$가 $F(p) = 0$, $F'(p) = 1$인 쌍정칙 함수인 것은 정확히 $r = r_1$이고 $F = r_1 f$일 때이다.
   - (ii) $M$이 실수이고 $h : U \to \mathbb{C}$가 $h(p) = 0$, $h'(p) = 1$인 정칙함수이며 $U$의 모든 $z$에서 $|h(z)| \le M$이면 $r_1 \le M$이다. $M = r_1$이면 $h = r_1 f$이다.
:::

:::english
Let $U$ be a simply connected region other than all of $\mathbb{C}$, let $p \in U$, and let $f$ be the Riemann map of $U$ at the point $p$. Then $f'(p)$ is a positive real number.

1. (**Derivative**) Let $h : U \to \mathbb{D}$ be holomorphic. It need not be injective, $h(p) \ne 0$ is allowed, and $h$ may be constant.
   - (i) $|h'(p)| \le f'(p)(1 - |h(p)|^2) \le f'(p)$. The left inequality is an equality if and only if $h$ is biholomorphic.
   - (ii) $|h'(p)| = f'(p)$ if and only if $h = \lambda f$ for some complex number $\lambda$ with $|\lambda| = 1$. In this case $h(p) = 0$.
2. (**Values**) If $h : U \to \mathbb{D}$ is holomorphic and $h(p) = 0$, then $|h(z)| \le |f(z)|$ for all $z \in U$. Equality holds at some point $z \ne p$ of $U$ if and only if $h = \lambda f$ for some complex number $\lambda$ with $|\lambda| = 1$.
3. (**Distance between two points**) If $h : U \to \mathbb{D}$ is holomorphic, then $\rho_{\mathbb{D}}(h(z), h(w)) \le \rho_{\mathbb{D}}(f(z), f(w))$ for all $z, w \in U$. Equality holds for some two points $z \ne w$ of $U$ if and only if $h$ is biholomorphic, and then it holds for all $z$, $w$.
4. (**Determined by the extremal property**) Let $g : U \to \mathbb{D}$ be holomorphic with $g'(p)$ a positive real number. The following are equivalent.
   - (i) $g = f$.
   - (ii) $|h'(p)| \le g'(p)$ for every holomorphic $h : U \to \mathbb{D}$.
   - (iii) $|h'(p)| \le g'(p)$ for every injective holomorphic $h : U \to \mathbb{D}$.
5. (**Larger regions**) Let $V$ also be a simply connected region other than all of $\mathbb{C}$, with $U \subseteq V$, and let $k$ be the Riemann map of $V$ at $p$. Then $|k(z)| \le |f(z)|$ for all $z \in U$, and $k'(p) \le f'(p)$. We have $k'(p) = f'(p)$ if and only if $U = V$. Likewise $|k(z)| = |f(z)|$ for some point $z \ne p$ of $U$ if and only if $U = V$.
6. (**Normalizing the derivative to $1$**) Put $r_1 = 1/f'(p)$.
   - (i) For a positive real number $r$, a function $F : U \to B(0, r)$ is biholomorphic with $F(p) = 0$ and $F'(p) = 1$ if and only if $r = r_1$ and $F = r_1 f$.
   - (ii) If $M$ is a real number and $h : U \to \mathbb{C}$ is holomorphic with $h(p) = 0$, $h'(p) = 1$ and $|h(z)| \le M$ for all $z \in U$, then $r_1 \le M$. If $M = r_1$, then $h = r_1 f$.
:::

## 직관

원판으로 가는 정칙함수가 한 점 $p$에서 얼마나 빨리 변할 수 있을까요? 도착하는 곳이 유계이므로 한없이 빨리 변할 수는 없습니다. 이 정리는 그 한계가 정확히 리만 사상의 미분계수라고 말합니다.

이유는 간단합니다. 리만 사상 $f$는 $U$를 원판과 똑같은 것으로 만들어 줍니다. 그러니 $U$에서 $\mathbb{D}$로 가는 함수 $h$는 원판에서 원판으로 가는 함수 $h \circ f^{-1}$로 바꾸어 볼 수 있습니다. 원판의 자기사상에 대해서는 슈바르츠–픽 정리가 이미 답을 압니다. $0$에서의 미분계수의 절댓값은 $1$을 넘지 못하고, 이것을 $U$로 되돌리면 $f'(p)$가 됩니다.

$h(p) \ne 0$이면 손해를 봅니다. $1 - |h(p)|^2$이라는 인수가 그 손해입니다. 그래서 가장 큰 값을 이루는 함수는 저절로 $p$를 $0$으로 보냅니다.

(5)는 영역이 넓을수록 여유가 있다고 읽을 수 있습니다. 넓은 영역을 같은 원판에 넣으려면 한 점 가까이를 더 줄여야 하므로 미분계수가 작아집니다. (6)은 같은 사실을 원판의 크기로 말합니다. $p$ 가까이의 크기를 그대로 두고(미분계수가 $1$) $U$를 원판으로 펴면 그 원판의 반지름은 하나로 정해집니다.

## 증명

:::idea
$f$로 $U$를 $\mathbb{D}$로 바꾸면 모든 주장이 원판의 자기사상에 대한 슈바르츠 보조정리와 슈바르츠–픽 정리가 된다.
:::

:::hint
$k = h \circ f^{-1} : \mathbb{D} \to \mathbb{D}$로 두면 $h'(p) = k'(0)f'(p)$이고 $k(0) = h(p)$이다.
:::

:::proof
정칙함수 $h : U \to \mathbb{D}$에 대하여 $\theta_h = h \circ f^{-1} : \mathbb{D} \to \mathbb{D}$로 두자. [[biholomorphic-function|쌍정칙 함수]]의 (1)에 의해 $f^{-1}$는 정칙함수이므로 $\theta_h$는 정칙함수이다. $h = \theta_h \circ f$이고 $f(p) = 0$이므로 $\theta_h(0) = h(p)$이고, 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (5))에 의해
$$
h'(p) = \theta_h'(0)\,f'(p)
$$
이다. 쌍정칙 함수의 (1), (2)에 의해, $h$가 쌍정칙 함수인 것은 정확히 $\theta_h \in \operatorname{Bih}(\mathbb{D})$일 때이다. 또 $h = \lambda f$인 것은 정확히 $\mathbb{D}$의 모든 $w$에서 $\theta_h(w) = \lambda w$일 때이다.

**(1)** [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (2)를 $\theta_h$와 점 $0$에 쓰면 $|\theta_h'(0)| \le 1 - |h(p)|^2$이다. 양의 실수 $f'(p)$를 곱하면 왼쪽 부등식이고, 오른쪽 부등식은 $|h(p)|^2 \ge 0$에서 나온다. 슈바르츠–픽 정리의 (3)에 의해 왼쪽이 등식인 것은 정확히 $\theta_h \in \operatorname{Bih}(\mathbb{D})$일 때, 곧 $h$가 쌍정칙 함수일 때이다.

$|h'(p)| = f'(p)$이면 두 부등식이 모두 등식이다. $f'(p) > 0$이므로 오른쪽 등식에서 $h(p) = 0$이고, 왼쪽 등식에서 $\theta_h \in \operatorname{Bih}(\mathbb{D})$이다. $\theta_h(0) = 0$이므로 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)에 의해 $\theta_h$는 $|\lambda| = 1$인 복소수 $\lambda$를 곱하는 함수이고 $h = \lambda f$이다. 거꾸로 $h = \lambda f$이고 $|\lambda| = 1$이면 $|h'(p)| = |\lambda| f'(p) = f'(p)$이다.

**(2)** $\theta_h(0) = 0$이고 $\theta_h$의 값은 $\mathbb{D}$에 속하므로 [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $U$의 모든 $z$에서 $|h(z)| = |\theta_h(f(z))| \le |f(z)|$이다. $z \ne p$이면 $f$가 단사이므로 $f(z) \ne 0$이다. 그런 $z$에서 등식이면 같은 보조정리의 (2)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $\theta_h(w) = \lambda w$이고 $h = \lambda f$이다. 거꾸로 $h = \lambda f$이고 $|\lambda| = 1$이면 모든 점에서 등식이다. $U$는 열린집합이므로 $B(p, s) \subseteq U$인 양의 실수 $s$가 있고, $p + s/2$는 $p$가 아닌 $U$의 점이다.

**(3)** 슈바르츠–픽 정리의 (1)을 $\theta_h$와 두 점 $f(z)$, $f(w)$에 쓰면 부등식이다. $z \ne w$이면 $f(z) \ne f(w)$이므로, 그런 두 점에서 등식이면 그 정리의 (3)에 의해 $\theta_h \in \operatorname{Bih}(\mathbb{D})$이고 $h$는 쌍정칙 함수이다. 거꾸로 $h$가 쌍정칙 함수이면 같은 (3)에 의해 모든 $z$, $w$에서 등식이다.

**(4)** (i)이면 (1)의 (i)에 의해 (ii)이고, (ii)이면 (iii)이다. (iii)이라 하자. $f$는 단사인 정칙함수이므로 $f'(p) \le g'(p)$이고, (1)의 (i)에 의해 $g'(p) \le f'(p)$이다. 따라서 $g'(p) = f'(p)$이고 (1)의 (ii)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $g = \lambda f$이다. $g'(p) = \lambda f'(p)$에서 $\lambda = 1$이므로 $g = f$이다.

**(5)** 제한 $h = k|_U : U \to \mathbb{D}$는 정칙함수이고 $h(p) = 0$이며 $h'(p) = k'(p)$이다([[complex-derivative|복소 미분]]의 (4)의 (i)). (2)와 (1)에 의해 두 부등식이 성립한다. $k'(p) = f'(p)$이거나 $z \ne p$인 어떤 $z \in U$에서 $|k(z)| = |f(z)|$이면, (1)의 (ii)나 (2)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $k|_U = \lambda f$이다. 그러면 $k(U) = \{\lambda w : w \in \mathbb{D}\} = \mathbb{D} = k(V)$이고 $k$는 단사이므로 $U = V$이다. 거꾸로 $U = V$이면 리만 사상이 하나뿐이므로 $k = f$이고, 두 등식이 성립한다((2)에서 본 대로 $U$에는 $p$가 아닌 점이 있다).

**(6)** (i) $F : U \to B(0, r)$가 쌍정칙 함수이고 $F(p) = 0$, $F'(p) = 1$이라 하자. $z$에서의 값이 $F(z)/r$인 함수는 $U$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $p$를 $0$으로 보내며 $p$에서의 미분계수가 $1/r > 0$이다. 리만 사상 정리의 (1)의 유일성에 의해 이 함수는 $f$이다. 따라서 $1/r = f'(p)$, 곧 $r = r_1$이고 $F = r_1 f$이다. 거꾸로 $r_1 f$는 $U$에서 $B(0, r_1)$로의 쌍정칙 함수이고 $p$에서의 값이 $0$, 미분계수가 $r_1 f'(p) = 1$이다.

(ii) $h'(p) \ne 0$이므로 $h$는 값 $0$만 갖는 함수가 아니고, 따라서 $M > 0$이다. $w \in \mathbb{D}$에서의 값이 $h(f^{-1}(w))/M$인 함수를 $\theta$라 하자. $\theta$는 정칙함수이고 $\theta(0) = 0$이며 $\mathbb{D}$의 모든 $w$에서 $|\theta(w)| \le 1$이다. 연쇄법칙과 쌍정칙 함수의 (1)에 의해
$$
\theta'(0) = \frac{h'(p)}{M f'(p)} = \frac{r_1}{M}
$$
이다. 슈바르츠 보조정리의 (1)에 의해 $r_1/M \le 1$이다. $M = r_1$이면 $\theta'(0) = 1$이므로 그 보조정리의 (2)에 의해 $\theta(w) = w$이고, $U$의 모든 $z$에서 $h(z) = M f(z) = r_1 f(z)$이다.
:::

## 예시와 반례

:::example[상반평면에서 단사가 아닌 함수와 견주기]
$U$를 [[upper-half-plane|상반평면]] $\mathfrak{H}$, $p = i$라 합시다. $i$에서의 리만 사상의 미분계수는 $1/2$입니다. $h(z) = \exp(iz)$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|h(z)| = \exp(-\operatorname{Im} z) < 1$이므로 $\mathfrak{H}$에서 $\mathbb{D}$로 가는 정칙함수이고, $h(z + 2\pi) = h(z)$이므로 단사가 아닙니다. $h(i) = \exp(-1)$이고 $|h'(i)| = \exp(-1) \approx 0.368$입니다. (1)의 (i)이 주는 한계는 $\frac{1}{2}(1 - \exp(-2)) \approx 0.432$이고, 이것은 다시 $1/2$보다 작습니다.
:::

:::example[정사각형의 안쪽]
$Q = \{z \in \mathbb{C} : |\operatorname{Re} z| < 1,\ |\operatorname{Im} z| < 1\}$의 $0$에서의 리만 사상 $f$의 식을 쓰지 않고도 $f'(0)$을 가둘 수 있습니다. $B(0, 1) \subseteq Q \subseteq \operatorname{Strip}(-1, 1)$([[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 띠)이고 두 포함은 모두 등호가 아닙니다. $0$에서의 리만 사상의 미분계수는 원판 $B(0, 1)$에서 $1$이고, 띠에서는 [[biholomorphic-maps-between-standard-regions|기본 영역 사이의 쌍정칙 함수]]의 (1)에 의해 $\pi/4$입니다. 따라서 (5)에 의해
$$
\frac{\pi}{4} < f'(0) < 1
$$
입니다. $\pi/4$는 약 $0.785$입니다.
:::

:::counterexample[한 점을 뺀 원판]
단일연결이 아닌 영역에서는 미분계수가 가장 큰 함수가 있어도 원판을 채우지 못할 수 있습니다. $G = \mathbb{D} - \{0\}$, $p = 1/2$이라 하고 $h : G \to \mathbb{D}$가 정칙함수라 합시다. $h$는 $0$ 가까이에서 유계이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)에 의해 정칙함수 $H : \mathbb{D} \to \mathbb{C}$로 넓혀지고, $H$는 연속이고 $0$이 아닌 점에서 $|H(z)| < 1$이므로 $|H(0)| \le 1$입니다. $|H(0)| = 1$이면 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)에 의해 $H$가 절댓값이 $1$인 상수함수가 되어 $h$의 값이 $\mathbb{D}$에 드는 것과 어긋납니다. 그러므로 $H$는 $\mathbb{D}$에서 $\mathbb{D}$로 가고, 슈바르츠–픽 정리의 (2)에 의해 $|h'(p)| \le 1/(1 - |p|^2) = 4/3$입니다. $\varphi_{1/2}$을 $G$로 제한한 함수가 이 값을 이룹니다. 이 함수는 단사이고 $p$를 $0$으로 보내지만 $\varphi_{1/2}(0) = -1/2$을 값으로 갖지 않습니다. [[simply-connected-regions-examples|단일연결 영역의 예]]의 (4)의 (ii)에 의해 $G$는 단일연결이 아니므로 $\mathbb{D}$로의 쌍정칙 함수가 없습니다.
:::

:::counterexample[평면 전체]
$U = \mathbb{C}$에서는 원판으로 가는 정칙함수가 모두 상수함수이므로([[riemann-mapping-theorem|리만 사상 정리]]의 (5)) $p$에서의 미분계수가 언제나 $0$입니다. 그래서 가장 큰 값은 $0$이고, 이 정리의 $f$에 해당하는 함수가 없습니다.
:::

## 확인 질문

:::check[$h : U \to \mathbb{D}$가 쌍정칙 함수이고 $h(p) = 1/2$이면 $|h'(p)|$는 $f'(p)$의 몇 배입니까?]
$3/4$배입니다. (1)의 (i)에서 쌍정칙 함수이면 왼쪽이 등식이므로 $|h'(p)| = f'(p)(1 - 1/4)$입니다.
:::

:::check[$U$가 $B(p, R)$를 품으면 $f'(p)$에 대해 무엇을 알 수 있습니까?]
$f'(p) \le 1/R$입니다. $B(p, R)$의 점 $p$에서의 리만 사상은 $z$에서의 값이 $(z - p)/R$인 함수이고 그 미분계수는 $1/R$입니다. (5)를 $B(p, R) \subseteq U$에 쓰면 됩니다. 등호는 $U = B(p, R)$일 때만 성립합니다.
:::
