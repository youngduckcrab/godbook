---
title: 조화함수와 정칙함수
title_en: Harmonic Functions and Holomorphic Functions
aliases: [정칙함수의 실수부, real parts of holomorphic functions, composition of harmonic and holomorphic functions]
kind: theorem
field: complex-analysis
msc: ["30", "31"]
level: undergrad
summary: "정칙함수의 실수부와 허수부는 조화함수이고, 조화함수는 정의역에 드는 원판마다 그 위에서 정칙함수의 실수부이다. 그래서 조화함수는 몇 번이든 연속미분가능하고, 정칙함수와 합성해도 조화함수이며, 0 이 되지 않는 정칙함수 f 에서 ln|f| 는 조화함수이다."
requires: [complex-number, complex-field, complex-plane-as-metric-space, open-set-in-metric-space, modulus-of-complex-number, continuous-map, continuity-in-metric-spaces, continuity-of-complex-operations, complex-derivative, complex-derivative-rules, cauchy-riemann-equations, holomorphic-derivatives-and-cauchy-estimates, primitive-and-path-integral, star-shaped-open-set, cauchy-theorem-for-star-shaped-sets, simply-connected-space, holomorphic-logarithm-and-roots, addition-law-of-complex-exponential, exponential-function, natural-logarithm, principal-logarithm, plane-and-complex-plane, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, mean-value-property-of-harmonic-functions, biholomorphic-function, elementary-biholomorphic-maps]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.1.1절 Real and imaginary parts of holomorphic functions, Definition 7.1.1 과 그 뒤의 글 (p.165–166), Proposition 7.1.2 (p.166), Proposition 7.1.3, Proposition 7.1.4, Proposition 7.1.7 앞의 글 (p.167), Proposition 7.1.7, Exercise 7.1.1, Exercise 7.1.2, Exercise 7.1.4, Exercise 7.1.6 (p.168); 2.1절, Exercise 2.1.6 (p.29)"
    checked: original
    note: "출처는 열린집합 U ⊂ ℂ 위의 함수로 조화함수를 정의하고(Definition 7.1.1), 이 항목은 ℝ² 위에서 이미 정한 조화함수를 ℂ 로 옮긴다. 조화함수가 국소적으로 정칙함수의 실수부라는 것은 Proposition 7.1.3 의 (i)이고, 출처는 f 의 z 에 대한 비르팅거 도함수가 정칙이라는 것에서 원시함수를 얻어 정칙함수와 정칙함수의 켤레의 합으로 쓰는 길로 간다. 이 항목의 u_x − i u_y 는 그 비르팅거 도함수의 2 배이고, 원시함수의 허수부를 써서 코시–리만 방정식으로 마친다. 무한 번 미분가능은 Proposition 7.1.4, (6)은 Proposition 7.1.7 이고 출처는 그 증명을 Exercise 7.1.1 로 둔다. (5)는 Exercise 7.1.4 의 a)와 b)이다. 출처는 상수가 아닌 정칙함수의 절댓값 |f| 는 조화함수가 아니지만 log|f| 는 f 가 0 이 아닌 곳에서 조화함수라고 적고(p.167), Exercise 7.1.6 은 |f|² 이 조화함수이면 f 가 상수임을 보이라고 한다. 반례 '로그를 씌우지 않은 절댓값' 과 겹친다. Exercise 7.1.2 는 xy 와 arctan(y/x) 를 비롯한 네 함수가 조화함수임을 확인하고 조화켤레를 구하는 문제이다. Exercise 2.1.6 은 두 번 연속미분가능을 가정하고 실수부와 허수부가 라플라스 방정식을 만족함을 보이는 문제이다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Definition and Basic Properties 절, 정의와 Example exam_xyharmonic, Example exam_excosyharmonic, Proposition reimharmonic 과 증명, source/sec_defharmonic.ptx:9–82; Theorem harmonictoholomorphic 의 증명과 그 뒤의 글, 같은 파일:143–223; Corollary cor_harmonicinfdiff 와 증명, 같은 파일:354–376; 같은 장의 연습문제, source/exercises-chap6.ptx:4–28, 74–81, 99–109, 110–153"
    checked: original
    note: "출처는 영역 위의 함수에 조화함수를 정의한다. (2)는 Proposition reimharmonic 이고, 출처의 증명은 코시–리만 방정식을 한 번 더 미분하고 혼합 편도함수의 대칭을 쓴다. 이 항목은 f 의 둘째 도함수로 바로 쓴다. u_x − i u_y 가 정칙이라는 것은 Theorem harmonictoholomorphic 의 증명 안에 있고, 영역이 단일연결인지와 상관없이 그렇다는 것을 그 뒤의 글이 적는다. 무한 번 미분가능은 Corollary cor_harmonicinfdiff 이다. 연습문제의 74–81행이 (6), 99–109행이 (5)의 앞부분(출처는 정의역이 f 의 상인 경우)이다. 4–10행은 조화함수의 편도함수가 조화함수라는 것으로 (4)의 (iii)과 겹치고, 21–28행은 두 조화함수의 곱이 조화함수가 아닌 예를 묻는 문제로 반례 '합성의 순서를 바꾸면' 과 겹친다. 110–153행의 문제에 r² cos(2φ) 가 조화함수임을 보이고 일반화하라는 물음이 있어 예시 '세제곱의 실수부' 와 겹친다."
  - ref: mathlib4-complex-analysis
    loc: "HarmonicAt.differentiableAt_complex_partial, Mathlib/Analysis/Complex/Harmonic/Analytic.lean:32–56; InnerProductSpace.HarmonicOnNhd.exists_analyticOnNhd_ball_re_eq, 같은 파일:71–101"
    checked: original
    note: "앞의 정리는 조화함수 f 에서 두 편도함수로 만든 ∂f/∂1 − I · ∂f/∂I 가 복소 미분가능하다는 것으로 (3)의 한 방향이고, 뒤의 정리는 열린 공 위의 조화함수가 그 공 위의 정칙함수의 실수부라는 것으로 (4)의 (i)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(p, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 함수 $g : G \to \mathbb{R}$의 편도함수 $g_x$, $g_y$는 [[cauchy-riemann-equations|코시–리만 방정식]], 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 전단사 $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, $\varpi(x) = x_1 + x_2 i$이다. $\mathbb{R}^2$의 열린집합 위의 실숫값 함수의 편도함수 $\partial_1$, $\partial_2$는 [[partial-derivative|편도함수와 방향 미분계수]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $\mathbb{R}^2$의 열린집합 위의 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, 두 번 연속미분가능은 $2$번 연속미분가능과 같은 말이다(그 항목의 (1)의 (iii)). 자연로그 $\ln$은 [[natural-logarithm]]의 것이다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이다. $G$는 공집합이어도 되고 영역이 아니어도 된다. $\varpi^{-1}(G) = \{x \in \mathbb{R}^2 : \varpi(x) \in G\}$는 $\mathbb{R}^2$의 열린집합이다. 함수 $u : G \to \mathbb{R}$에 대하여 $x$에서의 값이 $u(\varpi(x))$인 함수 $\varpi^{-1}(G) \to \mathbb{R}$를 $u \circ \varpi$로 쓴다.

