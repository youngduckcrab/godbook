---
title: 할선법
title_en: The Secant Method
aliases: [할선 반복열, 현의 방법, secant method, secant iteration]
kind: theorem
field: numerical-analysis
msc: ["65H05"]
level: undergrad
summary: "접선 대신 지난 두 점을 잇는 직선의 근을 다음 어림으로 삼는 할선법을 정의한다. 미분계수가 0 이 아닌 근 가까이의 서로 다른 두 점에서 시작하면 반복열이 정의되고, 다음 오차가 지난 두 오차의 곱의 상수배 이하이다. 여기서 n 번째 오차가 1 보다 작은 수의 피보나치 수 제곱으로 눌린다는 어림을 얻는다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, open-set-in-metric-space, power-of-a-real-number, absolute-value, sequence, limit-of-sequence, tail-of-a-sequence, limit-of-sum-and-product, comparison-with-null-sequence, geometric-sequence-limit, continuous-function, sequences-and-continuity, derivative, mean-value-theorem, higher-derivative, differentiable-implies-continuous, recursion-theorem, fibonacci-numbers, divided-differences, interpolation-error-formula, bisection-and-order-of-convergence, newton-method]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Secant Method 절, solve_equ_A.tex:660–751, Order of Convergence 절의 할선법 정리 907–915와 그 뒤 917–932; Newton Interpolation 절 General Interpolation 소절, interpolation_A.tex:785–863"
    checked: original
    note: "할선법의 식과, 걸음마다 f의 값 하나만 새로 셈한다는 비교를 적는다. 두 점에서 시작한 반복열이 황금비를 차수로 수렴한다는 정리를 진술하고 'This proof will not be given here'라고 적는다. 차수가 있다고 할 때 그 값은 interpolation_A.tex 의 비고(785–863)가 셈한다. 거기서 나눈 차로 얻는 오차의 식(824–826)이 (2)의 (ii)의 증명과 같은 길이다. 이 항목은 황금비 대신 피보나치 수를 지수로 하는 어림을 증명한다. 시작하는 두 점이 다르다는 조건은 알고리즘(672)에는 있고 정리의 진술에는 없으며, 항이 근에 닿는 경우는 정리에 적혀 있지 않다."
  - ref: vaes-numerical-analysis
    loc: "The secant method 절, notes/mainmatter/nonlinear_equations.typ:721–829"
    checked: original
    note: "f가 볼록한 이차다항식이고 반복열이 수렴한다고 가정하고 차수가 황금비라는 것을 증명한다. 그 증명에 나오는 오차의 식, 곧 다음 오차를 지난 두 오차의 곱에 어떤 수를 곱한 것으로 적은 등식(764–768)에서 얻는 부등식이 (2)의 (ii)이다. 곱하는 수는 지난 두 오차에 따라 달라진다. 이 항목은 두 번 연속미분가능한 함수에서 나눈 차로 이 부등식을 얻고, 수렴도 함께 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
구간은 [[interval|구간]], $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]], 나눈 차 $f[x_0, x_1]$, $f[x_0, x_1, x_2]$는 [[divided-differences|나눈 차와 뉴턴 꼴]], 피보나치 수 $F_n$은 [[fibonacci-numbers|피보나치 수]]의 것이고($F_1 = F_2 = 1$이다), 적어도 일차로 수렴한다는 것은 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 것이다. $I$는 $\mathbb{R}$의 [[open-set-in-metric-space|열린집합]]인 구간이고 $f : I \to \mathbb{R}$이다.

**할선법.** $a$, $b$가 $I$의 서로 다른 원소라 하자. $I$의 원소로 된 수열 $(x_n)$이 $x_1 = a$, $x_2 = b$이고 모든 자연수 $n$에서 다음을 만족하면 $a$, $b$에서 시작하는 $f$의 **할선 반복열**이라 한다.

- $f(x_{n+1}) = 0$이면 $x_{n+2} = x_{n+1}$이다.
- $f(x_{n+1}) \ne 0$이면 $f(x_n) \ne f(x_{n+1})$이고
  $$
  \begin{aligned}
  &x_{n+2} = x_{n+1} \\
  &\quad - \frac{f(x_{n+1})(x_{n+1} - x_n)}{f(x_{n+1}) - f(x_n)}
  \end{aligned}
  $$
  이다.

