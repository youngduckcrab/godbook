---
title: 유수와 원 위의 적분의 예
title_en: Examples of Residues and Circle Integrals
aliases: [유수의 예, residue examples]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "세 함수 (z + 1)/(z²(z − 2)), 1/(z(exp(z) − 1)), exp(z)/(z²(z − 1)) 의 유수를 구하고, 원 위의 유수 정리로 원점을 중심으로 하는 원 위의 적분을 반지름에 따라 계산한다. 첫째 함수는 두 유수의 합이 0 이라 큰 원 위의 적분이 0 이고, 둘째 함수는 2πi 와 −2πi 의 유수가 서로 지워져 반지름이 2π 를 넘어도 적분이 −πi 로 그대로이다."
requires: [residue-theorem-on-circles, residue, singularity-examples, integrals-over-circles, computing-residues, isolated-singularity, complex-exponential-is-onto, trigonometric-values-and-pi-estimates, derivative-of-complex-exponential, complex-exponential-function, complex-derivative, complex-derivative-rules, complex-finite-sum, path-in-the-complex-plane, path-integral, complex-plane-as-metric-space, open-ball-is-open, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, definition-of-pi]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Variations on a Theme 절, Example ex52, source/sec_variationstheme.ptx:130–186; 5장 연습문제, Exercise ex_5_1, source/exercises-chap5.ptx:102–201; 9장 연습문제, source/exercises-chap9.ptx:194–244; 9장 연습문제, Exercise ex_9_2, source/exercises-chap9.ptx:72–138; Residues 절, source/sec_residues.ptx:302–328; Cauchy's Integral Formula 절, source/sec_CIF.ptx:344–370"
    checked: original
    note: "Variations on a Theme 절의 Example ex52(sec_variationstheme.ptx:130–186)는 ∫_{C[0,2]} dz/(z²(z − 1)) 을 0 과 1 을 따로 도는 두 닫힌 경로로 나눈 뒤 코시 적분 공식과 도함수의 적분 공식으로 구한다. (3)의 함수는 그 피적분함수에 exp(z) 를 곱한 것이고, (3)의 r > 1 인 적분은 원 안의 위수 2 인 극 0 과 단순극 1 을 따로 계산해 더한다는 점에서 같은 발상이다. 5장 연습문제 ex_5_1(exercises-chap5.ptx:102–201)은 1/((z + 4)(z² + 1)), exp(2z)/((z − 1)²(z − 2)) 등을 원 C[0, 3] 위에서 적분하게 한다. 9장 연습문제(194–244줄)는 ∫_{C[0,2]} exp(z)/(z³ + z) dz 를 유수로 구하게 하는데, (3)의 함수 exp(z)/(z²(z − 1)) 은 그것과 같이 exp 를 다항식으로 나눈 함수의 원 위의 적분을 극마다의 유수로 구한다는 점에서 같은 발상이다. 같은 연습문제의 ∫_{C[i,2]} dz/(z(z² + z − 2)) 는 분모가 일차 인수로 나뉘는 유리함수의 원 위의 적분이라는 점에서 (1)과 같은 종류이다. 9장 연습문제 ex_9_2(72–138줄)는 원 C[0, 3] 위의 여섯 적분을 구하게 하고 그 가운데 ∫ dz/((z + 4)(z² + 1)) 는 원 안과 밖에 극이 있는 유리함수이다. Residues 절의 예와 SageMath 계산(302–328줄)는 (z² + 2)/((exp(z) − 1)cos(z)) 의 2πi 에서의 유수를 exp(z) − 1 의 단순 영점에서 계산하는데, (2)의 ±2πi 에서의 유수도 exp(z) − 1 의 영점 2πi n 에서 생기는 단순극의 유수이다. Example ex52 의 적분 값은 0 인데, 이것은 두 극 0, 1 에서의 유수 −1 과 1 의 합이 0 이기 때문이고 (1)에서 두 극의 유수의 합이 0 이어서 두 극을 모두 품는 원 위의 적분이 0 인 것과 같은 현상이다. Cauchy's Integral Formula 절의 예(sec_CIF.ptx:344–370)는 ∫_{C[0,3]} exp(z)/(z² − 2z) dz 를 부분분수와 코시 적분 공식으로 극 0 과 2 의 몫으로 나눠 구하는데, (3)과 같이 exp 를 다항식으로 나눈 함수의 원 위의 적분을 극마다 나눠 구한다는 점에서 같은 발상이다."
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 연습문제, Exercise 5.3.9 (p.136)"
    checked: original
    note: "출처 Exercise 5.3.9 b)(p.136)는 ℂ 에서 유한 개의 고립 특이점을 빼고 정칙인 함수의 모든 유수와 무한대에서의 유수의 합이 0 임을 보이게 한다. (1)의 함수는 분모의 차수가 분자의 차수보다 2 크고 두 유수의 합이 0 이어서 큰 원 위의 적분이 0 인데, 이것은 그 연습문제에서 무한대에서의 유수가 0 인 경우에 해당한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
