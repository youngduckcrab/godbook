---
title: 카소라티–바이어슈트라스 정리
title_en: Casorati–Weierstrass Theorem
aliases: [카소라티–바이어슈트라스 정리, 카소라티-바이어슈트라스 정리, Casorati–Weierstrass theorem, 진성 특이점 근처의 값]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 가 f 의 진성 특이점이면, a 둘레의 아무리 작은 구멍 뚫린 원판에서도 f 의 값은 모든 복소수에 얼마든지 가까이 간다. 곧 그 원판의 상은 ℂ 에서 조밀하다. 거꾸로 그런 성질을 가진 고립 특이점은 진성 특이점이다."
requires: [isolated-singularity, riemann-removable-singularity-theorem, pole-and-its-order, divergence-near-a-pole, image-and-preimage, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, closure-in-a-metric-space, dense-subset, complex-derivative, complex-derivative-rules, power-of-a-real-number, archimedean-property, complex-exponential-function, derivative-of-complex-exponential, complex-exponential-is-onto]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.3 소절, Theorem 5.2.7 과 증명 (p.129); Exercise 5.2.15 (p.128), Exercise 5.2.20 (p.129), Exercise 5.2.23 (p.130)"
    checked: original
    note: "출처 Theorem 5.2.7(p.129)은 p 가 진성 특이점이면 U 안의 모든 구멍 뚫린 원판 Δ_r(p) ∖ {p} 의 상 f(Δ_r(p) ∖ {p}) 가 ℂ 에서 조밀하다는 것이고, 이 항목 (2)이다. 출처의 증명은 상이 원판 Δ_s(q) 를 피한다고 가정하고 g = 1/(f − q) 가 유계라서 리만 정리로 메워지며, g 가 p 에서 0 이면 f 는 극, 아니면 f 는 제거가능 특이점이라고 결론짓는다. 이 항목 (1)의 증명은 같은 발상이고, 'g 가 p 에서 0 이면 f 는 극'이라는 단계를 극과 극의 위수의 (3)과 (5)로 보인다. 출처는 정리 뒤에서 피카르 정리(상이 ℂ 이거나 ℂ 에서 한 점을 뺀 것)를 증명 없이 소개한다. 예시 '$\\exp(1/z)$가 빠뜨리는 값' 의 상은 ℂ 에서 한 점을 뺀 것이다. 출처 Exercise 5.2.20(p.129)은 이 정리의 역을 증명하라는 것이고, 이 항목 (3)이다. 출처 Exercise 5.2.23 a)(p.130)는 진성 특이점 둘레의 구멍 뚫린 원판에서 |f| 의 값 전체가 (0, ∞) 나 [0, ∞) 라는 것을 증명하라고 한다. 확인 질문 '진성 특이점 둘레에서 $|f|$는 $1$보다 작은 값과 큰 값을 모두 갖는가?' 는 그보다 약한 사실을 이 정리로 묻는다. 출처 Exercise 5.2.15 b)(p.128)는 진성 특이점을 갖는 두 함수 f, g 로 fg 가 제거가능 특이점을 갖는 예를 찾으라고 한다. 확인 질문 '$a$가 $f$의 진성 특이점이면 $f^2$의 특이점 $a$는 어떤 종류인가?' 는 g = f 인 경우를 묻는다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, Theorem casoratiweierstrass 와 그 뒤 문단·증명, source/sec_classificationsingul.ptx:369–448"
    checked: original
    note: "출처 Theorem casoratiweierstrass(379–393줄)는 z₀ 이 진성 특이점이고 r 이 양의 실수이면 모든 w ∈ ℂ 와 ε > 0 에 대해 |w − f(z)| < ε 인 z ∈ D′[z₀, r] 이 있다는 것이고, 이 항목 (1)이다. 출처의 진술은 r 을 'any positive real number'라고 적는다. 이 항목은 B(a, δ) ⊆ G 인 δ 에 대해 진술한다. 출처는 그 뒤 문단에서 이것을 '진성 특이점을 중심으로 하는 구멍 뚫린 원판의 상은 조밀하다'로 말하고(이 항목 (2)), 피카르 정리를 증명 없이 소개하며 '한 점도 빠뜨리지 않는 함수와 정확히 한 점을 빠뜨리는 함수의 예를 찾아 보라'고 권한다(394–414줄). 예시 '$\\exp(1/z)$가 빠뜨리는 값' 은 정확히 한 점을 빠뜨리는 예이다. 출처의 증명(415–448줄)은 1/(f − w) 가 유계라서 제거가능하다는 것에서 (f − w)/(z − z₀) 가 극을 갖는다고 하고 Proposition singbasics (b)로 (z − z₀)^n (f − w) 가 z₀ 에서 0 으로 감을 얻은 뒤 singbasics 를 다시 써서 f 가 극이거나 제거가능 특이점이라고 결론짓는다. 이 항목의 증명은 1/(f − w) 를 채운 함수의 a 에서의 값이 0 인지로 나눈다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 극, 진성 특이점과 국소성은 [[isolated-singularity|고립 특이점]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(c, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 함수에 의한 집합의 상 $f(S)$는 [[image-and-preimage]]의 것이고, 조밀한 부분집합은 [[dense-subset]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다.

