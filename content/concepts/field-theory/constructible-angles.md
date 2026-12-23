---
title: 작도할 수 있는 각
title_en: Constructible Angles
aliases: [각의 작도, 각을 작도할 수 있다, 각의 이등분, constructible angle, angle bisection]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "실수 θ 에 대해 exp(iθ) 가 작도할 수 있는 점일 때 각 θ 를 작도할 수 있다고 한다. 이것은 cos θ 나 sin θ 를 실수축 위에 작도할 수 있는 것과 같다. 작도할 수 있는 각은 이등분, 합, 차, 정수배에 닫혀 있고, 꼭짓점과 한 변을 작도할 수 있는 점으로 옮겨도 같다. 1 의 n제곱근 ω_n 을 작도할 수 있는 것은 cos(2π/n) 을 작도할 수 있는 것과 같다."
requires: [complex-conjugate, square-root-exists, absolute-value, power-of-a-real-number, complex-number, complex-field, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, trigonometric-addition-formulas, roots-of-unity, constructible-point, constructible-coordinates, constructible-numbers-form-a-field, square-roots-of-constructible-points]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 세 문제 뒤의 문단 (p.270–271)과 Trisecting an Angle (p.274); 4.2절 Multiplicative Group of Complex Numbers (p.50–51)"
    checked: original
    note: "출처 p.274 는 각의 삼등분을 다루며 'The angle θ can be constructed if and only if α = cos θ is constructible' 이라고 증명 없이 쓴다. 출처는 각을 작도한다는 것을 따로 정의하지 않는다. 이 항목은 평면을 ℂ 로 두고 '각 θ 를 작도할 수 있다' 를 exp(iθ) ∈ Con 으로 정의한 뒤, 출처의 이 문장을 (1)로 증명한다. 출처 p.270–271 의 'We can construct a 30° angle; hence, it is possible to trisect a 90° angle' 은 각 π/6 과 π/2 를 작도할 수 있다는 것을 쓰며, 이 항목의 (6)이 두 각을 포함한다. 출처는 각의 이등분, 합, 차를 명제로 진술하지 않는다(검색어 'bisect' 0건, 'sum of two angles' 0건, 'angle' 의 21장 출현을 모두 읽었다). 4장(p.50–51)은 평면의 0 이 아닌 점을 양의 x 축에서 반시계 방향으로 잰 각 θ 와 원점에서의 거리 r 로 나타낸다고 적는데, 이 항목의 직관에서 점 exp(iθ) 를 각 θ 로 보는 것과 같은 그림이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 세 문제의 목록 (p.76)과 Proposition 5.3.11 의 증명 (p.81), 5.3절 끝의 정다각형 문단 (p.82)"
    checked: original
    note: "출처 p.76 의 목록은 삼등분을 'given an angle θ, construct the angle θ/3' 으로 적는다. Proposition 5.3.11 의 증명(p.81)은 원점을 꼭짓점으로 하는 각의 삼등분선이 단위원과 만나는 점 (x, y) 에서 x = cos(π/9) 라 하고, 그 점을 작도할 수 있으면 x 의 차수가 2 의 거듭제곱이라는 것을 쓴다. 이 항목의 (1)의 '⇒' 방향, 곧 exp(iθ) ∈ Con 이면 ι(cos θ) ∈ Con 인 것이 이 단계이다. 이 항목의 (4)는 꼭짓점이 원점이 아니고 한 변이 1 을 지나지 않는 각을 같은 기준으로 다루기 위한 것이다. 5.3절 끝의 정다각형 문단(p.82)은 단위원에 내접하고 한 꼭짓점이 1 인 정p각형의 다른 꼭짓점을 e^{2πi/p} 에 두고 그 차수로 작도 가능성을 따지는데, 각 2π/p 를 점 exp(2πi/p) 로 보는 이 항목의 정의와 같은 그림이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 부정 주장 재검색, 삼등분 진술 (4)의 k 경계와 정 18각형의 차수, cos 20° 의 삼차식). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
