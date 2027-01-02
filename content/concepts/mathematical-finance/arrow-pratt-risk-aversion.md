---
title: 애로–프랫 위험회피도
title_en: The Arrow–Pratt Measure of Risk Aversion
aliases: [애로–프랫 위험회피도, 절대 위험회피도, 상대 위험회피도, Arrow–Pratt risk aversion, absolute risk aversion, relative risk aversion]
kind: theorem
field: mathematical-finance
msc: ["91B16", "26A51"]
level: undergrad
summary: 두 번 미분가능한 효용함수의 둘째 도함수를 첫째 도함수로 나누고 부호를 바꾼 함수가 위험회피도이다. 한 효용함수의 위험회피도가 다른 것 이상인 것은 정확히 그 확실성 등가가 늘 다른 것 이하일 때이다. 위험회피도가 상수인 효용함수는 일차함수와 지수함수뿐이다.
requires: [certainty-equivalent, higher-derivative, derivative, derivative-rules, chain-rule, derivative-of-inverse-function, derivative-and-monotonicity, convexity-by-derivatives, convex-function, inverse-of-strictly-monotone-function, interval, natural-logarithm, exponential-function, real-power, differentiable-implies-continuous]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Utility/RiskAversion.lean, absoluteRiskAversion 74행, relativeRiskAversion 78행, absoluteRiskAversion_affine 91행, absoluteRiskAversion_caraUtility 110행, absoluteRiskAversion_crraUtility 149행, relativeRiskAversion_crraUtility 163행, absoluteRiskAversion_log 170행, relativeRiskAversion_log 178행"
    checked: original
    note: "두 위험회피도의 정의와, 아핀변환에서 바뀌지 않는다는 것, 지수·거듭제곱·로그 효용함수에서의 값이 있다. (2), (3), (4) 가운데 효용함수에서 위험회피도를 구하는 방향이 이것이다. 거꾸로의 방향과 (1)은 도함수의 비로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$I$는 [[interval|구간]]이고 $U, W : I \to \mathbb{R}$는 [[higher-derivative|2번 미분가능]]하며 모든 $x \in I$에서 $U'(x) > 0$, $W'(x) > 0$이라 하자. [[differentiable-implies-continuous|미분가능하면 연속]]이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이므로 $U$와 $W$는 [[certainty-equivalent|효용함수]]이다.

