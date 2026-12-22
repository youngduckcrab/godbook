---
title: 복소수값 이상적분의 치환과 부분적분
title_en: Substitution and Integration by Parts for Complex-Valued Improper Integrals
aliases: [복소수값 이상적분의 치환적분, 복소수값 이상적분의 부분적분, 이상적분의 역수 치환, 이상적분의 평행이동, change of variables in complex-valued improper integrals, integration by parts for improper integrals]
kind: theorem
field: real-analysis
msc: ["26A42", "40A10"]
level: undergrad
summary: "연속인 복소수값 함수의 이상적분에서 순증가하거나 순감소하는 연속미분가능한 함수로 변수를 바꾸는 식을 증명하고, 일차 치환과 역수 치환을 따로 적는다. 도함수의 이상적분이 수렴할 필요충분조건과 그 값이 양 끝값의 차라는 것, 양 끝값으로 쓰는 부분적분 공식도 증명한다."
requires: [improper-integral-of-complex-valued-function, complex-number, complex-field, interval, unbounded-interval-notation, derivative-and-monotonicity, continuously-differentiable, derivative-of-complex-valued-function, continuous-map, fundamental-theorem-for-complex-valued-functions, composition-of-continuous-maps, continuity-of-complex-operations, integral-of-complex-valued-function, derivative-rules, improper-integral, addition-law-of-complex-exponential, limits-of-exponential-logarithm-and-powers, definition-of-pi, square-root-exists]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 소절 Change of Variable in an Improper Integral, Theorem 3.4.13 과 그 앞 문단, trench_real_analysis.tex:11900–11924; Example 3.4.16, tex:11926–11940; Example 3.4.17, tex:11942–11954; Example 3.4.5, tex:11244–11251; 연습문제 3.4.5 의 (a), tex:12009–12022"
    checked: original
    note: "출처 Theorem 3.4.13 은 φ 가 단조이고 φ′ 이 반열린구간에서 국소 적분가능하며 그 구간을 J 위로 보내고 f 가 J 에서 국소 적분가능하면 f 의 이상적분과 f(φ(t))|φ′(t)| 의 이상적분이 함께 수렴하거나 발산하고 값이 같다는 것이며, 열린구간의 판을 덧붙인다. 증명은 적지 않는다('We omit the proof'). 이 항목의 (1)은 f 가 연속인 복소수값 함수이고 φ 가 연속미분가능하고 순증가하거나 순감소하는 경우로 좁힌 것이고, |φ′| 을 써서 두 경우를 한 식으로 적는 것은 출처와 같다. Example 3.4.17 의 치환 φ(t) = 1/t 가 이 항목의 (3)의 치환이다. 예시 '역수 치환으로 구하는 적분'도 같은 치환으로 [1, ∞) 를 (0, 1] 로 옮긴다. Example 3.4.16 은 치환 x = √t 로 sin(x²) 의 적분을 바꾸며, 확인 질문 '연속인 f 의 0 보다 큰 실수 위의 이상적분을 x = t² 으로 바꾸면 어떤 식이 되는가?'가 그 거꾸로의 치환이다. 연습문제 3.4.5 의 (a)는 exp(−x)xⁿ 의 적분을 구하게 하고, n = 1 인 경우가 예시 '부분적분으로 구하는 t exp(c₀t) 의 적분'에서 c₀ = −1 로 둔 것이다. Example 3.4.5 는 cos x 의 [0, ∞) 위의 적분이 발산한다는 것이고, 반례 '유계이지만 오른쪽 끝값이 없는 exp(it)'의 결론에서 허수부가 그 적분이다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/MellinTransform.lean, 정리 mellin_comp_mul_left (132–147), mellin_comp_inv (153–155)"
    checked: original
    note: "출처의 두 정리는 (0, ∞) 위의 적분에서 t 를 at (a > 0)로, t 를 t⁻¹ 로 바꾸는 식을 멜린 변환으로 적은 것이다. 이 항목의 (2)와 (3)을 (0, ∞) 에 쓴 것이 그 바탕이다. 출처의 적분은 르베그 적분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이상적분의 구간, 그 끝, 복소수값 함수의 국소 적분가능과 이상적분 $\int_J f$, 왼쪽·오른쪽 끝값은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 구간은 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]], 실함수의 연속미분가능은 [[continuously-differentiable]], 복소수값 함수의 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $J$와 $J^*$은 이상적분의 구간이고 $J$의 끝은 $a$, $b$이다.

