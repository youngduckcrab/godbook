---
title: 감는 수와 경로 적분
title_en: The Winding Number as a Path Integral
aliases: [감는 수의 적분 공식, 적분으로 본 감는 수, 감는 수의 적분 표현, winding number as an integral, integral formula for the winding number, index of a closed path]
kind: theorem
field: algebraic-topology
msc: ["55M25", "30E20"]
level: undergrad
summary: 닫힌 C¹ 경로 γ 와 그 위에 있지 않은 점 a 에 대하여 1/(z − a) 의 경로 적분은 2πi 에 γ 를 [0, 1] 위로 옮긴 연속 경로의 a 둘레의 감는 수를 곱한 것이다. 증명은 적분으로 연속 로그를 만든다. 특히 이 적분을 2πi 로 나눈 값은 정수이고, 원 경로에서는 원 안의 점에서 1, 밖의 점에서 0 이다.
requires: [set, function, real-number-arithmetic, interval, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, complex-exponential-is-onto, derivative-of-complex-exponential, continuity-of-complex-operations, topological-space, subspace-topology, continuous-map, subspace-and-continuity, continuous-path, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, path-in-the-complex-plane, path-integral, primitive-and-path-integral, integrals-over-circles, circle-from-interval, fundamental-group-of-circle, winding-number, properties-of-winding-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Lemma 4.5.3 의 Furthermore 부분과 그 증명 (p.110), Lemma 4.5.3 뒤 문단 (pp.110–111); 4.1절 The logarithm and the winding number, 4.1.2 소절 Winding numbers, Definition 4.1.1 과 그 뒤 문단, Proposition 4.1.2 와 그 증명 (pp.94–95), Exercise 4.1.2 (p.94), Exercise 4.1.6 (p.96)"
    checked: original
    note: "출처 Definition 4.1.1 은 순환 Γ 와 그 위에 없는 점 p 에 대하여 감는 수를 적분 n(Γ; p) = (1/2πi)∫_Γ dz/(z − p) 로 정의하고, 그 뒤 문단은 t ∈ [0, 2π] 에서 e^{it}, e^{2it}, e^{−it} 위로 1/z 를 적분하면 감는 수가 1, 2, −1 이 된다고 적는다(예시 '원 경로를 두 바퀴 도는 C¹ 경로'가 그 e^{2it} 의 계산이다). Proposition 4.1.2 는 그것이 정수라는 것을 상을 원판 유한 개로 덮고 원판마다 log(z − p) 의 가지를 차례로 맞춰 고르는 것으로 보인다. Lemma 4.5.3 의 Furthermore 부분은 조각마다 C¹ 인 γ 에서 (1/2πi)∫_γ dz/(z − p) = (θ(b) − θ(a))/2π − i(log|γ(b) − p| − log|γ(a) − p|)/2π 이라는 것이고, 그 뒤 문단은 이것이 Definition 4.5.4 가 Definition 4.1.1 과 맞는다는 것을 보장한다고 적는다. 이 항목의 (1)은 닫힌 C¹ 경로 하나에 대해 그 일치를 진술한 것이고, 증명은 원판과 가지를 고르지 않고 적분 F(t) = ∫_α^t γ′/(γ − a) 와 (γ − a)exp(−F) 의 도함수가 0 이라는 것으로 연속 로그를 만든다. 출처는 순환(경로의 정수 계수 결합)과 조각마다 C¹ 인 경로를 다루고, 이 항목은 C¹ 경로 하나만 다룬다. 출처 Exercise 4.1.2 는 단위원을 n 번 도는 e^{int}(t ∈ [0, 2π]) 위의 ∫ dz/z 를 log 의 가지로 계산하라는 문제이고, 예시 '원 경로를 두 바퀴 도는 C¹ 경로'가 n = 2 인 경우이다. 출처 Exercise 4.1.6 은 원판 Δ_r(p) 의 경계를 도는 경로의 감는 수가 원판 밖의 점에서 0, 원판 안의 점에서 1 이라는 것을 보이라는 문제이고, 이 항목의 (3)이 같은 진술이며 확인 질문 '$\\displaystyle\\int_{\\gamma_{1,2}} \\frac{1}{z}\\,dz$는 무엇인가?'가 그 한 경우이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, Exercise 9.3.10 (p.90)"
    checked: original
    note: "출처 Exercise 9.3.10 은 ℝ² − {(0, 0)} 위의 미분형식 ω = (−y dx + x dy)/(x² + y²) 와 닫힌 조각마다 매끄러운 경로 γ 에서, γ 가 음의 x 축 R 과 유한 개 k 점에서 만나면 ∫_γ ω = 2πℓ 인 정수 ℓ (|ℓ| ≤ k)이 있음을 보이라는 연습문제이고, Note 는 ℓ 을 winding number 라 부른다. ω 는 1/z 의 경로 적분의 허수부에 해당하므로, 이 항목의 (1)의 끝 문장, 곧 적분을 2πi 로 나눈 값이 정수라는 것과 같은 내용을 R 과의 교점 가정 아래 묻는 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. C¹ 경로, 닫힌 경로, 상, 원 경로 $\gamma_{b,r}$는 [[path-in-the-complex-plane|경로]]의 것이고, 경로 적분 $\int_\gamma f(z)\,dz$는 [[path-integral|경로 적분]]의 것이다. 연속 경로는 [[continuous-path]]의 것이고, 감는 수 $W(\gamma, a)$와 $[\alpha, \beta]$ 위의 함수를 $[0, 1]$ 위로 옮긴 연속 경로 $\hat\varphi$는 [[winding-number|감는 수]]의 것이며, 닫힌 연속 경로 $\eta_1$은 [[fundamental-group-of-circle|원의 기본군]]의 것이다.

다음이 성립한다.

1. (적분 공식) $\alpha < \beta$이고 $\gamma : [\alpha, \beta] \to \mathbb{C}$가 닫힌 C¹ 경로이며, $a$가 그 상에 들지 않는 복소수라 하자. $t \in [0, 1]$에서의 값이 $\gamma(\alpha + t(\beta - \alpha))$인 함수를 $\hat\gamma$라 하면 $\hat\gamma$는 $\hat\gamma(0) = \hat\gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$는 그 상에 들지 않으며, $z \in \mathbb{C} - \{a\}$에서의 값이 $1/(z - a)$인 함수는 $\gamma$의 상 위에서 연속이고
   $$
   \int_\gamma \frac{1}{z - a}\,dz = 2\pi i\, W(\hat\gamma, a)
   $$
   이다. 특히 $\displaystyle\frac{1}{2\pi i}\int_\gamma \frac{1}{z - a}\,dz$는 정수이다.
2. (연속 로그) (1)의 가정에서 $F(t) = \int_\alpha^t \gamma'(s)\bigl(\gamma(s) - a\bigr)^{-1}\,ds$로 정한 $F : [\alpha, \beta] \to \mathbb{C}$는 연속미분가능하고, $\exp(c) = \gamma(\alpha) - a$인 복소수 $c$가 있으며, 그런 $c$마다 $L(t) = F(t) + c$로 정한 $L : [\alpha, \beta] \to \mathbb{C}$는 연속이고 모든 $t \in [\alpha, \beta]$에서 $\exp(L(t)) = \gamma(t) - a$이다.
3. (원 경로) $b$가 복소수이고 $r$이 양의 실수이며 $\gamma_{b,r}(t) = b + r\exp(it)$($0 \le t \le 2\pi$)라 하자. (1)의 $\hat\gamma_{b,r}$는 모든 $t$에서 $\hat\gamma_{b,r}(t) = b + r\eta_1(t)$이고, 복소수 $w$에 대하여
   - (i) $|w - b| < r$이면 $W(\hat\gamma_{b,r}, w) = 1$이고,
   - (ii) $|w - b| > r$이면 $W(\hat\gamma_{b,r}, w) = 0$이다.
:::

:::english
Complex numbers and $i$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus, the complex exponential $\exp$ and $\pi$ as in their entries. C¹ paths, closed paths, images and circle paths $\gamma_{b,r}$ are as in the entry on paths, and path integrals $\int_\gamma f(z)\,dz$ as in the entry on path integrals. Continuous paths are as in the entry on continuous paths; the winding number $W(\gamma, a)$ and the path $\hat\varphi$ obtained by moving a function on $[\alpha, \beta]$ to $[0, 1]$ are as in the entry on the winding number, and the loop $\eta_1$ as in the entry on the fundamental group of the circle.

Then the following hold.

1. (Integral formula) Let $\alpha < \beta$, let $\gamma : [\alpha, \beta] \to \mathbb{C}$ be a closed C¹ path, and let $a$ be a complex number not in its image. Let $\hat\gamma$ be the function with value $\gamma(\alpha + t(\beta - \alpha))$ at $t \in [0, 1]$. Then $\hat\gamma$ is a path in $\mathbb{C}$ with $\hat\gamma(0) = \hat\gamma(1)$, $a$ does not lie in its image, the function with value $1/(z - a)$ at $z \in \mathbb{C} - \{a\}$ is continuous on the image of $\gamma$, and
   $$
   \int_\gamma \frac{1}{z - a}\,dz = 2\pi i\, W(\hat\gamma, a).
   $$
   In particular $\displaystyle\frac{1}{2\pi i}\int_\gamma \frac{1}{z - a}\,dz$ is an integer.
2. (A continuous logarithm) Under the hypotheses of (1), the function $F : [\alpha, \beta] \to \mathbb{C}$ given by $F(t) = \int_\alpha^t \gamma'(s)\bigl(\gamma(s) - a\bigr)^{-1}\,ds$ is continuously differentiable, there is a complex number $c$ with $\exp(c) = \gamma(\alpha) - a$, and for every such $c$ the function $L : [\alpha, \beta] \to \mathbb{C}$ given by $L(t) = F(t) + c$ is continuous and satisfies $\exp(L(t)) = \gamma(t) - a$ for all $t \in [\alpha, \beta]$.
3. (Circle paths) Let $b$ be a complex number, $r$ a positive real, and $\gamma_{b,r}(t) = b + r\exp(it)$ ($0 \le t \le 2\pi$). Then $\hat\gamma_{b,r}(t) = b + r\eta_1(t)$ for all $t$, and for a complex number $w$:
   - (i) if $|w - b| < r$, then $W(\hat\gamma_{b,r}, w) = 1$;
   - (ii) if $|w - b| > r$, then $W(\hat\gamma_{b,r}, w) = 0$.
:::

## 직관

$\gamma(t) - a = \exp(L(t))$인 연속 로그 $L$이 있으면, 그 허수부는 $a$에서 본 $\gamma(t)$의 편각을 연속으로 따라가고 감는 수는 $L$의 끝값과 처음 값의 차를 $2\pi i$로 나눈 것입니다([[winding-number|감는 수]]의 (5)). $\gamma$가 미분가능하면 로그를 미분해 $L' = \gamma'/(\gamma - a)$를 얻으므로, 거꾸로 $\gamma'/(\gamma - a)$를 적분하면 연속 로그를 만들 수 있습니다. 그 적분이 바로 $1/(z - a)$의 경로 적분입니다.

이렇게 강의 "복소해석"에서 적분으로 계산하던 값과 이 강의에서 들어올림으로 정의한 감는 수가 이어집니다. 적분 쪽에서는 이 값이 정수라는 것이 따로 보여야 할 일이지만, 들어올림 쪽에서는 정의에서 바로 나옵니다. 반례 '위쪽 반원 경로'에서 보듯 경로가 닫혀 있지 않으면 적분을 $2\pi i$로 나눈 값은 정수가 아닐 수 있습니다.

## 증명

:::idea
적분 $F(t) = \int_\alpha^t \gamma'/(\gamma - a)$는 $F' = \gamma'/(\gamma - a)$를 만족합니다. 그러면 $(\gamma - a)\exp(-F)$의 도함수가 $0$이므로 이 함수는 상수 $\gamma(\alpha) - a$이고, $\exp(c) = \gamma(\alpha) - a$인 $c$로 $L = F + c$가 연속 로그가 됩니다. $L(\beta) - L(\alpha) = F(\beta)$가 경로 적분이고, 감는 수의 (5)가 이것을 $2\pi i\,W(\hat\gamma, a)$와 잇습니다.
:::

:::proof
아래에서 "미분 (5)"는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "덧셈 법칙 (1)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 번호이다.

**경로 적분이 정해진다.** $S = \mathbb{C} - \{a\}$에 부분공간 위상을 주고 $f(z) = 1/(z - a)$로 $f : S \to \mathbb{C}$를 정한다. 연산 (2)에 의해 항등함수 $\mathbb{C} \to \mathbb{C}$와 값이 $a$인 상수함수 $S \to \mathbb{C}$는 연속이고, [[subspace-and-continuity]]의 (2)에 의해 항등함수를 $S$로 제한한 것도 연속이므로, 연산 (3)에 의해 $z$에서의 값이 $z - a$인 함수 $S \to \mathbb{C}$는 연속이다. 그 값은 $0$이 아니므로, 연산 (4)의 (i)에 의해 $f$는 연속이다. $\gamma$의 상 $K$는 $S$의 부분집합이므로 [[path-integral|경로 적분]]의 "상 위에서 연속"의 정의 뒤 문장에 의해 $f$는 $K$ 위에서 연속이고, 경로 적분의 정의에 의해 $g(t) = f(\gamma(t))\,\gamma'(t) = \gamma'(t)\bigl(\gamma(t) - a\bigr)^{-1}$로 정한 $g : [\alpha, \beta] \to \mathbb{C}$는 연속이며
$$
\int_\gamma \frac{1}{z - a}\,dz = \int_\alpha^\beta g
$$
이다.

**(2).** [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)를 $I = [\alpha, \beta]$, $p = \alpha$에 쓰면 $F(t) = \int_\alpha^t g$로 정한 $F$는 연속미분가능하고 $F' = g$, $F(\alpha) = 0$이며 $F(\beta) - F(\alpha) = \int_\alpha^\beta g$이다.

$\gamma(\alpha) - a \ne 0$이므로 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(c) = \gamma(\alpha) - a$인 복소수 $c$가 있다. 그런 $c$를 하나 잡는다.

$h(t) = (\gamma(t) - a)\exp(-F(t))$로 $h : [\alpha, \beta] \to \mathbb{C}$를 정한다. [[path-in-the-complex-plane|경로]]의 (5)에 의해 $\gamma - a$는 C¹ 경로이고 그 도함수는 $\gamma'$이다. 미분 (4)에 의해 $-F$는 미분가능하고 $(-F)' = -g$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $\exp$는 정함수이고 $\exp' = \exp$이므로, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)을 $G = \mathbb{C}$, 경로 자리의 함수 $-F$, 복소함수 $\exp$에 쓰면 $\exp \circ (-F)$는 미분가능하고 그 도함수의 $t$에서의 값은 $-\exp(-F(t))\,g(t)$이다. 미분 (5)에 의해 $h$는 미분가능하고
$$
\begin{aligned}
h'(t) &= \gamma'(t)\exp(-F(t)) \\
&\quad - (\gamma(t) - a)\exp(-F(t))\,g(t)
\end{aligned}
$$
이다. $(\gamma(t) - a)\,g(t) = \gamma'(t)$이므로 $h'(t) = 0$이다. 미분 (7)에 의해 $h$는 상수함수이고, $F(\alpha) = 0$, $\exp(0) = 1$이므로 모든 $t$에서 $h(t) = h(\alpha) = \gamma(\alpha) - a = \exp(c)$이다.

미분 (1)에 의해 $F$는 연속이므로 연산 (2), (3)에 의해 $L = F + c$는 연속이다. 덧셈 법칙 (1)과 (2)에 의해 $\exp(F(t))\exp(-F(t)) = \exp(0) = 1$이므로
$$
\begin{aligned}
\exp(L(t)) &= \exp(F(t))\exp(c) \\
&= \exp(F(t))\,(\gamma(t) - a) \\
&\quad\cdot \exp(-F(t)) \\
&= \gamma(t) - a
\end{aligned}
$$
이다.

**(1).** $\gamma$는 연속이고([[path-in-the-complex-plane|경로]]의 (1)) $\gamma(\alpha) = \gamma(\beta)$이며 $a$는 $\gamma([\alpha, \beta])$에 들지 않으므로, [[winding-number|감는 수]]의 (5)의 가정이 $\varphi = \gamma$에서 성립한다. 그 (5)에 의해 $\hat\gamma$는 $\hat\gamma(0) = \hat\gamma(1)$인 $\mathbb{C}$의 연속 경로이고 그 상은 $\gamma([\alpha, \beta])$이어서 $a$를 품지 않으며, (2)의 $L$에 대하여 $L(\beta) - L(\alpha) = 2\pi i\, W(\hat\gamma, a)$이다. 그런데
$$
\begin{aligned}
L(\beta) - L(\alpha) &= F(\beta) - F(\alpha) \\
&= \int_\alpha^\beta g = \int_\gamma \frac{1}{z - a}\,dz
\end{aligned}
$$
이다. [[winding-number|감는 수]]의 (1)의 (iv)와 정의에 의해 $W(\hat\gamma, a)$는 정수이다.

**(3).** [[path-in-the-complex-plane|경로]]의 (3)에 의해 $\gamma_{b,r}$는 $[0, 2\pi]$ 위의 닫힌 C¹ 경로이고 그 상은 $\{z : |z - b| = r\}$이다. $t \in [0, 1]$이면 $\hat\gamma_{b,r}(t) = b + r\exp(i \cdot 2\pi t) = b + r\exp(2\pi i t) = b + r\eta_1(t)$이다(마지막 등호는 $e$와 $\eta_1$의 정의, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]과 [[fundamental-group-of-circle|원의 기본군]]). $|w - b| \ne r$이면 $w$는 $\gamma_{b,r}$의 상에 들지 않으므로 (1)에 의해
$$
\int_{\gamma_{b,r}} \frac{1}{z - w}\,dz = 2\pi i\, W(\hat\gamma_{b,r}, w)
$$
이다. [[integrals-over-circles|원 경로 위의 적분]]의 (3)에 의해 $|w - b| < r$이면 왼쪽은 $2\pi i$이고, (4)에 의해 $|w - b| > r$이면 왼쪽은 $0$이다. $2\pi i \ne 0$이므로 각각 $W(\hat\gamma_{b,r}, w) = 1$, $W(\hat\gamma_{b,r}, w) = 0$이다.
:::

