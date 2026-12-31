---
title: 뉴턴–퓌죄 정리
title_en: Newton–Puiseux Theorem
aliases: [퓌죄 정리, 퓌죄 급수체는 대수적으로 닫혀 있다, Puiseux's theorem, Newton-Puiseux theorem]
kind: theorem
field: field-theory
msc: ["12J25", "12F05"]
level: undergrad
summary: 퓌죄 급수를 계수로 갖는 상수가 아닌 모든 다항식은 퓌죄 급수 안에 근을 갖는다. 변수를 늘여 상수항만 남긴 다항식에 서로 다른 두 근이 있게 만들고, 그 분해를 들어 올려 차수에 대한 귀납법으로 증명한다.
requires: [puiseux-series-field, valuation-on-a-field, lifting-coprime-factorizations, algebraically-closed-field, splitting-field, evaluation-homomorphism, degree-of-a-polynomial, polynomial-ring, binomial-theorem, coprime-polynomials-and-bezout, roots-of-unity, strong-induction, characteristic-of-a-ring, formal-power-series]
proof: full
sources:
  - ref: markwig-generalised-puiseux-series
    loc: "Theorem 6과 그 증명 (pp.5–12), Remark 9 (b) (p.12)"
    checked: original
    note: "출처는 실수 지수를 허락한 더 큰 체가 대수적으로 닫혀 있음을, 바이어슈트라스 준비 정리로 다항식을 줄인 뒤 근의 항을 하나씩 구해 가는 방법으로 증명한다. 이 항목은 지수가 유리수이고 분모가 묶인 체에서, $Y^{n-1}$의 계수를 없앤 다항식의 변수를 늘이고 서로소인 분해를 들어 올리는 다른 증명을 쓴다. 반례 '표수가 양수이면 증명의 첫 걸음이 막히는 예'는 계수체의 표수가 양수이면 정리가 성립하지 않는다는 Remark 9 (b)와 같은 발상이다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, Example 2.1 (2) (p.4)"
    checked: original
    note: "출처는 퓌죄 급수체가 로랑 급수체의 대수적 폐포라고 증명 없이 적는다. 이 항목은 대수적으로 닫혀 있다는 것만 증명한다."
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "1.2절, Examples 1.2.2 (b) (p.2–3)"
    checked: original
    note: "출처는 계수체가 대수적으로 닫혀 있고 표수가 0 이면 퓌죄 급수체가 대수적으로 닫혀 있다고 다른 문헌을 가리켜 적는다. 표수가 p 이면 x^p − x = t^{−1} 이 근을 갖지 않는다고 적는데, 반례 '표수가 양수이면 증명의 첫 걸음이 막히는 예'와 같은 주제이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
퓌죄 급수체 $\mathbb{C}\{\{t\}\}$, 부분체 $\mathbb{C}((t^{1/N}))$과 값매김 $\operatorname{val}$은 [[puiseux-series-field|퓌죄 급수체]]의 것이다. 다항식의 부정원은 $Y$로 쓴다. 다음이 성립한다.

1. (대수적으로 닫혀 있다) $\mathbb{C}\{\{t\}\}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이다. 따라서 차수가 $n \ge 1$인 모든 모닉 다항식 $f \in \mathbb{C}\{\{t\}\}[Y]$는
   $$
   f = (Y - z_1) \cdots (Y - z_n)
   $$
   꼴이고 $z_1, \dots, z_n \in \mathbb{C}\{\{t\}\}$이다.
2. (거듭제곱근) $f \in \mathbb{C}\{\{t\}\}$, $f \ne 0$이고 $m$이 자연수이면 $g^m = f$인 $g \in \mathbb{C}\{\{t\}\}$는 정확히 $m$개 있고, 그 값매김은 모두 $\frac{1}{m}\operatorname{val}(f)$이다.
3. (계수의 값매김이 $0$ 이상일 때) $n \ge 1$이고 $f = Y^n + a_{n-1}Y^{n-1} + \cdots + a_0$의 계수가 각각 $0$이거나 값매김이 $0$ 이상이면, $f$의 근도 각각 $0$이거나 값매김이 $0$ 이상이다.
4. (분모를 고정하면) 어떤 자연수 $N$에서도 $\mathbb{C}((t^{1/N}))$은 대수적으로 닫혀 있지 않다. $Y^2 - t^{1/N}$이 그 안에 근을 갖지 않는다.
:::

:::english
The field of Puiseux series $\mathbb{C}\{\{t\}\}$, its subfields $\mathbb{C}((t^{1/N}))$ and its valuation $\operatorname{val}$ are as defined before. The indeterminate of polynomials is $Y$. The following hold.

1. (Algebraically closed) $\mathbb{C}\{\{t\}\}$ is an algebraically closed field. Hence every monic polynomial $f \in \mathbb{C}\{\{t\}\}[Y]$ of degree $n \ge 1$ has the form $f = (Y - z_1) \cdots (Y - z_n)$ with $z_1, \dots, z_n \in \mathbb{C}\{\{t\}\}$.
2. (Roots of elements) If $f \in \mathbb{C}\{\{t\}\}$, $f \ne 0$, and $m$ is a natural number, there are exactly $m$ elements $g \in \mathbb{C}\{\{t\}\}$ with $g^m = f$, and each of them has valuation $\frac{1}{m}\operatorname{val}(f)$.
3. (Coefficients of nonnegative valuation) Let $n \ge 1$. If each coefficient of $f = Y^n + a_{n-1}Y^{n-1} + \cdots + a_0$ is $0$ or has valuation at least $0$, then each root of $f$ is $0$ or has valuation at least $0$.
4. (Fixed denominators) For no natural number $N$ is $\mathbb{C}((t^{1/N}))$ algebraically closed: $Y^2 - t^{1/N}$ has no root in it.
:::

## 직관

방정식 $y^2 = t$는 $t$의 정수 거듭제곱만 쓰는 급수로는 풀리지 않지만 $t^{1/2}$을 허락하면 풀립니다. 새 방정식을 만들면 또 새 지수가 필요할 것 같습니다. 정리는 분모를 묶은 분수 지수만 허락하면 더 이상 새것이 필요 없다고 말합니다. $\mathbb{R}$에 $i$ 하나를 더해 $\mathbb{C}$를 만들면 모든 다항식이 풀리는 것과 비슷합니다.

증명은 현미경의 배율을 맞추는 일입니다. $t$가 작을 때 $f$의 근들은 모두 한 점 가까이에 모여 있을 수 있습니다. 먼저 평균이 $0$이 되도록 근들을 옮깁니다. 그런 다음 가장 큰 근의 크기가 보통 크기로 보이게 $Y$를 $t^rY$로 늘입니다. 이제 상수항만 남기고 보면 근이 모두 $0$인 것은 아니고, 평균이 $0$이므로 서로 다른 점이 적어도 두 곳에 보입니다. 다른 곳에 보이는 근들은 따로 떼어 낼 수 있고, 떼어 낸 쪽의 차수는 처음보다 작습니다.

배율 $r$을 정할 때 분수 $\operatorname{val}(a_{n-i})/i$가 나타납니다. 지수의 분모가 늘어나는 곳이 여기입니다.

## 증명

:::idea
차수에 대한 귀납법을 쓴다. $Y^{n-1}$의 계수를 없애고 변수를 $t^r$배로 늘여, 계수의 $0$에서의 값만 남긴 $\mathbb{C}[Y]$의 다항식이 $Y^n$도 아니고 $(Y - c)^n$도 아니게 만든다. 그러면 그 다항식은 서로소인 두 인수로 나뉘고, 이 분해를 들어 올리면 차수가 작은 인수를 얻는다.
:::

:::hint
$Y^{n-1}$의 계수가 $0$이고 $Y^n$이 아닌 $\mathbb{C}[Y]$의 모닉 다항식은 서로 다른 두 근을 갖는다. 근이 $c$ 하나뿐이면 $Y^{n-1}$의 계수는 $-nc$이다.
:::

:::hint
$r$은 $a_{n-i} \ne 0$인 $i$에 걸친 $\operatorname{val}(a_{n-i})/i$의 최소로 잡는다.
:::

:::proof
$\mathcal{K} = \mathbb{C}\{\{t\}\}$로 줄여 쓴다.

**(1)** 대수적으로 닫힌 체의 (1)의 (라)에 의해, 차수가 $n \ge 1$인 모든 모닉 $f \in \mathcal{K}[Y]$가 $\mathcal{K}$에 근을 갖는 것을 보이면 된다. $n$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $n = 1$이면 $f = Y - z$이고 $z$가 근이다. $n \ge 2$이고 차수가 $1$ 이상 $n$ 미만인 모닉 다항식은 모두 근을 갖는다고 하자.

(가) *평균을 $0$으로.* $f$의 $Y^{n-1}$의 계수를 $b$라 하자. $\mathcal{K}$의 [[characteristic-of-a-ring|표수]]가 $0$이므로 $n$으로 나눌 수 있다. $f_1 = f(Y - \frac{b}{n})$은 차수가 $n$인 모닉이고, [[binomial-theorem|이항정리]]에 의해 $(Y - \frac{b}{n})^n$의 $Y^{n-1}$의 계수는 $-b$이므로 $f_1$의 $Y^{n-1}$의 계수는 $-b + b = 0$이다. $z$가 $f_1$의 근이면 $z - \frac{b}{n}$은 $f$의 근이다([[evaluation-homomorphism|대입 준동형]]의 (9)). 따라서 처음부터
$$
f = Y^n + \sum_{i=2}^{n} a_{n-i}Y^{n-i}
$$
라 해도 된다. 모든 $a_{n-i}$가 $0$이면 $0$이 근이다. $a_{n-i} \ne 0$인 $i$가 있다고 하자.

(나) *늘이기.* $2 \le i \le n$이고 $a_{n-i} \ne 0$인 $i$에 걸친 $\frac{1}{i}\operatorname{val}(a_{n-i})$의 최소를 $r$이라 하자. $r \in \mathbb{Q}$이다. $b_i = t^{-ir}a_{n-i}$,
$$
g = Y^n + \sum_{i=2}^{n} b_iY^{n-i}
$$
라 하면 모든 $z \in \mathcal{K}$에서 $f(t^rz) = t^{nr}g(z)$이다. $a_{n-i}(t^rz)^{n-i} = t^{nr}t^{-ir}a_{n-i}z^{n-i}$이기 때문이다. 따라서 $g$의 근을 찾으면 된다. $b_i \ne 0$이면 $\operatorname{val}(b_i) = \operatorname{val}(a_{n-i}) - ir \ge 0$이고, 최소를 주는 $i$에서는 $\operatorname{val}(b_i) = 0$이다.

(다) *상수항만 보기.* [[puiseux-series-field|퓌죄 급수체]]의 (5)에 의해 $b_2, \dots, b_n$은 어떤 $\mathbb{C}((t^{1/N}))$에 함께 속하고, 값매김이 $0$ 이상이므로 같은 항목의 (2)에 의해 $b_i = u_i(t^{1/N})$인 $u_i \in \mathbb{C}[[X]]$가 있다. $G = Y^n + \sum_{i=2}^{n} u_iY^{n-i} \in \mathbb{C}[[X]][Y]$라 하고, 계수의 상수항만 남긴 다항식을 $\bar G \in \mathbb{C}[Y]$라 하자. $u_i$의 상수항은 $b_i(0)$이고, $\operatorname{val}(b_i) = 0$인 $i$에서 $0$이 아니다. 따라서 $\bar G$는 $Y^n$이 아닌 모닉이고 $Y^{n-1}$의 계수는 $0$이다.

(라) *두 인수.* $\mathbb{C}$는 대수적으로 닫힌 체이므로(대수적으로 닫힌 체의 (3)) $\bar G = (Y - c_1) \cdots (Y - c_n)$인 $c_1, \dots, c_n \in \mathbb{C}$가 있다. 모두 $c$와 같다면 $\bar G = (Y - c)^n$의 $Y^{n-1}$의 계수 $-nc$가 $0$이므로 $c = 0$이고 $\bar G = Y^n$이 되어 모순이다. 따라서 $c_1$과 다른 $c_j$가 있다. $c_j = c_1$인 $j$의 개수를 $k$라 하면 $1 \le k < n$이다. $g_0 = (Y - c_1)^k$이라 하고 나머지 $Y - c_j$의 곱을 $h_0$이라 하자. $h_0(c_1) \ne 0$이므로 [[coprime-polynomials-and-bezout|다항식의 서로소와 베주 항등식]]의 (2)의 (iv)와 (3)에 의해 $g_0$과 $h_0$은 서로소이다.

(마) *들어 올리기.* [[lifting-coprime-factorizations|서로소인 분해 들어 올리기]]의 (1)에 의해 $G = PQ$이고 $\deg P = k$인 모닉 $P, Q \in \mathbb{C}[[X]][Y]$가 있다. $u$에 $u(t^{1/N})$을 대응시키는 환 준동형으로 계수를 옮긴 다항식을 $P^{*}$, $Q^{*}$라 하면 $g = P^{*}Q^{*}$이고 $P^{*} \in \mathcal{K}[Y]$는 차수가 $k$인 모닉이다(대입 준동형의 (3)). $1 \le k < n$이므로 귀납 가정에 의해 $P^{*}(z) = 0$인 $z \in \mathcal{K}$가 있고 $g(z) = 0$이다. 따라서 $f(t^rz) = 0$이다. 이것으로 귀납이 끝난다.

일차식의 곱으로 쓰이는 것은 대수적으로 닫힌 체의 (1)의 (나)이고, 최고차계수가 $1$이므로 앞에 붙는 상수는 $1$이다.

**(2)** (1)에 의해 $Y^m - f$는 근 $g$를 갖는다. $f \ne 0$이므로 $g \ne 0$이고 $m\operatorname{val}(g) = \operatorname{val}(f)$이다. $\zeta \in \mathbb{C}$가 $1$의 $m$제곱근이면 $(\zeta g)^m = f$이다. $1$의 $m$제곱근은 $m$개이고([[roots-of-unity|1의 거듭제곱근]]의 (1)) $g \ne 0$이므로 $\zeta g$는 서로 다르다. (1)에 의해 $Y^m - f$는 $m$개의 일차식의 곱이므로 근은 많아야 $m$개이고([[splitting-field|분해체]]의 (1)의 (ii)), 따라서 이것이 전부이다. 어느 $g$에도 값매김에 대한 계산이 그대로 쓰인다.

**(3)** $z \ne 0$이 근이고 $v = \operatorname{val}(z) < 0$이라 하자. $\operatorname{val}(z^n) = nv$이다. $0 \le i \le n - 1$이고 $a_i \ne 0$이면 $\operatorname{val}(a_iz^i) \ge iv > nv$이다. 따라서 합 $z^n + a_{n-1}z^{n-1} + \cdots + a_0$에서 가장 작은 값매김을 갖는 항은 $z^n$ 하나이고, [[valuation-on-a-field|체의 값매김]]의 (3)의 (ii)에 의해 합은 $0$이 아니다. 모순이다.

**(4)** $z^2 = t^{1/N}$이면 $\operatorname{val}(z) = \frac{1}{2N}$이고, 이 수는 $\frac{1}{N}$의 정수배가 아니다. 퓌죄 급수체의 (5)에 의해 $z \notin \mathbb{C}((t^{1/N}))$이다.
:::

## 예시와 반례

:::example[증명의 배율을 이차식에 써 보기]
$f = Y^2 - 2Y + 1 - t^3$이라 합시다. $b = -2$이므로 $Y$를 $Y + 1$로 옮기면 $f_1 = Y^2 - t^3$입니다. $i = 2$뿐이고 $r = \frac{3}{2}$이며, 늘인 다항식은 $g = Y^2 - 1$입니다. 두 근 $1$, $-1$이 따로 보입니다. 거꾸로 돌아가면 $f$의 근은 $1 + t^{3/2}$과 $1 - t^{3/2}$입니다.
:::

:::example[삼차식의 한 근]
$f = Y^3 - tY + t^2$에서 $Y^2$의 계수는 $0$이고 $\operatorname{val}(a_1)/2 = \frac{1}{2}$, $\operatorname{val}(a_0)/3 = \frac{2}{3}$이므로 $r = \frac{1}{2}$입니다. $g = Y^3 - Y + t^{1/2}$이고, $0$에서의 값만 남기면 $Y(Y - 1)(Y + 1)$입니다. 세 근이 모두 단순근이므로 각각 들어 올려집니다. $g$의 근 가운데 상수항이 $0$인 것은 $t^{1/2} + t^{3/2} + \cdots$이고, $f$의 근은 $t^{1/2}$을 곱한 $t + t^2 + \cdots$입니다.
:::

:::counterexample[표수가 양수이면 증명의 첫 걸음이 막히는 예]
표수가 $2$인 체에서는 $Y^2 + Y + a$의 $Y$의 계수를 $Y$를 옮겨서 없앨 수 없습니다. $(Y + c)^2 + (Y + c) + a = Y^2 + Y + (c^2 + c + a)$이기 때문입니다. (가)에서 $n$으로 나누는 데에 표수가 $0$이라는 것이 쓰입니다.
:::

## 확인 질문

:::check[Y³ − t² 의 세 근은 무엇일까요?]
$t^{2/3}$, $\omega t^{2/3}$, $\omega^2t^{2/3}$입니다. 여기서 $\omega$는 $1$이 아닌 $1$의 세제곱근입니다. 모두 $\mathbb{C}((t^{1/3}))$에 있고 값매김은 $\frac{2}{3}$입니다.
:::

:::check[퓌죄 급수체의 원소로 된 열 개의 다항식을 한꺼번에 풀 때, 분모를 하나로 묶을 수 있을까요?]
있습니다. 근은 모두 합해 유한개이므로, 그 근을 모두 원소로 갖는 $\mathbb{C}((t^{1/N}))$이 있습니다. 다항식이 무한히 많으면 (4)가 보여 주듯이 하나의 $N$으로 충분하지 않을 수 있습니다.
:::
