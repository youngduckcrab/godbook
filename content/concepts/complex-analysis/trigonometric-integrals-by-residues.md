---
title: 유수로 하는 삼각함수의 적분
title_en: Trigonometric Integrals by Residues
aliases: [삼각함수의 적분과 유수, a + b cos t 의 역수의 적분, 유수 정리로 하는 삼각함수의 적분, trigonometric integrals by the residue theorem, integral of 1/(a + b cos t)]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "|b| < a 인 실수 a, b 에 대하여 0 에서 2π 까지 1/(a + b cos t) 와 1/(a + b sin t) 의 적분이 모두 2π/√(a² − b²) 이라는 것을 증명한다. 단위원 위의 경로 적분으로 바꾼 뒤, 단위원 안에 있는 분모의 근 하나에서의 유수로 계산한다. 분모가 되는 이차 다항함수의 두 근과 그 절댓값도 진술한다."
requires: [function, interval, riemann-integral, linearity-of-the-integral, order-properties-of-reals, absolute-value, square-root-exists, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, subspace-and-continuity, path-in-the-complex-plane, path-integral, cosine-and-sine, complex-derivative, complex-derivative-rules, complex-polynomial-function, isolated-singularity, residue, computing-residues, residue-theorem-on-circles, periodicity-of-trigonometric-functions, circle-integral-as-trigonometric-integral]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Example 5.3.7 앞 문단과 Example 5.3.7 (p.135); 5.3절 연습문제, Exercise 5.3.7 (p.135); 7.2.1 소절 The Dirichlet problem in a disc and the Poisson kernel, Proposition 7.2.2 와 그 증명 (pp.171–172)"
    checked: original
    note: "출처 Example 5.3.7(p.135)은 c > 1 일 때 ∫_0^{2π} 1/(c + cos θ) dθ 를 단위원 위의 −2i ∫ 1/(z² + 2cz + 1) dz 로 바꾸고, 두 단순극 −c ± √(c² − 1) 가운데 단위원 안의 하나 −c + √(c² − 1) 에서의 유수로 2π/√(c² − 1) 을 얻는다. 이것은 (3)에서 a = c, b = 1 인 경우이고, 이 항목의 증명의 분모 bz² + 2az + b 와 계수 −2i 도 같은 꼴이다. 출처는 두 극의 하나가 원 안에, 하나가 밖에 있다고만 적는다. 이 항목은 그것을 (2)의 |z₊| < 1 < |z₋| 로 진술하고 증명한다. 출처 Example 5.3.7 앞 문단(p.135)은 단위원 위에서 z̄ = 1/z 이고 z = e^{iθ} 이면 cos θ = (z + 1/z)/2, sin θ = (z − 1/z)/(2i) 라고 적는다. 출처 Exercise 5.3.7(p.135)은 (a) ∫_0^{2π} cos θ/(2 + cos θ) dθ 와 (b) ∫_0^{π} sin²θ/(2 + cos θ) dθ 를 유수 정리로 계산하게 한다. (a)의 피적분함수는 1 − 2/(2 + cos θ) 와 같다. 출처 Proposition 7.2.2 의 (ii)(pp.171–172)는 0 ≤ r < 1 에서 포아송 핵 P_r(θ) = (1/(2π))(1 − r²)/(1 + r² − 2r cos θ) 의 [−π, π] 위의 적분이 1 이라고 진술하고, 증명에서 그 적분을 원 ∂Δ_r(0) 위의 경로 적분으로 바꾸어 코시 적분 공식으로 계산한다. 0 < r < 1 이면 같은 피적분함수를 a = 1 + r², b = −2r 로 (3)에 쓴 것과 같은 결론이다."
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 ex_4_5 와 ex_poissonkernel, source/exercises-chap4.ptx:703–721, 722–740"
    checked: original
    note: "출처 연습문제 ex_4_5(exercises-chap4.ptx:703–721)는 사인을 지수함수로 쓰고 z = e^{iφ} 로 바꾸어 실적분 ∫_0^{2π} dφ/(2 + sin φ) 를 계산하게 하며, 답을 2π/√3 으로 준다. 이것은 (4)에서 a = 2, b = 1 인 경우이다. 출처 연습문제 ex_poissonkernel(722–740)은 0 < r < 1 일 때 (1/(2π)) ∫_0^{2π} (1 − r²)/(1 − 2r cos φ + r²) dφ = 1 을 증명하게 한다. 이것은 (3)에서 a = 1 + r², b = −2r 로 둔 경우이고, 그때 √(a² − b²) = 1 − r² 이다. 예시 '1/(5 − 4 cos t) 의 적분'의 피적분함수의 3 배는 r = 1/2 인 이 포아송 핵 (1 − r²)/(1 − 2r cos φ + r²) 이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
