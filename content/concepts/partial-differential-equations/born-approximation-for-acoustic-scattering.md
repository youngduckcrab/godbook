---
title: 음향 산란의 보른 근사
title_en: The Born Approximation for Acoustic Scattering
aliases: [음향의 보른 근사, 한 번 튄 산란의 근사, 레일리–간스 근사, Born approximation, single scattering approximation, Rayleigh–Gans approximation]
kind: method
field: partial-differential-equations
msc: ["35P25", "76Q05", "78A46"]
level: grad
summary: 대비가 작은 매질 안의 파동을 들어온 파동으로 바꾸어 산란 진폭을 한 번의 적분으로 어림하는 방법이다. 오차의 한계를 증명하고, 어림한 진폭이 대비의 푸리에 변환이라는 것과 에너지의 등식을 어긴다는 것을 보인다.
requires: [scattering-amplitude-and-cross-sections, lippmann-schwinger-equation-for-acoustic-scattering, optical-theorem-for-acoustic-scattering, fourier-transform-on-rn, fourier-transform-on-l2-of-rn, mean-value-property-for-the-helmholtz-equation, scattering-by-a-penetrable-sphere]
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2.1절 식 (2.6)–(2.7) p.4"
    checked: original
    note: "평면에서 전체 파동을 노이만 급수의 앞 두 항으로 바꾼 진폭을 적고, 모든 방향의 진폭을 아는 것이 반지름이 파수의 두 배인 원판에서 대비의 푸리에 변환을 아는 것과 같다고 말한다. (2)의 (i)이 그 공간의 꼴이다. 오차의 한계와 (3)–(5)는 이 사이트에서 썼다."
  - ref: mansuripur-scattering-tutorial
    loc: "9절 식 (101)–(104) p.23, 10절 식 (108)–(111) p.24"
    checked: original
    note: "전자기파와 슈뢰딩거 방정식에서 적분 안의 파동을 들어온 파동으로 바꾸는 첫째 보른 근사와, 진폭이 두 방향의 차에서의 푸리에 변환이 되는 것을 견주었다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (48)–(50) pp.142–143, 문제 7.3 p.146"
    checked: original
    note: "양자역학의 퍼텐셜 산란에서 급수의 첫째 항만 남긴 진폭이 운동량의 차에서의 푸리에 변환이라는 것을 적고, 문제 7.3 에서 유카와 퍼텐셜의 단면적을 이 근사로 구한다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "20.2절 식 (20.6) p.102, 20.4절과 20.5절 식 (20.11)–(20.15) p.103, 30.8절 식 (30.45) p.148"
    checked: original
    note: "단면적을 퍼텐셜의 푸리에 변환으로 적는 식을 보른 근사라 하고, 공 대칭인 퍼텐셜에서 그 푸리에 변환을 반지름에 대한 적분 하나로 줄인다. (3)은 그 적분을 상수인 공에서 셈한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이다. $q$, $m = q - 1$, $R$, $Q = B(0, R)$, $|m| \le M$, $\theta = \frac{k^2R^2M}{2}$, 전체 파동 $u$, 산란 진폭의 급수의 항 $A_j$는 [[lippmann-schwinger-equation-for-acoustic-scattering|음향 산란의 리프만–슈윙거 방정식]]의 것이고, $\mathsf{p}_d$, $A(\hat{x}, d)$, $\Sigma_{\mathrm{sc}}$는 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 것이다. $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]이다.

**보른 근사**(Born approximation)는 매질 안의 전체 파동을 들어온 평면파로 바꾸어 진폭을 어림하는 다음 절차이다.

- **쓸 수 있는 때.** 매질에 벽이 없고 굴절률이 둘레와 조금 다르며, $\theta$가 $1$보다 훨씬 작을 때. 진폭에서 매질의 모양을 되짚는 첫 어림으로도 쓴다.
- **첫째 단계.** $m$이 $0$이 아닌 곳을 담는 가장 작은 공을 찾아 원점을 그 중심에 두고 $\theta$를 셈한다.
- **둘째 단계.** 진폭의 식에서 $u$를 $\mathsf{p}_d$로 바꾼다. 곧
  $$
  \begin{aligned}
  &A_{\mathrm{B}}(\hat{x}, d) = A_1(\hat{x}, d) \\
  &\ = \frac{k^2}{4\pi} \\
  &\quad \cdot \int_Qe^{-ik\langle \hat{x} - d, y \rangle}m(y)\,dy
  \end{aligned}
  $$
  를 셈한다.
