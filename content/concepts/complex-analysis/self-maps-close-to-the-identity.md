---
title: 항등함수에 가까운 자기사상
title_en: Self-Maps of the Disk Close to the Identity
aliases: [미분계수가 1 에 가까운 자기사상, 슈바르츠 보조정리의 안정성, stability of the Schwarz lemma]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판을 자신 안으로 보내고 중심을 움직이지 않는 정칙함수에서, 중심에서의 미분계수가 1 이하의 양수이고 1 에 가까우면 그 함수는 중심이 같은 더 작은 원판 위에서 고르게 항등함수에 가깝다. 얼마나 가까운지를 식으로 적는다."
requires: [biholomorphic-function, schwarz-lemma, disk-automorphisms, complex-derivative, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, riemann-removable-singularity-theorem, zero-derivative-on-a-region, maximum-modulus-principle]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.5.1 소절 Schwarz's lemma, Lemma 3.5.1 (pp.86–87), Exercise 3.5.3 (p.88); 3.5.2 소절 Automorphisms of the disc, Proposition 3.5.2 (p.88)"
    checked: original
    note: "출처에서 쓴 것은 증명의 도구인 슈바르츠 보조정리와 함수 φ_a 이다. c = 1 인 경우는 Lemma 3.5.1 의 등호 조건이고, Exercise 3.5.3(카르탕의 유일성 정리)은 그 경우를 유계 영역의 고정점으로 넓힌 것이다. 이 출처는 c < 1 일 때 |ψ(z) − z| 를 어림하지 않고, (1)의 부등식과 그 증명, (3)의 함수는 이 사이트가 썼다."
  - ref: qu-univalent-functions
    loc: "3.2절, Lemma 3.2.6 의 증명 (pp.42–44)"
    checked: original
    note: "출처는 뢰브너 사슬의 전이함수 φ(z, s, t) 에 대하여 |z − φ(z, s, t)| ≤ 2|z|(1 + |z|)/(1 − |z|) · (1 − e^{s−t}) 을 얻는다. e^{s−t} 는 φ 의 0 에서의 미분계수이므로, 원점을 고정하고 미분계수가 1 에 가까운 자기사상이 항등함수에 가깝다는 (2)와 같은 발상의 어림이다. 출처는 실수부가 0 이상인 함수의 어림을 쓰고, 이 항목은 φ_c 와 슈바르츠 보조정리를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 정칙함수와 미분계수는 [[complex-derivative|복소 미분]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$\psi : \mathbb{D} \to \mathbb{D}$가 정칙함수이고 $\psi(0) = 0$이며, $\psi'(0) = c$인 실수 $c$가 있어 $0 \le c$라 하자. [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $c \le 1$이다. 다음이 성립한다.

1. (항등함수와의 차) $\mathbb{D}$의 모든 $z$에서
   $$
   |\psi(z) - z| \le |z|\,\frac{(1 - c)(1 + |z|)}{1 - c|z|}
   $$
   이다. 특히 $c = 1$이면 $\psi$는 항등함수이다.
2. (작은 원판에서 고른 어림) $\mathbb{D}$의 모든 $z$에서
   $$
   |\psi(z) - z| \le \frac{2(1 - c)}{1 - |z|}
   $$
   이다. 따라서 $0 \le r < 1$인 실수 $r$에 대하여, $|z| \le r$인 모든 복소수 $z$에서 $|\psi(z) - z| \le \dfrac{2(1 - c)}{1 - r}$이다.
3. (등식이 되는 함수) $0 \le c < 1$이면, $z \in \mathbb{D}$에서의 값이
   $$
   \psi_c(z) = \frac{z(z + c)}{1 + cz}
   $$
   인 함수 $\psi_c$는 위의 가정을 이 $c$로 만족하고, $0 \le x < 1$인 모든 실수 $x$에 대하여 $z = -x$에서 (1)의 부등식은 등식이다.
:::

:::english
The unit disk $\mathbb{D}$, holomorphic functions and derivatives, complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, and the modulus are those of their entries.

Let $\psi : \mathbb{D} \to \mathbb{D}$ be holomorphic with $\psi(0) = 0$, and suppose that $\psi'(0) = c$ for a real number $c$ with $0 \le c$. By (1) of the Schwarz lemma $c \le 1$. The following hold.

1. (Difference from the identity) For all $z$ in $\mathbb{D}$
   $$
   |\psi(z) - z| \le |z|\,\frac{(1 - c)(1 + |z|)}{1 - c|z|}.
   $$
   In particular $\psi$ is the identity if $c = 1$.
2. (Uniform bound on smaller disks) For all $z$ in $\mathbb{D}$
   $$
   |\psi(z) - z| \le \frac{2(1 - c)}{1 - |z|}.
   $$
   Hence for a real number $r$ with $0 \le r < 1$ we have $|\psi(z) - z| \le \dfrac{2(1 - c)}{1 - r}$ for all complex numbers $z$ with $|z| \le r$.
