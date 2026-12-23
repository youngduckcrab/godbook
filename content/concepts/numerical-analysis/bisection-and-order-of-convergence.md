---
title: 이분법과 수렴의 차수
title_en: Bisection and Order of Convergence
aliases: [이분법, 수렴의 차수, 일차 수렴, 이차 수렴, 적어도 일차로 수렴, bisection method, order of convergence, linear convergence, quadratic convergence]
kind: theorem
field: numerical-analysis
msc: ["65H05", "40A05"]
level: undergrad
summary: "구간을 반으로 줄여 가며 연속함수의 근을 좁히는 이분법을 재귀로 정의하고, n 번째 가운데 점의 오차가 처음 길이를 2 의 n 제곱으로 나눈 값 이하임을 증명한다. 거리공간의 수열이 적어도 일차로, 적어도 r 차로 수렴한다는 것을 부등식으로 정의하고, 이차로 수렴할 때의 오차의 어림을 얻는다. 이분법의 가운데 점은 적어도 일차로 수렴하지 않을 수도 있다는 것을 예로 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, power-of-a-real-number, real-power, absolute-value, sequence, limit-of-sequence, monotone-convergence-theorem, limits-preserve-inequalities, comparison-with-null-sequence, geometric-sequence-limit, limit-of-sum-and-product, continuous-function, sequences-and-continuity, intermediate-value-theorem, recursion-theorem, metric-space, metric-space-examples, convergence-in-metric-spaces]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "The bisection method 절, notes/mainmatter/nonlinear_equations.typ:117–167, 수렴 차수의 정의는 장 첫머리 73–102"
    checked: original
    note: "f(a)f(b) < 0 인 연속함수에서 이분법을 적고 가운데 점의 오차를 (1), (2)와 같은 꼴로 어림한다. 근은 구간마다 사잇값 정리로 얻는데, 이 항목은 두 끝점의 수열의 공통 극한으로 얻어 모든 번호에서 같은 근을 쓴다. 출처의 수렴 차수는 오차의 비의 극한으로 정하고, 극한이 없을 때의 더 넓은 정의도 적는다. 이 항목은 '적어도 r차'를 부등식으로 정한다. 출처는 비의 극한이 없을 수 있다고 적고 이분법의 수렴을 'by a slight abuse of terminology' 일차라고 부른다. (5)는 비가 1보다 클 수 있다는 예이다."
  - ref: dionne-numerical-analysis
    loc: "Bisection Method 절, solve_equ_A.tex:86–193, Order of Convergence 절의 정의 758–772, Interruption criteria 절 248–256, Exercises 절 1380–1383, 1484–1489, 2673–2684, 2745–2751"
    checked: original
    note: "이분법의 알고리즘과 구간의 길이, 두 끝점의 수열이 근으로 수렴한다는 것을 적는다. 가운데 점이 근이면 멈추지만 이 항목은 그때도 같은 규칙으로 이어 간다. 수렴의 차수는 비의 극한이 0이 아닌 수인 것으로 정하므로 이 항목의 '적어도 r차'보다 좁다. 연습문제 2673–2684와 2745–2751은 구체적인 수열이 몇 차로 수렴하는지 묻는다. 확인 질문 '차수가 다른 세 수열'과 종류가 같다. 195–246의 예는 이분법으로 2의 제곱근을 어림하고 몇 번이면 충분한지 (2)의 어림으로 센다. 예시 '7의 제곱근을 이분법으로 가두기'와 수만 다르다. 연습문제 1380–1383은 25의 세제곱근을 이분법으로 어림하게 하고, 1484–1489는 왼쪽 끝점의 수열이 늘 순증가인지 묻는다. (1)의 단조성과 관계된다. 248–256은 멈추는 기준 셋을 적는다."
  - ref: lebl-basic-analysis
    loc: "3.3절 Extreme and intermediate value theorems, 3.3.2 소절 Bolzano's intermediate value theorem, Lemma 3.3.7과 그 증명 (p.132–133), Example 3.3.9 (p.134)"
    checked: original
    note: "Lemma 3.3.7의 증명이 이분법으로 두 끝점의 수열을 만들고 공통 극한이 근임을 보인다. (1), (2)의 증명과 같은 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
