---
title: 힐베르트의 정리 90
title_en: Hilbert's Theorem 90
aliases: [힐베르트의 정리 90, 힐베르트 90, 곱셈군의 1차 코호몰로지, Hilbert's Theorem 90, Hilbert 90, Noether's equations]
kind: theorem
field: field-theory
msc: ["12F10", "12G05"]
level: undergrad
summary: 체의 자기동형의 유한군에 대하여 체의 곱셈군의 1차 코호몰로지 군은 원소가 하나이다. 군이 순환군이면 노름이 1 인 원소는 정확히 σ(y)/y 꼴이고, 이것으로 단위원의 유리점을 모두 구한다.
requires: [independence-of-field-automorphisms, field, g-module, cohomology-groups-of-a-group, invariants-and-norm-map, cyclic-subgroup, low-degree-cocycles, first-cohomology-of-a-cyclic-group, quadratic-field, conjugation-on-quadratic-field, finite-field-examples, galois-group-examples]
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "Proposition 2.12, pp.20–21"
    checked: original
    note: "출처는 무한할 수 있는 갈루아 확대 L/K 와 닫힌 부분군 H 에 대하여 H¹(H, L^×) = 0 을 적고, 유한한 경우를 자기동형의 일차독립으로 b = Σ φ(σ)σ(a) ≠ 0 을 잡아 증명한다. (1)은 유한한 경우이고 증명이 같다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Hilbert90.lean:63 (aux_ne_zero), 82–99 (isMulCoboundary₁_of_isMulCocycle₁_of_aut_to_units), 132–157 (exists_div_of_norm_eq_one)"
    checked: original
    note: "출처는 (1)과 (2)의 첫 주장을 적는다. (2)를 출처는 노름이 1 인 x 를 y/g(y) 로 적고, 이 항목은 σ(y)/y 로 적는다. y 를 역원으로 바꾸면 같다. (3)은 (2)를 유리수체에 i 를 붙인 체에 쓴 것이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이라 하자. 곧 $L$은 [[field|체]], $G$는 $\operatorname{Aut}(L)$의 유한 부분군, $k = L^G$이다. $L^{\times}$은 [[g-module|G-가군]]의 (8)의 (ii)의 $G$-가군이고 곱 표기로 쓴다. $H^1(G, L^{\times})$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고 $[1]$은 그 항등원이다. 이 가군의 [[invariants-and-norm-map|노름 사상]]은 $x \in L^{\times}$에서
$$
\operatorname{Nm}_G(x) = \prod_{\sigma \in G} \sigma(x)
$$
이고 값은 $k^{\times}$에 속한다.

1. (곱셈군의 1차 코호몰로지) $H^1(G, L^{\times}) = \{[1]\}$이다. 곧 함수 $f : G \to L^{\times}$이 모든 $\sigma, \tau \in G$에서
   $$
   f(\sigma\tau) = f(\sigma)\,\sigma(f(\tau))
   $$
   를 만족하면, 모든 $\sigma \in G$에서 $f(\sigma) = \sigma(b)\,b^{-1}$인 $b \in L^{\times}$이 있다.
2. (순환군) $G$가 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이라 하자. $x \in L^{\times}$에 대하여 $\operatorname{Nm}_G(x) = 1$인 것은 정확히 $x = \sigma(y)\,y^{-1}$인 $y \in L^{\times}$이 있을 때이다. 그런 $y$ 하나를 $y_0$이라 하면, 그런 $y$ 전체는 $\{cy_0 : c \in k^{\times}\}$이다.
3. (단위원의 유리점) 유리수 $x$, $y$가 $x^2 + y^2 = 1$을 만족하는 것은 정확히 둘 다 $0$은 아닌 유리수 $s$, $t$가 있어
   $$
   \begin{aligned}
   x &= \frac{s^2 - t^2}{s^2 + t^2}, \\
   y &= \frac{2st}{s^2 + t^2}
   \end{aligned}
   $$
   일 때이다.
:::

:::english
Let $(L, G, k)$ be the setting of the entry on independence of field automorphisms: $L$ is a field, $G$ is a finite subgroup of $\operatorname{Aut}(L)$, and $k = L^G$. $L^{\times}$ is the $G$-module of (8)(ii) of the entry on $G$-modules, written multiplicatively. $H^1(G, L^{\times})$ is that of the entry on cohomology groups, and $[1]$ is its identity. The norm map of this module is
$$
\operatorname{Nm}_G(x) = \prod_{\sigma \in G} \sigma(x)
$$
for $x \in L^{\times}$, with values in $k^{\times}$.

1. (First cohomology of the multiplicative group) $H^1(G, L^{\times}) = \{[1]\}$. That is, if a function $f : G \to L^{\times}$ satisfies
   $$
   f(\sigma\tau) = f(\sigma)\,\sigma(f(\tau))
   $$
   for all $\sigma, \tau \in G$, then there is $b \in L^{\times}$ with $f(\sigma) = \sigma(b)\,b^{-1}$ for all $\sigma \in G$.