**복소평면의 열린집합 위의 조화함수.** $u : G \to \mathbb{R}$가 $G$ 위의 **조화함수**(harmonic function)인 것은 정확히 $u \circ \varpi$가 $\varpi^{-1}(G)$ 위의 조화함수일 때이다. $0$ 이상인 정수 $k$에 대하여 $u$가 $k$번 연속미분가능하다는 것은 $u \circ \varpi$가 $k$번 연속미분가능하다는 뜻이고, 두 번 연속미분가능도 같다.

다음이 성립한다. 아래에서 $u : G \to \mathbb{R}$이다.

1. (편도함수로 말하기)
   - (i) $z \in G$이고 $x = \varpi^{-1}(z)$라 하자. $u_x(z)$가 있는 것은 정확히 $\partial_1(u \circ \varpi)(x)$가 있을 때이고 그때 둘은 같다. $u_y(z)$와 $\partial_2(u \circ \varpi)(x)$도 그렇다. 또 $u$가 연속인 것은 정확히 $u \circ \varpi$가 연속일 때이다.
   - (ii) $u$가 두 번 연속미분가능한 것은 정확히, $G$의 모든 점에서 $u_x$, $u_y$와 이 두 함수의 편도함수 $u_{xx} = (u_x)_x$, $u_{xy} = (u_x)_y$, $u_{yx} = (u_y)_x$, $u_{yy} = (u_y)_y$가 있고 $u$와 이 여섯 함수가 모두 연속일 때이다. 이때 $u_{xy} = u_{yx}$이다. $u$가 조화함수인 것은 정확히, 여기에 더해 $G$의 모든 점에서 $u_{xx} + u_{yy} = 0$일 때이다.
   - (iii) (국소성) $u$가 조화함수이고 $V \subseteq G$가 열린집합이면 제한 $u|_V$는 $V$ 위의 조화함수이다. 거꾸로 $G$의 모든 점 $p$에 대하여, $B(p, r) \subseteq G$이고 $u|_{B(p, r)}$이 $B(p, r)$ 위의 조화함수인 양수 $r$이 있으면 $u$는 조화함수이다.
