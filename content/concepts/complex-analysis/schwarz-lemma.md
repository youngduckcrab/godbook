---
title: 슈바르츠 보조정리
title_en: Schwarz Lemma
aliases: [슈바르츠의 보조정리, Schwarz lemma, "Schwarz's lemma"]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판에서 절댓값이 1 이하이고 중심을 0 으로 보내는 정칙함수는 어느 점의 절댓값도 늘리지 않는다. 중심이 아닌 한 점에서라도 절댓값이 그대로이면 그 함수는 절댓값이 1 인 수를 곱하는 함수이다. 중심에서 영점의 중복도가 높으면 더 강한 부등식이 되고, 크기를 바꾸면 아무 원판에서도 쓸 수 있다."
requires: [biholomorphic-function, complex-derivative, holomorphic-derivatives-and-cauchy-estimates, higher-complex-derivatives, factorial-from-zero, zeros-of-holomorphic-functions, zero-derivative-on-a-region, complex-plane-as-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, compact-subsets-of-complex-plane, open-ball, maximum-modulus-principle, bernoulli-inequality, riemann-removable-singularity-theorem, identity-theorem]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.5.1 소절 Schwarz's lemma, Lemma 3.5.1 (p.86), 증명과 그 뒤 문단 (p.87), Exercise 3.5.1 (p.87), Exercise 3.5.3 (p.88), Exercise 3.5.9 (p.90)"
    checked: original
    note: "출처의 진술은 값이 단위 원판 안에 드는 함수에 대한 것이고, 이 항목은 절댓값이 1 이하인 함수로 적었다. 0 이 0 으로 가면 두 가정은 같은 말이다. 출처도 f(z) 를 z 로 나눈 함수에 최대 절댓값 원리를 쓰고 반지름을 1 로 보낸다. 중심과 반지름이 아무것이나인 원판의 꼴 (4)는 출처의 Exercise 3.5.1 이 진술하고 증명하게 한다. 출처는 z^n 을 들어 0 이 아닌 점에서는 도함수의 절댓값이 커질 수 있다고 설명하고, 이것은 확인 질문 '중심이 아닌 점에서도 도함수의 절댓값이 1 이하입니까?'의 내용과 겹친다. Exercise 3.5.3 은 원점 대신 유계 영역의 고정점에서 미분계수가 1 이면 항등함수라는 카르탕의 유일성 정리로, (2)에서 f′(0) = 1 인 경우를 넓힌 것이다. Exercise 3.5.9 는 서로 다른 n 개의 영점이 있을 때 |f| 를 φ_{z_k} 의 곱으로 어림하는 문제로, (3)이 한 점의 중복도로 하는 일과 가깝다."
  - ref: isabelle-hol-complex-analysis
    loc: "Conformal_Mappings.thy:1208–1268 (Schwarz1, Schwarz2, Schwarz3), 1269–1345 (Schwarz_Lemma)"
    checked: original
    note: "원 위에서의 어림을 원판 안으로 옮길 때 닫힌 원판에서 최댓값을 잡고, 그 점이 안에 있으면 함수가 상수임을 쓰는 것이 이 항목의 증명의 첫 단계와 같다."
  - ref: mathlib4-complex-analysis
    loc: "Mathlib/Analysis/Complex/Schwarz.lean:138–147, 188–190, 249–251, 290–294"
    checked: original
    note: "출처는 반지름이 R₁ 인 원판을 반지름이 R₂ 인 닫힌 원판으로 보내는 함수로 진술한다. f(z) − f(c) 가 (z − c)ⁿ 보다 빨리 0 으로 갈 때 (‖z − c‖/R₁)ⁿ⁺¹ 을 곱한 어림(:138–147)은 이 항목의 (3)의 크기 바꾼 꼴이고, 등호이면 일차함수라는 정리(:290–294)는 (4)의 (ii)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$은 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], $k$계 도함수 $f^{(k)}$은 [[higher-complex-derivatives|고계 복소 도함수]], 계승 $m!$은 [[factorial-from-zero]]의 것이다. 정칙함수는 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 무한 번 미분가능하다. 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다.

$f : \mathbb{D} \to \mathbb{C}$가 정칙함수이고, $f(0) = 0$이며, $\mathbb{D}$의 모든 $z$에서 $|f(z)| \le 1$이라 하자.