1. (**카소라티–바이어슈트라스 정리**) $a$가 $f$의 진성 특이점이라 하자. 모든 복소수 $w$, 모든 실수 $\varepsilon > 0$, 그리고 $B(a, \delta) \subseteq G$인 모든 실수 $\delta > 0$에 대하여, $0 < |z - a| < \delta$이고
   $$
   |f(z) - w| < \varepsilon
   $$
   인 복소수 $z$가 있다.
2. (상은 조밀하다) $a$가 $f$의 진성 특이점이고 $\delta > 0$이 실수이며 $B(a, \delta) \subseteq G$이면, 상 $f\bigl(B(a, \delta) - \{a\}\bigr) = \{f(z) : 0 < |z - a| < \delta\}$는 $(\mathbb{C}, d)$에서 조밀하다.
3. (역) (1)의 결론이 성립하면, 곧 모든 복소수 $w$, 모든 실수 $\varepsilon > 0$, $B(a, \delta) \subseteq G$인 모든 실수 $\delta > 0$에 대하여 $0 < |z - a| < \delta$이고 $|f(z) - w| < \varepsilon$인 $z$가 있으면, $a$는 $f$의 진성 특이점이다. 따라서 $a$가 $f$의 진성 특이점인 것은 정확히 $B(a, \delta) \subseteq G$인 모든 실수 $\delta > 0$에서 $f\bigl(B(a, \delta) - \{a\}\bigr)$가 조밀할 때이다.
:::

