---
title: 기본 영역 사이의 쌍정칙 함수
title_en: Biholomorphic Maps between Standard Regions
aliases: [기본 영역의 등각사상, 띠와 원판, 반원판과 원판, conformal maps of standard domains, circular lune]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "띠, 제1사분면, 위쪽 반원판, 0 과 음의 실수를 뺀 평면, 부채꼴, 두 원이 만나 생기는 초승달을 단위 원판으로 보내는 쌍정칙 함수와 그 역함수를 식으로 적는다. 경계에서 같은 식이 어떤 값을 갖는지, 단위원의 어느 점이 빠지는지도 셈한다."
requires: [biholomorphic-function, elementary-biholomorphic-maps, cayley-transform, moebius-transformation, extended-complex-plane, generalized-circle, moebius-transformations-preserve-circles, disk-automorphisms, principal-logarithm, right-half-plane, upper-half-plane, complex-derivative, complex-derivative-rules, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, polar-form, unit-circle-parametrization, definition-of-pi, periodicity-of-trigonometric-functions, open-set-in-metric-space, power-of-a-complex-number, complex-number, complex-field, complex-conjugate, modulus-of-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3.1 소절, Exercise 6.3.1, Exercise 6.3.2, Remark 6.3.3 (p.158), 2.2.3 소절의 Exercise 2.2.15–2.2.19 (p.37)"
    checked: original
    note: "Exercise 6.3.2 가 띠, 제1사분면, 위쪽 반원판에서 주어진 점을 0 으로 보내고 그 미분계수가 양수인 쌍정칙 함수를 찾게 하는 문제이고, (1), (2), (3)의 영역과 점은 이 문제의 것이다. 반원판은 케일리 변환의 역함수에서 시작하라는 귀띔이 있다. Exercise 2.2.15 는 띠 0 < Im z < π 를 상반평면과 원판으로 보내는 문제, Exercise 2.2.19 는 제1사분면과 단위 원판의 교집합 위의 두 함수를 합성으로 보는 문제이다. Exercise 2.2.18 은 서로 접하는 두 닫힌 원판을 뺀 평면을 1/z 로 옮기는 문제로 '접하는 두 원 사이'와 가까운 발상이다. (7)은 Exercise 6.3.1 의 하나뿐이라는 말이고, 경계까지 이어지는지에 대한 이야기는 Remark 6.3.3 에 있다."
  - ref: beck-first-course-complex-analysis
    loc: "연습문제 source/exercises-chap3.ptx:326–353, :354–360"
    checked: original
    note: "원판, 제1사분면, 띠 0 < x < 1 의 뫼비우스 변환에 의한 상을 묻는 문제이다. 둘째 물음, 곧 제1사분면의 (z − i)/(z + i) 에 의한 상은 '케일리 변환 한 번으로 멈추기'와 짝이 된다. :354–360 은 단위 원판을 반평면 x + y > 0 으로 보내는 뫼비우스 변환을 찾게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍정칙 함수와 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], $\operatorname{Strip}(\alpha, \beta)$와 $\operatorname{Sect}(\alpha, \beta)$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 것이고, 케일리 변환 $\operatorname{Cay}$는 [[cayley-transform|케일리 변환]]의 것이다. $\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]], $\mathbb{H}_0$과 $\mathfrak{H}$는 [[right-half-plane|오른쪽 반평면]]과 [[upper-half-plane|상반평면]], $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. $\jmath(z) = [z : 1]$과 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]], $\mathbb{P}^1(\mathbb{C})$의 원과 그 쪽은 [[generalized-circle|ℙ¹(ℂ) 의 원]]의 것이다. $\exp$는 [[complex-exponential-function]], 거듭제곱은 [[power-of-a-complex-number]], 원주율은 [[definition-of-pi|원주율]], 미분계수는 [[complex-derivative|복소 미분]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 복소수는 [[complex-number]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

$w \in \Omega$이면 $\sqrt{w}$로 $\exp\bigl(\tfrac{1}{2}\operatorname{Log} w\bigr)$를 나타낸다(이 항목 안에서만 쓴다). $(\sqrt{w})^2 = w$이고 $0 < \operatorname{Re}\sqrt{w}$이다.

다음이 성립한다. "$X$에서 $Y$로의 쌍정칙 함수를 준다"는 말의 뜻은 기본 함수가 주는 쌍정칙 함수에서와 같다.

1. (**띠**)
   $$
   f(z) = \frac{\exp(\pi z/2) - 1}{\exp(\pi z/2) + 1}
   $$
   은 $\operatorname{Strip}(-1, 1)$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $f(0) = 0$, $f'(0) = \pi/4$이고, 역함수의 값은 $\dfrac{2}{\pi}\operatorname{Log}\dfrac{1 + w}{1 - w}$이다.
2. (**제1사분면**) $p = (1 + i)/\sqrt{2}$라 하자.
   $$
   f(z) = p\,\frac{z^2 - i}{z^2 + i}
   $$
   는 제1사분면 $\operatorname{Sect}(0, \pi/2)$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $f(p) = 0$, $f'(p) = 1$이고, 역함수의 값은 $w_1 = \overline{p}w$로 두어 $\sqrt{i(1 + w_1)/(1 - w_1)}$이다.
3. (**위쪽 반원판**) $D^+ = \{z \in \mathbb{D} : 0 < \operatorname{Im} z\}$, $p = (\sqrt{2} - 1)i$라 하자.
   $$
   \begin{aligned}
   f(z) &= \operatorname{Cay}\Bigl(\Bigl(\frac{1 + z}{1 - z}\Bigr)^2\Bigr) \\
   &= \frac{(1 + z)^2 - i(1 - z)^2}{(1 + z)^2 + i(1 - z)^2}
   \end{aligned}
   $$
   은 $D^+$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $f(p) = 0$, $f'(p) = 1 + \sqrt{2}/2$이고, 역함수의 값은 $s = \sqrt{i(1 + w)/(1 - w)}$로 두어 $(s - 1)/(s + 1)$이다. $((1 + z)/(1 - z))^2$은 $D^+$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.
4. (**0 과 음의 실수를 뺀 평면**)
   $$
   f(z) = \frac{\sqrt{z} - 1}{\sqrt{z} + 1}
   $$
   은 $\Omega$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $f(1) = 0$, $f'(1) = 1/4$이고, 역함수의 값은 $\Bigl(\dfrac{1 + w}{1 - w}\Bigr)^2$이다.
5. (**부채꼴**) $\alpha < \beta$가 실수이고 $\beta - \alpha \le 2\pi$라 하자. $c = (\alpha + \beta)/2$, $\kappa = \pi/(\beta - \alpha)$로 두면
   $$
   \psi(z) = \exp\bigl(\kappa\operatorname{Log}(\exp(-ci)\,z)\bigr)
   $$
   는 $\operatorname{Sect}(\alpha, \beta)$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고, 역함수의 값은 $\exp\bigl(ci + \tfrac{1}{\kappa}\operatorname{Log} s\bigr)$이다. 따라서 $(\psi(z) - 1)/(\psi(z) + 1)$은 $\operatorname{Sect}(\alpha, \beta)$에서 $\mathbb{D}$로의 쌍정칙 함수를 주고, $\exp(ci)$를 $0$으로 보낸다. $\kappa$가 자연수이면 $\psi(z) = (\exp(-ci)z)^{\kappa}$이다.
6. (**초승달**) $E_1$, $E_2$가 $\mathbb{P}^1(\mathbb{C})$의 서로 다른 원이고 $a \ne b$인 복소수 $a$, $b$에 대하여 $\jmath(a)$, $\jmath(b)$가 둘 다에 속한다고 하자. $S_1$, $S_2$가 각각 $E_1$, $E_2$의 한쪽이고 $[1 : 0] \notin S_1 \cap S_2$이면
   $$
   G = \{z \in \mathbb{C} : \jmath(z) \in S_1 \cap S_2\}
   $$
   는 공집합이 아닌 열린집합이다. $b \notin G$이고, $0 < \beta - \alpha < \pi$인 실수 $\alpha$, $\beta$가 있어 $(z - a)/(z - b)$는 $G$에서 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수를 준다. 따라서 (5)에 의해 $G$는 $\mathbb{D}$와 쌍정칙이다.
7. (하나뿐인 까닭) $G$가 열린집합이고 $p \in G$이며, $f_1$, $f_2 : G \to \mathbb{D}$가 쌍정칙 함수이고 $j = 1$, $2$에서 $f_j(p) = 0$이고 $f_j'(p)$가 양의 실수이면 $f_1 = f_2$이다. 따라서 (1)–(4)의 $f$는 각각 적힌 점에서 이 조건을 만족하는 하나뿐인 쌍정칙 함수이다.
8. (경계에서의 식의 값) (1)–(3)의 $f$의 식은 영역의 경계에 있는 다음 점에서도 뜻이 있고, 그 식은 적힌 집합 사이의 전단사를 준다.
   - (i) (1)의 식은 직선 $\{x + i : x \in \mathbb{R}\}$를 $\{\zeta \in \mathbb{T} : 0 < \operatorname{Im}\zeta\}$로, 직선 $\{x - i : x \in \mathbb{R}\}$를 $\{\zeta \in \mathbb{T} : \operatorname{Im}\zeta < 0\}$으로 보낸다. $\mathbb{T}$에서 $1$과 $-1$이 빠진다.
   - (ii) (2)의 식은 $\{x : x \in \mathbb{R},\ 0 \le x\} \cup \{yi : y \in \mathbb{R},\ 0 < y\}$를 $\mathbb{T} - \{p\}$로 보낸다. $\mathbb{T}$에서 $p$ 한 점이 빠진다.
   - (iii) (3)의 첫 식은 $\{x : x \in \mathbb{R},\ -1 \le x < 1\} \cup \{z \in \mathbb{T} : 0 < \operatorname{Im} z\}$를 $\mathbb{T} - \{1\}$로 보낸다. 첫 식은 $z = 1$에서 뜻이 없고, $\mathbb{T}$에서 $1$ 한 점이 빠진다.
:::

:::english
Explicit biholomorphic maps onto the unit disc are given for a strip, the first quadrant, the upper half-disc, the plane slit along the non-positive reals, a sector, and the region between two circles meeting at two points. Each is a composition of affine maps, the exponential, the logarithm, squares and Möbius transformations. The values of the formulas on the boundary show which points of the unit circle are missed.
:::

## 직관

영역 하나를 원판으로 보내는 함수를 한 번에 떠올리기는 어렵습니다. 그 대신 할 줄 아는 일을 이어 붙입니다. 지수함수는 띠를 부채꼴로 바꾸고, 거듭제곱은 부채꼴을 벌리거나 좁히며, 각이 $\pi$인 부채꼴은 반평면이고, 반평면은 뫼비우스 변환으로 원판이 됩니다. 쌍정칙 함수를 합성한 것은 쌍정칙 함수이므로, 단계마다 전단사와 정칙을 확인해 두면 끝난 뒤에 따로 확인할 것이 없습니다.

두 원이 두 점 $a$, $b$에서 만나는 초승달도 이 틀에 들어옵니다. $(z - a)/(z - b)$는 $a$를 $0$으로, $b$를 무한원점으로 보냅니다. 두 점을 모두 지나는 원은 $0$을 지나는 직선이 되므로, 두 원 사이에 끼인 영역은 두 직선 사이에 끼인 부채꼴이 됩니다. 반원판은 원과 직선이 $-1$과 $1$에서 만나서 생긴 초승달입니다.

경계는 조심해야 합니다. 쌍정칙 함수의 정의는 영역 안의 점만 말하고 경계에 대해서는 아무것도 말하지 않습니다. (1)–(3)에서는 식이 경계의 점에서도 뜻이 있어 값을 셈할 수 있을 뿐입니다. 띠의 경계는 두 직선인데 단위원에서는 두 점이 빠집니다. 띠의 양쪽 끝이 원판의 두 점으로 몰리기 때문입니다.

## 증명

:::idea
영역마다 이미 아는 쌍정칙 함수의 합성으로 쓰고 [[biholomorphic-function|쌍정칙 함수]]의 (1)과 (2)를 쓴다. (6)은 $a$를 $0$으로, $b$를 무한원점으로 보내면 두 원이 $0$을 지나는 두 직선이 된다는 것을 쓴다.
:::

:::hint
$D^+$의 점 $z$에서 $(1 + z)/(1 - z)$의 실수부와 허수부의 부호를 보라. 이 함수가 $D^+$를 보내는 집합은 부채꼴이다.
:::

:::proof
$M(z) = (1 + z)/(1 - z)$로 쓰자. 기본 함수가 주는 쌍정칙 함수의 (5)의 (i)에 의해 $M$은 $\mathbb{D}$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고 역함수의 값은 $(s - 1)/(s + 1)$이다. 아래에서 "기본 함수의 (1)"처럼 쓴 것은 그 항목의 번호이다. $\sqrt{w}$에 대한 두 성질은 기본 함수의 (3)의 (i)이다. 합성의 미분계수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)로 셈한다. $(s - 1)/(s + 1)$의 도함수는 [[moebius-transformation|뫼비우스 변환]]의 (6)에 의해 $2/(s + 1)^2$이다.

