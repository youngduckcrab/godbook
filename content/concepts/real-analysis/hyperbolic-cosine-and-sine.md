---
title: 쌍곡코사인과 쌍곡사인
title_en: Hyperbolic Cosine and Sine
aliases: [쌍곡코사인, 쌍곡사인, 쌍곡선 함수, cosh, sinh, hyperbolic cosine, hyperbolic sine, hyperbolic functions]
kind: definition
field: real-analysis
msc: ["26A09", "33B10"]
level: undergrad
summary: "실수 x 에서 cosh x 를 exp(x) 와 exp(−x) 의 평균으로, sinh x 를 그 차의 절반으로 정의한다. cosh x 의 제곱에서 sinh x 의 제곱을 빼면 1 이고, cosh 의 도함수는 sinh, sinh 의 도함수는 cosh 이며, 두 함수는 무한 번 미분가능하다. cosh x 는 1 이상이고 x = 0 에서만 1 이며, sinh 는 실수 전체에서 실수 전체로 가는 순증가인 전단사이다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, mathematical-induction, real-valued-function, injective-surjective-bijective, derivative, derivative-rules, chain-rule, continuously-differentiable, higher-derivative, derivative-and-monotonicity, natural-logarithm, exponential-function, laws-of-exponential-function]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.4절 11.4.4소절 Exercises, Exercise 11.4.9 앞의 정의와 Exercise 11.4.10 (p.168)"
    checked: original
    note: "출처는 Exercise 11.4.9 앞(p.168)에서 모든 복소수 z 에 대하여 sinh(z) = (e^z − e^{−z})/2, cosh(z) = (e^z + e^{−z})/2 로 정의하고, Exercise 11.4.10(p.168)에서 a) sinh(0) = 0, cosh(0) = 1, b) 실수 x 에서 sinh 의 도함수는 cosh, cosh 의 도함수는 sinh, c) 모든 실수 x 에서 cosh(x) > 0 이고 sinh 는 ℝ 에서 ℝ 로 가는 순증가인 전단사, d) cosh(x)² = 1 + sinh(x)² 을 보이라고 한다. 이 항목은 실수 위에서만 정의하고, (1)의 0 에서의 값은 a), (4)의 도함수는 b), (3)의 부호와 (6)의 전단사는 c), (2)의 항등식은 d)를 증명한 것이다. (3)의 1 ≤ cosh x 는 c)의 cosh(x) > 0 보다 강한 꼴이다. (6)의 역함수 식 ln(y + √(y² + 1)) 과 (5)의 덧셈 공식은 출처의 이 연습문제에 없다. 출처의 Exercise 11.4.9 는 sinh 와 cosh 의 멱급수를 구하라는 것이고 이 항목은 멱급수를 쓰지 않는다."
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Brief review of hyperbolic trigonometric functions, p.4; Exercises 1.1 의 5, p.8; 2.2 The Gauss Map and the Second Fundamental Form, Example 6, p.50"
    checked: original
    note: "출처(p.4)는 원 x² + y² = 1 이 (cos θ, sin θ) 로 매개화되듯 쌍곡선 x² − y² = 1 의 y축 오른쪽 부분이 (cosh t, sinh t) 로 매개화된다고 적고(Figure 1.7), cosh t = (eᵗ + e⁻ᵗ)/2, sinh t = (eᵗ − e⁻ᵗ)/2 로 정의한 뒤 tanh t = sinh t/cosh t, sech t = 1/cosh t 를 두고, cosh² t − sinh² t = 1, tanh² t + sech² t = 1, sinh′(t) = cosh t, cosh′(t) = sinh t, tanh′(t) = sech² t, sech′(t) = −tanh t sech t 가 'easy to check' 라고 적는다. 이 항목의 정의는 출처의 정의와 같고, (2)의 제곱의 차와 (4)의 두 도함수는 출처가 적은 공식이며 이 항목은 증명을 붙인다. 이 항목은 tanh 와 sech 를 두지 않는다. tanh 는 '쌍곡탄젠트와 역쌍곡함수' 항목에 있다. 직관 절에서 점 (cosh x, sinh x) 가 쌍곡선 a² − b² = 1 의 오른쪽 가지에 있다는 것은 출처의 이 문단과 Figure 1.7 의 그림과 같은 말이다. Exercises 1.1 의 5(p.8)는 현수선 (t, cosh t) 의 호의 길이가 sinh b 임을 보이고 (b)에서 'Find the inverse of sinh by using the quadratic formula' 라는 힌트로 호의 길이 매개화를 구하게 한다. (6)의 역함수 식이 그 힌트의 계산과 같은 발상이다. 2.2절 Example 6(p.50)은 안장 곡면의 곡률선을 구하며 'sinh(x + y) = sinh x cosh y + cosh x sinh y' 를 쓴다. (5)의 덧셈 공식의 sinh 쪽과 같은 식이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
