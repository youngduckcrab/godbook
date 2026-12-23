---
title: 원의 회전
title_en: Rotations of the Circle
aliases: [원 위의 회전, 유리수 회전, 무리수 회전, circle rotation, rotation of the circle, rational rotation, irrational rotation]
kind: theorem
field: dynamical-systems
msc: ["37E10", "37B05"]
level: undergrad
summary: 원 위의 모든 점을 한 바퀴의 α 배만큼 돌리는 함수를 정하고 그 반복을 다룬다. α 가 분모 q 인 기약분수이면 모든 점이 주기 q 인 점이고, α 가 무리수이면 주기점이 하나도 없다. 회전은 거리를 바꾸지 않으므로 어떤 α 에서도 초깃값에 민감하지 않고 혼돈도 아니다. ℝ/ℤ 와, 두 끝을 붙인 구간에서 본 회전의 모습도 적는다.
requires: [injective-surjective-bijective, inverse-function, function-composition, mathematical-induction, greatest-common-divisor, coprime-divides-product, rational-and-irrational-numbers, floor-function, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, addition-law-of-complex-exponential, unit-circle-parametrization, continuity-in-metric-spaces, composition-of-continuous-maps, homeomorphism, circle-from-interval, real-line-mod-integers, iterates-of-a-map, periodic-point-of-a-map, topological-conjugacy, devaney-chaos]
proof: full
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "2.1.5소절 Transitivity vs. mixing – summary theorems, Definition 2.22 (p.20); 2.3절 Sensitivity to initial conditions (p.32); 3.2절 끝의 Remarks on graph maps (p.41)"
    checked: original
    note: "출처는 원을 ℝ/ℤ 로 두고 회전을 'x + α mod 1' 로 정한다. 이 항목은 원을 절댓값이 1 인 복소수의 집합 𝕋 로 두고, ℝ/ℤ 와의 관계를 (6)에 적는다. 출처는 α 가 기약분수 p/q 이면 모든 점이 주기 q 이고 q 번 반복이 항등함수라는 것을 'it is clear' 라 하고, α 가 무리수이면 주기점이 없다고 적는다. 이것이 (4)와 (5)이고, 증명은 이 사이트가 썼다. p.32 는 회전이 민감하지 않다는 것을 까닭 없이 쓴다('Since a rotation is not sensitive'). p.41 은 원의 1/n 바퀴 회전을 모든 점이 주기 n 인 예로 든다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C Ergodic theory, (C.1)–(C.4) (p.227)"
    checked: original
    note: "출처는 원 {z ∈ ℂ : |z| = 1} 위의 회전을 z 에 exp(iα) 를 곱하는 함수로 정한다. 출처의 α 는 라디안으로 잰 각이라 이 항목의 2πα 에 해당한다. 반례 '각을 두 배로 하는 사상'은 출처 (C.4)의 z 를 zᵖ 로 보내는 함수에서 p = 2 인 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
절댓값이 $1$인 복소수의 집합 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, $\mathbb{T}$에는 거리 $d(z, w) = |z - w|$를 준다. 실수 $t$에서의 값이 $e(t) = \exp(2\pi i t)$인 함수 $e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 이 항목의 (1)에 의해 $e$는 연속인 전사이고, $e(s) = e(t)$인 것은 정확히 $s - t \in \mathbb{Z}$일 때이다. 반복 $f^n$과 궤도, 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기 $n$인 점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]], 위상 켤레는 [[topological-conjugacy|위상 켤레]], 초깃값에 민감하다는 것과 혼돈은 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 것이다. $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 값이다.

**원의 회전.** $\alpha$를 실수라 하자. $\mathbb{T}$는 곱셈군이고 $e(\alpha) \in \mathbb{T}$이므로, $z \in \mathbb{T}$에서의 값이
$$
\operatorname{rot}_\alpha(z) = e(\alpha)\,z
$$
인 함수 $\operatorname{rot}_\alpha : \mathbb{T} \to \mathbb{T}$가 있다. 이것을 $\alpha$만큼의 **회전**(rotation)이라 한다. $\alpha$는 한 바퀴를 $1$로 세는 수이다. $\alpha$가 유리수이면 **유리수 회전**, 무리수이면 **무리수 회전**(irrational rotation)이라 한다.

다음이 성립한다. 아래에서 $\alpha$, $\beta$, $x$는 실수이다.

