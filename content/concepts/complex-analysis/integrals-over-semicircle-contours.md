---
title: 반원 경로 위의 적분
title_en: Integrals over Semicircle Contours
aliases: [반원 보조정리, semicircle lemma]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "양의 실수 R 에 대하여, 실수축의 선분 [−R, R] 다음에 위쪽 반원을 도는 닫힌 경로열 Γ_R 과, 아래쪽 반원 다음에 선분을 거꾸로 가는 닫힌 경로열 Λ_R 을 정한다. 두 경로열 위의 적분의 합은 원 γ_{0,R} 위의 적분이다. 실수축 위에 있지 않은 점 w 에서 ∫_{Γ_R} (z − w)^{−1} dz 는 w 가 위 반평면에 있고 |w| < R 이면 2πi, 위 반평면에 있고 |w| > R 이거나 아래 반평면에 있으면 0 이다. 증명은 반평면이 별 모양이라는 것과 코시 정리, 원 위의 적분으로 한다."
requires: [circular-arc-path, path-in-the-complex-plane, path-integral, integrals-over-circles, cauchy-theorem-for-star-shaped-sets, star-shaped-open-set, residue, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, complex-exponential-function, complex-derivative, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, length-of-path-and-ml-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Example 5.3.6 과 Figure 5.2 (p.133–134); 5.3절 연습문제, Exercise 5.3.3 (p.135); 3.2절 연습문제, Exercise 3.2.18 (p.68); 4.5절, Example 4.5.11 (p.113)"
    checked: original
    note: "출처 Example 5.3.6(p.133–134)은 ∫_{−∞}^{∞} dx/(1 + x²) 를 계산하려고 Γ_r 을 선분 [−r, r] 다음에 γ_r(t) = re^{it}(t ∈ [0, π])를 잇는 경로로 두고(Figure 5.2), r > 1 이면 Γ_r 이 i 를 한 번 돌고 −i 는 돌지 않는다고 하여 유수 정리로 ∫_{Γ_r} dz/(1 + z²) = π 를 얻는다. 감는 수 n(Γ_r; i) = 1, n(Γ_r; −i) = 0 의 엄밀한 증명은 Exercise 5.3.3(p.135)으로 남긴다. 이 항목의 Γ_R 은 출처의 Γ_r 과 같은 경로열이고, (3)의 (i)과 (iii)을 w = i, w = −i 에 쓰면 그 연습문제의 두 감는 수에 2πi 를 곱한 것이 된다. 이 항목은 감는 수 대신 반평면 위의 코시 정리와 원 위의 적분으로 위 반평면과 아래 반평면의 모든 점에서 (3)을 증명한다. 3.2절 연습문제 Exercise 3.2.18(p.68)은 1 에서 −1 로 가는 단위원의 위쪽 반원을 쓴다. 증명의 '반평면'에서 위 반평면이 별 모양이라는 것은, Example 4.5.11(p.113)이 위 반평면 ℍ 가 호모토피의 뜻으로 단순연결이라는 것을 H(t, s) = (1 − s)γ(t) + si 로 보이는 것과 같은 발상이다. 출처는 같은 예에서 γ_r 의 길이가 rπ 라고 적고 원호 위의 적분을 어림한다. (4)가 그 길이이다."
  - ref: beck-first-course-complex-analysis
    loc: "Taking Cauchy's Formulas to the Limit 절, Example ex_eximpropint, source/sec_cauchytothelimit.ptx:251–329; 5장 연습문제, Exercise ex_cos_x___1_x_2_, source/exercises-chap5.ptx:402–456; Cauchy's Integral Formula 절, Example exam_cifz_2_1, source/sec_CIF.ptx:329–343"
    checked: original
    note: "출처 Example ex_eximpropint(251–329줄)는 ∫_{−∞}^{∞} dx/(1 + x²) 를 계산하려고 [−R, R] 과 위 반평면의 원호 γ_R 로 된 닫힌 경로 σ_R 를 쓰고, σ_R 위의 적분 ∫ dz/(z² + 1) = π 는 앞의 Example exam_cifz_2_1(sec_CIF.ptx:329–343)에서 코시 적분 공식으로 얻은 것을 가져온 뒤, 원호 γ_R 의 길이 πR 로 어림해(286–301줄) R → ∞ 로 원호 위의 적분이 0 으로 감을 보인다. (4)의 원호의 길이가 그 πR 이다. 이 항목의 Γ_R 이 그 경로이다. 출처는 위 반평면의 한 점 i 에서 코시 적분 공식을 쓰고, 이 항목은 일반 점 w 에서 (3)을 진술한다. 5장 연습문제 ex_cos_x___1_x_2_(402–456줄)는 같은 반원 경로 σ_R(R > 1)에서 ∫_{σ_R} exp(iz)/(z² + 1) dz = π/e 를 보이게 한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
선분 경로 $\sigma_{z,w}$, 원 경로 $\gamma_{a,r}$, 뒤집은 경로, 경로열과 닫힌 경로열과 그 상은 [[path-in-the-complex-plane|경로]]의 것이고, 원호 경로 $\gamma_{a,r}^{[\alpha,\beta]}$는 [[circular-arc-path|원호 경로]], "상 위에서 연속"과 경로 적분, 경로열의 경로 적분은 [[path-integral|경로 적분]], 경로의 길이 $\ell$은 [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]], 복소 지수함수는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

