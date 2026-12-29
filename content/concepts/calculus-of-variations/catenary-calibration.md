---
title: 현수선 띠의 비교 함수
title_en: Comparison Function for a Strip of Catenaries
aliases: [현수선의 비교 함수, 현수선 띠, 현수선의 보정 함수, catenary calibration, field of catenaries]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49L99"]
level: undergrad
summary: 가장 낮은 점이 y축 위에 있는 현수선들은 원점에서 퍼지는 부채꼴 영역을 한 겹으로 덮는다. 그 위에 기울기 벡터의 길이가 높이와 같은 함수 S 가 있어, 영역 안의 어떤 그래프를 따라서도 S 의 늘어난 양은 회전면의 넓이를 주는 적분을 넘지 않고, 등호는 그 현수선에서만 성립한다. S 를 높이의 제곱의 반과 견주는 경계도 구한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, injective-surjective-bijective, continuous-function, intermediate-value-theorem, derivative, derivative-rules, derivative-and-monotonicity, derivative-of-inverse-function, partial-derivative, continuously-differentiable-map, second-partial-derivatives, chain-rule-along-a-curve, exponential-function, laws-of-exponential-function, exponential-power-series, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, piecewise-c1-function, variational-functional, catenaries-through-two-points]
proof: full
sources:
  - ref: hollwieser-altarawneh-catenary
    loc: "III.A절의 식 (9)–(13)과 그 아래 문단 (p.5)"
    checked: original
    note: "출처는 현수선 하나의 넓이를 계산해 두 원판의 넓이와 같아지는 비를 수치로 구한다. (4)의 s_* 와 ρ_* 는 이 비를 정하는 수이고, 출처의 값 1.055 는 ρ_* 의 두 배, 1.211 은 cosh s_* 이다. 출처는 현수선과 두 원판의 넓이만 견주고, 이 항목은 비교 함수 S 로 다른 함수와도 견준다."
  - ref: botelho-central-fields
    loc: "2절의 장과 일반화된 힐베르트 적분, 식 (3)–(6) (pp.2–5), Theorem 2.1과 증명 (pp.5–6)"
    checked: original
    note: "한 점마다 정류함수 하나가 지나는 가족에서 기울기의 장을 만들고, 그 장으로 정한 적분이 끝값에만 달려 있다는 것으로 최소를 얻는 일반론이다. (1)–(3)은 같은 발상을 현수선의 가족에 쓴 것이다. 출처는 정류함수 하나의 가까이에서 견주고, 이 항목은 영역 W 전체에서 견준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\cosh$, $\sinh$, $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이고, $\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $L(x, y, p) = y\sqrt{1 + p^2}$과 그 정의역 $\{(x, y, p) : y > 0\}$, $s_0$과 $\rho_0 = s_0/\cosh s_0$은 [[catenaries-through-two-points|두 점을 지나는 현수선]]의 것이다. 편도함수와 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $\mathbb{R}^2$의 열린집합
$$
\begin{aligned}
W = \{(x, y) \in \mathbb{R}^2 : {} &y > 0, \\
&|x| < \rho_0\,y\}
\end{aligned}
$$
를 생각한다. 다음이 성립한다.

1. (현수선이 $W$를 한 겹으로 덮는다) $(x, y) \in W$마다
   $$
   \begin{aligned}
   x &= cs, \quad y = c\cosh s, \\
   |s| &< s_0, \quad c > 0
   \end{aligned}
   $$
   인 실수의 쌍 $(s, c)$가 정확히 하나 있다. 이것을 $s(x, y)$, $c(x, y)$로 쓰면 $s, c : W \to \mathbb{R}$는 연속미분가능하고, $s(x, y)$는 $x/y$만으로 정해지며 $x/y$에 대해 순증가이다. $c > 0$이고 $|x| < cs_0$이면 $(x, c\cosh(x/c)) \in W$이고 그 점에서 $s = x/c$이다.
2. (비교 함수) $W$에서
   $$
   S(x, y) = \frac{c^2}{2}\,(s + \sinh s\cosh s)
   $$
   로 정한 $S : W \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하고
   $$
   \begin{aligned}
   \partial_1 S &= \frac{y}{\cosh s} = c, \\
   \partial_2 S &= y\tanh s
   \end{aligned}
   $$
   이다. 여기서 $s = s(x, y)$, $c = c(x, y)$이다. 따라서 $(\partial_1 S)^2 + (\partial_2 S)^2 = y^2$이고, $p = \sinh s$로 두면 $(x, y, p)$에서 $\partial_1 S = L - pL_p$, $\partial_2 S = L_p$이다. $S(-x, y) = -S(x, y)$이고 $S(0, y) = 0$이다.