1. (합성과 반복) $\operatorname{rot}_\alpha(e(x)) = e(x + \alpha)$이다. $\operatorname{rot}_0 = i_{\mathbb{T}}$이고 $\operatorname{rot}_\alpha \circ \operatorname{rot}_\beta = \operatorname{rot}_{\alpha + \beta}$이다. $0$ 이상인 모든 정수 $n$에서 $\operatorname{rot}_\alpha^n = \operatorname{rot}_{n\alpha}$이고, 따라서 $\operatorname{rot}_\alpha^n(e(x)) = e(x + n\alpha)$이다.
2. (거리를 보존하는 위상동형사상) 모든 $z, w \in \mathbb{T}$에서 $d(\operatorname{rot}_\alpha(z), \operatorname{rot}_\alpha(w)) = d(z, w)$이다. $\operatorname{rot}_\alpha$는 위상동형사상이고 역함수는 $\operatorname{rot}_{-\alpha}$이다.
3. (같은 회전과 고정점) $\operatorname{rot}_\alpha = \operatorname{rot}_\beta$인 것은 정확히 $\alpha - \beta \in \mathbb{Z}$일 때이다. $\operatorname{rot}_\alpha$가 고정점을 갖는 것은 정확히 $\alpha \in \mathbb{Z}$일 때이고, 이때 $\operatorname{rot}_\alpha = i_{\mathbb{T}}$이다.
4. (유리수 회전) $\alpha = \dfrac{p}{q}$이고 $p$, $q$는 $q \ge 1$, $\gcd(p, q) = 1$인 정수라 하자. $\mathbb{T}$의 모든 점은 $\operatorname{rot}_\alpha$의 주기 $q$인 점이고, $\operatorname{rot}_\alpha^q = i_{\mathbb{T}}$이다.
5. (무리수 회전과 민감성) $\alpha$가 무리수이면 $\operatorname{rot}_\alpha$에는 주기점이 없고, 모든 점의 궤도는 무한집합이다. $\alpha$가 유리수이든 무리수이든 $\operatorname{rot}_\alpha$는 초깃값에 민감하지 않고, 데바니의 뜻으로 혼돈이 아니다.
6. (다른 모습의 원에서)
   - (i) $\bar e : \mathbb{R}/\mathbb{Z} \to \mathbb{T}$를 [[real-line-mod-integers|몫공간 ℝ/ℤ 와 원 𝕋]]의 (3)의 위상동형사상이라 하자. 모든 실수 $x$에서 $x + \mathbb{Z}$를 $(x + \alpha) + \mathbb{Z}$로 보내는 함수 $\mathbb{R}/\mathbb{Z} \to \mathbb{R}/\mathbb{Z}$가 정확히 하나 있고, 연속이다. $\bar e$는 이 함수를 $\operatorname{rot}_\alpha$로 옮기는 위상 켤레이다.
   - (ii) $x \in [0, 1]$이고 $y = x + \alpha - \lfloor x + \alpha \rfloor$이면 $0 \le y < 1$이고 $\operatorname{rot}_\alpha(e(x)) = e(y)$이다. $0 \le y < 1$인 $y$ 가운데 이 등식이 성립하는 것은 이것뿐이다.
   - (iii) $z$를 $\overline{z}$로 보내는 함수 $\mathbb{T} \to \mathbb{T}$는 $\operatorname{rot}_\alpha$를 $\operatorname{rot}_{-\alpha}$로 옮기는 위상 켤레이다.
:::

:::english
The set $\mathbb{T}$ of complex numbers of absolute value $1$ is as in the entry on the parametrization of the circle, and it carries the metric $d(z, w) = |z - w|$. The function $e : \mathbb{R} \to \mathbb{T}$ whose value at a real number $t$ is $e(t) = \exp(2\pi i t)$ is as in the entry on the circle obtained by joining the endpoints of a closed interval. By (1) of that entry, $e$ is continuous and surjective, and $e(s) = e(t)$ exactly when $s - t \in \mathbb{Z}$. The iterates $f^n$, orbits and fixed points, points of period $n$, topological conjugacy, sensitive dependence on initial conditions and chaos are as in the corresponding entries, and $\lfloor x \rfloor$ is the floor of $x$.

