---
title: 식으로 적는 진행파
title_en: Travelling Waves in Closed Form
aliases: [진행파의 명시적 해, 나구모 방정식의 진행파, 삼차식 반응항의 진행파, explicit travelling wave, Nagumo wave, Huxley wave, exact travelling front]
kind: method
field: partial-differential-equations
msc: ["35C07", "35K57", "34A05"]
level: grad
summary: 진행파의 기울기를 높이의 간단한 함수로 먼저 정하고 반응항을 거꾸로 계산하면 식으로 적히는 진행파를 얻는다. 삼차식 쌍안정형, 로지스틱형의 특별한 빠르기, 한 매개변수를 둔 단안정형의 진행파를 이 방법으로 찾는다.
requires: [travelling-wave-of-reaction-diffusion, slope-equation-of-a-travelling-wave, types-of-scalar-reaction-terms, minimal-speed-of-monostable-waves, unique-speed-of-bistable-waves, integrals-of-real-rational-functions, chain-rule]
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 단안정형 (A)의 보기 f(u) = u(1 − u)(1 + au)와 KPP형이 되는 조건, 쌍안정형 (B)의 보기 (p.2), 2.1절 Remark 1 의 b) (p.7)"
    checked: original
    note: "(4)의 반응항은 출처의 것이고 출처의 a 가 이 항목의 ν 이다. 출처는 Remark 1 의 b) 에서 a ≥ 2 일 때 가장 느린 진행파의 모양이 1/(1 + e^{κx}), κ = √(a/2) 라는 것을 직접 계산하면 나온다고 적고, a > 2 일 때의 빠르기 √(2/a) + √(a/2) 를 문헌에서 인용한다. (4)의 모양과 빠르기가 이것과 같고, (4)는 모든 ν > 0 에서 성립하지만 그 빠르기가 가장 느린지는 말하지 않는다. (2)의 삼차식은 출처가 쌍안정형의 보기로 드는 것이다. 기울기를 먼저 정하고 반응항을 계산하는 절차의 서술과 (1)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
