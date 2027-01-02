---
title: 고두노프 유량
title_en: The Godunov Flux
aliases: [고두노프 방법, Godunov flux, Godunov scheme, demand and supply]
kind: theorem
field: partial-differential-equations
msc: ["65M08", "35L65"]
level: grad
summary: 칸의 경계마다 리만 문제를 풀어 얻는 수치 유량을 두 값 사이에서의 유량함수의 최솟값과 최댓값으로 적는다. 격자비와 립시츠 상수의 곱이 1 이하이면 단조 방법이고, 2분의 1 이하이면 한 걸음이 엔트로피 해를 구해 칸마다 평균을 내는 것과 같다.
requires: [finite-volume-method, monotone-schemes, entropy-solution, riemann-problem-with-general-flux, l1-contraction-for-entropy-solutions, bounds-for-entropy-solutions, integrable-functions-continuous-in-time, existence-of-entropy-solutions, discrete-entropy-inequality, extreme-value-theorem, derivative-and-monotonicity]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Example 21.1 의 식 (21.6)과 Remark 21.3 (인쇄 p.137), 식 (35.5)–(35.7)과 그 둘레의 글 (p.212)"
    checked: original
    note: "최솟값과 최댓값으로 적은 유량의 정의와, 유량함수가 단조이면 한쪽 유량이 된다는 것은 출처의 것이다. p.212 는 연립방정식에서 리만 문제의 해의 x = 0 에서의 값을 유량함수에 넣는 것을 고두노프 방법의 원리로 적고, 새 값이 칸마다 상수인 함수에서 출발한 정확한 해의 평균이라고 증명 없이 적는다. (2)와 (3)이 스칼라 방정식에서 이것을 증명한 것이다. 이 항목의 증명은 이 사이트에서 썼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "3절의 1, The upwind Godunov scheme, 식 (3.3)–(3.6) (p.10–11)"
    checked: original
    note: "칸마다 상수인 함수에서 출발해 경계마다 리만 문제를 풀고 평균을 낸다는 설명은 출처의 것이다. 출처는 특성 속도가 모두 0 과 1 사이에 있는 연립방정식에서 말하고, 이 항목의 (3)은 속도의 부호가 섞인 스칼라 방정식에서 증명한다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Nonconvex_scalar 노트북, Osher's Solution 절 (칸 2), Introduction 노트북의 Godunov's method 절 (칸 20), Traffic_flow 노트북의 green light 의 예 (칸 20–23)"
    checked: original
    note: "리만 문제의 해를 유량함수에서 ξq 를 뺀 것의 최소점이나 최대점으로 적는 식이 있고, ξ = 0 을 넣은 것이 (2)이다. Introduction 은 풀고 평균 내는 세 단계를 적으며 (3)의 내용이다. 예시 '파란불이 켜진 뒤의 한 걸음'의 방정식과 초깃값은 Traffic_flow 의 예에서 오른쪽 밀도를 0 으로 둔 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이다. $h$, $\tau$, 격자비 $r = \tau/h$, $x_j$, $t_n$, 칸 $I_j$, 수치 유량과 그 첫째, 둘째 립시츠 상수, 격자해는 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이고, 방법이 단조라는 말은 [[monotone-schemes|단조 방법의 안정성]]의 것이다. 거의 같다는 말과 $E_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다.

**고두노프 유량.** 실수 $a$, $b$에 대하여
$$
\mathsf{g}(a, b) = \begin{cases} \displaystyle\min_{a \le k \le b} F(k) & (a \le b) \\[1ex] \displaystyle\max_{b \le k \le a} F(k) & (a > b) \end{cases}
$$
로 두고 $F$의 **고두노프 유량**(Godunov flux)이라 한다. $F$가 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 이 값이 있다.

다음이 성립한다. $m \le M$은 실수이고 $\Lambda$는 $[m, M]$에서의 $F$의 립시츠 상수이다.

