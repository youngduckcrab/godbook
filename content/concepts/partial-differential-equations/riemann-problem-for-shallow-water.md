---
title: 얕은 물의 리만 문제
title_en: The Riemann Problem for the Shallow Water Equations
aliases: [얕은 물 방정식의 리만 문제, 1-파와 2-파로 된 해, 가운데 상태, 두 희박파 공식, shallow water Riemann problem, intermediate state, two-rarefaction solution]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "76B15"]
level: grad
summary: 두 상태가 한 점에서 맞닿은 얕은 물의 해를 왼쪽의 1-파와 오른쪽의 2-파를 이어 만든다. 가운데의 깊이는 순증가하는 함수 하나의 근이고, 두 쪽이 너무 빨리 멀어지지 않을 때만 있으며 그때 하나뿐이다. 어느 쪽이 충격파인지를 자료만으로 가리고, 멀어지는 속도가 한계를 넘으면 가운데가 마르는 해를 만든다.
requires: [shallow-water-equations, shallow-water-wave-curves, mean-value-theorem, derivative-and-monotonicity, intermediate-value-theorem, rankine-hugoniot-condition]
proof: full
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Shallow_water 노트북, The Riemann problem 절 (칸 8), All-shock Riemann solutions 절 (칸 14–15), Connecting states 절 (칸 31), The Riemann solution 절 (칸 38), Dry middle state 절 (칸 43–46), Introduction 노트북의 칸 12–17"
    checked: original
    note: "출처는 왼쪽에서 1-파로 이어지는 상태와 오른쪽으로 2-파로 이어지는 상태의 운동량을 깊이의 함수로 적고 두 함수가 만나는 곳을 수치로 구한다고 설명하며, 두 희박파 사이가 마르는 조건을 부등식으로 적는다. 이 항목은 속도의 변화로 적은 함수를 쓰고, 근의 존재와 유일성, 파가 겹치지 않는 것, 이어 만든 것이 허용되는 약한 해라는 것을 이 사이트에서 증명했다. 예시 '양쪽으로 갈라지는 물'의 자료는 출처의 칸 31 의 것이고, 예시 '마주 달려오는 물'은 출처의 칸 15 와 깊이만 다르다. Introduction 은 깊이가 같은 두 쪽이 다가오면 충격파 둘, 멀어지면 희박파 둘이 된다는 것을 그림으로 보인다. 예시 '가운데가 마르는 물'은 출처의 칸 46 과 같은 꼴을 다른 수치로 푼 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Systems of Conservation Laws 절, p-연립 예의 iv, v (shock_waves.tex:2073–2146)"
    checked: original
    note: "출처는 p-연립에서 두 파의 곡선으로 평면을 네 영역으로 나누어 같은 구성을 설명하고, 두 희박파의 영역에서 속도의 차가 크면 이을 수 없다는 것을 보인다. 그 밖의 영역에서 언제나 이어진다는 것은 다른 책을 가리킨다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "3절, 식 (3.2) 뒤의 글과 Fig. 8 (p.9–10)"
    checked: original
    note: "출처는 미지함수가 n 개인 연립방정식에서 충격파나 희박파를 종류의 차례로 이어 붙여 리만 문제의 해를 만드는 것을 설명한다. 이 항목의 1-파와 2-파로 된 해는 n = 2 인 경우의 같은 구성이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$g > 0$, 상태의 집합 $O_+$, $O_0$, 허용되는 약한 해는 [[shallow-water-equations|얕은 물 방정식]]의 것이고, 허용되는 1-파와 2-파, 그 끝의 빠르기 $\sigma^-$, $\sigma^+$, 희박파는 [[shallow-water-wave-curves|얕은 물의 충격파와 희박파]]의 것이다. $u_l = (h_l, h_lv_l)$, $u_r = (h_r, h_rv_r)$은 $O_+$의 두 상태이고 $c_l = \sqrt{gh_l}$, $c_r = \sqrt{gh_r}$이다. $x < 0$에서 $u_l$, $x \ge 0$에서 $u_r$인 초깃값의 문제를 **얕은 물의 리만 문제**라 한다.

