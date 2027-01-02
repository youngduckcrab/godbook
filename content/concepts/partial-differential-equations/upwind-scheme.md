---
title: 상류 방법의 안정성과 오차
title_en: Stability and Error of the Upwind Scheme
aliases: [상류 방법, 상류 차분, 풍상차분법, 수치 확산, upwind scheme, upstream scheme, numerical diffusion]
kind: theorem
field: partial-differential-equations
msc: ["65M08", "65M12", "65M15", "35L02"]
level: grad
summary: 수송방정식에서 바람이 불어오는 쪽 이웃의 값을 섞어 새 값을 만드는 방법이 값의 범위와 변동을 키우지 않음을 보이고, 초깃값이 매끄러우면 칸의 너비에 비례하는 오차, 끊겨 있어도 변동이 유한하면 그 제곱근에 비례하는 오차를 증명한다. 가운데 차분과 반대쪽 차분이 왜 안 되는지도 계산한다.
requires: [finite-volume-method, transport-equation, higher-derivative, taylor-theorem, total-variation-on-the-line, sum-of-nonnegative-terms-over-a-set]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "20.1절 (인쇄 p.128), 식 (20.3), (20.4) (p.128–129), Proposition 20.1 (p.129), 식 (20.6), Lemma 20.1 과 증명 (p.130–131), Proposition 20.2 (p.134–135), Theorem 30.1 과 그 뒤의 글 (p.191–192)"
    checked: original
    note: "출처는 속도가 1 인 방정식을 고르지 않은 격자에서 다루고, 한 단계의 오차가 h 의 상수배라는 것에서 최댓값의 오차 ChT 를 얻는다. 이 항목은 고른 격자에서 상수를 계산해 (2)를 적었다. 새 값이 이웃한 두 값의 볼록결합이라는 것에서 최댓값과 최솟값을 지키는 것을 얻는 Lemma 20.1 이 (1)의 (ii)이다. 초깃값이 유계이기만 할 때 수치해가 약한 뜻으로 모인다는 Proposition 20.2 도 있으며, 이 항목은 변동이 유한한 초깃값에서 오차의 크기를 적는다. 중심차분이 불안정하다는 것은 출처의 목록 4 가 지수함수를 넣어 보이며, (5)의 자료는 그 계산에서 ph 가 직각인 경우에 해당한다. 출처의 곱하는 수의 절댓값의 제곱은 1 + (k²/h²)sin²(ph) 이다. 출처는 h 와 k 를 어떻게 줄여도 중심차분의 수치해가 해로 가지 않는 C¹ 초깃값이 있다고 증명 없이 덧붙인다. 끊긴 초깃값의 오차 (3)의 증명은 이 사이트에서 썼다. 출처의 30.1절은 비선형 방정식의 단조 유량 방법에서 h 의 1/4제곱의 오차를 증명하고, 평면의 네모 격자에서 계수가 자리와 시각에 따라 변하지 않는 경우에는 1/2제곱을 얻는다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 $0$이 아닌 실수이고 [[transport-equation|수송방정식]] $\partial_2 u + c\,\partial_1 u = 0$을 생각한다. 초깃값이 $f$인 해로 $f(x - ct)$를 쓴다. $h$, $\tau$, $r = \tau/h$, $x_j = jh$, $t_n = n\tau$, 칸 $I_j$, $\mathbb{Z}$ 위의 합, $\int_{\mathbb{R}}$은 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이고, $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다. $\rho = cr$로 둔다. 아래에서 $j$는 모든 정수, $n$은 $0$ 이상인 모든 정수이다.

**상류 방법.** $c > 0$일 때
$$
u_j^{n+1} = (1 - \rho)u_j^n + \rho\,u_{j-1}^n
$$
을 만족하는 실수 $(u_j^n)$을 **상류 방법**(upwind scheme)의 격자해라 한다. 이것은 유량함수 $cs$의 왼쪽 유량의 격자해와 같은 것이다. (1)–(4)에서는 $c > 0$이고 $\rho \le 1$이라 한다.

