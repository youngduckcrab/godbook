---
title: 비선형 슈뢰딩거 방정식의 보존 법칙
title_en: Conservation Laws of the Nonlinear Schrödinger Equation
aliases: [비선형 슈뢰딩거 방정식의 에너지 보존, 비선형 슈뢰딩거 방정식의 질량 보존, 비선형 슈뢰딩거 방정식의 운동량, conservation of mass and energy for NLS]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35B38", "37K05"]
level: grad
summary: 비선형 슈뢰딩거 방정식의 해에서 제곱의 적분인 질량, 운동에너지와 비선형항의 에너지를 더한 에너지, 그리고 운동량은 시각에 따라 변하지 않는다. 매끄러운 해에서 미분으로 보이고, 처음값을 바꾸어 가며 한 번 미분가능한 해까지 넓힌다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, sobolev-spaces-on-rn-by-fourier, complex-l2-and-sobolev-spaces, schrodinger-equation-and-probability-current, derivative-and-monotonicity, fourier-transform-on-l2-of-rn]
proof: full
sources:
  - ref: besse-et-al-energy-preserving-nls
    loc: "1절, 식 (2), p.2; 2절, 식 (3), p.2–3"
    checked: original
    note: "출처의 에너지 (2)는 퍼텐셜, 비국소항, 회전항을 0 으로 두면 이 항목의 에너지의 절반이다. 방정식에 ∂ₜφ 를 짝지어 실수부를 보는 계산도 출처에 있고, 해가 충분히 매끄럽다고 보고 한 것이다. s ≥ 1 인 Hˢ-해까지의 증명은 이 사이트에서 썼다."
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, p.1; 2절, p.8"
    checked: original
    note: "1/2 이 없는 방정식에서 질량과 에너지의 보존을 증명 없이 적는다. 2절은 일반적인 거듭제곱의 식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $\sigma$는 자연수, $\kappa$는 실수, $s > \frac n2$이다. $\mathbf{H}^s$-해, $\mathsf{N}(u)$, 함수 $f_u$는 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 것이고, 노름과 내적에 첨자가 없으면 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 것이다. $s \ge 1$이고 $u \in \mathbf{H}^s$일 때
$$
\begin{aligned}
\mathcal{E}(u) &= \frac12\lVert \mathsf{D}u \rVert^2 \\
&\quad + \frac{\kappa}{\sigma + 1}\int_{\mathbb{R}^n}|f_u|^{2\sigma+2}, \\
\mathsf{P}_j(u) &= \langle -i\mathsf{D}_ju, u \rangle \quad (1 \le j \le n)
\end{aligned}
$$
로 쓰고, $\lVert u \rVert^2$을 $u$의 **질량**(mass), $\mathcal{E}(u)$를 **에너지**(energy), $\mathsf{P}(u) = (\mathsf{P}_1(u), \dots, \mathsf{P}_n(u))$를 **운동량**(momentum)이라 한다. $\mathsf{P}_j(u)$는 실수이다.

$u$가 구간 $I$에서의 $\mathbf{H}^s$-해일 때 다음이 성립한다.

1. (**질량**) $\lVert u(t) \rVert$는 $t \in I$에 따라 변하지 않는다.
2. (**에너지**) $s \ge 1$이면 $\mathcal{E}(u(t))$는 $t \in I$에 따라 변하지 않는다.
3. (**운동량**) $s \ge 1$이면 모든 $j$에서 $\mathsf{P}_j(u(t))$는 $t \in I$에 따라 변하지 않는다.
4. (**국소적인 보존**) $s > \frac n2 + 2$이면 $u(x, t) = f_{u(t)}(x)$는 $I$에서 끝점을 뺀 구간의 모든 $t$와 모든 $x$에서
   $$
   \partial_t|u|^2 + \operatorname{div}\mathfrak{j}_u = 0
   $$
   을 만족한다. $\mathfrak{j}_u = \operatorname{Im}(\overline{u}\operatorname{grad}u)$는 [[schrodinger-equation-and-probability-current|확률흐름]]이다.
:::

