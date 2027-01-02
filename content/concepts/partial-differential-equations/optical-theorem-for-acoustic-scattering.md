---
title: 음향 산란의 광학 정리
title_en: The Optical Theorem for Acoustic Scattering
aliases: [광학 정리, 전방 산란 정리, 일반화된 광학 정리, optical theorem, optical cross-section theorem, forward scattering theorem, generalized optical theorem]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "76Q05"]
level: grad
summary: 평면파에서 산란되거나 흡수되어 빠져나간 에너지의 전체가 앞쪽 한 방향의 산란 진폭의 허수부로 정해진다는 것을 증명한다. 두 방향의 평면파에 대한 일반적인 등식과, 단면적의 위쪽 한계도 얻는다.
requires: [scattering-amplitude-and-cross-sections, far-field-pattern, radiation-condition, rellich-lemma-for-the-helmholtz-equation, divergence-theorem-on-smooth-domains, analyticity-of-helmholtz-solutions, boundary-trace-on-smooth-domains]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "8절 식 (88)–(93) pp.20–22"
    checked: original
    note: "전자기파에서, 흡수된 일률과 산란된 일률의 합이 앞쪽의 진폭에 비례한다는 것을 물체를 둘러싼 면의 에너지 흐름을 세 부분으로 나누어 얻는다. (1)의 증명의 얼개가 같다. 스칼라인 음향의 꼴과 (2)–(4)는 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (36)–(40) pp.139–140"
    checked: original
    note: "양자역학의 중심력에서 흡수가 없을 때의 등식을 위상 이동의 급수로 얻는다. 흡수가 없고 공 대칭인 경우에 (1)과 같은 식이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "30.9절 식 (30.46)–(30.50) pp.148–149"
    checked: original
    note: "양자역학에서 산란 행렬이 유니터리라는 것으로부터 같은 정리를 얻는다. 식 (30.47)은 들어오는 상태와 나가는 상태가 다를 때의 등식이며, 흡수가 없을 때의 (2)와 같은 꼴이다. 여기서는 산란 행렬을 쓰지 않고 두 전체 파동에 그린 항등식을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이다. 물체와 매질, $\beta$, $q$, $t$, $R_*$, 평면파 $\mathsf{p}_d$, 산란 진폭 $A(\hat{x}, d)$와 단면적 $\Sigma_{\mathrm{sc}}$, $\Sigma_{\mathrm{abs}}$, $\Sigma_{\mathrm{ext}}$는 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 것이다. 매질에서는 나오는 방향마다 전체 파동이 주어져 있다고 한다. 다음이 성립한다.

1. (**광학 정리**) 모든 $d \in \mathbb{S}^2$에서
   $$
   \Sigma_{\mathrm{ext}}(d) = \frac{4\pi}{k}\operatorname{Im}A(d, d)
   $$
   이다. 흡수가 없으면, 곧 $\operatorname{Re}\beta = 0$이거나 $q$가 실숫값이면 왼쪽은 $\Sigma_{\mathrm{sc}}(d)$이다.