- **셋째 단계.** (1)로 오차의 한계를 셈하고, 모자라면 $A_2$를 더하거나 적분방정식을 수치로 푼다.
- **안 되는 때.** 벽이 있는 물체, $\theta$가 $1$에 가깝거나 더 클 때, 에너지의 균형이나 앞쪽 진폭의 허수부가 필요할 때.

다음이 성립한다.

1. (**오차**) $\theta < 1$이면 $u^i = \mathsf{p}_d$에 대한 전체 파동 $u$가 정확히 하나이고
   $$
   \begin{aligned}
   &|u - \mathsf{p}_d| \le \frac{\theta}{1 - \theta} \quad (\mathbb{R}^3\text{에서}), \\
   &|A - A_{\mathrm{B}}| \le \frac{2R}{3} \cdot \frac{\theta^2}{1 - \theta}
   \end{aligned}
   $$
   이다.
2. (**푸리에 변환**)
   $$
   \begin{aligned}
   &A_{\mathrm{B}}(\hat{x}, d) \\
   &\ = \frac{k^2}{4\pi}\,\mathsf{F}m\Bigl(\frac{k(\hat{x} - d)}{2\pi}\Bigr)
   \end{aligned}
   $$
   이다.
   - (i) $\hat{x}, d \in \mathbb{S}^2$가 모두 움직일 때 $\frac{k(\hat{x} - d)}{2\pi}$ 전체는 닫힌 공 $C(0, \frac k\pi)$이다. 그러므로 한 파수에서 모든 $A_{\mathrm{B}}$를 아는 것은 이 공에서 $\mathsf{F}m$을 아는 것과 같다.
   - (ii) 두 대비 $m_1$, $m_2$의 $A_{\mathrm{B}}$가 한 파수 $k$에서 모든 방향의 짝에서 같으면, $m_1$과 $m_2$는 $\mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$의 같은 원소를 준다.
3. (**고른 공**) $0 < a \le R$이고 $r < a$에서 $m = m_0$(상수), $r \ge a$에서 $m = 0$이라 하자. $\tau = ka\lVert \hat{x} - d \rVert$라 하면 $\tau > 0$일 때
   $$
   A_{\mathrm{B}} = k^2m_0a^3\,\frac{\sin\tau - \tau\cos\tau}{\tau^3}
   $$
   이고, $\tau = 0$이면 $A_{\mathrm{B}} = \frac13k^2m_0a^3$이다.
4. (**작은 공**) (3)에서 $m_0$을 고정하고 $ka \to 0+$로 보내면, 정확한 진폭에 대하여
   $$
   \begin{aligned}
   &\frac{A(\hat{x}, d)}{k^2a^3} \to \frac{m_0}{3} \ \text{(고르게)}, \\
   &\frac{\Sigma_{\mathrm{sc}}}{k^4a^6} \to \frac{4\pi|m_0|^2}{9}
   \end{aligned}
   $$
   이다.
5. (**에너지의 등식을 어긴다**) $m$이 실숫값이라 하자. $A_{\mathrm{B}}(d, d)$는 실수이다. 따라서 흡수가 없을 때의 [[optical-theorem-for-acoustic-scattering|광학 정리]]의 등식에 $A_{\mathrm{B}}$를 넣은 것이 성립하는 것은 정확히 $A_{\mathrm{B}}(\cdot, d) = 0$일 때이다. 그 대신
   $$
   \begin{aligned}
   &\int_{\mathbb{S}^2}|A_1(\hat{x}, d)|^2\,d\sigma(\hat{x}) \\
   &\quad = \frac{4\pi}{k}\operatorname{Im}A_2(d, d)
   \end{aligned}
   $$
   이다.
:::

:::english
The space dimension is $3$ and $k > 0$. Let $q$, $m = q - 1$, $R$, $Q = B(0, R)$, $|m| \le M$, $\theta = \frac{k^2R^2M}{2}$, the total wave $u$ and the terms $A_j$ of the series for the amplitude be those of the item on the Lippmann–Schwinger equation, and $\mathsf{p}_d$, $A(\hat{x}, d)$, $\Sigma_{\mathrm{sc}}$ those of the item on the scattering amplitude and cross sections. $\mathsf{F}$ is the Fourier transform on $\mathbb{R}^n$.