2. (**정칙함수의 실수부와 허수부**) $f : G \to \mathbb{C}$가 정칙함수이면 $\operatorname{Re} f$와 $\operatorname{Im} f$는 $G$ 위의 조화함수이고, $0$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능하다.
3. (**조화함수가 만드는 정칙함수**) $u$가 두 번 연속미분가능하다고 하고, $z \in G$에서의 값이
   $$
   g(z) = u_x(z) - u_y(z)\, i
   $$
   인 함수 $g : G \to \mathbb{C}$를 생각하자. $u$가 조화함수인 것은 정확히 $g$가 정칙함수일 때이다. 이때 $g' = u_{xx} - u_{xy}\, i$이다. 또 $f : G \to \mathbb{C}$가 정칙함수이고 $\operatorname{Re} f = u$이면 $f' = g$이다.
4. (**국소적으로 정칙함수의 실수부**)
   - (i) $u$가 조화함수이고 $B(p, r) \subseteq G$이면, $B(p, r)$의 모든 $z$에서 $\operatorname{Re} h(z) = u(z)$인 정칙함수 $h : B(p, r) \to \mathbb{C}$가 있다.
   - (ii) $u$가 조화함수인 것은 정확히, $G$의 모든 점 $p$에 대하여, $B(p, r) \subseteq G$인 양수 $r$과 $B(p, r)$의 모든 $z$에서 $\operatorname{Re} h(z) = u(z)$인 정칙함수 $h : B(p, r) \to \mathbb{C}$가 있을 때이다.
   - (iii) $u$가 조화함수이면 $u$는 $0$ 이상인 모든 정수 $k$에서 $k$번 연속미분가능하고, $u_x$와 $u_y$도 $G$ 위의 조화함수이다.
5. (**정칙함수와의 합성**) $H$가 $\mathbb{C}$의 열린집합이고 $f : G \to \mathbb{C}$가 값이 모두 $H$에 드는 정칙함수라 하자. $w : H \to \mathbb{R}$가 $H$ 위의 조화함수이면, $z$에서의 값이 $w(f(z))$인 함수 $w \circ f : G \to \mathbb{R}$는 $G$ 위의 조화함수이다. $f$가 $G$에서 $H$로의 쌍정칙 함수이고 $w : H \to \mathbb{R}$가 함수이면, $w$가 $H$ 위의 조화함수인 것은 정확히 $w \circ f$가 $G$ 위의 조화함수일 때이다.
6. (**절댓값의 로그**) $f : G \to \mathbb{C}$가 정칙함수이고 값이 모두 $0$이 아니면, $z$에서의 값이 $\ln |f(z)|$인 함수는 $G$ 위의 조화함수이다. 특히 복소수 $a$에 대하여 $z$에서의 값이 $\ln |z - a|$인 함수는 $\mathbb{C} - \{a\}$ 위의 조화함수이다.
:::

:::english
Let $G$ be an open subset of $\mathbb{C}$. It may be empty, and it need not be a region. For a function $u : G \to \mathbb{R}$ write $u \circ \varpi$ for the function $\varpi^{-1}(G) \to \mathbb{R}$ whose value at $x$ is $u(\varpi(x))$, where $\varpi(x) = x_1 + x_2 i$.

**Harmonic functions on open subsets of the complex plane.** A function $u : G \to \mathbb{R}$ is a **harmonic function** on $G$ if and only if $u \circ \varpi$ is a harmonic function on $\varpi^{-1}(G)$. For an integer $k \ge 0$, $u$ is said to be $k$ times continuously differentiable if $u \circ \varpi$ is, and likewise for twice continuously differentiable.

The following hold. Here $u : G \to \mathbb{R}$.

