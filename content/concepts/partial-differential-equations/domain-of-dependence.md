---
title: 파동방정식의 의존 구간과 유한한 전파 속도
title_en: Domain of Dependence and Finite Speed of Propagation
aliases: [의존 구간, 의존 영역, 영향 영역, 특성삼각형, 유한한 전파 속도, 유한 전파 속도, domain of dependence, domain of determinacy, range of influence, characteristic triangle, finite speed of propagation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15"]
level: undergrad
summary: "꼭짓점이 (x₀, t₀) 이고 두 빗변이 특성선인 삼각형에서만 파동방정식을 만족하는 함수도 그 삼각형에서는 밑변의 값으로 달랑베르 공식에 의해 정해진다. 그래서 밑변에서 처음 값이 같은 두 해는 삼각형에서 같고, 처음 값이 한 닫힌구간 밖에서 0 이면 해는 그 구간을 속도 c 로 넓힌 곳 밖에서 0 이다."
requires: [interval, one-sided-limit, continuous-function, absolute-value, higher-derivative, fundamental-theorem-of-calculus-first-form, oriented-integral, continuously-differentiable, convex-set, open-set-in-metric-space, euclidean-metric-on-rn, partial-derivative, partial-differential-equation, general-solution-of-the-wave-equation, dalembert-formula]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over the Real Line 소절, wave_equ.tex:182–196; Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, wave_equ_Rn.tex:91–221"
    checked: original
    note: "첫째 자리는 구간 [x − ct, x + ct] 를 (x, t) 에서의 'domain of determinacy' 라 하고, [a, b] 의 처음 값이 영향을 주는 곳 a − ct ≤ x ≤ b + ct 를 'range of influence' 라 부른다. (2)와 (3), (4)가 그 말을 진술로 적은 것이다. 둘째 자리는 공간의 차원이 n 일 때 뿔의 밑면에서 u 와 ∂u/∂t 가 0 이면 뿔에서 u = 0 이라는 정리를 에너지로 증명한다. (2)는 n = 1 인 경우에 해당하고, 이 항목은 에너지 대신 일반해로 증명한다. 출처의 증명은 t = s/√c 로 바꾸면 c = 1 이 된다고 적는데(116행), 그 장의 방정식 ∂²u/∂t² − c²Δu = 0 에서 계수가 1 이 되는 것은 t = s/c 일 때이다."
  - ref: lebl-diffyqs
    loc: "4.8절 D'Alembert solution of the wave equation, 4.8.4 소절 Some remarks (p.256)"
    checked: original
    note: "출처는 해가 구간 [x − at, x + at] 의 초기조건만 쓴다는 것을 지적하고 그 끝점을 wavefronts 라 부른다. a = 1 일 때 x = 0, t = 1 에 있는 관찰자가 [−1, 1] 의 초기조건만 보았다는 이야기를 덧붙인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이다. 파동방정식 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (ii)의 것이고, 구간 위의 실함수의 두 번 연속미분가능은 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 것이다. $\int_\alpha^\beta$는 [[oriented-integral|방향 있는 적분]]이다.

**특성삼각형.** $x_0$이 실수이고 $t_0 > 0$이라 하자. $a = x_0 - ct_0$, $b = x_0 + ct_0$으로 두고
$$
\begin{aligned}
K &= \{(x, t) \in \mathbb{R}^2 : 0 \le t \le t_0, \\
&\qquad |x - x_0| \le c(t_0 - t)\}, \\
D &= \{(x, t) \in \mathbb{R}^2 : 0 \le t, \\
&\qquad |x - x_0| < c(t_0 - t)\}, \\
G &= \{(x, t) \in D : 0 < t\}
\end{aligned}
$$
라 하자. $K$를 꼭짓점이 $(x_0, t_0)$인 **특성삼각형**(characteristic triangle)이라 하고, 그 밑변에 해당하는 닫힌구간 $[a, b]$를 $(x_0, t_0)$의 **의존 구간**(domain of dependence)이라 한다. $D$는 $K$에서 두 빗변을 뺀 것이고 $G$는 거기에서 밑변도 뺀 것이다. $G \subseteq D \subseteq K$이고 $G$는 $\mathbb{R}^2$의 열린집합이다.

다음이 성립한다.

1. (삼각형 안의 달랑베르 공식) $u : D \to \mathbb{R}$가 $D$에서 연속이고 $G$에서 파동방정식의 해라 하자.
   - (i) $x$에서의 값이 $u(x, 0)$인 함수 $f : (a, b) \to \mathbb{R}$는 두 번 연속미분가능하다. $a < x < b$인 모든 $x$에서 [[one-sided-limit|오른쪽 극한]] $g(x) = \lim_{t \to 0^+}\partial_2 u(x, t)$가 있고, 이렇게 정한 $g : (a, b) \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하다.
   - (ii) $D$의 모든 점 $(x, t)$에서 $a < x - ct \le x + ct < b$이고
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \frac{f(x + ct) + f(x - ct)}{2} \\
     &\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy
     \end{aligned}
     $$
     이다.
   - (iii) $U$가 $D$를 부분집합으로 갖는 $\mathbb{R}^2$의 열린집합에서 정해진 연속미분가능한 함수이고 $D$에서 $U = u$이면, $a < x < b$인 모든 $x$에서 $g(x) = \partial_2 U(x, 0)$이다.
2. (**밑변이 해를 정한다**) $u, \tilde{u} : D \to \mathbb{R}$가 모두 (1)의 가정을 만족하고, $a < x < b$인 모든 $x$에서
   $$
   \begin{aligned}
   &u(x, 0) = \tilde{u}(x, 0), \\
   &\lim_{t \to 0^+}\partial_2 u(x, t) \\
   &\quad = \lim_{t \to 0^+}\partial_2 \tilde{u}(x, t)
   \end{aligned}
   $$
   이면 $D$에서 $u = \tilde{u}$이다. $u$와 $\tilde{u}$가 $K$에서 정해진 연속함수의 제한이면 그 두 연속함수는 $K$에서, 특히 꼭짓점 $(x_0, t_0)$에서도 같다.

(3)과 (4)에서 $\alpha \le \beta$는 실수이고, $f : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능, $g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하며, $u : \mathbb{R}^2 \to \mathbb{R}$는 $u(x, 0) = f(x)$, $\partial_2 u(x, 0) = g(x)$인 파동방정식의 해이다([[dalembert-formula|달랑베르 공식]]의 (1)).

3. (**유한한 전파 속도**) $x < \alpha$이거나 $x > \beta$인 모든 $x$에서 $f(x) = g(x) = 0$이라 하자.
   - (i) $x < \alpha - c|t|$이거나 $x > \beta + c|t|$이면 $u(x, t) = 0$이다.
   - (ii) $t > 0$이고 $x - ct \le \alpha$, $\beta \le x + ct$이면
     $$
     u(x, t) = \frac{1}{2c}\int_\alpha^\beta g(y)\,dy
     $$
     이다. $t < 0$이고 $x + ct \le \alpha$, $\beta \le x - ct$이면 $u(x, t) = -\frac{1}{2c}\int_\alpha^\beta g(y)\,dy$이다. 이 두 값은 $f$에 따라 달라지지 않는다.
4. (영향을 주는 곳) $\tilde{f}$, $\tilde{g}$도 $f$, $g$와 같은 가정을 만족하고 $\tilde{u}$가 그 해라 하자. $x < \alpha$이거나 $x > \beta$인 모든 $x$에서 $f(x) = \tilde{f}(x)$, $g(x) = \tilde{g}(x)$이면, $x < \alpha - c|t|$이거나 $x > \beta + c|t|$인 모든 $(x, t)$에서 $u(x, t) = \tilde{u}(x, t)$이다.
:::

:::english
$c$ is a positive real number, and solutions of the wave equation $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$ are twice continuously differentiable.

**The characteristic triangle.** Let $x_0$ be a real number and $t_0 > 0$. Put $a = x_0 - ct_0$, $b = x_0 + ct_0$, $K = \{(x, t) : 0 \le t \le t_0,\ |x - x_0| \le c(t_0 - t)\}$, $D = \{(x, t) : 0 \le t,\ |x - x_0| < c(t_0 - t)\}$ and $G = \{(x, t) \in D : 0 < t\}$. $K$ is the **characteristic triangle** with vertex $(x_0, t_0)$, and the closed interval $[a, b]$ is the **domain of dependence** of $(x_0, t_0)$. $G$ is open.

1. (d'Alembert's formula inside the triangle) Let $u : D \to \mathbb{R}$ be continuous on $D$ and a solution of the wave equation on $G$. (i) The function $f(x) = u(x, 0)$ on $(a, b)$ is twice continuously differentiable, the limit $g(x) = \lim_{t \to 0^+}\partial_2 u(x, t)$ exists for all $x \in (a, b)$, and $g$ is continuously differentiable. (ii) For every $(x, t) \in D$ we have $a < x - ct \le x + ct < b$ and $u(x, t) = \frac{1}{2}\bigl(f(x + ct) + f(x - ct)\bigr) + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy$. (iii) If $U$ is a continuously differentiable function on an open set of $\mathbb{R}^2$ containing $D$ and $U = u$ on $D$, then $g(x) = \partial_2 U(x, 0)$ for $a < x < b$.
2. (**The base determines the solution**) If $u, \tilde{u} : D \to \mathbb{R}$ both satisfy the assumptions of (1), $u(x, 0) = \tilde{u}(x, 0)$ and $\lim_{t \to 0^+}\partial_2 u(x, t) = \lim_{t \to 0^+}\partial_2\tilde{u}(x, t)$ for $a < x < b$, then $u = \tilde{u}$ on $D$. If they are restrictions of continuous functions on $K$, these agree on $K$, in particular at the vertex $(x_0, t_0)$.

In (3) and (4), $\alpha \le \beta$ are real numbers, $f$ is twice continuously differentiable and $g$ continuously differentiable on $\mathbb{R}$, and $u : \mathbb{R}^2 \to \mathbb{R}$ is the solution of the wave equation with $u(x, 0) = f(x)$ and $\partial_2 u(x, 0) = g(x)$.

3. (**Finite speed of propagation**) Let $f(x) = g(x) = 0$ whenever $x < \alpha$ or $x > \beta$. (i) If $x < \alpha - c|t|$ or $x > \beta + c|t|$, then $u(x, t) = 0$. (ii) If $t > 0$, $x - ct \le \alpha$ and $\beta \le x + ct$, then $u(x, t) = \frac{1}{2c}\int_\alpha^\beta g(y)\,dy$. If $t < 0$, $x + ct \le \alpha$ and $\beta \le x - ct$, then $u(x, t) = -\frac{1}{2c}\int_\alpha^\beta g(y)\,dy$. Neither value depends on $f$.
4. (Where a change is felt) Let $\tilde{f}$, $\tilde{g}$ satisfy the same assumptions as $f$, $g$, with solution $\tilde{u}$. If $f(x) = \tilde{f}(x)$ and $g(x) = \tilde{g}(x)$ whenever $x < \alpha$ or $x > \beta$, then $u(x, t) = \tilde{u}(x, t)$ whenever $x < \alpha - c|t|$ or $x > \beta + c|t|$.
:::

## 직관

파동의 소식은 속도 $c$로 전해집니다. 시각 $t_0$에 자리 $x_0$에 있는 사람에게 닿을 수 있는 것은 시각 $0$에 $x_0$에서 $ct_0$ 안쪽에 있던 일뿐입니다. 그보다 먼 곳에서 무엇이 일어났는지는 아직 모릅니다. 의존 구간은 이 사람이 알 수 있는 처음 값의 범위이고, 특성삼각형은 거기에서 시작해 소식이 지나오는 자리와 시각을 모은 것입니다.

(1)과 (2)에서는 삼각형 밖에 대하여 아무 말도 하지 않습니다. 삼각형 밖에서 $u$가 방정식을 만족하지 않아도, 아예 정해져 있지 않아도 됩니다. 증명이 되는 까닭은 삼각형이 볼록이기 때문입니다. 볼록인 곳에서 해는 두 파동의 합이고, 두 파동은 밑변의 값만으로 정해집니다.

(3)은 같은 이야기를 거꾸로 본 것입니다. 처음에 $[\alpha, \beta]$에서만 일이 일어났다면 시각 $t$에 그 소식이 닿은 곳은 양쪽으로 $c|t|$만큼 넓힌 구간뿐입니다. (3)의 (ii)는 소식이 지나간 뒤를 말합니다. 처음 모양 $f$는 지나가고 나면 자취를 남기지 않지만, 처음 속도 $g$는 그 적분에 비례하는 높이를 남깁니다.

## 증명

:::idea
$G$는 볼록이고 $G$의 점의 $x + ct$ 전체와 $x - ct$ 전체는 모두 $(a, b)$입니다. 일반해로 쓰면 $u$는 밑변을 넘어서까지 넓혀지고, 넓힌 함수의 밑변의 값으로 달랑베르 식을 얻습니다. (3)은 달랑베르 식의 각 항이 언제 $0$인지 보는 것입니다.
:::

:::hint
$(x, t) \in D$이면 $x + ct < b$이고 $x - ct > a$입니다. 거꾸로 $a < \xi < b$이면 $x + ct = \xi$인 $G$의 점이 있습니다.
:::

:::proof
**1의 증명.** $|x - x_0| < c(t_0 - t)$는 $x + ct < b$이고 $x - ct > a$라는 것과 같다. 따라서 $G$는 세 부등식 $t > 0$, $x + ct < b$, $x - ct > a$로 정해지는 집합이고, 각 부등식은 볼록인 열린집합을 정하므로 $G$는 볼록인 열린집합이다. $(x, t) \in D$이면 $t \ge 0$이므로 $a < x - ct \le x + ct < b$이다.

$I = \{x + ct : (x, t) \in G\}$, $J = \{x - ct : (x, t) \in G\}$라 하면 방금 본 것에서 $I \subseteq (a, b)$, $J \subseteq (a, b)$이다. $a < \xi < b$이면 $t > 0$이 충분히 작을 때 $a < \xi - 2ct$이고 $\xi + 2ct < b$이므로 $(\xi - ct, t)$와 $(\xi + ct, t)$는 $G$의 점이다. 따라서 $\xi \in I$이고 $\xi \in J$이다. 곧 $I = J = (a, b)$이다.

[[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)에 의해 두 번 연속미분가능한 $F, H : (a, b) \to \mathbb{R}$가 있어 $G$에서 $u(x, t) = F(x + ct) + H(x - ct)$이다. $D$의 점에서도 오른쪽 식의 값이 정해지고 그 식은 $D$에서 연속이다. $u$도 $D$에서 연속이고 $D$의 점 $(x, 0)$에는 $t > 0$인 $G$의 점 $(x, t)$가 얼마든지 가까이 있으므로 이 식은 $D$에서 성립한다. 그러므로 $f = F + H$는 두 번 연속미분가능하다. 같은 항목의 (1)에 의해 $G$에서 $\partial_2 u(x, t) = c\,F'(x + ct) - c\,H'(x - ct)$이므로 $g(x) = c\,F'(x) - c\,H'(x)$이고 $g$는 연속미분가능하다. 이것이 (i)이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)에 의해 $\frac{1}{2c}\int_{x - ct}^{x + ct} g$는 $\frac{1}{2}(F - H)(x + ct) - \frac{1}{2}(F - H)(x - ct)$이고, 여기에 $\frac{1}{2}(F + H)(x + ct) + \frac{1}{2}(F + H)(x - ct)$를 더하면 $u(x, t)$이다. 이것이 (ii)이다. (iii)에서는 $\partial_2 U$가 $(x, 0)$에서 연속이고 $G$에서 $\partial_2 U = \partial_2 u$이므로 극한이 $\partial_2 U(x, 0)$이다.

**2의 증명.** (1)의 (ii)에서 두 함수의 $f$와 $g$가 같으므로 $D$에서 $u = \tilde{u}$이다. $K$의 점 $(x, t)$에 대하여, 밑변의 가운데 점 $(x_0, 0)$은 $D$의 점이고 $0 < \theta \le 1$이면 $(1 - \theta)(x, t) + \theta(x_0, 0)$은
$$
\begin{aligned}
&|(1 - \theta)(x - x_0)| \\
&\quad \le (1 - \theta)c(t_0 - t) \\
&\quad < c\bigl(t_0 - (1 - \theta)t\bigr)
\end{aligned}
$$
를 만족하므로 $D$의 점이다. $\theta \to 0^+$으로 보내면 $K$에서 연속인 두 함수의 $(x, t)$에서의 값이 같다.

**3의 증명.** (i) $x > \beta + c|t|$이면 $x - ct$와 $x + ct$, 그리고 그 사이의 모든 수가 $\beta$보다 크다. 달랑베르 식의 세 항이 모두 $0$이다. $x < \alpha - c|t|$이면 모두 $\alpha$보다 작다.

(ii) $f$는 연속이고 $x < \alpha$이거나 $x > \beta$인 곳에서 $0$이므로 $f(\alpha) = f(\beta) = 0$이다. 따라서 $f(x - ct) = f(x + ct) = 0$이다. $g$는 $x - ct$와 $\alpha$ 사이, $\beta$와 $x + ct$ 사이에서 $0$이므로([[continuous-function|연속함수]]이므로 끝점 $\alpha$, $\beta$에서도 $0$이다) 적분을 세 구간으로 나누면([[oriented-integral|방향 있는 적분]]의 (2)) $\int_{x - ct}^{x + ct} g = \int_\alpha^\beta g$이다. $t < 0$이면 $x - ct$와 $x + ct$의 자리가 바뀌므로 $\int_{x - ct}^{x + ct} g = -\int_{x + ct}^{x - ct} g = -\int_\alpha^\beta g$이다.

**4의 증명.** $u - \tilde{u}$는 처음 값이 $f - \tilde{f}$, $g - \tilde{g}$인 해이다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)). (3)의 (i)을 쓴다.
:::