아래에서 $R$은 양의 실수이다. 실수를 복소수 자리에 쓰는 약속에 따라 $\sigma_{-R,R}$은 $\iota(-R)$에서 $\iota(R)$로 가는 선분 경로이고 $\sigma_{R,-R}$은 그 반대 방향의 선분 경로이다.

**반원 경로열.**
$$
\begin{aligned}
\Gamma_R &= \bigl(\sigma_{-R,R},\ \gamma_{0,R}^{[0,\pi]}\bigr), \\
\Lambda_R &= \bigl(\gamma_{0,R}^{[\pi,2\pi]},\ \sigma_{R,-R}\bigr)
\end{aligned}
$$
로 두고, $\Gamma_R$을 **위 반원 경로열**, $\Lambda_R$을 **아래 반원 경로열**이라 한다. 기호 $\Gamma_R$, $\Lambda_R$은 이 뜻으로 이 항목과 이 항목을 인용하는 항목에서 쓴다. 감마함수 $\Gamma$와 다른 것이다.

다음이 성립한다.

1. (**닫힌 경로열과 상**) $\Gamma_R$과 $\Lambda_R$은 닫힌 경로열이다. $\sigma_{-R,R}$의 상은 $\{\iota(x) : x \in \mathbb{R},\ -R \le x \le R\}$이고 $\sigma_{R,-R}$의 상도 이것이다. 두 원호 경로의 상의 점 $z$는 $|z| = R$을 만족한다. $\Gamma_R$의 상의 모든 점 $z$에서 $\operatorname{Im} z \ge 0$이고 $|z| \le R$이며, $\Lambda_R$의 상의 모든 점 $z$에서 $\operatorname{Im} z \le 0$이고 $|z| \le R$이다.
2. (**두 경로열의 합**) $S \subseteq \mathbb{C}$가 $\sigma_{-R,R}$의 상과 $\gamma_{0,R}$의 상을 부분집합으로 갖고, $h : S \to \mathbb{C}$가 두 상 위에서 연속이라 하자. 그러면 $h$는 $\Gamma_R$과 $\Lambda_R$의 각 경로의 상 위에서 연속이고
   $$
   \int_{\Gamma_R} h + \int_{\Lambda_R} h = \int_{\gamma_{0,R}} h
   $$
   이다.
3. (**반원 보조정리**) $w$가 복소수라 하자. 아래 각 경우에 $w$는 해당 경로열의 상에 없으므로, $z$에서의 값이 $(z - w)^{-1}$인 함수 $\mathbb{C} - \{w\} \to \mathbb{C}$는 그 경로열의 각 경로의 상 위에서 연속이고 다음이 성립한다.
   - (i) $\operatorname{Im} w > 0$이고 $|w| < R$이면 $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 2\pi i$이다.
   - (ii) $\operatorname{Im} w > 0$이고 $|w| > R$이면 $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 0$이다.
   - (iii) $\operatorname{Im} w < 0$이면 $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 0$이다. $|w| = R$이어도 된다.
   - (iv) $\operatorname{Im} w > 0$이면 $\displaystyle\int_{\Lambda_R} \frac{1}{z - w}\,dz = 0$이다. $|w| = R$이어도 된다.
4. (**원호의 길이**) $\ell\bigl(\gamma_{0,R}^{[0,\pi]}\bigr) = \pi R$이다.
:::