:::english
Let $n$, $\sigma$ be natural numbers, $\kappa$ real and $s > \frac n2$. $\mathbf{H}^s$-solutions, $\mathsf{N}(u)$ and $f_u$ are as in the entry on local existence, and norms and inner products without index are those of $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$. For $s \ge 1$ and $u \in \mathbf{H}^s$ put $\mathcal{E}(u) = \frac12\lVert \mathsf{D}u \rVert^2 + \frac{\kappa}{\sigma + 1}\int|f_u|^{2\sigma+2}$ and $\mathsf{P}_j(u) = \langle -i\mathsf{D}_ju, u \rangle$. We call $\lVert u \rVert^2$ the **mass**, $\mathcal{E}(u)$ the **energy** and $\mathsf{P}(u) = (\mathsf{P}_1(u), \dots, \mathsf{P}_n(u))$ the **momentum** of $u$. $\mathsf{P}_j(u)$ is real.

Let $u$ be an $\mathbf{H}^s$-solution on an interval $I$.

1. (**Mass**) $\lVert u(t) \rVert$ does not depend on $t \in I$.
2. (**Energy**) If $s \ge 1$, $\mathcal{E}(u(t))$ does not depend on $t \in I$.
3. (**Momentum**) If $s \ge 1$, $\mathsf{P}_j(u(t))$ does not depend on $t \in I$ for every $j$.
4. (**Local conservation**) If $s > \frac n2 + 2$, then $u(x, t) = f_{u(t)}(x)$ satisfies $\partial_t|u|^2 + \operatorname{div}\mathfrak{j}_u = 0$ for all $x$ and all $t$ in $I$ without its end points, where $\mathfrak{j}_u = \operatorname{Im}(\overline{u}\operatorname{grad}u)$ is the probability current.
:::

## 직관

보통의 슈뢰딩거 방정식에서 질량이 보존되는 까닭은 퍼텐셜이 실수이기 때문입니다. 실수의 퍼텐셜은 각 점에서 위상만 돌리고 크기는 건드리지 않습니다. 비선형 방정식의 퍼텐셜 $\kappa|u|^{2\sigma}$도 실수이므로 사정이 같습니다. 파동이 스스로 만든 퍼텐셜이라는 점은 여기서 아무 차이를 만들지 않습니다.

에너지에서는 차이가 납니다. 퍼텐셜의 에너지를 $\int\kappa|u|^{2\sigma}|u|^2$이라고 적으면 보존되지 않습니다. 앞에 $\frac{1}{\sigma+1}$이 붙어야 합니다. 퍼텐셜이 밖에서 주어진 것이 아니라 파동과 함께 자라므로, 에너지는 $|u|^2$을 $0$에서부터 쌓아 올리며 그때그때의 퍼텐셜 $\kappa y^\sigma$을 더한 $\int_0^{|u|^2}\kappa y^\sigma\,dy$입니다. 용수철을 당길 때 드는 일에 $\frac12$이 붙는 것과 같은 까닭입니다.

$\kappa \ge 0$이면 에너지의 두 항이 모두 $0$ 이상이므로 에너지가 $\lVert \mathsf{D}u(t) \rVert$를 누릅니다. $\kappa < 0$이면 두 항이 서로 상쇄할 수 있습니다. 에너지가 일정한 채로 $\lVert \mathsf{D}u \rVert$와 $\int|f_u|^{2\sigma+2}$이 나란히 커지는 길이 열려 있고, 그 길을 실제로 가는 해가 폭발하는 해입니다.

계산은 매끄러운 해에서는 몇 줄이면 됩니다. 그러나 $s = 1$이면 $u'(t)$가 $\mathbf{L}^2$의 원소가 아닐 수 있어 에너지를 그대로 미분할 수 없습니다. 그래서 처음값을 매끄러운 함수로 조금 바꾸고, 바꾼 해의 에너지가 일정하다는 것을 극한으로 옮깁니다. 바꾼 해가 같은 시간 동안 매끄러운 채로 있어야 이 방법이 통하는데, 매끄러움의 보존이 그것을 보장합니다.

## 증명

:::idea
$iu' = B$, $B = -\frac12\operatorname{lap}u + \mathsf{N}(u)$로 쓰면 에너지의 도함수는 $2\operatorname{Re}\langle u', B \rangle = 2\operatorname{Re}\langle -iB, B \rangle = 0$이다.
:::

