---
title: 조화켤레
title_en: Harmonic Conjugates
aliases: [켤레 조화함수, conjugate harmonic function]
kind: theorem
field: complex-analysis
msc: ["30", "31"]
level: undergrad
summary: "조화함수 u 의 조화켤레는 u + iv 가 정칙함수가 되게 하는 함수 v 이다. 조화켤레가 있는 것은 정확히 정칙함수 u_x − i u_y 가 원시함수를 가질 때이고, 단일연결 영역에서는 늘 있으며, 영역에서는 상수 차이로 하나이다. 원점을 뺀 평면의 ln|z| 에는 조화켤레가 없다."
requires: [complex-number, complex-field, complex-plane-as-metric-space, open-set-in-metric-space, modulus-of-complex-number, complex-derivative, complex-derivative-rules, cauchy-riemann-equations, zero-derivative-on-a-region, path-in-the-complex-plane, path-integral, primitive-and-path-integral, integrals-over-circles, liouville-theorem, addition-law-of-complex-exponential, derivative-of-complex-exponential, exponential-function, natural-logarithm, principal-logarithm, plane-and-complex-plane, vector-field-and-line-integral, potential-of-a-vector-field, simply-connected-space, cauchy-theorem-for-simply-connected-regions, holomorphic-logarithm-and-roots, harmonic-functions-and-holomorphic-functions]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.1.1절 Real and imaginary parts of holomorphic functions, Proposition 7.1.2 와 그 앞의 글 (p.166), Definition 7.1.5 와 Proposition 7.1.6, 그 사이의 글 (p.167), Exercise 7.1.2, Exercise 7.1.3, Exercise 7.1.9 (p.168)"
    checked: original
    note: "출처 Definition 7.1.5 는 조화함수 g 로서 f + ig 가 정칙인 것을 f 의 harmonic conjugate 라 한다. 이 항목은 g 가 조화함수라는 말을 정의에 넣지 않고 (1)에서 얻는다. (2)는 Proposition 7.1.6, 단일연결 영역에서의 존재는 Proposition 7.1.2 이다. 원점을 뺀 평면의 log|z| 에 조화켤레가 없다는 것은 Definition 7.1.5 와 Proposition 7.1.6 사이의 글에 있고, 출처는 조화켤레가 있으면 로그의 가지가 생긴다는 것을 까닭으로 든다. 이 항목은 1/(z − a) 에 원시함수가 없다는 것을 쓴다. Exercise 7.1.2 의 b)는 xy 의 조화켤레를, c)는 x ≠ 0 에서 arctan(y/x) 의 조화켤레를 구하는 문제로, c)는 예시 '한쪽을 자른 평면의 각도' 와 닿아 있다. Exercise 7.1.3 은 단일연결 영역의 조화함수가 정칙함수의 절댓값의 로그라는 것으로 확인 질문 '조화함수는 정칙함수의 절댓값의 로그인가요?' 와 겹친다. Exercise 7.1.9 는 ℂ 위의 음이 아닌 조화함수가 상수라는 것으로 예시 '평면 전체에서 양수인 조화함수' 와 겹친다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 Definition and Basic Properties 절, Proposition reimharmonic 뒤의 글, Theorem harmonictoholomorphic 과 그 뒤의 정의와 증명, 뒤의 글과 예, source/sec_defharmonic.ptx:117–251; Theorem thm_axler 와 증명, 같은 파일:285–334; 같은 장의 연습문제, source/exercises-chap6.ptx:29–50, 51–73, 91–98, 154–165"
    checked: original
    note: "출처는 단일연결 영역 위의 조화함수 u 에 대하여 u + iv 가 정칙인 조화함수 v 가 있다는 것을 Theorem harmonictoholomorphic 으로 두고 그 v 를 harmonic conjugate 라 부른다. 증명은 u_x − i u_y 의 원시함수 h 를 잡고 h 의 실수부와 u 의 차가 상수임을 보인다. 이 항목은 원시함수의 허수부가 바로 조화켤레라는 것을 써서 실수부를 비교하지 않는다. xy 의 조화켤레를 원시함수로 구하는 예는 228–251행에 있어 예시 '원시함수로 구하기' 와 겹친다. Theorem thm_axler 는 ℂ 위의 조화함수의 조화켤레를 두 실수 적분의 식으로 준다. 연습문제의 29–50행은 eˣ sin y 를 실수부로 하는 정함수를 구하는 문제이고, 51–73행은 ln(x² + y²) 이 원점을 뺀 평면에서 조화함수이지만 정칙함수의 실수부가 아님을 보이는 문제로 (5)와 겹친다. 91–98행은 x³ + y³ 을 실수부로 하는 정칙함수가 있는지 묻는 문제로 반례 '조화함수가 아니면 허수부를 붙일 수 없다' 와 발상이 같다. 154–165행은 ℂ 위의 유계인 조화함수가 상수라는 문제이고, 예시 '평면 전체에서 양수인 조화함수' 는 유계 대신 양수라는 조건에서 같은 결론을 얻는다."
  - ref: mathlib4-complex-analysis
    loc: "InnerProductSpace.HarmonicOnNhd.exists_analyticOnNhd_univ_re_eq, Mathlib/Analysis/Complex/Harmonic/Analytic.lean:106–130"
    checked: original
    note: "ℂ 전체에서 조화인 함수가 ℂ 위의 정칙함수의 실수부라는 정리이다. (4)를 G = ℂ 에 쓴 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $\mathbb{C}$에서의 것이고 $\mathbb{C}$의 거리는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 편도함수 $u_x$, $u_y$는 [[cauchy-riemann-equations|코시–리만 방정식]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 복소 원시함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 것이다. 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이고, $\mathbb{C}$의 열린집합 위의 조화함수는 [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 것이다. 경로열과 그 상, 시작점, 끝점, 닫힌 경로열은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm]]의 것이다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이고 $u : G \to \mathbb{R}$는 $G$ 위의 조화함수이다. $z \in G$에서의 값이 $u_x(z) - u_y(z)\, i$인 함수를 $g_u : G \to \mathbb{C}$로 쓴다. $g_u$는 정칙함수이다([[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (3)). 기호 $g_u$는 이 항목 안에서만 쓴다.