1. (**단조 방법**) $\mathsf{g}$는 $F$의 수치 유량이고, $[m, M]$에서의 첫째, 둘째 립시츠 상수를 모두 $\Lambda$로 둘 수 있다. $\mathsf{g}$는 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소이다. $r\Lambda \le 1$이면 $\mathsf{g}$의 방법은 $[m, M]$에서 단조이다.
2. (경계에서의 리만 문제) $a \ne b$이고 $\Upsilon$이 왼쪽 값 $a$, 오른쪽 값 $b$에 대한 [[riemann-problem-with-general-flux|일반 유량의 리만 문제]]의 함수이면 $\mathsf{g}(a, b) = F(\Upsilon(0))$이다. $\xi = 0$의 최적점이 여럿이어도 거기서의 $F$의 값은 모두 $\mathsf{g}(a, b)$이다.
3. (**풀고 평균 내기**) $2r\Lambda \le 1$이고 $(u_j^n)$은 모든 $j$에서 $u_j^0 \in [m, M]$인 $\mathsf{g}$의 격자해라 하자. $n \ge 0$을 정하고, $x \in I_j$일 때의 값이 $u_j^n$인 함수를 $g$라 하자. $\tau < T \le \infty$이고 $v$가 $E_T$ 위의 $F$의 엔트로피 해이며 $v(\cdot, 0)$이 $g$와 거의 같으면, 모든 정수 $j$에서
   $$
   u_j^{n+1} = \frac{1}{h}\int_{x_j}^{x_{j+1}} v(x, \tau)\,dx
   $$
   이다. $F$가 $[m, M]$에서 연속미분가능하면 이런 $v$가 있다.
4. (골짜기가 하나일 때) $\alpha \le k_0 \le \beta$이고 $F$가 $[\alpha, k_0]$에서 단조감소, $[k_0, \beta]$에서 단조증가라 하자. $[\alpha, \beta]$의 모든 $a$, $b$에서
   $$
   \begin{aligned}
   \mathsf{g}(a, b) = \max\bigl(&F(\max(a, k_0)), \\
   &F(\min(b, k_0))\bigr)
   \end{aligned}
   $$
   이다.
5. (**봉우리가 하나일 때**) $\alpha \le k_0 \le \beta$이고 $F$가 $[\alpha, k_0]$에서 단조증가, $[k_0, \beta]$에서 단조감소라 하자. $[\alpha, \beta]$의 모든 $a$, $b$에서
   $$
   \begin{aligned}
   \mathsf{g}(a, b) = \min\bigl(&F(\min(a, k_0)), \\
   &F(\max(b, k_0))\bigr)
   \end{aligned}
   $$
   이다. $F$가 차의 밀도에 대한 교통량이면 $F(\min(a, k_0))$을 왼쪽 칸이 **보내는 양**(demand), $F(\max(b, k_0))$을 오른쪽 칸이 **받는 양**(supply)이라 부른다.
6. (단조인 유량 가운데의 끝) $\widetilde{\mathsf{g}}$가 $F$의 수치 유량이고 $[m, M]^2$에서 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소라 하자. $a, b \in [m, M]$일 때 $a \le b$이면 $\widetilde{\mathsf{g}}(a, b) \le \mathsf{g}(a, b)$이고, $a > b$이면 $\widetilde{\mathsf{g}}(a, b) \ge \mathsf{g}(a, b)$이다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy solutions. $h$, $\tau$, the mesh ratio $r = \tau/h$, $x_j$, $t_n$, the cells $I_j$, numerical fluxes with their first and second Lipschitz constants, and grid solutions are those of the item on the finite volume method; monotone is meant as in the item on monotone schemes. Almost equality and $E_T$ are those of the item on bounded functions continuous in time.

**Godunov flux.** For real $a$, $b$ put
$$
\mathsf{g}(a, b) = \begin{cases} \displaystyle\min_{a \le k \le b} F(k) & (a \le b) \\[1ex] \displaystyle\max_{b \le k \le a} F(k) & (a > b) \end{cases}
$$
and call it the **Godunov flux** of $F$. Since $F$ is continuous, the value exists by the extreme value theorem.

