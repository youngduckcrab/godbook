---
title: 리만 제거가능 특이점 정리
title_en: Riemann's Removable Singularity Theorem
aliases: [리만 제거가능 특이점 정리, 리만 연장 정리, Riemann extension theorem, Riemann's theorem on removable singularities]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 에 대해, a 가 제거가능 특이점인 것, f 가 a 에서 수렴하는 것, f 가 a 둘레의 구멍 뚫린 원판에서 유계인 것, (z − a)f 가 a 에서 0 으로 수렴하는 것은 모두 같다. 또 정칙함수 h 는 h(z) = h(a) + (z − a)φ(z) 로 쓰이고 φ 도 정칙함수이므로, h(a) = 0 이면 h 는 (z − a) 와 정칙함수의 곱이다."
requires: [isolated-singularity, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, open-ball, open-set-in-metric-space, limit-of-complex-function, limit-laws-for-complex-functions, complex-derivative, complex-derivative-rules, morera-theorem, holomorphic-derivatives-and-cauchy-estimates, complex-exponential-function, derivative-of-complex-exponential]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.1절, Lemma 5.1.1 (p.122); 5.2절 Isolated singularities, 5.2.1 소절, Theorem 5.2.2 와 증명 (p.125); Exercise 5.2.5 (p.125)"
    checked: original
    note: "출처 Theorem 5.2.2(Riemann extension theorem, p.125)는 f 가 (p 가까이에서) 유계이면 p 가 제거가능 특이점이라는 것이고, 이 항목 (1)의 (iii) ⇒ (i)이다. 출처의 증명은 'f 가 p 가까이에서 항등적으로 0 이 아니라고 가정하고' g(z) = (z − p)²f(z), g(p) = 0 으로 두어 g 가 p 에서 미분가능함을 보인 뒤 영점의 차수로 g = (z − p)^k h (k ≥ 2) 로 써서 f = (z − p)^{k−2} h 를 얻는다. 이 항목은 (z − a)f 에 0 을 채운 함수가 연속이라는 것에서 모레라 정리의 한 점 꼴로 정칙임을 얻고, (2)의 카라테오도리 함수로 (z − a) 를 한 번 떼어 내므로 영점의 중복도와 'f 가 항등적으로 0 이 아니다'라는 경우 나눔을 쓰지 않는다. 출처 Lemma 5.1.1(p.122)은 고립된 영점 p 에서 f(z) = (z − p)^k g(z), g(p) ≠ 0 인 k 와 g 가 있다는 것이다. 이 항목 (2)는 고립된 영점이라는 가정 없이 z − a 를 한 번 떼어 내는 것이다. 출처 Exercise 5.2.5(p.125)는 비정칙 함수에서는 이 정리가 성립하지 않음을 실함수 xy/(x² + y²) 로 보이라고 한다. 반례 '켤레를 나눈 함수' 는 같은 것을 복소함수로 보인다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, 첫째 예와 Proposition singbasics (a) 와 증명, source/sec_classificationsingul.ptx:61–80, 132–219"
    checked: original
    note: "출처 Proposition singbasics (a)는 'z₀ 이 제거가능 특이점인 것은 정확히 lim_{z→z₀}(z − z₀)f(z) = 0 일 때'이고, 이 항목 (1)의 (i) ⇔ (iv)이다. 출처의 증명은 g(z) = (z − z₀)²f(z), g(z₀) = 0 을 정의해 g′(z₀) = 0 을 계산하고, g 를 거듭제곱급수로 전개해 처음 두 계수가 0 이라는 것에서 f 를 거듭제곱급수로 나타낸다. 이 항목은 거듭제곱급수 대신 (2)의 카라테오도리 함수와 모레라 정리의 한 점 꼴을 쓴다. 출처의 첫째 예(61–80줄)는 (exp(z) − 1)/z 가 0 에서 제거가능 특이점을 갖는다는 것을 거듭제곱급수로 채우는 함수를 만들어 보인다. 예시 '$(\\exp(z) - 1 - z)/z^2$의 구멍' 은 같은 종류의 함수(exp 에서 앞의 항을 빼고 z 의 거듭제곱으로 나눈 것)를 (2)로 다룬다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, $(z - a)^k f$는 [[isolated-singularity|고립 특이점]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(c, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 수렴, 극한 $\lim_{z \to a}$, 연속은 [[limit-of-complex-function|복소함수의 극한]]의 것이고, 복소 미분가능, 미분계수 $h'(a)$, 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이다.

1. (**리만 제거가능 특이점 정리**) $f : G - \{a\} \to \mathbb{C}$가 정칙함수이면 다음 넷은 서로 같다.
   - (i) $a$는 $f$의 제거가능 특이점이다.
   - (ii) $f$는 $a$에서 어떤 복소수로 수렴한다.
   - (iii) 실수 $r > 0$과 실수 $M$이 있어 $B(a, r) \subseteq G$이고, $0 < |z - a| < r$인 모든 복소수 $z$에서 $|f(z)| \le M$이다.
   - (iv) $(z - a) f$는 $a$에서 $0$으로 수렴한다.

   특히 실수 $r > 0$에서 $B(a, r) \subseteq G$이고 $f$가 구멍 뚫린 원판 $B(a, r) - \{a\}$에서 유계이면 $a$는 $f$의 제거가능 특이점이다.
2. (**$z - a$를 떼어 내기**) $h : G \to \mathbb{C}$가 정칙함수라 하자. $\varphi : G \to \mathbb{C}$를 $z \in G - \{a\}$에서
   $$
   \varphi(z) = \frac{h(z) - h(a)}{z - a}
   $$
   로, $\varphi(a) = h'(a)$로 정하면 $\varphi$는 정칙함수이고, $G$의 모든 $z$에서
   $$
   h(z) = h(a) + (z - a)\,\varphi(z)
   $$
   이다. 특히 $h(a) = 0$이면 $G$의 모든 $z$에서 $h(z) = (z - a)\,\varphi(z)$이다. 곧 $h(a) = 0$이면 $G$의 모든 $z$에서 $h(z) = (z - a)\,k(z)$인 정칙함수 $k : G \to \mathbb{C}$가 있고, 그런 $k$는 이 $\varphi$ 하나뿐이며 $k(a) = h'(a)$이다.
:::

:::english
Isolated singularities, removable singularities, filled functions and $(z - a)^k f$ are those of the entry on isolated singularities. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and the modulus that of the entry on the modulus. The metric of $\mathbb{C}$ and open balls $B(c, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Convergence, limits $\lim_{z \to a}$ and continuity are those of the entry on limits of complex functions, and complex differentiability, the derivative $h'(a)$ and holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$ and $a \in G$.

1. (**Riemann's removable singularity theorem**) If $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function, then the following four are equivalent.
   - (i) $a$ is a removable singularity of $f$.
   - (ii) $f$ converges at $a$ to some complex number.
   - (iii) There are a real $r > 0$ and a real $M$ with $B(a, r) \subseteq G$ and $|f(z)| \le M$ for all complex $z$ with $0 < |z - a| < r$.
   - (iv) $(z - a) f$ converges to $0$ at $a$.

   In particular, if $B(a, r) \subseteq G$ for a real $r > 0$ and $f$ is bounded on the punctured disc $B(a, r) - \{a\}$, then $a$ is a removable singularity of $f$.
2. (**Splitting off $z - a$**) Let $h : G \to \mathbb{C}$ be a holomorphic function. Define $\varphi : G \to \mathbb{C}$ by
   $$
   \varphi(z) = \frac{h(z) - h(a)}{z - a}
   $$
   for $z \in G - \{a\}$ and $\varphi(a) = h'(a)$. Then $\varphi$ is a holomorphic function and, for all $z$ in $G$,
   $$
   h(z) = h(a) + (z - a)\,\varphi(z).
   $$
   In particular, if $h(a) = 0$ then $h(z) = (z - a)\,\varphi(z)$ for all $z$ in $G$. That is, if $h(a) = 0$ there is a holomorphic function $k : G \to \mathbb{C}$ with $h(z) = (z - a)\,k(z)$ for all $z$ in $G$; such a $k$ is unique, namely this $\varphi$, and $k(a) = h'(a)$.
:::

## 직관

(1)의 놀라운 점은 (iii)입니다. 한 점을 뺀 곳에서 정칙이고 그 점 가까이에서 유계이기만 하면 구멍이 저절로 메워집니다. 정칙이 아닌 함수라면 유계여도 그 점에서 수렴하지 않을 수 있습니다(아래 반례). 정칙이라는 가정이 그것을 막습니다.

증명은 (iv)에서 출발합니다. $(z - a)f$는 $a$에서 $0$으로 가므로, $a$에서 값 $0$을 채우면 연속함수가 되고, 한 점을 뺀 곳에서 정칙인 연속함수는 [[morera-theorem|모레라 정리]]의 (3)에 의해 그 점에서도 정칙입니다. 이렇게 얻은 정칙함수는 $a$에서 $0$이므로 (2)로 $z - a$를 한 번 떼어 낼 수 있고, 남은 인수가 $f$를 채웁니다.

(2)는 미분계수의 정의를 다시 쓴 것입니다. 차분몫 $(h(z) - h(a))/(z - a)$는 $a$에서 $h'(a)$로 가므로 그 값을 채우면 $a$에서 연속이고, 다시 모레라 정리의 (3)으로 정칙입니다. 다항식에서 근 $a$가 있으면 $z - a$로 나누어떨어지는 것과 같은 일이 정칙함수에서도 일어납니다. [[morera-theorem|모레라 정리]]의 둘째 확인 질문이 $a = 0$인 정함수에서 본 것과 같은 꼴입니다.

## 증명

:::idea
(iv)에서 $(z - a)f$에 $a$에서 $0$을 채우면 연속이고, 한 점을 뺀 곳에서 정칙인 연속함수는 모레라 정리로 정칙입니다. 그 함수는 $a$에서 $0$이므로 (2)로 $z - a$를 떼어 내면 남은 인수가 $f$를 채웁니다.
:::

:::hint
(2)에서 $\varphi$는 복소 미분의 카라테오도리 꼴의 함수입니다. (iii) ⇒ (iv)에서는 $\delta = \min\bigl(r, \varepsilon/(|M| + 1)\bigr)$을 잡습니다.
:::

:::proof
**(2)의 증명.** $h$는 $a$에서 복소 미분가능하므로 [[complex-derivative|복소 미분]]의 (2)의 (ii)에 의해, 진술에서 정한 $\varphi$는 $a$에서 연속이고 $G$의 모든 $z$에서 $h(z) - h(a) = \varphi(z)(z - a)$를 만족합니다. 이것이 진술의 등식입니다.

$\varphi$가 $G - \{a\}$에서 정칙임을 봅시다. [[isolated-singularity|고립 특이점]]의 (1)에 의해 $U = G - \{a\}$는 열린집합입니다. $U$ 위에서 $z$에서의 값이 $h(z) - h(a)$인 함수는 [[complex-derivative|복소 미분]]의 (4)의 (i)(제한)과 (5)(상수함수), [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙이고, $z$에서의 값이 $z - a$인 함수는 복소 미분의 (5)에 의해 정칙이며 $U$에서 $0$이 아닙니다. 따라서 복소 미분의 법칙의 (3)의 (iii)에 의해 그 몫인 $\varphi|_U$는 정칙함수이고, 복소 미분의 (4)의 (i)에 의해 $\varphi$는 $U$의 모든 점에서 복소 미분가능합니다.

그러면 복소 미분의 (3)에 의해 $\varphi$는 $U$의 모든 점에서 연속이고, 위에서 본 것처럼 $a$에서도 연속이므로 [[limit-of-complex-function|복소함수의 극한]]의 (11)의 (iii)에 의해 연속입니다. $\varphi$는 $G - \{a\}$에서 정칙인 연속함수이므로 [[morera-theorem|모레라 정리]]의 (3)에 의해 정칙함수입니다.

$h(a) = 0$이면 등식은 $h(z) = (z - a)\varphi(z)$가 됩니다. 정칙함수 $k$가 $G$의 모든 $z$에서 $h(z) = (z - a) k(z)$를 만족하면, $z \ne a$에서 양변을 $z - a \ne 0$으로 나누어 $k(z) = \varphi(z)$이고, $k$와 $\varphi$는 둘 다 정칙이라 $a$에서 연속이므로 [[isolated-singularity|고립 특이점]]의 (3)의 (i)에 의해 $k = \varphi$입니다. 특히 $k(a) = \varphi(a) = h'(a)$입니다.

**(1)의 증명.** [[isolated-singularity|고립 특이점]]의 (1)에 의해 $a$는 $G - \{a\}$의 집적점이므로, $G - \{a\}$ 위의 함수가 $a$에서 수렴하는지를 물을 수 있습니다.

(i) ⇒ (ii). 고립 특이점의 (3)의 (ii)에 의해 $f$는 $a$에서 채운 함수의 값 $F(a)$로 수렴합니다.

(ii) ⇒ (iii). $f$가 $a$에서 $L$로 수렴한다고 합시다. [[limit-laws-for-complex-functions|복소함수의 극한 법칙]]의 (1)에 의해 양의 실수 $\delta_0$이 있어, $z \in G - \{a\}$이고 $|z - a| < \delta_0$인 모든 $z$에서 $|f(z)| < |L| + 1$입니다. $G$가 열린집합이므로 $B(a, \rho) \subseteq G$인 실수 $\rho > 0$이 있습니다. $r = \min(\delta_0, \rho)$, $M = |L| + 1$로 두면 $B(a, r) \subseteq B(a, \rho) \subseteq G$이고, $0 < |z - a| < r$이면 $z \in G$, $z \ne a$, $|z - a| < \delta_0$이므로 $|f(z)| \le M$입니다.

(iii) ⇒ (iv). 양의 실수 $\varepsilon$이 주어졌다고 하고 $\delta = \min\bigl(r, \varepsilon / (|M| + 1)\bigr)$로 둡니다. $z \in G - \{a\}$이고 $|z - a| < \delta$이면 $0 < |z - a| < r$이므로 $|f(z)| \le M \le |M| < |M| + 1$이고, [[modulus-of-complex-number|절댓값]]의 (3)에 의해
$$
\begin{aligned}
&|(z - a) f(z) - 0| = |z - a|\,|f(z)| \\
&\quad \le |z - a|\,(|M| + 1) \\
&\quad < \delta\,(|M| + 1) \le \varepsilon
\end{aligned}
$$
입니다. 따라서 $(z - a) f$는 $a$에서 $0$으로 수렴합니다.

(iv) ⇒ (i). $h : G \to \mathbb{C}$를 $z \in G - \{a\}$에서 $h(z) = (z - a) f(z)$로, $h(a) = 0$으로 정합니다. 제한 $h|_{G - \{a\}}$는 $(z - a) f$이므로 고립 특이점의 (2)에 의해 정칙함수이고, [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $h$는 $G - \{a\}$의 모든 점에서 복소 미분가능하며, 복소 미분의 (3)에 의해 그 점들에서 연속입니다. 또 $h|_{G - \{a\}}$가 $a$에서 $0 = h(a)$로 수렴하므로 [[limit-of-complex-function|복소함수의 극한]]의 (6)의 (ii)에 의해 $h$는 $a$에서 $h(a)$로 수렴하고, $a$는 $G$의 집적점이므로 극한의 (11)의 (i)에 의해 $h$는 $a$에서 연속입니다. 따라서 극한의 (11)의 (iii)에 의해 $h$는 연속이고, $G - \{a\}$에서 정칙이므로 [[morera-theorem|모레라 정리]]의 (3)에 의해 정칙함수입니다.

$h(a) = 0$이므로 (2)에 의해 $G$의 모든 $z$에서 $h(z) = (z - a)\varphi(z)$인 정칙함수 $\varphi : G \to \mathbb{C}$가 있습니다. $z \in G - \{a\}$이면 $(z - a) f(z) = (z - a) \varphi(z)$이고 $z - a \ne 0$이므로 $f(z) = \varphi(z)$입니다. 따라서 $\varphi$가 $f$를 $a$에서 채우고, $a$는 $f$의 제거가능 특이점입니다.

마지막 문장은 (iii) ⇒ (i)입니다. $f$가 $B(a, r) - \{a\}$에서 유계라는 것은 그 위에서 $|f(z)| \le M$인 실수 $M$이 있다는 것이기 때문입니다.
:::

## 예시와 반례

:::example[$(\exp(z) - 1 - z)/z^2$의 구멍]
$G = \mathbb{C}$, $a = 0$으로 두고 $z \ne 0$에서 $f(z) = (\exp(z) - 1 - z)/z^2$로 정합시다. $h(z) = \exp(z) - 1 - z$로 정한 $h : \mathbb{C} \to \mathbb{C}$는 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수이고 $h'(z) = \exp(z) - 1$입니다. $\exp(0) = 1$([[complex-exponential-function]]의 (3))이므로 $h(0) = 0$입니다.

(2)를 $h$에 쓰면 $h(z) = z\,\varphi_1(z)$이고 $\varphi_1(0) = h'(0) = 0$인 정칙함수 $\varphi_1$이 있습니다. (2)를 다시 $\varphi_1$에 쓰면 $\varphi_1(z) = z\,\varphi_2(z)$인 정칙함수 $\varphi_2$가 있고 $\varphi_2(0) = \varphi_1'(0)$입니다. 따라서 $z \ne 0$에서 $h(z) = z^2 \varphi_2(z)$, 곧 $f(z) = \varphi_2(z)$이므로 $\varphi_2$가 $f$를 $0$에서 채우는 함수입니다.

그 값 $\varphi_1'(0)$을 구합시다. $h = z\,\varphi_1$을 곱의 법칙(복소 미분의 법칙의 (2))으로 미분하면 $h'(z) = \varphi_1(z) + z\,\varphi_1'(z)$입니다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 $\varphi_1'$도 정칙이므로 한 번 더 미분하면 $h''(z) = 2\varphi_1'(z) + z\,\varphi_1''(z)$이고, $z = 0$을 넣으면 $h''(0) = 2\varphi_1'(0)$입니다. $h''(z) = \exp(z)$이므로 $h''(0) = 1$이고, $f$를 채운 함수의 $0$에서의 값은 $1/2$입니다. (1)의 (ii)에 의해 $\lim_{z \to 0} f(z) = 1/2$이기도 합니다.
:::

:::counterexample[켤레를 나눈 함수]
$g : \mathbb{C} - \{0\} \to \mathbb{C}$를 $g(z) = \overline{z}/z$로 정합시다. [[modulus-of-complex-number|절댓값]]의 (2), (4)에 의해 $|g(z)| = |\overline{z}|/|z| = 1$이므로 $g$는 유계입니다. 그러나 $g$는 $0$에서 수렴하지 않습니다. $t \ne 0$인 실수 $t$에서 $z = \iota(t)$이면 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{z} = z$이므로 $g(z) = 1$이고, $z = \iota(t)\,i$이면 $\overline{z} = -z$이므로(켤레복소수의 (1), (2), (4)) $g(z) = -1$입니다. [[limit-of-complex-function|복소함수의 극한]]의 (10)을 $J = \{t \in \mathbb{R} : t \ne 0\}$, $c = 0$과 $u = 1$, $u = i$에 쓰면 두 실함수 $F_1$은 값이 각각 $1$, $-1$인 상수함수이고 $0$에서 서로 다른 실수로 수렴하므로, 극한의 (10)의 (ii)에 의해 $g$는 $0$에서 발산합니다.

$g$가 $\mathbb{C} - \{0\}$ 위의 정칙함수였다면 (1)의 (iii) ⇒ (ii)에 의해 $0$에서 수렴해야 하므로, $g$는 정칙함수가 아닙니다. 곧 (1)에서 $f$가 정칙이라는 가정을 "연속"으로 바꾸면 (iii) ⇒ (ii)는 성립하지 않습니다.
:::

## 확인 질문

:::check[$f : B(0, 1) - \{0\} \to \mathbb{C}$가 정칙이고 모든 $z$에서 $|f(z)|^2 \le 1/|z|$이면 $0$은 $f$의 제거가능 특이점인가?]
그렇습니다. 이 부등식만으로는 $f$가 유계인지 알 수 없으므로 (iii)을 바로 쓰지 않고 (iv)를 봅니다. $|z f(z)|^2 = |z|^2 |f(z)|^2 \le |z|$입니다. 양의 실수 $\varepsilon$에 $\delta = \min(1, \varepsilon^2)$을 잡으면 $0 < |z| < \delta$에서 $|z f(z)|^2 < \varepsilon^2$이고, $0$ 이상인 실수 사이에서 $\varepsilon \le |z f(z)|$이면 $\varepsilon^2 \le |z f(z)|^2$이므로 $|z f(z)| < \varepsilon$입니다. 따라서 (iv)가 성립하고 (1)에 의해 $0$은 제거가능 특이점입니다.
:::

:::check[$(z - a) f$가 $a$에서 $1$로 수렴하면 $a$는 $f$의 제거가능 특이점인가?]
아닙니다. 제거가능 특이점이라면 (1)의 (iv)에 의해 $(z - a) f$는 $a$에서 $0$으로 수렴해야 하는데, 극한은 하나뿐이고([[limit-of-complex-function|복소함수의 극한]]의 (3)) $1 \ne 0$입니다. 이때 $a$는 [[isolated-singularity|고립 특이점]]의 정의에서 $m = 1$인 극입니다. $(z - a) f$는 $a$에서 수렴하므로 (1)의 (ii) ⇒ (i)에 의해 $a$가 $(z - a) f$의 제거가능 특이점이기 때문입니다.
:::