1. (안정성)
   - (i) $0$ 이상인 실수 $w_0^n, \dots, w_n^n$이 $\rho$와 $n$만으로 정해져
     $$
     \begin{aligned}
     &u_j^n = \sum_{i=0}^{n} w_i^n\,u_{j-i}^0, \\
     &\sum_{i=0}^{n} w_i^n = 1, \\
     &\sum_{i=0}^{n} (i - n\rho)^2\,w_i^n \\
     &\quad = n\rho(1 - \rho)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $j$에서 $m \le u_j^0 \le M$이면 모든 $j$, $n$에서 $m \le u_j^n \le M$이다.
   - (iii) $\sum_{j \in \mathbb{Z}} |u_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_j^n|$이고 $\sum_{j \in \mathbb{Z}} |u_{j+1}^{n+1} - u_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|$이다.
2. (**매끄러운 초깃값**) $f : \mathbb{R} \to \mathbb{R}$가 [[higher-derivative|두 번 미분가능]]하고 모든 점에서 $|f''| \le B$이며 $u_j^0 = f(x_j)$이면
   $$
   \begin{aligned}
   &|u_j^n - f(x_j - ct_n)| \\
   &\quad \le \frac{B}{2}\,ct_n(h - c\tau)
   \end{aligned}
   $$
   이다. $f(x) = x^2$이고 $B = 2$이면 모든 $j$, $n$에서 등호가 성립한다.
3. (**변동이 유한한 초깃값**) $\operatorname{TV}(f) < \infty$이고, $u_j^0$이 모든 $j$에서 $f(x_j)$이거나 모든 $j$에서 $I_j$에서의 $f$의 평균이라 하자. $x \in I_j$일 때 $u_h(x, t_n) = u_j^n$으로 두면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - f(x - ct_n)|\,dx \\
   &\ \le \operatorname{TV}(f) \\
   &\quad \times \Bigl(\sqrt{ct_n(h - c\tau)} + h\Bigr)
   \end{aligned}
   $$
   이다.
4. (격자가 해를 따라갈 때) $\rho = 1$이면 $u_j^n = u_{j-n}^0$이다. 특히 $u_j^0 = f(x_j)$이면 $u_j^n = f(x_j - ct_n)$이다.
5. (**가운데 차분의 불안정**) $c$의 부호와 $r$은 무엇이어도 된다. $(u_j^n)$이
   $$
   \begin{aligned}
   &u_j^{n+1} = u_j^n \\
   &\quad - \frac{\rho}{2}\bigl(u_{j+1}^n - u_{j-1}^n\bigr)
   \end{aligned}
   $$
   을 만족하고, 모든 $j$에서 $u_{j+2}^0 = -u_j^0$이며 $u_0^0 = 1$, $u_1^0 = 0$이라 하자. 그러면
   $$
   \sum_{j=0}^{3} (u_j^n)^2 = 2(1 + \rho^2)^n
   $$
   이고, $|u_j^n| \ge \frac{1}{\sqrt{2}}(1 + \rho^2)^{n/2}$인 $j$가 있다. $r$과 $t > 0$을 정해 두고 $n\tau = t$가 되게 $h$를 줄이면 이 크기는 한없이 커지지만, 처음 값은 모두 $[-1, 1]$에 든다.
6. (바람의 방향)
   - (i) $c < 0$이고 $|\rho| \le 1$이며 $(u_j^n)$이 $u_j^{n+1} = (1 - |\rho|)u_j^n + |\rho|\,u_{j+1}^n$을 만족한다고 하자. (1)–(4)는 $\rho$를 $|\rho|$로, $u_{j-i}^0$과 $u_{j-n}^0$을 $u_{j+i}^0$과 $u_{j+n}^0$으로, $ct_n(h - c\tau)$를 $|c|t_n(h - |c|\tau)$로 바꾸면 성립한다. 이 점화식도 상류 방법이라 한다.
   - (ii) $\rho$가 $0$이 아닌 실수이고 $(u_j^n)$이 $u_j^{n+1} = (1 - \rho)u_j^n + \rho\,u_{j-1}^n$을 만족하며 짝수 $j$에서 $u_j^0 = 1$, 홀수 $j$에서 $u_j^0 = -1$이면 $u_j^n = (1 - 2\rho)^n u_j^0$이다. $c < 0$이거나 $\rho > 1$이면 $|1 - 2\rho| > 1$이므로 값의 크기가 걸음마다 $1$보다 큰 같은 수배로 커진다.
:::

