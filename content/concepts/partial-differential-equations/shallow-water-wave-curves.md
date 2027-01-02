---
title: 얕은 물의 충격파와 희박파
title_en: Shocks and Rarefactions for the Shallow Water Equations
aliases: [1-충격파, 2-충격파, 1-희박파, 2-희박파, 파 곡선, 도수, 얕은 물의 랙스 조건, hydraulic jump, bore, wave curves, Hugoniot locus, Lax shock condition for systems]
kind: theorem
field: partial-differential-equations
msc: ["35L67", "35L65", "76B15"]
level: grad
summary: 얕은 물 방정식에서 두 상태를 도약 하나로 잇는 조건과 그 빠르기를 구하고, 에너지 손실률을 깊이의 차의 세제곱으로 적는다. 허용되는 도약은 물이 얕은 쪽에서 깊은 쪽으로 지나가는 것이고 이것은 랙스 조건과 같다. 한 점에서 부채꼴로 퍼지는 해는 깊이의 제곱근과 속도가 위치의 일차식인 두 종류뿐임을 보이고, 마른 바닥까지 이어지는 것을 함께 다룬다.
requires: [shallow-water-equations, weak-solution-of-a-conservation-law, rankine-hugoniot-condition, intermediate-value-theorem, derivative-and-monotonicity]
proof: full
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Shallow_water 노트북, Shock waves 절 (칸 9–13), The entropy condition 절 (칸 20), Rarefaction waves 절 (칸 21–30)"
    checked: original
    note: "도약의 식과 빠르기, 랙스 조건이 깊이의 대소로 바뀌는 것, 부채꼴의 식이 이 노트북에 있다. 출처는 도약의 식을 깊이의 차에 대한 식으로 적고 허용 조건을 랙스 조건으로 둔다. 이 항목은 도약을 지나는 물의 양으로 적고, 허용 조건을 에너지로 두어 랙스 조건과 같다는 것을 (2)와 (3)으로 보인다."
  - ref: dionne-partial-differential-equations
    loc: "Systems of Conservation Laws 절, Lax Shock Condition 의 정의 (shock_waves.tex:1617–1642)와 p-연립 예의 i–iii (shock_waves.tex:1751–2070), 일반의 희박파 (shock_waves.tex:2259–2325), 랙스 조건과 엔트로피 도약 부등식의 정리와 증명 (shock_waves.tex:3050–3170)"
    checked: original
    note: "출처는 p-연립에서 왼쪽 상태와 충격파 하나, 희박파 하나로 이어지는 상태의 곡선을 같은 순서로 구한다. 랙스 조건의 k-충격파의 정의가 (3)의 부등식과 같은 꼴이다. 출처의 정리는 참으로 비선형인 연립에서 도약이 충분히 작을 때 랙스 조건과 엔트로피의 순부등식이 같은 말이라는 것을 삼계 미분으로 증명한다. (2)와 (3)은 얕은 물에서 도약의 크기에 제한 없이 손실률을 계산해 같은 결론을 얻고, 손실률이 깊이 차의 세제곱에 비례하는 것이 출처의 삼계 미분에 대응한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$g > 0$, 상태의 집합 $O_+$와 $O_0$, 유량함수 $F$, 에너지 $\eta_E$와 그 유량 $q_E$, 마른 상태 $(0, 0)$, 허용되는 약한 해, 에너지 손실률은 [[shallow-water-equations|얕은 물 방정식]]의 것이다. $u_l = (h_l, h_lv_l)$과 $u_r = (h_r, h_rv_r)$은 두 상태이고, $h > 0$인 상태에서 $v$는 속도, $c = \sqrt{gh}$이다. 아래첨자는 어느 상태의 것인지를 나타낸다. 빠르기 $s$의 **계단**은 $E_\infty$에서 $x < st$이면 $u_l$, $x \ge st$이면 $u_r$인 함수이다.

**충격파.** $u_l, u_r \in O_+$이고 $u_l \ne u_r$이며 빠르기 $s$의 계단이 얕은 물 방정식의 [[weak-solution-of-a-conservation-law|약한 해]]이면 이 계단을 $u_l$에서 $u_r$로 가는 빠르기 $s$의 **충격파**라 한다. $\mathsf{m} = h_l(v_l - s)$를 이 충격파를 **지나는 물의 양**이라 한다. $\mathsf{m} > 0$이면 **1-충격파**, $\mathsf{m} < 0$이면 **2-충격파**라 한다.