1. (In terms of partial derivatives)
   - (i) Let $z \in G$ and $x = \varpi^{-1}(z)$. Then $u_x(z)$ exists if and only if $\partial_1(u \circ \varpi)(x)$ exists, and then they are equal. The same holds for $u_y(z)$ and $\partial_2(u \circ \varpi)(x)$. Moreover $u$ is continuous if and only if $u \circ \varpi$ is.
   - (ii) $u$ is twice continuously differentiable if and only if $u_x$, $u_y$ and the partial derivatives $u_{xx} = (u_x)_x$, $u_{xy} = (u_x)_y$, $u_{yx} = (u_y)_x$, $u_{yy} = (u_y)_y$ of these two functions exist at every point of $G$, and $u$ and these six functions are all continuous. In that case $u_{xy} = u_{yx}$. The function $u$ is harmonic if and only if, in addition, $u_{xx} + u_{yy} = 0$ at every point of $G$.
   - (iii) (Locality) If $u$ is harmonic and $V \subseteq G$ is open, then the restriction $u|_V$ is harmonic on $V$. Conversely, if for every point $p$ of $G$ there is a positive number $r$ such that $B(p, r) \subseteq G$ and $u|_{B(p, r)}$ is harmonic on $B(p, r)$, then $u$ is harmonic.
2. (**Real and imaginary parts of holomorphic functions**) If $f : G \to \mathbb{C}$ is holomorphic, then $\operatorname{Re} f$ and $\operatorname{Im} f$ are harmonic on $G$, and they are $k$ times continuously differentiable for every integer $k \ge 0$.
3. (**The holomorphic function made from a harmonic function**) Let $u$ be twice continuously differentiable, and consider the function $g : G \to \mathbb{C}$ with
   $$
   g(z) = u_x(z) - u_y(z)\, i .
   $$
   Then $u$ is harmonic if and only if $g$ is holomorphic. In that case $g' = u_{xx} - u_{xy}\, i$. Moreover, if $f : G \to \mathbb{C}$ is holomorphic and $\operatorname{Re} f = u$, then $f' = g$.
4. (**Locally the real part of a holomorphic function**)
   - (i) If $u$ is harmonic and $B(p, r) \subseteq G$, then there is a holomorphic function $h : B(p, r) \to \mathbb{C}$ with $\operatorname{Re} h(z) = u(z)$ for all $z \in B(p, r)$.
   - (ii) $u$ is harmonic if and only if for every point $p$ of $G$ there are a positive number $r$ with $B(p, r) \subseteq G$ and a holomorphic function $h : B(p, r) \to \mathbb{C}$ with $\operatorname{Re} h(z) = u(z)$ for all $z \in B(p, r)$.
   - (iii) If $u$ is harmonic, then $u$ is $k$ times continuously differentiable for every integer $k \ge 0$, and $u_x$ and $u_y$ are also harmonic on $G$.
5. (**Composition with holomorphic functions**) Let $H$ be an open subset of $\mathbb{C}$ and $f : G \to \mathbb{C}$ a holomorphic function all of whose values lie in $H$. If $w : H \to \mathbb{R}$ is harmonic on $H$, then the function $w \circ f : G \to \mathbb{R}$ with value $w(f(z))$ at $z$ is harmonic on $G$. If $f$ is a biholomorphic function from $G$ to $H$ and $w : H \to \mathbb{R}$ is a function, then $w$ is harmonic on $H$ if and only if $w \circ f$ is harmonic on $G$.
6. (**Logarithm of the absolute value**) If $f : G \to \mathbb{C}$ is holomorphic and never zero, then the function with value $\ln |f(z)|$ at $z$ is harmonic on $G$. In particular, for a complex number $a$ the function with value $\ln |z - a|$ at $z$ is harmonic on $\mathbb{C} - \{a\}$.
:::

## 직관

조화함수는 라플라스 방정식 $u_{xx} + u_{yy} = 0$을 만족하는 실숫값 함수입니다. 이계 편도함수로 쓴 식이어서 복소수와 관계가 없어 보이지만, 일계의 코시–리만 방정식 두 개가 그 안에 숨어 있습니다. $u_x$와 $-u_y$를 실수부와 허수부로 삼아 $g = u_x - u_y i$를 만들면, 라플라스 방정식은 $g$의 코시–리만 방정식 하나가 되고, 나머지 하나는 $u_{xy} = u_{yx}$라서 저절로 성립합니다.