**(1)** 기본 함수의 (1)에 의해 $\pi z/2$는 $\operatorname{Strip}(-1, 1)$에서 $\operatorname{Strip}(-\pi/2, \pi/2)$로의 쌍정칙 함수를 준다($\operatorname{Im}(\pi z/2) = (\pi/2)\operatorname{Im} z$). 기본 함수의 (2)에 의해 $\exp$는 이 띠에서 $\operatorname{Sect}(-\pi/2, \pi/2) = \mathbb{H}_0$으로의 쌍정칙 함수를 주고, 그 역함수는 $c = 0$이므로 $\operatorname{Log}$이다. 이것과 $M^{-1}$의 합성이 $f$이다. 역함수는 $w$를 차례로 $M(w)$, $\operatorname{Log} M(w)$, $(2/\pi)\operatorname{Log} M(w)$로 보낸다. $f(0) = 0$이고, $\exp(\pi z/2)$의 $0$에서의 미분계수는 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $\pi/2$이므로 $f'(0) = \frac{2}{(1 + 1)^2} \cdot \frac{\pi}{2} = \frac{\pi}{4}$이다.

**(2)** 기본 함수의 (3)의 (ii)에 의해 $z^2$은 제1사분면에서 $\mathfrak{H}$로의 쌍정칙 함수를 주고, 케일리 변환의 (3)에 의해 $\operatorname{Cay}$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $|p| = 1$이므로 $p$를 곱하는 함수는 $\mathbb{D}$의 쌍정칙 자기동형이다. $f$는 셋의 합성이다. $w = f(z)$이면 $\operatorname{Cay}(z^2) = p^{-1}w = \overline{p}w = w_1$이므로 $z^2 = i(1 + w_1)/(1 - w_1)$이다. 이 값은 $\mathfrak{H} \subseteq \Omega$의 점이다. 기본 함수의 (2)에 의해 $\operatorname{Sect}(0, \pi/2) \subseteq \mathbb{H}_0$이고, 기본 함수의 (3)의 (i)에 의해 $z \in \mathbb{H}_0$이면 $z = \sqrt{z^2}$이다. 이것이 역함수의 식이다. $p^2 = i$이므로 $f(p) = 0$이고, $\operatorname{Cay}'(i) = -i/2$이므로 $f'(p) = p \cdot (-i/2) \cdot 2p = -ip^2 = 1$이다.