**Rotations of the circle.** Let $\alpha$ be a real number. Since $\mathbb{T}$ is a multiplicative group and $e(\alpha) \in \mathbb{T}$, there is a function $\operatorname{rot}_\alpha : \mathbb{T} \to \mathbb{T}$ whose value at $z \in \mathbb{T}$ is
$$
\operatorname{rot}_\alpha(z) = e(\alpha)\,z.
$$
It is called the **rotation** by $\alpha$. The number $\alpha$ counts a full turn as $1$. The rotation is called a **rational rotation** if $\alpha$ is rational and an **irrational rotation** if $\alpha$ is irrational.

The following hold. Below, $\alpha$, $\beta$, $x$ are real numbers.

1. (Composition and iteration) We have $\operatorname{rot}_\alpha(e(x)) = e(x + \alpha)$. Moreover $\operatorname{rot}_0 = i_{\mathbb{T}}$ and $\operatorname{rot}_\alpha \circ \operatorname{rot}_\beta = \operatorname{rot}_{\alpha + \beta}$. For every integer $n \ge 0$ we have $\operatorname{rot}_\alpha^n = \operatorname{rot}_{n\alpha}$, and hence $\operatorname{rot}_\alpha^n(e(x)) = e(x + n\alpha)$.
2. (A distance-preserving homeomorphism) For all $z, w \in \mathbb{T}$, $d(\operatorname{rot}_\alpha(z), \operatorname{rot}_\alpha(w)) = d(z, w)$. The map $\operatorname{rot}_\alpha$ is a homeomorphism with inverse $\operatorname{rot}_{-\alpha}$.
3. (Equal rotations and fixed points) We have $\operatorname{rot}_\alpha = \operatorname{rot}_\beta$ exactly when $\alpha - \beta \in \mathbb{Z}$. The map $\operatorname{rot}_\alpha$ has a fixed point exactly when $\alpha \in \mathbb{Z}$, and then $\operatorname{rot}_\alpha = i_{\mathbb{T}}$.
4. (Rational rotations) Let $\alpha = \dfrac{p}{q}$, where $p$, $q$ are integers with $q \ge 1$ and $\gcd(p, q) = 1$. Every point of $\mathbb{T}$ is a point of period $q$ of $\operatorname{rot}_\alpha$, and $\operatorname{rot}_\alpha^q = i_{\mathbb{T}}$.
5. (Irrational rotations and sensitivity) If $\alpha$ is irrational, then $\operatorname{rot}_\alpha$ has no periodic points, and the orbit of every point is infinite. Whether $\alpha$ is rational or irrational, $\operatorname{rot}_\alpha$ does not have sensitive dependence on initial conditions and is not chaotic in the sense of Devaney.
6. (On other models of the circle)
   - (i) Let $\bar e : \mathbb{R}/\mathbb{Z} \to \mathbb{T}$ be the homeomorphism of (3) of the entry on the quotient space $\mathbb{R}/\mathbb{Z}$ and the circle. There is exactly one function $\mathbb{R}/\mathbb{Z} \to \mathbb{R}/\mathbb{Z}$ sending $x + \mathbb{Z}$ to $(x + \alpha) + \mathbb{Z}$ for every real $x$, and it is continuous. The map $\bar e$ is a topological conjugacy carrying this function to $\operatorname{rot}_\alpha$.
   - (ii) If $x \in [0, 1]$ and $y = x + \alpha - \lfloor x + \alpha \rfloor$, then $0 \le y < 1$ and $\operatorname{rot}_\alpha(e(x)) = e(y)$. This is the only $y$ with $0 \le y < 1$ for which the equation holds.
   - (iii) The function $\mathbb{T} \to \mathbb{T}$ sending $z$ to $\overline{z}$ is a topological conjugacy carrying $\operatorname{rot}_\alpha$ to $\operatorname{rot}_{-\alpha}$.
:::

## 직관

둘레의 길이가 $1$인 원형 트랙을 떠올려 봅시다. $\operatorname{rot}_\alpha$는 트랙 위의 모든 점을 같은 쪽으로 $\alpha$만큼 옮깁니다. $e(x)$는 출발선에서 $x$만큼 간 자리이고, 온 바퀴를 몇 번 더 돌았는지는 자리에 남지 않습니다. 그래서 $\frac{1}{4}$만큼 가는 것과 $\frac{5}{4}$만큼 가는 것, 뒤로 $\frac{3}{4}$만큼 가는 것이 모두 같은 회전입니다.