:::english
$c$ is a nonzero real number and we consider the transport equation $\partial_2 u + c\,\partial_1 u = 0$. As the solution with initial value $f$ we take $f(x - ct)$. The notions $h$, $\tau$, $r = \tau/h$, $x_j = jh$, $t_n = n\tau$, the cell $I_j$, sums over $\mathbb{Z}$ and $\int_{\mathbb{R}}$ are those of the item on the finite volume method, and $\operatorname{TV}$ is that of the item on the total variation. Put $\rho = cr$. Below, $j$ ranges over all integers and $n$ over all integers $\ge 0$.

**Upwind scheme.** Let $c > 0$. Real numbers $(u_j^n)$ satisfying
$$
u_j^{n+1} = (1 - \rho)u_j^n + \rho\,u_{j-1}^n
$$
are called a grid solution of the **upwind scheme**. This is the same thing as a grid solution for the left flux of the flux function $cs$. In (1)–(4) we assume $c > 0$ and $\rho \le 1$.

1. (Stability)
   - (i) There are nonnegative real numbers $w_0^n, \dots, w_n^n$, determined by $\rho$ and $n$ alone, such that
     $$
     \begin{aligned}
     &u_j^n = \sum_{i=0}^{n} w_i^n\,u_{j-i}^0, \\
     &\sum_{i=0}^{n} w_i^n = 1, \\
     &\sum_{i=0}^{n} (i - n\rho)^2\,w_i^n \\
     &\quad = n\rho(1 - \rho).
     \end{aligned}
     $$
   - (ii) If $m \le u_j^0 \le M$ for every $j$, then $m \le u_j^n \le M$ for all $j$, $n$.
   - (iii) $\sum_{j \in \mathbb{Z}} |u_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_j^n|$ and $\sum_{j \in \mathbb{Z}} |u_{j+1}^{n+1} - u_j^{n+1}| \le \sum_{j \in \mathbb{Z}} |u_{j+1}^n - u_j^n|$.
2. (**Smooth initial values**) If $f : \mathbb{R} \to \mathbb{R}$ is twice differentiable, $|f''| \le B$ everywhere and $u_j^0 = f(x_j)$, then
   $$
   \begin{aligned}
   &|u_j^n - f(x_j - ct_n)| \\
   &\quad \le \frac{B}{2}\,ct_n(h - c\tau).
   \end{aligned}
   $$
   If $f(x) = x^2$ and $B = 2$, equality holds for all $j$, $n$.
3. (**Initial values of finite variation**) Let $\operatorname{TV}(f) < \infty$, and let $u_j^0$ be $f(x_j)$ for every $j$, or the average of $f$ over $I_j$ for every $j$. With $u_h(x, t_n) = u_j^n$ for $x \in I_j$,
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - f(x - ct_n)|\,dx \\
   &\ \le \operatorname{TV}(f) \\
   &\quad \times \Bigl(\sqrt{ct_n(h - c\tau)} + h\Bigr).
   \end{aligned}
   $$
4. (When the grid follows the solution) If $\rho = 1$, then $u_j^n = u_{j-n}^0$. In particular, if $u_j^0 = f(x_j)$, then $u_j^n = f(x_j - ct_n)$.
5. (**Instability of the central difference**) The sign of $c$ and the value of $r$ are arbitrary. Suppose $(u_j^n)$ satisfies
   $$
   \begin{aligned}
   &u_j^{n+1} = u_j^n \\
   &\quad - \frac{\rho}{2}\bigl(u_{j+1}^n - u_{j-1}^n\bigr),
   \end{aligned}
   $$
   and $u_{j+2}^0 = -u_j^0$ for every $j$, $u_0^0 = 1$, $u_1^0 = 0$. Then
   $$
   \sum_{j=0}^{3} (u_j^n)^2 = 2(1 + \rho^2)^n,
   $$
   and there is a $j$ with $|u_j^n| \ge \frac{1}{\sqrt{2}}(1 + \rho^2)^{n/2}$. If $r$ and $t > 0$ are fixed and $h$ is decreased so that $n\tau = t$, this size grows without bound, while the initial values all lie in $[-1, 1]$.
