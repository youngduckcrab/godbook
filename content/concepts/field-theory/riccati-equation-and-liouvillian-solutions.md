---
title: 리카티 방정식과 리우빌 해
title_en: The Riccati Equation and Liouvillian Solutions
aliases: [리카티 방정식, Riccati equation, 이계 선형 방정식의 리우빌 해]
kind: theorem
field: field-theory
msc: ["12H05", "34M15", "34A05"]
level: undergrad
summary: 일계 항이 없는 이계 선형 방정식이 영이 아닌 리우빌 해를 갖는 것은 로그 미분이 만족하는 리카티 방정식이 대수적인 해를 갖는 것과 같다. 계수가 복소 다항식이면 유리함수인 해를 찾는 문제로 줄어든다.
requires: [liouvillian-extension, rosenlicht-theorem-on-liouvillian-solutions, derivation-of-a-ring, derivation-on-a-finite-extension, field-of-meromorphic-functions, holomorphic-roots-of-polynomials, linear-equations-on-a-disk, cauchy-theorem-for-star-shaped-sets, complex-derivative-rules, derivative-of-complex-exponential, liouville-theorem, divergence-near-a-pole, derivations-and-valuations, algebraic-element-and-minimal-polynomial, extension-field, characteristic-of-a-ring, finite-extension-is-algebraic]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.4.1절, Theorem 2.11, p.14, 식 (14), p.15; 2.4.2절, Lemma 2.10, Corollary 2.3, p.16–17"
    checked: original
    note: "출처는 임의의 계수의 선형 방정식과 일반화된 리카티 방정식으로 (1)과 (2)를 말한다. 여기서는 일계 항이 없는 이계 방정식만 다룬다. (2)는 출처처럼 로젠리히트의 정리에서 얻는다. (4)는 계수가 다항식인 방정식의 해가 평면 전체의 정함수로 늘어난다는 것을 써서 대수적인 해를 유리함수로 바꾼다."
  - ref: singer-differential-galois
    loc: "1.5절, Proposition 1.5.9, p.44–45"
    checked: original
    note: "출처의 (i)과 (iii)이 같다는 것이 이계 방정식에서 (2)에 해당한다. 출처는 미분 갈루아 군과 리–콜친 정리를 거친 개요를 주고, 여기서는 군을 쓰지 않는다."
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "1.1절 Picard-Vessiot theory, 식 (2), p.4; Theorem 2 뒤의 문단, p.5"
    checked: original
    note: "출처는 v = ξ′/ξ 로 ξ″ = rξ 를 리카티 방정식으로 옮긴다((1)). 또 리우빌 해가 있는 것은 리카티 방정식의 해가 유리함수이거나 차수가 2, 4, 6, 12 인 다항식의 근일 때라는 코바시치의 결과를 적는다. (2)는 차수를 정하지 않고 대수적인 해가 있다는 것까지 말한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, $a'$은 [[derivation-of-a-ring|환의 미분]]의 것이고, 리우빌 해는 [[liouvillian-extension|리우빌 확대와 리우빌 해]], 유한 확대는 [[extension-field|확대체]], 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. $K$의 유한 확대는 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (1)의 미분을 갖는다. $\operatorname{Mer}(G)$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]]의 것이고, $\mathbb{C}(z)$는 $z' = 1$이고 복소수의 미분이 $0$인 미분체이다.

$K$가 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고 $r \in K$라 하자. 미지수 $u$에 대한 방정식
$$
u' + u^2 = r
$$
을 $y'' = ry$의 **리카티 방정식**(Riccati equation)이라 한다. 다음이 성립한다.