작도할 수 있는 점과 $\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number|복소수]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 복소 지수함수 $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이고, 실수 $\theta$에 대하여 $\exp(i\theta)$는 $\exp(i\,\iota(\theta))$이다. 코사인 $\cos$와 사인 $\sin$은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 1 의 $n$제곱근 전체의 집합 $\mu_n$과 $\omega_n = \exp(2\pi i / n)$은 [[roots-of-unity|1의 거듭제곱근]]의 것이다.

**작도할 수 있는 각.** 실수 $\theta$에 대하여, $\exp(i\theta) \in \operatorname{Con}$일 때 **각 $\theta$를 작도할 수 있다**(the angle $\theta$ is constructible)고 한다.

다음이 성립한다. 아래에서 $\theta$, $\varphi$는 실수이다.

1. (코사인과 사인) 다음 세 조건은 서로 같다: 각 $\theta$를 작도할 수 있다, $\iota(\cos\theta) \in \operatorname{Con}$이다, $\iota(\sin\theta) \in \operatorname{Con}$이다.
2. (이등분) 각 $\theta$를 작도할 수 있으면 각 $\theta / 2$를 작도할 수 있다.
3. (합, 차, 정수배) 각 $0$을 작도할 수 있다. 각 $\theta$와 각 $\varphi$를 작도할 수 있으면 각 $\theta + \varphi$와 각 $\theta - \varphi$를 작도할 수 있다. 각 $\theta$를 작도할 수 있으면 모든 정수 $k$에서 각 $k\theta$를 작도할 수 있다.
4. (꼭짓점과 한 변을 옮기기) $a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 각 $\theta$를 작도할 수 있는 것은 정확히 $a + \exp(i\theta)(b - a) \in \operatorname{Con}$일 때이다.
5. (1 의 거듭제곱근) $n$을 자연수라 하자.
   - (i) $\omega_n = \exp(i\,\iota(2\pi / n))$이다. 따라서 $\omega_n \in \operatorname{Con}$인 것은 정확히 각 $2\pi / n$을 작도할 수 있을 때이고, 정확히 $\iota(\cos(2\pi / n)) \in \operatorname{Con}$일 때이다.
   - (ii) $\omega_n \in \operatorname{Con}$인 것은 정확히 $\mu_n \subseteq \operatorname{Con}$일 때이다.
   - (iii) $\omega_n \in \operatorname{Con}$인 것은 정확히 $\omega_{2n} \in \operatorname{Con}$일 때이다.
   - (iv) $m$이 자연수이고 $m \mid n$이며 $\omega_n \in \operatorname{Con}$이면 $\omega_m \in \operatorname{Con}$이다.
6. (몇 가지 각) 각 $\pi$, $\pi / 2$, $\pi / 3$, $\pi / 4$, $\pi / 6$을 작도할 수 있다.
:::

:::english
Constructible points and $\operatorname{Con}$ are as in "Constructible Points". Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are as in "Complex Numbers", the map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field", and the complex exponential $\exp$ is as in "The Complex Exponential Function"; for a real number $\theta$, $\exp(i\theta)$ means $\exp(i\,\iota(\theta))$. Cosine $\cos$ and sine $\sin$ are as in "Cosine and Sine", and $\pi$ is as in "Definition of π". The set $\mu_n$ of $n$th roots of unity and $\omega_n = \exp(2\pi i / n)$ are as in "Roots of Unity".

**Constructible angles.** For a real number $\theta$, we say that **the angle $\theta$ is constructible** if $\exp(i\theta) \in \operatorname{Con}$.

The following hold, where $\theta$ and $\varphi$ are real numbers.