1. (충격파의 식)
   - (i) 충격파이면 $h_l \ne h_r$, $\mathsf{m} \ne 0$이고
     $$
     \begin{aligned}
     \mathsf{m} &= h_l(v_l - s) \\
     &= h_r(v_r - s), \\
     \mathsf{m}^2 &= \tfrac{1}{2}g\,h_lh_r(h_l + h_r)
     \end{aligned}
     $$
     이다.
   - (ii) $h_l \ne h_r$이라 하자. 빠르기 $s$의 1-충격파인 것은 정확히
     $$
     \begin{aligned}
     &v_r - v_l = -(h_r - h_l) \\
     &\qquad \cdot \sqrt{\frac{g(h_l + h_r)}{2h_lh_r}}, \\
     &s = v_l - \sqrt{\frac{g\,h_r(h_l + h_r)}{2h_l}} \\
     &\phantom{s} = v_r - \sqrt{\frac{g\,h_l(h_l + h_r)}{2h_r}}
     \end{aligned}
     $$
     일 때이고, 2-충격파인 것은 정확히 제곱근 앞의 부호를 모두 바꾼 식이 성립할 때이다.
2. (에너지) 충격파의 에너지 손실률은
   $$
   \frac{g\,\mathsf{m}\,(h_r - h_l)^3}{4h_lh_r}
   $$
   이다. 따라서 충격파가 허용되는 약한 해인 것은 정확히, 1-충격파이면 $h_l < h_r$일 때이고 2-충격파이면 $h_l > h_r$일 때이다.
3. (랙스 조건) 1-충격파에서 다음 셋은 서로 같다: $h_l < h_r$, $s < v_l - c_l$, $v_r - c_r < s$. 2-충격파에서 다음 셋은 서로 같다: $h_l > h_r$, $s < v_l + c_l$, $v_r + c_r < s$. 또 1-충격파에서는 $s < v_l$, $s < v_r$이고 2-충격파에서는 $v_l < s$, $v_r < s$이다.
4. (희박파)
   - (i) $u_l \in O_+$이고 $0 \le h_r < h_l$이며, $h_r > 0$이면 $v_r + 2c_r = v_l + 2c_l$이라 하자. $w = v_l + 2c_l$로 두고 $\sigma^- = v_l - c_l$, $\sigma^+ = w - 3\sqrt{gh_r}$이라 하면 $\sigma^- < \sigma^+$이고, $h_r > 0$이면 $\sigma^+ = v_r - c_r$이다. $E_\infty$의 점 $(x, t)$에서, $t > 0$이고 $\sigma^-t < x < \sigma^+t$이면
     $$
     \begin{aligned}
     h &= \frac{(w - x/t)^2}{9g}, \\
     v &= \frac{w + 2x/t}{3}
     \end{aligned}
     $$
     인 상태, $x \le \sigma^-t$이고 $(x, t) \ne (0, 0)$이면 $u_l$, 나머지 점에서 $u_r$인 함수는 허용되는 약한 해이다. 이것을 $u_l$에서 $u_r$로 가는 **1-희박파**라 한다. $(0, 0)$ 밖에서 연속이고, $t > 0$이면 $\sigma^-t \le x \le \sigma^+t$에서 $h$는 $x$에 대하여 순감소한다.
   - (ii) $u_r \in O_+$이고 $0 \le h_l < h_r$이며, $h_l > 0$이면 $v_l - 2c_l = v_r - 2c_r$이라 하자. $w = v_r - 2c_r$로 두고 $\sigma^- = w + 3\sqrt{gh_l}$, $\sigma^+ = v_r + c_r$이라 하면 $\sigma^- < \sigma^+$이고, 가운데의 식을
     $$
     \begin{aligned}
     h &= \frac{(x/t - w)^2}{9g}, \\
     v &= \frac{w + 2x/t}{3}
     \end{aligned}
     $$
     로 바꾼 같은 꼴의 함수는 허용되는 약한 해이다. 이것을 **2-희박파**라 한다. $h$는 가운데에서 순증가한다.
   - (iii) (부채꼴의 해는 이 둘뿐이다) $I$가 열린구간이고 $U : I \to O_+$가 연속미분가능하며 모든 $\xi \in I$에서 $U'(\xi) \ne 0$이라 하자. $\{(x, t) : t > 0,\ x/t \in I\}$에서 값이 $U(x/t)$인 함수가 얕은 물 방정식의 고전적 해이면, 실수 $w$가 있어 모든 $\xi \in I$에서 $U(\xi)$의 깊이와 속도가
     $$
     \begin{aligned}
     h &= \frac{(w - \xi)^2}{9g}, \\
     v &= \frac{w + 2\xi}{3}
     \end{aligned}
     $$
     이고, $I$ 전체에서 $\xi < w$이거나 $I$ 전체에서 $w < \xi$이다. 앞의 경우에는 $v + 2c = w$이고 $v - c = \xi$이며, 뒤의 경우에는 $v - 2c = w$이고 $v + c = \xi$이다.

