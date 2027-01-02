---
title: 보존꼴이 아닌 방법의 틀린 충격파 속도
title_en: Wrong Shock Speeds from Nonconservative Schemes
aliases: [비보존 방법, nonconservative scheme, wrong shock speed]
kind: proposition
field: partial-differential-equations
msc: ["65M08", "65M06", "35L65"]
level: grad
summary: 버거스 방정식을 곱의 꼴로 적고 그대로 차분으로 바꾼 방법은 매끄러운 해에서는 한 걸음의 오차가 작지만, 도약이 있으면 옮겨 간 양을 틀리게 센다. 걸음마다 잃는 양을 식으로 적고, 충격파가 아예 움직이지 않는 자료를 든다.
requires: [finite-volume-method, lax-wendroff-theorem, burgers-equation, entropy-solution, riemann-problem-with-convex-flux, rankine-hugoniot-condition, weak-solution-of-a-conservation-law, taylor-theorem, telescoping-sum]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Theorem 21.2 (인쇄 p.145–148)"
    checked: original
    note: "출처의 정리는 점화식이 두 유량의 차로 된 방법에 관한 것이고, 이 항목은 그 꼴이 아닌 방법에서 정리의 결론이 깨지는 것을 보인다. 점화식과 네 진술의 증명은 이 사이트에서 썼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "5절, Open Problem #2 뒤의 문단 (p.21)"
    checked: original
    note: "출처는 보존꼴이 아닌 연립방정식에서 점성을 0 으로 보낸 극한이 점성을 고르는 방법에 따라 다를 수 있다고 적는다. 이 항목은 스칼라 방정식의 차분에서, 보존꼴을 쓰지 않으면 극한이 틀릴 수 있다는 같은 발상의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F(s) = \frac{1}{2}s^2$이다. $h$, $\tau$, 격자비 $r = \tau/h$, $t_n = n\tau$, 칸, 수치 유량, $\mathbb{Z}$ 위의 합은 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이고, 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. [[burgers-equation|버거스 방정식]]을 $\partial_2 u + u\,\partial_1 u = 0$으로 적고 편도함수를 차분몫으로 바꾼 점화식
$$
u_j^{n+1} = u_j^n - r\,u_j^n\bigl(u_j^n - u_{j-1}^n\bigr)
$$
을 생각한다. $j$는 정수, $n$은 $0$ 이상인 정수이다.

1. (범위) $0 \le m \le M$이고 $rM \le 1$이며 모든 $j$에서 $m \le u_j^0 \le M$이면, 모든 $j$, $n$에서 $m \le u_j^n \le M$이다.
2. (매끄러운 해에서의 한 걸음) $0 < T \le \infty$이고 $w : \mathbb{R} \times (0, T) \to \mathbb{R}$는 두 번 연속미분가능한 버거스 방정식의 해이며 $|w| \le M$, $|\partial_1\partial_1 w| \le B_1$, $|\partial_2\partial_2 w| \le B_2$라 하자. $0 < t$이고 $t + \tau < T$이면
   $$
   \begin{aligned}
   &\bigl|w(x, t + \tau) - w(x, t) \\
   &\quad + r\,w(x, t) \\
   &\qquad \times \bigl(w(x, t) - w(x - h, t)\bigr)\bigr| \\
   &\le \frac{\tau}{2}(MB_1h + B_2\tau)
   \end{aligned}
   $$
   이다.
3. (**옮겨 간 양**) $a > b \ge 0$이고 $j \le -1$이면 $u_j^0 = a$, $j \ge 0$이면 $u_j^0 = b$라 하자. 모든 $n$에서 $j \le -1$이면 $u_j^n = a$, $j \ge n$이면 $u_j^n = b$이고
   $$
   \begin{aligned}
   &h\sum_{j \in \mathbb{Z}} (u_j^n - u_j^0) \\
   &= t_n\bigl(F(a) - F(b)\bigr) \\
   &\quad - \frac{\tau}{2}\sum_{i=0}^{n-1}\sum_{j \in \mathbb{Z}} (u_j^i - u_{j-1}^i)^2
   \end{aligned}
   $$
   이다. $n \ge 1$이면 오른쪽 둘째 항의 합은 양수이다. 같은 초깃값의 엔트로피 해 $u$와 $X \ge \frac{a + b}{2}t_n$인 $X$에서 $\int_{-X}^{X} \bigl(u(x, t_n) - u(x, 0)\bigr)\,dx = t_n(F(a) - F(b))$이므로, $n \ge 1$이면 이 방법이 오른쪽으로 옮긴 양은 참값보다 적다.