함수는 [[function]], 닫힌구간은 [[interval]], 실함수의 적분은 [[riemann-integral]]의 것이고, 실수의 순서와 절댓값은 [[order-properties-of-reals|실수의 순서 성질]]과 [[absolute-value]], 제곱근 $\sqrt{\ }$는 [[square-root-exists]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수의 절댓값은 [[modulus-of-complex-number]]의 것이다.

아래에서 $a$, $b$는 $|b| < a$인 실수이고 $s = \sqrt{a^2 - b^2}$이다.

1. (**분모의 부호**) $0 < a^2 - b^2$이고 $0 < s \le a$이다. $b \ne 0$이면 $s < a$이다. 모든 실수 $t$에서 $0 < a + b\cos t$이고 $0 < a + b\sin t$이다.
2. (**분모의 근**) $b \ne 0$이라 하고 실수
   $$
   z_+ = \frac{-a + s}{b}, \qquad z_- = \frac{-a - s}{b}
   $$
   를 두자. 그러면 $z_+ z_- = 1$이고 $|z_+| < 1 < |z_-|$이다. 모든 복소수 $z$에서
   $$
   \begin{aligned}
   &bz^2 + 2az + b \\
   &\quad = b(z - z_+)(z - z_-), \\
   &bz^2 + 2aiz - b \\
   &\quad = b(z - iz_+)(z - iz_-)
   \end{aligned}
   $$
   이고, $|iz_+| = |z_+|$, $|iz_-| = |z_-|$이며
   $$
   \begin{aligned}
   2bz_+ + 2a &= 2s, \\
   2b(iz_+) + 2ai &= 2is
   \end{aligned}
   $$
   이다.
3. (**코사인**) $t$에서의 값이 $(a + b\cos t)^{-1}$인 함수 $[0, 2\pi] \to \mathbb{R}$는 적분가능하고
   $$
   \int_0^{2\pi} \frac{1}{a + b\cos t}\,dt = \frac{2\pi}{s}
   $$
   이다.
4. (**사인**) $t$에서의 값이 $(a + b\sin t)^{-1}$인 함수 $[0, 2\pi] \to \mathbb{R}$는 적분가능하고
   $$
   \int_0^{2\pi} \frac{1}{a + b\sin t}\,dt = \frac{2\pi}{s}
   $$
   이다.
:::

:::english
Below, $a$ and $b$ are real numbers with $|b| < a$, and $s = \sqrt{a^2 - b^2}$.

1. (Sign of the denominator) $0 < a^2 - b^2$ and $0 < s \le a$; if $b \ne 0$ then $s < a$. For every real $t$, $0 < a + b\cos t$ and $0 < a + b\sin t$.
2. (Roots of the denominator) Let $b \ne 0$ and put $z_+ = (-a + s)/b$, $z_- = (-a - s)/b$. Then $z_+ z_- = 1$ and $|z_+| < 1 < |z_-|$. For every complex $z$,
   $$
   \begin{aligned}
   &bz^2 + 2az + b \\
   &\quad = b(z - z_+)(z - z_-), \\
   &bz^2 + 2aiz - b \\
   &\quad = b(z - iz_+)(z - iz_-),
   \end{aligned}
   $$
   $|iz_+| = |z_+|$, $|iz_-| = |z_-|$, and $2bz_+ + 2a = 2s$, $2b(iz_+) + 2ai = 2is$.
3. (Cosine) The function $[0, 2\pi] \to \mathbb{R}$ with value $(a + b\cos t)^{-1}$ at $t$ is integrable and
   $$
   \int_0^{2\pi} \frac{1}{a + b\cos t}\,dt = \frac{2\pi}{s}.
   $$
4. (Sine) The function $[0, 2\pi] \to \mathbb{R}$ with value $(a + b\sin t)^{-1}$ at $t$ is integrable and
   $$
   \int_0^{2\pi} \frac{1}{a + b\sin t}\,dt = \frac{2\pi}{s}.
   $$
:::

## 직관

[[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]은 $z = \exp(it)$로 두면 $\cos t$가 $(z + z^{-1})/2$가 되어, $\int_0^{2\pi}$의 적분이 단위원 위의 경로 적분이 된다는 것을 보였습니다. $a + b\cos t$를 그렇게 바꾸면 $(bz^2 + 2az + b)/(2z)$이므로, 그 역수의 적분은 단위원 위의 유리함수 $-2i/(bz^2 + 2az + b)$의 경로 적분입니다. 이제 [[residue-theorem-on-circles|원 위의 유수 정리]]로 단위원 안에 있는 분모의 근에서의 유수만 구하면 됩니다.

$b \ne 0$일 때 분모의 두 근 $z_+$, $z_-$는 곱이 $1$이므로, 둘이 단위원 위에 있지 않다면 하나는 안에, 하나는 밖에 있습니다. 가정 $|b| < a$ 아래에서는 두 근이 단위원 위에 오지 않습니다. $a = |b| > 0$이면 $a + b\cos t$가 어떤 $t$에서 $0$이 되어 피적분함수가 정의되지 않고, 그때 두 근은 $1$이나 $-1$ 하나로 겹쳐 단위원 위에 놓입니다(아래 반례). 안쪽 근 $z_+$에서 분모의 미분계수가 $2s$이므로 유수는 $-2i/(2s) = -i/s$이고, $2\pi i$를 곱하면 $2\pi/s$입니다.

사인도 같습니다. $\sin t = (z - z^{-1})/(2i)$이므로 분모는 $bz^2 + 2aiz - b$가 되고, 그 근은 코사인의 근에 $i$를 곱한 $iz_\pm$이라 절댓값이 같습니다. $b = 0$이면 피적분함수는 상수 $1/a$이고 $s = a$이므로 등식은 바로 나옵니다. 유수로 계산하는 것은 $b \ne 0$인 경우입니다.

## 증명

:::idea
(3)의 $b \ne 0$인 경우: 단위원 위의 적분 항목의 (3)으로 $\int_0^{2\pi} (a + b\cos t)^{-1}\,dt$를 $\gamma_{0,1}$ 위의 $-2i/(bz^2 + 2az + b)$의 경로 적분으로 바꾸고, 원 위의 유수 정리의 (2)를 $Z = \{z_+, z_-\}$로 쓴다. 원 안에 있는 것은 $z_+$뿐이고, 그 유수는 단순 영점으로 나눈 몫의 공식으로 $-i/s$이다. (4)는 $-2i$ 자리에 $2$, 분모 자리에 $bz^2 + 2aiz - b$를 넣은 같은 계산이다.
:::

:::hint
$|z_+| < 1$은 $a - s < |b|$, 곧 $a - |b| < s$와 같고, 두 쪽이 양수이므로 제곱해 비교하면 $(a - |b|)^2 < a^2 - b^2$, 곧 $2b^2 < 2a|b|$이다. 이것은 $|b| < a$에서 나온다.
:::

:::proof
아래에서 [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]을 "단위원 항목", [[residue-theorem-on-circles|원 위의 유수 정리]]를 "유수 정리", [[computing-residues|유수의 계산]]을 "유수의 계산", [[complex-derivative-rules|복소 미분 법칙]]을 "미분 법칙", [[order-properties-of-reals|실수의 순서 성질]]을 "순서 성질"로 줄여 쓴다. 함수 $\iota$가 단사인 환 준동형이고 $0$이 아닌 수의 역수와 몫을 지킨다는 것은 [[complex-field]]의 (2)의 (i)이다.

**1의 증명.** [[absolute-value]]의 (2)에 의해 $0 \le |b|$이고, $|b| < a$이므로 순서 성질의 (1)의 (v)에 의해 $0 < a$이다. 순서 성질의 (7)의 (i)과 절댓값의 (5)에 의해 $bb = |b|\,|b| < aa$이다. 순서 성질의 (3)의 (i)에 의해 $0 < a^2 - b^2$이다. [[square-root-exists]]의 (1)에 의해 $0 \le s$이고 $ss = a^2 - b^2 \ne 0$이므로 $s \ne 0$, 곧 $0 < s$이다. 순서 성질의 (5)의 (iii)에 의해 $0 \le b^2$이므로 $a^2 - b^2 \le a^2$이고, $b \ne 0$이면 순서 성질의 (5)의 (i)에 의해 $a^2 - b^2 < a^2$이다. 제곱근의 (2)에 의해 $\sqrt{a^2} = a$이며 $s \le a$이고, $b \ne 0$이면 $s < a$이다.

$t$를 실수라 하자. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $|\cos t| \le 1$이므로, 절댓값의 (4)와 순서 성질의 (4)의 (iii)에 의해 $|b\cos t| = |b|\,|\cos t| \le |b| < a$이다. 절댓값의 (6)과 순서 성질의 (3)의 (iii)에 의해 $-(b\cos t) \le |b\cos t| < a$이므로, 순서 성질의 (2)의 (ii)에 의해 $0 < a + b\cos t$이다. $\sin t$도 같다.

**2의 증명.** $b \ne 0$이라 하자. $z_+ + z_- = -2a/b$이고, $s^2 = a^2 - b^2$이므로
$$
\begin{aligned}
z_+ z_- &= \frac{(-a + s)(-a - s)}{b^2} \\
&= \frac{a^2 - s^2}{b^2} = 1
\end{aligned}
$$
이다. 모든 복소수 $z$에서 체 $\mathbb{C}$의 계산으로
$$
\begin{aligned}
&b(z - z_+)(z - z_-) \\
&\quad = bz^2 - b(z_+ + z_-)z + bz_+z_- \\
&\quad = bz^2 + 2az + b
\end{aligned}
$$
이고, $i^2 = -1$이므로
$$
\begin{aligned}
&b(z - iz_+)(z - iz_-) \\
&\quad = bz^2 - bi(z_+ + z_-)z + bi^2 z_+z_- \\
&\quad = bz^2 + 2aiz - b
\end{aligned}
$$
이다. 또 $2bz_+ + 2a = 2(-a + s) + 2a = 2s$이고 $2b(iz_+) + 2ai = 2i(-a + s) + 2ai = 2is$이다. [[modulus-of-complex-number]]의 (5)에 의해 $|i| = 1$이고, 그 항목의 (3)에 의해 $|iz_\pm| = |i|\,|z_\pm| = |z_\pm|$이다.

절댓값의 (4)와 (9), 그리고 (1)의 $s < a$와 절댓값의 (1)에 의해 $|z_+| = |s - a|\,|b|^{-1} = (a - s)|b|^{-1}$이다. $|b| < a$의 두 쪽에 $0 < |b|$를 곱하면 순서 성질의 (4)의 (i)에 의해 $|b|\,|b| < a|b|$이고, 따라서
$$
\begin{aligned}
(a - |b|)^2 &= a^2 - 2a|b| + b^2 \\
&< a^2 - 2b^2 + b^2 = s^2
\end{aligned}
$$
이다. $0 < a - |b|$이고 $0 < s$이므로 순서 성질의 (7)의 (iii)에 의해 $a - |b| < s$, 곧 $a - s < |b|$이다. 양수 $|b|^{-1}$을 곱하면($0 < |b|^{-1}$은 순서 성질의 (6)의 (i)) $|z_+| < 1$이다. 또 $0 < s$이므로 $|z_-| = (a + s)|b|^{-1}$이고 $|b| < a < a + s$이므로 $1 < |z_-|$이다.

**3의 증명.** $u : [0, 2\pi] \to \mathbb{R}$를 $t$에서의 값이 $(a + b\cos t)^{-1}$인 함수라 하자. (1)에 의해 $u$는 정의된다.

*$b = 0$인 경우.* $s = \sqrt{a^2} = a$이고 $u$는 값이 $a^{-1}$인 상수함수이므로, [[riemann-integral]]의 (5)에 의해 $u$는 적분가능하고 $\int_0^{2\pi} u = 2\pi a^{-1} = 2\pi/s$이다.

*$b \ne 0$인 경우.* $D(z) = bz^2 + 2az + b$로 정한 함수 $D : \mathbb{C} \to \mathbb{C}$는 [[complex-polynomial-function|복소 다항함수]]이므로 미분 법칙의 (4)의 (iii)에 의해 정함수이고, 그 미분계수는 $D'(z) = 2bz + 2a$이다. $Z = \{z_+, z_-\}$로 두자. (2)의 인수분해와 체에서 곱이 $0$이면 한 인수가 $0$이라는 것에 의해 $D(z) = 0$인 것은 정확히 $z \in Z$일 때이므로, 미분 법칙의 (3)의 (iv)를 분자 $2z$와 상수 $-2i$로 쓰면 $\mathbb{C} - Z$는 열린집합이고, $z$에서의 값이 각각 $2z/D(z)$, $-2i/D(z)$인 함수 $F, h : \mathbb{C} - Z \to \mathbb{C}$는 정칙함수이다. $D(0) = b \ne 0$이므로 $0 \in \mathbb{C} - Z$이다.

$t \in [0, 2\pi]$이고 $z = \exp(it)$라 하자. 단위원 항목의 (2)에 의해 $\iota(\cos t) = (z + z^{-1})/2$이므로
$$
\begin{aligned}
\iota(a + b\cos t) &= a + b\,\frac{z + z^{-1}}{2} \\
&= \frac{D(z)}{2z}
\end{aligned}
$$
이다. (1)에 의해 $a + b\cos t \ne 0$이므로 $D(z) \ne 0$이고 $z \in \mathbb{C} - Z$이며, $\iota$가 역수를 지키므로 $\iota(u(t)) = 2z/D(z) = F(\exp(it))$이다. [[path-in-the-complex-plane|경로]]의 (3)과 단위원 항목의 (1)에 의해 단위원 $\mathbb{T}$의 점은 $0 \le t \le 2\pi$인 $\exp(it)$이므로 $\mathbb{T} \subseteq \mathbb{C} - Z$이다. [[complex-derivative|복소 미분]]의 (3)에 의해 $F$는 연속이므로 [[subspace-and-continuity]]의 (2)에 의해 $\mathbb{T}$ 위에서 연속이다. 단위원 항목의 (3)을 $S = \mathbb{C} - Z$와 이 $F$, $u$로 쓰면 $u$는 적분가능하고
$$
\iota\Bigl(\int_0^{2\pi} u\Bigr) = \int_{\gamma_{0,1}} \frac{F(z)}{iz}\,dz
$$
이다. $\mathbb{T}$의 점 $z$에서 $z \ne 0$이고 $F(z)/(iz) = 2z/(iz\,D(z)) = -2i/D(z) = h(z)$이므로, [[path-integral|경로 적분]]의 (1)에 의해 오른쪽은 $\int_{\gamma_{0,1}} h$이다.

유수 정리의 (2)를 $G = \mathbb{C}$, 중심 $0$, 반지름 $1$, 이 $Z$와 $f = h$로 쓴다. $\mathbb{C}$는 열린집합이고 $C(0, 1) \subseteq \mathbb{C}$이며, (2)에 의해 $|z_+| < 1 < |z_-|$이므로 $Z$의 점은 원 위에 없고 $Z \cap B(0, 1) = \{z_+\}$이다. 따라서
$$
\int_{\gamma_{0,1}} h = 2\pi i\,\operatorname{Res}(h, z_+)
$$
이다. 여기서 $\operatorname{Res}(h, z_+)$는 $h$를 $G_+ - \{z_+\}$ 위의 함수로 본 유수이고 $G_+ = \mathbb{C} - \{z_-\}$이다. [[isolated-singularity|고립 특이점]]의 (6)에 의해 $G_+$는 $z_+$를 원소로 갖는 열린집합이고 $G_+ - \{z_+\} = \mathbb{C} - Z$이다.

유수의 계산의 (4)를 $G = G_+$, 점 $z_+$, 값이 $-2i$인 상수함수와 $q = D|_{G_+}$로 쓴다. 상수함수와 $q$는 정칙함수이고([[complex-derivative|복소 미분]]의 (5)와 (4)의 (i)), $q(z_+) = 0$이며 (2)에 의해 $q'(z_+) = 2bz_+ + 2a = 2s \ne 0$이다. 그러면 $B(z_+, r) \subseteq G_+$이고 $0 < |z - z_+| < r$인 모든 $z$에서 $q(z) \ne 0$인 실수 $r > 0$이 있고, $V = B(z_+, r)$로 두면 $V - \{z_+\}$ 위의 함수 $-2i/q$의 유수는 $-2i/(2s) = -i/s$이다. 이 함수는 $h|_{V - \{z_+\}}$이고 $V$는 $z_+ \in V \subseteq G_+$인 열린집합이므로, [[residue|유수]]의 (2)의 (i)에 의해 $\operatorname{Res}(h, z_+) = -i/s$이다. 따라서
$$
\begin{aligned}
\iota\Bigl(\int_0^{2\pi} u\Bigr) &= 2\pi i \cdot \frac{-i}{s} \\
&= \frac{2\pi}{s} = \iota\Bigl(\frac{2\pi}{s}\Bigr)
\end{aligned}
$$
이고, $\iota$가 단사이므로 $\int_0^{2\pi} u = 2\pi/s$이다.

**4의 증명.** $v : [0, 2\pi] \to \mathbb{R}$를 $t$에서의 값이 $(a + b\sin t)^{-1}$인 함수라 하자. $b = 0$이면 (3)과 같이 $\int_0^{2\pi} v = 2\pi/s$이다. $b \ne 0$이라 하고, (3)의 증명에서 $D$, $z_\pm$, $F$, $h$를 각각
$$
\begin{gathered}
E(z) = bz^2 + 2aiz - b, \qquad iz_\pm, \\
\frac{2iz}{E(z)}, \qquad \frac{2}{E(z)}
\end{gathered}
$$
로 바꾼다. $z = \exp(it)$이면 단위원 항목의 (2)에 의해 $\iota(\sin t) = (z - z^{-1})/(2i)$이므로
$$
\begin{aligned}
\iota(a + b\sin t) &= a + b\,\frac{z - z^{-1}}{2i} \\
&= \frac{E(z)}{2iz}
\end{aligned}
$$
이고, $\iota(v(t)) = 2iz/E(z)$이며, $\mathbb{T}$의 점에서 $(2iz/E(z))/(iz) = 2/E(z)$이다. $E(0) = -b \ne 0$이다. (2)에 의해 $E$의 근은 정확히 $iz_+$, $iz_-$이고 $|iz_+| < 1 < |iz_-|$이며, 미분 법칙의 (4)의 (iii)에 의해 $E'(z) = 2bz + 2ai$이므로 $E'(iz_+) = 2is \ne 0$이다. (3)의 증명의 나머지를 그대로 따르면 원 안의 근 $iz_+$에서의 유수는 $2/(2is) = -i/s$이고
$$
\iota\Bigl(\int_0^{2\pi} v\Bigr) = 2\pi i \cdot \frac{-i}{s} = \iota\Bigl(\frac{2\pi}{s}\Bigr)
$$
이므로 $\int_0^{2\pi} v = 2\pi/s$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1/(5 − 4 cos t) 의 적분]
$a = 5$, $b = -4$로 두면 $|b| = 4 < 5 = a$이고 $s = \sqrt{25 - 16} = 3$입니다. (3)에 의해
$$
\int_0^{2\pi} \frac{1}{5 - 4\cos t}\,dt = \frac{2\pi}{3}
$$
입니다. (2)의 근은 $z_+ = (-5 + 3)/(-4) = 1/2$와 $z_- = (-5 - 3)/(-4) = 2$이고, 곱이 $1$이며 하나는 단위원 안에, 하나는 밖에 있습니다. $b$가 음수여도 (3)의 값은 $b$의 부호에 따르지 않습니다.
:::

:::example[분모를 제곱한 1/(2 + cos t)²]
(3)의 진술은 분모가 일차인 경우뿐이지만, 같은 방법은 분모의 거듭제곱에도 쓰입니다. $u(t) = (2 + \cos t)^{-2}$로 두고 $D(z) = z^2 + 4z + 1$이라 합시다($a = 2$, $b = 1$, $s = \sqrt{3}$). $z = \exp(it)$이면 증명에서처럼 $\iota(2 + \cos t) = D(z)/(2z)$이므로 $\iota(u(t)) = 4z^2/D(z)^2$이고, 단위원 위에서
$$
\frac{4z^2}{iz\,D(z)^2} = \frac{-4iz}{(z - z_+)^2 (z - z_-)^2}
$$
입니다. 여기서 $z_\pm = -2 \pm \sqrt{3}$이고 (2)에 의해 $|z_+| < 1 < |z_-|$입니다. [[circle-integral-as-trigonometric-integral|단위원 위의 적분과 삼각함수의 적분]]의 (3)과 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)를 증명에서처럼 쓰면 적분은 $2\pi i$와 $z_+$에서의 유수의 곱입니다. $z_+$는 위수 $2$인 극이므로 유수는 [[computing-residues|유수의 계산]]의 (1)을 $m = 2$, $G = \mathbb{C} - \{z_-\}$, $g(z) = -4iz/(z - z_-)^2$로 써서 $g'(z_+)$입니다. [[complex-derivative-rules|복소 미분 법칙]]의 (3)의 (iv)의 몫의 미분계수로
$$
g'(z) = \frac{4i(z + z_-)}{(z - z_-)^3}
$$
이고 $z_+ + z_- = -4$, $z_+ - z_- = 2\sqrt{3}$이므로 $g'(z_+) = -16i/(24\sqrt{3}) = -2i/(3\sqrt{3})$입니다. 따라서
$$
\begin{aligned}
\int_0^{2\pi} \frac{1}{(2 + \cos t)^2}\,dt &= 2\pi i \cdot \frac{-2i}{3\sqrt{3}} \\
&= \frac{4\pi}{3\sqrt{3}}
\end{aligned}
$$
이고, 이 값은 약 $2.4184$입니다.
:::