**위험회피도.** $x \in I$에서의 값이
$$
\alpha_U(x) = -\frac{U''(x)}{U'(x)}
$$
인 함수 $\alpha_U : I \to \mathbb{R}$를 $U$의 **애로–프랫 위험회피도**(Arrow–Pratt risk aversion) 또는 절대 위험회피도라 한다. $I \subseteq \mathbb{R}_{>0}$이면 $x$에서의 값이 $x\,\alpha_U(x)$인 함수를 $U$의 **상대 위험회피도**(relative risk aversion)라 한다.

다음이 성립한다.

1. (**견주기**) 다음 셋은 서로 같은 말이다.
   - (가) 모든 $x \in I$에서 $\alpha_U(x) \ge \alpha_W(x)$이다.
   - (나) [[convex-function|오목]]인 함수 $\varphi : W(I) \to \mathbb{R}$가 있어 모든 $x \in I$에서 $U(x) = \varphi(W(x))$이다.
   - (다) 모든 유한 확률공간과 그 위의 값이 $I$에 드는 모든 확률변수 $X$에서 $\operatorname{ce}_U(X) \le \operatorname{ce}_W(X)$이다.
2. (같은 위험회피도) $\alpha_U = \alpha_W$인 것은 정확히 $U = kW + l$인 실수 $k > 0$과 $l$이 있을 때이다.
3. (상수인 위험회피도) $a$가 실수라 하자. 모든 $x \in I$에서 $\alpha_U(x) = a$인 것은 정확히, 실수 $k > 0$과 $l$이 있어 모든 $x \in I$에서 $U(x) = kE_a(x) + l$일 때이다. 여기서
   $$
   \begin{aligned}
   E_a(x) &= -\exp(-ax) && (a > 0), \\
   E_a(x) &= x && (a = 0), \\
   E_a(x) &= \exp(-ax) && (a < 0)
   \end{aligned}
   $$
   이다.
4. (상수인 상대 위험회피도) $I = \mathbb{R}_{>0}$이고 $\gamma$가 실수라 하자. 모든 $x > 0$에서 $x\,\alpha_U(x) = \gamma$인 것은 정확히, 실수 $k > 0$과 $l$이 있어 모든 $x > 0$에서 $U(x) = kL_\gamma(x) + l$일 때이다. 여기서
   $$
   L_\gamma(x) = \begin{cases} \ln x & (\gamma = 1) \\ \dfrac{x^{1 - \gamma}}{1 - \gamma} & (\gamma \ne 1) \end{cases}
   $$
   이다.
:::

:::english
Let $I$ be an interval and let $U, W : I \to \mathbb{R}$ be twice differentiable with $U'(x) > 0$ and $W'(x) > 0$ for all $x \in I$. They are continuous because they are differentiable, and strictly increasing by (4) of the item on derivatives and monotonicity, so $U$ and $W$ are utility functions.

**Risk aversion.** The function $\alpha_U : I \to \mathbb{R}$ with the value
$$
\alpha_U(x) = -\frac{U''(x)}{U'(x)}
$$
at $x \in I$ is called the Arrow–Pratt risk aversion, or absolute risk aversion, of $U$. If $I \subseteq \mathbb{R}_{>0}$, the function with the value $x\,\alpha_U(x)$ at $x$ is called the relative risk aversion of $U$.

The following hold.

1. (Comparison) The following three are equivalent.
   - (a) $\alpha_U(x) \ge \alpha_W(x)$ for all $x \in I$.
   - (b) There is a concave function $\varphi : W(I) \to \mathbb{R}$ with $U(x) = \varphi(W(x))$ for all $x \in I$.
   - (c) $\operatorname{ce}_U(X) \le \operatorname{ce}_W(X)$ for every random variable $X$ with values in $I$ on every finite probability space.
2. (Equal risk aversion) $\alpha_U = \alpha_W$ if and only if $U = kW + l$ for some real $k > 0$ and $l$.
3. (Constant risk aversion) Let $a$ be real. One has $\alpha_U(x) = a$ for all $x \in I$ if and only if there are real $k > 0$ and $l$ with $U(x) = kE_a(x) + l$ for all $x \in I$, where
   $$
   \begin{aligned}
   E_a(x) &= -\exp(-ax) && (a > 0), \\
   E_a(x) &= x && (a = 0), \\
   E_a(x) &= \exp(-ax) && (a < 0) .
   \end{aligned}
   $$
4. (Constant relative risk aversion) Let $I = \mathbb{R}_{>0}$ and let $\gamma$ be real. One has $x\,\alpha_U(x) = \gamma$ for all $x > 0$ if and only if there are real $k > 0$ and $l$ with $U(x) = kL_\gamma(x) + l$ for all $x > 0$, where
   $$
   L_\gamma(x) = \begin{cases} \ln x & (\gamma = 1) \\ \dfrac{x^{1 - \gamma}}{1 - \gamma} & (\gamma \ne 1) . \end{cases}
   $$
:::

## 직관

효용함수가 오목이면 확실성 등가가 평균을 넘지 않습니다. 그렇다면 두 효용함수 가운데 어느 쪽의 확실성 등가가 더 낮은지는 무엇으로 알 수 있을까요? 둘째 도함수 $U''$만으로는 알 수 없습니다. $U$를 두 배로 늘이면 $U''$도 두 배가 되지만 확실성 등가는 그대로이기 때문입니다. $U'$으로 나누면 이 늘이기가 상쇄됩니다.

굽은 길을 떠올려 봅시다. 길이 얼마나 굽었는지는 방향이 바뀌는 속도를 지금 달리는 속도로 나누어야 견줄 수 있습니다. 빨리 달리면 같은 길에서도 방향이 더 빨리 바뀌기 때문입니다. 방향이 바뀌는 속도가 $-U''$, 달리는 속도가 $U'$에 해당합니다.

(1)의 (나)는 $W$의 눈금을 한 번 더 오목하게 구부리면 $U$의 눈금이 된다는 말입니다. 한 번 더 구부리면 확실성 등가는 그대로이거나 더 내려갑니다.

(3)에서 $a > 0$인 지수 효용은 정해진 금액을 더해도 구부러진 정도가 그대로인 효용함수입니다. (4)의 효용함수는 금액을 몇 배로 늘여도 상대 위험회피도가 그대로입니다.

"위험회피"라는 이름은 이 함수를 부르는 말이며, 사람의 성격을 잰 값이라는 주장이 아닙니다.

## 증명

:::idea
비 $r = U'/W'$을 미분하면 $r' = r(\alpha_W - \alpha_U)$입니다. 위험회피도의 대소가 $r$의 증가와 감소로 바뀌고, $r$는 $\varphi = U \circ W^{-1}$의 도함수를 $W$의 눈금으로 옮긴 것입니다.
:::

:::hint
(다)를 (나)로 옮기려면 $Y = W(X)$로 두고 $\operatorname{ce}_\varphi(Y)$와 $\mathbb{E}(Y)$를 $\operatorname{ce}_U(X)$와 $\operatorname{ce}_W(X)$로 나타내세요.
:::

:::proof
**준비.** $r : I \to \mathbb{R}$를 $r(x) = U'(x)/W'(x)$로 정하자. $r > 0$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해
$$
\begin{aligned}
r' &= \frac{U''W' - U'W''}{(W')^2} \\
&= \frac{U'}{W'}\Bigl(\frac{U''}{U'} - \frac{W''}{W'}\Bigr) \\
&= r(\alpha_W - \alpha_U)
\end{aligned}
$$
이다.