6. (Direction of the wind)
   - (i) Let $c < 0$ and $|\rho| \le 1$, and let $(u_j^n)$ satisfy $u_j^{n+1} = (1 - |\rho|)u_j^n + |\rho|\,u_{j+1}^n$. Then (1)–(4) hold with $\rho$ replaced by $|\rho|$, with $u_{j-i}^0$ and $u_{j-n}^0$ replaced by $u_{j+i}^0$ and $u_{j+n}^0$, and with $ct_n(h - c\tau)$ replaced by $|c|t_n(h - |c|\tau)$. This recursion is also called the upwind scheme.
   - (ii) Let $\rho$ be a nonzero real number, let $(u_j^n)$ satisfy $u_j^{n+1} = (1 - \rho)u_j^n + \rho\,u_{j-1}^n$, and let $u_j^0 = 1$ for even $j$ and $u_j^0 = -1$ for odd $j$. Then $u_j^n = (1 - 2\rho)^n u_j^0$. If $c < 0$ or $\rho > 1$, then $|1 - 2\rho| > 1$, so the size of the values is multiplied at every step by the same number greater than $1$.
:::

## 직관

$c > 0$이면 해는 오른쪽으로 갑니다. 강가에 서서 잠시 뒤에 떠내려올 것을 알려면 강의 위쪽을 보아야 합니다. 점 $x_j$의 다음 값은 지금의 $x_j - c\tau$에서의 값이고, 이 점은 $x_{j-1}$과 $x_j$ 사이에 있습니다. 상류 방법은 그 값을 두 격자점의 값을 직선으로 이어 읽습니다. $\rho \le 1$은 이 점이 정말로 두 격자점 사이에 있다는 조건입니다.

직선으로 이어 읽을 때마다 봉우리는 조금 깎이고 골은 조금 메워집니다. 걸음을 거듭하면 처음 값 하나가 여러 칸에 나뉘어 퍼집니다. (1)의 (i)이 그 모양을 정확히 말합니다. $w_i^n$은 한 걸음에 확률 $\rho$로 한 칸을 가는 사람이 $n$걸음 뒤에 $i$칸을 갔을 확률과 같습니다. 평균으로는 $n\rho$칸, 곧 거리 $ct_n$을 가므로 중심은 해를 따라가지만, 표준편차 $h\sqrt{n\rho(1 - \rho)} = \sqrt{ct_n(h - c\tau)}$만큼 흩어집니다.

이 흩어진 거리가 (3)의 오차입니다. 매끄러운 함수에서는 왼쪽으로 흩어진 것과 오른쪽으로 흩어진 것의 일차 효과가 서로 지워지고 제곱만 남아 (2)처럼 더 작은 오차가 됩니다. 계단에서는 지워질 것이 없습니다.

## 증명

:::idea
한 걸음의 새 값은 옛 값 둘의 가중평균이다. 오차도 같은 가중평균을 따르므로 걸음마다 새로 생긴 오차만 더해진다. 끊긴 초깃값에서는 $n$걸음을 한꺼번에 가중평균으로 적고, 평행이동의 어림을 가중치로 평균한다.
:::

:::hint
(1)의 (i)은 가중치의 점화식을 세운 뒤 평균과 제곱의 평균을 귀납으로 구한다.
:::

:::hint
(3)에서 $\sum_{i=0}^{n} |i - n\rho|\,w_i^n$은 제곱의 평균으로 누를 수 있다.
:::

:::proof
유량함수 $cs$의 왼쪽 유량의 점화식은 $u_j^{n+1} = u_j^n - r(cu_j^n - cu_{j-1}^n)$이고 위의 식과 같다.