## 예시와 반례

:::example[원 경로를 두 바퀴 도는 C¹ 경로]
$\gamma(t) = \exp(2it)$($0 \le t \le 2\pi$)로 두면, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $\gamma$는 연속미분가능하고 $\gamma'(t) = 2i\exp(2it)$입니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $\exp(4\pi i) = e(2) = e(0) = 1$이므로 $\gamma(0) = \gamma(2\pi)$이고, $\gamma$는 닫힌 C¹ 경로입니다. 상은 단위원이므로 $0$은 상에 들지 않고,
$$
\begin{aligned}
\int_\gamma \frac{1}{z}\,dz &= \int_0^{2\pi} \frac{2i\exp(2it)}{\exp(2it)}\,dt \\
&= \int_0^{2\pi} 2i\,dt = 4\pi i
\end{aligned}
$$
입니다. 따라서 (1)에 의해 $W(\hat\gamma, 0) = 2$입니다. 실제로 $\hat\gamma(t) = \exp(4\pi i t) = \eta_2(t)$이므로 [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)의 $W(\eta_2, 0) = 2$와 맞습니다.
:::

:::counterexample[위쪽 반원 경로]
$\gamma(t) = \exp(it)$($0 \le t \le \pi$)는 $1$에서 $-1$로 가는 C¹ 경로이고 닫혀 있지 않습니다. $\gamma'(t) = i\exp(it)$이므로
$$
\int_\gamma \frac{1}{z}\,dz = \int_0^{\pi} i\,dt = \pi i
$$
이고, 이것을 $2\pi i$로 나눈 값 $\tfrac{1}{2}$은 정수가 아닙니다. (1)에서 경로가 닫혀 있다는 가정은 감는 수의 (5)를 쓰는 곳에 쓰입니다.
:::