**(3)** $z \in \mathbb{D}$이면
$$
\begin{aligned}
M(z) &= \frac{(1 + z)(1 - \overline{z})}{|1 - z|^2} \\
&= \frac{1 - |z|^2 + 2i\operatorname{Im} z}{|1 - z|^2}
\end{aligned}
$$
이므로 $\operatorname{Im} M(z) > 0$인 것은 정확히 $\operatorname{Im} z > 0$일 때이다. $M$은 $\mathbb{D}$에서 $\mathbb{H}_0$으로의 전단사이므로 $M(D^+) = \{s \in \mathbb{H}_0 : \operatorname{Im} s > 0\}$이고, 이것은 기본 함수의 (2)에 의해 $\operatorname{Sect}(0, \pi/2)$이다. $D^+ = \mathbb{D} \cap \mathfrak{H}$는 열린집합이므로 뫼비우스 변환의 (6)에 의해 $M$은 $D^+$에서 제1사분면으로의 쌍정칙 함수를 준다. 여기에 $z^2$과 $\operatorname{Cay}$를 차례로 합성하면 (2)에서처럼 $f$가 쌍정칙 함수라는 것과 마지막 문장을 얻는다. 둘째 식은 $\operatorname{Cay}$의 분자와 분모에 $(1 - z)^2$을 곱한 것이다. 역함수는 (2)에서처럼 $s = M(z) = \sqrt{i(1 + w)/(1 - w)}$이고 $z = M^{-1}(s)$이다.

