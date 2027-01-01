---
title: 뉴턴 방법
title_en: Newton's Method
aliases: [뉴턴–랩슨 방법, 뉴턴 반복 함수, 뉴턴 반복열, 접선법, Newton's method, Newton–Raphson method, Newton iteration]
kind: theorem
field: numerical-analysis
msc: ["65H05"]
level: undergrad
summary: "함수를 접선으로 바꾸어 그 근을 다음 어림으로 삼는 뉴턴 방법을 정의하고, 미분계수가 0 이 아닌 근 가까이에서 시작하면 반복열이 정의되고 적어도 이차로 수렴함을 상수를 밝혀 증명한다. 도함수가 양수이고 단조증가인 구간에서는 근의 오른쪽 어디에서 시작해도 단조감소하며 근으로 수렴한다. 근의 중복도가 2 이상이면 일차로만 수렴하고, 중복도를 곱해 고친 반복은 다시 적어도 이차로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, open-set-in-metric-space, power-of-a-real-number, absolute-value, triangle-inequality, sequence, limit-of-sequence, monotone-convergence-theorem, limit-of-sum-and-product, limits-preserve-inequalities, comparison-with-null-sequence, tail-of-a-sequence, continuous-function, continuity-of-sum-and-product, sequences-and-continuity, extreme-value-theorem, intermediate-value-theorem, exponential-function, limits-of-functions-and-inequalities, derivative, derivative-rules, derivative-of-power, differentiable-implies-continuous, mean-value-theorem, derivative-and-monotonicity, continuously-differentiable, higher-derivative, taylor-theorem, recursion-theorem, bisection-and-order-of-convergence, local-convergence-of-fixed-point-iteration]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Newton's Method 절, solve_equ_A.tex:543–658, Order of Convergence 절의 뉴턴 방법 정리 830–854와 중근에 관한 언급 856–905, Exercises 절 1525–1576, 1723–1827, 2536–2543"
    checked: original
    note: "이차 수렴을 반복 함수의 도함수가 근에서 0이라는 것과 고정점 반복의 차수 정리에서 얻는다. 이 항목의 (2)는 테일러 정리로 오차의 식을 바로 써서 어느 구간이면 되는지와 상수를 함께 준다. (4)의 고친 반복 함수는 856–905의 것과 같고, 출처는 그 함수를 미분해 적어도 이차임을 보인다. 연습문제 1723–1743(풀이 1745–1817)은 (2)의 (ii)와 같은 오차의 식을 테일러 정리로 얻고 그것으로 오차를 어림하게 한다. 1525–1569는 아크탄젠트의 뉴턴 반복열이 어떤 시작점에서 두 값을 오가고 더 먼 곳에서 시작하면 발산하는 것을 다룬다. 반례 '먼 곳에서 시작한 뉴턴 반복열'과 같은 발상이다. 2536–2543은 중복근에서의 차수를 묻는다. (4)와 같은 물음이다."
  - ref: vaes-numerical-analysis
    loc: "The Newton–Raphson method 절, notes/mainmatter/nonlinear_equations.typ:497–587, Exercises 절 1020–1023"
    checked: original
    note: "도함수의 절댓값이 실수 전체에서 양수 m 이상이고 이계도함수의 절댓값이 M 이하일 때 (2)와 같은 오차의 부등식을 테일러 정리로 증명한다. 증명의 길은 이 항목의 (2)의 (ii)와 같고, 이 항목은 가정을 근을 가운데 둔 닫힌구간에만 둔다. 장 끝의 연습문제(1020–1023)에 e^x − 2 = 0을 뉴턴 방법으로 푸는 것이 있다. 확인 질문 '지수함수의 방정식'의 함수와 상수만 다르다."
  - ref: lebl-basic-analysis
    loc: "2.2절 Facts about limits of sequences, 2.2.3 소절 Recursively defined sequences 의 예 (p.66–67); 7.6절 연습문제 7.6.9 (p.300)"
    checked: original
    note: "2의 제곱근에 대한 뉴턴 반복열이 근 이상이고 단조감소한다는 것으로 수렴을 보인다. (3)의 특별한 경우이고 같은 길이다. 연습문제 7.6.9는 같은 반복이 1 이상인 실수 전체에서 축소 사상임을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
구간은 [[interval|구간]], 미분가능과 도함수는 [[derivative|미분계수와 도함수]], 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]], $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]]의 것이다. 반복열이 정의된다는 것과 반복열은 [[local-convergence-of-fixed-point-iteration|고정점 반복의 국소 수렴]]의 것이고, 적어도 일차, 적어도 $r$차로 수렴한다는 것은 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 것이다. $I$는 $\mathbb{R}$의 [[open-set-in-metric-space|열린집합]]인 구간이고 $f : I \to \mathbb{R}$는 미분가능한 함수이다.