이 함수를 거듭 적용하는 일은 덧셈일 뿐입니다. $n$걸음 뒤의 자리는 $x + n\alpha$입니다. 제자리로 돌아왔다는 것은 $n\alpha$가 온 바퀴의 수, 곧 정수라는 뜻이고, 어디에서 출발했는지는 이 조건에 나타나지 않습니다. 그래서 한 점이 $q$걸음 만에 돌아오면 모든 점이 $q$걸음 만에 돌아옵니다. 구간 사상에서는 주기점과 그렇지 않은 점이 섞여 있는 일이 흔했지만, 회전에서는 모든 점이 주기점이거나 하나도 주기점이 아닙니다.

회전은 원판을 통째로 돌리는 일이라 두 점 사이의 거리를 바꾸지 않습니다. 가까이에서 출발한 두 점은 언제까지나 그만큼만 떨어져 있습니다. 출발점을 조금 잘못 재어도 먼 뒤의 자리를 똑같이 조금만 잘못 압니다. 앞 단원의 이동 사상이나 텐트 사상과 정반대의 모습입니다.

## 증명

:::idea
$e(x + y) = e(x)e(y)$이므로 회전을 되풀이하는 일은 실수에 $\alpha$를 거듭 더하는 일이다. 주기에 관한 물음은 $n\alpha$가 정수인지를 묻는 것이 되고, 거리에 관한 것은 $|e(\alpha)| = 1$에서 나온다.
:::

:::hint
$\operatorname{rot}_\alpha^n(e(x)) = e(x)$인 것은 정확히 언제인가? $e(s) = e(t)$가 되는 조건을 쓴다.
:::

:::hint
$n \cdot \frac{p}{q}$가 정수이면 $q$는 $np$를 나눈다. $p$와 $q$는 서로소이다.
:::

:::proof
**1의 증명.** [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 모든 실수 $s$, $t$에서
$$
\begin{aligned}
e(s + t) &= \exp(2\pi i s + 2\pi i t) \\
&= e(s)\,e(t)
\end{aligned}
$$
이다. 따라서 $\operatorname{rot}_\alpha(e(x)) = e(\alpha)e(x) = e(x + \alpha)$이다. $e(0) = 1$이므로 $\operatorname{rot}_0 = i_{\mathbb{T}}$이다. 또 $z \in \mathbb{T}$이면 $e(\alpha)(e(\beta)z) = e(\alpha + \beta)z$이므로 $\operatorname{rot}_\alpha \circ \operatorname{rot}_\beta = \operatorname{rot}_{\alpha + \beta}$이다.

$\operatorname{rot}_\alpha^n = \operatorname{rot}_{n\alpha}$를 $n$에 대한 [[mathematical-induction|귀납]]으로 보인다. $n = 0$이면 두 쪽이 모두 $i_{\mathbb{T}}$이다. $n$에서 성립하면
$$
\begin{aligned}
\operatorname{rot}_\alpha^{n+1} &= \operatorname{rot}_\alpha \circ \operatorname{rot}_{n\alpha} \\
&= \operatorname{rot}_{(n+1)\alpha}
\end{aligned}
$$
이다. 마지막 등식은 첫 등식을 $n\alpha$에 쓴 것이다.

**2의 증명.** [[complex-plane-as-metric-space|복소평면의 거리]]의 (5)에 의해 $d(e(\alpha)z, e(\alpha)w) = |e(\alpha)|\,d(z, w)$이고 $|e(\alpha)| = 1$이다. 그러므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)과 (2)에서 $\delta = \varepsilon$으로 두면 $\operatorname{rot}_\alpha$는 연속이다. $\operatorname{rot}_{-\alpha}$도 연속이다. (1)에 의해 $\operatorname{rot}_\alpha \circ \operatorname{rot}_{-\alpha}$와 $\operatorname{rot}_{-\alpha} \circ \operatorname{rot}_\alpha$는 $\operatorname{rot}_0 = i_{\mathbb{T}}$이므로, [[homeomorphism|위상동형사상]]의 (5)에 의해 $\operatorname{rot}_\alpha$는 위상동형사상이고 역함수는 $\operatorname{rot}_{-\alpha}$이다.