## 예시와 반례

:::example[지나가고 나면 고요해지는 모양과 자취를 남기는 속도]
$|x| < 1$이면 $q(x) = (1 - x^2)^3$, $|x| \ge 1$이면 $q(x) = 0$이라 합시다. $q$는 두 번 연속미분가능합니다. $x = \pm 1$에서 $(1 - x^2)^3$과 그 도함수, 이계도함수가 모두 $0$이기 때문입니다.

$f = q$, $g = 0$이면 $x = 3$에 있는 사람이 보는 높이는 $u(3, t) = \frac{1}{2}q(3 - ct) + \frac{1}{2}q(3 + ct)$입니다. $t > 0$에서 이것이 $0$이 아닌 것은 $2 < ct < 4$일 때뿐입니다. 소식은 $t = 2/c$에 닿고 $t = 4/c$에 완전히 지나갑니다.

$f = 0$, $g = q$이면 $ct \le 2$일 때 $u(3, t) = 0$이고, $ct \ge 4$이면 (3)의 (ii)에 의해
$$
\begin{aligned}
u(3, t) &= \frac{1}{2c}\int_{-1}^{1}(1 - y^2)^3\,dy \\
&= \frac{16}{35c}
\end{aligned}
$$
입니다. $x = 3$인 곳의 줄은 $ct = 2$부터 올라가기 시작해 $ct = 4$부터는 $\frac{16}{35c}$만큼 올라간 자리에 머뭅니다.
:::

