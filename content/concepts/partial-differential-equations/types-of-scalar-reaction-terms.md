---
title: "반응항의 세 종류: 단안정, 점화, 쌍안정"
title_en: "Three Types of Reaction Terms: Monostable, Ignition, Bistable"
aliases: [단안정형, 점화형, 쌍안정형, KPP형, 단안정 반응항, 쌍안정 반응항, 점화 반응항, KPP 조건, 문턱이 있는 반응항, monostable nonlinearity, ignition nonlinearity, bistable nonlinearity, KPP condition, Allee effect, Allen–Cahn nonlinearity]
kind: definition
field: partial-differential-equations
msc: ["35K57", "92D25"]
level: grad
summary: "0 과 1 에서 0 인 반응항을 그 사이의 부호로 나눈다. 사이에서 늘 양수이면 단안정형, 문턱까지 0 이다가 그 뒤에 양수이면 점화형, 문턱 아래에서 음수이고 위에서 양수이면 쌍안정형이다. 단안정형 가운데 0 에서의 접선 아래에 있는 것을 KPP형이라 한다. 쌍안정형에서는 0 에서 1 까지의 적분의 부호가 두 상태의 세기를 견준다."
requires: [reaction-diffusion-equation, interval, derivative, derivative-rules, continuously-differentiable, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, riemann-integral, intermediate-value-theorem, monotonicity-of-the-integral, power-of-a-real-number, logistic-growth-equation, growth-with-a-threshold, equilibrium-and-stability, asymptotic-stability-by-linearization, autonomous-scalar-equation]
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.2) (p.1)과 그에 이어지는 (A) Monostable, (B) Bistable, (C) Ignition (p.2)"
    checked: original
    note: "세 이름과 부호의 조건, 보기 u(1 − u)(1 + au), u(1 − u)(u − ρ)는 출처의 것이다. 이 항목은 출처보다 넓게 정한다. 출처는 세 종류 모두에서 0 에서 1 까지의 적분이 양수라고 가정하고, 단안정형에서 f′(0) > 0 과 f′(1) < 0 도 가정한다. 이 항목은 쌍안정형의 적분의 부호를 정하지 않고, 단안정형의 미분계수도 가정하지 않는다. 출처는 한 개체당 성장률 f(u)/u 가 줄어드는 것으로 KPP 를 설명하고, 이 항목은 거기에서 나오는 더 약한 조건 f(s) ≤ f′(0)s 로 정한다. 문턱의 글자는 출처에서 ρ 이고 여기서는 a 이다. (1)–(4)의 계산과 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "3절 식 (3.1), (3.2) (p.9), 4절 식 (4.1)–(4.4) (p.24), 5절 식 (5.1) (p.27)"
    checked: original
    note: "출처도 쌍안정형, 단안정형, 점화형을 부호로 정한다. 쌍안정형에서 적분의 부호 (3.2)를 부호의 조건 (3.1)과 따로 두는 것이 이 항목과 같고, 끝점의 미분계수는 세 정의에 넣지 않는다. (1)의 (ii)의 함수는 식 (4.4)의 지수가 자연수인 경우이고, (3)의 (ii)의 θ 는 출처가 θ* 로 적는 V 의 근이다."
  - ref: berestycki-nadin-spreading-speeds
    loc: "2.1절 Hypotheses, 식 (7), (8) (p.4)"
    checked: original
    note: "출처는 계수가 자리에 따라 변하는 방정식에서 f(x, s) 가 s 에 f 의 0 에서의 미분계수를 곱한 것 이하라는 식 (8)로 KPP 를 정한다. 반응항이 자리에 따르지 않으면 이 항목의 KPP형의 부등식과 같다."
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "1절 식 (1.1), (1.2) (p.1)"
    checked: original
    note: "출처의 이중 우물 퍼텐셜 (1.2)에서 나오는 앨런–칸 방정식은 예시 '앨런–칸 방정식의 반응항은 문턱이 2분의 1인 쌍안정형이다'의 방정식과 반응항이 같다. 출처는 두 상태를 −1 과 1 로 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 $[0, 1]$을 품는 어떤 열린[[interval|구간]]에서 정의된 [[continuously-differentiable|연속미분가능]]한 실함수이고
