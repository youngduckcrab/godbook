---
title: 열방정식의 강한 최대 원리
title_en: The Strong Maximum Principle for the Heat Equation
aliases: [열방정식의 양수성, 즉시 퍼지는 열, 디리클레 열핵의 양수성, strong maximum principle for the heat equation, strict positivity of the Dirichlet heat kernel, infinite speed of propagation]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35K05", "35K08"]
level: grad
summary: "연결된 영역에서 0 이상인 열방정식의 해가 안쪽의 한 점에서 어느 시각에 0이면 그 앞의 모든 시각에 어디에서나 0이다. 안쪽에서 최댓값을 얻는 해도 그 앞에서는 상수이다. 그 뒤의 시각은 정해지지 않는다. 공의 디리클레 열핵이 양수라는 것에서 나온다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, connected-space, heat-equation-in-n-variables, heat-kernel-on-rn, error-function-and-step-data, maximum-principle-for-parabolic-equations, integral-on-an-open-set, bounded-domain-with-smooth-boundary, dirichlet-heat-problem-on-a-domain, dirichlet-heat-kernel-of-a-domain, short-time-and-long-time-expansions, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Maximum Principle 절 (heat.tex:967–1060), Laplace Equation 장, Maximum Principle 절의 Theorem [Maximum Principle] (laplace.tex:482–527)"
    checked: original
    note: "출처는 열방정식에서 약한 최대 원리를 증명한다. 라플라스 방정식에서는 연결인 영역의 조화함수가 안쪽에서 최댓값을 얻으면 상수라는 것을 증명하고, (1)과 (2)는 그것에 대응하는 열방정식의 진술이다. 강한 최대 원리의 진술은 널리 알려진 것이고, 공의 디리클레 열핵의 양수성에서 끌어내는 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고 [[connected-space|연결]]이다. 유계가 아니어도 된다. $T > 0$이고, $u : \Omega \times (0, T) \to \mathbb{R}$는 열방정식 $\partial_tu = \operatorname{lap} u$의 [[heat-equation-in-n-variables|해]]이다. $(x_0, t_0) \in \Omega \times (0, T)$이다.

1. (**안쪽의 $0$**) $\Omega \times (0, t_0]$에서 $u \ge 0$이고 $u(x_0, t_0) = 0$이면, $\Omega \times (0, t_0]$에서 $u = 0$이다.
2. (**강한 최대 원리**) $\Omega \times (0, t_0]$의 모든 점에서 $u(x, t) \le u(x_0, t_0)$이면, $\Omega \times (0, t_0]$에서 $u$는 상수이다. 모든 점에서 $u(x, t) \ge u(x_0, t_0)$일 때도 그러하다.
3. (**뒤의 시각은 정해지지 않는다**) $n = 1$, $\Omega = (0, \infty)$라 하자. $\operatorname{erfc}$가 [[error-function-and-step-data|오차함수와 계단 자료]]의 것일 때
   $$
   \begin{aligned}
   &t \le t_0\text{이면} \quad u(x, t) = 0, \\
   &t > t_0\text{이면} \\
   &\quad u(x, t) = \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t - t_0}}\Bigr)
   \end{aligned}
   $$
   는 $(0, \infty) \times \mathbb{R}$에서 열방정식의 해이고 $0$ 이상이다. $t_0$까지는 $0$이고 그 뒤에는 모든 점에서 양수이다.
4. (**공의 열핵은 양수이다**) $B$가 $\mathbb{R}^n$의 열린 공이고 $p_B$가 그 [[dirichlet-heat-kernel-of-a-domain|디리클레 열핵]]이면, 모든 $x, y \in B$와 $t > 0$에서 $p_B(x, y, t) > 0$이다.
5. (**처음에 한 곳만 따뜻해도**) $\Omega$가 유계이고 $u$가 $\overline{\Omega} \times [0, T]$에서 연속인 함수로 늘어난다고 하자. 늘인 것도 $u$로 쓴다. 포물 경계 $\Gamma_T$에서 $u \ge 0$이고 어떤 $x_1 \in \Omega$에서 $u(x_1, 0) > 0$이면, $\Omega \times (0, T)$의 모든 점에서 $u > 0$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty connected open set, not necessarily bounded, let $T > 0$, let $u : \Omega \times (0, T) \to \mathbb{R}$ be a solution of the heat equation, and let $(x_0, t_0) \in \Omega \times (0, T)$.