**1-파와 2-파로 된 해.** $u_m \in O_+$이고, $W_1$이 $u_l$에서 $u_m$으로 가는 허용되는 1-파, $W_2$가 $u_m$에서 $u_r$로 가는 허용되는 2-파이며, $W_1$의 $\sigma^+$인 $\sigma_1^+$와 $W_2$의 $\sigma^-$인 $\sigma_2^-$에 대하여 $\sigma_1^+ < \sigma_2^-$라 하자. 이 사이의 실수 $\rho$를 잡아, $E_\infty$의 점 가운데 $x < \rho t$인 곳에서 $W_1$, $x \ge \rho t$인 곳에서 $W_2$로 정한 함수를 **가운데 상태**가 $u_m$인 **1-파와 2-파로 된 해**라 한다. $\sigma_1^+t < x < \sigma_2^-t$에서 둘 다 $u_m$이므로 $t > 0$에서의 값은 $\rho$를 잡는 방법에 따르지 않고, $t = 0$에서의 값은 $x < 0$이면 $u_l$, $x \ge 0$이면 $u_r$이다.

**파 함수.** $k$는 $l$ 또는 $r$이다. $\phi_k : [0, \infty) \to \mathbb{R}$를
$$
\begin{aligned}
&\phi_k(h) = 2\bigl(\sqrt{gh} - c_k\bigr) \\
&\qquad (h \le h_k), \\
&\phi_k(h) = (h - h_k)\sqrt{\frac{g(h + h_k)}{2hh_k}} \\
&\qquad (h > h_k)
\end{aligned}
$$
로 정한다. $d = v_l - v_r$로 둔다.

1. (파 함수의 성질) $\phi_k$는 $[0, \infty)$에서 연속이고 순증가하며, $(0, \infty)$에서 연속미분가능하다. $\phi_k(0) = -2c_k$, $\phi_k(h_k) = 0$이고 $h \to \infty$일 때 $\phi_k(h) \to \infty$이다. $u = (h, hv) \in O_+$라 하자. $u_l$에서 $u$로 가는 허용되는 1-파가 있는 것은 정확히 $v = v_l - \phi_l(h)$일 때이고, $u$에서 $u_r$로 가는 허용되는 2-파가 있는 것은 정확히 $v = v_r + \phi_r(h)$일 때이다.
2. (존재와 유일성)
   - (i) 1-파와 2-파로 된 해가 있는 것은 정확히 $v_r - v_l < 2(c_l + c_r)$일 때이다. 그때 가운데 상태 $u_m = (h_m, h_mv_m)$은 하나뿐이고
     $$
     \begin{aligned}
     &\phi_l(h_m) + \phi_r(h_m) = d, \\
     &v_m = v_l - \phi_l(h_m) \\
     &\phantom{v_m} = v_r + \phi_r(h_m)
     \end{aligned}
     $$
     이다.
   - (ii) 1-파와 2-파로 된 해는 허용되는 약한 해이다.
3. (파의 종류) (2)의 가운데 상태에 대하여
   - (i) 1-파는 $\phi_r(h_l) < d$이면 충격파, $\phi_r(h_l) = d$이면 상수함수, $\phi_r(h_l) > d$이면 희박파이다.
   - (ii) 2-파는 $\phi_l(h_r) < d$이면 충격파, $\phi_l(h_r) = d$이면 상수함수, $\phi_l(h_r) > d$이면 희박파이다.
   - (iii) 둘 다 충격파인 것은 정확히
     $$
     |h_l - h_r|\sqrt{\frac{g(h_l + h_r)}{2h_lh_r}} < d
     $$
     일 때이다.
4. (파가 겹치지 않는다) $W_1$이 $u_l$에서 $u_m$으로 가는 허용되는 1-파이고 $W_2$가 $u_m$에서 $u_r$로 가는 허용되는 2-파이면 언제나 $\sigma_1^+ < v_m < \sigma_2^-$이다.
5. (가운데가 마를 때) $v_r - v_l \ge 2(c_l + c_r)$이면 $v_l + 2c_l \le v_r - 2c_r$이다. 이 사이의 실수 $\rho$를 잡아 $x < \rho t$에서는 $u_l$에서 $(0, 0)$으로 가는 1-희박파, $x \ge \rho t$에서는 $(0, 0)$에서 $u_r$로 가는 2-희박파로 정한 함수는 리만 문제의 허용되는 약한 해이다. $t > 0$에서 $h = 0$인 곳은 정확히
   $$
   \begin{aligned}
   (v_l + 2c_l)t \le x \le (v_r - 2c_r)t
   \end{aligned}
   $$
   이다.