1. (**치환**) $f : J \to \mathbb{C}$가 연속이고, $\varphi : J^* \to \mathbb{R}$가 연속미분가능하고 순증가하거나 순감소하며, $\varphi$의 값 전체의 집합이 $J$라 하자. 그러면 $t$에서의 값이 $f(\varphi(t))\,|\varphi'(t)|$인 함수 $J^* \to \mathbb{C}$는 연속이고, 그 이상적분이 수렴하는 것은 정확히 $f$의 이상적분이 수렴할 때이며, 이때
   $$
   \begin{aligned}
   &\int_J f(x)\,dx \\
   &\quad = \int_{J^*} f(\varphi(t))\,|\varphi'(t)|\,dt
   \end{aligned}
   $$
   이다.
2. (일차 치환) $f : J \to \mathbb{C}$가 연속이고 $m$, $k$가 실수이며 $m \ne 0$이라 하자. $J_{m,k} = \{t \in \mathbb{R} : mt + k \in J\}$는 이상적분의 구간이고, $f$의 이상적분이 수렴하는 것은 정확히 $J_{m,k}$ 위의 $f(mt + k)$의 이상적분이 수렴할 때이며, 이때
   $$
   \begin{aligned}
   &\int_J f(x)\,dx \\
   &\quad = |m| \int_{J_{m,k}} f(mt + k)\,dt
   \end{aligned}
   $$
   이다. 특히 이상적분이 수렴할 때 다음이 성립한다.
   - (i) (평행이동과 크기 바꾸기) $J = \mathbb{R}$이면
     $$
     \begin{aligned}
     &\int_{-\infty}^{\infty} f(x + k)\,dx \\
     &\quad = \int_{-\infty}^{\infty} f(x)\,dx, \\
     &\int_{-\infty}^{\infty} f(mx)\,dx \\
     &\quad = \frac{1}{|m|} \int_{-\infty}^{\infty} f(x)\,dx
     \end{aligned}
     $$
     이다. $J = (0, \infty)$이고 $m > 0$이면 $\int_0^\infty f(mx)\,dx = \frac{1}{m} \int_0^\infty f(x)\,dx$이다.
   - (ii) (뒤집기) $J_{-1,0} = \{t \in \mathbb{R} : -t \in J\}$이고 $\int_J f(x)\,dx = \int_{J_{-1,0}} f(-t)\,dt$이다.
3. (역수 치환) $f : (0, \infty) \to \mathbb{C}$가 연속이라 하자. 다음 세 줄의 각각에서, 한쪽의 이상적분이 수렴하는 것은 정확히 다른 쪽의 이상적분이 수렴할 때이고, 이때 두 값은 같다.
   $$
   \begin{aligned}
   \int_0^\infty f(x)\,dx &= \int_0^\infty \frac{f(1/t)}{t^2}\,dt, \\
   \int_0^1 f(x)\,dx &= \int_1^\infty \frac{f(1/t)}{t^2}\,dt, \\
   \int_1^\infty f(x)\,dx &= \int_0^1 \frac{f(1/t)}{t^2}\,dt
   \end{aligned}
   $$
   여기서 $\int_0^1$은 $(0, 1]$ 위의 이상적분이고 $\int_1^\infty$는 $[1, \infty)$ 위의 이상적분이다.
4. (**도함수의 이상적분**) $G : J \to \mathbb{C}$가 연속미분가능하다고 하자. $G'$의 이상적분이 수렴하는 것은 정확히 $G$의 왼쪽 끝값과 오른쪽 끝값이 모두 있을 때이다. 왼쪽 끝값이 $K_1$, 오른쪽 끝값이 $K_2$이면
   $$
   \int_J G' = K_2 - K_1
   $$
   이다.