$g$가 정칙이면 원판 위에서 적분할 수 있습니다. 그 원시함수의 허수부를 $u$에 붙이면 $u$를 실수부로 하는 정칙함수가 됩니다. 그래서 조화함수는 가까이에서 보면 언제나 정칙함수의 실수부이고, 정칙함수가 갖는 좋은 성질을 물려받습니다. 두 번 연속미분가능하다고만 가정했는데 몇 번이든 미분할 수 있게 되고, 정칙함수로 좌표를 바꾸어도 조화함수로 남습니다.

원판이 아닌 $G$ 전체에서는 그런 정칙함수 하나를 잡지 못할 수도 있습니다. 여기서는 원판마다 따로 잡은 정칙함수만 씁니다. 연속, 편도함수, 라플라스 방정식이 모두 한 점 가까이만 보면 정해지는 성질이어서 그것으로 충분합니다.

## 증명

:::idea
(1)은 $\varpi$가 거리를 보존하고 $te_1$, $te_2$를 $t$, $ti$로 보낸다는 것뿐입니다. (2)는 실수부의 편도함수가 $f'$의 실수부와 허수부라는 것을 되풀이해 씁니다. (3)이 핵심이고, 라플라스 방정식과 혼합 편도함수의 대칭을 $g$의 코시–리만 방정식으로 읽습니다. (4)는 $g$의 원시함수로 $h$를 만들고, (5)와 (6)은 원판마다 (4)와 정칙 로그를 써서 정칙함수의 실수부로 바꿉니다.
:::

:::hint
(4)의 (i)에서 $H$가 $B(p, r)$ 위의 $g$의 원시함수이면 $\operatorname{Im} H$의 두 편도함수는 $u$의 편도함수로 어떻게 써지나요?
:::

:::hint
(5)를 이계 편도함수의 연쇄법칙으로 셈하지 않아도 됩니다. 점 $f(p)$ 둘레의 원판에서 $w = \operatorname{Re} h$라면 $w \circ f$는 무엇의 실수부인가요?
:::

:::proof
$\varpi$는 거리를 보존하는 전단사이고 위상동형사상이다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)). 따라서 $\varpi^{-1}(G)$는 열린집합이다.

**(1)의 증명.** (i) $z \in G$, $x = \varpi^{-1}(z)$라 하고 $B(z, r) \subseteq G$인 양수 $r$을 잡자. 그 항목의 (1)과 (2)에 의해 실수 $t$에서 $\varpi(x + te_1) = z + \iota(t)$이고 $\varpi(x + te_2) = z + \iota(t) i$이다. 그러므로 $|t| < r$에서 $u(z + \iota(t)) = (u \circ \varpi)(x + te_1)$이고 $u(z + \iota(t)i) = (u \circ \varpi)(x + te_2)$이다. $u_x(z)$와 $\partial_1(u \circ \varpi)(x)$는 같은 실함수의 $0$에서의 미분계수이고, 있는지도 함께 정해진다. $u_y$도 같다. $\varpi$를 $\varpi^{-1}(G)$에서 $G$로의 함수로 본 것은 위상동형사상이므로 연속에 대한 말이 성립한다.

(ii) (i)에 의해 $G$의 모든 점에서 $u_x$가 있는 것은 정확히 $\varpi^{-1}(G)$의 모든 점에서 $\partial_1(u \circ \varpi)$가 있을 때이고, 그때 $\partial_1(u \circ \varpi) = u_x \circ \varpi$이다. $u_y$와 $\partial_2$도 같다. (i)을 $u_x$와 $u_y$에 다시 쓰면 $\partial_1\partial_1(u \circ \varpi) = u_{xx} \circ \varpi$, $\partial_2\partial_1(u \circ \varpi) = u_{xy} \circ \varpi$, $\partial_1\partial_2(u \circ \varpi) = u_{yx} \circ \varpi$, $\partial_2\partial_2(u \circ \varpi) = u_{yy} \circ \varpi$이고, 한쪽이 있으면 다른 쪽도 있다. 연속도 (i)로 옮겨진다. 따라서 [[second-partial-derivatives|이계 편도함수]]의 두 번 연속미분가능의 정의와 조화함수의 정의가 (ii)의 조건이 된다. $u_{xy} = u_{yx}$는 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)이다.