유수 $\operatorname{Res}$와 유한 개의 점을 뺀 집합에서의 유수는 [[residue|유수]]의 것이고, 원 위의 유수 정리는 [[residue-theorem-on-circles|원 위의 유수 정리]]의 것이다. 원 경로 $\gamma_{a,r}$는 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\mathbb{C}$의 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 아래의 $r$, $\rho$는 양의 실수이다.

1. (**두 극의 유수의 합이 $0$인 유리함수**) $G = \mathbb{C}$, $Z = \{0, 2\}$로 두고, $z$에서의 값이
   $$
   f(z) = \frac{z + 1}{z^2 (z - 2)}
   $$
   인 정칙함수 $f : \mathbb{C} - Z \to \mathbb{C}$를 보자. 그러면 $\operatorname{Res}(f, 0) = -3/4$, $\operatorname{Res}(f, 2) = 3/4$이고, $r \ne 2$이면
   $$
   \int_{\gamma_{0,r}} f =
   \begin{cases}
   -3\pi i / 2 & (r < 2), \\
   0 & (r > 2)
   \end{cases}
   $$
   이다.
2. (**유수가 서로 지워지는 두 극**) $G = B(0, 7)$, $Z = \{0, 2\pi i, -2\pi i\}$로 두자. $Z \subseteq G$이고, $G - Z$의 모든 점 $z$에서 $z \ne 0$이고 $\exp(z) \ne 1$이며, $z$에서의 값이
   $$
   f(z) = \frac{1}{z\,(\exp(z) - 1)}
   $$
   인 함수 $f : G - Z \to \mathbb{C}$는 정칙함수이다. $\operatorname{Res}(f, 0) = -1/2$, $\operatorname{Res}(f, 2\pi i) = 1/(2\pi i)$, $\operatorname{Res}(f, -2\pi i) = -1/(2\pi i)$이고, $\rho < 7$이고 $\rho \ne 2\pi$이면
   $$
   \int_{\gamma_{0,\rho}} f = -\pi i
   $$
   이다.
3. (**지수함수를 다항함수로 나눈 함수**) $G = \mathbb{C}$, $Z = \{0, 1\}$로 두고, $z$에서의 값이
   $$
   g(z) = \frac{\exp(z)}{z^2 (z - 1)}
   $$
   인 정칙함수 $g : \mathbb{C} - Z \to \mathbb{C}$를 보자. 그러면 $\operatorname{Res}(g, 0) = -2$, $\operatorname{Res}(g, 1) = \exp(1)$이다. $r < 1$이면 $\int_{\gamma_{0,r}} g = -4\pi i$이고, $r > 1$이면
   $$
   \int_{\gamma_{0,r}} g = 2\pi i\,(\exp(1) - 2)
   $$
   이다.
:::

:::english
Residues $\operatorname{Res}$ and residues on a set with finitely many points removed are those of the entry on residues, and the residue theorem on circles is that of its entry. Circle paths $\gamma_{a,r}$ are those of the entry on paths, and path integrals those of the entry on path integrals. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in place of complex numbers those of the entry on the field of complex numbers, absolute values those of the entry on the modulus of a complex number, powers those of the entry on powers of a complex number, the complex exponential function $\exp$ that of its entry, and $\pi$ that of the entry on the definition of pi. Open balls $B(a, R)$ of $\mathbb{C}$ are those of the entry on the metric of the complex plane, and holomorphic functions those of the entry on the complex derivative. Below, $r$ and $\rho$ are positive real numbers.