5. (**부분적분**) $u, v : J \to \mathbb{C}$가 연속미분가능하고, 곱 $uv$의 왼쪽 끝값이 $K_1$, 오른쪽 끝값이 $K_2$라 하자. 그러면 $uv'$의 이상적분이 수렴하는 것은 정확히 $u'v$의 이상적분이 수렴할 때이고, 이때
   $$
   \int_J u v' = K_2 - K_1 - \int_J u' v
   $$
   이다.
:::

:::english
Intervals of improper integration, their ends, local integrability and improper integrals $\int_J f$ of complex-valued functions, and left and right end values are those of the entry on the improper integral of a complex-valued function. Complex numbers, $i$, the operations of the field $\mathbb{C}$, and the convention of writing real numbers in the place of complex numbers are those of their entries. Intervals are those of the entries on intervals and on the notation for unbounded intervals; strictly increasing and strictly decreasing functions, continuously differentiable real functions, and continuous differentiability and derivatives of complex-valued functions are those of their entries. Continuity is that of the entry on continuous maps between topological spaces. Below, $J$ and $J^*$ are intervals of improper integration, and the ends of $J$ are $a$, $b$.

1. (**Substitution**) Let $f : J \to \mathbb{C}$ be continuous, let $\varphi : J^* \to \mathbb{R}$ be continuously differentiable and strictly increasing or strictly decreasing, and let the set of values of $\varphi$ be $J$. Then the function $J^* \to \mathbb{C}$ with value $f(\varphi(t))\,|\varphi'(t)|$ at $t$ is continuous, its improper integral converges exactly when that of $f$ converges, and then
   $$
   \begin{aligned}
   &\int_J f(x)\,dx \\
   &\quad = \int_{J^*} f(\varphi(t))\,|\varphi'(t)|\,dt.
   \end{aligned}
   $$
2. (Linear substitution) Let $f : J \to \mathbb{C}$ be continuous and let $m$, $k$ be real numbers with $m \ne 0$. Then $J_{m,k} = \{t \in \mathbb{R} : mt + k \in J\}$ is an interval of improper integration, the improper integral of $f$ converges exactly when that of $f(mt + k)$ over $J_{m,k}$ converges, and then
   $$
   \begin{aligned}
   &\int_J f(x)\,dx \\
   &\quad = |m| \int_{J_{m,k}} f(mt + k)\,dt.
   \end{aligned}
   $$
   In particular, when the improper integral converges, the following hold.
   - (i) (Translation and scaling) If $J = \mathbb{R}$, then
     $$
     \begin{aligned}
     &\int_{-\infty}^{\infty} f(x + k)\,dx \\
     &\quad = \int_{-\infty}^{\infty} f(x)\,dx, \\
     &\int_{-\infty}^{\infty} f(mx)\,dx \\
     &\quad = \frac{1}{|m|} \int_{-\infty}^{\infty} f(x)\,dx.
     \end{aligned}
     $$
     If $J = (0, \infty)$ and $m > 0$, then $\int_0^\infty f(mx)\,dx = \frac{1}{m} \int_0^\infty f(x)\,dx$.
   - (ii) (Reflection) $J_{-1,0} = \{t \in \mathbb{R} : -t \in J\}$ and $\int_J f(x)\,dx = \int_{J_{-1,0}} f(-t)\,dt$.
3. (Reciprocal substitution) Let $f : (0, \infty) \to \mathbb{C}$ be continuous. In each of the following three lines, the improper integral on one side converges exactly when the one on the other side does, and then the two values are equal.
   $$
   \begin{aligned}
   \int_0^\infty f(x)\,dx &= \int_0^\infty \frac{f(1/t)}{t^2}\,dt, \\
   \int_0^1 f(x)\,dx &= \int_1^\infty \frac{f(1/t)}{t^2}\,dt, \\
   \int_1^\infty f(x)\,dx &= \int_0^1 \frac{f(1/t)}{t^2}\,dt
   \end{aligned}
   $$
   Here $\int_0^1$ is the improper integral over $(0, 1]$ and $\int_1^\infty$ the improper integral over $[1, \infty)$.