닫힌구간은 [[interval|구간]], 연속함수는 [[continuous-function|연속함수]]의 것이고, 수열과 그 수렴은 [[sequence|수열]]과 [[limit-of-sequence|수열의 극한]], 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 거리공간과 그 수열의 수렴은 [[metric-space|거리공간]]과 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 것이고, $\mathbb{R}$에는 보통 거리를 준다.

**이분법.** $a < b$이고 $f : [a, b] \to \mathbb{R}$가 $f(a)f(b) \le 0$인 연속함수라 하자. [[recursion-theorem|재귀 정리]]의 (2)에 의해, 모든 항이 $[a, b]$에 드는 수열 $(a_n)$, $(b_n)$으로서 $a_1 = a$, $b_1 = b$이고 모든 자연수 $n$에서 $c_n = \dfrac{a_n + b_n}{2}$으로 둘 때 다음을 만족하는 것이 정확히 한 쌍 있다.

- $f(a_n)f(c_n) \le 0$이면 $a_{n+1} = a_n$, $b_{n+1} = c_n$이다.
- $f(a_n)f(c_n) > 0$이면 $a_{n+1} = c_n$, $b_{n+1} = b_n$이다.

이렇게 구간을 줄여 가는 방법을 $[a, b]$에서의 $f$의 **이분법**(bisection method)이라 하고, $c_n$을 그 $n$번째 가운데 점이라 한다.

1. (줄어드는 구간) 모든 자연수 $n$에서 $a_n \le a_{n+1}$, $b_{n+1} \le b_n$이고
   $$
   \begin{gathered}
   b_n - a_n = \frac{b - a}{2^{n-1}}, \\
   f(a_n)f(b_n) \le 0
   \end{gathered}
   $$
   이다. 특히 $a_n < b_n$이다.
2. (수렴과 오차) $f(p) = 0$인 $p \in [a, b]$가 있어 $(a_n)$, $(b_n)$, $(c_n)$은 모두 $p$로 수렴하고, 모든 자연수 $n$에서 $a_n \le p \le b_n$이며
   $$
   |c_n - p| \le \frac{b - a}{2^n}
   $$
   이다.

**수렴의 차수.** $(X, d)$가 거리공간이고 $p \in X$이며 $(x_n)$이 $X$의 수열이라 하자.

- $0 \le C < 1$인 실수 $C$와 자연수 $n_0$이 있어 $n \ge n_0$인 모든 자연수 $n$에서 $d(x_{n+1}, p) \le C\,d(x_n, p)$이면, $(x_n)$이 $p$로 **적어도 일차로 수렴한다**(converges at least linearly)고 한다.
- $r > 1$인 실수 $r$에 대하여, $(x_n)$이 $p$로 수렴하고 $0 \le C$인 실수 $C$와 자연수 $n_0$이 있어 $n \ge n_0$인 모든 자연수 $n$에서 $d(x_{n+1}, p) \le C\,d(x_n, p)^r$이면, $(x_n)$이 $p$로 **적어도 $r$차로 수렴한다**(converges with order at least $r$)고 한다. 여기서 $d(x_n, p) > 0$이면 오른쪽은 [[real-power|양수의 실수 거듭제곱]]이고, $d(x_n, p) = 0$이면 $0^r = 0$으로 둔다. $r$이 정수이면 이것은 실수의 거듭제곱의 값과 같다.

$r = 2$이면 **적어도 이차로 수렴한다**고 한다. 이 $r$을 수렴의 차수라 부르며, 다항함수의 차수와는 다른 말이다.

3. (차수의 비교)
   - (i) 적어도 일차로 수렴하는 $(x_n)$은 $p$로 수렴하고, 정의의 $C$, $n_0$과 $0$ 이상인 모든 정수 $k$에서 $d(x_{n_0 + k}, p) \le C^k d(x_{n_0}, p)$이다.
   - (ii) $r > 1$이고 $(x_n)$이 $p$로 적어도 $r$차로 수렴하면, 모든 양수 $c$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $d(x_{n+1}, p) \le c\,d(x_n, p)$이다. 특히 $(x_n)$은 적어도 일차로 수렴한다.
   - (iii) $1 < s < r$이고 $(x_n)$이 $p$로 적어도 $r$차로 수렴하면 적어도 $s$차로 수렴한다.