:::english
Segment paths $\sigma_{z,w}$, circle paths $\gamma_{a,r}$, reversed paths, path chains, closed path chains and their images are those of the entry on paths; circular arc paths $\gamma_{a,r}^{[\alpha,\beta]}$ are those of the entry on circular arc paths; "continuous on the image", path integrals and path integrals over path chains are those of the entry on path integrals; and the length $\ell$ of a path is that of the entry on the length of a path and the ML inequality. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; absolute values are those of the entry on the modulus of a complex number; powers are those of the entry on powers of a complex number; the complex exponential function is that of its entry; and $\pi$ is that of the entry on the definition of pi.

Below, $R$ is a positive real number. By the convention for writing real numbers in place of complex numbers, $\sigma_{-R,R}$ is the segment path from $\iota(-R)$ to $\iota(R)$, and $\sigma_{R,-R}$ is the segment path in the opposite direction.

**Semicircle path chains.** Put
$$
\begin{aligned}
\Gamma_R &= \bigl(\sigma_{-R,R},\ \gamma_{0,R}^{[0,\pi]}\bigr), \\
\Lambda_R &= \bigl(\gamma_{0,R}^{[\pi,2\pi]},\ \sigma_{R,-R}\bigr),
\end{aligned}
$$
and call $\Gamma_R$ the **upper semicircle path chain** and $\Lambda_R$ the **lower semicircle path chain**. The symbols $\Gamma_R$ and $\Lambda_R$ are used with this meaning in this entry and in the entries that cite it. They are different from the gamma function $\Gamma$.

The following hold.

1. (**Closed path chains and images**) $\Gamma_R$ and $\Lambda_R$ are closed path chains. The image of $\sigma_{-R,R}$ is $\{\iota(x) : x \in \mathbb{R},\ -R \le x \le R\}$, and so is the image of $\sigma_{R,-R}$. Every point $z$ of the images of the two circular arc paths satisfies $|z| = R$. Every point $z$ of the image of $\Gamma_R$ satisfies $\operatorname{Im} z \ge 0$ and $|z| \le R$, and every point $z$ of the image of $\Lambda_R$ satisfies $\operatorname{Im} z \le 0$ and $|z| \le R$.
2. (**Sum of the two path chains**) Let $S \subseteq \mathbb{C}$ contain the image of $\sigma_{-R,R}$ and the image of $\gamma_{0,R}$ as subsets, and let $h : S \to \mathbb{C}$ be continuous on both images. Then $h$ is continuous on the image of each path of $\Gamma_R$ and of $\Lambda_R$, and
   $$
   \int_{\Gamma_R} h + \int_{\Lambda_R} h = \int_{\gamma_{0,R}} h.
   $$
3. (**Semicircle lemma**) Let $w$ be a complex number. In each case below, $w$ is not on the image of the path chain concerned, so the function $\mathbb{C} - \{w\} \to \mathbb{C}$ whose value at $z$ is $(z - w)^{-1}$ is continuous on the image of each path of that chain, and the following hold.
   - (i) If $\operatorname{Im} w > 0$ and $|w| < R$, then $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 2\pi i$.
   - (ii) If $\operatorname{Im} w > 0$ and $|w| > R$, then $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 0$.
   - (iii) If $\operatorname{Im} w < 0$, then $\displaystyle\int_{\Gamma_R} \frac{1}{z - w}\,dz = 0$. Here $|w| = R$ is allowed.
   - (iv) If $\operatorname{Im} w > 0$, then $\displaystyle\int_{\Lambda_R} \frac{1}{z - w}\,dz = 0$. Here $|w| = R$ is allowed.
4. (**Length of the arc**) $\ell\bigl(\gamma_{0,R}^{[0,\pi]}\bigr) = \pi R$.
:::

## 직관

$\Gamma_R$은 실수축을 따라 $-R$에서 $R$까지 간 뒤, 반지름 $R$인 원의 위쪽 절반을 시계 반대 방향으로 돌아 $-R$로 돌아오는 닫힌 경로열입니다. 위 반평면의 반원판 $\{|z| \le R,\ \operatorname{Im} z \ge 0\}$의 가장자리를 한 바퀴 도는 셈입니다. $\Lambda_R$은 아래쪽 반원판의 가장자리를 같은 방향으로 돕니다. 두 경로열을 합치면 실수축의 선분은 한 번은 오른쪽으로, 한 번은 왼쪽으로 지나가 서로 지워지고, 위아래 반원이 이어져 원 하나가 남습니다. 이것이 (2)입니다.