4. (**Improper integral of a derivative**) Let $G : J \to \mathbb{C}$ be continuously differentiable. The improper integral of $G'$ converges exactly when $G$ has both a left end value and a right end value. If the left end value is $K_1$ and the right end value is $K_2$, then
   $$
   \int_J G' = K_2 - K_1.
   $$
5. (**Integration by parts**) Let $u, v : J \to \mathbb{C}$ be continuously differentiable, and let the product $uv$ have left end value $K_1$ and right end value $K_2$. Then the improper integral of $uv'$ converges exactly when that of $u'v$ converges, and then
   $$
   \int_J u v' = K_2 - K_1 - \int_J u' v.
   $$
:::

## 직관

닫힌구간에서 하던 치환적분과 부분적분을 이상적분으로 옮기는 항목입니다. 닫힌구간 $[c, d]$에서 식을 쓴 뒤 $c$와 $d$를 끝으로 보내면 되는데, 끝이 어떤 꼴인지 매번 따지지 않도록 "$[c, d]$를 충분히 넓게 잡으면"이라는 판정 하나로 처리합니다.

(1)의 $|\varphi'(t)|$는 눈금의 간격입니다. 같은 길을 다른 눈금의 자로 재면 숫자는 달라지지만 길이는 그대로인 것처럼, $t$의 눈금으로 옮긴 만큼 $|\varphi'(t)|$를 곱해 두면 적분은 바뀌지 않습니다. $\varphi$가 순감소하면 길을 거꾸로 걷게 되어 방향 있는 적분의 부호가 바뀌고, $\varphi' \le 0$에서 나오는 부호가 그것을 지웁니다. 그래서 절댓값 하나로 두 경우가 같은 식이 됩니다.

(3)의 역수 치환은 $0$ 가까이와 $\infty$ 가까이를 맞바꿉니다. $0$ 근처에서 까다로운 적분을 먼 곳의 적분으로 옮겨 볼 수 있습니다.

(4)는 미적분의 기본정리이고, 빼는 두 수가 함숫값에서 끝값으로 바뀐 것뿐입니다. $J$가 끝을 품으면 끝값은 그 점의 값이므로 $[a, \infty)$에서는 $K_1 = G(a)$입니다. (5)는 곱의 미분 $(uv)' = u'v + uv'$에 (4)를 쓴 것입니다.

## 증명

:::idea
(1)은 닫힌구간의 치환적분을 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (3)의 판정과 잇는다. $\varphi$가 $J^*$의 넓은 닫힌구간을 $J$의 넓은 닫힌구간으로 보내고 그 반대도 되기 때문이다. (4)는 한 점에서 구간을 나누어 끝마다 본다.
:::

:::hint
$\varphi$가 순증가이고 $r < s$가 $J$의 원소이면 $\varphi(r^*) = r$, $\varphi(s^*) = s$인 $r^*$, $s^*$이 있습니다. $c^* \le r^*$이면 $\varphi(c^*) \le r$입니다.
:::

:::hint
(5)에서는 $uv'$과 $u'v$ 가운데 하나의 이상적분이 수렴하면 다른 하나를 $(uv)'$과의 차로 쓸 수 있습니다.
:::

:::proof
"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이고, "기본정리 (n)"은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 번호이다.

**1의 증명.** $\varphi$와 $\varphi'$은 연속이고 $f$가 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]과 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 $F(t) = f(\varphi(t))\,|\varphi'(t)|$는 연속이고, 따라서 국소 적분가능하다(이상적분 (1)의 (ii)).