1. (Cosine and sine) The following three conditions are equivalent: the angle $\theta$ is constructible; $\iota(\cos\theta) \in \operatorname{Con}$; $\iota(\sin\theta) \in \operatorname{Con}$.
2. (Bisection) If the angle $\theta$ is constructible, then so is the angle $\theta / 2$.
3. (Sums, differences, integer multiples) The angle $0$ is constructible. If the angles $\theta$ and $\varphi$ are constructible, then so are the angles $\theta + \varphi$ and $\theta - \varphi$. If the angle $\theta$ is constructible, then the angle $k\theta$ is constructible for every integer $k$.
4. (Moving the vertex and one side) Let $a, b \in \operatorname{Con}$ with $a \ne b$. The angle $\theta$ is constructible if and only if $a + \exp(i\theta)(b - a) \in \operatorname{Con}$.
5. (Roots of unity) Let $n$ be a natural number.
   - (i) $\omega_n = \exp(i\,\iota(2\pi / n))$. Hence $\omega_n \in \operatorname{Con}$ if and only if the angle $2\pi / n$ is constructible, if and only if $\iota(\cos(2\pi / n)) \in \operatorname{Con}$.
   - (ii) $\omega_n \in \operatorname{Con}$ if and only if $\mu_n \subseteq \operatorname{Con}$.
   - (iii) $\omega_n \in \operatorname{Con}$ if and only if $\omega_{2n} \in \operatorname{Con}$.
   - (iv) If $m$ is a natural number with $m \mid n$ and $\omega_n \in \operatorname{Con}$, then $\omega_m \in \operatorname{Con}$.
6. (Some angles) The angles $\pi$, $\pi / 2$, $\pi / 3$, $\pi / 4$, and $\pi / 6$ are constructible.
:::

## 직관

점 $\exp(i\theta) = \cos\theta + i\sin\theta$는 중심이 $0$이고 반지름이 $1$인 원 위에 있고, $0$에서 $1$로 가는 반직선을 $0$을 중심으로 $\theta$만큼 돌린 반직선 위에 있습니다. 그래서 "각 $\theta$를 작도한다"는 것을 "두 변이 $0$에서 $1$로, $0$에서 $\exp(i\theta)$로 가는 각을 그린다", 곧 점 $\exp(i\theta)$를 작도한다는 것으로 정합니다. 시계의 바늘이 12시 방향에서 얼마나 돌았는지를 바늘 끝의 위치로 적는 것과 같습니다. 이 강의는 각의 크기를 따로 재는 정의를 쓰지 않으므로, 이 정의가 각에 관한 작도 문제의 기준입니다.

(1)은 바늘 끝의 위치를 그 그림자로 바꿉니다. 바늘 끝을 실수축에 수직으로 내린 발이 $\cos\theta$이고, 반지름이 $1$이므로 그 발을 알면 높이 $|\sin\theta|$는 제곱근 하나로 나옵니다. 그래서 각을 작도할 수 있는지는 실수 $\cos\theta$ 하나를 작도할 수 있는지로 바뀌고, 그 실수의 차수를 따지면 됩니다.

(2)와 (3)은 각을 반으로 나누고, 두 각을 이어 붙이고, 한 각에서 다른 각을 빼는 작도가 늘 된다는 것입니다. 복소수로는 각의 합이 $\exp$의 곱이고 각의 이등분이 제곱근이므로, $\operatorname{Con}$이 곱, 몫, 제곱근에 닫혀 있다는 것에서 나옵니다. (4)는 꼭짓점이 $a$이고 한 변이 $b$를 지나는 각도 같은 기준으로 판정된다는 것입니다. 점 $a + \exp(i\theta)(b - a)$는 $b$를 $a$ 둘레로 $\theta$만큼 돌린 점입니다.

## 증명

:::idea
$\exp(i\theta)$의 실수부와 허수부가 $\cos\theta$와 $\sin\theta$이므로 (1)은 점과 좌표의 관계에서 나오고, 한 좌표에서 다른 좌표는 $(\cos\theta)^2 + (\sin\theta)^2 = 1$과 제곱근으로 얻는다. (2), (3)은 $\exp$의 덧셈 법칙과 $\operatorname{Con}$의 체 연산, 제곱근이다. (5)는 $\omega_n$과 $\mu_n$의 원소가 각 $2\pi k / n$의 점이라는 것이다.
:::