The following hold. Here $m \le M$ are real numbers and $\Lambda$ is a Lipschitz constant of $F$ on $[m, M]$.

1. (**Monotone scheme**) $\mathsf{g}$ is a numerical flux of $F$, and both the first and the second Lipschitz constant on $[m, M]$ may be taken to be $\Lambda$. $\mathsf{g}$ is increasing in the first variable and decreasing in the second. If $r\Lambda \le 1$, the scheme of $\mathsf{g}$ is monotone on $[m, M]$.
2. (Riemann problem at the interface) If $a \ne b$ and $\Upsilon$ is the function of the item on the Riemann problem with a general flux for the left value $a$ and the right value $b$, then $\mathsf{g}(a, b) = F(\Upsilon(0))$. Even if $\xi = 0$ has several optimal points, $F$ takes the value $\mathsf{g}(a, b)$ at each of them.
3. (**Solve and average**) Let $2r\Lambda \le 1$ and let $(u_j^n)$ be a grid solution of $\mathsf{g}$ with $u_j^0 \in [m, M]$ for every $j$. Fix $n \ge 0$ and let $g$ be the function with value $u_j^n$ for $x \in I_j$. If $\tau < T \le \infty$ and $v$ is an entropy solution of $F$ on $E_T$ such that $v(\cdot, 0)$ is almost equal to $g$, then for every integer $j$
   $$
   u_j^{n+1} = \frac{1}{h}\int_{x_j}^{x_{j+1}} v(x, \tau)\,dx.
   $$
   If $F$ is continuously differentiable on $[m, M]$, such a $v$ exists.
4. (One valley) Let $\alpha \le k_0 \le \beta$ and let $F$ be decreasing on $[\alpha, k_0]$ and increasing on $[k_0, \beta]$. For all $a$, $b$ in $[\alpha, \beta]$,
   $$
   \begin{aligned}
   \mathsf{g}(a, b) = \max\bigl(&F(\max(a, k_0)), \\
   &F(\min(b, k_0))\bigr).
   \end{aligned}
   $$
5. (**One peak**) Let $\alpha \le k_0 \le \beta$ and let $F$ be increasing on $[\alpha, k_0]$ and decreasing on $[k_0, \beta]$. For all $a$, $b$ in $[\alpha, \beta]$,
   $$
   \begin{aligned}
   \mathsf{g}(a, b) = \min\bigl(&F(\min(a, k_0)), \\
   &F(\max(b, k_0))\bigr).
   \end{aligned}
   $$
   If $F$ is the traffic flow as a function of the density of cars, $F(\min(a, k_0))$ is called the **demand** of the left cell and $F(\max(b, k_0))$ the **supply** of the right cell.
6. (Extremality among monotone fluxes) Let $\widetilde{\mathsf{g}}$ be a numerical flux of $F$ that is increasing in the first and decreasing in the second variable on $[m, M]^2$. For $a, b \in [m, M]$, if $a \le b$ then $\widetilde{\mathsf{g}}(a, b) \le \mathsf{g}(a, b)$, and if $a > b$ then $\widetilde{\mathsf{g}}(a, b) \ge \mathsf{g}(a, b)$.
:::

## 직관

칸마다 상수인 함수에서 출발하면 뛰는 곳은 칸의 경계뿐입니다. 경계 하나만 보면 왼쪽 값과 오른쪽 값이 정해진 리만 문제이고, 그 해는 $x/t$만의 함수입니다. 경계의 자리에서는 $x/t = 0$이므로 지나가는 유량이 시각에 따라 변하지 않습니다. 옆 경계에서 나온 파가 닿기 전까지는 이 유량이 그대로이므로, 한 걸음 동안 드나든 양을 정확히 셀 수 있습니다. 고두노프 유량은 이 정확한 유량입니다.

최솟값과 최댓값의 식은 리만 문제를 풀지 않고도 그 값을 줍니다. 교통 흐름에서는 뜻이 분명합니다. 왼쪽 칸은 보낼 수 있는 만큼만 보내고 오른쪽 칸은 받을 수 있는 만큼만 받으므로, 실제로 지나가는 양은 둘 가운데 작은 쪽입니다.

