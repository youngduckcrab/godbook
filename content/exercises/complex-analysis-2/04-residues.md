---
written_by: Claude
status: reviewed
sources:
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:194–244 — 문제 '두 극을 가진 유리함수의 유수와 세 원 위의 적분'과 같은 종류의 계산(출처는 C[i − 1, 1] 위의 1/(z⁴ + 4), C[i, 2] 위의 1/(z(z² + z − 2)) 등 여섯 적분을 유수로 구하게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:14–56 — 문제 '$1/(\\exp(z) + 1)$의 유수와 원 위의 적분'과 같은 대상(출처는 1/(1 − exp(z)) 와 z/(1 − exp(z)) 의 극과 제거가능 특이점을 찾고 위수를 정하게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:256–264 — 문제 '변수를 상수배한 함수의 유수'에서 $\\lambda = -1$로 두면 얻는 것과 같은 결론(출처는 f 가 짝함수이면 0 에서의 유수가 0 임을 보이게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:385–405 — 문제 '영점과 극을 함께 가진 함수의 로그 도함수'와 같은 발상(출처는 g f′/f 의 닫힌 경로 적분을 2πi 로 나눈 것이 영점에서의 g 의 값의 합에서 극에서의 g 의 값의 합을 뺀 것임을 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "2.4.4절 The identity theorem, Theorem 2.4.7 뒤 문단 (p.50) — 문제 '정의역 밖의 점으로 모여드는 영점'과 같은 발상(출처는 ℂ ∖ {0} 위의 sin(π/z) 의 영점 1/n 이 정의역에 없는 원점으로 모인다는 것으로, 집적점이 정의역에 있어야 한다는 것을 보인다)"
added: 2026-12-08
---

:::exercise[두 극을 가진 유리함수의 유수와 세 원 위의 적분]
$z$에서의 값이
$$
f(z) = \frac{z^2}{(z - 1)^2 (z + 2)}
$$
인 함수 $f : \mathbb{C} - \{1, -2\} \to \mathbb{C}$를 생각한다.

1. $\operatorname{Res}(f, 1)$과 $\operatorname{Res}(f, -2)$를 구하라.
2. $\int_{\gamma_{0,3/2}} f$, $\int_{\gamma_{0,3}} f$, $\int_{\gamma_{-2,1}} f$를 구하라.
:::

:::solution
$G = \mathbb{C}$, $Z = \{1, -2\}$로 둔다. 분모 $(z - 1)^2(z + 2)$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)와 (4)의 (iii)에 의해 정함수이고, $G - Z$에서 $0$이 아니다(체 $\mathbb{C}$에는 영인자가 없고 $z - 1 \ne 0$, $z + 2 \ne 0$이다). 따라서 같은 항목의 (3)의 (iv)에 의해 $f$는 $G - Z$ 위의 정칙함수이다. [[residue|유수]]의 유한 개의 점을 뺀 집합에서의 유수의 약속대로, $1$에서의 유수는 $f$를 $G_0 = \mathbb{C} - \{-2\}$에서 $1$을 뺀 집합 위의 함수로 본 것이고, $-2$에서의 유수는 $G_0 = \mathbb{C} - \{1\}$에서 $-2$를 뺀 집합 위의 함수로 본 것이다.

**(1)** $1$에서: $g(z) = z^2/(z + 2)$로 두면 $g$는 법칙의 (3)의 (iv)에 의해 $\mathbb{C} - \{-2\}$ 위의 정칙함수이고, $\mathbb{C} - \{1, -2\}$의 모든 $z$에서 $f(z) = g(z)/(z - 1)^2$이다. [[computing-residues|유수의 계산]]의 (1)을 $m = 2$로 쓰면 $\operatorname{Res}(f, 1) = g'(1)/1!$이다. 법칙의 (3)의 몫의 미분계수와 (4)로
$$
\begin{aligned}
g'(z) &= \frac{2z(z + 2) - z^2}{(z + 2)^2} \\
&= \frac{z^2 + 4z}{(z + 2)^2}
\end{aligned}
$$
이므로 $\operatorname{Res}(f, 1) = g'(1) = 5/9$이다.

$-2$에서: $g(z) = z^2/(z - 1)^2$로 두면 $g$는 $\mathbb{C} - \{1\}$ 위의 정칙함수이고 $f(z) = g(z)/(z + 2)$이다. 유수의 계산의 (1)을 $m = 1$로 쓰면 $\operatorname{Res}(f, -2) = g(-2) = 4/9$이다.

**(2)** 세 원은 모두 $G = \mathbb{C}$에 들고, [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)를 쓴다. 그 가정은 $Z$의 어느 점도 원 위에 없다는 것이다.

- $\gamma_{0,3/2}$: $|1| = 1 < 3/2$이고 $|-2| = 2 > 3/2$이므로 원 위에 $Z$의 점이 없고 $Z \cap B(0, 3/2) = \{1\}$이다. 따라서 $\int_{\gamma_{0,3/2}} f = 2\pi i \cdot 5/9 = 10\pi i/9$이다.
- $\gamma_{0,3}$: $|1| < 3$, $|-2| < 3$이므로 $Z \cap B(0, 3) = Z$이고, $\int_{\gamma_{0,3}} f = 2\pi i(5/9 + 4/9) = 2\pi i$이다.
- $\gamma_{-2,1}$: $|1 - (-2)| = 3 > 1$이고 $|-2 - (-2)| = 0 < 1$이므로 $Z \cap B(-2, 1) = \{-2\}$이고, $\int_{\gamma_{-2,1}} f = 2\pi i \cdot 4/9 = 8\pi i/9$이다.
:::

:::exercise[$1/(\exp(z) + 1)$의 유수와 원 위의 적분]
$z$에서의 값이 $q(z) = \exp(z) + 1$인 정함수 $q$를 생각한다.

1. $B(0, 5)$에 있는 $q$의 영점은 정확히 $i\pi$와 $-i\pi$ 둘임을 보여라.
2. 따라서 $z$에서의 값이 $1/(\exp(z) + 1)$인 함수 $f : B(0, 5) - \{i\pi, -i\pi\} \to \mathbb{C}$가 정해진다. $f$가 정칙함수이고 $\operatorname{Res}(f, i\pi) = \operatorname{Res}(f, -i\pi) = -1$임을 보여라.
3. $\int_{\gamma_{0,2}} f$와 $\int_{\gamma_{0,4}} f$를 구하라.
:::

:::solution
[[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $\exp$는 정함수이고 $\exp' = \exp$이다. 상수함수의 미분계수는 [[complex-derivative|복소 미분]]의 (5)에 의해 $0$이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $q$는 정함수이고 모든 $z$에서 $q'(z) = \exp(z)$이다.

**(1)** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$이다. 따라서 $q(z) = 0$, 곧 $\exp(z) = -1 = \exp(i\pi)$인 것은 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 정확히 $z - i\pi \in 2\pi i\mathbb{Z}$일 때, 곧 어떤 정수 $k$에서 $z = (2k + 1)\pi i$일 때이다.

이런 $z$에서 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해 $|z| = |2k + 1|\,\pi$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이다. $k = 0$이나 $k = -1$이면 $|2k + 1| = 1$이고 $|z| = \pi < 16/5 < 5$이므로 $z \in B(0, 5)$이다. 그 밖의 정수 $k$에서는 $|2k + 1| \ge 3$이므로 $|z| \ge 3\pi > 9 > 5$이고 $z \notin B(0, 5)$이다. 따라서 $B(0, 5)$에 있는 $q$의 영점은 $k = 0$의 $i\pi$와 $k = -1$의 $-i\pi$뿐이다.

**(2)** $D = B(0, 5) - \{i\pi, -i\pi\}$는 (1)에 의해 $q|_{B(0,5)}$가 $0$이 아닌 점 전체의 집합이다. 법칙의 (3)의 (iv)에 의해 $D$는 열린집합이고 $f = 1/(q|_D)$는 정칙함수이다.

$i\pi$에서: [[residue|유수]]의 약속대로 $\operatorname{Res}(f, i\pi)$는 $f$를 $G_0 = B(0, 5) - \{-i\pi\}$에서 $i\pi$를 뺀 집합 위의 함수로 본 유수이다. $G_0$은 $i\pi$를 원소로 갖는 열린집합이고, 그 위에서 $h$를 값이 $1$인 상수함수, $q$를 $q|_{G_0}$로 두면 둘 다 정칙함수이고 $q(i\pi) = 0$, $q'(i\pi) = \exp(i\pi) = -1 \ne 0$이다. [[computing-residues|유수의 계산]]의 (4)에 의해 실수 $r > 0$이 있어 $V = B(i\pi, r) \subseteq G_0$이고 $V - \{i\pi\}$에서 $q$는 $0$이 아니며,
$$
\operatorname{Res}\Bigl(\frac{h}{q}, i\pi\Bigr) = \frac{h(i\pi)}{q'(i\pi)} = \frac{1}{-1} = -1
$$
이다. $V - \{i\pi\}$의 모든 점에서 $f$와 $h/q$의 값은 같으므로 유수의 (2)의 (ii)($G' = V$)에 의해 $\operatorname{Res}(f, i\pi) = -1$이다.

$-i\pi$에서: [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-i\pi) = \exp(i\pi)^{-1} = (-1)^{-1} = -1$이다. 따라서 $q(-i\pi) = 0$이고 $q'(-i\pi) = -1$이며, $G_0 = B(0, 5) - \{i\pi\}$로 두고 같은 논법을 쓰면 $\operatorname{Res}(f, -i\pi) = 1/(-1) = -1$이다.

**(3)** $G = B(0, 5)$, $Z = \{i\pi, -i\pi\}$로 두고 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)를 쓴다. $2 < 5$이고 $4 < 5$이므로 $C(0, 2) \subseteq G$, $C(0, 4) \subseteq G$이다. $Z$의 두 점의 절댓값은 $\pi$이다.

- $\pi > 3 > 2$이므로 $Z$의 점은 원 $|z| = 2$ 위에 없고 $Z \cap B(0, 2) = \emptyset$이다. 따라서 $\int_{\gamma_{0,2}} f = 0$이다.
- $\pi < 16/5 < 4$이므로 $Z$의 점은 원 $|z| = 4$ 위에 없고 $Z \cap B(0, 4) = Z$이다. 따라서
$$
\int_{\gamma_{0,4}} f = 2\pi i\bigl((-1) + (-1)\bigr) = -4\pi i
$$
이다.
:::

:::exercise[변수를 상수배한 함수의 유수]
$R$을 양의 실수, $f : B(0, R) - \{0\} \to \mathbb{C}$를 정칙함수, $\lambda$를 $0$이 아닌 복소수라 하자. $R' = R/|\lambda|$로 두고, $z$에서의 값이 $f(\lambda z)$인 함수 $g : B(0, R') - \{0\} \to \mathbb{C}$를 생각한다.

1. $g$가 잘 정해지는 정칙함수임을 보여라.
2. $\operatorname{Res}(g, 0) = \lambda^{-1} \operatorname{Res}(f, 0)$임을 보여라.
3. $f(z) = 1/(z(z - 2))$($R = 2$)일 때 (2)로 $\operatorname{Res}(g, 0)$을 구하고, [[computing-residues|유수의 계산]]의 (1)로 직접 구한 값과 맞춰 보라.
:::

:::solution
**(1)** $z \in B(0, R') - \{0\}$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|\lambda z| = |\lambda|\,|z| < |\lambda| R' = R$이고, $\lambda \ne 0$, $z \ne 0$이므로 $\lambda z \ne 0$이다(체에는 영인자가 없다). 따라서 $\lambda z \in B(0, R) - \{0\}$이고 $g$가 잘 정해진다. $B(0, R') - \{0\}$은 [[isolated-singularity|고립 특이점]]의 (1)에 의해 열린집합이다. $z$에서의 값이 $\lambda z$인 함수 $B(0, R') - \{0\} \to B(0, R) - \{0\}$은 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고 미분계수는 $\lambda$이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 그 합성 $g$는 정칙함수이다.

**(2)** $f$의 $0$에서의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 하자. $B(0, R) \subseteq B(0, R)$이므로 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (2)에 의해 $f$의 로랑 전개는 $B(0, R) - \{0\}$ 위에서 $f$로 수렴한다. 곧 $0 < |w| < R$인 모든 $w$에서 두 급수 $\sum c_k w^k$와 $\sum d_k w^{-k}$가 수렴하고 그 합의 합이 $f(w)$이다([[laurent-series|로랑 급수]]의 수렴의 정의).

계수가 $(c_k \lambda^k)_{k \ge 0}$, $(d_k \lambda^{-k})_{k \ge 1}$이고 중심이 $0$인 로랑 급수를 생각한다. $0 < |z| < R'$인 $z$에서 $w = \lambda z$로 두면 $0 < |w| < R$이다. $\lambda \ne 0$, $z \ne 0$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 모든 정수 $n$에서 $(\lambda z)^n = \lambda^n z^n$이고, 따라서
$$
\begin{aligned}
c_k \lambda^k z^k &= c_k w^k \quad (k \ge 0), \\
d_k \lambda^{-k} z^{-k} &= d_k w^{-k} \quad (k \ge 1)
\end{aligned}
$$
이다. 곧 새 로랑 급수의 $z$에서의 두 항의 열은 $f$의 로랑 전개의 $w$에서의 두 항의 열과 같으므로, 새 로랑 급수는 $z$에서 수렴하고 그 합은 $f(w) = g(z)$이다. 따라서 새 로랑 급수는 $B(0, R') - \{0\}$ 위에서 $g$로 수렴한다.

$B(0, R')$는 $g$의 정의역에 $0$을 더한 집합이므로 로랑 전개의 (6)(유일성)을 $g$와 $R'$에 쓰면, 새 로랑 급수의 계수가 $g$의 $0$에서의 로랑 계수이다. 특히 $g$의 $0$에서의 $d_1$은 $d_1 \lambda^{-1}$이므로 [[residue|유수]]의 정의에 의해
$$
\operatorname{Res}(g, 0) = \lambda^{-1} d_1 = \lambda^{-1} \operatorname{Res}(f, 0)
$$
이다.

**(3)** $f(z) = 1/(z(z - 2))$는 법칙의 (3)의 (iv)에 의해 $B(0, 2) - \{0\}$ 위의 정칙함수이고, $\varphi(z) = 1/(z - 2)$는 $B(0, 2)$ 위의 정칙함수이며 $f(z) = \varphi(z)/z$이다. 유수의 계산의 (1)($m = 1$)에 의해 $\operatorname{Res}(f, 0) = \varphi(0) = -1/2$이다. 따라서 (2)에 의해 $\operatorname{Res}(g, 0) = -1/(2\lambda)$이다.

직접: $R' = 2/|\lambda|$이고 $0 < |z| < R'$에서
$$
\begin{aligned}
g(z) &= \frac{1}{\lambda z(\lambda z - 2)} = \frac{\psi(z)}{z}, \\
\psi(z) &= \frac{1}{\lambda(\lambda z - 2)}
\end{aligned}
$$
이다. $|z| < R'$이면 $|\lambda z| < 2$이므로 $\lambda z - 2 \ne 0$이고, $\psi$는 $B(0, R')$ 위의 정칙함수이다. 유수의 계산의 (1)($m = 1$)에 의해 $\operatorname{Res}(g, 0) = \psi(0) = 1/(\lambda \cdot (-2)) = -1/(2\lambda)$이고, (2)로 얻은 값과 같다.
:::

:::exercise[단순극에서 함수의 제곱의 유수]
$G$를 $(\mathbb{C}, d)$의 열린집합, $a \in G$, $f : G - \{a\} \to \mathbb{C}$를 정칙함수라 하고, $a$가 $f$의 제거가능 특이점이거나 단순극이라 하자. $f^2$은 $z$에서의 값이 $f(z)^2$인 함수 $G - \{a\} \to \mathbb{C}$이다.

1. $a$가 $(z - a)f$의 제거가능 특이점임을 보이고, 그 채운 함수를 $F_1$이라 할 때 $\operatorname{Res}(f, a) = F_1(a)$이고 $\operatorname{Res}(f^2, a) = 2F_1(a)F_1'(a)$임을 보여라.
2. $f(z) = \exp(z)/z$($G = \mathbb{C}$, $a = 0$)이면 $\operatorname{Res}(f^2, 0) = 2$이고, 이것은 $\operatorname{Res}(f, 0)^2$과 다름을 보여라.
:::

:::solution
**(1)** [[pole-and-its-order|극과 극의 위수]]의 (2)를 $k = 1$로 쓰면, $a$가 $f$의 제거가능 특이점이거나 위수가 $1$ 이하인 극, 곧 단순극이므로 $a$는 $(z - a)f$의 제거가능 특이점이다. 채운 함수 $F_1 : G \to \mathbb{C}$는 정칙함수이고 $G - \{a\}$의 모든 $z$에서 $F_1(z) = (z - a)f(z)$이다. $z \ne a$이므로
$$
f(z) = \frac{F_1(z)}{z - a}
$$
이고, [[computing-residues|유수의 계산]]의 (1)을 $m = 1$, $g = F_1$로 쓰면 $\operatorname{Res}(f, a) = F_1(a)$이다.

$f^2$은 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 정칙함수이다. $G - \{a\}$의 $z$에서 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해
$$
f(z)^2 = F_1(z)^2 (z - a)^{-2} = \frac{F_1(z)^2}{(z - a)^2}
$$
이다. $g = F_1^2 : G \to \mathbb{C}$($z$에서의 값이 $F_1(z)^2$)는 법칙의 (2)에 의해 정칙함수이고 $g' = F_1'F_1 + F_1F_1' = 2F_1F_1'$이다. 유수의 계산의 (1)을 $m = 2$로 쓰면 $\operatorname{Res}(f^2, a) = g'(a)/1! = 2F_1(a)F_1'(a)$이다. 이 (1)은 $g(a) = 0$이어도 쓸 수 있으므로, $a$가 제거가능 특이점이라 $F_1(a) = 0$인 경우도 포함된다.

**(2)** $f(z) = \exp(z)/z$는 법칙의 (3)의 (iv)에 의해 $\mathbb{C} - \{0\}$ 위의 정칙함수이다. $\mathbb{C} - \{0\}$의 모든 $z$에서 $(z - 0)f(z) = \exp(z)$이고 $\exp$는 정함수([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1))이므로, $0$은 $(z - 0)f$의 제거가능 특이점이고 채운 함수는 $F_1 = \exp$이다. 극과 극의 위수의 (2)($k = 1$)에 의해 $0$은 $f$의 제거가능 특이점이거나 단순극이므로 (1)을 쓸 수 있다. [[complex-exponential-function|복소 지수함수]]의 (3)에 의해 $F_1(0) = \exp(0) = 1$이고, 도함수의 (1)에 의해 $F_1'(0) = \exp(0) = 1$이다. 따라서
$$
\begin{aligned}
\operatorname{Res}(f, 0) &= 1, \\
\operatorname{Res}(f^2, 0) &= 2 \cdot 1 \cdot 1 = 2
\end{aligned}
$$
이고, $\operatorname{Res}(f, 0)^2 = 1 \ne 2$이다.
:::

:::exercise[아래 위 반원 경로열 위의 $1/((z - i)(z + 2i))$의 적분]
$z$에서의 값이 $f(z) = 1/((z - i)(z + 2i))$인 함수 $f : \mathbb{C} - \{i, -2i\} \to \mathbb{C}$와 [[integrals-over-semicircle-contours|반원 경로 위의 적분]]의 반원 경로열 $\Gamma_R$, $\Lambda_R$을 생각한다.

1. $\operatorname{Res}(f, i)$와 $\operatorname{Res}(f, -2i)$를 구하라.
2. $\int_{\Gamma_3} f$와 $\int_{\Lambda_3} f$를 구하고, 둘의 합이 $\int_{\gamma_{0,3}} f$와 같음을 확인하라.
3. $\int_{\Gamma_{3/2}} f$와 $\int_{\Lambda_{3/2}} f$를 구하라.
:::

:::solution
$G = \mathbb{C}$, $Z = \{i, -2i\}$로 둔다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (3)의 (iv), (4)의 (iii)에 의해 $f$는 $G - Z$ 위의 정칙함수이다. "반원 (n)"은 [[integrals-over-semicircle-contours|반원 경로 위의 적분]]의 번호이다.

**(1)** $g(z) = 1/(z + 2i)$는 $\mathbb{C} - \{-2i\}$ 위의 정칙함수이고 $f(z) = g(z)/(z - i)$이므로 [[computing-residues|유수의 계산]]의 (1)($m = 1$)에 의해 $\operatorname{Res}(f, i) = g(i) = 1/(3i) = -i/3$이다. 같은 방법으로 $g(z) = 1/(z - i)$로 두면 $\operatorname{Res}(f, -2i) = 1/(-3i) = i/3$이다.

**(2)** [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해 $\mathbb{C}$는 $0$에 대해 별 모양이므로, $\Gamma_R$, $\Lambda_R$의 상이 $\mathbb{C} - Z$의 부분집합이면 [[residue-theorem-for-star-shaped-sets|별 모양 열린집합의 유수 정리]]에 의해
$$
\begin{aligned}
\int_{\Gamma_R} f &= -\frac{i}{3} I_R(i) + \frac{i}{3} I_R(-2i), \\
\int_{\Lambda_R} f &= -\frac{i}{3} J_R(i) + \frac{i}{3} J_R(-2i)
\end{aligned}
$$
이다. 여기서 $I_R(w) = \int_{\Gamma_R} (z - w)^{-1}\,dz$, $J_R(w) = \int_{\Lambda_R} (z - w)^{-1}\,dz$이다(이 풀이 안의 이름). 반원 (1)에 의해 $\Gamma_R$과 $\Lambda_R$은 닫힌 경로열이다.

$R = 3$에서 다음을 구한다.

- $w = i$: $\operatorname{Im} i = 1 > 0$이고 $|i| = 1 < 3$이므로 반원 (3)의 (i)에 의해 $I_3(i) = 2\pi i$, (iv)에 의해 $J_3(i) = 0$이고, 두 경로열의 상에 $i$가 없다.
- $w = -2i$: $\operatorname{Im}(-2i) = -2 < 0$이므로 반원 (3)의 (iii)에 의해 $I_3(-2i) = 0$이고 $\Gamma_3$의 상에 $-2i$가 없다. $\Lambda_3$에는 (3)을 바로 쓸 수 없다. 반원 (1)에 의해 $\Lambda_3$의 각 경로의 상의 점은 실수인 복소수이거나 절댓값이 $3$인데, $-2i$는 허수부가 $0$이 아니고 $|-2i| = 2 \ne 3$이므로 그 상에 없다. 같은 이유로 $-2i$는 $\sigma_{-3,3}$의 상에도 $\gamma_{0,3}$의 상에도 없으므로 $S = \mathbb{C} - \{-2i\}$, $h(z) = (z + 2i)^{-1}$로 반원 (2)를 쓸 수 있다($h$는 정칙함수이므로 [[complex-derivative|복소 미분]]의 (3)에 의해 연속이다). [[integrals-over-circles|원 경로 위의 적분]]의 (3)에 의해 $|-2i| = 2 < 3$이므로 $\int_{\gamma_{0,3}} h = 2\pi i$이고, 따라서 $J_3(-2i) = 2\pi i - I_3(-2i) = 2\pi i$이다.

그러므로
$$
\begin{aligned}
\int_{\Gamma_3} f &= -\frac{i}{3} \cdot 2\pi i + \frac{i}{3} \cdot 0 = \frac{2\pi}{3}, \\
\int_{\Lambda_3} f &= -\frac{i}{3} \cdot 0 + \frac{i}{3} \cdot 2\pi i = -\frac{2\pi}{3}
\end{aligned}
$$
이고 합은 $0$이다. 한편 $|i| < 3$, $|-2i| < 3$이므로 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (1)에 의해 $\int_{\gamma_{0,3}} f = 2\pi i(-i/3 + i/3) = 0$이고, 두 값이 같다. 이것은 반원 (2)를 $f$에 쓴 결과와도 맞는다.

**(3)** $R = 3/2$에서: $|i| = 1 < 3/2$이므로 (2)와 같이 $I_{3/2}(i) = 2\pi i$, $J_{3/2}(i) = 0$이고, $I_{3/2}(-2i) = 0$이다. $-2i$는 허수부가 $0$이 아니고 $|-2i| = 2 \ne 3/2$이므로 $\Lambda_{3/2}$, $\sigma_{-3/2,3/2}$, $\gamma_{0,3/2}$의 상에 없고, 반원 (2)와 원 경로 위의 적분의 (4)($|-2i| = 2 > 3/2$)에 의해 $J_{3/2}(-2i) = 0 - I_{3/2}(-2i) = 0$이다. 따라서
$$
\int_{\Gamma_{3/2}} f = \frac{2\pi}{3}, \qquad \int_{\Lambda_{3/2}} f = 0
$$
이다.
:::

:::exercise[영점과 극을 함께 가진 함수의 로그 도함수]
$z$에서의 값이
$$
F(z) = \frac{(z - 1)^3}{(z + 1)^2}
$$
인 함수 $F : \mathbb{C} - \{-1\} \to \mathbb{C}$를 생각한다. $F'/F$와 $zF'/F$는 $z$에서의 값이 각각 $F'(z)/F(z)$, $zF'(z)/F(z)$인 함수 $\mathbb{C} - \{1, -1\} \to \mathbb{C}$이다.

1. $1$이 $F$의 중복도 $3$인 영점이고 $-1$이 $F$의 위수 $2$인 극임을 보여라.
2. $F'/F$와 $zF'/F$의 $1$과 $-1$에서의 유수를 구하라.
3. $\int_{\gamma_{0,2}} F'/F$, $\int_{\gamma_{1,1}} F'/F$, $\int_{\gamma_{-1,1}} F'/F$, $\int_{\gamma_{0,2}} zF'/F$를 구하라.
:::

:::solution
**(1)** $F$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)와 (4)의 (iii)에 의해 $\mathbb{C} - \{-1\}$ 위의 정칙함수이다.

$1$에서: $g(z) = (z + 1)^{-2}$는 $\mathbb{C} - \{-1\}$ 위의 정칙함수이고 $g(1) = 1/4 \ne 0$이며, $\mathbb{C} - \{-1\}$의 모든 $z$에서 $F(z) = (z - 1)^3 g(z)$이다. 따라서 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)가 $m = 3$으로 성립하고, $1$은 $F$의 중복도 $3$인 영점이다.

$-1$에서: $g(z) = (z - 1)^3$은 정함수이고 $g(-1) = -8 \ne 0$이며, $\mathbb{C} - \{-1\}$의 모든 $z$에서 $F(z) = g(z)/(z + 1)^2$이다. [[pole-and-its-order|극과 극의 위수]]의 (1)에 의해 $-1$은 $F$의 위수 $2$인 극이다.

또 $\mathbb{C} - \{-1\}$의 $z$에서 $F(z) = 0$인 것은 정확히 $(z - 1)^3 = 0$, 곧 $z = 1$일 때이다(체에는 영인자가 없고 $(z + 1)^{-2} \ne 0$이다). 따라서 $\mathbb{C} - \{1, -1\}$에서 $F$는 $0$이 아니다.

**(2)** $h$를 값이 $1$인 상수함수나 $h(z) = z$인 정함수라 하자.

$1$에서: [[residue-of-logarithmic-derivative|로그 도함수의 유수]]의 (1)을 $G = U = \mathbb{C} - \{-1\}$, $f = F$, $a = 1$, $m = 3$으로 쓴다. $U - \{1\} = \mathbb{C} - \{1, -1\}$에서 $F$가 $0$이 아니므로 (1)의 (iii)에 의해 $\operatorname{Res}(hF'/F, 1) = 3h(1)$이다. 곧 $\operatorname{Res}(F'/F, 1) = 3$, $\operatorname{Res}(zF'/F, 1) = 3$이다.

$-1$에서: 같은 항목의 (2)를 $G = U = \mathbb{C} - \{1\}$, $a = -1$, $m = 2$로 쓴다. 이때 $G - \{-1\} = \mathbb{C} - \{1, -1\}$이고 $F$를 그 위로 제한한 함수는 [[pole-and-its-order|극과 극의 위수]]의 (6)에 의해 여전히 $-1$을 위수 $2$인 극으로 갖는다. (2)의 (iii)에 의해 $\operatorname{Res}(hF'/F, -1) = -2h(-1)$이다. 곧 $\operatorname{Res}(F'/F, -1) = -2$, $\operatorname{Res}(zF'/F, -1) = -2 \cdot (-1) = 2$이다.

두 경우의 $U - \{a\}$는 모두 $\mathbb{C} - \{1, -1\}$이므로, 위의 유수는 [[residue|유수]]의 약속대로 $G = \mathbb{C}$, $Z = \{1, -1\}$로 본 유수이다. 확인으로, 로그 도함수의 유수의 (1)의 (ii)에 의해 $\mathbb{C} - \{1, -1\}$에서
$$
\begin{aligned}
\frac{F'(z)}{F(z)} &= \frac{3}{z - 1} + \frac{g'(z)}{g(z)} \\
&= \frac{3}{z - 1} - \frac{2}{z + 1}
\end{aligned}
$$
이다($g(z) = (z + 1)^{-2}$이면 $g'(z)/g(z) = -2(z + 1)^{-3}(z + 1)^2 = -2/(z + 1)$).

**(3)** $G = \mathbb{C}$, $Z = \{1, -1\}$로 두고 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (2)를 쓴다.

- $\gamma_{0,2}$: $|1| = |-1| = 1 < 2$이므로 $Z \cap B(0, 2) = Z$이고 원 위에 $Z$의 점이 없다. $\int_{\gamma_{0,2}} F'/F = 2\pi i(3 - 2) = 2\pi i$이고 $\int_{\gamma_{0,2}} zF'/F = 2\pi i(3 + 2) = 10\pi i$이다.
- $\gamma_{1,1}$: $|1 - 1| = 0 < 1$이고 $|-1 - 1| = 2 > 1$이므로 $Z \cap B(1, 1) = \{1\}$이다. $\int_{\gamma_{1,1}} F'/F = 2\pi i \cdot 3 = 6\pi i$이다.
- $\gamma_{-1,1}$: $|1 - (-1)| = 2 > 1$이고 $|-1 - (-1)| = 0 < 1$이므로 $Z \cap B(-1, 1) = \{-1\}$이다. $\int_{\gamma_{-1,1}} F'/F = 2\pi i \cdot (-2) = -4\pi i$이다.

$\gamma_{0,2}$ 위의 $F'/F$의 적분을 $2\pi i$로 나눈 $1$은 원판 안의 영점의 중복도 $3$에서 극의 위수 $2$를 뺀 것이다.
:::

:::exercise[정의역 밖의 점으로 모여드는 영점]
$G = \mathbb{C} - \{1\}$이라 하고, $z$에서의 값이
$$
f(z) = \exp\Bigl(\frac{1}{z - 1}\Bigr) - 1
$$
인 함수 $f : G \to \mathbb{C}$를 생각한다. $a = 1 - i/2$, $r = 1/2$로 둔다.

1. $f$가 정칙함수이고 $f(a) \ne 0$임을 보여라.
2. $B(a, r)$에 있는 $f$의 영점은 정확히 자연수 $k$마다의 $z_k = 1 - i/(2\pi k)$이고, 모든 영점에서 영점의 분류의 (나)가 중복도 $1$로 성립함을 보여라.
3. $B(a, r)$에 있는 $f$의 영점 전체의 집합은 유한집합이 아님을 보이고, [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 어느 가정이 성립하지 않는지 밝혀라.
:::

:::solution
**(1)** $G$는 열린집합이고, $z$에서의 값이 $1/(z - 1)$인 함수 $G \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 정칙함수이며 미분계수는 $-1/(z - 1)^2$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)과 법칙의 (5)(연쇄법칙), (1)에 의해 $f$는 정칙함수이고
$$
f'(z) = -\exp\Bigl(\frac{1}{z - 1}\Bigr) \frac{1}{(z - 1)^2}
$$
이다. $a - 1 = -i/2$이고 $1/(-i/2) = 2i$이므로 $f(a) = \exp(2i) - 1$이다. $\exp(2i) = 1$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 어떤 정수 $n$에서 $2 = 2\pi n$, 곧 $n = 1/\pi$이어야 하는데, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이므로 $0 < 1/\pi < 1$이고 그런 정수는 없다. 따라서 $f(a) \ne 0$이다.

**(2)** $f(z) = 0$인 것은 $\exp(1/(z - 1)) = 1 = \exp(0)$([[complex-exponential-function|복소 지수함수]]의 (3))일 때이고, [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 정확히 어떤 정수 $k$에서 $1/(z - 1) = 2\pi i k$일 때이다. $1/(z - 1) \ne 0$이므로 $k \ne 0$이고, 이때 $z = 1 + 1/(2\pi i k) = 1 - i/(2\pi k)$이다. 따라서 $f$의 영점은 정확히 $0$이 아닌 정수 $k$마다의 $z_k = 1 - i/(2\pi k)$이다.

$z_k - a = i\bigl(1/2 - 1/(2\pi k)\bigr)$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해 $|z_k - a| = |1/2 - 1/(2\pi k)|$이다.

- $k \ge 1$이면 $\pi > 3$이므로 $0 < 1/(2\pi k) \le 1/(2\pi) < 1/2$이고 $|z_k - a| = 1/2 - 1/(2\pi k) < 1/2$이다. 곧 $z_k \in B(a, r)$이다.
- $k \le -1$이면 $1/(2\pi k) < 0$이므로 $|z_k - a| = 1/2 + 1/(2\pi|k|) > 1/2$이고 $z_k \notin B(a, r)$이다.

따라서 $B(a, r)$에 있는 영점은 정확히 자연수 $k$마다의 $z_k$이다. 영점 $z_k$($k \ne 0$)에서 $\exp(1/(z_k - 1)) = 1$이고 $1/(z_k - 1) = 2\pi i k$이므로
$$
f'(z_k) = -(2\pi i k)^2 = 4\pi^2 k^2 \ne 0
$$
이다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 모든 영점에서 (나)가 성립하고 중복도는 $1$이다.

**(3)** 자연수 $k \ne k'$이면 $1/(2\pi k) \ne 1/(2\pi k')$이므로 $z_k \ne z_{k'}$이다. $B(a, r)$의 영점 전체의 집합 $W$가 원소를 $N$개 갖는 유한집합이라 하자. $k$에서의 값이 $z_k$인 함수 $\{1, \dots, N + 1\} \to W$는 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $\{z_1, \dots, z_{N+1}\}$은 원소를 $N + 1$개 갖는 $W$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $N + 1 \le N$이 되어 어긋난다. 따라서 $W$는 유한집합이 아니다.

$f$는 정칙함수이고, $C(a, r) \cap G$에 있는 모든 영점에서 (나)가 성립하며, $f(a) \ne 0$이다. 그런데 닫힌 원판 안의 영점은 유한 개의 결론, 곧 $B(a, r)$에 있는 영점이 유한 개라는 것이 성립하지 않는다. 성립하지 않는 가정은 $C(a, r) \subseteq G$이다. $|1 - a| = |i/2| = 1/2 = r$이므로 $1 \in C(a, r)$인데 $1 \notin G$이다. 실제로 영점 $z_k$는 $k$가 커지면 $|z_k - 1| = 1/(2\pi k)$가 작아져, 정의역에 없는 점 $1$로 모여든다.
:::