(iii) $V \subseteq G$가 열린집합이고 $z \in V$라 하자. [[cauchy-riemann-equations|코시–리만 방정식]]의 (1)에 의해 편도함수는 반지름을 어떻게 잡든 같으므로, $u|_V$의 $z$에서의 편도함수는 $u$의 $z$에서의 편도함수와 같고 한쪽이 있으면 다른 쪽도 있다. $V$의 모든 점에서 그러하므로 이계 편도함수도 같다. $V$가 열린집합이므로 $V$의 점에서의 연속도 $u$로 보나 $u|_V$로 보나 같다. 따라서 (ii)의 조건은 $G$의 점마다 그 점을 품는 열린집합 위에서만 보면 되고, 두 주장이 모두 나온다.

**(2)의 증명.** $f : G \to \mathbb{C}$를 정칙함수, $a = \operatorname{Re} f$, $b = \operatorname{Im} f$라 하자. 코시–리만 방정식의 (3)에 의해 $G$의 모든 점에서
$$
\begin{aligned}
a_x &= \operatorname{Re} f', & a_y &= -\operatorname{Im} f', \\
b_x &= \operatorname{Im} f', & b_y &= \operatorname{Re} f'
\end{aligned}
$$
이다. 정칙함수의 도함수는 정칙함수이므로([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) 이 식을 $f'$에 쓰면 $a_{xx} = \operatorname{Re} f''$, $a_{yy} = -\operatorname{Re} f''$이고 $a_{xy} = a_{yx} = -\operatorname{Im} f''$이다. $f$, $f'$, $f''$은 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 이 함수들과 $a$, $a_x$, $a_y$는 연속이고, $a_{xx} + a_{yy} = 0$이다. (1)의 (ii)에 의해 $a$는 조화함수이다. $b$는 정칙함수 $-if$의 실수부이므로 역시 조화함수이다.

이제 $G$ 위의 모든 정칙함수의 실수부와 허수부가 $k$번 연속미분가능함을 $k$에 대한 귀납으로 보인다. $k = 0$이면 연속이라는 말이고 성립한다. $k$에서 성립한다고 하자. 위의 $a$, $b$는 연속이고, 모든 점에서 편도함수가 있으며, 네 편도함수는 $\operatorname{Re} f'$, $\operatorname{Im} f'$, $\operatorname{Im}(-f')$ 가운데 하나이다. $f'$과 $-f'$은 정칙함수이므로 귀납 가정에 의해 네 편도함수는 $k$번 연속미분가능하다. (1)의 (i)로 옮기면 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의에 의해 $a$와 $b$는 $k + 1$번 연속미분가능하다.

**(3)의 증명.** $u$가 두 번 연속미분가능하므로 $\operatorname{Re} g = u_x$와 $\operatorname{Im} g = -u_y$의 네 편도함수는
$$
\begin{aligned}
(\operatorname{Re} g)_x &= u_{xx}, & (\operatorname{Re} g)_y &= u_{xy}, \\
(\operatorname{Im} g)_x &= -u_{yx}, & (\operatorname{Im} g)_y &= -u_{yy}
\end{aligned}
$$
이고 모두 연속이다. $g$의 코시–리만 방정식은 $u_{xx} = -u_{yy}$와 $u_{xy} = u_{yx}$이고, 뒤의 것은 (1)의 (ii)에 의해 늘 성립한다. $u$가 조화함수이면 두 식이 모두 성립하므로 코시–리만 방정식의 (5)의 (ii)에 의해 $g$는 정칙함수이고 $g' = u_{xx} - u_{yx}\, i = u_{xx} - u_{xy}\, i$이다. 거꾸로 $g$가 정칙함수이면 그 항목의 (3)에 의해 $u_{xx} = -u_{yy}$이므로 $u$는 조화함수이다.

$f$가 정칙함수이고 $\operatorname{Re} f = u$이면 (2)의 증명의 첫 식에서 $\operatorname{Re} f' = u_x$, $\operatorname{Im} f' = -u_y$이므로 $f' = g$이다.

**(4)의 증명.** (i) $D = B(p, r)$이라 하자. (3)의 $g$는 정칙함수이다. $D$는 별 모양 열린집합이므로([[star-shaped-open-set|별 모양 열린집합]]의 (1)) [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (2)에 의해 $D$ 위의 $g|_D$의 복소 원시함수([[primitive-and-path-integral|복소 원시함수와 경로 적분]]) $H$가 있다. $v = \operatorname{Im} H$라 하면 코시–리만 방정식의 (3)에 의해 $D$ 위에서
$$
\begin{aligned}
v_x &= \operatorname{Im} g = -u_y, \\
v_y &= \operatorname{Re} g = u_x
\end{aligned}
$$
이다. $D$의 $z$에서의 값이 $h(z) = u(z) + v(z)\, i$인 함수 $h : D \to \mathbb{C}$의 실수부와 허수부의 네 편도함수 $u_x$, $u_y$, $v_x = -u_y$, $v_y = u_x$는 연속이고 코시–리만 방정식을 만족한다. 그 항목의 (5)의 (ii)에 의해 $h$는 정칙함수이고 $\operatorname{Re} h = u|_D$이다.

(ii) $u$가 조화함수이면 (i)에 의해 조건이 성립한다. 거꾸로 조건이 성립하면 (2)에 의해 $u|_{B(p, r)} = \operatorname{Re} h$는 조화함수이고, (1)의 (iii)에 의해 $u$는 조화함수이다.

(iii) (3)의 $g$는 정칙함수이고 $u_x = \operatorname{Re} g$, $u_y = \operatorname{Im}(-g)$이다. (2)에 의해 $u_x$와 $u_y$는 조화함수이고 모든 $k$에서 $k$번 연속미분가능하다. $u$는 연속이므로 정의에 의해 모든 $k$에서 $k + 1$번 연속미분가능하고, $0$번 연속미분가능은 연속이라는 말이다.

**(5)의 증명.** $w$가 $H$ 위의 조화함수라 하고 $p \in G$라 하자. $B(f(p), s) \subseteq H$인 양수 $s$를 잡으면 (4)의 (i)에 의해 $B(f(p), s)$ 위에서 $\operatorname{Re} h = w$인 정칙함수 $h : B(f(p), s) \to \mathbb{C}$가 있다. $f$는 연속이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해, $B(p, r) \subseteq G$이고 $f(B(p, r)) \subseteq B(f(p), s)$인 양수 $r$이 있다. $z \in B(p, r)$에서의 값이 $h(f(z))$인 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 정칙함수이고 그 실수부는 $w(f(z))$이다. $p$는 $G$의 아무 점이었으므로 (4)의 (ii)에 의해 $w \circ f$는 조화함수이다.

$f$가 $G$에서 $H$로의 쌍정칙 함수이고 $w \circ f$가 $G$ 위의 조화함수라 하자. [[biholomorphic-function|쌍정칙 함수]]의 (1)에 의해 $f^{-1} : H \to G$는 정칙함수이므로, 앞의 것을 $f^{-1}$과 $w \circ f$에 쓰면 $(w \circ f) \circ f^{-1} = w$는 $H$ 위의 조화함수이다.

**(6)의 증명.** $p \in G$라 하고 $D = B(p, r) \subseteq G$인 양수 $r$을 잡자. $D$는 단일연결인 열린집합이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해, $D$의 모든 $z$에서 $\exp(L(z)) = f(z)$인 정칙함수 $L : D \to \mathbb{C}$가 있다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|f(z)| = \exp(\operatorname{Re} L(z))$이므로 $\ln |f(z)| = \operatorname{Re} L(z)$이다([[exponential-function|지수함수]]의 (1)). (4)의 (ii)에 의해 $\ln |f|$는 조화함수이다. 특히 $\mathbb{C} - \{a\}$ 위의 함수 $f(z) = z - a$에 쓰면 마지막 말이 나온다.
:::

## 예시와 반례

:::example[세제곱의 실수부]
$z = x + yi$이면 $z^3 = (x^3 - 3xy^2) + (3x^2 y - y^3)i$입니다. (2)에 의해 $u = x^3 - 3xy^2$과 $v = 3x^2 y - y^3$은 $\mathbb{C}$ 위의 조화함수입니다. 직접 셈해도 $u_{xx} = 6x$, $u_{yy} = -6x$입니다. (3)의 함수는
$$
\begin{aligned}
g(z) &= (3x^2 - 3y^2) + 6xy\, i \\
&= 3z^2
\end{aligned}
$$
이고, 정말로 $z^3$의 도함수입니다.
:::

:::example[각도를 원판으로 옮기기]
[[principal-logarithm|주 로그]]의 $\operatorname{Log}$는 $\Omega$ 위의 정칙함수이므로 허수부 $w(z) = \operatorname{Im} \operatorname{Log} z$는 $\Omega$ 위의 조화함수입니다. 그 값은 $z$의 편각 가운데 $-\pi$와 $\pi$ 사이의 것입니다. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (i)에 의해 $f(z) = (1 + z)/(1 - z)$는 단위 원판 $\mathbb{D}$를 실수부가 양수인 반평면으로 보내고, 그 반평면은 $\Omega$의 부분집합입니다. (5)에 의해
$$
u(z) = \operatorname{Im} \operatorname{Log} \frac{1 + z}{1 - z}
$$
는 $\mathbb{D}$ 위의 조화함수입니다. 주 로그의 (8)에 의해 값은 모두 $-\pi/2$와 $\pi/2$ 사이이고, $f(z)$의 허수부가 양수인 위쪽 반원판에서 양수, 아래쪽 반원판에서 음수입니다. 이계 편도함수를 셈하지 않고도 조화함수를 얻었습니다.
:::

:::counterexample[합성의 순서를 바꾸면]
$u(z) = \operatorname{Re} z$는 $\mathbb{C}$ 위의 조화함수입니다. 바깥에 제곱을 씌운 $u^2$은 $x^2$이고 $(u^2)_{xx} + (u^2)_{yy} = 2$이므로 조화함수가 아닙니다. (5)는 조화함수의 안쪽에 정칙함수를 넣는 것이고, 조화함수의 바깥에 함수를 씌우는 것이 아닙니다. 이 예는 조화함수 둘의 곱이 조화함수가 아닐 수 있다는 것도 보여 줍니다.
:::

:::counterexample[로그를 씌우지 않은 절댓값]
$f(z) = z$는 $\mathbb{C} - \{0\}$에서 $0$이 되지 않는 정칙함수입니다. (6)의 $\ln |z|$는 조화함수이지만 $u(z) = |z|^2 = x^2 + y^2$은 $u_{xx} + u_{yy} = 4$이므로 조화함수가 아닙니다. 또 $f$의 값에 $0$이 있으면 그 점에서 $\ln |f|$가 정해지지 않습니다. 그래서 (6)은 $f$가 $0$이 되지 않는다고 가정합니다.
:::

## 확인 질문

:::check[f 의 미분계수가 0 인 점에서도 (5)가 성립하나요?]
성립합니다. 증명은 $h \circ f$가 정칙이라는 것만 쓰고 $f'(p) \ne 0$은 쓰지 않습니다. 예를 들어 $w(z) = \operatorname{Re} z$와 $f(z) = z^2$에서 $w(f(z)) = x^2 - y^2$은 원점에서도 라플라스 방정식을 만족합니다. $f$가 상수함수이면 $w \circ f$는 상수함수이고 이것도 조화함수입니다.
:::

:::check[f 의 켤레와 합성해도 조화함수인가요?]
그렇습니다. $w$가 $\mathbb{C}$ 위의 조화함수이고 $\varphi(z) = w(\overline{z})$라 합시다. $\varphi_{xx}(z) = w_{xx}(\overline{z})$이고, $y$를 $-y$로 바꾼 것을 두 번 미분하면 부호가 두 번 바뀌므로 $\varphi_{yy}(z) = w_{yy}(\overline{z})$입니다. 따라서 $\varphi$도 조화함수입니다. $z$에서의 값이 $w(\overline{f(z)})$인 함수는 $\varphi \circ f$이므로 (5)에 의해 조화함수입니다. 영역 위의 상수가 아닌 정칙함수 $f$에서 $\overline{f}$는 정칙함수가 아니지만, 조화함수를 조화함수로 옮기는 것은 마찬가지입니다.
:::

:::check[(3)에서 두 번 연속미분가능하다는 가정을 왜 하나요?]
$g$의 코시–리만 방정식 가운데 $u_{xy} = u_{yx}$를 혼합 편도함수의 대칭에서 얻고, 편도함수가 연속이라는 것에서 $g$가 정칙임을 얻기 때문입니다. 조화함수는 정의에 이 가정을 담고 있습니다. 그렇게 얻은 결론인 (4)의 (iii)은 조화함수가 몇 번이든 연속미분가능하다는 것입니다.
:::