1. (**Interior zero**) If $u \ge 0$ on $\Omega \times (0, t_0]$ and $u(x_0, t_0) = 0$, then $u = 0$ on $\Omega \times (0, t_0]$.
2. (**Strong maximum principle**) If $u(x, t) \le u(x_0, t_0)$ at every point of $\Omega \times (0, t_0]$, then $u$ is constant on $\Omega \times (0, t_0]$. The same holds if $u(x, t) \ge u(x_0, t_0)$ everywhere.
3. (**Later times are not determined**) Let $n = 1$ and $\Omega = (0, \infty)$. The function equal to $0$ for $t \le t_0$ and to $\operatorname{erfc}\bigl(x/(2\sqrt{t - t_0})\bigr)$ for $t > t_0$ is a nonnegative solution of the heat equation on $(0, \infty) \times \mathbb{R}$. It vanishes up to time $t_0$ and is positive everywhere afterwards.
4. (**The heat kernel of a ball is positive**) If $B$ is an open ball in $\mathbb{R}^n$ and $p_B$ is its Dirichlet heat kernel, then $p_B(x, y, t) > 0$ for all $x, y \in B$ and $t > 0$.
5. (**One warm spot is enough**) Let $\Omega$ be bounded and let $u$ extend continuously to $\overline{\Omega} \times [0, T]$. If $u \ge 0$ on the parabolic boundary $\Gamma_T$ and $u(x_1, 0) > 0$ for some $x_1 \in \Omega$, then $u > 0$ at every point of $\Omega \times (0, T)$.
:::

## 직관

약한 최대 원리는 최고 온도가 처음이나 겉면에서도 나온다고 말할 뿐, 안쪽에서도 같은 온도가 나오는 것을 막지 않습니다. 강한 최대 원리는 그런 일이 생기면 그때까지 온도가 어디서나 같았다고 말합니다. 온도가 $0$ 이상이면, 안쪽의 한 점의 온도는 조금 앞 시각의 둘레의 온도에 양의 무게를 곱해 적분한 것 이상입니다. 그래서 그 점의 온도가 $0$이면 적분에 들어간 온도가 모두 $0$이어야 합니다.

무게가 하나도 빠짐없이 양수라는 것이 요점입니다. 전체 공간의 열핵은 식에서 바로 양수입니다. 겉면을 $0$으로 묶은 공에서는 겉면으로 새는 열이 있어 식만 보아서는 알 수 없습니다. 짧은 시각에는 겉면의 영향이 거의 없으므로 가까운 두 점 사이에서는 양수이고, 먼 두 점은 가까운 점들로 징검다리를 놓아 건넙니다.

시각에는 방향이 있습니다. 지금 $0$이라는 것은 과거만 정합니다. $0$이던 물체의 겉면을 나중에 데우기 시작하면 온도는 그 직후부터 어디서나 양수일 수 있습니다.

## 증명

:::idea
(4)를 먼저 증명합니다. (1)은 안쪽에 공을 잡고 그 공에서 $u$를 디리클레 열핵의 적분과 견주는 것입니다. 적분하는 함수가 어디선가 양수이면 적분도 양수이므로 $u(x_0, t_0) = 0$에 어긋납니다. 공 하나에서 얻은 결론은 연결성으로 $\Omega$ 전체에 퍼집니다.
:::

:::hint
(4)에서는 $x$와 $y$를 잇는 선분을 잘게 나누고 시각도 같은 수로 나눕니다. 반군 성질 $p_B(x, y, s + t) = \int_B p_B(x, z, s)p_B(z, y, t)\,dz$로 한 걸음씩 늘려 보세요.
:::

:::hint
(3)에서 $t > t_0$인 쪽의 $x$에 대한 도함수는 열핵의 $-2$배입니다. 열핵은 시공간의 원점을 빼면 어디서나 매끄럽습니다.
:::