:::hint
(1)에서 실수 $p$, $q$가 $p^2 + q^2 = 1$이고 $\iota(p) \in \operatorname{Con}$이면 $\iota(q) \in \operatorname{Con}$임을 먼저 보여라. $\sqrt{1 - p^2} = |q|$이다.
:::

:::proof
"좌표의 (n)"은 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (n), "체의 (n)"은 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (n), "제곱근의 (n)"은 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (n), "덧셈 법칙의 (n)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (n)이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 실수 $x$, $y$에서 $i\,\iota(x) + i\,\iota(y) = i\,\iota(x + y)$이고, 정수 $k$에서 $\iota(k)\,(i\,\iota(x)) = i\,\iota(kx)$이다.

**보조 사실.** 실수 $p$, $q$가 $pp + qq = 1$이고 $\iota(p) \in \operatorname{Con}$이면 $\iota(q) \in \operatorname{Con}$이다.

$1 - pp = qq$이고, [[absolute-value|절댓값]]의 (5), (2)에 의해 $qq = |q|\,|q|$이며 $0 \le |q|$이다. 체의 (1), (2)에 의해 $\iota(1 - pp) = 1 - \iota(p)\iota(p) \in \operatorname{Con}$이다. $0 \le |q|\,|q| = 1 - pp$이므로 제곱근의 (1)에 의해 $\iota(\sqrt{1 - pp}) \in \operatorname{Con}$이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{1 - pp} = \sqrt{|q|\,|q|} = |q|$이다. 따라서 $\iota(|q|) \in \operatorname{Con}$이고, 좌표의 (3)에 의해 $\iota(q) \in \operatorname{Con}$이다.

