---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[얼마나 멀어야 먼 곳인가]
$n = 3$이고 $Y$는 $0$이 아닌 $l$차 구면조화함수, $u(x) = \mathsf{h}_l(kr)Y(\hat{x})$이다($r = \lVert x \rVert$). 방향 $\hat{x}$에서 $r^2|u(x)|^2$이 $r \to \infty$의 극한에 얼마나 가까운지를 본다.

1. $l \ge 1$이고 $Y(\hat{x}) \ne 0$일 때, $r^2|u|^2$이 극한의 $1.01$배 이하이려면 $kr \ge 10\sqrt{\frac{l(l + 1)}{2}}$이어야 함을 보여라.
2. $l = 1, 2, 3$에서 꼭 맞는 $kr$의 경계를 구하라. 매초 $500$번 진동하는 소리($c = 340$ m/s)에서 이 거리는 몇 m인가?
3. $l = 10$인 파동을 $kr = 5$에서 재고 먼 곳의 식 $|u| \approx \frac{|A|}{r}$으로 $|A|$를 계산하면 몇 배나 틀리는가?
:::

:::solution
[[spherical-hankel-functions|구면 한켈 함수]]의 (3)에서 $t = kr$로 쓰면
$$
\begin{aligned}
k^2r^2|u|^2 &= t^2|\mathsf{h}_l(t)|^2\,|Y(\hat{x})|^2 \\
&= |Y(\hat{x})|^2\sum_{j=0}^{l}\frac{c_j}{t^{2j}}
\end{aligned}
$$
이고 $c_0 = 1$이므로 극한은 $|Y(\hat{x})|^2$이다. 합 $\sum_jc_jt^{-2j}$이 극한의 몇 배인지를 나타낸다.

**1.** 점화식에서 $j = 0$으로 두면 $c_1 = \frac{l(l + 1)}{2}$이다. 다른 $c_j$도 양수이므로 합은 $1 + \frac{l(l + 1)}{2t^2}$ 이상이다. 이것이 $1.01$ 이하이려면 $t^2 \ge 100 \cdot \frac{l(l + 1)}{2}$이어야 한다.

**2.** 점화식으로 계수를 구하면 합은 차례로
$$
\begin{gathered}
1 + \frac{1}{t^2}, \\
1 + \frac{3}{t^2} + \frac{9}{t^4}, \\
1 + \frac{6}{t^2} + \frac{45}{t^4} + \frac{225}{t^6}
\end{gathered}
$$
이다. $t$에 대하여 순감소하므로 값이 $1.01$인 $t$가 경계이다. $k = \frac{2\pi \cdot 500}{340} = 9.240$이다.

| $l$ | 1의 한계 | 경계 $kr$ | 거리 |
|---|---|---|---|
| $1$ | $10$ | $10$ | $1.08$ m |
| $2$ | $17.32$ | $17.41$ | $1.88$ m |
| $3$ | $24.49$ | $24.65$ | $2.67$ m |

방향에 따라 복잡하게 바뀌는 파동일수록 더 멀리 가야 먼 곳이다.

**3.** 재는 사람이 얻는 값은 $r|u|$이고 참값은 그 극한이다. 비의 제곱은 $\sum_jc_j5^{-2j}$이고, $l = 10$에서 점화식으로 셈하면 $17763.7$이다. 따라서 $|A|$를 $\sqrt{17763.7} \approx 133$배로 크게 잡는다. 가까이에서 크게 잰 것의 거의 모두가 멀리 가지 않는 몫이다.
:::

:::exercise[뒤로는 소리를 내지 않는 스피커]
$n = 3$이고 $d > 0$이다. 원점에 세기 $1$, $de_3$에 세기 $\alpha \in \mathbb{C}$인 점원을 놓는다. 곧 $u(x) = \Phi_k(x) + \alpha\Phi_k(x - de_3)$이다. $\hat{x}$와 $e_3$ 사이의 각을 $\theta$라 한다.