$\varphi$가 순증가라 하자. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $\varphi' \ge 0$이므로 $|\varphi'| = \varphi'$이고, 기본정리 (3)에 의해 $c^* < d^*$인 $J^*$의 모든 원소에서
$$
\int_{c^*}^{d^*} F = \int_{\varphi(c^*)}^{\varphi(d^*)} f
$$
이다. $\int_J f = L$이라 하고 $\varepsilon > 0$이라 하자. 이상적분 (3)이 주는 $J$의 원소 $r < s$에 대하여 $\varphi$의 값 전체가 $J$이므로 $\varphi(r^*) = r$, $\varphi(s^*) = s$인 $J^*$의 원소 $r^*$, $s^*$이 있고, 순증가이므로 $r^* < s^*$이다. $c^* \le r^*$, $s^* \le d^*$이면 $\varphi(c^*) \le r$, $s \le \varphi(d^*)$이고 두 값은 $J$의 원소이므로 $|\int_{c^*}^{d^*} F - L| < \varepsilon$이다. 이상적분 (3)에 의해 $\int_{J^*} F = L$이다. 거꾸로 $\int_{J^*} F = L$이고 $\varepsilon$에 대하여 $r^* < s^*$을 얻었다고 하자. $r = \varphi(r^*) < s = \varphi(s^*)$로 두고 $c \le r$, $s \le d$인 $J$의 원소 $c$, $d$를 잡으면 $c = \varphi(c^*)$, $d = \varphi(d^*)$인 $J^*$의 원소 $c^*$, $d^*$이 있다. $\varphi$가 순증가이므로 $r^* < c^*$이면 $r < c$가 되어 모순이고, 따라서 $c^* \le r^*$이다. 같은 까닭으로 $s^* \le d^*$이다. 그러므로 $|\int_c^d f - L| = |\int_{c^*}^{d^*} F - L| < \varepsilon$이고 $\int_J f = L$이다.

