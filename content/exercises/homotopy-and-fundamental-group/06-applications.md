---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, Exercise 5.4.8 (p.141) — 문제 '$z^3 - 3z + 1$의 두 원 위의 감는 수'와 같은 방법(출처는 루셰 정리로 z⁷ − 4z³ − 11 의 근을 원환 ann(0; 1, 2) 에서 세게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제, source/exercises-chap9.ptx:406, 436 — 문제 '$z^3 - 3z + 1$의 두 원 위의 감는 수'와 같은 방법(출처 ex_9_1 은 z⁴ − 5z + 1 의 근을 1 ≤ |z| ≤ 2 에서 세게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, Exercise 5.4.11 (p.141), Exercise 5.4.13 (p.142) — 문제 '경계에서만 $|h| \\le 1$인 사상의 고정점'과 비슷한 발상(출처 5.4.11 은 𝔻 에 근이 없는 정칙함수 f 에 |f(z) − z| ≥ 1 인 z ∈ ∂𝔻 가 있음을, 5.4.13 은 f(𝔻̄) ⊂ 𝔻 인 정칙함수의 고정점이 정확히 하나임을 보이게 한다)"
added: 2026-12-08
---

:::exercise[$z^3 - 3z + 1$의 두 원 위의 감는 수]
$p(z) = z^3 - 3z + 1$로 정한 함수 $p : \mathbb{C} \to \mathbb{C}$와, 양의 실수 $r$에 대하여 $t \in [0, 1]$에서의 값이 $p(r\eta_1(t))$인 함수 $\gamma_r$를 생각한다.

1. $0$은 $\gamma_{1/2}$의 상에 들지 않고 $W(\gamma_{1/2}, 0) = 1$임을 보여라. 이로부터 $|z| < \tfrac{1}{2}$이고 $p(z) = 0$인 $z$가 있음을 보여라.
2. $0$은 $\gamma_2$의 상에 들지 않고 $W(\gamma_2, 0) = 3$임을 보여라.
3. $\tfrac{1}{2} < |z| < 2$이고 $p(z) = 0$인 $z$가 있음을 보여라.
:::

:::solution
"성질의 ($n$)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호이고, "목줄의 (3)"은 [[dog-on-a-leash|목줄 보조정리]]의 (3)이다. 절댓값의 계산에는 [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)와 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)의 $|z^n| = |z|^n$, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)를 쓴다. $\eta_1$의 값은 $\mathbb{T}$에 들므로 $|\eta_1(t)| = 1$이다.

$p$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 연속이다. $\eta_1(0) = \eta_1(1)$이므로 $\gamma_r(0) = \gamma_r(1)$이다.

**1.** $\gamma_{1/2} = f + g$로 쓴다. 여기서 $f(t) = -\tfrac{3}{2}\eta_1(t)$이고 $g(t) = \bigl(\tfrac{1}{2}\eta_1(t)\bigr)^3 + 1$이며, 둘 다 시작점과 끝점이 같은 연속 경로이다. 모든 $t$에서
$$
|g(t)| \le \tfrac{1}{8} + 1 = \tfrac{9}{8} < \tfrac{3}{2} = |f(t)|
$$
이므로 목줄의 (3)에 의해 $0$은 $\gamma_{1/2}$의 상에 들지 않고 $W(\gamma_{1/2}, 0) = W(f, 0)$이다. 성질의 (1)을 $c = -\tfrac{3}{2}$, $b = 0$, $a = 0$으로 쓰고 (5)의 (ii)를 쓰면 $W(f, 0) = W(\eta_1, 0) = 1$이다.

[[circle-not-retract-of-disk|원은 원판의 수축이 아니다]]의 (3)을 $a = 0$, $r = \tfrac{1}{2}$와 $p$를 $C(0, \tfrac{1}{2})$로 제한한 연속함수([[subspace-and-continuity|부분공간 위상과 연속]]의 (2))에 쓴다. 그 합성은 $\gamma_{1/2}$이고, $0$이 그 상에 들지 않으며 감는 수가 $1 \ne 0$이므로, 그 (3)의 (ii)에 의해 $p(z) = 0$인 $z \in B(0, \tfrac{1}{2})$가 있다.

**2.** $\gamma_2 = f + g$로 쓴다. 여기서 $f(t) = \bigl(2\eta_1(t)\bigr)^3$, $g(t) = -6\eta_1(t) + 1$이다. 모든 $t$에서 $|g(t)| \le 6 + 1 = 7 < 8 = |f(t)|$이므로 목줄의 (3)에 의해 $0$은 $\gamma_2$의 상에 들지 않고 $W(\gamma_2, 0) = W(f, 0)$이다. 성질의 (4)와 (1)과 (5)의 (ii)에 의해
$$
\begin{aligned}
W(f, 0) &= 3\,W(2\eta_1, 0) \\
&= 3\,W(\eta_1, 0) = 3
\end{aligned}
$$
이다.

**3.** $A = \{z \in \mathbb{C} : \tfrac{1}{2} \le |z| \le 2\}$로 두고, $p$가 $A$에서 $0$이 되지 않는다고 하자. $\rho(t) = \tfrac{1}{2} + \tfrac{3}{2}t$로 두고
$$
H(s, t) = p\bigl(\rho(t)\, \eta_1(s)\bigr)
$$
로 정한 $H : [0, 1] \times [0, 1] \to \mathbb{C}$를 생각한다. [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 두 사영은 연속이므로 $(s, t)$를 $\iota(\rho(t))$로 보내는 함수와 $\eta_1(s)$로 보내는 함수는 연속이고, 복소수 연산의 연속의 (3)에 의해 그 곱이 연속이며, $p$와의 합성으로서 $H$가 연속이다. $|\rho(t)\eta_1(s)| = \rho(t) \in [\tfrac{1}{2}, 2]$이므로 $\rho(t)\eta_1(s) \in A$이고, 가정에 의해 $0$은 $H$의 상에 들지 않는다. $\eta_1(0) = \eta_1(1)$이므로 $H(0, t) = H(1, t)$이다. 성질의 (2)의 (i)에 의해 $W(H_0, 0) = W(H_1, 0)$인데, $H_0 = \gamma_{1/2}$이고 $H_1 = \gamma_2$이므로 1과 2에 의해 $1 = 3$이 되어 모순이다. 따라서 $p(z) = 0$인 $z \in A$가 있다.

$|z| = \tfrac{1}{2}$이면 $z/(\tfrac{1}{2}) \in \mathbb{T}$이고 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $\eta_1 = e_0$의 값이므로 $z = \tfrac{1}{2}\eta_1(t)$인 $t$가 있고, 1에 의해 $p(z) = \gamma_{1/2}(t) \ne 0$이다. 같은 이유로 2에 의해 $|z| = 2$이면 $p(z) \ne 0$이다. 따라서 그 근 $z$는 $\tfrac{1}{2} < |z| < 2$를 만족한다.

(수치 확인: $p$의 근은 약 $0.3473$, $1.5321$, $-1.8794$이고 셋 다 실수이다. 앞의 것이 1의 근이고 뒤의 둘이 3의 범위에 든다. 들어올림으로 잰 $W(\gamma_{1/2}, 0)$과 $W(\gamma_2, 0)$은 각각 $1.0000$, $3.0000$이었다.)
:::

:::exercise[$h(z) = cz$인 점]
$h : C(0, 1) \to C(0, 1)$가 연속이고 $c \in \mathbb{T}$라 하자. $h(z) = cz$인 $z \in C(0, 1)$이 있음을 보여라. 특히 $h(z) = -z$인 $z$가 있다.
:::

:::solution
$k(z) = \overline{c}\, h(z)$로 정한 함수를 생각한다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{c} = c^{-1}$이므로 $\overline{c} \in \mathbb{T}$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|k(z)| = |\overline{c}|\,|h(z)| = |h(z)| \le 1$이다. 따라서 $k$의 값은 $C(0, 1)$에 든다. $h$를 $\mathbb{C}$로 가는 함수로 본 것은 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 그 상수배가 연속이므로, 같은 (3)의 (i)에 의해 $k : C(0, 1) \to C(0, 1)$는 연속이다.

[[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]의 (1)에 의해 $k(z) = z$인 $z \in C(0, 1)$이 있다. 양변에 $c$를 곱하면 $c\overline{c} = cc^{-1} = 1$이므로 $h(z) = cz$이다. $-1 \in \mathbb{T}$이므로(원 𝕋 의 매개화의 (1)) $c = -1$로 두면 $h(z) = -z$인 $z$가 있다.
:::

:::exercise[$z^{2m+1}$의 연속인 제곱근]
$m$을 $0$ 이상인 정수라 하자. 연속함수 $s : \mathbb{T} \to \mathbb{C}$로서 모든 $z \in \mathbb{T}$에서 $s(z)^2 = z^{2m+1}$인 것은 없음을 보여라.
:::

:::solution
그런 $s$가 있다고 하고, $w(z) = s(z)\, \overline{z}^{\,m}$으로 정한 함수 $w : \mathbb{T} \to \mathbb{C}$를 생각한다. 포함함수 $\mathbb{T} \to \mathbb{C}$가 연속이므로([[subspace-and-continuity|부분공간 위상과 연속]]의 (1)) [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 그 켤레의 $m$제곱과 $s$의 곱 $w$는 연속이다.

$z \in \mathbb{T}$이면 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{z} = z^{-1}$이고 $z \ne 0$이므로, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
w(z)^2 &= s(z)^2 \bigl((z^{-1})^m\bigr)^2 \\
&= z^{2m+1} z^{-2m} = z
\end{aligned}
$$
이다. 곧 $w$는 $\mathbb{T}$ 위의 연속인 제곱근을 고른 함수이다. 이것은 [[no-continuous-square-root-on-circle|원 위에는 연속인 제곱근이 없다]]의 (1)과 어긋난다. 따라서 그런 $s$는 없다.

지수가 짝수이면 사정이 다르다. 모든 $z \in \mathbb{T}$에서 $s(z)^2 = z^{2m}$인 연속함수로 $s(z) = z^m$이 있다.
:::

:::exercise[경계에서 항등함수인 사상의 값]
$f : C(0, 1) \to \mathbb{C}$가 연속이고 모든 $z \in \mathbb{T}$에서 $f(z) = z$라 하자.

1. $|w| < 1$인 모든 복소수 $w$에 대하여 $f(z) = w$인 $z \in B(0, 1)$이 있음을 보여라.
2. 1을 써서 $C(0, 1)$에서 $\mathbb{T}$로의 수축사상이 없음을 보여라.
:::

:::solution
**1.** $w$를 $|w| < 1$인 복소수라 하고 $g(z) = f(z) - w$로 둔다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 $g : C(0, 1) \to \mathbb{C}$는 연속이다. [[circle-not-retract-of-disk|원은 원판의 수축이 아니다]]의 (3)을 $a = 0$, $r = 1$과 $g$에 쓴다. $0 + 1\cdot\eta_1 = \eta_1$이고 $\eta_1(t) \in \mathbb{T}$이므로 그 합성 $g \circ \eta_1$은 $t$에서의 값이 $\eta_1(t) - w$인 연속 경로 $\eta_1 - w$이다.

[[winding-number-as-integral|감는 수와 경로 적분]]의 (3)을 $b = 0$, $r = 1$에 쓰면 $\hat\gamma_{0,1} = \eta_1$이고 $|w - 0| < 1$이므로 $W(\eta_1, w) = 1$이다. 특히 $w$는 $\eta_1$의 상에 들지 않는다. [[properties-of-winding-number|감는 수의 성질]]의 (1)의 마지막 문장에 의해 $0$은 $\eta_1 - w$의 상에 들지 않고 $W(\eta_1 - w, 0) = W(\eta_1, w) = 1 \ne 0$이다. 원은 원판의 수축이 아니다의 (3)의 (ii)에 의해 $g(z) = 0$, 곧 $f(z) = w$인 $z \in B(0, 1)$이 있다.

**2.** $r : C(0, 1) \to \mathbb{T}$가 수축사상이라 하자([[retraction|수축사상]]). $r$을 $\mathbb{C}$로 가는 함수로 본 것은 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)) 모든 $z \in \mathbb{T}$에서 $r(z) = z$이므로, 1을 $w = 0$으로 쓰면 $r(z) = 0$인 $z$가 있다. 그런데 $r(z) \in \mathbb{T}$이므로 $|r(z)| = 1 \ne 0$이다. 모순이므로 수축사상은 없다. 이것은 원은 원판의 수축이 아니다의 (1)과 같은 결론이다.
:::

:::exercise[홀함수 $f : \mathbb{T} \to \mathbb{T}$의 상]
$f : \mathbb{T} \to \mathbb{T}$가 연속인 홀함수이면 $f$는 전사임을 보여라.
:::

:::solution
"홀함수의 ($n$)"은 [[odd-maps-of-circle|원 위의 홀함수]]의 번호이다.

$f$가 전사가 아니라 하고 $f$의 값이 아닌 $w \in \mathbb{T}$를 잡는다. $f$를 $\mathbb{C}$로 가는 함수로 보면 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)), 값이 모두 $\mathbb{T}$에 들므로 $0$이 아니다. 홀함수의 (1)에 의해 $\gamma = f \circ \eta_1$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으며 $W(\gamma, 0)$은 홀수이다.

$c = -w$로 두면 $c \ne 0$이다. $t \in [0, 1]$에서 $u = \gamma(t)/c$로 두면 [[modulus-of-complex-number|복소수의 절댓값]]의 (2), (4)에 의해 $|u| = 1$이다. $u \notin \Omega$라 하자($\Omega$는 [[principal-logarithm|주 로그]]의 것). 그러면 $u = \iota(x)$인 실수 $x \le 0$이 있고, 절댓값의 (5)에 의해 $|x| = 1$이므로 $x = -1$이다. 그러면 $\gamma(t) = -c = w$, 곧 $f(\eta_1(t)) = w$가 되어 $w$를 잡은 방법과 어긋난다. 따라서 모든 $t$에서 $(\gamma(t) - 0)/c \in \Omega$이고, [[properties-of-winding-number|감는 수의 성질]]의 (6)에 의해 $W(\gamma, 0) = 0$이다. $0 = 2 \cdot 0$은 짝수이고, [[even-and-odd|짝수와 홀수]]에 의해 짝수이면서 홀수인 정수는 없으므로 이것은 $W(\gamma, 0)$이 홀수라는 것과 어긋난다. 따라서 $f$는 전사이다.

예를 들어 $z^3$을 값으로 하는 함수 $\mathbb{T} \to \mathbb{T}$는 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i)에 의해 $(-z)^3 = (-1)^3 z^3 = -z^3$이므로 홀함수이고, 연속이므로 이 문제에 의해 전사이다.
:::

