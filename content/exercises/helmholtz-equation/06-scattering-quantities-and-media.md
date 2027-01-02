---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[위상 이동 둘로 되살린 산란]
물속에 에너지를 삼키지 않는 공이 있다. 진동수는 매초 $3000$번, $c = 1500$ m/s이고, 이 진동수에서 위상 이동은 $\delta_0 = -0.6$, $\delta_1 = 0.3$이며 나머지는 $0$으로 보아도 된다고 한다. $s = \langle \hat{x}, d \rangle$이다.

1. 산란 진폭 $A$를 $s$의 식으로 적고, 산란 단면적과 앞쪽 진폭을 구하라. 평면파의 세기가 $1$ mW/m²이면 산란되는 일률은 얼마인가?
2. 소리가 가장 약하게 산란되는 각과 그 각에서의 $|A|$를 구하라.
3. 앞쪽 반($s > 0$)으로 나가는 에너지는 전체의 몇 퍼센트인가? 두 위상 이동의 무엇이 앞과 뒤를 가르는가?
:::

:::solution
$k = \frac{2\pi \cdot 3000}{1500} = 4\pi = 12.566$ m⁻¹이다. $p = \sin\delta_0 = -0.5646$, $g = 3\sin\delta_1 = 0.8866$, $\gamma = \cos(\delta_0 - \delta_1) = 0.6216$으로 쓴다.

**1.** $\operatorname{Leg}_0(s) = 1$, $\operatorname{Leg}_1(s) = s$이므로 [[phase-shifts-of-a-sphere|공의 위상 이동]]의 (2)에 의해
$$
\begin{aligned}
A &= \frac1k\bigl(pe^{i\delta_0} + ge^{i\delta_1}s\bigr), \\
\Sigma_{\mathrm{sc}} &= \frac{4\pi}{k^2}\Bigl(p^2 + \frac{g^2}{3}\Bigr) \\
&= 0.0796 \cdot 0.5808 \\
&= 0.0462 \text{ m}^2
\end{aligned}
$$
이다. 앞쪽 진폭은 $s = 1$을 넣어 $0.0303 + 0.0462i$ m이다. 같은 (2)의 마지막 식으로 검산하면 $\frac{4\pi}{k}\operatorname{Im}A = 0.0462$ m²로 맞다($k = 4\pi$여서 두 수가 같다).