4. (**움직이지 않는 충격파**) (3)에서 $b = 0$이면 $r > 0$이 무엇이든 모든 $j$, $n$에서 $u_j^n = u_j^0$이다. 따라서 다음이 성립한다.
   - (i) 칸의 값이 $u_j^n$인 수치해는 모든 $h$에서 $x < 0$일 때 $a$, $x \ge 0$일 때 $0$인 함수 $f$이다. $\{(x, t) : t \ge 0\}$에서의 값이 $f(x)$인 함수는 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]가 아니다.
   - (ii) $F$의 수치 유량 $\mathsf{g}$를 어떻게 잡아도, 이 $(u_j^n)$은 $\mathsf{g}$의 격자해가 아니다.
:::

:::english
Let $F(s) = \frac{1}{2}s^2$. $h$, $\tau$, the mesh ratio $r = \tau/h$, $t_n = n\tau$, cells, numerical fluxes and sums over $\mathbb{Z}$ are those of the item on the finite volume method, and entropy solutions are those of the item on entropy solutions. Write Burgers' equation as $\partial_2 u + u\,\partial_1 u = 0$, replace the partial derivatives by difference quotients, and consider the recursion
$$
u_j^{n+1} = u_j^n - r\,u_j^n\bigl(u_j^n - u_{j-1}^n\bigr).
$$
Here $j$ is an integer and $n$ is an integer $\ge 0$.

1. (Range) If $0 \le m \le M$, $rM \le 1$ and $m \le u_j^0 \le M$ for every $j$, then $m \le u_j^n \le M$ for all $j$, $n$.
2. (One step on a smooth solution) Let $0 < T \le \infty$ and let $w : \mathbb{R} \times (0, T) \to \mathbb{R}$ be a twice continuously differentiable solution of Burgers' equation with $|w| \le M$, $|\partial_1\partial_1 w| \le B_1$, $|\partial_2\partial_2 w| \le B_2$. If $0 < t$ and $t + \tau < T$, then
   $$
   \begin{aligned}
   &\bigl|w(x, t + \tau) - w(x, t) \\
   &\quad + r\,w(x, t) \\
   &\qquad \times \bigl(w(x, t) - w(x - h, t)\bigr)\bigr| \\
   &\le \frac{\tau}{2}(MB_1h + B_2\tau).
   \end{aligned}
   $$
3. (**Amount transported**) Let $a > b \ge 0$, and let $u_j^0 = a$ for $j \le -1$ and $u_j^0 = b$ for $j \ge 0$. For every $n$ we have $u_j^n = a$ for $j \le -1$, $u_j^n = b$ for $j \ge n$, and
   $$
   \begin{aligned}
   &h\sum_{j \in \mathbb{Z}} (u_j^n - u_j^0) \\
   &= t_n\bigl(F(a) - F(b)\bigr) \\
   &\quad - \frac{\tau}{2}\sum_{i=0}^{n-1}\sum_{j \in \mathbb{Z}} (u_j^i - u_{j-1}^i)^2.
   \end{aligned}
   $$
   If $n \ge 1$, the sum in the second term on the right is positive. For the entropy solution $u$ with the same initial value and every $X \ge \frac{a + b}{2}t_n$ we have $\int_{-X}^{X} \bigl(u(x, t_n) - u(x, 0)\bigr)\,dx = t_n(F(a) - F(b))$, so for $n \ge 1$ the amount this scheme moves to the right is less than the true amount.