그런 수열이 있으면 할선 반복열이 **정의된다**고 하고, 이 수열로 $f$의 근을 어림하는 것을 **할선법**(secant method)이라 한다. 둘째 경우에 $x_n \ne x_{n+1}$이고 식은 $x_{n+2} = x_{n+1} - \dfrac{f(x_{n+1})}{f[x_n, x_{n+1}]}$과 같다. $x_{n+2}$는 두 점 $(x_n, f(x_n))$, $(x_{n+1}, f(x_{n+1}))$을 지나는 직선이 가로축과 만나는 점의 첫째 좌표이다.

1. (유일성과 극한) $a$, $b$에서 시작하는 할선 반복열은 많아야 하나이다. $f$가 [[derivative|미분가능]]하고 $f'$이 $p \in I$에서 연속이며 할선 반복열이 $p$로 수렴하면 $f(p) = 0$이다.
2. (**근 가까이의 수렴**) $f$가 $2$번 미분가능하고 $f''$이 연속이며 $p \in I$, $f(p) = 0$, $f'(p) \ne 0$이라 하자. [[newton-method|뉴턴 방법]]의 (2)의 (i)의 양수 $\delta$와 $J = [p - \delta, p + \delta]$, $m$, $K$를 잡고 $C = \dfrac{K}{2m}$으로 둔다. 곧 $J \subseteq I$이고 $J$에서 $|f'| \ge m > 0$, $|f''| \le K$이며 $C\delta < 1$이다. $a$, $b$가 $J$의 서로 다른 원소이면 다음이 성립한다.
   - (i) $a$, $b$에서 시작하는 할선 반복열 $(x_n)$이 정의되고 모든 항이 $J$에 든다.
   - (ii) 모든 $n$에서 $|x_{n+2} - p| \le C\,|x_{n+1} - p|\,|x_n - p|$이다.
   - (iii) 모든 $n$에서 $|x_{n+2} - p| \le C\delta\,|x_{n+1} - p|$이다. 따라서 $(x_n)$은 $p$로 적어도 일차로 수렴한다.
3. (**피보나치 수를 지수로 하는 어림**) (2)에서 $q = C \cdot \max\{|a - p|, |b - p|\}$로 두면 $0 \le q < 1$이고, 모든 자연수 $n$에서
   $$
   C\,|x_n - p| \le q^{F_n}
   $$
   이다.
:::

:::english
Let $f : I \to \mathbb{R}$ with $I$ an open interval, and let $a \ne b$ in $I$. The **secant iterates** from $a$, $b$ are $x_1 = a$, $x_2 = b$ and
$$
x_{n+2} = x_{n+1} - \frac{f(x_{n+1})(x_{n+1} - x_n)}{f(x_{n+1}) - f(x_n)},
$$
with $x_{n+2} = x_{n+1}$ if $f(x_{n+1}) = 0$. They are defined if all terms lie in $I$ and $f(x_n) \ne f(x_{n+1})$ whenever $f(x_{n+1}) \ne 0$.

1. There is at most one such sequence. If $f$ is differentiable, the iterates converge to $p \in I$ and $f'$ is continuous at $p$, then $f(p) = 0$.
2. Let $f''$ exist and be continuous, $f(p) = 0$, $f'(p) \ne 0$. Choose $\delta > 0$ as for Newton's method, so that on $J = [p - \delta, p + \delta] \subseteq I$ we have $|f'| \ge m > 0$, $|f''| \le K$, and put $C = K/(2m)$, $C\delta < 1$. For $a \ne b$ in $J$: (i) the iterates are defined and stay in $J$; (ii) $|x_{n+2} - p| \le C|x_{n+1} - p||x_n - p|$; (iii) $|x_{n+2} - p| \le C\delta|x_{n+1} - p|$, so they converge at least linearly to $p$.
3. With $q = C\max\{|a - p|, |b - p|\} < 1$ we have $C|x_n - p| \le q^{F_n}$ for all $n$, where $F_n$ is the $n$th Fibonacci number.
:::

## 직관