1. $-e_3$ 방향에서 먼 곳에서의 모양이 $0$이 되는 $\alpha$를 구하고, 그때 $|A|^2$을 $\theta$의 식으로 적어라. 둘째 점원에는 어떤 신호를 넣어야 하는가?
2. 내보내는 유량 $k\int_{\mathbb{S}^2}|A|^2\,d\sigma$를 구하고, 앞쪽 $e_3$ 방향의 $|A|^2$이 모든 방향의 평균의 몇 배인지 구하라.
3. $kd = \frac\pi2$, $0.1$, $\pi$에서 값을 비교하라. 세 경우 가운데 쓸 만한 것은 어느 것인가?
:::

:::solution
**1.** [[far-field-pattern|먼 곳에서의 모양]]의 (3)의 (i)에서
$$
A = \frac{1}{4\pi}\bigl(1 + \alpha e^{-ikd\cos\theta}\bigr)
$$
이다. $\theta = \pi$에서 $0$이려면 $\alpha = -e^{-ikd}$이다. 그러면
$$
\begin{aligned}
|A|^2 &= \frac{1}{16\pi^2}\bigl|1 - e^{-ikd(1 + \cos\theta)}\bigr|^2 \\
&= \frac{1}{4\pi^2}\sin^2\frac{kd(1 + \cos\theta)}{2}
\end{aligned}
$$
이다. 시간 인수가 $e^{-i\sigma t}$이고 $kd = \sigma\frac dc$이므로 $-e^{-ikd}e^{-i\sigma t} = -e^{-i\sigma(t + d/c)}$이다. 부호를 뒤집고 소리가 $d$를 가는 시간만큼 **앞당긴** 신호를 둘째 점원에 넣는다. 이것이 원점까지 오는 데 $\frac dc$가 걸리므로 뒤쪽에서는 첫째 점원의 소리와 꼭 맞게 지워진다.

**2.** [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)에 의해 $\cos\theta$의 함수의 평균은 $[-1, 1]$ 위의 적분의 반이다. $|1 - e^{-is}|^2 = 2 - 2\cos s$이므로 $|A|^2$의 평균은
$$
\begin{aligned}
&\frac{1}{32\pi^2}\int_{-1}^{1}\bigl(2 - 2\cos kd(1 + s)\bigr)\,ds \\
&\quad = \frac{1}{8\pi^2}\Bigl(1 - \frac{\sin 2kd}{2kd}\Bigr)
\end{aligned}
$$
이다. 단위구면의 넓이 $4\pi$를 곱하면 유량은
$$
\frac{k}{2\pi}\Bigl(1 - \frac{\sin 2kd}{2kd}\Bigr)
$$
이다. 점원 하나의 유량은 $\frac{k}{4\pi}$이다. 앞쪽에서는 $|A|^2 = \frac{1}{4\pi^2}\sin^2kd$이므로 평균과의 비는
$$
\frac{2\sin^2kd}{1 - \frac{\sin 2kd}{2kd}}
$$
이다.

**3.** 위의 식에 넣으면 다음과 같다.

| $kd$ | 점원 하나와 견준 유량 | 앞쪽과 평균의 비 |
|---|---|---|
| $\frac\pi2$ | $2$ | $2$ |
| $0.1$ | $0.0133$ | $2.996$ |
| $\pi$ | $2$ | $0$ |

$kd = \frac\pi2$가 쓸 만하다. 두 점원의 거리가 파장의 $\frac14$이다. $kd$가 작으면 방향은 더 잘 가려지지만(비의 극한은 $3$이다) 두 점원이 서로 거의 지워 소리가 아주 작다. $kd = \pi$이면 앞쪽에서도 $0$이다. 뒤쪽을 지우는 조건은 어느 $k$에서나 만족시킬 수 있지만 앞쪽까지 지워지는 것은 따로 확인해야 한다.
:::