4. (**A shock that does not move**) If $b = 0$ in (3), then, whatever $r > 0$ is, $u_j^n = u_j^0$ for all $j$, $n$. Consequently the following hold.
   - (i) For every $h$, the numerical solution with cell values $u_j^n$ is the function $f$ equal to $a$ for $x < 0$ and to $0$ for $x \ge 0$. The function on $\{(x, t) : t \ge 0\}$ with value $f(x)$ is not a weak solution of the conservation law.
   - (ii) Whatever numerical flux $\mathsf{g}$ of $F$ is taken, this $(u_j^n)$ is not a grid solution of $\mathsf{g}$.
:::

## 직관

매끄러운 함수에서는 $\partial_1\bigl(\frac{1}{2}u^2\bigr)$과 $u\,\partial_1 u$가 같습니다. 그래서 어느 쪽을 차분으로 바꾸어도 될 것 같습니다. 차분에서는 둘이 같지 않습니다. $\frac{1}{2}a^2 - \frac{1}{2}b^2$은 $a - b$에 두 값의 평균을 곱한 것이고, 여기의 점화식은 $a - b$에 오른쪽 값 $b$를 곱합니다. 둘의 차이는 $\frac{1}{2}(a - b)^2$입니다.

이웃한 두 값의 차가 $h$에 비례할 만큼 작으면 그 제곱은 무시할 수 있습니다. 도약에서는 그렇지 않습니다. 도약을 이루는 칸은 몇 개뿐이지만 거기서의 차는 칸을 줄여도 작아지지 않습니다. 걸음마다 잃는 양이 쌓여 충격파가 늦게 갑니다.

양이 보존된다는 것은 방정식의 꼴이 아니라 두 칸이 같은 수를 주고받는다는 데서 나옵니다. 유한부피법에서는 왼쪽 칸에서 나간 수가 그대로 오른쪽 칸에 들어갑니다. 여기의 점화식에는 두 칸이 함께 쓰는 수가 없습니다.

:::figure{name="nonconservative-schemes-and-wrong-shock-speeds" alt="시각 1에 높이 2에서 1로 떨어지는 세 그래프이다. 엔트로피 해는 1.5에서 뛰고, 보존꼴인 방법은 그 둘레에서 떨어지며, 보존꼴이 아닌 점화식은 더 왼쪽에서 떨어진다."}
(3)의 초깃값에서 $a = 2$, $r = \frac{1}{4}$로 두고 계산한 값입니다. 칸의 수를 늘리면 두 방법 모두 도약이 날카로워지지만, 이 점화식(굵은 선)의 충격파는 참된 자리에 뒤처진 채로 있습니다. 보존꼴인 왼쪽 유량은 옮긴 양이 참값과 같습니다. $b = 0$으로 두면 (4)처럼 굵은 선이 전혀 움직이지 않습니다.
:::

## 증명