4. (이차 부등식의 되풀이) $C > 0$이고 $n \ge n_0$인 모든 자연수 $n$에서 $d(x_{n+1}, p) \le C\,d(x_n, p)^2$이라 하자. $q = C\,d(x_{n_0}, p)$로 두면 $0$ 이상인 모든 정수 $k$에서
   $$
   d(x_{n_0 + k}, p) \le \frac{1}{C}\,q^{2^k}
   $$
   이다. $q < 1$이면 $(x_n)$은 $p$로 적어도 이차로 수렴한다.
5. (가운데 점의 오차는 늘 수도 있다) $f(t) = 7t - 4$로 정한 $f : [0, 1] \to \mathbb{R}$의 이분법에서 $p = 4/7$이고, $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   c_{3k+1} - p &= -\frac{1}{14 \cdot 8^k}, \\
   c_{3k+2} - p &= \frac{5}{28 \cdot 8^k}
   \end{aligned}
   $$
   이다. 따라서 $|c_{3k+2} - p| = \dfrac{5}{2}\,|c_{3k+1} - p|$이고, $(c_n)$은 $p$로 적어도 일차로 수렴하지 않는다.
:::

:::english
Let $a < b$ and let $f : [a, b] \to \mathbb{R}$ be continuous with $f(a)f(b) \le 0$. **Bisection** defines $a_1 = a$, $b_1 = b$, $c_n = (a_n + b_n)/2$, and $(a_{n+1}, b_{n+1}) = (a_n, c_n)$ if $f(a_n)f(c_n) \le 0$, $(c_n, b_n)$ otherwise.

1. $(a_n)$ is increasing, $(b_n)$ is decreasing, $b_n - a_n = (b - a)/2^{n-1}$ and $f(a_n)f(b_n) \le 0$.
2. There is $p \in [a, b]$ with $f(p) = 0$ to which $(a_n)$, $(b_n)$ and $(c_n)$ converge; $a_n \le p \le b_n$ and $|c_n - p| \le (b - a)/2^n$ for all $n$.

A sequence $(x_n)$ in a metric space **converges at least linearly** to $p$ if $d(x_{n+1}, p) \le C\,d(x_n, p)$ for some $0 \le C < 1$ and all large $n$. For real $r > 1$ it **converges with order at least $r$** if it converges to $p$ and $d(x_{n+1}, p) \le C\,d(x_n, p)^r$ for some $C \ge 0$ and all large $n$ (with $0^r = 0$).

3. (i) At least linear convergence implies convergence, with $d(x_{n_0+k}, p) \le C^k d(x_{n_0}, p)$. (ii) If the order is at least $r > 1$, then for every $c > 0$ we have $d(x_{n+1}, p) \le c\,d(x_n, p)$ for all large $n$. (iii) Order at least $r$ implies order at least $s$ for $1 < s < r$.
4. If $C > 0$ and $d(x_{n+1}, p) \le C\,d(x_n, p)^2$ for $n \ge n_0$, then $d(x_{n_0+k}, p) \le C^{-1}q^{2^k}$ with $q = C\,d(x_{n_0}, p)$. If $q < 1$, the convergence is at least quadratic.
5. For $f(t) = 7t - 4$ on $[0, 1]$ and $p = 4/7$ we have $|c_{3k+2} - p| = \frac{5}{2}|c_{3k+1} - p|$ for all $k \ge 0$, so $(c_n)$ does not converge at least linearly to $p$.
:::

## 직관

연속함수가 구간의 한 끝에서 음수이고 다른 끝에서 양수이면 그 사이에 근이 있습니다. 가운데 점의 값을 보면 근이 있는 반쪽을 하나 고를 수 있습니다. 이 일을 되풀이하면 근을 가둔 구간의 길이가 매번 반이 됩니다. [[intermediate-value-theorem|사잇값 정리]]의 다른 증명이기도 합니다.

(2)의 어림에는 $f$의 도함수도, 근이 어디인지도 들어 있지 않습니다. 구간의 길이와 번호만으로 오차의 한계를 미리 알 수 있다는 것이 이분법의 좋은 점입니다. $c_n$을 셈할 때까지 필요한 $f$의 값은 $f(a)$와 $f(c_1), \dots, f(c_{n-1})$의 $n$개입니다.