:::counterexample[밑변의 일부만 같은 두 처음 모양]
$c = 1$이고 $q$는 위 예시의 함수라 합시다. $f = 0$과 $\tilde{f}(x) = q(x - 2)$, $g = \tilde{g} = 0$의 해를 $u$, $\tilde{u}$라 하면 $x \le 1$인 곳에서 두 처음 모양은 모두 $0$입니다. $(0, 2)$의 의존 구간은 $[-2, 2]$이고 두 처음 모양은 그 가운데 $[-2, 1]$에서 같습니다. 그러나 $u(0, 2) = 0$이고 $\tilde{u}(0, 2) = \frac{1}{2}\tilde{f}(2) = \frac{1}{2}$입니다. 의존 구간의 끝점 가까이를 뺄 수 없습니다.
:::

## 확인 질문

:::check[g = 0 이면 u(x₀, t₀) 를 정하는 데 의존 구간의 모든 값이 필요한가?]
아닙니다. $u(x_0, t_0) = \frac{1}{2}(f(x_0 + ct_0) + f(x_0 - ct_0))$이므로 의존 구간의 두 끝점의 값만 쓰입니다. 안쪽의 값이 쓰이는 것은 $g$입니다. (2)는 $f$와 $g$를 함께 볼 때 의존 구간 $[a, b]$로 충분하다는 진술입니다. 위 반례는 끝점 가까이를 빼면 안 된다는 것을 $f$로 보인 것이고, $g$로 보면 $[a, b]$ 안의 아무리 짧은 구간도 뺄 수 없습니다. 그 구간 안에서만 양수이고 다른 곳에서 $0$인 $g$는 $u(x_0, t_0) > 0$을 줍니다.
:::

:::check[처음 값이 [−1, 1] 밖에서 0 이고 c = 340 이면 x = 1021 에서 처음으로 변화를 느낄 수 있는 시각은 언제인가?]
$x > 1 + c|t|$이면 $u(x, t) = 0$이므로 $1021 > 1 + 340t$, 곧 $t < 3$이면 $u = 0$입니다. $u$는 연속이므로 $t = 3$에서도 $0$입니다. 실제로 언제 느끼는지는 $f$와 $g$에 달려 있지만 $t = 3$보다 이를 수는 없습니다.
:::
