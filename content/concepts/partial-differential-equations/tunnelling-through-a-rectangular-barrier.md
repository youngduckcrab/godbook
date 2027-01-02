---
title: 네모난 장벽과 터널링
title_en: Tunnelling through a Rectangular Barrier
aliases: [터널 효과, 양자 터널링, 직사각형 퍼텐셜 장벽, 사각 장벽, 램자우어 효과, tunnel effect, quantum tunnelling, rectangular potential barrier]
kind: proposition
field: partial-differential-equations
msc: ["81U15", "34L25"]
level: grad
summary: 폭이 a 이고 높이가 V₀ 인 네모난 장벽의 투과 계수를 모든 양의 에너지에서 한 식으로 구한다. 에너지가 높이보다 낮아도 투과 계수는 0 이 아니고 폭에 대해 지수적으로 작아지며, 높으면 장벽의 폭이 반파장의 배수일 때 정확히 1 이 된다.
requires: [scattering-by-a-one-dimensional-potential, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장, Rectangular barrier (pp.29–31), 식 (33)–(48)"
    checked: original
    note: "에너지가 장벽보다 높을 때의 반사 계수와 투과 계수 (45), (46)은 (3)의 식과 같다. 낮을 때는 파수를 허수로 바꾸면 된다고만 적는다. (1)–(3)을 한 식으로 묶은 증명과 (4)의 부등식은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$이고 $V_0$은 $0$이 아닌 실수이며, $0 < x < a$이면 $V(x) = V_0$, 그 밖에서는 $V(x) = 0$이라 하자. $E > 0$이고 $k = \sqrt{2E}$이다. $T$와 $R$는 [[scattering-by-a-one-dimensional-potential|투과 계수와 반사 계수]]이다. $y'' = 2(V_0 - E)y$, $y(0) = 0$, $y'(0) = 1$의 해를 $S$라 하면
$$
T = \frac{1}{1 + \dfrac{V_0^2S(a)^2}{2E}}
$$
이다. 이것을 나누어 쓰면 다음과 같다. $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡사인]]이다.