$$
f(0) = f(1) = 0
$$
이라 하자. $f$는 [[reaction-diffusion-equation|반응확산 방정식]]의 반응항으로 쓸 함수이고, 아래의 이름은 $[0, 1]$에서의 값과 끝점의 미분계수만으로 정한다.

- $0 < s < 1$인 모든 $s$에서 $f(s) > 0$이면 $f$를 **단안정형**(monostable)이라 한다.
- $0 < a < 1$인 $a$가 있어 $0 \le s \le a$에서 $f(s) = 0$이고 $a < s < 1$에서 $f(s) > 0$이며 $f'(1) < 0$이면 $f$를 **점화형**(ignition)이라 한다.
- $0 < a < 1$인 $a$가 있어 $0 < s < a$에서 $f(s) < 0$이고 $a < s < 1$에서 $f(s) > 0$이며 $f'(0) < 0$, $f'(1) < 0$이면 $f$를 **쌍안정형**(bistable)이라 한다.
- $f$가 단안정형이고 $f'(0) > 0$이며 $0 \le s \le 1$인 모든 $s$에서 $f(s) \le f'(0)s$이면 $f$를 **KPP형**(KPP type)이라 한다.

점화형과 쌍안정형의 $a$는 $f$로 정해지고, $f$의 **문턱**(threshold)이라 한다. 단안정형, 점화형, 쌍안정형은 서로 겹치지 않는다. $0 \le s \le 1$에서
$$
F(s) = \int_0^s f
$$
로 쓴다.

1. (**단안정형의 보기**)
   - (i) $\nu > -1$이고 $f(s) = s(1 - s)(1 + \nu s)$이면 $f$는 단안정형이고 $f'(0) = 1$, $f'(1) = -(1 + \nu) < 0$이다. $f$가 KPP형인 것은 정확히 $\nu \le 1$일 때이다. 특히 $s(1 - s)$는 KPP형이다.
   - (ii) $m \ge 2$가 자연수이고 $f(s) = s^m(1 - s)$이면 $f$는 단안정형이고 $f'(0) = 0$, $f'(1) = -1$이다. 따라서 KPP형이 아니다.
   - (iii) $f$가 단안정형이고 $f'(0) > 0$이며 $s$에서의 값이 $f(s)/s$인 함수가 $(0, 1)$에서 단조감소이면 $f$는 KPP형이다.
2. (**쌍안정형의 보기**) $0 < a < 1$이고 $f(s) = s(1 - s)(s - a)$이면 $f$는 문턱이 $a$인 쌍안정형이고 $f'(0) = -a$, $f'(1) = -(1 - a)$이며
   $$
   F(1) = \frac{1 - 2a}{12}
   $$
   이다. 따라서 $F(1)$은 $a < \frac{1}{2}$이면 양수, $a = \frac{1}{2}$이면 $0$, $a > \frac{1}{2}$이면 음수이다.
3. (**적분의 부호**)
   - (i) $f$가 단안정형이면 $0 < s \le 1$에서, 점화형이면 $a < s \le 1$에서 $F(s) > 0$이다. 점화형이면 $0 \le s \le a$에서 $F(s) = 0$이다.
   - (ii) $f$가 쌍안정형이면 $F$는 $[0, a]$에서 순감소하고 $[a, 1]$에서 순증가한다. $F(1) > 0$이면 $F(\theta) = 0$인 $\theta \in (0, 1)$이 정확히 하나 있고 $a < \theta$이며, $0 < s < \theta$에서 $F(s) < 0$, $\theta < s \le 1$에서 $F(s) > 0$이다. $F(1) = 0$이면 $0 < s < 1$에서 $F(s) < 0$이다. $F(1) < 0$이면 $0 < s \le 1$에서 $F(s) < 0$이다.