1. (**A rational function whose two residues add up to $0$**) Put $G = \mathbb{C}$ and $Z = \{0, 2\}$, and consider the holomorphic function $f : \mathbb{C} - Z \to \mathbb{C}$ whose value at $z$ is
   $$
   f(z) = \frac{z + 1}{z^2 (z - 2)}.
   $$
   Then $\operatorname{Res}(f, 0) = -3/4$ and $\operatorname{Res}(f, 2) = 3/4$, and if $r \ne 2$,
   $$
   \int_{\gamma_{0,r}} f =
   \begin{cases}
   -3\pi i / 2 & (r < 2), \\
   0 & (r > 2).
   \end{cases}
   $$
2. (**Two poles whose residues cancel**) Put $G = B(0, 7)$ and $Z = \{0, 2\pi i, -2\pi i\}$. Then $Z \subseteq G$; at every point $z$ of $G - Z$ we have $z \ne 0$ and $\exp(z) \ne 1$; and the function $f : G - Z \to \mathbb{C}$ whose value at $z$ is
   $$
   f(z) = \frac{1}{z\,(\exp(z) - 1)}
   $$
   is holomorphic. We have $\operatorname{Res}(f, 0) = -1/2$, $\operatorname{Res}(f, 2\pi i) = 1/(2\pi i)$ and $\operatorname{Res}(f, -2\pi i) = -1/(2\pi i)$, and if $\rho < 7$ and $\rho \ne 2\pi$,
   $$
   \int_{\gamma_{0,\rho}} f = -\pi i.
   $$
3. (**The exponential function divided by a polynomial function**) Put $G = \mathbb{C}$ and $Z = \{0, 1\}$, and consider the holomorphic function $g : \mathbb{C} - Z \to \mathbb{C}$ whose value at $z$ is
   $$
   g(z) = \frac{\exp(z)}{z^2 (z - 1)}.
   $$
   Then $\operatorname{Res}(g, 0) = -2$ and $\operatorname{Res}(g, 1) = \exp(1)$. If $r < 1$, then $\int_{\gamma_{0,r}} g = -4\pi i$, and if $r > 1$,
   $$
   \int_{\gamma_{0,r}} g = 2\pi i\,(\exp(1) - 2).
   $$
:::

## 직관

세 예는 모두 같은 순서로 계산합니다. 먼저 특이점마다 유수를 구하고, 원 위의 유수 정리의 (2)로 원 안에 있는 특이점의 유수만 더해 $2\pi i$를 곱합니다. 반지름이 특이점의 절댓값을 지날 때마다 그 절댓값을 갖는 특이점의 유수가 합에 더해지므로, 적분은 그런 반지름에서만 바뀔 수 있습니다. (2)에서는 $2\pi i$와 $-2\pi i$가 같은 절댓값을 가져 두 유수가 한꺼번에 더해지고, 그 합이 $0$이라 적분이 바뀌지 않습니다.

(1)과 (2)의 유수는 [[singularity-examples|고립 특이점의 예]]에서 로랑 계수로 이미 구한 것입니다. 유수는 로랑 전개의 $(z - a)^{-1}$의 계수 $d_1$이므로 그 계수를 그대로 읽으면 됩니다. (3)은 [[computing-residues|유수의 계산]]의 공식으로 구합니다. $0$은 위수 $2$인 극이라 $\exp(z)/(z - 1)$의 도함수가 필요하고, $1$은 단순극이라 $\exp(z)/z^2$의 값만 있으면 됩니다.

반지름이 커질 때 값이 꼭 바뀌는 것은 아닙니다. (1)에서는 두 유수의 합이 $0$이라 두 극을 모두 품는 원 위의 적분은 $0$이고, (2)에서는 $2\pi i$와 $-2\pi i$의 유수가 서로 지워져 두 점을 새로 품어도 적분이 그대로입니다. 반지름이 특이점의 절댓값과 같으면 특이점이 원 위에 놓여 적분 자체가 정해지지 않으므로 진술에서 뺐습니다.

## 증명

:::idea
(1)과 (2)의 유수는 고립 특이점의 예의 로랑 계수에서 읽고, (2)에서는 정의역이 달라도 특이점 근처에서 같은 함수이므로 유수의 국소성을 씁니다. (3)의 유수는 거듭제곱으로 나눈 꼴의 공식입니다. 적분은 모두 원 위의 유수 정리의 (2)입니다.
:::