The **Born approximation** is the following procedure, which estimates the amplitude by replacing the total wave in the medium by the incident plane wave.

- **When it applies.** When the medium has no walls, its refractive index differs little from that of the surroundings, and $\theta$ is much smaller than $1$. It is also a first approximation for recovering the medium from amplitudes.
- **First step.** Find the smallest ball containing the places where $m$ is not $0$, put the origin at its centre, and compute $\theta$.
- **Second step.** Replace $u$ by $\mathsf{p}_d$ in the formula for the amplitude, that is, compute
  $$
  \begin{aligned}
  &A_{\mathrm{B}}(\hat{x}, d) = A_1(\hat{x}, d) \\
  &\ = \frac{k^2}{4\pi} \\
  &\quad \cdot \int_Qe^{-ik\langle \hat{x} - d, y \rangle}m(y)\,dy .
  \end{aligned}
  $$
- **Third step.** Compute the error bound in (1); if it is not good enough, add $A_2$ or solve the integral equation numerically.
- **When it fails.** For obstacles with walls, when $\theta$ is near $1$ or larger, and when the energy balance or the imaginary part of the forward amplitude is needed.

The following hold.

1. (**Error**) If $\theta < 1$, there is exactly one total wave $u$ for $u^i = \mathsf{p}_d$, and
   $$
   \begin{aligned}
   &|u - \mathsf{p}_d| \le \frac{\theta}{1 - \theta} \quad (\text{in } \mathbb{R}^3), \\
   &|A - A_{\mathrm{B}}| \le \frac{2R}{3} \cdot \frac{\theta^2}{1 - \theta} .
   \end{aligned}
   $$
2. (**Fourier transform**)
   $$
   \begin{aligned}
   &A_{\mathrm{B}}(\hat{x}, d) \\
   &\ = \frac{k^2}{4\pi}\,\mathsf{F}m\Bigl(\frac{k(\hat{x} - d)}{2\pi}\Bigr) .
   \end{aligned}
   $$
   - (i) When $\hat{x}$ and $d$ run through $\mathbb{S}^2$, the points $\frac{k(\hat{x} - d)}{2\pi}$ fill the closed ball $C(0, \frac k\pi)$. So knowing all $A_{\mathrm{B}}$ at one wave number is the same as knowing $\mathsf{F}m$ on this ball.
   - (ii) If $A_{\mathrm{B}}$ for two contrasts $m_1$, $m_2$ agrees at one wave number $k$ for all pairs of directions, then $m_1$ and $m_2$ give the same element of $\mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$.
3. (**A homogeneous ball**) Let $0 < a \le R$, $m = m_0$ (constant) for $r < a$ and $m = 0$ for $r \ge a$. With $\tau = ka\lVert \hat{x} - d \rVert$ we have, for $\tau > 0$,
   $$
   A_{\mathrm{B}} = k^2m_0a^3\,\frac{\sin\tau - \tau\cos\tau}{\tau^3} ,
   $$
   and $A_{\mathrm{B}} = \frac13k^2m_0a^3$ for $\tau = 0$.
4. (**A small ball**) If in (3) $m_0$ is fixed and $ka \to 0+$, then for the exact amplitude
   $$
   \begin{aligned}
   &\frac{A(\hat{x}, d)}{k^2a^3} \to \frac{m_0}{3} \ \text{(uniformly)}, \\
   &\frac{\Sigma_{\mathrm{sc}}}{k^4a^6} \to \frac{4\pi|m_0|^2}{9} .
   \end{aligned}
   $$
5. (**The energy identity is violated**) Let $m$ be real-valued. Then $A_{\mathrm{B}}(d, d)$ is real. Hence the identity of the optical theorem without absorption holds with $A_{\mathrm{B}}$ inserted exactly when $A_{\mathrm{B}}(\cdot, d) = 0$. Instead
   $$
   \begin{aligned}
   &\int_{\mathbb{S}^2}|A_1(\hat{x}, d)|^2\,d\sigma(\hat{x}) \\
   &\quad = \frac{4\pi}{k}\operatorname{Im}A_2(d, d) .
   \end{aligned}
   $$
:::

## 직관