실수의 지수함수 $\exp : \mathbb{R} \to \mathbb{R}_{>0}$는 [[exponential-function]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. 실함수, 그 합과 상수배, 값으로 정한 함수는 [[real-valued-function]]의 것이고, 실수의 거듭제곱은 [[power-of-a-real-number]], 제곱근 $\sqrt{a}$는 [[square-root-exists]], 절댓값은 [[absolute-value]]의 것이다. 미분가능, 미분계수, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]], 무한 번 미분가능과 $k$계 도함수 $f^{(k)}$는 [[higher-derivative|고계 도함수]], 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]], 전단사는 [[injective-surjective-bijective|단사·전사·전단사]]의 것이다.

**쌍곡코사인과 쌍곡사인.** 실수 $x$에서
$$
\begin{aligned}
\cosh x &= \frac{\exp(x) + \exp(-x)}{2}, \\
\sinh x &= \frac{\exp(x) - \exp(-x)}{2}
\end{aligned}
$$
로 정한다. 두 값은 실수이므로 [[real-valued-function|실함수]]의 (1)에 의해 이렇게 정한 실함수 $\cosh : \mathbb{R} \to \mathbb{R}$와 $\sinh : \mathbb{R} \to \mathbb{R}$가 있다. $\cosh$를 **쌍곡코사인**(hyperbolic cosine), $\sinh$를 **쌍곡사인**(hyperbolic sine)이라 한다. 인수가 글자 하나나 수 하나가 아니면 $\cosh(x + y)$, $\sinh(-x)$처럼 괄호를 치고, 값의 거듭제곱은 $(\cosh x)^2$처럼 괄호를 쳐서 쓴다. 이 사이트는 쌍곡코사인과 쌍곡사인을 실수 위에서만 정의한다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. ($0$에서의 값, 짝과 홀) $\cosh 0 = 1$이고 $\sinh 0 = 0$이다. $\cosh(-x) = \cosh x$이고 $\sinh(-x) = -\sinh x$이다.
2. (지수함수와의 관계와 제곱의 차) $\cosh x + \sinh x = \exp(x)$이고 $\cosh x - \sinh x = \exp(-x)$이다. 따라서
   $$
   (\cosh x)^2 - (\sinh x)^2 = 1
   $$
   이다.
3. (부호와 크기)
   - (i) $1 \le \cosh x$이고, $\cosh x = 1$인 것은 정확히 $x = 0$일 때이다.
   - (ii) $0 < \sinh x$인 것은 정확히 $0 < x$일 때이고, $\sinh x < 0$인 것은 정확히 $x < 0$일 때이다.
   - (iii) $|\sinh x| < \cosh x$이다.
4. (도함수) $\cosh$와 $\sinh$는 미분가능한 함수이고 $\cosh' = \sinh$, $\sinh' = \cosh$이다. 두 함수는 연속미분가능하고 무한 번 미분가능하며, $0$ 이상인 모든 정수 $k$에서 $\cosh^{(2k)} = \cosh$, $\cosh^{(2k+1)} = \sinh$, $\sinh^{(2k)} = \sinh$, $\sinh^{(2k+1)} = \cosh$이다.
5. (덧셈 공식)
   $$
   \begin{aligned}
   \cosh(x + y) &= \cosh x \cosh y \\
   &\quad + \sinh x \sinh y, \\
   \sinh(x + y) &= \sinh x \cosh y \\
   &\quad + \cosh x \sinh y
   \end{aligned}
   $$
   이다.