**허용되는 파.** $u_l, u_r \in O_+$일 때 $u_l$에서 $u_r$로 가는 **허용되는 1-파**는 $u_l = u_r$일 때의 상수함수, $h_l < h_r$인 1-충격파, $h_r > 0$인 1-희박파를 모두 이르는 말이다. **허용되는 2-파**는 상수함수, $h_l > h_r$인 2-충격파, $h_l > 0$인 2-희박파이다. 충격파에서는 $\sigma^- = \sigma^+ = s$로 두고, 상수함수의 1-파에서는 $\sigma^- = \sigma^+ = v_l - c_l$, 2-파에서는 $\sigma^- = \sigma^+ = v_l + c_l$로 둔다. 파는 $x < \sigma^-t$에서 $u_l$, $x > \sigma^+t$에서 $u_r$이다.
:::

:::english
$g > 0$, the sets of states $O_+$ and $O_0$, the flux function $F$, the energy $\eta_E$ and its flux $q_E$, the dry state $(0, 0)$, admissible weak solutions and the energy loss rate are as in the entry on the shallow water equations. $u_l = (h_l, h_lv_l)$ and $u_r = (h_r, h_rv_r)$ are two states; for a state with $h > 0$, $v$ is its velocity and $c = \sqrt{gh}$. Subscripts tell which state is meant. The **step** of speed $s$ is the function on $E_\infty$ equal to $u_l$ for $x < st$ and $u_r$ for $x \ge st$.

**Shocks.** If $u_l, u_r \in O_+$, $u_l \ne u_r$ and the step of speed $s$ is a weak solution of the shallow water equations, it is called a **shock** of speed $s$ from $u_l$ to $u_r$. The number $\mathsf{m} = h_l(v_l - s)$ is called the **amount of water crossing** the shock. It is a **1-shock** if $\mathsf{m} > 0$ and a **2-shock** if $\mathsf{m} < 0$.

1. (Equations of a shock)
   - (i) For a shock $h_l \ne h_r$, $\mathsf{m} \ne 0$ and
     $$
     \begin{aligned}
     \mathsf{m} &= h_l(v_l - s) \\
     &= h_r(v_r - s), \\
     \mathsf{m}^2 &= \tfrac{1}{2}g\,h_lh_r(h_l + h_r).
     \end{aligned}
     $$
   - (ii) Let $h_l \ne h_r$. The step of speed $s$ is a 1-shock exactly when
     $$
     \begin{aligned}
     &v_r - v_l = -(h_r - h_l) \\
     &\qquad \cdot \sqrt{\frac{g(h_l + h_r)}{2h_lh_r}}, \\
     &s = v_l - \sqrt{\frac{g\,h_r(h_l + h_r)}{2h_l}} \\
     &\phantom{s} = v_r - \sqrt{\frac{g\,h_l(h_l + h_r)}{2h_r}},
     \end{aligned}
     $$
     and a 2-shock exactly when the same holds with the sign in front of every square root reversed.
2. (Energy) The energy loss rate of a shock is
   $$
   \frac{g\,\mathsf{m}\,(h_r - h_l)^3}{4h_lh_r}.
   $$
   Hence a shock is an admissible weak solution exactly when $h_l < h_r$ for a 1-shock, and exactly when $h_l > h_r$ for a 2-shock.
