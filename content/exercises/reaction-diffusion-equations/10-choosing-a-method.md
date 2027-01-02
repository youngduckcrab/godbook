---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[작은 처음 값에서 반응을 빼도 되는가]
직선에서 $\partial_tu = \partial_x^2u - u^3$, $u(x, 0) = A e^{-x^2/4}$, $A = 0.1$이다. 값이 작으므로 $u^3$을 빼고 열방정식의 해 $v$로 어림하려 한다.

1. $v$를 구하라. $v$를 어림한 해로 보고 오차의 한계를 구하여, $t = 1$과 $t = 100$에서 쓸모가 있는지 말하라.
2. 방법을 바꾸어
   $$
   \begin{aligned}
   &\frac{v(x, t)}{\sqrt{1 + 2A^2\ln(1 + t)}} \\
   &\quad \le u(x, t) \le v(x, t)
   \end{aligned}
   $$
   를 보여라.
3. $v$의 상대오차가 $1\%$ 이하라고 보장할 수 있는 시각을 구하고, $t = 100$에서 $u(0, t)$를 가두어라.
:::

:::solution
**방법을 정한다.** 어림한 함수가 있으므로 먼저 방정식에 넣어 남는 것을 잰다. 그 한계는 시각에 비례하여 커지는데 해는 작아지므로, 오래 지난 뒤에는 해와 함께 작아지는 아랫해와 윗해가 필요하다.

**1.** 가우스 함수의 열흐름은
$$
v(x, t) = \frac{A}{\sqrt{1 + t}}\,e^{-x^2/(4(1 + t))}
$$
이다. $v$를 본래 방정식에 넣으면 $\partial_tv - \partial_x^2v + v^3 = v^3$이 남고 이것은 $A^3$ 이하이다. [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (1)에 의해 구간 $[0, A]$가 지켜지므로 $u$는 모든 시각에 있고 $0 \le u \le A$이다. $-s^3$은 순감소하므로 [[choosing-a-method-for-reaction-diffusion-equations|반응확산 방정식의 방법 고르기]]의 (2)를 $L = 0$, $\beta = 0$, $M = A^3$으로 쓸 수 있고
$$
|u - v| \le A^3t
$$
이다. $t = 1$이면 한계는 $0.001$이고 $v(0, 1) \approx 0.0707$이므로 쓸모가 있다. $t = 100$이면 한계는 $0.1$인데 $v(0, 100) \approx 0.00995$이므로 아무것도 말해 주지 않는다.

**2.** $v \ge 0$이므로 $\partial_tv = \partial_x^2v \ge \partial_x^2v - v^3$이고 $v$는 윗해이다. $S(t) = A(1 + t)^{-1/2}$, $g(t) = (1 + 2A^2\ln(1 + t))^{-1/2}$로 두면 $0 \le v \le S$이고
$$
g' = -g^3\,\frac{A^2}{1 + t} = -g^3S^2
$$
이다. 그러므로
$$
\begin{aligned}
&\partial_t(gv) - \partial_x^2(gv) + (gv)^3 \\
&\quad = g'v + g^3v^3 \\
&\quad = -g^3v(S^2 - v^2) \le 0
\end{aligned}
$$
이고 $gv$는 아랫해이다. $g(0) = 1$이므로 처음 값은 셋이 모두 같다. [[comparison-for-reaction-diffusion-systems|연립방정식의 비교: 협력과 경쟁]]의 (2)를 성분이 하나인 (가)의 자리에 쓰면 $gv \le u \le v$이다.

**3.** $u$에 대한 $v$의 상대오차는 $\frac{v - u}{u} \le \frac1g - 1$이다. 이것이 $0.01$ 이하인 것은 $2A^2\ln(1 + t) \le 1.01^2 - 1 = 0.0201$일 때이고, 곧
$$
t \le e^{1.005} - 1 \approx 1.73
$$
이다. 뒤로는 천천히 나빠진다. $t = 100$이면 $g \approx 0.9568$이므로
$$
0.00952 \le u(0, 100) \le 0.00996
$$
이다. 차분법으로 계산한 값은 $0.00967$이다. 상대오차가 $4.6\%$를 넘지 않으므로, 1의 한계가 쓸모없었던 까닭은 어림이 나빠서가 아니라 재는 방법이 거칠어서였다. 그래도 $\ln(1 + t)$는 한없이 커지므로 이 한계로 모든 시각에서 $v$를 믿을 수는 없다.
:::

:::exercise[직사각형 숲 두 곳]
한 종의 새가 숲 밖에서는 살지 못한다. 단위를 맞춘 뒤 밀도는 직사각형 $\Omega$에서 $\partial_tu = \operatorname{lap}u + u(1 - u)$, 경계에서 $u = 0$을 만족한다. 처음 밀도는 $0$ 이상이고 항등적으로 $0$은 아닌 연속함수이며 경계에서 $0$이다. 두 숲의 크기는 $4 \times 5$와 $5 \times 5$이다.

1. 길이 함수로 답할 수 있는가? 방법을 정하고, 두 숲에서 새가 살아남는지 판정하라. 폭이 $4$인 띠와 폭이 $5$인 띠에서는 모두 살아남는다는 것과 견주어라.
2. $5 \times 5$의 양의 정상해를 $U$, $S(x) = \sin\frac{\pi x_1}{5}\sin\frac{\pi x_2}{5}$, $\vartheta = 1 - \frac{2\pi^2}{25}$라 하자.
   $$
   \frac{\int_\Omega US}{\int_\Omega S} \le \vartheta \le \max U
   $$
   를 보여라.
3. $U \approx \alpha S$로 놓고 $\alpha$를 어림하라. 계산한 값 $\max U \approx 0.288$과 견주어라.
:::

:::solution
**방법을 정한다.** 길이 함수는 공간이 구간일 때의 방법이라 쓸 수 없다. 사라지는지는 첫째 디리클레 고윳값만으로 정해지고, 그 값은 직사각형에서 식으로 적힌다. 정상해의 크기는 첫째 고유함수를 곱해 적분하여 가둔다.

**1.** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)에 의해 $\lambda_1 = \pi^2(\ell_1^{-2} + \ell_2^{-2})$이다.