6. (쌍곡사인은 전단사) $\sinh$는 순증가이고 $\sinh : \mathbb{R} \to \mathbb{R}$는 전단사이다. 모든 실수 $y$에서 $0 < y + \sqrt{y^2 + 1}$이고, $\sinh x = y$인 실수 $x$는 정확히 하나이며 그것은 $\ln\bigl(y + \sqrt{y^2 + 1}\bigr)$이다.
:::

:::english
The real exponential function $\exp : \mathbb{R} \to \mathbb{R}_{>0}$ and the natural logarithm $\ln$ are those of their entries. Real-valued functions, their sums and scalar multiples, and functions defined by their values are those of their entry; powers of real numbers, the square root $\sqrt{a}$, and absolute values are those of their entries. Differentiability, derivatives at a point, differentiable functions and derivative functions, continuous differentiability, infinite differentiability and the $k$th derivative $f^{(k)}$, strictly increasing functions, and bijections are those of their entries.

**Hyperbolic cosine and sine.** For a real number $x$, set
$$
\begin{aligned}
\cosh x &= \frac{\exp(x) + \exp(-x)}{2}, \\
\sinh x &= \frac{\exp(x) - \exp(-x)}{2}.
\end{aligned}
$$
Both values are real numbers, so this defines real-valued functions $\cosh : \mathbb{R} \to \mathbb{R}$ and $\sinh : \mathbb{R} \to \mathbb{R}$. The function $\cosh$ is called the **hyperbolic cosine** and $\sinh$ the **hyperbolic sine**. When the argument is not a single letter or a single number, we use parentheses, as in $\cosh(x + y)$ and $\sinh(-x)$, and powers of values are written with parentheses, as in $(\cosh x)^2$. This site defines the hyperbolic cosine and sine only on the real numbers.

The following hold. Below, $x$ and $y$ are real numbers.

1. (Values at $0$, even and odd) $\cosh 0 = 1$ and $\sinh 0 = 0$. Also $\cosh(-x) = \cosh x$ and $\sinh(-x) = -\sinh x$.
2. (Relation to the exponential function and the difference of squares) $\cosh x + \sinh x = \exp(x)$ and $\cosh x - \sinh x = \exp(-x)$. Hence
   $$
   (\cosh x)^2 - (\sinh x)^2 = 1.
   $$
3. (Signs and sizes)
   - (i) $1 \le \cosh x$, and $\cosh x = 1$ if and only if $x = 0$.
   - (ii) $0 < \sinh x$ if and only if $0 < x$, and $\sinh x < 0$ if and only if $x < 0$.
   - (iii) $|\sinh x| < \cosh x$.
4. (Derivatives) $\cosh$ and $\sinh$ are differentiable functions with $\cosh' = \sinh$ and $\sinh' = \cosh$. Both functions are continuously differentiable and infinitely differentiable, and for every integer $k \ge 0$ we have $\cosh^{(2k)} = \cosh$, $\cosh^{(2k+1)} = \sinh$, $\sinh^{(2k)} = \sinh$, and $\sinh^{(2k+1)} = \cosh$.
5. (Addition formulas)
   $$
   \begin{aligned}
   \cosh(x + y) &= \cosh x \cosh y \\
   &\quad + \sinh x \sinh y, \\
   \sinh(x + y) &= \sinh x \cosh y \\
   &\quad + \cosh x \sinh y.
   \end{aligned}
   $$
6. (The hyperbolic sine is a bijection) $\sinh$ is strictly increasing and $\sinh : \mathbb{R} \to \mathbb{R}$ is a bijection. For every real number $y$ we have $0 < y + \sqrt{y^2 + 1}$, and there is exactly one real number $x$ with $\sinh x = y$, namely $\ln\bigl(y + \sqrt{y^2 + 1}\bigr)$.
:::

## 직관

코사인과 사인이 $\exp(iy)$의 두 좌표였다면, 쌍곡코사인과 쌍곡사인은 실수의 $\exp(x)$와 $\exp(-x)$를 더하고 빼서 반으로 나눈 것입니다. 어떤 실함수든 짝인 부분과 홀인 부분의 합으로 쓸 수 있는데, $\exp$를 그렇게 나눈 두 조각이 바로 $\cosh$와 $\sinh$입니다((1)과 (2)의 첫 등식).