:::exercise[경계에서만 $|h| \le 1$인 사상의 고정점]
$h : C(0, 1) \to \mathbb{C}$가 연속이고 모든 $z \in \mathbb{T}$에서 $|h(z)| \le 1$이라 하자. $\mathbb{T}$ 밖의 점에서는 $h$의 값에 아무 조건이 없다. $h(z) = z$인 $z \in C(0, 1)$이 있음을 보여라.
:::

:::solution
$h(z) = z$인 $z \in \mathbb{T}$가 있으면 그것이 답이다. 그래서 모든 $z \in \mathbb{T}$에서 $h(z) \ne z$라 하자.

$F(z) = z - h(z)$로 정한 $F : C(0, 1) \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 연속이다. [[circle-not-retract-of-disk|원은 원판의 수축이 아니다]]의 (3)을 $a = 0$, $r = 1$과 $F$에 쓰면 $0 + 1\cdot\eta_1 = \eta_1$이므로 $\delta = F \circ \eta_1$은 $t$에서의 값이 $\eta_1(t) - h(\eta_1(t))$인, 시작점과 끝점이 같은 연속 경로이다. $\gamma = \eta_1$로 둔다.

가정에 의해 모든 $t$에서 $\delta(t) \ne 0$이므로 $0 < |\delta(t)|$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (1)). 따라서
$$
\begin{aligned}
&|\delta(t) - \gamma(t)| = |h(\eta_1(t))| \\
&\quad \le 1 < 1 + |\delta(t)| \\
&\quad = |\gamma(t) - 0| + |\delta(t) - 0|
\end{aligned}
$$
이다. [[dog-on-a-leash|목줄 보조정리]]의 (1)에 의해 $0$은 $\delta$의 상에 들지 않고 $W(\delta, 0) = W(\eta_1, 0)$이며, [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)에 의해 이것은 $1 \ne 0$이다. 원은 원판의 수축이 아니다의 (3)의 (ii)에 의해 $F(z) = 0$, 곧 $h(z) = z$인 $z \in B(0, 1)$이 있다.