**(1).** (i) $w_0^0 = 1$로 두고, $i < 0$이거나 $i > n$이면 $w_i^n = 0$으로 읽으며
$$
w_i^{n+1} = (1 - \rho)w_i^n + \rho\,w_{i-1}^n
$$
으로 정한다. $0 < \rho \le 1$이므로 모두 $0$ 이상이다. $n$에서 첫째 식이 성립하면
$$
\begin{aligned}
u_j^{n+1} &= (1 - \rho)\sum_i w_i^n u_{j-i}^0 \\
&\quad + \rho\sum_i w_i^n u_{j-1-i}^0 \\
&= \sum_i w_i^{n+1}u_{j-i}^0
\end{aligned}
$$
이므로 $n + 1$에서도 성립한다. $\mathbb{Z}$ 위의 함수 $\theta$에 대하여 점화식에서
$$
\begin{aligned}
&\sum_i \theta(i)w_i^{n+1} \\
&= \sum_i \bigl((1 - \rho)\theta(i) \\
&\qquad + \rho\,\theta(i + 1)\bigr)w_i^n
\end{aligned}
$$
이다. $\theta = 1$로 두면 합은 늘 $1$이다. $\theta(i) = i - (n + 1)\rho$로 두면 괄호 안은 $i - n\rho$이므로 $\sum_i (i - n\rho)w_i^n$은 $n$에 대한 귀납으로 늘 $0$이다. $\theta(i) = (i - (n + 1)\rho)^2$으로 두고 $z = i - n\rho$라 하면 괄호 안은
$$
\begin{aligned}
&(1 - \rho)(z - \rho)^2 \\
&\quad + \rho(z + 1 - \rho)^2 \\
&= z^2 + \rho(1 - \rho)
\end{aligned}
$$
이므로 셋째 합은 걸음마다 $\rho(1 - \rho)$씩 늘어난다. $n = 0$에서는 $0$이다.

(ii)는 (i)의 가중평균이다. (iii) $|u_j^{n+1}| \le (1 - \rho)|u_j^n| + \rho|u_{j-1}^n|$을 $j$에 대하여 더하고 [[sum-of-nonnegative-terms-over-a-set|집합 위의 합]]의 (4)와 (7)을 쓴다. $u_{j+1}^n - u_j^n$도 같은 점화식을 만족하므로 둘째 부등식은 첫째에서 나온다.

**(2).** $y$가 실수이고 $z = y - c\tau = y - \rho h$라 하자. [[taylor-theorem|테일러 정리]]의 (4)에 의해
$$
\begin{aligned}
&|f(y) - f(z) - \rho h f'(z)| \\
&\quad \le \tfrac{B}{2}\rho^2h^2, \\
&|f(y - h) - f(z) \\
&\qquad + (1 - \rho)h f'(z)| \\
&\quad \le \tfrac{B}{2}(1 - \rho)^2h^2
\end{aligned}
$$
이다. 첫째에 $1 - \rho$, 둘째에 $\rho$를 곱해 더하면 $f'(z)$의 계수는 $(1 - \rho)\rho h - \rho(1 - \rho)h = 0$이므로
$$
\begin{aligned}
&|(1 - \rho)f(y) + \rho f(y - h) \\
&\qquad - f(y - c\tau)| \\
&\quad \le \tfrac{B}{2}\rho(1 - \rho)h^2 \\
&\quad = \tfrac{B}{2}c\tau(h - c\tau)
\end{aligned}
$$
이다. 오른쪽을 $\varepsilon$이라 하자. $e_j^n = u_j^n - f(x_j - ct_n)$이라 하고 위의 부등식을 $y = x_j - ct_n$에서 쓰면
$$
\begin{aligned}
|e_j^{n+1}| &\le (1 - \rho)|e_j^n| \\
&\quad + \rho|e_{j-1}^n| + \varepsilon
\end{aligned}
$$
이다. $e_j^0 = 0$이므로 귀납으로 $|e_j^n| \le n\varepsilon$이고, 이것이 결론이다.

$f(x) = x^2$이라 하자. (1)의 (i)과 그 증명의 $\sum_i (i - n\rho)w_i^n = 0$에 의해, $x_j - ih = (x_j - n\rho h) - (i - n\rho)h$의 제곱을 평균하면
$$
\begin{aligned}
u_j^n &= (x_j - n\rho h)^2 \\
&\quad + h^2n\rho(1 - \rho)
\end{aligned}
$$
이다. $n\rho h = ct_n$이고 $h^2n\rho(1 - \rho) = ct_n(h - c\tau)$이므로 등호가 성립한다.