:::exercise[방사하는가, 무엇으로 아는가]
$k > 0$이고 (라) 말고는 $n = 3$이다. 다음 함수가 방사하는 해인지 정하고, 어느 정리로 알았는지 적어라.

- (가) $\Bigl(1 + \dfrac{i}{kr}\Bigr)\dfrac{e^{ikr}}{r}\,\hat{x}_3$
- (나) $\lVert x \rVert > 1$에서 정해진, 영함수가 아닌 실수값 해
- (다) $\dfrac{e^{ikr}}{r^2}$
- (라) $n = 2$에서 $\operatorname{Hk}_0(kr) + \operatorname{J}_0(kr)$
- (마) $a > 0$이고 $\lVert x \rVert > a$에서 정해진 해로서, $x \in \mathbb{R}^3$ 전체의 해와 $\Phi_k$의 합으로 적히고 방사하는 것
:::

:::solution
**(가)** 방사한다. $\mathsf{h}_1(t) = -\frac{(t + i)e^{it}}{t^2}$이므로 이 함수는 $-k\,\mathsf{h}_1(kr)\hat{x}_3$이다. $\hat{x}_3$은 $1$차 구면조화함수이므로 [[radiation-condition|방사 조건]]의 (2)의 (ii)를 쓴다. 인수 $1 + \frac{i}{kr}$가 없는 $\frac{e^{ikr}}{r}\hat{x}_3$은 방정식을 만족하지 않는다.