:::counterexample[a = b = 1 인 1/(1 + cos t)]
$a = b = 1$이면 $|b| < a$가 아닙니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)의 $\exp(i\pi) = -1$과 [[cosine-and-sine|코사인과 사인]]의 (6)에 의해 $\cos \pi = -1$이므로 $1 + \cos t$는 $t = \pi$에서 $0$이 되고, $t$에서의 값이 $(1 + \cos t)^{-1}$인 함수는 $[0, 2\pi]$ 전체에서 정의되지 않습니다. 따라서 $\int_0^{2\pi} (1 + \cos t)^{-1}\,dt$는 리만 적분이 아닙니다. 공식 $2\pi/\sqrt{a^2 - b^2}$에도 $0$으로 나누기가 생깁니다. 복소수 쪽에서는 분모 $z^2 + 2z + 1 = (z + 1)^2$의 근 $-1$이 단위원 위에 놓여 원 위의 유수 정리를 쓸 수 없습니다.
:::

## 확인 질문

:::check[0 에서 2π 까지 1/(5 + 3 sin t) 의 적분은?]
$a = 5$, $b = 3$이고 $s = \sqrt{25 - 9} = 4$이므로 (4)에 의해 $2\pi/4 = \pi/2$입니다. 단위원 안의 근은 $iz_+ = i(-5 + 4)/3 = -i/3$입니다.
:::

:::check[a = −5, b = 4 이면 1/(−5 + 4 cos t) 의 적분은?]
$a < 0$이라 (3)을 그대로 쓸 수는 없습니다. $-5 + 4\cos t = -(5 - 4\cos t)$이므로 피적분함수는 $-(5 - 4\cos t)^{-1}$이고, 첫째 예와 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 적분은 $-2\pi/3$입니다.
:::
