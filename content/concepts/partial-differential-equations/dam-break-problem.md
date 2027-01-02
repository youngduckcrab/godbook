---
title: 댐 붕괴 문제
title_en: The Dam-Break Problem
aliases: [댐 붕괴, 리터의 해, 마른 바닥으로 흐르는 물, dam break, Ritter solution, dry-bed dam break, wet-bed dam break]
kind: proposition
field: partial-differential-equations
msc: ["76B15", "35L65", "35L67"]
level: grad
summary: 깊이가 다른 두 멈춘 물 사이의 벽이 한순간에 없어진 뒤의 흐름을 구한다. 아래쪽에 물이 있으면 부채와 물벽으로 이루어지고, 바닥이 말라 있으면 포물선 모양의 부채 하나가 처음 물결의 두 배 빠르기로 나아간다. 벽이 있던 자리의 깊이와 유량이 시각에 따르지 않는 것, 아래쪽의 물을 없애는 극한, 물벽 둘로 만든 약한 해가 허용되지 않는 것을 함께 보인다.
requires: [shallow-water-equations, shallow-water-wave-curves, riemann-problem-for-shallow-water, intermediate-value-theorem, derivative-and-monotonicity, rankine-hugoniot-condition]
proof: full
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Shallow_water 노트북, Dam-break problem 의 세 절 (칸 17–20, 35–37, 39–41)과 Dry initial states 절 (칸 47–48), 칸 52, Introduction 노트북의 An example: the dam break problem 절 (칸 2–8)"
    checked: original
    note: "출처는 깊이 4 와 1 의 댐 붕괴를 물벽 둘로 푼 것이 허용되지 않는다는 것을 특성곡선의 그림으로 설명하고, 부채와 물벽으로 된 해를 그린다. 한쪽이 마른 경우는 부채 하나라고 적는다. 이 항목은 일반의 깊이에서 식과 부등식으로 적고, 벽이 있던 자리의 값과 극한을 더해 이 사이트에서 증명을 썼다. 예시 '깊이 3 과 1'의 자료는 Introduction 의 칸 5, 7 과 Shallow_water 의 칸 52 의 처음 설정과 같다. 출처는 그것을 그림으로 보이고, 이 항목은 가운데 상태와 빠르기를 수로 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$g > 0$, 마른 상태 $(0, 0)$, 허용되는 약한 해, 에너지 손실률은 [[shallow-water-equations|얕은 물 방정식]]의 것이고, 충격파와 희박파는 [[shallow-water-wave-curves|얕은 물의 충격파와 희박파]]의 것이며, 1-파와 2-파로 된 해와 가운데 상태는 [[riemann-problem-for-shallow-water|얕은 물의 리만 문제]]의 것이다. $h_l > h_r \ge 0$이고 $c_l = \sqrt{gh_l}$이다. 초깃값이 $x < 0$에서 $(h_l, 0)$, $x \ge 0$에서 $(h_r, 0)$인 얕은 물 방정식의 문제를 **댐 붕괴 문제**라 한다. $h_r > 0$이면 두 쪽 모두 멈춘 물이고, $h_r = 0$이면 오른쪽은 마른 바닥이다.

1. (아래쪽에 물이 있을 때) $h_r > 0$이라 하자. 1-파와 2-파로 된 해가 하나 있고, 1-파는 희박파, 2-파는 충격파이다. 가운데 상태의 깊이 $h_m$과 속도 $v_m$, 충격파의 빠르기 $s$는 $h_r < h_m < h_l$과
   $$
   \begin{aligned}
   v_m &= 2\bigl(c_l - \sqrt{gh_m}\bigr) \\
   &= (h_m - h_r)\sqrt{\frac{g(h_m + h_r)}{2h_mh_r}}, \\
   s &= \frac{h_mv_m}{h_m - h_r}
   \end{aligned}
   $$
   를 만족하고, 첫째 등식을 만족하는 양수 $h_m$은 하나뿐이다. $0 < v_m < s$이다.
2. (마른 바닥, 리터의 해) $h_r = 0$이면 $E_\infty$에서 $t > 0$이고 $-c_lt < x < 2c_lt$일 때
   $$
   \begin{aligned}
   h &= \frac{(2c_l - x/t)^2}{9g}, \\
   v &= \frac{2}{3}\Bigl(c_l + \frac{x}{t}\Bigr)
   \end{aligned}
   $$
   인 상태, 나머지 점에서는 초깃값과 같이 $x < 0$이면 $(h_l, 0)$, $x \ge 0$이면 $(0, 0)$인 함수는 허용되는 약한 해이다. 물의 앞 끝은 빠르기 $2c_l$로 나아간다.