:::hint
(2)에서 $B(0, 7)$의 점 가운데 $\exp(z) = 1$인 것이 셋뿐이라는 것은 $2\pi < 7 < 4\pi$에서 나옵니다. $3 < \pi < 16/5$를 씁니다.
:::

:::proof
**(1).** $\mathbb{C} - Z$의 점에서 분모 $z^2(z - 2)$는 $0$이 아니므로 $f$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (3)과 (4)의 (i)에 의해 정칙함수입니다([[singularity-examples|고립 특이점의 예]]의 (1)도 이것을 진술합니다).

*유수.* [[residue|유수]]의 유한 개의 점을 뺀 집합에서의 유수의 정의에 의해 $\operatorname{Res}(f, 0)$은 $f$를 $G - (Z - \{0\}) = \mathbb{C} - \{2\}$에서 $0$을 뺀 집합 위의 함수로 본 유수, 곧 $G = \mathbb{C} - \{2\}$, $a = 0$으로 본 $f$의 $0$에서의 로랑 계수 $d_1$이고, 고립 특이점의 예의 (1)의 (i)에 의해 $-3/4$입니다. 마찬가지로 $\operatorname{Res}(f, 2)$는 $G = \mathbb{C} - \{0\}$, $a = 2$로 본 $f$의 $d_1$이고, 같은 항목의 (1)의 (ii)에 의해 $3/4$입니다.

*적분.* $G = \mathbb{C}$는 열린집합이고 $C(0, r) \subseteq \mathbb{C}$입니다. $|0| = 0 \ne r$, $|2| = 2 \ne r$이므로 $Z$의 어느 점도 원 위에 없습니다. $r < 2$이면 $Z \cap B(0, r) = \{0\}$이고, $r > 2$이면 $Z \cap B(0, r) = \{0, 2\}$입니다. [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)와 [[complex-finite-sum]]의 (2)(한 항과 두 항의 합)에 의해
$$
\begin{aligned}
r < 2:&\quad \int_{\gamma_{0,r}} f = 2\pi i \cdot \Bigl(-\frac{3}{4}\Bigr) \\
&\quad\qquad = -\frac{3\pi i}{2}, \\
r > 2:&\quad \int_{\gamma_{0,r}} f = 2\pi i \Bigl(-\frac{3}{4} + \frac{3}{4}\Bigr) \\
&\quad\qquad = 0
\end{aligned}
$$
입니다.