**조화켤레.** 함수 $v : G \to \mathbb{R}$가 $u$의 **조화켤레**(harmonic conjugate)인 것은 정확히 $z$에서의 값이 $u(z) + v(z)\, i$인 함수 $G \to \mathbb{C}$가 정칙함수일 때이다. 켤레복소수와는 다른 말이고, 조화켤레는 없을 수도 있고 여럿일 수도 있다.

1. (**코시–리만 방정식으로**) $v : G \to \mathbb{R}$가 $u$의 조화켤레인 것은 정확히, $G$의 모든 점에서 $v_x$와 $v_y$가 있고
   $$
   v_x = -u_y, \qquad v_y = u_x
   $$
   일 때이다. $v$가 $u$의 조화켤레이면 $v$는 $G$ 위의 조화함수이고, 함수 $-u$는 $v$의 조화켤레이다.
2. (**상수 차이**) $v$가 $u$의 조화켤레이고 $c$가 실수이면 $z$에서의 값이 $v(z) + c$인 함수도 $u$의 조화켤레이다. $G$가 영역이고 $v$, $\tilde{v}$가 $u$의 조화켤레이면, 모든 $z \in G$에서 $\tilde{v}(z) = v(z) + c$인 실수 $c$가 있다.
3. (**원시함수로 판정**)
   - (i) $v$가 $u$의 조화켤레이면 $z$에서의 값이 $u(z) + v(z)\, i$인 함수는 $G$ 위의 $g_u$의 복소 원시함수이다. 거꾸로 $F$가 $G$ 위의 $g_u$의 복소 원시함수이면 $\operatorname{Im} F$는 $u$의 조화켤레이다. 따라서 $u$의 조화켤레가 있는 것은 정확히 $g_u$가 $G$ 위의 복소 원시함수를 가질 때이다.
   - (ii) $G$가 영역이면, $u$의 조화켤레가 있는 것은 정확히 상이 $G$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서 $\int_\Gamma g_u = 0$일 때이다.
4. (**단일연결 영역**) $G$가 단일연결 영역이면 $u$의 조화켤레가 있다. 따라서 $\operatorname{Re} f = u$인 정칙함수 $f : G \to \mathbb{C}$가 있다. $z_0 \in G$이면 $v(z_0) = 0$인 $u$의 조화켤레 $v$가 정확히 하나 있고, $\Gamma$가 $z_0$에서 시작해 $z$에서 끝나고 상이 $G$의 부분집합인 경로열이면
   $$
   v(z) = \operatorname{Im} \int_\Gamma g_u
   $$
   이다.