3. (댐이 있던 자리) (2)의 해에서 모든 $t > 0$에 대하여
   $$
   \begin{aligned}
   h(0, t) &= \frac{4h_l}{9}, \\
   v(0, t) &= \frac{2c_l}{3}, \\
   m(0, t) &= \frac{8}{27}h_lc_l
   \end{aligned}
   $$
   이다. (1)의 해에서는, $h_m \le 4h_l/9$이면 $x = 0$에서의 값이 이것과 같고, $h_m > 4h_l/9$이면 $x = 0$에서의 상태는 가운데 상태이다. 앞의 경우인 것은 정확히 $h_r \le \theta h_l$일 때이다. 여기서 $\theta$는
   $$
   \Bigl(\frac{4}{9} - \theta\Bigr)\sqrt{\frac{4 + 9\theta}{8\theta}} = \frac{2}{3}
   $$
   를 만족하는 $(0, 4/9)$의 하나뿐인 실수이고, $0.138 < \theta < 0.139$이다.
4. (아래쪽의 물을 없애는 극한) $h_l$을 고정하고 $h_r > 0$에 대한 (1)의 해를 $(h^{(h_r)}, m^{(h_r)})$, (2)의 해를 $(h^{(0)}, m^{(0)})$이라 하자. $h_r \to 0$이면 $h_m \to 0$, $v_m \to 2c_l$, $s \to 2c_l$이고, $E_\infty$의 모든 점에서
   $$
   \begin{aligned}
   |h^{(h_r)} - h^{(0)}| &\le h_m, \\
   |m^{(h_r)} - m^{(0)}| &\le 2c_lh_m
   \end{aligned}
   $$
   이다. 따라서 (1)의 해는 (2)의 해로 고르게 수렴한다.
5. (물벽 둘로 된 약한 해) $h_r > 0$이면 $h_r < h_* < h_l$인 $h_*$와 $v_* > 0$이 하나씩 있어, $(h_l, 0)$에서 $(h_*, h_*v_*)$로 가는 1-충격파와 $(h_*, h_*v_*)$에서 $(h_r, 0)$으로 가는 2-충격파가 있다. 두 충격파의 빠르기는 $s_1 < v_* < s_2$이고, $x < s_1t$에서 $(h_l, 0)$, $s_1t \le x < s_2t$에서 $(h_*, h_*v_*)$, $x \ge s_2t$에서 $(h_r, 0)$인 함수는 (1)의 해와 초깃값이 같은 약한 해이다. 1-충격파의 에너지 손실률이 음수이므로 허용되지 않는다.
:::

:::english
$g > 0$, the dry state $(0, 0)$, admissible weak solutions and the energy loss rate are as in the entry on the shallow water equations, shocks and rarefactions as in their entry, and solutions made of a 1-wave and a 2-wave and their middle states as in the entry on the Riemann problem. Let $h_l > h_r \ge 0$ and $c_l = \sqrt{gh_l}$. The problem for the shallow water equations with initial value $(h_l, 0)$ for $x < 0$ and $(h_r, 0)$ for $x \ge 0$ is called the **dam-break problem**. If $h_r > 0$ the water is at rest on both sides; if $h_r = 0$ the right side is a dry bed.

1. (Water downstream) Let $h_r > 0$. There is exactly one solution made of a 1-wave and a 2-wave; its 1-wave is a rarefaction and its 2-wave a shock. The depth $h_m$ and velocity $v_m$ of the middle state and the speed $s$ of the shock satisfy $h_r < h_m < h_l$ and
   $$
   \begin{aligned}
   v_m &= 2\bigl(c_l - \sqrt{gh_m}\bigr) \\
   &= (h_m - h_r)\sqrt{\frac{g(h_m + h_r)}{2h_mh_r}}, \\
   s &= \frac{h_mv_m}{h_m - h_r},
   \end{aligned}
   $$
   and only one positive $h_m$ satisfies the first equality. We have $0 < v_m < s$.