수렴의 차수는 이번 오차로 다음 오차를 어떻게 누를 수 있는지를 나타냅니다. 적어도 일차이면 오차가 매번 정해진 비율 이하로 줄어듭니다. 적어도 이차이면 다음 오차가 이번 오차의 제곱의 상수배 이하입니다. $C = 1$이고 이번 오차가 $10^{-3}$이면 다음 오차는 $10^{-6}$ 이하이고 그다음은 $10^{-12}$ 이하입니다.

정의가 "적어도"인 까닭은 부등식만 요구하기 때문입니다. 어느 번호부터 $x_n = p$인 수열은 $r > 1$이 무엇이든 적어도 $r$차로 수렴합니다.

## 증명

:::idea
이분법에서는 두 끝점의 수열이 단조이고 간격이 $0$으로 가므로 같은 수로 수렴합니다. 그 수에서 $f(p)^2 \le 0$이 됩니다. 차수에 관한 것은 부등식을 거듭 쓰는 귀납입니다.
:::

:::hint
$f(a_n)f(c_n) > 0$이고 $f(a_n)f(b_n) \le 0$이면 $f(c_n)f(b_n)$의 부호는 무엇일까요?
:::

:::hint
(3)의 (ii)에서는 $d(x_n, p)^r = d(x_n, p)^{r-1}\,d(x_n, p)$로 쓰고 앞의 인수가 $0$으로 간다는 것을 쓰세요.
:::

:::proof
**이분법이 정해진다는 것.** $u, v \in [a, b]$이면 $\frac{u + v}{2} \in [a, b]$이므로, $(u, v)$마다 위의 규칙이 $[a, b]$의 두 원소를 정한다. 따라서 재귀 정리의 (2)를 $Y = Z = [a, b]$로 쓸 수 있다.

**1의 증명.** $n$에 대한 귀납으로 $a_n < b_n$, $b_n - a_n = (b - a)/2^{n-1}$, $f(a_n)f(b_n) \le 0$을 보인다. $n = 1$이면 가정이다. $n$에서 성립한다고 하자. $a_n < c_n < b_n$이고 $c_n - a_n = b_n - c_n = (b_n - a_n)/2$이므로 어느 경우에나 $a_n \le a_{n+1} < b_{n+1} \le b_n$이고 새 길이는 $(b - a)/2^n$이다. $f(a_n)f(c_n) \le 0$이면 $f(a_{n+1})f(b_{n+1}) = f(a_n)f(c_n) \le 0$이다. $f(a_n)f(c_n) > 0$이면
$$
\begin{aligned}
&f(a_n)^2\,f(c_n)f(b_n) \\
&\quad = \bigl(f(a_n)f(c_n)\bigr)\bigl(f(a_n)f(b_n)\bigr) \le 0
\end{aligned}
$$
이고 $f(a_n)^2 > 0$이므로 $f(a_{n+1})f(b_{n+1}) = f(c_n)f(b_n) \le 0$이다.

**2의 증명.** (1)에 의해 $(a_n)$은 단조증가이고 $b$ 이하이며 $(b_n)$은 단조감소이고 $a$ 이상이다. [[monotone-convergence-theorem|단조수렴정리]]에 의해 두 수열은 수렴하고, 극한을 차례로 $p$, $p'$이라 하면 모든 $n$에서 $a_n \le p$, $p' \le b_n$이다. [[geometric-sequence-limit|등비수열의 극한]]과 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $b_n - a_n$은 $0$으로 수렴하므로 $p' = p$이다. $a \le a_n \le b$이므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $p \in [a, b]$이다. $f$는 $p$에서 연속이므로 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $f(a_n)f(b_n)$은 $f(p)^2$으로 수렴하고, 모든 항이 $0$ 이하이므로 $f(p)^2 \le 0$이다. 따라서 $f(p) = 0$이다. $p$와 $c_n$은 $[a_n, b_n]$에 들고 $c_n$은 가운데 점이므로 $|c_n - p| \le (b_n - a_n)/2 = (b - a)/2^n$이다. [[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)에 의해 $(c_n)$은 $p$로 수렴한다.

**3의 증명.** $e_n = d(x_n, p) \ge 0$으로 쓴다.