1. (**슈바르츠 보조정리**, Schwarz lemma) $\mathbb{D}$의 모든 $z$에서 $|f(z)| \le |z|$이고, $|f'(0)| \le 1$이다. 따라서 $f$의 모든 값은 $\mathbb{D}$에 속한다.
2. (등호) $|f(z_0)| = |z_0|$이고 $z_0 \ne 0$인 $z_0 \in \mathbb{D}$가 있거나 $|f'(0)| = 1$이면, $|\lambda| = 1$인 복소수 $\lambda$가 있어 $\mathbb{D}$의 모든 $z$에서 $f(z) = \lambda z$이다. 이때 $\lambda = f'(0)$이다.
3. (중복도가 높을 때) $m$이 자연수이고 $0 \le k < m$인 모든 정수 $k$에서 $f^{(k)}(0) = 0$이라 하자. 이것은 $f$가 영함수이거나, $0$이 $f$의 영점이고 그 중복도가 $m$ 이상이라는 것과 같은 말이다. 그러면 $\mathbb{D}$의 모든 $z$에서
   $$
   |f(z)| \le |z|^m
   $$
   이고 $|f^{(m)}(0)| \le m!$이다. $|f(z_0)| = |z_0|^m$이고 $z_0 \ne 0$인 $z_0 \in \mathbb{D}$가 있으면, $|\lambda| = 1$인 복소수 $\lambda$가 있어 $\mathbb{D}$의 모든 $z$에서 $f(z) = \lambda z^m$이다.

아래의 (4)에서는 위의 $f$를 쓰지 않는다.

4. (크기 바꾸기) $a$가 복소수, $R$이 양의 실수, $M$이 $0$ 이상인 실수이고, 정칙함수 $h : B(a, R) \to \mathbb{C}$가 $B(a, R)$의 모든 $z$에서 $|h(z) - h(a)| \le M$을 만족한다고 하자.
   - (i) $B(a, R)$의 모든 $z$에서
     $$
     |h(z) - h(a)| \le \frac{M}{R}\,|z - a|
     $$
     이고 $|h'(a)| \le \dfrac{M}{R}$이다.
   - (ii) $z_0 \ne a$인 어떤 $z_0 \in B(a, R)$에서 (i)의 첫 부등식이 등식이거나 $|h'(a)| = M/R$이면, $|\mu| = M/R$인 복소수 $\mu$가 있어 $B(a, R)$의 모든 $z$에서 $h(z) = h(a) + \mu(z - a)$이다.
:::

:::english
The unit disk $\mathbb{D} = \{z \in \mathbb{C} : |z| < 1\}$, holomorphic functions and derivatives, the $k$-th derivative $f^{(k)}$, the factorial $m!$, zeros and their multiplicities, the open ball $B(a, R)$, complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the modulus and powers are those of their entries. A holomorphic function is infinitely differentiable.

Let $f : \mathbb{D} \to \mathbb{C}$ be holomorphic with $f(0) = 0$ and $|f(z)| \le 1$ for all $z$ in $\mathbb{D}$.

1. (**Schwarz lemma**) For all $z$ in $\mathbb{D}$ we have $|f(z)| \le |z|$, and $|f'(0)| \le 1$. Hence all values of $f$ belong to $\mathbb{D}$.
2. (Equality) If there is $z_0 \in \mathbb{D}$ with $|f(z_0)| = |z_0|$ and $z_0 \ne 0$, or if $|f'(0)| = 1$, then there is a complex number $\lambda$ with $|\lambda| = 1$ such that $f(z) = \lambda z$ for all $z$ in $\mathbb{D}$. In this case $\lambda = f'(0)$.
3. (Higher multiplicity) Let $m$ be a natural number and suppose that $f^{(k)}(0) = 0$ for all integers $k$ with $0 \le k < m$. This is the same as saying that $f$ is the zero function or $0$ is a zero of $f$ of multiplicity at least $m$. Then for all $z$ in $\mathbb{D}$
   $$
   |f(z)| \le |z|^m,
   $$
   and $|f^{(m)}(0)| \le m!$. If there is $z_0 \in \mathbb{D}$ with $|f(z_0)| = |z_0|^m$ and $z_0 \ne 0$, then there is a complex number $\lambda$ with $|\lambda| = 1$ such that $f(z) = \lambda z^m$ for all $z$ in $\mathbb{D}$.