6. (두 희박파의 공식) $2|c_l - c_r| \le v_r - v_l < 2(c_l + c_r)$이면, 그리고 그때만, (2)의 해에 충격파가 없다. 이때 $c_m = \sqrt{gh_m}$은
   $$
   \begin{aligned}
   c_m &= \frac{c_l + c_r}{2} - \frac{v_r - v_l}{4}, \\
   v_m &= \frac{v_l + v_r}{2} + c_l - c_r
   \end{aligned}
   $$
   를 만족한다.
:::

:::english
$g > 0$, the sets of states $O_+$, $O_0$ and admissible weak solutions are as in the entry on the shallow water equations; admissible 1-waves and 2-waves, the speeds $\sigma^-$, $\sigma^+$ of their edges, and rarefactions are as in the entry on shocks and rarefactions. $u_l = (h_l, h_lv_l)$ and $u_r = (h_r, h_rv_r)$ are two states of $O_+$, and $c_l = \sqrt{gh_l}$, $c_r = \sqrt{gh_r}$. The problem with initial value $u_l$ for $x < 0$ and $u_r$ for $x \ge 0$ is called the **Riemann problem for the shallow water equations**.

**Solutions made of a 1-wave and a 2-wave.** Let $u_m \in O_+$, let $W_1$ be an admissible 1-wave from $u_l$ to $u_m$ and $W_2$ an admissible 2-wave from $u_m$ to $u_r$, and let $\sigma_1^+ < \sigma_2^-$, where $\sigma_1^+$ is the $\sigma^+$ of $W_1$ and $\sigma_2^-$ the $\sigma^-$ of $W_2$. Take a real $\rho$ between them. The function on $E_\infty$ equal to $W_1$ where $x < \rho t$ and to $W_2$ where $x \ge \rho t$ is called a **solution made of a 1-wave and a 2-wave** with **middle state** $u_m$. Since both equal $u_m$ for $\sigma_1^+t < x < \sigma_2^-t$, the values for $t > 0$ do not depend on the choice of $\rho$; at $t = 0$ the value is $u_l$ for $x < 0$ and $u_r$ for $x \ge 0$.

**Wave functions.** Let $k$ be $l$ or $r$. Define $\phi_k : [0, \infty) \to \mathbb{R}$ by
$$
\begin{aligned}
&\phi_k(h) = 2\bigl(\sqrt{gh} - c_k\bigr) \\
&\qquad (h \le h_k), \\
&\phi_k(h) = (h - h_k)\sqrt{\frac{g(h + h_k)}{2hh_k}} \\
&\qquad (h > h_k).
\end{aligned}
$$
Put $d = v_l - v_r$.

1. (Properties of the wave functions) $\phi_k$ is continuous and strictly increasing on $[0, \infty)$ and continuously differentiable on $(0, \infty)$. We have $\phi_k(0) = -2c_k$, $\phi_k(h_k) = 0$ and $\phi_k(h) \to \infty$ as $h \to \infty$. Let $u = (h, hv) \in O_+$. There is an admissible 1-wave from $u_l$ to $u$ exactly when $v = v_l - \phi_l(h)$, and an admissible 2-wave from $u$ to $u_r$ exactly when $v = v_r + \phi_r(h)$.
2. (Existence and uniqueness)
   - (i) A solution made of a 1-wave and a 2-wave exists exactly when $v_r - v_l < 2(c_l + c_r)$. The middle state $u_m = (h_m, h_mv_m)$ is then unique and
     $$
     \begin{aligned}
     &\phi_l(h_m) + \phi_r(h_m) = d, \\
     &v_m = v_l - \phi_l(h_m) \\
     &\phantom{v_m} = v_r + \phi_r(h_m).
     \end{aligned}
     $$
   - (ii) A solution made of a 1-wave and a 2-wave is an admissible weak solution.