두 조각을 곱하면 $\exp(x)\exp(-x) = 1$이 남으므로 $(\cosh x)^2 - (\sinh x)^2 = 1$입니다. 그래서 점 $(\cosh x, \sinh x)$는 원 $a^2 + b^2 = 1$이 아니라 쌍곡선 $a^2 - b^2 = 1$ 위에 있고, (3)의 (i)에 의해 그 가운데 $a \ge 1$인 오른쪽 가지에 있습니다. 코사인과 사인의 공식과 닮은 공식이 많지만 부호가 다른 곳이 있습니다. $(\cosh x)^2$과 $(\sinh x)^2$은 더하는 대신 빼고, 도함수는 $\cosh' = \sinh$로 부호가 바뀌지 않습니다(코사인은 $\cos' = -\sin$).

$\cosh$는 짝함수여서 $x$와 $-x$에서 같은 값을 가지므로 실수 전체에서 단사가 아닙니다. $\sinh$는 도함수 $\cosh$가 늘 $1$ 이상이어서 줄곧 늘어나고, 값이 $\pm\infty$ 쪽으로 한없이 커지므로 모든 실수를 꼭 한 번씩 지납니다. $\sinh x = y$를 $\exp(x)$에 대한 이차방정식으로 풀면 (6)의 식이 나옵니다.

## 성질의 증명

:::proof
"지수 (2)"처럼 쓴 것은 [[exponential-function]]의 번호이고, "지수 법칙 (1)"은 [[laws-of-exponential-function|지수함수의 성질]], "로그 (2)"는 [[natural-logarithm]], "고계 (4)"는 [[higher-derivative|고계 도함수]]의 번호이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]에 의한다. 아래에서 $A = \exp(x)$, $A' = \exp(-x)$로 둔다. 지수 (1)에 의해 $0 < A$, $0 < A'$이고, 지수 (5)에 의해 $AA' = 1$이다.

**1의 증명.** 지수 (1)에 의해 $\exp(0) = 1$이므로 $\cosh 0 = (1 + 1)/2 = 1$, $\sinh 0 = (1 - 1)/2 = 0$이다. $-(-x) = x$이므로 $\cosh(-x) = (A' + A)/2 = \cosh x$이고 $\sinh(-x) = (A' - A)/2 = -\sinh x$이다.

**2의 증명.** $\cosh x + \sinh x = (A + A' + A - A')/2 = A$이고 $\cosh x - \sinh x = (A + A' - A + A')/2 = A'$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $(\cosh x)^2 - (\sinh x)^2 = (\cosh x + \sinh x)(\cosh x - \sinh x) = AA' = 1$이다.

**3의 증명.** (iii) (2)에 의해 $\cosh x - \sinh x = A' > 0$이고 $\cosh x + \sinh x = A > 0$이므로 $-\cosh x < \sinh x < \cosh x$이고, [[absolute-value]]의 (7)에 의해 이것은 $|\sinh x| < \cosh x$와 같다.

(ii) 지수 (2)에 의해 $\exp$는 순증가이다. $0 < \sinh x$인 것은 정확히 $A' < A$, 곧 $\exp(-x) < \exp(x)$일 때이고, 이것은 정확히 $-x < x$, 곧 $0 < x$일 때이다. 같은 방법으로 $\sinh x < 0$인 것은 정확히 $x < -x$, 곧 $x < 0$일 때이다.

(i) $c = \cosh x$, $s = \sinh x$로 두자. $0 < A$, $0 < A'$이므로 $0 < c$이다. (2)에 의해 $cc = 1 + ss$이고 $0 \le ss$이므로 $1 \le cc$이다. $c < 1$이라면 $0 < c$이므로 $cc < c \cdot 1 < 1$이 되어 어긋나므로 $1 \le c$이다. $c = 1$이면 $ss = 0$이므로 $s = 0$이고, (ii)에 의해 $0 < x$도 $x < 0$도 아니므로 $x = 0$이다. 거꾸로 $x = 0$이면 (1)에 의해 $c = 1$이다.