**3의 증명.** $\operatorname{rot}_\alpha = \operatorname{rot}_\beta$이면 $1$에서의 값을 비교하여 $e(\alpha) = e(\beta)$이고, 거꾸로 $e(\alpha) = e(\beta)$이면 두 회전은 정의에 의해 같다. $e(\alpha) = e(\beta)$인 것은 정확히 $\alpha - \beta \in \mathbb{Z}$일 때이다. $z \in \mathbb{T}$가 고정점이면 $e(\alpha)z = z$이고, $z \ne 0$이므로 $e(\alpha) = 1 = e(0)$, 곧 $\alpha \in \mathbb{Z}$이다. $\alpha \in \mathbb{Z}$이면 앞의 판정을 $\beta = 0$에 써서 $\operatorname{rot}_\alpha = \operatorname{rot}_0 = i_{\mathbb{T}}$이고, 모든 점이 고정점이다.

**4의 증명.** $z \in \mathbb{T}$이고 $n$이 자연수라 하자. (1)에 의해 $\operatorname{rot}_\alpha^n = \operatorname{rot}_{n\alpha}$이므로, (3)에 의해 $\operatorname{rot}_\alpha^n(z) = z$인 것은 정확히 $n\alpha = \frac{np}{q}$가 정수일 때, 곧 $q \mid np$일 때이다. $\gcd(q, p) = 1$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수]]의 정리에 의해 이것은 $q \mid n$과 같은 말이다. $q$의 배수인 자연수 가운데 가장 작은 것은 $q$이므로 $z$의 가장 작은 주기는 $q$이다. $\operatorname{rot}_\alpha^q = \operatorname{rot}_p = i_{\mathbb{T}}$이다.

**5의 증명.** $\alpha$가 무리수이면 모든 자연수 $n$에서 $n\alpha$는 정수가 아니다. $n\alpha$가 정수 $m$이면 $\alpha = \frac{m}{n}$이 유리수이기 때문이다. (3)에 의해 $\operatorname{rot}_\alpha^n = \operatorname{rot}_{n\alpha}$에는 고정점이 없으므로 $\operatorname{rot}_\alpha$에는 주기점이 없다. (2)에 의해 $\operatorname{rot}_\alpha$는 단사이므로 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (7)에 의해 모든 점의 궤도는 무한집합이다.

이제 $\alpha$를 아무 실수라 하고 $\delta > 0$이라 하자. $z = 1$, $\varepsilon = \delta$로 두자. $w \in \mathbb{T}$가 $d(z, w) < \varepsilon$이면, (1)과 (2)에 의해 $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
d(\operatorname{rot}_\alpha^n(z), \operatorname{rot}_\alpha^n(w)) &= d(z, w) \\
&< \delta
\end{aligned}
$$
이다. 따라서 $\delta$는 민감 상수가 아니다. $\delta$는 아무 양수였으므로 $\operatorname{rot}_\alpha$는 초깃값에 민감하지 않고, [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 (1)에 의해 혼돈이 아니다.

**6의 증명.** (i) $t = \bar e^{-1} \circ \operatorname{rot}_\alpha \circ \bar e$로 두자. (2)와 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $t$는 연속이다. $\bar e(x + \mathbb{Z}) = e(x)$이고 $\operatorname{rot}_\alpha(e(x)) = e(x + \alpha) = \bar e((x + \alpha) + \mathbb{Z})$이므로 $t(x + \mathbb{Z}) = (x + \alpha) + \mathbb{Z}$이다. $\mathbb{R}/\mathbb{Z}$의 원소는 모두 $x + \mathbb{Z}$ 꼴이므로 이런 함수는 하나뿐이다. $\bar e \circ t = \operatorname{rot}_\alpha \circ \bar e$이므로 $\bar e$는 $t$를 $\operatorname{rot}_\alpha$로 옮기는 위상 켤레이다.

(ii) 바닥 함수의 (3)에 의해 $0 \le y < 1$이다. $y$와 $x + \alpha$의 차는 정수이므로 $e(y) = e(x + \alpha) = \operatorname{rot}_\alpha(e(x))$이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iii)에 의해 $e$를 $[0, 1)$로 제한한 것은 단사이므로 이런 $y$는 하나뿐이다.