2. (Dry bed, Ritter's solution) Let $h_r = 0$. The function on $E_\infty$ that is the state with
   $$
   \begin{aligned}
   h &= \frac{(2c_l - x/t)^2}{9g}, \\
   v &= \frac{2}{3}\Bigl(c_l + \frac{x}{t}\Bigr)
   \end{aligned}
   $$
   if $t > 0$ and $-c_lt < x < 2c_lt$, and at the remaining points equals the initial value, $(h_l, 0)$ for $x < 0$ and $(0, 0)$ for $x \ge 0$, is an admissible weak solution. The front of the water advances with speed $2c_l$.
3. (At the site of the dam) For the solution of (2) and all $t > 0$
   $$
   \begin{aligned}
   h(0, t) &= \frac{4h_l}{9}, \\
   v(0, t) &= \frac{2c_l}{3}, \\
   m(0, t) &= \frac{8}{27}h_lc_l.
   \end{aligned}
   $$
   For the solution of (1), the values at $x = 0$ are the same if $h_m \le 4h_l/9$, and the state at $x = 0$ is the middle state if $h_m > 4h_l/9$. The former case occurs exactly when $h_r \le \theta h_l$, where $\theta$ is the only real number in $(0, 4/9)$ with
   $$
   \Bigl(\frac{4}{9} - \theta\Bigr)\sqrt{\frac{4 + 9\theta}{8\theta}} = \frac{2}{3},
   $$
   and $0.138 < \theta < 0.139$.
4. (Removing the water downstream) Fix $h_l$, let $(h^{(h_r)}, m^{(h_r)})$ be the solution of (1) for $h_r > 0$ and $(h^{(0)}, m^{(0)})$ that of (2). As $h_r \to 0$ we have $h_m \to 0$, $v_m \to 2c_l$, $s \to 2c_l$, and at every point of $E_\infty$
   $$
   \begin{aligned}
   |h^{(h_r)} - h^{(0)}| &\le h_m, \\
   |m^{(h_r)} - m^{(0)}| &\le 2c_lh_m.
   \end{aligned}
   $$
   Hence the solutions of (1) converge uniformly to the solution of (2).
5. (A weak solution with two shocks) If $h_r > 0$, there are unique $h_*$ with $h_r < h_* < h_l$ and $v_* > 0$ such that there are a 1-shock from $(h_l, 0)$ to $(h_*, h_*v_*)$ and a 2-shock from $(h_*, h_*v_*)$ to $(h_r, 0)$. Their speeds satisfy $s_1 < v_* < s_2$, and the function equal to $(h_l, 0)$ for $x < s_1t$, to $(h_*, h_*v_*)$ for $s_1t \le x < s_2t$ and to $(h_r, 0)$ for $x \ge s_2t$ is a weak solution with the same initial value as the solution of (1). Since the energy loss rate of the 1-shock is negative, it is not admissible.
:::

## 직관

벽이 없어지면 깊은 쪽의 물이 얕은 쪽으로 쏟아집니다. 상류에는 물이 빠진다는 소식이 물결의 빠르기 $c_l$로 거슬러 올라가고, 그 뒤의 수면은 포물선을 그리며 낮아집니다. 하류에 물이 있으면 쏟아진 물이 그 물을 밀어 벽을 세웁니다.

하류가 말라 있으면 밀 물이 없어서 벽이 서지 않습니다. 물의 앞 끝은 얇아지며 $2c_l$로 나아갑니다. 리만 불변량 $v + 2c$가 처음에 $2c_l$이었고 앞 끝에서 $c = 0$이므로 $v = 2c_l$이 되는 것입니다. 실제의 강바닥에서는 바닥의 마찰이 얇은 앞 끝을 크게 늦춥니다. 이 모형에는 마찰이 없습니다.

댐이 있던 자리에서는 깊이와 유량이 시각이 지나도 그대로입니다. 해가 $x/t$만의 함수여서 $x = 0$에서는 늘 같은 값이기 때문입니다. 마른 바닥일 때 이 자리의 물은 $v = c$로, 물결의 빠르기와 똑같이 흐릅니다. 하류에 물이 조금 있어도 댐 자리는 그것을 모릅니다. 물결이 댐 자리까지 거슬러 오지 못하기 때문입니다. 하류의 깊이가 상류의 약 $14$퍼센트를 넘으면 비로소 댐 자리의 깊이가 달라집니다.

(5)는 허용 조건이 왜 필요한지 보여 줍니다. 물의 양과 운동량만 맞추면 상류로 물벽이 올라가는 해도 됩니다. 그 벽에서는 깊고 멈춘 물이 아무 까닭 없이 얕고 빠른 물로 바뀌어 에너지가 생깁니다.

## 증명

:::idea
모두 리만 문제의 항목에 $v_l = v_r = 0$을 넣은 것이다. 댐 자리는 부채의 오른쪽 끝의 빠르기 $v_m - \sqrt{gh_m}$의 부호로 가른다. 극한에서는 두 해의 부채가 같은 식이므로, 부채가 갈라지는 곳의 깊이가 이미 $h_m$ 이하라는 것만 보면 된다.
:::

:::hint
(1)의 해에서 $v_m - \sqrt{gh_m} = 2c_l - 3\sqrt{gh_m}$이다.
:::

:::hint
(5)에서는 리만 문제의 파 함수 대신 충격파의 식을 모든 깊이로 늘인 $(h - h_k)\sqrt{g(h + h_k)/(2hh_k)}$를 쓴다. 이것도 순증가한다.
:::

:::proof
"물 (1)"은 [[shallow-water-equations|얕은 물 방정식]]의, "파 (1)"은 [[shallow-water-wave-curves|얕은 물의 충격파와 희박파]]의, "리만 (1)"은 [[riemann-problem-for-shallow-water|얕은 물의 리만 문제]]의 번호이다. 파 함수 $\phi_l$, $\phi_r$도 리만 문제 항목의 것이다.

**(1).** $v_r - v_l = 0 < 2(c_l + \sqrt{gh_r})$이므로 리만 (2)에 의해 해가 있고 가운데 상태는 하나이며 $\phi_l(h_m) + \phi_r(h_m) = 0$이다. $\phi_l(h_r) < 0 = \phi_r(h_r)$이고 $\phi_l(h_l) = 0 < \phi_r(h_l)$이므로 순증가하는 $\phi_l + \phi_r$의 근은 $h_r$과 $h_l$ 사이에 있다. 그래서 1-파는 희박파, 2-파는 충격파이고, $v_m = -\phi_l(h_m) = \phi_r(h_m)$이 진술의 두 식이다. $h_m < h_l$이므로 $v_m > 0$이다. 첫째 등식을 만족하는 양수 $h_m$을 생각하자. 왼쪽은 $h_m$에 대하여 순감소하고 오른쪽 $(h_m - h_r)\sqrt{\frac{g}{2}(1/h_m + 1/h_r)}$은 아래의 (5)에서 보듯이 순증가하므로 하나뿐이다. 충격파를 지나는 물의 양이 같다는 파 (1)의 (i)에서 $h_m(v_m - s) = h_r(0 - s)$이므로 $s = h_mv_m/(h_m - h_r)$이고, $h_r > 0$이므로 $s > v_m$이다.

**(2).** 파 (4)의 (i)에서 $v_l = 0$, $h_r = 0$으로 두면 $w = 2c_l$, $\sigma^- = -c_l$, $\sigma^+ = 2c_l$이다.

**(3).** (2)의 식에 $x = 0$을 넣으면 $h = 4c_l^2/(9g) = 4h_l/9$, $v = 2c_l/3$이고 곱이 $m$이다. (1)의 해에서 부채는 $-c_lt < x < (v_m - \sqrt{gh_m})t$에 있고, $v_m - \sqrt{gh_m} = 2c_l - 3\sqrt{gh_m}$이다. 이것이 $0$ 이상인 것은 정확히 $h_m \le 4h_l/9$일 때이고, 그때 $x = 0$은 부채나 그 오른쪽 끝에 있다. 부채의 식은 $w = 2c_l$로 (2)와 같고 끝에서도 연속이므로 값이 같다. $h_m > 4h_l/9$이면 부채의 끝의 빠르기는 음수이고 $s > 0$이므로 $x = 0$은 가운데에 있다.

$a = 4h_l/9$라 하자. $\phi_l + \phi_r$이 순증가하므로 $h_m \le a$인 것은 정확히 $\phi_l(a) + \phi_r(a) \ge 0$일 때이다. $\phi_l(a) = 2(\frac{2}{3}c_l - c_l) = -\frac{2}{3}c_l$이다. $h_r \ge a$이면 $\phi_r(a) \le 0$이므로 이 부등식이 깨진다. $h_r < a$이고 $y = h_r/h_l \in (0, 4/9)$이면
$$
\begin{aligned}
\frac{\phi_r(a)}{c_l} &= \Bigl(\frac{4}{9} - y\Bigr)\sqrt{\frac{\frac{4}{9} + y}{\frac{8}{9}y}} \\
&= \Bigl(\frac{4}{9} - y\Bigr)\sqrt{\frac{4 + 9y}{8y}}
\end{aligned}
$$
이다. 이것을 $\Theta(y)$라 하면, $\frac{4}{9} - y$와 $\frac{4 + 9y}{8y} = \frac{1}{2y} + \frac{9}{8}$가 모두 양수이고 순감소하므로 $\Theta$는 연속이고 순감소한다. $\Theta(0.138) > \frac{2}{3} > \Theta(0.139)$이므로([[intermediate-value-theorem|사잇값 정리]]) $\Theta(\theta) = \frac{2}{3}$인 $\theta$가 하나 있고 $0.138 < \theta < 0.139$이며, $\Theta(y) \ge \frac{2}{3}$인 것은 정확히 $y \le \theta$일 때이다. 수치는 제곱하여 확인한다. $\Theta(0.138)^2 > 0.445$, $\Theta(0.139)^2 < 0.442$이고 $\frac{4}{9} = 0.444\ldots$이다.

**(4).** $0 < \varepsilon < h_l$이라 하자. $h_r \to 0$이면 $\phi_r(\varepsilon) = (\varepsilon - h_r)\sqrt{g(\varepsilon + h_r)/(2\varepsilon h_r)} \to \infty$이므로 $h_r$이 충분히 작으면 $\phi_l(\varepsilon) + \phi_r(\varepsilon) > 0$이고 $h_m < \varepsilon$이다. 그래서 $h_m \to 0$이고 $v_m = 2(c_l - \sqrt{gh_m}) \to 2c_l$이다. $y = h_r/h_m \in (0, 1)$로 두면 (1)의 둘째 식을 제곱하여
$$
v_m^2 = gh_m\,\frac{(1 - y)^2(1 + y)}{2y} \le \frac{gh_m}{y}
$$
이다. 따라서 $y \le gh_m/v_m^2 \to 0$이고 $s = v_m/(1 - y) \to 2c_l$이다.

두 해의 차를 보자. $t = 0$에서는 $x < 0$이면 같고 $x \ge 0$이면 $h$의 차가 $h_r < h_m$, $m$의 차가 $0$이다. $t > 0$이라 하자. $x \le (v_m - \sqrt{gh_m})t$에서는 두 해가 같은 식이므로 같다. 그 오른쪽에서 (1)의 해의 $h$는 $h_m$이거나 $h_r$이므로 $0$과 $h_m$ 사이이고, (2)의 해의 $h$는 $x$에 대하여 단조감소하고 부채의 끝에서 $h_m$이므로 역시 $0$과 $h_m$ 사이이다. 그래서 차는 $h_m$ 이하이다. (2)의 해의 속도는 부채에서 $0$과 $2c_l$ 사이이고 $v_m < 2c_l$이므로 두 해의 $m$은 이곳에서 모두 $0$과 $2c_lh_m$ 사이에 있다.

**(5).** $k$가 $l$ 또는 $r$일 때 $h > 0$에서
$$
\varsigma_k(h) = (h - h_k)\sqrt{\frac{g(h + h_k)}{2hh_k}}
$$
로 둔다. $\psi(h) = \sqrt{\frac{g}{2}(1/h_k + 1/h)}$로 두면 $\varsigma_k = (h - h_k)\psi$이고 $2\psi\psi' = -g/(2h^2)$이므로
$$
\begin{aligned}
\psi(h)\,\varsigma_k'(h) &= \psi(h)^2 - \frac{g(h - h_k)}{4h^2} \\
&= \frac{g}{2h_k} + \frac{g}{4h} + \frac{gh_k}{4h^2} > 0
\end{aligned}
$$
이고 $\varsigma_k$는 순증가한다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)). 파 (1)의 (ii)에 의해, 깊이가 $h_l$, $h_r$과 다른 $(h_*, h_*v_*)$로 가는 1-충격파가 있는 것은 $v_* = -\varsigma_l(h_*)$일 때이고, 거기서 $(h_r, 0)$으로 가는 2-충격파가 있는 것은 $-v_* = (h_r - h_*)\sqrt{g(h_* + h_r)/(2h_*h_r)}$, 곧 $v_* = \varsigma_r(h_*)$일 때이다. $\varsigma_l + \varsigma_r$은 연속이고 순증가하며 $h_r$에서 음수, $h_l$에서 양수이므로 근 $h_*$가 그 사이에 하나 있고, $v_* = \varsigma_r(h_*) > 0$이다. 파 (3)의 끝 문장에 의해 $s_1 < v_* < s_2$이다. 함수는 두 반직선 밖에서 상수이고 두 반직선에서 도약 조건을 만족하며, 속도가 유계이고 $h > 0$이므로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (2)에 의해 약한 해이다. 1-충격파에서 $h_* < h_l$이므로 파 (2)에 의해 손실률이 음수이고, 물 (6)에 의해 허용되지 않는다.
:::