- $4 \times 5$이면 $\lambda_1 \approx 1.0116 > 1$이므로 [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]의 (1)에 의해 사라진다.
- $5 \times 5$이면 $\lambda_1 \approx 0.7896 < 1$이므로 그 항목의 (2)에 의해 하나뿐인 양의 정상해로 간다.

띠에서는 한 방향의 길이만 $\pi$보다 크면 된다. 직사각형에서는 두 방향으로 새는 몫이 더해지므로, 두 변이 저마다 $\pi$보다 커도 모자랄 수 있다.

$4 \times 5$에서 사라지는 것은 아주 느리다. $u(1 - u) \le u$이므로, 처음 밀도가 첫째 고유함수의 상수배를 넘지 않으면 비교에 의해 $u$는 $e^{-(\lambda_1 - 1)t}$의 상수배를 넘지 않는데, $\lambda_1 - 1 \approx 0.0116$이어서 이 한계가 반으로 줄 때마다 시각이 $60$쯤 흐른다. 짧은 계산만 보고 살아남는다고 판단하기 쉬운 경우이다.

**2.** 오른쪽 부등식은 확산이 있는 로지스틱 방정식의 (5)에 있다. 왼쪽을 보이자. $U$는 시각에 따르지 않는 해이므로 [[reflection-method-for-reaction-diffusion|반사법: 구간과 상자의 경계조건]]의 (2)에 의해 이계까지의 도함수가 닫힌 직사각형까지 연속으로 늘어난다. $U$와 $S$가 경계에서 $0$이므로 좌표마다 부분적분을 두 번 하면
$$
\begin{aligned}
\int_\Omega S\operatorname{lap}U &= \int_\Omega U\operatorname{lap}S \\
&= -\lambda_1\int_\Omega US
\end{aligned}
$$
이다. 정상해의 식에 $S$를 곱해 적분하고 $1 - \lambda_1 = \vartheta$를 쓰면
$$
\vartheta\int_\Omega US = \int_\Omega U^2S
$$
이다. $US = (US^{1/2})\,S^{1/2}$에 코시–슈바르츠 부등식을 쓰면 $\bigl(\int US\bigr)^2 \le \int U^2S\int S$이므로
$$
\vartheta\int_\Omega US \ge \frac{\bigl(\int_\Omega US\bigr)^2}{\int_\Omega S}
$$
이고, 양수 $\int_\Omega US$로 나누면 된다. 여기서는 $\vartheta \approx 0.2104$이다.