(3)은 "$\Gamma_R$이 $w$를 도는가"를 적분으로 말한 것입니다. $w$가 아래 반평면에 있으면 $\Gamma_R$ 전체가 $w$보다 위에 있습니다. $\operatorname{Im} z > \operatorname{Im} w$인 반평면은 별 모양 열린집합이고 $w$를 품지 않으므로, 거기서 정칙인 $(z - w)^{-1}$의 닫힌 경로열 위의 적분은 코시 정리로 $0$입니다. $w$가 위 반평면에 있으면 같은 논법으로 $\Lambda_R$ 위의 적분이 $0$이고, (2)에 의해 $\Gamma_R$ 위의 적분은 원 $\gamma_{0,R}$ 위의 적분과 같아집니다. 그 값은 $w$가 원 안에 있으면 $2\pi i$, 밖에 있으면 $0$입니다.

경계에 주의할 곳이 있습니다. 실수축 위의 점은 $\Gamma_R$의 상에 있거나($|w| \le R$) 위아래 어느 반평면에도 들지 않아서($|w| > R$) (3)에서 뺐습니다. 위 반평면에서 $|w| = R$인 점은 위쪽 반원 위에 있어 적분이 정해지지 않지만, 아래 반평면에서 $|w| = R$인 점은 $\Gamma_R$의 상에 없고 (iii)이 그대로 성립합니다.

## 증명

:::idea
원호 위의 점의 허수부는 $R \sin t$이고, $\sin$은 $[0, \pi]$에서 $0$ 이상, $[\pi, 2\pi]$에서 $0$ 이하입니다. (2)는 원호를 둘로 나누는 공식과 뒤집은 선분의 적분입니다. (3)은 $w$를 품지 않는 반평면이 별 모양이라는 것을 직접 보이고 코시 정리를 쓴 뒤 (2)와 원 위의 적분으로 마칩니다.
:::

:::hint
$[\pi/2, \pi]$의 $t$에서는 $\exp(it) = i \exp(i(t - \pi/2))$이므로 $\sin t = \cos(t - \pi/2)$이고, $[\pi, 2\pi]$의 $t$에서는 $\sin t = -\sin(t - \pi)$입니다.
:::

:::proof
**(1)의 증명.** *선분.* $0 \le t \le 1$이면 $\sigma_{-R,R}(t)$는 $\iota(-R) + t(\iota(R) - \iota(-R))$이고 이것은 $\iota(-R + 2Rt)$입니다([[complex-field]]의 (2)에 의해 $\iota$는 환 준동형). $-R \le -R + 2Rt \le R$이고, 거꾸로 $-R \le x \le R$이면 $t = (x + R)/(2R) \in [0, 1]$에서 $\sigma_{-R,R}(t) = \iota(x)$이므로 $\sigma_{-R,R}$의 상은 $\{\iota(x) : -R \le x \le R\}$입니다. [[path-in-the-complex-plane|경로]]의 (4)에 의해 $\sigma_{R,-R} = (\sigma_{-R,R})^-$이고 그 상은 $\sigma_{-R,R}$의 상과 같습니다. 이 점들은 $\operatorname{Im} \iota(x) = 0$이고(complex-field 의 (2)의 (ii)) $|\iota(x)| = |x| \le R$입니다([[modulus-of-complex-number]]의 (5)).

*원호.* [[circular-arc-path|원호 경로]]의 (1)에 의해 두 원호 경로는 C¹ 경로이고 그 상의 점 $z$는 $|z - 0| = R$, 곧 $|z| = R$을 만족합니다. 원호의 점 $R\exp(it)$의 허수부는 complex-field 의 (2)의 (ii)에 의해 $R \operatorname{Im} \exp(it) = R \sin t$입니다([[cosine-and-sine|코사인과 사인]]의 정의). $\sin t$의 부호를 봅니다.

- $0 \le t \le \pi/2$이면 $\sin t \ge 0$입니다. $t = 0$이면 $\sin 0 = 0$이고(코사인과 사인의 (2)), $0 < t \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)의 (i)에 의해 $\sin t > 0$입니다.
- $\pi/2 \le t \le \pi$이면 $x = t - \pi/2$는 $0 \le x \le \pi/2$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin t = \sin(x + \pi/2) = \cos x$이며, 원주율의 (6)에 의해 $\cos x \ge 0$입니다.
- $\pi \le t \le 2\pi$이면 $x = t - \pi$는 $0 \le x \le \pi$이고, 삼각함수의 주기성의 (2)에 의해 $\sin t = \sin(x + \pi) = -\sin x$이며, 앞의 두 경우에 의해 $\sin x \ge 0$이므로 $\sin t \le 0$입니다.