**(3).** $g(x) = u_h(x, 0)$이라 하자. $x \in I_j$이면 $x - ih \in I_{j-i}$이므로 (1)의 (i)에 의해 모든 실수 $x$에서
$$
u_h(x, t_n) = \sum_{i=0}^{n} w_i^n\,g(x - ih)
$$
이다. 또 $\operatorname{TV}(g) \le \operatorname{TV}(f)$이고 $\int_{\mathbb{R}} |g - f| \le h\operatorname{TV}(f)$이다. 평균으로 시작할 때는 [[finite-volume-method|유한부피법과 CFL 조건]]의 (2)의 (iii), $f(x_j)$로 시작할 때는 [[total-variation-on-the-line|함수의 전변동]]의 (6)이다. 같은 항목의 (3)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}} |u_h(x, t_n) - g(x - ct_n)|\,dx \\
&\le \sum_{i=0}^{n} w_i^n \\
&\quad \times \int_{\mathbb{R}} |g(x - ih) \\
&\qquad\qquad - g(x - ct_n)|\,dx \\
&\le \operatorname{TV}(f)\,h\sum_{i=0}^{n} w_i^n|i - n\rho|
\end{aligned}
$$
이다. 마지막 합을 $s$라 하면 $0 \le \sum_i w_i^n(|i - n\rho| - s)^2 = n\rho(1 - \rho) - s^2$이므로
$$
\begin{aligned}
hs &\le \sqrt{h^2n\rho(1 - \rho)} \\
&= \sqrt{ct_n(h - c\tau)}
\end{aligned}
$$
이다. $\int_{\mathbb{R}} |g(x - ct_n) - f(x - ct_n)|\,dx \le h\operatorname{TV}(f)$를 더한다.

**(4).** 점화식이 $u_j^{n+1} = u_{j-1}^n$이 된다. $\rho = 1$이면 $nh = ct_n$이다.

**(5).** 점화식은 관계 $u_{j+2}^n = -u_j^n$을 지킨다. $a = u_0^n$, $b = u_1^n$이라 하면 $u_{-1}^n = -b$, $u_2^n = -a$이므로
$$
\begin{aligned}
u_0^{n+1} &= a - \tfrac{\rho}{2}(b + b) = a - \rho b, \\
u_1^{n+1} &= b - \tfrac{\rho}{2}(-a - a) = b + \rho a
\end{aligned}
$$
이고, 두 수의 제곱의 합은 $(1 + \rho^2)(a^2 + b^2)$이다. $n = 0$에서 $a^2 + b^2 = 1$이므로 $(u_0^n)^2 + (u_1^n)^2 = (1 + \rho^2)^n$이고, $0 \le j \le 3$의 합은 그 두 배이다. 두 제곱 가운데 큰 것은 합의 절반 이상이다. $r$이 정해져 있고 $n = \frac{t}{rh}$이면 $h \to 0$일 때 $n \to \infty$이고 $1 + \rho^2 > 1$이다.

**(6).** (i) (1)의 (i)의 가중치를 $|\rho|$로 만들면 같은 계산으로 $u_j^n = \sum_{i=0}^{n} w_i^n u_{j+i}^0$이다. (ii)와 (iii)은 그대로이다. 해의 값은 $f(x_j - c\tau) = f(x_j + |\rho|h)$이므로 (2)의 계산에서 $y - h$를 $y + h$로, $z$를 $y + |\rho|h$로 바꾸면 된다. (3)에서는 $u_h(x, t_n) = \sum_i w_i^n g(x + ih)$이고 해는 $f(x + n|\rho|h)$이므로 평행이동의 거리는 $i - n|\rho|$의 절댓값에 $h$를 곱한 것이다. $x^2$의 등식과 (4)도 같은 식에서 나온다.

(ii) $u_{j-1}^n = -u_j^n$이면 $u_j^{n+1} = (1 - \rho)u_j^n - \rho u_j^n = (1 - 2\rho)u_j^n$이고 이웃끼리 부호가 반대라는 것이 유지된다. $c < 0$이면 $\rho < 0$이므로 $1 - 2\rho > 1$이고, $\rho > 1$이면 $1 - 2\rho < -1$이다.
:::

## 예시와 반례

:::example[계단이 퍼지는 모양]
$c = 1$, $r = \frac{1}{2}$이고 $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$이라 합시다. $\rho = \frac{1}{2}$이므로 새 값은 두 값의 평균입니다. 네 걸음 뒤의 값은 $j = 0, 1, 2, 3$에서 차례로
$$
\frac{15}{16},\ \frac{11}{16},\ \frac{5}{16},\ \frac{1}{16}
$$
이고 왼쪽은 $1$, 오른쪽은 $0$입니다. 해는 계단을 $4c\tau = 2h$만큼 옮긴 것이므로 $j \le 1$에서 $1$, $j \ge 2$에서 $0$입니다. 차의 적분은 $h\bigl(\frac{1}{16} + \frac{5}{16} + \frac{5}{16} + \frac{1}{16}\bigr) = \frac{3}{4}h$입니다. (3)의 제곱근은 $h\sqrt{4 \cdot \frac{1}{4}} = h$입니다.
:::