3. (Functions giving equality) If $0 \le c < 1$, then the function $\psi_c$ whose value at $z \in \mathbb{D}$ is
   $$
   \psi_c(z) = \frac{z(z + c)}{1 + cz}
   $$
   satisfies the assumptions above with this $c$, and the inequality of (1) is an equality at $z = -x$ for every real number $x$ with $0 \le x < 1$.
:::

## 직관

[[schwarz-lemma|슈바르츠 보조정리]]는 $\psi'(0) = 1$이면 $\psi$가 항등함수라고 말합니다. 그러면 $\psi'(0)$이 $1$은 아니지만 $1$에 아주 가까울 때는 어떨까요? 이 정리는 $\psi$도 항등함수에 가깝다고 답하고, 얼마나 가까운지를 $1 - c$로 적어 줍니다.

가깝다는 것은 원판 전체에서가 아니라 $|z| \le r$에서입니다. $r$이 $1$에 가까우면 (2)의 분모가 작아져 어림이 나빠집니다. 이것은 증명이 모자라서가 아닙니다. (3)의 함수가 가장자리 가까이에서 실제로 항등함수와 멀리 떨어집니다.

중심에서의 수 하나로 함수 전체를 붙잡는다는 점이 쓸모 있습니다. 정칙함수의 열이 원판을 자신 안으로 보내고 중심에서의 미분계수가 $1$로 가면, 함수들은 $|z| \le r$ 위에서 고르게 항등함수로 갑니다.

## 증명

:::idea
$\psi(z) = z\,k(z)$로 $z$를 떼어 낸다. $k$는 $\mathbb{D}$에서 $\mathbb{D}$로 가고 $k(0) = c$이다. $u = \varphi_c \circ k$는 $0$을 $0$으로 보내므로 다시 슈바르츠 보조정리에 의해 $|u(z)| \le |z|$이다. $1 - k$를 $u$로 나타내어 어림한다.
:::

:::hint
$k = (u + c)/(1 + cu)$이면 $1 - k = (1 - c)(1 - u)/(1 + cu)$이다.
:::

:::proof
**(1)** $c = 1$이면 슈바르츠 보조정리의 (2)에 의해 $\psi(z) = \psi'(0)z = z$이고, 부등식의 양변은 $0$이다($|z| < 1$이므로 분모 $1 - |z|$는 $0$이 아니다).

$0 \le c < 1$이라 하자. $\psi(0) = 0$이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해, $\mathbb{D}$의 모든 $z$에서 $\psi(z) = z\,k(z)$인 정칙함수 $k : \mathbb{D} \to \mathbb{C}$가 있고 $k(0) = \psi'(0) = c$이다. $z \ne 0$이면 슈바르츠 보조정리의 (1)에 의해 $|z||k(z)| = |\psi(z)| \le |z|$이므로 $|k(z)| \le 1$이고, $|k(0)| = c < 1$이다.

$k$의 모든 값이 $\mathbb{D}$에 속함을 보이자. $|k(b)| = 1$인 $b \in \mathbb{D}$가 있다면 $\mathbb{D}$의 모든 $z$에서 $|k(z)| \le |k(b)|$이다. $\mathbb{D}$는 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)에 의해 영역이므로 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)에 의해 $k$는 상수함수이고, $|k(0)| = 1$이 되어 $c < 1$과 어긋난다.