옅은 안개 너머의 불빛을 보면 불빛은 거의 그대로 오고, 물방울마다 조금씩 튄 빛이 둘레를 뿌옇게 만듭니다. 안개가 옅으면 한 번 튄 빛이 또 튀는 일은 드뭅니다. 그러면 물방울마다 닿는 빛을 처음 들어온 빛으로 보아도 됩니다.

보른 근사는 이 생각을 식에 옮긴 것입니다. 산란파의 식에는 매질 안의 전체 파동 $u$가 들어 있어서 먼저 방정식을 풀어야 합니다. 그 자리에 이미 아는 평면파를 넣으면 방정식이 적분으로 바뀝니다.

얻는 것이 하나 더 있습니다. 나오는 적분이 대비의 푸리에 변환입니다. 방향 $d$로 비추고 $\hat{x}$에서 재면 $\hat{x} - d$에 해당하는 물결무늬가 매질에 얼마나 들어 있는지를 잰 것이 됩니다. $\lVert \hat{x} - d \rVert$는 $2$를 넘지 못하므로 볼 수 있는 물결의 주기는 파장의 절반까지입니다. 그보다 촘촘한 무늬는 자료에 바로 나타나지 않습니다.

(2)의 (ii)는 그래도 매질이 하나로 정해진다고 말하지만, 이것은 오차가 전혀 없는 자료에 대한 말입니다. 공 안의 값에서 공 밖의 푸리에 변환을 이어 내는 일은 작은 오차를 크게 키울 수 있으므로, 실제의 되짚기에서는 공 안의 값만으로 만든 흐린 그림을 씁니다.

:::figure{name="born-approximation-for-acoustic-scattering" alt="위 그림은 고른 공의 산란 진폭의 크기를 방향에 따라 그린 것이다. ka가 2이고 대비가 0.3이면 정확한 진폭과 보른 근사가 앞쪽에서 크고 뒤쪽으로 갈수록 작아지며 서로 가깝다. 아래 그림은 두 진폭의 차의 크기로, 앞쪽에서 조금 더 크다."}
(3)의 고른 공에서 $|A|$(파랑)와 $|A_{\mathrm{B}}|$(주황 점선), 둘의 차의 크기(초록)를 $\hat{x}$와 $d$의 사잇각에 대하여 그렸습니다. 세로의 $1$은 앞쪽의 $A_{\mathrm{B}} = \frac13k^2m_0a^3$입니다. 대비를 그대로 두고 $ka$만 키워도 오차가 커집니다. $R = a$, $M = m_0$으로 둔 (1)의 한계는 실제의 오차보다 꽤 클 수 있습니다. 정확한 $A$는 차수마다의 급수를 $n$이 $1.5ka$를 올림한 수에 $10$을 더한 차수가 될 때까지 더해 수치로 계산했습니다.
:::

## 왜 올바른가

:::idea
리프만–슈윙거 방정식의 급수에서 둘째 항부터를 버린 것입니다. 오차는 버린 항들의 크기의 합이고, 에너지의 등식은 대비에 작은 수를 곱한 매질에서 같은 차수의 항을 견주어 얻습니다.
:::

:::hint[1]
$\hat{x} - d = w$를 풀 때에는 $w$에 수직인 단위벡터 $e$를 잡고 $\hat{x} = \frac w2 + se$, $d = -\frac w2 + se$를 찾습니다.
:::

:::hint[2]
(5)에서는 $m$ 대신 $\varepsilon m$을 넣습니다. $A_j$는 $\varepsilon^jA_j$가 됩니다.
:::

:::proof
**1의 증명.** 리프만–슈윙거 방정식의 (2)와 (4)입니다. $A - A_{\mathrm{B}} = \sum_{j \ge 2}A_j$이고 $\sum_{j \ge 2}\frac{2R}{3}\theta^j = \frac{2R}{3} \cdot \frac{\theta^2}{1 - \theta}$입니다.

**2의 증명.** $\mathsf{F}m(\xi) = \int m(y)e^{-2\pi i\langle y, \xi \rangle}\,dy$에 $\xi = \frac{k(\hat{x} - d)}{2\pi}$를 넣으면 첫 식입니다.

(i) $\lVert \hat{x} - d \rVert \le 2$이므로 모두 $C(0, \frac k\pi)$에 듭니다. 거꾸로 $\lVert w \rVert \le 2$이면 $w$에 수직인 단위벡터 $e$를 잡고 $s = \sqrt{1 - \frac14\lVert w \rVert^2}$, $\hat{x} = \frac w2 + se$, $d = -\frac w2 + se$로 둡니다. 둘 다 단위벡터이고 차는 $w$입니다.