(iii) [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $z \in \mathbb{T}$이면 $\overline{z} = z^{-1} \in \mathbb{T}$이므로 이 함수 $h$는 $\mathbb{T}$에서 $\mathbb{T}$로의 함수이다. 복소평면의 거리의 (5)에 의해 $h$는 거리를 보존하므로 연속이고, $h \circ h = i_{\mathbb{T}}$이므로 [[homeomorphism|위상동형사상]]의 (5)에 의해 위상동형사상이다. $\overline{e(\alpha)} = e(\alpha)^{-1}$이고 $e(\alpha)e(-\alpha) = e(0) = 1$이므로 $\overline{e(\alpha)} = e(-\alpha)$이다. [[complex-conjugate|켤레복소수]]의 (2)에 의해
$$
\begin{aligned}
h(\operatorname{rot}_\alpha(z)) &= \overline{e(\alpha)}\,\overline{z} \\
&= \operatorname{rot}_{-\alpha}(h(z))
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[i 를 곱하는 회전]
$\alpha = \frac14$이면 $e(\alpha) = i$이고 $\operatorname{rot}_{1/4}(z) = iz$입니다. $1$의 궤도는 $\{1, i, -1, -i\}$이고, 다른 점의 궤도도 네 점으로 된 정사각형입니다. $\alpha = \frac24$이면 분모가 $4$이지만 기약분수로 쓰면 $\frac12$이므로 모든 점의 가장 작은 주기는 $2$이고, $\operatorname{rot}_{1/2}(z) = -z$입니다. $\alpha = -\frac34$는 $\frac14$과의 차가 정수이므로 $\operatorname{rot}_{1/4}$과 같은 함수입니다.
:::

:::example[구간에서 본 회전의 그래프]
$\alpha = 0.3$일 때 (6)의 (ii)는 $[0, 1)$의 점 $x$를 $x < 0.7$이면 $x + 0.3$으로, $x \ge 0.7$이면 $x - 0.7$로 보냅니다. $0.69$는 $0.99$로 가고 $0.7$은 $0$으로 갑니다. 그래프는 $0.7$에서 끊어져 보이지만, $e(0.99)$와 $e(0) = 1$은 원 위에서 가까운 점입니다. 끊어진 것은 회전이 아니라 원을 한 점에서 잘라 펴 놓은 그림입니다.
:::

:::counterexample[각을 두 배로 하는 사상]
$f : \mathbb{T} \to \mathbb{T}$를 $f(z) = z^2$으로 정하면 $f(e(x)) = e(2x)$이고 $f^n(e(x)) = e(2^n x)$입니다. $1$은 고정점이지만 $f$는 항등함수가 아니고, $e\left(\frac13\right)$은 $e\left(\frac23\right)$로, $e\left(\frac23\right)$는 $e\left(\frac43\right) = e\left(\frac13\right)$로 가므로 주기 $2$인 점입니다. (3), (4)와 달리 점마다 사정이 다릅니다. 거리도 지키지 않습니다. $e\left(\frac{1}{2^{n+1}}\right)$은 $n$이 크면 $1$에 얼마든지 가깝지만 $n$걸음 뒤에는 $e\left(\frac12\right) = -1$이 되어 $1$에서 $2$만큼 떨어집니다. (2)에서 거리가 지켜지는 것은 절댓값이 $1$인 같은 수 $e(\alpha)$를 모든 점에 곱하기 때문입니다.
:::

## 확인 질문

:::check[뒤로 도는 회전의 주기]
$\alpha = -\frac{6}{15}$일 때 $\operatorname{rot}_\alpha$의 모든 점의 가장 작은 주기는 얼마이고, $1$은 세 걸음 뒤에 $e(y)$($0 \le y < 1$)의 어느 $y$에 있을까요?

---

기약분수로 쓰면 $\alpha = \frac{-2}{5}$이므로 (4)에 의해 주기는 $5$입니다. 세 걸음 뒤에는 $e\left(-\frac65\right)$에 있고, $-\frac65 - \left\lfloor -\frac65 \right\rfloor = -\frac65 + 2 = \frac45$이므로 $y = \frac45$입니다.
:::

:::check[민감하지 않은 함수와 거리를 보존하는 함수]
초깃값에 민감하지 않은 연속함수는 모두 거리를 보존할까요?

---

아닙니다. $[0, 1]$ 위의 $f(x) = \frac{x}{2}$는 두 점 사이의 거리를 걸음마다 절반으로 줄입니다. $|f^n(x) - f^n(y)| \le |x - y|$이므로 (5)와 같은 논법으로 민감하지 않지만 거리를 보존하지 않습니다. (5)의 증명에서 쓰인 것은 거리가 늘어나지 않는다는 것뿐입니다.
:::