3. (Types of the waves) For the middle state of (2):
   - (i) The 1-wave is a shock if $\phi_r(h_l) < d$, constant if $\phi_r(h_l) = d$, and a rarefaction if $\phi_r(h_l) > d$.
   - (ii) The 2-wave is a shock if $\phi_l(h_r) < d$, constant if $\phi_l(h_r) = d$, and a rarefaction if $\phi_l(h_r) > d$.
   - (iii) Both are shocks exactly when
     $$
     |h_l - h_r|\sqrt{\frac{g(h_l + h_r)}{2h_lh_r}} < d.
     $$
4. (The waves do not overlap) If $W_1$ is an admissible 1-wave from $u_l$ to $u_m$ and $W_2$ an admissible 2-wave from $u_m$ to $u_r$, then always $\sigma_1^+ < v_m < \sigma_2^-$.
5. (A dry middle) If $v_r - v_l \ge 2(c_l + c_r)$, then $v_l + 2c_l \le v_r - 2c_r$. Take a real $\rho$ between these. The function equal to the 1-rarefaction from $u_l$ to $(0, 0)$ where $x < \rho t$ and to the 2-rarefaction from $(0, 0)$ to $u_r$ where $x \ge \rho t$ is an admissible weak solution of the Riemann problem. For $t > 0$ the set where $h = 0$ is exactly
   $$
   \begin{aligned}
   (v_l + 2c_l)t \le x \le (v_r - 2c_r)t.
   \end{aligned}
   $$
6. (Formula for two rarefactions) The solution of (2) contains no shock if and only if $2|c_l - c_r| \le v_r - v_l < 2(c_l + c_r)$. In that case $c_m = \sqrt{gh_m}$ satisfies
   $$
   \begin{aligned}
   c_m &= \frac{c_l + c_r}{2} - \frac{v_r - v_l}{4}, \\
   v_m &= \frac{v_l + v_r}{2} + c_l - c_r.
   \end{aligned}
   $$
:::

## 직관

미지수는 가운데의 깊이와 속도 둘이고, 조건도 둘입니다. 왼쪽에서 1-파 하나로 갈 수 있는 상태는 깊이를 정하면 속도가 정해지고, 오른쪽으로 2-파 하나로 갈 수 있는 상태도 그렇습니다. 깊이를 가로축, 속도를 세로축으로 그리면 앞의 곡선은 내려가고 뒤의 곡선은 올라갑니다. 그래서 많아야 한 번 만납니다.

가운데의 물이 양쪽보다 모두 깊어지려면 두 쪽이 서로 다가와야 합니다. $\phi_k(h)$는 깊이를 $h_k$에서 $h$로 바꾸는 파가 만드는 속도의 변화이고, $d = v_l - v_r$은 두 쪽이 다가오는 속도입니다. 식 $\phi_l(h_m) + \phi_r(h_m) = d$는 다가오는 속도를 두 파가 나누어 없앤다는 말입니다.

깊이가 $0$으로 줄어도 희박파가 만드는 속도의 변화는 $2c_k$를 넘지 못합니다. 두 쪽이 $2(c_l + c_r)$ 이상으로 빨리 멀어지면 물이 가운데를 채우지 못하고 바닥이 드러납니다.

푸는 순서는 이렇습니다. 먼저 $v_r - v_l$을 $2(c_l + c_r)$와 견주어 마르는지 봅니다. 마르지 않으면 (3)으로 파의 종류를 정합니다. 충격파가 없으면 (6)의 식을 쓰고, 있으면 순증가하는 함수의 근을 이분법이나 뉴턴 방법으로 구합니다. 그다음 $v_m$과 파의 빠르기를 계산합니다.

유일하다는 말에는 조건이 붙어 있습니다. 1-파와 2-파로 된 해 가운데서 하나라는 뜻이고, 모든 허용되는 약한 해 가운데서 하나라고 말하는 것은 아닙니다.