따라서 $\gamma_{0,R}^{[0,\pi]}$의 상의 점은 허수부가 $0$ 이상이고, $\gamma_{0,R}^{[\pi,2\pi]}$의 상의 점은 허수부가 $0$ 이하입니다.

*닫힌 경로열.* 원호 경로의 (1)에 의해 $\gamma_{0,R}^{[\alpha,\beta]}$의 시작점은 $R\exp(i\alpha)$, 끝점은 $R\exp(i\beta)$입니다. $\exp(0) = 1$이고([[complex-exponential-function]]), 삼각함수의 주기성의 (1)에 의해 $\exp(i\pi) = -1$, $\exp(2\pi i) = 1$이므로
$$
\begin{aligned}
R\exp(i \cdot 0) &= \iota(R), \\
R\exp(i\pi) &= \iota(-R), \\
R\exp(2\pi i) &= \iota(R)
\end{aligned}
$$
입니다. $\sigma_{-R,R}$은 $\iota(-R)$에서 $\iota(R)$로 가므로, $\Gamma_R$은 경로열이고 시작점 $\iota(-R)$과 끝점 $\iota(-R)$이 같아 닫힌 경로열입니다. $\Lambda_R$도 $\iota(-R)$에서 $\iota(R)$로 가는 원호 다음에 $\iota(R)$에서 $\iota(-R)$로 가는 선분이므로 닫힌 경로열입니다. 경로열의 상은 각 경로의 상의 합집합이므로, 위에서 본 것을 합치면 (1)의 나머지가 나옵니다.

**(2)의 증명.** $K$를 $\gamma_{0,R}$의 상이라 합시다. 원호 경로의 (2)에 의해 $\gamma_{0,R}^{[0,2\pi]} = \gamma_{0,R}$이고, $0 < \pi < 2\pi$이므로 원호 경로의 (4)를 $\theta = \pi$로 쓰면 $h$는 두 원호 경로의 상 위에서 연속이고
$$
\int_{\gamma_{0,R}^{[0,\pi]}} h + \int_{\gamma_{0,R}^{[\pi,2\pi]}} h = \int_{\gamma_{0,R}} h
$$
입니다. $\sigma_{R,-R}$의 상은 $\sigma_{-R,R}$의 상과 같으므로 $h$는 그 위에서 연속이고, $\sigma_{R,-R} = (\sigma_{-R,R})^-$이므로 [[path-integral|경로 적분]]의 (2)에 의해 $\int_{\sigma_{R,-R}} h = -\int_{\sigma_{-R,R}} h$입니다. 경로열의 경로 적분의 정의에 의해
$$
\begin{aligned}
&\int_{\Gamma_R} h + \int_{\Lambda_R} h \\
&\quad = \int_{\sigma_{-R,R}} h + \int_{\gamma_{0,R}^{[0,\pi]}} h \\
&\qquad + \int_{\gamma_{0,R}^{[\pi,2\pi]}} h - \int_{\sigma_{-R,R}} h
\end{aligned}
$$
이고, 이것은 $\int_{\gamma_{0,R}} h$입니다.

**반평면.** 실수 $c$에 대하여 $H^-_c = \{z \in \mathbb{C} : \operatorname{Im} z < c\}$, $H^+_c = \{z \in \mathbb{C} : \operatorname{Im} z > c\}$로 둡니다(이 증명 안의 이름). 둘 다 열린집합이고 자기 모든 점에 대해 별 모양임을 보입니다. 복소수 $u$, $v$에서 [[complex-number]]의 (2)와 complex-field 의 (1)에 의해 $\operatorname{Im} u - \operatorname{Im} v = \operatorname{Im}(u - v)$이고, modulus-of-complex-number 의 (6)에 의해 $|\operatorname{Im} u - \operatorname{Im} v| \le |u - v|$입니다.