:::hint
$|z|^{2\sigma+2}$은 $z$와 $\overline{z}$의 다항식이다. $z$를 $z + w$로 바꿀 때의 차에서 $w$의 일차인 부분은 $(2\sigma + 2)|z|^{2\sigma}\operatorname{Re}(\overline{z}w)$이다.
:::

:::hint
$s < 2$이면 처음값을 $C_c^\infty$의 것으로 바꾸고, 처음값에 대한 연속성과 매끄러움의 보존을 쓴다.
:::

:::proof
"존재 항목"은 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]이다. 약한 도함수의 부분적분에 의해 $\langle \mathsf{D}_ju, u \rangle = -\langle u, \mathsf{D}_ju \rangle = -\overline{\langle \mathsf{D}_ju, u \rangle}$이므로([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (ii)) $\langle \mathsf{D}_ju, u \rangle$의 실수부는 $0$이고 $\mathsf{P}_j(u)$는 실수이다.

**(1).** $w(t) = U_0(-t)u(t) = u(0) - i\int_0^tU_0(-\tau)\mathsf{N}(u(\tau))\,d\tau$는 $\mathbf{L}^2$의 값을 갖는 함수로서 C¹이고 $w'(t) = -iU_0(-t)\mathsf{N}(u(t))$이다. 그래서
$$
\begin{aligned}
&\frac{d}{dt}\lVert w(t) \rVert^2 \\
&\ = 2\operatorname{Re}\langle w'(t), w(t) \rangle \\
&\ = 2\operatorname{Re}\bigl(-i\langle \mathsf{N}(u(t)), u(t) \rangle\bigr)
\end{aligned}
$$
이고, $\langle \mathsf{N}(u), u \rangle = \kappa\int|f_u|^{2\sigma+2}$은 실수이므로 이것은 $0$이다. $\lVert w(t) \rVert = \lVert u(t) \rVert$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에서 결론을 얻는다.

**$s \ge 2$일 때의 (2)와 (3).** 존재 항목의 (5)의 (ii)에 의해 $u$는 $\mathbf{L}^2$의 값을 갖는 함수로서 C¹이고 $iu'(t) = B(t)$, $B(t) = -\frac12\operatorname{lap}u(t) + \mathsf{N}(u(t))$이다. $t, t + h \in I$, $h \ne 0$이고 $d_h = u(t + h) - u(t)$라 하자. $h \to 0$이면 $\frac1hd_h \to u'(t)$이고, $u : I \to \mathbf{H}^s$가 연속이므로 $\operatorname{lap}u(t + h) \to \operatorname{lap}u(t)$이다.

(가) *운동에너지.* $v \in \mathbf{H}^2$이면 $\lVert \mathsf{D}v \rVert^2 = -\langle v, \operatorname{lap}v \rangle$이고 $\operatorname{lap}$은 대칭이므로([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (2)의 (iii))
$$
\begin{aligned}
&\lVert \mathsf{D}u(t + h) \rVert^2 - \lVert \mathsf{D}u(t) \rVert^2 \\
&\ = -\operatorname{Re}\langle d_h, \operatorname{lap}(u(t + h) + u(t)) \rangle
\end{aligned}
$$
이다. $h$로 나누어 극한을 보내면 도함수는 $-2\operatorname{Re}\langle u'(t), \operatorname{lap}u(t) \rangle$이다.

(나) *비선형항.* $|z|^{2\sigma+2} = z^{\sigma+1}\overline{z}^{\sigma+1}$을 전개하면, $R > 0$마다 실수 $C_R$이 있어 $|z|, |w| \le R$일 때
$$
\begin{aligned}
&\bigl||z + w|^{2\sigma+2} - |z|^{2\sigma+2} \\
&\ - (2\sigma + 2)|z|^{2\sigma}\operatorname{Re}(w\overline{z})\bigr| \le C_R|w|^2
\end{aligned}
$$
이다. $t$의 가까이에서 $u$의 함수들은 고르게 유계이므로(같은 항목의 (4)의 (i)) $z = f_{u(t)}(x)$, $w = f_{d_h}(x)$를 넣어 적분하면 나머지는 $C_R\lVert d_h \rVert^2$ 이하이고, $h$로 나눈 것은 $0$으로 간다. 따라서 $\frac{\kappa}{\sigma+1}\int|f_u|^{2\sigma+2}$의 도함수는 $2\operatorname{Re}\langle u'(t), \mathsf{N}(u(t)) \rangle$이다.

(가)의 절반과 (나)를 더하면 $\mathcal{E}(u(t))$의 도함수는 $2\operatorname{Re}\langle u'(t), B(t) \rangle = 2\operatorname{Re}(-i\lVert B(t) \rVert^2) = 0$이다.

(다) *운동량.* $-i\mathsf{D}_j$는 대칭이므로 (가)와 같이 $\mathsf{P}_j(u(t))$의 도함수는
$$
\begin{aligned}
&2\operatorname{Re}\langle u', -i\mathsf{D}_ju \rangle \\
&\ = 2\operatorname{Re}\langle -iB, -i\mathsf{D}_ju \rangle \\
&\ = 2\operatorname{Re}\langle B, \mathsf{D}_ju \rangle
\end{aligned}
$$
이다. [[fourier-transform-on-l2-of-rn|푸리에 변환]]으로 $\langle \operatorname{lap}u, \mathsf{D}_ju \rangle$는 $|\mathbf{F}u|^2$에 순허수의 함수 $8\pi^3i\lVert \xi \rVert^2\xi_j$를 곱한 것의 적분이므로 실수부가 $0$이다. 남는 것은 $2\operatorname{Re}\langle \mathsf{N}(u), \mathsf{D}_ju \rangle$이다. 이것은 $u \in \mathbf{H}^s$의 연속함수이고, $u = J\varphi$이며 $\varphi$가 $C_c^\infty(\mathbb{R}^n; \mathbb{C})$의 원소이면
$$
\begin{aligned}
&2\kappa\int|\varphi|^{2\sigma}\operatorname{Re}(\varphi\,\overline{\partial_j\varphi}) \\
&\quad = \frac{\kappa}{\sigma + 1}\int\partial_j\bigl(|\varphi|^{2\sigma+2}\bigr) = 0
\end{aligned}
$$
이다. 마지막 등식은 콤팩트 집합 밖에서 $0$인 함수를 $x_j$로 먼저 적분한 것이다. 시험함수가 주는 원소는 $\mathbf{H}^s$에서 조밀하므로 모든 $u$에서 $0$이다.

**$1 \le s < 2$일 때의 (2)와 (3).** $u$는 최대 해의 제한이므로 $u$가 최대 해라고 하고, $0 < t < T_+$라 하자(음의 시각은 시간을 뒤집는다). $\mathcal{F}$를 $\mathcal{E}$ 또는 $\mathsf{P}_j$라 하자. $\int|f_u|^{2\sigma+2} = \langle J(|f_u|^{2\sigma}f_u), u \rangle$이므로 $\mathcal{F}$는 $\mathbf{H}^s$에서 연속이다. $\varepsilon > 0$이라 하자. 존재 항목의 (3)에 의해, 처음값이 $u(0)$에 $\mathbf{H}^s$에서 충분히 가까운 최대 해 $v$는 $[0, t]$에서 정해지고 $v(t)$도 $u(t)$에 가깝다. 그래서 $C_c^\infty$의 함수가 주는 처음값 $v(0)$을
$$
\begin{aligned}
&|\mathcal{F}(v(0)) - \mathcal{F}(u(0))| \le \varepsilon, \\
&|\mathcal{F}(v(t)) - \mathcal{F}(u(t))| \le \varepsilon
\end{aligned}
$$
이 되게 고를 수 있다. $r > \max(s, 2)$이면 $v(0) \in \mathbf{H}^r$이므로 존재 항목의 (4)에 의해 $v$는 $[0, t]$에서 $\mathbf{H}^r$-해이고, 앞 단락에 의해 $\mathcal{F}(v(t)) = \mathcal{F}(v(0))$이다. 따라서 $|\mathcal{F}(u(t)) - \mathcal{F}(u(0))| \le 2\varepsilon$이고, $\varepsilon$이 임의이므로 두 값은 같다.

**(4).** 존재 항목의 (5)의 (iii)에 의해 $u$는 퍼텐셜이 실수값 함수 $\kappa|u|^{2\sigma}$인 슈뢰딩거 방정식의 해이다. [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 (2)를 쓴다.
:::

## 예시와 반례

:::example[가우스 함수의 에너지의 부호]
$n = 1$, $\sigma = 1$이고 $u_0$의 함수가 $ce^{-x^2/2}$($c > 0$)이라 합시다. $\lVert \mathsf{D}u_0 \rVert^2 = \frac{c^2\sqrt\pi}{2}$이고 $\int|f|^4 = c^4\sqrt{\pi/2}$이므로
$$
\mathcal{E}(u_0) = \frac{c^2\sqrt\pi}{4} + \frac{\kappa c^4}{2}\sqrt{\frac{\pi}{2}}
$$
입니다. $\kappa = -1$이면 $c^2 < \frac{1}{\sqrt2}$일 때 양수, $c^2 = \frac{1}{\sqrt2}$일 때 $0$, 그보다 크면 음수입니다. 처음 모양이 같아도 세기에 따라 에너지의 부호가 바뀝니다. 부호는 시간이 지나도 그대로이고, 퍼지기만 하는 해는 음의 에너지를 가질 수 없습니다. $\int|f|^4$이 $0$으로 가면 에너지의 극한이 $0$ 이상이어야 하기 때문입니다.
:::

:::counterexample[계수가 실수가 아니면 질량이 변한다]
$\kappa = a - ib$이고 $b > 0$이라 합시다. 매끄러운 해에서 (4)의 계산을 하면
$$
\partial_t|u|^2 + \operatorname{div}\mathfrak{j}_u = -2b|u|^{2\sigma+2}
$$
이 됩니다. 파동이 센 곳에서 질량이 새어 나갑니다. 두 광자를 한꺼번에 흡수하는 물질 속의 빛을 이런 항으로 나타냅니다. $b < 0$이면 질량이 늘어납니다.
:::

:::counterexample[계수 $\frac{1}{\sigma+1}$을 빼면 보존되지 않는다]
$\kappa \ne 0$이고 $\widetilde{\mathcal{E}}(u) = \frac12\lVert \mathsf{D}u \rVert^2 + \kappa\int|f_u|^{2\sigma+2}$이라 합시다. $\widetilde{\mathcal{E}} - \mathcal{E} = \frac{\kappa\sigma}{\sigma+1}\int|f_u|^{2\sigma+2}$이므로, 이것이 보존되려면 $\int|f_u|^{2\sigma+2}$도 일정해야 합니다. 퍼지는 해에서는 이 적분이 줄어듭니다. 퍼텐셜이 $x$만의 함수로 주어진 방정식에서는 $\langle Vu, u \rangle$에 아무 계수도 붙지 않는다는 것과 견주어 보세요.
:::

## 확인 질문

:::check[갈릴레이 변환으로 얻은 해 $w$, 곧 함수가 $e^{i(\langle q, x \rangle - \lVert q \rVert^2t/2)}f_{u(t)}(x - qt)$인 해의 질량, 운동량, 에너지는 $u$의 것과 어떻게 다른가?]
$M = \lVert u \rVert^2$이라 합시다. 질량은 같습니다. $\mathsf{D}_jw$는 $u$의 쪽에서 보면 $\mathsf{D}_ju + iq_ju$이므로 $\mathsf{P}(w) = \mathsf{P}(u) + Mq$이고
$$
\begin{aligned}
\mathcal{E}(w) &= \mathcal{E}(u) + \langle q, \mathsf{P}(u) \rangle \\
&\quad + \tfrac12M\lVert q \rVert^2
\end{aligned}
$$
입니다. 질량이 $M$인 물체를 움직이며 볼 때의 운동량과 에너지의 식과 같습니다.
:::

:::check[$\kappa > 0$이고 $s \ge 1$인 해에서 $\int|f_{u(t)}|^{2\sigma+2}$은 얼마 이하인가?]
두 항이 모두 $0$ 이상이므로 $\frac{\kappa}{\sigma+1}\int|f_{u(t)}|^{2\sigma+2} \le \mathcal{E}(u(0))$이고, 따라서 $\frac{\sigma+1}{\kappa}\mathcal{E}(u(0))$ 이하입니다. $\kappa < 0$이면 이렇게 말할 수 없습니다.
:::
