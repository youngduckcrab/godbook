---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[물속에서 떠는 공이 끌고 다니는 물]
반지름이 $R$인 공이 밀도 $\rho_0$인 물속에서 떤다. $Y$는 $n$차 구면조화함수이고, 표면의 속도를 바깥쪽으로 잰 것의 복소 진폭이 $VY(\hat{x})$이다. 표면의 압력의 복소 진폭을 $p$라 한다.

1. $p = \dfrac{i\sigma\rho_0R}{\mathfrak{z}_n(kR)}\,VY$임을 보여라.
2. $kR \to 0+$이면 물이 표면에 주는 압력은, 표면에 $1\ \mathrm{m^2}$마다 질량이 $\dfrac{\rho_0R}{n + 1}$인 껍질이 붙어 함께 움직일 때와 같아짐을 보여라.
3. $R = 5\ \mathrm{cm}$, $\rho_0 = 1000\ \mathrm{kg/m^3}$이다. 공이 부풀었다 줄어들 때($n = 0$) 표면에 붙은 물의 질량은 모두 몇 kg인가? 모양을 지키며 축을 따라 흔들릴 때($n = 1$, $Y = \cos\theta$) 공이 받는 힘으로 보면 질량이 몇 kg 늘어난 것과 같은가? 공이 밀어 낸 물의 질량과 견주어라.
4. $kR = 0.5$, $n = 0$이면 2의 어림은 얼마나 달라지는가? 새로 생기는 부분은 무엇을 뜻하는가?
:::

:::solution
**1.** 속도의 진폭은 $\frac{1}{i\sigma\rho_0}\operatorname{grad} p$이므로([[time-harmonic-waves|한 진동수로 진동하는 파]]의 (4)) $r = R$에서 $\partial_rp = i\sigma\rho_0VY$이다. 한편 [[dirichlet-to-neumann-map-on-a-sphere|구면의 디리클레–노이만 작용소]]의 (1)에 의해 $n$차 성분에서 바깥쪽 미분은 값의 $\frac1R\mathfrak{z}_n(kR)$배이다. $\mathfrak{z}_n(kR) \ne 0$이므로 나누면 된다.