$t = \sqrt{2} - 1$로 두면 $t^2 = 3 - 2\sqrt{2}$이므로 $1 - t^2 = 2\sqrt{2} - 2 = 2t$이고 $1 + t^2 = 4 - 2\sqrt{2} = 2\sqrt{2}\,t$이다. $p = ti$이므로 위의 식에서
$$
\begin{aligned}
M(p) &= \frac{1 - t^2 + 2ti}{1 + t^2} \\
&= \frac{2t(1 + i)}{2\sqrt{2}\,t} = \frac{1 + i}{\sqrt{2}}
\end{aligned}
$$
이고 $M(p)^2 = i$이므로 $f(p) = 0$이다. 뫼비우스 변환의 (6)에 의해 $M'(p) = 2/(1 - p)^2$이고 $(1 - p)^2 = 1 - t^2 - 2ti = 2t(1 - i)$이므로 $M'(p) = (1 + i)/(2t)$이다. 따라서
$$
\begin{aligned}
f'(p) &= -\frac{i}{2} \cdot 2M(p) \cdot M'(p) \\
&= -i \cdot \frac{(1 + i)^2}{2\sqrt{2}\,t} = \frac{1}{\sqrt{2}\,t}
\end{aligned}
$$
이다. $t(\sqrt{2} + 1) = 1$이므로 이 값은 $(\sqrt{2} + 1)/\sqrt{2} = 1 + \sqrt{2}/2$이다.