(i) $k$에 대한 귀납으로 $e_{n_0 + k} \le C^k e_{n_0}$이다. $0 \le C < 1$이므로 오른쪽은 $0$으로 수렴하고, 비교에 의해 $e_n$은 $0$으로 수렴한다. [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (2)에 의해 $(x_n)$은 $p$로 수렴한다.

(ii) 정의의 $C$, $n_0$을 잡고 $\delta = \bigl(c/(C + 1)\bigr)^{1/(r - 1)}$로 둔다. $\delta > 0$이고 $\delta^{r-1} = c/(C + 1)$이다. $e_n$이 $0$으로 수렴하므로 $N \ge n_0$이 있어 $n \ge N$이면 $e_n \le \delta$이다. 그런 $n$에서 $e_n = 0$이면 $e_{n+1} \le 0$이므로 결론이 성립한다. $e_n > 0$이면 실수 거듭제곱의 (6)의 (ii)에 의해 $e_n^{r-1} \le \delta^{r-1}$이고
$$
e_{n+1} \le C e_n^{r-1} e_n \le \frac{Cc}{C + 1}\,e_n \le c\,e_n
$$
이다. $c = 1/2$로 두면 적어도 일차로 수렴한다.

(iii) $e_n$이 $0$으로 수렴하므로 $N \ge n_0$이 있어 $n \ge N$이면 $e_n \le 1$이다. 그런 $n$에서 $e_n > 0$이면 $e_n^r = e_n^{r-s}e_n^s \le e_n^s$이고, $e_n = 0$이면 두 거듭제곱이 모두 $0$이다. 따라서 $e_{n+1} \le C e_n^s$이다.

**4의 증명.** $k$에 대한 귀납으로 $C e_{n_0 + k} \le q^{2^k}$을 보인다. $k = 0$이면 등식이다. $k$에서 성립하면
$$
\begin{aligned}
C e_{n_0+k+1} &\le (C e_{n_0+k})^2 \\
&\le \bigl(q^{2^k}\bigr)^2 = q^{2^{k+1}}
\end{aligned}
$$
이다. $q < 1$이면 $2^k \ge k + 1$이므로 $q^{2^k} \le q^{k+1}$이고, 이것은 $0$으로 수렴한다. 따라서 $(x_n)$은 $p$로 수렴하고 가정의 부등식에 의해 적어도 이차로 수렴한다.

**5의 증명.** $f$는 순증가이고 $f(4/7) = 0$이므로 근은 $p = 4/7$뿐이다. $f(a_1) = -4 < 0$이고, 규칙에 의해 $a_{n+1}$은 $a_n$이거나 $f(c_n)$이 $f(a_n)$과 같은 부호인 $c_n$이므로 모든 $n$에서 $f(a_n) < 0$이다. 따라서 $c_n < p$이면 $a_{n+1} = c_n$이고 $c_n \ge p$이면 $b_{n+1} = c_n$이다. $h > 0$이고
$$
a_n = p - 4h, \quad b_n = p + 3h
$$
라 하자. 그러면 $c_n = p - h/2$이므로 다음 구간은 $[p - h/2,\ p + 3h]$이고 $c_{n+1} = p + 5h/4$이다. 그다음 구간은 $[p - h/2,\ p + 5h/4]$이고 $c_{n+2} = p + 3h/8$이다. 그러므로
$$
\begin{gathered}
a_{n+3} = p - \frac{h}{2} = p - 4 \cdot \frac{h}{8}, \\
b_{n+3} = p + 3 \cdot \frac{h}{8}
\end{gathered}
$$
이다. $a_1 = 0$, $b_1 = 1$은 $h = 1/7$인 경우이므로, 귀납으로 $n = 3k + 1$에서 $h = 1/(7 \cdot 8^k)$이다. $c_{3k+1} - p = -h/2$와 $c_{3k+2} - p = 5h/4$가 진술의 값이다. 비가 $5/2$인 번호가 얼마든지 큰 곳에 있고 그때 $c_{3k+1} \ne p$이므로, 어떤 $C < 1$과 $n_0$도 적어도 일차라는 조건을 만족하지 못한다.
:::

## 예시와 반례

:::example[7의 제곱근을 이분법으로 가두기]
$[2, 3]$에서 $f(t) = t^2 - 7$은 연속이고 $f(2) = -3$, $f(3) = 2$입니다. $c_1 = 5/2$에서 $f(c_1) = -3/4 < 0$이므로 $[5/2, 3]$이 남습니다. $c_2 = 11/4$에서 $f(c_2) = 9/16 > 0$이므로 $[5/2, 11/4]$가 남고, $c_3 = 21/8$에서 $f(c_3) = -7/64 < 0$이므로 $[21/8, 11/4]$가 남습니다. $c_4 = 43/16$이고, (2)에 의해 $|c_4 - \sqrt{7}| \le 1/16$입니다. 오차를 $10^{-6}$ 이하로 하려면 $2^n \ge 10^6$이면 충분하고, $2^{20} = 1048576$이므로 $n = 20$이면 됩니다.
:::

:::example[근이 여럿이면 하나를 찾는다]
$[0, 1]$에서 $f(t) = (5t - 1)(5t - 2)(5t - 4)$를 봅니다. $f(0) = -8$, $f(1) = 12$이고 근은 $1/5$, $2/5$, $4/5$입니다. $c_1 = 1/2$에서 $f(1/2) = \frac{3}{2} \cdot \frac{1}{2} \cdot \bigl(-\frac{3}{2}\bigr) < 0$이므로 $[1/2, 1]$이 남고, 이분법은 $4/5$로 수렴합니다. 버린 왼쪽 반쪽에도 근이 둘 있습니다. 이분법은 근이 있는 반쪽을 고를 뿐, 고르지 않은 쪽에 근이 없다고 말하지 않습니다.
:::

:::counterexample[연속이 아닌 함수의 이분법]
$[0, 1]$에서 $t < 1/3$이면 $f(t) = -1$, $t \ge 1/3$이면 $f(t) = 1$이라 하면 $f(0)f(1) < 0$이지만 $f$에는 근이 없습니다. 이분법의 규칙은 그대로 쓸 수 있고 두 끝점의 수열은 $1/3$로 수렴합니다. (2)의 증명에서 연속이 쓰이는 곳은 $f(a_n)f(b_n)$이 $f(p)^2$으로 수렴한다는 단계뿐이고, 여기서는 $f(a_n)f(b_n) = -1$이 $f(1/3)^2 = 1$로 가지 않습니다.
:::

## 확인 질문

:::check[차수가 다른 세 수열]
$n$번째 항이 $3^{-n}$, $5^{-2^n}$, $1/n$인 세 수열은 모두 $0$으로 수렴합니다. 저마다 적어도 일차인지, 적어도 이차인지 판정하세요.

---

$3^{-n}$은 $x_{n+1} = x_n/3$이므로 적어도 일차입니다. $x_{n+1}/x_n^2 = 3^{n-1}$은 유계가 아니므로 적어도 이차는 아닙니다. $5^{-2^n}$은 $x_{n+1} = x_n^2$이므로 적어도 이차이고, (3)의 (ii)에 의해 적어도 일차입니다. $1/n$은 $x_{n+1}/x_n = n/(n + 1)$이 $1$로 수렴하므로, $C < 1$이 무엇이든 어느 번호부터 $x_{n+1} > C x_n$입니다. 그래서 적어도 일차가 아니고, (3)의 (ii)의 대우에 의해 $r > 1$이 무엇이든 적어도 $r$차가 아닙니다.
:::

:::check[이분법에서 가운데 점이 근일 때]
$f(c_n) = 0$이면 그 뒤의 구간과 가운데 점은 어떻게 되나요?

---

$f(a_n)f(c_n) = 0 \le 0$이므로 $b_{n+1} = c_n$입니다. 그 뒤로 $a_{n+1} = a_n$이고 오른쪽 끝이 근 $c_n$입니다. $f(a_n) \ne 0$이고 $[a_n, c_n]$에 근이 $c_n$뿐이면, 그 안의 다른 점에서 $f$의 부호는 $f(a_n)$의 부호와 같으므로(다르면 사잇값 정리가 근을 하나 더 줍니다) 오른쪽 끝은 $c_n$에 머물고 왼쪽 끝이 $c_n$으로 다가갑니다. 가운데 점은 근에서 떨어졌다가 다시 다가오지만 (2)의 어림은 그대로 성립합니다. 셈을 할 때는 $f(c_n) = 0$이면 멈추면 됩니다.
:::