**3.** 2의 등식에 $U = \alpha S$를 넣으면 $\vartheta\int S^2 = \alpha\int S^3$이다. 한 변에서 $\int_0^5\sin^2\frac{\pi x}{5}\,dx = \frac52$, $\int_0^5\sin^3\frac{\pi x}{5}\,dx = \frac{20}{3\pi}$이므로
$$
\alpha = \Bigl(\frac{3\pi}{8}\Bigr)^2\vartheta \approx 1.388\,\vartheta \approx 0.292
$$
이다. 격자에서 계산한 최댓값 $0.288$과 $2\%$ 안에서 맞는다. 계산한 $\int US/\int S$는 $0.182$로 2의 부등식에도 맞는다. 이 어림 자체에는 오차의 한계가 없으므로, 믿을 근거는 2의 부등식과 계산이다.
:::

:::exercise[구간을 얼마나 짧게 잘라도 되는가]
$a = \frac14$이고 직선에서 $\partial_tu = \partial_x^2u + u(1 - u)(u - a)$, $u(x, 0) = \dfrac{1}{1 + e^{x/\sqrt2}}$이다. $|x| \le 5$에서 $u(x, 10)$을 차분법으로 구하려고 $[-\ell, \ell]$로 자른다. 자른 탓에 생기는 오차를 $10^{-4}$ 이하로 하고 싶다.

1. 잘라 낸 끝에서 두 해의 차가 $1$ 이하라는 것만 써서 충분한 $\ell$을 구하라.
2. 양 끝의 값을 처음 값 $u(\pm\ell, 0)$에 붙들어 두기로 한다. 더 작은 $\ell$로 충분함을 보여라.
3. 이 문제에서 계산을 확인할 다른 방법을 찾고, $u(0, 10)$을 구하라.
:::

:::solution
**방법을 정한다.** 자른 끝의 영향은 [[choosing-a-method-for-reaction-diffusion-equations|반응확산 방정식의 방법 고르기]]의 (3)으로 잰다. 그 한계에는 끝에서의 차 $B$가 들어 있으므로, 끝값을 잘 고르는 것과 구간을 늘리는 것이 같은 일을 한다.

**1.** $f(s) = s(1 - s)(s - a)$의 도함수 $-3s^2 + 2(1 + a)s - a$의 최댓값은
$$
L = \frac{1 - a + a^2}{3} = \frac{13}{48} \approx 0.2708
$$
이다. $f(0) = f(1) = 0$이므로 두 해의 값은 모두 $[0, 1]$에 있다. $|x| \le 5$, $t \le 10$, $B = 1$이면 오차는
$$
2\exp\Bigl(10L - \frac{(\ell - 5)^2}{40}\Bigr)
$$
이하이다. 이것이 $10^{-4}$ 이하인 것은 $\ell \ge 27.47$일 때이므로 $\ell = 28$이면 된다.