뉴턴 방법은 걸음마다 $f$의 값과 $f'$의 값을 하나씩 셈합니다. 도함수를 모르거나 셈하기 번거로우면, 접선 대신 지난 두 점을 잇는 직선(할선)을 쓸 수 있습니다. 두 점이 가까우면 할선의 기울기는 접선의 기울기와 비슷합니다. 앞 걸음에서 셈한 $f(x_n)$을 다시 쓰므로, 걸음마다 새로 필요한 것은 $f$의 값 하나입니다.

(2)의 (ii)를 뉴턴 방법의 부등식 $|x_{n+1} - p| \le C|x_n - p|^2$과 견주어 보세요. 상수 $C$는 같고, 제곱 자리에 이번 오차와 앞 오차의 곱이 들어갔습니다. 오차에 $C$를 곱한 것을 $1$보다 작은 $q$의 거듭제곱으로 적으면, 곱은 지수의 합이 됩니다. 그래서 지수가 앞의 두 지수의 합인 피보나치 수가 나타납니다. 지수는 $1, 1, 2, 3, 5, 8, 13, \dots$으로 자랍니다.

같은 $q$로 뉴턴 방법의 어림을 적으면 지수는 $1, 2, 4, 8, \dots$입니다. 걸음 수로 세면 이쪽의 지수가 더 빨리 자랍니다. $f$와 $f'$의 값을 셈한 횟수로 세면 다릅니다. $x_1$에서 시작해 값을 $6$개 셈하면 뉴턴 방법은 $x_4$에 이르러 지수가 $8$이고, 할선법은 $x_7$에 이르러 지수가 $F_7 = 13$입니다. 이것은 두 어림의 오른쪽을 견준 것이고, 실제 오차의 크기를 견준 것은 아닙니다.

## 증명

:::idea
할선의 근과 $p$의 차를 나눈 차로 적으면 $\dfrac{f[x_n, x_{n+1}, p]}{f[x_n, x_{n+1}]}$에 두 오차를 곱한 것이 됩니다. 분자는 $f''$의 값의 반이고 분모는 $f'$의 값입니다.
:::

:::hint
$f(x_{n+1}) = f(x_{n+1}) - f(p) = f[x_{n+1}, p](x_{n+1} - p)$로 고쳐 쓰세요.
:::

:::hint
반복열이 정의되려면 $f(x_{n+1}) \ne 0$일 때 $f(x_n) \ne f(x_{n+1})$이어야 합니다. $J$에서 $f$가 단사라는 것을 쓰세요.
:::

:::proof
**1의 증명.** $x_{n+2}$는 $x_n$과 $x_{n+1}$로 정해지므로 귀납에 의해 할선 반복열은 많아야 하나이다. $(x_n)$이 $p$로 수렴한다고 하자. 모든 $n$에서
$$
f(x_{n+1}) = d_n\,(x_{n+1} - x_{n+2})
$$
이다. 여기서 $f(x_{n+1}) = 0$이면 $d_n = 0$이고, 아니면 $d_n = f[x_n, x_{n+1}]$이다. $f'$이 $p$에서 연속이므로 $\eta > 0$이 있어 $|s - p| \le \eta$인 $I$의 모든 $s$에서 $|f'(s)| \le |f'(p)| + 1$이다. 어느 번호부터 $|x_n - p| \le \eta$이고, 그때 [[mean-value-theorem|평균값 정리]]에 의해 $|d_n| \le |f'(p)| + 1$이다. $x_{n+1} - x_{n+2}$는 $0$으로 수렴하므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (7)과 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $f(x_{n+1})$은 $0$으로 수렴한다. $f$는 $p$에서 연속이므로 $f(p) = 0$이다.