:::english
Isolated singularities, removable singularities, poles, essential singularities and locality are those of the entry on isolated singularities. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and the modulus that of the entry on the modulus. The metric of $\mathbb{C}$ and open balls $B(c, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Images $f(S)$ of sets under functions are those of the entry on images and preimages, and dense subsets are those of the entry on dense subsets, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function.

1. (**Casorati–Weierstrass theorem**) Let $a$ be an essential singularity of $f$. For every complex $w$, every real $\varepsilon > 0$ and every real $\delta > 0$ with $B(a, \delta) \subseteq G$, there is a complex $z$ with $0 < |z - a| < \delta$ and
   $$
   |f(z) - w| < \varepsilon.
   $$
2. (The image is dense) If $a$ is an essential singularity of $f$, $\delta > 0$ is real and $B(a, \delta) \subseteq G$, then the image $f\bigl(B(a, \delta) - \{a\}\bigr) = \{f(z) : 0 < |z - a| < \delta\}$ is dense in $(\mathbb{C}, d)$.
3. (Converse) If the conclusion of (1) holds, that is, for every complex $w$, every real $\varepsilon > 0$ and every real $\delta > 0$ with $B(a, \delta) \subseteq G$ there is a $z$ with $0 < |z - a| < \delta$ and $|f(z) - w| < \varepsilon$, then $a$ is an essential singularity of $f$. Hence $a$ is an essential singularity of $f$ exactly when $f\bigl(B(a, \delta) - \{a\}\bigr)$ is dense for every real $\delta > 0$ with $B(a, \delta) \subseteq G$.
:::

## 직관

제거가능 특이점 가까이에서 $f$의 값은 한 수 근처에 모이고, 극 가까이에서는 모두 커집니다([[divergence-near-a-pole|극 근처에서의 발산]]). 진성 특이점에서는 둘 다 아니라는 것만 정의에서 알 수 있는데, 이 정리는 그보다 훨씬 강한 것을 말합니다. $a$ 둘레의 아무리 작은 원판에서도 $f$는 평면의 모든 점 가까이를 지나갑니다.

증명은 귀류법입니다. $f$의 값이 어떤 점 $w$의 $\varepsilon$-근방을 피한다면 $1/(f - w)$는 크기가 $1/\varepsilon$ 이하라서 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]로 메워집니다. 메운 함수가 $a$에서 $0$이 아니면 $f = w + 1/(\text{메운 함수})$가 $a$에서 메워지고, $0$이면 $f - w$가 영점의 역수가 되어 극입니다. 어느 쪽이든 진성 특이점이 아닙니다.

## 증명

:::idea
귀류법입니다. 값이 $w$의 $\varepsilon$-근방을 피하면 $1/(f - w)$가 유계라서 리만 정리로 메워지고, 메운 함수가 $a$에서 $0$인지 아닌지에 따라 $f$가 극이거나 제거가능 특이점이 됩니다.
:::

:::hint
메운 함수 $K$가 $a$에서 $0$이 아니면 $f = w + 1/K$이고, $0$이면 $K$의 영점의 역수 $1/K = f - w$가 극입니다.
:::

:::proof
**(1)의 증명.** 결론이 거짓이라 합시다. 그러면 복소수 $w$, 실수 $\varepsilon > 0$, $B(a, \delta) \subseteq G$인 실수 $\delta > 0$이 있어 $0 < |z - a| < \delta$인 모든 $z$에서 $|f(z) - w| \ge \varepsilon$입니다. $V = B(a, \delta)$로 두면 $V$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)), $V - \{a\}$도 열린집합이며([[isolated-singularity|고립 특이점]]의 (1)), $V - \{a\}$에서 $f(z) - w \ne 0$입니다. [[complex-derivative|복소 미분]]의 (4)의 (i)과 (5), [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (3)의 (iii)에 의해 $z$에서의 값이 $1/(f(z) - w)$인 함수 $k : V - \{a\} \to \mathbb{C}$는 정칙함수이고, $|k(z)| \le 1/\varepsilon$입니다. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)의 (iii) ⇒ (i)에 의해 $a$는 $k$의 제거가능 특이점이고, 채운 함수를 $K : V \to \mathbb{C}$라 합시다. $z \in V - \{a\}$에서 $K(z) = k(z) \ne 0$입니다.

$K(a) \ne 0$인 경우. $K$는 $V$의 어느 점에서도 $0$이 아니므로 복소 미분의 법칙의 (3)의 (iii)에 의해 $1/K$는 정칙이고, $z$에서의 값이 $w + 1/K(z)$인 함수 $F : V \to \mathbb{C}$도 정칙입니다. $z \in V - \{a\}$에서 $F(z) = w + (f(z) - w) = f(z)$이므로 $a$는 $f|_{V - \{a\}}$의 제거가능 특이점이고, 고립 특이점의 (5)의 (i)에 의해 $f$의 제거가능 특이점입니다. 이것은 $a$가 진성 특이점이라는 것과 어긋납니다.