진행파는 [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 것이고, 기울기 $p$는 [[slope-equation-of-a-travelling-wave|기울기 방정식]]의 것이다. 곧 $-\varphi' = p(\varphi)$이다.

- **쓸 수 있는 때.** 반응항이 다항식처럼 간단하여 기울기를 $u(1 - u)$ 같은 꼴로 짐작할 수 있을 때. 식으로 적히는 본보기가 필요하여 반응항을 골라도 될 때.
- **첫째 단계.** $(0, 1)$에서 양수이고 $p(0+) = p(1-) = 0$인 연속미분가능한 함수 $p$를 매개변수를 두어 고른다.
- **둘째 단계.** 기울기 방정식을 $f = p(c - p')$으로 읽어 반응항을 계산한다. 주어진 $f$와 계수를 견주어 매개변수와 $c$를 정한다.
- **셋째 단계.** $\varphi' = -p(\varphi)$를 적분하여 모양을 적는다.
- **넷째 단계.** 얻은 빠르기가 쌍안정형이나 점화형의 하나뿐인 빠르기인지, 단안정형의 여러 빠르기 가운데 하나인지 판단한다.
- **안 되는 때.** 대부분의 $f$와 $c$에서는 기울기가 간단한 식이 아니다. 단안정형에서는 한 빠르기에서 진행파를 찾아도 그것이 가장 느린 빠르기라는 결론은 나오지 않는다((6)).

다음이 성립한다. 적은 진행파는 모두 옮기는 것을 빼면 그 빠르기의 단 하나의 진행파이다.

1. (**기울기가 포물선일 때**) $\beta > 0$이고 $c$가 실수이면, 기울기 $p(u) = \beta u(1 - u)$는 반응항
   $$
   f(u) = \beta u(1 - u)(c - \beta + 2\beta u)
   $$
   의 빠르기 $c$의 진행파
   $$
   \varphi(z) = \frac{1}{1 + e^{\beta z}}
   $$
   를 준다.
2. (**삼차식 쌍안정형**) $0 < a < 1$이고 $f(u) = u(1 - u)(u - a)$이면 하나뿐인 빠르기는 $c = \dfrac{1 - 2a}{\sqrt2}$이고 진행파는 $\dfrac{1}{1 + e^{z/\sqrt2}}$이다.
3. (**로지스틱형의 한 빠르기**) $f(u) = u(1 - u)$는 빠르기 $c = \dfrac{5}{\sqrt6}$에서 진행파 $\bigl(1 + e^{z/\sqrt6}\bigr)^{-2}$을 갖고, 그 기울기는 $\tfrac{2}{\sqrt6}u(1 - \sqrt u)$이다.
4. (**한 매개변수를 둔 단안정형**) $\nu > 0$이고 $f(u) = u(1 - u)(1 + \nu u)$라 하자. $\beta = \sqrt{\nu/2}$이면 $f$는 빠르기 $c = \beta + \dfrac1\beta$에서 진행파 $\dfrac{1}{1 + e^{\beta z}}$을 갖는다.
5. (**거듭제곱이 있는 로지스틱형**) $m$이 자연수이고 $f(u) = u(1 - u^m)$이라 하자. $\beta = \sqrt{\dfrac{2}{m + 2}}$이면 $f$는 빠르기
   $$
   c = \beta + \frac1\beta = \frac{m + 4}{\sqrt{2m + 4}}
   $$
   에서 진행파 $\bigl(1 + e^{m\beta z/2}\bigr)^{-2/m}$을 갖고, 그 기울기는 $\beta u(1 - u^{m/2})$이다. $m = 1$이면 (3)이다.
6. (찾은 빠르기와 가장 느린 빠르기) (5)의 모든 $m$에서, 그리고 (4)에서 $\nu \le 1$일 때, $f$는 KPP형이고 가장 느린 빠르기는 $2$이며, 찾은 빠르기는 $2$보다 크다.
:::

:::english
Travelling waves are as defined earlier, and the slope $p$ is that of the slope equation: $-\varphi' = p(\varphi)$.

- **When to use.** When the reaction term is simple, for instance a polynomial, so that the slope can be guessed in a form such as $u(1 - u)$; or when an explicit example is wanted and the reaction term may be chosen.
- **Step 1.** Choose, with parameters, a continuously differentiable $p$ that is positive on $(0, 1)$ with $p(0+) = p(1-) = 0$.
- **Step 2.** Read the slope equation as $f = p(c - p')$ and compute the reaction term. Compare coefficients with the given $f$ to fix the parameters and $c$.
- **Step 3.** Integrate $\varphi' = -p(\varphi)$ to write the profile.
- **Step 4.** Decide whether the speed found is the only speed (bistable or ignition type) or one of many (monostable type).
- **Where it fails.** For most $f$ and $c$ the slope is not a simple expression. For monostable $f$, finding a wave at one speed does not show that this speed is minimal (6).

The following hold. Each wave given is, up to shifts, the only wave with its speed.

1. (**Parabolic slope**) If $\beta > 0$ and $c$ is real, the slope $p(u) = \beta u(1 - u)$ gives the wave $\varphi(z) = 1/(1 + e^{\beta z})$ with speed $c$ for $f(u) = \beta u(1 - u)(c - \beta + 2\beta u)$.
2. (**Cubic bistable term**) If $0 < a < 1$ and $f(u) = u(1 - u)(u - a)$, the only speed is $c = (1 - 2a)/\sqrt2$ and the wave is $1/(1 + e^{z/\sqrt2})$.
3. (**One speed for the logistic term**) $f(u) = u(1 - u)$ has, at speed $c = 5/\sqrt6$, the wave $(1 + e^{z/\sqrt6})^{-2}$, whose slope is $\tfrac{2}{\sqrt6}u(1 - \sqrt u)$.
4. (**A one-parameter monostable family**) Let $\nu > 0$ and $f(u) = u(1 - u)(1 + \nu u)$. With $\beta = \sqrt{\nu/2}$, $f$ has the wave $1/(1 + e^{\beta z})$ at speed $c = \beta + 1/\beta$.
5. (**Logistic term with a power**) Let $m$ be a natural number and $f(u) = u(1 - u^m)$. With $\beta = \sqrt{2/(m + 2)}$, $f$ has, at speed $c = \beta + 1/\beta = (m + 4)/\sqrt{2m + 4}$, the wave $(1 + e^{m\beta z/2})^{-2/m}$, whose slope is $\beta u(1 - u^{m/2})$. For $m = 1$ this is (3).
6. (The speed found and the minimal speed) In (5) for every $m$, and in (4) when $\nu \le 1$, $f$ is of KPP type, its minimal speed is $2$, and the speed found is greater than $2$.
:::

## 직관

길을 주고 자동차의 속도를 계산하는 일은 어렵지만, 자동차의 속도를 정해 놓고 어떤 길이었는지 알아내는 일은 쉽습니다. 여기서도 반응항을 주고 기울기를 찾으려면 비선형 방정식을 풀어야 하지만, 기울기를 정하면 반응항은 곱셈과 미분 한 번으로 나옵니다. $f = p(c - p')$이기 때문입니다.

기울기는 $0$과 $1$에서 $0$이고 그 사이에서 양수여야 하므로 $\beta u(1 - u)$가 가장 먼저 떠오릅니다. 이때 $p'$은 일차식이므로 $f$는 $u(1 - u)$에 일차식을 곱한 것이 됩니다. 나구모 방정식의 삼차식이 바로 이 꼴이고, 매개변수가 둘($\beta$와 $c$)이라 계수 둘을 맞출 수 있습니다.

로지스틱형 $u(1 - u)$는 이 꼴로 되지 않습니다. $u^2(1 - u)$의 계수 $2\beta^2$이 $0$이 될 수 없기 때문입니다. $1 - u$를 $1 - \sqrt u$로 바꾸면 곱이 다시 $u(1 - u)$가 되도록 맞출 수 있습니다. 다만 빠르기 하나에서만 그렇습니다.

## 왜 올바른가

:::idea
기울기 방정식의 (1)에 의해, $p$가 끝에서 $0$인 양의 해이면 진행파가 하나씩 나온다. 그러므로 $f = p(c - p')$이라는 항등식만 확인하면 된다.
:::

:::hint
(5)에서는 $y = u^{m/2}$로 두세요. $p' = \beta\bigl(1 - (1 + \tfrac m2)y\bigr)$입니다.
:::

:::proof
$p$가 $(0, 1)$에서 양수이고 연속미분가능하며 $p(0+) = p(1-) = 0$이고, $f$가 $[0, 1]$을 포함하는 열린구간에서 연속미분가능하며 $f(0) = f(1) = 0$이고 $(0, 1)$에서 $f = p(c - p')$이라 하자. 그러면 $p' = c - f/p$이므로 기울기 방정식의 (1)에 의해 $-\varphi' = p(\varphi)$인 빠르기 $c$의 진행파가 있다. 아래의 모양은 모두 값이 $(0, 1)$에 들고 이 1계 방정식을 만족하므로 그 진행파를 옮긴 것이다. 아래의 $f$는 모두 다항식이다.

같은 빠르기의 진행파가 옮기는 것을 빼면 하나뿐이라는 것은, 단안정형이면 [[minimal-speed-of-monostable-waves|가장 느린 빠르기]]의 (1), 쌍안정형이면 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]]의 (4)이다. (1)의 $f$는 둘 다 아닐 수 있다. $\ell(u) = c - \beta + 2\beta u$는 순증가하는 일차식이므로, $\ell(0) \ge 0$이면 $f$는 단안정형이다. $\ell(0) < 0 < \ell(1)$이면 $f$는 $\beta\ell(0) = f'(0) < 0$이고 $-\beta\ell(1) = f'(1) < 0$인 쌍안정형이다. $\ell(1) \le 0$이면 진행파의 (3)으로 뒤집은 $-f(1 - s)$가 단안정형이다. 세 경우 모두 하나뿐이다.

**(1).** $p' = \beta(1 - 2u)$이므로 $p(c - p') = \beta u(1 - u)(c - \beta + 2\beta u)$이다. $\varphi = (1 + e^{\beta z})^{-1}$이면 $1 - \varphi = e^{\beta z}\varphi$이고 $\varphi' = -\beta e^{\beta z}\varphi^2 = -\beta\varphi(1 - \varphi)$이다.

**(2).** (1)에서 $2\beta^2 = 1$이고 $\beta(c - \beta) = -a$이면 $f = u(1 - u)(u - a)$이다. $\beta = \tfrac{1}{\sqrt2}$이고 $c = \beta - \tfrac a\beta = \tfrac{1}{\sqrt2} - \sqrt2a = \tfrac{1 - 2a}{\sqrt2}$이다.

**(4).** (1)에서 $2\beta^2 = \nu$이고 $\beta(c - \beta) = 1$이면 된다. 곧 $\beta = \sqrt{\nu/2}$, $c = \beta + \tfrac1\beta$이다.

**(5), (3).** $y = u^{m/2}$, $p = \beta u(1 - y)$라 하면 $p' = \beta\bigl(1 - (1 + \tfrac m2)y\bigr)$이고
$$
\begin{aligned}
&p(c - p') \\
&\ = u(1 - y)\bigl(\beta(c - \beta) \\
&\qquad + \beta^2(1 + \tfrac m2)y\bigr)
\end{aligned}
$$
이다. $\beta^2 = \tfrac{2}{m + 2}$이고 $c = \beta + \tfrac1\beta$이면 괄호는 $1 + y$이고, $(1 - y)(1 + y) = 1 - u^m$이다. $c = \tfrac{\beta^2 + 1}{\beta} = \tfrac{m + 4}{m + 2}\sqrt{\tfrac{m + 2}{2}} = \tfrac{m + 4}{\sqrt{2m + 4}}$이다. $E = e^{m\beta z/2}$, $\varphi = (1 + E)^{-2/m}$이면 [[chain-rule|연쇄법칙]]에 의해
$$
\begin{aligned}
\varphi' &= -\frac2m\cdot\frac{m\beta}{2}\cdot\frac{E}{1 + E}\,\varphi \\
&= -\beta\varphi\,\frac{E}{1 + E}
\end{aligned}
$$
이고 $\varphi^{m/2} = \tfrac{1}{1 + E}$이므로 $\tfrac{E}{1 + E} = 1 - \varphi^{m/2}$이다. $m = 1$이면 $\beta = \sqrt{2/3} = \tfrac{2}{\sqrt6}$, $\tfrac\beta2 = \tfrac{1}{\sqrt6}$, $c = \tfrac{5}{\sqrt6}$이다.

**(6).** (5)의 $f$는 $f'(0) = 1$이고 $f(u)/u = 1 - u^m \le 1$이므로 KPP형이다. (4)의 $f$는 $\nu \le 1$이면 KPP형이다([[types-of-scalar-reaction-terms|반응항의 세 종류]]의 (1)의 (i)). 그러므로 가장 느린 빠르기의 (3)에 의해 $c^* = 2$이다. $\beta > 0$이고 $\beta \ne 1$이면 $\beta + \tfrac1\beta > 2$이다. (5)에서는 $\beta^2 = \tfrac{2}{m + 2} < 1$이고, (4)에서는 $\beta^2 = \tfrac\nu2 \le \tfrac12$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 삼차식]
$\partial_tu = \partial_1\partial_1u + u(1 - u)(u - \tfrac14)$의 진행파를 찾아봅시다.

첫째 단계에서 $p = \beta u(1 - u)$로 둡니다. 둘째 단계에서 $p(c - p') = u(1 - u)\bigl(\beta(c - \beta) + 2\beta^2u\bigr)$을 $u(1 - u)(-\tfrac14 + u)$와 견주면 $2\beta^2 = 1$, $\beta(c - \beta) = -\tfrac14$입니다. 그래서 $\beta \approx 0.7071$이고 $c = 0.7071 - 0.3536 \approx 0.3536$입니다. 셋째 단계에서 $\varphi(z) = 1/(1 + e^{z/\sqrt2})$입니다. 넷째 단계에서 이 반응항은 쌍안정형이므로 다른 빠르기는 없습니다.

방정식의 해는 $u(x, t) = 1/\bigl(1 + e^{(x - ct)/\sqrt2}\bigr)$입니다.
:::

:::example[로지스틱형의 특별한 빠르기]
(3)의 빠르기는 $\tfrac{5}{\sqrt6} \approx 2.0412$로 가장 느린 빠르기 $2$보다 2%쯤 빠릅니다. 이 진행파는 $z = 0$에서 $\tfrac14$을 지나고, 멀리 앞쪽에서는 $e^{-2z/\sqrt6} \approx e^{-0.816z}$처럼 줄어듭니다. $0$에서의 이차방정식 $\kappa^2 - \tfrac{5}{\sqrt6}\kappa + 1 = 0$의 두 근은 $\tfrac{2}{\sqrt6} \approx 0.816$과 $\tfrac{3}{\sqrt6} \approx 1.225$이고, 진행파가 고른 것은 작은 쪽입니다.
:::

:::example[삼각함수로 된 기울기]
$p(u) = \tfrac{1}{\sqrt\pi}\sin\pi u$로 두면 $p' = \sqrt\pi\cos\pi u$이므로
$$
f(u) = \sin(\pi u)\Bigl(\frac{c}{\sqrt\pi} - \cos\pi u\Bigr)
$$
입니다. $c = 0$이면 $f(u) = -\tfrac12\sin2\pi u$이고 $0$과 $1$이 같은 처지인 쌍안정형입니다. $\varphi' = -\tfrac{1}{\sqrt\pi}\sin\pi\varphi$를 풀면
$$
\varphi(z) = \frac2\pi\arctan\bigl(e^{-\sqrt\pi z}\bigr)
$$
입니다($\arctan$은 [[integrals-of-real-rational-functions|유리함수의 적분]]의 것입니다). 이 모양은 $c$와 관계없이 같습니다. 빠르기를 바꾸면 반응항이 바뀝니다.
:::

:::counterexample[양수가 아닌 기울기]
$p(u) = u(1 - u)(1 - 2u)$는 양 끝에서 $0$이지만 $u > \tfrac12$에서 음수입니다. $c = 0$으로 두면 $f = -pp'$은 $f(0) = f(1) = 0$인 다항식이지만, $\varphi' = -p(\varphi)$의 해는 $\tfrac12$을 넘지 못합니다. $\varphi = \tfrac12$이 이 방정식의 상수해이기 때문입니다. 그래서 $1$과 $0$을 잇는 진행파를 주지 않습니다. 첫째 단계에서 $p$의 부호를 확인해야 합니다.
:::

## 확인 질문

:::check[u(1 − u²)의 진행파 가운데 (5)로 적히는 것의 빠르기와 모양은 무엇인가?]
$m = 2$이므로 $\beta = \tfrac{1}{\sqrt2}$, $c = \tfrac{6}{\sqrt8} = \tfrac{3}{\sqrt2} \approx 2.12$이고 $\varphi(z) = 1/(1 + e^{z/\sqrt2})$입니다. $u(1 - u^2) = u(1 - u)(1 + u)$이므로 (4)에서 $\nu = 1$로 둔 것과도 같습니다.
:::

:::check[(4)에서 ν = 8이면 찾은 빠르기는 얼마인가? (6)이 이 빠르기에 대하여 말해 주는 것은 무엇인가?]
$\beta = 2$이므로 $c = 2 + \tfrac12 = 2.5$입니다. $\nu > 1$이면 $f$는 KPP형이 아니므로 (6)은 아무것도 말하지 않습니다. 이 빠르기가 가장 느린 것인지는 이 방법만으로 정해지지 않습니다.
:::