**2.** 처음 값은 [[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)의 진행파 $\varphi$이다. 따라서 직선의 해는 $u(x, t) = \varphi(x - ct)$, $c = \frac{1 - 2a}{\sqrt2} = \frac{\sqrt2}{4}$이다. $c > 0$이고 $\varphi$는 순감소하므로 $0 \le t \le 10$에서
$$
\begin{aligned}
0 &\le u(\ell, t) - u(\ell, 0) \le \varphi(\ell - 10c) \\
&\le e^{-(\ell - 10c)/\sqrt2} = e^{2.5 - \ell/\sqrt2}, \\
0 &\le u(-\ell, t) - u(-\ell, 0) \\
&\le 1 - \varphi(-\ell) \le e^{-\ell/\sqrt2}
\end{aligned}
$$
이다. 그래서 $B = e^{2.5 - \ell/\sqrt2}$로 쓸 수 있고, 오차의 한계는
$$
2\exp\Bigl(2.5 - \frac{\ell}{\sqrt2} + 10L - \frac{(\ell - 5)^2}{40}\Bigr)
$$
이다. $\ell = 17$이면 $6.1 \times 10^{-5}$보다 작다. 구간이 $28$에서 $17$로 줄었다.

**3.** 참값이 식으로 있으므로 그것과 견주면 된다.
$$
\begin{aligned}
u(0, 10) &= \varphi(-10c) \\
&= \frac{1}{1 + e^{-2.5}} \approx 0.92414
\end{aligned}
$$
이다. 아래는 확산을 음함수로, 반응을 양함수로 푸는 차분법에서 $\ell = 16$으로 잘라 계산한 것이다. 시각의 간격은 $k = \frac{h^2}{2}$이고, 오차는 $|x| \le 5$인 격자점에서 잰 최댓값이다.
$$
\begin{array}{c|c}
h & \text{오차} \\ \hline
0.2 & 0.00171 \\
0.1 & 0.00043 \\
0.05 & 0.00011
\end{array}
$$
$h$를 반으로 줄일 때마다 오차가 4분의 1이 되므로 이 오차는 격자에서 온 것이다. $h = 0.1$, $k = 0.01$인 격자에서 $\ell = 40$인 계산과 견주면, $\ell = 16$으로 자른 탓에 생긴 차는 $10^{-7}$보다 작다. 이때 구간을 더 늘리는 것은 헛일이고 격자를 줄여야 한다.

끝값을 잘못 고르면 사정이 달라진다. $\ell = 12$에서 양 끝을 처음 값에 붙들면 자른 탓의 차가 $2.3 \times 10^{-5}$인데, 양 끝을 $0$으로 두면 $0.0074$이다. 왼쪽 먼 곳의 값이 $1$이기 때문이다.
:::

:::exercise[새끼와 어미의 확산이 다를 때]
폭이 $L$인 띠에서 새끼의 밀도 $j$와 어미의 밀도 $a$가
$$
\begin{aligned}
\partial_tj &= \partial_x^2j + \frac{2a}{1 + |a|} - 2j, \\
\partial_ta &= \tfrac1{10}\partial_x^2a + j - \tfrac12a
\end{aligned}
$$
를 만족하고 $x = 0$, $L$에서 $j = a = 0$이다. 처음 값은 $A > 0$일 때 $j = a = A\sin\frac{\pi x}{L}$이다.

1. 방법을 정하고, $\lambda = \pi^2/L^2$으로 쓸 때
   $$
   (2 + \lambda)\Bigl(\frac12 + \frac{\lambda}{10}\Bigr) > 2
   $$
   이면 두 밀도가 고르게 $0$으로 감을 보여라.
2. 부등호가 반대이면 $0$으로 가지 않음을 보이고, 경계가 되는 폭 $L^*$를 구하라.
3. 두 확산계수를 평균 $0.55$로 바꾸어 식을 하나로 줄이면 편하다. 그렇게 얻은 폭은 얼마나 틀리는가? $L = 2.7$과 $L = 3$에서 확인하라.
:::

:::solution
**방법을 정한다.** 물질이 둘이므로 순서가 지켜지는지부터 본다. $a$가 늘면 $j$의 반응이 늘고 $j$가 늘면 $a$의 반응이 늘어나므로 협력하는 방정식이다. 그래서 $\sin\frac{\pi x}{L}$에 상수 벡터를 곱한 아랫해와 윗해로 답할 수 있다.

**준비.** $K = [0, \infty)^2$으로 두자. 반응항은 연속미분가능하고 준양성이므로 [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (3)에 의해 $j, a \ge 0$이다. $N \ge 1$이면 $j = N$인 면에서 $\frac{2a}{1 + a} - 2N \le 0$이고 $a = 2N$인 면에서 $j - N \le 0$이므로 직사각형 $[0, N] \times [0, 2N]$은 그 항목의 (2)에 의해 지켜진다. $N \ge A$로 잡으면 해는 모든 시각에 있다.

$S(x) = \sin\frac{\pi x}{L}$라 하고, $\sigma$를
$$
(\sigma + 2 + \lambda)\bigl(\sigma + \tfrac12 + \tfrac{\lambda}{10}\bigr) = 2
$$
의 큰 근이라 하자. 큰 근에서는 두 인수가 모두 양수이다. $p_1 = \sigma + \frac12 + \frac{\lambda}{10}$, $p_2 = 1$로 두면 둘 다 양수이고
$$
\begin{aligned}
-(2 + \lambda)p_1 + 2p_2 &= \sigma p_1, \\
p_1 - \bigl(\tfrac12 + \tfrac{\lambda}{10}\bigr)p_2 &= \sigma p_2
\end{aligned}
$$
이다. $\sigma \ge 0$이면 왼쪽의 두 인수의 곱 $2$는 $(2 + \lambda)(\frac12 + \frac{\lambda}{10})$ 이상이고, $\sigma < 0$이면 그보다 작다. 그러므로 1의 조건은 정확히 $\sigma < 0$이라는 것이고, 부등호가 반대이면 $\sigma > 0$이다.

**1.** $C$를 $Cp_1 \ge A$, $Cp_2 \ge A$이게 잡고 $(w_1, w_2) = Ce^{\sigma t}(p_1, p_2)S$라 하자. $w_2 \ge 0$에서 $\frac{2w_2}{1 + w_2} \le 2w_2$이므로
$$
\begin{aligned}
&\partial_x^2w_1 + \frac{2w_2}{1 + w_2} - 2w_1 \\
&\quad \le -(2 + \lambda)w_1 + 2w_2 = \partial_tw_1
\end{aligned}
$$
이고 둘째 식은 등호로 성립한다. 경계에서는 모두 $0$이고 처음 값의 순서도 맞는다. [[comparison-for-reaction-diffusion-systems|연립방정식의 비교: 협력과 경쟁]]의 (2)를 (다)의 자리에 쓰면 $0 \le j \le w_1$, $0 \le a \le w_2$이고, $\sigma < 0$이므로 고르게 $0$으로 간다.

**2.** $\sigma > 0$이라 하자. $\varepsilon > 0$이고 $(v_1, v_2) = \varepsilon(p_1, p_2)S$라 하면 둘째 식에서는
$$
\tfrac1{10}v_2'' + v_1 - \tfrac12v_2 = \sigma v_2 \ge 0
$$
이다. 첫째 식에서는 $0 \le S \le 1$이므로
$$
\begin{aligned}
&v_1'' + \frac{2v_2}{1 + v_2} - 2v_1 \\
&\quad \ge \varepsilon S\Bigl(\frac{2p_2}{1 + \varepsilon p_2} - (2 + \lambda)p_1\Bigr)
\end{aligned}
$$
이고, $\varepsilon \to 0$이면 괄호 안은 $\sigma p_1 > 0$으로 가므로 작은 $\varepsilon$에서 $0$ 이상이다. $\varepsilon p_1 \le A$, $\varepsilon p_2 \le A$이게 더 줄이면 같은 비교에 의해 모든 시각에서 $j \ge v_1$, $a \ge v_2$이다. 곧 $0$으로 가지 않는다.

경계는 $(2 + \lambda)(\frac12 + \frac{\lambda}{10}) = 2$, 곧 $\lambda^2 + 7\lambda - 10 = 0$의 양의 근이다.
$$
\begin{aligned}
\lambda^* &= \frac{-7 + \sqrt{89}}{2} \approx 1.217, \\
L^* &= \frac{\pi}{\sqrt{\lambda^*}} \approx 2.848
\end{aligned}
$$
이고, $L < L^*$이면 사라지고 $L > L^*$이면 살아남는다.

**3.** 두 확산계수가 모두 $0.55$이면 경계는 $(2 + 0.55\lambda)(\frac12 + 0.55\lambda) = 2$이고 $\lambda \approx 0.638$, 폭은 $3.93$이다. 참값보다 $38\%$ 크다. 이 폭을 믿으면 $L = 3$에서 사라진다고 잘못 말하게 된다. 본래 방정식을 $A = 1$에서 차분법으로 계산한 결과는 다음과 같다.

- $L = 2.7$이면 $\sigma \approx -0.0331$이다. $j$의 최댓값은 $t = 150$에서 $3.4 \times 10^{-4}$, $t = 200$에서 $6.5 \times 10^{-5}$이다. 그 사이에 줄어든 비율을 지수로 바꾸면 $-0.0331$로 $\sigma$와 맞는다.
- $L = 3$이면 $\sigma \approx 0.0300$이고, $j$의 최댓값은 $0.043$, $a$의 최댓값은 $0.070$에 멈춘다.

어미는 거의 퍼지지 않아 띠 안에 남고, 새끼는 많이 퍼지지만 그 상태로 있는 시간이 짧다. 평균은 이 차이를 지운다.
:::

:::exercise[계산이 멈춘 것처럼 보일 때]
구간 $(0, 8)$의 양 끝이 단열되어 있고 $\partial_tu = \partial_x^2u + \sin\pi u$이다. 처음 값은
$$
\begin{aligned}
u(x, 0) &= g(x - 3), \\
g(y) &= \frac4\pi\arctan e^{\sqrt\pi\,y} - 1
\end{aligned}
$$
이다. 차분법으로 풀면 시각 $50$에 $|\partial_tu|$의 최댓값이 $2 \times 10^{-4}$이고, $u$가 $0$인 점은 $3$에서 $2.99$로 옮겨졌을 뿐이다. 그래서 왼쪽이 $-1$, 오른쪽이 $1$에 가까운 이 모양을 정상해로 보고 계산을 멈추었다.

1. $g'' + \sin\pi g = 0$이고 $\frac12(g')^2 = \frac1\pi(1 + \cos\pi g)$임을 확인하라.
2. $(0, 8)$에 $-m$에서 $m$까지 순증가하고 양 끝의 기울기가 $0$인 정상해 $V_1$이 있음을 보여라. 여기서 $0 < m < 1$이다. 계산하면 $m \approx 0.9979$이다. 이 값을 써서 $[0, 8]$에서 $u(x, 0) > V_1(x)$임을 보여라.
3. $t \to \infty$일 때 $u$가 고르게 $1$로 감을 보여라.
4. 멈추는 기준은 무엇이 잘못되었는가?
:::

:::solution
**방법을 정한다.** 눈앞의 방법은 변화가 작아질 때까지 계산하는 것이다. 그러나 변화가 느리다는 것은 정상해 가까이 있다는 증명이 아니다. 구간의 정상해는 길이 함수로 모두 알 수 있으므로, 그것을 찾아 처음 값과 순서를 견준다.

**1.** $\theta = \arctan e^{\sqrt\pi y}$로 두면 $\theta' = \frac{\sqrt\pi}{2}\sin2\theta$이고 $\pi g = 4\theta - \pi$이다. $g' = \frac{2}{\sqrt\pi}\sin2\theta$이므로
$$
\begin{aligned}
\tfrac12(g')^2 &= \tfrac2\pi\sin^22\theta = \tfrac1\pi(1 - \cos4\theta) \\
&= \tfrac1\pi(1 + \cos\pi g)
\end{aligned}
$$
이다. $g' > 0$이므로 양쪽을 미분하고 $g'$으로 나누면 $g'' = -\sin\pi g$이다.

**2.** $F(s) = \frac1\pi(1 - \cos\pi s)$는 짝함수이고 $[0, 1]$에서 순증가하며 $1$에서 최댓값 $\frac2\pi$를 갖는다. 그래서 허용되는 높이는 정확히 $0 < m < 1$이다. 그곳에서 $\frac{\sin\pi s}{s}$는 순감소하므로 [[time-map-for-steady-states|길이 함수로 정상해 세기]]의 (3), (4), (5)에 의해 길이 함수 $\Lambda$는 $\sqrt\pi$에서 $\infty$까지 순증가한다. $8 > \sqrt\pi$이므로 $\Lambda(m) = 8$인 $m$이 하나 있고, 그 항목의 (1)의 양의 해 $W$가 $(0, 8)$에 있다. $W$는 $4$에 대하여 대칭이고 $W(4) = m$이다.
$$
V_1(x) =
\begin{cases}
-W(x + 4) & (0 \le x \le 4) \\
W(x - 4) & (4 \le x \le 8)
\end{cases}
$$
로 두자. 반응항이 홀함수이고 $x = 4$에서 값과 기울기와 이계도함수가 맞으므로 정상해이고, 양 끝의 기울기는 $W'(4) = 0$이며, $-m$에서 $m$까지 순증가한다.

에너지가 보존되므로 $\frac12(V_1')^2 = F(m) - F(V_1)$이고, 1의 식은 $\frac12(g')^2 = F(1) - F(g)$이다. $F(m) < F(1)$이므로 두 함수의 값이 같은 점에서는 $g$ 쪽의 기울기가 더 크다. $D(x) = g(x - 3) - V_1(x)$라 하면
$$
\begin{aligned}
D(0) &= g(-3) + m \\
&\approx -0.9938 + 0.9979 > 0
\end{aligned}
$$
이다. $D$에 영점이 있으면 가장 왼쪽 영점에서 $D' \le 0$이어야 하는데 방금 본 대로 $D' > 0$이다. 그러므로 $[0, 8]$에서 $D > 0$이다.

**3.** [[instability-of-nonconstant-neumann-steady-states|상수가 아닌 노이만 정상해의 불안정성]]을 $V_1$에 쓰고, $\varphi > 0$과 $\rho_0$을 그 (1), (2)의 것이라 하자. $D$의 최솟값이 양수이므로 작은 $\varepsilon \in (0, \rho_0]$에서 $V_1 + \varepsilon\varphi \le u(\cdot, 0) < 1$이다. 처음 값이 $V_1 + \varepsilon\varphi$인 해를 $v$라 하자. 상수 $1$도 해이므로 [[reflection-method-for-reaction-diffusion|반사법: 구간과 상자의 경계조건]]의 (5)의 (i)에 의해
$$
v \le u \le 1
$$
이다. $v$는 위로 유계이므로 불안정성의 (2)에 의해 $V \ge V_1 + \rho_0\varphi$인 정상해 $V$로 고르게 수렴한다. $V = 1$임을 보이면 된다.

$V$가 상수가 아니라 하자. $-1 < -m < V \le 1$이다. $q = |V(0)|$으로 두면 에너지의 보존에 의해 $V' = 0$인 점에서는 언제나 $F(V) = F(q)$, 곧 $|V| = q$이다. $q$가 $0$이나 $1$이면 그 점에서 값과 기울기가 상수인 정상해와 같아 $V$가 상수가 된다. 그러므로 $0 < q < 1$이다. 이웃한 두 점에서 $V' = 0$이면 그 사이에서 $V$는 $-q$와 $q$ 사이를 단조롭게 가고, 두 점의 거리는
$$
\int_{-q}^{q}\frac{ds}{\sqrt{2(F(q) - F(s))}} = \Lambda(q)
$$
이다. 양 끝에서 $V' = 0$이므로 $\Lambda(q) \le 8 = \Lambda(m)$이고 $q \le m$이다. 그런데 $V(8) > V_1(8) = m$이고 $|V(8)| = q$이므로 모순이다.

따라서 $V$는 상수 $p$이고 $\sin\pi p = 0$, $m < p \le 1$이므로 $p = 1$이다. $v \le u \le 1$에서 $u$도 고르게 $1$로 간다.

**4.** 기준은 $\partial_tu$의 크기만 보았다. 이것이 작다는 것은 지금 모양이 정상해의 식을 거의 만족한다는 뜻일 뿐, 가까운 곳에 안정한 정상해가 있다는 뜻이 아니다. 계산을 이어 가면 $u$가 $0$인 점은 다음처럼 움직인다.
$$
\begin{array}{c|c}
t & \text{영점} \\ \hline
50 & 2.99 \\
500 & 2.90 \\
1000 & 2.74 \\
1500 & 2.33 \\
1651 & \text{없어짐}
\end{array}
$$
$|\partial_tu|$의 최댓값은 줄지 않고 $t = 50$의 $2.0 \times 10^{-4}$에서 $t = 1000$의 $4.9 \times 10^{-4}$으로 오히려 커진다. 길이를 $6$, 처음의 영점을 $2$로 바꾸면 영점은 $t \approx 47$에 벌써 없어진다. 벽까지의 거리가 조금만 달라져도 기다릴 시각이 몇십 배로 달라진다.

그래서 멈춘 것처럼 보이면 두 가지를 더 본다. 변화의 크기가 지수적으로 줄고 있는지 보고, 정상해의 안정성을 따로 확인한다. 여기서는 불안정성의 (3)이 상수가 아닌 모양은 어느 것도 마지막 상태로 믿을 수 없다고 미리 알려 준다.
:::
