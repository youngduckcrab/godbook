---
title: 계수가 이차식일 때의 리우빌 해
title_en: Liouvillian Solutions for Quadratic Coefficients
aliases: [이차 퍼텐셜의 리우빌 해, 조화 진동자의 리우빌 해, 에르미트 방정식]
kind: theorem
field: field-theory
msc: ["12H05", "34M15", "33C45"]
level: undergrad
summary: 계수가 미지수의 제곱에 상수를 더한 이계 방정식이 영이 아닌 리우빌 해를 갖는 것은 정확히 그 상수가 홀수인 정수일 때이다. 그때의 해를 다항식과 지수함수의 곱으로 적는다.
requires: [liouvillian-extension, riccati-equation-and-liouvillian-solutions, derivations-and-valuations, order-at-an-irreducible-polynomial, partial-fractions-over-a-field, elementary-function-on-a-region, field-of-meromorphic-functions, airy-equation-has-no-liouvillian-solutions]
proof: full
sources:
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "2.2절, Remark 8, p.15"
    checked: original
    note: "(1)의 판정이 같다. 출처는 일반의 이차식을 치환으로 이 꼴로 바꾸고 코바시치의 알고리즘으로 판정하며, 해를 에르미트 다항식과 지수함수의 곱으로 적고 양자역학의 조화 진동자를 든다. 조화 진동자의 방정식은 상수항이 홀수일 때 풀린다고 적는다. 여기서는 리카티 방정식의 유리함수 해를 부분분수로 풀고, 다항식 인자를 계수의 점화식으로 만든다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