3. (Lax condition) For a 1-shock the following three are equivalent: $h_l < h_r$, $s < v_l - c_l$, $v_r - c_r < s$. For a 2-shock the following three are equivalent: $h_l > h_r$, $s < v_l + c_l$, $v_r + c_r < s$. Moreover $s < v_l$ and $s < v_r$ for a 1-shock, and $v_l < s$ and $v_r < s$ for a 2-shock.
4. (Rarefactions)
   - (i) Let $u_l \in O_+$ and $0 \le h_r < h_l$, with $v_r + 2c_r = v_l + 2c_l$ if $h_r > 0$. Put $w = v_l + 2c_l$, $\sigma^- = v_l - c_l$ and $\sigma^+ = w - 3\sqrt{gh_r}$. Then $\sigma^- < \sigma^+$, and $\sigma^+ = v_r - c_r$ if $h_r > 0$. The function on $E_\infty$ whose value at $(x, t)$ is the state with
     $$
     \begin{aligned}
     h &= \frac{(w - x/t)^2}{9g}, \\
     v &= \frac{w + 2x/t}{3}
     \end{aligned}
     $$
     if $t > 0$ and $\sigma^-t < x < \sigma^+t$, is $u_l$ if $x \le \sigma^-t$ and $(x, t) \ne (0, 0)$, and is $u_r$ at the remaining points, is an admissible weak solution. It is called the **1-rarefaction** from $u_l$ to $u_r$. It is continuous off $(0, 0)$, and $h$ is strictly decreasing in $x$ on $\sigma^-t \le x \le \sigma^+t$ for each $t > 0$.
   - (ii) Let $u_r \in O_+$ and $0 \le h_l < h_r$, with $v_l - 2c_l = v_r - 2c_r$ if $h_l > 0$. Put $w = v_r - 2c_r$, $\sigma^- = w + 3\sqrt{gh_l}$ and $\sigma^+ = v_r + c_r$. Then $\sigma^- < \sigma^+$, and the function of the same form with the middle formula replaced by
     $$
     \begin{aligned}
     h &= \frac{(x/t - w)^2}{9g}, \\
     v &= \frac{w + 2x/t}{3}
     \end{aligned}
     $$
     is an admissible weak solution. It is called the **2-rarefaction**. In the middle $h$ is strictly increasing.
   - (iii) (These are the only fans) Let $I$ be an open interval and $U : I \to O_+$ continuously differentiable with $U'(\xi) \ne 0$ for all $\xi \in I$. If the function with value $U(x/t)$ on $\{(x, t) : t > 0,\ x/t \in I\}$ is a classical solution of the shallow water equations, there is a real $w$ such that for all $\xi \in I$ the depth and velocity of $U(\xi)$ are
     $$
     \begin{aligned}
     h &= \frac{(w - \xi)^2}{9g}, \\
     v &= \frac{w + 2\xi}{3},
     \end{aligned}
     $$
     and either $\xi < w$ on all of $I$ or $w < \xi$ on all of $I$. In the first case $v + 2c = w$ and $v - c = \xi$; in the second $v - 2c = w$ and $v + c = \xi$.

**Admissible waves.** For $u_l, u_r \in O_+$ an **admissible 1-wave** from $u_l$ to $u_r$ means the constant function when $u_l = u_r$, a 1-shock with $h_l < h_r$, or a 1-rarefaction with $h_r > 0$. An **admissible 2-wave** is the constant function, a 2-shock with $h_l > h_r$, or a 2-rarefaction with $h_l > 0$. For a shock put $\sigma^- = \sigma^+ = s$; for the constant function put $\sigma^- = \sigma^+ = v_l - c_l$ as a 1-wave and $\sigma^- = \sigma^+ = v_l + c_l$ as a 2-wave. The wave equals $u_l$ for $x < \sigma^-t$ and $u_r$ for $x > \sigma^+t$.
:::

## 직관

충격파와 함께 움직이는 사람에게는 물벽이 멈춰 있고 물이 그 속을 지나갑니다. 지나가는 물의 양 $\mathsf{m}$은 벽의 앞뒤에서 같습니다. $\mathsf{m} > 0$이면 물이 왼쪽에서 오른쪽으로 지나가고, 이때 벽은 물에 대하여 왼쪽으로 움직입니다. 물결의 종류로는 $v - c$ 쪽입니다. $\mathsf{m} < 0$이면 반대입니다.