5. (**없는 경우**) $a$가 복소수, $r$이 양의 실수이고 $G$가 $\{z \in \mathbb{C} : |z - a| = r\} \subseteq G \subseteq \mathbb{C} - \{a\}$인 열린집합이며 $u(z) = \ln |z - a|$이면, $u$는 $G$ 위의 조화함수이고 $u$의 조화켤레는 없다. 특히 $\mathbb{C} - \{0\}$ 위의 조화함수 $\ln |z|$는 $\mathbb{C} - \{0\}$ 위의 어떤 정칙함수의 실수부도 아니다.
6. (**퍼텐셜로**) $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고 $U = \varpi^{-1}(G)$라 하자. $x \in U$에서의 값이 $\bigl(-u_y(\varpi(x)),\ u_x(\varpi(x))\bigr)$인 사상 $U \to \mathbb{R}^2$는 $U$ 위의 벡터장([[vector-field-and-line-integral|벡터장의 선적분]])이다. 함수 $v : G \to \mathbb{R}$가 $u$의 조화켤레인 것은 정확히 $v \circ \varpi : U \to \mathbb{R}$가 이 벡터장의 [[potential-of-a-vector-field|퍼텐셜]]일 때이다.
:::

:::english
Let $G$ be an open subset of $\mathbb{C}$ and $u : G \to \mathbb{R}$ a harmonic function on $G$. Write $g_u : G \to \mathbb{C}$ for the function with value $u_x(z) - u_y(z)\, i$ at $z \in G$. It is holomorphic. The symbol $g_u$ is used only in this entry.

**Harmonic conjugates.** A function $v : G \to \mathbb{R}$ is a **harmonic conjugate** of $u$ if and only if the function $G \to \mathbb{C}$ with value $u(z) + v(z)\, i$ at $z$ is holomorphic. This is not the complex conjugate. A harmonic conjugate may fail to exist, and there may be several.

1. (**By the Cauchy–Riemann equations**) A function $v : G \to \mathbb{R}$ is a harmonic conjugate of $u$ if and only if $v_x$ and $v_y$ exist at every point of $G$ and
   $$
   v_x = -u_y, \qquad v_y = u_x .
   $$
   If $v$ is a harmonic conjugate of $u$, then $v$ is harmonic on $G$ and the function $-u$ is a harmonic conjugate of $v$.
2. (**Up to a constant**) If $v$ is a harmonic conjugate of $u$ and $c$ is a real number, then the function with value $v(z) + c$ at $z$ is also a harmonic conjugate of $u$. If $G$ is a region and $v$, $\tilde{v}$ are harmonic conjugates of $u$, then there is a real number $c$ with $\tilde{v}(z) = v(z) + c$ for all $z \in G$.
3. (**A criterion by primitives**)
   - (i) If $v$ is a harmonic conjugate of $u$, then the function with value $u(z) + v(z)\, i$ at $z$ is a complex primitive of $g_u$ on $G$. Conversely, if $F$ is a complex primitive of $g_u$ on $G$, then $\operatorname{Im} F$ is a harmonic conjugate of $u$. Hence $u$ has a harmonic conjugate if and only if $g_u$ has a complex primitive on $G$.
   - (ii) If $G$ is a region, then $u$ has a harmonic conjugate if and only if $\int_\Gamma g_u = 0$ for every closed chain of paths $\Gamma$ whose image is a subset of $G$.
4. (**Simply connected regions**) If $G$ is a simply connected region, then $u$ has a harmonic conjugate. Hence there is a holomorphic function $f : G \to \mathbb{C}$ with $\operatorname{Re} f = u$. If $z_0 \in G$, there is exactly one harmonic conjugate $v$ of $u$ with $v(z_0) = 0$, and if $\Gamma$ is a chain of paths that starts at $z_0$, ends at $z$ and has its image contained in $G$, then
   $$
   v(z) = \operatorname{Im} \int_\Gamma g_u .
   $$
5. (**A case with none**) Let $a$ be a complex number, $r$ a positive real number, $G$ an open set with $\{z \in \mathbb{C} : |z - a| = r\} \subseteq G \subseteq \mathbb{C} - \{a\}$, and $u(z) = \ln |z - a|$. Then $u$ is harmonic on $G$ and has no harmonic conjugate. In particular, the harmonic function $\ln |z|$ on $\mathbb{C} - \{0\}$ is not the real part of any holomorphic function on $\mathbb{C} - \{0\}$.
6. (**By potentials**) Let $\varpi : \mathbb{R}^2 \to \mathbb{C}$ be the map $\varpi(x) = x_1 + x_2 i$ and $U = \varpi^{-1}(G)$. The map $U \to \mathbb{R}^2$ with value $\bigl(-u_y(\varpi(x)),\ u_x(\varpi(x))\bigr)$ at $x \in U$ is a vector field on $U$. A function $v : G \to \mathbb{R}$ is a harmonic conjugate of $u$ if and only if $v \circ \varpi : U \to \mathbb{R}$ is a potential of this vector field.
:::