**(나)** 방사하지 않는다. 방사한다면 $u = \overline{u}$이므로 방사 조건의 (3)의 (i)에서 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0$이고, [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (1)에 의해 $u = 0$이다.

**(다)** 해가 아니므로 방사하는 해도 아니다. $n = 3$에서 $r$만의 함수 $v$의 라플라시안은 $\frac1r(rv)''$이므로
$$
\operatorname{lap}v + k^2v = \Bigl(-\frac{2ik}{r^3} + \frac{2}{r^4}\Bigr)e^{ikr}
$$
이고 이것은 $0$이 아니다. 계산하지 않고도 안다. $\int_{\lVert x \rVert = r}|v|^2\,d\sigma = \frac{4\pi}{r^2} \to 0$이므로 $v$가 해라면 렐리히 보조정리의 (1)에 의해 $0$이어야 한다. 어떤 해도 이렇게 빨리 줄어들 수 없다.

**(라)** 방사하지 않는다. $\operatorname{Hk}_0(kr)$는 방사 조건의 (2)의 (iii)에 의해 방사한다. 합이 방사한다면 차인 $\operatorname{J}_0(kr)$도 방사한다. 이것은 실수값이고 영함수가 아닌데, (나)의 논법은 $n = 2$에서도 통하므로 모순이다.

**(마)** $\Phi_k$뿐이다. $u = v + \Phi_k$이고 $v$가 $\mathbb{R}^3$의 해라 하자. $u$와 $\Phi_k$가 방사하므로 $v = u - \Phi_k$도 방사하고, [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (3)에 의해 $v = 0$이다. 점원 하나의 둘레에서 일어나는 일이 정해지면 방사하는 파동은 하나뿐이다.
:::

:::exercise[소리를 지우는 껍질]
$n = 3$이다. $\lVert x \rVert < 1$에서 원천이 $1$이고, 그 둘레의 껍질 $1 < \lVert x \rVert < 2$에 세기가 $-\gamma$인 원천을 두어 밖의 소리를 지우려 한다. 곧 $f$는 $B(0, 1)$에서 $1$, 껍질에서 $-\gamma$이다($\gamma$는 상수). $I(s) = \sin s - s\cos s$로 쓴다.

1. 먼 곳에서의 모양이 $0$이 되는 $\gamma$를 $I$로 적어라. $k \to 0$일 때의 극한은 얼마이고 무엇을 뜻하는가?
2. $k = 1$에서 $\gamma$를 구하고, $\lVert x \rVert \ge 2$에서 소리가 정확히 $0$임을 설명하라. 원점에서의 값도 구하라.
3. 2의 $\gamma$를 그대로 두고 $k$를 $0.5$, $1.1$, $1.5$, $2$로 바꾸면 밖의 소리는 껍질이 없을 때의 몇 배인가?
:::

:::solution
**1.** $f$는 경계를 빼면 $(1 + \gamma)$를 곱한 $B(0, 1)$의 고른 원천에서 $\gamma$를 곱한 $B(0, 2)$의 고른 원천을 뺀 것이다. 반지름이 $a$인 공의 고른 원천 $1$에서는 [[outgoing-volume-potential|밖으로 나가는 부피 퍼텐셜]]의 (4)의 (ii)에 의해 모양이 상수
$$
\frac1k\int_0^as\sin(ks)\,ds = \frac{I(ka)}{k^3}
$$
이므로
$$
A = \frac{(1 + \gamma)I(k) - \gamma I(2k)}{k^3}
$$
이다. 따라서 $I(2k) \ne I(k)$이면
$$
\gamma = \frac{I(k)}{I(2k) - I(k)}
$$
이다. $s \to 0$일 때 $I(s) = \frac{s^3}{3} - \frac{s^5}{30} + \cdots$이므로 $k \to 0$의 극한은 $\frac{1}{8 - 1} = \frac17$이다. 껍질의 부피는 안쪽 공의 $7$배이므로, 파장이 길면 원천을 모두 더한 것이 $0$이면 된다는 뜻이다.

**2.** $I(1) = 0.30117$, $I(2) = 1.74159$이므로
$$
\gamma = \frac{0.30117}{1.44042} = 0.20908
$$
이다. $\frac17 = 0.14286$보다 크다. 밖으로 나가는 부피 퍼텐셜의 (4)의 (ii)에 의해 두 고른 원천의 파동은 $\lVert x \rVert \ge 2$에서 모두 $\frac{e^{ir}}{r}$의 상수배이고, 계수의 합이 $A = 0$이므로 합은 정확히 $0$이다.

원점에서는 $\Phi_1(y) = \frac{e^{is}}{4\pi s}$($s = \lVert y \rVert$)이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_0^1se^{is}\,ds - \gamma\int_1^2se^{is}\,ds
\end{aligned}
$$
이다. 허수부는 $kA = 0$이다. $\int s\cos s\,ds = \cos s + s\sin s$로 실수부를 구하면
$$
\begin{aligned}
&0.38177 - 0.20908 \cdot 0.02067 \\
&\quad = 0.37745
\end{aligned}
$$
이다. 안에서는 여전히 소리가 난다.

**3.** 껍질이 없으면 모양은 $\frac{I(k)}{k^3}$이므로 비는 $1 + \gamma - \gamma\frac{I(2k)}{I(k)}$이다.

| $k$ | 비 |
|---|---|
| $0.5$ | $-0.341$ |
| $1$ | $0$ |
| $1.1$ | $0.088$ |
| $1.5$ | $0.479$ |
| $2$ | $0.986$ |

진동수가 $10\%$만 달라져도 진폭의 $9\%$쯤이 새어 나오고(에너지로는 $0.8\%$쯤), 두 배이면 거의 줄지 않는다. 지우는 세기는 진동수마다 다시 정해야 한다.
:::

:::exercise[성질이 다른 두 물체가 함께 있을 때]
$n$은 $2$ 또는 $3$이고 $D_1$, $D_2 \subset \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이며 $\overline{D_1} \cap \overline{D_2} = \emptyset$이다. $E = \mathbb{R}^n - (\overline{D_1} \cup \overline{D_2})$는 연결이고 $\nu$는 물체의 바깥쪽을 향한다. $\beta : \partial D_2 \to \mathbb{C}$는 연속이고 $\operatorname{Re}\beta \ge 0$이다. $u$는 $E$에서 두 번 연속미분가능한 방사하는 해이고, $u$와 일계 편도함수는 $\overline{E}$의 연속함수로 넓혀진다.

1. $\partial D_1$에서 $u = 0$, $\partial D_2$에서 $\partial_\nu u = -ik\beta u$이면 $u = 0$임을 보여라.
2. $\partial D_2$의 조건을 $\partial_\nu u = ik\beta u$로 적으면 증명의 어느 줄이 깨지는가?
3. $\partial D_1$에서 $u = g$, $\partial D_2$에서 $\partial_\nu u + ik\beta u = h$인 해가 많아야 하나라는 것을 말하라. 이것으로 해가 있다는 것도 알 수 있는가?
:::

:::solution
**1.** $\overline{D_1} \cup \overline{D_2} \subseteq B(0, R)$인 $R$을 잡고 $G = E \cap B(0, R)$라 하자. $G$의 경계는 매끄럽고, 구면 $\lVert x \rVert = R$과 $\partial D_1$, $\partial D_2$로 되어 있다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)의 (ii)와 (iii)). $G$의 바깥쪽 단위법벡터는 구면에서 $\hat{x}$, 물체의 경계에서 $-\nu$이다. [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (ii)를 $f = 0$으로 쓰면
$$
\begin{aligned}
&\int_{\lVert x \rVert = R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
&\quad = \int_{\partial D_1}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma \\
&\qquad + \int_{\partial D_2}\operatorname{Im}(\overline{u}\,\partial_\nu u)\,d\sigma
\end{aligned}
$$
이다. $\partial D_1$에서는 $u = 0$이므로 첫 적분은 $0$이다. $\partial D_2$에서는
$$
\begin{aligned}
\operatorname{Im}(\overline{u}\,\partial_\nu u) &= \operatorname{Im}(-ik\beta|u|^2) \\
&= -k\operatorname{Re}\beta\,|u|^2 \le 0
\end{aligned}
$$
이다. 따라서 큰 구면을 지나는 유량은 $0$ 이하이다. [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (2)에 의해 멀리에서 $u = 0$이고, $E$가 연결이므로 그 항목의 (3) 뒤에 적힌 말에 의해 $E$ 전체에서 $u = 0$이다.

**2.** 둘째 계산의 부호이다. $\nu$가 물체의 바깥쪽, 곧 파동이 있는 쪽을 향할 때 $\partial_\nu u = ik\beta u$는 $\operatorname{Im}(\overline{u}\,\partial_\nu u) = k\operatorname{Re}\beta\,|u|^2 \ge 0$을 준다. 벽이 에너지를 내놓는 조건이므로 유량이 $0$ 이하라고 말할 수 없다. 실제로 $D_2$가 공 하나뿐일 때 유일성이 깨지는 $\beta$가 있다([[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (4)의 (iv)).

**3.** 두 해의 차는 $g = 0$, $h = 0$인 문제의 해이고 방사하며 같은 매끄러움을 가지므로 1에 의해 $0$이다. 해가 있다는 것은 이것으로 알 수 없다. 많아야 하나라는 말뿐이다. 바깥 문제의 유일성의 (1)과 (2)는 물체 전체가 한 종류의 벽일 때의 것이므로 그대로 인용할 수 없지만, 증명은 벽마다 유량의 부호만 보므로 섞인 경우에도 통한다.
:::

:::exercise[끝없이 넓은 원천]
$n = 3$이고 평면 $x_3 = 0$ 전체가 한 박자로 움직인다. $v(x) = \dfrac{i}{2k}e^{ik|x_3|}$은 $x_3 \ne 0$에서 해이고, 평면을 지날 때 $\partial_3v$가 $-1$만큼 뛴다. 평면에서 양쪽으로 나가는 파동이다.

1. $x_3 > 0$과 $x_3 < 0$에서 모두 에너지가 평면에서 멀어지는 쪽으로 흐르는데도 $v$는 [[radiation-condition|방사 조건]]의 정의에 나오는 극한을 만족하지 않음을 보여라. 방사 조건이 이 파동을 놓치는 까닭은 무엇인가?
2. 평면의 원판 $\lVert y \rVert < L$에만 원천을 두고 축 위의 점 $te_3$($t > 0$)에서
   $$
   u_L = \int_{\lVert y \rVert < L}\Phi_k(te_3 - (y, 0))\,dy
   $$
   를 계산하라. $L \to \infty$일 때 $v(te_3)$으로 가는가?
3. 매질이 소리를 조금 흡수하여 $k$가 $\kappa = k + i\tau$($\tau > 0$)로 바뀌면 2의 극한은 어떻게 되는가? 그다음 $\tau \to 0+$으로 보내면 무엇을 얻는가?
:::

:::solution
**1.** $x_3 > 0$에서 $v$는 $e_3$ 방향의 평면파, $x_3 < 0$에서는 $-e_3$ 방향의 평면파이므로 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (4)의 (i)에 의해 에너지는 평면에서 멀어진다. $\partial_rv = ik|\hat{x}_3|v$이고 $|v| = \frac{1}{2k}$이므로
$$
|\partial_rv - ikv|^2 = \frac14(1 - |\hat{x}_3|)^2
$$
이다. 반지름이 $r$인 구면에서 적분하면([[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6))
$$
\begin{aligned}
&4\pi r^2 \cdot \frac14\int_0^1(1 - s)^2\,ds \\
&\quad = \frac{\pi r^2}{3}
\end{aligned}
$$
이고 $r \to \infty$에서 $\infty$로 간다(평면 $x_3 = 0$ 위에서 $v$는 미분가능하지 않지만, 위의 식의 오른쪽은 거기까지 연속으로 넓혀지므로 그 값으로 적분했다).

방사 조건은 파동이 원점 쪽의 유계인 곳에서 나온다고 보고 $\hat{x}$ 방향으로 나가는지를 묻는다. 여기서는 원천이 끝없이 뻗어 있어서 파동이 $\hat{x}$가 아니라 늘 $\pm e_3$ 방향으로 간다. 그래서 이 단원의 유일성과 먼 곳에서의 모양을 쓸 수 없다.

**2.** $s = \sqrt{t^2 + \lVert y \rVert^2}$이라 하고 $s_L = \sqrt{t^2 + L^2}$으로 쓴다. 평면의 극좌표에서 $\rho\,d\rho = s\,ds$이므로
$$
\begin{aligned}
u_L &= 2\pi\int_t^{s_L}\frac{e^{iks}}{4\pi s}\,s\,ds \\
&= \frac{i}{2k}\bigl(e^{ikt} - e^{iks_L}\bigr)
\end{aligned}
$$
이다. 첫 항이 $v(te_3)$이다. 둘째 항의 크기는 $L$이 아무리 커도 $\frac{1}{2k}$이므로 극한이 없다. $k = t = 1$이면 $|u_L|$은 $0$에 가까운 값과 $1$에 가까운 값 사이를 끝없이 오간다. 가장자리에서 온 소리가 가운데에서 온 소리만큼 크기 때문이다.

**3.** $\operatorname{Im}\kappa \ge 0$이면 $\Phi_\kappa(x) = \frac{e^{i\kappa r}}{4\pi r}$이고 2의 계산이 그대로 통하여
$$
u_L = \frac{i}{2\kappa}\bigl(e^{i\kappa t} - e^{i\kappa s_L}\bigr)
$$
이다. $|e^{i\kappa s_L}| = e^{-\tau s_L} \to 0$이므로 $L \to \infty$의 극한은 $\frac{i}{2\kappa}e^{i\kappa t}$이다. $\tau \to 0+$이면 이것은 $\frac{i}{2k}e^{ikt} = v(te_3)$으로 간다.

두 극한의 순서를 바꾸면 안 된다. 흡수를 먼저 없애면 2로 돌아가 극한이 없다. $k = 1$, $\tau = 0.05$, $t = 1$이면 $L = 10$에서 $-0.551 + 0.530\,i$, $L = 100$에서 $-0.388 + 0.273\,i$이고 극한은 $-0.386 + 0.276\,i$이다. 가장자리의 몫은 [[limiting-absorption-for-the-helmholtz-equation|흡수를 없애는 극한]]에서처럼 지수로 줄어든다. 그 항목의 정리는 원천이 유계인 곳에 있을 때의 것이므로 여기에는 바로 쓸 수 없고, 직접 계산해야 했다.
:::

:::exercise[흡수를 조금 넣어 멀리를 잊을 수 있는가]
$n = 3$, $k = 5$이고 원천은 반지름이 $1$인 공에서 $f = 1$이다. 방사하는 해 $u = \operatorname{VP}_kf$ 대신 흡수가 있는 해 $u_\varepsilon$을 구하려고 한다. 흡수가 있으면 멀리에서 아주 작아지므로 계산할 곳을 유계로 잘라도 될 것이라는 생각이다.

1. [[limiting-absorption-for-the-helmholtz-equation|흡수를 없애는 극한]]의 (2)로 모든 점에서 $|u_\varepsilon - u| \le 10^{-3}$을 보장하는 $\varepsilon$의 범위를 구하라.
2. 그 가운데 가장 큰 $\varepsilon$에서, (1)의 지수함수 $e^{-\tau_\varepsilon(r - 1)}$이 $10^{-3}$ 이하가 되는 거리는 얼마인가? 파장으로는 몇 개인가?
3. 원점에서 $|u_\varepsilon(0) - u(0)|$을 적분으로 적고, $\varepsilon = 0.03$, $1$, $10$에서 구하여 2와 함께 표로 만들어라. 이 방법은 쓸 만한가?
:::

:::solution
**1.** $R = 1$, $M = 1$이므로 (2)의 한계는 $\frac{\varepsilon}{6k} = \frac{\varepsilon}{30}$이다. $\varepsilon \le 0.03$이면 된다.

**2.** $\varepsilon = 0.03$이면 $\tau_\varepsilon = 0.0030000$이고
$$
r - 1 \ge \frac{\ln 1000}{\tau_\varepsilon} = 2302.6
$$
이어야 한다. 파장은 $\frac{2\pi}{5} = 1.2566$이므로 $1832$개이다.

**3.** 원점에서 $\Phi_\kappa$를 적분하면 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해 $u_\varepsilon(0) = \int_0^1se^{i\kappa_\varepsilon s}\,ds$이고, $u(0)$은 $\kappa_\varepsilon$을 $k$로 바꾼 것이다. $u(0) = -0.2204 - 0.0951\,i$이고 크기는 $0.240$이다.

| $\varepsilon$ | $\lvert u_\varepsilon(0) - u(0)\rvert$ | (2)의 한계 | 2의 거리(파장) |
|---|---|---|---|
| $0.03$ | $0.00063$ | $0.001$ | $1832$ |
| $1$ | $0.0203$ | $0.0333$ | $55$ |
| $10$ | $0.141$ | $0.333$ | $5.6$ |

쓸 만하지 않다. 오차는 $\varepsilon$에 비례하고 잘라도 되는 거리는 $\frac1\varepsilon$에 비례한다. 오차를 $10^{-3}$으로 하려면 천 파장이 넘는 곳까지 계산해야 하고, 다섯 파장 남짓에서 자르려면 답이 절반 넘게 틀린다. 흡수를 없애는 극한은 나가는 해가 무엇인지를 말해 주는 정리이지 계산하는 방법이 아니다. 원천과 물체가 있는 곳의 방정식은 그대로 두고 그 바깥에서만 파동을 없애거나, 바깥으로 내보내는 조건을 경계에 거는 방법이 필요하다.
:::