:::idea
점화식을 보존꼴의 점화식과 나머지로 나눈다. $s(s - s') = \frac{1}{2}s^2 - \frac{1}{2}s'^2 + \frac{1}{2}(s - s')^2$이다.
:::

:::hint
(2)에서는 $w(x, t + \tau)$를 $t$에서, $w(x - h, t)$를 $x$에서 테일러 정리로 적고 $\partial_2 w = -w\,\partial_1 w$를 쓴다.
:::

:::hint
(4)의 (ii)에서는 도약을 품는 칸들의 합이 어떤 수치 유량에서도 바뀌어야 한다는 것을 본다.
:::

:::proof
**(1).** $u_j^{n+1} = (1 - ru_j^n)u_j^n + ru_j^n\,u_{j-1}^n$이다. $m \le u_i^n \le M$이 모든 $i$에서 성립하면 $0 \le ru_j^n \le rM \le 1$이므로, $u_j^{n+1}$은 합이 $1$인 $0$ 이상의 두 수를 $u_j^n$과 $u_{j-1}^n$에 곱해 더한 것이고 $[m, M]$에 든다. $n$에 대한 귀납법으로 결론을 얻는다.

**(2).** [[taylor-theorem|테일러 정리]]의 (4)에 의해
$$
\begin{aligned}
&|w(x, t + \tau) - w(x, t) \\
&\qquad - \tau\,\partial_2 w(x, t)| \le \tfrac{1}{2}B_2\tau^2, \\
&|w(x, t) - w(x - h, t) \\
&\qquad - h\,\partial_1 w(x, t)| \le \tfrac{1}{2}B_1h^2
\end{aligned}
$$
이다. 둘째 식에 $r|w(x, t)| \le rM$을 곱하면 오차는 $\frac{1}{2}rMB_1h^2 = \frac{1}{2}\tau MB_1h$ 이하이다. $rh = \tau$이고 $\partial_2 w + w\,\partial_1 w = 0$이므로 두 식의 주된 항은 더하면 지워진다.

**(3).** $j \le -1$이면 $u_j^n = u_{j-1}^n = a$일 때 $u_j^{n+1} = a$이므로 귀납법으로 모든 $n$에서 $u_j^n = a$이다. $j \ge n + 1$이면 $u_j^n = u_{j-1}^n = b$일 때 $u_j^{n+1} = b$이므로 $j \ge n$일 때 $u_j^n = b$이다.

$s(s - s') = F(s) - F(s') + \frac{1}{2}(s - s')^2$이므로
$$
\begin{aligned}
&u_j^{i+1} - u_j^i \\
&= -r\bigl(F(u_j^i) - F(u_{j-1}^i)\bigr) \\
&\quad - \tfrac{r}{2}(u_j^i - u_{j-1}^i)^2
\end{aligned}
$$
이다. 유한 개의 $j$를 빼면 모든 항이 $0$이다. $j$에 대하여 더하면 [[telescoping-sum|망원 합]]으로 첫째 항의 합은 $-r(F(b) - F(a))$이다. $h$를 곱하고 $0 \le i < n$에서 더하면 $hr = \tau$이므로 식을 얻는다. $i$를 정하면 $u_j^i$는 왼쪽 멀리서 $a$, 오른쪽 멀리서 $b \ne a$이므로 이웃한 두 값이 다른 $j$가 있고, 제곱의 합은 양수이다.

[[riemann-problem-with-convex-flux|볼록 유량의 리만 문제]]의 (1)과 (5)에 의해 $u$는 $x < \frac{a + b}{2}t$에서 $a$, 그 밖에서 $b$인 함수와 거의 같다. 그러므로 적분은 $(a - b)\cdot\frac{a + b}{2}t_n = t_n(F(a) - F(b))$이다.

**(4).** $u_j^n = u_j^0$이 모든 $j$에서 성립한다고 하자. $j \ge 0$이면 $u_j^n = 0$이므로 점화식에서 $u_j^{n+1} = 0$이다. $j \le -1$이면 $u_j^n = u_{j-1}^n = a$이므로 $u_j^{n+1} = a$이다. $r$의 크기는 쓰지 않았다.

(i) 값이 $f(x)$인 함수는 직선 $x = 0$ 밖에서 상수이고 그 직선의 빠르기는 $0$이다. 양쪽의 값은 $a$와 $0$이고 $0 \cdot (0 - a) \ne F(0) - F(a) = -\frac{1}{2}a^2$이므로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (2)에 의해 약한 해가 아니다.

(ii) $(u_j^n)$이 $\mathsf{g}$의 격자해라 하자. 유한부피법과 CFL 조건의 (3)의 (i)을 $p = -1$, $q = 0$으로 쓰면
$$
\begin{aligned}
&h(u_{-1}^1 + u_0^1) - h(u_{-1}^0 + u_0^0) \\
&\quad = \tau\bigl(\mathsf{g}(a, a) - \mathsf{g}(0, 0)\bigr) \\
&\quad = \tau\bigl(F(a) - F(0)\bigr) = \tfrac{1}{2}\tau a^2
\end{aligned}
$$
이다. 왼쪽은 $0$이고 오른쪽은 양수이므로 모순이다.
:::

## 예시와 반례

:::example[두 걸음을 손으로 계산하기]
$a = 2$, $b = 1$, $r = \frac{1}{4}$이라 합시다. 첫 걸음에서 바뀌는 칸은 $I_0$뿐이고 $u_0^1 = 1 - \frac{1}{4} \cdot 1 \cdot (1 - 2) = \frac{5}{4}$입니다. 둘째 걸음에서는
$$
\begin{aligned}
u_0^2 &= \tfrac{5}{4} - \tfrac{1}{4}\cdot\tfrac{5}{4}\cdot\bigl(\tfrac{5}{4} - 2\bigr) = \tfrac{95}{64}, \\
u_1^2 &= 1 - \tfrac{1}{4}\cdot 1\cdot\bigl(1 - \tfrac{5}{4}\bigr) = \tfrac{17}{16}
\end{aligned}
$$
입니다. 첫 걸음에 늘어난 양은 $\frac{1}{4}h$입니다. 참값은 $\tau(F(2) - F(1)) = \frac{h}{4}\cdot\frac{3}{2} = \frac{3}{8}h$입니다. 모자란 $\frac{1}{8}h$는 (3)의 둘째 항 $\frac{\tau}{2}(1 - 2)^2$입니다. 보존꼴인 왼쪽 유량을 썼다면 $u_0^1 = 1 + \frac{1}{4}\bigl(2 - \frac{1}{2}\bigr) = \frac{11}{8}$로 늘어난 양이 정확히 맞습니다.
:::

:::example[칸을 줄여도 고쳐지지 않는 빠르기]
시각 $1$까지 옮겨 간 양을 $(a - b)t_n$으로 나누면 충격파의 평균 빠르기가 됩니다. $r = \frac{1}{2a}$로 두고 계산기로 구한 값입니다.

| $h$ | $a = 1.2$, $b = 0.4$ | $a = 2$, $b = 1$ |
|---|---|---|
| $1/100$ | 0.6948 | 1.4072 |
| $1/400$ | 0.6984 | 1.4108 |
| $1/1600$ | 0.6993 | 1.4117 |
| 참값 | 0.8 | 1.5 |

표의 범위에서는 칸을 줄여도 참값에 다가가지 않습니다. 걸음을 거듭해도 도약이 몇 칸 안에 남아 있어서, (3)의 잃는 양이 걸음마다 비슷한 크기로 쌓이기 때문입니다. 이 표만으로 극한값이 얼마인지 말할 수는 없습니다. 자료를 바꾸면 틀리는 정도도 달라집니다.
:::

:::counterexample[매끄러운 해에서 통과한 시험]
초깃값이 $1 + 0.3\sin(2\pi x)$인 버거스 방정식의 해는 시각 $\frac{1}{0.6\pi} \approx 0.53$까지 매끄럽습니다. $r = \frac{1}{2}$로 시각 $0.3$까지 (1)의 점화식을 돌리면 칸의 왼쪽 끝에서 잰 최대 오차가 $h = \frac{1}{100}, \frac{1}{200}, \frac{1}{400}$에서 약 $0.026$, $0.014$, $0.0072$입니다. 칸을 반으로 줄일 때마다 오차도 거의 반이 됩니다.

이 시험만 보면 방법이 맞는 것 같습니다. 그러나 같은 방법이 (4)의 자료에서는 충격파를 전혀 움직이지 못합니다. 매끄러운 해에서의 시험은 충격파를 바르게 다룬다는 근거가 되지 않습니다.
:::

## 확인 질문

:::check[(4)의 수치해는 모든 $h$에서 같은 함수이므로 당연히 모인다. [[lax-wendroff-theorem|랙스–벤드로프 정리]]와 왜 어긋나지 않는가?]
그 정리는 수치해가 $F$의 수치 유량으로 구한 유한부피법의 수치해라고 가정합니다. (4)의 (ii)에 의해 이 점화식은 그런 꼴이 아닙니다. 고르게 유계이고 모인다는 나머지 가정은 모두 성립하므로, 깨진 것은 보존꼴이라는 가정입니다.
:::

:::check[보존꼴이 아닌 방법이 값의 범위를 지키면 빠르기도 맞는가?]
아닙니다. (1)에 의해 $rM \le 1$이면 값은 처음 범위를 벗어나지 않습니다. 그래도 (3)에 의해 옮겨 간 양이 모자랍니다. 그림에서 튀는 값이 보이지 않는다는 것은 방법이 안정하다는 표시일 뿐이고, 충격파의 자리는 따로 확인해야 합니다.
:::