**1.** $c = \cos\theta$, $s = \sin\theta$, $z = \exp(i\theta)$로 두자. [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $z = \iota(c) + \iota(s)\, i$이므로 복소수체의 (4)에 의해 $\operatorname{Re} z = c$, $\operatorname{Im} z = s$이다. 좌표의 (1)에 의해 $z \in \operatorname{Con}$인 것은 정확히 $\iota(c) \in \operatorname{Con}$이고 $\iota(s) \in \operatorname{Con}$일 때이다. 따라서 각 $\theta$를 작도할 수 있으면 $\iota(c)$와 $\iota(s)$가 모두 $\operatorname{Con}$에 있다. 코사인과 사인의 (4)와 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $cc + ss = 1$이다. $\iota(c) \in \operatorname{Con}$이면 보조 사실($p = c$, $q = s$)에 의해 $\iota(s) \in \operatorname{Con}$이므로 $z \in \operatorname{Con}$이다. $\iota(s) \in \operatorname{Con}$이면 보조 사실($p = s$, $q = c$)에 의해 $\iota(c) \in \operatorname{Con}$이므로 $z \in \operatorname{Con}$이다.

**2.** $w = \exp(i\,\iota(\theta / 2))$로 두자. 덧셈 법칙의 (3)을 $n = 2$에 쓰고 $\iota(2)\,(i\,\iota(\theta / 2)) = i\,\iota(\theta)$를 쓰면 $w^2 = \exp(i\theta)$이다. $\exp(i\theta) \in \operatorname{Con}$이므로 제곱근의 (2)에 의해 $w \in \operatorname{Con}$이다.

**3.** $i\,\iota(0) = 0$이고 [[complex-exponential-function|복소 지수함수]]의 (3)에 의해 $\exp(0) = 1$이며, [[constructible-point|작도할 수 있는 점]]의 (4)의 (i)에 의해 $1 \in \operatorname{Con}$이다. 따라서 각 $0$을 작도할 수 있다.

$u = \exp(i\theta)$, $v = \exp(i\varphi)$가 $\operatorname{Con}$의 원소라 하자. 덧셈 법칙의 (1)에 의해 $\exp(i\,\iota(\theta + \varphi)) = uv$이고, 덧셈 법칙의 (2)에 의해 $v \ne 0$이며 $\exp(i\,\iota(\theta - \varphi)) = u / v$이다. 체의 (1)에 의해 $uv$와 $u / v$는 $\operatorname{Con}$의 원소이다.

각 $\theta$를 작도할 수 있다고 하자. $0$ 이상인 정수 $k$에서 각 $k\theta$를 작도할 수 있다는 것을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 각 $0$이다. 각 $k\theta$를 작도할 수 있으면 앞 문단에 의해 각 $k\theta + \theta = (k + 1)\theta$를 작도할 수 있다. 음의 정수 $k$에서는 $-k \ge 1$이므로 각 $(-k)\theta$를 작도할 수 있고, 앞 문단에 의해 각 $0 - (-k)\theta = k\theta$를 작도할 수 있다.

**4.** $z = \exp(i\theta)$, $p = a + z(b - a)$로 두자. $z \in \operatorname{Con}$이면 체의 (1)에 의해 $p \in \operatorname{Con}$이다. 거꾸로 $p \in \operatorname{Con}$이면 $b - a \ne 0$이므로 $z = (p - a)(b - a)^{-1}$이고, 체의 (1)에 의해 $z \in \operatorname{Con}$이다.

**5.** (i) [[roots-of-unity|1의 거듭제곱근]]의 정의에 의해 $\omega_n = \exp(2\pi i / n) = \exp(i\,\iota(2\pi / n))$이다. 따라서 $\omega_n \in \operatorname{Con}$인 것은 각 $2\pi / n$을 작도할 수 있다는 것과 같은 말이고, (1)에 의해 $\iota(\cos(2\pi / n)) \in \operatorname{Con}$인 것과 같다.

(ii) 1의 거듭제곱근의 (1)에 의해 $\omega_n = \exp(2\pi i \cdot 1 / n) \in \mu_n$이므로, $\mu_n \subseteq \operatorname{Con}$이면 $\omega_n \in \operatorname{Con}$이다. 거꾸로 $\omega_n \in \operatorname{Con}$이라 하자. 같은 항목의 (1)에 의해 $\mu_n$의 원소는 $0 \le k \le n - 1$인 정수 $k$에 대하여 $\exp(2\pi i k / n) = \exp(i\,\iota(k \cdot (2\pi / n)))$ 꼴이다. (i)에 의해 각 $2\pi / n$을 작도할 수 있으므로 (3)에 의해 각 $k \cdot (2\pi / n)$을 작도할 수 있고, 따라서 이 원소는 $\operatorname{Con}$에 있다.

(iii) (i)에 의해 $\omega_{2n} = \exp(i\,\iota(2\pi / (2n)))$이고 $2\pi / (2n) = (2\pi / n) / 2$이다. $\omega_n \in \operatorname{Con}$이면 각 $2\pi / n$을 작도할 수 있으므로 (2)에 의해 각 $(2\pi / n)/2$를 작도할 수 있고, 따라서 $\omega_{2n} \in \operatorname{Con}$이다. 거꾸로 $\omega_{2n} \in \operatorname{Con}$이면 각 $2\pi / (2n)$을 작도할 수 있으므로 (3)에 의해 각 $2 \cdot (2\pi / (2n)) = 2\pi / n$을 작도할 수 있고, (i)에 의해 $\omega_n \in \operatorname{Con}$이다.

(iv) $m \mid n$이므로 $n = mq$인 정수 $q$가 있고, $2\pi / m = q \cdot (2\pi / n)$이다. $\omega_n \in \operatorname{Con}$이면 (i)에 의해 각 $2\pi / n$을 작도할 수 있으므로 (3)에 의해 각 $2\pi / m$을 작도할 수 있고, (i)에 의해 $\omega_m \in \operatorname{Con}$이다.

**6.** (1)에 의해 다섯 각마다 그 코사인을 $\iota$로 옮긴 점이 $\operatorname{Con}$에 있음을 보이면 된다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos\pi = -1$, $\cos(\pi / 2) = 0$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\cos(\pi / 3) = 1/2$이다. $-1$, $0$, $1/2$은 유리수이므로 체의 (2)에 의해 이 세 수를 $\iota$로 옮긴 점은 $\operatorname{Con}$에 있다. 같은 항목의 (1)에 의해 $\cos(\pi / 4) = \sqrt{2}/2$이다. 체의 (2)에 의해 $\iota(2) \in \operatorname{Con}$이므로 제곱근의 (1)에 의해 $\iota(\sqrt{2}) \in \operatorname{Con}$이고, 체의 (1), (2)에 의해 $\iota(\sqrt{2}/2) = \iota(\sqrt{2})\,\iota(1/2) \in \operatorname{Con}$이다. 끝으로 각 $\pi / 3$을 작도할 수 있으므로 (2)에 의해 각 $(\pi / 3)/2 = \pi / 6$을 작도할 수 있다.
:::

## 예시와 반례

:::example[각 $\pi / 8$과 각 $5\pi / 12$]
(6)에 의해 각 $\pi / 4$를 작도할 수 있으므로 (2)에 의해 각 $\pi / 8$을 작도할 수 있습니다. 또 $5\pi / 12 = \pi / 4 + \pi / 6$이므로 (6)과 (3)에 의해 각 $5\pi / 12$를 작도할 수 있습니다. 이것을 (1)로 다시 확인할 수 있습니다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)에 의해
$$
\begin{aligned}
\cos(5\pi / 12) &= \tfrac{\sqrt{2}}{2} \cdot \tfrac{\sqrt{3}}{2} - \tfrac{\sqrt{2}}{2} \cdot \tfrac{1}{2} \\
&= \tfrac{\sqrt{6} - \sqrt{2}}{4}
\end{aligned}
$$
입니다([[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2}\sqrt{3} = \sqrt{6}$). $\iota(6)$과 $\iota(2)$에 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)을 쓰고 체 연산을 하면 $\iota\bigl(\tfrac{\sqrt{6} - \sqrt{2}}{4}\bigr) \in \operatorname{Con}$입니다. 수치로는 $\tfrac{\sqrt{6} - \sqrt{2}}{4} \approx \tfrac{2.4495 - 1.4142}{4} \approx 0.2588$입니다.
:::