:::figure{name="riemann-problem-for-shallow-water" alt="위 그림은 깊이와 속도의 평면에서 왼쪽 상태를 지나 내려가는 곡선과 오른쪽 상태를 지나 올라가는 곡선이 한 점에서 만나는 모습이다. 아래 그림은 시각 1의 물의 높이로, 깊은 왼쪽에서 비스듬히 낮아져 가운데 깊이가 되고 물벽 하나를 지나 얕은 오른쪽이 된다."}
$g = 1$이고 $v_l = \frac{d}{2}$, $v_r = -\frac{d}{2}$일 때입니다. 위 그림의 두 곡선 $v = v_l - \phi_l(h)$와 $v = v_r + \phi_r(h)$의 교점이 가운데 상태입니다. 교점이 곡선의 굵은 부분에 있으면 그 파는 희박파, 점선 부분에 있으면 충격파입니다. 처음의 두 깊이에서 $d$를 키우면 둘 다 충격파가 되고, $d$를 많이 줄이면 두 곡선이 만나지 않아 가운데가 마릅니다.
:::

## 증명

:::idea
두 파의 조건을 $v_m$에 대한 식 둘로 적고 빼면 깊이 하나의 방정식이 된다. 왼쪽은 순증가하는 연속함수이므로 사잇값 정리로 근이 있고 하나뿐이다. 파가 겹치지 않는 것은 1-파의 끝이 물보다 느리고 2-파의 끝이 물보다 빠르기 때문이다.
:::

:::hint
$h > h_k$에서 $\psi = \sqrt{\frac{g}{2}(1/h_k + 1/h)}$로 두면 $\phi_k = (h - h_k)\psi$이고 $\psi' = -g/(4h^2\psi)$이다.
:::

:::proof
"물 (1)"은 [[shallow-water-equations|얕은 물 방정식]]의 번호, "파 (1)"은 [[shallow-water-wave-curves|얕은 물의 충격파와 희박파]]의 번호이다.

**(1).** $h = h_k$에서 두 식의 값이 모두 $0$이므로 $\phi_k$는 연속이고, $\phi_k(0) = -2c_k$이다. $0 < h < h_k$에서 $\phi_k'(h) = \sqrt{g/h} > 0$이다. $h > h_k$에서 $\psi(h) = \sqrt{\frac{g}{2}(1/h_k + 1/h)}$로 두면 $\phi_k = (h - h_k)\psi$이고 $2\psi\psi' = -g/(2h^2)$이므로
$$
\begin{aligned}
&\psi(h)\,\phi_k'(h) = \psi(h)^2 - \frac{g(h - h_k)}{4h^2} \\
&\quad = \frac{g}{2h_k} + \frac{g}{4h} + \frac{gh_k}{4h^2} > 0
\end{aligned}
$$
이다. $h \to h_k$일 때 왼쪽에서도 오른쪽에서도 $\phi_k'(h) \to \sqrt{g/h_k}$이므로($\psi(h_k)^2 = g/h_k$) [[mean-value-theorem|평균값 정리]]에 의해 $\phi_k$는 $h_k$에서도 미분가능하고 도함수는 연속이다. 그래서 $(0, \infty)$에서 순증가하고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), $0$에서 연속이므로 $[0, \infty)$에서도 그렇다. $h > h_k$에서 $\phi_k(h) \ge (h - h_k)\sqrt{g/(2h_k)}$이므로 무한대로 간다.

$u_l$에서 $u$로 가는 허용되는 1-파는, $h = h_l$이면 상수함수뿐이므로 $v = v_l$일 때, $h > h_l$이면 1-충격파이므로 파 (1)의 (ii)에 의해 $v = v_l - \phi_l(h)$일 때, $h < h_l$이면 1-희박파이므로 $v + 2\sqrt{gh} = v_l + 2c_l$일 때 있다. 모두 $v = v_l - \phi_l(h)$이다. $u$에서 $u_r$로 가는 허용되는 2-파는, $h > h_r$이면 2-충격파이므로 $v_r - v = (h_r - h)\sqrt{g(h + h_r)/(2hh_r)}$일 때, $h < h_r$이면 2-희박파이므로 $v - 2\sqrt{gh} = v_r - 2c_r$일 때, $h = h_r$이면 $v = v_r$일 때 있다. 모두 $v = v_r + \phi_r(h)$이다.

**(4).** $W_1$이 충격파이면 파 (3)에 의해 $\sigma_1^+ < v_m$이고, 희박파나 상수함수이면 $\sigma_1^+ = v_m - c_m < v_m$이다. $W_2$가 충격파이면 파 (3)에 의해 $v_m < \sigma_2^-$이고, 희박파나 상수함수이면 $\sigma_2^- = v_m + c_m > v_m$이다.