2. (Cyclic groups) Let $G$ be cyclic with generator $\sigma$. For $x \in L^{\times}$ we have $\operatorname{Nm}_G(x) = 1$ exactly when there is $y \in L^{\times}$ with $x = \sigma(y)\,y^{-1}$. If $y_0$ is one such $y$, then the set of all such $y$ is $\{cy_0 : c \in k^{\times}\}$.
3. (Rational points of the unit circle) Rational numbers $x$, $y$ satisfy $x^2 + y^2 = 1$ exactly when there are rational numbers $s$, $t$, not both $0$, with
   $$
   \begin{aligned}
   x &= \frac{s^2 - t^2}{s^2 + t^2}, \\
   y &= \frac{2st}{s^2 + t^2}.
   \end{aligned}
   $$
:::

## 직관

절댓값이 $1$인 복소수 $z$는 $w/\overline{w}$ 꼴로 적힙니다. $z$의 편각의 절반을 편각으로 갖는 $w$를 잡으면 됩니다. 힐베르트의 정리 90은 이것이 편각이나 제곱근 없이, 체와 자기동형만으로도 된다고 말합니다. 노름이 $1$인 원소는 언제나 $\sigma(y)/y$입니다.

$y$를 만드는 방법은 평균을 내는 것입니다. 교차 준동형 $f$가 주어지면 $\sigma$마다 $\sigma(z)$에 $f(\sigma)$를 곱해 모두 더합니다. $\tau$를 하면 항들이 자리만 바꾸고 공통으로 $f(\tau)^{-1}$이 곱해집니다. 걱정할 것은 합이 $0$이 될 가능성뿐인데, 자기동형이 독립이므로 $0$이 아닌 $z$를 고를 수 있습니다. 위수로 나누지 않으므로 체의 표수를 따질 필요가 없습니다.

## 증명

:::idea
$c = \sum_{\sigma} f(\sigma)\sigma(z)$가 $0$이 아닌 $z$를 독립성으로 얻고 $b = c^{-1}$로 둔다. (2)는 순환군의 1차 코호몰로지에 (1)을 넣은 것이고, (3)은 (2)를 $x + yi$에 쓴 것이다.
:::

:::hint
$\tau(f(\sigma)) = f(\tau)^{-1}f(\tau\sigma)$이다.
:::

:::proof
**(1)** [[low-degree-cocycles|낮은 차수의 코사이클]]의 (5)에 의해 두 문장은 같은 말이다. $f$가 등식을 만족한다고 하자. $G$의 원소를 $L^{\times}$으로 제한한 것은 $L^{\times}$에서 $L^{\times}$으로의 서로 다른 준동형이고 $f(\sigma)$는 $0$이 아니므로, 체의 자기동형의 독립성과 고정체 위의 차수의 (1)에 의해
$$
c = \sum_{\sigma \in G} f(\sigma)\,\sigma(z) \ne 0
$$
인 $z \in L^{\times}$이 있다. $\tau \in G$이면 $\tau(f(\sigma)) = f(\tau)^{-1}f(\tau\sigma)$이므로
$$
\begin{aligned}
\tau(c) &= \sum_{\sigma \in G} \tau(f(\sigma))\,(\tau\sigma)(z) \\
&= f(\tau)^{-1}\sum_{\sigma \in G} f(\tau\sigma)\,(\tau\sigma)(z) \\
&= f(\tau)^{-1}c
\end{aligned}
$$
이다. 끝의 등호는 $\sigma$를 $\tau\sigma$로 보내는 함수가 $G$의 전단사이기 때문이다. $b = c^{-1}$로 두면 $\tau(b)\,b^{-1} = c\,\tau(c)^{-1} = f(\tau)$이다.

**(2)** [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $H^1(G, L^{\times})$은 $\operatorname{Nm}_G$의 핵을 $\{\sigma(y)y^{-1} : y \in L^{\times}\}$으로 나눈 몫군과 동형이다. (1)에 의해 두 군이 같고, 이것이 첫 주장이다. $\sigma(y)y^{-1} = \sigma(y_0)y_0^{-1}$인 것은 정확히 $\sigma(yy_0^{-1}) = yy_0^{-1}$일 때이고, $\sigma$가 $G$를 생성하므로 이것은 $yy_0^{-1} \in k$라는 것이다.

**(3)** $L = \iota(\mathbb{Q})(\sqrt{-1}) = \{u + vi : u, v \in \mathbb{Q}\}$라 하자([[quadratic-field|이차 수체]]의 (5)). 유리수를 복소수 자리에 쓰면 $\iota$로 옮긴 것을 뜻한다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1), (4)에 의해 $\sigma(z) = \overline{z}$는 $L$의 자기동형이고 $G = \{i_L, \sigma\}$의 고정체는 $\iota(\mathbb{Q})$이다. $z = x + yi$이면 $\operatorname{Nm}_G(z) = z\overline{z} = x^2 + y^2$이다.