The function $f$ above is not used in (4).

4. (Rescaling) Let $a$ be a complex number, $R$ a positive real number, $M$ a real number with $M \ge 0$, and let $h : B(a, R) \to \mathbb{C}$ be a holomorphic function with $|h(z) - h(a)| \le M$ for all $z$ in $B(a, R)$.
   - (i) For all $z$ in $B(a, R)$
     $$
     |h(z) - h(a)| \le \frac{M}{R}\,|z - a|,
     $$
     and $|h'(a)| \le \dfrac{M}{R}$.
   - (ii) If the first inequality of (i) is an equality at some $z_0 \in B(a, R)$ with $z_0 \ne a$, or if $|h'(a)| = M/R$, then there is a complex number $\mu$ with $|\mu| = M/R$ such that $h(z) = h(a) + \mu(z - a)$ for all $z$ in $B(a, R)$.
:::

## 직관

단위 원판을 단위 원판 안으로 보내면서 중심을 그대로 두는 정칙함수를 생각해 봅시다. 실함수라면 중심 가까이에서 가파르게 올라갔다가 $1$에 못 미쳐 완만해지는 일이 얼마든지 있습니다. 정칙함수는 그럴 수 없습니다. 중심에서 멀어지는 속도가 처음부터 $1$ 이하이고, 어느 점도 중심에서 더 멀어지지 않습니다.

까닭은 $f(z)/z$에 있습니다. $f(0) = 0$이므로 이 몫은 $0$에서도 값을 메워 정칙함수로 볼 수 있습니다. 원판의 가장자리 가까이에서는 $|z|$가 $1$에 가깝고 $|f(z)| \le 1$이니 몫의 절댓값은 거의 $1$ 이하입니다. 정칙함수의 절댓값은 안쪽에서 가장 클 수 없으므로 안쪽에서도 $1$ 이하입니다.

등호에 대한 (2)도 같은 데서 나옵니다. 몫의 절댓값이 안쪽의 한 점에서 $1$이 되면 안쪽에서 최댓값을 가진 것이어서 몫은 상수입니다. 그러면 $f$는 중심을 축으로 돌리는 함수입니다.

## 증명

:::idea
$z^m$을 떼어 낸 몫 $g$를 한꺼번에 다룬다. $|z^m g(z)| \le M$이면 $|z| = r$에서 $|g(z)| \le M/r^m$이고, 최대 절댓값 원리로 이 어림이 $|z| \le r$ 전체에 퍼진다. $r$을 $R$로 보내면 $|g| \le M/R^m$이다. (1), (2), (3), (4)는 모두 이 부등식에서 나온다.
:::

:::hint
닫힌 원판 $|z| \le r$에서 $|g|$의 최댓값을 주는 점 $c$를 잡고, $|c| = r$인 경우와 $|c| < r$인 경우를 나눈다.
:::

:::proof
**(가) 떼어 낸 몫의 어림.** $R > 0$과 $M \ge 0$이 실수이고 $m$이 자연수이며, 정칙함수 $g : B(0, R) \to \mathbb{C}$가 $B(0, R)$의 모든 $z$에서 $|z^m g(z)| \le M$을 만족한다고 하자. 그러면 $B(0, R)$의 모든 $z$에서 $|g(z)| \le M/R^m$임을 보이자.

$z \in B(0, R)$를 고정하고 $r$을 $|z| < r < R$인 실수라 하자. $D = \{w \in \mathbb{C} : |w| \le r\}$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 콤팩트 부분집합이고, $D \subseteq B(0, R)$이며, $g$는 연속이다([[complex-derivative|복소 미분]]의 (3)). 따라서 복소평면의 콤팩트 집합의 (4)의 (ii)에 의해, $D$의 모든 $w$에서 $|g(w)| \le |g(c)|$인 $c \in D$가 있다.

- $|c| = r$이면 $r^m |g(c)| = |c^m g(c)| \le M$이다.
- $|c| < r$이면 [[open-ball|열린 공]]의 (3)에 의해 $B(c, r - |c|) \subseteq B(0, r) \subseteq D$이다. $B(0, R)$는 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)에 의해 영역이므로, [[maximum-modulus-principle|최대 절댓값 원리]]의 (1)에 의해 $g$는 상수함수이다. 그러면 $r$을 복소수로 본 점에서 $r^m|g(c)| = |r^m g(r)| \le M$이다.