:::remark[반지름이 다른 원과 각 $-\theta$]
각을 원 위의 점 대신 원점에서 나가는 반직선 위의 아무 점으로 정하면 기준이 달라 보일 수 있습니다. 예컨대 점 $2\exp(i\theta)$는 반지름이 $2$인 원 위에서 같은 반직선 위에 있습니다. 그러나 $\iota(2) \in \operatorname{Con}$이고 $\iota(2) \ne 0$이므로, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1), (2)에 의해 $2\exp(i\theta) \in \operatorname{Con}$인 것은 정확히 $\exp(i\theta) \in \operatorname{Con}$일 때입니다. 반대로 점 $\iota(\cos\theta)$만 보면 $\theta$와 $-\theta$가 같은 점을 주는데, 이것은 (1)과 어긋나지 않습니다. [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos(-\theta) = \cos\theta$이고, (3)에 의해 각 $\theta$와 각 $-\theta = 0 - \theta$는 함께 작도할 수 있거나 함께 작도할 수 없습니다.
:::

## 확인 질문

:::check[각 $\theta$를 작도할 수 있으면 각 $\pi - \theta$도 작도할 수 있는가?]
그렇습니다. (6)에 의해 각 $\pi$를 작도할 수 있으므로 (3)에 의해 각 $\pi - \theta$를 작도할 수 있습니다. 점으로는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (5)와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)의 $\exp(i\pi) = -1$에 의해 $\exp(i(\pi - \theta)) = -\exp(-i\theta) = -\overline{\exp(i\theta)}$입니다.
:::

:::check[(4)에서 $a = 1$, $b = 0$, $\theta = \pi / 2$로 두면 어떤 점이 나오는가?]
$\exp(i\pi / 2) = i$이므로 $a + \exp(i\theta)(b - a) = 1 + i(0 - 1) = 1 - i$입니다. $0$을 $1$ 둘레로 $\pi / 2$만큼 돌린 점입니다. (6)에 의해 각 $\pi / 2$를 작도할 수 있으므로 (4)에 의해 $1 - i \in \operatorname{Con}$입니다.
:::