**(4)** 기본 함수의 (3)의 (i)에 의해 $\sqrt{z}$는 $\Omega$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고 그 역함수는 $s$를 $s^2$으로 보낸다. $M^{-1}$과 합성하면 $f$이고, 역함수의 값은 $M(w)^2$이다. $\sqrt{1} = \exp(0) = 1$이므로 $f(1) = 0$이다. 쌍정칙 함수의 (1)에 의해 $\sqrt{z}$의 $1$에서의 미분계수는 $s^2$의 $1$에서의 미분계수의 역수 $1/2$이므로 $f'(1) = \frac{2}{4} \cdot \frac{1}{2} = \frac{1}{4}$이다.

**(5)** 기본 함수의 (2)에 의해 $\operatorname{Sect}(\alpha, \beta)$에서 $\operatorname{Strip}(\alpha, \beta)$로의 쌍정칙 함수 $L(z) = ci + \operatorname{Log}(\exp(-ci)z)$가 있다. 기본 함수의 (1)에 의해 $\kappa(\zeta - ci)$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Strip}(-\pi/2, \pi/2)$로의 쌍정칙 함수를 준다. $\operatorname{Im}(\kappa(\zeta - ci)) = \kappa(\operatorname{Im}\zeta - c)$이고 $\kappa(\beta - c) = \pi/2$, $\kappa(\alpha - c) = -\pi/2$이기 때문이다. 여기에 $\exp$를 합성하면 $\psi$이고 값은 $\mathbb{H}_0$에 든다. 역함수는 $s$를 차례로 $\operatorname{Log} s$, $ci + \frac{1}{\kappa}\operatorname{Log} s$, $\exp(ci + \frac{1}{\kappa}\operatorname{Log} s)$로 보낸다. $M^{-1}$과 합성하면 $\mathbb{D}$로의 쌍정칙 함수이고, $\psi(\exp(ci)) = \exp(\kappa\operatorname{Log} 1) = 1$이므로 $\exp(ci)$는 $0$으로 간다. $\kappa$가 자연수이면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\psi(z) = \exp(\operatorname{Log}(\exp(-ci)z))^{\kappa} = (\exp(-ci)z)^{\kappa}$이다.

**(6)** $N = \begin{pmatrix} 1 & -a \\ 1 & -b \end{pmatrix}$의 행렬식은 $a - b \ne 0$이다. $m(z) = (z - a)/(z - b)$로 두면 뫼비우스 변환의 (1)에 의해 $z \ne b$일 때 $N\jmath(z) = \jmath(m(z))$이고, $N\jmath(a) = \jmath(0)$, $N\jmath(b) = [1 : 0]$이다.