**4의 증명.** $x$에서의 값이 $-x$인 함수 $g : \mathbb{R} \to \mathbb{R}$는 [[derivative]]의 (1)에 의해 미분가능하고 모든 $x$에서 $g'(x) = -1$이다. 지수 (3)에 의해 $\exp$는 미분가능하고 $\exp' = \exp$이므로, [[chain-rule|연쇄 법칙]]의 (2)에 의해 $x$에서의 값이 $\exp(-x)$인 함수 $\exp \circ g$는 미분가능하고 그 $x$에서의 미분계수는 $\exp(-x) \cdot (-1) = -\exp(-x)$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $\cosh = \tfrac{1}{2}(\exp + \exp \circ g)$와 $\sinh = \tfrac{1}{2}(\exp - \exp \circ g)$는 미분가능하고
$$
\begin{aligned}
\cosh'(x) &= \tfrac{1}{2}\bigl(\exp(x) - \exp(-x)\bigr) \\
&= \sinh x, \\
\sinh'(x) &= \tfrac{1}{2}\bigl(\exp(x) + \exp(-x)\bigr) \\
&= \cosh x
\end{aligned}
$$
이다.

$0$ 이상인 정수 $n$에 대하여 $P(n)$을 "$\cosh$와 $\sinh$는 $n$번 미분가능하고, $n$이 짝수이면 $\cosh^{(n)} = \cosh$, $\sinh^{(n)} = \sinh$이며, $n$이 홀수이면 $\cosh^{(n)} = \sinh$, $\sinh^{(n)} = \cosh$이다"라 하자. 고계 (1)에 의해 $f^{(0)} = f$이므로 $P(0)$이 성립한다. $P(n)$이 성립한다고 하자. $\cosh$는 미분가능하고 $\cosh' = \sinh$는 $n$번 미분가능하므로, 고계 (4)에 의해 $\cosh$는 $n + 1$번 미분가능하고 $\cosh^{(n+1)} = (\cosh')^{(n)} = \sinh^{(n)}$이다. 같은 방법으로 $\sinh$는 $n + 1$번 미분가능하고 $\sinh^{(n+1)} = \cosh^{(n)}$이다. $P(n)$에 의해 $n + 1$이 홀수이면($n$이 짝수이면) $\cosh^{(n+1)} = \sinh$, $\sinh^{(n+1)} = \cosh$이고, $n + 1$이 짝수이면 $\cosh^{(n+1)} = \cosh$, $\sinh^{(n+1)} = \sinh$이다. 그래서 $P(n + 1)$이 성립한다. 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]에 의해 $0$ 이상인 모든 정수 $n$에서 $P(n)$이 성립하고, $\cosh$와 $\sinh$는 무한 번 미분가능하며 $n = 2k$, $n = 2k + 1$로 두면 진술의 등식이 나온다. $\cosh$와 $\sinh$는 $2$번 미분가능하므로 고계 (7)에 의해 $\cosh' = \sinh$와 $\sinh' = \cosh$는 연속함수이고, 따라서 $\cosh$와 $\sinh$는 연속미분가능하다.

**5의 증명.** $B = \exp(y)$, $B' = \exp(-y)$로 두면 지수 법칙 (1)에 의해 $AB = \exp(x + y)$이고 $A'B' = \exp(-x - y) = \exp(-(x + y))$이다. 전개하면
$$
\begin{aligned}
&\cosh x \cosh y + \sinh x \sinh y \\
&\quad = \tfrac{1}{4}\bigl((A + A')(B + B') \\
&\qquad + (A - A')(B - B')\bigr) \\
&\quad = \tfrac{1}{2}(AB + A'B') = \cosh(x + y)
\end{aligned}
$$
이고, 같은 방법으로
$$
\begin{aligned}
&\sinh x \cosh y + \cosh x \sinh y \\
&\quad = \tfrac{1}{4}\bigl((A - A')(B + B') \\
&\qquad + (A + A')(B - B')\bigr) \\
&\quad = \tfrac{1}{2}(AB - A'B') = \sinh(x + y)
\end{aligned}
$$
이다.

**6의 증명.** (4)에 의해 $\sinh' = \cosh$이고 (3)의 (i)에 의해 모든 $x$에서 $0 < 1 \le \cosh x$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\sinh$는 순증가이고 따라서 단사이다.