4. (**두 상태를 맞바꾸기**) $\tilde f(s) = -f(1 - s)$로 두면 $\tilde f$도 $[0, 1]$을 품는 어떤 열린구간에서 연속미분가능하고 $\tilde f(0) = \tilde f(1) = 0$이다.
   - (i) $f$가 문턱이 $a$인 쌍안정형이면 $\tilde f$는 문턱이 $1 - a$인 쌍안정형이고 $\int_0^1 \tilde f = -F(1)$이다.
   - (ii) $\kappa > 0$이라 하자. $f$의 정의역에 값이 드는 $u$가 $\partial_tu = \kappa\operatorname{lap} u + f(u)$의 해인 것은 정확히 $w = 1 - u$가 $\partial_tw = \kappa\operatorname{lap} w + \tilde f(w)$의 해일 때이다.
:::

:::english
Let $f$ be a continuously differentiable real function on some open interval containing $[0, 1]$, with $f(0) = f(1) = 0$. It serves as a reaction term of a reaction–diffusion equation, and the names below depend only on its values on $[0, 1]$ and its derivatives at the endpoints.

- If $f(s) > 0$ for all $s$ with $0 < s < 1$, then $f$ is **monostable**.
- If there is $a$ with $0 < a < 1$ such that $f(s) = 0$ for $0 \le s \le a$ and $f(s) > 0$ for $a < s < 1$, and if $f'(1) < 0$, then $f$ is of **ignition** type.
- If there is $a$ with $0 < a < 1$ such that $f(s) < 0$ for $0 < s < a$ and $f(s) > 0$ for $a < s < 1$, and if $f'(0) < 0$ and $f'(1) < 0$, then $f$ is **bistable**.
- If $f$ is monostable, $f'(0) > 0$ and $f(s) \le f'(0)s$ for all $s$ with $0 \le s \le 1$, then $f$ is of **KPP type**.

The number $a$ in the ignition and bistable cases is determined by $f$ and is called the **threshold** of $f$. The monostable, ignition and bistable types do not overlap. For $0 \le s \le 1$ write $F(s) = \int_0^s f$.

1. (Examples of monostable terms)
   - (i) Let $\nu > -1$ and $f(s) = s(1 - s)(1 + \nu s)$. Then $f$ is monostable, $f'(0) = 1$ and $f'(1) = -(1 + \nu) < 0$. It is of KPP type exactly when $\nu \le 1$. In particular $s(1 - s)$ is of KPP type.
   - (ii) Let $m \ge 2$ be a natural number and $f(s) = s^m(1 - s)$. Then $f$ is monostable, $f'(0) = 0$ and $f'(1) = -1$. Hence it is not of KPP type.
   - (iii) If $f$ is monostable, $f'(0) > 0$ and the function with value $f(s)/s$ at $s$ is decreasing on $(0, 1)$, then $f$ is of KPP type.
2. (Examples of bistable terms) Let $0 < a < 1$ and $f(s) = s(1 - s)(s - a)$. Then $f$ is bistable with threshold $a$, $f'(0) = -a$, $f'(1) = -(1 - a)$ and $F(1) = (1 - 2a)/12$. Hence $F(1)$ is positive for $a < \frac{1}{2}$, zero for $a = \frac{1}{2}$ and negative for $a > \frac{1}{2}$.
3. (The sign of the integral)
   - (i) $F(s) > 0$ for $0 < s \le 1$ if $f$ is monostable, and for $a < s \le 1$ if $f$ is of ignition type. In the ignition case $F(s) = 0$ for $0 \le s \le a$.
   - (ii) If $f$ is bistable, then $F$ is strictly decreasing on $[0, a]$ and strictly increasing on $[a, 1]$. If $F(1) > 0$, there is exactly one $\theta \in (0, 1)$ with $F(\theta) = 0$, it satisfies $a < \theta$, and $F(s) < 0$ for $0 < s < \theta$ while $F(s) > 0$ for $\theta < s \le 1$. If $F(1) = 0$, then $F(s) < 0$ for $0 < s < 1$. If $F(1) < 0$, then $F(s) < 0$ for $0 < s \le 1$.
4. (Exchanging the two states) Put $\tilde f(s) = -f(1 - s)$. Then $\tilde f$ is also continuously differentiable on some open interval containing $[0, 1]$, and $\tilde f(0) = \tilde f(1) = 0$.
   - (i) If $f$ is bistable with threshold $a$, then $\tilde f$ is bistable with threshold $1 - a$ and $\int_0^1 \tilde f = -F(1)$.
   - (ii) Let $\kappa > 0$. A function $u$ with values in the domain of $f$ solves $\partial_tu = \kappa\operatorname{lap} u + f(u)$ exactly when $w = 1 - u$ solves $\partial_tw = \kappa\operatorname{lap} w + \tilde f(w)$.