$j = 1$, $2$라 하자. [[moebius-transformations-preserve-circles|뫼비우스 변환은 원을 원으로 보낸다]]의 (1)과 (2)에 의해 $E_j$의 상 $NE_j$는 $\mathbb{P}^1(\mathbb{C})$의 원이고 $S_j$의 상은 그 한쪽이다. $NE_j$는 $[1 : 0]$과 $\jmath(0)$을 품으므로, ℙ¹(ℂ) 의 원의 (1)의 (ii)와 (4)에 의해 복소수 $\beta_j \ne 0$이 있어 $S_j$의 상은 $\jmath(H_j)$, $H_j = \{w \in \mathbb{C} : 0 < \operatorname{Re}(\overline{\beta_j}w)\}$이다($0$을 지나는 직선이므로 상수항이 $0$이고, 반대쪽이면 $\beta_j$를 $-\beta_j$로 바꾼다). [[polar-form|극형식과 편각]]의 (1)에 의해 $\beta_j$의 편각 $\theta_j$를 잡으면 $H_j = \{w : 0 < \operatorname{Re}(\exp(-i\theta_j)w)\}$이다.

$N$이 정하는 변환은 전단사이므로 $S_1 \cap S_2$의 상은 $\jmath(H_1 \cap H_2)$이다. $[1 : 0] \notin S_1 \cap S_2$이므로 $S_1 \cap S_2 = \jmath(G)$이고, $\jmath(b) \in E_1$은 $S_1$에 들지 않으므로 $b \notin G$이다. 따라서 $m(G) = H_1 \cap H_2$이다. 두 쪽은 열린집합이므로 확장된 복소평면의 (4)에 의해 $G$는 열린집합이고, 뫼비우스 변환의 (6)에 의해 $m$은 $G$에서 $H_1 \cap H_2$로의 쌍정칙 함수를 준다. 이제 $H_1 \cap H_2$가 적힌 꼴의 부채꼴임을 보이면 된다. 부채꼴은 공집합이 아니므로 $G$도 공집합이 아니다.

$E_1 \ne E_2$이므로 $NE_1 \ne NE_2$이고, 두 직선 $\{w : \operatorname{Re}(\exp(-i\theta_j)w) = 0\}$은 다르다. 편각에 $2\pi$의 정수배를 더해도 되므로 $-\pi \le \theta_2 - \theta_1 < \pi$로 잡는다. $\theta_2 - \theta_1$이 $0$이나 $-\pi$이면 $\exp(-i\theta_2) = \pm\exp(-i\theta_1)$이어서 두 직선이 같으므로 그렇지 않다. 필요하면 번호를 바꾸어 $0 < \delta < \pi$, $\delta = \theta_2 - \theta_1$이라 하자. $w \ne 0$의 편각 가운데 $\theta_1 - \pi \le \theta < \theta_1 + \pi$인 것 $\theta$를 잡으면 극형식과 편각의 (4)와 (5)에 의해 $\operatorname{Re}(\exp(-i\theta_j)w) = |w|\cos(\theta - \theta_j)$이다. $|\theta - \theta_1| \le \pi$이므로 $w \in H_1$인 것은 정확히 $-\pi/2 < \theta - \theta_1 < \pi/2$일 때이다. 이때 $\theta - \theta_2 = (\theta - \theta_1) - \delta$는 $-3\pi/2$보다 크고 $\pi/2$보다 작으므로 $\cos(\theta - \theta_2) > 0$인 것은 정확히 $\theta - \theta_2 > -\pi/2$일 때이다. 코사인의 부호는 원주율의 (2)의 (iii)과 $\cos(x - \pi) = \cos(x + \pi) = -\cos x$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]])에서 나온다. 그러므로
$$
\begin{aligned}
&H_1 \cap H_2 \\
&\quad = \operatorname{Sect}(\theta_2 - \pi/2,\ \theta_1 + \pi/2)
\end{aligned}
$$
이고 $\alpha = \theta_2 - \pi/2$, $\beta = \theta_1 + \pi/2$로 두면 $\beta - \alpha = \pi - \delta$는 $0$과 $\pi$ 사이에 있다.

**(7)** $k = f_2 \circ f_1^{-1}$은 쌍정칙 함수의 (1)과 (2)에 의해 $\operatorname{Bih}(\mathbb{D})$의 원소이고 $k(0) = 0$이다. $k \circ f_1 = f_2$를 $p$에서 미분하면 $k'(0) = f_2'(p)/f_1'(p)$는 양의 실수이다. [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (5)에 의해 $k = \varphi_0$은 항등함수이다. 뒤의 문장은 (1)–(4)에서 셈한 미분계수가 모두 양의 실수라는 것이다.

**(8)** 케일리 변환의 (4)에 의해, 실수 $t$에 $\operatorname{Cay}(t)$를 대응시키는 함수는 실수 전체의 집합에서 $\mathbb{T} - \{1\}$로의 전단사이다($[1 : 0]$이 $\jmath(1)$로 간다). 또 $\operatorname{Cay}(t)$의 허수부는 $-2t/(t^2 + 1)$이다.