$y$가 실수이고 $s = \sqrt{y^2 + 1}$이라 하자. $y^2 < y^2 + 1$이므로 [[square-root-exists|제곱근]]의 (2)에 의해 $\sqrt{y^2} < s$이고, 같은 곳의 $\sqrt{aa} = a$를 $a = |y|$에 쓰면 $\sqrt{y^2} = \sqrt{|y|\,|y|} = |y|$이다([[absolute-value]]의 (5)). $-y \le |y| < s$이므로 $a_y = y + s$는 $0 < a_y$이다. $(s + y)(s - y) = s^2 - y^2 = 1$이므로 $a_y^{-1} = s - y$이다. $x = \ln a_y$로 두면 지수 (1)에 의해 $\exp(x) = a_y$이고, 지수 법칙 (2)에 의해 $\exp(-x) = a_y^{-1} = s - y$이다. 그러므로 $\sinh x = \bigl((y + s) - (s - y)\bigr)/2 = y$이다. 따라서 $\sinh : \mathbb{R} \to \mathbb{R}$는 전사이고, 단사이므로 전단사이다. $\sinh x' = y$인 실수 $x'$은 단사성에 의해 이 $x$뿐이다. $\blacksquare$
:::

## 예시와 반례

:::example[x = ln 2 에서의 값]
$x = \ln 2$이면 [[exponential-function]]의 (1)에 의해 $\exp(x) = 2$이고 [[laws-of-exponential-function|지수함수의 성질]]의 (2)에 의해 $\exp(-x) = 1/2$이다. 그래서
$$
\begin{aligned}
\cosh(\ln 2) &= (2 + 1/2)/2 = 5/4, \\
\sinh(\ln 2) &= (2 - 1/2)/2 = 3/4
\end{aligned}
$$
이다. $(5/4)^2 - (3/4)^2 = 25/16 - 9/16 = 1$이어서 (2)와 맞고, $3/4 < 5/4$여서 (3)의 (iii)과 맞는다. (6)의 식으로 거꾸로 풀면 $3/4 + \sqrt{9/16 + 1} = 3/4 + 5/4 = 2$이므로 $\sinh x = 3/4$인 실수는 $\ln 2$뿐이다.
:::

:::counterexample[x = ln 2 에서 (cosh x)² + (sinh x)² 은 1 이 아니다]
코사인과 사인의 $(\cos x)^2 + (\sin x)^2 = 1$을 그대로 옮기면 틀린다. 위 예의 값으로 $(\cosh(\ln 2))^2 + (\sinh(\ln 2))^2 = 25/16 + 9/16 = 17/8$이고, 이것은 $1$이 아니다. 실제로 (2)와 (3)의 (i)에 의해 $(\cosh x)^2 + (\sinh x)^2 = 1 + 2(\sinh x)^2$이고, 이것이 $1$인 것은 정확히 $\sinh x = 0$, 곧 $x = 0$일 때뿐이다.
:::

:::counterexample[cosh 는 1 과 −1 에서 같은 값을 갖는다]
(1)에 의해 $\cosh(-1) = \cosh 1$이고 $-1 \ne 1$이므로 $\cosh : \mathbb{R} \to \mathbb{R}$는 단사가 아니다. (6)이 $\sinh$에 대해 말하는 전단사는 $\cosh$에는 성립하지 않는다. 또 (3)의 (i)에 의해 $\cosh$는 $1$보다 작은 값을 갖지 않으므로 전사도 아니다.
:::

## 확인 질문

:::check[$\cosh(\ln 3)$은 무엇인가?]
$\exp(\ln 3) = 3$, $\exp(-\ln 3) = 1/3$이므로 $(3 + 1/3)/2 = 5/3$입니다.
:::

:::check[$\cosh(2x)$를 $\cosh x$만으로 쓰면 무엇인가?]
(5)에서 $y = x$로 두면 $\cosh(2x) = (\cosh x)^2 + (\sinh x)^2$이고, (2)에 의해 $(\sinh x)^2 = (\cosh x)^2 - 1$이므로 $\cosh(2x) = 2(\cosh x)^2 - 1$입니다.
:::