:::

## 직관

공간을 잠시 잊고 $y' = f(y)$만 보면 세 이름의 뜻이 보입니다. 단안정형에서는 $0$과 $1$ 사이의 어디에서 출발해도 $1$로 갑니다. 아무리 조금이라도 있으면 찹니다. 점화형은 불입니다. 온도가 문턱 $a$까지는 아무 일도 없다가, 문턱을 넘으면 타기 시작해 $1$까지 갑니다. 쌍안정형에서는 문턱 아래에서 출발하면 $0$으로 죽고 위에서 출발하면 $1$로 갑니다. 수가 너무 적으면 짝을 찾지 못해 사라지는 개체군이 그렇습니다. $0$과 $1$ 사이에서 출발하는 것만 볼 때, 쌍안정이라는 이름은 $0$과 $1$이 모두 안정이라는 뜻이고, 단안정은 둘 가운데 $1$만 그렇다는 뜻입니다.

KPP형은 단안정형 안의 조건입니다. 한 개체당 늘어나는 빠르기 $f(s)/s$가 가장 드문 곳, 곧 $0$에서의 값을 넘지 않는다는 말입니다. 서로 돕는 효과가 있으면 어느 정도 모였을 때 더 빨리 늘 수 있고, 그러면 KPP형이 아닙니다.

쌍안정형에서는 두 상태가 모두 안정이므로 어느 쪽이 센지를 따로 물어야 합니다. 그 잣대가 $F(1)$입니다. 문턱 아래의 골짜기의 넓이와 문턱 위의 봉우리의 넓이를 견주어, 봉우리가 넓으면 $1$이, 골짜기가 넓으면 $0$이 센 쪽입니다.

## 증명

:::idea
세 이름은 모두 부호에 관한 것이므로, 인수분해한 식의 인수마다 부호를 보고, 적분은 원시함수의 증가와 감소로 봅니다.
:::

:::hint
(1)의 (i)에서 $f(s) \le s$를 $s > 0$으로 나누어 정리해 보세요. $s$가 아주 작을 때 무엇이 남나요?
:::

:::proof
**겹치지 않는다는 것과 문턱.** $0$에 충분히 가까운 양수 $s$에서 $f(s)$는 단안정형이면 양수, 점화형이면 $0$, 쌍안정형이면 음수이다. 따라서 셋 가운데 둘이 함께일 수 없다. 점화형과 쌍안정형에서 $a$는 $(0, 1)$에서 $f(s) \le 0$인 가장 큰 $s$이므로 $f$로 정해진다.

**1의 증명.** (i) $0 < s < 1$이면 $1 + \nu s > 0$이다. $\nu \ge 0$이면 분명하고, $-1 < \nu < 0$이면 $1 + \nu s > 1 + \nu > 0$이다. 따라서 $f(s) > 0$이다. 곱의 미분으로 $f'(0) = 1$, $f'(1) = -(1 + \nu)$이다. $0 < s \le 1$일 때 $f(s) \le s$는 $s$로 나누면
$$
(1 - s)(1 + \nu s) \le 1
$$
이고, 전개해서 다시 $s$로 나누면 $\nu - 1 \le \nu s$이다. $0 \le \nu \le 1$이면 $\nu - 1 \le 0 \le \nu s$이고, $-1 < \nu < 0$이면 $\nu - 1 < \nu \le \nu s$이므로 모든 $s$에서 성립한다. $\nu > 1$이면 $0 < s < (\nu - 1)/\nu$인 $s$에서 성립하지 않는다. $s = 0$에서는 양쪽이 $0$이다.

(ii) $0 < s < 1$이면 $s^m(1 - s) > 0$이다. $f'(s) = ms^{m-1} - (m + 1)s^m$이므로 $m \ge 2$이면 $f'(0) = 0$이고 $f'(1) = -1$이다. KPP형은 $f'(0) > 0$을 요구한다.