## 예시와 반례

:::example[깊이 3 과 1]
$g = 1$, $h_l = 3$, $h_r = 1$이라 합시다. $c_l = \sqrt{3} \approx 1.7321$입니다.

먼저 가운데의 깊이를 구합니다. $2(\sqrt{3} - \sqrt{h}) = (h - 1)\sqrt{(h + 1)/(2h)}$의 근을 $1$과 $3$ 사이에서 이분법으로 찾으면 $h_m \approx 1.8486$입니다. 다음으로 $v_m = 2(\sqrt{3} - \sqrt{h_m}) \approx 0.7449$이고 $s = h_mv_m/(h_m - 1) \approx 1.6226$입니다. 부채의 오른쪽 끝의 빠르기는 $v_m - \sqrt{h_m} \approx -0.6148$입니다.

그림을 왼쪽부터 읽으면 이렇습니다. $x < -1.7321t$는 깊이 $3$의 멈춘 물이고, $x = -0.6148t$까지 포물선 $h = (2\sqrt{3} - x/t)^2/9$를 따라 낮아집니다. $x = 1.6226t$까지는 깊이 $1.8486$의 물이 속도 $0.7449$로 흐르고, 그 앞은 깊이 $1$의 멈춘 물입니다. $h_r/h_l = \frac{1}{3}$이 $\theta$보다 크므로 댐 자리의 깊이는 $4h_l/9 \approx 1.3333$이 아니라 $h_m$입니다.