$K(a) = 0$인 경우. $0 < |z - a| < \delta$에서 $K(z) \ne 0$이므로 [[pole-and-its-order|극과 극의 위수]]의 (3)의 (ii)에 의해 영점 $a$에서 (나)가 성립하고, 그 중복도를 $m$이라 하면 극과 극의 위수의 (3)의 (i)을 $G$ 대신 $V$, $h$ 대신 $K$로 써서 $z$에서의 값이 $1/K(z)$인 함수 $V - \{a\} \to \mathbb{C}$는 $a$를 위수 $m$인 극으로 갖습니다. 이 함수는 $V - \{a\}$에서 $f - w$와 같습니다. 값이 $w$인 상수함수 $V - \{a\} \to \mathbb{C}$는 정칙함수 $V \to \mathbb{C}$의 제한이므로 $a$를 제거가능 특이점으로 갖고(고립 특이점의 (4)의 (i)), 극과 극의 위수의 (5)에 의해 $f|_{V - \{a\}} = (f - w) + w$는 $a$를 위수 $m$인 극으로 갖습니다. 고립 특이점의 (5)의 (ii)에 의해 $a$는 $f$의 극이고, 이것도 $a$가 진성 특이점이라는 것과 어긋납니다.

따라서 결론은 참입니다.

**(2)의 증명.** $S = f\bigl(B(a, \delta) - \{a\}\bigr)$라 합시다. 복소수 $w$와 실수 $r > 0$이 주어지면 (1)을 $\varepsilon = r$로 써서 $0 < |z - a| < \delta$이고 $|f(z) - w| < r$인 $z$를 얻으므로 $f(z) \in B(w, r) \cap S$입니다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 모든 복소수 $w$는 $S$의 폐포에 속하므로 폐포는 $\mathbb{C}$이고, $S$는 조밀합니다.

**(3)의 증명.** (1)의 결론이 성립한다고 합시다. $a$가 $f$의 제거가능 특이점이라면 리만 정리의 (1)의 (i) ⇒ (iii)에 의해 실수 $r > 0$, $M$이 있어 $B(a, r) \subseteq G$이고 $0 < |z - a| < r$에서 $|f(z)| \le M$입니다. $w = |M| + 1$, $\varepsilon = 1$, $\delta = r$로 결론을 쓰면 $0 < |z - a| < r$이고 $|f(z) - w| < 1$인 $z$가 있는데, [[complex-triangle-inequality|삼각부등식]]의 (4)에 의해 $|f(z) - w| \ge |w| - |f(z)| \ge |M| + 1 - M \ge 1$이어서 어긋납니다. $a$가 $f$의 극이라면 [[divergence-near-a-pole|극 근처에서의 발산]]의 (1)을 $M = 1$로 써서 실수 $\delta > 0$이 있어 $B(a, \delta) \subseteq G$이고 $0 < |z - a| < \delta$에서 $|f(z)| > 1$입니다. $w = 0$, $\varepsilon = 1$로 결론을 쓰면 $0 < |z - a| < \delta$이고 $|f(z)| < 1$인 $z$가 있어 어긋납니다. 따라서 $a$는 진성 특이점입니다.

마지막 문장의 ⇒ 방향은 (2)이고, ⇐ 방향은 조밀하다는 것에서 거리공간의 폐포의 (1)로 $B(w, \varepsilon) \cap f\bigl(B(a, \delta) - \{a\}\bigr) \ne \emptyset$을 얻어 방금 보인 것을 쓰면 됩니다.
:::

## 예시와 반례

:::example[$\exp(1/z)$가 빠뜨리는 값]
$z \ne 0$에서 $f(z) = \exp(1/z)$로 정한 정칙함수 $f : \mathbb{C} - \{0\} \to \mathbb{C}$는 $0$을 진성 특이점으로 갖습니다([[divergence-near-a-pole|극 근처에서의 발산]]의 반례). (2)는 $0$ 둘레의 구멍 뚫린 원판의 상이 조밀하다는 것이지만, 이 함수에서는 상을 정확히 구할 수 있습니다. 실수 $\delta > 0$에 대하여
$$
f\bigl(B(0, \delta) - \{0\}\bigr) = \mathbb{C} - \{0\}
$$
입니다.