**뉴턴 방법.** $S_f = \{t \in I : f'(t) \ne 0\}$으로 두고
$$
\nu_f(t) = t - \frac{f(t)}{f'(t)}
$$
로 정한 함수 $\nu_f : S_f \to \mathbb{R}$를 $f$의 **뉴턴 반복 함수**라 한다. $x_1$에서 시작하는 $\nu_f$의 반복열을 $x_1$에서 시작하는 $f$의 **뉴턴 반복열**이라 하고, 이 반복열로 $f$의 근을 어림하는 것을 **뉴턴 방법**(Newton's method)이라 한다. $\nu_f(t)$는 점 $(t, f(t))$에서 그은 접선이 가로축과 만나는 점의 첫째 좌표이다. 뉴턴 반복열이 정의되려면 모든 항이 $I$에 들고 그 점에서 $f'$이 $0$이 아니어야 한다.

1. (근과 고정점) $t \in S_f$에 대하여 $\nu_f(t) = t$인 것은 정확히 $f(t) = 0$일 때이다. 따라서 어느 번호에서 $f(x_n) = 0$이면 그 뒤의 항은 모두 $x_n$이다. 또 뉴턴 반복열 $(x_n)$이 $p \in I$로 수렴하고 $f'$이 $p$에서 연속이면, $f'(p) = 0$이더라도 $f(p) = 0$이다.
2. (**미분계수가 $0$이 아닌 근**) $f$가 $2$번 미분가능하고 $f''$이 연속이며, $p \in I$, $f(p) = 0$, $f'(p) \ne 0$이라 하자.
   - (i) 양수 $\delta$가 있어 $J = [p - \delta, p + \delta]$는 $I$의 부분집합이고, $J$에서 $f'$은 $0$이 되지 않으며, $m$을 $J$에서의 $|f'|$의 최솟값, $K$를 $J$에서의 $|f''|$의 최댓값이라 할 때 $K\delta < 2m$이다.
   - (ii) $\delta$, $J$, $m$, $K$가 (i)과 같고 $x_1 \in J$이면, $x_1$에서 시작하는 뉴턴 반복열 $(x_n)$이 정의되고 모든 항이 $J$에 들며 $p$로 수렴한다. 모든 $n$에 대하여
     $$
     \begin{aligned}
     &x_{n+1} - p \\
     &\quad = \frac{f''(\xi)}{2f'(x_n)}\,(x_n - p)^2
     \end{aligned}
     $$
     이고 $|\xi - p| \le |x_n - p|$인 $\xi \in J$가 있다. 따라서 $|x_{n+1} - p| \le \dfrac{K}{2m}|x_n - p|^2$이고, $(x_n)$은 $p$로 적어도 이차로 수렴한다. $J$에서 $f$의 근은 $p$뿐이다.
   - (iii) (ii)에서 모든 $n$에 대하여 $x_n \ne p$이면, $n$번째 항이 $\dfrac{x_{n+1} - p}{(x_n - p)^2}$인 수열은 $\dfrac{f''(p)}{2f'(p)}$로 수렴한다.
   - (iv) (i)의 $J$의 모든 원소 $t$에서 $|t - p| \le \dfrac{|f(t)|}{m}$이다.
3. (단조인 수렴) $p < c$, $[p, c] \subseteq I$, $f(p) = 0$이고, $[p, c]$에서 $f'$이 양수이고 단조증가라 하자. $x_1 \in [p, c]$이면 $x_1$에서 시작하는 뉴턴 반복열이 정의되고, 모든 $n$에서 $p \le x_{n+1} \le x_n$이며 $(x_n)$은 $p$로 수렴한다.
4. (중복근) $k \ge 2$인 정수와 연속미분가능한 $g : I \to \mathbb{R}$, $p \in I$가 있어 $g(p) \ne 0$이고 모든 $t \in I$에서 $f(t) = (t - p)^k g(t)$라 하자.
   - (i) 양수 $\delta$가 있어, $0 < |x_1 - p| \le \delta$인 모든 $x_1$에서 시작하는 뉴턴 반복열 $(x_n)$이 정의되고, 모든 $n$에서 $x_n \ne p$이며, $(x_n)$은 $p$로 적어도 일차로 수렴하고, $n$번째 항이 $\dfrac{x_{n+1} - p}{x_n - p}$인 수열은 $1 - \dfrac{1}{k}$로 수렴한다. $r > 1$이 무엇이든 $(x_n)$은 적어도 $r$차로 수렴하지 않는다.
   - (ii) 양수 $\delta$가 있어 $0 < |t - p| \le \delta$이면 $t \in I$이고 $f'(t) \ne 0$이며, $\mu(p) = p$와
     $$
     \mu(t) = t - \frac{k f(t)}{f'(t)} \quad (t \ne p)
     $$
     로 정한 $\mu : [p - \delta, p + \delta] \to \mathbb{R}$에 대하여, $|x_1 - p| \le \delta$인 모든 $x_1$에서 시작하는 $\mu$의 반복열이 정의되고 $p$로 적어도 이차로 수렴한다.
:::

:::english
Let $f : I \to \mathbb{R}$ be differentiable on an open interval. The **Newton map** is $\nu_f(t) = t - f(t)/f'(t)$ on $S_f = \{t \in I : f'(t) \ne 0\}$, and its iterates are the **Newton iterates** of $f$.

1. For $t \in S_f$, $\nu_f(t) = t$ if and only if $f(t) = 0$. If Newton iterates converge to $p \in I$ and $f'$ is continuous at $p$, then $f(p) = 0$, even when $f'(p) = 0$.
2. Let $f''$ exist and be continuous, $f(p) = 0$, $f'(p) \ne 0$. (i) There is $\delta > 0$ such that $J = [p - \delta, p + \delta] \subseteq I$, $f' \ne 0$ on $J$ and $K\delta < 2m$, where $m = \min_J |f'|$ and $K = \max_J |f''|$. (ii) For such $\delta$ and any $x_1 \in J$ the iterates are defined, stay in $J$ and converge to $p$, which is the only root in $J$; moreover $x_{n+1} - p = \frac{f''(\xi)}{2f'(x_n)}(x_n - p)^2$ for some $\xi \in J$ with $|\xi - p| \le |x_n - p|$, so $|x_{n+1} - p| \le \frac{K}{2m}|x_n - p|^2$ and the order is at least two. (iii) If $x_n \ne p$ for all $n$, then $(x_{n+1} - p)/(x_n - p)^2 \to f''(p)/(2f'(p))$. (iv) $|t - p| \le |f(t)|/m$ for $t \in J$.
3. If $[p, c] \subseteq I$, $f(p) = 0$ and $f'$ is positive and increasing on $[p, c]$, then the iterates from any $x_1 \in [p, c]$ are defined, decrease and converge to $p$.
4. Let $f(t) = (t - p)^k g(t)$ with $k \ge 2$, $g$ continuously differentiable and $g(p) \ne 0$. (i) Iterates starting close enough to $p$, but not at $p$, are defined, never equal $p$ and converge at least linearly to $p$ with $(x_{n+1} - p)/(x_n - p) \to 1 - 1/k$; the order is not at least $r$ for any $r > 1$. (ii) The iterates of $\mu(t) = t - kf(t)/f'(t)$, $\mu(p) = p$, converge to $p$ with order at least two when started close enough to $p$.
:::

## 직관

근을 찾고 싶은 함수가 복잡하면, 지금 있는 점에서 접선을 그어 함수 대신 씁니다. 직선의 근은 바로 구할 수 있습니다. 그 근을 새 자리로 삼아 되풀이하는 것이 뉴턴 방법입니다.

접선은 지금 자리 $x_n$에서 함수와 값도 기울기도 같으므로, 근 $p$에서 접선과 함수의 차는 $(p - x_n)^2$ 정도입니다. 이 차를 기울기 $f'(x_n)$으로 나눈 것이 다음 오차입니다. (2)의 식이 이것을 그대로 적은 것이고, 오차가 매번 제곱되는 까닭입니다. $f$가 일차함수이면 접선이 $f$ 자신이므로 어디서 시작하든 한 번에 근에 닿습니다.

(2)는 근 가까이에서 시작할 때의 이야기입니다. $K\delta < 2m$이라는 조건이 "가까이"의 뜻입니다. 휘는 정도 $K$가 크거나 기울기 $m$이 작으면 더 가까이에서 시작해야 합니다. (3)은 그래프가 아래로 볼록한 쪽으로 휘고 오르막이면 가까이가 아니어도 된다고 말합니다. 이때 접선은 그래프 아래에 있으므로 다음 자리가 근을 지나쳐 가지 않습니다.

중복근에서는 기울기도 근에서 $0$이 되므로 제곱으로 줄지 않습니다. $f(t) = (t - p)^k$이면 $\nu_f(t) - p = \bigl(1 - \frac{1}{k}\bigr)(t - p)$입니다. 한 걸음이 필요한 거리의 $1/k$만 가는 셈이라, 걸음을 $k$배로 늘리면 고쳐집니다. 다만 (ii)를 쓰려면 $k$를 미리 알아야 합니다.

:::figure{name="newton-method" alt="함수 t/(1 + t²)의 그래프에서 0.5에 그은 접선이 가로축과 약 −0.333에서 만나고, 거기서 다시 그은 접선이 약 0.083에서 만나 근 0에 다가간다."}
아래 예시의 $f(t) = \dfrac{t}{1 + t^2}$에서 $x_1$부터 접선을 따라간 것입니다. $x_1$이 $\dfrac{1}{\sqrt{3}} \approx 0.577$보다 작으면 근 $0$으로 가고, $1$이 아니면서 그보다 크면 멀리 달아나 그림 밖으로 나갑니다. 막대의 $0.58$에서는 $x_1 = \dfrac{1}{\sqrt{3}}$로 바꾸어 두 점을 오가는 모습을 그렸고, $x_1 = 1$에서는 접선이 수평입니다.
:::

## 증명

:::idea
(2)는 $x_n$에서 전개한 테일러 정리에 $p$를 넣은 것입니다. $f(p) = 0$이므로 식을 $f'(x_n)$으로 나누면 $x_{n+1} - p$가 나옵니다. (4)는 $f/f'$에서 $(t - p)^{k-1}$을 약분하면 됩니다.
:::

:::hint
$x_{n+1} = x_n - f(x_n)/f'(x_n)$을 $f(x_n) = f'(x_n)(x_n - x_{n+1})$로 고쳐 쓰면 (1)과 (3)에서 극한이 근이라는 것이 나옵니다.
:::

:::hint
(3)에서는 $[p, x_n]$에 평균값 정리를 써서 $f(x_n)$을 $f'(x_n)(x_n - p)$와 견주세요.
:::

:::proof
**1의 증명.** $\nu_f(t) = t$는 $f(t)/f'(t) = 0$, 곧 $f(t) = 0$과 같다. $f(x_n) = 0$이면 $x_{n+1} = x_n$이고 귀납으로 그 뒤의 항이 모두 같다. $(x_n)$이 $p$로 수렴하고 $f'$이 $p$에서 연속이라 하자. 모든 $n$에서
$$
f(x_n) = f'(x_n)(x_n - x_{n+1}) \qquad (*)
$$
이다. [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $f'(x_n)$은 $f'(p)$로 수렴하고, $x_n - x_{n+1}$은 $0$으로 수렴하므로 $f(x_n)$은 $0$으로 수렴한다. [[differentiable-implies-continuous|미분가능하면 연속]]이므로 $f(x_n)$은 $f(p)$로 수렴한다. 따라서 $f(p) = 0$이다.

**2의 증명.** (i) $f'$은 미분가능하므로 연속이고 $f'(p) \ne 0$이며 $I$는 열린집합이다. 따라서 $\delta_0 > 0$이 있어 $J_0 = [p - \delta_0, p + \delta_0] \subseteq I$이고 $J_0$에서 $f'$은 $0$이 되지 않는다. [[extreme-value-theorem|최대·최소 정리]]에 의해 $J_0$에서의 $|f'|$의 최솟값 $m_0$과 $|f''|$의 최댓값 $K_0$이 있고 $m_0 > 0$이다. $\delta = \min\{\delta_0,\ m_0/(K_0 + 1)\}$로 두자. 더 작은 구간 $J$에서 $m \ge m_0$이고 $K \le K_0$이므로 $K\delta \le K_0 m_0/(K_0 + 1) < 2m_0 \le 2m$이다.

(ii) $t \in J$라 하자. $t \ne p$이면 [[taylor-theorem|테일러 정리]]의 (3)을 $n = 1$로, $t$에서 전개해 $p$에서의 값에 쓴다. $t$와 $p$ 사이의 $\xi$가 있어
$$
\begin{aligned}
0 = f(p) &= f(t) + f'(t)(p - t) \\
&\quad + \frac{f''(\xi)}{2}(p - t)^2
\end{aligned}
$$
이다. $f'(t) \ne 0$으로 나누고 옮기면
$$
\nu_f(t) - p = \frac{f''(\xi)}{2f'(t)}(t - p)^2
$$
이다. $t = p$이면 $\nu_f(p) = p$이므로 $\xi = p$로 이 등식이 성립한다. 따라서 모든 $t \in J$에서
$$
\begin{aligned}
|\nu_f(t) - p| &\le \frac{K}{2m}|t - p|^2 \\
&\le \frac{K\delta}{2m}\,|t - p| \le |t - p|
\end{aligned}
$$
이고 $\nu_f(t) \in J$이다. 고정점 반복의 국소 수렴의 (1)의 (ii)를 $A = J$로 쓰면 반복열이 정의되고 모든 항이 $J$에 든다. $\frac{K\delta}{2m} < 1$이므로 $(x_n)$은 적어도 일차로 수렴하고, 이분법과 수렴의 차수의 (3)의 (i)에 의해 $p$로 수렴한다. $|x_{n+1} - p| \le \frac{K}{2m}|x_n - p|^2$이므로 적어도 이차로 수렴한다. $J$에서 근이 $p$뿐인 것은 (iv)에서 나온다.

(iii) 진술의 $n$번째 항을 $r_n$이라 하면 (ii)에 의해 $2f'(x_n)\,r_n = f''(\xi)$이고 $|\xi - p| \le |x_n - p|$인 $\xi \in J$가 있다. $\varepsilon > 0$이라 하자. $f''$이 $p$에서 연속이므로 $\eta > 0$이 있어 $|s - p| \le \eta$인 $J$의 원소 $s$에서 $|f''(s) - f''(p)| \le \varepsilon$이다. $(x_n)$이 $p$로 수렴하므로 어느 번호부터 $|x_n - p| \le \eta$이고, 그때 $|2f'(x_n)\,r_n - f''(p)| \le \varepsilon$이다. 따라서 $2f'(x_n)\,r_n$은 $f''(p)$로 수렴한다. $2f'(x_n)$은 $0$이 아니고 $2f'(p) \ne 0$으로 수렴하므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 $r_n$은 $\dfrac{f''(p)}{2f'(p)}$로 수렴한다.

(iv) $t = p$이면 양쪽이 $0$이다. $t \ne p$이면 [[mean-value-theorem|평균값 정리]]에 의해 $t$와 $p$ 사이의 $s$가 있어 $|f(t)| = |f(t) - f(p)| = |f'(s)||t - p| \ge m|t - p|$이다. 특히 $f(t) = 0$이면 $t = p$이다.

**3의 증명.** $t \in [p, c]$라 하자. $t = p$이면 $\nu_f(p) = p$이다. $p < t$이면 평균값 정리에 의해 $f(t) = f'(s)(t - p)$인 $s$가 $p$와 $t$ 사이에 있다. $0 < f'(s) \le f'(t)$이므로 $0 < f(t) \le f'(t)(t - p)$이고, $f'(t)$로 나누면
$$
p \le t - \frac{f(t)}{f'(t)} < t
$$
이다. 따라서 $\nu_f$는 $[p, c]$를 $[p, c]$로 보내고 $p \le \nu_f(t) \le t$이다. 고정점 반복의 국소 수렴의 (1)의 (ii)에 의해 반복열이 정의되고 모든 항이 $[p, c]$에 들며, 단조감소이고 $p$ 이상이다. [[monotone-convergence-theorem|단조수렴정리]]에 의해 $(x_n)$은 어떤 $L \in [p, c]$로 수렴한다. $(*)$와 $0 < f'(x_n) \le f'(c)$에 의해 $0 \le f(x_n) \le f'(c)(x_n - x_{n+1})$이고 오른쪽은 $0$으로 수렴하므로 $f(L) = 0$이다. $f$는 $[p, c]$에서 도함수가 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이고, $L = p$이다.

**4의 증명.** $w(t) = k g(t) + (t - p)g'(t)$로 두자. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해 $f'(t) = (t - p)^{k-1}w(t)$이다. $w$는 연속이고 $w(p) = kg(p) \ne 0$이므로, $\delta_0 > 0$이 있어 $J_0 = [p - \delta_0, p + \delta_0] \subseteq I$이고 $J_0$에서 $w$는 $0$이 되지 않는다. $t \in J_0$, $t \ne p$이면 $f'(t) \ne 0$이고
$$
\frac{f(t)}{f'(t)} = (t - p)\,\frac{g(t)}{w(t)}
$$
이다.

(i) $J_0$ 위의 함수 $\theta(t) = 1 - \frac{g(t)}{w(t)}$는 연속이고 $\theta(p) = 1 - \frac{1}{k}$이다. $k \ge 2$이므로 $\frac{1}{2} \le \theta(p) < 1$이다. $\kappa = 1 - \frac{1}{2k}$로 두면 $\theta(p) < \kappa < 1$이므로, $0 < \delta \le \delta_0$인 $\delta$가 있어 $|t - p| \le \delta$이면 $\frac{1}{4} \le \theta(t) \le \kappa$이다. $0 < |t - p| \le \delta$이면 $\nu_f(t) - p = \theta(t)(t - p)$이므로 $0 < |\nu_f(t) - p| \le \kappa|t - p| \le \delta$이다. $A = \{t : 0 < |t - p| \le \delta\}$로 고정점 반복의 국소 수렴의 (1)의 (ii)를 쓰면 반복열이 정의되고 $x_n \ne p$이며, $\kappa < 1$이므로 적어도 일차로 수렴한다. 비 $\frac{x_{n+1} - p}{x_n - p} = \theta(x_n)$은 $\theta(p) = 1 - \frac{1}{k}$로 수렴한다. 이 비는 늘 $\frac{1}{4}$ 이상이므로, 적어도 $r$차로 수렴한다면 이분법과 수렴의 차수의 (3)의 (ii)를 $c = \frac{1}{8}$로 쓴 것과 어긋난다.

(ii) $t \in J_0$, $t \ne p$이면
$$
\begin{aligned}
\mu(t) - p &= (t - p)\left(1 - \frac{kg(t)}{w(t)}\right) \\
&= \frac{g'(t)}{w(t)}\,(t - p)^2
\end{aligned}
$$
이고, $t = p$에서도 양 끝의 식이 $0$으로 같다. $g'/w$는 $J_0$에서 연속이므로 최대·최소 정리에 의해 $J_0$에서 $\left|\frac{g'}{w}\right| \le C$인 $C > 0$이 있다. $\delta = \min\{\delta_0,\ 1/(2C)\}$로 두면 $|t - p| \le \delta$일 때 $|\mu(t) - p| \le C|t - p|^2 \le \frac{1}{2}|t - p|$이다. (2)의 (ii)에서와 같이 반복열이 정의되고 $p$로 수렴하며 적어도 이차로 수렴한다.
:::

## 예시와 반례

:::example[적어도 삼차로 수렴하는 뉴턴 반복열]
$f(t) = \dfrac{t}{1 + t^2}$는 $f'(t) = \dfrac{1 - t^2}{(1 + t^2)^2}$이므로, $t \ne \pm 1$에서
$$
\nu_f(t) = t - \frac{t(1 + t^2)}{1 - t^2} = -\frac{2t^3}{1 - t^2}
$$
입니다. $|t| \le 1/2$이면 $|\nu_f(t)| \le \frac{8}{3}|t|^3 \le \frac{2}{3}|t|$이므로, 여기서 시작한 뉴턴 반복열은 $0$으로 적어도 삼차로 수렴합니다. $f''(0) = 0$이라서 (2)의 (iii)의 극한이 $0$인 경우입니다.
:::

:::example[중복근에서 반씩 줄어드는 오차]
$f(t) = t^2(t + 3)$은 $0$을 $k = 2$인 중복근으로 갖습니다. $f'(t) = 3t(t + 2)$이므로 $t \ne 0, -2$에서
$$
\begin{aligned}
\nu_f(t) &= t - \frac{t(t + 3)}{3(t + 2)} \\
&= t \cdot \frac{2t + 3}{3t + 6}
\end{aligned}
$$
입니다. $x_1 = 1$이면 $x_2 = 5/9$, $x_3 = 185/621$이고 비는 약 $0.556$, $0.536$으로 $1/2$에 다가갑니다. 고친 반복 $\mu(t) = t - \dfrac{2t(t + 3)}{3(t + 2)} = \dfrac{t^2}{3(t + 2)}$는 $1$에서 $1/9$로, 다시 $1/513$로 갑니다.
:::

:::counterexample[먼 곳에서 시작한 뉴턴 반복열]
앞의 $f(t) = \dfrac{t}{1 + t^2}$에서 $x_1 = \dfrac{1}{\sqrt{3}}$이면 $\nu_f(x_1) = -\dfrac{2 \cdot 1/3}{2/3}\,x_1 = -x_1$입니다. 그래서 반복열은 $\dfrac{1}{\sqrt{3}}$과 $-\dfrac{1}{\sqrt{3}}$을 오가며 수렴하지 않습니다. $x_1 = 1$이면 $f'(1) = 0$이라 둘째 항이 없습니다. $x_1 = 2$이면 $x_2 = 16/3$이고, $t > 1$에서 $|\nu_f(t)| = \dfrac{2t^3}{t^2 - 1} > 2t$이므로 절댓값이 매번 두 배보다 크게 늘어납니다. $f$의 근은 $0$ 하나이고 $f'(0) = 1$인데도 그렇습니다. (2)의 $\delta$를 빼놓고 말할 수 없습니다.
:::

## 확인 질문

:::check[지수함수의 방정식]
$f(t) = \exp(t) - 1$의 뉴턴 반복열은 어떤 실수에서 시작하더라도 $0$으로 수렴함을 보이세요.

---

$f'(t) = \exp(t)$는 양수이고 단조증가이므로 뉴턴 반복 함수는 모든 실수에서 정의되고 $\nu_f(t) = t - 1 + \exp(-t)$입니다. $\exp(-t) \ge 1 - t$이므로 $\nu_f(t) \ge 0$입니다. 따라서 어디서 시작하든 $x_2 \ge 0$입니다. $c = x_2 + 1$로 두면 $[0, c]$에서 (3)의 가정이 성립하고 $x_2 \in [0, c]$이므로, $x_2$에서 시작하는 반복열이 $0$으로 수렴합니다. $x_1$이 음수로 멀리 있으면 $x_2 \approx \exp(-x_1)$이 아주 클 수 있고, $x_n$이 클 때는 $x_{n+1} \approx x_n - 1$이라서 한 걸음에 $1$쯤 줄어듭니다. 이차로 빨라지는 것은 근 가까이에 온 뒤입니다.
:::

:::check[멈출 때의 오차]
$f(t) = t^3 + t - 1$에 뉴턴 방법을 써서 $J = [1/2, 1]$의 원소 $t$에서 $|f(t)| \le 10^{-6}$을 얻었습니다. $f$의 근 $p$와 $t$의 차는 얼마 이하인가요?

---

$f(1/2) = -3/8 < 0$, $f(1) = 1 > 0$이므로 사잇값 정리에 의해 $[1/2, 1]$에 근이 있고, $f'(t) = 3t^2 + 1 > 0$이므로 근은 하나입니다. $[1/2, 1]$에서 $f'(t) \ge 7/4$입니다. $t$와 $p$가 모두 이 구간에 있으므로 (2)의 (iv)의 증명과 같이 평균값 정리를 쓰면 $|t - p| \le \dfrac{|f(t)|}{7/4} \le \dfrac{4}{7} \cdot 10^{-6}$입니다.
:::