:::proof
**4의 증명.** $B = B(p, R)$, $x, y \in B$, $t > 0$이라 하자. $z \in B$에서 겉면까지의 거리를 $\delta(z) = R - \lVert z - p \rVert$로 쓴다. 공의 경계는 매끄러우므로 모든 경계점에서 바깥 공 조건이 성립한다([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (4), (5)의 (i)). [[short-time-and-long-time-expansions|짧은 시간과 긴 시간의 전개]]의 (1)에 의해 $0 < \tau \le \frac{\delta(z)^2}{2n}$이면 모든 $w \in B$에서
$$
\begin{aligned}
&p_B(w, z, \tau) \\
&\ \ge (4\pi\tau)^{-n/2}\bigl(e^{-\lVert w - z \rVert^2/(4\tau)} \\
&\qquad\qquad\quad - e^{-\delta(z)^2/(4\tau)}\bigr)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\lVert w - z \rVert < \delta(z),\ 0 < \tau \le \tfrac{\delta(z)^2}{2n} \\
&\quad \text{이면 } p_B(w, z, \tau) > 0 \qquad (\ast)
\end{aligned}
$$
이다.

$\delta_0 = \min\{\delta(x), \delta(y)\}$라 하자. 노름이 볼록이므로 $x$와 $y$를 잇는 선분의 모든 점 $z$에서 $\delta(z) \ge \delta_0$이다. 자연수 $N$을 $h = \frac{1}{N}\lVert x - y \rVert \le \frac{\delta_0}{4}$이고 $\tau = \frac{t}{N} \le \frac{1}{2n}\bigl(\frac{3\delta_0}{4}\bigr)^2$이게 잡고, $z_k = y + \frac{k}{N}(x - y)$, $B_k = B(z_k, \frac{\delta_0}{4})$라 하자. $B_k \subseteq B$이다. $1 \le k \le N$인 모든 $k$와 $w \in B_k$에서 $p_B(w, y, k\tau) > 0$임을 $k$에 대한 귀납법으로 보인다.

$k = 1$이면 $\lVert w - y \rVert < \frac{\delta_0}{4} + h \le \frac{\delta_0}{2} < \delta(y)$이므로 $(\ast)$에서 나온다. $k < N$에서 성립한다고 하고 $w \in B_{k+1}$이라 하자. 디리클레 열핵의 (3)에 의해
$$
\begin{aligned}
&p_B(w, y, (k + 1)\tau) \\
&\ = \int_B p_B(w, z, \tau)\,p_B(z, y, k\tau)\,dz
\end{aligned}
$$
이고, 같은 항목의 (1), (4)에 의해 피적분함수는 연속이고 $0$ 이상이다. $z \in B_k$이면 $\lVert w - z \rVert < \frac{\delta_0}{4} + h + \frac{\delta_0}{4} \le \frac{3\delta_0}{4}$이고 $\delta(z) > \delta_0 - \frac{\delta_0}{4} = \frac{3\delta_0}{4}$이므로 $(\ast)$에 의해 첫째 인수는 양수이고, 귀납 가정에 의해 둘째 인수도 양수이다. 연속이고 $0$ 이상이며 어떤 점에서 양수인 함수의 적분은 양수이다([[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)). $k = N$, $w = x$로 두면 $p_B(x, y, t) > 0$이다.

**1의 증명.** 먼저 다음을 보인다. $x_1 \in \Omega$에서 $u(x_1, t_0) = 0$이고 $r > 0$이며 닫힌 공 $\overline{B} = \{x : \lVert x - x_1 \rVert \le r\}$가 $\Omega$에 포함되면, $B = B(x_1, r)$의 모든 점 $y$와 $0 < s \le t_0$인 모든 $s$에서 $u(y, s) = 0$이다.

$s < t_0$이고 어떤 $y_0 \in B$에서 $u(y_0, s) > 0$이라 하자. $y \in \overline{B}$에서
$$
\begin{aligned}
&\varphi(y) \\
&\ = \min\{u(y, s),\ r - \lVert y - x_1 \rVert\}
\end{aligned}
$$
로 둔다. $\varphi$는 연속이고 $0$ 이상이며 $\partial B$에서 $0$이고 $\varphi(y_0) > 0$이다. $v$를 $\varphi$의 열흐름이라 하자([[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)). $\overline{B} \times [0, t_0 - s]$에서 $v(y, t)$와 $u(y, s + t)$를 견준다. 둘 다 연속이고 안쪽에서 해이며, $t = 0$에서 $v = \varphi \le u(\cdot, s)$, $\partial B$에서 $v = 0 \le u$이다. [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (3)에 의해 $v(y, t) \le u(y, s + t)$이다. 디리클레 열핵의 (2)를 함께 쓰면
$$
\begin{aligned}
0 &= u(x_1, t_0) \ge v(x_1, t_0 - s) \\
&= \int_B p_B(x_1, y, t_0 - s)\varphi(y)\,dy
\end{aligned}
$$
이다. 그러나 피적분함수는 연속이고 $0$ 이상이며 (4)에 의해 $y_0$에서 양수이므로 적분은 양수이다. 모순이다. 따라서 $0 < s < t_0$이면 $B$에서 $u(\cdot, s) = 0$이고, $s \to t_0$으로 보내면 $u(\cdot, t_0) = 0$이다.

이제 $Z = \{x \in \Omega : u(x, t_0) = 0\}$이라 하자. $x_0 \in Z$이고, $u$가 연속이므로 $Z$는 $\Omega$에서 닫힌집합이며, 위에서 보인 것에 의해 $Z$는 열린집합이다. $\Omega$가 연결이므로 $Z = \Omega$이다. 그러면 $\Omega$의 모든 점에서 그 둘레의 닫힌 공에 위의 결론을 쓸 수 있으므로 $\Omega \times (0, t_0]$에서 $u = 0$이다.

**2의 증명.** 상수는 해이므로 $u(x_0, t_0) - u$도 해이고, 첫째 경우의 가정 아래 (1)의 가정을 만족한다. 둘째 경우에는 $u - u(x_0, t_0)$에 (1)을 쓴다.

**3의 증명.** $t_0 = 0$으로 옮겨 생각한다. $H$를 $n = 1$인 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]이라 하고 $x > 0$이라 하자. $t > 0$에서 $u$는 해이고(오차함수와 계단 자료의 (5)), 같은 항목의 (1)에 의해
$$
\begin{aligned}
\partial_1u(x, t) &= -\frac{1}{\sqrt{\pi t}}e^{-x^2/(4t)} \\
&= -2H(x, t)
\end{aligned}
$$
이다. $t \le 0$에서는 $u(\cdot, t) = 0$이고 $H(\cdot, t) = 0$이므로 같은 식이 성립한다. 따라서 $(0, \infty) \times \mathbb{R}$의 모든 점에서 $\partial_1u = -2H$, $\partial_1\partial_1u = -2\partial_1H$이다. $t > 0$이면 $\partial_tu = \partial_1\partial_1u = -2\partial_1H$이고, $t < 0$이면 $\partial_tu = 0 = -2\partial_1H$이다. $t = 0$에서는 오차함수와 계단 자료의 (2)에 의해 $s > 0$일 때
$$
0 \le \frac{u(x, s) - u(x, 0)}{s} \le \frac{1}{s}e^{-x^2/(4s)}
$$
이고 오른쪽은 $s \to 0+$일 때 $0$으로 간다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (7)). $s < 0$이면 이 몫은 $0$이다. 그러므로 $\partial_tu(x, 0) = 0 = -2\partial_1H(x, 0)$이다(열핵의 (6)).

$x \ge \delta > 0$이면 $0 \le u(x, t) \le e^{-\delta^2/(4t)}$($t > 0$)이므로 $u$는 $t = 0$에서도 연속이다. 열핵의 (6)에 의해 $H$와 $\partial_1H$는 $(0, \infty) \times \mathbb{R}$에서 연속이다. 따라서 $u$는 해이다. $\operatorname{erfc}$의 값은 양수이므로 $t > 0$에서 $u > 0$이다.

**5의 증명.** 약한 최대 원리의 (3)을 영함수와 $u$에 쓰면 $\overline{\Omega} \times [0, T]$에서 $u \ge 0$이다. 어떤 $(x_0, t_0) \in \Omega \times (0, T)$에서 $u(x_0, t_0) = 0$이면 (1)에 의해 $\Omega \times (0, t_0]$에서 $u = 0$이고, $t \to 0+$로 보내면 $u(x_1, 0) = 0$이다. 이는 $u(x_1, 0) > 0$에 어긋난다.
:::

## 예시와 반례

:::example[막대의 한 토막만 데웠을 때]
$\Omega = (0, 1)$이고 처음 온도 $f$가 $[\frac{1}{4}, \frac{1}{2}]$ 밖에서는 $0$, 그 안의 어떤 점에서는 양수인 $0$ 이상의 연속함수라 합시다. 두 끝은 $0$으로 묶습니다. (5)에 의해 아무리 짧은 시각 뒤에도 $(0, 1)$의 모든 점에서 온도가 양수입니다. 멀리 떨어진 $x = \frac{9}{10}$에서도 그렇습니다. 다만 그 값은 아주 작습니다. 디리클레 열핵의 (4)에 의해 이 온도는 전체 공간의 열핵으로 계산한 값 이하이고, 그 값은 $\frac{1}{2}\bigl(\frac{1}{4}\max f\bigr)(\pi t)^{-1/2}e^{-(2/5)^2/(4t)}$ 이하입니다.
:::

:::example[두 해는 안쪽에서 닿지 않는다]
$u$와 $v$가 연결인 $\Omega$에서 $\Omega \times (0, T)$의 해이고 $u \le v$라 합시다. 한 점 $(x_0, t_0)$에서 $u(x_0, t_0) = v(x_0, t_0)$이면 $v - u$에 (1)을 써서 $\Omega \times (0, t_0]$에서 $u = v$입니다. 곧 처음부터 같지 않았던 두 해는 안쪽에서 스치듯 닿을 수 없습니다.
:::

:::counterexample[연결이 아니면 성립하지 않는다]
$\Omega = (0, 1) \cup (2, 3)$이고 $u$가 $(0, 1)$에서는 $0$, $(2, 3)$에서는 $1$이라 합시다. $u$는 해이고 $0$ 이상이며 $u(\frac{1}{2}, t_0) = 0$이지만 $\Omega$ 전체에서 $0$은 아닙니다. 떨어진 조각 사이로는 열이 건너가지 않습니다.
:::

:::counterexample[u ≥ 0 을 뺄 수 없다]
$\Omega = (-1, 1)$에서 $u(x, t) = x$는 해이고 모든 시각에 $u(0, t) = 0$입니다. 음수인 값과 양수인 값이 적분에서 지워졌을 뿐이므로 $u$가 영함수라고 할 수 없습니다.
:::

## 확인 질문

:::check[(1)의 결론이 t > t₀ 에서도 성립한다고 말할 수 없는 까닭은 무엇인가?]
비교에 쓴 적분은 $u(x_0, t_0)$을 그 앞 시각의 온도로 아래에서 어림한 것입니다. 뒤의 온도는 들어가지 않습니다. (3)의 해는 $t_0$까지 $0$이다가 왼쪽 끝 $x = 0$이 데워지면서 모든 점에서 양수가 됩니다. $\Omega$의 겉면에서 무슨 일이 있는지를 가정하지 않았으므로 이런 해를 막을 수 없습니다.
:::

:::check[유계인 연결 열린집합에서 겉면의 온도가 늘 0 이고, 닫힌 영역까지 연속인 해가 어느 시각 t₀ > 0 에 안쪽에서 최댓값 M > 0 을 (그때까지의 모든 점 가운데) 얻을 수 있는가?]
없습니다. 얻는다면 (2)에 의해 $\Omega \times (0, t_0]$에서 $u = M$입니다. 그러면 연속에 의해 겉면에서도 $u = M > 0$이어야 하는데 겉면의 온도는 $0$입니다. 그러므로 최고 온도는 처음 시각에만 나옵니다.
:::