$h$의 값이 모두 $C(0, 1)$에 들면 이 문제의 가정이 성립하므로, 이것은 [[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]의 (1)을 넓힌 것이다. 예를 들어 $h(z) = 3(1 - |z|^2) + \overline{z}$(실수 $3(1 - |z|^2)$을 복소수로 옮겨 읽는다)는 $h(0) = 3$이어서 $C(0, 1)$ 밖으로 나가지만, $\mathbb{T}$ 위에서는 $|h(z)| = |\overline{z}| = 1$이므로 이 문제에 의해 고정점을 갖는다. 실제로 $z = x + yi$로 놓고 실수부와 허수부를 비교하면 고정점은 $1$과 $-1$ 둘이고, 둘 다 $\mathbb{T}$ 위에 있다.
:::

:::exercise[원점에서만 값을 바꾼 $-z$]
함수 $h : C(0, 1) \to C(0, 1)$를 $z \ne 0$이면 $h(z) = -z$, $h(0) = \tfrac{1}{2}$로 정한다.

1. $h$의 값이 모두 $C(0, 1)$에 들고 $h$에 고정점이 없음을 보여라.
2. $h$가 $0$에서 연속이 아님을 직접 보여라. [[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]의 가정 가운데 연속성을 뺄 수 없음을 설명하여라.
:::

:::solution
**1.** $z \ne 0$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $|h(z)| = |-z| = |z| \le 1$이고, $|h(0)| = \tfrac{1}{2} \le 1$이다. $z \ne 0$이고 $h(z) = z$이면 $-z = z$, 곧 $2z = 0$이므로 $z = 0$이 되어 모순이다. $h(0) = \tfrac{1}{2} \ne 0$이다. 따라서 고정점이 없다.

**2.** $\varepsilon = \tfrac{1}{4}$로 둔다. 양의 실수 $\delta$를 어떻게 잡아도 $\rho = \tfrac{1}{2}\min\{\delta, \tfrac{1}{4}\}$로 두면 $z = \rho$는 $0 < |z - 0| < \delta$이고 $z \in C(0, 1)$이며
$$
\begin{aligned}
|h(z) - h(0)| &= |{-\rho} - \tfrac{1}{2}| \\
&= \rho + \tfrac{1}{2} > \tfrac{1}{4}
\end{aligned}
$$
이다. $h$를 $\mathbb{C}$로 가는 함수로 보면 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 $0$에서 연속이 아니고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (ii)에 의해 공역을 $C(0, 1)$로 둔 $h$도 $0$에서 연속이 아니다.

$h$는 $C(0, 1)$에서 $C(0, 1)$로 가는 함수라는 가정은 만족하지만 고정점이 없다. 2차원 브라우어 고정점 정리의 (1)에서 "연속"을 빼면 결론이 성립하지 않는다. (2차원 브라우어 고정점 정리의 (1)에 의해 고정점이 없는 함수 $C(0, 1) \to C(0, 1)$는 연속일 수 없으므로, 1만으로도 $h$가 연속이 아니라는 것이 따른다.)
:::