:::example[오차의 표]
$c = 1$, $r = \frac{1}{2}$로 두고 시각 $1$에서 오차를 계산했습니다. 첫째 자료는 $f(x) = e^{-20x^2}$이고 격자점에서의 오차의 최댓값을 적었습니다. $|f''|$의 최댓값이 $40$이므로 (2)의 오른쪽은 $10h$입니다. 둘째 자료는 $x < 0$에서 $1$, $x \ge 0$에서 $0$인 계단이고 차의 적분을 적었습니다. (3)의 제곱근은 $\sqrt{h/2}$입니다.

| $h$ | 매끄러운 자료 | $10h$ | 계단 | $\sqrt{h/2}$ |
|---|---|---|---|---|
| $1/50$ | $0.1550$ | $0.2$ | $0.0796$ | $0.1000$ |
| $1/100$ | $0.0872$ | $0.1$ | $0.0564$ | $0.0707$ |
| $1/200$ | $0.0465$ | $0.05$ | $0.0399$ | $0.0500$ |
| $1/400$ | $0.0241$ | $0.025$ | $0.0282$ | $0.0354$ |
| $1/800$ | $0.0123$ | $0.0125$ | $0.0199$ | $0.0250$ |

$h$를 반으로 줄이면 첫째 오차의 비는 약 $0.56$에서 시작해 $\frac{1}{2}$에 가까워지고, 둘째 오차는 약 $0.71$배, 곧 $\frac{1}{\sqrt{2}}$배가 됩니다. 이 계단 자료에서는 (3)의 차수 $\frac{1}{2}$이 표에서도 그대로 보입니다.
:::

:::counterexample[CFL 조건을 지키는 불안정한 방법]
$c = 1$, $r = \frac{1}{10}$으로 두고 (5)의 가운데 차분을 씁시다. $|c|r$은 $1$보다 훨씬 작습니다. 걸음마다 크기가 $\sqrt{1.01}$배가 될 뿐이므로 몇 걸음에서는 눈에 띄지 않습니다. 그러나 $h = 0.01$이면 시각 $1$까지 $1000$걸음이 필요하고 $(1.01)^{500} \approx 144.8$입니다. $h$를 반으로 줄이면 걸음이 $2000$이 되어 이 수의 제곱이 됩니다. 격자를 잘게 할수록 나빠집니다.
:::

:::counterexample[반대쪽을 보는 차분]
$c = -1$인데 왼쪽 이웃을 쓰면 $r = \frac{1}{2}$일 때 $\rho = -\frac{1}{2}$이고 새 값은 $\frac{3}{2}u_j^n - \frac{1}{2}u_{j-1}^n$입니다. 해는 오른쪽에서 오는데 왼쪽만 보므로 사이의 값을 읽는 것이 아니라 바깥으로 늘여 읽습니다. 부호가 번갈아 바뀌는 자료는 걸음마다 $2$배가 됩니다. 속도의 부호가 자리나 값에 따라 바뀌는 방정식에서 한쪽 차분만 쓰면 안 되는 까닭입니다.
:::

## 확인 질문

:::check[시각 간격 $\tau$를 줄이면 (2)의 오차 한계가 작아지는가? $h$와 $t_n$은 그대로 둔다고 하자.]
아닙니다. $ct_n(h - c\tau)$는 $\tau$가 작을수록 큽니다. $\tau$를 줄이면 걸음이 많아지고 직선으로 이어 읽는 횟수가 늘기 때문입니다. $f(x) = x^2$에서는 오차가 이 수와 같으므로 실제로도 커집니다. $c\tau$를 $h$에 가깝게, 그러나 넘지 않게 잡는 것이 낫습니다.
:::

:::check[$f$가 상수이면 (2)와 (3)은 무엇을 말하는가?]
$B = 0$, $\operatorname{TV}(f) = 0$으로 둘 수 있으므로 오차가 $0$이라고 말합니다. 실제로 가중평균은 상수를 바꾸지 않습니다. 가운데 차분도 상수는 바꾸지 않으므로, 상수로 시험해서는 불안정을 찾을 수 없습니다.
:::