물의 양을 확인합니다. 시각 $1$까지 $x = 0$을 지난 물은 $h_mv_m \approx 1.3769$이고, 오른쪽에서 늘어난 물은 $(h_m - 1)s \approx 1.3769$입니다.
:::

:::example[마른 바닥으로 쏟아지는 물]
$g = 9.8$이고 깊이 $10$의 물을 막은 댐이 무너지고 아래가 말라 있다고 합시다(길이는 미터, 시각은 초). $c_l = \sqrt{98} \approx 9.90$이므로 물의 앞 끝은 초속 $19.8$미터로 나아갑니다. 댐 자리의 깊이는 $\frac{40}{9} \approx 4.44$미터이고, 너비 $1$미터마다 초당 $\frac{8}{27} \cdot 10 \cdot 9.90 \approx 29.3$세제곱미터의 물이 쉬지 않고 지나갑니다. 상류로 거슬러 가는 소식은 초속 $9.90$미터이므로, $990$미터 위의 물은 $100$초 동안 움직이지 않습니다.
:::

:::counterexample[물벽 둘로 푼 댐 붕괴]
앞의 깊이 $3$과 $1$에서 (5)의 해를 계산하면 $h_* \approx 1.8589$, $v_* \approx 0.7532$, $s_1 \approx -1.2269$, $s_2 \approx 1.6301$입니다. 허용되는 해의 $h_m$, $v_m$, $s$와 $2$퍼센트도 다르지 않아 숫자만 보아서는 어느 것이 틀렸는지 알기 어렵습니다. 에너지 손실률은 2-충격파에서 약 $0.1389$, 1-충격파에서 약 $-0.2452$입니다. 상류로 올라가는 벽에서 에너지가 생기므로 이 해를 버립니다.
:::

## 확인 질문

:::check[(2)의 해에서 시각 $t$까지 댐 자리를 지난 물과 오른쪽에 있는 물이 같은가?]
같습니다. 지난 물은 $\frac{8}{27}h_lc_lt$입니다. 오른쪽에 있는 물은 $\int_0^{2c_lt} \frac{(2c_l - x/t)^2}{9g}\,dx = \frac{t}{9g} \cdot \frac{(2c_l)^3}{3} = \frac{8c_l^3t}{27g}$이고 $c_l^2 = gh_l$이므로 같은 값입니다.
:::

:::check[하류의 물을 조금씩 줄이면 물벽의 높이 $h_m - h_r$과 빠르기는 어떻게 되는가?]
높이는 $0$으로 가지만 빠르기는 $2c_l$로 갑니다. 얇은 물 위를 달리는 낮은 벽이 마른 바닥의 앞 끝으로 바뀌는 것입니다. 벽의 높이가 작다고 해서 느린 것이 아닙니다. 벽의 앞뒤 깊이의 비 $h_m/h_r$이 한없이 커지기 때문입니다.
:::