$\varphi$가 순감소라 하자. 같은 항목의 (3)에 의해 $\varphi' \le 0$이므로 $|\varphi'| = -\varphi'$이고, $c^* < d^*$이면
$$
\begin{aligned}
\int_{c^*}^{d^*} F &= -\int_{\varphi(c^*)}^{\varphi(d^*)} f \\
&= \int_{\varphi(d^*)}^{\varphi(c^*)} f
\end{aligned}
$$
이다([[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (4)의 (ii)). $\int_J f = L$이고 $r < s$가 $\varepsilon$에 대한 두 점이면 $\varphi(r^*) = s$, $\varphi(s^*) = r$인 $r^*$, $s^*$을 잡는다. 순감소이므로 $r^* < s^*$이고, $c^* \le r^*$, $s^* \le d^*$이면 $\varphi(d^*) \le r$, $s \le \varphi(c^*)$이므로 $|\int_{c^*}^{d^*} F - L| < \varepsilon$이다. 거꾸로 $\int_{J^*} F = L$이고 $r^* < s^*$이 $\varepsilon$에 대한 두 점이면 $r = \varphi(s^*) < s = \varphi(r^*)$로 둔다. $c \le r$, $s \le d$인 $J$의 원소를 $c = \varphi(d^*)$, $d = \varphi(c^*)$로 쓰면 순감소이므로 $s^* \le d^*$이고 $c^* \le r^*$이며, $|\int_c^d f - L| = |\int_{c^*}^{d^*} F - L| < \varepsilon$이다.

**2의 증명.** $m > 0$이면 $mt + k \in J$인 것은 $J$를 정하는 부등식을 $t$에 대해 푼 것이므로 $J_{m,k}$는 $J$와 같은 꼴이고, 실수인 끝 $e$는 $(e - k)/m$으로, $\infty$와 $-\infty$는 그대로 옮겨진다. $m < 0$이면 부등호의 방향이 바뀌어 왼쪽 끝과 오른쪽 끝이 서로 바뀐다. 어느 경우에도 세 꼴 가운데 하나이다. $\varphi(t) = mt + k$로 정한 $\varphi : J_{m,k} \to \mathbb{R}$는 연속미분가능하고 $\varphi' = m$이며, $m > 0$이면 순증가, $m < 0$이면 순감소이다. $x \in J$이면 $t = (x - k)/m \in J_{m,k}$이고 $\varphi(t) = x$이므로 값 전체의 집합은 $J$이다. (1)에 의해 $f(mt + k)\,|m|$의 이상적분과 $f$의 이상적분은 함께 수렴하고 값이 같다. $|m| \ne 0$이므로 이상적분 (5)에 의해 $f(mt + k)$의 이상적분은 $f(mt + k)\,|m|$의 이상적분과 함께 수렴하고, $|m|$을 밖으로 낼 수 있다. (i)과 (ii)는 $\{t : mt + k \in \mathbb{R}\} = \mathbb{R}$, $m > 0$일 때 $\{t : mt \in (0, \infty)\} = (0, \infty)$인 경우와 $m = -1$, $k = 0$인 경우이다.

**3의 증명.** $\varphi(t) = t^{-1}$로 정한 함수는 $(0, \infty)$, $[1, \infty)$, $(0, 1]$에서 연속미분가능하고 $\varphi'(t) = -t^{-2} < 0$이므로([[derivative-rules|미분 법칙]]) 순감소이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)). 값 전체의 집합은 $t^{-1} = x$가 $t = x^{-1}$과 같은 말이므로 차례로 $(0, \infty)$, $(0, 1]$, $[1, \infty)$이다. (1)을 $f$와, $f$를 $(0, 1]$과 $[1, \infty)$로 제한한 함수에 쓰면 세 줄을 얻는다.

**4의 증명.** $G'$은 연속이므로 국소 적분가능하다. $a < p < b$인($a = -\infty$, $b = \infty$이면 그 조건은 없는 것으로 본다) $J$의 원소 $p$를 하나 잡는다. 이상적분 (7)에 의해 $\int_J G'$이 수렴하는 것은 정확히 $\int_a^p G'$과 $\int_p^b G'$이 모두 수렴할 때이고, 그때 값은 두 값의 합이다.

$b \in J$이면 기본정리 (1)에 의해 $\int_p^b G' = G(b) - G(p)$이고, 오른쪽 끝값은 $G(b)$로 늘 있다. $b \notin J$이면 $\int_p^b G'$은 $[p, b)$ 위의 이상적분이다. $[p, b)$의 $x$에서 기본정리 (1)에 의해 $\int_p^x G' = G(x) - G(p)$이므로, [[improper-integral|이상적분]]의 정의를 실수부와 허수부에 쓰고 이상적분 (9)의 (i)로 묶으면, $\int_p^b G'$이 $M$으로 수렴하는 것은 정확히 $x$에서의 값이 $G(x) - G(p)$인 함수가 $[p, b)$의 오른쪽 끝에서 $M$으로 수렴할 때이다. 이것은 $G$가 $J$의 오른쪽 끝에서 $M + G(p)$로 수렴한다는 것과 같다([[improper-integral|이상적분]]의 (3)의 (ii)를 실수부와 허수부에 쓴다). 곧 $\int_p^b G'$이 수렴하는 것은 정확히 오른쪽 끝값 $K_2$가 있을 때이고, 그때 값은 $K_2 - G(p)$이다. 왼쪽에서도 $\int_x^p G' = G(p) - G(x)$로 같은 논법이 되어, $\int_a^p G'$이 수렴하는 것은 정확히 왼쪽 끝값 $K_1$이 있을 때이고 값은 $G(p) - K_1$이다. 더하면 $K_2 - K_1$이다.

**5의 증명.** [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)에 의해 $uv$는 연속미분가능하고 $(uv)' = u'v + uv'$이다. (4)에 의해 $(uv)'$의 이상적분은 수렴하고 값은 $K_2 - K_1$이다. $u'v$와 $uv'$은 연속이므로 국소 적분가능하다. $u'v$의 이상적분이 수렴하면 $uv' = (uv)' - u'v$의 이상적분도 이상적분 (5)에 의해 수렴하고 값은 $K_2 - K_1 - \int_J u'v$이다. $uv'$의 이상적분이 수렴하면 $u'v = (uv)' - uv'$의 이상적분도 같은 까닭으로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[역수 치환으로 구하는 적분]
$[1, \infty)$ 위에서 $t^{-2}\exp(i/t)$의 이상적분을 구해 봅시다. (3)의 둘째 줄에서 $f(x) = \exp(ix)$로 두면 $f(1/t)/t^2 = t^{-2}\exp(i/t)$입니다. $G(x) = \exp(ix)/i$는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)와 (8)에 의해 $\mathbb{R}$에서 연속미분가능하고 $G' = f$입니다. $(0, 1]$에서 $G$의 오른쪽 끝값은 $G(1) = \exp(i)/i$이고, $G$가 $0$에서 연속이므로 왼쪽 끝값은 $G(0) = 1/i$입니다. (4)에 의해
$$
\begin{aligned}
\int_1^\infty t^{-2}\exp(i/t)\,dt &= \int_0^1 \exp(ix)\,dx \\
&= \frac{\exp(i) - 1}{i}
\end{aligned}
$$
입니다. 끝없이 긴 구간의 적분이 길이 $1$인 구간의 적분이 되었습니다.
:::

:::example[부분적분으로 구하는 t exp(c₀t) 의 적분]
$\operatorname{Re} c_0 < 0$인 복소수 $c_0$에 대하여 $[0, \infty)$에서 $u(t) = t$, $v(t) = \exp(c_0 t)/c_0$으로 둡시다. $v'(t) = \exp(c_0 t)$입니다. 왼쪽 끝값은 $u(0)v(0) = 0$입니다. $x = \operatorname{Re} c_0$이면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|u(t)v(t)| = t\exp(xt)/|c_0|$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (6)에 의해 이것은 $\infty$에서 $0$으로 수렴하므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (9)의 (ii)에 의해 오른쪽 끝값도 $0$입니다. $u'v = \exp(c_0 t)/c_0$의 이상적분은, $\exp(c_0 t)/c_0^2$의 끝값이 $1/c_0^2$과 $0$이므로 (4)에 의해 $-1/c_0^2$입니다. 따라서 (5)에 의해
$$
\int_0^\infty t\exp(c_0 t)\,dt = 0 - 0 + \frac{1}{c_0^2} = \frac{1}{c_0^2}
$$
입니다. $c_0 = -1$이면 값은 $1$입니다.
:::

:::counterexample[유계이지만 오른쪽 끝값이 없는 exp(it)]
$[0, \infty)$에서 $G(t) = \exp(it)$로 두면 $|G(t)| = 1$이지만 $G$의 오른쪽 끝값은 없습니다. [[definition-of-pi]]의 (3)의 (ii)에서 $\exp(i\pi/2) = i$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\exp(i\pi n) = i^{2n} = (-1)^n$이고, $G$는 얼마든지 먼 곳에서 $1$과 $-1$을 모두 값으로 갖습니다. 끝값 $L$이 있다면 먼 곳에서 $|1 - L| < 1$이고 $|-1 - L| < 1$이어야 하는데 $|1 - (-1)| = 2$이므로 불가능합니다. (4)에 의해 $G'(t) = i\exp(it)$의 이상적분은 발산합니다. $G$가 유계라는 것만으로는 도함수의 이상적분이 수렴한다고 할 수 없습니다.
:::

## 확인 질문

:::check[연속인 f 의 ℝ 위의 이상적분이 6i 이면 f(3 − 2x) 의 이상적분은 얼마인가?]
$3i$입니다. (2)에서 $m = -2$, $k = 3$이면 $J_{m,k} = \mathbb{R}$이고 $6i = |-2| \int_{-\infty}^{\infty} f(3 - 2x)\,dx$입니다. $m$이 음수여도 곱해지는 것은 $|m|$이므로 부호가 바뀌지 않습니다.
:::

:::check[연속인 f 의 0 보다 큰 실수 위의 이상적분을 x = t² 으로 바꾸면 어떤 식이 되는가?]
$\int_0^\infty f(x)\,dx = \int_0^\infty 2t\,f(t^2)\,dt$입니다. $\varphi(t) = t^2$은 $(0, \infty)$에서 연속미분가능하고 $\varphi'(t) = 2t > 0$이므로 순증가하며, 양의 실수마다 양의 제곱근이 있으므로([[square-root-exists]]) 값 전체의 집합은 $(0, \infty)$입니다. $\varphi$를 $\mathbb{R}$ 전체에서 잡으면 순증가도 순감소도 아니어서 (1)을 쓸 수 없습니다.
:::