$x^2 + y^2 = 1$이라 하자. (2)에 의해 $z = \overline{w}\,w^{-1}$인 $w \in L^{\times}$이 있다. $w = s - ti$($s, t \in \mathbb{Q}$)로 적으면 $s$, $t$는 둘 다 $0$은 아니고
$$
\begin{aligned}
x + yi &= \frac{s + ti}{s - ti} = \frac{(s + ti)^2}{s^2 + t^2} \\
&= \frac{s^2 - t^2}{s^2 + t^2} + \frac{2st}{s^2 + t^2}\,i
\end{aligned}
$$
이다. 거꾸로 $x$, $y$가 진술의 꼴이면 $(s^2 - t^2)^2 + (2st)^2 = (s^2 + t^2)^2$이므로 $x^2 + y^2 = 1$이다.
:::

## 예시와 반례

:::example[피타고라스 수]
(3)에서 $s = 2$, $t = 1$이면 $(x, y) = (\tfrac{3}{5}, \tfrac{4}{5})$이고, $s = 3$, $t = 2$이면 $(\tfrac{5}{13}, \tfrac{12}{13})$입니다. $s = 0$, $t = 1$이면 $(-1, 0)$입니다. $y_0$을 $k^{\times}$의 원소배로만 바꿀 수 있다는 (2)의 뒷부분은 $(s, t)$의 비가 점마다 하나라는 뜻입니다.
:::

:::example[원소가 9 개인 체]
[[finite-field-examples|유한체의 예]]의 (1)의 체 $L$의 원소는 $a + b\alpha$이고 $\alpha^2 = -1$입니다. $\sigma(z) = z^3$이라 하면 $\sigma(a + b\alpha) = a - b\alpha$이고 노름은 $z \cdot z^3 = z^4$입니다. $\alpha^4 = 1$이므로 $\alpha$의 노름은 $1$입니다. $\sigma(y)y^{-1} = y^2$이고 $(1 - \alpha)^2 = 1 - 2\alpha - 1 = -2\alpha = \alpha$이므로 $y = 1 - \alpha$입니다.
:::

:::counterexample[곱셈군 전체가 아닌 계수]
(1)은 계수가 $L^{\times}$ 전체라는 데 기댑니다. $L = \mathbb{C}$, $G = \{i_L, \sigma\}$, $\sigma(z) = \overline{z}$라 하고 $L^{\times}$ 대신 부분가군 $\{1, -1\}$을 봅시다. 작용이 자명하므로 $H^1(G, \{1, -1\})$은 준동형 $G \to \{1, -1\}$의 군이고 원소가 둘입니다. $f(\sigma) = -1$인 $f$는 $L^{\times}$ 안에서는 $\sigma(i)\,i^{-1} = -1$로 적히지만 $\{1, -1\}$ 안에서는 그렇게 적히지 않습니다.
:::

:::counterexample[순환군이 아닌 경우의 노름]
(2)에서 $G$가 순환군이라는 가정을 뺄 수 없습니다. [[galois-group-examples|갈루아 군의 예]]의 $L = \mathbb{Q}(\sqrt{2}, \sqrt{5})$와 원소가 넷인 $G$에서 $x = 1 + \sqrt{2}$라 합시다. $G$의 원소 가운데 둘은 $x$를 고정하고 둘은 $1 - \sqrt{2}$로 보내므로 노름은 $(1 + \sqrt{2})^2(1 - \sqrt{2})^2 = 1$입니다. $\sigma \in G$이고 $x = \sigma(y)y^{-1}$이면 $\sigma^2 = i_L$이므로 $x\,\sigma(x) = 1$이어야 합니다. 그런데 $x\,\sigma(x)$는 $x^2 = 3 + 2\sqrt{2}$이거나 $(1 + \sqrt{2})(1 - \sqrt{2}) = -1$입니다.
:::

## 확인 질문

:::check[$G = \{i_L\}$이면 (2)는 무엇을 말하는가?]
$\operatorname{Nm}_G(x) = x$이고 $\sigma(y)y^{-1} = 1$이므로, $x = 1$인 것은 정확히 $x = 1$일 때라는 말입니다. $k = L$이므로 $y$는 $L^{\times}$의 아무 원소입니다.
:::

:::check[$L = \mathbb{C}$이고 $\sigma$가 켤레복소수이면 노름이 $1$인 $-1$을 $\sigma(y)y^{-1}$로 적어 보라.]
$y = i$이면 $\overline{i}\,i^{-1} = (-i)(-i) = -1$입니다. $y$에 $0$이 아닌 실수를 곱해도 됩니다.
:::