[[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 (1)의 (ii)에 의해 일률은 세기와 단면적의 곱이다. $0.0462$ mW, 곧 약 $46$ μW이다.

**2.** 절댓값을 제곱하면
$$
k^2|A|^2 = p^2 + 2pg\gamma s + g^2s^2
$$
이다. 이 이차식은 $s = -\frac{p\gamma}{g} = 0.396$에서 가장 작고, 각은 약 $66.7^\circ$이다. 최솟값은 $p^2(1 - \gamma^2)$이므로
$$
\begin{aligned}
|A| &= \frac{|\sin\delta_0\sin(\delta_0 - \delta_1)|}{k} \\
&= 0.0352 \text{ m}
\end{aligned}
$$
이다. 뒤쪽 $s = -1$의 $0.1046$ m의 약 $3$분의 $1$이다. 두 위상이 $\pi$의 정수배만큼 다르지 않으므로 완전히 지워지는 각은 없다.

**3.** 앞쪽 반은 $2\pi\int_0^1|A|^2\,ds$이므로
$$
\begin{aligned}
&\frac{2\pi}{k^2}\Bigl(p^2 + pg\gamma + \frac{g^2}{3}\Bigr) \\
&\quad = 0.0107 \text{ m}^2
\end{aligned}
$$
이고 전체의 $23$퍼센트이다. 뒤쪽 반에서는 가운데 항의 부호만 바뀐다. 그러므로 앞과 뒤를 가르는 것은 섞인 항 $pg\gamma = 3\sin\delta_0\sin\delta_1\cos(\delta_0 - \delta_1)$이다. 여기서는 $\delta_0 < 0 < \delta_1$이어서 음수이고 뒤로 더 많이 나간다. 이 항은 전체 단면적에는 나타나지 않는다. 단면적 하나만 재어서는 두 차수의 부호 관계를 알 수 없다.
:::

:::exercise[한 차수의 소리를 모두 삼키는 벽]
$n$차 성분
$$
\begin{aligned}
&(2n + 1)\,i^n\,w(r)\operatorname{Leg}_n(s), \\
&w = b_n(kr) + c_n\mathsf{h}_n(kr)
\end{aligned}
$$
하나만 생각한다. $S_n = 1 + 2c_n$이고, 벽의 조건과 $t = ka$는 [[phase-shifts-of-a-sphere|공의 위상 이동]]의 (5)의 것이다.

1. 이 성분이 반지름이 $r$인 구면으로 들여보내는 양 $-\frac1k\int_{S_r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma$는 $r$와 상관없이
   $$
   \Sigma_{\mathrm{abs}, n} = \frac{\pi(2n + 1)}{k^2}(1 - |S_n|^2)
   $$
   임을 보여라. 가장 클 때는 언제이고 그 값은 얼마인가?
2. $n = 0$에서 이 최댓값에 이르는 $\beta$를 구하라.
3. 반지름이 $5$ cm인 공에 $c = 340$ m/s, 매초 $340$번 진동하는 소리가 부딪힌다. 2의 벽과 $\beta = 1$인 벽에서 $\Sigma_{\mathrm{abs}, 0}$을 구하여 공의 그림자의 넓이와 견주어라.
4. $|S_n|$의 값을 알 때 같은 차수의 산란 $\frac{4\pi(2n + 1)}{k^2}|c_n|^2$은 적어도 얼마인가?
:::

:::solution
**1.** $w = \frac12(\overline{\mathsf{h}_n(kr)} + S_n\mathsf{h}_n(kr))$이다. $\overline{w}\,w'$을 펼치면 섞인 두 항의 합은 $\frac k4\bigl(S_n\mathsf{h}_n\mathsf{h}_n' + \overline{S_n\mathsf{h}_n\mathsf{h}_n'}\bigr)$이므로 실수이다. 나머지에서는 [[spherical-hankel-functions|구면 한켈 함수]]의 (2)에 의해 $\operatorname{Im}(\overline{\mathsf{h}_n}\,\mathsf{h}_n')(x) = b_n\mathsf{y}_n' - b_n'\mathsf{y}_n = \frac{1}{x^2}$이다. 따라서
$$
\operatorname{Im}(\overline{w}\,w') = \frac k4 \cdot \frac{|S_n|^2 - 1}{(kr)^2}
$$
이다. [[legendre-polynomials|르장드르 다항식]]의 (2)에 의해 $\int_{\mathbb{S}^2}\operatorname{Leg}_n(s)^2\,d\sigma = 2\pi \cdot \frac{2}{2n + 1}$이므로 구면에서 적분한 값은
$$
\begin{aligned}
&-\frac1k(2n + 1)^2\,r^2 \cdot \frac{4\pi}{2n + 1} \\
&\quad \cdot \frac{|S_n|^2 - 1}{4kr^2}
\end{aligned}
$$
이고, 이것이 적은 식이다. $S_n = 0$일 때 가장 크고 그 값은 $\frac{\pi(2n + 1)}{k^2}$이다. 나가는 쪽의 성분이 하나도 없다는 뜻이다.

**2.** (5)의 식에서 $S_0 = 0$은 $\overline{\mathsf{h}_0'(t)} + i\beta\,\overline{\mathsf{h}_0(t)} = 0$이다. 구면 한켈 함수의 (5)에서 $\frac{t\mathsf{h}_0'(t)}{\mathsf{h}_0(t)} = -1 + it$이므로
$$
\beta = \frac{i(-1 - it)}{t} = 1 - \frac it
$$
이다. $\operatorname{Re}\beta = 1$이므로 에너지를 만들지 않는 벽이고 (5)를 쓸 수 있다.

**3.** $k = 2\pi$ m⁻¹, $t = 0.3142$이고 그림자의 넓이는 $\pi a^2 = 0.00785$ m²이다. 2의 벽 $\beta = 1 - 3.183i$에서는
$$
\Sigma_{\mathrm{abs}, 0} = \frac{\pi}{k^2} = 0.0796 \text{ m}^2
$$
이고 그림자의 $\frac{1}{t^2} = 10.1$배이다.

$\beta = 1$이면 $\mathsf{h}_0'(t) = \bigl(i - \frac1t\bigr)\mathsf{h}_0(t)$이므로 $N = \bigl(2i - \frac1t\bigr)\mathsf{h}_0(t)$이고, $t^2|\mathsf{h}_0(t)|^2 = 1$에서 $t^2|N|^2 = 4 + \frac{1}{t^2}$이다. 그러므로
$$
1 - |S_0|^2 = \frac{4t^2}{4t^2 + 1} = 0.283
$$
이고 $\Sigma_{\mathrm{abs}, 0} = 0.0225$ m²이다. 그림자의 $2.9$배이다. 평평한 벽이라면 수직으로 온 소리를 모두 삼킬 재료를 발랐는데도, 작은 공에서는 삼킬 수 있는 것의 $28$퍼센트만 삼킨다. 가장 좋은 벽의 $\beta$에는 $t$가 들어 있으므로, 같은 벽이 다른 진동수에서도 가장 좋을 수는 없다.

**4.** $|c_n| = \frac12|S_n - 1| \ge \frac12(1 - |S_n|)$이므로 산란은
$$
\frac{\pi(2n + 1)}{k^2}(1 - |S_n|)^2
$$
이상이고, $S_n$이 $0$ 이상인 실수일 때 같다. $|S_n| < 1$이면 이 수는 양수이다. 한 차수에서 무언가를 삼키는 물체는 그 차수에서 반드시 산란도 한다. 모두 삼키면($S_n = 0$) 산란과 흡수가 같다.
:::

:::exercise[앞에서 비춘 그림자와 뒤에서 비춘 그림자]
$D$는 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 물체이고 벽은 부드럽거나 임피던스 벽이다. 벽의 $\beta$는 자리마다 달라도 된다.

1. 모든 $d$에서 $\Sigma_{\mathrm{ext}}(d) = \Sigma_{\mathrm{ext}}(-d)$임을 보여라.
2. 벽이 에너지를 삼키지 않으면 $\Sigma_{\mathrm{sc}}(d) = \Sigma_{\mathrm{sc}}(-d)$이다. 왜 그런가? 벽이 삼키면 무엇이 남는가?
3. $D$와 $\beta$가 $d$에 수직인 평면에 대하여 대칭이면(곧 $Pd = -d$이고 $d$에 수직인 벡터를 그대로 두는 $P$가 $P(D) = D$, $\beta \circ P = \beta$를 만족하면) 벽이 삼켜도 $\Sigma_{\mathrm{sc}}(d) = \Sigma_{\mathrm{sc}}(-d)$임을 보여라.
4. "원뿔 모양의 단단한 물체는 뾰족한 쪽에서 비추면 소리를 덜 산란한다"는 말을 1과 2로 판단하라. 모서리는 매끄럽게 다듬었다고 한다.
:::

:::solution
**1.** [[reciprocity-of-the-far-field|먼 곳 모양의 상반성]]의 (1)에 $\hat{x} = d$를 넣으면 $A(d, d) = A(-d, -d)$이다. [[optical-theorem-for-acoustic-scattering|음향 산란의 광학 정리]]의 (1)에 의해
$$
\begin{aligned}
\Sigma_{\mathrm{ext}}(d) &= \frac{4\pi}{k}\operatorname{Im}A(d, d) \\
&= \frac{4\pi}{k}\operatorname{Im}A(-d, -d) \\
&= \Sigma_{\mathrm{ext}}(-d)
\end{aligned}
$$
이다.

**2.** 삼키지 않으면 산란 진폭과 산란 단면적의 (1)의 (i)에서 $\Sigma_{\mathrm{abs}} = 0$이고 $\Sigma_{\mathrm{sc}} = \Sigma_{\mathrm{ext}}$이다. 삼키는 벽에서는 1에서
$$
\begin{aligned}
&\Sigma_{\mathrm{sc}}(d) - \Sigma_{\mathrm{sc}}(-d) \\
&\quad = \Sigma_{\mathrm{abs}}(-d) - \Sigma_{\mathrm{abs}}(d)
\end{aligned}
$$
만 남는다. 한쪽에서 비출 때 더 많이 삼키면 꼭 그만큼 덜 산란한다. 차가 $0$인지는 이 정리들이 말하지 않는다.

**3.** $P$는 직교행렬이고 $P^{-1} = P$이다. $P$로 옮긴 물체가 본래의 물체와 같으므로 산란 진폭과 산란 단면적의 (3)의 (ii)에서
$$
A(\hat{x}, d) = A(P\hat{x}, Pd) = A(P\hat{x}, -d)
$$
이다. 제곱하여 적분할 때 $\hat{x}$를 $P\hat{x}$로 바꾸어도 구면 위의 적분은 같으므로 두 산란 단면적이 같다.

**4.** 산란되는 에너지의 전체에 대한 말이라면 틀렸다. 단단한 벽은 삼키지 않으므로 2에 의해 뾰족한 쪽에서 비추나 평평한 쪽에서 비추나 $\Sigma_{\mathrm{sc}}$는 같다. 높은 진동수이든 낮은 진동수이든 그렇다.

되돌아오는 소리에 대한 말이라면 이 정리들과 어긋나지 않는다. 뒤쪽 진폭 $A(-d, d)$와 $A(d, -d)$는 상반성으로 서로 묶이지 않는다. 같은 것은 모든 방향에 걸친 합이고, 그 합이 어느 방향으로 나뉘는지는 비추는 쪽에 따라 다를 수 있다.
:::

:::exercise[무엇을 알고 무엇을 물었는가]
물음마다 이 단원의 어느 결과로 답하는지 고르고, 쓰기 전에 확인할 수를 계산하여 답하라. 쓸 것이 없으면 그렇다고 말하라. 매질은 에너지를 만들지 않고($\operatorname{Im}q \ge 0$), 물체의 경계는 매끄러우며 그 바깥은 연결이라고 한다. 공기에서는 $c = 340$ m/s, 물에서는 $c = 1500$ m/s이다.

- (가) 반지름이 $3$ cm인 공 안에 든 울퉁불퉁한 더운 공기 덩어리. $|q - 1| \le 0.05$이고 진동수는 매초 $1000$번이다. 진폭을 한 번의 적분으로 구해도 되는가?
- (나) (가)와 같은데 덩어리가 반지름이 $1$ m인 공을 채운다. 산란 문제에 해가 있는가? (가)의 방법은 어떤가?
- (다) 물속의 부드러운 물체. 반지름이 $1$ cm인 공을 품고 반지름이 $2$ cm인 공에 들어 있다. 매초 $500$번일 때 산란 단면적의 크기는 얼마쯤인가?
- (라) (다)의 물체의 벽이 단단하다.
- (마) 모양도 재료도 모르는 물체가 소리에서 빼앗는 에너지를 마이크 하나로 재고 싶다. 산란된 몫과 삼킨 몫을 나눌 수도 있는가?
- (바) 공기 속의 두 부드러운 물체가 모두 반지름이 $10$ cm인 공 안에 있다. 매초 $1500$번인 평면파 하나를 비추었더니 모든 방향에서 진폭이 정확히 같았다. 두 물체는 같은가? $|A|$만 같았다면 어떤가?
:::

:::solution
**(가)** [[born-approximation-for-acoustic-scattering|음향 산란의 보른 근사]]이다. $k = 18.48$ m⁻¹, $M = 0.05$, $R = 0.03$ m에서
$$
\theta = \frac{k^2R^2M}{2} = 0.0077
$$
이다. (1)에 의해 진폭의 오차는 $\frac{2R}{3} \cdot \frac{\theta^2}{1 - \theta} = 1.2 \times 10^{-6}$ m 이하이다. 모양이 불규칙해도 상관없다. 이 한계가 충분한지는 구한 진폭과 견주어 본다.

**(나)** 해는 있고 하나뿐이다. [[scattering-by-an-inhomogeneous-medium|고르지 않은 매질에 의한 산란]]의 (2)는 대비의 크기나 파장을 묻지 않는다. 그러나 $\theta = 8.5$이므로 보른 근사의 (1)은 아무것도 보장하지 않는다. 대비는 (가)와 같이 작은데 매질이 파장의 여섯 배에 가까운 너비여서, 지나는 동안 위상의 차가 쌓인다. 리프만–슈윙거 방정식을 수치로 풀어야 한다.

**(다)** [[low-frequency-scattering-by-a-soft-obstacle|진동수가 낮을 때의 산란과 용량]]의 (3)이다. $k = 2.094$ m⁻¹이고 바깥 공의 반지름을 곱하면 $0.042$로 작다. 극한값 $\Sigma_0$은
$$
4\pi \cdot 1^2 \le \Sigma_0 \le 4\pi \cdot 2^2
$$
(단위는 cm²)이므로 $12.6$과 $50.3$ cm² 사이이다. 이것은 $k \to 0$의 극한에 대한 말이다. 이 $k$에서의 차는 물체로 정해지는 상수와 $k$의 곱으로 눌리지만, 그 상수의 값은 정리가 주지 않는다.

**(라)** 쓸 것이 없다. (다)의 정리는 부드러운 벽의 것이고, 단단한 벽의 낮은 진동수의 어림은 공에서만([[scattering-by-a-hard-sphere|단단한 공에 의한 산란]]의 (4)) 얻었다. 공의 식을 불규칙한 물체에 쓰면 짐작일 뿐이다.

**(마)** [[optical-theorem-for-acoustic-scattering|음향 산란의 광학 정리]]의 (1)이다. 앞쪽 $\hat{x} = d$에서 진폭의 허수부를 재면 $\Sigma_{\mathrm{ext}}$를 얻는다. 모양과 재료를 몰라도 된다. 산란된 몫과 삼킨 몫을 나누려면 모든 방향의 $|A|^2$을 재어 $\Sigma_{\mathrm{sc}}$를 따로 구해야 한다. 마이크는 위상을 잴 수 있어야 한다. 앞쪽의 $|A|$만으로는 그 정리의 (3)의 한계뿐이다.

**(바)** [[uniqueness-of-a-soft-obstacle|먼 곳 모양이 정하는 물체]]의 (2)이다. $k = 27.72$ m⁻¹, $kR = 2.77 < \pi$이므로 한 방향으로 충분하고 두 물체는 같다. $|A|$만 같다면 그렇게 말할 수 없다. 공 안에 옮길 자리가 있는 물체를 조금 옮기면 물체는 달라지는데, [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 (3)의 (i)에 의해 $|A|$는 그대로이다.
:::

:::exercise[소리가 사라지는 각으로 공의 크기를 재기]
물속($c = 1500$ m/s)에 둘레와 조금 다른 고른 공이 있다. 안에서 $m = q - 1$은 실수인 상수 $m_0$이고 벽은 없다. 매초 $20000$번인 평면파를 비추었더니, 진행 방향에서 재기 시작하여 각을 키울 때 처음으로 소리가 거의 사라지는 각이 $70^\circ$였고, $20^\circ$에서는 $|A| = 3.94 \times 10^{-3}$ m였다.

1. [[born-approximation-for-acoustic-scattering|음향 산란의 보른 근사]]의 (3)으로 공의 반지름을 구하라. $\tan\tau = \tau$의 양의 해는 $4.4934$, $7.7253$, $10.904$, …이다.
2. $|m_0|$을 구하라. 부호도 알 수 있는가?
3. 이 어림을 믿어도 되는지 (1)로 따져라. $m_0 = -0.02$라 하고 정확한 급수를 더한 $|A|$는 $20^\circ$에서 $3.94 \times 10^{-3}$ m, $70^\circ$에서 $2.5 \times 10^{-5}$ m이다.
4. 소리가 거의 사라지는 각이 하나 더 있는가? 어떻게 이 결과를 검산하겠는가?
:::

:::solution
**1.** $k = 83.78$ m⁻¹이다. 두 방향 사이의 각이 $\vartheta$이면 $\lVert \hat{x} - d \rVert = 2\sin\frac\vartheta2$이므로 $\tau = 2ka\sin\frac\vartheta2$이다. $A_{\mathrm{B}}$는 $\tau > 0$에서 정확히 $\sin\tau = \tau\cos\tau$일 때 $0$이고, $\cos\tau = 0$이면 $\sin\tau \ne 0$이므로 이것은 $\tan\tau = \tau$와 같다. 처음으로 사라지는 각이 $70^\circ$이므로
$$
a = \frac{4.4934}{2k\sin35^\circ} = 0.0468 \text{ m}
$$
이다. 지름이 약 $9.4$ cm인 공이다.

**2.** $\vartheta = 20^\circ$이면 $\tau = 1.360$이고 $\frac{\sin\tau - \tau\cos\tau}{\tau^3} = 0.2756$이다. $k^2a^3 = 0.7174$ m이므로
$$
\begin{aligned}
|m_0| &= \frac{3.94 \times 10^{-3}}{0.7174 \cdot 0.2756} \\
&= 0.0199
\end{aligned}
$$
이다. $A_{\mathrm{B}}$는 실수이고 $m_0$의 부호가 그 부호에 들어 있으므로 $|A|$만으로는 부호를 알 수 없다. 위상까지 재면 알 수 있다.

**3.** $ka = 3.917$이고 2의 값을 $0.02$로 올려 잡으면 $\theta = \frac12(ka)^2|m_0| = 0.153$이다. (1)에서
$$
\begin{aligned}
|A - A_{\mathrm{B}}| &\le \frac{2a}{3} \cdot \frac{\theta^2}{1 - \theta} \\
&= 8.7 \times 10^{-4} \text{ m}
\end{aligned}
$$
이다. $20^\circ$에서는 잰 값의 $22$퍼센트이므로, 정리로 따지면 $|m_0|$은 5분의 1쯤 틀릴 수 있다. 게다가 이 한계는 구하려는 $|m_0|$이 $0.02$라고 믿고 셈한 것이다. 앞뒤가 어긋나지 않는다는 확인이지, 대비가 더 크지 않다는 증명은 아니다. $70^\circ$에서는 보장이 더 약하다. 참 진폭은 $0$일 필요가 없고, 정리는 가장 약한 각이 얼마나 옮겨 갈 수 있는지를 말하지 않는다.

주어진 정확한 값과 견주면 실제의 오차는 훨씬 작다. $20^\circ$에서 보른 근사는 $3.95 \times 10^{-3}$ m로 $1$퍼센트 안에서 맞고, $70^\circ$의 참값은 $20^\circ$의 값의 $150$분의 $1$이다. "소리가 사라진다"를 "거의 사라진다"로 읽어야 할 뿐이다.

**4.** 각이 $180^\circ$까지 가는 동안 $\tau$는 $2ka = 7.834$까지 커진다. 둘째 해 $7.7253$은 이보다 작고 셋째 해는 크므로 하나 더 있다. $\sin\frac\vartheta2 = \frac{7.7253}{7.834} = 0.9861$에서 $\vartheta = 161^\circ$이다. 그 각에서도 소리가 약한지 보는 것이 검산이다. 반지름은 첫 각만으로 정했으므로 둘째 각은 아직 쓰지 않은 자료이다. 공이 아니거나 안이 고르지 않으면 맞지 않을 수 있다.
:::

:::exercise[떨어져 있는 작은 공 둘]
$n = 3$이고 부드러운 물체 $D$는 반지름이 $a$인 두 공 $B(p_1, a)$, $B(p_2, a)$를 합친 것이다. $L = \lVert p_1 - p_2 \rVert > 2a$이고 $K = \overline{D}$이다.

1. $E = \mathbb{R}^3 - K$가 연결임을 보여라.
2. 용량이
   $$
   \begin{aligned}
   \frac{8\pi a}{1 + \frac{a}{L - a}} &\le \mathfrak{c}(K) \\
   &\le \frac{8\pi a}{1 + \frac{a}{L + a}}
   \end{aligned}
   $$
   를 만족함을 보여라.
3. $a = 1$ cm, $L = 10$ cm일 때 $\Sigma_0(D) = \lim_{k \to 0+}\Sigma_{\mathrm{sc}}(d)$는 얼마인가? 공 하나일 때의 몇 배인가?
4. $L$을 아주 크게 하면 두 공은 서로 남남이니 $\Sigma_0$은 공 하나의 두 배가 되어야 한다는 주장이 있다. 어디가 틀렸는가?
:::

:::solution
**1.** $x \in E$라 하자. $x$에서 본 공 $C(p_j, a)$는 $p_j - x$ 방향과 직각보다 작은 각을 이루는 방향에만 있다. 공의 점 $y$에서 $\langle y - x, p_j - x \rangle \ge \lVert p_j - x \rVert(\lVert p_j - x \rVert - a) > 0$이기 때문이다. $p_1 - x$와 $p_2 - x$에 모두 수직인 단위벡터 $e$를 잡으면 반직선 $x + \lambda e$($\lambda \ge 0$)는 두 공을 만나지 않고 멀리 간다. $K$를 품는 큰 공의 바깥은 연결이므로 $E$의 모든 점이 $E$ 안에서 이어진다.

**2.** [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (iii)에 의해 $D$의 경계는 매끄럽고, 1에 의해 [[low-frequency-scattering-by-a-soft-obstacle|진동수가 낮을 때의 산란과 용량]]의 가정이 성립한다. $E$에서
$$
v(x) = \frac{a}{\lVert x - p_1 \rVert} + \frac{a}{\lVert x - p_2 \rVert}
$$
로 둔다. 조화이고 먼 곳에서 $0$으로 간다. 한 공의 표면에서 한 항은 $1$이고, 다른 공의 중심까지의 거리는 $L - a$와 $L + a$ 사이이므로 $\partial K$에서
$$
\begin{aligned}
&\mu_- \le v \le \mu_+, \\
&\mu_\pm = 1 + \frac{a}{L \mp a}
\end{aligned}
$$
이다.

$w = \frac{v}{\mu_+} - u_K$는 $\partial K$에서 $0$ 이하이고 먼 곳에서 $0$으로 간다. $\varepsilon > 0$이면 충분히 큰 모든 $\rho$에서 $\lVert x \rVert = \rho$일 때 $w \le \varepsilon$이다. $E$의 점 가운데 $\lVert x \rVert < \rho$인 것과 그 경계로 된 콤팩트 집합에 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (i)을 쓰면 그곳에서 $w \le \varepsilon$이다. $\rho$는 얼마든지 크고 $\varepsilon$은 임의이므로 $E$에서 $w \le 0$이다. 같은 방법으로 $u_K \le \frac{v}{\mu_-}$이다.

$\lVert x \rVert$를 곱하고 먼 곳으로 보내면 $\lVert x \rVert v(x) \to 2a$이고 $\lVert x \rVert u_K(x) \to \frac{\mathfrak{c}(K)}{4\pi}$이므로 $\frac{2a}{\mu_+} \le \frac{\mathfrak{c}(K)}{4\pi} \le \frac{2a}{\mu_-}$이다. 이것이 적은 식이다.

**3.** 그 정리의 (1)에 의해 $\Sigma_0 = \frac{\mathfrak{c}(K)^2}{4\pi}$이고, 공 하나이면 (2)에 의해 $4\pi a^2 = 12.6$ cm²이다. 2에서
$$
\frac{4}{\mu_+^2} \le \frac{\Sigma_0(D)}{4\pi a^2} \le \frac{4}{\mu_-^2}
$$
이고 $\mu_+ = \frac{10}{9}$, $\mu_- = \frac{12}{11}$이다. 배율은 $3.24$와 $3.36$ 사이이고 $\Sigma_0(D)$는 $40.7$ cm²와 $42.2$ cm² 사이이다.

같은 부피를 한 공으로 뭉치면 반지름이 $2^{1/3}a$이므로 배율이 $2^{2/3} = 1.59$뿐이다. 낮은 진동수에서는 나누어 놓은 것이 뭉친 것보다 두 배쯤 많이 산란한다.

**4.** $L \to \infty$이면 배율은 $2$가 아니라 $4$로 간다. $\Sigma_0$은 $L$을 고정하고 $k \to 0$으로 보낸 값이다. 그때 파장은 $L$보다도 훨씬 길어서 두 공이 같은 위상으로 떨고, 먼 곳에서는 에너지가 아니라 진폭이 더해진다. 진폭이 두 배이면 에너지는 네 배이다. 남남처럼 에너지가 더해지려면 두 공의 위상 차가 방향마다 여러 번 돌아야 하고, 그러려면 $kL$이 커야 한다. $L \to \infty$와 $k \to 0$의 순서를 바꾼 것이 잘못이다.
:::

:::exercise[산란이 없으면 매질도 없는가]
$n = 3$, $k = 1$이다. $q_1 > 0$이고 $r < 1$에서 $q = q_1$, $r \ge 1$에서 $q = 1$인 매질에 평면파 대신 공 대칭인 파동 $u^i(x) = b_0(r) = \frac{\sin r}{r}$를 비춘다. 이것은 $\mathbb{R}^3$ 전체의 해이다.

1. $y = \sqrt{q_1}$이라 하자. $y\cot y = \cot1$이고 $\sin y \ne 0$이면 산란파가 $0$임을 보여라.
2. 이런 $q_1 \ne 1$이 무한히 많음을 보이고, 가장 작은 것을 구하라.
3. 그 $q_1$에서 공의 가운데의 파동은 매질이 없을 때의 몇 배인가?
4. "모든 방향에서 들어도 아무 소리도 산란되지 않으면 그곳의 매질은 둘레와 같다"는 말을 판단하라. 이것은 [[scattering-by-an-inhomogeneous-medium|고르지 않은 매질에 의한 산란]]의 유일성과 어긋나는가?
:::

:::solution
**1.** 밖에서 $u = b_0(r)$, 안에서 $u = \alpha\frac{\sin yr}{yr}$로 둔다. 안에서 $\operatorname{lap} u + q_1u = 0$이고 밖에서 $\operatorname{lap} u + u = 0$이다. $ru$는 밖에서 $\sin r$, 안에서 $\frac\alpha y\sin yr$이므로, $r = 1$에서 값과 도함수가 이어지는 조건은
$$
\frac\alpha y\sin y = \sin1, \quad \alpha\cos y = \cos1
$$
이다. 첫 식에서 $\alpha = \frac{y\sin1}{\sin y}$로 두면 둘째 식은 $y\cot y = \cot1$이다. 그러므로 $u$는 $\mathbb{R}^3$에서 연속미분가능하다.

콤팩트 집합 밖에서 $0$이고 연속미분가능한 $\varphi$를 잡고, $r < 1$과 $r > 1$에서 저마다 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]을 쓰면 $r = 1$에서의 두 항이 지워져
$$
\int_{\mathbb{R}^3}(\operatorname{grad}u \cdot \operatorname{grad}\varphi - qu\varphi) = 0
$$
이다. $r > 1$에서 $u - u^i = 0$은 방사하는 해이다. 따라서 $u$는 $u^i$에 대한 전체 파동이고, 고르지 않은 매질에 의한 산란의 (2)에 의해 전체 파동은 이것뿐이다. 매질 밖의 산란파는 $0$이고 먼 곳에서의 모양도 $0$이다.

**2.** $\sin y \ne 0$인 곳에서
$$
(y\cot y)' = \frac{\frac12\sin2y - y}{\sin^2y}
$$
이고 $y > 0$이면 $\sin2y < 2y$이므로 음수이다. $(0, \pi)$에서 $y\cot y$는 순감소이므로 값이 $\cot1$인 것은 $y = 1$뿐이고, 이것은 매질이 없는 $q_1 = 1$이다. 자연수 $j$마다 $(j\pi, (j + 1)\pi)$에서는 $\infty$에서 $-\infty$까지 순감소하므로 정확히 하나씩 있다. 가장 작은 것은 $(\pi, 2\pi)$의 $y = 4.5729$이고
$$
q_1 = 20.91
$$
이다.

**3.** $u^i(0) = 1$이고 $u(0) = \alpha$이므로
$$
\alpha = \frac{4.5729\sin1}{\sin4.5729} = -3.886
$$
이다. 공 가운데의 소리는 크기가 네 배 가까이 되고 부호가 뒤집힌다. 그런데도 밖에서는 아무것도 달라지지 않는다.

**4.** 틀린 말이다. 2의 매질은 둘레와 크게 다르지만 이 파동을 전혀 산란하지 않는다.

유일성과 어긋나지 않는다. 그 정리는 매질과 들어오는 파동이 주어졌을 때 전체 파동이 하나라는 것이고, 거꾸로 산란파 하나가 매질을 정한다는 말이 아니다. 이 파동은 공 안에서 여느 때보다 더 떨며 들어갔다가, 표면에서 밖의 파동과 값과 기울기가 꼭 맞게 나온다.

비추는 파동을 바꾸면 드러난다. 같은 공에 평면파를 비추면 $0$차 성분은 여전히 산란되지 않지만 다른 차수는 그렇지 않다. [[scattering-by-a-penetrable-sphere|소리가 지나가는 공에 의한 산란]]의 (5)의 급수를 더한 값은 $\Sigma_{\mathrm{sc}} = 2.445$이고 거의 모두 $1$차와 $2$차에서 온다.
:::

:::exercise[진폭의 대칭에서 물체의 대칭으로]
$D$는 [[uniqueness-of-a-soft-obstacle|먼 곳 모양이 정하는 물체]]의 가정을 만족하는 부드러운 물체이고 $k > 0$은 고정되어 있다.

1. $D = -D$이면 $A(\hat{x}, d) = A(-\hat{x}, -d)$이다. 거꾸로 무한히 많은 $d$와 모든 $\hat{x}$에서 이 등식이 성립하면 $D = -D$임을 보여라.
2. $A(\hat{x}, d)$가 $\langle \hat{x}, d \rangle$만의 함수이면 $D$는 중심이 원점인 공임을 보여라.
3. $|A(\hat{x}, d)|$가 $\langle \hat{x}, d \rangle$만의 함수라고만 하면 중심이 원점이라는 결론을 얻을 수 있는가?
:::

:::solution
**1.** 앞의 말은 [[reciprocity-of-the-far-field|먼 곳 모양의 상반성]]의 (2)이다. 거꾸로를 보이자. $D' = -D$의 경계는 매끄럽고([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (iv)) 그 바깥 $-E$는 연결이다. [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 (3)의 (ii)를 $Px = -x$에 쓰면 $D'$의 진폭은 $A(-\hat{x}, -d)$이다. 가정에 의해 무한히 많은 $d$에서 $D$와 $D'$의 진폭이 같으므로, 먼 곳 모양이 정하는 물체의 (1)에 의해 $D' = D$이다.

**2.** $P$가 직교행렬이면 $\langle P^{-1}\hat{x}, P^{-1}d \rangle = \langle \hat{x}, d \rangle$이므로 $P(D)$의 진폭 $A(P^{-1}\hat{x}, P^{-1}d)$는 $A(\hat{x}, d)$와 같다. 1과 같은 정리로 모든 $P$에서 $P(D) = D$이다. 노름이 같은 서로 다른 두 점 $x$, $y$는 $x - y$에 수직인 평면에 대한 대칭으로 옮겨지므로, $D$와 $\overline{D}$와 $E$에 점 $x$가 드는지는 $\lVert x \rVert$만으로 정해진다.

$E$의 점의 노름 전체를 $I$라 하자. $E$가 연결이므로 $I$는 구간이고, $E$가 열린집합이며 충분히 먼 점을 모두 품으므로 $I$는 $[0, \infty)$에서 열려 있고 위로 유계가 아니다. $D$는 공집합이 아닌 열린집합이므로 노름이 $s > 0$인 점을 품고 $s \notin I$이다. 따라서 $I$는 $(s, \infty)$에 포함되고, 어떤 $\rho \ge s$에 대하여 $I = (\rho, \infty)$이다. 곧 $\overline{D} = C(0, \rho)$이다.

$D$는 열린집합이므로 $D \subseteq B(0, \rho)$이다. $p \in B(0, \rho)$가 $D$에 들지 않는다면 $p \in \partial D$이고, 경계가 매끄러운 유계 열린집합의 (2)의 (ii)에 의해 충분히 작은 모든 $\lambda > 0$에서 $p + \lambda\nu(p) \notin \overline{D}$이다. 이것은 $p$가 $\overline{D}$의 안쪽 점이라는 것과 모순이다. 그러므로 $D = B(0, \rho)$이다.

**3.** 얻을 수 없다. $D = B(b, \rho)$, $b \ne 0$이면 산란 진폭과 산란 단면적의 (3)의 (i)에 의해 진폭은 중심이 원점인 공의 진폭에 $e^{ik\langle b, d - \hat{x} \rangle}$을 곱한 것이고, $|A|$는 $\langle \hat{x}, d \rangle$만의 함수이다. 위상을 버리면 물체가 놓인 자리를 잃는다. 2의 증명이 멈추는 곳은 진폭이 같다는 데에서 물체가 같다는 것을 얻는 걸음이다.
:::