(3)이 말하는 두 동작 가운데 오차가 생기는 곳은 둘째입니다. 리만 문제는 정확히 풀고, 칸 안의 모양을 평균 하나로 바꿀 때 모양을 잃습니다.

## 증명

:::idea
(1)에서는 한 변수를 $b$에서 $b'$으로 옮길 때의 변화를 $[b, b']$에서의 $F$의 최댓값과 최솟값으로 누른다. (3)에서는 칸을 반으로 나누어, 왼쪽 반은 왼쪽 경계의 리만 문제로, 오른쪽 반은 오른쪽 경계의 리만 문제로 계산한다.
:::

:::hint
$b < b'$이고 $\mu$, $\nu$가 $[b, b']$에서의 $F$의 최솟값과 최댓값이면 $F(b) + F(b') - 2\mu$와 $2\nu - F(b) - F(b')$은 모두 $\Lambda(b' - b)$ 이하이다.
:::

:::hint
$2r\Lambda \le 1$이면 $\Lambda\tau \le \frac{h}{2}$이다. 경계에서 나온 파는 한 걸음 동안 칸의 반을 넘지 못한다.
:::

:::proof
**(1).** $\mathsf{g}(a, a) = F(a)$이다. $b < b'$이라 하고 $a$를 정한다. $a \le b$이면 더 넓은 구간에서 최솟값을 잡으므로 $\mathsf{g}(a, b') \le \mathsf{g}(a, b)$이다. $a \ge b'$이면 더 좁은 구간에서 최댓값을 잡으므로 역시 그렇다. $b < a < b'$이면 두 결과를 이어 $\mathsf{g}(a, b') \le \mathsf{g}(a, a) \le \mathsf{g}(a, b)$이다. 그러므로 $\mathsf{g}$는 둘째 변수에 대하여 단조감소이다. 같은 논법으로 첫째 변수에 대하여 단조증가이다.

변화의 크기를 잰다. $b < b'$이 $[m, M]$의 수이고 $\mu$, $\nu$가 $[b, b']$에서의 $F$의 최솟값과 최댓값이라 하자. $a, c \in [m, M]$이 모두 열린구간 $(b, b')$ 밖에 있다고 하고
$$
\begin{aligned}
d_1 &= \mathsf{g}(b', c) - \mathsf{g}(b, c), \\
d_2 &= \mathsf{g}(a, b) - \mathsf{g}(a, b')
\end{aligned}
$$
로 둔다. 둘 다 $0$ 이상이다.

- $c \ge b'$이면 $\mathsf{g}(b, c)$는 $\mu$와 $\mathsf{g}(b', c)$ 가운데 작은 쪽이고 $\mathsf{g}(b', c) \le F(b')$이므로 $d_1 \le F(b') - \mu$이다.
- $c \le b$이면 $\mathsf{g}(b', c)$는 $\nu$와 $\mathsf{g}(b, c)$ 가운데 큰 쪽이고 $\mathsf{g}(b, c) \ge F(b)$이므로 $d_1 \le \nu - F(b)$이다.
- $a \le b$이면 같은 까닭으로 $d_2 \le F(b) - \mu$이고, $a \ge b'$이면 $d_2 \le \nu - F(b')$이다.

$\mu$와 $\nu$는 $[b, b']$의 점에서의 값이므로 이 네 수는 모두 $\Lambda(b' - b)$ 이하이다. $c$나 $a$가 $(b, b')$에 있으면 그 점에서 구간을 나누어 더한다. 따라서 두 립시츠 상수를 $\Lambda$로 둘 수 있고, $\mathsf{g}$는 수치 유량이다.

이제 $d_1 + d_2 \le \Lambda(b' - b)$임을 보인다. 나눈 조각마다 보이면 되므로 $a$, $c$가 모두 $(b, b')$ 밖에 있다고 해도 된다. $d_1 + d_2$는 다음 네 수 가운데 하나 이하이다.
$$
\begin{gathered}
F(b) + F(b') - 2\mu, \\
\nu - \mu, \quad \nu - \mu, \\
2\nu - F(b) - F(b')
\end{gathered}
$$
차례로 ($c \ge b'$, $a \le b$), ($c \ge b'$, $a \ge b'$), ($c \le b$, $a \le b$), ($c \le b$, $a \ge b'$)인 경우이다. $\mu = F(z)$인 $z \in [b, b']$을 잡으면 첫째 수는 $\Lambda(z - b) + \Lambda(b' - z)$ 이하이다. 넷째 수도 같고, $\nu - \mu \le \Lambda(b' - b)$이다.

$r\Lambda \le 1$이라 하자. $\mathcal{H}(a, b, c) = b - r(\mathsf{g}(b, c) - \mathsf{g}(a, b))$는 $\mathsf{g}$의 단조에 의해 $a$와 $c$에 대하여 단조증가이고,
$$
\begin{aligned}
&\mathcal{H}(a, b', c) - \mathcal{H}(a, b, c) \\
&\quad = (b' - b) - r(d_1 + d_2) \ge 0
\end{aligned}
$$
이다. 그러므로 방법은 $[m, M]$에서 단조이다.

**(2).** 일반 유량의 리만 문제의 (6)에 의해 $F(\Upsilon(0))$은 $a < b$이면 $[a, b]$에서의 $F$의 최솟값, $a > b$이면 $[b, a]$에서의 최댓값이다. $\xi = 0$의 최적점은 정의에 의해 그 최솟값이나 최댓값을 주는 점이다.

**(3).** (1)과 단조 방법의 안정성의 (2)에 의해 모든 $u_j^n$이 $[m, M]$에 든다. 따라서 $g$의 값은 $[m, M]$에 들고, [[bounds-for-entropy-solutions|엔트로피 해의 최대 원리와 변동]]의 (1)의 (iii)에 의해 $v$를 값이 모두 $[m, M]$에 드는 거의 같은 엔트로피 해로 바꾸어도 된다. $j$를 정하고 $a = u_{j-1}^n$, $b = u_j^n$이라 하자.

$w$를, $a \ne b$이면 일반 유량의 리만 문제의 (2)의 해를 $x_j$만큼 오른쪽으로 옮긴 함수라 하고, $a = b$이면 상수 $a$라 하자. $w$도 엔트로피 해이고 값이 $[m, M]$에 든다. $w(\cdot, 0)$과 $g$는 $[x_{j-1}, x_{j+1})$에서 같다. $\Lambda\tau \le \frac{h}{2}$이므로 $[x_j - \frac{h}{2}, x_j + \frac{h}{2}]$를 양쪽으로 $\Lambda\tau$만큼 늘인 구간은 $[x_{j-1}, x_{j+1}]$에 포함된다. [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (5)의 (i)에 의해 이 구간에서 $\int |v(x, \tau) - w(x, \tau)|\,dx = 0$이다.

일반 유량의 리만 문제의 (6)을 $t = \tau$, $X = \frac{h}{2}$로 쓰면 (2)에 의해
$$
\begin{aligned}
&\int_{x_j}^{x_j + h/2} v(x, \tau)\,dx = \frac{h}{2}u_j^n \\
&\quad - \tau\bigl(F(u_j^n) - \mathsf{g}(u_{j-1}^n, u_j^n)\bigr), \\
&\int_{x_j - h/2}^{x_j} v(x, \tau)\,dx = \frac{h}{2}u_{j-1}^n \\
&\quad - \tau\bigl(\mathsf{g}(u_{j-1}^n, u_j^n) - F(u_{j-1}^n)\bigr)
\end{aligned}
$$
이다. $a = b$이면 양쪽이 $\frac{h}{2}a$로 맞다. 둘째 식을 $j + 1$에서 쓴 것과 첫째 식을 더하면 $F(u_j^n)$이 지워지고
$$
\begin{aligned}
&\int_{x_j}^{x_{j+1}} v(x, \tau)\,dx = h u_j^n \\
&\quad - \tau\bigl(\mathsf{g}(u_j^n, u_{j+1}^n) \\
&\qquad\quad - \mathsf{g}(u_{j-1}^n, u_j^n)\bigr) = h u_j^{n+1}
\end{aligned}
$$
이다.

$F$가 $[m, M]$에서 연속미분가능하고 $m < M$이면 [[existence-of-entropy-solutions|엔트로피 해의 존재]]의 (1)이 초깃값이 $g$인 $v$를 준다. $m = M$이면 상수 $m$이 그런 $v$이다.

**(4).** $a \le b$라 하자. $a \le k_0 \le b$이면 양쪽이 $F(k_0)$이다. $k_0 \le a$이면 왼쪽은 $F(a)$이고 오른쪽은 $\max(F(a), F(k_0)) = F(a)$이다. $b \le k_0$이면 왼쪽은 $F(b)$이고 오른쪽은 $\max(F(k_0), F(b)) = F(b)$이다.

$a > b$라 하자. $[b, a]$에서 $F$는 단조감소하다가 단조증가하거나 그 가운데 하나만 하므로 최댓값은 $\max(F(a), F(b))$이다. $b \le k_0 \le a$이면 이것이 오른쪽과 같다. $k_0 \le b$이면 $F(b) \le F(a)$이므로 왼쪽은 $F(a)$이고, 오른쪽도 $\max(F(a), F(k_0)) = F(a)$이다. $a \le k_0$이면 $F(a) \le F(b)$이므로 왼쪽은 $F(b)$이고, 오른쪽도 $\max(F(k_0), F(b)) = F(b)$이다.

**(5).** $-F$의 고두노프 유량을 $\mathsf{g}^-$로 쓰면, $-F$의 최댓값은 $F$의 최솟값의 부호를 바꾼 것이므로 $\mathsf{g}(a, b) = -\mathsf{g}^-(b, a)$이다. $-F$에 (4)를 쓰면
$$
\begin{aligned}
\mathsf{g}^-(b, a) = \max\bigl(&-F(\max(b, k_0)), \\
&-F(\min(a, k_0))\bigr)
\end{aligned}
$$
이고, 부호를 바꾸면 결론이다.

**(6).** $a \le k \le b$이면 $\widetilde{\mathsf{g}}(a, b) \le \widetilde{\mathsf{g}}(k, b) \le \widetilde{\mathsf{g}}(k, k) = F(k)$이다. $k$에 대한 최솟값을 잡는다. $a > b$이면 $b \le k \le a$에서 $\widetilde{\mathsf{g}}(a, b) \ge \widetilde{\mathsf{g}}(k, b) \ge \widetilde{\mathsf{g}}(k, k) = F(k)$이고 최댓값을 잡는다.
:::

## 예시와 반례

:::example[파란불이 켜진 뒤의 한 걸음]
교통 흐름에서 $F(s) = s(1 - s)$이고 밀도는 $[0, 1]$의 수입니다. $k_0 = \frac{1}{2}$이고 $[0, 1]$에서의 립시츠 상수는 $1$입니다. $r = \frac{1}{2}$로 둡시다. $j \le -1$이면 $u_j^0 = 1$(멈춰 선 차), $j \ge 0$이면 $u_j^0 = 0$(빈 길)입니다.

$x_0 = 0$의 경계에서 왼쪽 칸이 보내는 양은 $F(\min(1, \tfrac{1}{2})) = \frac{1}{4}$이고 오른쪽 칸이 받는 양은 $F(\max(0, \tfrac{1}{2})) = \frac{1}{4}$입니다. 그래서 유량은 $\frac{1}{4}$, 곧 이 길의 가장 큰 유량입니다. 나머지 경계에서는 두 값이 같으므로 유량이 $F(1) = 0$이거나 $F(0) = 0$입니다. 한 걸음 뒤에는
$$
\begin{aligned}
u_{-1}^1 &= 1 - \tfrac{1}{2}\cdot\tfrac{1}{4} = \tfrac{7}{8}, \\
u_0^1 &= 0 + \tfrac{1}{2}\cdot\tfrac{1}{4} = \tfrac{1}{8}
\end{aligned}
$$
이고 나머지 칸은 그대로입니다. $h = 1$, $\tau = \frac{1}{2}$로 두고 (3)과 견주어 봅시다. 희박파는 $|x| \le t$에서 $\frac{1}{2}(1 - \frac{x}{t})$이므로 시각 $\frac{1}{2}$에 칸 $I_0$에서의 적분은 $\int_0^{1/2} \frac{1}{2}(1 - 2x)\,dx = \frac{1}{8}$입니다. 평균이 맞습니다.
:::

:::example[버거스 방정식과 두 쪽으로 퍼지는 파]
$F(s) = \frac{1}{2}s^2$이면 $k_0 = 0$이고 (4)에 의해
$$
\begin{aligned}
\mathsf{g}(a, b) = \max\bigl(&\tfrac{1}{2}\max(a, 0)^2, \\
&\tfrac{1}{2}\min(b, 0)^2\bigr)
\end{aligned}
$$
입니다. $a = -1$, $b = 1$이면 유량은 $0$입니다. $j \le -1$에서 $-1$, $j \ge 0$에서 $1$인 자료를 $r = \frac{1}{2}$로 풀면 $u_{-1}^1 = -1 - \frac{1}{2}(0 - \frac{1}{2}) = -\frac{3}{4}$, $u_0^1 = 1 - \frac{1}{2}(\frac{1}{2} - 0) = \frac{3}{4}$입니다. 도약이 첫 걸음부터 줄어듭니다. [[discrete-entropy-inequality|이산 엔트로피 부등식]]의 반례에서 본, 충격파의 빠르기만 보고 정한 유량은 같은 자료에서 $\frac{1}{2}$이었고 도약이 그대로 멈춰 있었습니다.
:::

:::counterexample[격자비가 큰 고두노프 방법]
버거스 방정식에서 $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$이라 하고 $r = 3$으로 둡시다. $[0, 1]$에서 $\Lambda = 1$이므로 $r\Lambda = 3$입니다. $\mathsf{g}(1, 0) = \frac{1}{2}$이고 $\mathsf{g}(0, 0) = 0$이므로 $u_0^1 = 0 - 3(0 - \frac{1}{2}) = \frac{3}{2}$입니다. 처음 값은 모두 $[0, 1]$에 있었는데 한 걸음 만에 밖으로 나갔습니다. 경계의 리만 문제를 정확히 풀어도, 한 걸음이 너무 길면 이 방법은 단조가 아닙니다.
:::

## 확인 질문

:::check[$F$가 $[m, M]$에서 단조증가이면 $[m, M]$의 $a$, $b$에서 고두노프 유량은 무엇인가?]
$F(a)$, 곧 왼쪽 유량입니다. $a \le b$이면 $[a, b]$에서의 최솟값이 $F(a)$이고, $a > b$이면 $[b, a]$에서의 최댓값이 $F(a)$입니다. $F$가 [[derivative-and-monotonicity|단조감소]]이면 같은 계산으로 $F(b)$입니다. 곧 상류 유량을 쓸 수 있는 곳에서는 고두노프 유량이 상류 유량과 같습니다.
:::

:::check[(1)은 $r\Lambda \le 1$이면 되는데 (3)의 증명은 왜 $2r\Lambda \le 1$을 쓰는가?]
(3)의 증명은 칸의 반마다 리만 문제 하나의 해만 있다는 것을 씁니다. 그러려면 왼쪽 경계에서 나온 파와 오른쪽 경계에서 나온 파가 칸의 가운데를 넘지 않아야 하고, 그 조건이 $\Lambda\tau \le \frac{h}{2}$입니다. (1)은 해를 들여다보지 않고 유량의 식만으로 확인하므로 이 조건이 필요 없습니다.
:::