어느 경우나 $|g(z)| \le |g(c)|$이므로 $r^m |g(z)| \le M$이다. 이것이 $|z| < r < R$인 모든 실수 $r$에서 성립한다.

이제 $R^m|g(z)| > M$이라 가정하고 $A = R^m |g(z)|$로 두자. $A > 0$이다. $0 < \varepsilon < 1$이고 $(1 - \varepsilon)R > |z|$이며 $m\varepsilon A < A - M$인 실수 $\varepsilon$을 잡는다. $r = (1 - \varepsilon)R$로 두면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 - \varepsilon)^m \ge 1 - m\varepsilon$이므로
$$
\begin{aligned}
r^m|g(z)| &= (1 - \varepsilon)^m A \\
&\ge A - m\varepsilon A > M
\end{aligned}
$$
이다. 이것은 앞에서 보인 것과 어긋난다. 따라서 $R^m|g(z)| \le M$이다.

**(1)과 (2).** $f(0) = 0$이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해, $\mathbb{D}$의 모든 $z$에서 $f(z) = z\,g(z)$인 정칙함수 $g : \mathbb{D} \to \mathbb{C}$가 있고 $g(0) = f'(0)$이다. $R = 1$, $M = 1$, $m = 1$로 (가)를 쓰면 $\mathbb{D}$의 모든 $z$에서 $|g(z)| \le 1$이다. 따라서 $|f(z)| = |z||g(z)| \le |z| < 1$이고 $|f'(0)| = |g(0)| \le 1$이다.

(2)의 가정이 성립하면 $|g(z_0)| = 1$이거나 $|g(0)| = 1$이다. 곧 $|g(b)| = 1$인 $b \in \mathbb{D}$가 있고, $\mathbb{D}$의 모든 $z$에서 $|g(z)| \le |g(b)|$이다. 최대 절댓값 원리의 (2)에 의해 $g$는 상수함수이다. 그 값을 $\lambda$라 하면 $|\lambda| = 1$, $f(z) = \lambda z$이고 $\lambda = g(0) = f'(0)$이다.

**(3)** 먼저 두 조건이 같은 말임을 보이자. $f$가 영함수이면 모든 $f^{(k)}(0)$이 $0$이다. $f$가 영함수가 아니면 [[identity-theorem|일치 정리]]의 (4)에 의해 영점 $0$의 중복도가 정해지고, 정칙함수의 영점의 (3)의 (ii)에 의해 그것은 $f^{(k)}(0) \ne 0$인 가장 작은 $k$이다. 따라서 $0 \le k < m$인 모든 $k$에서 $f^{(k)}(0) = 0$인 것은 정확히 중복도가 $m$ 이상일 때이다.

다음으로 $\mathbb{D}$의 모든 $z$에서 $f(z) = z^m g(z)$인 정칙함수 $g : \mathbb{D} \to \mathbb{C}$가 있음을 보이자. $f$가 영함수이면 $g$도 영함수로 둔다. 아니면 중복도를 $l \ge m$이라 할 때 정칙함수의 영점의 (1)의 (나)에 의해 $f(z) = z^l g_1(z)$인 정칙함수 $g_1$이 있고, $g(z) = z^{l - m} g_1(z)$로 둔다. (가)에서 $R = 1$, $M = 1$로 두면 $\mathbb{D}$의 모든 $z$에서 $|g(z)| \le 1$이고 $|f(z)| \le |z|^m$이다.

$|f^{(m)}(0)| \le m!$은 정칙함수의 고계 도함수와 코시 부등식의 (4)에서 $a = 0$, $R = 1$, $M = 1$, $n = m$으로 둔 것이다. 끝으로 $|f(z_0)| = |z_0|^m$이고 $z_0 \ne 0$이면 $|g(z_0)| = 1$이므로, (2)의 증명에서와 같이 $g$는 절댓값이 $1$인 상수함수이다.