- 열림: $z \in H^-_c$이면 $\varepsilon = c - \operatorname{Im} z > 0$이고, $|u - z| < \varepsilon$이면 $\operatorname{Im} u \le \operatorname{Im} z + |u - z| < c$이므로 $B(z, \varepsilon) \subseteq H^-_c$입니다. 따라서 $H^-_c$는 열린집합입니다([[open-set-in-metric-space]]의 정의).
- 별 모양: $p, z \in H^-_c$이고 $0 \le t \le 1$이면, complex-number 의 (2)와 complex-field 의 (2)의 (ii)에 의해
  $$
  \begin{aligned}
  &\operatorname{Im}\bigl(p + t(z - p)\bigr) \\
  &\quad = (1 - t)\operatorname{Im} p + t \operatorname{Im} z
  \end{aligned}
  $$
  입니다. $1 - t \ge 0$, $t \ge 0$이고 둘 가운데 적어도 하나는 양수이므로, 이 값은 $(1 - t)c + tc = c$보다 작습니다. 따라서 $p + t(z - p) \in H^-_c$이고 $H^-_c$는 $p$에 대해 별 모양입니다([[star-shaped-open-set|별 모양 열린집합]]의 정의).

$H^+_c$도 부등호의 방향만 바꾸어 같은 논법으로 열린집합이고 자기 모든 점에 대해 별 모양입니다.

**(3)의 증명.** [[residue|유수]]의 (5)($b = w$, $k = -1$)에 의해 $z$에서의 값이 $(z - w)^{-1}$인 함수 $p : \mathbb{C} - \{w\} \to \mathbb{C}$는 정칙함수이고, 따라서 연속입니다([[complex-derivative|복소 미분]]의 (3)). 각 경우에 $w$가 경로열의 상에 없다는 것은 아래에서 봅니다. 그러면 $p$는 그 상 위에서 연속입니다.

*(iv).* $\operatorname{Im} w > 0$이라 하고 $H = H^-_{\operatorname{Im} w}$로 둡니다. $\operatorname{Im} w < \operatorname{Im} w$가 아니므로 $w \notin H$이고 $H \subseteq \mathbb{C} - \{w\}$입니다. $H$는 열린집합이므로 복소 미분의 (4)의 (i)에 의해 제한 $p|_H$는 정칙함수입니다. (1)에 의해 $\Lambda_R$의 상의 점 $z$는 $\operatorname{Im} z \le 0 < \operatorname{Im} w$이므로 $\Lambda_R$의 상은 $H$의 부분집합이고, 특히 $w$는 그 상에 없습니다. $0 \in H$이고 $H$는 $0$에 대해 별 모양이므로 [[cauchy-theorem-for-star-shaped-sets|별 모양 열린집합의 코시 정리]]의 (3)에 의해 $\int_{\Lambda_R} p|_H = 0$이고, 상 위에서 $p|_H$와 $p$의 값이 같으므로 경로 적분의 (1)에 의해 $\int_{\Lambda_R} p = 0$입니다.

*(i)과 (ii).* $\operatorname{Im} w > 0$이고 $|w| \ne R$이라 합시다. $\sigma_{-R,R}$의 상의 점은 허수부가 $0$이고 $\gamma_{0,R}$의 상의 점 $z$는 $|z| = R$이므로([[path-in-the-complex-plane|경로]]의 (3)), $w$는 두 상의 어디에도 없습니다. 따라서 (2)를 $S = \mathbb{C} - \{w\}$, $h = p$로 쓸 수 있고, (1)에 의해 $\Gamma_R$의 상은 $\sigma_{-R,R}$의 상과 원호의 상의 합집합이라 $w$를 품지 않습니다. (2)와 (iv)에 의해
$$
\begin{aligned}
\int_{\Gamma_R} p &= \int_{\gamma_{0,R}} p - \int_{\Lambda_R} p \\
&= \int_{\gamma_{0,R}} \frac{1}{z - w}\,dz
\end{aligned}
$$
입니다. [[integrals-over-circles|원 위의 적분]]을 $a = 0$, $r = R$로 쓰면, $|w| < R$이면 그 (3)에 의해 이 값은 $2\pi i$이고, $|w| > R$이면 그 (4)에 의해 $0$입니다.

*(iii).* $\operatorname{Im} w < 0$이라 하고 $H = H^+_{\operatorname{Im} w}$로 둡니다. $w \notin H$이고, (1)에 의해 $\Gamma_R$의 상의 점 $z$는 $\operatorname{Im} z \ge 0 > \operatorname{Im} w$이므로 $\Gamma_R$의 상은 $H$의 부분집합입니다. $0 \in H$이므로 (iv)와 같은 논법으로 $\int_{\Gamma_R} p = 0$입니다. 여기서 $|w|$에 대한 가정은 쓰지 않았습니다.