$c \in \mathbb{D}$이므로 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 $\varphi_c$를 쓸 수 있다. $u = \varphi_c \circ k : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $u(0) = \varphi_c(c) = 0$이므로, 슈바르츠 보조정리의 (1)에 의해 $\mathbb{D}$의 모든 $z$에서 $|u(z)| \le |z|$이다. $c$는 실수이므로 $\overline{c} = c$이고, $\varphi_c^{-1} = \varphi_{-c}$에 의해
$$
\begin{aligned}
k(z) &= \frac{u(z) + c}{1 + c\,u(z)}, \\
1 - k(z) &= \frac{(1 - c)(1 - u(z))}{1 + c\,u(z)}
\end{aligned}
$$
이다. 둘째 식의 분자는 $1 + c\,u(z) - u(z) - c = (1 - c)(1 - u(z))$에서 나온다. [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해 $|1 - u(z)| \le 1 + |u(z)| \le 1 + |z|$이고
$$
\begin{aligned}
|1 + c\,u(z)| &\ge 1 - c|u(z)| \\
&\ge 1 - c|z| > 0
\end{aligned}
$$
이다. 따라서
$$
|1 - k(z)| \le \frac{(1 - c)(1 + |z|)}{1 - c|z|}
$$
이다. $\psi(z) - z = -z(1 - k(z))$이므로 (1)을 얻는다.

**(2)** $0 \le |z| < 1$이므로 $|z|(1 + |z|) \le 2$이고, $c \le 1$이므로 $1 - c|z| \ge 1 - |z| > 0$이다. 이것을 (1)에 넣으면 첫 부등식이다. $|z| \le r$이면 $1 - |z| \ge 1 - r > 0$이므로 둘째 문장이 나온다.

**(3)** $\psi_c(z) = z\,\varphi_{-c}(z)$이고 $\varphi_{-c}$는 $\mathbb{D}$에서 $\mathbb{D}$로의 정칙함수이므로, $\psi_c$는 정칙함수이고 $|\psi_c(z)| \le |z| < 1$이다. $\psi_c(0) = 0$이고, 리만 제거가능 특이점 정리의 (2)에 의해 $\psi_c'(0) = \varphi_{-c}(0) = c$이다. $z = -x$이면
$$
\begin{aligned}
\psi_c(-x) - (-x) &= x\Bigl(1 - \frac{c - x}{1 - cx}\Bigr) \\
&= x\,\frac{(1 - c)(1 + x)}{1 - cx}
\end{aligned}
$$
이다. 이 값은 $0$ 이상이고 $|z| = x$이므로 (1)은 등식이다.
:::

## 예시와 반례

:::example[수를 곱하는 함수]
$\psi(z) = cz$이면 $|\psi(z) - z| = (1 - c)|z|$입니다. (1)의 오른쪽은 여기에 $(1 + |z|)/(1 - c|z|)$를 곱한 것이고, 이 수는 $1$ 이상입니다. $c < 1$이고 $z \ne 0$이면 부등식은 엄격합니다.
:::

:::example[$c = 1/2$일 때의 등식]
$\psi_{1/2}(z) = z(2z + 1)/(2 + z)$입니다. $z = -1/2$에서 값은 $0$이므로 $|\psi(z) - z| = 1/2$입니다. (1)의 오른쪽도 $\frac{1}{2} \cdot \frac{(1/2)(3/2)}{3/4} = \frac{1}{2}$입니다. (2)의 오른쪽은 $1/(1/2) = 2$여서 훨씬 큽니다. (2)는 셈하기 쉬운 대신 거친 어림입니다.
:::

:::counterexample[$1$에 가깝지만 원판 전체에서는 가깝지 않은 함수]
$c = 1 - 10^{-6}$이면 (2)에 의해 $|z| \le 1/2$에서 $|\psi_c(z) - z| \le 4 \cdot 10^{-6}$입니다. 그러나 (3)의 등식에서 $x$를 $1$로 보내면 $|\psi_c(-x) - (-x)|$는 $2$로 갑니다. $c < 1$이면 $c$가 아무리 $1$에 가까워도 이렇게 됩니다. (2)의 분모에서 $1 - |z|$를 없앨 수 없습니다.
:::

:::counterexample[미분계수의 절댓값만 $1$에 가까운 함수]
$\psi(z) = -z$는 $\psi(0) = 0$이고 $|\psi'(0)| = 1$이지만 $|\psi(z) - z| = 2|z|$입니다. $\psi'(0) = -1$은 $0$ 이상인 실수가 아닙니다. 이 정리는 돌리는 것까지 막아 주지는 않습니다.
:::

:::counterexample[중심이 움직이는 함수]
$0 < a < 1$인 실수 $a$에 대하여 $\varphi_{-a}(z) = (z + a)/(1 + az)$는 $\mathbb{D}$를 $\mathbb{D}$로 보내고 $0$에서의 미분계수가 $1 - a^2 > 0$입니다. $z = 0$에서 (1)의 오른쪽은 $0$인데 $|\varphi_{-a}(0) - 0| = a$입니다. $\psi(0) = 0$이라는 가정이 빠졌습니다.
:::

## 확인 질문

:::check[$\psi'(0) = 0.99$이면 $|z| \le 1/2$에서 $|\psi(z) - z|$는 얼마 이하입니까?]
(2)는 $2 \cdot 0.01/(1/2) = 0.04$를 줍니다. (1)의 오른쪽은 $|z|$가 커질수록 커지므로 $|z| = 1/2$을 넣으면 $\frac{1}{2} \cdot \frac{0.01 \cdot 1.5}{0.505}$, 곧 약 $0.0149$ 이하라는 더 좋은 어림이 나옵니다.
:::

:::check[$\psi'(0)$이 $0$이 아닌 복소수이면 이 정리를 어떻게 쓸 수 있습니까?]
$c = |\psi'(0)|$, $\lambda = \psi'(0)/c$로 두면 $|\lambda| = 1$이고, $\lambda^{-1}\psi$는 $0$에서의 미분계수가 $c$입니다. 이 함수에 정리를 쓰면 $|\psi(z) - \lambda z| = |\lambda^{-1}\psi(z) - z|$의 어림이 나옵니다. $\psi$는 $\lambda$를 곱하는 함수에 가깝습니다.
:::