**2.** [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (8)의 (ii)에서 $|\mathfrak{z}_n(kR) + n + 1| \le kR$이므로 $\mathfrak{z}_n(kR) \to -(n + 1)$이다. 표면의 가속도의 진폭은 $-i\sigma VY$이므로
$$
p = -\frac{\rho_0R}{\mathfrak{z}_n(kR)} \cdot (-i\sigma VY)
$$
이고 앞의 계수는 $\frac{\rho_0R}{n+1}$로 간다. 압력이 가속도에 비례하고 비례상수가 넓이마다의 질량이다.

**3.** 밀어 낸 물은 $\frac43\pi R^3\rho_0 = 0.524\ \mathrm{kg}$이다.

$n = 0$이면 $4\pi R^2 \cdot \rho_0R = 4\pi R^3\rho_0 = 1.57\ \mathrm{kg}$으로, 밀어 낸 물의 세 배이다.

$n = 1$이면 축 방향의 힘은 압력에 $\cos\theta$를 곱해 표면에서 적분한 것이다. $\int\cos^2\theta\,d\sigma = \frac{4\pi R^2}{3}$이므로 질량은 $\frac{\rho_0R}{2} \cdot \frac{4\pi R^2}{3} = \frac23\pi R^3\rho_0 = 0.262\ \mathrm{kg}$이고, 밀어 낸 물의 절반이다. 물속에서 공을 흔들면 그만큼 무겁게 느껴진다.

**4.** $\mathfrak{z}_0(kR) = ikR - 1$이므로
$$
-\frac{1}{\mathfrak{z}_0(0.5)} = \frac{1}{1 - 0.5i} = 0.8 + 0.4i
$$
이다. 붙은 질량은 $\rho_0R$의 $0.8$배로 준다. 압력은 $\sigma\rho_0RV(0.4 - 0.8i)$이고, $0.4$는 속도와 박자가 같은 부분이다. 이 부분은 표면이 물에 일을 하게 하고, 그 에너지는 소리가 되어 나간다. 질량처럼 되돌려주지 않고 저항처럼 가져간다.
:::

:::exercise[얇은 구 껍질로 소리를 막기]
반지름이 $a$인 얇은 구 껍질의 중심에 점원 $\Phi_k$가 있다. 껍질은 $1\ \mathrm{m^2}$마다 질량이 $m$이고 딱딱하지 않아, 미는 힘만큼 가속할 뿐이라고 하자. 안팎의 공기는 밀도가 $\rho_0$이다. 공의 안과 밖에서 잰 표면의 압력을 $u_-$, $u_+$라 하고 $\mu = m/\rho_0$으로 쓴다.

1. 표면에서 $\partial_ru$가 이어지고 $u_+ - u_- = \mu\,\partial_ru$임을 설명하라.
2. 상수 밀도 $\varphi$로 $u = \Phi_k + \operatorname{DL}_k\varphi$라 두어, 껍질 밖에서 $u = T\,\Phi_k$이고 $t = ka$일 때
   $$
   T = \frac{1}{1 - i\mu k^3a^2\,b_0'(t)\,\mathsf{h}_0'(t)}
   $$
   임을 보여라. 분모는 $0$이 되지 않는가?
3. $m = 1\ \mathrm{kg/m^2}$, $\rho_0 = 1.2\ \mathrm{kg/m^3}$, $c = 340\ \mathrm{m/s}$, $a = 0.2\ \mathrm{m}$이다. $50$, $500$, $1000\ \mathrm{Hz}$에서 바깥의 소리는 몇 데시벨 작아지는가?
4. 껍질이 소리를 키우는 진동수와 전혀 막지 못하는 진동수를 찾고, 까닭을 설명하라.
:::

:::solution
**1.** 껍질과 양쪽의 공기가 함께 움직이므로 속도 $\frac{1}{i\sigma\rho_0}\partial_ru$가 같다. 바깥쪽으로 미는 힘은 넓이마다 $u_- - u_+$이고, 질량과 가속도의 곱 $m \cdot (-i\sigma) \cdot \frac{\partial_ru}{i\sigma\rho_0} = -\mu\,\partial_ru$와 같다.

**2.** [[double-layer-potential|이중층 퍼텐셜]]의 (3)에서 $\operatorname{DL}_k\varphi$의 바깥값과 안값의 차는 $\varphi$이고, $\Phi_k$는 이어진다. 그러므로 조건은 $\varphi = \mu\,\partial_ru$이다. [[normal-derivatives-of-layer-potentials|층 퍼텐셜의 법선도함수]]의 (4)를 $n = 0$에 쓰면
$$
\begin{aligned}
&\operatorname{DL}_k\varphi = ik^2a^2\varphi \\
&\ \cdot \begin{cases} \mathsf{h}_0'(t)\,b_0(kr) & (r < a), \\ b_0'(t)\,\mathsf{h}_0(kr) & (r > a) \end{cases}
\end{aligned}
$$
이다. 양쪽에서 $r$로 미분한 값은 $r = a$에서 모두 $ik^3a^2b_0'(t)\mathsf{h}_0'(t)\varphi$이다. $\Phi_k = \frac{ik}{4\pi}\mathsf{h}_0(kr)$이므로([[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]의 (1)) $Q = i\mu k^3a^2b_0'(t)\mathsf{h}_0'(t)$로 쓰면 조건은
$$
\varphi = \mu\frac{ik^2}{4\pi}\mathsf{h}_0'(t) + Q\varphi
$$
이다. 밖에서
$$
\begin{aligned}
\frac{u}{\Phi_k} &= 1 + 4\pi ka^2b_0'(t)\,\varphi \\
&= 1 + \frac{Q}{1 - Q} = \frac{1}{1 - Q}
\end{aligned}
$$
이다.

$\operatorname{Re}\mathsf{h}_0' = b_0'$이므로 $\operatorname{Im}(1 - Q) = -\mu k^3a^2b_0'(t)^2$이다. 이것이 $0$이면 $b_0'(t) = 0$이고 그때 $1 - Q = 1$이다. 분모는 $0$이 되지 않는다.

**3.** $\mu = 0.833\ \mathrm{m}$이다. $b_0'(t) = \frac{\cos t}{t} - \frac{\sin t}{t^2}$, $\mathsf{h}_0'(t) = \frac{(t + i)e^{it}}{t^2}$을 넣는다.

| 진동수 | $t$ | $\lvert T \rvert$ | 줄어든 크기 |
|---|---|---|---|
| $50$ Hz | $0.185$ | $1.05$ | $-0.4$ dB |
| $500$ Hz | $1.85$ | $0.159$ | $16.0$ dB |
| $1000$ Hz | $3.70$ | $0.083$ | $21.6$ dB |

$50\ \mathrm{Hz}$에서는 오히려 조금 커진다.

**4. 키우는 진동수.** $t$가 작으면 $b_0'(t) \approx -\frac t3$, $\mathsf{h}_0'(t) \approx \frac{i}{t^2}$이므로 $Q \approx \frac{\mu k^2a}{3}$이다. $k^2 = \frac{3}{\mu a}$ 가까이에서 분모가 작아진다. 안의 공기가 용수철이고 껍질이 추인 진동이다. 이 어림은 $230\ \mathrm{Hz}$를 준다. $t = 0.85$는 그리 작지 않으므로 거칠다. 2의 식을 그대로 계산하면 $|T|$는 $208\ \mathrm{Hz}$ 근처에서 가장 크고 약 $8.7$, 곧 $19$데시벨 커진다.

**전혀 막지 못하는 진동수.** $b_0'(t) = 0$이면 $T = 1$이다. $\tan t = t$이고 가장 작은 양수인 해는 약 $4.4934$이므로 $1216\ \mathrm{Hz}$이다. 이 파수에서는 벽이 단단한 공 안에서 공기가 저절로 울린다. $T = 1$이면 껍질은 점원만 있을 때의 공기와 똑같이 움직이고, 무거운 껍질을 그렇게 움직이는 데 필요한 압력의 차는 안쪽의 울림 $b_0(kr)$가 대어 준다. 울림은 표면에서 속도가 $0$이라 움직임을 바꾸지 않는다.

무거울수록 조용하다는 규칙은 두 곳에서 깨진다.
:::

:::exercise[단일층이 내보내는 에너지]
$D \subseteq \mathbb{R}^3$은 경계가 매끄러운 유계 열린집합, $k > 0$, $\varphi \in C(\partial D)$이고 $A$는 $\operatorname{SL}_k\varphi$의 먼 곳에서의 모양이다.

1. 모든 $z \in \mathbb{R}^3$, $z \ne 0$에서
   $$
   \begin{aligned}
   &\operatorname{Im}\Phi_k(z) \\
   &\ = \frac{k}{16\pi^2}\int_{\mathbb{S}^2}e^{ik\langle w, z \rangle}\,d\sigma(w)
   \end{aligned}
   $$
   임을 보여라.
2. 다음을 증명하라.
   $$
   \begin{aligned}
   &\operatorname{Im}\int_{\partial D}\overline{\varphi}\,\operatorname{Sl}_k\varphi\,d\sigma \\
   &\qquad = k\int_{\mathbb{S}^2}|A|^2\,d\sigma
   \end{aligned}
   $$
3. $\mathbb{R}^3 - \overline{D}$가 연결이고 $\operatorname{Sl}_k\varphi = 0$이면 $\operatorname{SL}_k\varphi$는 바깥에서 $0$임을 2로 설명하라.
4. $D = B(0, a)$, $\varphi = 1$에서 2의 두 쪽을 따로 계산해 견주어라.
:::

:::solution
**1.** $\operatorname{Im}\Phi_k(z) = \frac{\sin(k\lVert z \rVert)}{4\pi\lVert z \rVert} = \frac{k}{4\pi}b_0(k\lVert z \rVert)$이다. [[plane-wave-expansion|평면파의 르장드르 전개]]의 (4)를 $n = 0$, $Y = 1$에 쓰면 $b_0(k\lVert z \rVert)$는 $w$의 함수 $e^{ik\langle w, z \rangle}$의 구면 평균, 곧 적분의 $\frac{1}{4\pi}$배이다.

**2.** $\Phi_k(x - y)$의 실수부를 $C(x, y)$, 허수부를 $S(x, y)$라 하자. 둘 다 실수이고 $x$와 $y$를 바꾸어도 같은 약한 특이 핵이다. [[weakly-singular-integrals-on-a-smooth-surface|매끄러운 곡면의 약한 특이 적분]]의 (2)의 (iii)에 의해 핵 $C$의 작용소를 $\mathsf{A}_C$라 하면
$$
\begin{aligned}
\int_{\partial D}\overline{\varphi}\,\mathsf{A}_C\varphi\,d\sigma &= \int_{\partial D}\varphi\,\mathsf{A}_C\overline{\varphi}\,d\sigma \\
&= \overline{\int_{\partial D}\overline{\varphi}\,\mathsf{A}_C\varphi\,d\sigma}
\end{aligned}
$$
이므로 실수이다. $S$도 마찬가지이다. 따라서 왼쪽은 $\int\overline{\varphi}\,\mathsf{A}_S\varphi\,d\sigma$이다. $S$는 $x = y$까지 연속이므로 보통의 적분이다. 1을 넣고 연속함수의 적분의 순서를 바꾸면
$$
\begin{aligned}
&\frac{k}{16\pi^2}\int_{\mathbb{S}^2} \\
&\ \Bigl(\int_{\partial D}\overline{\varphi(x)}e^{ik\langle w, x \rangle}d\sigma(x)\Bigr) \\
&\ \cdot \Bigl(\int_{\partial D}\varphi(y)e^{-ik\langle w, y \rangle}d\sigma(y)\Bigr)d\sigma(w)
\end{aligned}
$$
이다. 둘째 괄호는 [[single-layer-potential|단일층 퍼텐셜]]의 (1)의 (i)에 의해 $4\pi A(w)$이고 첫째는 그 켤레이다. 그러므로 $k\int_{\mathbb{S}^2}|A|^2\,d\sigma$이다.

**3.** 왼쪽이 $0$이므로 $A = 0$이다($A$는 연속이다). [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (3)에 의해 바깥에서 $0$이다. 오른쪽은 먼 곳으로 나가는 평균 일률에 비례하므로([[far-field-pattern|먼 곳에서의 모양]]의 (2)), 표면의 압력이 $0$인 층은 일을 하지 못하고 소리도 내지 못한다.

**4.** 층 퍼텐셜의 법선도함수의 (4)에서 $\operatorname{Sl}_k1 = ika^2b_0(ka)\mathsf{h}_0(ka)$이고 $\operatorname{Re}\mathsf{h}_0 = b_0$이므로 왼쪽은 $4\pi a^2 \cdot ka^2b_0(ka)^2$이다. 모양은 1과 같은 계산으로 $A = a^2b_0(ka)$이고 오른쪽은 $4\pi ka^4b_0(ka)^2$이다. 같다. $ka = \pi$이면 둘 다 $0$이다.
:::

:::exercise[단단한 공의 방정식이 잃어버리는 성분]
$D = B(0, a)$이고 벽은 단단하다. 들어오는 파동은 $u^i(x) = e^{ik\langle x, d \rangle}$, $t = ka$이며 전체 파동을 $u$라 한다.

1. $D$에서 $u^i = -\operatorname{DL}_ku$이고 표면에서
   $$
   \tfrac12u - \operatorname{Dl}_ku = u^i
   $$
   임을 보여라.
2. 이 방정식의 왼쪽은 $n$차 구면조화함수에 $-it^2b_n(t)\mathsf{h}_n'(t)$를 곱함을 보이고, $u$의 $n$차 성분을 구하라.
3. $a = 1$, $k = \pi$이면 $n = 0$인 성분의 방정식은 무엇이 되는가? 참된 값의 크기는 얼마인가? $k = 3.14$에서 이 수를 $0.001$만큼 잘못 계산하면 성분은 얼마나 틀리는가?
4. 공의 중심에서 $u^i = -\operatorname{DL}_ku$를 읽은 식 하나를 더하면 $n = 0$인 성분이 되살아남을 보여라. $n \ge 1$인 성분이 사라진 파수에서도 이 식이 쓸모 있는가?
:::

:::solution
**1.** [[scattering-by-a-hard-sphere|단단한 공에 의한 산란]]의 산란파 $u^s$와 일계 편도함수는 표면까지 연속이다. [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (2)를 $u^s$에, (1)을 $u^i$에 쓰면 $D$에서
$$
\begin{aligned}
0 &= \operatorname{DL}_ku^s - \operatorname{SL}_k\partial_\nu u^s, \\
u^i &= \operatorname{SL}_k\partial_\nu u^i - \operatorname{DL}_ku^i
\end{aligned}
$$
이다. 둘째에서 첫째를 빼고 $\partial_\nu(u^i + u^s) = 0$을 쓰면 $u^i = -\operatorname{DL}_ku$이다. 안쪽에서 표면으로 다가가면 이중층 퍼텐셜의 (3)에서 $u^i = -(\operatorname{Dl}_ku - \frac12u)$이다.

**2.** 층 퍼텐셜의 법선도함수의 (4)에서 $\frac12Y - \operatorname{Dl}_kY = Y - \bigl(\frac12Y + \operatorname{Dl}_kY\bigr) = \bigl(1 - it^2b_n'(t)\mathsf{h}_n(t)\bigr)Y$이다. [[spherical-hankel-functions|구면 한켈 함수]]의 (2)에서 $b_n\mathsf{h}_n' - b_n'\mathsf{h}_n = \frac{i}{t^2}$이므로 $1 = -it^2(b_n\mathsf{h}_n' - b_n'\mathsf{h}_n)$이고, 괄호는 $-it^2b_n\mathsf{h}_n'$이다.

$u^i$의 $n$차 성분은 $(2n + 1)i^nb_n(t)\operatorname{Leg}_n(\langle \hat{x}, d \rangle)$이므로 $b_n(t) \ne 0$이면 $u$의 성분은
$$
\frac{i\,(2n + 1)\,i^n}{t^2\,\mathsf{h}_n'(t)}\operatorname{Leg}_n(\langle \hat{x}, d \rangle)
$$
이다. $b_n(t) = 0$인 $t$에서도 단단한 공에 의한 산란의 (1)에서 직접 구하면 같은 값이다. $b_n - \frac{b_n'}{\mathsf{h}_n'}\mathsf{h}_n = \frac{i}{t^2\mathsf{h}_n'}$이기 때문이다.

**3.** $b_0(\pi) = 0$이므로 $0 \cdot u_0 = 0$이다. 어떤 수를 넣어도 맞아서 방정식은 이 성분에 대하여 아무 말도 하지 않는다. 참된 값의 크기는 $|\mathsf{h}_0'(t)| = \frac{\sqrt{1 + t^2}}{t^2}$에서 $\frac{1}{\sqrt{1 + \pi^2}} = 0.303$이다.

$k = 3.14$이면 곱하는 수의 크기가 $0.00167$이다. 여기에 실수 $\pm0.001$을 더해 계산하면 성분이 $46$~$60\%$ 틀린다. 소리가 사라지거나 커지는 진동수가 아닌데도 계산만 무너진다.

**4.** $D$에서 $\operatorname{DL}_kY$는 $it^2\mathsf{h}_n'(t)b_n(kr)Y$이다. 중심에서 $b_0 = 1$이고 $n \ge 1$이면 $b_n(kr) \to 0$이므로, 더한 식은
$$
-it^2\,\mathsf{h}_0'(t)\,u_0 = u^i(0) = 1
$$
이다. $\mathsf{h}_0'(t) \ne 0$이므로 $u_0 = \frac{i}{t^2\mathsf{h}_0'(t)}$으로 정해지고 2의 값과 같다.

$n \ge 1$이면 중심의 식에 그 성분이 나타나지 않아 쓸모가 없다. 중심이 아닌 점 $r_0\omega$를 쓰더라도 $b_n(kr_0) = 0$이거나 $Y(\omega) = 0$인 자리이면 같은 일이 생긴다. 점을 잘 골라야 하고, 점은 적어도 사라진 차원만큼 있어야 한다.
:::

:::exercise[모서리에서는 왜 안 되는가]
$k = 0$이고 $D = (0, 1)^3$이라 하자. 이중층 퍼텐셜의 핵은 면의 안쪽 점에서 $K(x, y) = \dfrac{\langle x - y, \nu(y) \rangle}{4\pi\lVert x - y \rVert^3}$이다. $0 < \varepsilon < \frac12$이고 $x_\varepsilon = (\varepsilon, \frac12, 0)$이다.

1. $y_\varepsilon = (0, \frac12, \varepsilon)$일 때 $|K(x_\varepsilon, y_\varepsilon)|\,\lVert x_\varepsilon - y_\varepsilon \rVert$를 구하라. 매끄러운 곡면의 어느 성질이 깨지는가?
2. $0 < \delta < \frac12$라 하자. 면 $x_1 = 0$ 위에서 $(0, \frac12, 0)$까지의 거리가 $\delta$보다 작은 반원판을 $H_\delta$라 할 때
   $$
   \begin{aligned}
   &\int_{H_\delta}|K(x_\varepsilon, y)|\,d\sigma(y) \\
   &\ = \frac14\Bigl(1 - \frac{\varepsilon}{\sqrt{\varepsilon^2 + \delta^2}}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. 모든 $x$, $y$에서 $|K(x, y)| \le \frac{M}{\lVert x - y \rVert}$인 $M$이 없음을 2만으로 보여라. 매끄러운 곡면에서 쓴 논증 가운데 무엇을 쓸 수 없게 되는가? 정육면체의 바깥 디리클레 문제에 해가 없다는 말인가?
:::

:::solution
**1.** 면 $x_1 = 0$에서 $\nu = (-1, 0, 0)$이므로 $\langle x_\varepsilon - y, \nu \rangle = -\varepsilon$이다. $\lVert x_\varepsilon - y_\varepsilon \rVert = \sqrt2\,\varepsilon$이므로 값은 $\frac{\varepsilon}{4\pi \cdot 2\varepsilon^2} = \frac{1}{8\pi\varepsilon}$이고 $\varepsilon \to 0+$이면 한없이 커진다.

깨진 것은 매끄러운 곡면의 약한 특이 적분의 (3)의 (i)이다. 매끄러우면 $|\langle x - y, \nu(y) \rangle|$가 거리의 제곱으로 작아진다. 여기서는 거리와 같은 빠르기로만 작아진다.

**2.** $H_\delta$의 점을 $(0, \frac12 + \rho\cos\alpha, \rho\sin\alpha)$, $0 < \alpha < \pi$로 쓰면 $\lVert x_\varepsilon - y \rVert^2 = \varepsilon^2 + \rho^2$이다. 적분은
$$
\begin{aligned}
&\frac{\varepsilon}{4\pi}\int_0^\delta\frac{\pi\rho\,d\rho}{(\varepsilon^2 + \rho^2)^{3/2}} \\
&\qquad = \frac\varepsilon4\Bigl(\frac1\varepsilon - \frac{1}{\sqrt{\varepsilon^2 + \delta^2}}\Bigr)
\end{aligned}
$$
이다.

**3.** 그런 $M$이 있으면 $\lVert x_\varepsilon - y \rVert \ge \rho$이므로 2의 적분은 $\int_0^\delta\frac M\rho\pi\rho\,d\rho = \pi M\delta$ 이하이다. $\delta < \frac{1}{4\pi M}$을 고정하고 $\varepsilon \to 0+$으로 보내면 왼쪽은 $\frac14$로 가고 오른쪽은 $\frac14$보다 작다. 모순이다.

매끄러운 곡면에서는 $y$가 $x$에 가까운 부분의 몫이 $x$에 대하여 고르게 작았다. 그래서 가까운 곳을 잘라 낸 작용소로 어림할 수 있었고, 콤팩트 작용소라는 것과 단사이면 전사라는 것(같은 항목의 (2)와 (5))이 나왔다. 모서리 가까이에서는 $\delta$를 아무리 줄여도 $\frac14$만큼이 남는다.

해가 없다는 말은 아니다. [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 (2)의 가정이 깨졌으니 그 정리로는 알 수 없다는 말이다. 해가 많아야 하나라는 것은 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (1)과 (3)이 경계의 매끄러움 없이 $k > 0$에서 말해 준다.
:::

:::exercise[벽을 멀리 두면 괜찮을까]
$D = \emptyset$, $k > 0$이고 $k$는 $\pi$의 배수가 아니라 하자. $f$는 $r < 1$에서 $\dfrac{\sin\pi r}{r}$(원점에서는 $\pi$), $r \ge 1$에서 $0$이다. $-\operatorname{lap} u - k^2u = f$이고 방사하며 $r$만의 함수인 $u$를 생각한다. $w(r) = ru(r)$로 쓴다.

1. $w$를 구하고
   $$
   u(0) = \frac{\pi}{\pi^2 - k^2}\bigl(1 + e^{ik}\bigr)
   $$
   임을 보여라.
2. $R > 1$에서 잘라 내고 $r = R$에서 $\partial_ru = \operatorname{DtN}_Ru$를 주면 $w$에 대하여 어떤 조건인가? 답은 $R$에 따라 달라지는가?
3. 대신 $r = R$에 부드러운 벽을 두고 $u = 0$을 준 답을 $u_R$이라 하자. $\sin kR \ne 0$일 때
   $$
   \begin{aligned}
   &|u_R(0) - u(0)| \\
   &\ = \frac{\pi|\sin k|}{|\pi^2 - k^2|\,|\sin kR|}
   \end{aligned}
   $$
   임을 보여라. $R$을 키우면 나아지는가? $k = 1$에서 $R = 2, 4, 8, 16$의 오차를 구하라.
:::

:::solution
**1.** $\operatorname{lap} u = \frac{w''}{r}$이므로 $-w'' - k^2w = \sin\pi r$($r < 1$), $-w'' - k^2w = 0$($r > 1$)이고 $w(0) = 0$이다. 안에서는 $w = \frac{\sin\pi r}{\pi^2 - k^2} + B\sin kr$, 밖에서는 방사하므로 $w = Ce^{ikr}$이다. $r = 1$에서 $w$와 $w'$이 이어지면
$$
\begin{aligned}
B\sin k &= Ce^{ik}, \\
-\frac{\pi}{\pi^2 - k^2} + Bk\cos k &= ikCe^{ik}
\end{aligned}
$$
이다. 첫 식을 둘째에 넣으면 $Bke^{-ik} = \frac{\pi}{\pi^2 - k^2}$이므로
$$
B = \frac{\pi e^{ik}}{k(\pi^2 - k^2)}, \quad C = \frac{\pi\sin k}{k(\pi^2 - k^2)}
$$
이다. $r \to 0+$이면 $\frac wr \to \frac{\pi}{\pi^2 - k^2} + kB$이고 적은 값이다.

**2.** $r$만의 함수는 $n = 0$인 성분이고 구면의 디리클레–노이만 작용소의 (5)에서 $\mathfrak{z}_0(kR) = ikR - 1$이므로 조건은 $\partial_ru = \bigl(ik - \frac1R\bigr)u$이다. $\partial_ru = \frac{w'}{R} - \frac{w}{R^2}$이므로 $w'(R) = ikw(R)$와 같다. $r > 1$에서 $w$는 $e^{ikr}$와 $e^{-ikr}$의 일차결합이고, 이 조건은 $R$이 무엇이든 둘째의 계수가 $0$이라는 말이다. 답은 $R$과 상관없고 1의 것이다. [[exterior-problems-on-a-truncated-domain|잘라 낸 영역에서 푸는 바깥 문제]]의 (3)의 (iii)이 일반적으로 말하는 것이다.

**3.** 밖에서 $w_R = C_R\sin k(R - r)$, 안에서 계수를 $B_R$이라 하면
$$
\begin{aligned}
&B_R\sin k = C_R\sin k(R - 1), \\
&B_Rk\cos k - \frac{\pi}{\pi^2 - k^2} \\
&\quad = -kC_R\cos k(R - 1)
\end{aligned}
$$
이고, $C_R$을 없애면 $B_R = \frac{\pi}{k(\pi^2 - k^2)} \cdot \frac{\sin k(R - 1)}{\sin kR}$이다.
$$
\begin{aligned}
&\sin k(R - 1) - e^{ik}\sin kR \\
&\quad = -e^{ikR}\sin k
\end{aligned}
$$
이므로 $|u_R(0) - u(0)| = k|B_R - B|$는 적은 값이다.

$|\sin kR| \le 1$이므로 오차는 $R$을 어떻게 잡아도 $\frac{\pi|\sin k|}{|\pi^2 - k^2|}$보다 작아지지 않는다. $k = 1$이면 이 수는 $0.298$이고 $|u(0)| = 0.622$이다.

| $R$ | $u_R(0)$ | 오차 |
|---|---|---|
| $2$ | $0.682$ | $0.328$ |
| $4$ | $0.288$ | $0.394$ |
| $8$ | $0.589$ | $0.301$ |
| $16$ | $-0.446$ | $1.035$ |

벽에서 되돌아온 파동은 멀리 갔다 와도 흡수되지 않는다. $w$의 크기는 거리에 따라 줄지 않으므로 벽이 멀어도 같은 세기로 돌아오고, $kR$이 $\pi$의 배수에 가까우면 방이 울린다. $u_R$은 실수이므로 내보내는 에너지도 $0$이다. 해가 거리에 따라 빨리 줄어드는 문제에서 통하던 방법이 여기서는 통하지 않는다.
:::

:::exercise[곡면만 나눌까 부피를 나눌까]
$k > 0$이고 물체는 반지름이 $1\ \mathrm{m}$쯤, 음속은 $340\ \mathrm{m/s}$이다.

1. 경우마다 해가 있고 하나뿐이라는 것을 이 단원까지의 어느 정리로 아는지, 어떤 방법으로 계산할지 말하라. 아직 모르는 것이 있으면 무엇인지 말하라.
   - (가) 매끄러운 부드러운 물체. 먼 곳에서의 모양만 필요하다.
   - (나) 매끄러운 물체의 벽이 단단하고, 표면의 $\partial_\nu u$가 연속함수로 주어진다.
   - (다) 물체가 없고, 반지름 $1\ \mathrm{m}$인 공 안에서 음속이 자리마다 달라진다. 원천도 그 안에 있다.
   - (라) 정육면체 모양의 부드러운 물체.
2. 파장마다 여섯 점씩 잡는다고 하자. 반지름이 $1\ \mathrm{m}$인 구면 위의 점의 개수와, $1 < r < 1.5$인 껍질 속의 점의 개수를 $1000\ \mathrm{Hz}$와 $4000\ \mathrm{Hz}$에서 어림하라.
3. 행렬의 칸 하나에 $16$바이트가 든다. 구면의 행렬은 모든 칸이 차 있고, 껍질의 행렬은 한 줄에 $27$칸만 차 있다고 하자. 기억 공간을 견주고, 미지수가 적은 쪽이 늘 유리한지 말하라.
:::

:::solution
**1. (가)** 결합 적분방정식의 (2)와 (3)이 해가 정확히 하나 있다고 말하고 먼 곳에서의 모양의 식도 준다. [[boundary-integral-equation-method|경계적분방정식의 방법]]으로 푼다. 경계가 매끄러운 모든 물체에서 되고, 바깥이 연결이기만 하면 된다.

**(나)** 결합 적분방정식의 정리는 경계의 값이 주어진 문제의 것이므로 쓸 수 없다. 잘라 낸 영역에서 푸는 바깥 문제의 (2)를 $\beta = 0$으로 쓰면 약한 뜻의 해가 정확히 하나 있고, (3)의 (ii)로 바깥 전체로 이어진다. 해의 일계 편도함수가 벽까지 연속인지는 그 정리가 말하지 않는다. 연속이라면 (4)가 보통의 뜻의 해라고 말한다. 계산은 물체와 구면 $S_R$ 사이를 나누어 한다.

**(다)** 매질이 고르지 않으므로 곡면 위의 적분방정식만으로는 안 된다. 같은 항목의 (6)을 쓴다. 이 정리는 존재를 유일성으로 바꾸어 줄 뿐이다. 원천이 없을 때의 해가 $0$뿐이라는 것을 따로 보여야 하고, 아직 모르는 것이 이것이다. 그런 해가 공 밖에서 $0$이라는 것까지는 (6)이 준다.

**(라)** 해가 많아야 하나라는 것은 바깥 문제의 유일성의 (1)에서 안다. 존재는 이 단원의 정리로 나오지 않는다. 결합 적분방정식도 잘라 낸 영역의 정리도 경계가 매끄럽다고 가정한다.

**2.** 구면에서는 점이 $(\lambda/6)^2$의 넓이마다, 껍질에서는 $(\lambda/6)^3$의 부피마다 하나이다. 넓이는 $4\pi = 12.57\ \mathrm{m^2}$, 부피는 $\frac{4\pi}{3}(1.5^3 - 1) = 9.948\ \mathrm{m^3}$이다.

| | $1000$ Hz ($\lambda = 0.34$ m) | $4000$ Hz ($\lambda = 0.085$ m) |
|---|---|---|
| 구면 | 약 $3900$ | 약 $6.3$만 |
| 껍질 | 약 $5.5$만 | 약 $350$만 |

진동수가 네 배이면 구면은 $16$배, 껍질은 $64$배이다.

**3.** 구면의 점의 개수를 $N$이라 하면 $16N^2$바이트이고, 껍질은 $16 \cdot 27$에 점의 개수를 곱한 것이다.

| | $1000$ Hz | $4000$ Hz |
|---|---|---|
| 구면 | 약 $0.25$ GB | 약 $63$ GB |
| 껍질 | 약 $0.024$ GB | 약 $1.5$ GB |

미지수는 구면이 훨씬 적지만 기억 공간은 이 셈에서 껍질이 적다. 행렬의 칸은 구면에서 진동수의 네제곱, 껍질에서 세제곱으로 는다. 그래도 어느 쪽이 낫다고 이 표만으로 정할 수는 없다. 껍질 쪽에는 $S_R$에서 $\operatorname{DtN}_R$을 다루는 칸을 세지 않았고, 껍질이 두꺼워야 하면 부피가 늘며, 연립방정식을 푸는 시간도 따로 보아야 한다. 먼 곳에서의 모양만 필요하고 행렬을 통째로 적지 않는 방법을 쓸 수 있으면 구면 쪽의 사정이 달라진다.
:::