*(i)* $z = x + i$이면 $\exp(\pi z/2) = i\exp(\pi x/2)$이다. $r = \exp(\pi x/2)$로 두면 $r$은 양의 실수이고, $x$에 $r$을 대응시키는 것은 실수 전체에서 양의 실수 전체로의 전단사이다. 식의 값은
$$
\frac{ir - 1}{ir + 1} = \frac{r + i}{r - i} = \overline{\operatorname{Cay}(r)}
$$
이다. 허수부가 양수인 $\mathbb{T}$의 원소는 $1$이 아니고, 그 켤레는 허수부가 음수이므로 정확히 한 실수 $r$에서 $\operatorname{Cay}(r)$이며 그 $r$은 양수이다. 이것이 첫 문장이다. $z = x - i$이면 $\exp(\pi z/2) = -ir$이고 식의 값은 위의 값의 켤레이므로 둘째 문장이 나온다.

*(ii)* 적힌 집합에서 $z^2$은 실수 전체로의 전단사이다($x \ge 0$에서 $x^2$, $y > 0$에서 $-y^2$). 식의 값은 $p\operatorname{Cay}(z^2)$이므로 상은 $\mathbb{T} - \{p\}$이다.

*(iii)* $x$가 $-1 \le x < 1$인 실수이면 $M(x) = -1 + 2/(1 - x)$는 $0$ 이상인 실수이고, 이것은 그런 $x$ 전체에서 $0$ 이상인 실수 전체로의 전단사이다. $z \in \mathbb{T}$이고 $\operatorname{Im} z > 0$이면 (3)의 첫 식의 셈에서 $|z|^2 = 1$이므로 $M(z) = yi$, $y = 2\operatorname{Im} z/|1 - z|^2 > 0$이다. 거꾸로 $y$가 양의 실수이면 $z = (yi - 1)/(yi + 1)$은 $M(z) = yi$인 하나뿐인 점이고, 분자와 분모의 절댓값이 같으므로 $z \in \mathbb{T}$이며, 분자와 분모에 $1 - yi$를 곱하면 $\operatorname{Im} z = 2y/(1 + y^2) > 0$이다. 따라서 $M$은 적힌 집합에서 (ii)의 집합으로의 전단사이고, $M(z)^2$은 실수 전체로의 전단사이다. $f(z) = \operatorname{Cay}(M(z)^2)$이므로 상은 $\mathbb{T} - \{1\}$이다.
:::

## 예시와 반례

:::example[두 원판의 교집합]
$G = \{z : |z - 1| < \sqrt{2},\ |z + 1| < \sqrt{2}\}$라 합시다. 두 원은 $i$와 $-i$에서 만나므로 (6)에서 $a = i$, $b = -i$로 둡니다. $0$은 $-1$로 갑니다. $m(z) = (z - i)/(z + i)$로 두면 상은 $\operatorname{Sect}(3\pi/4, 5\pi/4)$입니다. 첫째 원 위의 점 $1 - \sqrt{2}$의 상은 $(-1 + i)/\sqrt{2}$이고 둘째 원 위의 점 $\sqrt{2} - 1$의 상은 $(-1 - i)/\sqrt{2}$여서, 두 직선의 방향이 정해지기 때문입니다. 각이 $\pi/2$인 이 부채꼴에서 (5)는 $c = \pi$, $\kappa = 2$이므로 $\psi$의 값은 $m(z)^2$이고
$$
\frac{m(z)^2 - 1}{m(z)^2 + 1} = \frac{2iz}{1 - z^2}
$$
입니다. $-i$를 곱하면 $2z/(1 - z^2)$입니다. 이것이 $G$에서 $\mathbb{D}$로의 쌍정칙 함수이고, $0$을 $0$으로 보내며 $0$에서의 미분계수는 $2$입니다. 경계의 두 점 $1 - \sqrt{2}$와 $\sqrt{2} - 1$에서 이 식의 값은 $-1$과 $1$이고, 두 원이 만나는 점 $i$와 $-i$에서는 $i$와 $-i$입니다.
:::