2. (**두 방향의 등식**) $d, d' \in \mathbb{S}^2$에 대한 전체 파동을 $u$, $u'$, 물체에서 그 경계값을 $t$, $t'$이라 하고
   $$
   \begin{aligned}
   &Q(d, d') \\
   &\ = \langle \mathsf{M}_{\operatorname{Re}\beta}\,t, t' \rangle_{\partial D} \quad (\text{물체}), \\
   &Q(d, d') \\
   &\ = k\int_{B(0, R_*)}\operatorname{Im}q\,u\,\overline{u'} \quad (\text{매질})
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   &\frac{1}{2i}\bigl(A(d', d) - \overline{A(d, d')}\bigr) \\
   &\ = \frac{k}{4\pi}\Bigl(\int_{\mathbb{S}^2}A(\hat{x}, d) \\
   &\qquad \cdot \overline{A(\hat{x}, d')}\,d\sigma(\hat{x}) \\
   &\qquad\qquad + Q(d, d')\Bigr)
   \end{aligned}
   $$
   이다. 흡수가 없으면 $Q = 0$이다.
3. (**위쪽 한계**)
   $$
   \Sigma_{\mathrm{sc}}(d) \le \Sigma_{\mathrm{ext}}(d) \le \frac{4\pi}{k}|A(d, d)|
   $$
   이다.
4. (**앞쪽 진폭이 실수이면 산란이 없다**) $\operatorname{Im}A(d, d) \ge 0$이다. $\operatorname{Im}A(d, d) = 0$이면 $\Sigma_{\mathrm{sc}}(d) = \Sigma_{\mathrm{abs}}(d) = 0$이고 $r > R_*$에서 $u^s = 0$이다. 물체에서는 언제나 $\operatorname{Im}A(d, d) > 0$이다.
:::

:::english
The space dimension is $3$ and $k > 0$. Obstacles and media, $\beta$, $q$, $t$, $R_*$, the plane waves $\mathsf{p}_d$, the scattering amplitude $A(\hat{x}, d)$ and the cross sections $\Sigma_{\mathrm{sc}}$, $\Sigma_{\mathrm{abs}}$, $\Sigma_{\mathrm{ext}}$ are those of the item on the scattering amplitude and cross sections. For media total waves are assumed given for the directions that occur. The following hold.

1. (**Optical theorem**) For all $d \in \mathbb{S}^2$
   $$
   \Sigma_{\mathrm{ext}}(d) = \frac{4\pi}{k}\operatorname{Im}A(d, d) .
   $$
   Without absorption, that is, if $\operatorname{Re}\beta = 0$ or $q$ is real-valued, the left side is $\Sigma_{\mathrm{sc}}(d)$.
2. (**The identity for two directions**) Let $u$, $u'$ be the total waves for $d, d' \in \mathbb{S}^2$, with boundary values $t$, $t'$ in the case of an obstacle, and put
   $$
   \begin{aligned}
   &Q(d, d') \\
   &\ = \langle \mathsf{M}_{\operatorname{Re}\beta}\,t, t' \rangle_{\partial D} \quad (\text{obstacle}), \\
   &Q(d, d') \\
   &\ = k\int_{B(0, R_*)}\operatorname{Im}q\,u\,\overline{u'} \quad (\text{medium}) .
   \end{aligned}
   $$
   Then
   $$
   \begin{aligned}
   &\frac{1}{2i}\bigl(A(d', d) - \overline{A(d, d')}\bigr) \\
   &\ = \frac{k}{4\pi}\Bigl(\int_{\mathbb{S}^2}A(\hat{x}, d) \\
   &\qquad \cdot \overline{A(\hat{x}, d')}\,d\sigma(\hat{x}) \\
   &\qquad\qquad + Q(d, d')\Bigr) .
   \end{aligned}
   $$
   Without absorption $Q = 0$.
3. (**Upper bound**)
   $$
   \Sigma_{\mathrm{sc}}(d) \le \Sigma_{\mathrm{ext}}(d) \le \frac{4\pi}{k}|A(d, d)| .
   $$
4. (**A real forward amplitude means no scattering**) $\operatorname{Im}A(d, d) \ge 0$. If $\operatorname{Im}A(d, d) = 0$, then $\Sigma_{\mathrm{sc}}(d) = \Sigma_{\mathrm{abs}}(d) = 0$ and $u^s = 0$ for $r > R_*$. For an obstacle always $\operatorname{Im}A(d, d) > 0$.
:::

## 직관

등불 앞에 구슬을 놓으면 뒤에 그림자가 집니다. 구슬이 빛을 옆으로 튀기든 삼키든, 그만큼 앞으로 가는 빛이 줄어들어야 합니다. 그런데 파동은 그냥 줄어들 수 없습니다. 앞으로 가는 파동이 줄어들려면, 산란파가 평면파와 겹쳐 그것을 지워야 합니다. 그래서 그림자의 크기가 앞쪽으로 나가는 산란파에 적혀 있습니다.

식으로 보면 전체 파동의 에너지 흐름에는 세 부분이 있습니다. 평면파만의 흐름은 모두 더하면 $0$이고, 산란파만의 흐름은 산란 단면적이며, 나머지는 둘이 섞인 항입니다. 평면파와 산란파의 위상은 앞쪽을 벗어나면 서로 빠르게 어긋나서 지워집니다. 살아남는 것은 앞쪽뿐이고, 그것이 $A(d, d)$입니다.

증명에는 이 어림을 쓰지 않습니다. 평면파와 산란파를 섞은 구면 위의 적분은 어느 반지름에서도 정확히 진폭의 값이기 때문입니다.

이 정리는 계산을 검사하는 데 쓰입니다. 흡수가 없는데 모든 방향의 $|A|^2$을 더한 값과 앞쪽의 한 값이 맞지 않으면 어딘가 틀린 것입니다.

## 증명

:::idea
두 전체 파동의 약한 식에서 하나를 바꾸고 켤레를 잡아 빼면 큰 구면 위의 적분이 흡수의 항이 된다. 그 적분을 평면파와 산란파로 나누어 계산하면 (2)가 나오고, $d = d'$이면 (1)이다.
:::

:::hint[1]
$J(f, g) = \int_{S_R}(\overline{g}\,\partial_rf - f\,\partial_r\overline{g})\,d\sigma$로 두면 $J(g, f) = -\overline{J(f, g)}$이다.
:::

:::hint[2]
두 산란파의 $J$는 $R \to \infty$로 보내 계산하고, 산란파와 평면파의 $J$는 먼 곳에서의 모양을 경계의 값으로 적는 식에서 읽는다.
:::

:::proof
$R > R_*$이고 $f$, $g$가 $S_R$의 둘레에서 매끄러울 때
$$
\begin{aligned}
&J(f, g) \\
&\quad = \int_{S_R}(\overline{g}\,\partial_rf - f\,\partial_r\overline{g})\,d\sigma
\end{aligned}
$$
로 둔다. $f$에 대하여 선형, $g$에 대하여 켤레선형이고 $J(g, f) = -\overline{J(f, g)}$이다.

**2의 증명.** (흡수의 항) 산란 진폭과 산란 단면적의 (5)를 $u$와 시험함수 $u'$에 쓴 식에서, $u'$과 시험함수 $u$에 쓴 식의 켤레를 뺀다. $\langle \mathsf{D}u, \mathsf{D}u' \rangle$의 항은 지워진다. 물체에서 $k^2\langle u, u' \rangle$도 지워지고, 경계의 항은 [[boundary-trace-on-smooth-domains|경계 자취]]의 (8)에 의해
$$
\begin{aligned}
&-ik\langle \mathsf{M}_\beta t, t' \rangle - ik\langle \mathsf{M}_{\overline{\beta}}\,t, t' \rangle \\
&\quad = -2ik\langle \mathsf{M}_{\operatorname{Re}\beta}t, t' \rangle
\end{aligned}
$$
이다. 매질에서는
$$
\begin{aligned}
&-k^2\int_{B(0, R)}(q - \overline{q})u\,\overline{u'} \\
&\quad = -2ik^2\int_{B(0, R_*)}\operatorname{Im}q\,u\,\overline{u'}
\end{aligned}
$$
가 남는다. 어느 것이나 $J(u, u') = -2ik\,Q(d, d')$이다.

(평면파와 산란파로 나누기) $u = \mathsf{p}_d + u^s$, $u' = \mathsf{p}_{d'} + u'^s$이다.

- $\overline{\mathsf{p}_{d'}}$도 $\mathbb{R}^3$의 해이므로 [[divergence-theorem-on-smooth-domains|그린 항등식]]에서 $J(\mathsf{p}_d, \mathsf{p}_{d'}) = 0$이다.
- $J(u^s, u'^s)$은 $R$와 상관없다. [[radiation-condition|방사 조건]]과 그 (4)의 (ii)에 의해 $\partial_ru^s$을 $iku^s$으로, $\partial_r\overline{u'^s}$을 $-ik\overline{u'^s}$으로 바꾸면 적분의 차가 $R \to \infty$일 때 $0$으로 간다. 그러므로 [[far-field-pattern|먼 곳에서의 모양]]의 (1)에서
  $$
  \begin{aligned}
  &J(u^s, u'^s) \\
  &\ = \lim_{R \to \infty}2ik\int_{S_R}u^s\,\overline{u'^s}\,d\sigma \\
  &\ = 2ik\int_{\mathbb{S}^2}A(\cdot, d)\,\overline{A(\cdot, d')}\,d\sigma
  \end{aligned}
  $$
  이다.
- $\overline{\mathsf{p}_{d'}(y)} = e^{-ik\langle d', y \rangle}$이므로 같은 항목의 (1)의 (ii)를 $B(0, R)$에 쓰면 $J(u^s, \mathsf{p}_{d'}) = -4\pi A(d', d)$이다.
- $J(\mathsf{p}_d, u'^s) = -\overline{J(u'^s, \mathsf{p}_d)} = 4\pi\overline{A(d, d')}$이다.

모두 더하면
$$
\begin{aligned}
&-2ik\,Q(d, d') \\
&\ = -4\pi\bigl(A(d', d) - \overline{A(d, d')}\bigr) \\
&\quad + 2ik\int_{\mathbb{S}^2}A(\cdot, d)\,\overline{A(\cdot, d')}\,d\sigma
\end{aligned}
$$
이다. $8\pi i$로 나누어 정리한다. 흡수가 없으면 $Q = 0$인 것은 정의에서 바로 나온다.

**1의 증명.** (2)에서 $d' = d$로 두고 두 파동을 같은 것으로 잡으면 왼쪽은 $\operatorname{Im}A(d, d)$이고, 산란 진폭과 산란 단면적의 (1)의 (i)에 의해 $Q(d, d) = \Sigma_{\mathrm{abs}}(d)$이다.

**3의 증명.** $\Sigma_{\mathrm{abs}}(d) \ge 0$이고 $\operatorname{Im}z \le |z|$이다.

**4의 증명.** $\Sigma_{\mathrm{sc}}(d)$와 $\Sigma_{\mathrm{abs}}(d)$는 $0$ 이상이므로 (1)에서 첫 두 주장이 나온다. $\Sigma_{\mathrm{sc}}(d) = 0$이면 연속인 $A(\cdot, d)$가 $0$이고, [[rellich-lemma-for-the-helmholtz-equation|렐리히 보조정리]]의 (3)에 의해 $r > R_*$에서 $u^s = 0$이다.

물체에서 그렇다고 하자. $E$는 연결이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)에 의해 $E$에서 $u^s = 0$이다. 부드러운 벽이면 $\partial D$에서 $\mathsf{p}_d = -u^s = 0$인데 $|\mathsf{p}_d| = 1$이므로 모순이다. 임피던스 벽이면 $u^s$의 약한 식에서 모든 $v \in V_R$에 대하여 $\langle \partial_\nu\mathsf{p}_d + ik\beta\mathsf{p}_d, \operatorname{Trc}_Dv \rangle = 0$이다. 자취들은 조밀하고(경계 자취의 (6)) 왼쪽의 함수는 연속이므로 $\partial D$의 모든 점에서
$$
ik\bigl(\langle \nu, d \rangle + \beta\bigr)\mathsf{p}_d = 0
$$
이다. $\langle y, d \rangle$가 $\overline{D}$에서 가장 큰 점 $y$는 $\partial D$에 있고 그곳에서 $\nu(y) = d$이다. 그러면 $\beta(y) = -1$인데 $\operatorname{Re}\beta \ge 0$이므로 모순이다.
:::

## 예시와 반례

:::example[부드러운 공에서 확인하기]
반지름이 $1$인 부드러운 공에서 $k = 2$일 때 급수로 구한 앞쪽의 진폭은 $A(d, d) \approx -1.33137 + 1.49954i$입니다. $\frac{4\pi}{2} \cdot 1.49954 \approx 9.4219$이고, $|A|^2$을 모든 방향에서 적분한 값도 $9.4219$입니다. 실수부 $-1.33137$은 단면적에 들어가지 않습니다.
:::

:::example[삼키는 공]
같은 공의 벽을 $\beta = 1$로 바꾸고 $k = 1$로 두면 $A(d, d) \approx -0.09171 + 0.79296i$입니다. $4\pi \cdot 0.79296 \approx 9.965$이고, 산란 단면적 $2.637$과 흡수 단면적 $7.327$의 합과 셋째 자리까지의 반올림 안에서 맞습니다. 흡수를 잊고 산란 단면적하고만 견주면 네 배 가까이 어긋납니다.
:::

:::example[앞쪽만 재어 전체를 아는 실험]
구름 속의 물방울이 햇빛을 얼마나 줄이는지를 알려면 사방으로 튄 빛을 모두 모을 필요가 없습니다. 똑바로 지나온 빛이 얼마나 줄었는지를 재면 그것이 $\Sigma_{\mathrm{ext}}$입니다. 대신 튄 것과 삼킨 것을 나누어 알 수는 없습니다.
:::

:::counterexample[앞쪽 진폭의 절댓값으로는 모자란다]
흡수가 없을 때 $\Sigma_{\mathrm{sc}}$가 $\frac{4\pi}{k}|A(d, d)|$와 같다고 하면 틀립니다. 반지름이 $1$인 단단한 공에서 $k = 1$이면 $A(d, d) \approx 0.17485 + 0.08041i$입니다. 절댓값으로 셈하면 약 $2.418$이지만 산란 단면적은 $1.010$입니다. $k$를 더 줄이면 이 공의 앞쪽 진폭은 거의 실수가 되어 (3)의 한계가 참값에서 더 멀어집니다.
:::

## 확인 질문

:::check[보른 근사로 구한 앞쪽 진폭이 실수이고 0 이 아니면 무엇이 잘못된 것인가요?]
흡수가 없는 매질에서 참인 진폭은 (4)에 의해 그럴 수 없습니다. 앞쪽 진폭이 실수이면 산란이 전혀 없어야 하기 때문입니다. 어림한 진폭이 에너지의 등식을 지키지 않는다는 뜻이고, 잘못은 셈이 아니라 어림에 있습니다.
:::

:::check[상반 관계를 함께 쓰면 (2)의 왼쪽은 어떻게 되나요?]
$A(d, d') = A(-d', -d)$이므로 왼쪽은 $\frac{1}{2i}\bigl(A(d', d) - \overline{A(-d', -d)}\bigr)$입니다. 물체가 점대칭이면 $A(-d', -d) = A(d', d)$이므로 이것은 $\operatorname{Im}A(d', d)$입니다.
:::