**(2).** (i) (1)과 (4)에 의해, 가운데 상태가 $(h_m, h_mv_m)$인 해가 있는 것은 정확히 $h_m > 0$이고 $v_m = v_l - \phi_l(h_m) = v_r + \phi_r(h_m)$일 때이다. 이런 $v_m$이 있는 것은 $\phi_l(h_m) + \phi_r(h_m) = d$인 것과 같다. (1)에 의해 $\phi_l + \phi_r$은 $[0, \infty)$에서 연속이고 순증가하며, $0$에서 $-2(c_l + c_r)$이고 무한대로 간다. 그래서 [[intermediate-value-theorem|사잇값 정리]]에 의해 양수인 근이 있는 것은 정확히 $-2(c_l + c_r) < d$일 때이고, 근은 하나뿐이다.

(ii) $\sigma_1^\pm$, $\sigma_2^\pm$의 빠르기를 갖는 $t \ge 0$에서의 반직선들의 합집합을 $Z$라 하자. 이 반직선들은 $(0, 0)$에서만 만난다. $G_\infty$의 모든 점은 해가 $W_1$과 같거나 $W_2$와 같은 근방을 가진다. 두 파는 저마다 물 (6)의 가정과 두 조건을 만족하고, 그 가정과 조건은 $G_\infty$의 점의 근방마다 확인하는 것이다. 속도는 두 파에서 모두 유계이다. 따라서 해도 물 (6)의 가정과 두 조건을 만족하고([[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (1)의 (ii)), 허용되는 약한 해이다.

**(3).** $\phi_l + \phi_r$이 순증가하고 $\phi_l(h_l) = 0$이므로, $h_l < h_m$인 것은 정확히 $\phi_r(h_l) < d$일 때이다. 등호와 반대 부등호도 같다. $h_m$과 $h_l$의 대소가 1-파의 종류를 정하므로 (i)이다. (ii)도 $\phi_r(h_r) = 0$으로 같다. (iii) 둘 다 충격파인 것은 $\phi_r(h_l) < d$이고 $\phi_l(h_r) < d$인 것이다. $h_l \le h_r$이면 $\phi_r(h_l) \le 0 \le \phi_l(h_r)$이므로 둘째 조건만 남고, $\phi_l(h_r)$은 진술의 왼쪽이다. $h_l > h_r$이면 첫째만 남고 $\phi_r(h_l)$이 진술의 왼쪽이다.

**(5).** 가정을 옮겨 적으면 $v_l + 2c_l \le v_r - 2c_r$이다. 파 (4)에서 마른 상태로 끝나는 1-희박파의 $\sigma^+$는 $v_l + 2c_l$이고, 마른 상태에서 시작하는 2-희박파의 $\sigma^-$는 $v_r - 2c_r$이다. $(0, 0)$ 밖에서 1-희박파의 $h$는 $x < \sigma^+t$에서 양수이고 그 오른쪽에서 $0$이며, 2-희박파의 $h$는 $x \le \sigma^-t$에서 $0$이고 그 오른쪽에서 양수이다. 그래서 $h = 0$인 곳은 진술과 같다. 두 끝의 빠르기가 다르면 (2)의 (ii)와 같은 논증으로 허용되는 약한 해이다. 같으면 반직선 $x = \rho t$의 점에서는 양쪽의 값이 모두 $(0, 0)$으로 이어지므로 도약이 $0$이고, 나머지 점은 한쪽 파의 점이다. 어느 경우에나 물 (6)의 가정과 두 조건이 성립한다.

**(6).** 충격파가 없는 것은 (3)에 의해 $d \le \phi_r(h_l)$이고 $d \le \phi_l(h_r)$인 것이다. $h_l \le h_r$이면 $\phi_r(h_l) = 2(c_l - c_r) \le 0 \le \phi_l(h_r)$이므로 $d \le -2|c_l - c_r|$과 같고, $h_l > h_r$이면 $\phi_l(h_r) = 2(c_r - c_l)$이 작은 쪽이므로 역시 그렇다. 이때 $h_m \le h_l$, $h_m \le h_r$이므로 $2(c_m - c_l) + 2(c_m - c_r) = v_l - v_r$이고, 풀면 $c_m$의 식이다. $v_m = v_l - 2(c_m - c_l)$에 넣으면 $v_m$의 식이다.
:::

## 예시와 반례

:::example[양쪽으로 갈라지는 물]
$g = 1$이고 $(h_l, v_l) = (1, -1)$, $(h_r, v_r) = (1, 1)$이라 합시다. $c_l = c_r = 1$이고 $v_r - v_l = 2$는 $0$ 이상이고 $4$보다 작으므로 (6)을 쓸 수 있습니다. $c_m = 1 - \frac{2}{4} = \frac{1}{2}$이므로 $h_m = \frac{1}{4}$, $v_m = 0$입니다. 1-희박파는 $-2t \le x \le -\frac{t}{2}$에 있고 그 안에서 $h = (1 - x/t)^2/9$입니다. 가운데는 $|x| < \frac{t}{2}$에서 깊이 $\frac{1}{4}$로 멈춘 물이고, 오른쪽은 왼쪽을 뒤집은 것입니다.
:::

:::example[마주 달려오는 물]
$g = 1$이고 $(h_l, v_l) = (3, 1)$, $(h_r, v_r) = (3, -1)$이라 합시다. $d = 2$이고 (3)의 (iii)의 왼쪽은 $0$이므로 둘 다 충격파입니다. 대칭이므로 $v_m = 0$이고 식은 $\phi_l(h_m) = 1$, 곧
$$
(h_m - 3)\sqrt{\frac{h_m + 3}{6h_m}} = 1
$$
입니다. 왼쪽이 순증가하므로 이분법으로 풀면 $h_m \approx 4.9315$입니다. 1-충격파의 빠르기는 파 (1)의 식에서 $s \approx -1.5532$이고 2-충격파는 그 반대입니다. 확인해 봅시다. 시각 $1$까지 왼쪽에서 가운데로 들어온 물은 $3 \cdot (1 + 1.5532) \approx 7.660$이고, 가운데의 왼쪽 절반에 있는 물은 $4.9315 \cdot 1.5532 \approx 7.660$입니다.
:::

:::example[가운데가 마르는 물]
$g = 1$, $h_l = h_r = 1$이고 $v_l = -3$, $v_r = 3$이면 $v_r - v_l = 6 \ge 4$입니다. 왼쪽의 물은 $x = (-3 + 2)t = -t$에서 깊이가 $0$이 되고 오른쪽의 물은 $x = t$에서 시작합니다. $-t \le x \le t$는 마른 바닥입니다. 한계인 $v_r = -v_l = 2$이면 마른 곳은 $x = 0$ 한 점뿐입니다.
:::

:::counterexample[마를 때 (6)의 식을 그대로 쓰기]
앞의 예에 (6)의 식을 넣으면 $c_m = 1 - \frac{6}{4} = -\frac{1}{2}$입니다. 제곱하여 $h_m = \frac{1}{4}$이라고 답하면 틀립니다. $c_m$은 제곱근이므로 음수일 수 없고, 음수가 나왔다는 것은 가운데 상태가 없다는 뜻입니다. 먼저 $v_r - v_l < 2(c_l + c_r)$를 확인해야 합니다.
:::

## 확인 질문

:::check[$v_l = v_r$이고 $h_l > h_r > 0$이면 두 파의 종류는 무엇인가?]
$d = 0$입니다. $\phi_r(h_l) > 0$이므로 1-파는 희박파이고, $\phi_l(h_r) < 0$이므로 2-파는 충격파입니다. 깊은 쪽으로는 물이 빠지는 부채가, 얕은 쪽으로는 물벽이 나아갑니다.
:::

:::check[가운데 깊이 $h_m$이 $h_l$과 $h_r$보다 모두 크면 두 쪽은 서로 다가오고 있었는가?]
그렇습니다. 그때는 둘 다 충격파이므로 (3)의 (iii)에 의해 $d > 0$, 곧 $v_l > v_r$입니다. 거꾸로는 참이 아닙니다. 깊이의 차가 크면 조금 다가와도 한쪽은 희박파입니다.
:::