(2)는 어느 벽이 진짜인지 가립니다. 물은 얕은 쪽으로 들어와 깊은 쪽으로 나가야 합니다. 벽에서 볼 때 빠르고 얕은 물이 느리고 깊은 물로 바뀌면서 소용돌이로 에너지를 잃습니다. 손실률이 깊이 차의 세제곱이므로 낮은 벽은 거의 에너지를 잃지 않습니다. 거꾸로 깊고 느린 물이 저절로 얕고 빨라지는 벽은 에너지가 생겨야 하므로 버립니다. 물이 지나가며 얕아지는 일은 벽 대신 부채가 맡습니다.

부채는 수문을 단번에 열었을 때 물이 퍼지는 모양입니다. 시각 $t$의 그림을 가로로 $t$배 줄이면 늘 같은 그림입니다. 1-희박파에서는 [[shallow-water-equations|얕은 물 방정식]]의 리만 불변량 $v + 2c$가 부채 전체에서 같습니다. 그 점을 지나는 특성 속도가 $v - c = x/t$라는 식과 함께 풀면 $c$와 $v$가 $x/t$의 일차식이 됩니다. 깊이는 그 제곱이므로 물의 표면은 포물선입니다.

(3)의 랙스 조건은 벽의 양쪽에서 같은 종류의 특성곡선이 벽으로 들어온다는 말입니다. 에너지로 정한 조건과 특성곡선으로 정한 조건이 여기서는 일치합니다.

## 증명

:::idea
충격파와 함께 움직이며 재는 속도 $v - s$를 쓰면 두 도약 조건이 짧아진다. 첫째는 $h(v - s)$가 양쪽에서 같다는 것이고, 둘째는 $\mathsf{m}v + gh^2/2$가 같다는 것이다. 희박파는 직접 대입하고, (iii)은 $U'$이 야코비 행렬의 고유벡터이고 $\xi$가 고윳값이라는 것에서 나온다.
:::

:::hint
첫째 조건에서 $v_r - v_l = \mathsf{m}(1/h_r - 1/h_l)$이다. 이것을 둘째에 넣는다.
:::

:::hint
에너지 손실률은 $\mathsf{m}\bigl(\frac{1}{2}(v_l - s)^2 + gh_l - \frac{1}{2}(v_r - s)^2 - gh_r\bigr)$과 같다.
:::

:::proof
"물 (1)"은 [[shallow-water-equations|얕은 물 방정식]]의 번호이다.