리우빌 해는 [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 것이고, $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역 위의 초등함수는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다. $c$는 복소수이다.

1. (**판정**) $y'' = (z^2 + c)y$가 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 갖는 것은 정확히 $c$가 홀수인 정수일 때이다.
2. (**해의 꼴**) 홀수인 정수 $c$는 $\varepsilon \in \{1, -1\}$과 정수 $N \ge 0$으로 $c = \varepsilon(2N + 1)$로 정확히 한 가지로 쓰인다. 이때 복소수의 열 $h_0, h_1, \dots$을 다음과 같이 정한다. $j \in \{0, 1\}$이 $N$과 홀짝이 같으면 $h_j = 1$, 다르면 $h_j = 0$이고, 모든 $j \ge 0$에서
   $$
   h_{j+2} = \frac{2\varepsilon(N - j)}{(j + 1)(j + 2)}\,h_j
   $$
   이다. $j > N$이면 $h_j = 0$이고, $h = \sum_{j=0}^{N} h_jz^j$는 차수가 $N$인 다항식이며
   $$
   y = h(z)\exp\left(\frac{\varepsilon z^2}{2}\right)
   $$
   은 $y'' = (z^2 + c)y$를 만족하는 $\mathbb{C}$ 위의 초등함수이다.
:::

:::english
Liouvillian solutions are those of the item on Liouvillian extensions, $\mathbb{C}(z)$ is that of the field of meromorphic functions, and elementary functions on a region are those of the item of that name. Let $c$ be a complex number.

1. (**Criterion**) $y'' = (z^2 + c)y$ has a nonzero Liouvillian solution over $\mathbb{C}(z)$ exactly when $c$ is an odd integer.
2. (**The form of a solution**) An odd integer $c$ is $\varepsilon(2N + 1)$ for exactly one pair of $\varepsilon \in \{1, -1\}$ and an integer $N \ge 0$. Define complex numbers $h_0, h_1, \dots$ as follows: for $j \in \{0, 1\}$ let $h_j = 1$ if $j$ has the same parity as $N$ and $h_j = 0$ otherwise, and for every $j \ge 0$ let
   $$
   h_{j+2} = \frac{2\varepsilon(N - j)}{(j + 1)(j + 2)}\,h_j.
   $$
   Then $h_j = 0$ for $j > N$, $h = \sum_{j=0}^{N} h_jz^j$ is a polynomial of degree $N$, and
   $$
   y = h(z)\exp\left(\frac{\varepsilon z^2}{2}\right)
   $$
   is an elementary function on $\mathbb{C}$ satisfying $y'' = (z^2 + c)y$.
:::

## 직관

$c$를 라디오의 다이얼이라고 생각해 봅시다. 다이얼을 돌리는 동안 대부분은 잡음뿐이고, $c = \pm 1, \pm 3, \pm 5, \dots$의 눈금에서만 또렷한 소리, 곧 식으로 쓸 수 있는 해가 나옵니다.

눈금이 띄엄띄엄 있는 까닭은 영점의 개수가 정수라는 데 있습니다. 로그 미분 $u = \dfrac{y'}{y}$가 유리함수이면, $u$의 극은 $y$의 영점이고 나머지는 $\pm z$입니다. $u' + u^2 = z^2 + c$의 상수항을 비교하면 $c$는 $\pm(2N + 1)$이고, 여기서 $N$은 $y$의 영점의 개수입니다. 영점은 반 개일 수 없으므로 $c$는 눈금 사이에 멈추지 못합니다.

## 증명

:::idea
리우빌 해가 있으면 $u' + u^2 = z^2 + c$인 유리함수 $u$가 있다. 극에서의 차수를 비교해 $u = \varepsilon z + b + \sum \dfrac{1}{z - a_i}$를 얻고, 무한대에서 비교해 $b = 0$과 $c = \varepsilon(2N + 1)$을 얻는다. 거꾸로는 $y = hg$, $g' = \varepsilon zg$를 넣고 계수를 비교한다.
:::

:::hint
1. $u$가 $\alpha$에서 위수 $k$인 극을 가지면 $u'$과 $u^2$의 극의 위수는 얼마인가?
2. $z \cdot \dfrac{1}{z - a} = 1 + \dfrac{a}{z - a}$입니다.
:::

:::proof
**(2)** $c > 0$이면 $\varepsilon = 1$, $N = \dfrac{c - 1}{2}$이고 $c < 0$이면 $\varepsilon = -1$, $N = \dfrac{-c - 1}{2}$이며, 다른 표현은 없다. $N$과 홀짝이 다른 $j$에서는 $h_j = 0$이다. $N$과 홀짝이 같은 $j$에서는 $j \le N$인 동안 $j$보다 작은 같은 홀짝의 번호 $i$에서 $N - i \ne 0$이므로 $h_j \ne 0$이고, $h_{N+2} = 0$이라 그 뒤는 모두 $0$이다. 그러므로 $h$는 차수가 $N$인 다항식이다. 점화식은 모든 $j \ge 0$에서
$$
\begin{aligned}
&(j + 2)(j + 1)h_{j+2} \\
&\quad + 2\varepsilon jh_j - 2\varepsilon Nh_j = 0
\end{aligned}
$$
이라는 것과 같고, 왼쪽은 $h'' + 2\varepsilon zh' - 2\varepsilon Nh$의 $z^j$의 계수이므로
$$
h'' + 2\varepsilon zh' - 2\varepsilon Nh = 0
$$
이다. $g = \exp\left(\dfrac{\varepsilon z^2}{2}\right)$이면 $g' = \varepsilon zg$, $g'' = (\varepsilon + z^2)g$이다. $\varepsilon - c = -2\varepsilon N$이므로 $y = hg$에 대하여
$$
\begin{aligned}
y'' &- (z^2 + c)y \\
&= \bigl(h'' + 2\varepsilon zh' \\
&\qquad + (\varepsilon - c)h\bigr)g = 0
\end{aligned}
$$
이다. $y$가 $\mathbb{C}$ 위의 초등함수라는 것은 [[elementary-function-on-a-region|영역 위의 초등함수]]의 (2)의 (i)과 (1)의 (ii)에서 나온다.

**(1)** $c$가 홀수인 정수이면 (2)의 $y$는 $0$이 아니고 $\mathbb{C}(z)$의 어떤 초등 확대의 원소이므로, [[liouvillian-extension|리우빌 확대와 리우빌 해]]의 (3)에 의해 $0$ 아닌 리우빌 해이다.

거꾸로 $0$ 아닌 리우빌 해가 있다고 하자. [[riccati-equation-and-liouvillian-solutions|리카티 방정식과 리우빌 해]]의 (4)에 의해
$$
u' + u^2 = z^2 + c
$$
인 $u \in \mathbb{C}(z)$가 있다.

**1단계: 극.** $u$가 $\alpha \in \mathbb{C}$에서 극을 갖는다고 하고 $k = -\operatorname{ord}_\alpha(u) \ge 1$이라 하자. $z' = 1$이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (3)의 (ii)에 의해 $\operatorname{ord}_\alpha(u') = -k - 1$이고, $\operatorname{ord}_\alpha(u^2) = -2k$이다. 둘이 다르면 합의 차수가 작은 쪽인 음수가 되는데, $z^2 + c$는 $\alpha$에서 극이 없으므로 $k + 1 = 2k$, 곧 $k = 1$이다. $u = \dfrac{\rho}{z - \alpha} + g$, $\rho \ne 0$이고 $g$는 $\alpha$에서 극이 없다고 쓰면
$$
\begin{aligned}
u' + u^2 = {}&\frac{\rho^2 - \rho}{(z - \alpha)^2} \\
&+ \frac{2\rho g}{z - \alpha} + g' + g^2
\end{aligned}
$$
이다. 둘째 줄의 원소는 $0$이거나 $\operatorname{ord}_\alpha$가 $-1$ 이상이므로 $\rho^2 = \rho$이고, $\rho = 1$이다. [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 (2)에 의해 서로 다른 $a_1, \dots, a_N \in \mathbb{C}$($N \ge 0$)와 $p \in \mathbb{C}[z]$로
$$
u = p + q, \quad q = \sum_{i=1}^{N} \frac{1}{z - a_i}
$$
이다.

**2단계: 무한대.** $v$를 $\mathbb{C}$와 $t = z$에 대한 [[derivations-and-valuations|무한대의 값매김과 미분]]의 $v$라 하자. $q$와 $q'$은 $0$이거나 $v$의 값이 $1$ 이상이다. $v(z^2 + c) = -2$이다. $p = 0$이거나 $\deg p = 0$이면 $u$, $u'$, $u^2$이 모두 $0$이거나 값이 $0$ 이상이므로 모순이다. $d = \deg p \ge 1$이면 $v(u) = -d$이고 $u'$은 $0$이거나 값이 $-d$ 이상이므로 $v(u' + u^2) = -2d$이다. 따라서 $d = 1$이고, $p = \varepsilon z + b$, $\varepsilon, b \in \mathbb{C}$, $\varepsilon \ne 0$이다. $zq = N + \sum_{i=1}^{N} \dfrac{a_i}{z - a_i}$이므로
$$
\begin{aligned}
2pq &= 2\varepsilon N + g_1, \\
g_1 &= 2\varepsilon\sum_{i=1}^{N} \frac{a_i}{z - a_i} + 2bq
\end{aligned}
$$
이고 $g_1$은 $0$이거나 값이 $1$ 이상이다. $u' + u^2 = p' + p^2 + 2pq + q' + q^2$이므로
$$
\begin{aligned}
&(\varepsilon^2 - 1)z^2 + 2\varepsilon bz \\
&\quad + (b^2 + \varepsilon + 2\varepsilon N - c) \\
&\qquad = -(g_1 + q' + q^2)
\end{aligned}
$$
이다. 왼쪽은 다항식이라 $0$이거나 $v$의 값이 $0$ 이하이고, 오른쪽은 $0$이거나 값이 $1$ 이상이다. 그러므로 양쪽이 $0$이다. $\varepsilon^2 = 1$이고, $\varepsilon \ne 0$에서 $b = 0$이며, $c = \varepsilon(2N + 1)$이다. $c$는 홀수인 정수이다.
:::

:::remark[에르미트 다항식과 조화 진동자]
$\varepsilon = -1$일 때의 방정식 $h'' - 2zh' + 2Nh = 0$의 다항식 해는 **에르미트 다항식**(Hermite polynomial)이라 불리는 것의 상수배입니다. 점의 값과 도함수의 값을 맞추는 에르미트 보간의 다항식과는 이름만 같습니다. 양자역학의 조화 진동자도 $y'' = (z^2 + c)y$ 꼴의 방정식으로 적힙니다.
:::

## 예시와 반례

:::example[$N = 0, 1, 2, 3$]
(2)의 $h$는 차례로
$$
\begin{aligned}
N = 0: \ &1, \\
N = 1: \ &z, \\
N = 2: \ &1 + 2\varepsilon z^2, \\
N = 3: \ &z + \tfrac{2\varepsilon}{3}z^3
\end{aligned}
$$
입니다. $N = 2$, $\varepsilon = -1$이면 $c = -5$이고 $y = (1 - 2z^2)\exp\left(-\dfrac{z^2}{2}\right)$입니다. $h'' - 2zh' + 4h = -4 + 8z^2 + 4 - 8z^2 = 0$으로 맞습니다.
:::

:::counterexample[차수가 짝수이면 풀린다는 추측: $c = 0$]
$y'' = z^2y$는 $0$ 아닌 리우빌 해를 갖지 않습니다. $0$은 홀수가 아니기 때문입니다. [[airy-equation-has-no-liouvillian-solutions|에어리 방정식은 리우빌 해를 갖지 않는다]]는 계수의 차수가 홀수이면 리우빌 해가 없다고 말하지만, 차수가 짝수라고 해서 리우빌 해가 있는 것은 아닙니다.
:::

## 확인 질문

:::check[$c = 3$일 때 $0$ 아닌 해 하나를 적어 보자.]
$3 = 1 \cdot (2 \cdot 1 + 1)$이므로 $\varepsilon = 1$, $N = 1$이고 $h = z$입니다. $y = z\exp\left(\dfrac{z^2}{2}\right)$이면 $y' = (1 + z^2)\exp\left(\dfrac{z^2}{2}\right)$, $y'' = (2z + z + z^3)\exp\left(\dfrac{z^2}{2}\right) = (z^2 + 3)y$입니다.
:::

:::check[$c$가 홀수인 정수일 때 모든 해가 초등함수라고 (2)가 말하는가?]
말하지 않습니다. (2)는 해 하나를 적을 뿐입니다. $c = 1$이면 $y_1 = \exp\left(\dfrac{z^2}{2}\right)$이고, 다른 해는 $w' = \dfrac{1}{y_1^2} = \exp(-z^2)$인 $w$로 $y_1w$ 꼴입니다. 모든 해가 리우빌 확대에 있다는 것은 알 수 있지만, $w$가 초등함수인지는 다른 물음입니다.
:::