$\exp$의 값은 $0$이 아니므로([[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)) $0$은 상에 들지 않습니다. $w \ne 0$이 주어지면 복소 지수함수의 상의 (1)에 의해 $\exp(\zeta) = w$인 복소수 $\zeta$가 있습니다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $(|\zeta| + 1/\delta)/(2\pi) < k$인 자연수 $k$를 잡고 $u = \zeta + 2\pi i k$로 둡시다. [[complex-triangle-inequality|삼각부등식]]의 (4)에 의해 $|u| \ge 2\pi k - |\zeta| > 1/\delta > 0$이므로 $u \ne 0$이고, $z = 1/u$는 $0 < |z| = 1/|u| < \delta$를 만족합니다. 복소 지수함수의 상의 (3)에 의해 $\exp(u) = \exp(\zeta)$이므로 $f(z) = \exp(u) = w$입니다.

예를 들어 $w = 1$, $\delta = 1/10$이면 $\zeta = 0$, $k = 2$로 $z = 1/(4\pi i)$이고 $|z| = 1/(4\pi) < 1/10$이며 $f(z) = \exp(4\pi i) = 1$입니다.
:::

:::counterexample[$1/z$가 피하는 원판]
$z \ne 0$에서 $f(z) = 1/z$로 정하면 $0$은 $f$의 극입니다([[isolated-singularity|고립 특이점]]의 예시). 실수 $\delta > 0$에 대하여 $0 < |z| < \delta$이면 $|f(z)| = 1/|z| > 1/\delta$이므로, $w = 0$, $\varepsilon = 1/\delta$에 대해 $|f(z) - w| < \varepsilon$인 $z$가 없습니다. 곧 $f\bigl(B(0, \delta) - \{0\}\bigr)$는 원판 $B(0, 1/\delta)$와 만나지 않아 조밀하지 않습니다. (1)에서 $a$가 진성 특이점이라는 가정은 극으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[진성 특이점 둘레에서 $|f|$는 $1$보다 작은 값과 큰 값을 모두 갖는가?]
그렇습니다. $B(a, \delta) \subseteq G$인 실수 $\delta > 0$에 대하여 (1)을 $w = 0$, $\varepsilon = 1$로 쓰면 $0 < |z - a| < \delta$이고 $|f(z)| < 1$인 $z$가 있고, $w = 3$, $\varepsilon = 1$로 쓰면 $|f(z') - 3| < 1$인 $z'$이 있어 [[complex-triangle-inequality|삼각부등식]]의 (4)에 의해 $|f(z')| > 3 - 1 = 2 > 1$입니다.
:::

:::check[$a$가 $f$의 진성 특이점이면 $f^2$의 특이점 $a$는 어떤 종류인가?]
진성 특이점입니다. $f^2$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 정칙함수입니다. [[divergence-near-a-pole|극 근처에서의 발산]]의 (2)로 따집니다. $a$가 $f^2$의 제거가능 특이점이라면 $a$ 가까이에서 $|f(z)|^2 \le M$이고, 그러면 $|f(z)| \le |M| + 1$입니다($|f(z)| > |M| + 1 \ge 1$이면 $|f(z)|^2 > |f(z)| > M$). 그래서 $f$가 $a$ 가까이에서 유계라 $a$는 $f$의 제거가능 특이점이 됩니다. $a$가 $f^2$의 극이라면 실수 $M$마다 $(|M| + 1)^2 < |f(z)|^2$가 $a$ 가까이에서 성립하고, [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $|M| + 1 < |f(z)|$이므로 $a$는 $f$의 극이 됩니다. 둘 다 가정과 어긋납니다.
:::