## 직관

정칙함수의 실수부만 알려 주면 허수부를 되찾을 수 있을까요? 코시–리만 방정식은 허수부의 기울기를 모두 알려 줍니다. 가로 방향의 기울기는 $-u_y$, 세로 방향의 기울기는 $u_x$입니다. 기울기를 아는 함수를 찾는 일이므로 정의역이 한 덩어리이면 답은 있더라도 상수를 더하는 것 말고는 하나뿐이고, 답이 있는지는 정의역의 모양에 달려 있습니다.

$u$의 그래프를 땅의 높이로 보면 $u$의 기울기는 가장 가파르게 오르는 방향을 가리킵니다. 조화켤레의 기울기는 그것을 직각만큼 돌린 것입니다. 그래서 기울기가 $0$이 아닌 곳에서는 $u$의 등고선을 따라가는 방향으로 $v$가 가장 빨리 변합니다. $u = \ln |z|$에서는 원점에서 멀어지는 방향으로 $u$가 커지고, 원점 둘레를 도는 방향으로 $v$가 커집니다. 이 $v$는 각도이고, 한 바퀴를 돌아 제자리에 오면 $2\pi$만큼 커져 있어서 원점을 뺀 평면 전체의 함수가 되지 못합니다.

구멍이 없으면 이런 일이 생기지 않습니다. 단일연결 영역의 조화함수에는 언제나 조화켤레가 있습니다.

## 증명

:::idea
(1)은 코시–리만 방정식의 두 방향을 그대로 옮긴 것입니다. $u$의 편도함수가 연속이므로 $v$의 편도함수의 연속은 따로 가정하지 않아도 됩니다. (3)은 원시함수의 허수부가 (1)의 식을 만족한다는 것이고, 나머지는 원시함수가 있는지에 대한 앞의 정리들을 $g_u$에 쓰는 것입니다. (5)에서는 $g_u(z) = 1/(z - a)$입니다.
:::

:::hint
$F$가 $g_u$의 원시함수일 때 $\operatorname{Im} F$의 두 편도함수를 $F' = g_u$의 실수부와 허수부로 쓰세요. $\operatorname{Re} F$가 $u$와 같은지는 볼 필요가 없습니다.
:::