(iii) $f(0) = 0$이므로 $s$가 $0$으로 갈 때 $f(s)/s$는 $f'(0)$으로 간다. $0 < s < 1$이고 $0 < r < s$이면 $f(s)/s \le f(r)/r$이므로 $r$을 $0$으로 보내면 $f(s)/s \le f'(0)$이다. $s = 0$과 $s = 1$에서는 $f(s) = 0 \le f'(0)s$이다.

**2의 증명.** $0 < s < 1$이면 $s(1 - s) > 0$이므로 $f(s)$의 부호는 $s - a$의 부호이다. $f(s) = -s^3 + (1 + a)s^2 - as$에서 $f'(0) = -a < 0$이고 $f'(1) = -3 + 2(1 + a) - a = -(1 - a) < 0$이다. 또
$$
\begin{aligned}
F(1) &= -\frac{1}{4} + \frac{1 + a}{3} - \frac{a}{2} \\
&= \frac{1 - 2a}{12}
\end{aligned}
$$
이다.

**3의 증명.** [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (6)에 의해 $F$는 $[0, 1]$에서 미분가능하고 $F' = f$이며 $F(0) = 0$이다. 열린구간에서 $F' > 0$이면 그 구간에서 순증가하고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), $F$가 연속이므로 끝점을 넣어도 순증가한다. 순감소와 상수도 마찬가지이다.

(i) 단안정형이면 $F$는 $[0, 1]$에서 순증가하므로 $s > 0$에서 $F(s) > F(0) = 0$이다. 점화형이면 $F$는 $[0, a]$에서 $0$이고 $[a, 1]$에서 순증가한다.

(ii) 부호에서 앞 문장이 나온다. 따라서 $0 < s \le a$이면 $F(s) < 0$이다. $F(1) > 0$이면 $F(a) < 0 < F(1)$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $F(\theta) = 0$인 $\theta \in (a, 1)$이 있고, $[a, 1]$에서 순증가하므로 그런 $\theta$는 하나뿐이며 그 왼쪽에서 음수, 오른쪽에서 양수이다. $F(1) \le 0$이면 $a \le s < 1$에서 $F(s) < F(1) \le 0$이다.

**4의 증명.** $f$가 $(\alpha, \beta)$에서 정의되고 $\alpha < 0$, $1 < \beta$이면 $\tilde f$는 $(1 - \beta, 1 - \alpha)$에서 정의되고 이 구간도 $[0, 1]$을 품는다. $\tilde f'(s) = f'(1 - s)$이므로 $\tilde f$는 연속미분가능하고, 끝점에서의 값은 $0$이다.

(i) $0 < s < 1 - a$이면 $a < 1 - s < 1$이므로 $\tilde f(s) < 0$이고, $1 - a < s < 1$이면 $0 < 1 - s < a$이므로 $\tilde f(s) > 0$이다. $\tilde f'(0) = f'(1) < 0$이고 $\tilde f'(1) = f'(0) < 0$이다. $G(s) = F(1 - s)$는 $G' = -f(1 - s) = \tilde f(s)$를 만족하므로 $\int_0^1 \tilde f = G(1) - G(0) = F(0) - F(1) = -F(1)$이다.

(ii) $w = 1 - u$이면 $\partial_tw = -\partial_tu$, $\operatorname{lap} w = -\operatorname{lap} u$이고 $\tilde f(w) = -f(1 - w) = -f(u)$이다. 그래서 두 등식은 $-1$을 곱한 것이다. $u = 1 - w$이므로 편도함수가 있고 연속이라는 것도 서로 같다.
:::

## 예시와 반례

:::example[문턱이 있는 성장과 쌍안정형]
[[growth-with-a-threshold|문턱이 있는 성장]]의 방정식에서 환경 수용력을 $K = 1$, 문턱을 $A = a$로 두면
$$
\begin{aligned}
g(y) &= ry\Bigl(\frac{y}{a} - 1\Bigr)(1 - y) \\
&= \frac{r}{a}\,y(1 - y)(y - a)
\end{aligned}
$$
입니다. (2)의 함수에 양수 $r/a$를 곱한 것이므로 부호가 같고 쌍안정형입니다. 두 항목의 문턱은 같은 수입니다. 마찬가지로 [[logistic-growth-equation|로지스틱 방정식]]에서 $K = 1$인 $ry(1 - y)$는 KPP형입니다.
:::