**2의 증명.** $u$, $v$가 $J$의 서로 다른 원소라 하자. 평균값 정리에 의해 $u$와 $v$ 사이의 $s$가 있어 $f[u, v] = f'(s)$이므로
$$
|f[u, v]| \ge m > 0 \qquad (*)
$$
이다. 특히 $f(u) \ne f(v)$이다. 곧 $f$는 $J$에서 단사이고 $J$에서의 근은 $p$뿐이다. 이제
$$
\sigma(u, v) = v - \frac{f(v)}{f[u, v]}
$$
로 두고
$$
\begin{aligned}
&|\sigma(u, v) - p| \\
&\quad \le C\,|v - p|\,|u - p| \qquad (**)
\end{aligned}
$$
를 보인다. $v = p$이면 $f(v) = 0$이므로 $\sigma(u, v) = p$이고 양쪽이 $0$이다. $u = p$이면 $f[p, v] = \frac{f(v)}{v - p}$이므로 $\sigma(p, v) = p$이고 양쪽이 $0$이다. $u$, $v$, $p$가 서로 다르다고 하자. $f(p) = 0$이므로 $f(v) = f[v, p](v - p)$이고, 나눈 차와 뉴턴 꼴의 (2)와 (3)을 $u, v, p$에 쓰면 $f[v, p] - f[u, v] = f[u, v, p](p - u)$이다. 따라서
$$
\begin{aligned}
&\sigma(u, v) - p \\
&\quad = (v - p)\,\frac{f[u, v] - f[v, p]}{f[u, v]} \\
&\quad = \frac{f[u, v, p]}{f[u, v]}\,(v - p)(u - p)
\end{aligned}
$$
이다. [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (3)에 의해 $f[u, v, p] = \frac{f''(\xi)}{2}$이고, $\xi$는 $u$, $v$, $p$ 가운데 가장 작은 수와 가장 큰 수 사이에 있으므로 $J$의 원소이다. $(*)$와 함께 $\left|\frac{f[u, v, p]}{f[u, v]}\right| \le \frac{K}{2m} = C$이다.

(i) $J \times J$에서 $J \times J$로의 함수 $h$를 정한다. $u \ne v$이면 $h(u, v) = (v, \sigma(u, v))$이고 $u = v$이면 $h(u, v) = (v, v)$이다. $(**)$에 의해 $|\sigma(u, v) - p| \le C\delta|v - p| \le \delta$이므로 $\sigma(u, v) \in J$이다. [[recursion-theorem|재귀 정리]]에 의해 $z_1 = (a, b)$이고 $z_{n+1} = h(z_n)$인 $J \times J$의 수열 $(z_n)$이 있다. $z_n$의 첫째 성분을 $x_n$이라 하면, $h$의 첫째 성분이 $v$이므로 $z_n = (x_n, x_{n+1})$이고 $x_1 = a$, $x_2 = b$이다. $(x_n)$이 할선 반복열임을 보인다.

먼저 $x_n = x_{n+1}$이면 $x_{n+1} = p$임을 귀납으로 보인다. $n = 1$이면 $a \ne b$이므로 보일 것이 없다. $x_{n+1} = x_{n+2}$라 하자. $x_n = x_{n+1}$이면 귀납 가정에 의해 $x_{n+2} = x_{n+1} = p$이다. $x_n \ne x_{n+1}$이면 $x_{n+2} = \sigma(x_n, x_{n+1})$이 $x_{n+1}$과 같으므로 $f(x_{n+1}) = 0$이고 $x_{n+2} = x_{n+1} = p$이다.

$f(x_{n+1}) = 0$이면 $x_{n+1} = p$이고, $x_n$과 같든 다르든 $x_{n+2} = p = x_{n+1}$이다. $f(x_{n+1}) \ne 0$이면 $x_{n+1} \ne p$이므로 방금 보인 것에 의해 $x_n \ne x_{n+1}$이고, $(*)$에 의해 $f(x_n) \ne f(x_{n+1})$이며 $x_{n+2} = \sigma(x_n, x_{n+1})$이다. 따라서 $(x_n)$은 할선 반복열이다.

(ii) $x_n \ne x_{n+1}$이면 $(**)$이다. $x_n = x_{n+1}$이면 $x_{n+1} = x_{n+2} = p$이므로 양쪽이 $0$이다.

(iii) $|x_n - p| \le \delta$를 (ii)에 넣는다. $C\delta < 1$이므로 $n \ge 2$에서 적어도 일차의 부등식이 성립하고, 이분법과 수렴의 차수의 (3)의 (i)에 의해 $p$로 수렴한다.

**3의 증명.** $|a - p|$, $|b - p|$는 $\delta$ 이하이므로 $q \le C\delta < 1$이다. $\varepsilon_n = C|x_n - p|$로 두고 귀납으로 보인다. $F_1 = F_2 = 1$이므로 $n = 1$과 $n = 2$에서 $\varepsilon_n \le q = q^{F_n}$이다. $n$과 $n + 1$에서 성립하면 (2)의 (ii)에 $C$를 곱해
$$
\begin{aligned}
\varepsilon_{n+2} &\le \varepsilon_{n+1}\varepsilon_n \\
&\le q^{F_{n+1}}q^{F_n} = q^{F_{n+2}}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[5의 제곱근을 할선법으로]
$f(t) = t^2 - 5$이면 $f[u, v] = u + v$이므로, 두 항이 모두 양수일 때
$$
\begin{aligned}
x_{n+2} &= x_{n+1} - \frac{x_{n+1}^2 - 5}{x_n + x_{n+1}} \\
&= \frac{x_n x_{n+1} + 5}{x_n + x_{n+1}}
\end{aligned}
$$
입니다. $x_1 = 2$, $x_2 = 3$에서 시작하면 $x_3 = 11/5$, $x_4 = 29/13$, $x_5 = 161/72$입니다. $\sqrt{5} = 2.2360679\dots$와의 차의 절댓값은 차례로 약 $0.036$, $0.0053$, $0.000043$입니다. $x_5^2 = 25921/5184 = 5 + 1/5184$입니다.
:::

:::example[상수 C 가 0 인 경우]
$f(t) = 2t - 6$이면 $f'' = 0$이므로 $K = 0$이고 $C = 0$입니다. (2)의 (ii)에 의해 서로 다른 어떤 두 점에서 시작해도 셋째 항부터 $3$입니다. 두 점을 지나는 직선이 $f$ 자신이기 때문입니다. 이때 (3)은 $0 \le 0$이라서 새로 말해 주는 것이 없습니다.
:::

:::counterexample[할선이 가로축과 만나지 않는 두 점]
$f(t) = t^2 - 5$에서 $a = -1$, $b = 1$로 시작하면 $f(a) = f(b) = -4$이므로 할선이 가로축과 나란하고 셋째 항이 없습니다. $a = -1$, $b = 2$이면 $x_3 = \dfrac{-2 + 5}{1} = 3$이고 그 뒤로는 양수인 두 항에서 이어집니다. (2)의 $J$에서는 $f'$이 $0$이 되지 않으므로 앞의 일이 일어나지 않습니다.
:::

## 확인 질문

:::check[시작하는 점 하나가 근일 때]
$a = p$이고 $b \ne p$일 때와 $a \ne p$이고 $b = p$일 때 할선 반복열의 셋째 항은 무엇인가요? ($b$는 (2)의 $J$에 있다고 합니다.)

---

두 경우 모두 $p$입니다. $b = p$이면 $f(x_2) = 0$이므로 정의에 의해 $x_3 = x_2 = p$입니다. $a = p$이면 $(p, 0)$과 $(b, f(b))$를 지나는 직선은 가로축과 $p$에서 만나므로 $x_3 = p$입니다. (2)의 (ii)의 오른쪽에 $0$이 곱해져 있는 것과 맞습니다.
:::

:::check[피보나치 지수로 필요한 항 세기]
(3)에서 $q = 1/10$이고 $C = 1$입니다. $|x_n - p| \le 10^{-20}$이 보장되는 가장 작은 $n$을 (3)으로 찾으세요. 같은 $q$와 $C$에서 뉴턴 방법의 부등식 $|x_{n+1} - p| \le |x_n - p|^2$으로는 어떤가요?

---

$q^{F_n} \le 10^{-20}$은 $F_n \ge 20$과 같습니다. $F_7 = 13$, $F_8 = 21$이므로 $n = 8$입니다. 뉴턴 방법에서는 $|x_1 - p| \le 1/10$이면 이분법과 수렴의 차수의 (4)에 의해 $|x_{1+k} - p| \le 10^{-2^k}$이고, $2^k \ge 20$인 가장 작은 $k$는 $5$이므로 $x_6$입니다.
:::