:::example[접하는 두 원 사이]
$G = \{z : |z - 1| < 1,\ |z - \tfrac{1}{2}| > \tfrac{1}{2}\}$의 두 경계 원은 $0$ 한 점에서만 만나므로 (6)을 쓸 수 없습니다. $z \ne 0$일 때 $|z - 1| < 1$은 $\operatorname{Re}(1/z) > 1/2$과, $|z - \frac{1}{2}| > \frac{1}{2}$은 $\operatorname{Re}(1/z) < 1$과 같은 말입니다. $0 \notin G$이므로 $1/z$는 $G$에서 $\{s : 1/2 < \operatorname{Re} s < 1\}$로의 쌍정칙 함수를 줍니다. $4i(s - 3/4)$는 이 집합을 $\operatorname{Strip}(-1, 1)$로 보내므로, (1)과 합성하면 $G$에서 $\mathbb{D}$로의 쌍정칙 함수를 얻습니다. 두 원이 닿는 점 $0$에서 이 합성의 식은 뜻이 없습니다.
:::

:::counterexample[케일리 변환 한 번으로 멈추기]
위쪽 반원판 $D^+$에 케일리 변환의 역함수 $i(1 + z)/(1 - z)$만 쓰면 상은 $\mathfrak{H}$가 아닙니다. $\mathbb{D}$ 전체가 $\mathfrak{H}$로 가므로 반쪽인 $D^+$는 $\mathfrak{H}$의 일부로만 갑니다. (3)의 셈에서 $M(D^+)$가 제1사분면이므로 상은 $\{z : \operatorname{Re} z < 0 < \operatorname{Im} z\}$, 곧 제2사분면입니다. 그래서 제곱이 한 번 더 필요합니다.
:::

:::counterexample[$D^+$에서 $z^2$]
$z^2$은 $D^+$에서 단사인 정칙함수이고 값은 모두 $\mathbb{D}$에 듭니다. 반원의 각을 두 배로 벌리니 원판이 될 것 같지만 상은 $\mathbb{D}$ 전체가 아닙니다. $z^2$이 $0$ 이상인 실수이면 $z$는 실수여서 $D^+$에 들지 않기 때문입니다. 상은 $\mathbb{D}$에서 $0 \le t < 1$인 실수 $t$를 뺀 집합입니다.
:::

:::counterexample[경계까지 연속으로 넓힐 수 없는 함수]
(4)의 $f$를 $\Omega$의 경계점 $-1$에서 봅시다. $0 < \theta < \pi$이면 $\sqrt{\exp(i\theta)} = \exp(i\theta/2)$이고 $\sqrt{\exp(-i\theta)} = \exp(-i\theta/2)$입니다. $\theta$가 $\pi$로 가면 $\exp(i\theta)$와 $\exp(-i\theta)$는 모두 $-1$로 가지만, $f$의 값은 각각 $(i - 1)/(i + 1) = i$와 $(-i - 1)/(-i + 1) = -i$로 갑니다. 따라서 $-1$에서 어떤 값을 정해도 $f$는 그 점까지 연속으로 넓혀지지 않습니다. (8)에서 (4)를 뺀 까닭입니다.
:::

## 확인 질문

:::check[$\{z : 0 < \operatorname{Im} z < \pi\}$에서 $\mathfrak{H}$로의 쌍정칙 함수는 무엇입니까?]
$\exp$입니다. 이 집합은 $\operatorname{Strip}(0, \pi)$이고 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (2)에 의해 $\exp$는 이것을 $\operatorname{Sect}(0, \pi) = \mathfrak{H}$로 보냅니다. 케일리 변환을 합성하면 $\mathbb{D}$로 가는 함수가 됩니다.
:::

:::check[(5)에서 $\alpha = -\pi$, $\beta = \pi$로 두면 무엇이 됩니까?]
$c = 0$이고 $\kappa = 1/2$이므로 $\psi(z) = \exp(\frac{1}{2}\operatorname{Log} z) = \sqrt{z}$입니다. 곧 (4)입니다.
:::

:::check[(4)의 $f$의 역함수와 쾨베 함수 $\mathsf{k}(w) = w/(1 - w)^2$은 어떤 관계입니까?]
역함수의 값은 $4\mathsf{k}(w) + 1$입니다. 기본 함수가 주는 쌍정칙 함수의 (5)의 (ii)에 의해 $\mathsf{k}(w) = \frac{1}{4}\bigl(\frac{1 + w}{1 - w}\bigr)^2 - \frac{1}{4}$이기 때문입니다.
:::