## 확인 질문

:::check[$\displaystyle\int_{\gamma_{1,2}} \frac{1}{z}\,dz$는 무엇인가?]
$2\pi i$입니다. $|0 - 1| = 1 < 2$이므로 (3)의 (i)에 의해 $W(\hat\gamma_{1,2}, 0) = 1$이고, (1)에 의해 적분은 $2\pi i \cdot 1$입니다. 원점은 중심이 $1$이고 반지름이 $2$인 원 안에 있습니다.
:::

:::check[(1)에서 $\gamma'$이 $0$이 되는 점이 있어도 되는가?]
됩니다. [[path-in-the-complex-plane|경로]]의 C¹ 경로는 도함수가 $0$이 아니기를 요구하지 않고, 증명도 $\gamma'(t) \ne 0$을 쓰지 않습니다. 예를 들어 $\gamma(t) = \exp(2\pi i t^2) = e(t^2)$($0 \le t \le 1$)는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)과 (6)에 의해 연속미분가능하고 $\gamma'(t) = 4\pi i t\exp(2\pi i t^2)$이고, $\gamma(1) = e(1) = e(0) = \gamma(0)$이므로 $\gamma'(0) = 0$인 닫힌 C¹ 경로입니다. $\alpha = 0$, $\beta = 1$이어서 $\hat\gamma = \gamma$이고, 그 값은 $\mathbb{T}$에 들므로 [[winding-number|감는 수]]의 (4)에 의해 $\gamma$의 들어올림, 곧 $t$에서의 값이 $t^2$인 함수로 $W(\hat\gamma, 0) = 1 - 0 = 1$이므로 $\int_\gamma z^{-1}\,dz = 2\pi i$입니다.
:::