**(1).** 계단은 직선 $x = st$를 $Z$로 하여 물 (6)의 가정을 만족하고, 직선 밖에서 상수이다. [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 (2)에 의해 약한 해인 것은 정확히
$$
\begin{aligned}
s(h_r - h_l) &= h_rv_r - h_lv_l, \\
s(h_rv_r - h_lv_l) &= h_rv_r^2 + \tfrac{1}{2}gh_r^2 \\
&\quad - h_lv_l^2 - \tfrac{1}{2}gh_l^2
\end{aligned}
$$
일 때이다. 첫째 식은 $h_l(v_l - s) = h_r(v_r - s)$와 같다. 이 값을 $\mathsf{m}$이라 하면 둘째 식은 $\mathsf{m}v_l + \frac{1}{2}gh_l^2 = \mathsf{m}v_r + \frac{1}{2}gh_r^2$, 곧
$$
\mathsf{m}(v_r - v_l) = -\tfrac{1}{2}g(h_r - h_l)(h_r + h_l)
$$
과 같다. 첫째 식에서 $v_l = s + \mathsf{m}/h_l$, $v_r = s + \mathsf{m}/h_r$이므로
$$
v_r - v_l = -\mathsf{m}\,\frac{h_r - h_l}{h_lh_r}
$$
이다. 충격파이면 $u_l \ne u_r$이므로 $h_l \ne h_r$이다. 깊이가 같으면 방금의 식에서 속도도 같기 때문이다. 두 식에서 $h_r - h_l$을 나누면 $\mathsf{m}^2 = \frac{1}{2}gh_lh_r(h_l + h_r) > 0$이다. 이것이 (i)이다.

(ii) 1-충격파이면 $\mathsf{m}$은 이 식의 양의 제곱근이고, 위의 $v_r - v_l$의 식과 $s = v_l - \mathsf{m}/h_l = v_r - \mathsf{m}/h_r$에 넣으면 진술의 식이다. 거꾸로 진술의 식이 성립하면 $\mathsf{m} = \sqrt{gh_lh_r(h_l + h_r)/2}$에 대하여 $h_l(v_l - s) = h_r(v_r - s) = \mathsf{m}$이고 $\mathsf{m}(v_r - v_l) = -\frac{1}{2}g(h_r - h_l)(h_l + h_r)$이므로 두 도약 조건이 성립하고, $\mathsf{m} > 0$이다. 2-충격파에서는 음의 제곱근을 쓴다.

**(2).** 움직이며 잰 속도를 $a_l = v_l - s$, $a_r = v_r - s$라 하자. $h > 0$인 상태와 $a = v - s$에 대하여
$$
\begin{aligned}
&q_E - s\,\eta_E = h a\Bigl(\frac{v^2}{2} + gh\Bigr) + \frac{s\,gh^2}{2}
\end{aligned}
$$
이다. $v = a + s$를 넣으면 이것은
$$
\begin{aligned}
&ha\Bigl(\frac{a^2}{2} + gh\Bigr) \\
&\quad + s\Bigl(ha \cdot a + \frac{gh^2}{2}\Bigr) + \frac{s^2}{2}ha
\end{aligned}
$$
이다. $ha$는 양쪽에서 $\mathsf{m}$으로 같고, $ha^2 + gh^2/2 = \mathsf{m}v + gh^2/2 - \mathsf{m}s$도 (1)의 증명에서 양쪽이 같다. 그래서 손실률, 곧 $q_E - s\,\eta_E$의 왼쪽 값에서 오른쪽 값을 뺀 것은
$$
\mathsf{m}\Bigl(\frac{a_l^2 - a_r^2}{2} + g(h_l - h_r)\Bigr)
$$
이다. $a_l = \mathsf{m}/h_l$, $a_r = \mathsf{m}/h_r$과 (1)의 (i)에 의해
$$
\begin{aligned}
\frac{a_l^2 - a_r^2}{2} &= \frac{\mathsf{m}^2(h_r^2 - h_l^2)}{2h_l^2h_r^2} \\
&= \frac{g(h_l + h_r)^2(h_r - h_l)}{4h_lh_r}
\end{aligned}
$$
이므로 괄호 안은
$$
\begin{aligned}
&\frac{g(h_r - h_l)}{4h_lh_r}\bigl((h_l + h_r)^2 - 4h_lh_r\bigr) \\
&\quad = \frac{g(h_r - h_l)^3}{4h_lh_r}
\end{aligned}
$$
이다. 계단은 물 (6)에 의해, 이 값이 $0$ 이상일 때 그리고 그때만 허용된다. $h_l \ne h_r$이므로 $0$은 아니고, 부호는 $\mathsf{m}(h_r - h_l)$의 부호이다.

**(3).** 1-충격파에서 (1)의 (ii)에 의해 $s < v_l - c_l$은 $h_r(h_l + h_r) > 2h_l^2$, 곧 $(h_r - h_l)(h_r + 2h_l) > 0$과 같으므로 $h_l < h_r$과 같다. $v_r - c_r < s$는 $h_l(h_l + h_r) < 2h_r^2$, 곧 $(h_l - h_r)(h_l + 2h_r) < 0$과 같으므로 역시 $h_l < h_r$과 같다. 2-충격파에서는 $s = v_l + \sqrt{gh_r(h_l + h_r)/(2h_l)} = v_r + \sqrt{gh_l(h_l + h_r)/(2h_r)}$이므로 $s < v_l + c_l$은 $(h_r - h_l)(h_r + 2h_l) < 0$과, $v_r + c_r < s$는 $(h_l - h_r)(h_l + 2h_r) > 0$과 같고, 둘 다 $h_l > h_r$과 같다. 마지막 문장은 $v_l - s = \mathsf{m}/h_l$, $v_r - s = \mathsf{m}/h_r$의 부호이다.

**(4)의 (iii).** $u(x, t) = U(x/t)$이고 $\xi = x/t$이면 $\partial_2u = -(\xi/t)U'(\xi)$, $\partial_1(F(u)) = (1/t)F'(U(\xi))U'(\xi)$이므로, 방정식은
$$
F'(U(\xi))\,U'(\xi) = \xi\,U'(\xi)
$$
이다. $U'(\xi) \ne 0$이므로 $\xi$는 고윳값이고, 물 (1)에 의해 $\xi = v - c$이거나 $\xi = v + c$이며 $U'(\xi)$는 $(1, \xi)$의 실수배이다($F'(U(\xi))$의 고윳값이 서로 달라 고유공간이 일차원이다). $v(\xi) - \xi$는 연속이고 값이 $\pm c(\xi) \ne 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $I$에서 부호가 일정하다. 곧 $I$ 전체에서 $v - c = \xi$이거나 $I$ 전체에서 $v + c = \xi$이다. $U = (h, hv)$이므로 $(hv)' = \xi h'$, 곧 $hv' = (\xi - v)h'$이다. 앞의 경우 $hv' = -ch'$이고 $2c\,c' = gh'$이므로 $v' = -(c/h)h' = -(g/c)h' = -(2c)'$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $v + 2c$는 상수 $w$이다. $v - c = \xi$와 연립하면 $c = (w - \xi)/3 > 0$, $v = (w + 2\xi)/3$이다. 뒤의 경우에는 같은 계산으로 $v - 2c = w$이고 $c = (\xi - w)/3 > 0$, $v = (w + 2\xi)/3$이다. $h = c^2/g$이므로 진술의 식이 된다.

**(4)의 (i).** $v_l = w - 2c_l$이므로 $\sigma^- = w - 3c_l < w - 3\sqrt{gh_r} = \sigma^+$이다. $h_r > 0$이면 $v_r - c_r = w - 3c_r = \sigma^+$이다. $\xi = x/t$가 $\sigma^- < \xi < \sigma^+$이면 $w - \xi > 3\sqrt{gh_r} \ge 0$이다. 가운데의 식에서 $c = (w - \xi)/3$이고 $v + 2c = w$, $v - c = \xi$이다. 먼저 이것이 고전적 해인 것을 본다. $\partial_2\xi = -\xi/t$, $\partial_1\xi = 1/t$이므로
$$
\begin{aligned}
&\partial_2v + v\,\partial_1v + g\,\partial_1h \\
&\quad = \frac{1}{t}\Bigl(\frac{2}{3}(v - \xi) - \frac{2c}{3}\Bigr) = 0, \\
&\partial_2h + v\,\partial_1h + h\,\partial_1v \\
&\quad = \frac{1}{gt}\Bigl(-\frac{2c}{3}(v - \xi) + \frac{2c^2}{3}\Bigr) = 0
\end{aligned}
$$
이다($gh = c^2$이므로 $g\,\partial_1h = 2c\,\partial_1c = -2c/(3t)$). 물 (4)에 의해 고전적 해이다. $\xi = \sigma^-$에서 식의 값은 $c = c_l$, $v = v_l$이고, $\xi = \sigma^+$에서는 $c = \sqrt{gh_r}$이며 $h_r > 0$이면 $v = w - 2c_r = v_r$이다. $h_r = 0$이면 $(h, hv) = (0, 0)$이다. 그래서 함수는 $(0, 0)$ 밖에서 연속이다. $h$는 $x$에 대하여 순감소한다.

$Z$를 $t \ge 0$에서의 두 반직선 $x = \sigma^-t$, $x = \sigma^+t$의 합집합이라 하자. 두 반직선은 $(0, 0)$에서만 만나므로 랭킨–위고니오 조건 항목의 (1)의 (ii)에 의해 함수는 $Z$ 밖에서 조각마다 매끄럽다. 가운데에서 $|v| \le \max(|v_l|, |w|)$이므로($v$는 $\xi$의 일차식이고 $\xi = \sigma^-$에서 $v_l$, $\xi = w$에서 $w$이며 $\sigma^+ \le w$이다) 속도가 유계이다. 가운데와 왼쪽에서는 $h > 0$이고, 오른쪽에서는 $h_r > 0$이거나 상태가 $(0, 0)$으로 일정하다. $Z$ 밖에서 방정식이 성립하고 $Z$의 점에서 도약이 $0$이므로 물 (6)에 의해 허용되는 약한 해이다.

**(4)의 (ii).** $u_r$을 뒤집은 상태 $(h_r, -h_rv_r)$을 왼쪽, $u_l$을 뒤집은 상태를 오른쪽으로 하는 (i)의 해를 물 (7)로 뒤집는다. (i)의 $w$는 $-v_r + 2c_r$, 곧 진술의 $w$의 부호를 바꾼 것이고, $x$를 $-x$로, $v$를 $-v$로 바꾸면 가운데의 식은 진술의 식이 된다. 끝의 빠르기 $-v_r - c_r$, $-w - 3\sqrt{gh_l}$은 부호를 바꾸고 순서를 바꾸면 $\sigma^+$, $\sigma^-$이다. 두 반직선 위의 점에서는 값이 연속으로 이어지고, $(0, 0)$에서의 값은 허용되는 약한 해인지에 영향을 주지 않는다(물 (6)의 두 조건에 나오지 않는다).
:::

## 예시와 반례

:::example[잔잔한 물로 밀려드는 물벽]
$g = 10$이고 오른쪽은 깊이 $1$로 멈추어 있으며 왼쪽은 깊이 $2$라 합시다. 2-충격파로 이으려면 왼쪽의 속도가 얼마여야 할까요? (1)의 (ii)에서 부호를 바꾼 식에 넣으면
$$
\begin{aligned}
0 - v_l &= (1 - 2)\sqrt{\frac{10 \cdot 3}{2 \cdot 2}} \\
&= -\sqrt{7.5}
\end{aligned}
$$
이므로 $v_l = \sqrt{7.5} \approx 2.739$입니다. 빠르기는 $s = 0 + \sqrt{10 \cdot 2 \cdot 3/2} = \sqrt{30} \approx 5.477$입니다. 잔잔한 물의 물결의 빠르기 $\sqrt{10} \approx 3.162$보다 빠르므로 앞쪽의 물은 벽이 올 때까지 아무것도 모릅니다. 뒤에서는 $v_l + c_l \approx 7.211$이 $s$보다 커서 뒤의 물결이 벽을 따라잡아 받쳐 줍니다.
:::

:::example[오른쪽으로 빠져나가는 물]
$g = 1$이고 왼쪽 상태가 $h_l = 1$, $v_l = 0$이라 합시다. $w = 2$입니다. 오른쪽의 깊이가 $\frac{1}{4}$인 상태로 1-희박파로 가려면 $v_r = 2 - 2 \cdot \frac{1}{2} = 1$이어야 합니다. 부채는 $-t \le x \le \frac{t}{2}$이고 그 안에서 $h = (2 - x/t)^2/9$, $v = (2 + 2x/t)/3$입니다. 오른쪽 끝 $x = \frac{t}{2}$에서 $h = \frac{1}{4}$, $v = 1$로 맞습니다.
:::

:::counterexample[에너지가 생기는 벽]
위의 물벽에서 두 상태를 바꾸어 왼쪽을 깊이 $1$, 오른쪽을 깊이 $2$로 두고 2-충격파로 이어 봅시다. $v_l = 0$이면 $v_r = \sqrt{7.5}$, $s = \sqrt{10 \cdot 2 \cdot 3/2} = \sqrt{30}$입니다. 물과 운동량의 식은 맞으므로 약한 해입니다. 그러나 $\mathsf{m} = -\sqrt{30}$, $h_r - h_l = 1$이므로 손실률은 $-\frac{10\sqrt{30}}{8}$로 음수이고 허용되지 않습니다. 이 두 깊이를 오른쪽으로 가는 파로 이으려면 2-희박파를 쓰고, 그때는 $v_r = 2(\sqrt{20} - \sqrt{10}) \approx 2.620$이어야 합니다.
:::

## 확인 질문

:::check[물이 있는 상태와 마른 상태를 충격파 하나로 이을 수 있는가?]
이을 수 없습니다. $h_l > 0$이고 오른쪽이 $(0, 0)$이면 도약 조건은 $sh_l = h_lv_l$과 $sh_lv_l = h_lv_l^2 + \frac{1}{2}gh_l^2$입니다. 첫째에서 $s = v_l$이고, 둘째에 넣으면 $gh_l^2 = 0$이 되어 모순입니다. 마른 바닥으로 나가는 물은 벽이 아니라 깊이가 $0$으로 줄어드는 부채의 끝으로 나갑니다.
:::

:::check[1-충격파의 빠르기 $s$는 언제나 음수인가?]
아닙니다. $s < v_l$일 뿐입니다. 물이 충분히 빨리 오른쪽으로 흐르면 상류 쪽으로 가려는 벽도 함께 떠내려갑니다. 예를 들어 $g = 1$, $h_l = 1$, $h_r = 2$이면 $s = v_l - \sqrt{3}$이므로 $v_l > \sqrt{3}$일 때 오른쪽으로 움직이고, $v_l = \sqrt{3}$이면 제자리에 서 있습니다.
:::