**(2).** *$Z$와 $G$.* [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로
$$
2\pi < \frac{32}{5} < 7 < 12 < 4\pi
$$
입니다. 정수 $n$에서 $|2\pi i n| = 2\pi |n|$이므로, $|n| \le 1$이면 $|2\pi i n| \le 2\pi < 7$이고 $|n| \ge 2$이면 $|2\pi i n| \ge 4\pi > 7$입니다. 따라서 $2\pi i \mathbb{Z} \cap B(0, 7) = Z$이고, 특히 $Z \subseteq G$입니다. [[complex-exponential-is-onto|복소 지수함수는 전사]]의 (5)에 의해 $\exp(z) = 1$인 것은 정확히 $z \in 2\pi i\mathbb{Z}$일 때이므로, $z \in G - Z$이면 $\exp(z) \ne 1$이고, $0 \in Z$이므로 $z \ne 0$입니다. 그러면 $z(\exp(z) - 1) \ne 0$이고, $f$는 복소 미분의 법칙의 (2), (3)과 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 정칙함수입니다.

*$0$에서의 유수.* $\operatorname{Res}(f, 0)$은 $f$를 $G_0 = G - \{2\pi i, -2\pi i\}$에서 $0$을 뺀 집합 위의 함수로 본 유수입니다. 고립 특이점의 예의 (2)의 (i)은 같은 식의 함수를 $B(0, \pi) - \{0\}$ 위에서 보고 $d_1 = -1/2$를 줍니다. $|\pm 2\pi i| = 2\pi > \pi$이고 $\pi < 7$이므로 $B(0, \pi) \subseteq G_0 \cap B(0, \pi)$이고, $0 < |z| < \pi$인 모든 $z$에서 두 함수의 값은 같습니다. 유수의 (2)의 (ii)에 의해 $\operatorname{Res}(f, 0) = -1/2$입니다.

*$\pm 2\pi i$에서의 유수.* $n = 1$ 또는 $n = -1$이라 하고 $a_n = 2\pi i n$, $G_{a_n} = G - (Z - \{a_n\})$으로 둡니다. $s = 7 - 2\pi$로 두면 $0 < s < 1 < \pi$입니다. $|z - a_n| < s$이면 $|z| \le |a_n| + |z - a_n| < 2\pi + s = 7$이므로 $z \in G$이고, $Z$의 다른 두 점은 $a_n$과의 거리가 $2\pi$ 또는 $4\pi$로 $s$보다 크므로 $z$는 그 점들이 아닙니다. 따라서 $B(a_n, s) \subseteq G_{a_n}$이고, $s < \pi$이므로 $B(a_n, s) \subseteq B(a_n, \pi)$입니다. 고립 특이점의 예의 (2)의 (ii)는 같은 식의 함수를 $B(a_n, \pi) - \{a_n\}$ 위에서 보고 $d_1 = 1/(2\pi i n)$을 주고, $0 < |z - a_n| < s$인 모든 $z$에서 두 함수의 값은 같습니다. 유수의 (2)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{Res}(f, 2\pi i) &= \frac{1}{2\pi i}, \\
\operatorname{Res}(f, -2\pi i) &= -\frac{1}{2\pi i}
\end{aligned}
$$
입니다.

*적분.* $\rho < 7$이므로 $C(0, \rho) \subseteq B(0, 7) = G$이고, $|0| = 0$, $|\pm 2\pi i| = 2\pi$는 $\rho$와 다르므로 $Z$의 어느 점도 원 위에 없습니다. $\rho < 2\pi$이면 $Z \cap B(0, \rho) = \{0\}$이고, 원 위의 유수 정리의 (2)에 의해 $\int_{\gamma_{0,\rho}} f = 2\pi i \cdot (-1/2) = -\pi i$입니다. $2\pi < \rho$이면 $Z \cap B(0, \rho) = Z$이고, 같은 정리의 (2)를 늘어놓기 $0, 2\pi i, -2\pi i$로 쓰면
$$
\begin{aligned}
\int_{\gamma_{0,\rho}} f &= 2\pi i \Bigl(-\frac{1}{2} + \frac{1}{2\pi i} - \frac{1}{2\pi i}\Bigr) \\
&= -\pi i
\end{aligned}
$$
입니다.

**(3).** 분모 $z^2(z - 1)$은 $\mathbb{C} - Z$에서 $0$이 아니므로 $g$는 복소 미분의 법칙의 (2), (3)과 복소 지수함수의 도함수의 (1)에 의해 정칙함수입니다.

*$0$에서의 유수.* $\operatorname{Res}(g, 0)$은 $g$를 $\mathbb{C} - \{1\}$에서 $0$을 뺀 집합 위의 함수로 본 유수입니다. $z$에서의 값이 $u(z) = \exp(z)/(z - 1)$인 함수 $u : \mathbb{C} - \{1\} \to \mathbb{C}$는 정칙함수이고 $0$과 $1$이 아닌 모든 $z$에서 $g(z) = u(z)/z^2$입니다. 몫의 법칙(복소 미분의 법칙의 (3))과 복소 지수함수의 도함수의 (1)에 의해
$$
\begin{aligned}
u'(z) &= \frac{\exp(z)(z - 1) - \exp(z)}{(z - 1)^2} \\
&= \frac{\exp(z)(z - 2)}{(z - 1)^2}
\end{aligned}
$$
이고 $u'(0) = \exp(0)(-2)/1 = -2$입니다. [[computing-residues|유수의 계산]]의 (1)($m = 2$)에 의해 $\operatorname{Res}(g, 0) = u'(0)/1! = -2$입니다.

*$1$에서의 유수.* $\operatorname{Res}(g, 1)$은 $g$를 $\mathbb{C} - \{0\}$에서 $1$을 뺀 집합 위의 함수로 본 유수입니다. $z$에서의 값이 $v(z) = \exp(z)/z^2$인 함수 $v : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고 $0$과 $1$이 아닌 모든 $z$에서 $g(z) = v(z)/(z - 1)$이므로, 유수의 계산의 (1)($m = 1$)에 의해 $\operatorname{Res}(g, 1) = v(1) = \exp(1)$입니다.

*적분.* $|0| = 0 \ne r$, $|1| = 1 \ne r$입니다. $r < 1$이면 $Z \cap B(0, r) = \{0\}$이고 $r > 1$이면 $Z \cap B(0, r) = \{0, 1\}$이므로, 원 위의 유수 정리의 (2)에 의해
$$
\begin{aligned}
r < 1:&\quad \int_{\gamma_{0,r}} g = 2\pi i \cdot (-2) \\
&\quad\qquad = -4\pi i, \\
r > 1:&\quad \int_{\gamma_{0,r}} g = 2\pi i\,(\exp(1) - 2)
\end{aligned}
$$
입니다.
:::

## 예시와 반례

:::example[원점이 아닌 점을 중심으로 하는 원]
(3)의 $g$를 중심이 $1$이고 반지름이 $1/2$인 원 $\gamma_{1,1/2}$ 위에서 적분해 봅시다. $|1 - 1| = 0 < 1/2$이고 $|0 - 1| = 1 > 1/2$이므로 $Z$의 어느 점도 원 위에 없고 $Z \cap B(1, 1/2) = \{1\}$입니다. 원 위의 유수 정리의 (2)를 $a = 1$, $r = 1/2$로 쓰면
$$
\int_{\gamma_{1,1/2}} g = 2\pi i \operatorname{Res}(g, 1) = 2\pi i \exp(1)
$$
입니다. (3)의 두 적분과 비교하면 $2\pi i(\exp(1) - 2)$에서 $-4\pi i$를 뺀 값이 $2\pi i\exp(1)$이므로, 이 예에서 큰 원 위의 적분에서 작은 원 위의 적분을 빼면 $1$ 둘레의 작은 원 위의 적분과 같습니다. 세 값 모두 원 안의 유수만 더한 것이기 때문입니다.
:::

:::counterexample[원 위에 특이점이 놓인 원]
(3)의 $g$와 단위원 $\gamma_{0,1}$을 봅시다. $\gamma_{0,1}(0) = 1$이므로 특이점 $1$은 원 $\gamma_{0,1}$의 상에 있습니다. $g$는 $1$에서 정의되지 않으므로 $g$는 그 상 위의 함수가 아니고, $\int_{\gamma_{0,1}} g$는 경로 적분의 정의대로는 정해지지 않습니다. 반지름이 $1$보다 조금 작을 때의 값 $-4\pi i$와 조금 클 때의 값 $2\pi i(\exp(1) - 2)$는 서로 다르므로, 두 값 가운데 하나를 반지름 $1$일 때의 값으로 정할 근거도 없습니다. 그래서 (3)은 $r \ne 1$을 가정합니다.
:::

## 확인 질문

:::check[(1)에서 $\operatorname{Res}(f, 0)$으로 로랑 계수 $d_2 = -1/2$를 쓰면 원 $\gamma_{0,1}$ 위의 적분은 어떻게 틀리는가?]
$2\pi i \cdot (-1/2) = -\pi i$가 되어 맞는 값 $-3\pi i/2$와 다릅니다. 원 위에서 $(z - 0)^{-2}$의 적분은 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 $0$이므로, 적분에 남는 것은 $(z - 0)^{-1}$의 계수 $d_1 = -3/4$뿐입니다. 유수는 극의 위수와 상관없이 늘 $d_1$입니다.
:::

:::check[(2)의 $f$를 $G = B(0, 7)$ 대신 $G = B(0, 13)$에서 보면 반지름 $\rho$가 $4\pi$와 $13$ 사이인 원 위의 적분은 무엇인가?]
$-\pi i$입니다. $4\pi < 13 < 6\pi$이므로 $B(0, 13)$에서 $\exp(z) = 1$인 점은 $0$, $\pm 2\pi i$, $\pm 4\pi i$의 다섯이고, (2)의 증명과 같은 방법으로 $\pm 4\pi i$에서의 유수는 고립 특이점의 예의 (2)의 (ii)에 의해 $\pm 1/(4\pi i)$입니다. 이 둘도 서로 지워지므로 원 안의 유수의 합은 여전히 $-1/2$이고 적분은 $2\pi i \cdot (-1/2) = -\pi i$입니다.
:::