3. (비교 부등식) $a < b$이고 $\varphi \in \mathsf{PC}^1[a, b]$이며 모든 $x \in [a, b]$에서 $(x, \varphi(x)) \in W$이면
   $$
   \begin{aligned}
   &S(b, \varphi(b)) - S(a, \varphi(a)) \\
   &\quad \le \int_a^b \varphi\sqrt{1 + (\varphi')^2}
   \end{aligned}
   $$
   이다. 등호가 성립하는 것은 정확히, $c > 0$이 있어 모든 $x \in [a, b]$에서 $\varphi(x) = c\cosh(x/c)$이고 $|x| < cs_0$일 때이다.
4. (높이의 제곱의 반과 견주기) $2s_* = 1 + \exp(-2s_*)$인 실수 $s_*$가 정확히 하나 있고, $0 < s_* < s_0$이다. $\rho_* = s_*/\cosh s_*$로 두면 $\rho_* = \sqrt{2s_* - 1} < \rho_0$이고, $0.639 < s_* < 0.64$, $0.527 < \rho_* < 0.53$이다. $(x, y) \in W$에서 $S(x, y)$와 $y^2/2$의 크기는 다음과 같다.
   - (i) $|x| < \rho_*\,y$이면 $|S(x, y)| < y^2/2$이다.
   - (ii) $x = \rho_*\,y$이면 $S(x, y) = y^2/2$이다.
   - (iii) $x > \rho_*\,y$이면 $S(x, y) > y^2/2$이다.
:::

:::english
On $W=\{(x,y):y>0,\ |x|<\rho_0y\}$ the equations $x=cs$, $y=c\cosh s$ with $|s|<s_0$, $c>0$ have a unique solution $(s,c)$, depending in a $C^1$ way on $(x,y)$. The function $S=\frac{c^2}{2}(s+\sinh s\cosh s)$ is $C^2$ with $S_x=c=y/\cosh s$ and $S_y=y\tanh s$, so $|\nabla S|=y$. If $\varphi\in\mathsf{PC}^1[a,b]$ has its graph in $W$, then $S(b,\varphi(b))-S(a,\varphi(a))\le\int_a^b\varphi\sqrt{1+\varphi'^2}$, with equality iff $\varphi(x)=c\cosh(x/c)$ for some $c>0$ with $|x|<cs_0$ on $[a,b]$. Let $s_*$ be the unique solution of $2s_*=1+e^{-2s_*}$ and $\rho_*=s_*/\cosh s_*=\sqrt{2s_*-1}\approx0.5277$. Then $|S|<y^2/2$ for $|x|<\rho_*y$, $S=y^2/2$ for $x=\rho_*y$, and $S>y^2/2$ for $\rho_*y<x<\rho_0y$.
:::

## 직관

산길을 걷는 사람이 걸음마다 비용을 낸다고 합시다. 높이 $y$인 곳에서 길이 $1$을 걷는 비용이 $y$이면 전체 비용이 $\int\varphi\sqrt{1 + (\varphi')^2}$입니다. 이제 지도 위에 눈금 $S$를 그리는데, 어느 방향으로 걸어도 $S$가 길이마다 $y$보다 빨리 늘지 못하게 그립니다. 그러면 어떤 길을 걸어도 비용은 $S$가 늘어난 양 이상입니다. $S$가 가장 빨리 느는 방향으로만 걸으면 두 양이 같고, 그런 길이 가장 싼 길입니다.

이런 눈금이 있으면 길을 하나하나 견주지 않아도 됩니다. 여기서는 현수선 $y = c\cosh(x/c)$들이 가장 빨리 느는 방향을 따르도록 $S$를 만듭니다. $c$를 바꾸면 현수선이 원점을 중심으로 닮은꼴로 커지면서 부채꼴 $W$를 겹치지 않고 채우므로, 점마다 방향이 하나씩 정해집니다. $W$의 경계 $|x| = \rho_0 y$는 이 현수선들이 모두 접하는 두 반직선이고, 현수선은 거기를 지나면 서로 겹치기 시작합니다.

(4)는 현수선을 다른 길과 견주려고 준비한 것입니다. 곧장 아래로 내려가는 길의 비용은 높이의 제곱의 반만큼 듭니다. $S$가 $y^2/2$보다 작은지 큰지가 현수선이 그런 길보다 싼지 비싼지를 말해 줍니다.

## 증명

:::idea
$s/\cosh s$의 역함수로 $s$를 $x/y$의 함수로 풀고, $S$는 음함수로 미분한다. 부등식은 두 벡터 $(c, c\sinh s)$와 $(1, \varphi')$의 내적에 코시–슈바르츠 부등식을 쓴 것이다.
:::

:::hint
$x = cs$와 $y = c\cosh s$를 $x$로 편미분하면 $c_x s + cs_x = 1$, $c_x\cosh s + cs_x\sinh s = 0$이다. 이 두 식만으로 $\partial_1 S$를 정리해 보라.
:::

:::hint
(4)에서는 $(\cosh s)^2 - \sinh s\cosh s$를 지수함수로 써 보라.
:::

:::proof
"현수선 (5)"는 두 점을 지나는 현수선의 (5)이고, "쌍곡 (n)"은 쌍곡코사인과 쌍곡사인의 번호, "조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다.

**(1).** $\sigma(s) = s/\cosh s$로 둔다. $\sigma$는 홀함수이고, 현수선 (5)의 (i)에 의해 $[0, s_0]$에서 순증가이다. 도함수는
$$
\sigma'(s) = \frac{\cosh s - s\sinh s}{(\cosh s)^2}
$$
이고, $s\sinh s = \cosh s$인 양수는 $s_0$뿐이며 $s = 0$에서 분자가 $1$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $0 \le s < s_0$에서 분자는 양수이다. 분자는 짝함수이므로 $|s| < s_0$에서
$$
\begin{aligned}
\cosh s - s\sinh s > 0
\end{aligned}
$$
이다. 이것을 (가)라 하자. 따라서 $\sigma$는 $(-s_0, s_0)$에서 $(-\rho_0, \rho_0)$으로의 순증가인 전단사이고, [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 그 역함수 $\tau$는 연속미분가능하며 $\tau' = 1/(\sigma' \circ \tau)$이다. 오른쪽이 다시 연속미분가능하므로 $\tau'$도 연속미분가능하다.

$x = cs$, $y = c\cosh s$이면 $x/y = \sigma(s)$이므로 $s = \tau(x/y)$이고 $c = y/\cosh s$이다. 거꾸로 $(x, y) \in W$이면 $|x/y| < \rho_0$이므로 이 두 식으로 정한 $s$, $c$가 조건을 만족한다. 두 함수는 연속미분가능한 함수의 합성과 몫이므로 연속미분가능하다. $c > 0$, $|x| < cs_0$이고 $s = x/c$로 두면 $|x|/(c\cosh s) = |\sigma(s)| < \rho_0$이므로 $(x, c\cosh(x/c)) \in W$이다.

**(2).** 아래첨자 $x$, $y$로 $s$와 $c$의 편도함수를 쓴다. $x = cs$와 $y = c\cosh s$를 $x$로 편미분하면
$$
\begin{aligned}
c_x s + c s_x &= 1, \\
c_x\cosh s + c s_x\sinh s &= 0
\end{aligned}
$$
이다. $s + \sinh s\cosh s$의 도함수는 $1 + (\cosh s)^2 + (\sinh s)^2 = 2 + 2(\sinh s)^2$이므로
$$
\begin{aligned}
\partial_1 S &= c c_x(s + \sinh s\cosh s) \\
&\quad + c^2 s_x\bigl(1 + (\sinh s)^2\bigr) \\
&= c\,(c_x s + c s_x) \\
&\quad + c\sinh s \\
&\qquad \cdot (c_x\cosh s + c s_x\sinh s) \\
&= c
\end{aligned}
$$
이다. $y$로 편미분하면 $c_y s + c s_y = 0$, $c_y\cosh s + c s_y\sinh s = 1$이고, 같은 정리로 $\partial_2 S = c\sinh s = y\tanh s$이다. 두 편도함수가 연속미분가능하므로 $S$는 두 번 연속미분가능하다. 쌍곡 (2)에 의해
$$
c^2 + c^2(\sinh s)^2 = c^2(\cosh s)^2 = y^2
$$
이다. $p = \sinh s$이면 $\sqrt{1 + p^2} = \cosh s$이므로
$$
\begin{aligned}
L_p &= \frac{yp}{\sqrt{1 + p^2}} = y\tanh s, \\
L - pL_p &= \frac{y}{\sqrt{1 + p^2}} = \frac{y}{\cosh s}
\end{aligned}
$$
이다. $s(-x, y) = -s(x, y)$, $c(-x, y) = c(x, y)$이므로 $S(-x, y) = -S(x, y)$이고, $x = 0$이면 $s = 0$이므로 $S(0, y) = 0$이다.

**(3).** $\varphi$의 꺾인 점이 아닌 $x$에서 $s = s(x, \varphi(x))$, $c = c(x, \varphi(x))$로 쓰면, $\varphi = c\cosh s$이고 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\partial_1 S(x, \varphi) + \partial_2 S(x, \varphi)\,\varphi' \\
&\quad = c + c\sinh s\,\varphi' \\
&\quad \le \sqrt{c^2 + c^2(\sinh s)^2}\sqrt{1 + (\varphi')^2} \\
&\quad = \varphi\sqrt{1 + (\varphi')^2}
\end{aligned}
$$
이다. $c > 0$이므로 등호는 정확히 $(1, \varphi')$이 $(1, \sinh s)$의 양수배일 때, 곧 $\varphi' = \sinh s$일 때 성립한다. 양쪽을 $[a, b]$에서 적분하면 [[variational-functional|변분 문제와 범함수]]의 (5)의 (i)에 의해 왼쪽의 적분은 $S$의 끝값의 차이고, 조각 (3)의 (iii)에 의해 부등식을 얻는다.

등호가 성립한다고 하자. 조각 (4)에 의해 꺾인 점이 아닌 모든 $x$에서 $\varphi'(x) = \sinh s(x, \varphi(x))$이다. 조각 (8)의 (iii), (iv)에 의해 $x$의 함수 $s = s(x, \varphi(x))$와 $c = c(x, \varphi(x))$는 $\mathsf{PC}^1[a, b]$에 든다. 유한 개의 점을 빼고 $x = cs$와 $\varphi = c\cosh s$를 $x$로 미분하면
$$
\begin{aligned}
1 &= c's + cs', \\
\sinh s &= c'\cosh s + cs'\sinh s
\end{aligned}
$$
이다. 첫 식에 $\sinh s$를 곱해 둘째 식에서 빼면 $c'(\cosh s - s\sinh s) = 0$이고, (가)에 의해 $c' = 0$이다. 조각 (6)에 의해 $c$는 상수이고 $s = x/c$이므로 $\varphi(x) = c\cosh(x/c)$이며 $|x| = c|s| < cs_0$이다. 거꾸로 $\varphi(x) = c\cosh(x/c)$이고 $|x| < cs_0$이면 (1)에 의해 $s(x, \varphi(x)) = x/c$이고 $\varphi'(x) = \sinh(x/c)$이므로 모든 $x$에서 등호가 성립한다.

**(4).** $e(s) = 2s - 1 - \exp(-2s)$로 두면 $e'(s) = 2 + 2\exp(-2s) > 0$이므로 $e$는 순증가이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)의 급수를 $n \le 6$까지 더하고 나머지 항의 합을 $0.0014$보다 작게 어림하면 $3.595 < \exp(1.28) < 3.597$이다. $n = 7$의 항이 $0.00112$보다 작고 그 뒤로는 다음 항이 앞 항의 $0.16$배 이하이기 때문이다. 따라서 $\exp(-1.28) < 0.2782$이고 $\exp(-1.278) > \exp(-1.28) > 0.278$이므로
$$
\begin{aligned}
e(0.64) &> 0.28 - 0.2782 > 0, \\
e(0.639) &< 0.278 - 0.278 = 0
\end{aligned}
$$
이다. 사잇값 정리에 의해 $e(s_*) = 0$인 $s_*$가 정확히 하나 있고 $0.639 < s_* < 0.64$이다. $s_0 > 1.199$이므로 $s_* < s_0$이고 $\rho_* = \sigma(s_*) < \sigma(s_0) = \rho_0$이다. $\exp(-2s_*) = 2s_* - 1$이므로
$$
\begin{aligned}
&(\cosh s_*)^2 \\
&\quad = \frac{\exp(2s_*) + 2 + \exp(-2s_*)}{4} \\
&\quad = \frac{\bigl(1 + (2s_* - 1)\bigr)^2}{4(2s_* - 1)} \\
&\quad = \frac{s_*^2}{2s_* - 1}
\end{aligned}
$$
이고 $\rho_*^2 = 2s_* - 1$이다. $0.527^2 < 0.278 < \rho_*^2 < 0.28 < 0.53^2$이므로 $0.527 < \rho_* < 0.53$이다.

이제 $(x, y) \in W$에서 $y^2 = c^2(\cosh s)^2$이고 $(\cosh s)^2 - \sinh s\cosh s = \exp(-s)\cosh s = (1 + \exp(-2s))/2$이므로
$$
\begin{aligned}
S - \frac{y^2}{2} &= \frac{c^2}{2}\Bigl(s - \frac{1 + \exp(-2s)}{2}\Bigr) \\
&= \frac{c^2}{4}\,e(s)
\end{aligned}
$$
이다. 이 부호는 $s - s_*$의 부호와 같고, $\sigma$가 $(-s_0, s_0)$에서 순증가이므로 $x/y - \rho_*$의 부호와 같다. 이로부터 (ii), (iii)과, $x < \rho_*\,y$이면 $S < y^2/2$라는 것이 나온다. $x > -\rho_*\,y$이면 $(-x, y)$에 이것을 써서 $-S(x, y) < y^2/2$이므로 (i)도 성립한다.
:::

## 예시와 반례

:::example[점 하나에서 계산하기]
$(x, y) = (1/2, 1)$은 $1/2 < \rho_0$이므로 $W$의 점입니다. $s/\cosh s = 1/2$를 풀면 $s \approx 0.589$이고 $c = x/s \approx 0.848$입니다. 이것을 넣으면 $S(1/2, 1) \approx 0.477$입니다. $1/2 < \rho_*$이고, (4)의 (i)대로 $S < y^2/2 = 0.5$입니다.
:::

:::example[수평선과 견주기]
$\varphi(x) = 1$을 $[0, 1/2]$에서 생각합시다. 그래프는 $W$ 안에 있고 적분은 $1/2$입니다. (3)은 $S(1/2, 1) \le 1/2$이라고 말하고, 앞의 예의 $0.477$과 맞습니다. 상수함수는 $c\cosh(x/c)$ 꼴이 아니므로 등호는 성립하지 않습니다.
:::

:::counterexample[영역 밖의 점]
$x = \rho y$이고 $\rho > \rho_0$, $y > 0$이라 합시다. $c\cosh(x/c) = y$인 $c > 0$이 있다면 $s = x/c$로 둘 때 $s/\cosh s = \rho > \rho_0$인데, $s/\cosh s$의 최댓값은 $\rho_0$이므로 그럴 수 없습니다. $W$를 더 넓은 부채꼴로 바꾸면 현수선 $c\cosh(x/c)$가 하나도 지나지 않는 점이 생깁니다.
:::

## 확인 질문

:::check[출발하는 높이가 정해지지 않은 문제]
$\varphi \in \mathsf{PC}^1[0, b]$의 그래프가 $W$ 안에 있고 $\varphi(b) = B$라고만 하고 $\varphi(0)$은 정하지 않습니다. $\int_0^b \varphi\sqrt{1 + (\varphi')^2}$의 아래 끝을 말해 보십시오.

---

$S(0, \varphi(0)) = 0$이므로 (3)에 의해 적분은 $S(b, B)$ 이상입니다. $c = c(b, B)$로 둔 $c\cosh(x/c)$에서 등호가 성립하고, 이 함수의 그래프는 $[0, b]$에서 $W$ 안에 있으므로 $S(b, B)$가 최솟값입니다.
:::

:::check[등호의 까닭]
(3)의 부등식에서 $\varphi' = \sinh s(x, \varphi)$가 아닌 연속점이 하나라도 있으면 왜 부등호가 $<$입니까?

---

오른쪽에서 왼쪽을 뺀 피적분함수는 조각마다 연속이고 $0$ 이상이며 그 점에서 양수입니다. 적분이 $0$이면 연속인 점마다 값이 $0$이어야 하므로, 적분은 양수입니다.
:::