$J = W(I)$는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 구간이고, 그 항목의 (2)에 의해 $W : I \to J$는 전단사이며 역함수 $g : J \to I$는 순증가이다. $\varphi = U \circ g$로 두면 모든 $x \in I$에서 $\varphi(W(x)) = U(x)$이고, 이 등식을 만족하는 함수 $J \to \mathbb{R}$는 $\varphi$ 하나이다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)와 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $\varphi$는 미분가능한 함수이고, $y \in J$에서
$$
\varphi'(y) = \frac{U'(g(y))}{W'(g(y))} = r(g(y)) > 0
$$
이다. 따라서 $\varphi$는 순증가인 연속함수이고, 구간 $J$ 위의 효용함수이다.

**(1)의 증명.** (가)와 (나)가 같은 말임을 보인다. $r > 0$이므로 (가)는 정확히 모든 $x$에서 $r'(x) \le 0$이라는 것이고, 도함수와 증가·감소의 (3)에 의해 정확히 $r$가 단조감소라는 것이다. $\varphi' = r \circ g$이고 $r = \varphi' \circ W$이며 $g$와 $W$가 순증가이므로, 이것은 정확히 $\varphi'$이 단조감소라는 것, 곧 $(-\varphi)'$이 단조증가라는 것이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (2)에 의해 이것은 정확히 $-\varphi$가 볼록, 곧 $\varphi$가 오목이라는 것이다. (나)를 만족하는 함수는 $\varphi$뿐이므로 이것이 (나)이다.

(나)와 (다)가 같은 말임을 보인다. $X$가 유한 확률공간 위의 확률변수이고 값이 $I$에 들면 $Y = W(X)$의 값은 $J$에 든다. 거꾸로 값이 $J$에 드는 모든 확률변수 $Y$는 $X = g(Y)$로 두면 이 꼴이다. $\varphi(Y) = U(X)$이므로
$$
\begin{aligned}
\varphi(W(\operatorname{ce}_U(X))) &= U(\operatorname{ce}_U(X)) \\
&= \mathbb{E}(U(X)) \\
&= \mathbb{E}(\varphi(Y))
\end{aligned}
$$
이고, 따라서 $\operatorname{ce}_\varphi(Y) = W(\operatorname{ce}_U(X))$이다. 또 $\mathbb{E}(Y) = \mathbb{E}(W(X)) = W(\operatorname{ce}_W(X))$이다. $W$가 순증가이므로 $\operatorname{ce}_U(X) \le \operatorname{ce}_W(X)$인 것은 정확히 $\operatorname{ce}_\varphi(Y) \le \mathbb{E}(Y)$일 때이다. 따라서 (다)는 값이 $J$에 드는 모든 $Y$에서 $\operatorname{ce}_\varphi(Y) \le \mathbb{E}(Y)$라는 것이고, 확실성 등가의 (2)에 의해 정확히 $\varphi$가 오목이라는 것이다.

**(2)의 증명.** $U = kW + l$이고 $k > 0$이면 $U' = kW'$, $U'' = kW''$이므로 $\alpha_U = \alpha_W$이다. 거꾸로 $\alpha_U = \alpha_W$이면 $r' = 0$이므로 도함수와 증가·감소의 (1)에 의해 $r$는 상수 $k$이고 $k > 0$이다. $U' = kW' = (kW)'$이므로 그 항목의 (2)에 의해 $U = kW + l$인 실수 $l$이 있다.

**(3)의 증명.** $I$ 위에서 $a > 0$이면 $E_a'(x) = a\exp(-ax)$이고 $E_a''(x) = -a^2\exp(-ax)$이다. $a < 0$이면 $E_a'(x) = -a\exp(-ax)$이고 $E_a''(x) = a^2\exp(-ax)$이다. $a = 0$이면 $E_a' = 1$이고 $E_a'' = 0$이다. 세 경우에 모두 $E_a' > 0$이고 $E_a$의 위험회피도는 상수 $a$이다. (2)에 $W = E_a$를 넣는다.

**(4)의 증명.** [[natural-logarithm|자연로그]]의 (2)와 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 모든 $\gamma$에서 $L_\gamma'(x) = x^{-\gamma} > 0$이고 $L_\gamma''(x) = -\gamma x^{-\gamma - 1}$이므로 $L_\gamma$의 위험회피도는 $x$에서 $\frac{\gamma}{x}$이다. 모든 $x > 0$에서 $x\,\alpha_U(x) = \gamma$인 것은 정확히 $\alpha_U = \alpha_{L_\gamma}$일 때이므로 (2)에 $W = L_\gamma$를 넣는다.
:::

## 예시와 반례

:::example[지수 효용에서 $a$를 키우기]
$X$가 $0$과 $1$을 확률 $\frac{1}{2}$씩으로 갖고 $U(x) = -\exp(-ax)$이면
$$
\operatorname{ce}_U(X) = -\frac{1}{a}\ln\frac{1 + \exp(-a)}{2}
$$
입니다. $a = 1$이면 약 $0.3799$, $a = 2$이면 약 $0.2831$입니다. 둘 다 평균 $0.5$보다 작고, 위험회피도가 큰 쪽이 더 작습니다.
:::

:::counterexample[견줄 수 없는 두 효용함수]
$I = \mathbb{R}_{>0}$에서 $U = \ln$이면 $\alpha_U(x) = \frac{1}{x}$이고, $W(x) = -\exp(-x)$이면 $\alpha_W(x) = 1$입니다. $x < 1$에서는 $\alpha_U$가 크고 $x > 1$에서는 $\alpha_W$가 큽니다. 그래서 (1)에 의해 어느 쪽의 확실성 등가도 늘 작지는 않습니다.

확률이 $\frac{1}{2}$씩일 때 값이 $1$과 $3$이면 $\operatorname{ce}_U(X) \approx 1.732$, $\operatorname{ce}_W(X) \approx 1.566$입니다. 값이 $0.1$과 $0.5$이면 $\operatorname{ce}_U(X) \approx 0.2236$, $\operatorname{ce}_W(X) \approx 0.2801$입니다.
:::

:::counterexample[둘째 도함수의 크기만으로는 견줄 수 없다]
$U(x) = -\exp(-x)$와 $W(x) = -10\exp(-x)$를 견줍시다. $|W''(x)| = 10\exp(-x)$는 $|U''(x)|$의 $10$배이지만 $\alpha_U = \alpha_W = 1$이고 두 확실성 등가는 늘 같습니다.
:::

## 확인 질문

:::check[$U(x) = \sqrt{x}$의 상대 위험회피도는 얼마인가요? $\ln$과 견주면 어느 쪽의 확실성 등가가 작은가요?]
$\sqrt{x} = \frac{1}{2}L_{1/2}(x)$이므로 (4)에 의해 상대 위험회피도는 $\frac{1}{2}$입니다. 모든 $x > 0$에서 $\frac{1}{2x} < \frac{1}{x}$이므로 (1)에 의해 $\ln$의 확실성 등가가 $\sqrt{x}$의 것 이하입니다. 예를 들어 값 $1$, $4$가 확률 $\frac{1}{2}$씩이면 $\ln$에서는 $2$, $\sqrt{x}$에서는 $\frac{9}{4}$입니다.
:::

:::check[(1)에서 $W(x) = x$로 두면 무엇을 얻나요?]
$\alpha_W = 0$이고 $\operatorname{ce}_W(X) = \mathbb{E}(X)$이므로, $\alpha_U \ge 0$인 것, $U$가 오목인 것, 늘 $\operatorname{ce}_U(X) \le \mathbb{E}(X)$인 것이 서로 같은 말이라는 것을 얻습니다.
:::