:::example[앨런–칸 방정식의 반응항은 문턱이 2분의 1인 쌍안정형이다]
$\partial_tw = \operatorname{lap} w + w - w^3$은 상태를 $-1$과 $1$로 잡은 방정식입니다. $u = \frac{1}{2}(w + 1)$로 두면 $-1$, $0$, $1$은 $0$, $\frac{1}{2}$, $1$로 가고
$$
\begin{aligned}
&\tfrac{1}{2}(w - w^3) \\
&\ = \tfrac{1}{2}w(1 - w)(1 + w) \\
&\ = \tfrac{1}{2}(2u - 1)(2 - 2u)(2u) \\
&\ = 4u(1 - u)\bigl(u - \tfrac{1}{2}\bigr)
\end{aligned}
$$
이므로 $u$의 방정식은 $\partial_tu = \operatorname{lap} u + 4u(1 - u)(u - \frac{1}{2})$입니다. $F(1) = 0$이어서 두 상태의 세기가 같습니다. (4)로 두 상태를 맞바꾸어도 같은 방정식입니다.
:::

:::example[점화형 하나]
$0 < a < 1$일 때 $s \le a$에서 $f(s) = 0$, $s > a$에서 $f(s) = (s - a)^2(1 - s)$라 합시다. $a$의 양쪽에서 미분계수가 모두 $0$이므로 $f$는 연속미분가능하고, $f'(1) = -(1 - a)^2 < 0$입니다. 따라서 문턱이 $a$인 점화형입니다. 제곱을 빼고 $(s - a)(1 - s)$로 두면 $a$에서 왼쪽 미분계수는 $0$, 오른쪽 미분계수는 $1 - a$여서 미분가능하지 않으므로 이 항목의 $f$가 아닙니다.
:::

:::counterexample[단안정형이어도 1 에서의 미분계수가 음수가 아닐 수 있다]
$f(s) = s(1 - s)^2$은 $0 < s < 1$에서 양수이므로 단안정형이지만 $f'(1) = 0$입니다. (1)의 (i)에서 $\nu = -1$로 둔 것입니다. $f(s) \le s$이므로 KPP형이기도 합니다. $\nu < -1$이면 사정이 더 달라집니다. $1$ 가까이에서 $1 + \nu s < 0$이 되어 단안정형도 아닙니다. $f'(1) < 0$이 필요한 정리는 그것을 따로 가정해야 합니다.
:::

## 확인 질문

:::check[공간을 지운 방정식 y′ = f(y) 에서 단안정형의 0 은 늘 불안정한가? 미분계수로 판정할 수 있는가?]
늘 불안정합니다. $0 < y < 1$에서 $f(y) > 0$이므로 [[autonomous-scalar-equation|한 변수 자율 방정식]]의 (6)의 (i)에 의해 그렇습니다. 그러나 미분계수만으로는 알 수 없는 경우가 있습니다. $f(s) = s^2(1 - s)$는 $f'(0) = 0$입니다. $f'(1) < 0$이면 $1$이 점근 안정이라는 것은 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (3)에서 나옵니다.
:::

:::check[쌍안정형 s(1 − s)(s − a) 에서 a = 1/4 이면 적분이 0 이 되는 θ 는 얼마인가?]
$F(s) = -\frac{1}{4}s^4 + \frac{1 + a}{3}s^3 - \frac{a}{2}s^2$을 $-\frac{1}{12}s^2$으로 나누면 $3s^2 - 4(1 + a)s + 6a = 0$입니다. $a = \frac{1}{4}$이면 $3s^2 - 5s + \frac{3}{2} = 0$이고 근은 $\frac{5 \pm \sqrt{7}}{6}$입니다. $1$보다 작은 것은 $\theta = \frac{5 - \sqrt{7}}{6}$으로 약 $0.392$이고 문턱 $0.25$보다 큽니다.
:::