**(4)의 증명.** 원호 경로의 (3)에 의해 $\ell(\gamma_{0,R}^{[0,\pi]}) = R(\pi - 0) = \pi R$입니다.
:::

## 예시와 반례

:::example[위 반평면의 두 점]
$R = 2$로 두고 $w_1 = 1 + i$, $w_2 = 3i$를 봅시다. 둘 다 허수부가 양수이고, $|w_1| = \sqrt{2} < 2$, $|w_2| = 3 > 2$입니다. (3)의 (i), (ii)에 의해
$$
\begin{aligned}
\int_{\Gamma_2} \frac{1}{z - (1 + i)}\,dz &= 2\pi i, \\
\int_{\Gamma_2} \frac{1}{z - 3i}\,dz &= 0
\end{aligned}
$$
입니다. $w_1$에 대해 (2)로 맞춰 보면, (iv)에 의해 $\int_{\Lambda_2} (z - w_1)^{-1}\,dz = 0$이고 원 위의 적분의 (3)에 의해 $\int_{\gamma_{0,2}} (z - w_1)^{-1}\,dz = 2\pi i$이므로 $2\pi i + 0 = 2\pi i$입니다. 반원을 크게 하여 $R = 4$로 두면 $|w_2| = 3 < 4$이므로 $\int_{\Gamma_4} (z - 3i)^{-1}\,dz = 2\pi i$가 됩니다.
:::

:::counterexample[경로 위에 놓인 점]
$w = 2i$이고 $R = 2$이면 $\operatorname{Im} w > 0$이지만 $|w| = 2 = R$이어서 (3)의 (i), (ii) 어디에도 들지 않습니다. 실제로 [[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $\gamma_{0,2}^{[0,\pi]}(\pi/2) = 2\exp(i\pi/2) = 2i$이므로 $w$는 $\Gamma_2$의 상에 있고, $(z - w)^{-1}$은 $w$에서 정의되지 않아 $\int_{\Gamma_2} (z - 2i)^{-1}\,dz$는 정해지지 않습니다. 실수축 위의 점 $w = 1$도 $\sigma_{-2,2}$의 상에 있어 같은 까닭으로 적분이 정해지지 않습니다. 반면 $w = -2i$는 $|w| = R$이지만 아래 반평면에 있어 $\Gamma_2$의 상에 없고, (3)의 (iii)에 의해 $\int_{\Gamma_2} (z + 2i)^{-1}\,dz = 0$입니다.
:::

## 확인 질문

:::check[$\operatorname{Im} w < 0$이고 $|w| < R$이면 $\int_{\Lambda_R} (z - w)^{-1}\,dz$는 무엇인가?]
$2\pi i$입니다. $w$는 실수축에도 원 $|z| = R$ 위에도 없으므로 (2)를 쓸 수 있고, (3)의 (iii)에 의해 $\int_{\Gamma_R} (z - w)^{-1}\,dz = 0$이며 원 위의 적분의 (3)에 의해 $\int_{\gamma_{0,R}} (z - w)^{-1}\,dz = 2\pi i$이므로, $\int_{\Lambda_R} (z - w)^{-1}\,dz = 2\pi i - 0 = 2\pi i$입니다. 아래 반원 경로열은 아래쪽 반원판 안의 점을 한 번 돕니다.
:::

:::check[실수축 위의 점 $w$이고 $|w| > R$이면 $\int_{\Gamma_R} (z - w)^{-1}\,dz$는 무엇인가?]
$0$입니다. (3)은 이 경우를 다루지 않지만, $w = \iota(x)$이고 $|x| > R$이라 합시다. $x > R$이면 $\Gamma_R$의 상의 점 $z$는 (1)에 의해 $\operatorname{Re} z \le |z| \le R < x$이므로 $\Gamma_R$의 상은 $\operatorname{Re} z < x$인 반평면에 들고, 이 반평면은 $w$를 품지 않습니다. 증명의 반평면 논법을 허수부 대신 실수부로 쓰면 이 반평면도 별 모양 열린집합이므로, 코시 정리에 의해 적분은 $0$입니다. $x < -R$이면 $\operatorname{Re} z > x$인 반평면으로 같습니다.
:::