1. (**로그 미분**) $E$가 $K$의 미분 확대체이고 $y \in E$, $y \ne 0$이며 $u = \dfrac{y'}{y}$라 하자. $y'' = ry$인 것은 정확히 $u' + u^2 = r$일 때이다.
2. (**리우빌 해와 대수적인 해**) $y'' = ry$가 $K$ 위에서 $0$ 아닌 리우빌 해를 갖는 것은 정확히, $K$의 어떤 유한 확대 안에 $u' + u^2 = r$인 $u$가 있을 때이다.
3. (**평면 전체에서 유리형인 대수적 함수**) $f \in \operatorname{Mer}(\mathbb{C})$가 $\mathbb{C}(z)$ 위에서 대수적이면 $f \in \mathbb{C}(z)$이다.
4. (**계수가 다항식인 경우**) $K = \mathbb{C}(z)$이고 $r \in \mathbb{C}[z]$라 하자. $y'' = ry$가 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 갖는 것은 정확히, $u' + u^2 = r$인 $u \in \mathbb{C}(z)$가 있을 때이다.
:::

:::english
Differential fields, differential extension fields and $a'$ are those of derivations of a ring, Liouvillian solutions are those of the item on Liouvillian extensions, and finite extensions and algebraic elements have their usual meaning. A finite extension of $K$ carries the unique derivation extending that of $K$. $\operatorname{Mer}(G)$ and $\mathbb{C}(z)$ are those of the field of meromorphic functions, and $\mathbb{C}(z)$ is the differential field in which $z' = 1$ and complex numbers have derivative $0$.

Let $K$ be a differential field of characteristic $0$ and $r \in K$. The equation
$$
u' + u^2 = r
$$
in the unknown $u$ is called the **Riccati equation** of $y'' = ry$. The following hold.

1. (**Logarithmic derivatives**) Let $E$ be a differential extension field of $K$, $y \in E$, $y \ne 0$ and $u = \dfrac{y'}{y}$. Then $y'' = ry$ exactly when $u' + u^2 = r$.
2. (**Liouvillian solutions and algebraic solutions**) $y'' = ry$ has a nonzero Liouvillian solution over $K$ exactly when some finite extension of $K$ contains $u$ with $u' + u^2 = r$.
3. (**Algebraic functions meromorphic on the whole plane**) If $f \in \operatorname{Mer}(\mathbb{C})$ is algebraic over $\mathbb{C}(z)$, then $f \in \mathbb{C}(z)$.
4. (**Polynomial coefficients**) Let $K = \mathbb{C}(z)$ and $r \in \mathbb{C}[z]$. Then $y'' = ry$ has a nonzero Liouvillian solution over $\mathbb{C}(z)$ exactly when there is $u \in \mathbb{C}(z)$ with $u' + u^2 = r$.
:::

## 직관

선형 방정식의 해에는 상수배라는 군더더기가 있습니다. $y$와 $5y$는 사실상 같은 해입니다. 로그 미분 $\dfrac{y'}{y}$는 이 군더더기를 지웁니다. 가격 대신 오름폭의 비율을 적는 것과 같아서, 처음 가격이 얼마였는지는 사라지고 변하는 모양만 남습니다. 그 대가로 방정식이 선형이 아니게 되지만 미분하는 횟수는 하나 줄어듭니다.

줄어든 방정식 $u^2 = r - u'$은 왼쪽이 제곱이고 오른쪽이 일차이므로 로젠리히트의 정리가 그대로 맞는 꼴입니다. 그래서 리우빌 해를 찾는 문제가 대수적인 $u$를 찾는 문제가 됩니다.

$r$이 다항식이면 한 걸음 더 갑니다. 대수적인 함수는 보통 $\sqrt{z}$처럼 원점을 한 바퀴 돌면 다른 값으로 돌아옵니다. 그런데 $y'' = ry$의 해는 평면 전체에서 정칙인 함수로 늘어나므로 그 로그 미분은 한 바퀴 돌아도 제자리로 옵니다. 이런 대수적인 함수는 유리함수뿐이라는 것이 (3)입니다.

## 증명

:::idea
(1)은 $y' = uy$를 한 번 더 미분한다. (2)는 $n = 2$, $Q = r - Y_1$로 로젠리히트의 정리를 쓴다. (3)은 분모를 없앤 함수가 극이 없고 다항식 크기로 자란다는 것을 보여 리우빌 정리를 쓴다. (4)는 대수적인 $u$를 작은 원판의 함수로 바꾸고, 그것이 만드는 해 $y$를 정함수로 늘인 뒤 로그 미분에 (3)을 쓴다.
:::

:::hint
1. $V^d + c_1V^{d-1} + \cdots + c_d = 0$이고 $|V| > 1$이면 $|V|$는 $|c_1| + \cdots + |c_d|$ 이하입니다.
2. 원판에서 $u$의 원시함수 $U$를 잡으면 $\exp \circ U$는 어떤 방정식의 해인지 봅시다.
:::

:::proof
**(1)** $y' = uy$이므로 $y'' = u'y + uy' = (u' + u^2)y$이다. $y \ne 0$이므로 $y'' = ry$인 것은 정확히 $u' + u^2 = r$일 때이다.

**(2)** $K$의 리우빌 확대 $L$에 $y'' = ry$인 $y \ne 0$이 있다고 하자. $u = \dfrac{y'}{y} \in L$은 (1)에 의해 $u^2 = r - u'$을 만족한다. $Q = r - Y_1 \in K[Y_0, Y_1]$의 전체 차수는 $1$이고 $2$보다 작으므로, [[rosenlicht-theorem-on-liouvillian-solutions|리우빌 해에 관한 로젠리히트의 정리]]의 (2)에 의해 $K$의 어떤 유한 확대에 같은 방정식의 해가 있다.

거꾸로 $F$가 $K$의 유한 확대이고 $u \in F$가 $u' + u^2 = r$을 만족한다고 하자. $F$는 $K$의 리우빌 확대이고, [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 (4)의 (i)에 의해 $y \ne 0$, $y' = uy$인 $F$의 리우빌 확대 $F(y)$가 있다. 그 (2)에 의해 $F(y)$는 $K$의 리우빌 확대이고, (1)에 의해 $y'' = ry$이다.

**(3)** $f = 0$이면 분명하다. $f \ne 0$이라 하자. $f$가 근인 $0$이 아닌 다항식의 계수의 분모를 없애면, $d \ge 1$과 $a_0, \dots, a_d \in \mathbb{C}[z]$, $a_0 \ne 0$으로
$$
a_0f^d + a_1f^{d-1} + \cdots + a_d = 0
$$
이다. $V = a_0f$로 두고 $a_0^{d-1}$을 곱하면, $c_i = a_ia_0^{i-1} \in \mathbb{C}[z]$로
$$
V^d + c_1V^{d-1} + \cdots + c_d = 0
$$
이다. $V$가 $\zeta$에서 정칙이면
$$
|V(\zeta)| \le 1 + \sum_{i=1}^{d} |c_i(\zeta)|
$$
이다. $|V(\zeta)| \le 1$이면 분명하고, $|V(\zeta)| > 1$이면 등식을 $V(\zeta)^{d-1}$으로 나누어 $|V(\zeta)| \le \sum_i |c_i(\zeta)|\,|V(\zeta)|^{1-i} \le \sum_i |c_i(\zeta)|$이기 때문이다.

$V$에 극 $\alpha$가 있다면 $\alpha$의 가까이에서 $|V|$는 얼마든지 커진다([[divergence-near-a-pole|극 근처에서의 발산]]의 (1)). 그런데 오른쪽의 $|c_i|$는 연속함수라 $\alpha$의 가까이에서 유계이므로 모순이다. 따라서 $V$는 정함수이다. 어떤 실수 $A, B \ge 0$과 정수 $k \ge 0$이 있어 오른쪽은 모든 $\zeta$에서 $A + B|\zeta|^k$ 이하이므로($|\zeta|^j \le 1 + |\zeta|^k$, $0 \le j \le k$), [[liouville-theorem|리우빌 정리]]의 (2)에 의해 $V$는 복소 다항함수이다. 그러므로 $f = \dfrac{V}{a_0} \in \mathbb{C}(z)$이다.

**(4)** $u \in \mathbb{C}(z)$가 있으면 $\mathbb{C}(z)$가 자신의 유한 확대이므로 (2)에 의해 리우빌 해가 있다. 거꾸로 $0$ 아닌 리우빌 해가 있다고 하자. (2)에 의해 $\mathbb{C}(z)$의 유한 확대 $L$과 $u' + u^2 = r$인 $u \in L$이 있다. $\mathbb{C}(z)$를 $\operatorname{Mer}(\mathbb{C})$의 미분 부분체로 본다.

**1단계: 작은 원판의 함수.** [[holomorphic-roots-of-polynomials|계수가 정칙인 다항식의 정칙인 근]]의 (3)을 $G = \mathbb{C}$와 포함 함수 $\mathbb{C}(z) \to \operatorname{Mer}(\mathbb{C})$에 쓰면, 열린 공 $B$와 미분 준동형 $\sigma : L \to \operatorname{Mer}(B)$로서 $\mathbb{C}(z)$의 원소를 그 $B$로의 제한으로 보내는 것이 있다. [[field-of-meromorphic-functions|유리형 함수의 체]]의 (5)와 (3)에 의해 $B$를 줄여 $u_1 = \sigma(u)$가 $B$에서 정칙이라 해도 된다. $B$에서 $u_1' + u_1^2 = r$이다.

**2단계: 정함수로 늘이기.** [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $B$에서 $U' = u_1$인 정칙함수 $U$가 있다. $y_1 = \exp \circ U$는 $B$에서 정칙이고 값 $0$을 갖지 않으며 $y_1' = u_1y_1$이다([[complex-derivative-rules|복소 미분의 법칙]]의 (5)와 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)). (1)에 의해 $B$에서 $y_1'' = ry_1$이다. $r$은 정함수이므로 [[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]의 (4)의 (ii)를 $\mathbb{C}$ 전체에 쓰면, $B$에서 $y_1$과 같고 $\mathbb{C}$에서 $y'' = ry$인 정함수 $y$가 있다.

**3단계: 유리함수이다.** $y \ne 0$이므로 $f = \dfrac{y'}{y} \in \operatorname{Mer}(\mathbb{C})$이고, (1)에 의해 $f' + f^2 = r$이며 $f|_B = u_1$이다. $u$는 $\mathbb{C}(z)$ 위에서 대수적이므로([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)) $P(u) = 0$인 $0$이 아닌 $P \in \mathbb{C}(z)[X]$가 있다. $\sigma$로 옮기면 $P(f)|_B = P^{\sigma}(u_1) = \sigma(P(u)) = 0$이다. 제한은 단사이므로 $P(f) = 0$이고, $f$는 $\mathbb{C}(z)$ 위에서 대수적이다. (3)에 의해 $f \in \mathbb{C}(z)$이다.
:::

## 예시와 반례

:::example[$r = 1$과 $r = z^2 + 1$]
$r = 1$이면 $u = 1$과 $u = -1$이 해이고, 해당하는 $y$는 $\exp(z)$와 $\exp(-z)$입니다. $r = z^2 + 1$이면 $u = z$가 $u' + u^2 = 1 + z^2$을 만족하고, $y' = zy$인 $y = \exp\left(\dfrac{z^2}{2}\right)$가 해입니다. 실제로 $y'' = (zy)' = y + z^2y$입니다.
:::

:::counterexample[$r$이 다항식이 아니면 (4)가 틀린다: $r = \dfrac{1}{z} - \dfrac{3}{16z^2}$]
$L = \mathbb{C}(z)(\eta)$, $\eta^2 = z$에서 $\eta' = \dfrac{1}{2\eta}$이고 $\left(\dfrac{1}{\eta}\right)' = -\dfrac{1}{2z\eta}$입니다. $u = \dfrac{1}{4z} + \dfrac{1}{\eta}$이면
$$
\begin{aligned}
u' &= -\frac{1}{4z^2} - \frac{1}{2z\eta}, \\
u^2 &= \frac{1}{16z^2} + \frac{1}{2z\eta} + \frac{1}{z}
\end{aligned}
$$
이므로 $u' + u^2 = r$입니다. (2)에 의해 $0$ 아닌 리우빌 해가 있습니다. 그런데 $\mathbb{C}(z)$ 안에는 해가 없습니다. [[derivations-and-valuations|무한대의 값매김]] $v$를 $t = z$에 대해 쓰면 $v(r) = 1$입니다. $u \in \mathbb{C}(z)$가 해라 하고 $k = v(u)$라 하면, $k \le 0$일 때 $v(u^2) = 2k$입니다. $k < 0$이면 $u'$은 $0$이거나 값매김이 $k > 2k$ 이상이므로 $v(u' + u^2) = 2k < 0$입니다. $k = 0$이면 $u = c + g$, $c \in \mathbb{C}$, $c \ne 0$, $v(g) \ge 1$이거나 $g = 0$이고, $u' = g'$은 $0$이거나 값매김이 $1$ 이상이므로 $v(u' + u^2) = 0$입니다. $k \ge 1$이면 $u = \dfrac{\rho}{z} + g$로 쓸 때 $g$는 $0$이거나 값매김이 $2$ 이상이고, $u' = -\dfrac{\rho}{z^2} + g'$과 $u^2$은 모두 $0$이거나 값매김이 $2$ 이상입니다. 어느 경우에도 $1$이 되지 않습니다. $r$에 극이 있어 해가 정함수로 늘어나지 않는 것이 까닭입니다.
:::

## 확인 질문

:::check[$y'' = ry$의 해 $y \ne 0$ 하나가 리우빌 확대 $L$에 있으면, $y$의 상수배가 아닌 해도 리우빌 확대에 있는가?]
그렇습니다. $w' = \dfrac{1}{y^2}$인 $w$를 $L$에 붙이고 $y_2 = yw$로 둡니다. $y_2'' = y''w + 2y'w' + yw''$이고 $w'' = -\dfrac{2y'}{y^3}$이므로 뒤의 두 항이 지워져 $y_2'' = ry_2$입니다. $w' \ne 0$이므로 $\dfrac{y_2}{y} = w$는 상수가 아닙니다.
:::

:::check[(3)에서 "평면 전체에서 유리형"을 "오른쪽 반평면에서 유리형"으로 바꾸면?]
틀립니다. 오른쪽 반평면에는 $\eta^2 = z$인 정칙함수 $\eta$가 있고, $\eta$는 $\mathbb{C}(z)$ 위에서 대수적이지만 유리함수가 아닙니다. $\eta \in \mathbb{C}(z)$이면 $0$에서의 차수의 두 배가 $1$이 되어야 합니다.
:::