:::proof
$u$는 두 번 연속미분가능하므로 $u_x$, $u_y$는 연속이다([[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (1)의 (ii)). 함수 $v : G \to \mathbb{R}$에 대하여 $z$에서의 값이 $u(z) + v(z)\, i$인 함수를 $f_v$로 쓰자.

**(1)의 증명.** $f_v$가 정칙함수이면 [[cauchy-riemann-equations|코시–리만 방정식]]의 (3)에 의해 $v_x$, $v_y$가 있고 $v_y = u_x$, $v_x = -u_y$이다. 거꾸로 두 식이 성립하면 $v_x$와 $v_y$는 연속이고, $f_v$의 실수부와 허수부의 네 편도함수가 모두 있고 연속이며 코시–리만 방정식을 만족한다. 그 항목의 (5)의 (ii)에 의해 $f_v$는 정칙함수이다.

$v$가 $u$의 조화켤레이면 $v = \operatorname{Im} f_v$는 조화함수와 정칙함수의 (2)에 의해 조화함수이다. $-i f_v$는 정칙함수이고 $z$에서의 값이 $v(z) - u(z)\, i$이므로 $-u$는 $v$의 조화켤레이다.

**(2)의 증명.** $f_v$가 정칙함수이면 여기에 상수 $ci$를 더한 함수도 정칙함수이므로([[complex-derivative-rules|복소 미분의 법칙]]의 (1)) 앞의 말이 성립한다. $G$가 영역이고 $v$, $\tilde{v}$가 $u$의 조화켤레이면 (1)과 코시–리만 방정식의 (3)에 의해 $G$ 위에서 $f_{\tilde{v}}' = u_x - u_y\, i = f_v'$이다. [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (4)에 의해 복소수 $C$가 있어 모든 $z \in G$에서 $f_{\tilde{v}}(z) = f_v(z) + C$이고, $c = \operatorname{Im} C$로 두면 $\tilde{v}(z) = v(z) + c$이다.

**(3)의 증명.** (i) $v$가 $u$의 조화켤레이면 $f_v$는 정칙함수이고 실수부가 $u$이므로 조화함수와 정칙함수의 (3)에 의해 $f_v' = g_u$이다. 거꾸로 $F$가 $g_u$의 원시함수이고 $v = \operatorname{Im} F$라 하자. 코시–리만 방정식의 (3)에 의해
$$
\begin{aligned}
v_x &= \operatorname{Im} F' = \operatorname{Im} g_u = -u_y, \\
v_y &= \operatorname{Re} F' = \operatorname{Re} g_u = u_x
\end{aligned}
$$
이므로 (1)에 의해 $v$는 $u$의 조화켤레이다.

(ii) (i)과 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (4)를 $g_u$에 쓴 것이다.

**(4)의 증명.** 단일연결 영역의 코시 정리의 (1)에 의해 $g_u$는 $G$ 위의 원시함수를 가지므로 (3)의 (i)에 의해 조화켤레 $v$가 있고 $f = f_v$는 실수부가 $u$인 정칙함수이다. $z_0 \in G$라 하자. 그 항목의 (3)에 의해 $F(z_0) = 0$인 $g_u$의 원시함수 $F$가 있고, $z_0$에서 $z$로 가는 $G$의 경로열 $\Gamma$에서 $F(z) = \int_\Gamma g_u$이다. (3)의 (i)에 의해 $v = \operatorname{Im} F$는 $v(z_0) = 0$인 조화켤레이고 적은 식을 만족한다. $G$는 영역이므로 (2)에 의해 $\tilde{v}(z_0) = 0$인 조화켤레 $\tilde{v}$는 $v$와 같다.

**(5)의 증명.** $z$에서의 값이 $z - a$인 함수는 $G$에서 $0$이 되지 않는 정칙함수이므로 조화함수와 정칙함수의 (6)에 의해 $u$는 조화함수이다. $g_u(z) = 1/(z - a)$임을 보인다. $p \in G$라 하고 $D = B(p, s) \subseteq G$인 양수 $s$를 잡자. $D$는 단일연결 영역이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)와 (1)의 (i)에 의해, $D$의 모든 $z$에서 $\exp(L(z)) = z - a$이고 $L'(z) = 1/(z - a)$인 정칙함수 $L : D \to \mathbb{C}$가 있다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)과 [[exponential-function|지수함수]]의 (1)에 의해 $\operatorname{Re} L(z) = \ln |z - a| = u(z)$이다. $u|_D$의 편도함수는 $u$의 편도함수와 같으므로 조화함수와 정칙함수의 (3)을 $D$ 위의 $u|_D$와 $L$에 쓰면 $g_u(p) = L'(p) = 1/(p - a)$이다.

[[integrals-over-circles|원 경로 위의 적분]]의 (6)에 의해 $z$에서의 값이 $1/(z - a)$인 함수는 $G$ 위의 원시함수를 갖지 않는다. (3)의 (i)에 의해 $u$의 조화켤레는 없다. $f$가 $\mathbb{C} - \{0\}$ 위의 정칙함수이고 $\operatorname{Re} f = \ln |z|$이면 $\operatorname{Im} f$가 조화켤레이므로, 마지막 말은 $a = 0$, $r = 1$, $G = \mathbb{C} - \{0\}$으로 둔 것이다.

**(6)의 증명.** $u_x$, $u_y$가 연속이고 $\varpi$가 연속이므로 적은 사상은 성분이 연속인 사상이고 벡터장이다. 조화함수와 정칙함수의 (1)의 (i)에 의해 $v_x(\varpi(x))$가 있는 것은 정확히 $\partial_1(v \circ \varpi)(x)$가 있을 때이고 그때 둘은 같으며, $v_y$와 $\partial_2$도 그렇다. 따라서 (1)의 조건은 $U$의 모든 점에서 $v \circ \varpi$의 두 편도함수가 있고 벡터장의 두 성분과 같다는 것이고, 이것은 [[potential-of-a-vector-field|퍼텐셜]]의 (1)의 (나)이다. 그 (1)에 의해 이것은 $v \circ \varpi$가 퍼텐셜이라는 것과 같다.
:::

## 예시와 반례

:::example[원시함수로 구하기]
$z = x + yi$에서의 값이 $u = x^2 - y^2 + 2x$인 함수는 $u_{xx} + u_{yy} = 2 - 2 = 0$이므로 $\mathbb{C}$ 위의 조화함수입니다.
$$
\begin{aligned}
g_u(z) &= (2x + 2) + 2y\, i \\
&= 2z + 2
\end{aligned}
$$
이고 $F(z) = z^2 + 2z$가 그 원시함수입니다. (3)의 (i)에 의해 $\operatorname{Im} F = 2xy + 2y$가 $u$의 조화켤레입니다. $v_x = 2y = -u_y$, $v_y = 2x + 2 = u_x$로 확인됩니다. (2)에 의해 $u$의 조화켤레는 정확히 $2xy + 2y + c$ 꼴의 함수입니다.
:::

:::example[한쪽을 자른 평면의 각도]
[[principal-logarithm|주 로그]]의 $\Omega$, 곧 $\mathbb{C}$에서 $0$ 이하인 실수를 뺀 집합 위에서는 $\ln |z|$에 조화켤레가 있습니다. $\operatorname{Log} z$는 정칙함수이고 실수부가 $\ln |z|$이므로 $\operatorname{Im} \operatorname{Log} z$가 조화켤레이고, 이것은 $z$의 편각 가운데 $-\pi$와 $\pi$ 사이의 것입니다. $\Omega$는 영역이므로 다른 조화켤레는 여기에 실수를 더한 것뿐입니다. (5)와 비교하면, 같은 식의 조화함수라도 정의역을 줄이면 조화켤레가 생깁니다.
:::

:::example[평면 전체에서 양수인 조화함수]
$u$가 $\mathbb{C}$ 위의 조화함수이고 값이 모두 양수라 합시다. $\mathbb{C}$는 단일연결이므로 (4)에 의해 $\operatorname{Re} f = u$인 정함수 $f$가 있습니다. $z$에서의 값이 $\exp(-f(z))$인 함수는 정함수이고([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)과 연쇄법칙), 그 절댓값은 $\exp(-u(z)) < 1$이므로 [[liouville-theorem|리우빌 정리]]에 의해 이 함수는 상수함수입니다. 그러면 절댓값 $\exp(-u(z))$도 상수이고, 실수의 지수함수는 단사이므로 $u$는 상수함수입니다. 조화켤레를 얻으면 정칙함수의 정리를 조화함수에 쓸 수 있습니다.
:::

:::counterexample[조화함수가 아니면 허수부를 붙일 수 없다]
$u = x^2$은 $\mathbb{C}$ 위에서 어떤 정칙함수의 실수부도 아닙니다. 정칙함수의 실수부는 조화함수인데 $u_{xx} + u_{yy} = 2$이기 때문입니다. $\mathbb{C}$는 단일연결이므로 이때 모자란 것은 정의역의 모양이 아니라 $u$가 조화함수라는 가정입니다.
:::

## 확인 질문

:::check[u 의 조화켤레가 v 이면 v 의 조화켤레는 u 인가요?]
그것은 $-u$입니다. $f = u + vi$가 정칙이면 $-if = v - ui$가 정칙이기 때문입니다. $u$도 $v$의 조화켤레라면 (1)에 의해 $u_x = -v_y$이고, $v_y = u_x$이므로 $u_x = 0$이며, 같은 방법으로 $u_y = 0$입니다. 이때 $g_u = 0$이고, $G$가 영역이면 $u$와 $v$는 상수함수입니다.
:::

:::check[조화함수는 정칙함수의 절댓값의 로그인가요?]
단일연결 영역에서는 그렇습니다. (4)의 $f$로 $h(z) = \exp(f(z))$를 만들면 $|h(z)| = \exp(u(z))$이므로 $u = \ln |h|$입니다. $\mathbb{C} - \{0\}$의 $\ln |z|$는 조화켤레가 없지만 $h(z) = z$로 $\ln |h|$ 꼴입니다. 그래서 절댓값의 로그로 쓸 수 있다는 것에서 조화켤레가 있다는 결론은 나오지 않습니다.
:::

:::check[원점을 뺀 평면의 조화함수에는 모두 조화켤레가 없나요?]
아닙니다. $1/z$의 실수부 $x/(x^2 + y^2)$은 $\mathbb{C} - \{0\}$ 위의 조화함수이고 $1/z$의 허수부가 조화켤레입니다. (3)에 의해 조화켤레가 있는지는 $u$마다 $g_u$의 닫힌 경로열 위의 적분으로 정해집니다. 이 $u$에서는 $g_u(z) = -1/z^2$이고 그 적분은 모두 $0$입니다.
:::