**(4)** $B(0, R)$의 $w$에서의 값이 $H(w) = h(a + w) - h(a)$인 함수 $H$는 [[complex-derivative|복소 미분]]의 (1)에 의해 정칙함수이고 $H'(w) = h'(a + w)$이다. $H(0) = 0$이므로 리만 제거가능 특이점 정리의 (2)에 의해 $H(w) = w\,g(w)$인 정칙함수 $g : B(0, R) \to \mathbb{C}$가 있고 $g(0) = h'(a)$이다. $m = 1$로 (가)를 쓰면 $|g(w)| \le M/R$이다. $w = z - a$로 두면 (i)을 얻는다. (ii)의 가정이 성립하면 $|g|$가 $B(0, R)$의 어떤 점에서 $M/R$과 같으므로, 최대 절댓값 원리의 (2)에 의해 $g$는 상수함수이다. 그 값이 $\mu$이다.
:::

## 예시와 반례

:::example[중복도가 2 인 함수]
$f(z) = (z^2 + z^3)/2$로 둡시다. $\mathbb{D}$에서 $|f(z)| \le (|z|^2 + |z|^3)/2 \le 1$이고, $f(0) = f'(0) = 0$입니다. (3)에서 $m = 2$로 두면 $|f(z)| \le |z|^2$입니다. $z = 1/2$에서는 $f(1/2) = 3/16$이고 $|z|^2 = 1/4$입니다. (1)이 주는 $1/2$보다 (3)이 주는 $1/4$이 더 좋은 어림입니다.
:::

:::example[다른 원판에서 쓰기]
$h(z) = z^2$을 $B(1, 1/2)$에서 봅시다. $|z^2 - 1| = |z - 1||z + 1|$이고 여기서 $|z + 1| \le |z - 1| + 2 \le 5/2$이므로 $M = 5/4$로 둘 수 있습니다. $M/R = 5/2$이고, (4)는 $|z^2 - 1| \le \frac{5}{2}|z - 1|$과 $|h'(1)| \le 5/2$를 줍니다. 실제로 $h'(1) = 2$입니다. $h$가 일차함수가 아니므로 (ii)에 의해 첫 부등식은 $z \ne 1$인 어느 점에서도 등식이 아니고 둘째도 등식이 아닙니다.
:::

:::counterexample[중심이 움직이는 함수]
$f(z) = (z + 1)/2$는 $\mathbb{D}$에서 절댓값이 $1$보다 작은 정칙함수이지만 $f(0) = 1/2$입니다. $z = 0$에서 $|f(z)| \le |z|$는 $1/2 \le 0$이 되어 거짓입니다. $f(0) = 0$이라는 가정은 $z$를 떼어 낼 때 쓰입니다.
:::

:::counterexample[중복도가 모자란 함수]
$f(z) = z$는 가정을 만족하고 $0$의 중복도는 $1$입니다. $m = 2$로 (3)의 부등식을 쓰면 $z = 1/2$에서 $1/2 \le 1/4$이 되어 거짓입니다.
:::

:::counterexample[값이 원판을 벗어나는 함수]
$f(z) = 2z$는 $f(0) = 0$인 정칙함수이지만 $|f(z)| \le |z|$는 $z \ne 0$에서 모두 거짓입니다. $|f(3/4)| = 3/2$이므로 절댓값이 $1$ 이하라는 가정을 만족하지 않습니다. (4)를 $M = 2$, $R = 1$로 쓰면 $|f(z)| \le 2|z|$이고 이것은 등식입니다.
:::

## 확인 질문

:::check[$f : \mathbb{D} \to \mathbb{D}$가 정칙함수이고 $f(0) = 0$, $f(1/2) = i/2$이면 $f(1/4)$은 얼마입니까?]
$|f(1/2)| = 1/2$이므로 (2)에 의해 $f(z) = \lambda z$입니다. $\lambda/2 = i/2$에서 $\lambda = i$이고, $f(1/4) = i/4$입니다.
:::

:::check[중심이 아닌 점에서도 도함수의 절댓값이 1 이하입니까?]
아닙니다. $f(z) = z^2$은 가정을 만족하지만 $f'(3/4) = 3/2$입니다. (1)이 도함수에 대해 말하는 것은 $0$에서뿐입니다.
:::

:::check[$|f(z)| \le 1$이라는 가정만으로 값이 단위원에 닿을 수 있습니까?]
$f(0) = 0$이 함께 있으면 없습니다. (1)에 의해 $|f(z)| \le |z| < 1$입니다. $f(0) = 0$을 빼면 값이 $1$인 상수함수가 있습니다.
:::