1. (**터널링**) $0 < E < V_0$이고 $k' = \sqrt{2(V_0 - E)}$이면
   $$
   T = \frac{1}{1 + \dfrac{V_0^2(\sinh(k'a))^2}{4E(V_0 - E)}}
   $$
   이다. 특히 $0 < T < 1$이다.
2. $E = V_0 > 0$이면 $T = \dfrac{1}{1 + \frac12V_0a^2}$이다.
3. (**공명**) $E > V_0$이고 $q = \sqrt{2(E - V_0)}$이면
   $$
   T = \frac{1}{1 + \dfrac{V_0^2(\sin(qa))^2}{4E(E - V_0)}}
   $$
   이다. $V_0 < 0$이어도 된다. $T = 1$인 것은 정확히 $qa$가 $\pi$의 자연수배일 때이다.
4. (두꺼운 장벽) (1)의 가정에서
   $$
   \begin{aligned}
   T &\le \frac{16E(V_0 - E)}{V_0^2} \\
   &\quad \cdot \frac{e^{-2k'a}}{(1 - e^{-2k'a})^2}
   \end{aligned}
   $$
   이고, $E$와 $V_0$을 고정하고 $a \to \infty$로 보내면 $e^{2k'a}T \to \dfrac{16E(V_0 - E)}{V_0^2}$이다.
:::

:::english
Let $a > 0$, $V_0 \ne 0$ real, $V = V_0$ on $(0, a)$ and $V = 0$ elsewhere; $E > 0$, $k = \sqrt{2E}$, and $T$, $R$ the transmission and reflection coefficients. If $S$ solves $y'' = 2(V_0 - E)y$, $y(0) = 0$, $y'(0) = 1$, then $T = \bigl(1 + \frac{V_0^2S(a)^2}{2E}\bigr)^{-1}$. Explicitly:

1. (**Tunnelling**) If $0 < E < V_0$ and $k' = \sqrt{2(V_0 - E)}$, then $T = \bigl(1 + \frac{V_0^2(\sinh(k'a))^2}{4E(V_0 - E)}\bigr)^{-1}$; in particular $0 < T < 1$.
2. If $E = V_0 > 0$, then $T = (1 + \frac12V_0a^2)^{-1}$.
3. (**Resonance**) If $E > V_0$ and $q = \sqrt{2(E - V_0)}$, where $V_0 < 0$ is allowed, then $T = \bigl(1 + \frac{V_0^2(\sin(qa))^2}{4E(E - V_0)}\bigr)^{-1}$, and $T = 1$ exactly when $qa$ is a positive integer multiple of $\pi$.
4. (Thick barriers) Under the assumptions of (1), $T \le \frac{16E(V_0 - E)}{V_0^2}\cdot\frac{e^{-2k'a}}{(1 - e^{-2k'a})^2}$, and $e^{2k'a}T \to \frac{16E(V_0 - E)}{V_0^2}$ as $a \to \infty$ with $E$ and $V_0$ fixed.
:::

## 직관

공을 언덕으로 굴릴 때 언덕보다 높이 오를 힘이 없으면 공은 반드시 되돌아옵니다. 파동은 그렇지 않습니다. 장벽 안에서도 $\psi$는 곧바로 $0$이 되지 않고 $e^{-k'x}$의 빠르기로 줄어듭니다. 다 줄어들기 전에 장벽이 끝나면, 남은 만큼이 반대편에서 다시 파동이 되어 나갑니다. 벽 너머로 새어 나오는 옆방의 소리와 비슷합니다.

이 그림에서 어림도 나옵니다. 장벽을 지나는 동안 진폭이 $e^{-k'a}$배가 되므로 $T$는 $e^{-2k'a}$의 크기입니다. (4)는 이 어림이 맞고, 앞에 붙는 수가 $\frac{16E(V_0 - E)}{V_0^2}$이라고 말합니다.

에너지가 장벽보다 높을 때의 (3)은 얇은 막의 간섭과 같습니다. 앞면에서 되돌아온 파동과 뒷면에서 되돌아온 파동이 서로 지우면 하나도 되돌아오지 않습니다. 막의 두께가 막 안에서의 반파장 $\frac{\pi}{q}$의 배수일 때 그렇습니다.

:::figure{name="tunnelling-through-a-rectangular-barrier" alt="위 그림은 왼쪽에서 들어온 파동의 절댓값의 제곱이다. 장벽 왼쪽에서는 크게 물결치고, 장벽 안에서 줄어든 뒤 오른쪽에서는 낮은 상수이다. 아래 그림은 에너지에 따른 투과 계수의 곡선으로, 장벽의 높이 2보다 낮은 에너지 1.4에 점이 있다."}
$V_0 = 2$인 장벽에 진폭이 $1$인 파동이 왼쪽에서 들어올 때의 해입니다. 오른쪽의 높이가 투과 계수 $T$이고, 왼쪽의 물결은 되비친 파동과의 간섭입니다. 에너지 $E$를 $V_0$보다 작게 두고 폭 $a$를 키우면 $T$가 빠르게 작아집니다. $E$를 $V_0$보다 크게 하면 $qa$가 $\pi$의 자연수배에 가까운 곳에서 왼쪽의 물결이 거의 사라집니다.
:::

## 증명

:::idea
장벽 안의 모양을 지수함수로 적지 말고, $C(0) = 1$, $C'(0) = 0$인 해 $C$와 $S$로 적는다. 그러면 세 경우를 한 번에 계산할 수 있다.
:::

:::hint
오른쪽 끝에서 $\psi(a) = 1$, $\psi'(a) = ik$로 놓고 왼쪽으로 푼다. 왼쪽 끝에서 $e^{ikx}$의 계수의 크기만 구하면 된다.
:::

:::proof
$\lambda = 2(V_0 - E)$로 쓰고, $y'' = \lambda y$의 해 가운데 $C(0) = 1$, $C'(0) = 0$인 것을 $C$, $S(0) = 0$, $S'(0) = 1$인 것을 $S$라 하자. $S'$은 $C$와 초깃값이 같은 해이므로 $S' = C$이고 $C' = \lambda S$이다. $C^2 - \lambda S^2$의 도함수는 $2\lambda CS - 2\lambda SC = 0$이므로
$$
C^2 - \lambda S^2 = 1 \quad (\dagger)
$$
이다. $\lambda$의 부호에 따라 $S$는 다음과 같다.

- $\lambda > 0$이면 $S(y) = \dfrac{\sinh(k'y)}{k'}$, $k' = \sqrt{\lambda}$이다.
- $\lambda = 0$이면 $S(y) = y$이다.
- $\lambda < 0$이면 $S(y) = \dfrac{\sin(qy)}{q}$, $q = \sqrt{-\lambda}$이다.

**공통의 식.** $x \ge a$에서 $e^{ik(x - a)}$인 해를 $\chi$라 하자([[scattering-by-a-one-dimensional-potential|1차원 퍼텐셜의 투과와 반사]]의 (1)). $\chi(a) = 1$, $\chi'(a) = ik$이므로 $0 \le x \le a$에서
$$
\chi(x) = C(a - x) - ikS(a - x)
$$
이다. 아래에서 $C$, $S$는 $a$에서의 값 $C(a)$, $S(a)$이다.
$$
\begin{aligned}
\chi(0) &= C - ikS, \\
\chi'(0) &= -\lambda S + ikC
\end{aligned}
$$
이다. $x \le 0$에서 $\chi = \alpha e^{ikx} + \beta e^{-ikx}$라 하면
$$
\begin{aligned}
\alpha &= \frac12\Bigl(\chi(0) + \frac{\chi'(0)}{ik}\Bigr) \\
&= C + \frac i2\Bigl(\frac{\lambda}{k} - k\Bigr)S
\end{aligned}
$$
이다. $(\dagger)$를 쓰면
$$
\begin{aligned}
|\alpha|^2 &= C^2 + \frac14\Bigl(\frac{\lambda}{k} - k\Bigr)^2S^2 \\
&= 1 + \frac14\Bigl(\frac{\lambda}{k} + k\Bigr)^2S^2 \\
&= 1 + \frac{V_0^2S^2}{2E}
\end{aligned}
$$
이다. 마지막 줄은 $\lambda + k^2 = 2V_0$과 $k^2 = 2E$에서 나온다. $\chi/\alpha$는 왼쪽에서 보낸 파동의 해이고 $\mathsf{t} = e^{-ika}/\alpha$이다. 양쪽 끝의 퍼텐셜이 같으므로 $T = |\mathsf{t}|^2 = 1/|\alpha|^2$이다.

**1, 2, 3의 증명.** 위의 $S$를 넣는다. (1)에서 $k'^2 = 2(V_0 - E)$이므로 $\frac{V_0^2S^2}{2E} = \frac{V_0^2(\sinh(k'a))^2}{4E(V_0 - E)}$이고, $k'a > 0$이므로 이 수는 양수이다. (2)에서 $E = V_0$이므로 $\frac{V_0^2a^2}{2V_0} = \frac12V_0a^2$이다. (3)에서 $q^2 = 2(E - V_0)$이다. $V_0 \ne 0$이므로 $T = 1$인 것은 정확히 $\sin(qa) = 0$일 때이고, $qa > 0$이므로 $qa$가 $\pi$의 자연수배일 때이다.

**4의 증명.** $\sinh y = \frac12e^{y}(1 - e^{-2y})$이므로
$$
(\sinh(k'a))^2 = \frac14e^{2k'a}(1 - e^{-2k'a})^2
$$
이다. (1)의 분모에서 $1$을 버리면 분모가 작아지므로 부등식이 나온다. 또 $A = \frac{V_0^2}{16E(V_0 - E)}$라 하면 (1)은
$$
e^{2k'a}T = \frac{1}{e^{-2k'a} + A(1 - e^{-2k'a})^2}
$$
이고, $a \to \infty$이면 오른쪽은 $1/A$로 간다.
:::

## 예시와 반례

:::example[주사 터널링 현미경의 민감도]
전자가 금속 밖으로 나오는 데 필요한 에너지가 $V_0 - E = 1\,\mathrm{eV}$라 합시다. 단위를 되살린 감소율은 $k' = \sqrt{2m(V_0 - E)}/\hbar \approx 5.12\,\mathrm{nm}^{-1}$입니다. 틈의 폭을 $0.1\,\mathrm{nm}$ 늘리면 $e^{-2k'a}$은 $e^{-1.02} \approx 0.36$배가 됩니다. 원자 하나의 지름보다 작은 높이의 차이가 전류를 세 배 가까이 바꾸므로, 바늘 끝과 표면 사이의 전류로 표면의 높낮이를 읽을 수 있습니다.
:::

:::example[부등식이 얼마나 좋은가]
$V_0 = 5$, $E = 1$, $a = 2$라 합시다. $k' = \sqrt8$이고 (1)의 값은 $T \approx 3.12432 \times 10^{-5}$, (4)의 오른쪽은 약 $3.12442 \times 10^{-5}$입니다. 장벽이 이 정도로 두꺼우면 둘을 구별할 필요가 거의 없습니다.
:::

:::counterexample[에너지가 장벽보다 높으면 모두 지나가는가]
그렇지 않습니다. $V_0 = 2$, $a = 1.3$, $E = 3.1$이면 에너지가 높이의 $1.5$배가 넘는데도 (3)의 값은 $T \approx 0.795$입니다. 다섯 가운데 하나 꼴로 되돌아옵니다.
:::

:::counterexample[장벽이 높을수록 늘 덜 지나가는가]
에너지를 고정하고 $V_0$을 키울 때 $T$가 줄기만 하는 것은 아닙니다. $E = 10$, $a = \pi$라 합시다. $V_0 = 8$이면 $q = 2$이고 $qa = 2\pi$이므로 $T = 1$입니다. 그보다 낮은 $V_0 = 6.875$에서는 $q = 2.5$이고 $\sin(2.5\pi) = 1$이어서
$$
T = \frac{1}{1 + \frac{6.875^2}{4 \cdot 10 \cdot 3.125}} \approx 0.726
$$
입니다.
:::

## 확인 질문

:::check[장벽 대신 우물을 두면 파동은 언제나 그대로 지나갑니까?]
$V_0 < 0$이어도 (3)의 식이 그대로이므로 일반으로 $T < 1$입니다. 우물 안의 반파장의 배수가 폭과 맞는 에너지에서만 $T = 1$입니다. 느린 전자가 어떤 기체를 거의 부딪히지 않고 지나가는 현상을 이 식과 견주어 설명하곤 합니다.
:::

:::check[폭을 0으로 보내면 어떻게 됩니까?]
$S(a) \to 0$이므로 높이가 얼마이든 $T \to 1$입니다. 다만 폭을 줄이면서 높이를 $\frac{1}{a}$의 크기로 키우면 $V_0S(a)$가 $0$으로 가지 않을 수 있고, 그때는 얇은 장벽도 파동을 되돌려 보냅니다.
:::