(ii) $m = m_1 - m_2$라 하면 $C(0, \frac k\pi)$에서 $\mathsf{F}m = 0$입니다. 단위벡터 $\omega$를 고정합시다. $m$은 유계이고 $\lVert y \rVert > R$에서 $0$이며 $|\langle y, \omega \rangle| \le R$이므로, 지수함수의 급수를 항별로 적분하면 모든 실수 $s$에서
$$
\begin{aligned}
&\mathsf{F}m(s\omega) = \sum_{j=0}^{\infty}\frac{(-2\pi is)^j}{j!} \\
&\quad \cdot \int_Q\langle y, \omega \rangle^jm(y)\,dy
\end{aligned}
$$
입니다. $|s| \le \frac k\pi$에서 이 멱급수의 합이 $0$이므로 계수가 모두 $0$이고, 모든 $s$에서 $\mathsf{F}m(s\omega) = 0$입니다. $\omega$는 임의이므로 $\mathsf{F}m = 0$입니다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (1)과 (2)의 (i)에 의해 $m$이 주는 원소의 푸리에 변환이 $0$이고, 그 변환은 단사이므로 원소도 $0$입니다.

**3의 증명.** $w = k(\hat{x} - d)$라 합시다. $e^{-i\langle w, y \rangle}$의 반지름이 $s$인 구면에서의 평균은 $\frac{\sin(\lVert w \rVert s)}{\lVert w \rVert s}$입니다([[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (1)의 (i)). $w \ne 0$이면
$$
\begin{aligned}
&\int_{B(0, a)}e^{-i\langle w, y \rangle}\,dy \\
&\ = 4\pi\int_0^as^2\,\frac{\sin(\lVert w \rVert s)}{\lVert w \rVert s}\,ds \\
&\ = 4\pi a^3\,\frac{\sin\tau - \tau\cos\tau}{\tau^3}
\end{aligned}
$$
이고 $\tau = \lVert w \rVert a$입니다. $w = 0$이면 적분은 $\frac43\pi a^3$입니다. $\frac{k^2m_0}{4\pi}$를 곱합니다.

**4의 증명.** $R = a$로 잡으면 $\theta = \frac12k^2a^2|m_0|$이고 $ka \to 0$일 때 $0$으로 갑니다. $0 \le \tau \le 2ka$이고 $\tau \to 0$일 때 $\frac{\sin\tau - \tau\cos\tau}{\tau^3} \to \frac13$이므로 $\frac{A_{\mathrm{B}}}{k^2a^3} \to \frac{m_0}{3}$이 고르게 성립합니다. (1)에 의해
$$
\frac{|A - A_{\mathrm{B}}|}{k^2a^3} \le \frac{k^2a^2|m_0|^2}{6(1 - \theta)}
$$
이고 오른쪽은 $0$으로 갑니다. 제곱하여 $\mathbb{S}^2$에서 적분하면 둘째 극한입니다.

**5의 증명.** $A_{\mathrm{B}}(d, d) = \frac{k^2}{4\pi}\int_Qm$은 실수입니다. 그러므로 광학 정리의 오른쪽에 넣으면 $0$이고, 왼쪽 $\int|A_{\mathrm{B}}(\cdot, d)|^2\,d\sigma$는 연속함수의 제곱의 적분이므로 $0$인 것은 정확히 $A_{\mathrm{B}}(\cdot, d) = 0$일 때입니다.

$\varepsilon > 0$에 대하여 $q_\varepsilon = 1 + \varepsilon m$은 실숫값인 매질입니다. 그 $\theta$는 $\varepsilon\theta$이고, $\varepsilon\theta < \frac12$이면 그 진폭은 $\sum_j\varepsilon^jA_j$입니다. 광학 정리의 (1)에서
$$
\begin{aligned}
&\int_{\mathbb{S}^2}\Bigl|\sum_{j \ge 1}\varepsilon^jA_j(\cdot, d)\Bigr|^2\,d\sigma \\
&\quad = \frac{4\pi}{k}\sum_{j \ge 1}\varepsilon^j\operatorname{Im}A_j(d, d)
\end{aligned}
$$
입니다. $\operatorname{Im}A_1(d, d) = 0$이므로 양쪽을 $\varepsilon^2$으로 나눌 수 있고, $\varepsilon \to 0$으로 보내면 $|A_j| \le \frac{2R}{3}\theta^j$에 의해 나머지 항들이 사라져 등식이 나옵니다. $A_1$과 $A_2$의 정의에는 $\theta < 1$이 필요 없으므로 등식은 모든 $\theta$에서 성립합니다.
:::

## 예시와 반례

:::example[공에서 오차를 재어 보기]
반지름이 $1$이고 $m$이 상수인 공에서는 정확한 진폭을 차수마다의 급수로 셈할 수 있습니다([[scattering-by-a-penetrable-sphere|소리가 지나가는 공]]). 아래의 둘째와 넷째 열은 $\langle \hat{x}, d \rangle$을 $-1$부터 $1$까지 $81$개의 값으로 나누어 잰 최댓값입니다.

| $k$, $m$ | $\lvert A \rvert$의 최댓값 | $\theta$ | $\lvert A - A_{\mathrm{B}} \rvert$의 최댓값 | (1)의 한계 |
|---|---|---|---|---|
| $1$, $0.1$ | $0.0341$ | $0.05$ | $0.00110$ | $0.00175$ |
| $1$, $0.01$ | $0.00334$ | $0.005$ | $0.0000107$ | $0.0000168$ |
| $3$, $0.1$ | $0.306$ | $0.45$ | $0.0336$ | $0.245$ |
| $3$, $0.01$ | $0.0301$ | $0.045$ | $0.000336$ | $0.00141$ |

대비가 $10$분의 $1$이 되면 오차는 약 $100$분의 $1$이 됩니다. $k = 3$, $m = 0.1$이면 오차가 진폭의 약 $11$퍼센트입니다. 대비가 작아도 파장에 견주어 큰 매질에서는 오차가 커집니다.
:::

:::example[하늘이 파란 까닭과 같은 셈]
(4)에서 작은 공의 단면적은 $k^4$에 비례합니다. 파장이 절반이 되면 산란이 $16$배가 됩니다. 반지름이 $1$이고 $m = 0.5$인 공에서 $k = 0.1$일 때 셈한 $\Sigma_{\mathrm{sc}}/(k^4|m|^2)$은 $1.39625$이고 극한은 $\frac{4\pi}{9} \approx 1.39626$입니다. 빛은 벡터인 파동이어서 방향에 따른 모양이 다르지만, 작은 알갱이에서 $k^4$이 나오는 것은 같습니다.
:::

:::counterexample[앞쪽 진폭으로 단면적을 구하면 0 이 나온다]
$m$이 실수이고 $k = 1$, $m = 0.1$인 위의 공에서 $A_{\mathrm{B}}(d, d) = \frac{0.1}{3} \approx 0.0333$은 실수입니다. 광학 정리에 넣으면 산란 단면적이 $0$이라는 답이 나옵니다. 참값은 $0.00997$입니다. 보른 근사에서는 모든 방향의 $|A_{\mathrm{B}}|^2$을 더해서 단면적을 구해야 합니다.
:::

:::counterexample[대비만 작으면 된다고 생각하면 틀린다]
대비가 $0.01$이어도 $k = 20$이고 반지름이 $1$이면 $\theta = 2$입니다. 안을 지나는 파동은 밖의 파동보다 조금씩 위상이 밀리고, 먼 길을 가는 동안 그 차가 쌓입니다. 이때 (1)은 아무것도 말해 주지 않습니다.
:::

## 확인 질문

:::check[보른 근사의 진폭은 앞쪽에서 가장 큰가요?]
$m \ge 0$이면 그렇습니다. $|A_{\mathrm{B}}| \le \frac{k^2}{4\pi}\int m$이고 앞쪽에서 같습니다. $m$의 부호가 바뀌면 그렇지 않을 수 있습니다. $\int m = 0$이고 $m \ne 0$이면 앞쪽의 값은 $0$입니다.
:::

:::check[파수를 두 배로 하면 무엇을 더 알게 되나요?]
$\mathsf{F}m$을 아는 공의 반지름이 두 배가 되어 두 배 촘촘한 무늬까지 바로 보입니다. 그 대신 $\theta$가 네 배가 되므로 근사 자체는 나빠집니다.
:::
